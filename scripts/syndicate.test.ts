import { $ } from "bun";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from "bun:test";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseNote, syndicate } from "./syndicate";

const file = (body: string, extra = "") => `---\npublishedAt: 2026-01-01\n${extra}---\n\n${body}\n`;

describe("parseNote", () => {
  it("skips drafts", () => {
    expect(parseNote("a", file("Hi", "draft: true\n"))).toBeNull();
  });

  it("keeps paragraphs and mentions, and unwraps Markdown", () => {
    const body =
      "Made `packy` **faster** for @opencode.\n\n[packy.js.org](https://packy.js.org), [docs](https://example.com)";
    expect(parseNote("a", file(body))?.text).toBe(
      "Made packy faster for @opencode.\n\nhttps://packy.js.org, docs (https://example.com)",
    );
  });

  it("rejects an id that cannot be a git ref", () => {
    expect(() => parseNote("Hello World", file("Hi"))).toThrow("file name");
  });
});

describe("syndicate", () => {
  let dir: string;
  let cwd: string;
  let status = 201;
  let requests: Array<{ key: string | null; auth: string | null; body: unknown }> = [];
  let server: ReturnType<typeof Bun.serve>;

  beforeAll(() => {
    server = Bun.serve({
      port: 0,
      hostname: "127.0.0.1",
      async fetch(request) {
        requests.push({
          key: request.headers.get("Idempotency-Key"),
          auth: request.headers.get("Authorization"),
          body: await request.json(),
        });
        return new Response("{}", { status });
      },
    });
  });

  beforeEach(async () => {
    status = 201;
    requests = [];
    dir = await mkdtemp(join(tmpdir(), "syndicate-"));
    cwd = join(dir, "work");
    await $`git init -q --bare ${join(dir, "origin.git")}`;
    await $`git init -q ${cwd}`;
    await $`git remote add origin ${join(dir, "origin.git")}`.cwd(cwd);
    await Bun.write(join(cwd, "src/content/notes/live.md"), file("Live"));
    await Bun.write(join(cwd, "src/content/notes/later.md"), file("Later", "draft: true\n"));
    await $`git add -A`.cwd(cwd);
    await $`git -c user.name=t -c user.email=t@example.com -c commit.gpgsign=false commit -qm init`.cwd(
      cwd,
    );
  });

  afterEach(() => rm(dir, { recursive: true, force: true }));

  afterAll(() => server.stop(true));

  const run = () => syndicate({ cwd, url: `http://127.0.0.1:${server.port}/`, token: "secret" });

  it("sends each published note once", async () => {
    expect(await run()).toEqual(["live"]);
    expect(await run()).toEqual([]);
    expect(
      await $`git --git-dir ${join(dir, "origin.git")} cat-file -p refs/syndicated/live`.text(),
    ).toBe("Live");
    expect(requests).toEqual([
      {
        key: "note:live",
        auth: "Bearer secret",
        body: { base_text: "Live", destination: { kind: "all" } },
      },
    ]);
  });

  it("retries a note that Shoutrrr rejected", async () => {
    status = 500;
    await expect(run()).rejects.toThrow("500");
    status = 201;
    expect(await run()).toEqual(["live"]);
  });
});
