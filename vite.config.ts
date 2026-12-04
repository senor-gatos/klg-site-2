import { paraglideVitePlugin } from '@inlang/paraglide-js';
import { sveltekit } from '@sveltejs/kit/vite';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { defineConfig } from 'vite';
import { mdsvex } from 'mdsvex';

export default defineConfig({
	plugins: [
		enhancedImages(),
		// mdsvex 1.x is a Vite plugin (not a Svelte preprocessor); it must run before sveltekit().
		mdsvex({ extensions: ['.md'] }),
		sveltekit(),
		paraglideVitePlugin({
			project: './project.inlang',
			outdir: './src/lib/paraglide',
			emitTsDeclarations: true,
			// Locale comes from the URL: English at /, Hebrew at /he/.
			// Spanish is parked (see PLAN.md decisions log); add "es" to
			// project.inlang/settings.json and messages/es.json to enable it.
			strategy: ['url', 'baseLocale']
		})
	]
});
