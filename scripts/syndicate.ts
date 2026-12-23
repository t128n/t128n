import { $ } from "bun";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dir, "..");

/** One ref per note that was sent, pointing at the text. Outside `refs/heads` and `refs/tags`, so it does not show up on GitHub. */
const REF_PREFIX = "refs/syndicated/";

export interface OutgoingNote {
  id: string;
  text: string;
}

/** Turn a note file into plain text for social networks. Returns `null` for a draft. */
export function parseNote(id: string, source: string): OutgoingNote | null {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) throw new Error(`Note "${id}" has no frontmatter.`);

  const data = Bun.YAML.parse(match[1]!) as { draft?: boolean } | null;
  if (data?.draft) return null;

  // The id becomes part of a git ref, so reject a bad one before anything is sent.
  if (!/^[a-z0-9][a-z0-9_-]*$/.test(id)) {
    throw new Error(`Note "${id}" needs a file name with only a-z, 0-9, "-" and "_".`);
  }

  const text = source
    .slice(match[0].length)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\(([^)\s]*)\)/g, (_, label: string, url: string) =>
      url.replace(/^https?:\/\//, "") === label.replace(/^https?:\/\//, "")
        ? url
        : `${label} (${url})`,
    )
    .replace(/`([^`\n]+)`/g, "$1")
    .replace(/\*\*([^*\n]+)\*\*/g, "$1")
    .trim();
  if (!text) throw new Error(`Note "${id}" is empty.`);

  return { id, text };
}

/** Create a Shoutrrr draft. A repeat within 24 hours returns the first draft instead of a second one. */
export async function createDraft(
  note: OutgoingNote,
  { url, token }: { url: string; token: string },
): Promise<void> {
  const response = await fetch(`${url.replace(/\/+$/, "")}/api/v1/posts`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `note:${note.id}`,
    },
    body: JSON.stringify({ base_text: note.text, destination: { kind: "all" } }),
    redirect: "error",
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) {
    throw new Error(`Shoutrrr answered ${response.status} for "${note.id}".`);
  }
}

export async function syndicate({
  cwd,
  url,
  token,
}: {
  cwd: string;
  url: string;
  token: string;
}): Promise<string[]> {
  const refs = await $`git ls-remote origin ${`${REF_PREFIX}*`}`.cwd(cwd).text();
  const sent = new Set(
    refs
      .split("\n")
      .filter(Boolean)
      .map((line) => line.split("\t")[1]!.slice(REF_PREFIX.length)),
  );

  const files = [
    ...new Bun.Glob("src/content/notes/**/[^_]*.md").scanSync({ cwd, onlyFiles: true }),
  ].toSorted();
  const pending: OutgoingNote[] = [];
  for (const file of files) {
    const id = file.slice("src/content/notes/".length, -".md".length);
    if (sent.has(id)) continue;
    const note = parseNote(id, await Bun.file(join(cwd, file)).text());
    if (note) pending.push(note);
  }

  for (const note of pending) {
    await createDraft(note, { url, token });
    const blob = (
      await $`git hash-object -w --stdin < ${new Response(note.text)}`.cwd(cwd).text()
    ).trim();
    await $`git push --quiet origin ${`${blob}:${REF_PREFIX}${note.id}`}`.cwd(cwd);
  }
  return pending.map((note) => note.id);
}

if (import.meta.main) {
  const token = process.env.SHOUTRRR_TOKEN;
  if (!token) {
    console.log("SHOUTRRR_TOKEN is not set. Nothing sent.");
  } else {
    const url = process.env.SHOUTRRR_URL || "https://app.shoutrrr.com";
    const ids = await syndicate({ cwd: root, url, token });
    console.log(ids.length ? `Drafts created: ${ids.join(", ")}` : "No new notes.");
  }
}
