import { PARK, GAMES } from './data.mjs';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const rupees = (n) => '₹' + n.toLocaleString('en-IN');

export function tools(cfg) {
  const tel = 'tel:' + cfg.phone.replace(/[^+\d]/g, '');
  const wa = (text) => `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(text)}`;
  const price = (id) => cfg.prices[id] || { price: null, for: 1, includes: '' };
  const who = (id) => (price(id).for > 1 ? `for ${price(id).for} people` : 'per person');
  const cost = (id) => (price(id).price ? `${rupees(price(id).price)} ${who(id)}, ${price(id).includes}` : 'Ask us the price');
  return { tel, wa, price, who, cost };
}

const NAV = [
  ['/#prices', 'Games and prices'],
  ['/#plan', 'Plan your day'],
  ['/things-to-do-near-kushalnagar/', 'Around the park'],
  ['/coorg-guides/', 'Trip guides'],
  ['/#reach', 'Getting here'],
];

// Filled icons from Phosphor (MIT, see NOTICE.md). The words beside each one name it, so screen readers skip the drawing.
const ICONS = {
  pin: 'M128,16a88.1,88.1,0,0,0-88,88c0,75.3,80,132.17,83.41,134.55a8,8,0,0,0,9.18,0C136,236.17,216,179.3,216,104A88.1,88.1,0,0,0,128,16Zm0,56a32,32,0,1,1-32,32A32,32,0,0,1,128,72Z',
  phone: 'M231.88,175.08A56.26,56.26,0,0,1,176,224C96.6,224,32,159.4,32,80A56.26,56.26,0,0,1,80.92,24.12a16,16,0,0,1,16.62,9.52l21.12,47.15,0,.12A16,16,0,0,1,117.39,96c-.18.27-.37.52-.57.77L96,121.45c7.49,15.22,23.41,31,38.83,38.51l24.34-20.71a8.12,8.12,0,0,1,.75-.56,16,16,0,0,1,15.17-1.4l.13.06,47.11,21.11A16,16,0,0,1,231.88,175.08Z',
  whatsapp: 'M152.58,145.23l23,11.48A24,24,0,0,1,152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155ZM232,128A104,104,0,0,1,79.12,219.82L45.07,231.17a16,16,0,0,1-20.24-20.24l11.35-34.05A104,104,0,1,1,232,128Zm-40,24a8,8,0,0,0-4.42-7.16l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88A40,40,0,0,0,192,152Z',
  instagram: 'M176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24ZM128,176a48,48,0,1,1,48-48A48.05,48.05,0,0,1,128,176Zm60-96a12,12,0,1,1,12-12A12,12,0,0,1,188,80Zm-28,48a32,32,0,1,1-32-32A32,32,0,0,1,160,128Z',
  clock: 'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z',
};
const icon = (name) => `<svg class="ico" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="${ICONS[name]}"/></svg>`;

// For the minute after a deploy, a page can arrive before the style and scripts it names, and the browser may then keep the miss.
// A file from /assets/ that fails is asked for again, up to four times, at an address the browser has not seen.
const RETRY = `addEventListener('error',function(e){var t=e.target,u=t&&(t.href||t.src)||'',n=+(t&&t.dataset&&t.dataset.n||0);if(!/\\/assets\\//.test(u)||n>3)return;setTimeout(function(){var c=document.createElement(t.tagName);if(t.href){c.rel='stylesheet';c.href=u.split('?')[0]+'?r='+Date.now()}else{c.async=false;c.src=u.split('?')[0]+'?r='+Date.now()}c.dataset.n=n+1;document.head.appendChild(c)},[200,2000,5000,10000][n])},true)`;

function business(cfg, base) {
  const t = tools(cfg), amounts = GAMES.map((g) => t.price(g.id).price).filter(Boolean);
  const offers = GAMES.filter((g) => t.price(g.id).price).map((g) => ({
    '@type': 'Offer', price: String(t.price(g.id).price), priceCurrency: 'INR', description: `${g.name}, ${t.price(g.id).includes}, ${t.who(g.id)}`,
    priceSpecification: { '@type': 'UnitPriceSpecification', price: String(t.price(g.id).price), priceCurrency: 'INR', referenceQuantity: { '@type': 'QuantitativeValue', value: t.price(g.id).for, unitText: t.price(g.id).for > 1 ? 'people' : 'person' } },
    itemOffered: { '@type': 'Service', name: g.name, areaServed: 'Kodagu (Coorg), Karnataka' },
  }));
  const id = base ? base + '/#park' : '#park';
  return {
    '@type': ['SportsActivityLocation', 'TouristAttraction'], '@id': id, name: PARK.name,
    alternateName: ['Hornbill Adventures Coorg', 'Hornbill Adventure Park Kushalnagar'],
    description: 'Adventure park near Kushalnagar in Coorg with quad biking, mud karts, paintball, paintball target shooting, archery and air rifle shooting.',
    ...(base ? { url: base + '/', image: [base + '/img/share.jpg'] } : {}),
    telephone: cfg.phone, currenciesAccepted: 'INR',
    ...(offers.length ? { priceRange: `${rupees(Math.min(...amounts))} to ${rupees(Math.max(...amounts))}` } : {}),
    address: { '@type': 'PostalAddress', streetAddress: PARK.street, addressLocality: PARK.town, addressRegion: PARK.region, postalCode: PARK.pin, addressCountry: 'IN' },
    geo: { '@type': 'GeoCoordinates', latitude: PARK.lat, longitude: PARK.lng }, hasMap: cfg.maps,
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: PARK.opens, closes: PARK.closes },
    ...(cfg.instagram ? { sameAs: [cfg.instagram] } : {}),
    makesOffer: offers,
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Wheelchair accessible entrance', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Wheelchair accessible parking', value: true },
    ],
  };
}

export function jsonld(cfg, page, base) {
  const graph = [business(cfg, base)];
  if (page.path === '/') graph.push({ '@type': 'WebSite', name: PARK.name, ...(base ? { '@id': base + '/#site', url: base + '/' } : {}), inLanguage: 'en-IN' });
  if (page.path !== '/' && base) {
    const trail = [['Hornbill Adventure Coorg', '/'], ...(page.parent ? [page.parent] : []), [page.crumb || page.h1, page.path]];
    graph.push({ '@type': 'BreadcrumbList', itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: base + path })) });
  }
  if (page.guide && base) {
    graph.push({ '@type': 'Article', headline: page.h1, description: page.description, inLanguage: page.lang || 'en-IN', datePublished: page.published, dateModified: page.updated,
      mainEntityOfPage: base + page.path, image: [base + '/img/share.jpg'], author: { '@type': 'Organization', name: PARK.name, url: base + '/' }, publisher: { '@id': base + '/#park' } });
  }
  if (page.hubItems?.length && base) {
    graph.push({ '@type': 'ItemList', name: page.h1, numberOfItems: page.hubItems.length,
      itemListElement: page.hubItems.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: base + it.path })) });
  }
  if (page.faq?.length) graph.push({ '@type': 'FAQPage', mainEntity: page.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

export const faqList = (items, first = true) => `<div class="faq">${items.map(([q, a], i) => `
      <details${i === 0 && first ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
    </div>`;

export function shell(cfg, page, assets, base, pages) {
  const t = tools(cfg);
  const kn = page.lang === 'kn';
  const url = base ? base + page.path : '';
  const alt = page.alternates && base ? page.alternates.map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${base + p}">`).join('\n') : '';
  const first = String(page.film?.from ?? 0).padStart(3, '0');
  const book = page.wa || 'Hi Hornbill Adventure Coorg! I would like to book.';
  return `<!DOCTYPE html>
<html lang="${page.lang || 'en-IN'}" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${url ? `<link rel="canonical" href="${url}">` : ''}
${alt}
<meta name="robots" content="${page.noindex ? 'noindex' : 'index,follow,max-image-preview:large'}">
<meta name="theme-color" content="#123a2b">
<meta property="og:type" content="${page.guide ? 'article' : 'website'}"><meta property="og:site_name" content="Hornbill Adventure Coorg"><meta property="og:locale" content="${kn ? 'kn_IN' : 'en_IN'}">
<meta property="og:title" content="${esc(page.og || page.title)}"><meta property="og:description" content="${esc(page.description)}">
${url ? `<meta property="og:url" content="${url}">` : ''}<meta property="og:image" content="${base}/img/share.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="The yard at Hornbill Adventure Coorg at dawn, with quad bikes in a row and misty Coorg hills behind">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(page.og || page.title)}"><meta name="twitter:description" content="${esc(page.description)}"><meta name="twitter:image" content="${base}/img/share.jpg">
${cfg.googleSiteVerification ? `<meta name="google-site-verification" content="${esc(cfg.googleSiteVerification)}">` : ''}
<link rel="icon" href="/favicon.ico?v=063100" sizes="48x48"><link rel="icon" href="/favicon.svg?v=063100" type="image/svg+xml" sizes="any"><link rel="icon" href="/favicon.png?v=063100" type="image/png" sizes="192x192"><link rel="apple-touch-icon" href="/apple-touch-icon.png?v=063100"><link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/fonts/anek-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" as="image" href="/ride/l/${first}.webp" media="(min-aspect-ratio: 9/10)" fetchpriority="high">
<link rel="preload" as="image" href="/ride/p/${first}.webp" media="(max-aspect-ratio: 9/10)" fetchpriority="high">
<script>${RETRY}</script>
<link rel="stylesheet" href="/${assets.css}">
<script>document.documentElement.className='js'</script>
<script src="/${assets.film}" defer></script>
<script src="/${assets.app}" defer></script>
<script type="application/ld+json">${jsonld(cfg, page, base)}</script>
${cfg.cloudflareAnalyticsToken ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"${esc(cfg.cloudflareAnalyticsToken)}"}'></script>` : ''}
</head>
<body class="${page.path === '/' ? 'home' : 'inner'}${page.guide ? ' guide' : ''}" data-wa="${esc(cfg.whatsapp)}">
<a class="skip" href="#main">${kn ? 'ವಿಷಯಕ್ಕೆ ಹೋಗಿ' : 'Skip to the page'}</a>
<div class="film" id="film" data-from="${page.film?.from ?? 0}" data-to="${page.film?.to ?? 168}" data-odd-l="${assets.odd?.l ?? 0}" data-odd-p="${assets.odd?.p ?? 0}" aria-hidden="true">
  <picture><source media="(max-aspect-ratio: 9/10)" srcset="/ride/p/${first}.webp"><img src="/ride/l/${first}.webp" alt="" width="1280" height="720" fetchpriority="high"></picture>
  <canvas></canvas>
</div>

<header class="top" id="top">
  <a class="name" href="/" aria-label="Hornbill Adventure Coorg, home"><b>Hornbill</b> <span>Adventure Coorg</span></a>
  <nav aria-label="Main">${NAV.map(([h, n]) => `<a href="${h}"${h === page.path ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
  <a class="call" href="${t.tel}" data-track="call">${esc(cfg.phone)}</a>
  <a class="btn gold small" href="${page.path === '/' ? '#plan' : t.wa(book)}" ${page.path === '/' ? '' : 'target="_blank" rel="noopener" data-track="whatsapp"'}>${page.path === '/' ? 'Plan and book' : 'Book on WhatsApp'}</a>
</header>

<main id="main">
${page.body}
</main>

<footer>
  <div class="wrap">
    <p class="name"><b>Hornbill</b> <span>Adventure Coorg</span></p>
    <div class="cols4 five">
      <div class="reach-us"><h2>Find us and book</h2><ul>
        <li><a href="${cfg.maps}" target="_blank" rel="noopener" data-track="map">${icon('pin')}<address><span class="sr">Open in Google Maps: </span>${PARK.street},<br>${PARK.town}, Coorg, ${PARK.region}&nbsp;${PARK.pin}</address></a></li>
        <li><a href="${t.tel}" data-track="call">${icon('phone')}<span>${esc(cfg.phone)}</span></a></li>
        <li><a href="${t.wa(book)}" target="_blank" rel="noopener" data-track="whatsapp">${icon('whatsapp')}<span>WhatsApp the park</span></a></li>
        ${cfg.instagram ? `<li><a href="${esc(cfg.instagram)}" target="_blank" rel="noopener" data-track="instagram">${icon('instagram')}<span><span class="sr">Instagram: </span>@${esc(cfg.instagram.replace(/\/+$/, '').split('/').pop())}</span></a></li>` : ''}
        <li><p>${icon('clock')}<span>Open every day, 9 AM to 8 PM</span></p></li>
      </ul></div>
      <div><h2>Games</h2><ul><li><a href="/quad-biking-coorg/">Quad biking in Coorg</a></li><li><a href="/mud-kart-coorg/">Mud kart in Coorg</a></li><li><a href="/paintball-coorg/">Paintball in Coorg</a></li><li><a href="/archery-coorg/">Archery and air rifle</a></li><li><a href="/team-outing-coorg/">Team and college outings</a></li></ul></div>
      <div><h2>Your visit</h2><ul><li><a href="/#plan">Plan your day</a></li><li><a href="/#season">When to come</a></li><li><a href="/#ready">Before you come</a></li><li><a href="/things-to-do-near-kushalnagar/">Things to do near Kushalnagar</a></li><li><a href="/kn/" lang="kn" hreflang="kn">ಕನ್ನಡ</a></li></ul></div>
      <div><h2>Guides</h2><ul>${pages.filter((p) => p.footer).map((p) => `<li><a href="${p.path}"${p.lang ? ` lang="${p.lang}" hreflang="${p.lang}"` : ''}>${esc(p.footer)}</a></li>`).join('')}</ul></div>
    </div>
    <p class="fine">This site sets no cookies. It counts page visits and taps on the booking buttons, never who you are. The pictures are computer-made scenes of the games, drawn for this site.</p>
  </div>
</footer>

<nav class="dock" aria-label="Book"><a class="btn gold" ${page.path === '/' ? 'href="#plan" id="dockbook"' : `href="${t.wa(book)}" target="_blank" rel="noopener" data-track="whatsapp"`}>${page.path === '/' ? 'Plan and book' : 'WhatsApp'}</a><a class="btn plain" href="${t.tel}" data-track="call">Call</a><a class="btn plain" href="${cfg.maps}" target="_blank" rel="noopener" data-track="map">Map</a></nav>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
</body>
</html>
`;
}
