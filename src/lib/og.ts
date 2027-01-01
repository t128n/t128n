import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { Resvg, type ResvgRenderOptions } from "@resvg/resvg-js";
import { Liquid } from "liquidjs";
import { site } from "@/lib/site";
import ogSvgTemplate from "@/assets/og.svg?raw";

const liquid = new Liquid();

// Paths start at the project root, because the build bundles this module elsewhere.
const coverPath = resolve("src/assets/og-cover.jpg");

// resvg cannot read the WOFF2 files the pages use. Without system fonts, every machine renders the same image.
const font: ResvgRenderOptions["font"] = {
  loadSystemFonts: false,
  fontFiles: [resolve("src/assets/Geist-Bold.ttf")],
};

/**
 * The single Open Graph route convention: a pathname becomes the slug under
 * `/og/`, so `/` is `index` and `/blog/hello-world/` is `blog-hello-world`.
 */
export function ogSlug(pathname: string): string {
  const trimmed = pathname.replace(/^\/+|\/+$/g, "");
  return trimmed === "" ? "index" : trimmed.replace(/\//g, "-");
}

/**
 * Collect the pages that get a generated Open Graph image, one per pathname.
 *
 * `ogSlug` flattens `/` to `-`, so `/blog/a/b/` and `/blog/a-b/` both become
 * `blog-a-b`. The route turns this list into static paths, where a duplicate
 * slug means one image silently replaces the other. Throw instead, naming the
 * slug and both pathnames, so the build fails where the ambiguity starts.
 */
export function collectOgPages(
  sources: Array<{ pathname: string; title: string }>,
): Array<{ slug: string; title: string }> {
  const pages = new Map<string, { pathname: string; page: { slug: string; title: string } }>();

  for (const { pathname, title } of sources) {
    const slug = ogSlug(pathname);
    const existing = pages.get(slug);
    if (existing) {
      throw new Error(
        `Open Graph slug collision: "${existing.pathname}" and "${pathname}" both map to /og/${slug}.jpg. Rename one path or change the slug convention so both images stay distinct.`,
      );
    }
    pages.set(slug, { pathname, page: { slug, title } });
  }

  return [...pages.values()].map(({ page }) => page);
}

function escapeXml(unsafe: string): string {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      case "'":
        return "&apos;";
      case '"':
        return "&quot;";
      default:
        return c;
    }
  });
}

/** The free part of the page on the cover, clear of its edges and the fingers. */
const titleArea = { x: 80, width: 1040, centerY: 490, height: 205 };
const titleSizes = [150, 128, 108, 92, 80, 70, 62, 54, 48];
const lineHeight = 1.1;

/** The width of a line at a font size, measured with the font that draws it. */
function textWidth(text: string, fontSize: number): number {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"><text font-family="Geist" font-weight="700" font-size="${fontSize}">${escapeXml(text)}</text></svg>`;
  return new Resvg(svg, { font }).getBBox()?.width ?? 0;
}

const fits = (text: string, fontSize: number) => textWidth(text, fontSize) <= titleArea.width;

/** Fill the lines that the area holds at a font size. `rest` is what did not fit. */
function wrapTitle(title: string, fontSize: number): { lines: string[]; rest: string[] } {
  const maxLines = Math.floor(titleArea.height / (fontSize * lineHeight));
  const rest = title.split(/\s+/);
  const lines: string[] = [];

  while (rest.length > 0 && lines.length < maxLines) {
    let line = rest[0]!;
    if (!fits(line, fontSize)) break;
    rest.shift();
    while (rest.length > 0 && fits(`${line} ${rest[0]}`, fontSize)) line += ` ${rest.shift()}`;
    lines.push(line);
  }

  return { lines, rest };
}

/** Split a word, such as a URL, into parts that each fit on one line. */
function breakWord(word: string, fontSize: number): string[] {
  const parts = [""];
  for (const character of word) {
    if (fits(parts.at(-1) + character, fontSize)) parts[parts.length - 1] += character;
    else parts.push(character);
  }
  return parts;
}

/** Set the title as large as it fits. At the smallest size, break long words and end with an ellipsis. */
function fitTitle(title: string): { fontSize: number; lines: string[] } {
  // The font has no emoji and would draw a box for each one.
  const text = title.replace(/\p{RGI_Emoji}/gv, "").trim();

  for (const fontSize of titleSizes) {
    const { lines, rest } = wrapTitle(text, fontSize);
    if (rest.length === 0) return { fontSize, lines };
  }

  const fontSize = titleSizes.at(-1)!;
  const words = text.split(/\s+/).flatMap((word) => breakWord(word, fontSize));
  const { lines, rest } = wrapTitle(words.join(" "), fontSize);
  if (rest.length > 0) {
    let last = lines.pop()!;
    while (last.includes(" ") && !fits(`${last}…`, fontSize)) {
      last = last.slice(0, last.lastIndexOf(" "));
    }
    lines.push(`${last.replace(/[\s.,;:…]+$/, "")}…`);
  }
  return { fontSize, lines };
}

export function generateOgSvg({
  title,
  siteName = site.title,
}: {
  title: string;
  siteName?: string;
}): string {
  const { fontSize, lines } = fitTitle(title);
  const leading = fontSize * lineHeight;
  // The baseline sits about a third of the font size below the middle of a line.
  const firstBaseline = titleArea.centerY - ((lines.length - 1) * leading) / 2 + fontSize * 0.35;

  return liquid.parseAndRenderSync(ogSvgTemplate, {
    cover: `data:image/jpeg;base64,${readFileSync(coverPath, "base64")}`,
    site_name: escapeXml(siteName),
    font_size: fontSize,
    title_lines: lines
      .map(
        (line, i) =>
          `<text x="${titleArea.x}" y="${(firstBaseline + i * leading).toFixed(1)}">${escapeXml(line)}</text>`,
      )
      .join("\n        "),
  });
}

export async function renderOgImage({ title }: { title: string }): Promise<Uint8Array> {
  const png = new Resvg(generateOgSvg({ title }), { font }).render().asPng();

  return await new Bun.Image(png).jpeg({ quality: 85 }).bytes();
}
