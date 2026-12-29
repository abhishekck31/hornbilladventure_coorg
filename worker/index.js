// Counts page visits and button taps for the park, without cookies and without anything about the visitor.
// What is kept: the day, the page, the kind of tap and the kind of site the visit came from, with a number beside them.
// Everything else on the site is served straight from dist/; only /count and /numbers/ reach this file (see wrangler.jsonc).
import { DurableObject } from 'cloudflare:workers';

const KINDS = ['view', 'whatsapp', 'call', 'map', 'instagram'];
const SOURCES = [['google', /(^|\.)google\./], ['bing', /(^|\.)bing\.com$/], ['duckduckgo', /(^|\.)duckduckgo\.com$/], ['ai chat', /(^|\.)(chatgpt|openai|perplexity|claude|gemini)\./], ['instagram', /(^|\.)instagram\.com$/], ['facebook', /(^|\.)(facebook|fb)\.com$/], ['whatsapp', /(^|\.)(whatsapp\.com|wa\.me)$/], ['youtube', /(^|\.)(youtube\.com|youtu\.be)$/]];
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|facebookexternalhit/i;
const PRIVATE = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow', 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'no-referrer', 'Strict-Transport-Security': 'max-age=31536000', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'" };
const DAYS = 28, KEPT = 400, TRIES = 10;

const dayInIndia = (back = 0) => new Date(Date.now() + 198e5 - back * 864e5).toISOString().slice(0, 10);

export class Counter extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS hits (day TEXT, page TEXT, kind TEXT, source TEXT, n INTEGER NOT NULL, PRIMARY KEY (day, page, kind, source)) WITHOUT ROWID');
    this.sql.exec('CREATE TABLE IF NOT EXISTS wrong (at INTEGER NOT NULL)');
  }

  add(page, kind, source) {
    const day = dayInIndia();
    this.sql.exec('INSERT INTO hits VALUES (?, ?, ?, ?, 1) ON CONFLICT DO UPDATE SET n = n + 1', day, page, kind, source);
    if (day !== this.cleaned) { this.sql.exec('DELETE FROM hits WHERE day < ?', dayInIndia(KEPT)); this.cleaned = day; }
  }

  // ten wrong codes in an hour and the page stops listening for the rest of it
  mayTry() { this.sql.exec('DELETE FROM wrong WHERE at < ?', Date.now() - 36e5); return this.sql.exec('SELECT COUNT(*) n FROM wrong').one().n < TRIES; }
  wrongCode() { this.sql.exec('INSERT INTO wrong VALUES (?)', Date.now()); }

  report() {
    const since = dayInIndia(DAYS - 1), all = (q) => this.sql.exec(q, since).toArray();
    return {
      days: all("SELECT day, SUM(CASE WHEN kind = 'view' AND source <> 'this site' THEN n ELSE 0 END) visits, SUM(CASE WHEN kind = 'view' THEN n ELSE 0 END) views, SUM(CASE WHEN kind = 'whatsapp' THEN n ELSE 0 END) whatsapp, SUM(CASE WHEN kind = 'call' THEN n ELSE 0 END) calls, SUM(CASE WHEN kind = 'map' THEN n ELSE 0 END) maps FROM hits WHERE day >= ? GROUP BY day ORDER BY day DESC"),
      pages: all("SELECT page, SUM(CASE WHEN kind = 'view' THEN n ELSE 0 END) views, SUM(CASE WHEN kind = 'whatsapp' THEN n ELSE 0 END) whatsapp, SUM(CASE WHEN kind = 'call' THEN n ELSE 0 END) calls, SUM(CASE WHEN kind = 'map' THEN n ELSE 0 END) maps FROM hits WHERE day >= ? GROUP BY page ORDER BY views DESC, page"),
      sources: all("SELECT source, SUM(n) visits FROM hits WHERE day >= ? AND kind = 'view' AND source <> 'this site' GROUP BY source ORDER BY visits DESC"),
    };
  }
}

const counter = (env) => env.COUNTER.get(env.COUNTER.idFromName('park'));

function sourceOf(ref, host) {
  if (!ref) return 'direct';
  let from; try { from = new URL(ref).hostname; } catch { return 'other site'; }
  if (from.replace(/^www\./, '') === host.replace(/^www\./, '')) return 'this site';
  return SOURCES.find(([, re]) => re.test(from))?.[0] || 'other site';
}

async function count(request, env, url) {
  const done = new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
  if (request.method !== 'POST') return new Response('Not here', { status: 405, headers: { Allow: 'POST' } });
  if (request.headers.get('Origin') !== url.origin || BOT.test(request.headers.get('User-Agent') || 'bot') || Number(request.headers.get('Content-Length')) > 1000) return done;
  let hit; try { hit = JSON.parse((await request.text()).slice(0, 1000)); } catch { return done; }
  const page = String(hit?.page ?? ''), kind = String(hit?.kind ?? '');
  if (!KINDS.includes(kind) || !/^\/[a-z0-9/-]{0,90}$/.test(page)) return done;
  // only pages that exist, so nobody can fill the table with made-up ones
  if ((await env.ASSETS.fetch(new Request(url.origin + page, { method: 'HEAD' }))).status !== 200) return done;
  await counter(env).add(page, kind, kind === 'view' ? sourceOf(String(hit.from || ''), url.hostname) : '');
  return done;
}

async function same(a, b) {
  const bytes = (s) => crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  const [x, y] = await Promise.all([bytes(a), bytes(b)]);
  return crypto.subtle.timingSafeEqual(x, y);
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const table = (head, rows) => `<div class="wide"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${head.length}">Nothing yet</td></tr>`}</tbody></table></div>`;
const frame = (inner) => `<!DOCTYPE html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Numbers | Hornbill Adventure Coorg</title><style>
body{font:18px/1.45 system-ui,sans-serif;margin:0;background:#f4f1e6;color:#123a2b}main{max-width:860px;margin:0 auto;padding:32px 20px 64px}h1{font-size:34px;line-height:1.1;margin:0 0 8px}h2{font-size:22px;margin:36px 0 8px}
.sum{display:flex;flex-wrap:wrap;gap:12px 36px;margin:24px 0}.sum b{display:block;font-size:40px;line-height:1}.wide{overflow-x:auto}table{width:100%;border-collapse:collapse}th,td{text-align:right;padding:8px 0 8px 16px;border-bottom:1px solid #123a2b33;font-variant-numeric:tabular-nums}th:first-child,td:first-child{text-align:left;padding-left:0}
input,button{font:inherit;padding:12px 14px;border:2px solid #123a2b;border-radius:4px}button{background:#f7b81c;font-weight:700;cursor:pointer}form{display:flex;flex-wrap:wrap;gap:12px;align-items:end;margin-top:20px}label{display:grid;gap:6px}</style></head><body><main>${inner}</main></body></html>`;
const page = (inner, status = 200) => new Response(frame(inner), { status, headers: PRIVATE });
const askCode = (note = '') => `<h1>Visits and taps</h1><p>${note || 'Only for the park. Type the code to see the numbers.'}</p><form method="post"><label>Code<input type="password" name="code" autocomplete="current-password" required maxlength="200"></label><button>Show the numbers</button></form>`;

async function numbers(request, env, url) {
  if (!env.STATS_CODE) return page('<h1>Visits and taps</h1><p>Counting has started. To open the numbers, add a secret named STATS_CODE to this Worker in Cloudflare.</p>');
  if (request.method === 'GET' || request.method === 'HEAD') return page(askCode());
  if (request.method !== 'POST' || request.headers.get('Origin') !== url.origin) return page(askCode(), 400);
  const box = counter(env);
  if (!(await box.mayTry())) return page(askCode('Too many wrong codes. Try again in an hour.'), 429);
  let code; try { code = String((await request.formData()).get('code') || ''); } catch { return page(askCode(), 400); }
  if (!(await same(code, env.STATS_CODE))) { await box.wrongCode(); return page(askCode('That code is not right. Try again.'), 403); }
  const r = await box.report(), sum = (k) => r.days.reduce((n, d) => n + d[k], 0);
  return page(`<h1>The last ${DAYS} days</h1><p>A visit is someone arriving from outside the site. A view is any page they open.</p>
<div class="sum">${[['visits', 'visits'], ['views', 'page views'], ['whatsapp', 'WhatsApp taps'], ['calls', 'call taps'], ['maps', 'map taps']].map(([k, n]) => `<div><b>${sum(k)}</b>${n}</div>`).join('')}</div>
<h2>Where visits come from</h2>${table(['From', 'Visits'], r.sources.map((x) => [x.source, x.visits]))}
<h2>By page</h2>${table(['Page', 'Views', 'WhatsApp', 'Call', 'Map'], r.pages.map((x) => [x.page, x.views, x.whatsapp, x.calls, x.maps]))}
<h2>By day</h2>${table(['Day', 'Visits', 'Views', 'WhatsApp', 'Call', 'Map'], r.days.map((x) => [x.day, x.visits, x.views, x.whatsapp, x.calls, x.maps]))}`);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    try {
      if (url.pathname === '/count') return await count(request, env, url);
      if (url.pathname === '/numbers' || url.pathname === '/numbers/') return await numbers(request, env, url);
    } catch (e) {
      console.error(e); // the free plan's daily limit ends up here too: the site itself never notices
      return url.pathname === '/count' ? new Response(null, { status: 204 }) : page('<h1>Visits and taps</h1><p>The numbers could not be read just now. Try again later.</p>', 503);
    }
    return env.ASSETS.fetch(request);
  },
};
