---
title: shoutrrr
description: The loader that turns published Shoutrrr posts into notes, and its settings.
section: Reference
order: 26
---

## Settings

| Setting          | Kind             | Purpose                                                                         |
| ---------------- | ---------------- | ------------------------------------------------------------------------------- |
| `SHOUTRRR_TOKEN` | Actions secret   | A read-only Shoutrrr API key. Without it a build loads only local notes.        |
| `SHOUTRRR_URL`   | Actions variable | The address of a self-hosted server. The default is `https://app.shoutrrr.com`. |

Notes are not copied into the repository. A post deleted in Shoutrrr leaves the site at the next build, and without access to Shoutrrr the notes are gone. If Shoutrrr is down, the build fails and the last deployed site stays online.

## ShoutrrrNote

```ts
export interface ShoutrrrNote {
  id: string;
  text: string;
  publishedAt: string;
}
```

One published post. `id` is the date and the first six words, such as `2026-12-23-benchmarked-my-two-line-concise-prompt`.

## fetchShoutrrrNotes

```ts
export declare function fetchShoutrrrNotes(options: {
  url: string;
  token: string;
}): Promise<ShoutrrrNote[]>;
```

Reads all published posts, oldest first. It skips posts that only went to Discord, copies that Shoutrrr made of another post, and posts without text. Images and videos are not included. It rejects when a request fails.

## textToHtml

```ts
export declare function textToHtml(text: string): string;
```

Renders plain post text as escaped HTML with paragraphs, line breaks, and links. Markdown is not interpreted.

## withShoutrrr

```ts
import type { Loader } from "astro/loaders";

export declare function withShoutrrr(local: Loader): Loader;
```

Wraps a content loader and adds the Shoutrrr posts to its entries. It throws when a local note and a post have the same id. See [notes](../learn/content.md#notes).
