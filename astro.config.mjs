// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import trademark from './integrations/trademark.mjs';

// Change SITE_URL in Netlify (Site configuration > Environment variables)
// once Emily's domain is live. It is used for canonical links and the sitemap.
// TODO: confirm which domain is live (enovateadvisory.co.uk or the Netlify address).
const site = process.env.SITE_URL || process.env.URL || 'https://enovateadvisory.co.uk';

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
