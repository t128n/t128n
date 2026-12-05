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
  sources: Array<{ pathname: string; title: string; description?: string }>,
): Array<{ slug: string; title: string; description?: string }>;
```

Turns page pathnames into the `/og/` pages the route builds. It fails the build when two pathnames flatten to the same slug, naming the slug and both pathnames: `ogSlug` is lossy, so `/blog/a/b/` and `/blog/a-b/` both become `blog-a-b` and one image would otherwise replace the other. The OG route passes the static pages and the published posts through this function. See [social images](../learn/pages-and-layouts.md#social-images).

## generateOgSvg

```ts
export declare function generateOgSvg(input: {
  title: string;
  description?: string;
  siteName?: string;
  author?: string;
}): string;
```

Renders the Open Graph template to an SVG. It wraps the title to three lines of 30 characters and the description to four lines of 54, adds an ellipsis when text is truncated, and escapes XML. `siteName` and `author` default to the values in `site`. See [social images](../learn/pages-and-layouts.md#social-images).

## renderOgImage

```ts
export declare function renderOgImage(input: {
  title: string;
  description?: string;
}): Promise<Uint8Array>;
```

Rasterises the template to a 1200-pixel-wide JPEG at quality 85. The route handler returns the bytes as `image/jpeg`; the host serves `/og/*` with a one-hour cache header from `public/_headers`. See [social images](../learn/pages-and-layouts.md#social-images).
