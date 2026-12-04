<script lang="ts">
	import markNavy from '$lib/images/klg-mark.svg';
	import markWhite from '$lib/images/klg-mark-white.svg';
	import badge from '$lib/images/brand-lime/klg-badge.webp';
	import badgeOnDark from '$lib/images/brand-lime/klg-badge-on-dark.webp';
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { pathFor } from '$lib/i18n';

	/** `onDark` for dark backgrounds such as the footer. */
	let { onDark = false }: { onDark?: boolean } = $props();
</script>

<!--
  One logo per brand option (src/themes.css). The inactive ones are display:none,
  and lazy images that are never displayed are never downloaded, so each page
  only loads the logo it shows. The firm name stays in English on every page.
-->
<a class="brand" class:on-dark={onDark} href={pathFor('/', getLocale())} aria-label={m.home_link()}>
	<img class="mark brand-classic" src={onDark ? markWhite : markNavy} alt="" width="44" height="45" loading="lazy" />
	<img class="mark badge brand-lime" src={onDark ? badgeOnDark : badge} alt="" width="56" height="52" loading="lazy" />
	<bdi lang="en">The Katz Law Group</bdi>
</a>

<style>
	.brand {
		display: inline-flex;
		align-items: center;
		gap: var(--space-3);
		text-decoration: none;
		color: var(--color-heading);
	}
	.brand.on-dark {
		color: var(--footer-strong);
	}
	.mark {
		inline-size: 2.75rem;
		block-size: auto;
		flex: none;
	}
	.badge {
		inline-size: 3.5rem;
	}
	bdi {
		font-family: var(--font-brand);
		font-size: var(--brand-size, 1.3125rem);
		font-weight: var(--brand-weight, 500);
		letter-spacing: var(--brand-tracking, -0.005em);
		text-transform: var(--brand-transform, none);
		line-height: 1;
		white-space: nowrap;
	}
	/* Themes whose logo already spells the name can drop the text on phones. */
	@media (max-width: 479px) {
		bdi {
			display: var(--brand-text-on-phones, inline);
		}
	}
</style>
