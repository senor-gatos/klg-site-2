<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import { visibleProof } from '$lib/site';
</script>

<!--
  Experience numbers. Each number counts up from 0 in pure CSS (see .num), so
  the real value is in the HTML from the first paint, works without JavaScript,
  and stays still for people who prefer reduced motion.
-->
<div class="proof">
	<h2 class="visually-hidden">{m.proof_heading()}</h2>
	<dl>
		{#each visibleProof as item (item.labelKey)}
			<div class="item" class:placeholder={!item.confirmed} title={item.confirmed ? undefined : item.source}>
				<dt>{m[item.labelKey]()}</dt>
				<dd>
					<span class="visually-hidden">{item.value}{item.suffix ?? ''}</span>
					<span class="value" aria-hidden="true"
						><span class="num" style:--to={item.value}></span>{item.suffix ?? ''}</span
					>
				</dd>
			</div>
		{/each}
	</dl>
</div>

<style>
	dl {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
		margin: 0;
		border-block-start: 1px solid var(--color-line);
	}
	.item {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
		padding-block: var(--space-6);
		padding-inline: var(--space-5);
		border-inline-start: 1px solid var(--color-line);
	}
	.item:first-child {
		border-inline-start: 0;
		padding-inline-start: 0;
	}
	/* Optional short bar above each number (lime themes). */
	.item::before {
		content: '';
		display: var(--proof-mark-display, none);
		order: 0;
		inline-size: 2.25rem;
		block-size: 4px;
		margin-block-end: var(--space-2);
		background: var(--proof-mark);
		border-radius: 2px;
	}
	dt {
		order: 2;
		max-inline-size: 16rem;
		font-size: var(--text-sm);
		line-height: 1.45;
		color: var(--color-ink-muted);
	}
	dd {
		order: 1;
		margin: 0;
		display: flex;
		align-items: baseline;
		font-family: var(--font-heading);
		font-size: var(--text-3xl);
		font-weight: var(--proof-weight, 400);
		line-height: 1;
		color: var(--color-proof);
		font-variant-numeric: lining-nums tabular-nums;
	}
	/* "20+" reads left to right in both languages; its position follows the page. */
	.value {
		direction: ltr;
		unicode-bidi: isolate;
	}

	@property --n {
		syntax: '<integer>';
		initial-value: 0;
		inherits: false;
	}
	.num {
		--n: var(--to);
		counter-reset: n var(--n);
		animation: count 1.6s var(--ease-out) 0.4s both;
	}
	.num::after {
		content: counter(n);
	}
	@keyframes count {
		from {
			--n: 0;
		}
		to {
			--n: var(--to);
		}
	}

	/* Two per row on phones, with a top border between rows. */
	@media (max-width: 639px) {
		dl {
			grid-template-columns: 1fr 1fr;
		}
		.item {
			padding-inline: var(--space-4);
			padding-block: var(--space-5);
		}
		.item:nth-child(odd) {
			border-inline-start: 0;
			padding-inline-start: 0;
		}
		.item:nth-child(n + 3) {
			border-block-start: 1px solid var(--color-line);
		}
		/* An odd last item takes the full row instead of sitting alone. */
		.item:last-child:nth-child(odd) {
			grid-column: 1 / -1;
		}
	}

	/* Dev only: unconfirmed numbers are outlined. They're never in production builds. */
	.placeholder {
		outline: 2px dashed #d97706;
		outline-offset: -4px;
		cursor: help;
	}
</style>
