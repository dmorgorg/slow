import { mdsvex } from 'mdsvex';
import { enhancedImages } from '@sveltejs/enhanced-img';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// Encoding avif is by far the slowest part of the image build, so enhanced images get webp + jpeg only
// function skipAvif() {
// 	return {
// 		name: 'enhanced-images-skip-avif',
// 		enforce: 'pre',
// 		async resolveId(source, importer, options) {
// 			if (!/\.(jpe?g|png)\?enhanced(&|$)/i.test(source) || /[?&]format=/.test(source)) return;
// 			return this.resolve(`${source}&format=webp;jpg`, importer, { ...options, skipSelf: true });
// 		}
// 	};
// }

export default defineConfig({
	plugins: [
		// skipAvif(),
		mdsvex({ extensions: ['.svx', '.md'] }),
		enhancedImages(),
		sveltekit({
			extensions: ['.svelte', '.svx', '.md'],
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter(),
			prerender: {
				// /blog/page/[page] has no entries while every post fits on the first page
				handleUnseenRoutes: 'ignore'
			}
		})
	]
});
