import { error } from '@sveltejs/kit';
import { getLocale } from '$lib/paraglide/runtime';
import { post, postSlugs } from '$lib/content';
import type { EntryGenerator, PageLoad } from './$types';

// Drafts are only listed (and prerendered) in review builds.
export const entries: EntryGenerator = () => postSlugs().map((slug) => ({ slug }));

export const load: PageLoad = ({ params }) => {
	const item = post(getLocale(), params.slug);
	if (!item) error(404);
	return { post: item };
};
