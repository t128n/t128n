import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { collectOgPages, renderOgImage } from "@/lib/og";
import { noteExcerpt, noteUrl, publishedNotes } from "@/lib/notes";
import { postUrl, publishedPosts } from "@/lib/posts";

// Auto-discover all static .astro pages in src/pages (excluding dynamic routes)
const astroPages = import.meta.glob<{ title?: string; description?: string }>(
  "/src/pages/**/*.astro",
  { eager: true },
);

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
  mod.title
    ? [{ pathname: pagePathname(file), title: mod.title, description: mod.description }]
    : [],
);

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = publishedPosts(await getCollection("blog"));
  const notes = publishedNotes(await getCollection("notes"));

  return collectOgPages([
    ...staticPages,
    ...posts.map((post) => ({
      pathname: postUrl(post),
      title: post.data.title,
      description: post.data.description,
    })),
    ...notes.map((note) => ({ pathname: noteUrl(note), title: noteExcerpt(note) })),
  ]).map(({ slug, title, description }) => ({
    params: { route: `${slug}.jpg` },
    props: { data: { title, description } },
  }));
};

export const GET: APIRoute = async ({ props }) => {
  const { data } = props as { data: { title: string; description?: string } };
  const imageBuffer = await renderOgImage(data);

  return new Response(Buffer.from(imageBuffer), {
    headers: {
      "Content-Type": "image/jpeg",
    },
  });
};
