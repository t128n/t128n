---
title: site
description: The site-wide configuration object.
section: Reference
order: 10
---

## site

```ts
export declare const site: {
  url: string;
  title: string;
  description: string;
  author: string;
  repo: string;
  social: { github: string; x: string; email: string };
  projects: { title: string; description: string };
  blog: { title: string; description: string };
  notes: { title: string; description: string };
};
```

The one object for the site's identity. `url` is the absolute origin used in canonical links, feeds, and JSON-LD. `title`, `description`, and `author` feed the document head and the default social image. `repo` is the `owner/name` GitHub repository used for repository links. `social` holds the profile and contact URLs. `blog` holds the title and description of the blog index, and `notes` and `projects` the same for the notes and projects pages.

The value is defined in `src/lib/site.ts` and read by layouts, feeds, and discovery files. Changing it changes every place at once. See [the site identity](../learn/why-this-site.md#the-site-identity).
