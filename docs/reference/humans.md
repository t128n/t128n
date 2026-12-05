---
title: humans
description: The deterministic last-update date for humans.txt.
section: Reference
order: 90
---

## lastUpdateDate

```ts
export declare function lastUpdateDate(
  readGitDate?: () => string,
  env?: Record<string, string | undefined>,
): string;
```

Returns the date to publish as the last update. It reads the last commit date first. A source archive has no git history, so `SOURCE_DATE_EPOCH` supplies the same date deterministically. With neither, it returns `"unknown"` rather than the build clock, so identical sources produce identical bytes. Both arguments are injectable for tests; by default it reads git and `process.env`. See [last update](../learn/discovery.md#last-update).
