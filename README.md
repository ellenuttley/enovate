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
| `services.json` | Advisory services overview and the three service pages |
| `business-services.json` | Business Services page and support plan prices |
| `sectors.json` | The four sector pages |
| `how-we-work.json` | Process steps, principles and FAQs |
| `about.json` | About page, including the photo and founder story slots |
| `contact.json` | Contact and thank-you pages |
| `proof.json` | Testimonials and case studies (hidden until added) |

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

To try the admin panel locally, uncomment `local_backend: true` in `public/admin/config.yml`, run `npx decap-server` in a second terminal, and open http://localhost:4321/admin/.

## Domain

Set the `SITE_URL` environment variable in Netlify (for example `https://enovateadvisory.co.uk`) once the domain is connected. Also update `site_url` and `display_url` in `public/admin/config.yml`.

See `docs/netlify-setup-guide.md` for the full step-by-step setup.
