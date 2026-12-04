<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import { locales, getLocale } from '$lib/paraglide/runtime';
	import { pathFor } from '$lib/i18n';
	import { m } from '$lib/paraglide/messages';

	let { children } = $props();

	const hrefFor = (locale: (typeof locales)[number]) => pathFor(page.url.pathname, locale);
</script>

<svelte:head>
	{#each locales as locale (locale)}
		<link rel="alternate" hreflang={locale} href={hrefFor(locale)} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={hrefFor('en')} />
</svelte:head>

<!-- Temporary shell. Phase 3 replaces this with Header, LanguageSwitch and Footer. -->
<nav class="container lang" aria-label="Language">
	{#each locales as locale (locale)}
		<a
			href={hrefFor(locale)}
			hreflang={locale}
			lang={locale}
			aria-current={locale === getLocale() ? 'true' : undefined}
		>
			{m.language_name({}, { locale })}
		</a>
	{/each}
</nav>

{@render children()}

<style>
	.lang {
		display: flex;
		gap: var(--space-4);
		justify-content: flex-end;
		padding-block: var(--space-4);
		font-size: var(--text-sm);
	}
	.lang a[aria-current] {
		font-weight: 600;
		text-decoration: none;
		color: var(--color-ink);
	}
</style>
