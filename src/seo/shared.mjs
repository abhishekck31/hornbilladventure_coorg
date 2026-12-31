// Shared helpers, verified regional distances, and reusable builders for Hornbill Adventure Coorg SEO landing pages.
// All Hornbill prices come from site.config.json via h.t / h.rs, never hardcoded.
// Road distances near Kushalnagar come from src/data.mjs road(); regional distances are rounded road estimates.
import { CLIMATE, FAQ, GAMES, PARK, road } from '../data.mjs';
import { esc, rupees, faqList } from '../layout.mjs';

export const SEO_DATE = '2026-12-31';

export const dayLabel = (iso, lang = 'en-GB') =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// Regional road distances (km) to/from Kushalnagar and Madikeri, compiled from Karnataka tourism, KSRTC & highway guides.
export const DIST = {
  // from Kushalnagar
  kushalnagar: {
    park: road('kushalnagar', 'park'),
    dubare: road('kushalnagar', 'dubare'),
    chiklihole: road('kushalnagar', 'chiklihole'),
    nisargadhama: road('kushalnagar', 'nisargadhama'),
    golden: road('kushalnagar', 'golden'),
    harangi: road('kushalnagar', 'harangi'),
    madikeri: road('kushalnagar', 'madikeri'),
    abbey: road('kushalnagar', 'abbey'),
    mysuru: road('kushalnagar', 'mysuru'),
    bengaluru: road('kushalnagar', 'bengaluru'),
    bylakuppe: 6,
    sera: 8,
    guddehosur: 4,
    nanjarayapatna: 11,
    balgodu: 9,
    suntikoppa: 16,
    siddapura: 28,
    somwarpet: 32,
    mallalli: 54,
    honnamana: 38,
    mandalpatti: 47,
    kotebetta: 42,
    talakaveri: 76,
    bhagamandala: 68,
    virajpet: 45,
    gonikoppal: 48,
    iruppu: 82,
    nagarahole: 65,
    barapole: 76,
    tadiandamol: 69,
    chelavara: 68,
    nalknad: 67,
    padi: 65,
    mangaluru: 168,
    hassan: 98,
    kannur: 142,
    wayanad: 118,
    kabini: 110,
    sakleshpur: 108,
    chikmagalur: 162,
    ooty: 215,
    coimbatore: 285,
    chennai: 565,
    hyderabad: 695,
  },
  // from Hornbill Adventure Coorg (Balgodu, near TGI Resort)
  park: {
    kushalnagar: road('kushalnagar', 'park'),
    dubare: road('park', 'dubare'),
    chiklihole: road('park', 'chiklihole'),
    nisargadhama: road('park', 'nisargadhama'),
    golden: road('park', 'golden'),
    harangi: road('park', 'harangi'),
    madikeri: road('park', 'madikeri'),
    abbey: road('park', 'abbey'),
    mysuru: road('park', 'mysuru'),
    bengaluru: road('park', 'bengaluru'),
    guddehosur: 5,
    nanjarayapatna: 3,
    siddapura: 19,
    suntikoppa: 18,
    somwarpet: 38,
    virajpet: 40,
    gonikoppal: 44,
    nagarahole: 62,
    iruppu: 78,
    talakaveri: 77,
    mallalli: 60,
    mandalpatti: 48,
    tadiandamol: 65,
  },
};

export const HOLIDAYS_2027 = [
  ['15 January', 'Friday', 'Makara Sankranti', 'Long weekend (Fri–Sun)', 'Peak cool season; book games & rooms early'],
  ['26 January', 'Tuesday', 'Republic Day', '4-day break with Monday leave', 'Dubare usually rests Tue; confirm on the day'],
  ['6 March', 'Saturday', 'Maha Shivaratri', 'Normal weekend (busy)', 'Coffee blossom window after showers'],
  ['10 March', 'Wednesday', 'Id-ul-Fitr (Ramzan)', 'Midweek break', 'Warm noons; play early or after 4 PM'],
  ['26 March', 'Friday', 'Good Friday', 'Long weekend (Fri–Sun)', 'Busy weekend before summer heat peaks'],
  ['7 April', 'Wednesday', 'Chandramana Ugadi', 'Midweek holiday', 'School summer break begins soon after'],
  ['14 April', 'Wednesday', 'Ambedkar Jayanti', 'Midweek holiday', 'Early mornings for outdoor sights'],
  ['1 May', 'Saturday', 'May Day (Labour Day)', 'Normal weekend (busy)', 'Evening storms common; message before driving'],
  ['17 May', 'Monday', 'Bakrid (Id-ul-Adha)', 'Long weekend (Sat–Mon)', 'Date can shift with the moon'],
  ['16 June', 'Wednesday', 'Last day of Muharram', 'Midweek', 'Early monsoon; lush green tracks'],
  ['15 August', 'Sunday', 'Independence Day & Eid-Milad', 'Falls on Sunday (Fri 13 Aug optional)', 'Peak greenery; waterfalls in full flow'],
  ['3 September', 'Friday', 'Kail Muhurtha (Kodagu local)', 'Local bank/office holiday in Kodagu', 'Traditional harvest-arms festival'],
  ['4 September', 'Saturday', 'Ganesh Chaturthi', 'Weekend', 'Post-monsoon clear spells start'],
  ['2 October', 'Saturday', 'Gandhi Jayanti', 'Normal weekend (busy)', 'Great shoulder season'],
  ['9–10 October', 'Sat–Sun', 'Mahanavami & Vijaya Dashami', 'Falls on 2nd Sat–Sun', 'Dasara traffic via Mysuru'],
  ['18 October', 'Monday', 'Tula Sankramana (Kodagu local)', 'Local holiday in Kodagu', 'Talakaveri sacred festival'],
  ['28 & 30 October', 'Thu & Sat', 'Naraka Chaturdashi & Deepavali', 'Long break with Fri leave', 'Pleasant autumn weather'],
  ['1 November', 'Monday', 'Kannada Rajyotsava', 'Long weekend (Sat–Mon)', 'Mist returns; one of the best weekends'],
  ['13 December', 'Monday', 'Huthari (Kodagu local)', 'Local holiday in Kodagu', 'Harvest festival of Kodagu'],
  ['25 December', 'Saturday', 'Christmas', 'Long weekend with Fri optional', 'Busiest week of the year; book ahead'],
];

export const SOURCES = {
  dh: ['Deccan Herald on Dubare reopening, September 2026', 'https://www.deccanherald.com/india/karnataka/karnataka-dubare-elephant-camp-will-reopen-for-tourists-from-september-20-4152171'],
  cnbc: ['CNBC TV18 on Dubare evening visits, December 2026'],
  som: ['Star of Mysore on Harangi & Mathigodu reopening', 'https://starofmysore.com/harangi-mathigodu-elephant-camps-reopen-with-new-sops/'],
  kodagu: ['Kodagu District Official Tourism Portal', 'https://kodagu.nic.in/en/tourism/tourist-places/'],
  golden: ['Karnataka Tourism on Namdroling Monastery', 'https://www.karnatakatourism.org/tour-item/golden-temple/'],
  nagarahole: ['Nagarahole Tiger Reserve Official Portal', 'https://www.nagaraholetigerreserve.com/'],
  nagaraholeTix: ['Nagarahole Official Safari Booking Portal', 'https://ticket.nagaraholetigerreserve.com/'],
  climate: ['Monthly climate averages, climate-data.org (1991–2021)', 'https://en.climate-data.org/asia/india/karnataka/kushalanagara-48033/'],
  holidays: ['Karnataka Government 2027 holiday notification', 'https://www.karnataka.com/govt/karnataka-government-holidays/'],
  travelsa: ['Travelsa Coorg distance & timings guides (Dec 2026)', 'https://travelsa.ai/destinations/coorg'],
  amanvana: ['Amanvana Coorg travel guides', 'https://www.amanvanaspa.com/the-amanvana-blog-a-guide-to-coorg/places-to-visit-in-coorg.html'],
  quarry: ['The Quarry Adventures (Madikeri zip line prices)', 'https://thequarryadventures.com'],
  kstdc: ['KSTDC Mysuru–Coorg tour schedules', 'https://kstdc.co/tour_packages/special-trip-to-coorg/'],
  osm: ['Road distances reference, OpenStreetMap', 'https://www.openstreetmap.org/copyright'],
  chikli: ['Kodagu district website on Chiklihole Reservoir', 'https://kodagu.nic.in/en/tourist-place/chiklihole-reservoir/'],
  harangi: ['Kodagu district website on Harangi', 'https://kodagu.nic.in/en/tourist-place/harangi-tree-park-and-elephant-camp/'],
  monastery: ['Namdroling Monastery visitor guidelines', 'https://www.namdroling.net/Portal/Page/How-to-be-a-visitor'],
  mercara: ['Mercara Gold Estate coffee tour info', 'https://mercaragoldestate.com/product/coorg-coffee-and-spice-estate-tour/'],
  ranga: ['Karnataka Tourism on Ranganathittu', 'https://karnatakatourism.org/en/experiences/ranganathittu-bird-sanctuary/'],
  toll: ['Planet Mysuru expressway toll rates (Dec 2026)', 'https://planetmysuru.com/bangalore-to-mysore-expressway-toll-rates-vande-bharat-train-timings-ksrtc-flybus/'],
};

export function makeBuilders(cfg, h) {
  const { t, G, rs, pic, waBtn, callBtn, facts } = h;
  const price = (id, people = 1) => Math.ceil(people / t.price(id).for) * t.price(id).price;
  const each = (ids) => rupees(ids.reduce((n, id) => n + t.price(id).price / t.price(id).for, 0));
  const total = (ids, people) => rupees(ids.reduce((n, id) => n + price(id, people), 0));

  const links = {
    quad: `<a href="/quad-biking-coorg/">quad biking</a>`,
    kart: `<a href="/mud-kart-coorg/">mud kart</a>`,
    paint: `<a href="/paintball-coorg/">paintball</a>`,
    target: `<a href="/paintball-coorg/#target">paintball target</a>`,
    arch: `<a href="/archery-coorg/">archery</a>`,
    rifle: `<a href="/archery-coorg/#air-rifle">air rifle</a>`,
    team: `<a href="/team-outing-coorg/">group outing</a>`,
    dubare: `<a href="/dubare-elephant-camp-timings/">Dubare Elephant Camp</a>`,
    harangi: `<a href="/harangi-dam-elephant-camp/">Harangi</a>`,
    nisarga: `<a href="/nisargadhama-coorg/">Nisargadhama</a>`,
    golden: `<a href="/golden-temple-coorg/">Golden Temple, Bylakuppe</a>`,
    chikli: `<a href="/chiklihole-reservoir/">Chiklihole Reservoir</a>`,
  };

  const panel = (inner, u = '', cls = '') => `<section class="panel ${cls}"${u ? ` data-u="${u}"` : ''}>${inner}</section>`;
  const head = (a, b = '') => `<div class="head"><h2>${a}</h2>${b ? `<p>${b}</p>` : ''}</div>`;
  const two = (a, b) => `<div class="cols"><div>${a}</div><div>${b}</div></div>`;
  const ticks = (list) => `<ul class="ticks">${list.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  const near = (list) => `<ul class="near">${list.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>`;
  const day = (list) => `<ol class="day">${list.map(([a, b, c]) => `<li><time>${a}</time><div><h3>${b}</h3><p>${c}</p></div></li>`).join('')}</ol>`;
  const how = (list) => `<ol class="how">${list.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ol>`;
  const table = (thead, rows, cls = '') =>
    `<div class="tablewrap"><table class="dist ${cls}"><thead><tr>${thead.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rows
      .map(([a, ...r]) => `<tr><th scope="row">${a}</th>${r.map((c, i) => `<td data-h="${esc(String(thead[i + 1]).replace(/<[^>]+>/g, ''))}">${c}</td>`).join('')}</tr>`)
      .join('')}</tbody></table></div>`;
  const stones = (label, list) =>
    `<ol class="stones" aria-label="${esc(label)}">${list
      .map(([name, n, cap, here]) => `<li class="${cap}${here ? ' here' : ''}"><span class="stone"><b>${n}</b> <i>km</i></span><span class="at">${name}</span></li>`)
      .join('')}</ol>`;

  const parkCard = (title, paras, wa, img = 'a-quad', kn = false) =>
    `<section class="panel split team"><div class="cols"><div><h2>${title}</h2>${paras
      .map((x) => `<p>${x}</p>`)
      .join('')}<div class="btns">${waBtn(kn ? 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸಮಯ ಕೇಳಿ' : 'Ask for a time on WhatsApp', wa, 'dark')}${callBtn(
      kn ? 'ಕರೆ ಮಾಡಿ' : 'Call the park'
    )}</div></div><div>${pic(img, GAMES.find((g) => g.img === img)?.alt || PARK.name)}</div></div></section>`;

  const gameBoard = (ids = ['quad', 'kart', 'paintball', 'target', 'archery', 'rifle'], kn = false) =>
    table(
      kn ? ['ಆಟ', 'ದರ', 'ಸೇರಿರೋದು'] : ['Game', 'Price', 'What is included'],
      ids.map((id) => {
        const g = G[id];
        const p = t.price(id);
        return kn
          ? [g.kn, `${rs(id)} (${p.for > 1 ? 'ಇಬ್ಬರಿಗೆ' : 'ಒಬ್ಬರಿಗೆ'})`, p.includes]
          : [`<a href="${g.page}">${g.name}</a>`, `${rs(id)} ${t.who(id)}`, p.includes];
      })
    );

  // Pick a deterministic, varied film range so pages look lively and distinct on scroll
  const FILMS = [
    { from: 0, to: 12 }, { from: 12, to: 24 }, { from: 22, to: 36 }, { from: 34, to: 48 },
    { from: 46, to: 60 }, { from: 58, to: 72 }, { from: 70, to: 84 }, { from: 82, to: 96 },
    { from: 94, to: 108 }, { from: 106, to: 120 }, { from: 118, to: 132 }, { from: 130, to: 144 },
  ];
  const pickFilm = (slug) => {
    let n = 0;
    for (let i = 0; i < slug.length; i++) n = (n * 31 + slug.charCodeAt(i)) >>> 0;
    return FILMS[n % FILMS.length];
  };

  const makePage = (p, lookup) => {
    const kn = p.lang === 'kn';
    const parent = p.parent || (kn ? ['ಕನ್ನಡ ಮಾರ್ಗದರ್ಶಿ', '/kn/guides/'] : ['Guides', '/coorg-guides/']);
    const updated = p.updated || SEO_DATE;
    const askText =
      p.askLine ||
      (kn
        ? `ಹಾರ್ನ್‌ಬಿಲ್ ಅಡ್ವೆಂಚರ್ ಕೂರ್ಗ್ ಕುಶಾಲನಗರದಿಂದ ${DIST.park.kushalnagar} ಕಿ.ಮೀ ದೂರದಲ್ಲಿದೆ (ದುಬಾರೆ ರಸ್ತೆ). ಕ್ವಾಡ್ ಬೈಕ್ ${rs('quad')}, ಬಿಲ್ಲುಗಾರಿಕೆ ${rs('archery')}.`
        : `Hornbill Adventure Coorg is ${DIST.park.kushalnagar} km from Kushalnagar and ${DIST.park.dubare} km from Dubare. Quad ride ${rs('quad')}, mud kart ${rs('kart')} for two, paintball ${rs('paintball')}.`);
    const wa = p.wa || (kn ? 'ನಮಸ್ಕಾರ Hornbill Adventure Coorg! ನಾವು ಬರಲು ಯೋಚಿಸುತ್ತಿದ್ದೇವೆ. ಯಾವ ಸಮಯ ಖಾಲಿ ಇದೆ?' : 'Hi Hornbill Adventure Coorg! We are planning a Coorg visit and would like to know free slots.');
    const askBar = `<div class="askbar"><p><b>${kn ? 'ಆಟವಾಡೋಕೆ ಪ್ಲಾನ್?' : 'Planning to play?'}</b> ${askText}</p>${waBtn(
      kn ? 'ವಾಟ್ಸಾಪ್ ಮಾಡಿ' : 'Ask for a time',
      wa,
      'dark'
    )}</div>`;
    const onward = p.nextStop || [DIST.park.kushalnagar, kn ? '/kn/' : '/adventure-park-in-coorg/', kn ? 'ಹಾರ್ನ್‌ಬಿಲ್ ಅಡ್ವೆಂಚರ್ ಕೂರ್ಗ್' : 'Hornbill Adventure Coorg', kn ? 'ಕುಶಾಲನಗರದಿಂದ ದುಬಾರೆ ರಸ್ತೆಯಲ್ಲಿ, ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 9 ರಿಂದ ರಾತ್ರಿ 8.' : 'From Kushalnagar bus stand on the Dubare road. Open daily 9 AM to 8 PM.'];

    return {
      guide: true,
      published: p.published || updated,
      updated,
      parent,
      cluster: p.cluster || 'general',
      film: p.film || pickFilm(p.path),
      ...p,
      // No footer property => keeps the site footer clean and uncluttered!
      body: () => {
        const nextList = (p.next || [])
          .map((path) => lookup(path))
          .filter(Boolean)
          .map((g) => `<li><a href="${g.path}"${g.lang ? ` lang="${g.lang}" hreflang="${g.lang}"` : ''}><b>${g.h1}</b><span>${g.short || g.description}</span></a></li>`)
          .join('');
        const firstInjected = p.sections.includes('</section>')
          ? p.sections.replace('</section>', `${askBar}</section>`)
          : p.sections + panel(askBar);
        const srcHtml = p.sources?.length
          ? `<p class="fine">${kn ? 'ಮಾಹಿತಿ ಮೂಲಗಳು' : 'Sources checked'}: ${p.sources
              .map((k) => SOURCES[k])
              .filter(Boolean)
              .map(([n, u]) => (u ? `<a href="${u}" target="_blank" rel="noopener">${esc(n)}</a>` : esc(n)))
              .join('; ')}. ${kn ? 'ಸಮಯ ಮತ್ತು ದರ ಬದಲಾಗಬಹುದು; ಹೊರಡೋ ಮುಂಚೆ ಒಮ್ಮೆ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.' : 'Timings and fees can change; confirm locally before you travel.'}</p>`
          : '';
        return `
<section class="scene hero" data-u="0"><div class="intro">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Hornbill Adventure Coorg</a> <span aria-hidden="true">/</span> <a href="${parent[1]}">${parent[0]}</a></nav>
  <h1>${p.h1}</h1><p class="lead">${p.lead}</p>
  <p class="checked">${kn ? `ಮಾಹಿತಿ ಪರಿಶೀಲಿಸಿದ ದಿನ: ${dayLabel(updated, 'kn')}` : `Checked on ${dayLabel(updated, 'en-GB')}`}</p>
</div></section>
${firstInjected}
${p.faq?.length ? `<section class="panel ready"><h2>${p.faqTitle || (kn ? 'ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು' : 'Quick answers')}</h2>${faqList(p.faq)}</section>` : ''}
<section class="panel next">
  <div class="onward"><span class="stone"><b>${onward[0]}</b> <i>${kn ? 'ಕಿ.ಮೀ' : 'km'}</i></span><div><h2>${kn ? 'ಮುಂದಿನ ಜಾಗ' : 'Next stop'}</h2><p><a href="${onward[1]}"><b>${onward[2]}</b></a> ${onward[3]}</p></div></div>
  ${nextList ? `<div class="head"><h2>${kn ? 'ಇದನ್ನೂ ಓದಿ' : 'Read next'}</h2></div><ul class="links">${nextList}</ul>` : ''}
  ${srcHtml}
</section>
<section class="scene last" data-u="1"><div class="intro"><h2>${p.endline || (kn ? 'ಬನ್ನಿ, ಆಡೋಣ!' : 'Ready to play in Coorg?')}</h2><div class="btns">${waBtn(kn ? 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಬುಕ್ ಮಾಡಿ' : 'Book on WhatsApp', wa)}<a class="btn plain" href="${kn ? '/kn/' : '/#prices'}">${kn ? 'ಆಟಗಳು ಮತ್ತು ದರ' : 'See games and prices'}</a></div></div></section>`;
      },
    };
  };

  return {
    t, G, rs, pic, waBtn, callBtn, facts, price, each, total, links,
    panel, head, two, ticks, near, day, how, table, stones, parkCard, gameBoard,
    makePage, FAQ, CLIMATE, PARK, road,
  };
}
