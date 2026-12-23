---
title: notes
description: The note entry type and the helpers that filter, address, and summarise notes.
section: Reference
order: 25
---

## Note

```ts
import type { CollectionEntry } from "astro:content";

export type Note = CollectionEntry<"notes">;
```

A validated entry from the notes collection. It carries `id`, the Markdown `body`, and two fields: `publishedAt` (required) and `draft` (default `false`). See [notes](../learn/content.md#notes).

## publishedNotes

```ts
export declare function publishedNotes(notes: Note[], production?: boolean): Note[];
```

Returns the notes a build publishes, newest first. It drops drafts in a production build and does not change the input. `production` defaults to Astro's production flag.

## noteUrl

```ts
export declare function noteUrl(note: Note): string;
```

Returns the note's path as `/notes/<id>/`.

## noteExcerpt

```ts
export declare function noteExcerpt(note: Note, maxLength?: number): string;
```

Returns the note as one line of plain text, without Markdown markup. Text longer than `maxLength` (default `80`) is cut at a word boundary and ends with `…`. It stands in for a title in the document head, the feed, the homepage, and the social image.
