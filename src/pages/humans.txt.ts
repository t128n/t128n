import type { APIContext } from "astro";
import { lastUpdateDate } from "@/lib/humans";
import { site } from "@/lib/site";
import { renderText } from "@/lib/text";
import template from "@/assets/humans.txt?raw";

const lastUpdate = lastUpdateDate();

export async function GET(context: APIContext) {
  const host = context.site?.hostname ?? "t128n.dev";

  return renderText(template, {
    author: site.author,
    host,
    bluesky: site.social.bluesky,
    github: site.social.github,
    last_update: lastUpdate,
  });
}
