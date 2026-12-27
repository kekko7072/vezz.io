import { PERSONAL_INFO } from '$lib/constants/personal';
import { SITE_URL, absoluteUrl } from '$lib/constants/site';
import type { Article } from '$lib/types/article';

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const person = {
	'@type': 'Person',
	'@id': PERSON_ID,
	name: PERSONAL_INFO.name.full,
	givenName: PERSONAL_INFO.name.first,
	familyName: PERSONAL_INFO.name.last,
	alternateName: 'kekko7072',
	url: `${SITE_URL}/`,
	image: absoluteUrl(PERSONAL_INFO.profileImage.src),
	jobTitle: PERSONAL_INFO.title,
	description: PERSONAL_INFO.seoDescription,
	alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Padua' },
	sameAs: PERSONAL_INFO.socialLinks.map((link) => link.url)
};

/** Tells search engines that the home page is the profile of this person. */
export const profileJsonLd = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'WebSite',
			'@id': WEBSITE_ID,
			url: `${SITE_URL}/`,
			name: PERSONAL_INFO.name.full,
			alternateName: PERSONAL_INFO.siteName,
			inLanguage: 'en',
			publisher: { '@id': PERSON_ID }
		},
		{
			'@type': 'ProfilePage',
			'@id': `${SITE_URL}/#profile`,
			url: `${SITE_URL}/`,
			name: PERSONAL_INFO.name.full,
			isPartOf: { '@id': WEBSITE_ID },
			mainEntity: { '@id': PERSON_ID }
		},
		person
	]
};

export function articleJsonLd(article: Article) {
	const url = absoluteUrl(`/articles/${article.slug}`);
	return {
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: article.title,
		description: article.excerpt,
		datePublished: article.date,
		...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
		...(article.imageUrl ? { image: absoluteUrl(article.imageUrl) } : {}),
		keywords: article.tags,
		url,
		mainEntityOfPage: url,
		author: {
			'@type': 'Person',
			'@id': PERSON_ID,
			name: PERSONAL_INFO.name.full,
			url: `${SITE_URL}/`
		}
	};
}
