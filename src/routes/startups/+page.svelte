<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { pathFor } from '$lib/i18n';
	import { page, practiceArea, type PracticeArea } from '$lib/content';
	import { firm, bookPath } from '$lib/site';
	import PageHeader from '$lib/components/PageHeader.svelte';
	import Prose from '$lib/components/Prose.svelte';
	import SectionHeading from '$lib/components/SectionHeading.svelte';
	import PracticeAreaCard from '$lib/components/PracticeAreaCard.svelte';
	import ReviewNote from '$lib/components/ReviewNote.svelte';
	import CtaBand from '$lib/components/CtaBand.svelte';

	const locale = getLocale();
	const p = page(locale, 'startups');
	const routes = (p.routes ?? []).map((slug) => practiceArea(locale, slug)).filter((a): a is PracticeArea => !!a);
</script>

<svelte:head>
	<title>{p.title} | {m.firm_name()}</title>
	<meta name="description" content={p.description} />
</svelte:head>

<PageHeader eyebrow={p.eyebrow} title={p.title} lede={p.lede}>
	<div class="actions">
		<a class="btn btn-primary" href={pathFor(bookPath, locale)}>{m.book_consultation()}</a>
		<a class="btn btn-outline" href={firm.phone.href}><span>{m.call()} <bdi dir="ltr">{firm.phone.display}</bdi></span></a>
	</div>
</PageHeader>

<section class="container routes" aria-labelledby="routes-title">
	<SectionHeading id="routes-title" eyebrow={m.practice_eyebrow()} title={m.startups_routes_title()} lede={m.startups_routes_lede()} />
	<ul>
		{#each routes as area (area.slug)}
			<li><PracticeAreaCard {area} /></li>
		{/each}
	</ul>
</section>

<div class="container body">
	<Prose><p.Body /></Prose>
	<ReviewNote>
		The plan calls for proof here: Israeli companies served (logos only with written permission), founder testimonials,
		and the number of business cases handled. Send these when ready. Also confirm the "Which visa fits?" table with the
		attorneys.
	</ReviewNote>
</div>

<CtaBand />

<style>
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
		margin-block-start: var(--space-2);
	}
	.routes {
		display: grid;
		gap: var(--space-7);
		padding-block: var(--space-section) 0;
	}
	ul {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr));
		gap: var(--space-5);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.body {
		display: grid;
		gap: var(--space-7);
		padding-block: var(--space-section);
	}
	.body :global(.prose) {
		max-inline-size: 56rem;
	}
</style>
