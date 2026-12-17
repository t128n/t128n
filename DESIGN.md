# Design Notes

`t128n.dev` is a small personal website and technical blog built with Astro,
React, Tailwind CSS v4, and shadcn/ui components with a custom t128n theme.

## Direction

- Built on shadcn/ui instead of a bespoke component system: component source
  lives in `src/components/ui` and can be adjusted as the site and future apps
  grow.
- Warm off-white background (`#faf9f6`), crisp Instrument Sans and JetBrains
  Mono, warm neutral borders, `0.5rem` radii, and a restrained cobalt primary.
- Quiet, product-grade clarity: whitespace first, minimal rules, no decorative
  cards, pills, or filler metadata. Light theme only for now.
- Every element earns its place: the app bar, writing card, article flow, and
  form controls are all purposeful.

## Foundation

- Astro static site generation with `@astrojs/react` rendering components to
  HTML at build time.
- Astro content collections for blog articles.
- Tailwind CSS v4 via `@tailwindcss/vite`, configured in `astro.config.ts`.
- shadcn/ui components in `src/components/ui/`: `button`, `card`, `badge`,
  `input`, `textarea`, `label`, `select`, and `table`. `components.json`
  records the shadcn CLI configuration for future additions.
- `src/styles/global.css` imports Tailwind, maps shadcn CSS variables through
  `@theme inline`, and defines the t128n theme tokens.
- `src/styles/site.css` holds only pieces outside utility markup: Markdown
  `.prose` flow, Shiki code block background, and the unlisted glyph editor.
- Fonts are bundled locally through Fontsource: Instrument Sans Variable and
  JetBrains Mono Variable.
- Markdown for articles, with MDX available when needed.

## Theme

- shadcn semantic tokens are set in `:root` in `src/styles/global.css`: warm
  off-white background (`#faf9f6`), slightly lighter card surfaces, warm
  near-black foreground, warm neutral borders, muted surfaces, and `0.5rem`
  base radius. Values mirror the `taste/t128n-dev` canvas.
- Primary action color is the t128n cobalt (`#2f54eb`), with the same color
  used for focus rings and small link accents. Success and warning badges use
  custom soft tokens.
- Shiki syntax highlighting uses the light theme inline colors; the site
  stylesheet sets the code block background to the muted surface token.
- There is no dark scheme or theme toggle at the moment.

## Layout

- Every page shares a minimal header: just the `t128n.dev` brand linking home,
  with no border, navigation items, or separate Home link. Contact and feed
  links live in the homepage profile; article pages have a back link.
- The homepage is a compact two-column profile on desktop: name, introduction,
  and plain contact links on the left; recent writing rows on the right with no
  section heading, card wrapper, or divider rules. A small `All posts` link
  sits below the rows.
- The blog index is a single-column page header followed by plain writing rows.
- Article pages show the title, date, optional description, `.prose` reading
  flow, and a back link. There is no breadcrumb.
- `/design/` is an unlisted no-index app workspace specimen using the same
  components: toolbar input and select, bordered table, status badges, form
  fields, and button variants.
- `/design/packy/` and `/design/packy/bundle/` are unlisted screens showing the
  same theme in a sidebar app shell for Packy: a focused bundles workspace and
  a single-column bundle detail page with sidebar navigation, install command,
  package table, and inline metadata.
- Cards are reserved for places where a surface has a real boundary; the
  personal site pages avoid them.
- `/glyphs/` is an unlisted tool that uses the same tokens and button styling.

## Content

Articles live in `src/content/blog` and use typed frontmatter:

- `title`
- `description` (optional)
- `publishedAt`
- `updatedAt` (optional)
- `draft` (optional)

Drafts remain visible during development and are excluded from production
builds. There are no tags, categories, authors, or series.

Documentation lives in `docs/` and is not published. `scripts/docs-check.ts`
enforces export coverage, cross-links, file links, anchors, and type-checked
examples. `docs/agents/` and `docs/preview/` are not part of the docs target.
