<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		id,
		eyebrow,
		title,
		lede,
		align = 'start',
		action
	}: {
		/** id for the h2, so the <section> can use aria-labelledby */
		id: string;
		eyebrow: string;
		title: string;
		lede?: string;
		align?: 'start' | 'center';
		/** Optional link shown at the end of the heading row on wide screens */
		action?: Snippet;
	} = $props();
</script>

<div class="heading" class:center={align === 'center'}>
	<div class="text">
		<p class="eyebrow">{eyebrow}</p>
		<h2 {id}>{title}</h2>
		{#if lede}<p class="lede">{lede}</p>{/if}
	</div>
	{#if action}<div class="action">{@render action()}</div>{/if}
</div>

<style>
	.heading {
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		justify-content: space-between;
		gap: var(--space-5) var(--space-7);
		margin-block-end: var(--space-7);
	}
	.text {
		display: grid;
		gap: var(--space-3);
		max-inline-size: 44rem;
	}
	.center {
		justify-content: center;
		text-align: center;
	}
	.center .text {
		justify-items: center;
		margin-inline: auto;
	}
	h2 {
		font-size: var(--text-3xl);
		letter-spacing: var(--heading-tracking);
		color: var(--color-heading);
	}
	.lede {
		font-size: var(--text-lg);
		color: var(--color-ink-muted);
	}
</style>
