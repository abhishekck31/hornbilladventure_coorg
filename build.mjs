// Builds the site into dist/. No packages needed: node build.mjs
//   SITE_URL=https://example.com node build.mjs   sets the address used for search engines
//   node build.mjs --relative                      makes a copy that also works from a sub-folder
//   SITE_URL=https://name.github.io/repo node build.mjs --pages
//                                                  makes the GitHub Pages copy: links carry the sub-folder, search engines are told to skip it
import { readFile, writeFile, mkdir, readdir, rm, cp } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { shell } from './src/layout.mjs';
import { pages as makePages } from './src/pages.mjs';
import { GAMES, PLACES, UPDATED } from './src/data.mjs';

const root = dirname(fileURLToPath(import.meta.url)), relative = process.argv.includes('--relative'), forPages = process.argv.includes('--pages');
const outName = relative ? 'dist-preview' : forPages ? 'dist-pages' : 'dist', out = join(root, outName);
const cfg = JSON.parse(await readFile(join(root, 'site.config.json'), 'utf8'));
const base = (process.env.SITE_URL || cfg.url || '').replace(/\/+$/, '');
if (forPages && !base) throw new Error('The GitHub Pages copy needs its address: SITE_URL=https://name.github.io/repo node build.mjs --pages');
const folder = forPages ? new URL(base).pathname.replace(/\/+$/, '') : ''; // '' when the site has an address of its own
if (!/^\d{11,15}$/.test(cfg.whatsapp)) throw new Error('site.config.json: whatsapp must be digits with the country code, e.g. 919876543210');

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(join(root, 'public'), out, { recursive: true });

const hash = (s) => createHash('sha256').update(s).digest('hex').slice(0, 10);
const data = `window.PARK=${JSON.stringify({ home: base, wa: cfg.whatsapp, games: GAMES.map((g) => ({ id: g.id, name: g.name, ...cfg.prices[g.id] })), places: PLACES })};\n`;
const css = await readFile(join(root, 'src/assets/style.css'), 'utf8');
const film = await readFile(join(root, 'src/assets/film.js'), 'utf8');
const app = data + (await readFile(join(root, 'src/assets/app.js'), 'utf8'));
const assets = { css: `assets/style.${hash(css)}.css`, film: `assets/film.${hash(film)}.js`, app: `assets/app.${hash(app)}.js` };
// even frames always exist; odd ones only as far as the picture is in full view, and the player draws the steps in between
assets.odd = {};
for (const shape of ['l', 'p']) assets.odd[shape] = Math.max(0, ...(await readdir(join(root, 'public/ride', shape))).map((f) => parseInt(f, 10)).filter((n) => n % 2));
await mkdir(join(out, 'assets'), { recursive: true });
await writeFile(join(out, assets.css), relative ? css.replace(/url\(\//g, 'url(../') : css.replace(/url\(\//g, `url(${folder}/`));
await writeFile(join(out, assets.film), film);
await writeFile(join(out, assets.app), app);

const pages = makePages(cfg);
for (const p of pages) {
  let html = shell(cfg, forPages ? { ...p, noindex: true } : p, assets, base, pages).replace(/^\s*\n/gm, '');
  const file = p.path.endsWith('.html') ? p.path.slice(1) : p.path.slice(1) + 'index.html';
  if (relative) {
    const up = '../'.repeat(file.split('/').length - 1) || './';
    html = html.replace(/(href|src|srcset)="\/(?!\/)([^"]*)"/g, (_, a, rest) => {
      const [path, tail = ''] = rest.split(/(?=[?#])/), extra = rest.slice(path.length);
      return `${a}="${up}${path === '' || path.endsWith('/') ? path + 'index.html' : path}${extra}"`;
    }).replace('<html ', `<html data-root="${up}" `);
  }
  if (folder) html = html.replace(/(href|src|srcset)="\/(?!\/)/g, `$1="${folder}/`).replace('<html ', `<html data-root="${folder}/" `);
  await mkdir(dirname(join(out, file)), { recursive: true });
  await writeFile(join(out, file), html);
}

if (!relative && !forPages) {
  const live = pages.filter((p) => !p.noindex);
  if (base) {
    await writeFile(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${live.map((p) => `<url><loc>${base}${p.path}</loc><lastmod>${p.updated || UPDATED}</lastmod>${(p.alternates || []).map(([l, h]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${base}${h}"/>`).join('')}</url>`).join('\n')}\n</urlset>\n`);
  }
  await writeFile(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n${base ? `\nSitemap: ${base}/sitemap.xml\n` : ''}`);
  await writeFile(join(out, '_headers'), `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Strict-Transport-Security: max-age=31536000
/assets/*
  Cache-Control: public, max-age=31536000, immutable
/ride/*
  Cache-Control: public, max-age=2592000
/img/*
  Cache-Control: public, max-age=604800
/fonts/*
  Cache-Control: public, max-age=31536000, immutable
`);
}
await writeFile(join(out, 'site.webmanifest'), JSON.stringify({ name: 'Hornbill Adventure Coorg', short_name: 'Hornbill Adventure Coorg', start_url: './', display: 'browser', background_color: '#dfe6e0', theme_color: '#123a2b', icons: [{ src: './favicon.png', sizes: '192x192', type: 'image/png' }, { src: './icon-512.png', sizes: '512x512', type: 'image/png' }] }));
console.log(`${pages.length} pages written to ${outName}/${base ? ' for ' + base : '. No site address set yet: canonical links and the sitemap are left out. Set "url" in site.config.json.'}`);
