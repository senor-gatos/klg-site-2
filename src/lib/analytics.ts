/**
 * Plausible custom events. Calls do nothing unless the Plausible script is on
 * the page (production with PUBLIC_PLAUSIBLE_DOMAIN set). Events carry no
 * personal details: only which kind of contact happened and the page language.
 *
 * To see them in Plausible, add each name below as a custom-event goal
 * (Site settings > Goals).
 */
type Plausible = (event: string, options?: { props?: Record<string, string> }) => void;
declare global {
	interface Window {
		plausible?: Plausible;
	}
}

export type EventName = 'Contact form sent' | 'Call click' | 'Email click' | 'Contact us click';

export function track(event: EventName, props?: Record<string, string>) {
	window.plausible?.(event, props ? { props } : undefined);
}

/** One listener on the document: counts clicks on phone, email and "Contact us" links. */
export function trackContactClicks(contactPaths: string[]) {
	const onClick = (e: MouseEvent) => {
		const locale = document.documentElement.lang;
		const a = (e.target as Element | null)?.closest?.('a[href]');
		if (!a) return;
		const href = a.getAttribute('href') ?? '';
		if (href.startsWith('tel:')) track('Call click', { locale });
		else if (href.startsWith('mailto:')) track('Email click', { locale });
		else if (contactPaths.includes(href)) track('Contact us click', { locale });
	};
	document.addEventListener('click', onClick, { capture: true });
	return () => document.removeEventListener('click', onClick, { capture: true });
}
