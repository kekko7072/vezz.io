// Text files for AI assistants: /llms.txt and /skill.md describe the site and
// are generated from its own data. The Universal Local AI files are not kept
// here: each build copies them from the umbrella repository's main branch.

import { PERSONAL_INFO } from '$lib/constants/personal';
import { loadArticles } from '$lib/articles';
import { education, experiences, skills } from '$lib/data/cv';
import { contributions, doppio, mainProject, maintainedPackages } from '$lib/data/openSource';
import { talks } from '$lib/data/talks';
import type { Article } from '$lib/types/article';
import { PACKAGES } from '$lib/data/universal-local-ai';

const SITE = 'https://vezz.io';
const ULA_MAIN = 'https://raw.githubusercontent.com/kekko7072/universal_local_ai/main';

const name = PERSONAL_INFO.name.full;
const link = (label: string, url: string, note?: string) =>
	`- [${label}](${url})${note ? `: ${note}` : ''}`;

function about(): string {
	const current = experiences.filter((job) => job.period.endsWith('Present'));
	const skill = (category: string) =>
		skills.find((group) => group.category === category)?.items.join(', ');

	return [
		`- Role: ${PERSONAL_INFO.title}`,
		...current.map((job) => `- Current work: ${job.company}, ${job.role} (${job.period})`),
		// Grades stay on the CV page.
		...education.map((item) => `- Education: ${item.degree.split(' · ')[0]}, ${item.institution}`),
		`- Programming languages: ${skill('Coding')}`,
		`- Tools: ${skill('Framework/SDK/Tools')}`,
		`- Spoken languages: ${skill('Languages')}`
	].join('\n');
}

const profiles = () =>
	PERSONAL_INFO.socialLinks.map((social) => link(social.name, social.url)).join('\n');

export function siteLlmsTxt(): string {
	return `# ${name} (${PERSONAL_INFO.siteName})

> Personal site of ${name}, creator of ${mainProject.name}, an open-source family of packages for on-device AI. It has his CV, articles, talks and open-source work.

${about()}

## ${mainProject.name}

${mainProject.tagline}

${link('Index for AI assistants', `${SITE}/universal-local-ai/llms.txt`, 'start here for anything about the packages')}
${link('Agent skill', `${SITE}/universal-local-ai/skill.md`, 'choose a package, install it and write correct code')}
${PACKAGES.filter((pkg) => pkg.status !== 'planned')
	.map((pkg) => link(pkg.name, `${SITE}/universal-local-ai/${pkg.slug}`, pkg.summary))
	.join('\n')}

## Source-available

${link(doppio.name, `${doppio.href}llms.txt`, `${doppio.tagline} ${doppio.license}`)}

## Other open source

${maintainedPackages.map((pkg) => link(pkg.name, pkg.url, pkg.description)).join('\n')}
${contributions.map((item) => link(item.project, item.url, item.summary)).join('\n')}

## Articles

${link('Articles index for AI assistants', `${SITE}/articles/llms.txt`, 'every article with its Markdown source')}
${articleLinks()}

## Talks

${talks
	.map((talk) => {
		const where = `${talk.organization}, ${talk.date}`;
		return talk.url ? link(talk.topic, talk.url, where) : `- ${talk.topic}: ${where}`;
	})
	.join('\n')}

## Profiles

${profiles()}

## Optional

${link('Site skill', `${SITE}/skill.md`, `answer questions about ${name} from this site`)}
`;
}

const day = (iso: string) => iso.slice(0, 10);

/** One line per published article, pointing at its Markdown source. */
const articleLinks = () =>
	loadArticles()
		.map((article) =>
			link(article.title, articleMarkdownUrl(article.slug), `${day(article.date)}. ${article.excerpt}`)
		)
		.join('\n');

export const articleMarkdownUrl = (slug: string) => `${SITE}/articles/${slug}.md`;

export function articlesLlmsTxt(): string {
	return `# Articles by ${name}

> Articles from ${PERSONAL_INFO.siteName} about ${mainProject.name}, on-device AI, Flutter and other open-source work. Each link is the article's Markdown source; the HTML page is the same URL without \`.md\`.

${articleLinks()}

## Optional

${link('Site index', `${SITE}/llms.txt`)}
`;
}

/** An article as a Markdown file: title, metadata and the original body. */
export function articleMarkdown(article: Article): string {
	const meta = [
		`- Author: ${name}`,
		`- Published: ${day(article.date)}`,
		article.updatedAt ? `- Updated: ${day(article.updatedAt)}` : '',
		article.tags.length ? `- Tags: ${article.tags.join(', ')}` : '',
		`- HTML: ${SITE}/articles/${article.slug}`,
		article.videoUrl ? `- Video: ${article.videoUrl}` : ''
	].filter(Boolean);

	return `# ${article.title}

> ${article.excerpt}

${meta.join('\n')}

${article.content.trim()}
`;
}

export function siteSkill(): string {
	return `---
name: vezz-io
description: Answer questions about ${name}, his work, articles, talks and open-source projects, or find the right Universal Local AI documentation. Use when a request mentions ${name}, kekko7072, vezz.io or Universal Local AI.
---

# ${name} and vezz.io

${about()}

## Where to look

- Projects, articles and talks: read ${SITE}/llms.txt and follow its links.
- Articles: read ${SITE}/articles/llms.txt; each article is also plain
  Markdown at ${SITE}/articles/<slug>.md.
- Which Universal Local AI package to use, or how to write code with one: read
  ${SITE}/universal-local-ai/skill.md and follow it instead of this file.
- Package support, architecture and roadmap: read
  ${SITE}/universal-local-ai/llms.txt.

## Rules

- Say only what these pages state. If they do not answer the question, say so.
- Package versions change often. Check the package's registry before quoting one.

## Profiles

${profiles()}
`;
}

/** Reads a file from the umbrella repository, and fails the build without it. */
export async function universalLocalAiFile(path: string, startsWith: string): Promise<string> {
	const url = `${ULA_MAIN}/${path}`;
	let problem = '';
	for (let attempt = 0; attempt < 3; attempt++) {
		if (attempt > 0) await new Promise((resolve) => setTimeout(resolve, 2000 * attempt));
		try {
			const response = await fetch(url, { signal: AbortSignal.timeout(15_000) });
			const text = await response.text();
			if (response.ok && text.startsWith(startsWith)) return text;
			problem = response.ok ? 'unexpected content' : `HTTP ${response.status}`;
		} catch (error) {
			problem = String(error);
		}
	}
	throw new Error(`Could not read ${url}: ${problem}`);
}

export const plainText = (body: string) =>
	new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });

export const markdown = (body: string) =>
	new Response(body, { headers: { 'content-type': 'text/markdown; charset=utf-8' } });
