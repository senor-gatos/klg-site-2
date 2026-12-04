<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import SectionHeading from './SectionHeading.svelte';

	const steps = [
		{ title: m.step_1_title, body: m.step_1_body },
		{ title: m.step_2_title, body: m.step_2_body },
		{ title: m.step_3_title, body: m.step_3_body },
		{ title: m.step_4_title, body: m.step_4_body }
	];
</script>

<!-- Homepage section 6. The connecting line follows reading direction, so it works in RTL. -->
<section class="section" aria-labelledby="steps-title">
	<div class="container">
		<SectionHeading id="steps-title" eyebrow={m.steps_eyebrow()} title={m.steps_title()} />
		<ol class="steps">
			{#each steps as step, i (i)}
				<li>
					<span class="num" aria-hidden="true">{i + 1}</span>
					<h3>{step.title()}</h3>
					<p>{step.body()}</p>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	.section {
		padding-block: var(--space-section);
	}
	.steps {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: var(--space-6);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	li {
		position: relative;
		display: grid;
		align-content: start;
		gap: var(--space-3);
	}
	/* Line from this step's number toward the next one */
	li:not(:last-child)::after {
		content: '';
		position: absolute;
		inset-block-start: 1.5rem;
		inset-inline-start: 3.75rem;
		inset-inline-end: calc(-1 * var(--space-6) + 0.75rem);
		block-size: 1px;
		background: var(--color-line);
	}
	.num {
		display: grid;
		place-items: center;
		inline-size: 3rem;
		block-size: 3rem;
		margin-block-end: var(--space-2);
		border-radius: 50%;
		background: var(--step-bg);
		color: var(--step-text);
		font-family: var(--font-heading);
		font-size: var(--text-lg);
	}
	h3 {
		font-size: var(--text-lg);
		color: var(--color-heading);
	}
	p {
		font-size: var(--text-sm);
		line-height: 1.55;
		color: var(--color-ink-muted);
	}

	/* Vertical timeline on narrow screens */
	@media (max-width: 899px) {
		.steps {
			grid-template-columns: 1fr;
			gap: var(--space-6);
		}
		li {
			padding-inline-start: 4.5rem;
			min-block-size: 3rem;
		}
		.num {
			position: absolute;
			inset-block-start: 0;
			inset-inline-start: 0;
		}
		li:not(:last-child)::after {
			inset-block-start: 3.5rem;
			inset-block-end: calc(-1 * var(--space-6) + 0.5rem);
			inset-inline-start: 1.5rem;
			inset-inline-end: auto;
			inline-size: 1px;
			block-size: auto;
		}
	}
</style>
