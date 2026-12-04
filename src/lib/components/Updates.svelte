<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { pathFor } from '$lib/i18n';
	import type { Post } from '$lib/content';
	import SectionHeading from './SectionHeading.svelte';
	import PostCard from './PostCard.svelte';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';

	/** Latest posts first; the section is hidden when there are none. */
	let { posts }: { posts: Post[] } = $props();
</script>

<!-- Homepage section 8 -->
{#if posts.length}
	<section class="section" aria-labelledby="updates-title">
		<div class="container">
			<SectionHeading id="updates-title" eyebrow={m.updates_eyebrow()} title={m.updates_title()} lede={m.updates_lede()}>
				{#snippet action()}
					<a class="all" href={pathFor('/resources', getLocale())}>
						{m.updates_all()}
						<ArrowRight size={16} class="flip-rtl" aria-hidden="true" />
					</a>
				{/snippet}
			</SectionHeading>
			<ul class="grid">
				{#each posts.slice(0, 3) as post (post.slug)}
					<li><PostCard {post} /></li>
				{/each}
			</ul>
		</div>
	</section>
{/if}

<style>
	.section {
		padding-block: var(--space-section);
		background: var(--color-bg-warm);
		border-block-start: 1px solid var(--color-line);
	}
	.all {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		font-weight: 600;
		white-space: nowrap;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: var(--space-5);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	@media (max-width: 899px) {
		.grid {
			grid-template-columns: 1fr;
		}
	}
</style>
