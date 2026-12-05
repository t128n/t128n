---
title: glyphs
description: The pixel glyph data, the layout engine, and the SVG renderer.
section: Reference
order: 30
---

## GLYPHS

```ts
export declare const GLYPHS: Record<string, readonly string[]>;
```

Every character the typeface knows. Each value is up to five rows of `#` ink and `.` empty cells. See [the glyph grid](../learn/glyphs.md#the-glyph-grid).

## GROUPS

```ts
export declare const GROUPS: ReadonlyArray<{ label: string; chars: string }>;
```

The characters in specimen order, grouped as digits, uppercase, lowercase, and punctuation. The glyphs page renders its tables from this list. See [the glyph grid](../learn/glyphs.md#the-glyph-grid).

## ROWS

```ts
export declare const ROWS: number;
```

The height of every glyph in cells, fixed at 5. See [the glyph grid](../learn/glyphs.md#the-glyph-grid).

## TRACKING

```ts
export declare const TRACKING: number;
```

The number of empty cells between two glyphs. See [laying out text](../learn/glyphs.md#laying-out-text).

## SPACE

```ts
export declare const SPACE: number;
```

The width of a space, in cells. See [laying out text](../learn/glyphs.md#laying-out-text).

## SHADOW_OPACITY

```ts
export declare const SHADOW_OPACITY: number;
```

The opacity of derived shadow cells, matching the wordmark. See [the shadow rule](../learn/glyphs.md#the-shadow-rule).

## Bitmap

```ts
export interface Bitmap {
  width: number;
  cells: Array<Array<"#" | "." | "s">>;
}
```

One character placed on the five-row grid. `cells` holds ink, empty, and shadow cells. Returned by `glyph`. See [the shadow rule](../learn/glyphs.md#the-shadow-rule).

## glyph

```ts
export declare function glyph(char: string): Bitmap | undefined;
```

Returns the bitmap for one character, with shadow cells applied, or `undefined` when the character has no glyph. Punctuation without a letter shape keeps no shadow. See [the shadow rule](../learn/glyphs.md#the-shadow-rule).

## layout

```ts
export declare function layout(text: string): Layout;
```

Places every character on one shared grid, inserting tracking and space cells, and substitutes a hollow box for a missing glyph. See [laying out text](../learn/glyphs.md#laying-out-text).

## Layout

```ts
export interface Layout {
  width: number;
  ink: Array<[number, number]>;
  shadow: Array<[number, number]>;
  missing: string[];
}
```

Text placed on one shared grid. `ink` and `shadow` are cell coordinates; `missing` lists characters that had no glyph. Returned by `layout`. See [laying out text](../learn/glyphs.md#laying-out-text).

## SvgOptions

```ts
export interface SvgOptions {
  shadow?: boolean;
  color?: string;
  cell?: number;
  margin?: number;
}
```

Options for `toSvg`. `shadow` defaults to `true`, `color` to `currentColor`, and `margin` to `0`. `cell` fixes the pixel size of one cell; without it the SVG has no fixed size. See [SVG output](../learn/glyphs.md#svg-output).

## toSvg

```ts
export declare function toSvg(text: string, options?: SvgOptions): string;
```

Returns a standalone SVG for the text, with horizontal runs merged into paths. The fill uses `color`, and shadow cells use `SHADOW_OPACITY`. See [SVG output](../learn/glyphs.md#svg-output).
