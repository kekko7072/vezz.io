import { error } from "@sveltejs/kit";
import { getAllArticleSlugs } from "$lib/articles";
import { loadArticleBySlug } from "$lib/articles/api";
import type { EntryGenerator, PageLoad } from "./$types";
import { marked } from "marked";

marked.setOptions({
  breaks: true,
  gfm: true,
});

// Bundled articles become static HTML; articles that exist only in Firestore
// still render in the browser through the SPA fallback.
export const prerender = "auto";

export const entries: EntryGenerator = () =>
  getAllArticleSlugs().map((slug) => ({ slug }));

export const load = (async ({ params, fetch }) => {
  const article = await loadArticleBySlug(params.slug, fetch);

  if (!article) {
    throw error(404, "Article not found");
  }

  return {
    article,
    contentHtml: await marked.parse(article.content),
  };
}) satisfies PageLoad;
