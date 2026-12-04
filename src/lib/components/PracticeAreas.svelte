<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { pathFor } from '$lib/i18n';
	import type { PracticeArea } from '$lib/content';
	import SectionHeading from './SectionHeading.svelte';
	import PracticeAreaCard from './PracticeAreaCard.svelte';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';

	let { areas }: { areas: PracticeArea[] } = $props();
</script>

<!--
  Homepage section 4. In review builds `areas` holds every card used by any
  variant; the CSS below shows only the chosen variant's cards, in its order
  (html[data-variant]). Production passes the default variant's cards only.
-->
<section class="section" aria-labelledby="practice-title">
	<div class="container">
		<SectionHeading id="practice-title" eyebrow={m.practice_eyebrow()} title={m.practice_title()} lede={m.practice_lede()}>
			{#snippet action()}
				<a class="all" href={pathFor('/services', getLocale())}>
					{m.practice_all()}
					<ArrowRight size={16} class="flip-rtl" aria-hidden="true" />
				</a>
			{/snippet}
		</SectionHeading>

		<ul class="grid">
			{#each areas as area (area.slug)}
				<li
					class:in-a={area.order.a !== undefined}
					class:in-b={area.order.b !== undefined}
					style:--order-a={area.order.a ?? 99}
					style:--order-b={area.order.b ?? 99}
				>
					<PracticeAreaCard {area} />
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.section {
		padding-block: var(--space-section);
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
		grid-template-columns: repeat(4, 1fr);
		gap: var(--space-5);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	li {
		order: var(--order-a);
	}
	:global(:root[data-variant='b']) li {
		order: var(--order-b);
	}
	:global(:root[data-variant='a']) li:not(.in-a),
	:global(:root[data-variant='b']) li:not(.in-b) {
		display: none;
	}

	@media (max-width: 1099px) {
		.grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}
	@media (max-width: 639px) {
		.grid {
			grid-template-columns: 1fr;
			gap: var(--space-4);
		}
	}
</style>
