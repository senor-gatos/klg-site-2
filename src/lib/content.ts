/**
 * Content from /content/{locale}/... (Markdown via mdsvex, plus JSON).
 *
 * Editors change text in those files; components never hard-code copy.
 * Anything marked as a placeholder or draft is shown only in review mode
 * (`npm run dev`, `npm run build:review`) and never in the production build.
 */
import type { Component } from 'svelte';
import type { Locale } from '$lib/paraglide/runtime';
import { reviewMode } from '$lib/site';
import { defaultVariant, type VariantId } from '$lib/variants';

type MdModule<T> = { default: Component; metadata: T };

/** Split '/content/en/posts/my-post.md' into locale and slug. */
function parsePath(path: string) {
	const m = path.match(/^\/content\/([^/]+)\/[^/]+\/([^/]+)\.md$/);
	return m ? { locale: m[1], slug: m[2] } : null;
}

function collect<T>(files: Record<string, MdModule<T>>, locale: Locale) {
	const out: (T & { slug: string; Body: Component })[] = [];
	for (const [path, mod] of Object.entries(files)) {
		const p = parsePath(path);
		if (p && p.locale === locale) out.push({ ...mod.metadata, slug: p.slug, Body: mod.default });
	}
	return out;
}

/* ---------- Practice areas ---------- */

export type PracticeAreaMeta = {
	title: string;
	summary: string;
	icon: string;
	/** Position in each homepage variant; missing = not shown in that variant. */
	order: Partial<Record<VariantId, number>>;
	/** Shown as a dark, highlighted card. */
	highlight?: boolean;
	/** Link somewhere other than /services/[slug] (e.g. /startups). */
	href?: string;
	/** True once the full guide below the frontmatter is written. */
	hasGuide?: boolean;
};
export type PracticeArea = PracticeAreaMeta & { slug: string; Body: Component };

const practiceFiles = import.meta.glob<MdModule<PracticeAreaMeta>>('/content/*/practice-areas/*.md', {
	eager: true
});

export function practiceAreas(locale: Locale): PracticeArea[] {
	return collect(practiceFiles, locale).sort((a, b) => a.title.localeCompare(b.title, locale));
}

/**
 * Cards for the homepage grid. Review mode returns every card that appears in
 * any variant (CSS shows the chosen variant); production returns only the
 * default variant's cards, in order.
 */
export function homepagePracticeAreas(locale: Locale): PracticeArea[] {
	const all = practiceAreas(locale);
	if (reviewMode) return all.filter((a) => Object.keys(a.order).length > 0);
	return all
		.filter((a) => a.order[defaultVariant] !== undefined)
		.sort((a, b) => a.order[defaultVariant]! - b.order[defaultVariant]!);
}

export function practiceArea(locale: Locale, slug: string) {
	return practiceAreas(locale).find((a) => a.slug === slug);
}

/** Slugs that get their own /services/[slug] page. */
export function practiceAreaSlugs(): string[] {
	return practiceAreas('en')
		.filter((a) => !a.href)
		.map((a) => a.slug);
}

export const practiceHref = (a: PracticeArea) => a.href ?? `/services/${a.slug}`;

/* ---------- Attorneys ---------- */

export type AttorneyMeta = {
	name: string;
	role: string;
	order: number;
	photo: 'zila' | 'ira';
	yearsInImmigration?: number;
	yearsConfirmed?: boolean;
	admissions: string[];
	languages: string[];
	memberships: string[];
	education: string[];
	note: string;
};
export type Attorney = AttorneyMeta & { slug: string; Body: Component };

const attorneyFiles = import.meta.glob<MdModule<AttorneyMeta>>('/content/*/attorneys/*.md', { eager: true });

export function attorneys(locale: Locale): Attorney[] {
	return collect(attorneyFiles, locale).sort((a, b) => a.order - b.order);
}

export function attorney(locale: Locale, slug: string) {
	return attorneys(locale).find((a) => a.slug === slug);
}

export const attorneySlugs = () => attorneys('en').map((a) => a.slug);

/* ---------- Posts (immigration updates and guides) ---------- */

export type PostMeta = {
	title: string;
	summary: string;
	date: string; // YYYY-MM-DD
	topic: string;
	/** "draft" until the attorneys approve it; drafts never ship. */
	status: 'draft' | 'published';
};
export type Post = PostMeta & { slug: string; Body: Component };

const postFiles = import.meta.glob<MdModule<PostMeta>>('/content/*/posts/*.md', { eager: true });

export function posts(locale: Locale): Post[] {
	return collect(postFiles, locale)
		.filter((p) => p.status === 'published' || reviewMode)
		.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export function post(locale: Locale, slug: string) {
	return posts(locale).find((p) => p.slug === slug);
}

/** Slugs to prerender: posts visible in any language. */
export function postSlugs(): string[] {
	return [...new Set([...posts('en'), ...posts('he')].map((p) => p.slug))];
}

/* ---------- Testimonials ---------- */

export type Testimonial = { name: string; caseType: string; quote: string; confirmed: boolean };

const testimonialFiles = import.meta.glob<Testimonial[]>('/content/*/testimonials.json', {
	eager: true,
	import: 'default'
});

export function testimonials(locale: Locale): Testimonial[] {
	const list = testimonialFiles[`/content/${locale}/testimonials.json`] ?? [];
	return list.filter((t) => t.confirmed || reviewMode);
}

/* ---------- Pages (about, contact, startups, legal) ---------- */

export type PageMeta = {
	title: string;
	eyebrow: string;
	lede: string;
	description: string;
	/** Practice-area slugs to show as cards (startups page). */
	routes?: string[];
	/** Needs attorney review before launch; review builds show a notice. */
	review?: boolean;
};
export type Page = PageMeta & { slug: string; Body: Component };

const pageFiles = import.meta.glob<MdModule<PageMeta>>('/content/*/pages/*.md', { eager: true });

export function page(locale: Locale, slug: string): Page {
	const found = collect(pageFiles, locale).find((p) => p.slug === slug);
	if (!found) throw new Error(`Missing content/${locale}/pages/${slug}.md`);
	return found;
}
