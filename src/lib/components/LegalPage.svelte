<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import type { Page } from '$lib/content';
	import PageHeader from './PageHeader.svelte';
	import Prose from './Prose.svelte';
	import ReviewNote from './ReviewNote.svelte';

	let { page }: { page: Page } = $props();
</script>

<svelte:head>
	<title>{page.title} | {m.firm_name()}</title>
	<meta name="description" content={page.description} />
</svelte:head>

<PageHeader eyebrow={page.eyebrow} title={page.title} lede={page.lede} />

<div class="container body">
	{#if page.review}
		<ReviewNote>This is a draft based on the old site's wording and common practice. The attorneys must approve it before launch.</ReviewNote>
	{/if}
	<Prose><page.Body /></Prose>
</div>

<style>
	.body {
		display: grid;
		gap: var(--space-6);
		padding-block: var(--space-8) var(--space-section);
	}
</style>
