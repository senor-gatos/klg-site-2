<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import SectionHeading from './SectionHeading.svelte';
	import UserCheck from '@lucide/svelte/icons/user-check';
	import Award from '@lucide/svelte/icons/award';
	import MessagesSquare from '@lucide/svelte/icons/messages-square';

	const values = [
		{ Icon: UserCheck, title: m.why_1_title, body: m.why_1_body },
		{ Icon: Award, title: m.why_2_title, body: m.why_2_body },
		{ Icon: MessagesSquare, title: m.why_3_title, body: m.why_3_body }
	];
</script>

<!-- Homepage section 5 -->
<section class="section" aria-labelledby="why-title">
	<div class="container">
		<SectionHeading id="why-title" eyebrow={m.why_eyebrow()} title={m.why_title()} />
		<ul class="grid">
			{#each values as v (v.title)}
				<li>
					<span class="icon"><v.Icon size={22} strokeWidth={1.6} aria-hidden="true" /></span>
					<h3>{v.title()}</h3>
					<p>{v.body()}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.section {
		padding-block: var(--space-section);
		background: var(--color-bg-warm);
		border-block: 1px solid var(--color-line);
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: var(--space-7);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	li {
		display: grid;
		align-content: start;
		gap: var(--space-3);
		padding-block-start: var(--space-5);
		border-block-start: 2px solid var(--color-heading);
	}
	.icon {
		display: grid;
		place-items: center;
		inline-size: 2.75rem;
		block-size: 2.75rem;
		border-radius: var(--radius-pill);
		background: var(--icon-bg);
		color: var(--icon-fg);
	}
	h3 {
		font-size: var(--text-xl);
		color: var(--color-heading);
	}
	p {
		color: var(--color-ink-muted);
	}
	@media (max-width: 899px) {
		.grid {
			grid-template-columns: 1fr;
			gap: var(--space-6);
		}
	}
</style>
