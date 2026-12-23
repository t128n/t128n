import type { Loader } from "astro/loaders";

interface ShoutrrrPost {
  id: string;
  base_text: string | null;
  source_post_id: string | null;
  published_at: string | null;
  targets: Array<{ platform: string; status: string }>;
}

interface PostPage {
  data: ShoutrrrPost[];
  pagination: { next_cursor: string | null };
}

interface PostDetail {
  post: { mentions: Array<{ id: string; label: string; handles?: Record<string, string> }> };
}

export interface ShoutrrrNote {
  id: string;
  text: string;
  publishedAt: string;
}

const MENTION = /\{\{mention:([\w-]+)\}\}/g;

/** Chat channels are not public, so a post that only went there is not a note. */
const isPublic = (post: ShoutrrrPost) =>
  post.targets.some((target) => target.status === "published" && target.platform !== "discord");

/** `2026-12-23-` plus the first words of the text. */
function noteId(text: string, publishedAt: string): string {
  const words = text
    .replace(/https?:\/\/\S+/g, "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f'’]/g, "")
    .toLowerCase()
    .match(/[a-z0-9]+/g);
  return [new Date(publishedAt).toISOString().slice(0, 10), ...(words ?? []).slice(0, 6)].join("-");
}

/** Read every published post from Shoutrrr, oldest first. Any failed request rejects. */
export async function fetchShoutrrrNotes({
  url,
  token,
}: {
  url: string;
  token: string;
}): Promise<ShoutrrrNote[]> {
  const get = async <T>(path: string): Promise<T> => {
    const response = await fetch(`${url.replace(/\/+$/, "")}/api/v1/${path}`, {
      headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
      redirect: "error",
      signal: AbortSignal.timeout(30_000),
    });
    if (!response.ok) throw new Error(`Shoutrrr answered ${response.status} for ${path}.`);
    return (await response.json()) as T;
  };

  const posts: ShoutrrrPost[] = [];
  for (const status of ["published", "partial"]) {
    let cursor: string | null = null;
    do {
      const query = new URLSearchParams({ status, per_page: "100", ...(cursor ? { cursor } : {}) });
      const page: PostPage = await get<PostPage>(`posts?${query}`);
      posts.push(...page.data);
      cursor = page.pagination.next_cursor;
    } while (cursor);
  }

  const notes: ShoutrrrNote[] = [];
  const ids = new Set<string>();
  const ordered = posts
    // A post with a source is Shoutrrr's own copy of another post.
    .filter((post) => post.published_at && !post.source_post_id && isPublic(post))
    .toSorted((a, b) => Date.parse(a.published_at!) - Date.parse(b.published_at!));

  for (const post of ordered) {
    let text = (post.base_text ?? "").trim();
    if (text.search(MENTION) !== -1) {
      const { mentions } = (await get<PostDetail>(`posts/${post.id}`)).post;
      const names = new Map(mentions.map((m) => [m.id, m.handles?.x || m.label]));
      text = text.replace(MENTION, (raw, name: string) => names.get(name) ?? raw);
    }
    if (!text) continue;

    // Oldest first, so a later post never changes the address of an earlier one.
    const base = noteId(text, post.published_at!);
    let id = base;
    for (let n = 2; ids.has(id); n++) id = `${base}-${n}`;
    ids.add(id);
    notes.push({ id, text, publishedAt: post.published_at! });
  }
  return notes;
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Render plain post text as HTML: paragraphs, line breaks, and links. */
export function textToHtml(text: string): string {
  return text
    .split(/\n{2,}/)
    .map((paragraph) => {
      const html = paragraph
        .split(/(https?:\/\/[^\s<>"]*[^\s<>".,;:!?)\]'’])/)
        .map((part, index) =>
          index % 2 === 1
            ? `<a href="${escapeHtml(part)}">${escapeHtml(part.replace(/^https?:\/\//, ""))}</a>`
            : escapeHtml(part).replace(/\n/g, "<br>"),
        )
        .join("");
      return `<p>${html}</p>`;
    })
    .join("\n");
}

/**
 * Add published Shoutrrr posts to the entries of a local loader. Without
 * `SHOUTRRR_TOKEN` only the local entries load. A failed request fails the
 * build, so an outage cannot deploy a site without its notes.
 */
export function withShoutrrr(local: Loader): Loader {
  return {
    name: "notes-with-shoutrrr",
    async load(context) {
      await local.load(context);

      const token = process.env.SHOUTRRR_TOKEN;
      if (!token) {
        context.logger.info("SHOUTRRR_TOKEN is not set. Loading local notes only.");
        return;
      }

      const url = process.env.SHOUTRRR_URL || "https://app.shoutrrr.com";
      const notes = await fetchShoutrrrNotes({ url, token });
      for (const { id, text, publishedAt } of notes) {
        if (context.store.has(id)) throw new Error(`Note "${id}" exists locally and in Shoutrrr.`);
        const data = await context.parseData({ id, data: { publishedAt } });
        context.store.set({ id, data, body: text, rendered: { html: textToHtml(text) } });
      }
      context.logger.info(`Loaded ${notes.length} notes from Shoutrrr.`);
    },
  };
}
