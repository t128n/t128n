---
title: scripts
description: The package scripts used to run, check, and build the site.
section: Reference
order: 70
---

All scripts run through Bun. See [running the site](../quick-start/run-the-site.md) and the [static build](../learn/why-this-site.md).

## Scripts

| Script      | Command                    | Purpose                               |
| ----------- | -------------------------- | ------------------------------------- |
| `dev`       | `bun --bun astro dev`      | Start the dev server.                 |
| `build`     | `bun --bun astro build`    | Write the static site to `dist/`.     |
| `preview`   | `bun --bun astro preview`  | Serve the built site.                 |
| `fmt`       | `oxfmt`                    | Format the repository.                |
| `fmt:check` | `oxfmt --check`            | Check formatting without writing.     |
| `lint`      | `oxlint`                   | Lint the repository.                  |
| `lint:fix`  | `oxlint --fix`             | Lint and apply safe fixes.            |
| `test`      | `bun test`                 | Run the test suite.                   |
| `syndicate` | `bun scripts/syndicate.ts` | Send new notes to Shoutrrr as drafts. |

## Syndication

After a deploy, the `syndicate` job in `.github/workflows/cd.yml` sends every published note in `src/content/notes/` that was not sent before to [Shoutrrr](https://shoutrrr.com). It creates a draft for all connected accounts and never publishes one.

| Setting          | Kind             | Purpose                                                      |
| ---------------- | ---------------- | ------------------------------------------------------------ |
| `SHOUTRRR_TOKEN` | Actions secret   | API key with write access. Without it the job sends nothing. |
| `SHOUTRRR_URL`   | Actions variable | Address of a self-hosted server. Default: Shoutrrr Cloud.    |

A sent note is recorded as the git ref `refs/syndicated/<id>` in the repository, which holds the sent text. Editing a note does not send it again. To send it again, delete the ref with `git push origin :refs/syndicated/<id>`. Within 24 hours Shoutrrr returns the first draft instead of creating a new one.
