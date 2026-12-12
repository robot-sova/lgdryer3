#!/usr/bin/env node
// Pulls real repair cards for the "Recent jobs" block from Fixar CRM and stores them in
// src/data/site-cases.json + photos in public/images/jobs/. Run nightly by
// .github/workflows/site-cases.yml; safe to run by hand: `node scripts/fetch-site-cases.mjs`.
//
// Rules:
// - The feed writes at most 4 NEW cards per request, so we call it repeatedly until the
//   item count stops growing (MAX_PASSES).
// - Feed down / 404 / garbage -> keep the existing data and photos, exit 0.
// - `published` = Los Angeles date the card first appeared on this site; preserved by id.
// - A card whose text hits the banned-phrase list, a price, or the forbidden claim words is
//   logged and skipped (never shown).
// - Photos are downloaded once; photos of cards that left the feed are deleted only when the
//   feed actually answered.

import { existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const FEED = process.env.SITE_CASES_URL || 'https://my.samedayappliance.repair/api/public/site-cases/laundry';
const DATA_FILE = 'src/data/site-cases.json';
const IMG_DIR = 'public/images/jobs';
const IMG_URL = '/images/jobs';
const MAX_PASSES = 25; // 514 library jobs at 4 new cards a request: the backlog clears in about a week of nights
const PHOTOS_PER_CARD = 1; // the card shows one photo; don't commit what isn't rendered
const MAX_IMG_BYTES = 15 * 1024 * 1024;

// Generic filler phrases (the same list as ventahvac.com): a card that has one is not shown.
const BANNED_PHRASES = [
  'comprehensive solutions', 'tailored services', 'cutting-edge', 'state-of-the-art',
  'specialists in', 'specializing in', 'HOA-fluent', 'tenant-friendly', 'discreet service',
  'white-glove', 'When it comes to', "Whether you're", 'Whether you are', 'Look no further',
  'Did you know', "In today's fast-paced world", 'In conclusion', "It's worth noting",
  'It is worth noting', 'Furthermore', 'Moreover', 'Additionally', 'In summary',
  'Our team of dedicated professionals', 'We pride ourselves on', 'Trust us to',
];
const CLAIM_RE = /\b(authorized|certified|factory|best|guarantee[ds]?)\b/i;
const PRICE_RE = /\$\s?\d|\b\d+(?:\.\d{2})?\s?(?:usd|dollars?)\b/i;

const CITY_ALIASES = {
  la: 'Los Angeles', 'l.a.': 'Los Angeles', 'los angeles': 'Los Angeles',
  weho: 'West Hollywood', 'w hollywood': 'West Hollywood', 'w. hollywood': 'West Hollywood',
  sm: 'Santa Monica', 'n hollywood': 'North Hollywood', 'no hollywood': 'North Hollywood',
};
const STATE_ALIASES = { california: 'CA', calif: 'CA', 'calif.': 'CA', ca: 'CA' };

function log(...a) { console.log('[site-cases]', ...a); }

function laDate(d = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(d);
}

function titleCase(s) {
  return s.toLowerCase().replace(/(^|[\s\-'.])([a-z])/g, (_, p, c) => p + c.toUpperCase());
}

function normCity(raw) {
  if (!raw) return null;
  const s = String(raw).replace(/\s+/g, ' ').trim().replace(/,\s*(ca|california)$/i, '').trim();
  if (!s) return null;
  const alias = CITY_ALIASES[s.toLowerCase()];
  if (alias) return alias;
  if (/\d/.test(s)) return null; // a ZIP or street slipped in — don't print it
  return titleCase(s);
}

function normState(raw) {
  if (!raw) return 'CA';
  const s = String(raw).trim();
  return STATE_ALIASES[s.toLowerCase()] || s.toUpperCase().slice(0, 2);
}

function clean(s) {
  return typeof s === 'string' ? s.replace(/\s+/g, ' ').trim() : '';
}

function rejectReason(item) {
  const text = [item.brand, item.model, item.equipment, item.card?.symptom, item.card?.finding, item.card?.work]
    .filter(Boolean).join(' \n ');
  const low = text.toLowerCase();
  for (const p of BANNED_PHRASES) if (low.includes(p.toLowerCase())) return `banned phrase "${p}"`;
  const claim = text.match(CLAIM_RE);
  if (claim) return `claim word "${claim[1]}"`;
  if (PRICE_RE.test(text)) return 'price in text';
  if (!clean(item.card?.symptom) || !clean(item.card?.finding) || !clean(item.card?.work)) return 'empty card field';
  if (!/^[0-9a-f]{8,}$/i.test(String(item.id || ''))) return 'bad id';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(item.date || ''))) return 'bad date';
  return null;
}

async function fetchFeed() {
  const res = await fetch(FEED, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(300_000) }); // the feed writes up to 4 cards per request with the model
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const body = await res.json();
  if (!body || !Array.isArray(body.items)) throw new Error('no items array');
  return body.items;
}

async function pullAll() {
  let items = null;
  for (let pass = 1; pass <= MAX_PASSES; pass++) {
    const next = await fetchFeed();
    log(`pass ${pass}: ${next.length} items`);
    const grew = !items || next.length > items.length;
    items = next;
    if (!grew) break;
    if (pass < MAX_PASSES) await new Promise((r) => setTimeout(r, 1500));
  }
  return items;
}

let sharp = null;
try { sharp = (await import('sharp')).default; } catch { /* optional: store the original */ }

async function download(url, file) {
  const res = await fetch(url, { signal: AbortSignal.timeout(60_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length > MAX_IMG_BYTES) throw new Error('image too large');
  let out = buf;
  if (sharp) {
    try {
      out = await sharp(buf).rotate().resize({ width: 960, height: 960, fit: 'inside', withoutEnlargement: true })
        .jpeg({ quality: 78, mozjpeg: true }).toBuffer();
    } catch (e) { log(`resize failed for ${url}: ${e.message}; keeping original`); }
  }
  writeFileSync(file, out);
}

function readExisting() {
  try {
    const j = JSON.parse(readFileSync(DATA_FILE, 'utf8'));
    return Array.isArray(j) ? j : [];
  } catch { return []; }
}

async function main() {
  const existing = readExisting();
  const prevById = new Map(existing.map((c) => [c.id, c]));

  let feed;
  try {
    feed = await pullAll();
  } catch (e) {
    log(`feed unavailable (${e.message}); keeping ${existing.length} existing cards`);
    if (!existsSync(DATA_FILE)) writeFileSync(DATA_FILE, '[]\n');
    return;
  }

  mkdirSync(IMG_DIR, { recursive: true });
  const today = laDate();
  const out = [];
  const prefixOwner = new Map(); // photo file prefix -> card id (8-char prefixes could collide)
  const seen = new Set();
  for (const item of feed) {
    if (!item || seen.has(item.id)) continue;
    const why = rejectReason(item);
    if (why) { log(`skip ${String(item?.id).slice(0, 8)}: ${why}`); continue; }
    seen.add(item.id);
    let id8 = item.id.slice(0, 8).toLowerCase();
    if (prefixOwner.has(id8) && prefixOwner.get(id8) !== item.id) id8 = item.id.toLowerCase();
    prefixOwner.set(id8, item.id);
    const prev = prevById.get(item.id);

    const photos = [];
    const imgs = Array.isArray(item.images) ? item.images.slice(0, PHOTOS_PER_CARD) : [];
    for (let n = 0; n < imgs.length; n++) {
      const name = `${id8}-${n}.jpg`;
      const file = join(IMG_DIR, name);
      // Download once: an existing file is reused only if THIS card already owned it.
      if (!existsSync(file) || !(prev?.photos || []).includes(`${IMG_URL}/${name}`)) {
        try { await download(imgs[n], file); log(`photo ${name}`); }
        catch (e) { log(`photo ${name} failed: ${e.message}`); continue; }
      }
      photos.push(`${IMG_URL}/${name}`);
    }

    out.push({
      id: item.id,
      date: item.date,
      published: prev?.published || today,
      brand: clean(item.brand) || null,
      model: clean(item.model) || null,
      equipment: clean(item.equipment) || 'Washer',
      city: normCity(item.city),
      state: normState(item.state),
      outcome: ['repaired', 'part-ordered', 'diagnosed'].includes(item.card.outcome) ? item.card.outcome : 'diagnosed',
      symptom: clean(item.card.symptom),
      finding: clean(item.card.finding),
      work: clean(item.card.work),
      photos,
    });
  }

  out.sort((a, b) => (b.date.localeCompare(a.date)) || (b.published.localeCompare(a.published)) || a.id.localeCompare(b.id));

  // The feed answered: photos of cards that are no longer in it go.
  const keep = new Set(out.flatMap((c) => c.photos.map((p) => p.split('/').pop())));
  for (const f of readdirSync(IMG_DIR)) {
    if (/^[0-9a-f]{8,}-\d+\.jpg$/i.test(f) && !keep.has(f)) { unlinkSync(join(IMG_DIR, f)); log(`removed ${f}`); }
  }

  writeFileSync(DATA_FILE, JSON.stringify(out, null, 2) + '\n');
  log(`wrote ${out.length} cards (feed had ${feed.length})`);
}

await main();
