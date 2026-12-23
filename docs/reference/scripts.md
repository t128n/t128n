---
title: scripts
description: The package scripts used to run, check, and build the site.
section: Reference
order: 70
---

All scripts run through Bun. See [running the site](../quick-start/run-the-site.md) and the [static build](../learn/why-this-site.md).

## Scripts

| Script      | Command                   | Purpose                           |
| ----------- | ------------------------- | --------------------------------- |
| `dev`       | `bun --bun astro dev`     | Start the dev server.             |
| `build`     | `bun --bun astro build`   | Write the static site to `dist/`. |
| `preview`   | `bun --bun astro preview` | Serve the built site.             |
| `fmt`       | `oxfmt`                   | Format the repository.            |
| `fmt:check` | `oxfmt --check`           | Check formatting without writing. |
| `lint`      | `oxlint`                  | Lint the repository.              |
| `lint:fix`  | `oxlint --fix`            | Lint and apply safe fixes.        |
| `test`      | `bun test`                | Run the test suite.               |
| `note`      | `bun scripts/note.ts`     | Publish a note and open it in X.  |
