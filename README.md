# Enovate website

The website for Enovate Advisory Solutions and Business Services Ltd: [enovateadvisorysolutions.com](https://enovateadvisorysolutions.com).

- **Built with** [Astro](https://astro.build) 7, as a static site (no server, no database).
- **Hosted on** Netlify. Every push to `main` goes live in about a minute. Pull requests get a deploy preview.
- **Edited through** [Decap CMS](https://decapcms.org) at `/admin/`. Every save in the editor is a commit to `main`.
- **Contact form:** Netlify Forms (form name `contact`). Who gets the emails is set in Netlify, not in the code.
- **Domain and DNS:** IONOS. Email for the domain is Google Workspace.

The owner edits words, details, testimonials and case studies in the editor, and isn't a developer. Anything the editor can't do (layout, new pages, new kinds of content) is a code change. `CLAUDE.md` has the working rules for making one.

## Run it

You need Node 22 or newer.

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # builds to dist/
npm run check   # live build, then house-rule checks (see below)
```

To try the editor locally, uncomment `local_backend: true` in `public/admin/config.yml`, run `npx decap-server` in a second terminal, and open http://localhost:4321/admin/. Put the comment back before you commit.

## Where things live

| Path | What it holds |
| --- | --- |
| `src/data/*.json` | All the wording, edited through the editor. One file per page, plus `shared.json`. |
| `public/admin/config.yml` | What the editor shows. A new field in a JSON file needs a matching field here, or the editor can't see it. |
| `src/pages/` | One file per page. The three area pages, the sector pages (`sectors/[slug].astro`) and the two policies. |
| `src/components/` | The sections. Most read straight from `src/data/`. |
| `src/styles/enovate-brand-tokens.css` | Brand colours, fonts, corner radius and the organic shapes. The only place colours are defined. |
| `src/styles/global.css` | Type scale, spacing scale and shared classes. |
| `src/lib.ts` | `rich()` turns `**bold**` from the editor into `<strong>`. `showTodos` hides unfilled details on the live site. |
| `integrations/trademark.mjs` | Adds ™ to the first "Enovate Many Minds" on each page at build time. Don't type it by hand. |
| `public/_redirects` | Old URLs that redirect to new ones. |
| `public/brand/` | Logos, icons and the share image. |

### Editor menu → file

| In the editor | File |
| --- | --- |
| Business details → Business details & booking link | `site.json` |
| Testimonials & case studies | `proof.json` |
| Pages → Home page | `home.json` |
| Pages → Sections used on several pages | `shared.json` |
| Pages → The three areas | `areas.json` |
| Pages → What we do page | `what-we-do.json` |
| Pages → Enovate Many Minds / Projects and Implementation / Business Services page | `enovate-many-minds.json`, `projects-and-implementation.json`, `business-services.json` |
| Pages → Sectors | `sectors.json` |
| Pages → How we work & FAQs | `how-we-work.json` |
| Pages → About page / Our story page / Contact page | `about.json`, `our-story.json`, `contact.json` |

## Design system

- **Spacing:** use the tokens in `global.css`, never one-off numbers. `--section` between sections, `--space` between a heading block and what follows, `--gap` between cards, `--pad` inside cards.
- **Cards:** `--radius` corners, `--shadow` at rest, `--shadow-raised` for emphasis. Add the `lift` class to cards that are links.
- **Headings and text:** a section's heading sits above its text in `.section-head`, both full width. Two columns (`.split`) only where a heading sits beside a list, questions or a card.
- **Organic shapes** sit in the corners of some sections and must never sit under text. Check every change at 320, 390, 768, 1024, 1440 and 1920 pixels wide.
- **Type:** Plus Jakarta Sans, sizes from the `--text-*` tokens.

## House rules

These come from the owner's brand brief (v1.9) and apply to every change.

- **No prices.** The site never shows a price, a currency sign or a figure for what anything costs. "How pricing works" explains pricing in words.
- Always write **"Enovate Many Minds"** in full.
- The site speaks as "we", except the founder letter on Our story.
- **No invented** clients, numbers, results or testimonials, and no stock photos.
- **No cookies for visitors.** Don't add analytics, chat, embeds or a booking widget without redoing the cookie audit in `src/pages/cookie-policy.astro`. Linking out (like the booking link) is fine.
- The wording in `src/data/` is the owner's approved copy. Don't rewrite it as part of a design or code change.

`npm run check` catches the mechanical ones: prices and currency signs, em dashes, the old domain, a bare "Many Minds", TODO markers, and pages without exactly one `h1`, a title or a description.

## Deploys and previews

- `main` is the live site. Work on a branch and open a pull request: Netlify builds a deploy preview and links it on the pull request.
- Unfilled business details (registered office, ICO number, VAT number) show as **TODO** on previews and local builds, and are left out of the live site.
- The sitemap and canonical links follow Netlify's primary domain. If the domain changes, update `site_url` and `display_url` in `public/admin/config.yml` too.

## Domain, DNS and email

The domain is registered at IONOS, and its DNS is managed there.

| Record | Value |
| --- | --- |
| `A` for `@` | `75.2.60.5` (Netlify's load balancer) |
| `CNAME` for `www` | the Netlify project's `*.netlify.app` address |
| `MX` and mail `TXT` records | Google Workspace. Leave them alone. |

HTTPS is a free Let's Encrypt certificate from Netlify (Domain management → HTTPS). It renews itself.

## Editor login

The editor currently signs in with Netlify Identity and Git Gateway (`backend: git-gateway`). When the site moves to the owner's own GitHub and Netlify accounts, it switches to signing in with GitHub:

1. On GitHub, under Settings → Developer settings → OAuth Apps, create an app with the homepage `https://enovateadvisorysolutions.com` and the callback URL `https://api.netlify.com/auth/done`.
2. In Netlify, under Project configuration → Access & security → OAuth, install a GitHub provider with that app's client ID and secret.
3. In `public/admin/config.yml`, set `backend` to `name: github` and `repo: <owner>/enovate`, keeping `branch: main`.
4. Remove the Netlify Identity script from `public/admin/index.html` and `src/layouts/BaseLayout.astro`. Update the editor rows in `src/pages/cookie-policy.astro`: GitHub sign-in keeps the editor's session in browser storage (`decap-cms-user`).
5. Anyone who should edit the site needs write access to the GitHub repository.
