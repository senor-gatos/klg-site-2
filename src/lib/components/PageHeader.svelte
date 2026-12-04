<script lang="ts">
	import type { Snippet } from 'svelte';
	let { eyebrow, title, lede, children }: { eyebrow: string; title: string; lede?: string; children?: Snippet } = $props();
</script>

<!-- Top of an inner page: warm band with eyebrow, h1 and optional lede. -->
<header class="page-header">
	<div class="container inner">
		<p class="eyebrow">{eyebrow}</p>
		<h1>{title}</h1>
		{#if lede}<p class="lede">{lede}</p>{/if}
		{#if children}{@render children()}{/if}
	</div>
</header>

<style>
	.page-header {
		background: var(--color-bg-warm);
		border-block-end: 1px solid var(--color-line);
	}
	.inner {
		display: grid;
		gap: var(--space-4);
		justify-items: start;
		padding-block: clamp(3rem, 2rem + 5vw, 6rem) clamp(2.5rem, 1.5rem + 3vw, 4rem);
	}
	h1 {
		max-inline-size: 22ch;
		font-size: var(--text-3xl);
		letter-spacing: var(--heading-tracking);
		color: var(--color-heading);
	}
	.lede {
		max-inline-size: 40rem;
		font-size: var(--text-lg);
		color: var(--color-ink-muted);
	}
</style>
