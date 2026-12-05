---
title: Write a post
description: Create a Markdown article, add frontmatter, preview it, and publish it.
section: Quick start
order: 1
---

You get a new article at `/blog/hello-world/`, listed on the blog index and in the RSS feed.

## Create the file

Create `src/content/blog/hello-world.md`. The file name becomes the post slug.

## Add frontmatter

The frontmatter is typed by the [blog collection](../learn/content.md#the-blog-collection). The only required fields are `title` and `publishedAt`.

```md
---
title: Hello world
description: The first note on this site.
publishedAt: 2026-12-05
---

The article body is Markdown.
```

## Preview it

Run the dev server and open `http://localhost:4321/blog/hello-world/`.

```sh
bun run dev
```

Drafts stay visible in development, so you can write and preview in any order.

## Publish it

Set `draft: false` or remove the field. A production build excludes every entry with `draft: true`.

```sh
bun run build
```

## The complete post

```md
---
title: Hello world
description: The first note on this site.
publishedAt: 2026-12-05
updatedAt: 2026-12-06
draft: false
---

The article body is Markdown.
```
