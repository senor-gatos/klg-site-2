<script lang="ts">
	import '../app.css';
	import '../themes.css';
	import { onMount } from 'svelte';
	import { locales } from '$lib/paraglide/runtime';
	import { m } from '$lib/paraglide/messages';
	import { pathFor } from '$lib/i18n';
	import { trackContactClicks } from '$lib/analytics';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import MobileActionBar from '$lib/components/MobileActionBar.svelte';
	import DesignOptions from '$lib/components/DesignOptions.svelte';
	import { reviewMode, plausibleDomain, bookPath } from '$lib/site';
	import { themeBootScript } from '$lib/themes';
	import { variantBootScript } from '$lib/variants';

	let { children } = $props();

	// Plausible custom events (no-ops when analytics is off).
	onMount(() => (plausibleDomain ? trackContactClicks(locales.map((l) => pathFor(bookPath, l))) : undefined));
</script>

<svelte:head>
	{#if reviewMode}
		<!-- Review builds only: apply the chosen brand option before first paint. -->
		{@html `<script>${themeBootScript};${variantBootScript}</script>`}
	{/if}
	{#if plausibleDomain}
		<!-- Plausible Analytics: cookie-free visit counts (production only). -->
		<script defer data-domain={plausibleDomain} src="https://plausible.io/js/script.js"></script>
		{@html `<script>window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)}</script>`}
	{/if}
</svelte:head>

<a class="skip-link" href="#main">{m.skip_to_content()}</a>

<Header />
<main id="main" tabindex="-1">
	{@render children()}
</main>
<Footer />
<MobileActionBar />
{#if reviewMode}<DesignOptions />{/if}

<style>
	.skip-link {
		position: absolute;
		z-index: 100;
		inset-block-start: var(--space-3);
		inset-inline-start: var(--space-3);
		padding: var(--space-3) var(--space-5);
		background: var(--btn-bg);
		color: var(--btn-text);
		border-radius: var(--radius-pill);
		translate: 0 -200%;
	}
	.skip-link:focus {
		translate: none;
	}
	main:focus {
		outline: none;
	}
	/* Room for the fixed mobile action bar so it never covers the footer. */
	@media (max-width: 639px) {
		:global(body) {
			padding-block-end: calc(4.75rem + env(safe-area-inset-bottom));
		}
	}
</style>
