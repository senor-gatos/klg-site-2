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
	.prose :global(a) {
		font-weight: 600;
	}
	.prose :global(table) {
		inline-size: 100%;
		border-collapse: collapse;
		font-size: var(--text-sm);
		line-height: 1.5;
	}
	.prose :global(th),
	.prose :global(td) {
		padding: var(--space-3) var(--space-4);
		border-block-end: 1px solid var(--color-line);
		text-align: start;
		vertical-align: top;
	}
	.prose :global(th) {
		font-weight: 600;
		color: var(--color-heading);
		background: var(--color-bg-warm);
	}
	/* Narrow screens: each row becomes a small card. */
	@media (max-width: 639px) {
		.prose :global(thead) {
			display: none;
		}
		.prose :global(tr),
		.prose :global(td) {
			display: block;
		}
		.prose :global(tr) {
			padding-block: var(--space-3);
			border-block-end: 1px solid var(--color-line);
		}
		.prose :global(td) {
			padding: 0;
			border: 0;
		}
		.prose :global(td:first-child) {
			font-weight: 600;
			color: var(--color-heading);
			margin-block-end: var(--space-1);
		}
	}
	.prose :global(strong) {
		font-weight: 600;
		color: var(--color-ink);
	}
</style>
