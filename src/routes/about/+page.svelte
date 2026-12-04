<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { page, attorneys } from '$lib/content';
	import { firm, showPlaceholders } from '$lib/site';
	import PageHeader from '$lib/components/PageHeader.svelte';
	import Prose from '$lib/components/Prose.svelte';
	import Attorneys from '$lib/components/Attorneys.svelte';
	import CtaBand from '$lib/components/CtaBand.svelte';

	const locale = getLocale();
	const p = page(locale, 'about');
	const showFounded = firm.founded.confirmed || showPlaceholders;
</script>

<svelte:head>
	<title>{m.nav_about()} | {m.firm_name()}</title>
	<meta name="description" content={p.description} />
</svelte:head>

<PageHeader eyebrow={p.eyebrow} title={p.title} lede={p.lede} />

<div class="container layout">
	<Prose><p.Body /></Prose>

	<aside aria-labelledby="facts-title">
		<h2 id="facts-title">{m.about_facts_title()}</h2>
		<dl>
			{#if showFounded}
				<div class:placeholder={!firm.founded.confirmed} title={firm.founded.confirmed ? undefined : 'PLACEHOLDER: ask the firm for the founding year'}>
					<dt>{m.about_founded()}</dt>
					<dd>{firm.founded.year}</dd>
				</div>
			{/if}
			<div>
				<dt>{m.about_office()}</dt>
				<dd>{m.about_office_value()}</dd>
			</div>
			<div>
				<dt>{m.attorney_admitted()}</dt>
				<dd>{m.about_admitted_value()}</dd>
			</div>
			<div>
				<dt>{m.attorney_languages()}</dt>
				<dd>{m.about_languages_value()}</dd>
			</div>
			<div>
				<dt>{m.attorney_member()}</dt>
				<dd>{m.about_member_value()}</dd>
			</div>
		</dl>
	</aside>
</div>

<Attorneys attorneys={attorneys(locale)} />

<CtaBand />

<style>
	.layout {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 20rem;
		gap: var(--space-8);
		padding-block: var(--space-8) var(--space-section);
	}
	aside {
		align-self: start;
		display: grid;
		gap: var(--space-5);
		padding: var(--space-6);
		background: var(--color-bg-warm);
		border: 1px solid var(--color-line);
		border-radius: var(--radius-lg);
	}
	h2 {
		font-size: var(--text-xl);
		color: var(--color-heading);
	}
	dl {
		display: grid;
		gap: var(--space-4);
		margin: 0;
		font-size: var(--text-sm);
	}
	dt {
		font-weight: 600;
		color: var(--color-heading);
	}
	dd {
		margin: 0;
		color: var(--color-ink-muted);
	}
	.placeholder {
		outline: 2px dashed #d97706;
		outline-offset: 4px;
		border-radius: 4px;
	}
	@media (max-width: 899px) {
		.layout {
			grid-template-columns: 1fr;
		}
	}
</style>
