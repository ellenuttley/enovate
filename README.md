# Enovate Advisory Solutions website

Marketing website for Enovate Advisory Solutions and Enovate Business Services.

- **Framework:** [Astro](https://astro.build) (static site, no server needed)
- **Hosting:** Netlify (free plan), with Netlify Forms for the contact form
- **Editing:** Decap CMS at `/admin/`, logged in with Netlify Identity

## Where the content lives

All wording on the site is in `src/data/*.json`. Emily edits these through the admin panel. Developers can edit them directly too.

| File | What it controls |
| --- | --- |
| `site.json` | Business details, email, phone, booking link, areas served |
| `home.json` | Home page |
| `shared.json` | Sections used on several pages: support gap, when to call us, business lead, how pricing works, closing call to action |
| `areas.json` | The three areas (strip, cards, footer) |
| `what-we-do.json` | What we do page (`/services/`) |
| `enovate-many-minds.json`, `projects-and-implementation.json`, `business-services.json` | The three area pages |
| `sectors.json` | The four sector pages |
| `how-we-work.json` | Five steps and FAQs |
| `about.json`, `our-story.json` | About page and the founder letter |
| `contact.json` | Contact and thank-you pages |
| `proof.json` | Testimonials and case studies (hidden until added) |

The privacy and cookie policies are in `src/pages/privacy-policy.astro` and `src/pages/cookie-policy.astro`. Company details in them come from `site.json`, and show as a TODO until filled in.

## House rules (brand v1.9)

- **No figures.** The site never shows what anything costs, anywhere. "How pricing works" explains it in words.
- Always write "Enovate Many Minds" in full.
- Colours live only in `src/styles/enovate-brand-tokens.css`. Logos, icons and the share image are in `public/brand/` and the root of `public/`.
- Old URLs redirect in `public/_redirects`.
- Visitors get no cookies. Don't add a tracking or booking script without redoing the cookie audit and adding a consent banner if it needs one.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

To try the admin panel locally, uncomment `local_backend: true` in `public/admin/config.yml`, run `npx decap-server` in a second terminal, and open http://localhost:4321/admin/.

## Domain

The live domain is `https://enovateadvisorysolutions.com`, the primary domain in Netlify (`www.` redirects to it). Canonical links and the sitemap follow Netlify's primary domain automatically. If that ever changes, also update `site_url` and `display_url` in `public/admin/config.yml`.

Business details that aren't filled in yet (registered office, ICO number, privacy email) show as a TODO on deploy previews and local builds, and are left out of the live site.

See `docs/netlify-setup-guide.md` for the full step-by-step setup.
