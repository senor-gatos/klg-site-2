<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { attorneySchema } from '$lib/seo';
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { pathFor } from '$lib/i18n';
	import PageHeader from '$lib/components/PageHeader.svelte';
	import Prose from '$lib/components/Prose.svelte';
	import CtaBand from '$lib/components/CtaBand.svelte';

	let { data } = $props();
	const p = $derived(data.person);
</script>

<Seo title={p.name} description="{p.name}, {p.role}. {p.note}" type="profile" schema={attorneySchema(p, getLocale())} />

<PageHeader eyebrow={m.attorney_page_eyebrow()} title={p.name} lede={p.role} />

<div class="container layout">
	<Prose><p class="note">{p.note}</p><p.Body /></Prose>

	<aside>
		<dl>
			<div>
				<dt>{m.attorney_admitted()}</dt>
				<dd>{p.admissions.join(' · ')}</dd>
			</div>
			<div>
				<dt>{m.attorney_languages()}</dt>
				<dd>{p.languages.join(' · ')}</dd>
			</div>
			{#if p.memberships.length}
				<div>
					<dt>{m.attorney_member()}</dt>
					<dd>{#each p.memberships as x (x)}<bdi>{x}</bdi><br />{/each}</dd>
				</div>
			{/if}
			<div>
				<dt>{m.attorney_education()}</dt>
				<dd>{#each p.education as x (x)}<bdi lang="en">{x}</bdi><br />{/each}</dd>
			</div>
		</dl>
		<p><a href={pathFor('/about', getLocale())}>{m.back_to_about()}</a></p>
	</aside>
</div>

<CtaBand />

<style>
	.layout {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 20rem;
		gap: var(--space-8);
		padding-block: var(--space-8) 0;
	}
	.note {
		font-family: var(--font-heading);
		font-size: var(--text-xl);
		color: var(--color-heading);
	}
	aside {
		display: grid;
		align-content: start;
		gap: var(--space-5);
		padding: var(--space-6);
		background: var(--color-bg-warm);
		border: 1px solid var(--color-line);
		border-radius: var(--radius-lg);
		font-size: var(--text-sm);
	}
	dl {
		display: grid;
		gap: var(--space-4);
		margin: 0;
	}
	dt {
		font-weight: 600;
		color: var(--color-heading);
	}
	dd {
		margin: 0;
		color: var(--color-ink-muted);
	}
	@media (max-width: 899px) {
		.layout {
			grid-template-columns: 1fr;
		}
	}
</style>
