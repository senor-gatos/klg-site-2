<script lang="ts">
	import markNavy from '$lib/images/klg-mark.svg';
	import markWhite from '$lib/images/klg-mark-white.svg';
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { pathFor } from '$lib/i18n';

	let { variant = 'navy' }: { variant?: 'navy' | 'white' } = $props();
</script>

<!-- The firm name stays in English on every page: it's the brand. -->
<a class="brand {variant}" href={pathFor('/', getLocale())} aria-label={m.home_link()}>
	<img src={variant === 'white' ? markWhite : markNavy} alt="" width="44" height="45" />
	<bdi lang="en">The Katz Law Group</bdi>
</a>

<style>
	.brand {
		display: inline-flex;
		align-items: center;
		gap: var(--space-3);
		text-decoration: none;
		color: var(--color-accent);
	}
	.brand.white {
		color: #fff;
	}
	img {
		inline-size: 2.75rem;
		block-size: auto;
		flex: none;
	}
	bdi {
		font-family: 'Source Serif 4 Variable', var(--font-serif);
		font-size: 1.3125rem;
		font-weight: 500;
		letter-spacing: -0.005em;
		line-height: 1;
		white-space: nowrap;
	}
</style>
