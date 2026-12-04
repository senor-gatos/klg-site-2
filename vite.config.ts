import { paraglideVitePlugin } from '@inlang/paraglide-js';
import { sveltekit } from '@sveltejs/kit/vite';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { defineConfig, type Plugin } from 'vite';
import { mdsvex } from 'mdsvex';
import { readFileSync } from 'node:fs';

/**
 * Production builds must not contain review-only content, not even in the
 * JavaScript bundles: draft posts become empty stubs and unconfirmed
 * testimonials are removed. Dev and review builds (`--mode review`) keep everything.
 */
function stripReviewContent(): Plugin {
	let keep = true;
	return {
		name: 'klg:strip-review-content',
		enforce: 'pre',
		configResolved(c) {
			keep = c.command === 'serve' || c.mode === 'review';
		},
		// mdsvex compiles Markdown in its load hook, so drafts are swapped out here, first:
		// an empty Svelte component that only says "draft" (content.ts then leaves it out).
		load(id) {
			if (keep) return;
			const path = id.split('?')[0].replaceAll('\\', '/');
			if (!/\/content\/[^/]+\/posts\/[^/]+\.md$/.test(path)) return;
			if (!/^status:\s*"?draft"?\s*$/m.test(readFileSync(path, 'utf8'))) return;
			const meta = { status: 'draft', title: '', summary: '', date: '1970-01-01', topic: '' };
			return `<script module>export const metadata = ${JSON.stringify(meta)};</script>`;
		},
		transform(code, id) {
			if (keep) return;
			const path = id.split('?')[0].replaceAll('\\', '/');
			if (/\/content\/[^/]+\/testimonials\.json$/.test(path)) {
				const list = (JSON.parse(code) as { confirmed?: boolean }[]).filter((t) => t.confirmed);
				return { code: JSON.stringify(list), map: null };
			}
		}
	};
}

export default defineConfig({
	// Lets the browser bundle read PUBLIC_* build variables (the Turnstile site key) via import.meta.env.
	envPrefix: ['VITE_', 'PUBLIC_'],
	plugins: [
		stripReviewContent(),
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
