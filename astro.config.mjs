// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// The same build deploys to GitHub Pages and Vercel. Both use one canonical
// URL so search engines don't treat them as competing copies.
const site = process.env.SITE_URL || 'https://amir-refaee.github.io';

export default defineConfig({
  site,
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
