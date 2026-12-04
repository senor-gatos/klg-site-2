<script lang="ts">
	import { getLocale } from '$lib/paraglide/runtime';
	import { page } from '$lib/content';
	import LegalPage from '$lib/components/LegalPage.svelte';
</script>

<LegalPage page={page(getLocale(), 'disclaimer')} />
