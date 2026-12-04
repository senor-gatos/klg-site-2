import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	extensions: ['.svelte', '.md'],
	preprocess: [vitePreprocess()],
	kit: {
		adapter: adapter({ strict: true }),
		prerender: {
			// Crawl both language roots; links from there find the rest.
			entries: ['*', '/he'],
			// Until a post is published, production has no /resources/[slug] pages
			// (drafts appear only in review builds). Any other unseen route still fails.
			handleUnseenRoutes: ({ routes, message }) => {
				if (routes.some((r) => r !== '/resources/[slug]')) throw new Error(message);
			}
		}
	}
};

export default config;
