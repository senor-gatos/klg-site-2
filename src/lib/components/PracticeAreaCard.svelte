<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { pathFor } from '$lib/i18n';
	import { practiceHref, type PracticeArea } from '$lib/content';
	import Bidi from './Bidi.svelte';
	import PracticeIcon from './PracticeIcon.svelte';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';

	let { area }: { area: PracticeArea } = $props();
</script>

<article class="card" class:highlight={area.highlight}>
	<span class="icon"><PracticeIcon name={area.icon} /></span>
	<h3>
		<!-- The link covers the whole card (see a::after) -->
		<a href={pathFor(practiceHref(area), getLocale())}><Bidi text={area.title} /></a>
	</h3>
	<p class="summary"><Bidi text={area.summary} /></p>
	<span class="more" aria-hidden="true">
		{m.practice_learn_more()}
		<ArrowRight size={16} class="flip-rtl" />
	</span>
</article>

<style>
	.card {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		block-size: 100%;
		padding: var(--space-5);
		background: var(--card-bg);
		border: 1px solid var(--card-border);
		border-radius: var(--radius-lg);
		box-shadow: var(--card-shadow);
		transition:
			transform 200ms var(--ease-out),
			box-shadow 200ms var(--ease-out),
			border-color 200ms;
	}
	.card:hover {
		transform: translateY(-3px);
		box-shadow: 0 12px 32px rgb(28 36 48 / 0.08);
		border-color: var(--color-current);
	}
	.icon {
		display: grid;
		place-items: center;
		inline-size: 2.75rem;
		block-size: 2.75rem;
		margin-block-end: var(--space-2);
		border-radius: var(--radius-pill);
		background: var(--icon-bg);
		color: var(--icon-fg);
	}
	h3 {
		font-size: var(--text-lg);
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
	.more {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		margin-block-start: auto;
		padding-block-start: var(--space-2);
		font-size: var(--text-sm);
		font-weight: 600;
		color: var(--color-link);
	}

	.highlight {
		--color-heading: var(--highlight-text);
		--color-ink-muted: var(--highlight-muted);
		--color-link: var(--highlight-text);
		--icon-bg: var(--highlight-icon-bg);
		--icon-fg: var(--highlight-icon-fg);
		background: var(--highlight-bg);
		border-color: var(--highlight-bg);
	}
</style>
