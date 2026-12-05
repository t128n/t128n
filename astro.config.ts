// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
  site: "https://t128n.dev",
  integrations: [
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page);
        return pathname !== "/404/" && pathname !== "/glyphs/";
      },
    }),
    mdx(),
  ],
  redirects: {
    "/go/bsky": "http://mu.social/profile/t128n.dev",
    "/writing": "/blog/",
    "/writing/[...slug]": "/blog/[...slug]",
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
      wrap: false,
    },
  },
});
