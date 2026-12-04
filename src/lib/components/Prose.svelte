<script lang="ts">
	import type { Snippet } from 'svelte';
	let { children }: { children: Snippet } = $props();
</script>

<!-- Typography for Markdown bodies (content/**/*.md). -->
<div class="prose">{@render children()}</div>

<style>
	.prose {
		max-inline-size: var(--prose-max);
		font-size: var(--text-base);
		line-height: 1.7;
	}
	.prose :global(> * + *) {
		margin-block-start: var(--space-4);
	}
	.prose :global(h2) {
		margin-block-start: var(--space-7);
		font-size: var(--text-2xl);
		color: var(--color-heading);
	}
	.prose :global(h3) {
		margin-block-start: var(--space-6);
		font-size: var(--text-xl);
		color: var(--color-heading);
	}
	.prose :global(ul),
	.prose :global(ol) {
		padding-inline-start: 1.25rem;
	}
	.prose :global(li + li) {
		margin-block-start: var(--space-2);
	}
	.prose :global(li::marker) {
		color: var(--color-proof);
	}
	.prose :global(strong) {
		font-weight: 600;
		color: var(--color-ink);
	}
</style>
