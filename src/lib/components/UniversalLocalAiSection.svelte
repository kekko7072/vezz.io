<script lang="ts">
	import { ECOSYSTEM, PACKAGES } from '$lib/data/universal-local-ai';
	import EcosystemDiagram from './ula/EcosystemDiagram.svelte';
	import PackageCard from './ula/PackageCard.svelte';
	import { onMount } from 'svelte';
	import { scrollToSection } from '$lib/utils/scroll';

	// The Open Source section (other contributions) is a separate section of the
	// home page: link to it only when it is on the page.
	let hasOpenSourceSection = false;
	onMount(() => {
		hasOpenSourceSection = document.getElementById('open-source') !== null;
	});
</script>

<section id="universal-local-ai" class="section" aria-labelledby="ula-title">
	<div class="container">
		<header class="intro">
			<p class="eyebrow">Featured open-source project</p>
			<h2 id="ula-title" class="section-title">{ECOSYSTEM.name}</h2>
			<p class="tagline">{ECOSYSTEM.tagline}</p>
			<p class="section-subtitle">
				{ECOSYSTEM.motto} One idiomatic library per language, on top of the AI your users' devices already
				have.
			</p>
			<div class="cta">
				<a class="cta-primary" href="/universal-local-ai">Explore the ecosystem</a>
				<a class="cta-link" href={ECOSYSTEM.repoUrl} target="_blank" rel="noopener noreferrer">
					GitHub<span class="sr-only"> (opens in a new tab)</span>
				</a>
			</div>
		</header>

		<EcosystemDiagram />

		<h3 class="sub-title">Packages</h3>
		<ul class="packages">
			{#each PACKAGES as pkg (pkg.slug)}
				<li><PackageCard {pkg} headingLevel={3} /></li>
			{/each}
		</ul>

		{#if hasOpenSourceSection}
			<p class="more-oss">
				Universal Local AI is my main open-source project. For my contributions to other projects, see
				<a href="#open-source" on:click|preventDefault={() => scrollToSection('open-source')}>Open Source</a>.
			</p>
		{/if}
	</div>
</section>

<style>
	.section {
		min-height: 100vh;
		padding: 8rem 2rem 6rem;
		background: #ffffff;
	}

	.container {
		max-width: 1200px;
		margin: 0 auto;
	}

	.intro {
		margin-bottom: 4rem;
	}

	.eyebrow {
		font-size: 0.875rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: #6e6e73;
		margin-bottom: 1rem;
	}

	.section-title {
		font-size: 5rem;
		font-weight: 700;
		letter-spacing: -0.03em;
		margin-bottom: 1.5rem;
		color: #0066cc;
		line-height: 0.95;
	}

	.tagline {
		font-size: 2.5rem;
		font-weight: 600;
		letter-spacing: -0.03em;
		color: #000000;
		line-height: 1.1;
		margin-bottom: 1rem;
	}

	.section-subtitle {
		color: #6e6e73;
		font-size: 1.25rem;
		line-height: 1.6;
		max-width: 640px;
		margin-bottom: 2rem;
	}

	.cta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1.5rem;
	}

	.cta-primary {
		display: inline-block;
		padding: 0.75rem 1.5rem;
		border-radius: 999px;
		background: #0066cc;
		color: #ffffff;
		text-decoration: none;
		font-weight: 500;
		transition: background 0.2s;
	}

	.cta-primary:hover {
		background: #004c99;
	}

	.cta-primary:focus-visible,
	.cta-link:focus-visible {
		outline: 2px solid #0066cc;
		outline-offset: 3px;
	}

	.cta-link {
		color: #0066cc;
		text-decoration: none;
		font-weight: 500;
	}

	.cta-link:hover {
		text-decoration: underline;
	}

	.sub-title {
		font-size: 2rem;
		font-weight: 700;
		letter-spacing: -0.02em;
		margin: 5rem 0 2rem;
		color: #000000;
	}

	.packages {
		list-style: none;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
		gap: 2rem;
	}

	.more-oss {
		margin-top: 3rem;
		color: #6e6e73;
		font-size: 1.0625rem;
		line-height: 1.6;
	}

	.more-oss a {
		color: #0066cc;
		text-decoration: none;
		font-weight: 500;
	}

	.more-oss a:hover {
		text-decoration: underline;
	}

	.more-oss a:focus-visible {
		outline: 2px solid #0066cc;
		outline-offset: 2px;
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip: rect(0 0 0 0);
		white-space: nowrap;
	}

	@media (max-width: 768px) {
		.section {
			padding: 6rem 1rem 4rem;
		}

		.section-title {
			font-size: 3rem;
		}

		.tagline {
			font-size: 1.75rem;
		}

		.section-subtitle {
			font-size: 1.125rem;
		}

		.sub-title {
			font-size: 1.5rem;
			margin-top: 3.5rem;
		}

		.packages {
			grid-template-columns: 1fr;
			gap: 1.25rem;
		}
	}
</style>
