---
title: Discovery
description: The feed, sitemap, robots file, and the plain-text files that describe the site.
section: Learn
order: 40
---

## The problem

A reader, a crawler, and a language model each need a machine-readable view of the site. Hand-maintained copies of the same list drift from the pages they describe.

## RSS

`/rss.xml` is built from the published posts and notes, newest first. Each item carries the title, the optional description, the publication date, and the post URL. A note has no title, so [`noteExcerpt`](../reference/notes.md#noteexcerpt) supplies one and the full text is the description.

The feed reads the same entries and the same URL helper as the blog index, so a missing post is missing from both.

## Sitemap and robots

`@astrojs/sitemap` writes `sitemap-index.xml` from the generated pages. It skips `404`, the unlisted glyphs page, and the blog index while there are no posts.

`/robots.txt` is rendered from a template. It points crawlers at the sitemap and nothing else.

## Files for machines

Three plain-text files describe the site outside HTML:

- `/llms.txt` names the site, the author, the main links, and whether a blog exists.
- `/humans.txt` names the person behind the site and the technology it uses.
- `/.well-known/security.txt` gives a security contact.

Each is a template rendered at build time, so the values come from the site identity rather than a duplicate copy.

## Plain-text responses

The text endpoints render through [`renderText`](../reference/text.md#rendertext). It returns `text/plain; charset=utf-8` and leaves Liquid output unescaped, which the templates rely on for URLs and prose. A template error rejects, so the build fails instead of serving partial text.

## Last update

`/humans.txt` publishes a last-update date. [`lastUpdateDate`](../reference/humans.md#lastupdatedate) reads the last commit date, falls back to `SOURCE_DATE_EPOCH`, and then returns `unknown` rather than the build clock. Identical sources therefore produce identical bytes.

## What it unlocks

- [Pages and layouts](./pages-and-layouts.md) generates the pages that the sitemap lists.
- [Content](./content.md) supplies the entries that the feed lists.
