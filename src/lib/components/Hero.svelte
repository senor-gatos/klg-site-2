<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { pathFor } from '$lib/i18n';
	import { firm, bookPath } from '$lib/site';
	import ProofStrip from './ProofStrip.svelte';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import Phone from '@lucide/svelte/icons/phone';
	import mark from '$lib/images/klg-mark.svg';
	import badge from '$lib/images/brand-lime/klg-badge.webp';
	import badgeOnDark from '$lib/images/brand-lime/klg-badge-on-dark.webp';
</script>

<!-- Full-width, text-led hero (PLAN.md, "New hero"). No side photo. -->
<section class="hero" aria-labelledby="hero-title">
	<!-- One watermark per brand option; only the visible one downloads (see Logo.svelte). -->
	<img class="watermark brand-classic" src={mark} alt="" aria-hidden="true" width="1500" height="1522" loading="lazy" />
	<img class="watermark badge brand-lime-light" src={badge} alt="" aria-hidden="true" width="472" height="440" loading="lazy" />
	<img class="watermark badge brand-lime-dark" src={badgeOnDark} alt="" aria-hidden="true" width="472" height="440" loading="lazy" />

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
		/* Inside the hero, the general tokens take the hero's values, so the
		   proof strip and links adapt when a theme gives the hero a dark background. */
		--color-ink: var(--hero-ink);
		--color-ink-muted: var(--hero-muted);
		--color-line: var(--hero-line);
		--color-heading: var(--hero-heading);
		--color-link: var(--hero-ink);
		--color-link-hover: var(--hero-heading);
		--color-proof: var(--hero-proof);
		--color-focus: var(--hero-focus);
		--btn-bg: var(--hero-btn-bg);
		--btn-text: var(--hero-btn-text);
		--btn-hover-bg: var(--hero-btn-hover-bg);
		--btn-hover-text: var(--hero-btn-hover-text);

		position: relative;
		overflow: hidden;
		isolation: isolate;
		color: var(--color-ink);
		background:
			radial-gradient(60rem 30rem at 100% 0%, var(--hero-glow), transparent 70%),
			var(--hero-bg);
		border-block-end: 1px solid var(--color-line);
	}
	:global([dir='rtl']) .hero {
		background:
			radial-gradient(60rem 30rem at 0% 0%, var(--hero-glow), transparent 70%),
			var(--hero-bg);
	}

	/* The firm's brush-circle mark, very faint, bleeding off the far edge. Not mirrored. */
	.watermark {
		position: absolute;
		z-index: -1;
		inset-block-start: 50%;
		inset-inline-end: -8rem;
		inline-size: min(46rem, 60vw);
		translate: 0 -55%;
		opacity: var(--hero-watermark-opacity);
		pointer-events: none;
		user-select: none;
	}

	.watermark.badge {
		inline-size: min(34rem, 48vw);
		inset-inline-end: -4rem;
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
		font-weight: var(--heading-weight);
		letter-spacing: var(--heading-tracking);
		line-height: var(--hero-leading, 1.08);
		color: var(--color-heading);
	}
	:global(:lang(he)) h1 {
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
		color: var(--color-link-hover);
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
