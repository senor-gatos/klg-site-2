<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import { locales } from '$lib/paraglide/runtime';
	import { m } from '$lib/paraglide/messages';
	import { pathFor } from '$lib/i18n';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import MobileActionBar from '$lib/components/MobileActionBar.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<!-- Relative for now; the Seo component (phase 6) makes these absolute. -->
	{#each locales as locale (locale)}
		<link rel="alternate" hreflang={locale} href={pathFor(page.url.pathname, locale)} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={pathFor(page.url.pathname, 'en')} />
</svelte:head>

<a class="skip-link" href="#main">{m.skip_to_content()}</a>

<Header />
<main id="main" tabindex="-1">
	{@render children()}
</main>
<Footer />
<MobileActionBar />

<style>
	.skip-link {
		position: absolute;
		z-index: 100;
		inset-block-start: var(--space-3);
		inset-inline-start: var(--space-3);
		padding: var(--space-3) var(--space-5);
		background: var(--color-accent);
		color: #fff;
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
