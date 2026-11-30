import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sahmtech.sa',
  // Set by the deploy workflow when the site is served from a sub-folder.
  base: process.env.BASE_PATH || '/',
  output: 'static',
  integrations: [sitemap()],
});
