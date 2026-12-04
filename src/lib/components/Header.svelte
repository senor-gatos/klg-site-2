<script lang="ts">
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import { m } from '$lib/paraglide/messages';
	import { getLocale, deLocalizeHref } from '$lib/paraglide/runtime';
	import { pathFor } from '$lib/i18n';
	import { nav, firm, bookPath } from '$lib/site';
	import Logo from './Logo.svelte';
	import LanguageSwitch from './LanguageSwitch.svelte';
	import Phone from '@lucide/svelte/icons/phone';
	import Menu from '@lucide/svelte/icons/menu';
	import X from '@lucide/svelte/icons/x';

	const locale = getLocale();
	const current = $derived(deLocalizeHref(page.url.pathname));
	const isCurrent = (path: string) => current === path || current.startsWith(path + '/');

	let menu: HTMLElement | undefined = $state();
	// The mobile menu is a native popover: it opens without JavaScript. Close it
	// after client-side navigation, which doesn't reload the page.
	afterNavigate(() => {
		if (menu?.matches(':popover-open')) menu.hidePopover();
	});
</script>

<header class="site-header">
	<div class="container bar">
		<Logo />

		<nav class="primary" aria-label={m.nav_label()}>
			<ul>
				{#each nav as item (item.path)}
					<li>
						<a href={pathFor(item.path, locale)} aria-current={isCurrent(item.path) ? 'page' : undefined}>
							{m[item.labelKey]()}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<div class="actions">
			<div class="lang-desktop"><LanguageSwitch /></div>
			<a class="phone" href={firm.phone.href}>
				<Phone size={16} aria-hidden="true" />
				<bdi dir="ltr">{firm.phone.display}</bdi>
			</a>
			<a class="btn btn-primary btn-sm book" href={pathFor(bookPath, locale)} aria-current={isCurrent(bookPath) ? 'page' : undefined}>{m.book_consultation()}</a>
			<button class="menu-btn" popovertarget="site-menu" aria-label={m.menu_open()}>
				<Menu size={24} aria-hidden="true" />
			</button>
		</div>
	</div>
</header>

<div id="site-menu" class="menu" popover bind:this={menu}>
	<div class="menu-top container">
		<Logo />
		<button class="menu-btn" popovertarget="site-menu" popovertargetaction="hide" aria-label={m.menu_close()}>
			<X size={24} aria-hidden="true" />
		</button>
	</div>
	<nav class="container" aria-label={m.nav_label()}>
		<ul class="menu-links">
			{#each nav as item (item.path)}
				<li>
					<a href={pathFor(item.path, locale)} aria-current={isCurrent(item.path) ? 'page' : undefined}>
						{m[item.labelKey]()}
					</a>
				</li>
			{/each}
		</ul>
	</nav>
	<div class="container menu-foot">
		<a class="btn btn-primary" href={pathFor(bookPath, locale)} aria-current={isCurrent(bookPath) ? 'page' : undefined}>{m.book_consultation()}</a>
		<a class="btn btn-outline" href={firm.phone.href}>
			<Phone size={18} aria-hidden="true" />
			<bdi dir="ltr">{firm.phone.display}</bdi>
		</a>
		<LanguageSwitch />
	</div>
</div>

<style>
	.site-header {
		position: sticky;
		inset-block-start: 0;
		z-index: 50;
		background: rgb(255 255 255 / 0.92);
		backdrop-filter: saturate(1.4) blur(10px);
		-webkit-backdrop-filter: saturate(1.4) blur(10px);
		border-block-end: 1px solid var(--color-line);
	}
	.bar {
		display: flex;
		align-items: center;
		gap: var(--space-6);
		min-block-size: var(--header-height);
	}

	/* Desktop nav */
	.primary {
		margin-inline-start: var(--space-4);
	}
	.primary ul {
		display: flex;
		gap: var(--space-1);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.primary a {
		display: block;
		padding: var(--space-2) var(--space-3);
		color: var(--color-ink);
		text-decoration: none;
		font-size: 1rem;
		white-space: nowrap;
		border-radius: var(--radius-sm);
	}
	.primary a:hover {
		color: var(--color-link-hover);
	}
	.primary a[aria-current='page'] {
		color: var(--color-link-hover);
		box-shadow: inset 0 -3px 0 var(--color-current);
		border-radius: 0;
	}

	.actions {
		display: flex;
		align-items: center;
		gap: var(--space-4);
		margin-inline-start: auto;
	}
	.phone {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		color: var(--color-ink);
		text-decoration: none;
		font-weight: 500;
		font-size: 1rem;
		white-space: nowrap;
	}
	.phone:hover {
		color: var(--color-link-hover);
	}

	.menu-btn {
		display: none;
		place-items: center;
		inline-size: 2.75rem;
		block-size: 2.75rem;
		padding: 0;
		border: 1px solid var(--color-line);
		border-radius: var(--radius-pill);
		background: #fff;
		color: var(--color-ink);
		cursor: pointer;
	}

	/* Hide the phone number before anything wraps. */
	@media (max-width: 1240px) {
		.phone {
			display: none;
		}
	}
	/* Collapse to the menu button. */
	@media (max-width: 999px) {
		.primary,
		.lang-desktop {
			display: none;
		}
		.menu-btn {
			display: grid;
		}
	}
	/* Phones: the bottom action bar carries Book and Call. */
	@media (max-width: 639px) {
		.book {
			display: none;
		}
	}

	/* Mobile menu (popover, sits in the top layer) */
	.menu {
		position: fixed;
		inset: 0;
		inline-size: 100%;
		max-inline-size: none;
		block-size: 100dvh;
		max-block-size: none;
		margin: 0;
		padding: 0;
		border: 0;
		background: var(--color-bg);
		color: var(--color-ink);
		overflow-y: auto;
	}
	.menu:popover-open {
		display: flex;
		flex-direction: column;
	}
	.menu-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		min-block-size: var(--header-height);
		border-block-end: 1px solid var(--color-line);
	}
	.menu-top .menu-btn {
		display: grid;
	}
	.menu-links {
		margin: 0;
		padding: var(--space-4) 0;
		list-style: none;
	}
	.menu-links a {
		display: block;
		padding-block: var(--space-4);
		border-block-end: 1px solid var(--color-line);
		font-family: var(--font-heading);
		font-size: var(--text-2xl);
		color: var(--color-ink);
		text-decoration: none;
	}
	.menu-links a[aria-current='page'] {
		color: var(--color-link-hover);
	}
	.menu-foot {
		display: grid;
		gap: var(--space-3);
		padding-block: var(--space-5) var(--space-7);
		margin-block-start: auto;
	}
	.menu-foot :global(.lang) {
		justify-self: center;
	}
</style>
