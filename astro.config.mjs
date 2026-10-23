// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// The same build deploys to GitHub Pages and Vercel. Both serve from the
// domain root, so only the canonical site URL differs between them.
const site =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://amir-refaee.github.io');

export default defineConfig({
  site,
  integrations: [mdx(), sitemap()],
  markdown: {
    // Math in notes: $inline$ and $$display$$, rendered to HTML at build time by KaTeX.
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark-dimmed' },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
