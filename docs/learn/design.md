---
title: Design
description: The stylesheet, its colour and type tokens, and the reading styles.
section: Learn
order: 60
---

## One stylesheet

The whole design is `src/styles/site.css`: plain CSS, no framework, no build plugin. `src/layouts/base.astro` imports it once. It starts with the tokens as custom properties on `:root`, then the page shell, the two-column rows, the Markdown reading flow, and the glyph editor. To change the look, edit that file.

## Look

One narrow column of Geist Variable text at a small size, set tight. Geist Mono is used only for `code`, `kbd`, `pre`, and `samp`. There are no rules, shadows, or cards: spacing and a dimmed second colour carry the hierarchy. Links are amber, the only colour on the page.

Each colour token holds both schemes through `light-dark()`, and `color-scheme: light dark` on `:root` picks one from `prefers-color-scheme`. There is no script and no toggle. Shiki uses the `github-light` and `github-dark` dual themes; a media query switches the code colours.

## Rows

Projects, latest notes, and the writing list share `.rows`: an indented list where each row is one link with a fixed first column (name or date) and a second column that takes the rest. Rows wrap to two lines on a narrow screen and get more padding on touch devices.

## Reading flow

`.prose` styles rendered Markdown: body size and measure, headings, lists, blockquotes, inline code, and code blocks. It uses the same tokens as the pages around it.

## What it unlocks

- [Glyphs](./glyphs.md) renders the wordmark typeface with buttons and inputs styled here.
- [Pages and layouts](./pages-and-layouts.md) renders the shell and pages this stylesheet styles.
