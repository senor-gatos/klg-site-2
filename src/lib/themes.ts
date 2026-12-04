/**
 * Brand options (styles in src/themes.css).
 *
 * `defaultTheme` is what visitors get. While the firm is choosing, the
 * Design options panel (dev and `npm run build:review` only) lets reviewers
 * switch. Their choice is kept in localStorage and in the URL (?theme=...),
 * so a link like /?theme=lime-dark opens a specific option.
 */
export const themes = [
	{
		id: 'classic',
		label: 'Classic navy',
		note: 'Current circle logo. Navy and serif: calm, traditional.',
		swatches: ['#202046', '#9a7440', '#faf9f6']
	},
	{
		id: 'lime-light',
		label: 'KLG lime, light',
		note: 'New badge logo. Black and lime on light backgrounds, serif headings.',
		swatches: ['#0e1012', '#9ac90b', '#f4f5f2']
	},
	{
		id: 'lime-dark',
		label: 'KLG lime, bold',
		note: 'New badge logo with a dark hero and serif headings: the boldest.',
		swatches: ['#0e1012', '#9ac90b', '#ffffff']
	}
] as const;

export type ThemeId = (typeof themes)[number]['id'];

export const defaultTheme: ThemeId = 'classic';

export const themeStorageKey = 'klg-theme';

/**
 * Runs in <head> before the page paints (review builds only), so the chosen
 * theme shows without a flash of the default one.
 */
export const themeBootScript = `(function(){try{var ids=${JSON.stringify(themes.map((t) => t.id))};var q=new URLSearchParams(location.search).get('theme');if(q&&ids.indexOf(q)>-1)localStorage.setItem('${themeStorageKey}',q);var t=localStorage.getItem('${themeStorageKey}');if(t&&ids.indexOf(t)>-1)document.documentElement.setAttribute('data-theme',t)}catch(e){}})()`;
