<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { pathFor } from '$lib/i18n';
	import type { Post } from '$lib/content';
	import Bidi from './Bidi.svelte';

	let { post }: { post: Post } = $props();
	const locale = getLocale();
	const date = $derived(
		new Intl.DateTimeFormat(locale === 'he' ? 'he-IL' : 'en-US', { dateStyle: 'long' }).format(new Date(post.date + 'T12:00:00'))
	);
</script>

<article class="card">
	<p class="meta">
		<span class="topic">{post.topic}</span>
		{#if post.status === 'draft'}<span class="draft" lang="en" title="Draft: only visible in review builds until the attorneys approve it">Draft</span>{/if}
	</p>
	<h3><a href={pathFor(`/resources/${post.slug}`, locale)}><Bidi text={post.title} /></a></h3>
	<p class="summary"><Bidi text={post.summary} /></p>
	<p class="foot">
		<time datetime={post.date}>{date}</time>
		<span class="more" aria-hidden="true">{m.updates_read()}</span>
	</p>
</article>

<style>
	.card {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		block-size: 100%;
		padding: var(--space-5) var(--space-6);
		background: var(--card-bg);
		border: 1px solid var(--card-border);
		border-radius: var(--radius-lg);
		box-shadow: var(--card-shadow);
		transition: box-shadow 200ms, transform 200ms var(--ease-out);
	}
	.card:hover {
		transform: translateY(-3px);
		box-shadow: 0 12px 32px rgb(28 36 48 / 0.08);
	}
	.meta {
		display: flex;
		gap: var(--space-3);
		align-items: center;
		font-size: 0.8125rem;
	}
	.topic {
		font-weight: 600;
		color: var(--color-proof);
	}
	.draft {
		padding: 0.1rem 0.5rem;
		border: 1px dashed #d97706;
		border-radius: 999px;
		color: #b45309;
		font-size: 0.75rem;
		font-weight: 600;
	}
	h3 {
		font-size: var(--text-xl);
		line-height: 1.25;
		color: var(--color-heading);
	}
	h3 a {
		color: inherit;
		text-decoration: none;
	}
	h3 a::after {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: inherit;
	}
	h3 a:focus-visible {
		outline: none;
	}
	.card:has(a:focus-visible) {
		outline: 3px solid var(--color-focus);
		outline-offset: 3px;
	}
	.summary {
		font-size: var(--text-sm);
		line-height: 1.55;
		color: var(--color-ink-muted);
	}
	.foot {
		display: flex;
		justify-content: space-between;
		gap: var(--space-3);
		margin-block-start: auto;
		padding-block-start: var(--space-3);
		font-size: 0.8125rem;
		color: var(--color-ink-muted);
	}
	.more {
		font-weight: 600;
		color: var(--color-link);
	}
</style>
