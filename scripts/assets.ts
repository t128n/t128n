import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { projectGroups } from "../src/lib/projects";

/** Files the site serves from its root instead of `/assets/`. */
const ROOT_FILES = ["favicon.ico", "apple-touch-icon.png"];

export interface AssetCopy {
  from: string;
  to: string;
}

/** The files to copy from a checkout of t128n/assets: page versions of every project icon, and a new version of each image the site has. */
export function assetCopies(source: string, site: string): AssetCopy[] {
  const icons = projectGroups.flatMap((group) => group.projects.map((project) => project.icon));
  const names = new Set([
    ...readdirSync(join(site, "public/assets")),
    ...icons.flatMap((icon) => [`${icon}.webp`, `${icon}-hover.webp`]),
  ]);
  const find = (name: string) =>
    [
      join(source, "web", name),
      join(source, basename(name, ".png"), name),
      join(source, "portrait", name),
    ].find((path) => existsSync(path));

  return [
    ...[...names].map((name) => ({ name, to: join(site, "public/assets", name) })),
    ...ROOT_FILES.map((name) => ({ name, to: join(site, "public", name) })),
  ].flatMap(({ name, to }) => {
    const from = find(name);
    return from ? [{ from, to }] : [];
  });
}

if (import.meta.main) {
  const source = process.argv[2];
  if (!source || !existsSync(join(source, "web"))) {
    console.error("usage: bun run assets <path to a checkout of t128n/assets>");
    process.exit(1);
  }
  for (const { from, to } of assetCopies(resolve(source), resolve(import.meta.dir, ".."))) {
    const bytes = readFileSync(from);
    if (existsSync(to) && bytes.equals(readFileSync(to))) continue;
    writeFileSync(to, bytes);
    console.log(basename(to));
  }
}
