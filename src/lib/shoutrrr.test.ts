import { afterAll, beforeAll, beforeEach, describe, expect, it } from "bun:test";
import { fetchShoutrrrNotes, textToHtml } from "./shoutrrr";

const post = (id: string, base_text: string, published_at: string, extra = {}) => ({
  id,
  base_text,
  published_at,
  source_post_id: null,
  targets: [{ platform: "x", status: "published" }],
  ...extra,
});

describe("fetchShoutrrrNotes", () => {
  let server: ReturnType<typeof Bun.serve>;
  let pages: Record<string, unknown[][]>;
  let status = 200;

  beforeAll(() => {
    server = Bun.serve({
      port: 0,
      hostname: "127.0.0.1",
      fetch(request) {
        const { pathname, searchParams } = new URL(request.url);
        if (request.headers.get("Authorization") !== "Bearer secret") {
          return new Response("{}", { status: 401 });
        }
        if (status !== 200) return new Response("{}", { status });
        if (pathname === "/api/v1/posts/m") {
          return Response.json({
            post: { mentions: [{ id: "oc", label: "OpenCode", handles: { x: "@opencode" } }] },
          });
        }
        const index = Number(searchParams.get("cursor") ?? 0);
        const all = pages[searchParams.get("status")!] ?? [[]];
        return Response.json({
          data: all[index],
          pagination: { next_cursor: index + 1 < all.length ? String(index + 1) : null },
        });
      },
    });
  });
  beforeEach(() => {
    status = 200;
    pages = {};
  });
  afterAll(() => server.stop(true));

  const load = () =>
    fetchShoutrrrNotes({ url: `http://127.0.0.1:${server.port}/`, token: "secret" });

  it("reads every page, oldest first, with readable stable ids", async () => {
    pages.published = [
      [post("c", "Same words", "2026-01-02T10:00:00+00:00")],
      [
        post("b", "Same words", "2026-01-02T09:00:00+00:00"),
        post("a", "I’ve shipped packy!", "2026-01-01T09:00:00+00:00"),
      ],
    ];
    expect((await load()).map((note) => note.id)).toEqual([
      "2026-01-01-ive-shipped-packy",
      "2026-01-02-same-words",
      "2026-01-02-same-words-2",
    ]);
  });

  it("skips posts that are not public, copies, and empty posts", async () => {
    const at = "2026-01-01T09:00:00+00:00";
    pages.partial = [
      [
        post("1", "Chat only", at, { targets: [{ platform: "discord", status: "published" }] }),
        post("2", "Failed on X", at, { targets: [{ platform: "x", status: "failed" }] }),
        post("3", "Deleted on X", at, { targets: [{ platform: "x", status: "deleted" }] }),
        post("4", "Copy", at, { source_post_id: "9" }),
        post("5", " ", at),
        post("6", "Kept", at),
      ],
    ];
    expect((await load()).map((note) => note.text)).toEqual(["Kept"]);
  });

  it("replaces mention tokens with the X handle", async () => {
    pages.published = [[post("m", "For {{mention:oc}}", "2026-01-01T09:00:00+00:00")]];
    expect((await load())[0]?.text).toBe("For @opencode");
  });

  it("rejects when Shoutrrr answers with an error", async () => {
    status = 503;
    let message = "";
    await load().catch((error: Error) => (message = error.message));
    expect(message).toContain("503");
  });
});

describe("textToHtml", () => {
  it("escapes HTML and keeps paragraphs and line breaks", () => {
    expect(textToHtml("a <b> & c\nd\n\ne")).toBe("<p>a &lt;b&gt; &amp; c<br>d</p>\n<p>e</p>");
  });

  it("links URLs without the closing punctuation", () => {
    expect(textToHtml("See https://packy.js.org/?a=1&b=2.")).toBe(
      '<p>See <a href="https://packy.js.org/?a=1&amp;b=2">packy.js.org/?a=1&amp;b=2</a>.</p>',
    );
  });
});
