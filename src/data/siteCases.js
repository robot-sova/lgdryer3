// Real repair cards for the "Recent jobs" block (owner decision 2026-12-12). Data:
// src/data/site-cases.json, refreshed nightly by scripts/fetch-site-cases.mjs
// (.github/workflows/site-cases.yml) from Fixar CRM: old jobs from the photo library (HCP and
// Fixar folders) and closed Fixar jobs, every card written once from the job's own records.
// Never edit the JSON by hand — the next run overwrites it.
//
// Placement lives HERE, in one place (the block is rendered once, from Layout.astro):
//   - homepage, /service-area/: newest
//   - /areas/lg-dryer-repair-<city>/: jobs in that city, dryers first
//   - /washer-repair|/dryer-repair/<county>/<city>/: jobs in that city, that appliance first
//   - /washer-repair|/dryer-repair/<county>/: jobs in the county's cities, that appliance first
//   - /<brand>-washer|dryer-repair/ and -error-codes/: that brand and appliance
//   - LG guides (price list, repairs, symptoms, washer error codes): same appliance AND the page's
//     own topic (a roller page shows roller jobs, a UE page shows UE jobs); no topic match — no block
// A card is never filed under a city it was not in, and never under a brand it was not.
//
// Noindex (src/data/noindex.json, 2026-11-28): a listed page goes back into the index once it shows
// at least LIFT_AT real jobs — `liftsNoindex`, read by Layout.astro AND astro.config.mjs (sitemap),
// so the robots tag and the sitemap cannot disagree.
import cases from './site-cases.json';
import { COUNTIES } from './counties';

const ALL = Array.isArray(cases) ? cases : [];

export const LIFT_AT = 2;

export const slug = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/&/g, ' ')
  .replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-');

const textOf = (c) => `${c.equipment} ${c.symptom} ${c.finding} ${c.work}`.toLowerCase();

/** 'washer' | 'dryer' | 'combo' | null — from the equipment line the card was written with. */
export function applianceOf(c) {
  const e = String(c.equipment || '').toLowerCase();
  const w = /wash/.test(e);
  const d = /dryer/.test(e);
  if (w && d) return 'combo';
  if (d) return 'dryer';
  if (w) return 'washer';
  return null;
}

const isA = (c, a) => { const x = applianceOf(c); return x === a || x === 'combo'; };
const applianceFirst = (list, a) => [...list.filter((c) => isA(c, a)), ...list.filter((c) => !isA(c, a))];

// LG guide topics: page slug (without lg-dryer-/lg-washer- and -replacement/-cost) -> what a job
// about it says. Only the job's own words count (symptom, finding, work).
const TOPICS = {
  'belt': /\bbelt\b/,
  'door-lock': /door (lock|latch|switch)|lid (lock|switch)/,
  'drum-bearing': /bearing/,
  'drum-roller': /roller/,
  'drum': /\bdrum\b(?! (roller|bearing|belt|light|glide|slide|seal|felt|support))/,
  'gas-valve': /gas valve|valve coil|solenoid coil/,
  'heating-element': /heating element|heater element|\belement\b/,
  'idler-pulley': /idler|pulley/,
  'igniter': /ignit(e|o)r/,
  'motor': /\bmotor\b/,
  'thermal-fuse': /thermal fuse|\bfuse\b/,
  'not-drying': /not drying|won'?t dry|takes? (too )?long|damp|still wet/,
  'not-heating': /not heating|no heat|won'?t heat|cold air/,
  'making-noise': /nois|squeal|squeak|thump|grind|rattl|bang/,
  'not-spinning': /not spinning|won'?t spin|drum (does not|doesn'?t|won'?t) (turn|spin|rotate)|not (turning|tumbling)/,
  'not-starting': /not starting|won'?t start|does not start|doesn'?t start|no power|dead/,
  'door-wont-close': /door (won'?t|does not|doesn'?t) (close|latch|lock)/,
  'overheating': /overheat|too hot|burning smell|scorch/,
  'flow-sense': /flow sense|vent|lint|d80|d90|d95/,
  'control-board': /control board|main board|\bpcb\b|control panel/,
  'door-seal': /door seal|door boot|gasket|\bboot\b/,
  'door-boot-seal': /door seal|door boot|gasket|\bboot\b/,
  'drain-pump': /drain pump|not draining|won'?t drain|\bpump\b/,
  'lid-switch': /lid (switch|lock)/,
  'shock-absorber': /shock|absorber|damper|suspension/,
  'not-draining': /not draining|won'?t drain|drain pump|standing water/,
  'not-filling': /not filling|won'?t fill|inlet valve|water valve/,
  'leaking': /leak/,
  'shaking': /shak|vibrat|walking|off balance|unbalanced/,
};

// Part pages (price list, repairs): the part has to be what the technician FOUND or what was
// REPLACED — "checked the belt" on a roller job does not make it a belt job.
const SYMPTOM_TOPICS = new Set(['not-drying', 'not-heating', 'making-noise', 'not-spinning', 'not-starting',
  'door-wont-close', 'overheating', 'flow-sense', 'not-draining', 'not-filling', 'leaking', 'shaking']);
// Clauses, not sentences: "Replaced the rollers and checked the belt" is two actions.
const sentences = (t) => String(t || '').split(/[.;!?,]\s*|\s+and\s+|\s+then\s+/);
function partMatch(c, re) {
  if (re.test(String(c.finding || '').toLowerCase())) return true;
  return sentences(c.work).some((x) => /replac|install|new /i.test(x) && re.test(x.toLowerCase()));
}

const GUIDE_RE = /^\/(?:washer\/)?(?:price-list|repairs|symptoms|error-codes)\/(lg-(?:dryer|washer)-[a-z0-9-]+)\/$/;

function guideCases(path) {
  const m = path.match(GUIDE_RE);
  if (!m) return null;
  const a = /^\/washer\//.test(path) || /^lg-washer-/.test(m[1]) ? 'washer' : 'dryer';
  const rest = m[1].replace(/^lg-(?:dryer|washer)-/, '');
  const code = rest.match(/^([a-z]{2})-error$/);
  let match;
  if (code) {
    const re = new RegExp(`\\b${code[1].toUpperCase()}\\b`);
    match = (c) => re.test(`${c.symptom} ${c.finding} ${c.work}`);
  } else {
    const topic = rest.replace(/-(replacement-cost|replacement|cost)$/, '');
    const re = TOPICS[topic];
    if (!re) return [];
    match = SYMPTOM_TOPICS.has(topic)
      ? (c) => re.test(`${c.symptom} ${c.finding}`.toLowerCase())
      : (c) => partMatch(c, re);
  }
  const hits = ALL.filter((c) => isA(c, a) && match(c));
  // LG first: these are LG guides; other brands with the same fault follow.
  return [...hits.filter((c) => slug(c.brand) === 'lg'), ...hits.filter((c) => slug(c.brand) !== 'lg')].slice(0, 3);
}

const COUNTY_CITIES = new Map(COUNTIES.map((c) => [c.slug, new Set(c.cities.map((x) => slug(x.label)))]));

/** @param {string} path site path */
export function casesForPath(path) {
  const p = (path || '/').replace(/\/?$/, '/');
  if (p === '/') return ALL.slice(0, 3);
  if (p === '/service-area/') return ALL.slice(0, 4);

  let m = p.match(/^\/areas\/lg-dryer-repair-([a-z-]+)\/$/);
  if (m) return applianceFirst(ALL.filter((c) => c.city && slug(c.city) === m[1]), 'dryer').slice(0, 4);

  m = p.match(/^\/(washer|dryer)-repair\/([a-z-]+)\/([a-z-]+)\/$/);
  if (m) return applianceFirst(ALL.filter((c) => c.city && slug(c.city) === m[3]), m[1]).slice(0, 4);

  m = p.match(/^\/(washer|dryer)-repair\/([a-z-]+)\/$/);
  if (m) {
    const cities = COUNTY_CITIES.get(m[2]);
    if (!cities) return [];
    return applianceFirst(ALL.filter((c) => c.city && cities.has(slug(c.city))), m[1]).slice(0, 4);
  }

  m = p.match(/^\/([a-z-]+?)-(washer|dryer)-(?:repair|error-codes)\/$/);
  if (m) return ALL.filter((c) => slug(c.brand) === m[1] && isA(c, m[2])).slice(0, 4);

  return guideCases(p) ?? [];
}

/** A page from noindex.json comes back into the index once it shows enough real jobs. */
export function liftsNoindex(path) {
  return casesForPath(path).length >= LIFT_AT;
}

/** Block heading: area pages speak of the area, the rest of the job type. */
export function headingForPath(path) {
  const p = (path || '/').replace(/\/?$/, '/');
  if (p === '/' || p === '/service-area/') return 'Recent washer and dryer jobs';
  if (/^\/areas\//.test(p) || /^\/(washer|dryer)-repair\/[a-z-]+\//.test(p)) return 'Recent jobs in this area';
  return 'Recent jobs like this';
}

export function caseTitle(c) {
  return [c.brand, c.equipment].filter(Boolean).join(' ');
}
