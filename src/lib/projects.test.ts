import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { featuredProjects, projectGroups } from "./projects";

const projects = projectGroups.flatMap((group) => group.projects);

describe("projectGroups", () => {
  test("has a still and a hover image for every project", () => {
    const files = projects.flatMap(({ icon }) => [`${icon}.webp`, `${icon}-hover.webp`]);
    expect(files.filter((file) => !existsSync(`public/assets/${file}`))).toEqual([]);
  });

  test("lists no project, icon or link twice", () => {
    for (const key of ["name", "icon", "href"] as const) {
      const values = projects.flatMap((project) => project[key] ?? []);
      expect(new Set(values).size).toBe(values.length);
    }
  });
});

describe("featuredProjects", () => {
  test("keeps featured projects and puts those without a link last", () => {
    const project = (name: string, more = {}) => ({ name, summary: "", icon: name, ...more });
    const groups = [
      {
        id: "a",
        title: "A",
        projects: [
          project("soon", { featured: true }),
          project("hidden", { href: "https://a.test" }),
          project("live", { featured: true, href: "https://b.test" }),
        ],
      },
    ];
    expect(featuredProjects(groups).map(({ name }) => name)).toEqual(["live", "soon"]);
  });
});
