# Design Notes

`t128n.dev` is a small personal website and technical blog built with Astro
and one plain stylesheet. There is no CSS framework and no component library.

## Direction

- One narrow column of small, tightly set text. Spacing and a dimmed second
  colour carry the hierarchy: no rules, shadows, or cards.
- Amber links are the only colour in the interface. The clay images bring their
  own warm palette and appear only on the homepage, the projects page, the 404
  page, and the social images.
- Images stay small and inside the column: no full-width hero, no images on
  notes, no icons for the GitHub, X, and Email links.
- Geist Variable for text; Geist Mono only for `code`, `kbd`, `pre`, `samp`.
- Light and dark follow the system preference. There is no toggle.

## Foundation

- Astro static site generation. Pages ship no JavaScript, with two exceptions:
  the homepage and the projects page share a small script for the hover animations,
  and `/glyphs/` adds its own.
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
- No header, navigation bar, or footer. The homepage links to the other pages, and
  each of them ends with a link back: "← Home", "← All notes", or "← All writing".
  The 404 page links home in its text.
- Home (`/`): the author name with the avatar as the heading, a one-paragraph intro, the
  GitHub, X, and Email links, a "Projects" label with indented two-column rows
  (name with its icon, short summary) that end with a "coming soon" teaser, an
  "All projects →" link, and the
  three latest notes (date, excerpt) with an "All notes →" link once one is published. It does not list posts or link to `/blog/`.
- Projects (`/projects/`): "Projects" heading, description, and every project in
  labelled groups, two to a row. Homepage and page share `src/lib/projects.ts`.
- Blog index (`/blog/`): "Writing" heading, description, and the post rows
  (`src/components/post-list.astro`).
- Notes (`/notes/`): "Notes" heading, description, and every note in full under
  its date, which is the permalink. A note page shows the same item above an
  "← All notes" link.
- Article: date line (published and updated), title, optional description, the
  `.prose` reading flow, then an "← All writing" link.
- `/glyphs/` (unlisted tool) and `/404/` use the same tokens. The 404 page shows
  one scene under its text.

## Images

- Images live in `public/assets/` and keep stable URLs such as
  `/assets/portrait.png`. The clay images come from
  [t128n/assets](https://github.com/t128n/assets).
- The avatar and the project icons are the size of an emoji (24px) and follow the
  name they belong to. The homepage has no larger image. On the projects page the
  icons are 64px and stand before the name.
- Every image sets `width` and `height`. An icon beside a visible name has an
  empty `alt`.
- The avatar nods, blinks, and raises its mug while the name is hovered. A project
  icon moves while its row is hovered or has keyboard focus. Each animation loads
  the first time it plays, and never on a device without hover or with reduced
  motion.
- The 404 scene plays as a loop without a hover. With reduced motion the page
  loads only the still image.
- The homepage uses `card.jpg` as its social image. Every other page gets
  a generated one: the clay figure holds up a page with the title on it, set in
  Geist.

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
