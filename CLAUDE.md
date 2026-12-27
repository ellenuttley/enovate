# Working on the Enovate website

Read `README.md` first: it covers the stack, where things live, the design system and the house rules.

## Who you're working for

The site belongs to Emily, who runs Enovate. She isn't a developer.

- Talk to her in plain English. Say what you changed and what she'll see, not how the code works.
- Lead with the answer or the one thing she needs to do. Keep replies short, with numbered steps when she has to act.
- If she can make the change herself in the editor at `/admin/`, tell her where (for example "Pages → Home page → Hero"), then offer to do it as a code change if she'd rather.
- Ellen built the site and can help as a GitHub collaborator.

## How to make a change

1. Work on a new branch, never straight on `main`. `main` is the live site.
2. Make the change. Use the spacing, colour and type tokens. Don't add one-off sizes or colours.
3. Run `npm run check`. Fix anything it reports.
4. Look at every page you touched at 390 px (phone) and 1440 px (desktop) wide, and at 320 px if text is long. Check nothing runs under the corner shapes, nothing scrolls sideways, and the spacing matches the sections around it.
5. Open a pull request with a plain-English summary. Netlify posts a deploy preview link on it: give Emily that link so she can look before it goes live.
6. Only merge when Emily says it looks right.

## Rules that are easy to break

- No prices or currency anywhere, even in examples, alt text or structured data.
- "Enovate Many Minds" in full, every time. The ™ is added automatically.
- Don't rewrite Emily's approved wording in `src/data/` unless she asks. If a design change needs shorter text, ask her.
- No new cookies, trackers, embeds or third-party scripts without updating `src/pages/cookie-policy.astro` and checking whether visitors now need a consent banner.
- Anything the editor should be able to change needs a field in `public/admin/config.yml`, and the JSON in `src/data/` must keep matching it.
- Never change DNS, email (MX) records, Netlify form notifications or account settings yourself. Give Emily the steps instead.
