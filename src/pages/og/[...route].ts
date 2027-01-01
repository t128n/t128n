import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { collectOgPages, renderOgImage } from "@/lib/og";
import { noteExcerpt, noteUrl, publishedNotes } from "@/lib/notes";
import { postUrl, publishedPosts } from "@/lib/posts";

// Auto-discover all static .astro pages in src/pages (excluding dynamic routes)
const astroPages = import.meta.glob<{ title?: string }>("/src/pages/**/*.astro", { eager: true });

/** The published pathname for a page file: `/src/pages/blog/index.astro` is `/blog/`. */
function pagePathname(file: string): string {
  const route = file
    .replace(/^\/src\/pages/, "")
    .replace(/\.astro$/, "")
    .replace(/\/index$/, "");
  return route === "" ? "/" : `${route}/`;
}

// One image per page that exports `title`.
const staticPages = Object.entries(astroPages).flatMap(([file, mod]) =>
  mod.title ? [{ pathname: pagePathname(file), title: mod.title }] : [],
);

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = publishedPosts(await getCollection("blog"));
  const notes = publishedNotes(await getCollection("notes"));

  return collectOgPages([
    ...staticPages,
    ...posts.map((post) => ({ pathname: postUrl(post), title: post.data.title })),
    ...notes.map((note) => ({ pathname: noteUrl(note), title: noteExcerpt(note) })),
  ]).map(({ slug, title }) => ({
    params: { route: `${slug}.jpg` },
    props: { title },
  }));
};

export const GET: APIRoute = async ({ props }) => {
  const { title } = props as { title: string };
  const imageBuffer = await renderOgImage({ title });

  return new Response(Buffer.from(imageBuffer), {
    headers: {
      "Content-Type": "image/jpeg",
    },
  });
};
