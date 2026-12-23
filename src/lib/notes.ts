import type { CollectionEntry } from "astro:content";

export type Note = CollectionEntry<"notes">;

/** The notes a build publishes, newest first. */
export function publishedNotes(notes: Note[], production = import.meta.env.PROD): Note[] {
  return notes
    .filter((note) => !production || !note.data.draft)
    .toSorted((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());
}

export function noteUrl(note: Note): string {
  return `/notes/${note.id}/`;
}

/** The note as one line of plain text, cut at a word boundary. Notes have no title, so this stands in for one. */
export function noteExcerpt(note: Note, maxLength = 80): string {
  const text = (note.body ?? "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[`*]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= maxLength) return text;

  const cut = text.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(" ");
  return `${lastSpace > 0 ? cut.slice(0, lastSpace) : cut}…`;
}
