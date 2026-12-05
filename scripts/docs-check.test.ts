import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "bun:test";
import {
  checkAll,
  checkCoverage,
  checkCrossLinks,
  checkLinks,
  checkReferenceToLearn,
  readFences,
  root,
} from "./docs-check";

const format = (problems: ReturnType<typeof checkAll>) =>
  problems.map((problem) => `${problem.rule}: ${problem.file}: ${problem.detail}`).join("\n");

describe("docs", () => {
  it("passes every structural check", () => {
    expect(format(checkAll())).toBe("");
  });

  it("has no broken links or anchors", () => {
    expect(format(checkLinks())).toBe("");
  });

  it("links every export mention in Learn and quick starts", () => {
    expect(format(checkCrossLinks())).toBe("");
  });

  it("links every Reference page to Learn", () => {
    expect(format(checkReferenceToLearn())).toBe("");
  });

  it("covers every public export exactly once", () => {
    expect(format(checkCoverage())).toBe("");
  });

  it("type-checks every TypeScript example", () => {
    const dir = join(root, ".docs-check");
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir);

    const fences = readFences().filter((fence) => fence.lang === "ts");

    // Declarations in one Reference page belong to one module, so they are
    // checked together. Learn examples are independent snippets.
    const reference = new Map<string, string[]>();
    const snippets: string[] = [];
    for (const fence of fences) {
      if (fence.path.includes(`${join(root, "docs", "reference")}`)) {
        reference.set(fence.path, [...(reference.get(fence.path) ?? []), fence.body]);
      } else {
        snippets.push(fence.body);
      }
    }

    const files: string[] = [...snippets];
    for (const blocks of reference.values()) {
      const imports = new Set<string>();
      const merged = blocks
        .flatMap((block) => block.split("\n"))
        .filter((line) => {
          if (!line.startsWith("import ")) return true;
          if (imports.has(line)) return false;
          imports.add(line);
          return true;
        })
        .join("\n");
      files.push(merged);
    }

    files.forEach((body, index) => {
      writeFileSync(join(dir, `example-${index}.ts`), body);
    });
    writeFileSync(
      join(dir, "tsconfig.json"),
      JSON.stringify({
        extends: "../tsconfig.json",
        include: ["../.astro/types.d.ts", "./*.ts"],
      }),
    );

    const result = Bun.spawnSync([
      join(root, "node_modules/.bin/tsc"),
      "-p",
      join(dir, "tsconfig.json"),
    ]);
    const output = `${result.stdout.toString()}${result.stderr.toString()}`.trim();
    rmSync(dir, { recursive: true, force: true });

    expect(output).toBe("");
  }, 60_000);
});
