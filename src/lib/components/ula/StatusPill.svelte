<script lang="ts">
	import {
		STATUS_LABELS,
		SUPPORT_LABELS,
		type PackageStatus,
		type SupportLevel
	} from '$lib/data/universal-local-ai';

	/** A package release status or a platform support level. */
	export let status: PackageStatus | undefined = undefined;
	export let level: SupportLevel | undefined = undefined;
	export let version: string | undefined = undefined;
	export let small = false;

	$: tone = status ?? level ?? 'planned';
	$: label = status ? STATUS_LABELS[status] : level ? SUPPORT_LABELS[level] : '';
</script>

<span class="pill tone-{tone}" class:small>
	<span class="dot" aria-hidden="true"></span>
	{label}{#if version}<span class="version">&nbsp;{version}</span>{/if}
</span>

<style>
	.pill {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.3rem 0.7rem;
		border-radius: 999px;
		font-size: 0.8125rem;
		font-weight: 500;
		line-height: 1.2;
		white-space: nowrap;
		background: #f5f5f7;
		color: #1d1d1f;
	}

	.small {
		padding: 0.2rem 0.55rem;
		font-size: 0.75rem;
	}

	.dot {
		width: 0.45rem;
		height: 0.45rem;
		border-radius: 50%;
		background: currentColor;
		flex-shrink: 0;
	}

	.version {
		font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
		font-weight: 400;
	}

	/* Text colours keep at least 4.5:1 contrast on their backgrounds. */
	.tone-published,
	.tone-supported {
		background: #e9f6ec;
		color: #1a6b31;
	}

	.tone-prepared,
	.tone-beta {
		background: #fff4e0;
		color: #8a4b00;
	}

	.tone-pending {
		background: #eef4fb;
		color: #0055aa;
	}

	.tone-planned {
		background: #ffffff;
		color: #6e6e73;
		box-shadow: inset 0 0 0 1px #d2d2d7;
	}

	.tone-planned .dot {
		background: transparent;
		box-shadow: inset 0 0 0 1.5px currentColor;
	}
</style>
