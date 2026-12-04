<script lang="ts">
	import { onMount } from 'svelte';
	import { themes, defaultTheme, themeStorageKey, type ThemeId } from '$lib/themes';
	import Palette from '@lucide/svelte/icons/palette';

	// Review-only tool for the firm, so it's always English and left-to-right.
	let current: ThemeId = $state(defaultTheme);

	onMount(() => {
		const t = document.documentElement.dataset.theme as ThemeId | undefined;
		if (t && themes.some((x) => x.id === t)) current = t;
	});

	function choose(id: ThemeId) {
		current = id;
		document.documentElement.dataset.theme = id;
		try {
			localStorage.setItem(themeStorageKey, id);
		} catch {
			/* private mode: still works for this page */
		}
		// Keep the choice in the address bar so the link can be shared.
		const url = new URL(location.href);
		url.searchParams.set('theme', id);
		history.replaceState(history.state, '', url);
	}
</script>

<div class="design-options" lang="en" dir="ltr">
	<button class="toggle" popovertarget="design-panel">
		<Palette size={18} aria-hidden="true" />
		Design options
	</button>

	<div id="design-panel" class="panel" popover>
		<fieldset>
			<legend>Brand option <span>(review only, not on the live site)</span></legend>
			{#each themes as t (t.id)}
				<label class:active={current === t.id}>
					<input type="radio" name="theme" value={t.id} checked={current === t.id} onchange={() => choose(t.id)} />
					<span class="swatches" aria-hidden="true">
						{#each t.swatches as c (c)}<i style:background={c}></i>{/each}
					</span>
					<span class="text">
						<strong>{t.label}</strong>
						<small>{t.note}</small>
					</span>
				</label>
			{/each}
		</fieldset>
		<p class="hint">Your choice is saved in this browser and in the page address, so you can share a link to it.</p>
	</div>
</div>

<style>
	.design-options {
		position: fixed;
		z-index: 60;
		inset-inline-end: 1rem;
		inset-block-end: 1rem;
		font-family: 'Inter Variable', system-ui, sans-serif;
		font-size: 0.875rem;
	}
	.toggle {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.6rem 0.9rem;
		border: 0;
		border-radius: 999px;
		background: #7c3aed;
		color: #fff;
		font: inherit;
		font-weight: 600;
		box-shadow: 0 6px 20px rgb(0 0 0 / 0.2);
		cursor: pointer;
	}
	.panel {
		position: fixed;
		inset-block: auto 4.25rem;
		inset-inline: auto 1rem;
		margin: 0;
		inline-size: min(22rem, calc(100vw - 2rem));
		padding: 1rem;
		border: 1px solid #e5e7eb;
		border-radius: 14px;
		background: #fff;
		color: #111827;
		box-shadow: 0 20px 50px rgb(0 0 0 / 0.22);
	}
	fieldset {
		display: grid;
		gap: 0.5rem;
		margin: 0;
		padding: 0;
		border: 0;
	}
	legend {
		margin-block-end: 0.5rem;
		font-weight: 700;
	}
	legend span {
		font-weight: 400;
		color: #6b7280;
	}
	label {
		display: grid;
		grid-template-columns: auto auto 1fr;
		align-items: center;
		gap: 0.75rem;
		padding: 0.6rem 0.75rem;
		border: 1px solid #e5e7eb;
		border-radius: 10px;
		cursor: pointer;
	}
	label.active {
		border-color: #7c3aed;
		background: #f5f3ff;
	}
	input {
		accent-color: #7c3aed;
		margin: 0;
	}
	.swatches {
		display: flex;
	}
	.swatches i {
		inline-size: 1.1rem;
		block-size: 1.1rem;
		border-radius: 50%;
		border: 2px solid #fff;
		box-shadow: 0 0 0 1px #d1d5db;
		margin-inline-start: -0.35rem;
	}
	.swatches i:first-child {
		margin-inline-start: 0;
	}
	.text {
		display: grid;
		line-height: 1.3;
	}
	small {
		color: #6b7280;
		font-size: 0.8rem;
	}
	.hint {
		margin-block-start: 0.75rem;
		color: #6b7280;
		font-size: 0.8rem;
	}
	/* Clear the phone action bar. */
	@media (max-width: 639px) {
		.design-options {
			inset-block-end: 5.5rem;
		}
		.panel {
			inset-block: auto 8.75rem;
		}
	}
</style>
