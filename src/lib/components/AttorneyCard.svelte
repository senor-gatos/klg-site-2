<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { pathFor } from '$lib/i18n';
	import { showPlaceholders } from '$lib/site';
	import type { Attorney } from '$lib/content';
	import zila from '$lib/images/zk_gray.png';
	import ira from '$lib/images/ik_gray.png';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';

	let { attorney }: { attorney: Attorney } = $props();

	// Temporary photos from the old site (about 130px). Replace after the photo shoot.
	const photos = { zila, ira };
	const PHOTO_IS_PLACEHOLDER = true;

	const showYears = $derived(
		attorney.yearsInImmigration !== undefined && (attorney.yearsConfirmed || showPlaceholders)
	);
</script>

<article class="card">
	<div class="top">
		<img
			class="photo"
			class:placeholder={PHOTO_IS_PLACEHOLDER && showPlaceholders}
			title={PHOTO_IS_PLACEHOLDER && showPlaceholders ? 'PLACEHOLDER: replace with a professional portrait' : undefined}
			src={photos[attorney.photo]}
			alt={m.attorney_photo_alt({ name: attorney.name })}
			width="112"
			height="112"
			loading="lazy"
		/>
		<div>
			<h3>{attorney.name}</h3>
			<p class="role">{attorney.role}</p>
		</div>
	</div>

	<p class="note">{attorney.note}</p>

	{#if showYears}
		<p
			class="years"
			class:placeholder={!attorney.yearsConfirmed}
			title={attorney.yearsConfirmed ? undefined : 'PLACEHOLDER: confirm years of practice'}
		>
			{m.attorney_years({ years: attorney.yearsInImmigration! })}
		</p>
	{/if}

	<dl class="facts">
		<div>
			<dt>{m.attorney_admitted()}</dt>
			<dd>{attorney.admissions.join(' · ')}</dd>
		</div>
		<div>
			<dt>{m.attorney_languages()}</dt>
			<dd>{attorney.languages.join(' · ')}</dd>
		</div>
		{#if attorney.memberships.length}
			<div>
				<dt>{m.attorney_member()}</dt>
				<dd><bdi>{attorney.memberships.join(' · ')}</bdi></dd>
			</div>
		{/if}
	</dl>

	<a class="bio" href={pathFor(`/attorneys/${attorney.slug}`, getLocale())}>
		{m.attorney_full_bio()}<span class="visually-hidden">: {attorney.name}</span>
		<ArrowRight size={16} class="flip-rtl" aria-hidden="true" />
	</a>
</article>

<style>
	.card {
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
		padding: var(--space-6);
		background: var(--card-bg);
		border: 1px solid var(--card-border);
		border-radius: var(--radius-lg);
		box-shadow: var(--card-shadow);
	}
	.top {
		display: flex;
		align-items: center;
		gap: var(--space-5);
	}
	.photo {
		inline-size: 6rem;
		block-size: 6rem;
		flex: none;
		object-fit: cover;
		border-radius: 50%;
		background: var(--color-bg-warm);
		box-shadow: 0 0 0 4px var(--card-bg), 0 0 0 5px var(--card-border);
	}
	h3 {
		font-size: var(--text-2xl);
		color: var(--color-heading);
	}
	.role {
		margin-block-start: var(--space-1);
		font-size: var(--text-sm);
		color: var(--color-ink-muted);
	}
	.note {
		font-family: var(--font-heading);
		font-size: var(--text-lg);
		font-style: italic;
		line-height: 1.45;
		color: var(--color-ink);
	}
	:global(:lang(he)) .note {
		font-style: normal;
	}
	.facts {
		display: grid;
		gap: var(--space-3);
		margin: 0;
		padding-block-start: var(--space-5);
		border-block-start: 1px solid var(--color-line);
		font-size: var(--text-sm);
	}
	.facts > div {
		display: grid;
		grid-template-columns: 7rem 1fr;
		gap: var(--space-3);
	}
	.years {
		font-family: var(--font-heading);
		font-size: var(--text-xl);
		line-height: 1.2;
		color: var(--color-proof);
	}
	dt {
		color: var(--color-ink-muted);
	}
	dd {
		margin: 0;
	}
	.bio {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		margin-block-start: auto;
		font-weight: 600;
	}
	.placeholder {
		outline: 2px dashed #d97706;
		outline-offset: 3px;
		cursor: help;
	}
	@media (max-width: 479px) {
		.card {
			padding: var(--space-5);
		}
		.top {
			flex-direction: column;
			align-items: flex-start;
		}
		.facts > div {
			grid-template-columns: 1fr;
			gap: 0;
		}
	}
</style>
