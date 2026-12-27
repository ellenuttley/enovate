// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import trademark from './integrations/trademark.mjs';

// The site's address, used for canonical links, the sitemap and share images.
// On Netlify, URL is the project's primary domain (set under Domain management),
// so this follows it automatically. The fallback is for local builds.
const site = process.env.SITE_URL || process.env.URL || 'https://enovateadvisorysolutions.com';

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [
    trademark(),
    sitemap({
      filter: (page) => !page.includes('/thank-you/') && !page.includes('/admin/'),
    }),
  ],
});
