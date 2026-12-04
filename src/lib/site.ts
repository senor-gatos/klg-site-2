/**
 * Firm facts and homepage numbers: the one place to edit them.
 *
 * `confirmed: false` marks a placeholder that the firm has not verified yet.
 * In review mode (dev, or `npm run build:review`) placeholders show with a dashed
 * outline. In the production build (`npm run build`) they are left out entirely,
 * so an unverified claim can't go live by accident (PLAN.md, Compliance).
 *
 * Text that differs by language lives in messages/en.json and messages/he.json,
 * keyed by the `labelKey` / `noteKey` names below.
 */

/**
 * Review mode: `npm run dev`, or a preview deploy built with `npm run build:review`.
 * Shows placeholders (outlined) and the Design options panel. Never on for the
 * real production build (`npm run build`).
 */
export const reviewMode = import.meta.env.DEV || import.meta.env.MODE === 'review';

export const showPlaceholders = reviewMode;

export const firm = {
	name: 'The Katz Law Group, P.C.',
	shortName: 'The Katz Law Group',
	phone: { display: '(212) 537-6714', href: 'tel:+12125376714' }, // Decisions log: keep for now
	email: 'info@thekatzlawgroup.com',
	address: {
		street: '75 South Broadway',
		city: 'White Plains',
		region: 'NY',
		postalCode: '10601',
		country: 'US'
	},
	mapUrl:
		'https://www.google.com/maps/search/?api=1&query=The+Katz+Law+Group+75+South+Broadway+White+Plains+NY+10601',
	/** Founding year. Placeholder until the firm confirms (content-inventory gap #1). */
	founded: { confirmed: false, year: 2004 },
	/** Office hours. Placeholder until the firm confirms (content-inventory gap #7). */
	hours: { confirmed: false, en: 'Mon–Fri, 9:00 am – 6:00 pm', he: 'א׳–ה׳, 9:00–18:00' },
	/** Google Business profile. Placeholder until the firm sends the link (PLAN.md, To gather). */
	google: { confirmed: false, reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Katz+Law+Group+White+Plains' },
	memberships: ['AILA'] as const, // Zila Katz: American Immigration Lawyers Association
	admissions: ['New York', 'Connecticut', 'Israel'] as const
} as const;

export type ProofItem = {
	/** The number shown large. Count-up animates from 0 to this. */
	value: number;
	/** Text right after the number, e.g. "+" */
	suffix?: string;
	/** Message key for the label under the number. */
	labelKey: 'proof_years_immigration' | 'proof_years_law' | 'proof_countries' | 'proof_languages' | 'proof_cases';
	confirmed: boolean;
	/** Where the number comes from, for whoever checks it. */
	source: string;
};

/** Proof strip along the bottom of the hero. Shows 3 or 4 items. */
export const proof: ProofItem[] = [
	{
		value: 20,
		suffix: '+',
		labelKey: 'proof_years_immigration',
		confirmed: true,
		source: "Zila Katz bio: 'the last twenty years devoted exclusively to immigration law'"
	},
	{
		value: 25,
		suffix: '+',
		labelKey: 'proof_years_law',
		confirmed: true,
		source: "Zila Katz bio: 'over 25 years of legal experience'"
	},
	{
		value: 40,
		suffix: '+',
		labelKey: 'proof_countries',
		confirmed: false,
		source: 'PLACEHOLDER: ask the firm how many countries clients came from'
	},
	{
		value: 2,
		labelKey: 'proof_languages',
		confirmed: true,
		source: 'Both attorneys: English and Hebrew. Make it 3 if Spanish-speaking staff is confirmed'
	}
	// Re-add once the firm confirms a case count (old site said "2,000 approvals"; Decisions log):
	// { value: 2000, suffix: '+', labelKey: 'proof_cases', confirmed: false, source: 'PLACEHOLDER' },
];

export const visibleProof = proof.filter((p) => p.confirmed || showPlaceholders);

/** Main navigation, in order. Paths are unlocalized; components localize them. */
export const nav = [
	{ path: '/services', labelKey: 'nav_services' },
	{ path: '/about', labelKey: 'nav_about' },
	{ path: '/resources', labelKey: 'nav_resources' }
	// No "Contact" item: the "Contact us" button next to the nav goes there.
] as const;

/**
 * Cloudflare Turnstile site key for the consultation form (public by design).
 * Set PUBLIC_TURNSTILE_SITE_KEY in Netlify's build environment. Review and dev builds
 * fall back to Cloudflare's test key, which always passes.
 */
export const turnstileSiteKey: string =
	import.meta.env.PUBLIC_TURNSTILE_SITE_KEY || (reviewMode ? '1x00000000000000000000AA' : '');

/**
 * The live site's address, for canonical links, the sitemap, share previews and
 * structured data. No trailing slash. PUBLIC_SITE_URL overrides it (for example
 * if the site moves to www, or for a staging domain).
 */
export const siteUrl: string = (import.meta.env.PUBLIC_SITE_URL || 'https://thekatzlawgroup.com').replace(/\/$/, '');

/**
 * Plausible Analytics (cookie-free, so no cookie banner). Off until
 * PUBLIC_PLAUSIBLE_DOMAIN is set in Netlify's production build environment, and
 * never on in review builds, so previews don't count as visits.
 */
export const plausibleDomain: string = reviewMode ? '' : import.meta.env.PUBLIC_PLAUSIBLE_DOMAIN || '';

/** Where "Contact us" buttons go: the Contact page with the consultation form. */
export const bookPath = '/contact';
