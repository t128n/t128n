---
title: frontmatter
description: The fields of a blog entry and their types.
section: Reference
order: 50
---

The blog collection validates every entry against this schema. See [frontmatter](../learn/content.md#frontmatter).

## title

```ts
import { z } from "astro/zod";

export const title = z.string();
```

Required. The visible title on the article page, the blog index, the feed, and the social image.

## description

```ts
import { z } from "astro/zod";

export const description = z.string().optional();
```

Optional. A one-line summary used by the article header, the blog index, the document metadata, and the social image.

## publishedAt

```ts
import { z } from "astro/zod";

export const publishedAt = z.coerce.date();
```

Required. The publication date. It accepts a date string such as `2026-12-05` and is coerced to a `Date`. It orders the blog index and the feed.

## updatedAt

```ts
import { z } from "astro/zod";

export const updatedAt = z.coerce.date().optional();
```

Optional. The last edit date. When present, the article header and the article metadata show it.

## draft

```ts
import { z } from "astro/zod";

export const draft = z.boolean().default(false);
```

Optional, default `false`. A draft is visible in development and excluded from production builds. See [drafts](../learn/content.md#drafts).
