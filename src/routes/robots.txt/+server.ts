// robots.txt, built at prerender time. Review builds (Netlify previews) ask
// every crawler to stay out; production allows everything but the form endpoint.
import { reviewMode, siteUrl } from '$lib/site';

export const prerender = true;

export function GET() {
	const body = reviewMode
		? 'User-agent: *\nDisallow: /\n'
		: `User-agent: *\nDisallow: /api/\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
	return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
