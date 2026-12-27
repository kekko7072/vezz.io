<script lang="ts">
	import { contributions, doppio, mainProject, maintainedPackages } from '$lib/data/openSource';
</script>

<section id="open-source" class="section">
	<div class="container">
		<h2 class="section-title">Open Source</h2>
		<p class="section-subtitle">Projects I've contributed to, and the packages I maintain.</p>

		<a class="main-project" href={mainProject.href}>
			<span class="main-project-label">Main project</span>
			<span class="main-project-name">{mainProject.name} <span aria-hidden="true">→</span></span>
			<span class="main-project-tagline">{mainProject.tagline}</span>
		</a>
		<a class="main-project" href={doppio.href}>
			<span class="main-project-label">New project · source-available</span>
			<span class="main-project-name">{doppio.name} <span aria-hidden="true">→</span></span>
			<span class="main-project-tagline">{doppio.tagline} {doppio.license}</span>
		</a>

		{#if contributions.length === 0}
			<p class="empty-state">New contributions coming soon.</p>
		{:else}
			<div class="contributions-list">
				{#each contributions as contribution}
					<div class="contribution-item">
						<div class="contribution-repo">
							<a class="repo-link" href={contribution.url} target="_blank" rel="noopener noreferrer">
								{contribution.repo}
							</a>
						</div>
						<div class="contribution-details">
							<h3 class="contribution-project">
								{contribution.project}
								{#if contribution.role}
									<span class="contribution-role">{contribution.role}</span>
								{/if}
							</h3>
							<p class="contribution-summary">{contribution.summary}</p>
							<ul class="pr-list">
								{#each contribution.items as item}
									<li class="pr-item">
										<a class="pr-link" href={item.url} target="_blank" rel="noopener noreferrer">
											<span class="pr-number">{item.kind === 'issue' ? 'Issue ' : ''}#{item.number}</span>
											<span class="pr-title">{item.title}</span>
										</a>
										<span class="pr-status {item.status}">{item.status}</span>
									</li>
								{/each}
							</ul>
						</div>
					</div>
				{/each}
			</div>
		{/if}

		{#if maintainedPackages.length > 0}
			<h3 class="subsection-title">Maintainer of</h3>
			<div class="packages-grid">
				{#each maintainedPackages as pkg}
					<a class="package-card" href={pkg.url} target="_blank" rel="noopener noreferrer">
						<span class="package-name">{pkg.name}</span>
						<span class="package-description">{pkg.description}</span>
					</a>
				{/each}
			</div>
		{/if}
	</div>
</section>

<style>
	.section {
		min-height: 100vh;
		padding: 6rem 2rem;
		background: #ffffff;
	}

	.container {
		max-width: 1200px;
		margin: 0 auto;
	}

	.section-title {
		font-size: 5rem;
		font-weight: 700;
		letter-spacing: -0.03em;
		margin-bottom: 1rem;
		color: #0066cc;
		line-height: 0.9;
	}

	.section-subtitle {
		color: #86868b;
		margin-bottom: 4rem;
		font-size: 1.25rem;
		font-weight: 400;
		max-width: 600px;
	}

	.main-project {
		display: flex;
		flex-direction: column;
		gap: 0.375rem;
		margin-bottom: 4rem;
		padding: 1.5rem 1.75rem;
		border: 1px solid #f5f5f7;
		border-left: 3px solid #0066cc;
		border-radius: 12px;
		text-decoration: none;
		max-width: 720px;
		transition: border-color 0.2s;
	}

	.main-project:has(+ .main-project) {
		margin-bottom: 1.5rem;
	}

	.main-project:hover,
	.main-project:focus {
		border-color: #0066cc;
	}

	.main-project-label {
		font-size: 0.75rem;
		letter-spacing: 0.02em;
		text-transform: uppercase;
		color: #86868b;
	}

	.main-project-name {
		font-size: 1.5rem;
		font-weight: 600;
		color: #0066cc;
		letter-spacing: -0.01em;
	}

	.main-project-tagline {
		color: #86868b;
		font-size: 1rem;
	}

	.contributions-list {
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}

	.contribution-item {
		display: grid;
		grid-template-columns: minmax(120px, 220px) 1fr;
		gap: 2rem;
		padding-bottom: 1.5rem;
		border-bottom: 1px solid #f5f5f7;
	}

	.contribution-repo {
		font-size: 0.95rem;
		letter-spacing: 0.02em;
		word-break: break-word;
	}

	.repo-link {
		color: #86868b;
		text-decoration: none;
		transition: color 0.2s;
	}

	.repo-link:hover,
	.repo-link:focus {
		color: #0066cc;
	}

	.contribution-project {
		font-size: 1.5rem;
		font-weight: 600;
		color: #000000;
		letter-spacing: -0.01em;
		margin-bottom: 0.5rem;
	}

	.contribution-role {
		display: inline-block;
		margin-left: 0.5rem;
		vertical-align: 0.25em;
		font-size: 0.75rem;
		font-weight: 400;
		letter-spacing: 0.02em;
		text-transform: uppercase;
		padding: 0.125rem 0.5rem;
		border-radius: 999px;
		background: #0066cc;
		color: #ffffff;
		white-space: nowrap;
	}

	.contribution-summary {
		color: #86868b;
		font-size: 1rem;
		margin-bottom: 1rem;
		max-width: 720px;
	}

	.pr-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.pr-item {
		line-height: 1.5;
	}

	.pr-link {
		color: #0066cc;
		text-decoration: none;
		border-bottom: 1px solid transparent;
		transition: border-color 0.2s, color 0.2s;
	}

	.pr-link:hover,
	.pr-link:focus {
		color: #004c99;
		border-color: #004c99;
	}

	.pr-number {
		font-variant-numeric: tabular-nums;
		color: #86868b;
		margin-right: 0.5rem;
	}

	.pr-title {
		overflow-wrap: anywhere;
	}

	.pr-status {
		display: inline-block;
		margin-left: 0.75rem;
		vertical-align: 0.1em;
		white-space: nowrap;
		font-size: 0.75rem;
		letter-spacing: 0.02em;
		text-transform: uppercase;
		padding: 0.125rem 0.5rem;
		border-radius: 999px;
		border: 1px solid #d2d2d7;
		color: #86868b;
	}

	.pr-status.merged {
		border-color: #0066cc;
		color: #0066cc;
	}

	.subsection-title {
		font-size: 0.95rem;
		font-weight: 400;
		color: #86868b;
		letter-spacing: 0.02em;
		text-transform: uppercase;
		margin: 4rem 0 1.5rem;
	}

	.packages-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
		gap: 1.5rem;
	}

	.package-card {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		padding: 1.5rem;
		border: 1px solid #f5f5f7;
		border-radius: 12px;
		text-decoration: none;
		transition: border-color 0.2s;
	}

	.package-card:hover,
	.package-card:focus {
		border-color: #0066cc;
	}

	.package-name {
		font-size: 1.25rem;
		font-weight: 600;
		color: #0066cc;
		letter-spacing: -0.01em;
	}

	.package-description {
		color: #86868b;
		font-size: 1rem;
	}

	.empty-state {
		color: #86868b;
		font-size: 1.125rem;
	}

	@media (max-width: 768px) {
		.section {
			padding: 4rem 1rem;
		}

		.section-title {
			font-size: 3rem;
		}

		.section-subtitle {
			font-size: 1.125rem;
		}

		.contribution-item {
			grid-template-columns: 1fr;
			gap: 0.75rem;
		}
	}
</style>
