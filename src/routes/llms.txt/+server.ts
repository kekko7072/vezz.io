import { plainText, siteLlmsTxt } from '$lib/server/ai-docs';

export const prerender = true;

export const GET = () => plainText(siteLlmsTxt());
