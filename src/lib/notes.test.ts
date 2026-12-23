import { describe, expect, it } from "bun:test";
import type { Note } from "./notes";
import { noteExcerpt, noteUrl, publishedNotes } from "./notes";

function createMockNote(id: string, publishedAt: string, { draft = false, body = "" } = {}): Note {
  return {
    id,
    collection: "notes",
    body,
    data: { publishedAt: new Date(publishedAt), draft },
  } as unknown as Note;
}

describe("publishedNotes", () => {
  const older = createMockNote("older", "2026-01-01T08:00:00Z");
  const newer = createMockNote("newer", "2026-01-01T09:00:00Z");
  const draft = createMockNote("draft", "2026-06-01T00:00:00Z", { draft: true });

  it("drops drafts and sorts newest first in production", () => {
    expect(publishedNotes([older, draft, newer], true).map((note) => note.id)).toEqual([
      "newer",
      "older",
    ]);
  });

  it("keeps drafts outside production", () => {
    expect(publishedNotes([older, newer, draft], false).map((note) => note.id)).toEqual([
      "draft",
      "newer",
      "older",
    ]);
  });
});

describe("noteUrl", () => {
  it("builds the permalink from the note id", () => {
    expect(noteUrl(createMockNote("hello", "2026-01-01"))).toBe("/notes/hello/");
  });
});

describe("noteExcerpt", () => {
  const excerpt = (body: string, maxLength?: number) =>
    noteExcerpt(createMockNote("note", "2026-01-01", { body }), maxLength);

  it("strips Markdown and collapses whitespace", () => {
    expect(excerpt("Made `packy` **faster**.\n\nSee [the repo](https://example.com).")).toBe(
      "Made packy faster. See the repo.",
    );
  });

  it("cuts long text at a word boundary", () => {
    expect(excerpt("one two three four", 10)).toBe("one two…");
  });

  it("leaves short text alone", () => {
    expect(excerpt("one two", 10)).toBe("one two");
  });
});
