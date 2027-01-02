---
title: routes
description: Every URL the site publishes.
section: Reference
order: 60
---

URLs come from the files in `src/pages/` and from the content collections. See [the route model](../learn/pages-and-layouts.md#the-route-model).

## Pages

| URL           | Source                            | Content                                             |
| ------------- | --------------------------------- | --------------------------------------------------- |
| `/`           | `src/pages/index.astro`           | The name, intro, links, projects, and latest notes. |
| `/projects/`  | `src/pages/projects/index.astro`  | Every project with its icon and a one-line summary. |
| `/blog/`      | `src/pages/blog/index.astro`      | Published posts, newest first.                      |
| `/blog/:id/`  | `src/pages/blog/[...slug].astro`  | One published post per collection entry.            |
| `/notes/`     | `src/pages/notes/index.astro`     | Published notes in full, newest first.              |
| `/notes/:id/` | `src/pages/notes/[...slug].astro` | One published note per collection entry.            |
| `/glyphs/`    | `src/pages/glyphs.astro`          | The unlisted glyph editor, marked noindex.          |
| `/404/`       | `src/pages/404.astro`             | The not-found page, marked noindex.                 |

## Redirects

| URL          | Redirects to                 | Source                                 |
| ------------ | ---------------------------- | -------------------------------------- |
| `/writing`   | `/blog/`                     | `astro.config.ts`, `public/_redirects` |
| `/writing/*` | the same slug under `/blog/` | `astro.config.ts`, `public/_redirects` |
| `/t128n.png` | `/assets/t128n.png`          | `public/_redirects`                    |

The former writing index points at the blog. `astro.config.ts` registers the index redirect and a parameterised rule for nested paths, and the host-level wildcard in `public/_redirects` covers the same requests: the slug is kept, so `/writing/hello-world/` lands on `/blog/hello-world/`.

## Images

| URL                     | Source                        | Content                                                                                                                |
| ----------------------- | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `/og/:slug.jpg`         | `src/pages/og/[...route].ts`  | A 1200×630 JPEG social image.                                                                                          |
| `/favicon.ico`          | `public/favicon.ico`          | The site icon at 16, 32, and 48 pixels.                                                                                |
| `/apple-touch-icon.png` | `public/apple-touch-icon.png` | The 180×180 home screen icon.                                                                                          |
| `/assets/*`             | `public/assets/`              | The portrait, the photo `t128n.png`, and every clay image: full renders as PNG, page versions as WebP, and `card.jpg`. |

Only a page that exports `title` gets an image, and every published post gets one from its `postUrl`. Notes get one from `noteUrl`. Glyphs exports a title, so the images include `/og/projects.jpg`, `/og/blog.jpg`, `/og/glyphs.jpg`, and `/og/404.jpg`, plus `/og/blog-<id>.jpg` per post. The homepage exports none and uses `card.jpg`. The route fails the build when two pathnames flatten to the same slug; see [`collectOgPages`](./og.md#collectogpages).

## Feeds and discovery

| URL                         | Source                                  | Content                                                                                                                  |
| --------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `/rss.xml`                  | `src/pages/rss.xml.ts`                  | The feed of posts and notes. See [RSS](../learn/discovery.md#rss).                                                       |
| `/sitemap-index.xml`        | `@astrojs/sitemap`                      | The sitemap index for `sitemap-0.xml`; `/404/` and `/glyphs/` are excluded, and so is `/blog/` while there are no posts. |
| `/robots.txt`               | `src/pages/robots.txt.ts`               | Crawler rules and the sitemap URL.                                                                                       |
| `/llms.txt`                 | `src/pages/llms.txt.ts`                 | A plain-text site summary.                                                                                               |
| `/humans.txt`               | `src/pages/humans.txt.ts`               | The author and the technology.                                                                                           |
| `/.well-known/security.txt` | `src/pages/.well-known/security.txt.ts` | The security contact.                                                                                                    |

The text endpoints all render through [`renderText`](./text.md#rendertext) and answer with `text/plain; charset=utf-8`. The OG route answers with `image/jpeg`; because static output drops response headers, the cache policy for `/og/*` lives in `public/_headers` as `Cache-Control: public, max-age=3600`.
