---
title: Run the site
description: Install dependencies, start the dev server, run the checks, and build the static output.
section: Quick start
order: 2
---

You get the site running locally and a production build in `dist/`.

## Install dependencies

This repo uses Bun. The pinned version is in `mise.toml`.

```sh
bun install
```

## Start the dev server

The dev server watches content and source files and reloads the page.

```sh
bun run dev
```

Open `http://localhost:4321/`.

## Run the checks

The checks are linting, formatting, type checking, and tests.

```sh
bun run lint
bun run fmt:check
bun astro check
bun run test
```

## Build and preview

The build writes static HTML, feeds, and images to `dist/`. Preview serves that output.

```sh
bun run build
bun run preview
```
