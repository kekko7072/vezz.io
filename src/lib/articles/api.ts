import { browser, building } from '$app/environment';
import type { Article, ArticleSummary } from '$lib/types/article';
import { getArticleBySlug, loadArticles } from './index';

// v2: v1 entries may hold the empty list the API returned before bundled
// articles were merged in.
const ARTICLES_CACHE_KEY = 'vezz:articles:index:v2';
const ARTICLE_CACHE_PREFIX = 'vezz:articles:detail:v1:';
const CACHE_TTL_MS = 5 * 60 * 1000;

type CacheEntry<T> = {
	value: T;
	expiresAt: number;
};

function toSummary(article: Article): ArticleSummary {
	const { content: _content, ...summary } = article;
	return summary;
}

function readCache<T>(key: string): T | null {
	if (!browser) return null;

	try {
		const raw = sessionStorage.getItem(key);
		if (!raw) return null;

		const cached = JSON.parse(raw) as CacheEntry<T>;
		if (!cached.expiresAt || cached.expiresAt < Date.now()) {
			sessionStorage.removeItem(key);
			return null;
		}

		return cached.value;
	} catch {
		sessionStorage.removeItem(key);
		return null;
	}
}

function writeCache<T>(key: string, value: T) {
	if (!browser) return;

	try {
		const entry: CacheEntry<T> = {
			value,
			expiresAt: Date.now() + CACHE_TTL_MS
		};
		sessionStorage.setItem(key, JSON.stringify(entry));
	} catch {
		// Storage can be unavailable in private contexts; the API/CDN cache still handles reuse.
	}
}

function isArticleSummary(value: unknown): value is ArticleSummary {
	if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
	const article = value as ArticleSummary;
	return (
		typeof article.id === 'string' &&
		typeof article.slug === 'string' &&
		typeof article.title === 'string' &&
		typeof article.excerpt === 'string' &&
		typeof article.date === 'string' &&
		Array.isArray(article.tags) &&
		article.published === true
	);
}

function isArticle(value: unknown): value is Article {
	return isArticleSummary(value) && typeof (value as Article).content === 'string';
}

/** Articles shipped with the site: prerendered into the HTML, and the fallback when the API has none. */
export function bundledSummaries(): ArticleSummary[] {
	return loadArticles().map(toSummary);
}

/**
 * Bundled JSON articles plus the API's, newest first. The API can be empty or
 * behind the repository (Firestore is seeded separately), so it never hides a
 * bundled article; an API article with the same slug replaces the bundled one.
 */
function mergeSummaries(remote: ArticleSummary[]): ArticleSummary[] {
	const bySlug = new Map(bundledSummaries().map((article) => [article.slug, article]));
	for (const article of remote) bySlug.set(article.slug, article);
	return [...bySlug.values()].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function loadArticleSummaries(fetcher: typeof fetch = fetch): Promise<ArticleSummary[]> {
	const cached = readCache<ArticleSummary[]>(ARTICLES_CACHE_KEY);
	if (cached) return cached;

	try {
		const response = await fetcher('/api/articles', {
			headers: { Accept: 'application/json' }
		});

		if (response.ok) {
			const data = (await response.json()) as { articles?: unknown };
			const articles = mergeSummaries(Array.isArray(data.articles) ? data.articles.filter(isArticleSummary) : []);
			writeCache(ARTICLES_CACHE_KEY, articles);
			return articles;
		}
	} catch {
		// Local static builds and first-time Firebase setups can use bundled JSON until Firestore is seeded.
	}

	const fallback = bundledSummaries();
	writeCache(ARTICLES_CACHE_KEY, fallback);
	return fallback;
}

export async function loadArticleBySlug(
	slug: string,
	fetcher: typeof fetch = fetch
): Promise<Article | undefined> {
	// The API does not exist while prerendering.
	if (building) return getArticleBySlug(slug);

	const cacheKey = `${ARTICLE_CACHE_PREFIX}${slug}`;
	const cached = readCache<Article>(cacheKey);
	if (cached) return cached;

	try {
		const response = await fetcher(`/api/articles/${encodeURIComponent(slug)}`, {
			headers: { Accept: 'application/json' }
		});

		if (response.ok) {
			const data = (await response.json()) as { article?: unknown };
			if (isArticle(data.article)) {
				writeCache(cacheKey, data.article);
				return data.article;
			}
		}
	} catch {
		// Fall back to bundled JSON below.
	}

	const fallback = getArticleBySlug(slug);
	if (fallback) writeCache(cacheKey, fallback);
	return fallback;
}
