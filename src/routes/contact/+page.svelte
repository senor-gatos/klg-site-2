<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { contactSchema } from '$lib/seo';
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { page } from '$lib/content';
	import { firm, showPlaceholders } from '$lib/site';
	import PageHeader from '$lib/components/PageHeader.svelte';
	import Prose from '$lib/components/Prose.svelte';
	import ConsultationForm from '$lib/components/ConsultationForm.svelte';
	import Phone from '@lucide/svelte/icons/phone';
	import Mail from '@lucide/svelte/icons/mail';
	import MapPin from '@lucide/svelte/icons/map-pin';
	import Clock from '@lucide/svelte/icons/clock';
	import Languages from '@lucide/svelte/icons/languages';

	const locale = getLocale();
	const p = page(locale, 'contact');
	const showHours = firm.hours.confirmed || showPlaceholders;
	const a = firm.address;
</script>

<Seo title={p.title} description={p.description} schema={contactSchema()} />

<PageHeader eyebrow={p.eyebrow} title={p.title} lede={p.lede}>
	<div class="actions">
		<a class="btn btn-primary" href={firm.phone.href}>
			<Phone size={18} aria-hidden="true" />
			<span>{m.call()} <bdi dir="ltr">{firm.phone.display}</bdi></span>
		</a>
		<a class="btn btn-outline" href="mailto:{firm.email}">
			<Mail size={18} aria-hidden="true" />
			<bdi dir="ltr">{firm.email}</bdi>
		</a>
	</div>
</PageHeader>

<div class="container layout">
	<div class="form" id="form"><ConsultationForm /></div>
	<div class="main"><Prose><p.Body /></Prose></div>

	<aside aria-labelledby="ways-title">
		<h2 id="ways-title">{m.contact_ways()}</h2>
		<ul>
			<li>
				<Phone size={20} aria-hidden="true" />
				<div>
					<span class="label">{m.call()}</span>
					<a href={firm.phone.href}><bdi dir="ltr">{firm.phone.display}</bdi></a>
				</div>
			</li>
			<li>
				<Mail size={20} aria-hidden="true" />
				<div>
					<span class="label">{m.contact_email()}</span>
					<a href="mailto:{firm.email}"><bdi dir="ltr">{firm.email}</bdi></a>
				</div>
			</li>
			<li>
				<MapPin size={20} aria-hidden="true" />
				<div>
					<span class="label">{m.contact_visit()}</span>
					<address lang="en">
						<bdi>{firm.name}</bdi><br /><bdi>{a.street}</bdi><br /><bdi>{a.city}, {a.region} {a.postalCode}</bdi>
					</address>
					<a href={firm.mapUrl} rel="noopener" target="_blank">{m.footer_directions()}</a>
				</div>
			</li>
			{#if showHours}
				<li class:placeholder={!firm.hours.confirmed} title={firm.hours.confirmed ? undefined : 'PLACEHOLDER: confirm office hours'}>
					<Clock size={20} aria-hidden="true" />
					<div>
						<span class="label">{m.footer_hours()}</span>
						<span>{locale === 'he' ? firm.hours.he : firm.hours.en}</span>
					</div>
				</li>
			{/if}
			<li>
				<Languages size={20} aria-hidden="true" />
				<div><span>{m.contact_languages()}</span></div>
			</li>
		</ul>
	</aside>
</div>

<style>
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
		margin-block-start: var(--space-2);
	}
	.actions .btn {
		gap: var(--space-2);
	}
	.layout {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 22rem;
		grid-template-areas: 'form aside' 'main aside';
		gap: var(--space-8);
		padding-block: var(--space-8) var(--space-section);
	}
	.form {
		grid-area: form;
		scroll-margin-block-start: 6rem;
	}
	.main {
		grid-area: main;
	}
	aside {
		grid-area: aside;
		align-self: start;
		position: sticky;
		inset-block-start: 6rem;
		display: grid;
		gap: var(--space-5);
		padding: var(--space-6);
		background: var(--color-bg-warm);
		border: 1px solid var(--color-line);
		border-radius: var(--radius-lg);
	}
	h2 {
		font-size: var(--text-xl);
		color: var(--color-heading);
	}
	ul {
		display: grid;
		gap: var(--space-5);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	li {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: var(--space-3);
		align-items: start;
	}
	li > :global(svg) {
		margin-block-start: 0.15rem;
		color: var(--color-proof);
	}
	li div {
		display: grid;
		gap: var(--space-1);
	}
	.label {
		font-size: var(--text-sm);
		font-weight: 600;
		color: var(--color-heading);
	}
	address {
		font-style: normal;
	}
	a {
		font-weight: 600;
		overflow-wrap: anywhere;
	}
	.placeholder {
		outline: 2px dashed #d97706;
		outline-offset: 4px;
		border-radius: 4px;
	}
	@media (max-width: 899px) {
		.layout {
			grid-template-columns: 1fr;
			grid-template-areas: 'form' 'aside' 'main';
		}
		aside {
			position: static;
		}
	}
</style>
