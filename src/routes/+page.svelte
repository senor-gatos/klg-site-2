<script lang="ts">
	import { m } from '$lib/paraglide/messages';
</script>

<svelte:head>
	<title>{m.firm_name()}</title>
</svelte:head>

<!-- Phase 2 placeholder: checks tokens, fonts and RTL. Phase 3 builds the real hero. -->
<main class="container">
	<h1>{m.firm_name()}</h1>
	<p>Phone: <bdi dir="ltr">(212) 537-6714</bdi> · E-2 · L-1A · O-1</p>
	<a class="btn" href="tel:+12125376714">{m.book_consultation()} <span class="flip-rtl" aria-hidden="true">→</span></a>
</main>

<style>
	main {
		display: grid;
		gap: var(--space-5);
		padding-block: var(--space-section);
	}
	h1 {
		font-size: var(--text-display);
	}
	.btn {
		justify-self: start;
		display: inline-flex;
		gap: var(--space-2);
		padding: var(--space-3) var(--space-5);
		border-radius: var(--radius-sm);
		background: var(--color-accent);
		color: var(--color-accent-contrast);
		text-decoration: none;
		font-weight: 600;
	}
	.btn span {
		display: inline-block;
	}
</style>
