---
title: glyph-editor
description: The pure helpers and DOM wiring behind the glyphs page.
section: Reference
order: 35
---

## downloadName

```ts
export declare function downloadName(text: string): string;
```

Returns the download file name stem: lowercase ASCII words joined by single dashes, with leading and trailing dashes removed. Text with no ASCII letters or digits returns `"glyphs"`. See [the glyph editor](../learn/glyphs.md#the-glyph-editor).

## cellSize

```ts
export declare function cellSize(value: string | number): number;
```

Clamps the px-per-cell field to 1–64 and rounds it. An empty or invalid value returns the 16-pixel default. See [the glyph editor](../learn/glyphs.md#the-glyph-editor).

## missingWarning

```ts
export declare function missingWarning(missing: readonly string[]): string;
```

Returns the warning text for characters without a glyph, in input order and without duplicates. An empty list returns an empty string. See [the glyph editor](../learn/glyphs.md#the-glyph-editor).

## mount

```ts
export declare function mount(): void;
```

Wires the glyphs page controls to the pure helpers: it initialises the colour from the page, renders the preview, warns about missing glyphs, inserts glyph keys, and handles copy and download. The page calls it once from its client script. See [the glyph editor](../learn/glyphs.md#the-glyph-editor).
