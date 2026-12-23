---
title: Write a note
description: Publish a short update without a title.
section: Quick start
order: 3
---

You get a note at `/notes/hello/`, listed on the notes page, the homepage, and in the RSS feed.

## Create the file

Create `src/content/notes/hello.md`. The file name becomes the permalink.

```md
---
publishedAt: 2026-12-23T09:00:00+01:00
---

The note is Markdown.
```

`publishedAt` is the only required field. Add `draft: true` to keep the note out of production. See [notes](../learn/content.md#notes).

## Publish it

Merge the file to `main`. The site deploys after CI passes.
