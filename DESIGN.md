# Design Notes

`t128n.dev` is a small personal website and technical blog built with Astro
and one plain stylesheet. There is no CSS framework and no component library.

## Direction

- One narrow column of small, tightly set text. Spacing and a dimmed second
  colour carry the hierarchy: no rules, shadows, or cards.
- Amber links are the only colour.
- Geist Variable for text; Geist Mono only for `code`, `kbd`, `pre`, `samp`.
- Light and dark follow the system preference. There is no toggle.

## Foundation

- Astro static site generation. Pages ship no JavaScript; `/glyphs/` adds its
  own script.
- Astro content collections for blog articles and notes.
- `src/styles/site.css` is the whole design: tokens as custom properties, the
  page shell, the two-column rows, the Markdown `.prose` flow, Shiki code
  colours, and the unlisted glyph editor. Edit it directly.
- Markdown for articles, with MDX available when needed.

## Theme

- Every colour token is a `light-dark()` pair, and `color-scheme: light dark`
  picks the side from `prefers-color-scheme`. No script.
- Shiki uses `github-light` and `github-dark` dual themes.

## Layout

- One narrow centred column (45rem).
- Every page but the homepage starts with the author name linking home and a
  "Notes" link (`src/components/header.astro`). No footer.
- Home (`/`): the author name as the heading, a one-paragraph intro, the
  GitHub, X, and Email links, a "Projects" label with indented two-column rows
  (name, short summary), and the three latest notes (date, excerpt) once one is
  published. It does not list posts or link to `/blog/`.
- Blog index (`/blog/`): "Writing" heading, description, and the post rows
  (`src/components/post-list.astro`).
- Notes (`/notes/`): "Notes" heading, description, and every note in full under
  its date, which is the permalink. A note page shows the same item above an
  "← All notes" link.
- Article: date line (published and updated), title, optional description, the
  `.prose` reading flow, then an "← All writing" link.
- `/glyphs/` (unlisted tool) and `/404/` use the same tokens.

## Content

Articles live in `src/content/blog` and use typed frontmatter:

- `title`
- `description` (optional)
- `publishedAt`
- `updatedAt` (optional)
- `draft` (optional)

Notes live in `src/content/notes`. They are short, have no title, and use only
`publishedAt` and `draft` (optional).

Drafts remain visible during development and are excluded from production
builds. There are no tags, categories, authors, or series.

Documentation lives in `docs/` and is not published. `scripts/docs-check.ts`
enforces export coverage, cross-links, file links, anchors, and type-checked
examples. `docs/agents/` and `docs/preview/` are not part of the docs target.
