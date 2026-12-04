<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { pathFor } from '$lib/i18n';
	import { posts } from '$lib/content';
	import { bookPath } from '$lib/site';
	import PageHeader from '$lib/components/PageHeader.svelte';
	import PostCard from '$lib/components/PostCard.svelte';
	import CtaBand from '$lib/components/CtaBand.svelte';

	const list = posts(getLocale());
	const topics = [...new Set(list.map((p) => p.topic))];
	let topic: string | null = $state(null);
	const shown = $derived(topic ? list.filter((p) => p.topic === topic) : list);
</script>

<svelte:head>
	<title>{m.nav_resources()} | {m.firm_name()}</title>
	<meta name="description" content={m.resources_lede()} />
</svelte:head>

<PageHeader eyebrow={m.updates_eyebrow()} title={m.updates_title()} lede={m.resources_lede()} />

<section class="container list" aria-label={m.updates_title()}>
	{#if list.length}
		{#if topics.length > 1}
			<div class="filters" role="group" aria-label={m.resources_filter_label()}>
				<button type="button" aria-pressed={topic === null} onclick={() => (topic = null)}>{m.resources_all()}</button>
				{#each topics as t (t)}
					<button type="button" aria-pressed={topic === t} onclick={() => (topic = t)}>{t}</button>
				{/each}
			</div>
		{/if}
		<ul>
			{#each shown as post (post.slug)}
				<li><PostCard {post} /></li>
			{/each}
		</ul>
	{:else}
		<p class="empty">{m.resources_empty()}</p>
		<a class="btn btn-primary" href={pathFor(bookPath, getLocale())}>{m.book_consultation()}</a>
	{/if}
</section>

<CtaBand />

<style>
	.list {
		padding-block: var(--space-8) 0;
	}
	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
		margin-block-end: var(--space-6);
	}
	.filters button {
		padding: 0.45rem 1rem;
		border: 1px solid var(--color-line);
		border-radius: var(--radius-pill);
		background: transparent;
		color: var(--color-ink);
		font: inherit;
		font-size: var(--text-sm);
		font-weight: 600;
		cursor: pointer;
	}
	.filters button:hover {
		border-color: var(--btn-bg);
	}
	.filters button[aria-pressed='true'] {
		background: var(--btn-bg);
		border-color: var(--btn-bg);
		color: var(--btn-text);
	}
	ul {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 20rem), 1fr));
		gap: var(--space-5);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.empty {
		max-inline-size: var(--prose-max);
		margin-block-end: var(--space-5);
		color: var(--color-ink-muted);
	}
</style>
