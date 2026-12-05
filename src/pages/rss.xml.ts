import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { postUrl, publishedPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export async function GET(context: APIContext) {
  const posts = publishedPosts(await getCollection("blog"));

  return rss({
    title: site.title,
    description: site.description,
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      ...(post.data.description ? { description: post.data.description } : {}),
      pubDate: post.data.publishedAt,
      link: postUrl(post),
    })),
  });
}
