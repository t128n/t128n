import { $ } from "bun";
import { site } from "@/lib/site";

const X_LIMIT = 280;
/** X counts every link as 23 characters. */
const X_LINK_LENGTH = 23;

/** The first six words of the text, for the file name and the permalink. */
export function noteSlug(text: string): string {
  const words = text
    .replace(/https?:\/\/\S+/g, "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f'’]/g, "")
    .toLowerCase()
    .match(/[a-z0-9]+/g);
  if (!words) throw new Error("The note needs some words.");
  return words.slice(0, 6).join("-");
}

export function noteFile(text: string, publishedAt: Date): string {
  // Two trailing spaces keep a single line break in Markdown.
  const body = text.replace(/([^\n])\n(?=[^\n])/g, "$1  \n");
  return `---\npublishedAt: ${publishedAt.toISOString()}\n---\n\n${body}\n`;
}

export function xLength(text: string): number {
  return [...text.replace(/https?:\/\/\S+/g, "x".repeat(X_LINK_LENGTH))].length;
}

/** Opens the X composer with the text filled in. It needs no app and no API key. */
export function xComposeUrl(text: string): string {
  return `https://x.com/intent/post?text=${encodeURIComponent(text)}`;
}

/** Open a pull request that adds the note and merges itself once CI passes. Leaves the local checkout alone. */
async function publish(text: string): Promise<string> {
  const slug = noteSlug(text);
  const branch = `note/${slug}`;
  const path = `src/content/notes/${slug}.md`;
  const title = `docs(notes): add ${slug}`;
  const content = Buffer.from(noteFile(text, new Date())).toString("base64");
  const repo = `repos/${site.repo}`;

  const existing = await $`gh api ${`${repo}/contents/${path}`}`.nothrow().quiet();
  if (existing.exitCode === 0) throw new Error(`${path} already exists.`);

  const sha = (await $`gh api ${`${repo}/git/ref/heads/main`} --jq .object.sha`.text()).trim();
  await $`gh api ${`${repo}/git/refs`} -f ref=${`refs/heads/${branch}`} -f sha=${sha}`.quiet();
  await $`gh api -X PUT ${`${repo}/contents/${path}`} -f message=${title} -f branch=${branch} -f content=${content}`.quiet();
  const url = (
    await $`gh pr create -R ${site.repo} --base main --head ${branch} --title ${title} --body ${"Adds a note."}`.text()
  ).trim();
  await $`gh pr merge ${url} --auto --squash`.quiet();
  return url;
}

async function openInBrowser(url: string): Promise<void> {
  const command = {
    darwin: ["open", url],
    win32: ["rundll32", "url.dll,FileProtocolHandler", url],
  }[process.platform as string] ?? ["xdg-open", url];
  await $`${command}`.nothrow().quiet();
}

if (import.meta.main) {
  const args = process.argv.slice(2).join(" ");
  const text = (args || (process.stdin.isTTY ? "" : await Bun.stdin.text())).trim();
  if (!text) {
    console.error('Usage: bun run note "Your text"');
    process.exit(1);
  }

  console.log(`Site: ${await publish(text)}`);

  const compose = xComposeUrl(text);
  const length = xLength(text);
  if (length > X_LIMIT) console.log(`Too long for X: ${length} of ${X_LIMIT} characters.`);
  console.log(`X:    ${compose}`);
  await openInBrowser(compose);
}
