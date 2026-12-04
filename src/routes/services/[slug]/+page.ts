import { error } from '@sveltejs/kit';
import { getLocale } from '$lib/paraglide/runtime';
import { practiceArea, practiceAreaSlugs } from '$lib/content';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => practiceAreaSlugs().map((slug) => ({ slug }));

export const load: PageLoad = ({ params }) => {
	const area = practiceArea(getLocale(), params.slug);
	if (!area || area.href) error(404);
	return { area };
};
