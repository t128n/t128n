# Repo conventions agents must know

As of 2026-12-05 at `t128n/t128n@13cc516` (plus uncommitted docs work, see [docs WIP](../subsystems/docs-wip-2026-12-05.md)).

## Verification, in this order

```
bun install --frozen-lockfile   # node_modules is not committed; a fresh checkout has none
bun run test                    # bun test, includes scripts/docs-check.test.ts
bun run lint                    # oxlint
bun run fmt:check               # oxfmt --check
bun astro check
bun run build                   # required for anything touching OG images or CSS output
```

On 2026-12-05, after cards 2, 3 and 6 landed, the suite was 35 tests in 6 files, all passing, lint and `fmt:check` clean, `astro check` at 0 errors, and the build completed. After all six cards landed the suite was 43 tests. `bun test` without `node_modules` fails with `Cannot find module '@resvg/resvg-js'`; that is a missing install, not a code bug.

## Redirects and discovery

- On 2026-12-05 the site used two redirect sources, with different roles: `public/_redirects` is what Cloudflare Pages applies, `astro.config.ts` is what dev and the static build's meta-refresh use. Both should agree on semantics. Cloudflare supports one splat and `:splat` in the destination; ordering matters, so exact rules come before wildcards.
- `/go/bsky` is a README short link: 301 to `http://mu.social/profile/t128n.dev`.
- `/writing/*` → `/blog/:splat/` (slug preserved). Astro registers the dynamic redirect for dev; production uses the host rule.
- The sitemap filter compares pathnames exactly (`/404/`, `/glyphs/`), not URL suffixes.
- OG route keys come from `ogSlug(pathname)`; `collectOgPages` throws on a collision at build time. A page needs an OG image only if it exports `title`.
- Static builds discard Response headers. `public/_headers` sets `Cache-Control: public, max-age=3600` for `/og/*` because those URLs are not content-hashed.

## Deterministic build outputs

`lastUpdateDate()` in `src/lib/humans.ts` resolves git commit date → `SOURCE_DATE_EPOCH` → `"unknown"`. Never use the build clock for published content: identical sources must produce identical bytes.

## Astro content cache hides deleted entries

Astro 7 caches the content layer in `node_modules/.astro/data-store.json`. On 2026-12-05, after deleting a temporary post, `bun run build` still emitted its page and OG image; `rm -rf dist .astro` did not help. Only `rm -rf node_modules/.astro` cleared it. When content disappears and the build still shows it, clear the content cache.

## The docs checks are a gate on library interfaces

The uncommitted `scripts/docs-check.ts` (tested by `scripts/docs-check.test.ts`) enforced on 2026-12-05:

- `checkCoverage`: every export of `src/lib/{site,posts,glyphs,og}.ts` has exactly one `##` entry on the matching `docs/reference/*.md` page, and no extra entries.
- `checkCrossLinks`: any backticked export name in a quick-start or learn page must link to its Reference entry.
- `checkReferenceToLearn`: every Reference page links into Learn.
- File links and anchors resolve; fenced `ts` examples are type-checked.

Consequences: adding an export to those four modules requires a Reference entry. New modules outside that list are unchecked; prefer a new module for helpers over widening a checked module's interface. This is why `text.ts` and `glyph-editor.ts` were added as new modules rather than extending `posts.ts` or `glyphs.ts`.

The docs are not published: they live in `docs/` and are excluded from the site build. `docs/agents/` and `docs/preview/` are excluded from the docs target.

## Runtime and pins

- Bun is the runtime and package manager. On 2026-12-05, after card 5 landed, `mise.toml`, `AGENTS.md`, `package.json` (`packageManager`) and both `bun-version` values in CI all said `1.4.2`; `engines.bun` intentionally stayed `>=1.4.0`.
- `CLAUDE.md` is a git symlink to `AGENTS.md` (git mode `120000`), not a copy. Do not write through it with tools that follow symlinks unless you mean to edit `AGENTS.md`; a 2026-12-05 subagent did exactly that by accident, restored the file, and briefly replaced the symlink with a pointer before the symlink was restored. Keep the symlink.
- No `node_modules` in a fresh checkout.

## Styling

As of `13cc516`, the base layout loads `https://cdn.jsdelivr.net/gh/t128n/open.css@main/open.css` and `src/styles/site.css` only overrides it. `DESIGN.md:18` still claimed a local `src/styles/open.css` on 2026-12-05; that file does not exist.
