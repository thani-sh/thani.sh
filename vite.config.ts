import { mdsvex } from 'mdsvex';
import { anchors } from '@mdsvex/plugin-anchors';
import adapter from '@sveltejs/adapter-static';
import { createHighlighter } from 'shiki';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

const theme = 'one-dark-pro';

const shiki = await createHighlighter({
	themes: [theme],
	langs: ['javascript', 'typescript', 'go', 'bash', 'json', 'html', 'markdown', 'handlebars', 'css']
});

export default defineConfig({
	plugins: [
		tailwindcss(),
		mdsvex({
			extensions: ['.svx'],
			smart_punctuation: true,
			heading_ids: true,
			plugins: [anchors({ position: 'append' })],
			templates: {
				blog: new URL('./src/lib/layout/blog.svelte', import.meta.url),
				page: new URL('./src/lib/layout/page.svelte', import.meta.url)
			},
			highlight: (code, { lang, inline }) => {
				if (inline) return null;
				const language = lang || 'text';
				if (language !== 'text' && !shiki.getLoadedLanguages().includes(language)) return null;
				return shiki.codeToHtml(code, { lang: language, theme, tabindex: false });
			}
		}),
		sveltekit({
			adapter: adapter({
				fallback: '404.html'
			}),
			paths: {
				origin: 'https://thani.sh'
			}
		})
	]
});
