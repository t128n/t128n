---
title: text
description: The Liquid renderer for plain-text responses.
section: Reference
order: 80
---

## renderText

```ts
export declare function renderText(
  template: string,
  data: Record<string, unknown>,
): Promise<Response>;
```

Renders a Liquid template and returns a response with `Content-Type: text/plain; charset=utf-8`. Liquid leaves output unescaped, which the `.txt` templates rely on for URLs and prose. A template error rejects, so the endpoint fails the build instead of serving partial text. See [plain-text responses](../learn/discovery.md#plain-text-responses).
