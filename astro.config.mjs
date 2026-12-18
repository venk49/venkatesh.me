import { defineConfig } from 'astro/config';

// No sitemap integration on purpose: search indexing is off for now (PRD section 12).
export default defineConfig({
  site: 'https://venkatesh.me',
  output: 'static',
});
