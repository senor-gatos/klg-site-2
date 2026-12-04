<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { pathFor } from '$lib/i18n';
	import { firm, bookPath } from '$lib/site';
	import ProofStrip from './ProofStrip.svelte';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import Phone from '@lucide/svelte/icons/phone';
	import mark from '$lib/images/klg-mark.svg';
</script>

<!-- Full-width, text-led hero (PLAN.md, "New hero"). No side photo. -->
<section class="hero" aria-labelledby="hero-title">
	<img class="watermark" src={mark} alt="" aria-hidden="true" width="1500" height="1522" />

	<div class="container inner">
		<p class="eyebrow rise" style:--i="0">{m.hero_eyebrow()}</p>
		<!-- The h1 does not animate: it is the LCP element and must paint immediately. -->
		<h1 id="hero-title">{m.hero_title()}</h1>
		<p class="lede rise" style:--i="2">{m.hero_lede()}</p>

		<div class="actions rise" style:--i="3">
			<a class="btn btn-primary" href={pathFor(bookPath, getLocale())}>
				{m.book_consultation()}
				<ArrowRight size={18} class="flip-rtl" aria-hidden="true" />
			</a>
			<a class="call" href={firm.phone.href}>
				<Phone size={18} aria-hidden="true" />
				<span>{m.call()} <bdi dir="ltr">{firm.phone.display}</bdi></span>
			</a>
		</div>
	</div>

	<div class="container proof rise" style:--i="4">
		<ProofStrip />
	</div>
</section>

<style>
	.hero {
		position: relative;
		overflow: hidden;
		isolation: isolate;
		background:
			radial-gradient(60rem 30rem at 100% 0%, var(--color-bg-tint), transparent 70%),
			var(--color-bg-warm);
		border-block-end: 1px solid var(--color-line);
	}
	:global([dir='rtl']) .hero {
		background:
			radial-gradient(60rem 30rem at 0% 0%, var(--color-bg-tint), transparent 70%),
			var(--color-bg-warm);
	}

	/* The firm's brush-circle mark, very faint, bleeding off the far edge. Not mirrored. */
	.watermark {
		position: absolute;
		z-index: -1;
		inset-block-start: 50%;
		inset-inline-end: -8rem;
		inline-size: min(46rem, 60vw);
		translate: 0 -55%;
		opacity: 0.045;
		pointer-events: none;
		user-select: none;
	}

	.inner {
		display: grid;
		gap: var(--space-5);
		justify-items: start;
		padding-block: clamp(4rem, 2rem + 9vw, 9rem) var(--space-8);
	}
	h1 {
		max-inline-size: 19ch;
		font-size: var(--text-display);
		font-weight: 400;
		letter-spacing: -0.015em;
		line-height: 1.08;
		color: var(--color-accent);
	}
	:global(:lang(he)) h1 {
		letter-spacing: 0;
		line-height: 1.15;
		max-inline-size: 17ch;
	}
	.lede {
		max-inline-size: 34rem;
		font-size: var(--text-xl);
		line-height: 1.5;
		color: var(--color-ink-muted);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-4) var(--space-6);
		margin-block-start: var(--space-3);
	}
	.call {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		min-block-size: 2.75rem;
		color: var(--color-ink);
		font-weight: 500;
		text-decoration: underline;
		text-decoration-color: var(--color-line);
		text-decoration-thickness: 1px;
	}
	.call:hover {
		color: var(--color-accent);
		text-decoration-color: currentColor;
	}

	.proof {
		padding-block-end: var(--space-2);
	}

	/* Fade-and-rise on load, staggered. Turned off by prefers-reduced-motion (app.css). */
	.rise {
		animation: rise var(--duration) var(--ease-out) both;
		animation-delay: calc(var(--i) * 90ms);
	}
	@keyframes rise {
		from {
			opacity: 0;
			translate: 0 14px;
		}
	}

	@media (max-width: 639px) {
		.watermark {
			inline-size: 26rem;
			inset-inline-end: -10rem;
			inset-block-start: 6rem;
			translate: none;
		}
		.actions {
			display: grid;
			inline-size: 100%;
		}
		.actions .btn {
			inline-size: 100%;
		}
	}
</style>
