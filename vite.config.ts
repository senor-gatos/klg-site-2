import { paraglideVitePlugin } from '@inlang/paraglide-js';
import { sveltekit } from '@sveltejs/kit/vite';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		enhancedImages(),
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
