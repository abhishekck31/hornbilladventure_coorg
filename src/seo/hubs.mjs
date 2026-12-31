// Cluster 10: 6 Structured Hub Pages so every landing page is cleanly crawlable within 2 clicks without bloating the footer!
import { SEO_DATE, dayLabel } from './shared.mjs';

export function hubPages(allPages, h) {
  const { waBtn, callBtn } = h;
  const listHtml = (items) =>
    `<ul class="links">${items
      .map((p) => `<li><a href="${p.path}"${p.lang ? ` lang="${p.lang}" hreflang="${p.lang}"` : ''}><b>${p.h1}</b><span>${p.short || p.description}</span></a></li>`)
      .join('')}</ul>`;

  const byCluster = (c) => allPages.filter((p) => p.cluster === c && !p.isHub);

  const defs = [
    {
      path: '/coorg-adventures/', crumb: 'Adventures', cluster: 'adventures', isHub: true,
      title: 'Coorg Adventure Guides: Quads, Paintball, Mud Karts & Groups',
      description: 'Every adventure & activity guide for Kushalnagar and Coorg: ATV rides, mud go karting, paintball, archery, air rifle, team outings & honest comparisons.',
      h1: 'Coorg adventure & activity guides',
      lead: 'Prices, rules, group plans and honest comparisons from Hornbill Adventure Coorg near Kushalnagar.',
      items: () => [
        ...allPages.filter((p) => ['/quad-biking-coorg/', '/mud-kart-coorg/', '/paintball-coorg/', '/archery-coorg/', '/team-outing-coorg/', '/adventure-park-in-coorg/', '/adventure-activities-in-coorg/', '/things-to-do-in-coorg-with-friends/'].includes(p.path)),
        ...byCluster('adventures'),
      ],
    },
    {
      path: '/coorg-places/', crumb: 'Places', cluster: 'places', isHub: true,
      title: 'Coorg Places to Visit: Complete Directory & Guides (2027)',
      description: 'Browse every attraction & town guide across Kodagu: Kushalnagar, Dubare, Golden Temple, Nisargadhama, Madikeri, Abbey Falls, Mandalpatti, Mallalli & South Coorg.',
      h1: 'Coorg places & area guides',
      lead: 'Individual guides organized with checked timings, entry fees and road distances from Kushalnagar.',
      items: () => [
        ...allPages.filter((p) => ['/things-to-do-near-kushalnagar/', '/kushalnagar-tourist-places/', '/dubare-elephant-camp-timings/', '/places-to-visit-near-dubare-elephant-camp/', '/dubare-or-harangi-elephant-camp/', '/harangi-dam-elephant-camp/', '/chiklihole-reservoir/', '/nisargadhama-coorg/', '/golden-temple-coorg/'].includes(p.path)),
        ...byCluster('places'),
      ],
    },
    {
      path: '/coorg-itineraries/', crumb: 'Itineraries', cluster: 'itineraries', isHub: true,
      title: 'Coorg Itineraries: 1, 2, 3 & 4 Day Plans + City Trips (2027)',
      description: 'Practical Coorg itineraries from Bengaluru, Mysuru, Mangaluru, Hassan, Chennai, Hyderabad & Coimbatore—plus 2027 long weekend calendar & comparisons.',
      h1: 'Coorg itineraries & weekend trips',
      lead: 'Hour-by-hour plans built around real road distances, Tuesday rest days and 2027 Karnataka holidays.',
      items: () => [
        ...allPages.filter((p) => ['/places-to-visit-in-coorg-in-one-day/', '/bangalore-to-coorg-2-day-itinerary/', '/mysore-to-coorg-one-day-trip/', '/coorg-trip-cost-from-bangalore/', '/coorg-with-family/'].includes(p.path)),
        ...byCluster('itineraries'),
      ],
    },
    {
      path: '/coorg-months/', crumb: 'Seasons', cluster: 'months', isHub: true,
      title: 'Coorg Month by Month Guide: Weather, Rain & Best Time (2027)',
      description: 'All 12 monthly guides for Coorg (January to December) with real Kushalnagar temperature, rainfall averages & 2027 holiday crowds.',
      h1: 'Coorg month by month',
      lead: 'Average Kushalnagar highs, lows, rainfall and 2027 long weekends for all twelve months.',
      items: () => [
        ...allPages.filter((p) => ['/best-time-to-visit-coorg/', '/coorg-in-january/', '/coorg-in-february/', '/coorg-in-summer-with-kids/'].includes(p.path)),
        ...byCluster('months'),
      ],
    },
    {
      path: '/coorg-travel-guide/', crumb: 'Travel guide', cluster: 'travel', isHub: true,
      title: 'Coorg Travel Guide: Routes, Food, Coffee, Budget & FAQs',
      description: 'Everything else for your Coorg trip: routes, nearest railway & airport, KSRTC buses, taxis, Kodava food, coffee tours, safety, budget & FAQs.',
      h1: 'Coorg routes, food & practical guides',
      lead: 'How to reach Kodagu, what to eat, what to pack and honest answers to common road-trip questions.',
      items: () => [
        ...allPages.filter((p) => ['/places-to-visit-on-the-way-bangalore-to-coorg/'].includes(p.path)),
        ...byCluster('travel'),
      ],
    },
    {
      path: '/kn/guides/', crumb: 'ಕನ್ನಡ ಮಾರ್ಗದರ್ಶಿ', cluster: 'kannada', isHub: true, lang: 'kn',
      title: 'ಕೂರ್ಗ್ ಮತ್ತು ಕುಶಾಲನಗರ ಪ್ರವಾಸಿ ಮಾರ್ಗದರ್ಶಿ (ಕನ್ನಡ)',
      description: 'ಕನ್ನಡದಲ್ಲಿ ಕೂರ್ಗ್, ಕುಶಾಲನಗರ, ದುಬಾರೆ, ಗೋಲ್ಡನ್ ಟೆಂಪಲ್, ನಿಸರ್ಗಧಾಮ, ಮಡಿಕೇರಿ ಮತ್ತು ಹಾರ್ನ್‌ಬಿಲ್ ಅಡ್ವೆಂಚರ್ ಪಾರ್ಕ್ ಆಟಗಳ ಸಂಪೂರ್ಣ ಮಾಹಿತಿ.',
      h1: 'ಕನ್ನಡದಲ್ಲಿ ಕೂರ್ಗ್ ಮಾರ್ಗದರ್ಶಿ',
      lead: 'ಕುಶಾಲನಗರ, ದುಬಾರೆ, ಮಡಿಕೇರಿ ಮತ್ತು ಹಾರ್ನ್‌ಬಿಲ್ ಅಡ್ವೆಂಚರ್ ಕೂರ್ಗ್‌ನ ಎಲ್ಲಾ ಮಾಹಿತಿ ಕನ್ನಡದಲ್ಲಿ.',
      items: () => [
        ...allPages.filter((p) => ['/kn/', '/kn/kushalnagar-pravasi-sthalagalu/', '/kn/dubare-ane-shibira/'].includes(p.path)),
        ...byCluster('kannada'),
      ],
    },
  ];

  return defs.map((d) => {
    const kn = d.lang === 'kn';
    const items = d.items();
    return {
      path: d.path,
      lang: d.lang,
      crumb: d.crumb,
      isHub: true,
      cluster: d.cluster,
      updated: SEO_DATE,
      film: { from: 98, to: 112 },
      parent: kn ? ['ಕನ್ನಡ', '/kn/'] : ['Guides', '/coorg-guides/'],
      title: d.title,
      description: d.description,
      h1: d.h1,
      short: `${items.length} ${kn ? 'ಮಾರ್ಗದರ್ಶಿಗಳು' : 'guides'}`,
      hubItems: items.map((x) => ({ name: x.h1, path: x.path })),
      body: `
<section class="scene hero" data-u="0"><div class="intro">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Hornbill Adventure Coorg</a> <span aria-hidden="true">/</span> <a href="${kn ? '/kn/' : '/coorg-guides/'}">${kn ? 'ಕನ್ನಡ' : 'Guides'}</a></nav>
  <h1>${d.h1}</h1><p class="lead">${d.lead}</p>
  <p class="checked">${items.length} ${kn ? 'ಪುಟಗಳು · ಪರಿಶೀಲಿಸಿದ ದಿನ' : 'guides · Updated'} ${dayLabel(SEO_DATE, kn ? 'kn' : 'en-GB')}</p>
</div></section>
<section class="panel next" data-u=".2,.6">${listHtml(items)}</section>
<section class="scene last" data-u="1"><div class="intro"><h2>${kn ? 'ಇನ್ನೇನಾದ್ರೂ ಕೇಳಬೇಕಾ?' : 'Still have a question?'}</h2><div class="btns">${waBtn(kn ? 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೇಳಿ' : 'Ask on WhatsApp', kn ? 'ನಮಸ್ಕಾರ Hornbill Adventure Coorg! ನಮಗೆ ಒಂದು ಮಾಹಿತಿ ಬೇಕು:' : 'Hi Hornbill Adventure Coorg! We are planning a Coorg trip and have a question:')}${callBtn(kn ? 'ಕರೆ ಮಾಡಿ' : 'Call the park')}</div></div></section>`,
    };
  });
}
