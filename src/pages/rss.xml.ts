import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { noteExcerpt, noteUrl, publishedNotes } from "@/lib/notes";
import { postUrl, publishedPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export async function GET(context: APIContext) {
  const posts = publishedPosts(await getCollection("blog")).map((post) => ({
    title: post.data.title,
    ...(post.data.description ? { description: post.data.description } : {}),
    pubDate: post.data.publishedAt,
    link: postUrl(post),
  }));
  const notes = publishedNotes(await getCollection("notes")).map((note) => ({
    title: noteExcerpt(note),
    description: noteExcerpt(note, Infinity),
    pubDate: note.data.publishedAt,
    link: noteUrl(note),
  }));

  return rss({
    title: site.title,
    description: site.description,
    site: context.site!,
    items: [...posts, ...notes].toSorted((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf()),
  });
}
