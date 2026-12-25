import { markdown, universalLocalAiFile } from '$lib/server/ai-docs';

export const prerender = true;

export const GET = async () =>
	markdown(await universalLocalAiFile('skills/universal-local-ai/SKILL.md', '---\nname: universal-local-ai'));
