<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import type { Attorney } from '$lib/content';
	import SectionHeading from './SectionHeading.svelte';
	import AttorneyCard from './AttorneyCard.svelte';

	let { attorneys }: { attorneys: Attorney[] } = $props();
</script>

<!-- Homepage section 3: a tinted, inset panel (design-refs/elyon-04-team-band.png). -->
<section class="band-wrap" aria-labelledby="attorneys-title">
	<div class="band">
		<div class="container">
			<SectionHeading id="attorneys-title" eyebrow={m.attorneys_eyebrow()} title={m.attorneys_title()} lede={m.attorneys_lede()} />
			<ul class="grid">
				{#each attorneys as attorney (attorney.slug)}
					<li><AttorneyCard {attorney} /></li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<style>
	.band-wrap {
		padding-block-start: var(--space-section);
		padding-inline: clamp(0px, 1.5vw, 1.5rem);
	}
	.band {
		padding-block: var(--space-8);
		background: var(--band-bg);
		border-radius: var(--radius-xl);
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: var(--space-5);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	li {
		display: flex;
	}
	li > :global(*) {
		flex: 1;
	}
	@media (max-width: 799px) {
		.grid {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 639px) {
		.band {
			border-radius: var(--radius-lg);
			padding-block: var(--space-7);
		}
	}
</style>
