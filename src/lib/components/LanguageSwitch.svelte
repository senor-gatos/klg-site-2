<script lang="ts">
	import { page } from '$app/state';
	import { locales, getLocale } from '$lib/paraglide/runtime';
	import { m } from '$lib/paraglide/messages';
	import { pathFor } from '$lib/i18n';
</script>

<!--
  Links to the same page in each language. data-sveltekit-reload forces a full
  page load so the server sets <html lang dir> for the new language.
-->
<nav class="lang" aria-label={m.language_switch_label()}>
	<ul>
		{#each locales as locale (locale)}
			<li>
				<a
					href={pathFor(page.url.pathname, locale)}
					hreflang={locale}
					lang={locale}
					data-sveltekit-reload
					aria-current={locale === getLocale() ? 'true' : undefined}
				>
					{m.language_name({}, { locale })}
				</a>
			</li>
		{/each}
	</ul>
</nav>

<style>
	ul {
		display: flex;
		align-items: center;
		gap: var(--space-1);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	li {
		display: flex;
		align-items: center;
		white-space: nowrap;
	}
	li + li::before {
		content: '';
		display: inline-block;
		inline-size: 1px;
		block-size: 1rem;
		margin-inline-end: var(--space-1);
		background: var(--color-line);
	}
	a {
		display: inline-block;
		padding: var(--space-2) var(--space-2);
		font-size: var(--text-sm);
		color: var(--color-ink-muted);
		text-decoration: none;
		border-radius: var(--radius-sm);
	}
	a:hover {
		color: var(--color-ink);
	}
	a[aria-current] {
		color: var(--color-ink);
		font-weight: 600;
	}
</style>
