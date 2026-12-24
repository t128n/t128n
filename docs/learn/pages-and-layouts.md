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

`src/layouts/base.astro` is the HTML shell. It loads the design system and site stylesheets, renders the document head, the skip link, the header, and the main landmark with its single narrow column (about 42rem). An inline script sets the `dark` class from `prefers-color-scheme`.

It accepts `title`, `description`, `type`, `publishedTime`, `modifiedTime`, and `noindex`. Every page uses the same header; there is no footer.

## Shared components

`src/components/header.astro` renders the plain-text `t128n` brand linking home. There is no navigation bar.
`src/components/post-list.astro` renders the hairline-separated writing rows (title left, date right) used on the homepage and the blog index.

The homepage shows the brand, the author name as its heading, the site description, a "Projects" label with selected projects, the three latest notes once one is published, and an "Elsewhere" label with GitHub, X, and Email links. It does not list posts or link to `/blog/`. The blog index shows a "Writing" heading, the description, and the hairline-separated post rows. `/glyphs/` uses the stock shadcn `button` from `src/components/ui/button.tsx` and is excluded from the sitemap along with `/404/`.

## Article metadata

`src/layouts/article.astro` wraps a post. It renders the title, optional description, a date line, the body inside `.prose`, and a "← Writing" back link above the title. The date line shows published and updated dates, followed by a hairline.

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
