# Architecture review, 2026-12-05

On 2026-12-05, a review was run at `t128n/t128n@13cc516` (plus uncommitted docs work, see [docs WIP](../subsystems/docs-wip-2026-12-05.md)) using the improve-codebase-architecture procedure. The user approved all six candidates with "lgtm to all".

The review report itself lived in the OS temp dir (`architecture-review-20261205-081809.html`) and is not a durable source. Its candidates, as approved:

1. **OG route name, one interface.** Three hand-rolled derivations (`src/layouts/base.astro:29`, `src/pages/og/[...route].ts:11-59`, plus the docs WIP) and one page (`src/pages/glyphs.astro`) that advertises an OG image never built. Approved, **held** until the docs WIP lands.
2. **Delete the second glyph source of truth.** `src/components/wordmark.astro` encoded the same cells as `toSvg("t128n")` from `src/lib/glyphs.ts`; measured 48 ink + 7 shadow cells, identical sets. Approved, **delegated** 2026-12-05.
3. **Deepen the text endpoints.** Four endpoints (`humans`, `llms`, `robots`, `security`) repeated Liquid init, render and `text/plain` response. Approved, **delegated** 2026-12-05.
4. **Collapse the content read → filter → sort pipeline.** Six call sites, and the docs WIP shipped two representations of the docs section order. Approved, **held** until the docs WIP lands.
5. **Stop claims and pins from drifting.** Stale "Bootstrap" claim (`src/assets/humans.txt:13`), `DESIGN.md` pointing at the deleted `src/styles/open.css`, `CLAUDE.md` duplicating `AGENTS.md`, Bun pinned in four places, `open.css@main`, hardcoded repo slug in `src/pages/.well-known/security.txt.ts:16`. Approved, **held** until the docs WIP lands.
6. **Give the glyph editor a seam.** Inline page script in `src/pages/glyphs.astro` held untested filename/clamp logic. Approved, **delegated** 2026-12-05, marked speculative in the review.

Held means: do not edit the files the docs WIP owns until that work is committed or quiet; see [docs WIP](../subsystems/docs-wip-2026-12-05.md).

## Status on 2026-12-05 (later the same day)

- Card 2 **implemented** by a subagent: `src/components/wordmark.astro` now renders `toSvg("t128n")` behind the same component; the hand-encoded rects are gone. Rasterised comparison at 360 px was byte-identical on `/` and `/glyphs/`.
- Card 3 **implemented** by a subagent: `src/lib/text.ts` exports `renderText(template, data): Promise<Response>`; the four endpoints call it. Built `.txt` outputs matched a direct Liquid render byte-for-byte.
- Card 6 **implemented** by a subagent: `src/lib/glyph-editor.ts` holds `downloadName`, `cellSize`, `missingWarning` and a `mount()` adapter; the page script is one `mount()` call. 10 tests through the module interface.
- Verified after those three: `bun run test` 35 pass / 6 files, lint clean, `fmt:check` pass, `astro check` 0 errors, build complete.
- Card 4 **shrank**: with docs pages unpublished, the pipeline duplication is the four blog call sites only.
- Cards 1, 4 and 5 were **still held** on 2026-12-05 pending the user's confirmation that the docs work is final/committed.
- The user confirmed "final" on 2026-12-05; cards 1, 4 and 5 were then delegated. Card 1 adds `ogSlug(pathname)` to `src/lib/og.ts` and makes `glyphs.astro` export its title so its advertised OG image exists; card 4 adds `publishedPosts(posts)` to `src/lib/posts.ts`; card 5 adds `site.repo`, pins the stylesheet to `t128n/open.css@cdde3b5`, unifies Bun to 1.4.2, keeps `CLAUDE.md` a symlink to `AGENTS.md`, and fixes the Bootstrap/`src/styles/open.css` claims.

## Final state on 2026-12-05

All six cards were implemented in the working tree, uncommitted. Lead verification after the last agent:

- `bun run test` 43 pass / 6 files, lint clean, `fmt:check` clean, `astro check` 0 errors.
- Clean build (after deleting `node_modules/.astro`, `dist`, `.astro`) produced 4 pages and `/og/{404,blog,glyphs,index}.jpg`; every built `og:image` resolved to a file.
- A temporary blog post produced `/blog/<id>/` and `/og/blog-<id>.jpg`; removed afterwards, and the build was clean again only after clearing `node_modules/.astro` (see [repo conventions](../conventions/repo.md)).
- `CLAUDE.md` is a symlink again; a subagent had briefly replaced it with a pointer because writing through the symlink overwrote `AGENTS.md`.

## Known defects not covered by the six cards

An exploration pass on 2026-12-05 also found defects. The user asked for six of them to be fixed the same day, and they were, in the working tree:

- `/writing/*` redirect: `public/_redirects` now has `/writing/* /blog/:splat/ 301` (Cloudflare splat, verified against Cloudflare docs) and `astro.config.ts` registers `"/writing/[...slug]": "/blog/[...slug]"` for dev; static build accepts it.
- Sitemap filter now compares pathnames exactly, so posts named `404` or `glyphs` stay in the sitemap.
- `llms.txt` now uses `new URL(context.site ?? site.url).origin`, matching the other text endpoints.
- OG slug collisions now throw at build time via `collectOgPages`; covered by unit tests.
- `docs/reference/routes.md` was rewritten against the actual tree (no `/docs/` routes), including the real OG-image rule.
- `og.test.ts` parses the JPEG frame header and asserts 1200×630.

Still unfixed after 2026-12-05: the site has no local test of Cloudflare applying `_headers`/`_redirects` (only generated files and Astro dev were checked); the sitemap filter hard-codes two paths that could drift from the pages; and `lastUpdateDate()`'s `"unknown"` fallback appears verbatim in `humans.txt` if neither git nor `SOURCE_DATE_EPOCH` exists.

Later on 2026-12-05 the user also asked for four low-priority fixes, which landed:

- `/go/bsky` now redirects (301) to `http://mu.social/profile/t128n.dev` via `public/_redirects` and `astro.config.ts`.
- OG cache headers moved to `public/_headers` as `public, max-age=3600` (not immutable, because URLs are not content-hashed); the route no longer sends an ignored header.
- `humans.txt`'s date now resolves git → `SOURCE_DATE_EPOCH` → `"unknown"`, never the build clock (`src/lib/humans.ts`).
- `postSlug(post)` is now the single slug source; the blog route and `postUrl` both use it. A nested post was built and produced `/blog/nested/hello/` and `/og/blog-nested-hello.jpg`.

## Why 1 and 4 were coupled to the docs work

At the mid-morning shape, the uncommitted docs section added a third OG slug derivation (`docs-${doc.id...}` in `src/pages/og/[...route].ts`) and a second docs ordering implementation (`src/pages/docs/index.astro:9` vs `src/pages/docs/[...slug].astro:6`). The final shape removed both, so refactoring then would have had to be redone twice.
