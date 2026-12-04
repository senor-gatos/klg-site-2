<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import Hero from '$lib/components/Hero.svelte';
</script>

<svelte:head>
	<title>{m.meta_home_title()}</title>
	<meta name="description" content={m.meta_home_description()} />
</svelte:head>

<Hero />
<!-- Sections 3–9 (attorneys, practice areas, ...) arrive in phase 4. -->
