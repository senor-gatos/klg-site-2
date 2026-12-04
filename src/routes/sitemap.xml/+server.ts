// sitemap.xml, built at prerender time: every indexable page in English and
// Hebrew, each listing its other-language version. Pages marked noindex
// (practice areas without a finished guide, drafts) are left out.
import { locales } from '$lib/paraglide/runtime';
import { absolute } from '$lib/seo';
import { attorneySlugs, posts, practiceAreas } from '$lib/content';

export const prerender = true;

const staticPaths = ['/', '/services', '/startups', '/about', '/resources', '/contact', '/privacy', '/disclaimer'];

export function GET() {
	const pages: { path: string; lastmod?: string }[] = [
		...staticPaths.map((path) => ({ path })),
		...practiceAreas('en')
			.filter((a) => !a.href && a.hasGuide)
			.map((a) => ({ path: `/services/${a.slug}` })),
		...attorneySlugs().map((slug) => ({ path: `/attorneys/${slug}` })),
		...posts('en')
			.filter((p) => p.status === 'published')
			.map((p) => ({ path: `/resources/${p.slug}`, lastmod: p.date }))
	];

	const urls = pages.flatMap(({ path, lastmod }) =>
		locales.map((locale) =>
			[
				'  <url>',
				`    <loc>${absolute(path, locale)}</loc>`,
				...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
				...locales.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${absolute(path, l)}"/>`),
				`    <xhtml:link rel="alternate" hreflang="x-default" href="${absolute(path, 'en')}"/>`,
				'  </url>'
			].join('\n')
		)
	);

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
	return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}
