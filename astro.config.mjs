// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import trademark from './integrations/trademark.mjs';

// The live domain, used for canonical links, the sitemap and share images.
// A SITE_URL environment variable in Netlify overrides it, so delete that variable
// or set it to this same address.
const site = process.env.SITE_URL || 'https://www.enovateadvisorysolutions.com';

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
