import type { APIContext } from "astro";
import { site } from "@/lib/site";
import { renderText } from "@/lib/text";
import template from "@/assets/robots.txt?raw";

export async function GET(context: APIContext) {
  const sitemapUrl = new URL("sitemap-index.xml", context.site ?? site.url);

  return renderText(template, {
    sitemap_url: sitemapUrl.href,
  });
}
