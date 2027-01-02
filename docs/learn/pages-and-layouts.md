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

`src/layouts/base.astro` is the HTML shell. It loads the site stylesheet, renders the document head, the skip link, the header, and the main landmark with its single narrow column (45rem). The stylesheet follows `prefers-color-scheme` without a script.

It accepts `title`, `description`, `type`, `publishedTime`, `modifiedTime`, `noindex`, and `image`. Every page but the homepage shows the header; there is no footer.

## Shared components

`src/components/header.astro` renders the author name linking home and links to the projects and the notes. The homepage skips it, because its heading is the name.
`src/components/post-list.astro` renders the writing rows (date, then title) used on the blog index.
`src/components/hover-images.astro` holds the script that plays the hover animations on the homepage and the projects page.

The homepage shows the author name with the avatar as its heading, the site description, the GitHub, X, and Email links, a "Projects" label with selected projects and their icons, a last row for a project that is "coming soon", a link to all projects, and the three latest notes once one is published. It does not list posts or link to `/blog/`. The projects page shows every project in labelled groups, with a larger icon beside its name and summary. Both pages read [`projectGroups`](../reference/projects.md#projectgroups). The blog index shows a "Writing" heading, the description, and the post rows. `/glyphs/` is excluded from the sitemap along with `/404/`.

## Article metadata

`src/layouts/article.astro` wraps a post. It renders a date line, the title, the optional description, the body inside `.prose`, and a "← All writing" back link below the body. The date line shows published and updated dates.

The layout also emits a `BlogPosting` JSON-LD block and the Open Graph article timestamps. Both read from the post frontmatter, so metadata cannot drift from the visible page.

## Social images

Every page that exports a `title` gets an Open Graph image from `/og/<slug>.jpg`. The image is generated at build time: the clay figure holds up a page with the title on it. Posts, notes, and all other pages share this design. A note has no title, so its excerpt stands in. The description is not drawn, because the apps that show a preview print it next to the image. The homepage exports no `title`: it passes its own card, `public/assets/card.jpg`, to the layout as `image`.

```ts
import { generateOgSvg, renderOgImage } from "@/lib/og";

const svg: string = generateOgSvg({ title: "Pages and layouts" });
const jpeg: Uint8Array = await renderOgImage({ title: "Pages and layouts" });
```

[`generateOgSvg`](../reference/og.md#generateogsvg) fits the title to the template. [`renderOgImage`](../reference/og.md#renderogimage) rasterises the SVG to a 1200×630 JPEG. [`ogSlug`](../reference/og.md#ogslug) turns a pathname into the slug under `/og/`; the layout and the route both call it, so an advertised image URL always names a generated file. A static page must export `title`, while a post gets its key from [`postSlug`](../reference/posts.md#postslug) through [`postUrl`](../reference/posts.md#posturl).

## What it unlocks

- [Discovery](./discovery.md) reuses the same metadata for feeds.
- [Design](./design.md) supplies the layout and reading styles the pages rely on.
