# Netlify setup and launch guide

A step-by-step guide to putting the Enovate website online, turning on the admin panel and contact form emails, and connecting Emily's domain. Netlify's screens change from time to time, so if a button has moved, look for the same words nearby.

---

## Part 1: Put the site online (about 10 minutes)

1. Go to [app.netlify.com/signup](https://app.netlify.com/signup) and choose **Sign up with GitHub**. Approve the access it asks for.
2. On the dashboard, click **Add new project** (or **Add new site**), then **Import an existing project**.
3. Choose **GitHub**, then pick the `ellenuttley/enovate` repository. If it isn't listed, click **Configure the Netlify app on GitHub** and give it access to `enovate`.
4. Netlify reads the settings from `netlify.toml`, so the build command (`npm run build`) and publish directory (`dist`) should already be filled in. Leave the branch as `main`.
5. Click **Deploy**. After a minute or two you'll get a free address like `random-name-123.netlify.app`.
6. Rename it: go to **Project configuration → General → Project details → Change project name**, and use something like `enovate-advisory`. The address becomes `enovate-advisory.netlify.app`.

From now on, every change pushed to `main` (including Emily's edits in the admin panel) rebuilds the site automatically.

## Part 2: Contact form emails (about 5 minutes)

The contact form is already built to work with Netlify Forms.

1. In your project, click **Forms** in the left-hand menu. It's its own item, not inside Project configuration. Click **Enable form detection**.
2. Trigger a new deploy: **Deploys → Trigger deploy → Deploy site**. Netlify only notices the form after a deploy, and the `contact` form will then appear on the Forms page.
3. Still in **Forms**, go to **Submission notifications** and click **Add notification → Email notification**.
4. Choose the `contact` form and enter the email address Emily wants enquiries sent to. You can use her personal email for now and change it once her domain email exists. If the address isn't a member of your Netlify team, Netlify emails it a confirmation link first, and nothing is sent until that link is clicked.
5. Test it: fill in the form on the live site. The submission appears under **Forms**, and the email arrives within a few minutes. Check the spam folder the first time.

Spam protection is already built in (a hidden "honeypot" field). If spam becomes a problem, you can turn on reCAPTCHA in the form settings later.

## Part 3: Turn on the admin panel for Emily (about 10 minutes)

1. Go to **Project configuration → Identity** and click **Enable Identity**.
2. Under **Registration preferences**, choose **Invite only**. This stops strangers from signing up.
3. Scroll to **Services → Git Gateway** and click **Enable Git Gateway**. This lets the admin panel save changes to GitHub without Emily needing a GitHub account.
4. Go to the **Identity** tab, click **Invite users**, and enter Emily's email (and yours if you want access too).
5. Emily gets an email and clicks **Accept the invite**. It opens the website, where she sets a password and is taken to the editor.
6. From then on she logs in at `https://<your-site>/admin/`.

### How Emily edits the site

- **Business details & booking link:** contact email, phone, and the booking link (for example Calendly). Once a booking link is added, every "Book a free call" button opens it. Until then the buttons go to the contact form.
- **Testimonials & case studies:** add a testimonial and it appears automatically on the home, sector and about pages. Case studies appear on the sector page she picks.
- **Pages:** every page's wording, the FAQs and the founder letter on Our story. Sections that appear on several pages are under **Sections used on several pages**.
- Click **Publish** to save. The live site updates within a couple of minutes.

## Part 4: Connect Emily's domain (once she has bought it)

The overview recommends `enovateadvisory.co.uk` as the main domain.

1. Go to **Domain management → Add a domain** and enter `enovateadvisory.co.uk`.
2. Netlify offers two options:
   - **Use Netlify DNS (simplest):** Netlify gives you four nameserver addresses. Log in to wherever the domain was bought (for example 123 Reg, GoDaddy or Namecheap) and replace the nameservers with Netlify's.
   - **Keep DNS at the registrar:** add the records Netlify shows you (usually an `A` record for the root domain and a `CNAME` for `www`).
3. Set the main domain as **primary** so `www.` redirects to it, or the other way round.
4. **HTTPS:** under **Domain management → HTTPS**, Netlify issues a free Let's Encrypt certificate automatically once the DNS is working. It renews itself. This can take from a few minutes up to 24 hours after the DNS change.
5. Go to **Project configuration → Environment variables**, add `SITE_URL` = `https://enovateadvisory.co.uk`, and redeploy. This makes Google see the right web addresses in the sitemap and links.
6. In the repo, update `site_url` and `display_url` in `public/admin/config.yml` to the new domain.

If Emily buys the extra domains from the overview (`.com` and the Business Services ones), add each as a **domain alias** in Netlify so they all redirect to the main site.

### Email on the domain

Netlify hosts websites, not mailboxes. For an address like `hello@enovateadvisory.co.uk`, Emily needs an email provider such as Google Workspace or Microsoft 365, or the registrar's own email. Each provider gives `MX` records to add in the DNS settings (in Netlify, if using Netlify DNS). Once it's working, update the form notification email (Part 2) and the contact email in the admin panel.

## Part 5: Get found on Google (after launch)

1. **Google Search Console:** go to [search.google.com/search-console](https://search.google.com/search-console), add the domain, and verify it. With Netlify DNS, add the TXT record Google gives you under **Domain management → DNS settings**. Then submit `https://enovateadvisory.co.uk/sitemap-index.xml` under **Sitemaps**.
2. **Google Business Profile:** create one at [google.com/business](https://www.google.com/business). Choose **I deliver goods and services to my customers**, hide the address, and set the service areas to Barnsley, Sheffield, Rotherham, Doncaster and South Yorkshire. This is the biggest single boost for local searches.
3. **Bing Webmaster Tools:** you can import the site straight from Search Console.
4. **Testimonials:** ask early clients to leave Google reviews as well as testimonials for the site.
5. **Check in monthly:** Search Console's **Performance** report shows which searches bring visitors, which helps decide what to write about next.

## Free plan limits

Netlify's free plan is plenty for a site like this. If it ever reaches a limit (for example on form submissions), Netlify emails a warning first. Check current limits at [netlify.com/pricing](https://www.netlify.com/pricing/).
