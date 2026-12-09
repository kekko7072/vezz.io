<script lang="ts">
	import type { LocalAiPackage } from '$lib/data/universal-local-ai';
	import { PLATFORMS } from '$lib/data/universal-local-ai';
	import StatusPill from './StatusPill.svelte';

	export let pkg: LocalAiPackage;
	/** Heading level, so the card fits the page outline. */
	export let headingLevel: 3 | 2 = 3;

	$: platformNames = pkg.support
		.map((entry) => PLATFORMS.find((platform) => platform.id === entry.platform)?.name)
		.filter(Boolean)
		.join(' · ');
</script>

<article class="card" class:planned={pkg.status === 'planned'}>
	<div class="card-top">
		<span class="ecosystem">{pkg.ecosystem}</span>
		<StatusPill status={pkg.status} small />
	</div>

	<svelte:element this={'h' + headingLevel} class="card-title">
		<a class="card-link" href="/universal-local-ai/{pkg.slug}">{pkg.name}</a>
	</svelte:element>

	<p class="summary">{pkg.summary}</p>

	<dl class="facts">
		<div>
			<dt>Registry</dt>
			<dd>
				{pkg.registry.name}{#if pkg.version}&nbsp;<span class="mono">{pkg.version}</span>{/if}
				{#if pkg.status === 'prepared'}<span class="muted"> (not yet published)</span>{/if}
			</dd>
		</div>
		<div>
			<dt>Platforms</dt>
			<dd>{platformNames || 'None claimed yet'}</dd>
		</div>
	</dl>

	<div class="card-links">
		{#if pkg.repoUrl}
			<a class="ext" href={pkg.repoUrl} target="_blank" rel="noopener noreferrer">
				GitHub<span class="sr-only"> repository of {pkg.name} (opens in a new tab)</span>
			</a>
		{/if}
		{#if pkg.registry.url}
			<a class="ext" href={pkg.registry.url} target="_blank" rel="noopener noreferrer">
				{pkg.registry.name}<span class="sr-only"> page of {pkg.name} (opens in a new tab)</span>
			</a>
		{/if}
		<span class="more" aria-hidden="true">Details →</span>
	</div>
</article>

<style>
	.card {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 1rem;
		padding: 2rem;
		border-radius: 8px;
		border: 1px solid #f5f5f7;
		background: #ffffff;
		transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
		height: 100%;
	}

	.card:hover,
	.card:focus-within {
		transform: translateY(-4px);
		border-color: #0066cc;
		box-shadow: 0 4px 12px rgba(0, 102, 204, 0.1);
	}

	.card.planned {
		border-style: dashed;
		border-color: #d2d2d7;
	}

	.card-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.75rem;
	}

	.ecosystem {
		font-size: 0.8125rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: #6e6e73;
	}

	.card-title {
		font-size: 1.5rem;
		font-weight: 600;
		letter-spacing: -0.02em;
		line-height: 1.25;
		font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
		overflow-wrap: anywhere;
	}

	.card-link {
		color: #000000;
		text-decoration: none;
	}

	/* The whole card is clickable through the title link. */
	.card-link::after {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: 8px;
	}

	.card-link:focus-visible {
		outline: none;
	}

	.card:has(.card-link:focus-visible) {
		outline: 2px solid #0066cc;
		outline-offset: 4px;
	}

	.summary {
		color: #6e6e73;
		line-height: 1.65;
		font-size: 1rem;
		flex: 1;
	}

	.facts {
		display: grid;
		gap: 0.5rem;
		padding-top: 1rem;
		border-top: 1px solid #f5f5f7;
		font-size: 0.875rem;
	}

	.facts div {
		display: grid;
		grid-template-columns: 5.5rem 1fr;
		gap: 0.5rem;
	}

	dt {
		color: #6e6e73;
	}

	dd {
		color: #000000;
	}

	.mono {
		font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
	}

	.muted {
		color: #6e6e73;
	}

	.card-links {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1.25rem;
		font-size: 0.9375rem;
	}

	.ext {
		position: relative;
		z-index: 1;
		color: #0066cc;
		text-decoration: none;
		font-weight: 500;
	}

	.ext:hover {
		text-decoration: underline;
	}

	.ext:focus-visible {
		outline: 2px solid #0066cc;
		outline-offset: 2px;
		border-radius: 2px;
	}

	.more {
		margin-left: auto;
		color: #0066cc;
		font-weight: 500;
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
		.card {
			padding: 1.5rem;
		}

		.card-title {
			font-size: 1.25rem;
		}
	}
</style>
