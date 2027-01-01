import { describe, expect, it } from "bun:test";
import { collectOgPages, generateOgSvg, ogSlug, renderOgImage } from "./og";

/** Width and height from the JPEG start-of-frame marker. */
function jpegSize(bytes: Uint8Array): { width: number; height: number } {
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) throw new Error("not a JPEG");

  let offset = 2;
  while (offset + 8 < bytes.length) {
    if (bytes[offset] !== 0xff) throw new Error(`expected a JPEG marker at byte ${offset}`);
    const marker = bytes[offset + 1]!;
    offset += 2;

    // Standalone markers carry no length field.
    if (marker === 0x01 || marker === 0xd8 || (marker >= 0xd0 && marker <= 0xd7)) continue;

    const length = (bytes[offset]! << 8) | bytes[offset + 1]!;
    if (marker === 0xda) break;

    // SOF0/1/2 and the other frame headers, excluding DHT, JPG, DAC.
    const isFrameHeader = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
    if (isFrameHeader) {
      return {
        width: (bytes[offset + 5]! << 8) | bytes[offset + 6]!,
        height: (bytes[offset + 3]! << 8) | bytes[offset + 4]!,
      };
    }

    offset += length;
  }

  throw new Error("no JPEG start-of-frame marker");
}

describe("og slug convention", () => {
  it("maps the root to index", () => {
    expect(ogSlug("/")).toBe("index");
  });

  it("treats an empty pathname as the root", () => {
    expect(ogSlug("")).toBe("index");
  });

  it("ignores a trailing slash", () => {
    expect(ogSlug("/glyphs/")).toBe("glyphs");
  });

  it("flattens nested segments with dashes", () => {
    expect(ogSlug("/blog/hello-world/")).toBe("blog-hello-world");
  });

  it("matches the blog and static page routes", () => {
    expect(ogSlug("/blog/2026-01-01-hello/")).toBe("blog-2026-01-01-hello");
    expect(ogSlug("/glyphs")).toBe("glyphs");
  });
});

describe("og path collision guard", () => {
  it("rejects two pathnames that flatten to the same slug", () => {
    expect(() =>
      collectOgPages([
        { pathname: "/blog/a/b/", title: "Nested segment" },
        { pathname: "/blog/a-b/", title: "Dashed segment" },
      ]),
    ).toThrow(
      'Open Graph slug collision: "/blog/a/b/" and "/blog/a-b/" both map to /og/blog-a-b.jpg',
    );
  });

  it("keeps distinct pathnames", () => {
    expect(
      collectOgPages([
        { pathname: "/", title: "Home" },
        { pathname: "/blog/hello/", title: "Hello" },
      ]),
    ).toEqual([
      { slug: "index", title: "Home" },
      { slug: "blog-hello", title: "Hello" },
    ]);
  });
});

/** The title lines and their font size in a generated SVG. */
function titleOf(svg: string): { fontSize: number; lines: string[] } {
  const group = svg.match(/<g transform[^>]*font-size="(\d+)"[^>]*>([\s\S]*?)<\/g>/)!;
  return {
    fontSize: Number(group[1]),
    lines: [...group[2]!.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((match) => match[1]!),
  };
}

describe("og image generation", () => {
  it("escapes the title and embeds the cover", () => {
    const svg = generateOgSvg({ title: "Hello & <World>" });

    expect(titleOf(svg).lines).toEqual(["Hello &amp; &lt;World&gt;"]);
    expect(svg).toContain('href="data:image/jpeg;base64,');
  });

  it("sets a longer title smaller and keeps every word", () => {
    const title = "Benchmarked my two-line concise prompt: 42% shorter answers";
    const short = titleOf(generateOgSvg({ title: "Notes" }));
    const long = titleOf(generateOgSvg({ title }));

    expect(short.lines).toEqual(["Notes"]);
    expect(long.fontSize).toBeLessThan(short.fontSize);
    expect(long.lines.join(" ")).toBe(title);
  });

  it("cuts a title that is too long after a whole word", () => {
    const title = "reproducible builds without stopping a delivery ".repeat(8).trim();
    const { lines } = titleOf(generateOgSvg({ title }));
    const text = lines.join(" ");

    expect(lines).toHaveLength(3);
    expect(text).toEndWith("…");
    expect(title).toStartWith(`${text.slice(0, -1)} `);
  });

  it("breaks a word that is wider than the page", () => {
    const title = `https://example.com/${"path".repeat(15)}`;
    const { lines } = titleOf(generateOgSvg({ title }));

    expect(lines.length).toBeGreaterThan(1);
    expect(lines.join("")).toBe(title);
  });

  it("leaves out emoji, which the font cannot draw", () => {
    expect(titleOf(generateOgSvg({ title: "Shipped 🎉 © 2026" })).lines).toEqual([
      "Shipped © 2026",
    ]);
  });

  it("renders a 1200x630 JPEG", async () => {
    const imageBytes = await renderOgImage({ title: "Test Article Title" });

    expect(imageBytes).toBeInstanceOf(Uint8Array);
    expect(jpegSize(imageBytes)).toEqual({ width: 1200, height: 630 });
  });
});
