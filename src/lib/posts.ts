import type { CollectionEntry } from "astro:content";

export type BlogPost = CollectionEntry<"blog">;

export function isPublished(post: BlogPost, production = import.meta.env.PROD): boolean {
  return production ? !post.data.draft : true;
}

export function sortByPublishedAt(a: BlogPost, b: BlogPost): number {
  return b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf();
}

/** The posts a build publishes, newest first. */
export function publishedPosts(posts: BlogPost[], production = import.meta.env.PROD): BlogPost[] {
  return posts.filter((post) => isPublished(post, production)).toSorted(sortByPublishedAt);
}

/** The post's slug: its collection id, the file path without the extension. */
export function postSlug(post: BlogPost): string {
  return post.id;
}

export function postUrl(post: BlogPost): string {
  return `/blog/${postSlug(post)}/`;
}

export function formatDate(date: Date, style: "long" | "medium" = "long"): string {
  return new Intl.DateTimeFormat("en", {
    dateStyle: style,
    timeZone: "UTC",
  }).format(date);
}
