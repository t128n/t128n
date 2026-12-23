import { describe, expect, it } from "bun:test";
import { noteFile, noteSlug, xComposeUrl, xLength } from "./note";

describe("noteSlug", () => {
  it("uses the first six words without punctuation and links", () => {
    expect(noteSlug("I’ve shipped packy! https://packy.js.org Now for a nap")).toBe(
      "ive-shipped-packy-now-for-a",
    );
  });

  it("rejects text without words", () => {
    expect(() => noteSlug("https://packy.js.org")).toThrow("words");
  });
});

describe("noteFile", () => {
  it("writes the date and keeps line breaks", () => {
    expect(noteFile("a\nb\n\nc", new Date("2026-01-01T09:00:00Z"))).toBe(
      "---\npublishedAt: 2026-01-01T09:00:00.000Z\n---\n\na  \nb\n\nc\n",
    );
  });
});

describe("xLength", () => {
  it("counts a link as 23 characters", () => {
    expect(xLength("See https://example.com/a/very/long/path/that/goes/on")).toBe(27);
  });
});

describe("xComposeUrl", () => {
  it("encodes the text", () => {
    expect(xComposeUrl("42% & @a\n#b")).toBe(
      "https://x.com/intent/post?text=42%25%20%26%20%40a%0A%23b",
    );
  });
});
