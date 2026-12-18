import { fileURLToPath } from 'node:url';

import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

const generator = fileURLToPath(new URL('../generator', import.meta.url));

export default defineConfig({
	resolve: {
		alias: { '@python-generator': generator }
	},
	server: {
		host: true,
		port: 5173,
		fs: {
			allow: [fileURLToPath(new URL('.', import.meta.url)), generator]
		},
		proxy: {
			'/api': {
				target: process.env.API_PROXY_TARGET ?? 'http://127.0.0.1:5000',
				changeOrigin: true
			}
		}
	},
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			adapter: adapter()
		})
	]
});
