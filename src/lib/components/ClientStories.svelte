<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import { firm, showPlaceholders } from '$lib/site';
	import type { Testimonial } from '$lib/content';
	import SectionHeading from './SectionHeading.svelte';
	import Quote from '@lucide/svelte/icons/quote';

	/** Already filtered: confirmed only in production, placeholders too in review. */
	let { testimonials }: { testimonials: Testimonial[] } = $props();
	const showGoogle = firm.google.confirmed || showPlaceholders;
</script>

<!-- Homepage section 7. Not rendered at all until there is a confirmed testimonial. -->
{#if testimonials.length}
	<section class="section" aria-labelledby="stories-title">
		<div class="container">
			<SectionHeading id="stories-title" eyebrow={m.stories_eyebrow()} title={m.stories_title()}>
				{#snippet action()}
					{#if showGoogle}
						<a
							class="google"
							class:placeholder={!firm.google.confirmed}
							title={firm.google.confirmed ? undefined : 'PLACEHOLDER: add the Google Business profile link'}
							href={firm.google.reviewsUrl}
							rel="noopener"
							target="_blank">{m.stories_google()}</a
						>
					{/if}
				{/snippet}
			</SectionHeading>

			<ul class="grid">
				{#each testimonials as t (t.name)}
					<li class:placeholder={!t.confirmed} title={t.confirmed ? undefined : 'PLACEHOLDER: needs a real testimonial with written permission'}>
						<figure>
							<Quote size={28} class="mark" aria-hidden="true" />
							<blockquote><p>{t.quote}</p></blockquote>
							<figcaption>
								<strong>{t.name}</strong>
								<span>{t.caseType}</span>
							</figcaption>
						</figure>
					</li>
				{/each}
			</ul>
			<p class="disclaimer">{m.stories_disclaimer()}</p>
		</div>
	</section>
{/if}

<style>
	.section {
		padding-block: var(--space-section);
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: var(--space-5);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	figure {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
		block-size: 100%;
		margin: 0;
		padding: var(--space-6);
		background: var(--card-bg);
		border: 1px solid var(--card-border);
		border-radius: var(--radius-lg);
		box-shadow: var(--card-shadow);
	}
	figure :global(.mark) {
		color: var(--quote-mark);
	}
	blockquote {
		margin: 0;
		font-family: var(--font-heading);
		font-size: var(--text-lg);
		line-height: 1.5;
	}
	figcaption {
		display: grid;
		margin-block-start: auto;
		font-size: var(--text-sm);
	}
	figcaption span {
		color: var(--color-ink-muted);
	}
	.google {
		font-weight: 600;
	}
	.disclaimer {
		margin-block-start: var(--space-5);
		font-size: 0.8125rem;
		color: var(--color-ink-muted);
	}
	.placeholder {
		outline: 2px dashed #d97706;
		outline-offset: 4px;
		border-radius: var(--radius-lg);
		cursor: help;
	}
	@media (max-width: 899px) {
		.grid {
			grid-template-columns: 1fr;
		}
	}
</style>
