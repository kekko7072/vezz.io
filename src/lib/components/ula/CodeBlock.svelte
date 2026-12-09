<script lang="ts">
	import type { CodeSample } from '$lib/data/universal-local-ai';

	export let sample: CodeSample;

	let copied = false;
	let timer: ReturnType<typeof setTimeout> | undefined;

	const copy = async () => {
		try {
			await navigator.clipboard.writeText(sample.code);
			copied = true;
			clearTimeout(timer);
			timer = setTimeout(() => (copied = false), 2000);
		} catch {
			copied = false;
		}
	};
</script>

<figure class="code-block">
	<figcaption class="code-header">
		<span class="code-label">{sample.label}</span>
		<button type="button" class="copy-btn" on:click={copy} aria-label="Copy {sample.label} code">
			{copied ? 'Copied' : 'Copy'}
		</button>
	</figcaption>
	<!-- svelte-ignore a11y-no-noninteractive-tabindex -->
	<pre tabindex="0" aria-label="{sample.label} code"><code class="language-{sample.language}">{sample.code}</code></pre>
	<span class="sr-only" aria-live="polite">{copied ? 'Code copied to clipboard' : ''}</span>
</figure>

<style>
	.code-block {
		margin: 0;
		border-radius: 8px;
		background: #f5f5f7;
		overflow: hidden;
	}

	.code-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 0.6rem 1rem 0.6rem 1.25rem;
		border-bottom: 1px solid #e8e8ed;
	}

	.code-label {
		font-size: 0.8125rem;
		color: #6e6e73;
		font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
	}

	.copy-btn {
		background: transparent;
		border: none;
		color: #0066cc;
		font: inherit;
		font-size: 0.8125rem;
		font-weight: 500;
		cursor: pointer;
		padding: 0.25rem 0.5rem;
		border-radius: 4px;
	}

	.copy-btn:hover {
		background: #e8e8ed;
	}

	.copy-btn:focus-visible {
		outline: 2px solid #0066cc;
		outline-offset: 2px;
	}

	pre {
		margin: 0;
		padding: 1.25rem;
		overflow-x: auto;
		line-height: 1.55;
	}

	code {
		font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
		font-size: 0.875rem;
		color: #000000;
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip: rect(0 0 0 0);
		white-space: nowrap;
	}
</style>
