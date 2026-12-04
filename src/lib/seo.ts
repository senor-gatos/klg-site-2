/**
 * Search and sharing helpers: absolute URLs and schema.org structured data
 * (JSON-LD). Only confirmed facts go into structured data, the same rule as
 * the visible page (placeholders never ship).
 */
import type { Locale } from '$lib/paraglide/runtime';
import { firm, siteUrl } from '$lib/site';
import type { Attorney, Post, PracticeArea } from '$lib/content';
import { pathFor } from '$lib/i18n';
import logoUrl from '$lib/images/logo-no-background.png?url';

/** Full URL for a site path, in the given language: ('/about', 'he') -> 'https://…/he/about'. */
export const absolute = (path: string, locale?: Locale) => siteUrl + (locale ? pathFor(path, locale) : path);

/** Share-preview image (1200 x 630) in /static. Regenerate it if the brand option changes. */
export const ogImage = { url: `${siteUrl}/og-image.png`, width: 1200, height: 630 };

const firmId = `${siteUrl}/#firm`;
const siteId = `${siteUrl}/#website`;
const personId = (a: Attorney) => `${absolute(`/attorneys/${a.slug}`)}#person`;

type Json = Record<string, unknown>;

/** The firm as a LegalService (a kind of LocalBusiness), shared by every graph. */
export function firmNode(people: Attorney[] = []): Json {
	const a = firm.address;
	return {
		'@type': 'LegalService',
		'@id': firmId,
		name: firm.name,
		alternateName: firm.shortName,
		url: siteUrl + '/',
		logo: siteUrl + logoUrl,
		image: ogImage.url,
		telephone: '+1-212-537-6714',
		email: firm.email,
		address: {
			'@type': 'PostalAddress',
			streetAddress: a.street,
			addressLocality: a.city,
			addressRegion: a.region,
			postalCode: a.postalCode,
			addressCountry: a.country
		},
		hasMap: firm.mapUrl,
		areaServed: { '@type': 'Country', name: 'United States' },
		knowsLanguage: ['en', 'he'],
		...(firm.founded.confirmed ? { foundingDate: String(firm.founded.year) } : {}),
		...(firm.google.confirmed ? { sameAs: [firm.google.reviewsUrl] } : {}),
		...(people.length ? { employee: people.map((p) => ({ '@id': personId(p) })) } : {})
	};
}

function websiteNode(locale: Locale): Json {
	return { '@type': 'WebSite', '@id': siteId, url: siteUrl + '/', name: firm.shortName, inLanguage: locale, publisher: { '@id': firmId } };
}

function personNode(a: Attorney, locale: Locale): Json {
	return {
		'@type': 'Person',
		'@id': personId(a),
		name: a.name,
		jobTitle: a.role,
		url: absolute(`/attorneys/${a.slug}`, locale),
		worksFor: { '@id': firmId },
		knowsLanguage: a.languages,
		...(a.memberships.length ? { memberOf: a.memberships.map((name) => ({ '@type': 'Organization', name })) } : {}),
		...(a.education.length ? { alumniOf: a.education.map((name) => ({ '@type': 'EducationalOrganization', name })) } : {})
	};
}

const graph = (...nodes: Json[]) => ({ '@context': 'https://schema.org', '@graph': nodes });

export const homeSchema = (locale: Locale, people: Attorney[]) =>
	graph(websiteNode(locale), firmNode(people), ...people.map((p) => personNode(p, locale)));

export const contactSchema = () => graph(firmNode());

export const attorneySchema = (a: Attorney, locale: Locale) => graph(firmNode(), personNode(a, locale));

export const serviceSchema = (area: PracticeArea, locale: Locale) =>
	graph(firmNode(), {
		'@type': 'Service',
		name: area.title,
		description: area.summary,
		serviceType: 'Immigration law',
		url: absolute(`/services/${area.slug}`, locale),
		provider: { '@id': firmId },
		areaServed: { '@type': 'Country', name: 'United States' }
	});

export const articleSchema = (p: Post, locale: Locale) =>
	graph(firmNode(), {
		'@type': 'Article',
		headline: p.title,
		description: p.summary,
		datePublished: p.date,
		inLanguage: locale,
		url: absolute(`/resources/${p.slug}`, locale),
		mainEntityOfPage: absolute(`/resources/${p.slug}`, locale),
		image: ogImage.url,
		author: { '@id': firmId },
		publisher: { '@id': firmId }
	});

/** JSON for a <script type="application/ld+json">, safe to inline in HTML. */
export const ldJson = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');
