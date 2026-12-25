import { markdown, siteSkill } from '$lib/server/ai-docs';

export const prerender = true;

export const GET = () => markdown(siteSkill());
