# Design Notes

`t128n.dev` is a small personal website and technical blog built with Astro,
React, Tailwind CSS v4, and shadcn/ui components with the t128n shadcn registry theme.

## Direction

- Theme and fonts come from the t128n shadcn registry (the design
  repository, `github.com/t128n/design`). The site consumes it; it does not
  fork it.
- Stock shadcn neutral, graphite only: no accent colour, near-black primary,
  hairline rules, no shadows, no cards. Radius `0.3125rem`.
- Geist Variable for text; Geist Mono only for `code`, `kbd`, `pre`, `samp`.
- Light first. Dark is derived from the registry `.dark` tokens and follows the
  system preference. There is no toggle.

## Foundation

- Astro static site generation with `@astrojs/react` rendering components to
  HTML at build time.
- Astro content collections for blog articles.
- Tailwind CSS v4 via `@tailwindcss/vite`, configured in `astro.config.ts`.
- `components.json`: `style: base-nova`, `baseColor: neutral`, Base UI
  primitives, `"registries": {}`. The theme installs straight from GitHub.
- `src/components/ui/button.tsx` is the only shadcn component installed.
- `src/styles/global.css` holds the registry theme tokens. Do not hand-edit
  them: change the registry, then run `bunx shadcn@latest add t128n/design/t128n`
  (oxfmt skips `src/styles/global.css`, so the add never duplicates rules).
- `src/styles/site.css` holds only pieces outside utility markup: Markdown
  `.prose` flow, Shiki code colours, and the unlisted glyph editor.
- Markdown for articles, with MDX available when needed.

## Theme

- Dark mode applies the `dark` class from `prefers-color-scheme` through a
  small inline script in `src/layouts/base.astro`.
- Shiki uses `github-light` and `github-dark` dual themes.

## Layout

- One narrow centred column (about 42rem).
- Every page starts with a plain-text `t128n` brand linking home
  (`src/components/header.astro`). No navigation bar and no footer.
- Home (`/`): brand, one-paragraph intro, a "Projects" label with
  hairline-separated rows (name, stack, short summary), the three latest notes
  once one is published, and an "Elsewhere" label with GitHub and Email links. It does not list posts or link to `/blog/`.
- Blog index (`/blog/`): "Writing" heading, description, and the post rows
  (`src/components/post-list.astro`).
- Notes (`/notes/`): "Notes" heading, description, and every note in full with its
  date as the permalink. A note page shows the same item under a "← Notes" link.
- Article: "← Writing" back link, title, optional description, date line
  (published and updated), hairline, then the `.prose` reading flow.
- `/glyphs/` (unlisted tool) and `/404/` use the same tokens; glyphs uses the
  stock shadcn `button`.
- The component specimen lives in the design repository, not on this site.

## Content

Articles live in `src/content/blog` and use typed frontmatter:

- `title`
- `description` (optional)
- `publishedAt`
- `updatedAt` (optional)
- `draft` (optional)

Notes come from published Shoutrrr posts at build time and from `src/content/notes`. They are short, have no title, and use only
`publishedAt` and `draft` (optional).

Drafts remain visible during development and are excluded from production
builds. There are no tags, categories, authors, or series.

Documentation lives in `docs/` and is not published. `scripts/docs-check.ts`
enforces export coverage, cross-links, file links, anchors, and type-checked
examples. `docs/agents/` and `docs/preview/` are not part of the docs target.
