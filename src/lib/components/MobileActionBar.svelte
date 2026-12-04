<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { pathFor } from '$lib/i18n';
	import { firm, bookPath } from '$lib/site';
	import Phone from '@lucide/svelte/icons/phone';
</script>

<!-- Phones only: keeps "Book a consultation" and "Call" one thumb away on every screen. -->
<div class="bar">
	<a class="btn btn-outline call" href={firm.phone.href}>
		<Phone size={18} aria-hidden="true" />
		{m.call()}
	</a>
	<a class="btn btn-primary book" href={pathFor(bookPath, getLocale())}>{m.book_consultation()}</a>
</div>

<style>
	.bar {
		display: none;
	}
	@media (max-width: 639px) {
		.bar {
			position: fixed;
			z-index: 40;
			inset-inline: 0;
			inset-block-end: 0;
			display: grid;
			grid-template-columns: auto 1fr;
			gap: var(--space-3);
			padding: var(--space-3) var(--gutter);
			padding-block-end: calc(var(--space-3) + env(safe-area-inset-bottom));
			background: rgb(255 255 255 / 0.95);
			backdrop-filter: blur(10px);
			-webkit-backdrop-filter: blur(10px);
			border-block-start: 1px solid var(--color-line);
		}
		.btn {
			min-block-size: 3rem;
			padding-inline: var(--space-5);
		}
		.call {
			background: #fff;
		}
	}
</style>
