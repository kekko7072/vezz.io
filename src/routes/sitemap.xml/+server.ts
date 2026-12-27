import { loadArticles } from '$lib/articles';
import { absoluteUrl } from '$lib/constants/site';
import { PACKAGES } from '$lib/data/universal-local-ai';

export const prerender = true;

export const GET = () => {
	const entries: { path: string; lastmod?: string }[] = [
		{ path: '/' },
		{ path: '/universal-local-ai' },
		...PACKAGES.map((pkg) => ({ path: `/universal-local-ai/${pkg.slug}` })),
		...loadArticles().map((article) => ({
			path: `/articles/${article.slug}`,
			lastmod: article.updatedAt ?? article.date
		}))
	];

	const urls = entries
		.map(({ path, lastmod }) => {
			const lastmodTag = lastmod ? `<lastmod>${new Date(lastmod).toISOString()}</lastmod>` : '';
			return `  <url><loc>${absoluteUrl(path)}</loc>${lastmodTag}</url>`;
		})
		.join('\n');

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
		{ headers: { 'Content-Type': 'application/xml' } }
	);
};
