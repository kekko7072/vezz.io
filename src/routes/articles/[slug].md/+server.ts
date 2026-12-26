import { error } from '@sveltejs/kit';
import { getAllArticleSlugs, getArticleBySlug } from '$lib/articles';
import { articleMarkdown, markdown } from '$lib/server/ai-docs';
import type { EntryGenerator, RequestHandler } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => getAllArticleSlugs().map((slug) => ({ slug }));

export const GET: RequestHandler = ({ params }) => {
	const article = getArticleBySlug(params.slug);
	if (!article) throw error(404, 'Article not found');
	return markdown(articleMarkdown(article));
};
