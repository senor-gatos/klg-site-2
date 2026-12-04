import { deLocalizeHref, localizeHref, type Locale } from '$lib/paraglide/runtime';

/**
 * Path to the same page in `locale`, e.g. ('/about', 'he') -> '/he/about'.
 * Accepts already-localized paths. Drops the trailing slash Paraglide adds to
 * '/he/' so links match the prerendered files (he.html) on any static host.
 */
export function pathFor(path: string, locale: Locale): string {
	const href = localizeHref(deLocalizeHref(path), { locale });
	return href.length > 1 && href.endsWith('/') ? href.slice(0, -1) : href;
}
