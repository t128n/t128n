---
title: Design
description: The shadcn/ui component layer, Tailwind theme tokens, app primitives, and reading styles.
section: Learn
order: 60
---

## Component layer

The site uses shadcn/ui with Tailwind CSS v4. Components live in
`src/components/ui` as source files that can be edited directly: `button`,
`card`, `badge`, `input`, `textarea`, `label`, `select`, and `table`.

`components.json` records the shadcn CLI configuration. Astro renders React
components statically through `@astrojs/react`, so pages stay static HTML with
no client JavaScript unless an interactive script is added explicitly.

Astro pages use native elements, Tailwind utilities, shadcn components, and
`buttonVariants` for links styled as buttons. Shared pieces such as the header,
footer, and writing list stay as Astro components.

## Theme

`src/styles/global.css` imports Tailwind and defines the customized shadcn
theme:

- shadcn semantic variables in `:root`: warm off-white `--background`, slightly
  lighter `--card`, warm near-black `--foreground`, muted surfaces, border,
  input, primary, and ring.
- t128n custom tokens layered on top: `--brand`, `--brand-soft`, `--success`,
  `--success-soft`, `--warning`, and `--warning-soft`.
- `@theme inline` maps those variables to Tailwind utilities such as
  `bg-background`, `text-muted-foreground`, `border-border`, `bg-primary`, and
  `text-brand`.
- Font families use locally bundled Instrument Sans Variable for UI and
  JetBrains Mono Variable for metadata and code.

The customized theme differs from stock shadcn through its warm off-white
background, typefaces, warm neutral borders, `0.5rem` radii, and cobalt
primary. It is light-only for now; a dark scheme can be added later by adding
`.dark` token overrides without rewriting components.

## App translation

`/design/` is an unlisted, no-index app workspace specimen using the same
`Button`, `Badge`, `Input`, `Select`, `Textarea`, `Table`, and label primitives
without adding card wrappers around the site's content. `/design/packy/` and
`/design/packy/bundle/` show those primitives in a sidebar app shell for
Packy, including navigation, table, code block, and detail metadata. All three
are excluded from the sitemap and share `src/components/ui` with the site
pages. See [Pages and layouts](./pages-and-layouts.md#the-base-layout) for the
shared shell.

## Reading flow

`src/styles/site.css` holds only the pieces that do not belong in utility
markup: Markdown `.prose` flow (measure, headings, lists, blockquotes, inline
code, and code blocks), the Shiki code block background, and the glyph editor.
The prose rules use the same CSS variables as the shadcn theme.

## What it unlocks

- [Glyphs](./glyphs.md) renders the wordmark typeface using the theme buttons.
- [Pages and layouts](./pages-and-layouts.md) renders the shell and pages this
  system styles.
