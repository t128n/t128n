import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { isPublished } from "@/lib/posts";
import { site } from "@/lib/site";
import { renderText } from "@/lib/text";
import template from "@/assets/llms.txt?raw";

export async function GET(context: APIContext) {
  const posts = (await getCollection("blog")).filter((post) => isPublished(post));
  const origin = new URL(context.site ?? site.url).origin;

  return renderText(template, {
    title: site.title,
    description: site.description,
    author: site.author,
    bluesky: site.social.bluesky,
    github: site.social.github,
    url: origin,
    post_count: posts.length,
  });
}
