<script lang="ts">
	import { getLocale } from '$lib/paraglide/runtime';

	/**
	 * Plain text from content files. On Hebrew pages, Latin runs such as visa
	 * codes ("E-2", "EB-2 NIW") are wrapped in <bdi dir="ltr"> so punctuation
	 * and hyphens don't jump around in right-to-left text (PLAN.md, Hebrew).
	 */
	let { text }: { text: string } = $props();

	const latinRun = /([A-Za-z0-9](?:[A-Za-z0-9 .,'’&/+-]*[A-Za-z0-9])?)/;
	const parts = $derived(getLocale() === 'he' ? text.split(latinRun) : [text]);
</script>

{#each parts as part, i (i)}{#if i % 2 === 1}<bdi dir="ltr">{part}</bdi>{:else}{part}{/if}{/each}
