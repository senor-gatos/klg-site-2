<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { pathFor } from '$lib/i18n';
	import { firm, bookPath } from '$lib/site';

	let { title }: { title: string } = $props();
</script>

<svelte:head>
	<title>{title} | {m.firm_name()}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<!-- Temporary page so every nav link works. Replaced in phase 5. -->
<section class="container stub">
	<p class="eyebrow">{m.stub_eyebrow()}</p>
	<h1>{title}</h1>
	<p class="body">{m.stub_body()}</p>
	<div class="actions">
		<a class="btn btn-primary" href={pathFor(bookPath, getLocale())}>{m.book_consultation()}</a>
		<a class="btn btn-outline" href={firm.phone.href}>{m.call()}&nbsp;<bdi dir="ltr">{firm.phone.display}</bdi></a>
	</div>
</section>

<style>
	.stub {
		display: grid;
		gap: var(--space-5);
		justify-items: start;
		padding-block: var(--space-section) 0;
	}
	h1 {
		font-size: var(--text-3xl);
		color: var(--color-heading);
	}
	.body {
		max-inline-size: var(--prose-max);
		color: var(--color-ink-muted);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
	}
</style>
