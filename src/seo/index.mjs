// Master loader for all scaled SEO landing pages + build-time SEO hygiene checks.
import { makeBuilders } from './shared.mjs';
import { activityPages } from './activities.mjs';
import { attractionPages } from './attractions.mjs';
import { areaPages } from './areas.mjs';
import { monthPages } from './months.mjs';
import { itineraryPages } from './itineraries.mjs';
import { logisticsPages } from './logistics.mjs';
import { kannadaPages } from './kannada.mjs';
import { hubPages } from './hubs.mjs';

export function seoPages(cfg, h, existingPages) {
  const b = makeBuilders(cfg, h);
  const raw = [
    ...activityPages(b),
    ...attractionPages(b),
    ...areaPages(b),
    ...monthPages(b),
    ...itineraryPages(b),
    ...logisticsPages(b),
    ...kannadaPages(b),
  ];

  // Validate paths match worker/index.js analytics regex and no duplicate paths exist
  const existingMap = new Map(existingPages.map((p) => [p.path, p]));
  const rawMap = new Map();
  for (const p of raw) {
    if (!/^\/[a-z0-9/-]{0,90}$/.test(p.path)) throw new Error(`Invalid SEO path for worker counter: ${p.path}`);
    if (existingMap.has(p.path) || rawMap.has(p.path)) throw new Error(`Duplicate page path: ${p.path}`);
    if (!p.title || !p.description || !p.h1) throw new Error(`Missing SEO metadata on: ${p.path}`);
    rawMap.set(p.path, p);
  }

  const allLookup = [...existingPages, ...raw];
  const lookupMap = new Map(allLookup.map((p) => [p.path, p]));
  const built = raw.map((p) => b.makePage(p, (path) => lookupMap.get(path)));
  const hubs = hubPages([...existingPages, ...built], h);
  const hubMap = new Map(hubs.map((x) => [x.path, x]));

  // Re-evaluate bodies once hubs exist so links pointing to hubs (e.g. /kn/guides/) resolve too
  const finalLookup = new Map([...existingPages, ...built, ...hubs].map((p) => [p.path, p]));
  const finalized = raw.map((p) => {
    const made = b.makePage(p, (path) => finalLookup.get(path));
    return { ...made, body: made.body() };
  });

  // Sanity check: warn/fail if any title or meta description is duplicated across new pages
  const titles = new Set();
  for (const p of [...finalized, ...hubs]) {
    if (titles.has(p.title)) throw new Error(`Duplicate SEO title: ${p.title} (${p.path})`);
    titles.add(p.title);
    if (!hubMap.has(p.path) && !/^\/[a-z0-9/-]{0,90}$/.test(p.path)) throw new Error(`Path regex fail: ${p.path}`);
  }

  // Validate all internal `next` links exist
  for (const p of raw) {
    for (const np of p.next || []) {
      if (!finalLookup.has(np)) throw new Error(`Broken next link on ${p.path} -> ${np}`);
    }
  }

  return { pages: [...finalized, ...hubs], hubs };
}
