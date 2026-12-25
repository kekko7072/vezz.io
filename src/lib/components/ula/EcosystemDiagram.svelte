<script lang="ts">
	import { PACKAGES, ROUTES, ROUTE_STATE_LABELS } from '$lib/data/universal-local-ai';

	/** Native AI the packages talk to, grouped as in the README diagram. */
	const nativeLayers = [
		{ name: 'Apple Foundation Models', where: 'iOS · macOS' },
		{ name: 'ML Kit GenAI', where: 'Android' },
		{ name: 'Windows AI', where: 'Windows 11' },
		{ name: 'Inference snaps', where: 'Ubuntu' },
		{ name: 'Prompt API', where: 'Chrome' },
		{ name: 'OpenAI-compatible', where: 'Local server' }
	];

	const order = ['flutter', 'rust', 'python', 'typescript', 'dart'];
	const languages = order
		.map((slug) => PACKAGES.find((pkg) => pkg.slug === slug))
		.filter((pkg) => pkg !== undefined);
</script>

<figure class="diagram" aria-labelledby="ula-diagram-caption">
	<figcaption id="ula-diagram-caption" class="sr-only">
		Diagram: your language's package takes one of three routes (the shared Rust core, a native bridge or the
		browser API) to the AI built into each platform.
	</figcaption>

	<div class="tier">
		<p class="tier-label">Your language</p>
		<ul class="nodes">
			{#each languages as pkg}
				<li class="node-item">
					<a
						class="node lang"
						class:planned={pkg.status === 'planned'}
						href="/universal-local-ai/{pkg.slug}"
					>
						<span class="node-name">{pkg.ecosystem}</span>
						<span class="node-sub">
							{#if pkg.slug === 'typescript'}
								React · Vue · Svelte · Next.js
							{:else if pkg.status === 'planned'}
								planned
							{:else}
								{pkg.name}
							{/if}
						</span>
					</a>
				</li>
			{/each}
		</ul>
	</div>

	<div class="connector" aria-hidden="true"></div>

	<div class="tier">
		<p class="tier-label">The shortest route to native AI</p>
		<ul class="routes">
			{#each ROUTES as route, index}
				<li class="route" class:core={index === 0}>
					<span class="route-name">{route.name}</span>
					<span class="route-role">{route.role}</span>
					<span class="route-label">Used by</span>
					<ul class="users">
						{#each route.usedBy as user}
							<li class:next={user.state !== 'today'}>
								{user.name}{#if user.state !== 'today'}<span class="state"
										>{ROUTE_STATE_LABELS[user.state]}</span
									>{/if}
							</li>
						{/each}
					</ul>
					<span class="route-label">Reaches</span>
					<span class="route-reach">{route.reaches}</span>
				</li>
			{/each}
		</ul>
	</div>

	<div class="connector" aria-hidden="true"></div>

	<div class="tier">
		<p class="tier-label">AI built into the platform</p>
		<ul class="nodes">
			{#each nativeLayers as native}
				<li class="node-item">
					<div class="node platform">
						<span class="node-name">{native.name}</span>
						<span class="node-sub">{native.where}</span>
					</div>
				</li>
			{/each}
		</ul>
	</div>
</figure>

<style>
	.diagram {
		margin: 0;
		padding: 2.5rem 2rem;
		border: 1px solid #f5f5f7;
		border-radius: 8px;
		background: linear-gradient(180deg, #ffffff 0%, #fafafc 100%);
	}

	.tier-label {
		font-size: 0.75rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: #6e6e73;
		text-align: center;
		margin-bottom: 1rem;
	}

	.nodes {
		list-style: none;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
		gap: 0.75rem;
	}

	.node {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		height: 100%;
		padding: 0.85rem 1rem;
		border-radius: 8px;
		background: #ffffff;
		border: 1px solid #d2d2d7;
		text-align: center;
		text-decoration: none;
		color: inherit;
	}

	.lang {
		transition: border-color 0.2s, transform 0.2s, box-shadow 0.2s;
	}

	.lang:hover,
	.lang:focus-visible {
		border-color: #0066cc;
		transform: translateY(-2px);
		box-shadow: 0 4px 12px rgba(0, 102, 204, 0.1);
	}

	.lang:focus-visible {
		outline: 2px solid #0066cc;
		outline-offset: 3px;
	}

	.lang.planned {
		border-style: dashed;
		background: transparent;
	}

	.platform {
		background: #f5f5f7;
		border-color: #f5f5f7;
	}

	.node-name {
		font-weight: 600;
		font-size: 1rem;
		color: #000000;
		letter-spacing: -0.01em;
	}

	.lang .node-name {
		color: #0066cc;
	}

	.node-sub {
		font-size: 0.8125rem;
		color: #6e6e73;
		overflow-wrap: anywhere;
	}

	.connector {
		width: 2px;
		height: 2.25rem;
		margin: 0.75rem auto;
		background: linear-gradient(180deg, #d2d2d7, #0066cc);
		position: relative;
	}

	.connector::after {
		content: '';
		position: absolute;
		bottom: -2px;
		left: 50%;
		width: 8px;
		height: 8px;
		border-right: 2px solid #0066cc;
		border-bottom: 2px solid #0066cc;
		transform: translateX(-50%) rotate(45deg);
	}

	.routes {
		list-style: none;
		display: grid;
		grid-template-columns: 1.3fr 1fr 1fr;
		gap: 0.75rem;
	}

	.route {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		padding: 1.5rem;
		border-radius: 8px;
		border: 1px solid #0066cc;
		background: #ffffff;
	}

	.route-name {
		font-size: 1.375rem;
		font-weight: 700;
		letter-spacing: -0.02em;
		color: #0066cc;
	}

	.route-role {
		line-height: 1.55;
		color: #1d1d1f;
	}

	.route-label {
		margin-top: 0.5rem;
		font-size: 0.8125rem;
		color: #6e6e73;
	}

	.route-reach {
		font-weight: 500;
	}

	.users {
		list-style: none;
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	.users li {
		padding: 0.25rem 0.65rem;
		border-radius: 6px;
		border: 1px solid currentColor;
		font-size: 0.875rem;
		color: #0066cc;
	}

	.users li.next {
		border-style: dashed;
		color: #6e6e73;
	}

	.state {
		margin-left: 0.4rem;
		font-size: 0.75rem;
	}

	.route.core {
		background: #0066cc;
	}

	.route.core .route-name,
	.route.core .route-role,
	.route.core .route-reach,
	.route.core .users li {
		color: #ffffff;
	}

	.route.core .route-label,
	.route.core .users li.next {
		color: #e6f0fa;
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
		.diagram {
			padding: 1.5rem 1rem;
		}

		.nodes {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 0.5rem;
		}

		.node {
			padding: 0.7rem 0.6rem;
		}

		.node-name {
			font-size: 0.9375rem;
		}

		.node-sub {
			font-size: 0.75rem;
		}

		.routes {
			grid-template-columns: 1fr;
		}

		.route {
			padding: 1.25rem;
		}
	}
</style>
