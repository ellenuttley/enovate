// House-rule checks on the built site. Run with `npm run check` (it builds first).
// Fails with a list of problems; prints "All checks passed" otherwise.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const pages = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith('.html')) pages.push(p);
  }
};
walk(dist);

// Visible text only: drop scripts, styles and tags
const textOf = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ');

const rules = [
  // Brand v1.9: the site never shows prices or figures for what anything costs
  [/£|\bGBP\b|€|\$\s?\d/, 'shows a price or currency sign (the site must show no prices)'],
  [/—/, 'uses an em dash (use a comma, colon or full stop instead)'],
  [/enovateadvisory\.co\.uk/i, 'mentions the old enovateadvisory.co.uk domain'],
  [/(?<!Enovate )Many Minds/, 'says "Many Minds" without "Enovate" in front'],
  [/\bTODO\b/, 'shows a TODO marker (fill in Business details in the admin panel)'],
];

const problems = [];
let checked = 0;
for (const file of pages) {
  const rel = relative(dist, file);
  if (rel.startsWith('admin')) continue;
  checked++;
  const html = readFileSync(file, 'utf8');
  const text = textOf(html);
  for (const [re, why] of rules) {
    const m = text.match(re);
    if (m) {
      const at = text.indexOf(m[0]);
      problems.push(`${rel}: ${why}\n    "…${text.slice(Math.max(0, at - 50), at + 50).trim()}…"`);
    }
  }
  const h1s = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1s !== 1) problems.push(`${rel}: has ${h1s} main headings (h1); every page needs exactly one`);
  if (!/<title>[^<]+<\/title>/.test(html)) problems.push(`${rel}: has no <title>`);
  if (!/<meta name="description" content="[^"]+"/.test(html)) problems.push(`${rel}: has no meta description`);
}

if (problems.length) {
  console.error(`${problems.length} problem(s) found:\n\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`All checks passed (${checked} pages).`);
