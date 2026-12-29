// The visitor guides: each page answers one question people search for around Kushalnagar.
// Facts about other places change. Every guide shows the day it was checked and where the facts came from: check them again when you change "updated".
import { CLIMATE, FAQ, GAMES, TRIP, WAY, road } from './data.mjs';
import { esc, rupees, faqList } from './layout.mjs';

const CHECKED = '2026-12-27', RECHECKED = '2026-12-29'; // a guide without a date of its own uses the first one
const dayName = (iso, lang) => new Date(iso + 'T00:00:00Z').toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const HUB = ['Guides', '/coorg-guides/'];
const SRC = {
  dh: ['Deccan Herald on the reopening, September 2026', 'https://www.deccanherald.com/india/karnataka/karnataka-dubare-elephant-camp-will-reopen-for-tourists-from-september-20-4152171'],
  daiji: ['Daijiworld on the reopening, September 2026', 'https://daijiworld.com/news/newsDisplay?newsID=1326250'],
  kf: ['Kodagu First on the new rules, September 2026', 'https://www.kodagufirst.in/?tag=dubare-elephant-camp-kushalnagar-taluk'],
  cnbc: ['CNBC TV18 on evening visits, 2 December 2026'],
  som: ['Star of Mysore on Harangi and Mathigodu reopening, September 2026', 'https://starofmysore.com/harangi-mathigodu-elephant-camps-reopen-with-new-sops/'],
  dry: ['Star of Mysore on the dry river, March 2025', 'https://starofmysore.com/tag/dubare/'],
  harangi: ['Kodagu district website on Harangi', 'https://kodagu.nic.in/en/tourist-place/harangi-tree-park-and-elephant-camp/'],
  chikli: ['Kodagu district website on Chiklihole', 'https://kodagu.nic.in/en/tourist-place/chiklihole-reservoir/'],
  golden: ['Karnataka Tourism on the Golden Temple', 'https://www.karnatakatourism.org/tour-item/golden-temple/'],
  incredible: ['Incredible India on Namdroling Monastery', 'https://www.incredibleindia.gov.in/en/karnataka/mysuru/namdroling-monastery'],
  travelsa: ['Travelsa on Kushalnagar, December 2026', 'https://travelsa.ai/destinations/coorg/things-to-do/kushalnagar-tourist-places'],
  dreamy: ['Dreamy Vacations on Kushalnagar, December 2026', 'https://www.dreamyvacations.in/blog/kushalnagar-tourist-places'],
  quarry: ['The Quarry Adventures price list', 'https://thequarryadventures.com'],
  kstdc: ['KSTDC Mysuru to Coorg day tour', 'https://kstdc.co/tour_packages/special-trip-to-coorg/'],
  climate: ['Monthly averages from climate-data.org, 1991 to 2021', 'https://en.climate-data.org/asia/india/karnataka/kushalanagara-48033/'],
  clash: ['Star of Mysore on the day the camps shut, 19 May 2026', 'https://starofmysore.com/tourist-death-during-elephant-clash-dubare-harangi-elephant-camps-shut-for-two-days/'],
  damshut: ['Star of Mysore on Harangi Dam closing to visitors, May 2025', 'https://starofmysore.com/indo-pak-tension-harangi-dam-shut-for-tourists/'],
  trawell: ['Trawell on Harangi Elephant Camp', 'https://www.trawell.in/karnataka/coorg/harangi-elephant-camp'],
  dam: ['Wikipedia on Harangi Dam', 'https://en.wikipedia.org/wiki/Harangi_Dam'],
  janapada: ['Janapada Loka, visiting hours', 'https://www.janapadaloka.in/visit/'],
  srirang: ['Karnataka Tourism on Srirangapatna', 'https://karnatakatourism.org/en/destinations/srirangapatna/'],
  ranga: ['Karnataka Tourism on Ranganathittu', 'https://karnatakatourism.org/en/experiences/ranganathittu-bird-sanctuary/'],
  rangafee: ['Ranganathittu price list', 'https://www.ranganathittu.in/ranganthittu-pricing.php'],
  palace: ['Travel Escape on Mysore Palace, October 2026', 'https://travelescape.in/mysore-palace-travel-guide/'],
  eat: ['Karnataka.com on places to eat on Mysore Road', 'https://www.karnataka.com/restaurants/top-restaurants-bengaluru-mysuru-road/'],
  bypass: ['Deccan Herald on the towns the highway skips', 'https://www.deccanherald.com/india/karnataka/bengaluru-mysuru-highway-bypasses-livelihoods-1189352.html'],
  toll: ['Planet Mysuru on expressway tolls, December 2026', 'https://planetmysuru.com/bangalore-to-mysore-expressway-toll-rates-vande-bharat-train-timings-ksrtc-flybus/'],
  reach: ['Travelsa on reaching Coorg, December 2026', 'https://travelsa.ai/destinations/coorg/getting-around/how-to-reach-coorg'],
  hunsur: ['Tejas Travels on the Mysuru to Coorg road, November 2026', 'https://www.tejastravels.com/blogs/travel-guides/mysore-to-coorg-distance'],
  roadtrip: ['StayVista on the Bengaluru to Coorg drive, June 2026', 'https://www.stayvista.com/blog/road-trip-from-bangalore-to-coorg-in-monsoon/'],
  cost: ['Travel Budgetly on rooms and food, December 2026', 'https://travelbudgetly.com/blogs/bangalore-to-coorg-distance'],
  petrol: ['Goodreturns on petrol in Bengaluru', 'https://www.goodreturns.in/petrol-price-in-bangalore.html'],
  osm: ['Road distances from OpenStreetMap', 'https://www.openstreetmap.org/copyright'],
};

export function guides(cfg, h) {
  const { t, G, rs, pic, waBtn, callBtn, facts } = h;
  const price = (id, people = 1) => Math.ceil(people / t.price(id).for) * t.price(id).price;
  const each = (ids) => rupees(ids.reduce((n, id) => n + t.price(id).price / t.price(id).for, 0)); // per head, when you come in pairs
  const total = (ids, people) => rupees(ids.reduce((n, id) => n + price(id, people), 0));
  const km = (a, b) => `about ${road(a, b)} km`;
  const quad = `<a href="/quad-biking-coorg/">quad ride</a>`, kart = `<a href="/mud-kart-coorg/">mud kart</a>`, ball = `<a href="/paintball-coorg/">paintball</a>`, bow = `<a href="/archery-coorg/">archery</a>`, rifle = `<a href="/archery-coorg/#air-rifle">air rifle</a>`;

  /* milestones: a green cap for a state highway, a yellow one for the national highway, white for a side road */
  const stones = (label, list) => `<ol class="stones" aria-label="${esc(label)}">${list.map(([name, n, cap, here]) => `<li class="${cap}${here ? ' here' : ''}"><span class="stone"><b>${n}</b> <i>km</i></span><span class="at">${name}</span></li>`).join('')}</ol>`;
  const table = (head, rows, cls = '') => `<div class="tablewrap"><table class="dist ${cls}"><thead><tr>${head.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rows.map(([a, ...r]) => `<tr><th scope="row">${a}</th>${r.map((c, i) => `<td data-h="${esc(String(head[i + 1]).replace(/<[^>]+>/g, ''))}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const panel = (inner, u = '', cls = '') => `<section class="panel ${cls}"${u ? ` data-u="${u}"` : ''}>${inner}</section>`;
  const head = (a, b = '') => `<div class="head"><h2>${a}</h2>${b ? `<p>${b}</p>` : ''}</div>`;
  const two = (a, b) => `<div class="cols"><div>${a}</div><div>${b}</div></div>`;
  const near = (list) => `<ul class="near">${list.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>`;
  const day = (list) => `<ol class="day">${list.map(([a, b, c]) => `<li><time>${a}</time><div><h3>${b}</h3><p>${c}</p></div></li>`).join('')}</ol>`;
  const ticks = (list) => `<ul class="ticks">${list.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  const park = (title, text, wa, img = 'a-quad') => `<section class="panel split team"><div class="cols"><div><h2>${title}</h2>${text.map((x) => `<p>${x}</p>`).join('')}<div class="btns">${waBtn('Ask for a time on WhatsApp', wa, 'dark')}${callBtn()}</div></div><div>${pic(img, GAMES.find((g) => g.img === img)?.alt || '')}</div></div></section>`;

  /* what a day of the week usually means at Dubare. app.js fills in today; without it the general line stays */
  const today = (lang = 'en') => (lang === 'kn'
    ? `<div class="today" data-dubare="kn"><p><b>ವಾರಕ್ಕೆ ಆರು ದಿನ ತೆರೆದಿರುತ್ತೆ. ಸಾಮಾನ್ಯವಾಗಿ ಮಂಗಳವಾರ ರಜೆ.</b></p><p>ಇದು ಮಾಮೂಲಿ ವಾರದ ಲೆಕ್ಕ, ಈ ಕ್ಷಣದ ಮಾಹಿತಿ ಅಲ್ಲ. ಮಳೆ, ಹೊಳೆ ನೀರು ಜಾಸ್ತಿ ಆದ್ರೆ ಮುಚ್ಚಿರಬಹುದು.</p></div>`
    : `<div class="today" data-dubare="en"><p><b>Usually open six days a week. Tuesday is the usual rest day.</b></p><p>This goes by the usual week. It is not a live update, and heavy rain or a high river can close the camp on any day.</p></div>`);

  const all = [];
  const guide = (p) => {
    const kn = p.lang === 'kn';
    all.push({
      guide: true, published: CHECKED, updated: CHECKED, parent: HUB, ...p,
      body: () => `
<section class="scene hero" data-u="0"><div class="intro">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Hornbill Adventure Coorg</a> <span aria-hidden="true">/</span> <a href="${HUB[1]}">${kn ? 'ಮಾರ್ಗದರ್ಶಿ' : HUB[0]}</a></nav>
  <h1>${p.h1}</h1><p class="lead">${p.lead}</p>
  <p class="checked">${kn ? `ಮಾಹಿತಿ ನೋಡಿದ ದಿನ: ${dayName(p.updated || CHECKED, 'kn')}` : `Checked on ${dayName(p.updated || CHECKED, 'en-GB')}`}</p>
</div></section>
${p.sections}
<section class="panel ready"><h2>${p.faqTitle || (kn ? 'ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು' : 'Quick answers')}</h2>${faqList(p.faq)}</section>
<section class="panel next"><div class="head"><h2>${kn ? 'ಇದನ್ನೂ ಓದಿ' : 'Read next'}</h2></div>
  <ul class="links">${p.next.map((path) => { const g = all.find((x) => x.path === path) || h.pages?.find((x) => x.path === path); if (!g) throw new Error(`${p.path}: no page at ${path}`); return `<li><a href="${path}"${g.lang ? ` lang="${g.lang}" hreflang="${g.lang}"` : ''}><b>${g.h1}</b><span>${g.short}</span></a></li>`; }).join('')}</ul>
  ${p.sources ? `<p class="fine">${kn ? 'ಮಾಹಿತಿ ಬಂದಿದ್ದು' : 'Where the facts come from'}: ${p.sources.map((k) => SRC[k]).map(([n, u]) => (u ? `<a href="${u}" target="_blank" rel="noopener">${esc(n)}</a>` : esc(n))).join('; ')}. ${kn ? 'ಸಮಯ ಮತ್ತು ದರ ಬದಲಾಗಬಹುದು. ಹೊರಡೋ ಮುಂಚೆ ಒಮ್ಮೆ ವಿಚಾರಿಸಿ.' : 'Hours and fees change, so ask before you drive out.'}</p>` : ''}
</section>
<section class="scene last" data-u="1"><div class="intro"><h2>${p.endline}</h2><div class="btns">${waBtn(kn ? 'ವಾಟ್ಸಾಪ್ ಮಾಡಿ' : 'Book on WhatsApp', p.wa)}<a class="btn plain" href="${kn ? '/kn/' : '/#prices'}">${kn ? 'ಆಟಗಳು ಮತ್ತು ಬೆಲೆ' : 'See games and prices'}</a></div></div></section>`,
    });
  };

  /* ---------------- 1. Dubare: hours, fee and rules ---------------- */
  guide({
    path: '/dubare-elephant-camp-timings/', crumb: 'Dubare timings', film: { from: 124, to: 134 }, footer: 'Dubare timings and entry fee', updated: RECHECKED, short: 'Hours, entry fee and what changed in 2026.',
    title: 'Dubare Elephant Camp Timings and Entry Fee (2026-27)',
    description: 'Is Dubare Elephant Camp open today? Timings are 9:30 to 11:30 AM and 4 to 5:30 PM, usually closed on Tuesday. Entry fee about ₹200 to ₹230 with the boat. Rules since 2026.',
    h1: 'Dubare Elephant Camp timings and entry fee', lead: '9:30 to 11:30 AM and 4 to 5:30 PM, usually closed on Tuesday. About ₹200 on working days and ₹230 on holidays, boat included.',
    alternates: [['en-IN', '/dubare-elephant-camp-timings/'], ['kn', '/kn/dubare-ane-shibira/']],
    wa: 'Hi Hornbill Adventure Coorg! We are visiting Dubare Elephant Camp and would like to play before or after. Which times are free?', endline: 'Elephants first. Mud after',
    sections: `
${panel(`${today()}${two(`<h2>Timings and tickets</h2>${facts([['Morning', '9:30 to 11:30 AM'], ['Evening', '4 to 5:30 PM, added at the end of November 2026'], ['Entry fee', 'About ₹200 on working days and ₹230 on holidays, boat included, for everyone above three'], ['Rest day', 'One day a week, usually Tuesday'], ['Each visit', 'About 45 minutes, in a group of 25 with a guide'], ['Tickets', 'At the counter by the river, on the day. Carry cash or use UPI']])}`,
    `<h3>The rules now</h3>${ticks(['No touching, feeding or bathing the elephants.', 'Stay behind the barrier, about 10 metres away.', 'No close selfies, and no going into the river near them.', 'About 10 of the camp&rsquo;s 30 elephants are on view. The rest stay out of sight.'])}`)}`, '.15,.5')}
${panel(`${head('Why was Dubare closed in 2026?')}${day([['18 May', 'A visitor was killed', 'Two elephants fought during a bathing session and a woman from Tamil Nadu was caught between them. Dubare and Harangi were both shut the next day.'], ['Until September', 'The state wrote new rules', 'Every elephant camp in Karnataka now keeps visitors behind a barrier. Bathing, feeding and touching are not allowed.'], ['20 September', 'Dubare opened again', 'Mornings only at first, with tickets at ₹140 and ₹160.'], ['28 November', 'Evenings came back', 'The 4 to 5:30 PM session started. Reports since then give the higher fee you see above.']])}<p class="fine">If the camp is closed on your day, <a href="/harangi-dam-elephant-camp/">Harangi</a> has elephants too, and <a href="/places-to-visit-near-dubare-elephant-camp/">these places are close by</a>.</p>`)}
${panel(`${head('Get there early, and here is why', 'Each session takes a fixed number of people.')}${near([['Mornings fill up', 'Up to 150 people go in for each 45-minute turn, and there is time for only two or three turns. On a weekend, be at the counter by 9.'], ['Evenings are capped too', 'About 400 people are let in between 4 and 5:30 PM. It is the newer session, so fewer visitors plan for it.'], ['The river decides', 'You cross the Kaveri by boat. High water in the monsoon can stop the boats, and in a dry March the river can fall very low.'], ['Old pages will mislead you', 'Many travel sites still sell elephant bathing and older ticket prices. If a page mentions scrubbing an elephant, it was written before May 2026.']])}`)}
${panel(`${head('The road to Dubare', `Kushalnagar to the jetty is ${km('kushalnagar', 'dubare')}. The camp is on the far bank, so you park on this side.`)}${stones('Kilometres from Kushalnagar bus stand to Dubare', [['Kushalnagar', 0, 'nh'], ['Nisargadhama', road('kushalnagar', 'nisargadhama'), 'nh'], ['Guddehosur, turn left', road('kushalnagar', 'guddehosur'), 'nh'], ['Hornbill Adventure Coorg', road('kushalnagar', 'park'), 'sh', 1], ['Dubare jetty', road('kushalnagar', 'dubare'), 'sh']])}<p class="fine">Yellow stones are on the Madikeri highway, NH 275. Green ones are on the Siddapura road, SH 91.</p>`, '.6,.9')}
${park('You pass us on the way', [`Hornbill Adventure Coorg is on the same road, ${km('park', 'dubare')} before the jetty. Go to the 9:30 session, then play until lunch. Or play from 2 PM and reach the counter before 4.`, `A guided ${quad} is ${rs('quad')} a person. ${ball.replace('paintball</a>', 'Paintball</a>')} is ${rs('paintball')} and ${bow} is ${rs('archery')}.`], 'Hi Hornbill Adventure Coorg! We are visiting Dubare Elephant Camp and would like to play before or after. Which times are free?')}`,
    faq: [['Is Dubare Elephant Camp open today?', 'Any day but Tuesday, usually yes: 9:30 to 11:30 AM and 4 to 5:30 PM. It reopened on 20 September 2026, and evening visits started again at the end of November. It may also close when the river is high.'], ['Can you still bathe or feed the elephants at Dubare?', 'No. Touching, feeding and bathing elephants stopped in 2026 at the elephant camps in Karnataka. You watch from behind a barrier.'], ['Can we book Dubare tickets online?', 'We found no official online ticket for a day visit. Private sites take bookings for stays and packages, which is a different thing. Buy yours at the counter on the day, and arrive before the session starts.'], ['What is the entry fee?', 'Reports from December 2026 give about ₹200 on working days and ₹230 on holidays, with the boat included. It was ₹140 and ₹160 when the camp reopened in September, so expect it to change.'], ['How much time do we need?', 'About an hour and a half with the boat and the queue. The visit itself is about 45 minutes.'], ['Which is better, morning or evening?', 'Morning gives you more turns and cooler air. Evening suits people who drive in from Bengaluru or Mysuru the same day.'], ['Can we go river rafting at Dubare?', 'Private operators run rafts when the river is right for it. It depends on the water, so ask at the jetty. Hornbill Adventure Coorg does not offer rafting.']],
    next: ['/places-to-visit-near-dubare-elephant-camp/', '/dubare-or-harangi-elephant-camp/', '/chiklihole-reservoir/', '/kn/dubare-ane-shibira/'], sources: ['dh', 'clash', 'daiji', 'kf', 'cnbc', 'travelsa', 'osm'],
  });

  /* ---------------- 2. After Dubare ---------------- */
  guide({
    path: '/places-to-visit-near-dubare-elephant-camp/', crumb: 'Near Dubare', film: { from: 116, to: 126 }, footer: 'Places near Dubare', short: 'What to do next, with road distances from the jetty.',
    title: 'Places to Visit near Dubare Elephant Camp, with Distances',
    description: `Finished at Dubare by 11? Hornbill Adventure Coorg is ${road('park', 'dubare')} km away, Chiklihole ${road('dubare', 'chiklihole')} km, Nisargadhama ${road('dubare', 'nisargadhama')} km and the Golden Temple ${road('dubare', 'golden')} km. Three ways to spend the rest of the day.`,
    h1: 'Places to visit near Dubare Elephant Camp', lead: 'The elephants take a morning. These places fill the rest of the day, nearest first.',
    wa: 'Hi Hornbill Adventure Coorg! We will be at Dubare in the morning and would like to come to you after. Which times are free?', endline: 'Five kilometres to go',
    sections: `
${panel(`${head('How far is everything?', 'By road, from the Dubare jetty.')}${table(['Place', 'Distance', 'Time to keep', 'Good for'], [
      ['<a href="/">Hornbill Adventure Coorg</a>', `${road('dubare', 'park')} km`, '2 to 3 hours', 'Quad bikes, mud karts, paintball, archery'],
      ['<a href="/chiklihole-reservoir/">Chiklihole Reservoir</a>', `${road('dubare', 'chiklihole')} km`, '45 minutes', 'Quiet water and sunset'],
      ['<a href="/nisargadhama-coorg/">Nisargadhama</a>', `${road('dubare', 'nisargadhama')} km`, '1 to 2 hours', 'Bamboo, deer and a hanging bridge'],
      ['Kushalnagar town', `${road('dubare', 'kushalnagar')} km`, 'Lunch', 'Food, spices, buses'],
      ['<a href="/harangi-dam-elephant-camp/">Harangi</a>', `${road('dubare', 'harangi')} km`, '1 to 2 hours', 'Backwater and a second elephant camp'],
      ['<a href="/golden-temple-coorg/">Golden Temple, Bylakuppe</a>', `${road('dubare', 'golden')} km`, '1 to 2 hours', 'Tall golden statues, Tibetan food'],
      ['Madikeri', `${road('dubare', 'madikeri')} km`, 'Half a day', 'Fort, viewpoints, Abbey Falls']])}`, '.15,.5')}
${panel(`${head('Pick the time you have')}${day([['2 hours', 'Stay on the same road', `Drive ${road('dubare', 'park')} km back towards Kushalnagar and stop at Hornbill Adventure Coorg. A ${quad} and a few arrows fit before lunch.`], ['Half a day', 'Add water', `Play first, then go on to Chiklihole, ${km('park', 'chiklihole')} from the park. Carry snacks and water, because there is no shop there. Leave before dark.`], ['A full day', 'Cross to Bylakuppe', `Have lunch in Kushalnagar and reach the Golden Temple by 3 PM. Nisargadhama is on the way back, but it closes at about 5, so pick one of the two if you started late.`]])}`, '.6,.9')}
${park('The nearest stop is a muddy one', [`Six games, ${km('park', 'dubare')} from the jetty, open from 9 AM to 8 PM every day. If the elephants were calm, this is the other half of the day.`, `For four people, a quad ride and archery for everyone comes to ${total(['quad', 'archery'], 4)}.`], 'Hi Hornbill Adventure Coorg! We will be at Dubare in the morning and would like to come to you after. Which times are free?', 'a-kart')}`,
    faq: [['What is the closest thing to do near Dubare?', `Hornbill Adventure Coorg, ${km('park', 'dubare')} by road, on the way back to Kushalnagar. Chiklihole Reservoir is ${km('dubare', 'chiklihole')} away.`], ['How far is the Golden Temple from Dubare?', `${km('dubare', 'golden').replace('a', 'A')} by road, through Kushalnagar.`], ['Can we see Dubare and Madikeri in one day?', `Yes. They are ${km('dubare', 'madikeri')} apart. Go to Dubare for the morning session, then Madikeri after lunch.`], ['Is there food near Dubare?', 'There are small shops and restaurants near the jetty. Kushalnagar has more choice.']],
    next: ['/dubare-elephant-camp-timings/', '/kushalnagar-tourist-places/', '/chiklihole-reservoir/', '/golden-temple-coorg/'], sources: ['osm', 'travelsa', 'golden'],
  });

  /* ---------------- 3. Dubare or Harangi ---------------- */
  guide({
    path: '/dubare-or-harangi-elephant-camp/', crumb: 'Dubare or Harangi', film: { from: 128, to: 138 }, short: 'Two elephant camps near Kushalnagar, side by side.',
    title: 'Dubare or Harangi Elephant Camp: Which One to Visit?',
    description: 'Dubare has the boat crossing and guided batches. Harangi is quieter, with a walk and a backwater. Compare hours, fees, distance and rules after the 2026 changes.',
    h1: 'Dubare or Harangi elephant camp?', lead: 'Pick Dubare for the boat ride and a guided visit. Pick Harangi for fewer people and a wide backwater. The rules are the same at both.',
    wa: 'Hi Hornbill Adventure Coorg! We are visiting an elephant camp and would like to play the same day. Which times are free?', endline: 'Then pick your side in paintball',
    sections: `
${panel(`${head('Side by side')}${table(['', 'Dubare', 'Harangi'], [
      ['Morning', '9:30 to 11:30 AM', 'From about 9 AM'], ['Evening', '4 to 5:30 PM', 'From about 4 PM'], ['Fee', 'About ₹200 to ₹230, boat included', 'About ₹50 to ₹80, parking extra'],
      ['Getting in', 'A short boat ride across the Kaveri', 'A walk of about 1 km from the parking, partly uphill'], ['From Kushalnagar', `${road('kushalnagar', 'dubare')} km`, `${road('kushalnagar', 'harangi')} km`], ['From Hornbill Adventure Coorg', `${road('park', 'dubare')} km`, `${road('park', 'harangi')} km`],
      ['Crowd', 'The famous one. Weekends are busy', 'Usually quieter'], ['Also there', 'The river, small shops', 'Tree park, pedal boats, a sunset point']], 'pairs')}<p class="fine">Harangi&rsquo;s hours and fee differ from site to site. Take these as a guide and ask at the gate.</p>`, '.15,.5')}
${panel(two(`<h2>What both camps ask of you</h2><p>The state wrote one set of rules for every elephant camp in 2026. Harangi opened again on 3 September and Dubare on 20 September.</p>${ticks(['Watch from the barrier, at least 10 metres away.', 'No touching, feeding, bathing or close selfies.', 'Visits run in batches of 45 to 60 minutes.', 'Each camp takes one rest day a week. Ask which day before you go.'])}`,
    `<h2>So, which one?</h2><h3 class="gap">Go to Dubare if</h3><p>you want the river crossing, you like a guide to explain things, or you are staying on the Siddapura road.</p><h3 class="gap">Go to Harangi if</h3><p>you dislike queues, you want an evening by the water, or someone in the group is nervous about boats.</p><h3 class="gap">Skip the second one</h3><p>Both show you elephants from a distance. One camp a trip is enough for most people.</p>`), '.6,.9')}
${park('One camp, then something loud', [`Hornbill Adventure Coorg sits between the two, ${km('park', 'dubare')} from Dubare and ${km('park', 'harangi')} from Harangi.`, `${ball.replace('paintball</a>', 'Paintball</a>')} is ${rs('paintball')} for 60 balls. If nobody wants to be shot at, a target round is ${rs('target')}.`], 'Hi Hornbill Adventure Coorg! We are visiting an elephant camp and would like to play the same day. Which times are free?', 'a-paintball')}`,
    faq: [['Which elephant camp is less crowded?', 'Harangi, going by what visitors write. Dubare is better known and fills up on weekends.'], ['Can you feed elephants at Harangi?', 'No. The 2026 rules stop visitors from touching, feeding and bathing elephants at Harangi as well as Dubare.'], ['Can we go up on Harangi Dam?', 'The top of the dam has been closed to visitors since May 2025, by local reports. The tree park, the sunset point and the backwater are separate from it.'], ['How far apart are Dubare and Harangi?', `${km('dubare', 'harangi').replace('a', 'A')} by road.`]],
    next: ['/dubare-elephant-camp-timings/', '/harangi-dam-elephant-camp/', '/places-to-visit-near-dubare-elephant-camp/', '/coorg-with-family/'], sources: ['dh', 'som', 'harangi', 'travelsa', 'dreamy', 'osm'],
  });

  /* ---------------- 3b. Harangi ---------------- */
  guide({
    path: '/harangi-dam-elephant-camp/', crumb: 'Harangi', film: { from: 134, to: 144 }, footer: 'Harangi Dam and elephants', published: RECHECKED, updated: RECHECKED, short: 'What is open at the dam, the elephant camp hours and the backwater.',
    title: 'Harangi Dam and Elephant Camp: Timings, Fee, Distance',
    description: `Harangi Elephant Camp opens from about 9 to 11 AM and 4 to 5:30 PM, for about ₹50 to ₹80. The dam top is closed to visitors. ${road('kushalnagar', 'harangi')} km from Kushalnagar.`,
    h1: 'Harangi Dam and elephant camp', lead: 'Elephants from about 9 to 11 AM and 4 to 5:30 PM, then a wide backwater to watch the sun go down over. The top of the dam itself is closed.',
    wa: 'Hi Hornbill Adventure Coorg! We are going to Harangi in the evening and would like to play before that. Which times are free?', endline: 'Play at two. Sunset at Harangi',
    sections: `
${panel(two(`<h2>Elephant camp: timings and fee</h2>${facts([['Morning', 'About 9 to 11 AM'], ['Evening', 'About 4 to 5:30 PM'], ['Entry fee', 'About ₹50 to ₹80 for an adult. Less for a child, and parking is extra'], ['Rest day', 'One day a week by the state rules. We could not find the day in print, so ask before you go'], ['Walk', 'About 1 km from the parking to the elephants, partly uphill'], ['Time to keep', '1 to 2 hours, more with the sunset']])}<p class="fine">Harangi has no hours or fee on a government page, and travel sites differ a little. The board at the gate has the last word.</p>`,
    `<h2>What is open at the dam</h2>${table(['Part', 'Now'], [['Top of the dam', 'Closed to visitors since May 2025. We found no news of it opening again'], ['Garden and fountain in front', 'Shut in May 2025 as well. A December 2026 guide lists them again, 9 AM to 7:30 PM for about ₹30. Ask at the gate'], ['Tree park and elephant camp', 'Open. The camp came back on 3 September 2026'], ['Sunset point', 'Open, with benches facing the backwater'], ['Pedal boats', 'On the backwater, when they run']], 'pairs')}`), '.15,.5')}
${panel(`${head('What you will see')}${near([['The elephants', 'The camp opened in August 2022 on 40 acres of forest land, with 15 elephants moved from Dubare. You watch from behind a barrier, at least 10 metres back. No touching, feeding, bathing or close selfies.'], ['The backwater', 'The reservoir spreads out behind an 846-metre dam on the Harangi, a river that joins the Kaveri. It is fullest from July to September.'], ['The tree park', 'It sits beside the water, next to the camp. A good place to wait for the 4 PM session.'], ['Boats and paddling', 'The district website lists pedal boats on the backwater. Private operators also sell kayaking and speed boat rides. Ask for the price, the time and a life jacket before you pay.']])}`)}
${panel(`${head('How to get there', `${km('kushalnagar', 'harangi').replace('a', 'A')} north of Kushalnagar bus stand. An auto or a taxi is easier than waiting for a bus.`)}${table(['From', 'Distance'], [['Kushalnagar bus stand', `${road('kushalnagar', 'harangi')} km`], ['Nisargadhama', `${road('nisargadhama', 'harangi')} km`], ['<a href="/">Hornbill Adventure Coorg</a>', `${road('park', 'harangi')} km`], ['Golden Temple, Bylakuppe', `${road('golden', 'harangi')} km`], ['Dubare Elephant Camp', `${road('dubare', 'harangi')} km`], ['Madikeri', `${road('madikeri', 'harangi')} km`]])}`, '.6,.9')}
${panel(`${head('An easy half day')}${day([['2 PM', 'Play first', `Hornbill Adventure Coorg is ${km('park', 'harangi')} away. A ${quad} is ${rs('quad')}, and ${bow} is ${rs('archery')} for eight arrows.`], ['3:30 PM', 'Drive to Harangi', 'Allow half an hour, and another fifteen minutes for the walk in.'], ['4:15 PM', 'Elephants', 'The evening session. Cooler for you and for them.'], ['5:30 PM', 'Sunset point', 'Take a bench by the water. Start back before the road gets dark.']])}`)}
${park('Coming in the morning instead?', [`See the elephants at 9, then drive to us. We open at 9 AM and close at 8 PM, every day.`, `For two people, a ${quad} and ${ball} come to ${total(['quad', 'paintball'], 2)}.`], 'Hi Hornbill Adventure Coorg! We are going to Harangi and would like to play the same day. Which times are free?', 'a-quad')}`,
    faq: [['Is Harangi Dam open to the public?', 'The top of the dam has been closed to visitors since May 2025. The tree park, the elephant camp and the sunset point by the backwater are separate from it, and those are open.'], ['What are the Harangi Elephant Camp timings?', 'About 9 to 11 AM and 4 to 5:30 PM. It takes one rest day a week, so ask before you drive out.'], ['What is the entry fee at Harangi?', 'Recent guides give ₹50 to ₹80 for an adult at the elephant camp, with parking extra.'], ['When is Harangi full of water?', 'Usually from July to September, when the monsoon fills the reservoir. We do not track the daily level.'], ['Which is better, Harangi or Dubare?', 'Harangi is quieter and has the sunset. Dubare has the boat ride across the Kaveri and a guide for every group. The rules are the same.'], ['How far is Harangi from Madikeri?', `${km('madikeri', 'harangi').replace('a', 'A')} by road.`]],
    next: ['/dubare-or-harangi-elephant-camp/', '/dubare-elephant-camp-timings/', '/nisargadhama-coorg/', '/kushalnagar-tourist-places/'], sources: ['harangi', 'som', 'damshut', 'travelsa', 'dreamy', 'trawell', 'dam', 'osm'],
  });

  /* ---------------- 4. Chiklihole ---------------- */
  guide({
    path: '/chiklihole-reservoir/', crumb: 'Chiklihole', film: { from: 108, to: 118 }, short: 'Quiet water, no ticket and no shop.',
    title: 'Chiklihole Reservoir, Coorg: Timings, Distance and When to Go',
    description: `Chiklihole is a small, quiet reservoir ${road('kushalnagar', 'chiklihole')} km from Kushalnagar and ${road('park', 'chiklihole')} km from Hornbill Adventure Coorg. Free to visit in daylight. When the water spills, what to carry and how to get there.`,
    h1: 'Chiklihole Reservoir', lead: 'A small dam with a curved wall, a meadow on one side and forest on the other. It costs nothing, and most of the day hardly anyone is there.',
    wa: 'Hi Hornbill Adventure Coorg! We are going to Chiklihole and would like to play before that. Which times are free?', endline: 'Mud first. Sunset after',
    sections: `
${panel(two(`<h2>The short version</h2>${facts([['Entry', 'Free'], ['Hours', 'Daylight. Most listings say 8 or 9 AM to 5 PM'], ['Time to keep', '30 to 60 minutes'], ['Best light', 'The last hour before sunset'], ['Best water', 'July to October, when it is full'], ['There is no', 'Shop, café or toilet']])}`,
    `<h3>What you will see</h3><p>The dam has no gates. When the reservoir is full, the water slides over the curved wall by itself, all along its length. In the dry months the wall stands bare and the meadow is the reason to go.</p><h3 class="gap">Say it like this</h3><p>Chikli-holey. &ldquo;Hole&rdquo; is the Kannada word for a stream, and this one runs down to the Kaveri.</p>`), '.15,.5')}
${panel(`${head('Go prepared', 'There is nothing to buy and nobody on watch.')}${near([['Carry', 'Water, a snack and a bag for your rubbish. Take everything back with you.'], ['Stay out of the water', 'The stone near the wall is slippery and the reservoir gets deep. It is a place for looking, not for swimming.'], ['After rain', 'The last stretch of road is narrow. Drive slowly, and expect leeches in the grass between June and September.'], ['Before dark', 'The road runs through forest without lights. Start back while you can still see.']])}`)}
${panel(`${head('How far is it?', 'By road. The turning is off the Kushalnagar to Siddapura road.')}${table(['From', 'Distance'], [['Hornbill Adventure Coorg', `${road('park', 'chiklihole')} km`], ['Dubare Elephant Camp', `${road('dubare', 'chiklihole')} km`], ['Kushalnagar bus stand', `${road('kushalnagar', 'chiklihole')} km`], ['Harangi', `${road('harangi', 'chiklihole')} km`], ['Golden Temple, Bylakuppe', `${road('golden', 'chiklihole')} km`], ['Madikeri', `${road('madikeri', 'chiklihole')} km`]])}`, '.6,.9')}
${park('A good last stop after the games', [`The stream from Chiklihole meets the Kaveri close to our park. Play from 2 PM, drive ${road('park', 'chiklihole')} km and you have the best light of the day.`, `Wash up here first. There are no taps at the reservoir. A ${kart} ride is ${rs('kart')} for two.`], 'Hi Hornbill Adventure Coorg! We are going to Chiklihole and would like to play before that. Which times are free?', 'a-kart')}`,
    faq: [['Is there an entry fee at Chiklihole?', 'No. Recent listings all say it is free.'], ['When does the water flow over the wall?', 'When the reservoir is full, usually from July into October. It depends on that year’s rain.'], ['Can we swim or go boating at Chiklihole?', 'Do not swim there. I would not count on boats either: recent guides mention none.'], ['Is Chiklihole worth visiting in summer?', 'For the quiet and the sunset, yes. For the water over the wall, no. Go after the monsoon for that.']].map(([q, a]) => [q, a.replace('I would not count on boats either: recent guides mention none.', 'Recent guides mention no boats either.')]),
    next: ['/places-to-visit-near-dubare-elephant-camp/', '/dubare-elephant-camp-timings/', '/best-time-to-visit-coorg/', '/kushalnagar-tourist-places/'], sources: ['chikli', 'travelsa', 'dreamy', 'osm'],
  });

  /* ---------------- 5. Kushalnagar list ---------------- */
  guide({
    path: '/kushalnagar-tourist-places/', crumb: 'Kushalnagar places', film: { from: 104, to: 114 }, footer: 'Kushalnagar places and distances', short: 'Every stop around town, with the distance to each.',
    title: 'Kushalnagar Tourist Places: List with Distance and Entry Fee',
    description: 'Eight places to visit around Kushalnagar with the road distance from the bus stand, entry fee, hours and time to keep: Golden Temple, Nisargadhama, Dubare, Harangi and more.',
    h1: 'Kushalnagar tourist places, with distances', lead: 'Eight stops within 15 km of the bus stand. Sort them by road, not by fame, and you can see four in a day.',
    alternates: [['en-IN', '/kushalnagar-tourist-places/'], ['kn', '/kn/kushalnagar-pravasi-sthalagalu/']],
    wa: 'Hi Hornbill Adventure Coorg! We are staying near Kushalnagar and would like to come and play. Which times are free?', endline: 'Leave room for the muddy one',
    sections: `
${panel(`${head('The list', 'Road distance from Kushalnagar bus stand.')}${table(['Place', 'Distance', 'Entry', 'Hours'], [
      ['<a href="/nisargadhama-coorg/">Nisargadhama</a>', `${road('kushalnagar', 'nisargadhama')} km`, 'About ₹60 to ₹80', '9 AM to 5 PM'],
      ['<a href="/golden-temple-coorg/">Golden Temple, Bylakuppe</a>', `${road('kushalnagar', 'golden')} km`, 'Free', '9 AM to 6 PM is safe'],
      ['<a href="/">Hornbill Adventure Coorg</a>', `${road('kushalnagar', 'park')} km`, 'Pay per game', '9 AM to 8 PM'],
      ['<a href="/harangi-dam-elephant-camp/">Harangi Dam and tree park</a>', `${road('kushalnagar', 'harangi')} km`, 'Small fee', 'Daytime'],
      ['<a href="/dubare-or-harangi-elephant-camp/">Harangi Elephant Camp</a>', `${road('kushalnagar', 'harangi')} km`, 'About ₹50 to ₹80', 'From 9 AM and from 4 PM'],
      ['<a href="/dubare-elephant-camp-timings/">Dubare Elephant Camp</a>', `${road('kushalnagar', 'dubare')} km`, 'About ₹200 to ₹230', '9:30 to 11:30 AM, 4 to 5:30 PM'],
      ['<a href="/chiklihole-reservoir/">Chiklihole Reservoir</a>', `${road('kushalnagar', 'chiklihole')} km`, 'Free', 'Daylight'],
      ['Sera Jey and Sera Mey monasteries', 'About 8 km', 'Ask at the gate', 'Daytime']])}`, '.15,.5')}
${panel(`${head('Two roads, two half days', 'Almost everything sits on one of two roads. Do one before lunch and one after.')}${stones('The Siddapura road side, km from Kushalnagar', [['Kushalnagar', 0, 'nh'], ['Nisargadhama', road('kushalnagar', 'nisargadhama'), 'nh'], ['Hornbill Adventure Coorg', road('kushalnagar', 'park'), 'sh', 1], ['Dubare', road('kushalnagar', 'dubare'), 'sh'], ['Chiklihole', road('kushalnagar', 'chiklihole'), 'by']])}${near([['South: river and forest', 'Nisargadhama, Hornbill Adventure Coorg, Dubare and Chiklihole are all this way. Start with the elephants at 9:30 AM, because they keep the strictest hours.'], ['East: Bylakuppe', `The Golden Temple and the Sera monasteries are across the river in Mysuru district, ${km('kushalnagar', 'golden')} and more from the bus stand. Quieter after 3 PM.`], ['North: Harangi', `The reservoir, the tree park and the second elephant camp are ${km('kushalnagar', 'harangi')} out. Best kept for an evening.`], ['Further out', `Madikeri is ${km('kushalnagar', 'madikeri')} away. Keep a second day for it.`]])}`, '.6,.9')}
${park('Our stop on the list', [`Hornbill Adventure Coorg is ${km('kushalnagar', 'park')} from the bus stand, on the road to Dubare. Quad bikes, mud karts, paintball, archery and air rifle, each with its own price.`, 'We are open until 8 PM, later than anything else on this list, so we fit at the end.'], 'Hi Hornbill Adventure Coorg! We are staying near Kushalnagar and would like to come and play. Which times are free?', 'a-archery')}`,
    faq: [['Is Kushalnagar part of Coorg?', 'Yes. Kushalnagar is a town in Kodagu district, which is also called Coorg. For most people coming from Mysuru or Bengaluru it is the first town in Coorg.'], ['Can we see Kushalnagar in one day?', 'Yes. Dubare, one more stop, the Golden Temple and an evening at the park make a full day.'], ['Which places are free?', 'The Golden Temple and Chiklihole Reservoir.'], ['Can we get around by auto?', 'Yes, for the places near town. For Dubare, Chiklihole and Hornbill Adventure Coorg, agree on a return fare or hire a taxi for the day, because you may not find one to come back in.'], ['Is there a waterfall near Kushalnagar?', `Not a big one right by the town. Abbey Falls, near Madikeri, is ${km('kushalnagar', 'abbey')} away.`]],
    next: ['/things-to-do-near-kushalnagar/', '/dubare-elephant-camp-timings/', '/nisargadhama-coorg/', '/kn/kushalnagar-pravasi-sthalagalu/'], sources: ['travelsa', 'dreamy', 'golden', 'chikli', 'dh', 'osm'],
  });

  /* ---------------- 6. Nisargadhama ---------------- */
  guide({
    path: '/nisargadhama-coorg/', crumb: 'Nisargadhama', film: { from: 112, to: 122 }, short: 'The bamboo island: hours, fee and how long to stay.',
    title: 'Nisargadhama, Coorg: Timings, Entry Fee and What Is Inside',
    description: 'Kaveri Nisargadhama is open about 9 AM to 5 PM. Expect ₹60 to ₹80 at the gate, not the ₹10 on old pages. The bridge, the deer, the bamboo and what is close by.',
    h1: 'Nisargadhama: timings, fee and what is inside', lead: 'A 64-acre island in the Kaveri, reached by a hanging bridge. Open from about 9 AM to 5 PM.',
    wa: 'Hi Hornbill Adventure Coorg! We are visiting Nisargadhama and would like to play after. Which times are free?', endline: 'From the island to the mud',
    sections: `
${panel(two(`<h2>At the gate</h2>${facts([['Hours', 'About 9 AM to 5 PM'], ['Entry', 'About ₹60 on weekdays and ₹80 on weekends'], ['Extra', 'Bird park and boating, when they run'], ['Time to keep', '1 to 2 hours'], ['Where', `On the Madikeri highway, ${km('kushalnagar', 'nisargadhama')} from Kushalnagar`]])}`,
    `<h3>Why every site gives a different price</h3><p>Pages written years ago still say ₹10. Visitors and guides in late 2026 report ₹60 to ₹80 for an adult and less for a child. Carry small notes and trust the board at the gate.</p><h3 class="gap">Inside</h3>${ticks(['A hanging bridge over a narrow arm of the river.', 'Paths through tall bamboo, cool even at noon.', 'A deer enclosure and a bird park.', 'Shops with spices, snacks and handmade things near the gate.'])}`), '.15,.5')}
${panel(`${head('Make it easy')}${near([['Come at 9 or after 3', 'Tour buses arrive in the late morning, and the bridge gets a queue.'], ['Wear shoes that grip', 'The paths are earth and stay damp under the bamboo.'], ['With small children', 'It is flat and shady, so it suits short legs. Keep hold of hands on the bridge and by the river.'], ['In the monsoon', 'Parts may close when the river is high. Ask before you buy tickets.']])}`)}
${panel(`${head('Go on from here', 'By road from the gate.')}${stones('Kilometres from Nisargadhama', [['Nisargadhama', 0, 'nh'], ['Hornbill Adventure Coorg', road('nisargadhama', 'park'), 'sh', 1], ['Harangi', road('nisargadhama', 'harangi'), 'by'], ['Golden Temple', road('nisargadhama', 'golden'), 'by'], ['Dubare', road('nisargadhama', 'dubare'), 'sh']])}<p class="fine">These are separate drives from Nisargadhama, not one road.</p>`, '.6,.9')}
${park('Ten minutes down the river', [`Take the Siddapura road at Guddehosur, just past Nisargadhama. Hornbill Adventure Coorg is ${km('park', 'nisargadhama')} away.`, `Two hours here fits a ${quad}, a ${kart} ride and ten shots with the ${rifle}. For two people that is ${total(['quad', 'kart', 'rifle'], 2)}.`], 'Hi Hornbill Adventure Coorg! We are visiting Nisargadhama and would like to play after. Which times are free?', 'a-rifle')}`,
    faq: [['What is the entry fee for Nisargadhama?', 'About ₹60 on weekdays and ₹80 on weekends for an adult in December 2026, going by recent guides. The bird park has its own ticket.'], ['How much time do we need?', 'One hour for the bridge, the bamboo and the deer. Two if you add the bird park.'], ['Is Nisargadhama good for kids?', 'Yes. It is flat, shaded and has animals to see. Watch them near the water.'], ['Which is closer to Nisargadhama, Dubare or the Golden Temple?', `The Golden Temple, at ${km('nisargadhama', 'golden')}. Dubare is ${km('nisargadhama', 'dubare')}.`]],
    next: ['/kushalnagar-tourist-places/', '/golden-temple-coorg/', '/coorg-with-family/', '/dubare-elephant-camp-timings/'], sources: ['dreamy', 'travelsa', 'osm'],
  });

  /* ---------------- 7. Golden Temple ---------------- */
  guide({
    path: '/golden-temple-coorg/', crumb: 'Golden Temple', film: { from: 98, to: 108 }, short: 'Hours, manners and the drive on to Dubare.',
    title: 'Golden Temple Coorg: Timings, Entry and Distance to Dubare',
    description: `The Golden Temple at Bylakuppe is free. Come between 9 AM and 6 PM. It is ${road('kushalnagar', 'golden')} km from Kushalnagar and ${road('dubare', 'golden')} km from Dubare. What to see, how to behave and what to do next.`,
    h1: 'Golden Temple, Bylakuppe: timings and tips', lead: 'Entry is free. Come between 9 AM and 6 PM, and keep an hour or more.',
    wa: 'Hi Hornbill Adventure Coorg! We are visiting the Golden Temple and would like to come to you the same day. Which times are free?', endline: 'Quiet morning. Loud afternoon',
    sections: `
${panel(two(`<h2>Plan the visit</h2>${facts([['Entry', 'Free'], ['Hours', '9 AM to 6 PM by Karnataka Tourism. The monastery itself says 7 AM to 7 PM'], ['Time to keep', '1 to 2 hours'], ['Also called', 'Namdroling Monastery'], ['Where', `Bylakuppe, ${km('kushalnagar', 'golden')} from Kushalnagar bus stand`]])}`,
    `<h3>What you are looking at</h3><p>Namdroling is a teaching monastery of the Nyingma school, founded in 1963 by Penor Rinpoche after he left Tibet. The golden hall opened in 1999. Inside, a huge gilded Buddha sits between Guru Padmasambhava and Amitayus.</p><p class="gap">It is not in Coorg at all, strictly speaking. Bylakuppe is just across the Kaveri, in Mysuru district.</p>`), '.15,.5')}
${panel(two(`<h2>Good manners</h2>${ticks(['Cover shoulders and knees, and leave your shoes outside the hall.', 'Walk clockwise, the way the monks do.', 'Speak softly. People are studying and praying here, every day.', 'Do not touch the statues or the paintings.', 'Ask before you photograph a monk.'])}`,
    `<h3>A word for foreign visitors</h3><p>Bylakuppe is a protected area. Foreign passport holders need a permit from the Ministry of Home Affairs, and it takes weeks, so sort it out before you travel. Indian citizens need nothing.</p><h3 class="gap">Eat before you leave</h3><p>The lanes around the monastery sell momos and thukpa. It is the best reason to time your visit near lunch.</p>`))}
${panel(`${head('From the Golden Temple to&hellip;', 'By road.')}${table(['Place', 'Distance'], [['Kushalnagar bus stand', `${road('golden', 'kushalnagar')} km`], ['Nisargadhama', `${road('golden', 'nisargadhama')} km`], ['Hornbill Adventure Coorg', `${road('golden', 'park')} km`], ['Harangi', `${road('golden', 'harangi')} km`], ['Dubare Elephant Camp', `${road('golden', 'dubare')} km`], ['Madikeri', `${road('golden', 'madikeri')} km`], ['Mysuru', `${road('golden', 'mysuru')} km`]])}`, '.6,.9')}
${park('On to Dubare? Stop halfway', [`Hornbill Adventure Coorg is on the way, ${km('golden', 'park')} from the temple and ${road('park', 'dubare')} km short of the elephants.`, `Leave the temple by 12, eat in Kushalnagar and play from 2 PM. The evening session at Dubare starts at 4.`], 'Hi Hornbill Adventure Coorg! We are visiting the Golden Temple and would like to come to you the same day. Which times are free?', 'a-target')}`,
    faq: [['Is there an entry fee for the Golden Temple in Coorg?', 'No. Entry is free.'], ['What are the prayer times?', 'Visitors often report prayers at around 1 PM. The monks also gather early in the morning. Times change with the calendar, so ask when you arrive.'], ['How far is the Golden Temple from Dubare?', `${km('golden', 'dubare').replace('a', 'A')} by road, through Kushalnagar.`], ['How far is the Golden Temple from Madikeri?', `${km('golden', 'madikeri').replace('a', 'A')} by road.`], ['Is the Golden Temple open on Sunday?', 'Yes. It is open every day, and Sundays are the busiest.']],
    next: ['/kushalnagar-tourist-places/', '/mysore-to-coorg-one-day-trip/', '/dubare-elephant-camp-timings/', '/nisargadhama-coorg/'], sources: ['golden', 'incredible', 'travelsa', 'osm'],
  });

  /* ---------------- 8. Adventure park: what the money buys ---------------- */
  const combos = [['Take it easy', ['archery', 'rifle', 'target'], 'Three quiet games, no mud'], ['One big one', ['quad'], 'The 1.3 km ride with a guide'], ['Fast and steady', ['quad', 'kart', 'archery'], 'A ride, three laps and eight arrows'], ['Match day', ['paintball', 'quad'], 'Sixty balls each, then the quads'], ['The lot', ['quad', 'kart', 'paintball', 'target', 'archery', 'rifle'], 'Every game in the park']];
  const names = (ids) => ids.map((id) => G[id].name.toLowerCase()).join(', ').replace(/^./, (c) => c.toUpperCase());
  guide({
    path: '/adventure-park-in-coorg/', crumb: 'Adventure park', film: { from: 4, to: 14 }, footer: 'What a visit costs', short: 'What ₹500, ₹1,000 or the lot gets you.',
    title: `Adventure Park in Coorg near Kushalnagar: Prices from ${rs('archery')}`,
    description: `Hornbill Adventure Coorg is an outdoor adventure park near Kushalnagar, Coorg. No gate ticket on the price list: pay for each game, from ${rs('archery')}. See what ₹500, ₹1,000 or a full day costs for two or four.`,
    h1: 'Adventure park in Coorg: what a visit costs', lead: `Six games near Kushalnagar, each with its own price, from ${rs('archery')} to ${rs('quad')} a person. Open every day, 9 AM to 8 PM.`,
    wa: 'Hi Hornbill Adventure Coorg! We would like to visit the park.\nPeople: \nDate: \nBudget: \nWhat would you suggest?', endline: 'Name a budget. We will fill it',
    sections: `
${panel(`${head('The price list', 'You pay for the games you play.')}${table(['Game', 'Price', 'You get'], GAMES.map((g) => [`<a href="${g.page}">${g.name}</a>`, `${rs(g.id)} ${t.who(g.id)}`, t.price(g.id).includes]))}`, '.15,.5')}
${panel(`${head('Five ways to spend it', 'Worked out from the price list. The mud kart is priced for two, so these totals count people in pairs.')}${table(['Plan', 'Each', 'For 2', 'For 4', 'Games'], combos.map(([n, ids, line]) => [`${n}<small>${line}</small>`, each(ids), total(ids, 2), total(ids, 4), names(ids)]), 'wide')}<p class="fine">Try your own mix in the <a href="/#plan">planner</a>. It writes the WhatsApp message for you.</p>`, '.6,.9')}
${panel(two(`<h2>How long does it take?</h2><p>That depends on who is ahead of you, so ask when you book. As a rough plan, keep an hour for one or two games and half a day for the lot with a group.</p><p class="gap">Come before 11 AM or after 4 PM for cooler air. Between 11 and 4 it is easier to find a gap on a weekday.</p>`,
    `<h2>What we don&rsquo;t have</h2><p>There is no zip line, no rope course and no rafting here. If that is what you came to Coorg for, our guide to <a href="/adventure-activities-in-coorg/">adventure activities in Coorg</a> says where to look.</p>`))}`,
    faq: [['Is there an entry fee?', 'The price list is per game. Ask on WhatsApp if you are bringing people who only want to watch.'], ['What is the cheapest thing to do?', `Archery and the air rifle, at ${rs('archery')} each per person.`], FAQ.book, FAQ.age, FAQ.pay, ['Where is the park?', `Near TGI Resort at Balgodu, ${km('kushalnagar', 'park')} from Kushalnagar bus stand and ${road('park', 'dubare')} km before Dubare Elephant Camp.`]],
    next: ['/adventure-activities-in-coorg/', '/things-to-do-in-coorg-with-friends/', '/team-outing-coorg/', '/quad-biking-coorg/'], sources: null,
  });

  /* ---------------- 9. Adventure activities, honestly ---------------- */
  guide({
    path: '/adventure-activities-in-coorg/', crumb: 'Adventure activities', film: { from: 24, to: 34 }, footer: 'Adventure activities in Coorg', short: 'What is where, what it costs and in which months.',
    title: 'Adventure Activities in Coorg: Where, When and What It Costs',
    description: 'Quad biking, paintball, rafting, zip line, jeep rides and treks in Coorg: which area each is in, the right season and typical prices. Written by a park near Kushalnagar.',
    h1: 'Adventure activities in Coorg', lead: 'Coorg is spread out, and each kind of adventure lives in its own corner. Choose the activity first, then the place to stay.',
    wa: 'Hi Hornbill Adventure Coorg! We would like to do quad biking and other games. Which times are free?', endline: 'Start with four wheels',
    sections: `
${panel(`${head('What is where', 'We run the first four. The rest belong to other people, and we get nothing for naming them.')}${table(['Activity', 'Area', 'Best months', 'Price'], [
      ['<a href="/quad-biking-coorg/">Quad biking</a>', 'Near Kushalnagar', 'All year. Heavy rain can pause it', `${rs('quad')} with us, 1.3 km`],
      ['<a href="/mud-kart-coorg/">Mud karting</a>', 'Near Kushalnagar', 'All year. Heavy rain can pause it', `${rs('kart')} for two with us`],
      ['<a href="/paintball-coorg/">Paintball</a>', 'Near Kushalnagar', 'All year', `${rs('paintball')} with us, 60 balls`],
      ['<a href="/archery-coorg/">Archery and air rifle</a>', 'Near Kushalnagar', 'All year', `${rs('archery')} each with us`],
      ['Zip line', 'Around Madikeri', 'October to May', '₹999 to ₹1,199 a line at The Quarry Adventures, booked ahead'],
      ['White-water rafting', 'Barapole river, south Coorg', 'June to September', 'Ask the operator'],
      ['Gentle rafting', 'Kaveri at Dubare', 'When the river has enough water', 'Ask at the jetty'],
      ['Jeep ride to Mandalpatti', 'From Madikeri', 'October to May', 'Per jeep. Agree on it first'],
      ['Trekking, such as Tadiandamol', 'Hills in the south and west', 'October to February', 'Forest entry fee, and a guide if you want one']], 'wide')}`, '.15,.5')}
${panel(two(`<h2>Plan it by season</h2><h3 class="gap">June to September</h3><p>The rivers are full, so this is the time for rafting. Hill treks are wet and some close. Our own games run in light rain and may stop in heavy rain.</p><h3 class="gap">October to February</h3><p>The showers fade in October. After that come dry paths and clear views. Everything is open, and weekends are busy.</p><h3 class="gap">March to May</h3><p>Hot by noon. Do the hills at sunrise and the games after 4 PM. The Kaveri can run too low for rafts. In March 2025 it nearly dried up at Dubare.</p>`,
    `<h2>Before you pay anyone</h2>${ticks(['Ask how long the ride is in kilometres or minutes. &ldquo;One round&rdquo; can mean anything.', 'Ask whether a guide or an instructor goes with you.', 'Check the helmet, harness or mask yourself, and ask for another if it is loose.', 'Ask what happens to your money if it rains.', 'For rafting and zip lines, ask about age and weight limits before you drive there.'])}`), '.6,.9')}
${park('Four of them, in one place', [`Hornbill Adventure Coorg has quad bikes, mud karts, paintball, archery and air rifle, ${km('kushalnagar', 'park')} from Kushalnagar and ${road('park', 'dubare')} km from Dubare.`, 'We don&rsquo;t have a zip line or ropes. If you see our name on a list that says so, it is out of date.'], 'Hi Hornbill Adventure Coorg! We would like to do quad biking and other games. Which times are free?')}`,
    faq: [['Which adventure activity is Coorg best known for?', 'White-water rafting on the Barapole in the monsoon, and trekking in the dry months. Quad biking is the easy one to add to a family trip in any season.'], ['Is there a zip line near Kushalnagar?', 'Not at Hornbill Adventure Coorg. The longer lines people write about are around Madikeri. Book before you go.'], ['Is bungee jumping available in Coorg?', 'We don’t know of a bungee site in Coorg. If someone offers one, ask who checks the equipment.'], ['What can beginners do?', 'A guided quad ride, mud karts, archery and air rifle need no experience. Tell the staff it is your first time.'], ['Can we do adventure activities in the rain?', 'Rafting needs the rain. For our games, light rain is fine and heavy rain can pause them. Message on the day.']],
    next: ['/adventure-park-in-coorg/', '/things-to-do-in-coorg-with-friends/', '/best-time-to-visit-coorg/', '/quad-biking-coorg/'], sources: ['quarry', 'dry', 'osm'],
  });

  /* ---------------- 10. With friends ---------------- */
  guide({
    path: '/things-to-do-in-coorg-with-friends/', crumb: 'With friends', film: { from: 46, to: 56 }, short: 'A day out for four to ten, with the cost a head.',
    title: 'Things to Do in Coorg with Friends: a One-Day Plan and Cost',
    description: `One day in Coorg with friends: elephants at 9:30, quad bikes and paintball by noon, sunset at Chiklihole. The timing, the driving and what it costs for 4, 6 or 8 people.`,
    h1: 'Things to do in Coorg with friends', lead: 'One day, one road, very little driving. Elephants, mud, a paintball match and a sunset, all within 7 km of each other.',
    wa: 'Hi Hornbill Adventure Coorg! We are a group of friends and would like to play paintball and ride the quads.\nPeople: \nDate: \nWhich times are free?', endline: 'Pick teams in the car',
    sections: `
${panel(`${head('The day', 'Works for four to ten people in one or two cars.')}${day([['9:30 AM', 'Elephants at Dubare', `Be at the counter by 9. The visit takes about 45 minutes, plus the boat. <a href="/dubare-elephant-camp-timings/">Hours and rules</a>`], ['11:30 AM', 'Quads and karts', `Drive ${road('park', 'dubare')} km to Hornbill Adventure Coorg. Ride the ${quad} first, while the track is in shade, then race the ${kart} in pairs.`], ['1 PM', 'Eat', 'Kushalnagar has the most choice. Eat light if you still have a match to play.'], ['2:30 PM', 'Paintball, best of three', `Two sides and 60 balls each. Losers buy the coffee. Anyone who would rather not be shot at gets the ${bow} lane.`], ['5 PM', 'Sunset at Chiklihole', `${road('park', 'chiklihole')} km away and free. Nothing is sold there, so bring the snacks. <a href="/chiklihole-reservoir/">What to expect</a>`]])}`, '.15,.55')}
${panel(`${head('What it costs', 'Games only. Add the Dubare ticket, lunch and fuel.')}${table(['Group', 'Quad and kart', 'Add paintball', 'Each'], [4, 6, 8].map((n) => [`${n} friends`, total(['quad', 'kart'], n), total(['quad', 'kart', 'paintball'], n), each(['quad', 'kart', 'paintball'])]))}<p class="fine">Karts are priced for two. With an odd number, ask how the park handles the last seat.</p>`, '.65,.9')}
${panel(two(`<h2>Settle it properly</h2><ol class="how"><li><b>Draw teams from a cap.</b> Couples and flatmates go on opposite sides.</li><li><b>Three events.</b> A paintball round, a pair of kart laps and one arrow each.</li><li><b>One point each.</b> If it is level, ten shots with the ${rifle} decide it.</li><li><b>The prize.</b> The losing side washes the car.</li></ol>`,
    `<h3>If it rains</h3><p>Between June and September, message us before you leave Dubare. Light rain makes the track more fun. Heavy rain can pause it.</p><h3 class="gap">If you have two days</h3><p>Spend the second in Madikeri, or follow our <a href="/bangalore-to-coorg-2-day-itinerary/">two-day plan from Bangalore</a>.</p><h3 class="gap">If you are more than ten</h3><p>Use the <a href="/team-outing-coorg/">group day plan</a> and send your number early.</p>`))}`,
    faq: [['What can friends do in Coorg in one day?', 'Watch the elephants at Dubare, ride quads, play paintball and see the sunset at Chiklihole. All four are on or near one road south of Kushalnagar.'], ['How much should we carry?', `For the games in this plan, about ${each(['quad', 'kart', 'paintball'])} a person when you come in pairs. Dubare is about ₹200 more.`], ['How many people do we need for paintball?', 'You need two sides, so at least two people. Six or more makes a better match.'], ['Does Coorg have nightlife?', 'Not much. Evenings are for the homestay and a bonfire. The park is open until 8 PM.'], FAQ.book],
    next: ['/adventure-park-in-coorg/', '/paintball-coorg/', '/bangalore-to-coorg-2-day-itinerary/', '/chiklihole-reservoir/'], sources: ['dh', 'cnbc', 'osm'],
  });

  /* ---------------- 11. Family ---------------- */
  guide({
    path: '/coorg-with-family/', crumb: 'With family', film: { from: 86, to: 96 }, short: 'Short drives, early nights and something for each age.',
    title: 'Coorg with Family and Kids: an Easy Plan around Kushalnagar',
    description: 'Coorg with children or parents, without long hill drives: where to base yourselves, what suits each age, and a slow day with elephants, an island and a few games.',
    h1: 'Coorg with family, the easy way', lead: 'Stay near Kushalnagar. The best stops are within 15 km, the roads are gentler than the hills, and nobody gets carsick.',
    wa: 'Hi Hornbill Adventure Coorg! We are coming as a family.\nAdults: \nChildren and their ages: \nDate: \nWhich games would suit us?', endline: 'Send us the ages. We will say what fits',
    sections: `
${panel(`${head('Who will enjoy what')}${table(['Place', 'Small children', 'Teenagers', 'Grandparents'], [
      ['<a href="/nisargadhama-coorg/">Nisargadhama</a>', 'Yes. Deer, birds, flat paths', 'For an hour', 'Yes, if the bridge is no trouble'],
      ['<a href="/dubare-elephant-camp-timings/">Dubare</a>', 'Yes. Hold hands on the boat', 'Yes', 'The boat and the bank can be slippery'],
      ['<a href="/golden-temple-coorg/">Golden Temple</a>', 'For a short visit', 'Yes', 'Yes. Level ground'],
      ['Harangi Elephant Camp', 'A 1 km walk each way', 'Yes', 'Only if the walk is fine'],
      ['Hornbill Adventure Coorg', 'Tell us the ages first', 'Yes', 'Watch, or try archery'],
      ['<a href="/chiklihole-reservoir/">Chiklihole</a>', 'Keep them off the wall', 'Yes', 'No toilets there']], 'wide')}`, '.15,.5')}
${panel(`${head('A slow day', 'Three stops, one rest.')}${day([['9 AM', 'Nisargadhama', 'Be there when it opens, before the tour buses. An hour and a half is plenty.'], ['11 AM', 'Rest', 'Go back to the room, or have an early lunch in Kushalnagar.'], ['2 PM', 'Hornbill Adventure Coorg', `${road('park', 'nisargadhama')} km from Nisargadhama. Teenagers take the ${quad}, everyone tries ${bow}, and the ${kart} seats two.`], ['4 PM', 'Elephants at Dubare', `The evening session runs to 5:30 PM, ${road('park', 'dubare')} km down the same road. Be at the counter before 4.`]])}`, '.6,.9')}
${panel(two(`<h2>Pack for it</h2>${ticks(['Closed shoes for anyone who wants to ride.', 'A full change of clothes for each child.', 'A light jacket from November to February. Nights drop to about 15&nbsp;°C.', 'Motion sickness tablets if you plan to go on to Madikeri.', 'Cash in small notes for gates and parking.'])}`,
    `<h2>Getting around the park</h2><p>Google lists a wheelchair accessible entrance, parking and seating at Hornbill Adventure Coorg. The toilet is not wheelchair accessible.</p><p class="gap">Nobody has to play. Bring a hat and take the photos.</p>`))}`,
    faq: [['What is the minimum age for the games?', 'It depends on the game and the child. Send us the ages on WhatsApp and we will tell you which ones are possible.'], ['Is Coorg safe for a family trip?', 'Yes, with ordinary care. Keep children away from rivers and reservoirs, and avoid driving the hill roads after dark.'], ['Where should families stay, Kushalnagar or Madikeri?', 'Kushalnagar for short, flat drives to the elephants, the island and the Golden Temple. Madikeri for views and cooler nights.'], ['Can small children see the elephants?', 'Yes. Everyone watches from behind a barrier now. The boat crossing is short, but hold on to little ones.'], FAQ.access],
    next: ['/nisargadhama-coorg/', '/dubare-or-harangi-elephant-camp/', '/best-time-to-visit-coorg/', '/kushalnagar-tourist-places/'], sources: ['dh', 'travelsa', 'climate', 'osm'],
  });

  /* ---------------- 12. Mysore, one day ---------------- */
  guide({
    path: '/mysore-to-coorg-one-day-trip/', crumb: 'Mysore day trip', film: { from: 66, to: 76 }, footer: 'Mysore to Coorg in a day', short: 'The version with less driving and more doing.',
    title: 'Mysore to Coorg One Day Trip: the Plan with Less Driving',
    description: `Leave Mysuru at 6:30 AM and be home by 7 PM. Elephants, quad bikes and the Golden Temple around Kushalnagar, without the hill drive to Madikeri. Times and distances.`,
    h1: 'Mysore to Coorg in one day', lead: 'Turn back at Kushalnagar and leave Madikeri for another weekend. You save about 60 km of driving and spend it outdoors.',
    wa: 'Hi Hornbill Adventure Coorg! We are coming from Mysuru for the day and would like to play at about 11:45 AM. Is that free?', endline: 'Home by seven, washed by eight',
    sections: `
${panel(`${head('The day, hour by hour', 'For any day but Tuesday, when Dubare usually rests.')}${day([['6:30 AM', 'Leave Mysuru', `${km('mysuru', 'kushalnagar').replace('a', 'A')} to Kushalnagar on NH 275. Allow two hours, and have breakfast there.`], ['9:15 AM', 'Dubare Elephant Camp', `${road('kushalnagar', 'dubare')} km further. The gates open at 9:30. <a href="/dubare-elephant-camp-timings/">Tickets and rules</a>`], ['11:45 AM', 'Hornbill Adventure Coorg', `${road('park', 'dubare')} km back up the road. Two or three games before lunch, starting with the ${quad}.`], ['1:45 PM', 'Lunch in Kushalnagar', `${road('kushalnagar', 'park')} km, on your way.`], ['3 PM', 'Golden Temple, Bylakuppe', 'It is already on the Mysuru side of town, so it costs you almost no extra road. Free, and quieter by now.'], ['4:30 PM', 'Drive home', 'Tea on the highway, and back in Mysuru by about seven.']])}`, '.15,.6')}
${panel(two(`<h2>Why skip Madikeri?</h2><p>The usual day tour goes on to Abbey Falls and Raja&rsquo;s Seat. KSTDC&rsquo;s own bus does seven stops, leaving at 7 AM and getting back at 9 PM.</p><p class="gap">That is a fine way to see the famous names. You also spend much of the day on a seat. The hill road from Kushalnagar to Madikeri is ${road('kushalnagar', 'madikeri')} km each way.</p>`,
    `<h2>Three ways to go</h2>${facts([['Own car', 'Best for this plan. You set the times'], ['Taxi', 'Ask for a Kushalnagar and Dubare day, not a &ldquo;Coorg package&rdquo;, or you will be driven to Madikeri'], ['Bus', 'KSRTC runs from Mysuru to Kushalnagar all day. Hire a local taxi from there'], ['Bike', 'A good road. Start early and avoid the night ride home']])}`), '.65,.9')}
${park('The two hours in the middle', [`Tell us you are coming from Dubare and when, and we will say what is free.`, `For two people, a quad ride, a mud kart and archery come to ${total(['quad', 'kart', 'archery'], 2)}.`], 'Hi Hornbill Adventure Coorg! We are coming from Mysuru for the day and would like to play at about 11:45 AM. Is that free?', 'a-kart')}`,
    faq: [['Is one day enough for Coorg from Mysore?', 'For one part of it, yes. The Kushalnagar side fits a day well. Madikeri and the hills deserve a night.'], ['How far is Coorg from Mysore?', `${km('mysuru', 'kushalnagar').replace('a', 'A')} to Kushalnagar and ${km('mysuru', 'madikeri')} to Madikeri.`], ['What if we are travelling on a Tuesday?', 'Dubare usually rests that day. Go to Nisargadhama instead, which is on the highway before the Dubare turning.'], ['Can we do this trip by train?', 'No. Kodagu has no railway station. Mysuru is the nearest big one.']],
    next: ['/golden-temple-coorg/', '/dubare-elephant-camp-timings/', '/bangalore-to-coorg-2-day-itinerary/', '/adventure-park-in-coorg/'], sources: ['kstdc', 'dh', 'kf', 'golden', 'osm'],
  });

  /* ---------------- 12b. Bangalore to Coorg, stop by stop ---------------- */
  const golden = road('bengaluru', 'kushalnagar') - road('kushalnagar', 'golden');
  guide({
    path: '/places-to-visit-on-the-way-bangalore-to-coorg/', crumb: 'On the way from Bangalore', film: { from: 86, to: 98 }, footer: 'Bangalore to Coorg: stops on the way', published: RECHECKED, updated: RECHECKED, short: 'Every stop in driving order, with km, fees and closing days.',
    title: 'Places to Visit on the Way from Bangalore to Coorg',
    description: 'Bangalore to Coorg by road, stop by stop: breakfast at Bidadi or Maddur, Srirangapatna, Ranganathittu, Mysore Palace and the Golden Temple. Km, time, fees and closing days.',
    h1: 'Places to visit on the way from Bangalore to Coorg', lead: 'Breakfast, one sight and the Golden Temple. That is what fits into the drive and still leaves you an afternoon in Coorg.',
    wa: 'Hi Hornbill Adventure Coorg! We are driving in from Bengaluru and would like to stop and play in the afternoon. Is there a time free on: ', endline: 'You have sat long enough',
    sections: `
${panel(`${head('Every stop, in driving order', 'Along the Mysuru road, NH 275. Distances are from the centre of Bengaluru, to the nearest few km.')}${table(['Stop', 'From Bengaluru', 'Time to keep', 'Entry for an adult', 'Hours and closing day'], [
      ['Bidadi', `${WAY.bidadi} km`, '30 minutes', 'Free. Stop for thatte idli', 'From early morning'],
      ['Janapada Loka, Ramanagara', `${WAY.janapada} km`, '1 to 2 hours', '₹50', '9:30 AM to 5 PM. Closed on Tuesday'],
      ['Channapatna', `${WAY.channapatna} km`, '30 minutes', 'Free. Stop for wooden toys', 'Daytime'],
      ['Maddur', `${WAY.maddur} km`, '30 minutes', 'Free. Stop for Maddur vada', 'From early morning'],
      ['Srirangapatna temple', `${WAY.srirangapatna} km`, '45 minutes', 'Free', 'About 7 AM to 1:30 PM and 4 to 8:30 PM'],
      ['Daria Daulat, Tipu&rsquo;s summer palace', `${WAY.srirangapatna} km`, '45 minutes', 'About ₹25', '8:30 AM to 5:30 PM. Closed on Friday'],
      ['Ranganathittu birds', `${WAY.ranganathittu} km`, '1 to 1.5 hours', '₹80, and ₹120 for the boat', 'Until about 5:30 PM. Mornings are best'],
      ['Mysore Palace', `${WAY.mysuru} km`, '1.5 to 2 hours', '₹120', '10 AM to 5:30 PM, last entry at 5'],
      ['Hunsur', `${WAY.hunsur} km`, '20 minutes', 'Free. Stop for tea', 'Daytime'],
      ['<a href="/golden-temple-coorg/">Golden Temple, Bylakuppe</a>', `${golden} km`, '1 to 1.5 hours', 'Free', '9 AM to 6 PM is safe'],
      ['Kushalnagar, the first town in Coorg', `${road('bengaluru', 'kushalnagar')} km`, '45 minutes', 'Free. Stop for lunch', 'All day'],
      ['<a href="/">Hornbill Adventure Coorg</a>', `${road('kushalnagar', 'park')} km further`, '1 to 3 hours', 'Pay per game', '9 AM to 8 PM, every day']], 'wide')}`, '.1,.45')}
${panel(two(`<h2>Pick one, not five</h2><p>The drive to Kushalnagar takes about five hours with breakfast. Each big stop adds one to two hours, so one before Mysuru and the Golden Temple after it is a full morning.</p><h3 class="gap">With children</h3><p>Ranganathittu. The boat goes close to the birds and the crocodiles, and nobody has to walk far.</p><h3 class="gap">For history</h3><p>Srirangapatna. The temple and Daria Daulat are a few minutes apart.</p><h3 class="gap">If you have never seen it</h3><p>Mysore Palace. It opens at 10, so leave Bengaluru at about 6:30 AM and expect to reach Coorg by mid-afternoon.</p>`,
    `<h2>The expressway skips the good food</h2><p>The fast road passes around Bidadi, Ramanagara, Channapatna, Maddur, Mandya and Srirangapatna. For idli, toys or vada you have to come off it, on to the old road that runs through the towns.</p>${ticks(['Decide on your stop before you set off. The exits are few, and there is no turning back for a missed one.', 'A car pays about ₹360 in toll for the whole stretch, one way. Keep your FASTag topped up.', 'Bikes and autos are not allowed on the main lanes. Riders take the service road all the way, past all the food.', 'Fill fuel by Mysuru. After Kushalnagar the pumps get fewer.'])}`))}
${panel(`${head('Where to have breakfast')}${near([['Bidadi, about an hour out', 'Thatte idli, flat as a plate and soft all through, with butter and chutney. Sree Renuka Tiffanies is an old name for it and opens early.'], ['Ramanagara', 'Kamat Lokaruchi, beside Janapada Loka, is the easy one with a family: proper seating, dosa, idli and coffee.'], ['Maddur, about two hours out', 'Maddur vada, crisp and full of onion. Maddur Tiffanys is the place people mean. Good if you left before six and are not hungry yet.'], ['Hunsur, past Mysuru', 'Simple hotels on the main road. The last easy breakfast before Kushalnagar, for people who slept in.']])}<p class="fine">Small places change their hours. Check the map on the morning you travel.</p>`)}
${panel(`${head('Three mornings that work', 'Each one ends in Coorg with daylight left.')}${near([
      ['Straight through', `Leave at 5:30. Breakfast at Maddur by 7:15. Golden Temple at 10:30, lunch in Kushalnagar, games at 1:30 PM and the evening <a href="/dubare-elephant-camp-timings/">elephants at Dubare</a> at 4.`],
      ['With Srirangapatna', 'Leave at 6. Breakfast at Maddur by 7:45. Daria Daulat at 9:15, away by 10:30. Golden Temple and momos at 1 PM, games at 3. On a Friday, see the temple instead.'],
      ['With birds', 'Leave at 6. Eat at Bidadi by 7. On the boat at Ranganathittu by 9:30, away by 11. Golden Temple at 1:30 PM, games at 3:30.'],
      ['Save these for the way home', 'Janapada Loka opens at 9:30, too late for the way in, and lets people in until 4:45 PM. Channapatna toys are easier to carry home too.']])}`, '.55,.85')}
${park('Stretch your legs in Coorg', [`After five hours in a car, nobody wants another sofa. Hornbill Adventure Coorg is ${km('kushalnagar', 'park')} past Kushalnagar, on the road to Dubare.`, `A guided ${quad} is ${rs('quad')} a person. A ${kart} is ${rs('kart')} for two. We are open until 8 PM, so a late start from Bengaluru still works.`], 'Hi Hornbill Adventure Coorg! We are driving in from Bengaluru and would like to stop and play in the afternoon. Is there a time free on: ', 'a-kart')}`,
    faq: [['Which route is better from Bangalore to Coorg?', 'The Mysuru road, NH 275, for most people. It is about 255 km to Madikeri, against about 267 km through Hassan, and nearly all the stops people ask about are on it.'], ['How long does the drive take?', 'About five hours to Kushalnagar with a breakfast stop, and about an hour more up to Madikeri. Weekend mornings and Sunday evenings are slower.'], ['How much is the toll from Bangalore to Mysore?', 'About ₹360 one way for a car, over two toll plazas, in December 2026.'], ['Can we visit Mysore Palace and reach Coorg the same day?', 'Yes. Reach the palace when it opens at 10, leave by noon and you are in Kushalnagar by about 2:30 PM. Skip the zoo, and the other stops too.'], ['Is the Golden Temple on the way to Coorg?', 'Yes. Bylakuppe comes just before Kushalnagar, so you pass it on the way in.'], ['Where should we stop for breakfast?', 'Bidadi for thatte idli or Maddur for vada. Both towns are off the expressway, so take the exit.']],
    next: ['/bangalore-to-coorg-2-day-itinerary/', '/golden-temple-coorg/', '/dubare-elephant-camp-timings/', '/kushalnagar-tourist-places/'], sources: ['roadtrip', 'hunsur', 'reach', 'toll', 'bypass', 'eat', 'janapada', 'srirang', 'ranga', 'rangafee', 'palace', 'golden', 'osm'],
  });

  /* ---------------- 13. Bangalore, two days ---------------- */
  const near100 = (n) => Math.round(n / 100) * 100, span = (a, b) => `${rupees(a)} to ${rupees(b)}`;
  const tripKm = Math.round((2 * road('bengaluru', 'kushalnagar') + 2 * road('kushalnagar', 'madikeri') + 60) / 10) * 10; // 60 km for the detours
  const petrol = near100((tripKm / TRIP.kmpl) * TRIP.petrol);
  const sum = (people, getThere) => [0, 1].map((i) => near100(getThere[i] + Math.ceil(people / 2) * TRIP.room[i] + people * (TRIP.food[i] + TRIP.dubare[i]) + price('quad', people) + price('paintball', people)));
  const byCar = TRIP.toll.map((x) => petrol + x), car2 = sum(2, byCar), car4 = sum(4, byCar), bus2 = sum(2, [0, 1].map((i) => 4 * TRIP.bus[i] + 2 * TRIP.local[i]));
  guide({
    path: '/bangalore-to-coorg-2-day-itinerary/', crumb: 'Bangalore weekend', film: { from: 58, to: 68 }, footer: 'Coorg from Bangalore in 2 days', updated: RECHECKED, short: 'The plan hour by hour, and what it costs for two or four.',
    title: 'Coorg Trip from Bangalore for 2 Days: Plan and Cost',
    description: `A 2-day Coorg trip from Bangalore: Golden Temple, quad bikes and elephants on day one, Madikeri on day two. By car it costs about ${rupees(car2[0])} to ${rupees(car2[1])} for two people.`,
    h1: 'Coorg trip from Bangalore for 2 days', lead: `The Kushalnagar side on day one, Madikeri on day two. About ${rupees(car2[0])} to ${rupees(car2[1])} for two people by car, with a simple room and two games each.`,
    wa: 'Hi Hornbill Adventure Coorg! We are driving from Bengaluru and would like to play at about 1:30 PM on: ', endline: 'Leave early. Arrive hungry',
    sections: `
${panel(`${head('Day one: the river side')}${day([['5:30 AM', 'Leave Bengaluru', `${km('bengaluru', 'kushalnagar').replace('a', 'A')} to Kushalnagar. With a breakfast stop, allow about five hours. Leaving after 7 costs you the city traffic. <a href="/places-to-visit-on-the-way-bangalore-to-coorg/">Where to stop on the way</a>`], ['10:30 AM', 'Golden Temple, Bylakuppe', 'You reach it before Kushalnagar. Free, and an hour is enough. Eat momos while you are there.'], ['1:30 PM', 'Hornbill Adventure Coorg', `Your legs need this after the drive. Start with ${ball} or the ${quad}. We are ${km('kushalnagar', 'park')} past Kushalnagar.`], ['3:45 PM', 'Elephants at Dubare', `${road('park', 'dubare')} km on. The evening session is 4 to 5:30 PM. It is new since November, so most itineraries miss it. <a href="/dubare-elephant-camp-timings/">Timings and entry fee</a>`], ['Night', 'Stay near Kushalnagar', 'You save the hill drive for the morning, when you can see the view.']])}`, '.1,.5')}
${panel(`${head('Day two: the hills')}${day([['8 AM', 'Drive up to Madikeri', `${km('kushalnagar', 'madikeri').replace('a', 'A')}. Go early for clear views.`], ['9:30 AM', 'Abbey Falls', `${road('madikeri', 'abbey')} km past the town. Fullest from July to November, thin by March.`], ['11 AM', 'Fort and Raja&rsquo;s Seat', 'Both are in Madikeri and close together. Buy your coffee and spices here.'], ['12:30 PM', 'Lunch', 'Try a Kodava meal. Pandi curry if you eat pork, bamboo shoot curry in season if you don&rsquo;t.'], ['2 PM', 'Start home', 'You come back through Kushalnagar. Leaving by two gets you to Bengaluru in the evening.']])}`, '.55,.9')}
${panel(`${head('What it costs', 'Two days and one night, worked out for this plan.')}${table(['', 'Two people, by car', 'Four people, one car', 'Two people, by bus'], [
      ['Getting there and back', `${span(petrol + TRIP.toll[0], petrol + TRIP.toll[1])} for petrol and toll`, `${span(petrol + TRIP.toll[0], petrol + TRIP.toll[1])} for petrol and toll`, `${span(4 * TRIP.bus[0], 4 * TRIP.bus[1])}, and ${span(2 * TRIP.local[0], 2 * TRIP.local[1])} for local rides`],
      ['One night, simple homestay', span(...TRIP.room), `${span(2 * TRIP.room[0], 2 * TRIP.room[1])}, two rooms`, span(...TRIP.room)],
      ['Food for two days', span(2 * TRIP.food[0], 2 * TRIP.food[1]), span(4 * TRIP.food[0], 4 * TRIP.food[1]), span(2 * TRIP.food[0], 2 * TRIP.food[1])],
      ['Dubare elephants', span(2 * TRIP.dubare[0], 2 * TRIP.dubare[1]), span(4 * TRIP.dubare[0], 4 * TRIP.dubare[1]), span(2 * TRIP.dubare[0], 2 * TRIP.dubare[1])],
      ['Quad ride and paintball', total(['quad', 'paintball'], 2), total(['quad', 'paintball'], 4), total(['quad', 'paintball'], 2)],
      ['Total', `<b>${span(...car2)}</b>`, `<b>${span(...car4)}</b>`, `<b>${span(...bus2)}</b>`],
      ['For each person', span(near100(car2[0] / 2), near100(car2[1] / 2)), span(near100(car4[0] / 4), near100(car4[1] / 4)), span(near100(bus2[0] / 2), near100(bus2[1] / 2))]], 'pairs')}<p class="fine">Petrol is for about ${tripKm} km at ${TRIP.kmpl} km a litre and ${rupees(TRIP.petrol)} a litre. Our own prices are exact. The rest are ranges seen in December 2026, and rooms cost more on long weekends. Keep a little aside for parking and small gate fees.</p>`)}
${panel(two(`<h2>Swap things around</h2>${ticks(['<b>Travelling on a Tuesday?</b> Dubare usually rests. Do <a href="/nisargadhama-coorg/">Nisargadhama</a> instead.', '<b>Leaving Friday night?</b> Sleep in Mysuru or Kushalnagar and take the 9:30 AM elephants.', '<b>Monsoon weekend?</b> Give the waterfalls more time, and ask us in the morning which games are open.', '<b>Long weekend?</b> Book your room and your games early. Everyone else had the same idea.'])}`,
    `<h2>Spend less</h2>${ticks(['Go as four. The car costs the same, so the drive is half the price for each of you.', 'Go midweek. Rooms are cheaper and Dubare charges less on working days. Just not on Tuesday.', `Swap paintball for ${bow} or ${rifle}, at ${rs('archery')} each.`, 'The Golden Temple is free, and momos in the lanes beside it make a cheap lunch.'])}`))}`,
    faq: [['Is two days enough for Coorg?', 'Yes, for the Kushalnagar side and Madikeri. Keep a third day for a trek, or for Talakaveri and the south.'], ['How far is Coorg from Bangalore?', `Kushalnagar is ${km('bengaluru', 'kushalnagar')} by road, and Madikeri is ${road('kushalnagar', 'madikeri')} km further.`], ['How much does a 2-day Coorg trip from Bangalore cost?', `About ${rupees(car2[0])} to ${rupees(car2[1])} for two people by car, with a simple homestay, food, Dubare and two games each. Four people sharing a car pay about ${rupees(near100(car4[0] / 4))} to ${rupees(near100(car4[1] / 4))} each.`], ['Which side of Coorg should we see first?', 'Kushalnagar. You reach it first from Bengaluru, and it is the easier drive after a long morning.'], ['Can we go by bus?', 'Yes. KSRTC buses from Bengaluru stop at Kushalnagar on the way to Madikeri. Tickets run from about ₹440 to ₹980 one way. Hire a local taxi for day one.']],
    next: ['/places-to-visit-on-the-way-bangalore-to-coorg/', '/things-to-do-in-coorg-with-friends/', '/coorg-in-january/', '/mysore-to-coorg-one-day-trip/'], sources: ['dh', 'cnbc', 'kf', 'golden', 'toll', 'reach', 'cost', 'petrol', 'osm'],
  });

  /* ---------------- 14. January ---------------- */
  const jan = CLIMATE[0];
  guide({
    path: '/coorg-in-january/', crumb: 'Coorg in January', film: { from: 0, to: 10 }, short: 'Dry, cool and in the middle of coffee picking.',
    title: 'Coorg in January 2027: Weather, What to Do and What to Pack',
    description: `Coorg in January is dry, with days near ${jan[1]} °C and nights near ${jan[2]} °C around Kushalnagar. What is open, what the coffee is doing, and how to handle the Republic Day weekend.`,
    h1: 'Coorg in January', lead: `Days near ${jan[1]}&nbsp;°C, nights near ${jan[2]}&nbsp;°C and almost no rain. It is one of the best months to be outside, and everyone knows it.`,
    wa: 'Hi Hornbill Adventure Coorg! We are coming to Coorg in January.\nPeople: \nDate: \nWhich times are free?', endline: 'Bring a jacket. You will take it off',
    sections: `
${panel(two(`<h2>The weather</h2>${facts([['Day', `About ${jan[1]}&nbsp;°C in Kushalnagar`], ['Night', `About ${jan[2]}&nbsp;°C, and colder up in Madikeri`], ['Rain', `${jan[3]} mm in the whole month, on average`], ['Mornings', 'Mist until about 9'], ['Pack', 'A jacket for the morning, sunscreen for noon, closed shoes']])}`,
    `<h3>What is good right now</h3>${ticks(['<b>Coffee.</b> Picking is on across the estates, and you will see beans drying in the yards. Ask before you walk in.', '<b>Tracks.</b> The mud has dried to firm red earth, so the quads run fast and dusty. Bring sunglasses.', '<b>Views.</b> Clear by mid-morning from the hills around Madikeri.'])}<h3 class="gap">What is not</h3><p>The waterfalls are thinner than after the monsoon, and white-water rafting is out of season.</p>`), '.15,.5')}
${panel(`${head('A January day', 'Let the mist lift first.')}${day([['9:30 AM', 'Elephants at Dubare', 'The morning session starts as the river clears. <a href="/dubare-elephant-camp-timings/">Hours and tickets</a>'], ['11:30 AM', 'Hornbill Adventure Coorg', `${road('park', 'dubare')} km away. In January you can play straight through noon, which you can&rsquo;t in April.`], ['3 PM', 'Golden Temple', 'Warm light on the towers. <a href="/golden-temple-coorg/">Before you go</a>'], ['Evening', 'A fire and a blanket', 'Most homestays will light one if you ask.']])}`, '.55,.85')}
${panel(two(`<h2>The Republic Day weekend</h2><p>26 January 2027 is a Tuesday. Many people will take the Monday off and make it four days, so rooms and roads will be full from Saturday the 23rd.</p><p class="gap">Dubare usually rests on Tuesdays. Holidays can change that, so call before you count on it.</p>`,
    `<h2>Beat the crowd</h2>${ticks(['Come on a weekday between the 4th and the 22nd if you can.', 'Reach each stop when it opens.', 'Send us your number and time the day before, above all for paintball.'])}`))}`,
    faq: [['Is January a good time to visit Coorg?', 'Yes. It is dry and mild, and everything except white-water rafting is running.'], ['How cold does Coorg get in January?', `Around Kushalnagar the average night is about ${jan[2]} °C. The hills are a few degrees colder. A jacket is enough.`], ['Does it rain in Coorg in January?', `Rarely. Kushalnagar averages about ${jan[3]} mm for the whole month.`], ['What should we wear for quad biking in January?', 'Closed shoes, long trousers and sunglasses. The track is dusty when it is dry.']],
    next: ['/best-time-to-visit-coorg/', '/bangalore-to-coorg-2-day-itinerary/', '/dubare-elephant-camp-timings/', '/coorg-with-family/'], sources: ['climate', 'dh', 'kf', 'osm'],
  });

  /* ---------------- 15. Best time ---------------- */
  const what = { January: 'Dry and cool. Coffee picking', February: 'Dry and bright. Fewer holidays', March: 'Hot noons. Coffee flowers after the first rain', April: 'Hot, with evening showers', May: 'Warm and stormy. School holidays', June: 'The monsoon arrives', July: 'The wettest month. Rafting', August: 'Green, wet, full waterfalls', September: 'Rain easing. Everything is green', October: 'Showers and clear spells', November: 'Cool, clear and busy', December: 'Cool and dry. Book early' };
  guide({
    path: '/best-time-to-visit-coorg/', crumb: 'Best time', film: { from: 8, to: 18 }, short: 'Twelve months, with the rain and the temperature.',
    title: 'Best Time to Visit Coorg: Month by Month, with Real Rainfall',
    description: 'November to February is the easy answer. This month-by-month table for Kushalnagar shows the heat, the rain and the wet days, and what each month is good for.',
    h1: 'The best time to visit Coorg', lead: 'November to February for dry days. July to September for green hills and full waterfalls. March to May if you can start early and rest at noon.',
    wa: 'Hi Hornbill Adventure Coorg! We are planning a trip to Coorg in the month of: ', endline: 'Every month has its mud',
    sections: `
${panel(`${head('Month by month in Kushalnagar', 'Average day high, night low and rain, 1991 to 2021. Madikeri is higher, so it is cooler and gets far more rain.')}<div class="tablewrap"><table class="dist rain"><thead><tr><th scope="col">Month</th><th scope="col">Day</th><th scope="col">Night</th><th scope="col">Rain</th><th scope="col">What it is like</th></tr></thead><tbody>${CLIMATE.map(([m, hi, lo, mm, d]) => `<tr><th scope="row">${m}</th><td data-h="Day">${hi}&nbsp;°C</td><td data-h="Night">${lo}&nbsp;°C</td><td data-h="Rain"><i style="width:${Math.max(2, Math.round((mm / 243) * 100))}%"></i><span>${mm} mm, ${d} ${d === 1 ? 'day' : 'days'}</span></td><td data-h="What it is like">${what[m]}</td></tr>`).join('')}</tbody></table></div>`, '.1,.6')}
${panel(`${head('Pick by what you want')}${near([['Quad bikes and mud karts', 'Any month. November to February is dry and dusty. June to September is slick and muddy, and heavy rain can pause a ride.'], ['Elephants', 'November to February. The boats run, and the mornings are cool. High water can stop the crossing in the monsoon.'], ['Waterfalls', 'July to October. Abbey Falls near Madikeri is loud then, and thin by March.'], ['Rafting', 'June to September, on the Barapole in the south.'], ['Coffee', 'Blossom around March, after the first showers. Picking from about December to February.'], ['Low prices', 'Weekdays in the monsoon, and most of February and March, away from long weekends.']])}`, '.65,.9')}
${park('Not sure about the rain? Ask us that morning', ['Kushalnagar lies in the drier east of Coorg. It can be pouring in Madikeri while we are riding.', 'Send a message before you set out. We will tell you what the track looks like and which games are open.'], 'Hi Hornbill Adventure Coorg! We are planning to come today. Which games are open?', 'a-quad')}`,
    faq: [['Which month is best for Coorg?', 'November, December, January and February have the driest, mildest days. Of the four, February is usually the least crowded.'], ['Which month is the coldest?', 'January and December, with nights around 15 °C in Kushalnagar. Madikeri is colder.'], ['Is Coorg good in the monsoon?', 'If you like rain, yes. The hills are green and the falls are full. Drive in daylight, expect leeches on the paths and keep your plans loose.'], ['When should we avoid Coorg?', 'Long weekends, if you dislike traffic. Early to mid July is the wettest stretch.']],
    next: ['/coorg-in-january/', '/adventure-activities-in-coorg/', '/coorg-with-family/', '/chiklihole-reservoir/'], sources: ['climate'],
  });

  /* ---------------- 16 and 17. Kannada ---------------- */
  const knWa = 'ನಮಸ್ಕಾರ Hornbill Adventure Coorg! ನಾವು ಕುಶಾಲನಗರಕ್ಕೆ ಬರ್ತಿದ್ದೀವಿ. ಯಾವ ಸಮಯ ಖಾಲಿ ಇದೆ?';
  const kkm = (a, b) => `${road(a, b)} ಕಿ.ಮೀ`;
  const knPark = `<section class="panel split team"><div class="cols"><div><h2>ಹಾರ್ನ್‌ಬಿಲ್ ಅಡ್ವೆಂಚರ್ ಕೂರ್ಗ್ ಇದೇ ರಸ್ತೆಯಲ್ಲಿದೆ</h2><p>ಕುಶಾಲನಗರದಿಂದ ದುಬಾರೆಗೆ ಹೋಗೋ ದಾರಿಯಲ್ಲೇ ಸಿಗುತ್ತೆ. ದುಬಾರೆಗೆ ಇಲ್ಲಿಂದ ಸುಮಾರು ${kkm('park', 'dubare')}.</p><p>ಕ್ವಾಡ್ ಬೈಕ್ ಒಬ್ಬರಿಗೆ ${rs('quad')}, ಮಡ್ ಕಾರ್ಟ್ ಇಬ್ಬರಿಗೆ ${rs('kart')}, ಪೇಂಟ್‌ಬಾಲ್ ${rs('paintball')}, ಬಿಲ್ಲುಗಾರಿಕೆ ${rs('archery')}. ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 9 ರಿಂದ ರಾತ್ರಿ 8 ರವರೆಗೆ.</p><div class="btns">${waBtn('ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೇಳಿ', knWa, 'dark')}${callBtn('ಕರೆ ಮಾಡಿ')}</div></div><div>${pic('a-quad', 'ಕಾಫಿ ತೋಟದ ನಡುವೆ ಕ್ವಾಡ್ ಬೈಕ್ ಓಡಿಸ್ತಿರೋ ಜನ')}</div></div></section>`;
  guide({
    path: '/kn/kushalnagar-pravasi-sthalagalu/', lang: 'kn', crumb: 'ಕುಶಾಲನಗರ ಪ್ರವಾಸಿ ಸ್ಥಳಗಳು', film: { from: 104, to: 114 }, short: 'ದೂರ, ಸಮಯ ಮತ್ತು ಪ್ರವೇಶ ದರದ ಜೊತೆ.',
    title: 'ಕುಶಾಲನಗರ ಪ್ರವಾಸಿ ಸ್ಥಳಗಳು: ದೂರ, ಸಮಯ ಮತ್ತು ಪ್ರವೇಶ ದರ',
    description: 'ಕುಶಾಲನಗರ ಸುತ್ತಮುತ್ತ ನೋಡಬೇಕಾದ ಸ್ಥಳಗಳು: ನಿಸರ್ಗಧಾಮ, ಗೋಲ್ಡನ್ ಟೆಂಪಲ್, ದುಬಾರೆ, ಹಾರಂಗಿ, ಚಿಕ್ಲಿಹೊಳೆ. ಬಸ್ ನಿಲ್ದಾಣದಿಂದ ದೂರ, ಸಮಯ, ಪ್ರವೇಶ ದರ ಮತ್ತು ಒಂದು ದಿನದ ಪ್ಲಾನ್.',
    h1: 'ಕುಶಾಲನಗರ ಪ್ರವಾಸಿ ಸ್ಥಳಗಳು', lead: 'ಬಸ್ ನಿಲ್ದಾಣದಿಂದ 15 ಕಿ.ಮೀ ಒಳಗೆ ಏಳು ಜಾಗ. ಸರಿಯಾಗಿ ಪ್ಲಾನ್ ಮಾಡಿದ್ರೆ ಒಂದೇ ದಿನದಲ್ಲಿ ನಾಲ್ಕು ನೋಡಬಹುದು.',
    alternates: [['en-IN', '/kushalnagar-tourist-places/'], ['kn', '/kn/kushalnagar-pravasi-sthalagalu/']], wa: knWa, endline: 'ಬನ್ನಿ, ಆಡೋಣ!',
    sections: `
${panel(`${head('ಯಾವ ಜಾಗ ಎಷ್ಟು ದೂರ?', 'ಕುಶಾಲನಗರ ಬಸ್ ನಿಲ್ದಾಣದಿಂದ ರಸ್ತೆಯ ದೂರ.')}${table(['ಸ್ಥಳ', 'ದೂರ', 'ಪ್ರವೇಶ ದರ', 'ಸಮಯ'], [
      ['ಕಾವೇರಿ ನಿಸರ್ಗಧಾಮ', kkm('kushalnagar', 'nisargadhama'), 'ಸುಮಾರು ₹60 ರಿಂದ ₹80', 'ಬೆಳಿಗ್ಗೆ 9 ರಿಂದ ಸಂಜೆ 5'],
      ['ಗೋಲ್ಡನ್ ಟೆಂಪಲ್, ಬೈಲಕುಪ್ಪೆ', kkm('kushalnagar', 'golden'), 'ಉಚಿತ', 'ಬೆಳಿಗ್ಗೆ 9 ರಿಂದ ಸಂಜೆ 6'],
      ['<a href="/kn/">ಹಾರ್ನ್‌ಬಿಲ್ ಅಡ್ವೆಂಚರ್ ಕೂರ್ಗ್</a>', kkm('kushalnagar', 'park'), 'ಆಡೋ ಆಟಕ್ಕೆ ಮಾತ್ರ', 'ಬೆಳಿಗ್ಗೆ 9 ರಿಂದ ರಾತ್ರಿ 8'],
      ['ಹಾರಂಗಿ ಟ್ರೀ ಪಾರ್ಕ್', kkm('kushalnagar', 'harangi'), 'ಸಣ್ಣ ಮೊತ್ತ', 'ಹಗಲು ಹೊತ್ತು'],
      ['ಹಾರಂಗಿ ಆನೆ ಶಿಬಿರ', kkm('kushalnagar', 'harangi'), 'ಸುಮಾರು ₹50 ರಿಂದ ₹80', 'ಬೆಳಿಗ್ಗೆ 9 ರಿಂದ, ಸಂಜೆ 4 ರಿಂದ'],
      ['<a href="/kn/dubare-ane-shibira/">ದುಬಾರೆ ಆನೆ ಶಿಬಿರ</a>', kkm('kushalnagar', 'dubare'), 'ಸುಮಾರು ₹200 ರಿಂದ ₹230', '9:30 ರಿಂದ 11:30, ಸಂಜೆ 4 ರಿಂದ 5:30'],
      ['ಚಿಕ್ಲಿಹೊಳೆ ಜಲಾಶಯ', kkm('kushalnagar', 'chiklihole'), 'ಉಚಿತ', 'ಹಗಲು ಹೊತ್ತು']])}`, '.15,.5')}
${panel(`${head('ಒಂದು ದಿನದ ಪ್ಲಾನ್')}${day([['ಬೆಳಿಗ್ಗೆ 9:30', 'ದುಬಾರೆ ಆನೆ ಶಿಬಿರ', 'ಬೆಳಿಗ್ಗೆ 9 ಕ್ಕೇ ಟಿಕೆಟ್ ಕೌಂಟರ್ ಹತ್ತಿರ ಇರಿ. ಈಗ ಆನೆಗಳನ್ನ ದೂರದಿಂದ ನೋಡಬೇಕು. ಸ್ನಾನ ಮಾಡಿಸೋದು, ತಿನ್ನಿಸೋದು ನಿಂತಿದೆ.'], ['ಬೆಳಿಗ್ಗೆ 11:30', 'ಹಾರ್ನ್‌ಬಿಲ್ ಅಡ್ವೆಂಚರ್ ಕೂರ್ಗ್', `ದುಬಾರೆಯಿಂದ ${kkm('park', 'dubare')}. ಊಟಕ್ಕೆ ಮುಂಚೆ ಎರಡು ಮೂರು ಆಟ ಆಡಬಹುದು.`], ['ಮಧ್ಯಾಹ್ನ 1:30', 'ಕುಶಾಲನಗರದಲ್ಲಿ ಊಟ', 'ಇಲ್ಲಿ ಹೋಟೆಲ್‌ಗಳು ಜಾಸ್ತಿ.'], ['ಮಧ್ಯಾಹ್ನ 3', 'ಗೋಲ್ಡನ್ ಟೆಂಪಲ್', 'ಬೈಲಕುಪ್ಪೆಯ ನಾಮ್ಡ್ರೋಲಿಂಗ್ ಮಠ. ಉಚಿತ ಪ್ರವೇಶ. ಮೆಲ್ಲಗೆ ಮಾತಾಡಿ, ಭುಜ ಮತ್ತು ಮೊಣಕಾಲು ಮುಚ್ಚೋ ಬಟ್ಟೆ ಹಾಕಿ.'], ['ಸಂಜೆ 5', 'ಹಾರಂಗಿ ಹಿನ್ನೀರು', 'ಸಮಯ ಇದ್ರೆ ಸೂರ್ಯಾಸ್ತ ನೋಡಿ ಹೋಗಿ.']])}`, '.6,.9')}
${knPark}`,
    faq: [['ಕುಶಾಲನಗರ ಕೊಡಗಿನಲ್ಲಿದೆಯಾ?', 'ಹೌದು. ಕುಶಾಲನಗರ ಕೊಡಗು ಜಿಲ್ಲೆಯ ಒಂದು ತಾಲೂಕು ಕೇಂದ್ರ. ಮೈಸೂರು ಅಥವಾ ಬೆಂಗಳೂರಿಂದ ಬರುವಾಗ ಕೊಡಗಿನಲ್ಲಿ ಮೊದಲು ಸಿಗೋ ಊರು.'], ['ಒಂದು ದಿನ ಸಾಕಾ?', 'ಕುಶಾಲನಗರ ಸುತ್ತ ನೋಡೋಕೆ ಒಂದು ದಿನ ಸಾಕು. ಮಡಿಕೇರಿಗೂ ಹೋಗಬೇಕು ಅಂದ್ರೆ ಇನ್ನೊಂದು ದಿನ ಇಟ್ಕೊಳ್ಳಿ.'], ['ಯಾವ ಜಾಗಕ್ಕೆ ಟಿಕೆಟ್ ಇಲ್ಲ?', 'ಗೋಲ್ಡನ್ ಟೆಂಪಲ್ ಮತ್ತು ಚಿಕ್ಲಿಹೊಳೆ ಜಲಾಶಯ ಎರಡೂ ಉಚಿತ.'], ['ಮೈಸೂರಿಂದ ಎಷ್ಟು ದೂರ?', `ಮೈಸೂರಿಂದ ಕುಶಾಲನಗರ ಸುಮಾರು ${kkm('mysuru', 'kushalnagar')}. ಮಡಿಕೇರಿ ಇಲ್ಲಿಂದ ಸುಮಾರು ${kkm('kushalnagar', 'madikeri')}.`]],
    next: ['/kn/dubare-ane-shibira/', '/kn/', '/kushalnagar-tourist-places/'], sources: ['travelsa', 'dreamy', 'golden', 'dh', 'osm'],
  });
  guide({
    path: '/kn/dubare-ane-shibira/', lang: 'kn', crumb: 'ದುಬಾರೆ ಆನೆ ಶಿಬಿರ', film: { from: 124, to: 134 }, updated: RECHECKED, short: 'ಸಮಯ, ಟಿಕೆಟ್ ದರ ಮತ್ತು ಹೊಸ ನಿಯಮಗಳು.',
    title: 'ದುಬಾರೆ ಆನೆ ಶಿಬಿರ: ಸಮಯ, ಟಿಕೆಟ್ ದರ ಮತ್ತು ಹೊಸ ನಿಯಮಗಳು',
    description: 'ದುಬಾರೆ ಆನೆ ಶಿಬಿರ ಬೆಳಿಗ್ಗೆ 9:30 ರಿಂದ 11:30, ಸಂಜೆ 4 ರಿಂದ 5:30 ತೆರೆದಿರುತ್ತೆ. ಆನೆ ಮುಟ್ಟೋದು, ಸ್ನಾನ ಮಾಡಿಸೋದು ಈಗ ಇಲ್ಲ. ಟಿಕೆಟ್ ದರ, ರಜಾ ದಿನ, ಹೋಗೋ ದಾರಿ.',
    h1: 'ದುಬಾರೆ ಆನೆ ಶಿಬಿರ', lead: 'ಬೆಳಿಗ್ಗೆ 9:30 ರಿಂದ 11:30, ಸಂಜೆ 4 ರಿಂದ 5:30. ಆನೆಗಳನ್ನ ಈಗ ಬ್ಯಾರಿಕೇಡ್ ಹಿಂದಿನಿಂದ ನೋಡಬೇಕು.',
    alternates: [['en-IN', '/dubare-elephant-camp-timings/'], ['kn', '/kn/dubare-ane-shibira/']], wa: 'ನಮಸ್ಕಾರ Hornbill Adventure Coorg! ನಾವು ದುಬಾರೆಗೆ ಬರ್ತಿದ್ದೀವಿ, ನಿಮ್ಮಲ್ಲೂ ಆಡಬೇಕು ಅಂತಿದ್ದೀವಿ. ಯಾವ ಸಮಯ ಖಾಲಿ ಇದೆ?', endline: 'ಮೊದಲು ಆನೆ. ಆಮೇಲೆ ಆಟ',
    sections: `
${panel(`${today('kn')}${two(`<h2>ಹೊರಡೋ ಮುಂಚೆ</h2>${facts([['ಬೆಳಿಗ್ಗೆ', '9:30 ರಿಂದ 11:30'], ['ಸಂಜೆ', '4 ರಿಂದ 5:30'], ['ಟಿಕೆಟ್', 'ಕೆಲಸದ ದಿನ ಸುಮಾರು ₹200, ರಜಾ ದಿನ ₹230. ದೋಣಿ ಸೇರಿ, ಮೂರು ವರ್ಷ ಮೇಲ್ಪಟ್ಟವರಿಗೆ'], ['ರಜೆ', 'ವಾರಕ್ಕೆ ಒಂದು ದಿನ, ಸಾಮಾನ್ಯವಾಗಿ ಮಂಗಳವಾರ'], ['ಎಷ್ಟು ಹೊತ್ತು', 'ಸುಮಾರು 45 ನಿಮಿಷ, 25 ಜನರ ಗುಂಪು, ಜೊತೆಗೆ ಗೈಡ್']])}`,
    `<h3>2026 ರಲ್ಲಿ ಏನು ಬದಲಾಯ್ತು?</h3><p>ಮೇ ತಿಂಗಳಲ್ಲಿ ಎರಡು ಆನೆಗಳ ಜಗಳದಲ್ಲಿ ಒಬ್ಬ ಪ್ರವಾಸಿ ಸಾವನ್ನಪ್ಪಿದ್ರು. ಆಮೇಲೆ ಶಿಬಿರ ಮುಚ್ಚಿತ್ತು. ಹೊಸ ಸುರಕ್ಷತಾ ನಿಯಮಗಳ ಜೊತೆ ಸೆಪ್ಟೆಂಬರ್ 20 ಕ್ಕೆ ಮತ್ತೆ ತೆರೆಯಿತು.</p><h3 class="gap">ಈಗಿನ ನಿಯಮಗಳು</h3>${ticks(['ಆನೆಗಳನ್ನ ಮುಟ್ಟೋ ಹಾಗಿಲ್ಲ, ತಿನ್ನಿಸೋ ಹಾಗಿಲ್ಲ, ಸ್ನಾನ ಮಾಡಿಸೋ ಹಾಗಿಲ್ಲ.', 'ಸುಮಾರು 10 ಮೀಟರ್ ದೂರದಲ್ಲಿ, ಬ್ಯಾರಿಕೇಡ್ ಹಿಂದೆ ನಿಲ್ಲಬೇಕು.', 'ಹತ್ತಿರ ಹೋಗಿ ಸೆಲ್ಫಿ ತೆಗೆಯೋ ಹಾಗಿಲ್ಲ.'])}`)}`, '.15,.5')}
${panel(`${head('ಹೋಗೋ ದಾರಿ', `ಕುಶಾಲನಗರ ಬಸ್ ನಿಲ್ದಾಣದಿಂದ ಸುಮಾರು ${kkm('kushalnagar', 'dubare')}. ಮಡಿಕೇರಿ ರಸ್ತೆಯಲ್ಲಿ ಹೋಗಿ, ಗುಡ್ಡೆಹೊಸೂರಿನಲ್ಲಿ ಎಡಕ್ಕೆ ತಿರುಗಿ.`)}${stones('ಕುಶಾಲನಗರದಿಂದ ದುಬಾರೆಗೆ ದೂರ', [['ಕುಶಾಲನಗರ', 0, 'nh'], ['ನಿಸರ್ಗಧಾಮ', road('kushalnagar', 'nisargadhama'), 'nh'], ['ಗುಡ್ಡೆಹೊಸೂರು', road('kushalnagar', 'guddehosur'), 'nh'], ['ಹಾರ್ನ್‌ಬಿಲ್', road('kushalnagar', 'park'), 'sh', 1], ['ದುಬಾರೆ', road('kushalnagar', 'dubare'), 'sh']])}${near([['ಬೇಗ ಹೋಗಿ', 'ಒಂದು ಸಲಕ್ಕೆ 150 ಜನರಿಗೆ ಮಾತ್ರ ಅವಕಾಶ. ಶನಿವಾರ, ಭಾನುವಾರ ಬೆಳಿಗ್ಗೆ 9 ಕ್ಕೇ ಹೋಗಿ.'], ['ಮಳೆಗಾಲದಲ್ಲಿ', 'ಕಾವೇರಿ ತುಂಬಿ ಹರಿದ್ರೆ ದೋಣಿ ನಿಲ್ಲಿಸ್ತಾರೆ. ಹೊರಡೋ ಮುಂಚೆ ವಿಚಾರಿಸಿ.']])}`, '.6,.9')}
${knPark}`,
    faq: [['ದುಬಾರೆ ಆನೆ ಶಿಬಿರ ಈಗ ತೆರೆದಿದೆಯಾ?', 'ಹೌದು. 2026 ರ ಸೆಪ್ಟೆಂಬರ್ 20 ರಿಂದ ತೆರೆದಿದೆ. ನವೆಂಬರ್ ಕೊನೆಯಿಂದ ಸಂಜೆಯೂ ನೋಡಬಹುದು. ವಾರಕ್ಕೆ ಒಂದು ದಿನ ರಜೆ ಇರುತ್ತೆ, ಸಾಮಾನ್ಯವಾಗಿ ಮಂಗಳವಾರ.'], ['ಆನೆಗೆ ಸ್ನಾನ ಮಾಡಿಸಬಹುದಾ?', 'ಇಲ್ಲ. ಮುಟ್ಟೋದು, ತಿನ್ನಿಸೋದು, ಸ್ನಾನ ಮಾಡಿಸೋದು ಮೂರೂ ನಿಂತಿದೆ.'], ['ಮಡಿಕೇರಿಯಿಂದ ಎಷ್ಟು ದೂರ?', `ಸುಮಾರು ${kkm('dubare', 'madikeri')}.`], ['ಹತ್ತಿರ ಇನ್ನೇನಿದೆ?', `ಹಾರ್ನ್‌ಬಿಲ್ ಅಡ್ವೆಂಚರ್ ಕೂರ್ಗ್ ${kkm('park', 'dubare')}, ಚಿಕ್ಲಿಹೊಳೆ ಜಲಾಶಯ ${kkm('dubare', 'chiklihole')}, ನಿಸರ್ಗಧಾಮ ${kkm('dubare', 'nisargadhama')}.`]],
    next: ['/kn/kushalnagar-pravasi-sthalagalu/', '/kn/', '/dubare-elephant-camp-timings/'], sources: ['dh', 'daiji', 'kf', 'cnbc', 'travelsa', 'osm'],
  });

  /* ---------------- the contents page ---------------- */
  const groups = [['Around the park', ['/things-to-do-near-kushalnagar/', '/kushalnagar-tourist-places/', '/dubare-elephant-camp-timings/', '/places-to-visit-near-dubare-elephant-camp/', '/dubare-or-harangi-elephant-camp/', '/harangi-dam-elephant-camp/', '/chiklihole-reservoir/', '/nisargadhama-coorg/', '/golden-temple-coorg/']], ['Games and money', ['/adventure-park-in-coorg/', '/adventure-activities-in-coorg/']], ['Whole trips', ['/things-to-do-in-coorg-with-friends/', '/coorg-with-family/', '/mysore-to-coorg-one-day-trip/', '/bangalore-to-coorg-2-day-itinerary/', '/places-to-visit-on-the-way-bangalore-to-coorg/']], ['Seasons', ['/coorg-in-january/', '/best-time-to-visit-coorg/']], ['ಕನ್ನಡ', ['/kn/kushalnagar-pravasi-sthalagalu/', '/kn/dubare-ane-shibira/']]];
  const hub = {
    path: HUB[1], crumb: 'Guides', footer: 'All guides', film: { from: 100, to: 108 }, updated: RECHECKED, h1: 'Coorg guides from the Kushalnagar side',
    title: 'Coorg Travel Guides from Kushalnagar | Hornbill Adventure Coorg', description: 'Hours, distances, prices and day plans for the places around Kushalnagar, Coorg: Dubare, the Golden Temple, Nisargadhama, Chiklihole and more. Checked in December 2026.',
    body: () => `
<section class="scene hero" data-u="0"><div class="intro"><nav class="crumbs" aria-label="Breadcrumb"><a href="/">Hornbill Adventure Coorg</a> <span aria-hidden="true">/</span> <span>Guides</span></nav><h1>Coorg guides from the Kushalnagar side</h1><p class="lead">We are out here every day, so we get asked. Hours, distances and day plans, checked and dated.</p></div></section>
${groups.map(([n, list], i) => panel(`${head(n)}<ul class="links">${list.map((path) => { const g = all.find((x) => x.path === path) || h.pages.find((x) => x.path === path); return `<li><a href="${path}"${g.lang ? ` lang="${g.lang}" hreflang="${g.lang}"` : ''}><b>${g.h1}</b><span>${g.short}</span></a></li>`; }).join('')}</ul>`, i === 0 ? '.2,.5' : '', 'next')).join('\n')}
<section class="scene last" data-u="1"><div class="intro"><h2>Ask us the rest</h2><div class="btns">${waBtn('Ask on WhatsApp', 'Hi Hornbill Adventure Coorg! We are planning a trip to Coorg and have a question: ')}${callBtn()}</div></div></section>`,
  };
  const out = [...all, hub]; // the footer lists them in this order
  return out.map((p) => ({ ...p, body: p.body() }));
}
