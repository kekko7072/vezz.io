import { articlesLlmsTxt, plainText } from '$lib/server/ai-docs';

export const prerender = true;

export const GET = () => plainText(articlesLlmsTxt());
