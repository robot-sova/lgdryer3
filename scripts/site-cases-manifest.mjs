#!/usr/bin/env node
// Runs after `astro build` (see "build" in package.json). Finds every card of the
// "Recent jobs" block in dist/**/*.html by its data-case-id and writes dist/site-cases.json:
// which card is shown on which page. Fixar's Social media tab reads
// https://washeranddryer.repair/site-cases.json.
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const cases = JSON.parse(readFileSync('src/data/site-cases.json', 'utf8'));

function walk(dir, out = []) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (n.endsWith('.html')) out.push(p);
  }
  return out;
}

const decode = (s) => s
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/\s+/g, ' ').trim();

const pagesById = new Map();
for (const file of walk(DIST)) {
  const html = readFileSync(file, 'utf8');
  const ids = [...new Set([...html.matchAll(/data-case-id="([0-9a-fA-F]+)"/g)].map((m) => m[1]))];
  if (!ids.length) continue;
  let path = '/' + relative(DIST, file).split(/[\\/]/).join('/');
  path = path.replace(/index\.html$/, '');
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '');
  for (const id of ids) {
    if (!pagesById.has(id)) pagesById.set(id, []);
    pagesById.get(id).push({ path, title });
  }
}

const items = (Array.isArray(cases) ? cases : []).map((c) => ({
  id: c.id,
  published: c.published,
  title: [c.brand, c.equipment].filter(Boolean).join(' '),
  area: c.city || null,
  outcome: c.outcome,
  pages: (pagesById.get(c.id) || []).sort((a, b) => a.path.localeCompare(b.path)),
}));

writeFileSync(join(DIST, 'site-cases.json'), JSON.stringify({
  site: 'washeranddryer.repair',
  generated_at: new Date().toISOString(),
  items,
}, null, 2) + '\n');

const shown = items.filter((i) => i.pages.length).length;
console.log(`[site-cases] manifest: ${items.length} cards, ${shown} on pages, ${[...pagesById.values()].reduce((s, p) => s + p.length, 0)} placements`);
