---
title: projects
description: The project list behind the projects page and the homepage rows.
section: Reference
order: 27
---

## Project

```ts
export interface Project {
  name: string;
  summary: string;
  icon: string;
  href?: string;
  featured?: boolean;
}
```

One project. `summary` is a single line in lower case without a full stop. `icon` names two files in `public/assets/`, the still `<icon>.webp` and the animation `<icon>-hover.webp`. Without `href` the project is a teaser: its row is not a link. `featured` also puts it on the homepage.

## ProjectGroup

```ts
export interface ProjectGroup {
  id: string;
  title: string;
  projects: Project[];
}
```

A labelled group on the projects page. `id` is the anchor of its heading.

## projectGroups

```ts
export declare const projectGroups: ProjectGroup[];
```

Every project, in the order the page shows them. To add one, copy its two images from `web/` in [t128n/assets](https://github.com/t128n/assets) to `public/assets/` and add an entry to `src/lib/projects.ts`. A test fails when an image is missing.

## featuredProjects

```ts
export declare function featuredProjects(groups?: ProjectGroup[]): Project[];
```

Returns the homepage rows: the featured projects in their order, with teasers last. `groups` defaults to [`projectGroups`](#projectgroups).

See [pages and layouts](../learn/pages-and-layouts.md#shared-components) for the pages that use them.
