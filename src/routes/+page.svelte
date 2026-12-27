<script lang="ts">
	import Navigation from '$lib/components/Navigation.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import UniversalLocalAiSection from '$lib/components/UniversalLocalAiSection.svelte';
	import ArticlesSection from '$lib/components/ArticlesSection.svelte';
	import TalksSection from '$lib/components/TalksSection.svelte';
	import OpenSourceSection from '$lib/components/OpenSourceSection.svelte';
	import CVSection from '$lib/components/CVSection.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { PERSONAL_INFO } from '$lib/constants/personal';
	import { profileJsonLd } from '$lib/utils/structured-data';
</script>

<Seo
	title={PERSONAL_INFO.seoTitle}
	description={PERSONAL_INFO.seoDescription}
	path="/"
	type="profile"
	jsonLd={profileJsonLd}
/>

<Navigation />

<Hero />
<UniversalLocalAiSection />
<ArticlesSection />
<TalksSection />
<OpenSourceSection />
<CVSection />

<Footer />
