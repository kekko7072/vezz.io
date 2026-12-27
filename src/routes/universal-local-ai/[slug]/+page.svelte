<script lang="ts">
	import Navigation from '$lib/components/Navigation.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import CodeBlock from '$lib/components/ula/CodeBlock.svelte';
	import PlatformMatrix from '$lib/components/ula/PlatformMatrix.svelte';
	import StatusPill from '$lib/components/ula/StatusPill.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { ECOSYSTEM, PACKAGES } from '$lib/data/universal-local-ai';
	import type { PageData } from './$types';

	export let data: PageData;

	$: pkg = data.pkg;
	$: others = PACKAGES.filter((other) => other.slug !== pkg.slug);
</script>

<Seo
	title="{pkg.name} · {ECOSYSTEM.name} | Francesco Vezzani"
	description={pkg.summary}
	path="/universal-local-ai/{pkg.slug}"
/>

<Navigation standalone current="universal-local-ai" />

<main class="page">
	<div class="container">
		<nav aria-label="Breadcrumb" class="breadcrumb">
			<a href="/universal-local-ai">← {ECOSYSTEM.name}</a>
		</nav>

		<header class="hero">
			<p class="eyebrow">{pkg.ecosystem}</p>
			<h1 class="title">{pkg.name}</h1>
			<div class="status-row">
				<StatusPill status={pkg.status} version={pkg.version} />
				<span class="status-note">{pkg.statusNote}</span>
			</div>
			<p class="lead">{pkg.summary}</p>

			{#if pkg.repoUrl || pkg.registry.url || pkg.docsUrl}
				<ul class="links">
					{#if pkg.repoUrl}
						<li>
							<a href={pkg.repoUrl} target="_blank" rel="noopener noreferrer">
								GitHub<span class="sr-only"> (opens in a new tab)</span>
							</a>
						</li>
					{/if}
					{#if pkg.registry.url}
						<li>
							<a href={pkg.registry.url} target="_blank" rel="noopener noreferrer">
								{pkg.registry.name}<span class="sr-only"> (opens in a new tab)</span>
							</a>
						</li>
					{/if}
					{#if pkg.docsUrl}
						<li>
							<a href={pkg.docsUrl} target="_blank" rel="noopener noreferrer">
								API docs<span class="sr-only"> (opens in a new tab)</span>
							</a>
						</li>
					{/if}
				</ul>
			{/if}
		</header>

		{#if pkg.install}
			<section class="block" aria-labelledby="install-title">
				<h2 id="install-title" class="block-title">Install</h2>
				{#if pkg.status === 'prepared'}
					<p class="block-lead">
						Not on {pkg.registry.name} yet: this is the command once {pkg.version} is published.
					</p>
				{/if}
				<CodeBlock sample={pkg.install} />
				{#if pkg.requirements}
					<p class="requirements">Requires {pkg.requirements}.</p>
				{/if}
			</section>
		{/if}

		{#if pkg.usage}
			<section class="block" aria-labelledby="usage-title">
				<h2 id="usage-title" class="block-title">Usage</h2>
				<p class="block-lead">A minimal example, from the package README.</p>
				<CodeBlock sample={pkg.usage} />
			</section>
		{/if}

		<section class="block" aria-labelledby="platforms-title">
			<h2 id="platforms-title" class="block-title">Supported platforms</h2>
			{#if pkg.support.length === 0}
				<p class="block-lead">
					{pkg.name} does not claim any backend yet. It will be listed here once an adapter is implemented, tested
					and documented.
				</p>
			{:else}
				<p class="block-lead">
					What this version verifies today. Ask the device at runtime before relying on a capability.
				</p>
				<PlatformMatrix packages={[pkg]} caption="{pkg.name} platform support" />
			{/if}
		</section>

		<section class="block" aria-labelledby="notes-title">
			<h2 id="notes-title" class="block-title">{pkg.status === 'planned' ? 'The plan' : 'Good to know'}</h2>
			<ul class="highlights">
				{#each pkg.highlights as highlight}
					<li>{highlight}</li>
				{/each}
			</ul>
			{#if pkg.license}
				<p class="license">License: {pkg.license}.</p>
			{/if}
		</section>

		<nav class="block others" aria-labelledby="others-title">
			<h2 id="others-title" class="others-title">Other packages</h2>
			<ul>
				{#each others as other (other.slug)}
					<li>
						<a href="/universal-local-ai/{other.slug}">
							<span class="other-eco">{other.ecosystem}</span>
							<span class="other-name">{other.name}</span>
							<StatusPill status={other.status} small />
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	</div>
</main>

<Footer />

<style>
	.page {
		padding: 7rem 2rem 2rem;
		background: #ffffff;
	}

	.container {
		max-width: 980px;
		margin: 0 auto;
	}

	.breadcrumb {
		margin-bottom: 3rem;
	}

	.breadcrumb a {
		color: #0066cc;
		text-decoration: none;
		font-size: 0.9375rem;
	}

	.breadcrumb a:hover {
		text-decoration: underline;
	}

	.hero {
		margin-bottom: 5rem;
		animation: slideIn 0.6s ease-out;
	}

	.eyebrow {
		font-size: 0.875rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: #6e6e73;
		margin-bottom: 0.75rem;
	}

	.title {
		font-size: 4rem;
		font-weight: 700;
		letter-spacing: -0.04em;
		line-height: 1;
		color: #0066cc;
		margin-bottom: 1.5rem;
		overflow-wrap: anywhere;
	}

	.status-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 1.5rem;
	}

	.status-note {
		color: #6e6e73;
		font-size: 0.9375rem;
	}

	.lead {
		font-size: 1.25rem;
		line-height: 1.7;
		max-width: 760px;
		margin-bottom: 2rem;
	}

	.links {
		list-style: none;
		display: flex;
		flex-wrap: wrap;
		gap: 1.5rem;
	}

	.links a {
		color: #0066cc;
		text-decoration: none;
		font-weight: 500;
	}

	.links a:hover {
		text-decoration: underline;
	}

	a:focus-visible {
		outline: 2px solid #0066cc;
		outline-offset: 3px;
		border-radius: 2px;
	}

	.block {
		margin-bottom: 4.5rem;
	}

	.block-title {
		font-size: 2rem;
		font-weight: 700;
		letter-spacing: -0.02em;
		margin-bottom: 1rem;
	}

	.block-lead {
		color: #6e6e73;
		font-size: 1.0625rem;
		line-height: 1.65;
		margin-bottom: 1.5rem;
	}

	.requirements,
	.license {
		margin-top: 1rem;
		color: #6e6e73;
		font-size: 0.9375rem;
	}

	.highlights {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.highlights li {
		position: relative;
		padding-left: 1.5rem;
		font-size: 1.0625rem;
		line-height: 1.65;
	}

	.highlights li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.7em;
		width: 0.5rem;
		height: 2px;
		background: #0066cc;
	}

	.others {
		padding-top: 3rem;
		border-top: 1px solid #f5f5f7;
	}

	.others-title {
		font-size: 1.25rem;
		font-weight: 600;
		margin-bottom: 1.25rem;
	}

	.others ul {
		list-style: none;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
		gap: 1rem;
	}

	.others a {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.35rem;
		padding: 1rem 1.25rem;
		border: 1px solid #f5f5f7;
		border-radius: 8px;
		text-decoration: none;
		color: inherit;
		transition: border-color 0.2s, transform 0.2s;
	}

	.others a:hover {
		border-color: #0066cc;
		transform: translateY(-2px);
	}

	.other-eco {
		font-size: 0.75rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: #6e6e73;
	}

	.other-name {
		font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
		font-weight: 600;
		color: #0066cc;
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
		.page {
			padding: 5.5rem 1rem 1rem;
		}

		.breadcrumb {
			margin-bottom: 2rem;
		}

		.hero {
			margin-bottom: 3.5rem;
		}

		.title {
			font-size: 2.25rem;
		}

		.lead {
			font-size: 1.0625rem;
		}

		.block {
			margin-bottom: 3.5rem;
		}

		.block-title {
			font-size: 1.5rem;
		}
	}
</style>
