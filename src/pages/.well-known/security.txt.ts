import type { APIContext } from "astro";
import { site } from "@/lib/site";
import { renderText } from "@/lib/text";
import template from "@/assets/security.txt?raw";

export async function GET(context: APIContext) {
  const siteUrl = context.site ?? site.url;
  const canonicalUrl = new URL(".well-known/security.txt", siteUrl);

  const expiresDate = new Date();
  expiresDate.setFullYear(expiresDate.getFullYear() + 1);

  return renderText(template, {
    contact: `https://github.com/${site.repo}/security/advisories/new`,
    policy: `https://github.com/${site.repo}/blob/main/SECURITY.md`,
    preferred_languages: "en",
    canonical: canonicalUrl.href,
    expires: expiresDate.toISOString(),
  });
}
