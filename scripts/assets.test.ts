import { expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { assetCopies } from "./assets";

test("copies project icons, known images and root files, and skips what the site never used", () => {
  const dir = mkdtempSync(join(tmpdir(), "assets-"));
  const touch = (path: string) => {
    mkdirSync(join(dir, path, ".."), { recursive: true });
    writeFileSync(join(dir, path), "");
  };
  for (const file of ["web/rel.webp", "web/unused.webp", "web/favicon.ico", "card/card.png"]) {
    touch(`source/${file}`);
  }
  touch("site/public/assets/card.png");
  touch("site/public/assets/t128n.png");

  const copies = assetCopies(join(dir, "source"), join(dir, "site"));
  rmSync(dir, { recursive: true });

  expect(
    copies.map(({ from, to }) => [from, to].map((path) => path.slice(dir.length + 1))),
  ).toEqual([
    ["source/card/card.png", "site/public/assets/card.png"],
    ["source/web/rel.webp", "site/public/assets/rel.webp"],
    ["source/web/favicon.ico", "site/public/favicon.ico"],
  ]);
});
