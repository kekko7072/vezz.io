import { plainText, universalLocalAiFile } from '$lib/server/ai-docs';

export const prerender = true;

export const GET = async () => plainText(await universalLocalAiFile('llms.txt', '# Universal Local AI'));
