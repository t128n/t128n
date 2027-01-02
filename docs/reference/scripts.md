---
title: scripts
description: The package scripts used to run, check, and build the site.
section: Reference
order: 70
---

All scripts run through Bun. See [running the site](../quick-start/run-the-site.md) and the [static build](../learn/why-this-site.md).

## Scripts

| Script      | Command                   | Purpose                            |
| ----------- | ------------------------- | ---------------------------------- |
| `dev`       | `bun --bun astro dev`     | Start the dev server.              |
| `build`     | `bun --bun astro build`   | Write the static site to `dist/`.  |
| `preview`   | `bun --bun astro preview` | Serve the built site.              |
| `fmt`       | `oxfmt`                   | Format the repository.             |
| `fmt:check` | `oxfmt --check`           | Check formatting without writing.  |
| `lint`      | `oxlint`                  | Lint the repository.               |
| `lint:fix`  | `oxlint --fix`            | Lint and apply safe fixes.         |
| `test`      | `bun test`                | Run the test suite.                |
| `note`      | `bun scripts/note.ts`     | Publish a note and open it in X.   |
| `assets`    | `bun scripts/assets.ts`   | Copy the images from t128n/assets. |

## Updating the images

`bun run assets ../assets` takes the path of a checkout of [t128n/assets](https://github.com/t128n/assets). It copies both images of every project, and a new version of every other image the site already has, including the favicon. It prints the files that changed and never deletes one.
