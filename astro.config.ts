// @ts-check
import { readdirSync } from "node:fs";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";

const unlisted = ["/404/", "/glyphs/"];
const hasPosts = readdirSync("src/content/blog").some((file) => /\.mdx?$/.test(file));
if (!hasPosts) unlisted.push("/blog/");

// https://astro.build/config
export default defineConfig({
  site: "https://t128n.dev",
  integrations: [
    sitemap({
      filter: (page) => !unlisted.includes(new URL(page).pathname),
    }),
    mdx(),
  ],
  redirects: {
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
