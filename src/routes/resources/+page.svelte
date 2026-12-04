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
</script>

<svelte:head>
	<title>{m.nav_resources()} | {m.firm_name()}</title>
	<meta name="description" content={m.resources_lede()} />
</svelte:head>

<PageHeader eyebrow={m.updates_eyebrow()} title={m.updates_title()} lede={m.resources_lede()} />

<section class="container list" aria-label={m.updates_title()}>
	{#if list.length}
		<ul>
			{#each list as post (post.slug)}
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
