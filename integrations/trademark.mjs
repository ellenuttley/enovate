// Brand rule: "Enovate Many Minds" carries ™ after its first use on each page, and only there.
// Components can't see each other, so this runs once on the built HTML: it removes every ™
// after the name, then adds one back to the first mention in the page content. The header,
// footer and breadcrumb are left plain.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const NAME = 'Enovate Many Minds';

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(path);
    else if (entry.name.endsWith('.html')) yield path;
  }
}

export function markFirstUse(html) {
  let out = html.replace(new RegExp(`${NAME}((?:</(?:span|strong|em|b|a)>)*)™`, 'g'), `${NAME}$1`);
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
    const at = match[1].indexOf(NAME);
    if (at < 0) continue;
    // Put ™ after a closing </span>, so an underlined name keeps ™ outside the underline.
    let pos = start + match.index + 1 + at + NAME.length;
    const closing = out.slice(pos).match(/^(?:<\/span>)*/)[0];
    pos += closing.length;
    return out.slice(0, pos) + '™' + out.slice(pos);
  }
  return out;
}

export default function trademark() {
  return {
    name: 'enovate-many-minds-trademark',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        for await (const file of htmlFiles(fileURLToPath(dir))) {
          const html = await readFile(file, 'utf8');
          const next = markFirstUse(html);
          if (next !== html) await writeFile(file, next);
        }
      },
    },
  };
}
