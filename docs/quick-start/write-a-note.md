---
title: Write a note
description: Publish a short update without a title.
section: Quick start
order: 3
---

You get a note at `/notes/hello/`, listed on the notes page, the homepage, and in the RSS feed.

## Publish to the site and X

```sh
bun run note "Your text"
```

The command opens a pull request that adds the note and merges itself once CI passes. It then opens the X composer with the same text, where you press Post. It needs the GitHub CLI, signed in, and leaves your local checkout alone. For several lines, pipe the text in: `pbpaste | bun run note`.

To write a note by hand instead, follow the steps below.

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
