// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://t128n.dev",
  integrations: [
    react(),
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page);
        return pathname !== "/404/" && pathname !== "/glyphs/" && !pathname.startsWith("/design/");
      },
    }),
    mdx(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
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
