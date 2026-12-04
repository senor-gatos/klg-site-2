import { error } from '@sveltejs/kit';
import { getLocale } from '$lib/paraglide/runtime';
import { attorney, attorneySlugs } from '$lib/content';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => attorneySlugs().map((slug) => ({ slug }));

export const load: PageLoad = ({ params }) => {
	const person = attorney(getLocale(), params.slug);
	if (!person) error(404);
	return { person };
};
