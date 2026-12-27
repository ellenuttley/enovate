// Brand rule: a trademarked area name (ticked "Show ™ after the name" in the admin panel,
// which today is Enovate Many Minds) carries ™ after its first use on each page, and only there.
// Components can't see each other, so this runs once on the built HTML: for every area name
// it removes each ™ after the name, then, for the ticked ones, adds one back to the first
// mention in the page content. The header, footer and breadcrumb are left plain.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(path);
    else if (entry.name.endsWith('.html')) yield path;
  }
}

// The name as Astro writes it into HTML, then made safe to use in a regular expression.
const toHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const toPattern = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Removes every ™ after `name`. */
export function stripMarks(html, name) {
  const n = toHtml(name);
  return html.replace(new RegExp(`${toPattern(n)}((?:</(?:span|strong|em|b|a)>)*)™`, 'g'), `${n}$1`);
}

/** Removes every ™ after `name`, then adds one after its first mention in the page content. */
export function markFirstUse(html, name) {
  const n = toHtml(name);
  const out = stripMarks(html, name);
  const start = out.indexOf('<main');
  const end = out.indexOf('</main>');
  if (start < 0 || end < 0) return out;

  // Search only the visible text inside <main>, skipping the breadcrumb.
  const main = out.slice(start, end).replace(
    /<nav class="breadcrumbs"[\s\S]*?<\/nav>/,
    (m) => ' '.repeat(m.length),
  );
  const text = />([^<]*)</g;
  let match;
  while ((match = text.exec(main))) {
    const at = match[1].indexOf(n);
    if (at < 0) continue;
    // Put ™ after a closing </span>, so an underlined name keeps ™ outside the underline.
    let pos = start + match.index + 1 + at + n.length;
    const closing = out.slice(pos).match(/^(?:<\/span>)*/)[0];
    pos += closing.length;
    return out.slice(0, pos) + '™' + out.slice(pos);
  }
  return out;
}

export default function trademark() {
  let root;
  return {
    name: 'enovate-area-trademark',
    hooks: {
      'astro:config:done': ({ config }) => {
        root = config.root;
      },
      'astro:build:done': async ({ dir }) => {
        // Read the area names and ™ settings as saved in the admin panel.
        const { areas } = JSON.parse(await readFile(new URL('src/data/areas.json', root), 'utf8'));
        for await (const file of htmlFiles(fileURLToPath(dir))) {
          const html = await readFile(file, 'utf8');
          let next = html;
          for (const area of areas) {
            next = area.trademark ? markFirstUse(next, area.name) : stripMarks(next, area.name);
          }
          if (next !== html) await writeFile(file, next);
        }
      },
    },
  };
}
