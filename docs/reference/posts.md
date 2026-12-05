---
title: posts
description: The blog entry types and the helpers that filter, sort, and address posts.
section: Reference
order: 20
---

## BlogPost

```ts
import type { CollectionEntry } from "astro:content";

export type BlogPost = CollectionEntry<"blog">;
```

A validated entry from the blog collection. It carries `id` and the frontmatter described in [frontmatter](./frontmatter.md). See [the blog collection](../learn/content.md#the-blog-collection).

## isPublished

```ts
export declare function isPublished(post: BlogPost, production?: boolean): boolean;
```

Returns `true` when the post may appear. In a production build it returns `false` for `draft: true`. Outside production it returns `true` for every post. `production` defaults to Astro's production flag. See [drafts](../learn/content.md#drafts).

## sortByPublishedAt

```ts
export declare function sortByPublishedAt(a: BlogPost, b: BlogPost): number;
```

A comparator for `Array.prototype.toSorted` that orders newest first by `publishedAt`. See [ordering and dates](../learn/content.md#ordering-and-dates).

## publishedPosts

```ts
export declare function publishedPosts(posts: BlogPost[], production?: boolean): BlogPost[];
```

Returns the posts a build publishes, newest first: it drops drafts in a production build with `isPublished` and sorts with `sortByPublishedAt`. The result is a new array; the input is not changed. `production` defaults to Astro's production flag. See [ordering and dates](../learn/content.md#ordering-and-dates).

## postSlug

```ts
export declare function postSlug(post: BlogPost): string;
```

Returns the post's slug: its collection `id`, the file path under `src/content/blog/` without its extension. The blog route builds its `getStaticPaths` parameter from this function, so nested ids stay multi-segment paths. See [post URLs](../learn/content.md#post-urls).

## postUrl

```ts
export declare function postUrl(post: BlogPost): string;
```

Returns the post's path as `/blog/<slug>/`, where the slug comes from `postSlug`. The id is the file path under `src/content/blog/` without its extension. See [post URLs](../learn/content.md#post-urls).

## formatDate

```ts
export declare function formatDate(date: Date, style?: "long" | "medium"): string;
```

Formats a date in English and UTC. `style` defaults to `"long"`, which renders a full month name; `"medium"` renders an abbreviated month. The fixed timezone keeps a build machine from shifting the date. See [ordering and dates](../learn/content.md#ordering-and-dates).
