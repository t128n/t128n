---
title: Design
description: The semantic HTML, terminal grid, themes, and the small layer of site-specific CSS.
section: Learn
order: 60
---

## Semantic HTML

Pages use elements for their meaning: `header`, `nav`, `main`, `article`, `footer`, `table`, `hgroup`. There are no utility classes and no component classes in markup.

The benefit is that a page reads correctly without CSS, and the stylesheet targets elements rather than a class vocabulary that has to be learned.

## open.css

All base styling comes from [open.css](https://github.com/t128n/open.css), loaded from jsDelivr in the base layout. It supplies the terminal window frame, the monospace type scale, the `1ch` by `1.5rem` cell grid, the 1px rules, and the navigation, table, and pane styles.

`src/styles/site.css` is the only local stylesheet. It handles the skip link, the Shiki theme switch, the bare landing page, the wordmark sizing, and the glyphs page. Anything that belongs to the design system goes into open.css, not into this repo.

## Themes

The site is dark by default and follows `prefers-color-scheme: light` automatically. The landing page adds a toggle that sets `data-theme` on the document element; open.css reads that attribute together with the media query.

Shiki emits both a light and a dark theme. `site.css` points code blocks at the dark variables by default and switches them when the document is light, so code follows the page.

## Layout

The body is the terminal window frame. The header and footer are full-bleed status bars, and `main` is the workspace between them. The landing page sets `bare` to drop the bars and centre the wordmark.

## What it unlocks

- [Glyphs](./glyphs.md) produces the wordmark that the layout sizes.
- [Pages and layouts](./pages-and-layouts.md) renders the elements this system styles.
