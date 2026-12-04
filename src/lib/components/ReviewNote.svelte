<script lang="ts">
	import type { Snippet } from 'svelte';
	import { reviewMode } from '$lib/site';
	let { children }: { children: Snippet } = $props();
</script>

<!-- A note for the firm. Review builds only; never in production. Always English. -->
{#if reviewMode}
	<aside class="review-note" lang="en" dir="ltr">
		<strong>For review:</strong>
		{@render children()}
	</aside>
{/if}

<style>
	.review-note {
		padding: var(--space-4) var(--space-5);
		border: 2px dashed #d97706;
		border-radius: var(--radius-lg);
		background: #fffbeb;
		color: #78350f;
		font-family: 'Inter Variable', system-ui, sans-serif;
		font-size: var(--text-sm);
		line-height: 1.5;
		text-align: start;
	}
</style>
