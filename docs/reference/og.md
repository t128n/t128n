---
title: og
description: The functions that build and rasterise social images.
section: Reference
order: 40
---

## ogSlug

```ts
export declare function ogSlug(pathname: string): string;
```

Maps a pathname to the slug under `/og/`. The root and the empty path become `index`, trailing slashes are ignored, and nested segments are joined with `-`, so `/blog/hello-world/` becomes `blog-hello-world`. The base layout and the OG route both call this function, so an advertised image URL always names a generated file. See [social images](../learn/pages-and-layouts.md#social-images).

## collectOgPages

```ts
export declare function collectOgPages(
  sources: Array<{ pathname: string; title: string }>,
): Array<{ slug: string; title: string }>;
```

Turns page pathnames into the `/og/` pages the route builds. It fails the build when two pathnames flatten to the same slug, naming the slug and both pathnames: `ogSlug` is lossy, so `/blog/a/b/` and `/blog/a-b/` both become `blog-a-b` and one image would otherwise replace the other. The OG route passes the static pages and the published posts through this function. See [social images](../learn/pages-and-layouts.md#social-images).

## generateOgSvg

```ts
export declare function generateOgSvg(input: { title: string; siteName?: string }): string;
```

Renders the Open Graph template, `src/assets/og.svg`, to an SVG. The background is `src/assets/og-cover.jpg`, embedded as a data URI. The title goes on the blank page that the figure holds, pressed into it like a stamp, and turned by 1.4 degrees to match it. `siteName` goes in the dark area at the top left and defaults to `site.title`.

The title gets the largest size between 150 and 48 pixels at which it fits: one line above 92 pixels, up to two lines from 92 to 70, and up to three below. Line widths are measured with the font itself. A title that is still too long at 48 pixels ends with an ellipsis after a whole word, and a word wider than the page is broken. Emoji are left out because the font has none. Other characters that Geist lacks, such as Chinese or Japanese, show as boxes. See [social images](../learn/pages-and-layouts.md#social-images).

## renderOgImage

```ts
export declare function renderOgImage(input: { title: string }): Promise<Uint8Array>;
```

Rasterises the template to a 1200×630 JPEG at quality 85. It uses `src/assets/Geist-Bold.ttf` and no system fonts, so every machine draws the same image. The pages load Geist as WOFF2, which the renderer cannot read. Both functions read these files relative to the project root, so run them from there. The route handler returns the bytes as `image/jpeg`; the host serves `/og/*` with a one-hour cache header from `public/_headers`. See [social images](../learn/pages-and-layouts.md#social-images).
