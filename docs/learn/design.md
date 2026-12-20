---
title: Design
description: The t128n shadcn registry theme, the installed component, and reading styles.
section: Learn
order: 60
---

## Registry theme

The theme and fonts come from the t128n shadcn registry, maintained in the separate design repository (`github.com/t128n/design`). `components.json` uses `style: base-nova`, `baseColor: neutral`, Base UI primitives, and `"registries": {}`: shadcn reads the registry straight from GitHub, so nothing has to be built or served locally.

`bunx shadcn@latest add t128n/design/t128n` installs or updates the theme in `src/styles/global.css`. The formatter skips that file, so shadcn owns its formatting and a repeated add changes nothing. Do not hand-edit tokens there; change the registry instead. The component specimen lives in the design repository.

## Look

Stock shadcn neutral, graphite only: no accent colour, and a near-black primary. Text is Geist Variable; Geist Mono is used only for `code`, `kbd`, `pre`, and `samp`. The radius is `0.3125rem`, rules are hairlines, and there are no shadows or cards.

Light is the base. Dark mode is derived from the registry `.dark` tokens and follows `prefers-color-scheme` through a small inline script in `src/layouts/base.astro`. There is no toggle. Shiki uses the `github-light` and `github-dark` dual themes.

## Components

`src/components/ui/button.tsx` is the only shadcn component installed; `/glyphs/` uses it. Astro renders React components statically through `@astrojs/react`, so pages stay static HTML with no client JavaScript unless an interactive script is added explicitly. Shared pieces such as the header and the writing list are Astro components. Add further stock components with `bunx shadcn add <name>`; wrap them instead of editing them, as the design repository README asks.

## Reading flow

`src/styles/site.css` holds the pieces that do not belong in utility markup: Markdown `.prose` flow (measure, headings, lists, blockquotes, inline code, and code blocks), the Shiki dual-theme code colours, and the glyph editor. The prose rules use the same CSS variables as the theme.

## What it unlocks

- [Glyphs](./glyphs.md) renders the wordmark typeface using the theme button.
- [Pages and layouts](./pages-and-layouts.md) renders the shell and pages this system styles.
