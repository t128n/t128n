---
title: Glyphs
description: The pixel typeface behind the wordmark, its grid, its shadow rule, and SVG export.
section: Learn
order: 50
---

## The problem

A wordmark is an image until it has to change. The glyphs page needs the `t128n` mark as an editable SVG the reader can copy, preview, or download. A single drawing source keeps every copy aligned.

## The glyph grid

The typeface stores every character as a pattern of `#` ink and `.` empty cells on a five-row grid. Glyphs shorter than five rows sit on the baseline.

```ts
import { GLYPHS, ROWS } from "@/lib/glyphs";

const t = GLYPHS["t"];
const rows: number = ROWS;
```

[`GLYPHS`](../reference/glyphs.md#glyphs) holds the patterns. [`ROWS`](../reference/glyphs.md#rows) is the shared height. [`GROUPS`](../reference/glyphs.md#groups) lists the characters in specimen order for the glyphs page.

## The shadow rule

The shadow is derived, not stored. A cell below an open counter becomes a shadow cell, and a counter open at the bottom between two stems casts a shadow down to the baseline. The rule lives in one function and the opacity in one constant.

```ts
import { SHADOW_OPACITY, glyph } from "@/lib/glyphs";

const bitmap = glyph("t");
const opacity: number = SHADOW_OPACITY;
```

[`glyph`](../reference/glyphs.md#glyph) returns one [bitmap](../reference/glyphs.md#bitmap) or `undefined` for a missing character. [`SHADOW_OPACITY`](../reference/glyphs.md#shadow_opacity) keeps the shadow at the wordmark's 22 percent.

## Laying out text

[`layout`](../reference/glyphs.md#layout) places every character on one shared grid. It inserts [`TRACKING`](../reference/glyphs.md#tracking) cells between glyphs and [`SPACE`](../reference/glyphs.md#space) cells for a space, and it reports characters that have no glyph.

```ts
import { layout } from "@/lib/glyphs";

const result = layout("t128n");
const missing: string[] = result.missing;
const width: number = result.width;
```

A missing character renders as a hollow box and is listed in [`Layout`](../reference/glyphs.md#layout-1)'s `missing` array, so the glyphs page can warn instead of silently dropping text.

## SVG output

[`toSvg`](../reference/glyphs.md#tosvg) turns text into a standalone SVG. It merges horizontal runs into one path per row, which keeps the file small, and it can omit the shadow, set the fill colour, fix the cell size, and add a margin.

```ts
import { toSvg } from "@/lib/glyphs";

const svg: string = toSvg("t128n", { color: "#ffffff", cell: 16, shadow: true });
```

[`SvgOptions`](../reference/glyphs.md#svgoptions) types the options. The glyphs page renders previews and glyph keys through [`toSvg`](../reference/glyphs.md#tosvg), so every drawing uses the same code path.

## The glyph editor

The glyphs page is a small editor: it previews the SVG, warns about characters the typeface lacks, and copies or downloads the result. The DOM wiring lives in `src/lib/glyph-editor.ts`; the pure helpers stay testable without a browser.

```ts
import { cellSize, downloadName, missingWarning, mount } from "@/lib/glyph-editor";

const name: string = downloadName("t128n");
const size: number = cellSize("16");
const warning: string = missingWarning(["€"]);
mount();
```

[`mount`](../reference/glyph-editor.md#mount) binds the controls. [`downloadName`](../reference/glyph-editor.md#downloadname) builds the download file stem, [`cellSize`](../reference/glyph-editor.md#cellsize) clamps the px-per-cell field, and [`missingWarning`](../reference/glyph-editor.md#missingwarning) builds the warning from [`Layout`](../reference/glyphs.md#layout-1)'s `missing` array.

## What it unlocks

- [Design](./design.md) describes the stylesheet behind the buttons and inputs.
- [Reference](../reference/glyphs.md) lists every export of the module.
