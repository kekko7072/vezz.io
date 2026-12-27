<script lang="ts">
	import { PERSONAL_INFO } from '$lib/constants/personal';
	import { absoluteUrl } from '$lib/constants/site';

	export let title: string;
	export let description: string;
	/** Root-relative path of the page, used for the canonical URL. */
	export let path: string;
	export let image: string = PERSONAL_INFO.profileImage.src;
	export let imageAlt: string = PERSONAL_INFO.profileImage.alt;
	export let type: 'website' | 'profile' | 'article' = 'website';
	export let publishedTime: string | undefined = undefined;
	/** schema.org structured data for the page. */
	export let jsonLd: Record<string, unknown> | undefined = undefined;

	$: url = absoluteUrl(path);
	$: imageUrl = absoluteUrl(image);
	// Escaping "<" stops content from closing the script element early.
	$: jsonLdTag = jsonLd
		? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}${'<'}/script>`
		: '';
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="author" content={PERSONAL_INFO.name.full} />
	<link rel="canonical" href={url} />

	<meta property="og:site_name" content={PERSONAL_INFO.siteName} />
	<meta property="og:type" content={type} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={imageUrl} />
	<meta property="og:image:alt" content={imageAlt} />
	{#if type === 'profile'}
		<meta property="profile:first_name" content={PERSONAL_INFO.name.first} />
		<meta property="profile:last_name" content={PERSONAL_INFO.name.last} />
	{/if}
	{#if publishedTime}
		<meta property="article:published_time" content={publishedTime} />
	{/if}
	<meta name="twitter:card" content={type === 'article' ? 'summary_large_image' : 'summary'} />

	{@html jsonLdTag}
</svelte:head>
