<!--
	Everything search engines and link previews read for one page: title,
	description, canonical URL, language alternates (hreflang), Open Graph and
	Twitter cards, robots, and optional structured data (see $lib/seo).
	Every page renders exactly one <Seo>.
-->
<script lang="ts">
	import { page } from '$app/state';
	import { getLocale, locales, type Locale } from '$lib/paraglide/runtime';
	import { m } from '$lib/paraglide/messages';
	import { reviewMode } from '$lib/site';
	import { absolute, ldJson, ogImage } from '$lib/seo';

	let {
		title,
		description,
		type = 'website',
		noindex = false,
		published,
		schema
	}: {
		/** Page title without the firm name; omit on the homepage. */
		title?: string;
		description: string;
		type?: 'website' | 'article' | 'profile';
		/** Keep this page out of search results (and the sitemap). */
		noindex?: boolean;
		/** Article date, YYYY-MM-DD. */
		published?: string;
		/** Structured data from $lib/seo. */
		schema?: object;
	} = $props();

	const ogLocale: Record<Locale, string> = { en: 'en_US', he: 'he_IL' };
	const locale = getLocale();
	const fullTitle = $derived(title ? `${title} | ${m.firm_name()}` : m.meta_home_title());
	const url = $derived(absolute(page.url.pathname, locale));
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	{#each locales as l (l)}
		<link rel="alternate" hreflang={l} href={absolute(page.url.pathname, l)} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={absolute(page.url.pathname, 'en')} />
	{#if noindex || reviewMode}<meta name="robots" content="noindex" />{/if}

	<meta property="og:type" content={type} />
	<meta property="og:site_name" content={m.firm_name()} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:locale" content={ogLocale[locale]} />
	{#each locales.filter((l) => l !== locale) as l (l)}
		<meta property="og:locale:alternate" content={ogLocale[l]} />
	{/each}
	<meta property="og:image" content={ogImage.url} />
	<meta property="og:image:width" content={String(ogImage.width)} />
	<meta property="og:image:height" content={String(ogImage.height)} />
	<meta property="og:image:alt" content={m.firm_name()} />
	{#if published}<meta property="article:published_time" content={published} />{/if}
	<meta name="twitter:card" content="summary_large_image" />

	{#if schema}
		{@html `<script type="application/ld+json">${ldJson(schema)}</script>`}
	{/if}
</svelte:head>
