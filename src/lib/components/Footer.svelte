<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { pathFor } from '$lib/i18n';
	import { firm, nav, bookPath, showPlaceholders } from '$lib/site';
	import Logo from './Logo.svelte';
	import MapPin from '@lucide/svelte/icons/map-pin';
	import Phone from '@lucide/svelte/icons/phone';
	import Mail from '@lucide/svelte/icons/mail';
	import Clock from '@lucide/svelte/icons/clock';

	const locale = getLocale();
	const year = new Date().getFullYear();
	const showHours = firm.hours.confirmed || showPlaceholders;
</script>

<footer class="site-footer">
	<div class="container grid">
		<div class="brand-col">
			<Logo onDark />
			<p class="tagline">{m.footer_tagline()}</p>
			<a class="btn btn-light" href={pathFor(bookPath, locale)}>{m.book_consultation()}</a>
		</div>

		<div>
			<h2>{m.footer_contact()}</h2>
			<ul class="contact">
				<li>
					<MapPin size={18} aria-hidden="true" />
					<address>
						<bdi lang="en">{firm.name}</bdi><br />
						<bdi dir="ltr">{firm.address.street}</bdi><br />
						<bdi dir="ltr">{firm.address.city}, {firm.address.region} {firm.address.postalCode}</bdi><br />
						<a href={firm.mapUrl} rel="noopener" target="_blank">{m.footer_directions()}</a>
					</address>
				</li>
				<li>
					<Phone size={18} aria-hidden="true" />
					<a href={firm.phone.href}><bdi dir="ltr">{firm.phone.display}</bdi></a>
				</li>
				<li>
					<Mail size={18} aria-hidden="true" />
					<a href="mailto:{firm.email}"><bdi dir="ltr">{firm.email}</bdi></a>
				</li>
				{#if showHours}
					<li class:placeholder={!firm.hours.confirmed} title={firm.hours.confirmed ? undefined : 'PLACEHOLDER: confirm office hours'}>
						<Clock size={18} aria-hidden="true" />
						<span><span class="visually-hidden">{m.footer_hours()}: </span>{locale === 'he' ? firm.hours.he : firm.hours.en}</span>
					</li>
				{/if}
			</ul>
		</div>

		<nav aria-label={m.footer_explore()}>
			<h2>{m.footer_explore()}</h2>
			<ul class="links">
				{#each nav as item (item.path)}
					<li><a href={pathFor(item.path, locale)}>{m[item.labelKey]()}</a></li>
				{/each}
			</ul>
		</nav>

		<div>
			<h2>{m.footer_credentials()}</h2>
			<ul class="plain">
				<li>{m.footer_admitted()}</li>
				<li>{m.footer_aila()}</li>
				<li>{m.footer_languages()}</li>
			</ul>
		</div>
	</div>

	<div class="container legal">
		<!--
		  Required notices (NY Rule 7.1). Kept in English on every page so the
		  wording is exact; Hebrew pages add a translation after it.
		-->
		<p>
			<bdi lang="en"><strong>Attorney Advertising.</strong> Prior results do not guarantee a similar outcome.</bdi>
			{#if m.footer_notice_translation()}{m.footer_notice_translation()}{/if}
		</p>
		<p>{m.footer_not_advice()}</p>
		<div class="legal-bottom">
			<p>© {year} <bdi lang="en">{firm.name}</bdi> {m.footer_rights()}</p>
			<ul>
				<li><a href={pathFor('/privacy', locale)}>{m.footer_privacy()}</a></li>
				<li><a href={pathFor('/disclaimer', locale)}>{m.footer_disclaimer()}</a></li>
			</ul>
		</div>
	</div>
</footer>

<style>
	.site-footer {
		margin-block-start: var(--space-section);
		padding-block: var(--space-8) var(--space-6);
		background: var(--footer-bg);
		color: var(--footer-text);
		border-start-start-radius: var(--radius-xl);
		border-start-end-radius: var(--radius-xl);
		font-size: var(--text-sm);
	}
	.site-footer a {
		color: var(--footer-strong);
		text-decoration-color: var(--footer-line);
	}
	.site-footer a:hover {
		text-decoration-color: currentColor;
	}
	.site-footer :focus-visible {
		outline-color: var(--footer-strong);
	}

	.grid {
		display: grid;
		grid-template-columns: 1.4fr 1.2fr 0.8fr 1.1fr;
		gap: var(--space-7) var(--space-6);
	}
	h2 {
		margin-block-end: var(--space-4);
		font-size: var(--text-lg);
		color: var(--footer-strong);
	}
	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.brand-col {
		display: grid;
		gap: var(--space-5);
		justify-items: start;
		align-content: start;
	}
	.tagline {
		max-inline-size: 22rem;
		font-size: var(--text-base);
		line-height: 1.55;
	}
	.btn-light {
		background: var(--footer-btn-bg);
		color: var(--footer-btn-text) !important;
		text-decoration: none;
	}
	.btn-light:hover {
		filter: brightness(0.94);
	}

	.contact {
		display: grid;
		gap: var(--space-4);
	}
	.contact li {
		display: flex;
		gap: var(--space-3);
		align-items: flex-start;
	}
	.contact :global(svg) {
		flex: none;
		margin-block-start: 0.2em;
		color: var(--footer-text);
	}
	address {
		font-style: normal;
		line-height: 1.6;
	}

	.links,
	.plain {
		display: grid;
		gap: var(--space-3);
	}
	.links a {
		text-decoration: none;
	}
	.links a:hover {
		text-decoration: underline;
	}

	.legal {
		display: grid;
		gap: var(--space-3);
		margin-block-start: var(--space-8);
		padding-block-start: var(--space-5);
		border-block-start: 1px solid var(--footer-line);
		font-size: 0.8125rem;
		line-height: 1.6;
	}
	.legal strong {
		color: var(--footer-strong);
		font-weight: 600;
	}
	.legal-bottom {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: var(--space-3) var(--space-6);
		margin-block-start: var(--space-2);
	}
	.legal-bottom ul {
		display: flex;
		gap: var(--space-5);
	}

	.placeholder {
		outline: 2px dashed #f59e0b;
		outline-offset: 4px;
		cursor: help;
	}

	@media (max-width: 999px) {
		.grid {
			grid-template-columns: 1fr 1fr;
		}
	}
	@media (max-width: 639px) {
		.site-footer {
			border-start-start-radius: var(--radius-lg);
			border-start-end-radius: var(--radius-lg);
		}
		.grid {
			grid-template-columns: 1fr;
		}
	}
</style>
