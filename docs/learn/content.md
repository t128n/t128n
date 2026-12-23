---
title: Content
description: How Markdown files become blog pages, how frontmatter is typed, and how drafts work.
section: Learn
order: 20
---

## The blog collection

A post is one file under `src/content/blog/`. The [blog collection](../reference/frontmatter.md) loads every `.md` and `.mdx` file in that directory and validates its frontmatter at build time.

The collection is defined in `src/content.config.ts`. A file that fails validation fails the build, so a wrong date or a missing title cannot reach production.

## Frontmatter

Frontmatter is the typed block at the top of a post. [Reference](../reference/frontmatter.md) lists every field and its type.

Two fields are required: `title` and `publishedAt`. The rest are optional.

## Drafts

`draft: true` keeps a post out of production. The rule is one function.

```ts
import { isPublished } from "@/lib/posts";
import type { BlogPost } from "@/lib/posts";

function visible(post: BlogPost, production: boolean): boolean {
  return isPublished(post, production);
}
```

Development builds keep drafts visible so the author can preview them. The function is described in [the `isPublished` entry](../reference/posts.md#ispublished).

## Notes

A note is a short update without a title: one `.md` file under `src/content/notes/`. It needs only `publishedAt`, which can carry a time so several notes on one day keep their order. Drafts work the same way as for posts. The helpers are described in [notes](../reference/notes.md).

Most notes come from [Shoutrrr](https://shoutrrr.com): a build reads every published post through its API and adds it to the same collection. CI rebuilds the site every hour, so a new post appears within about an hour. See [shoutrrr](../reference/shoutrrr.md).

## Post URLs

A post URL is `/blog/` plus the collection id. The id is the file path without its extension, so `src/content/blog/hello-world.md` becomes `/blog/hello-world/`.

```ts
import { postUrl } from "@/lib/posts";
import type { BlogPost } from "@/lib/posts";

declare const post: BlogPost;
const url: string = postUrl(post);
```

[`postSlug`](../reference/posts.md#postslug) is the single source of the slug: the page route uses it for `getStaticPaths` and [`postUrl`](../reference/posts.md#posturl) uses it for the URL, so the generated path and the advertised URL cannot disagree.

## Ordering and dates

[`publishedPosts`](../reference/posts.md#publishedposts) is the single interface for "published, newest first": it drops drafts in a production build and sorts by `publishedAt`. The blog index, the post routes, the feed, and the social images all call it.

```ts
import { getCollection } from "astro:content";
import { publishedPosts } from "@/lib/posts";

const posts = publishedPosts(await getCollection("blog"));
```

[`sortByPublishedAt`](../reference/posts.md#sortbypublishedat) is the comparator and [`formatDate`](../reference/posts.md#formatdate) formats the dates. Dates are formatted in UTC so a build machine's timezone cannot shift a publication date.

## What it unlocks

- [Pages and layouts](./pages-and-layouts.md) renders each entry through a shared article layout.
- [Discovery](./discovery.md) publishes the same entries as RSS.
