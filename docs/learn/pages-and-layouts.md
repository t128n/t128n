---
title: Pages and layouts
description: The route model, the HTML shell, article metadata, and generated social images.
section: Learn
order: 30
---

## The route model

Astro maps files in `src/pages/` to URLs. `index.astro` is `/`, `blog/index.astro` is `/blog/`, and `blog/[...slug].astro` serves one page per post. [Reference](../reference/routes.md) lists every published URL.

A dynamic route needs `getStaticPaths`. It reads the collection, keeps the published posts, and returns one path per entry.

```ts
import { getCollection } from "astro:content";
import { postSlug, publishedPosts } from "@/lib/posts";

const posts = publishedPosts(await getCollection("blog"));
const paths = posts.map((post) => ({ params: { slug: postSlug(post) } }));
```

[`publishedPosts`](../reference/posts.md#publishedposts) keeps drafts out of the generated paths and orders them newest first, so a draft has no page at all in production.

## The base layout

`src/layouts/base.astro` is the HTML shell. It loads the design system and site stylesheets, renders the document head, the skip link, the header, the main landmark with its content column, and the footer.

It accepts `title`, `description`, `type`, `publishedTime`, `modifiedTime`, and `noindex`. Every page uses the same header and footer shell.

## Shared components

`src/components/header.astro` renders the minimal header: only the
`t128n.dev` brand linking home, with no border or navigation items.
`src/components/footer.astro` renders the copyright line.
`src/components/post-list.astro` renders the plain hoverable writing rows used
on the homepage and blog index without card wrappers or a section heading.

`src/pages/design.astro` renders the unlisted app workspace specimen and
imports the shadcn primitives from `src/components/ui`. The unlisted Packy
preview screens use `src/layouts/app-preview.astro` and
`src/components/packy-shell.astro` for a focused sidebar app shell with warm
off-white tokens. All `/design/` routes and `/glyphs/` are excluded from the
sitemap.

## Article metadata

`src/layouts/article.astro` wraps a post. It renders the title, dates, optional description, the body inside `.prose`, and a back link.

The layout also emits a `BlogPosting` JSON-LD block and the Open Graph article timestamps. Both read from the post frontmatter, so metadata cannot drift from the visible page.

## Social images

Every page that exports a `title` gets an Open Graph image from `/og/<slug>.jpg`. The image is generated at build time from the page title and description.

```ts
import { generateOgSvg, renderOgImage } from "@/lib/og";

const svg: string = generateOgSvg({
  title: "Pages and layouts",
  description: "The route model and the HTML shell.",
});
const jpeg: Uint8Array = await renderOgImage({
  title: "Pages and layouts",
  description: "The route model and the HTML shell.",
});
```

[`generateOgSvg`](../reference/og.md#generateogsvg) wraps the title and description to the template. [`renderOgImage`](../reference/og.md#renderogimage) rasterises the SVG to a 1200-pixel-wide JPEG. [`ogSlug`](../reference/og.md#ogslug) turns a pathname into the slug under `/og/`; the layout and the route both call it, so an advertised image URL always names a generated file. A static page must export `title`, while a post gets its key from [`postSlug`](../reference/posts.md#postslug) through [`postUrl`](../reference/posts.md#posturl).

## What it unlocks

- [Discovery](./discovery.md) reuses the same metadata for feeds.
- [Design](./design.md) supplies the layout and reading styles the pages rely on.
