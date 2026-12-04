<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { articleSchema } from '$lib/seo';
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { pathFor } from '$lib/i18n';
	import { bookPath } from '$lib/site';
	import PageHeader from '$lib/components/PageHeader.svelte';
	import Prose from '$lib/components/Prose.svelte';
	import CtaBand from '$lib/components/CtaBand.svelte';

	let { data } = $props();
	const post = $derived(data.post);
	const locale = getLocale();
	const date = $derived(
		new Intl.DateTimeFormat(locale === 'he' ? 'he-IL' : 'en-US', { dateStyle: 'long' }).format(new Date(post.date + 'T12:00:00'))
	);
</script>

<Seo title={post.title} description={post.summary} type="article" published={post.date} noindex={post.status === 'draft'} schema={articleSchema(post, locale)} />

<PageHeader eyebrow={post.topic} title={post.title} lede={post.summary}>
	<p class="meta">
		<time datetime={post.date}>{date}</time>
		{#if post.status === 'draft'}<span class="draft" lang="en">Draft: not published until the attorneys approve it</span>{/if}
	</p>
</PageHeader>

<article class="container body">
	<Prose><post.Body /></Prose>
	<p class="cta"><a href={pathFor(bookPath, locale)}>{m.post_cta()}</a></p>
	<p class="back"><a href={pathFor('/resources', locale)}>{m.post_back()}</a></p>
</article>

<CtaBand />

<style>
	.meta {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
		font-size: var(--text-sm);
		color: var(--color-ink-muted);
	}
	.draft {
		padding: 0.1rem 0.6rem;
		border: 1px dashed #d97706;
		border-radius: 999px;
		color: #b45309;
		font-weight: 600;
	}
	.body {
		padding-block: var(--space-8) 0;
	}
	.cta {
		margin-block-start: var(--space-7);
		font-weight: 600;
	}
	.back {
		margin-block-start: var(--space-4);
	}
</style>
