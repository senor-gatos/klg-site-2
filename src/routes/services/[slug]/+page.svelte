<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { serviceSchema } from '$lib/seo';
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { pathFor } from '$lib/i18n';
	import { firm, bookPath } from '$lib/site';
	import PageHeader from '$lib/components/PageHeader.svelte';
	import Prose from '$lib/components/Prose.svelte';
	import CtaBand from '$lib/components/CtaBand.svelte';
	import Bidi from '$lib/components/Bidi.svelte';

	let { data } = $props();
	const area = $derived(data.area);
</script>

<Seo title={area.title} description={area.summary} noindex={!area.hasGuide} schema={serviceSchema(area, getLocale())} />

<PageHeader eyebrow={m.practice_page_eyebrow()} title={area.title} lede={area.summary} />

<div class="container body">
	{#if area.hasGuide}
		<Prose><area.Body /></Prose>
	{:else}
		<div class="soon">
			<p>{m.practice_page_soon()}</p>
			<div class="actions">
				<a class="btn btn-primary" href={pathFor(bookPath, getLocale())}>{m.book_consultation()}</a>
				<a class="btn btn-outline" href={firm.phone.href}><span>{m.call()} <bdi dir="ltr">{firm.phone.display}</bdi></span></a>
			</div>
		</div>
	{/if}
	<p class="back"><a href={pathFor('/services', getLocale())}><Bidi text={m.practice_all()} /></a></p>
</div>

<CtaBand />

<style>
	.body {
		padding-block: var(--space-8) 0;
	}
	.soon {
		display: grid;
		gap: var(--space-5);
		max-inline-size: var(--prose-max);
		color: var(--color-ink-muted);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
	}
	.back {
		margin-block-start: var(--space-7);
		font-weight: 600;
	}
</style>
