---
title: Why this site
description: The problems this site solves and the constraints that shape every other page.
section: Learn
order: 10
---

## The problem

A personal site carries writing that should outlive the tool that published it. A database, a client-side framework, or a hosted editor adds moving parts that must keep working for the writing to keep working. Every dependency is a thing that can break before the text does.

The site solves this with a static build from files in the repository. The writing is Markdown, the pages are HTML, and the deploy is a copy of `dist/`.

## The constraints

Three constraints shape the rest of the docs.

- **Static output.** Every page is generated at build time. There is no server and no runtime database.
- **Semantic HTML.** Pages use elements for their meaning. Styling comes from [Tailwind CSS and shadcn/ui](./design.md#registry-theme) with theme tokens from the `@t128n` shadcn registry, not from a bespoke component system.
- **Content in the repository.** A post is a file under version control. Publishing is a commit.

## The site identity

The name, description, author, social links, and blog title live in one object. Every metadata tag, feed, and discovery file reads from it.

```ts
import { site } from "@/lib/site";

const feedTitle = site.title;
const author = site.author;
```

The object is described in [the `site` entry](../reference/site.md#site). It is the only place to change the site name.

## What it unlocks

- [Content](./content.md) explains how a post becomes a page.
- [Pages and layouts](./pages-and-layouts.md) explains the HTML shell and metadata.
- [Discovery](./discovery.md) explains the feeds and files that describe the site.
- [Glyphs](./glyphs.md) explains the wordmark typeface.
- [Design](./design.md) explains the registry theme, the one installed component, and the reading styles.
