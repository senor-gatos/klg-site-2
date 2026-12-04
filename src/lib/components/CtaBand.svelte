<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { pathFor } from '$lib/i18n';
	import { firm, bookPath } from '$lib/site';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import Phone from '@lucide/svelte/icons/phone';
</script>

<!-- Homepage section 9: accent-coloured closing band. -->
<section class="wrap" aria-labelledby="cta-title">
	<div class="band">
		<div class="container inner">
			<div class="text">
				<h2 id="cta-title">{m.cta_title()}</h2>
				<p>{m.cta_body()}</p>
			</div>
			<div class="actions">
				<a class="btn cta-btn" href={pathFor(bookPath, getLocale())}>
					{m.book_consultation()}
					<ArrowRight size={18} class="flip-rtl" aria-hidden="true" />
				</a>
				<a class="call" href={firm.phone.href}>
					<Phone size={18} aria-hidden="true" />
					<span>{m.cta_or_call()} <bdi dir="ltr">{firm.phone.display}</bdi></span>
				</a>
			</div>
		</div>
	</div>
</section>

<style>
	.wrap {
		padding-block-start: var(--space-section);
		padding-inline: clamp(0px, 1.5vw, 1.5rem);
	}
	.band {
		padding-block: var(--space-8);
		background: var(--cta-bg);
		color: var(--cta-text);
		border-radius: var(--radius-xl);
	}
	.inner {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-6);
	}
	.text {
		display: grid;
		gap: var(--space-3);
		max-inline-size: 40rem;
	}
	h2 {
		font-size: var(--text-3xl);
		color: var(--cta-text);
	}
	p {
		font-size: var(--text-lg);
		color: var(--cta-muted);
	}
	.actions {
		display: grid;
		gap: var(--space-4);
		justify-items: start;
	}
	.cta-btn {
		background: var(--cta-btn-bg);
		color: var(--cta-btn-text);
	}
	.cta-btn:hover {
		background: var(--cta-btn-hover-bg);
		color: var(--cta-btn-hover-text);
	}
	.call {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		color: var(--cta-text);
		font-weight: 500;
	}
	.call:hover {
		color: var(--cta-text);
	}
	.band :focus-visible {
		outline-color: var(--cta-text);
	}
	@media (max-width: 639px) {
		.band {
			border-radius: var(--radius-lg);
			padding-block: var(--space-7);
		}
		.actions,
		.cta-btn {
			inline-size: 100%;
		}
	}
</style>
