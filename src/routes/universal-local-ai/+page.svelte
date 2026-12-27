<script lang="ts">
	import Navigation from '$lib/components/Navigation.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import EcosystemDiagram from '$lib/components/ula/EcosystemDiagram.svelte';
	import PackageCard from '$lib/components/ula/PackageCard.svelte';
	import PlatformMatrix from '$lib/components/ula/PlatformMatrix.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { ECOSYSTEM, PACKAGES, UPDATE_STEPS } from '$lib/data/universal-local-ai';

	const verifiedOn = new Date(ECOSYSTEM.verifiedOn).toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric'
	});
</script>

<Seo
	title="{ECOSYSTEM.name}: {ECOSYSTEM.tagline} | Francesco Vezzani"
	description={ECOSYSTEM.description}
	path="/universal-local-ai"
/>

<Navigation standalone current="universal-local-ai" />

<main class="page">
	<div class="container">
		<header class="hero">
			<p class="eyebrow">Featured open-source project · vezz.io</p>
			<h1 class="title">{ECOSYSTEM.name}</h1>
			<p class="tagline">{ECOSYSTEM.tagline}</p>
			<p class="lead">{ECOSYSTEM.description}</p>
			<blockquote class="motto">{ECOSYSTEM.motto}</blockquote>
			<div class="cta">
				<a class="cta-primary" href="#packages">See the packages</a>
				<a class="cta-link" href={ECOSYSTEM.repoUrl} target="_blank" rel="noopener noreferrer">
					GitHub<span class="sr-only"> (opens in a new tab)</span>
				</a>
			</div>
		</header>

		<section class="block" aria-labelledby="idea-title">
			<h2 id="idea-title" class="block-title">The idea</h2>
			<div class="prose">
				<p>
					Apple, Google, Microsoft and Canonical now offer AI models that run on the device. Each has its own
					API, its own language and its own rules about when the model is ready. Supporting all of them means
					writing the same feature several times.
				</p>
				<p>
					Universal Local AI does that work once. You install the package for your language and get the same
					concepts everywhere: is a model available, what can it do, open a session, stream an answer. Inference
					stays native, so the packages add only a thin layer on top.
				</p>
			</div>
		</section>

		<section class="block" aria-labelledby="how-title">
			<h2 id="how-title" class="block-title">How it fits together</h2>
			<p class="block-lead">
				Shared behaviour belongs in one Rust core. A platform keeps its own bridge only where that is shorter or
				keeps features the core cannot reach, such as Apple's Private Cloud Compute. Dashed names do
				not take that route in a public release yet.
			</p>
			<EcosystemDiagram />
		</section>

		<section class="block" aria-labelledby="updates-title">
			<h2 id="updates-title" class="block-title">Change it once</h2>
			<p class="block-lead">
				Packages release on their own schedule, but a fix in the core does not have to be written again for each
				of them.
			</p>
			<ol class="steps">
				{#each UPDATE_STEPS as step}
					<li>
						<h3>{step.title}</h3>
						<p>{step.text}</p>
					</li>
				{/each}
			</ol>
		</section>

		<section class="block" aria-labelledby="principles-title">
			<h2 id="principles-title" class="block-title">Four principles</h2>
			<ul class="principles">
				{#each ECOSYSTEM.principles as principle}
					<li>
						<h3>{principle.title}</h3>
						<p>{principle.text}</p>
					</li>
				{/each}
			</ul>
		</section>

		<section id="packages" class="block" aria-labelledby="packages-title">
			<h2 id="packages-title" class="block-title">Packages</h2>
			<p class="block-lead">
				Every package is versioned and published on its own, from its own repository.
			</p>
			<ul class="packages">
				{#each PACKAGES as pkg (pkg.slug)}
					<li><PackageCard {pkg} headingLevel={3} /></li>
				{/each}
			</ul>
		</section>

		<section class="block" aria-labelledby="support-title">
			<h2 id="support-title" class="block-title">Platform support</h2>
			<p class="block-lead">
				Only what each package's own README verifies. A vendor API existing is not the same as support.
				Availability is still a runtime fact: hardware, OS version, settings and model readiness all matter,
				so ask the device.
			</p>
			<PlatformMatrix />
			<p class="verified">Checked against each package's README and registry on {verifiedOn}.</p>
		</section>

		<section class="block" aria-labelledby="assistants-title">
			<h2 id="assistants-title" class="block-title">For AI assistants</h2>
			<p class="block-lead">
				Give your coding assistant the skill and it can pick the right package, install it and check
				availability properly. The index links to the full documentation.
			</p>
			<div class="cta">
				<a class="cta-primary" href="/universal-local-ai/skill.md" data-sveltekit-reload>Open the skill</a>
				<a class="cta-link" href="/universal-local-ai/llms.txt" data-sveltekit-reload>llms.txt</a>
			</div>
		</section>
	</div>
</main>

<Footer />

<style>
	.page {
		padding: 8rem 2rem 2rem;
		background: #ffffff;
	}

	.container {
		max-width: 1200px;
		margin: 0 auto;
	}

	.hero {
		margin-bottom: 6rem;
		animation: slideIn 0.6s ease-out;
	}

	.eyebrow {
		font-size: 0.875rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: #6e6e73;
		margin-bottom: 1rem;
	}

	.title {
		font-size: 6rem;
		font-weight: 700;
		letter-spacing: -0.04em;
		line-height: 0.9;
		color: #0066cc;
		margin-bottom: 1.5rem;
	}

	.tagline {
		font-size: 2.5rem;
		font-weight: 600;
		letter-spacing: -0.03em;
		line-height: 1.1;
		margin-bottom: 1.5rem;
	}

	.lead {
		font-size: 1.25rem;
		line-height: 1.7;
		max-width: 760px;
		margin-bottom: 1.5rem;
	}

	.motto {
		font-size: 1.125rem;
		color: #6e6e73;
		font-style: italic;
		border-left: 2px solid #0066cc;
		padding-left: 1rem;
		margin-bottom: 2.5rem;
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

	.block {
		margin-bottom: 6rem;
		scroll-margin-top: 80px;
	}

	.block-title {
		font-size: 3rem;
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1;
		color: #0066cc;
		margin-bottom: 1rem;
	}

	.block-lead {
		font-size: 1.125rem;
		line-height: 1.7;
		color: #6e6e73;
		max-width: 720px;
		margin-bottom: 2.5rem;
	}

	.prose {
		max-width: 720px;
		font-size: 1.125rem;
		line-height: 1.7;
	}

	.prose p + p {
		margin-top: 1.25rem;
	}

	.steps {
		list-style: none;
		counter-reset: step;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
		gap: 2rem;
	}

	.steps li {
		counter-increment: step;
	}

	.steps h3 {
		font-size: 1.25rem;
		font-weight: 600;
		letter-spacing: -0.01em;
		margin-bottom: 0.5rem;
	}

	.steps h3::before {
		content: counter(step) '. ';
		color: #0066cc;
	}

	.steps p {
		color: #6e6e73;
		line-height: 1.65;
	}

	.principles {
		list-style: none;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
		gap: 2.5rem 3rem;
	}

	.principles h3 {
		font-size: 1.375rem;
		font-weight: 600;
		letter-spacing: -0.01em;
		margin-bottom: 0.5rem;
		padding-top: 1rem;
		border-top: 2px solid #0066cc;
	}

	.principles p {
		color: #6e6e73;
		line-height: 1.65;
	}

	.packages {
		list-style: none;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
		gap: 2rem;
	}

	.verified {
		margin-top: 1.5rem;
		font-size: 0.8125rem;
		color: #6e6e73;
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
			padding: 6rem 1rem 1rem;
		}

		.hero {
			margin-bottom: 4rem;
		}

		.title {
			font-size: 3.25rem;
		}

		.tagline {
			font-size: 1.75rem;
		}

		.lead {
			font-size: 1.0625rem;
		}

		.block {
			margin-bottom: 4rem;
		}

		.block-title {
			font-size: 2.25rem;
		}

		.block-lead {
			font-size: 1rem;
			margin-bottom: 1.75rem;
		}

		.packages {
			grid-template-columns: 1fr;
			gap: 1.25rem;
		}
	}
</style>
