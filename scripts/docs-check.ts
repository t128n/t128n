import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

export const root = resolve(import.meta.dir, "..");
export const docsDir = join(root, "docs");

export const SECTIONS = ["Quick start", "Learn", "Guides", "Reference"] as const;

const DOC_DIRS = ["quick-start", "learn", "guides", "reference"];

export interface DocFile {
  slug: string;
  path: string;
  section: (typeof SECTIONS)[number];
  content: string;
  body: string;
  headings: string[];
  links: string[];
}

export interface Fence {
  lang: string;
  body: string;
  path: string;
  index: number;
}

function walk(dir: string): string[] {
  try {
    return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const path = join(dir, entry.name);
      return entry.isDirectory() ? walk(path) : [path];
    });
  } catch {
    return [];
  }
}

/** GitHub-style heading anchor, close enough for the anchors this repo writes. */
export function slugify(text: string): string {
  return text
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .replace(/\s+/g, "-");
}

/** Drop fenced code so headings and links inside examples are not parsed. */
function withoutFences(markdown: string): string {
  return markdown.replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1[^\n]*$/gm, "");
}

function parseFrontmatter(source: string): { data: Record<string, string>; body: string } {
  const match = source.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) return { data: {}, body: source };
  const data: Record<string, string> = {};
  for (const line of match[1]!.split("\n")) {
    const field = line.match(/^([A-Za-z_][\w]*):\s*(.*)$/);
    if (field) data[field[1]!] = field[2]!.replace(/^["']|["']$/g, "");
  }
  return { data, body: source.slice(match[0].length) };
}

export function readDocs(): DocFile[] {
  return DOC_DIRS.flatMap((dir) => walk(join(docsDir, dir)))
    .filter((path) => /\.mdx?$/.test(path))
    .map((path) => {
      const source = readFileSync(path, "utf8");
      const { data, body } = parseFrontmatter(source);
      const prose = withoutFences(body);
      const seen = new Map<string, number>();
      const headings = [...prose.matchAll(/^(#{2,6})\s+(.+)$/gm)].map((match) => {
        const base = slugify(match[2]!);
        const count = seen.get(base) ?? 0;
        seen.set(base, count + 1);
        return count === 0 ? base : `${base}-${count}`;
      });
      const links = [...prose.matchAll(/\[[^\]]*\]\(([^)\s]+)\)/g)].map((match) => match[1]!);
      const slug = relative(docsDir, path).replace(/\.mdx?$/, "");
      return {
        slug,
        path,
        section: data.section as DocFile["section"],
        content: source,
        body,
        headings,
        links,
      };
    });
}

export function readFences(docs = readDocs()): Fence[] {
  return docs.flatMap((doc) => {
    const fences: Fence[] = [];
    for (const match of doc.body.matchAll(/^(```|~~~)([^\n]*)\n([\s\S]*?)^\1[^\n]*$/gm)) {
      fences.push({
        lang: (match[2] ?? "").trim().split(/\s+/)[0] ?? "",
        body: match[3] ?? "",
        path: doc.path,
        index: fences.length,
      });
    }
    return fences;
  });
}

const EXPORT_PATTERN =
  /^export\s+(?:async\s+)?(?:const|let|var|function|class|type|interface)\s+([A-Za-z_$][\w$]*)/gm;

export function exportsOf(path: string): string[] {
  return [...readFileSync(path, "utf8").matchAll(EXPORT_PATTERN)].map((match) => match[1]!);
}

/** Entries are the level-two headings of a Reference page. */
export function entriesOf(doc: DocFile): string[] {
  return [...withoutFences(doc.body).matchAll(/^##\s+(.+)$/gm)].map((match) => match[1]!.trim());
}

/** Headings of a Markdown file, so links can be checked without a site build. */
function headingsOf(path: string): string[] {
  const source = readFileSync(path, "utf8");
  const prose = withoutFences(parseFrontmatter(source).body);
  const seen = new Map<string, number>();
  return [...prose.matchAll(/^(#{2,6})\s+(.+)$/gm)].map((match) => {
    const base = slugify(match[2]!);
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  });
}

export interface Problem {
  rule: string;
  file: string;
  detail: string;
}

export function checkLinks(docs = readDocs()): Problem[] {
  const problems: Problem[] = [];

  for (const doc of docs) {
    for (const link of doc.links) {
      if (/^(https?:|mailto:)/.test(link)) continue;
      const [rawPath, hash] = link.split("#");
      const target = rawPath ? resolve(dirname(doc.path), rawPath) : doc.path;

      try {
        readFileSync(target);
      } catch {
        problems.push({ rule: "links", file: doc.path, detail: `${link} names no file` });
        continue;
      }
      if (hash && target.endsWith(".md") && !headingsOf(target).includes(hash)) {
        problems.push({ rule: "links", file: doc.path, detail: `${link} names no anchor` });
      }
    }
  }
  return problems;
}

/** Every export mention in a quick start or Learn page links to its Reference entry. */
export function checkCrossLinks(docs = readDocs()): Problem[] {
  const problems: Problem[] = [];
  const exports = new Set(
    ["site", "posts", "glyphs", "og"].flatMap((name) =>
      exportsOf(join(root, `src/lib/${name}.ts`)),
    ),
  );
  const checked = docs.filter(
    (doc) => doc.section === "Quick start" || doc.section === "Learn" || doc.section === "Guides",
  );

  for (const doc of checked) {
    const prose = withoutFences(doc.body).replace(/\[[^\]]*\]\([^)]+\)/g, " ");
    for (const match of prose.matchAll(/`([^`]+)`/g)) {
      const name = match[1]!;
      if (exports.has(name)) {
        problems.push({
          rule: "cross-links",
          file: doc.path,
          detail: `\`${name}\` is not linked to its entry`,
        });
      }
    }
  }
  return problems;
}

export function checkReferenceToLearn(docs = readDocs()): Problem[] {
  return docs
    .filter((doc) => doc.section === "Reference")
    .filter((doc) => !doc.links.some((link) => link.includes("learn/")))
    .map((doc) => ({ rule: "cross-links", file: doc.path, detail: "no link to Learn" }));
}

export function checkCoverage(docs = readDocs()): Problem[] {
  const problems: Problem[] = [];
  const seen = new Map<string, string>();
  const modules = ["site", "posts", "glyphs", "glyph-editor", "og", "text", "humans"];

  for (const module of modules) {
    const doc = docs.find((entry) => entry.slug === `reference/${module}`);
    if (!doc) {
      problems.push({
        rule: "coverage",
        file: `src/lib/${module}.ts`,
        detail: "no Reference page",
      });
      continue;
    }
    const expected = exportsOf(join(root, `src/lib/${module}.ts`)).toSorted();
    const actual = entriesOf(doc).toSorted();
    for (const name of expected) {
      if (!actual.includes(name)) {
        problems.push({
          rule: "coverage",
          file: doc.path,
          detail: `export ${name} has no entry`,
        });
      }
    }
    for (const name of actual) {
      if (!expected.includes(name)) {
        problems.push({
          rule: "coverage",
          file: doc.path,
          detail: `entry ${name} is not a public export`,
        });
      }
      if (seen.has(name)) {
        problems.push({
          rule: "coverage",
          file: doc.path,
          detail: `entry ${name} duplicates ${seen.get(name)}`,
        });
      }
      seen.set(name, doc.path);
    }
  }
  return problems;
}

export function checkExamples(fences = readFences()): Problem[] {
  const problems: Problem[] = [];
  for (const fence of fences) {
    if (!fence.lang || ["sh", "md", "json", "text", "yaml"].includes(fence.lang)) continue;
    if (fence.lang !== "ts") {
      problems.push({
        rule: "examples",
        file: fence.path,
        detail: `unchecked \`\`\`${fence.lang} block`,
      });
    }
  }
  return problems;
}

export function checkAll(): Problem[] {
  return [
    ...checkLinks(),
    ...checkCrossLinks(),
    ...checkReferenceToLearn(),
    ...checkCoverage(),
    ...checkExamples(),
  ];
}
