<script lang="ts">
	import {
		PACKAGES,
		PLATFORMS,
		SUPPORT_DESCRIPTIONS,
		SUPPORT_LABELS,
		getSupport,
		type LocalAiPackage,
		type SupportLevel
	} from '$lib/data/universal-local-ai';
	import StatusPill from './StatusPill.svelte';

	/** Limit the matrix to some packages (a package page shows only its own row). */
	export let packages: LocalAiPackage[] = PACKAGES;
	export let caption = 'Platform support by package';
	export let showLegend = true;

	const levels = Object.keys(SUPPORT_LABELS) as SupportLevel[];
	$: usedPlatforms = PLATFORMS.filter((platform) =>
		packages.some((pkg) => getSupport(pkg, platform.id))
	);
</script>

<div class="matrix">
	<!-- Wide screens: one table, packages as rows. -->
	<div class="table-wrap">
		<table>
			<caption class="sr-only">{caption}</caption>
			<thead>
				<tr>
					<th scope="col" class="corner">Package</th>
					{#each usedPlatforms as platform}
						<th scope="col">
							<span class="platform-name">{platform.name}</span>
							<span class="platform-detail">{platform.detail}</span>
						</th>
					{/each}
				</tr>
			</thead>
			<tbody>
				{#each packages as pkg}
					<tr>
						<th scope="row" class="row-head">
							<a href="/universal-local-ai/{pkg.slug}">{pkg.name}</a>
						</th>
						{#if pkg.support.length === 0}
							<td colspan={usedPlatforms.length} class="none-claimed">
								<StatusPill level="planned" small />
								<span class="note">No backend claimed yet.</span>
							</td>
						{:else}
							{#each usedPlatforms as platform}
								{@const entry = getSupport(pkg, platform.id)}
								<td>
									{#if entry}
										<StatusPill level={entry.level} small />
										<span class="backend">{entry.backend}</span>
										{#if entry.note}<span class="note">{entry.note}</span>{/if}
									{:else}
										<span class="empty" aria-hidden="true">—</span>
										<span class="sr-only">Not implemented</span>
									{/if}
								</td>
							{/each}
						{/if}
					</tr>
				{/each}
			</tbody>
		</table>
	</div>

	<!-- Small screens: one list per package. -->
	<div class="stacked">
		{#each packages as pkg}
			<section class="stack-pkg" aria-label="{pkg.name} platform support">
				{#if packages.length > 1}
					<h3 class="stack-title">
						<a href="/universal-local-ai/{pkg.slug}">{pkg.name}</a>
					</h3>
				{/if}
				{#if pkg.support.length === 0}
					<p class="note">No backend claimed yet.</p>
				{:else}
					<ul class="stack-list">
						{#each pkg.support as entry}
							{@const platform = PLATFORMS.find((p) => p.id === entry.platform)}
							<li>
								<div class="stack-row">
									<span class="platform-name">{platform?.name}</span>
									<StatusPill level={entry.level} small />
								</div>
								<span class="backend">{entry.backend}</span>
								{#if entry.note}<span class="note">{entry.note}</span>{/if}
							</li>
						{/each}
					</ul>
				{/if}
			</section>
		{/each}
	</div>

	{#if showLegend}
		<dl class="legend">
			{#each levels as level}
				<div>
					<dt><StatusPill {level} small /></dt>
					<dd>{SUPPORT_DESCRIPTIONS[level]}</dd>
				</div>
			{/each}
		</dl>
	{/if}
</div>

<style>
	.table-wrap {
		overflow-x: auto;
		border: 1px solid #f5f5f7;
		border-radius: 8px;
	}

	table {
		width: 100%;
		border-collapse: collapse;
		min-width: 860px;
		font-size: 0.875rem;
	}

	th,
	td {
		padding: 1rem;
		text-align: left;
		vertical-align: top;
		border-bottom: 1px solid #f5f5f7;
	}

	tbody tr:last-child th,
	tbody tr:last-child td {
		border-bottom: none;
	}

	thead th {
		background: #fafafc;
		font-weight: 600;
	}

	.platform-name {
		display: block;
		font-weight: 600;
		color: #000000;
	}

	.platform-detail {
		display: block;
		font-weight: 400;
		color: #6e6e73;
		font-size: 0.8125rem;
	}

	.corner {
		color: #6e6e73;
		font-weight: 500;
	}

	.row-head {
		white-space: nowrap;
		font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
		font-weight: 500;
		background: #ffffff;
		position: sticky;
		left: 0;
	}

	.row-head a,
	.stack-title a {
		color: #0066cc;
		text-decoration: none;
	}

	.row-head a:hover,
	.stack-title a:hover {
		text-decoration: underline;
	}

	td {
		min-width: 7.5rem;
	}

	.backend {
		display: block;
		margin-top: 0.5rem;
		color: #000000;
		font-weight: 500;
		line-height: 1.35;
	}

	.note {
		display: block;
		margin-top: 0.25rem;
		color: #6e6e73;
		line-height: 1.4;
		font-size: 0.8125rem;
	}

	.none-claimed {
		display: table-cell;
	}

	.none-claimed .note {
		display: inline;
		margin-left: 0.5rem;
	}

	.empty {
		color: #d2d2d7;
	}

	.stacked {
		display: none;
	}

	.legend {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
		gap: 1rem 2rem;
		margin-top: 1.5rem;
		font-size: 0.8125rem;
		color: #6e6e73;
	}

	.legend div {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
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
		.table-wrap {
			display: none;
		}

		.stacked {
			display: flex;
			flex-direction: column;
			gap: 1.5rem;
		}

		.stack-pkg {
			border: 1px solid #f5f5f7;
			border-radius: 8px;
			padding: 1.25rem;
		}

		.stack-title {
			font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
			font-size: 1rem;
			font-weight: 600;
			margin-bottom: 0.75rem;
		}

		.stack-list {
			list-style: none;
			display: flex;
			flex-direction: column;
			gap: 1rem;
			font-size: 0.875rem;
		}

		.stack-list li + li {
			padding-top: 1rem;
			border-top: 1px solid #f5f5f7;
		}

		.stack-row {
			display: flex;
			justify-content: space-between;
			align-items: center;
			gap: 0.75rem;
		}

		.stack-row .platform-name {
			display: inline;
		}

		.legend {
			grid-template-columns: 1fr;
		}
	}
</style>
