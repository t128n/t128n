---
title: Design
description: The stylesheet, its colour and type tokens, and the reading styles.
section: Learn
order: 60
---

## One stylesheet

The whole design is `src/styles/site.css`: plain CSS, no framework, no build plugin. `src/layouts/base.astro` imports it once. It starts with the tokens as custom properties on `:root`, then the page shell, the two-column rows, the Markdown reading flow, and the glyph editor. To change the look, edit that file.

## Look

One narrow column of Geist Variable text at a small size, set tight. Geist Mono is used only for `code`, `kbd`, `pre`, and `samp`. There are no rules, shadows, or cards: spacing and a dimmed second colour carry the hierarchy. Links are amber, the only colour in the interface; the clay images bring their own.

Each colour token holds both schemes through `light-dark()`, and `color-scheme: light dark` on `:root` picks one from `prefers-color-scheme`. There is no script and no toggle. Shiki uses the `github-light` and `github-dark` dual themes; a media query switches the code colours.

## Rows

Projects, latest notes, and the writing list share `.rows`: an indented list where each row is one link with a fixed first column (name or date) and a second column that takes the rest. Rows wrap to two lines on a narrow screen and get more padding on touch devices. The last project row is a teaser, `.soon`: a name with its icon, and "coming soon" in place of a summary. It is not a link, so it has no hover colour and takes no keyboard focus.

The projects page uses `.projects` instead: a 64px icon beside the name and summary, two projects to a row, or one on a narrow screen.

## Images

Every image lives in `public/assets/` and is served under `/assets/` with a stable URL, such as `/assets/portrait.png`. The PNG files are the full renders; pages load the small WebP versions. On the homepage, `.emoji` sets the avatar and the project icons at emoji size after the name they belong to. The 404 page shows one scene, which plays as a loop. A `<picture>` in `src/pages/404.astro` gives readers who prefer reduced motion the still `404.webp`, and their browser never loads the loop.

The avatar nods, blinks, and raises its mug while the name is hovered, and a project icon moves while its row is active. A small script in `src/components/hover-images.astro` loads each animation the first time it plays and swaps it in once it is decoded. It handles every image with a `data-hover` URL; an image inside a link, a heading, or the teaser row plays while that whole element is hovered or has keyboard focus. It does nothing on a device without hover or when the reader prefers reduced motion.

## Reading flow

`.prose` styles rendered Markdown: body size and measure, headings, lists, blockquotes, inline code, and code blocks. It uses the same tokens as the pages around it.

## What it unlocks

- [Glyphs](./glyphs.md) renders the wordmark typeface with buttons and inputs styled here.
- [Pages and layouts](./pages-and-layouts.md) renders the shell and pages this stylesheet styles.
