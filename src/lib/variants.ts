/**
 * Homepage content variants (PLAN.md decisions log: "Practice-area emphasis is A/B").
 *
 * The variant decides which practice-area cards the homepage shows, and in
 * what order (`order: { a: 1, b: 5 }` in each content/<lang>/practice-areas file).
 * Reviewers switch with the Design options panel or ?variant=b. Production
 * renders `defaultVariant` only.
 */
export const variants = [
	{
		id: 'a',
		label: 'A: Business-led',
		note: 'Startups, investors, work visas, corporate moves.'
	},
	{
		id: 'b',
		label: 'B: Broad',
		note: 'Family, citizenship, green cards and asylum, plus business.'
	}
] as const;

export type VariantId = (typeof variants)[number]['id'];

export const defaultVariant: VariantId = 'a';

export const variantStorageKey = 'klg-variant';

export const variantBootScript = `(function(){try{var ids=${JSON.stringify(variants.map((v) => v.id))};var q=new URLSearchParams(location.search).get('variant');if(q&&ids.indexOf(q)>-1)localStorage.setItem('${variantStorageKey}',q);var v=localStorage.getItem('${variantStorageKey}');if(v&&ids.indexOf(v)>-1)document.documentElement.setAttribute('data-variant',v)}catch(e){}})()`;
