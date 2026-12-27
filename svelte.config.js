import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			// SPA shell: firebase.json rewrites /articles/** here so articles that
			// exist only in Firestore still render. Other unknown URLs get static/404.html.
			fallback: '200.html',
			precompress: false,
			strict: false
		})
	}
};

export default config;
