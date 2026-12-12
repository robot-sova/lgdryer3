// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, existsSync } from 'node:fs';
import { liftsNoindex } from './src/data/siteCases.js';

// <lastmod> per page from src/data/lastmod.json — written by scripts/gen-lastmod.mjs from the
// built page's visible content, so a date moves only when the page really changed.
const LASTMOD_FILE = new URL('./src/data/lastmod.json', import.meta.url);
/** @type {Record<string, { lastmod: string }>} */
const lastmod = existsSync(LASTMOD_FILE) ? JSON.parse(readFileSync(LASTMOD_FILE, 'utf8')) : {};

// Pages marked noindex in Layout.astro stay out of the sitemap too (src/data/noindex.json).
/** @type {Set<string>} */
const noindex = new Set(JSON.parse(readFileSync(new URL('./src/data/noindex.json', import.meta.url), 'utf8')).paths);

export default defineConfig({
  site: 'https://washeranddryer.repair',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // A listed page with real jobs on it is back in — same rule as Layout.astro (src/data/siteCases.js).
      filter: (page) => { const p = new URL(page).pathname; return !noindex.has(p) || liftsNoindex(p); },
      serialize(item) {
        const entry = lastmod[new URL(item.url).pathname];
        if (entry) item.lastmod = entry.lastmod;
        return item;
      },
    }),
  ],
});
