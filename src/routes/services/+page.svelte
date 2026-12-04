<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { practiceAreas } from '$lib/content';
	import PageHeader from '$lib/components/PageHeader.svelte';
	import PracticeAreaCard from '$lib/components/PracticeAreaCard.svelte';
	import CtaBand from '$lib/components/CtaBand.svelte';

	// Every practice area, highlighted card first. Not affected by the homepage A/B variant.
	const areas = practiceAreas(getLocale()).sort((a, b) => Number(!!b.highlight) - Number(!!a.highlight));
</script>

<svelte:head>
	<title>{m.nav_services()} | {m.firm_name()}</title>
	<meta name="description" content={m.services_lede()} />
</svelte:head>

<PageHeader eyebrow={m.practice_eyebrow()} title={m.practice_title()} lede={m.services_lede()} />

<section class="container list" aria-label={m.practice_eyebrow()}>
	<ul>
		{#each areas as area (area.slug)}
			<li><PracticeAreaCard {area} /></li>
		{/each}
	</ul>
</section>

<CtaBand />

<style>
	.list {
		padding-block: var(--space-8) 0;
	}
	ul {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr));
		gap: var(--space-5);
		margin: 0;
		padding: 0;
		list-style: none;
	}
</style>
