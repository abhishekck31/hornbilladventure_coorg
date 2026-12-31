// Cluster 5: Remaining 10 Month-by-Month Coorg Guides (March–December) backed by CLIMATE data from src/data.mjs + 2027 holidays.
import { DIST } from './shared.mjs';

export function monthPages(b) {
  const { CLIMATE, rs, links, panel, head, two, ticks, day, parkCard, facts } = b;
  const parent = ['Seasons', '/coorg-months/'];

  const meta = [
    { idx: 2, slug: 'march', name: 'March', tagline: 'Warm afternoons, coffee blossom bursts & Good Friday weekend.',
      good: ['Coffee blossom explodes white across estates after early showers or sprinklers.', 'Quiet weekdays before summer school holidays.', 'Dry red mud track—fast quads, zero monsoon mud pauses.'],
      skip: ['Waterfalls (Abbey, Mallalli) are thin.', 'Kaveri runs low—check water before counting on Dubare rafting.', 'Midday heat (12–3:30 PM) can touch 32 °C+ in Kushalnagar.'],
      holidays: 'Maha Shivaratri (Sat 6 Mar), Ramzan (Wed 10 Mar) and Good Friday long weekend (Fri 26–Sun 28 Mar 2027).',
      pack: 'Cap, sunscreen, light cottons, sunglasses for dust, closed shoes for riding.',
      prev: '/coorg-in-february/', nextM: '/coorg-in-april/' },
    { idx: 3, slug: 'april', name: 'April', tagline: 'School-break month: go out early, rest at noon, play after 4 PM.',
      good: ['Long bright mornings for Dubare, Nisargadhama & Golden Temple.', 'Hornbill stays open till 8 PM—ideal for cooler post-4 PM games.', 'Occasional evening pre-monsoon storms cool the air dramatically.'],
      skip: ['Walking the Golden Temple stone courtyard barefoot at noon (pack socks).', 'Midday sightseeing between 12 and 3:30 PM.', 'Low river rafting expectations.'],
      holidays: 'Ugadi (Wed 7 Apr) and Ambedkar Jayanti (Wed 14 Apr 2027); Karnataka summer school break begins around 11 April.',
      pack: 'Extra water, electrolytes, cotton shirts, caps, socks for temple floors, closed shoes.',
      prev: '/coorg-in-march/', nextM: '/coorg-in-may/' },
    { idx: 4, slug: 'may', name: 'May', tagline: 'Lush turn before monsoon, with dramatic evening thunderstorms.',
      good: ['Cooler than April by a couple of degrees as pre-monsoon rain refreshes coffee estates.', 'Green scenery begins returning across Kodagu.', 'Bakrid long weekend offers a strong 3-day escape.'],
      skip: ['Open ground during afternoon thunder—step indoors early.', 'Late-evening ghat driving in sudden heavy downpours.'],
      holidays: 'May Day (Sat 1 May) and Bakrid long weekend (Sat 15–Mon 17 May 2027; moon-dependent).',
      pack: 'Light rain jacket, spare clothes for evening showers, insect repellent, sturdy shoes.',
      prev: '/coorg-in-april/', nextM: '/coorg-in-june/' },
    { idx: 5, slug: 'june', name: 'June', tagline: 'Monsoon arrives—mist returns, prices dip and greenery explodes.',
      good: ['Lower midweek hotel rates than peak winter.', 'Waterfalls like Abbey and Mallalli begin roaring back.', 'Empty quiet roads and dramatic coffee-estate mist.'],
      skip: ['Counting on outdoor rides during heavy downpours—message before driving.', 'Unlit forest stretches like Chiklihole during storms.'],
      holidays: 'Last day of Muharram (Wed 16 Jun 2027).',
      pack: 'Quick-dry clothes, waterproof jacket, sandals for wet walks + spare closed shoes for quads.',
      prev: '/coorg-in-may/', nextM: '/coorg-in-july/' },
    { idx: 6, slug: 'july', name: 'July', tagline: 'Wettest month of the year—peak waterfalls & Barapole rafting.',
      good: ['Barapole white-water rafting hits peak monsoon rapids.', 'Abbey Falls, Mallalli Falls & Iruppu Falls at thunderous full power.', 'Best budget room rates on weekdays.'],
      skip: ['Hill treks in heavy rain or fog—Mandalpatti views often vanish in cloud.', 'Kaveri boat crossings when high water closes Dubare temporarily.'],
      holidays: 'No major general Karnataka holiday—very quiet weekdays.',
      pack: 'Full rain gear, leech socks for forest paths, extra dry outfits, plastic pouches for phones.',
      prev: '/coorg-in-june/', nextM: '/coorg-in-august/' },
    { idx: 7, slug: 'august', name: 'August', tagline: 'Peak Kodagu green with fuller falls & Independence Day break.',
      good: ['Incredible emerald hills across Kushalnagar, Madikeri & Somwarpet.', 'Chiklihole Reservoir frequently spills over its curved wall.', 'East Coorg (Kushalnagar) often gets lighter rain than Madikeri hills.'],
      skip: ['Heavy-rain days on slippery waterfall stones.', 'Unconfirmed elephant-camp boat trips—check morning river level.'],
      holidays: 'Independence Day & Eid-Milad fall on Sunday 15 August 2027 (Fri 13 Aug optional Varamahalakshmi).',
      pack: 'Raincoat, extra socks, dry change of clothes after mud karts or quads, anti-fog wipe.',
      prev: '/coorg-in-july/', nextM: '/coorg-in-september/' },
    { idx: 8, slug: 'september', name: 'September', tagline: 'Rain eases, Dubare shines & Kodagu celebrates Kail Muhurtha.',
      good: ['Fresh green hills with increasing clear blue mornings.', 'Great shoulder-season room pricing before October Dasara.', 'Both Dubare & Harangi elephant camps run smoothly under 2026 rules.'],
      skip: ['Occasional afternoon monsoon tail showers—keep timings flexible.'],
      holidays: 'Kail Muhurtha (Fri 3 Sep 2027, Kodagu local holiday) & Ganesh Chaturthi (Sat 4 Sep).',
      pack: 'Light rain shell, grip shoes, sunglasses for sunny breaks.',
      prev: '/coorg-in-august/', nextM: '/coorg-in-october/' },
    { idx: 9, slug: 'october', name: 'October', tagline: 'Golden light, full waterfalls & festive Dasara crowds.',
      good: ['Post-monsoon clarity returns—best month for waterfalls + views together.', 'Comfortable 26 °C days and crisp 19 °C nights in Kushalnagar.', 'Tula Sankramana brings cultural energy to Talakaveri & Kodagu.'],
      skip: ['Leaving rooms or games unbooked during Dasara & Deepavali weekends.', 'Heavy Mysuru highway traffic during Dasara week.'],
      holidays: 'Gandhi Jayanti (Sat 2 Oct), Mahanavami/Vijaya Dashami (9–10 Oct), Tula Sankramana (Mon 18 Oct, Kodagu) & Deepavali (28 & 30 Oct 2027).',
      pack: 'Light evening layer, closed shoes, sunglasses, umbrella for passing showers.',
      prev: '/coorg-in-september/', nextM: '/coorg-in-november/' },
    { idx: 10, slug: 'november', name: 'November', tagline: 'Cool misty mornings return—start of Coorg’s prime season.',
      good: ['Sharp drop in rainy days (average 8 vs 14 in October).', 'Ideal outdoor temperatures for playing all day at Hornbill.', 'Kannada Rajyotsava starts the month with a great long weekend.'],
      skip: ['Waiting until Friday night to book homestays on long weekends.'],
      holidays: 'Kannada Rajyotsava long weekend (Sat 30 Oct–Mon 1 Nov 2027, right after Deepavali).',
      pack: 'Light jacket or hoodie for morning mist, closed shoes, sunglasses.',
      prev: '/coorg-in-october/', nextM: '/coorg-in-december/' },
    { idx: 11, slug: 'december', name: 'December', tagline: 'Peak crisp winter weather, Huthari festival & festive buzz.',
      good: ['Dry clear days (~26 °C) and crisp ~15 °C nights.', 'Huthari harvest festival brings traditional Kodava spirit.', 'Coffee berries turn bright crimson on the bushes—harvest starts soon.'],
      skip: ['Walk-in trips during Christmas–New Year week without bookings.', 'Late departures from Bengaluru on holiday Saturdays (heavy expressway tolls/queues).'],
      holidays: 'Huthari (Mon 13 Dec 2027, Kodagu local) & Christmas (Sat 25 Dec; Fri 24 Dec optional).',
      pack: 'Warm fleece/jacket for evenings, closed shoes, sunglasses, lip balm.',
      prev: '/coorg-in-november/', nextM: '/coorg-in-january/' },
  ];

  return meta.map((m) => {
    const [label, hi, lo, mm, days] = CLIMATE[m.idx];
    const isWet = mm >= 150;
    const isHot = hi >= 30;
    return {
      path: `/coorg-in-${m.slug}/`,
      cluster: 'months',
      parent,
      crumb: `Coorg in ${m.name}`,
      short: `${hi} °C / ${lo} °C, ${mm} mm rain avg (${days} wet days).`,
      title: `Coorg in ${m.name} 2027: Weather, Rain & What to Do`,
      description: `Coorg in ${m.name}: average ${hi} °C day / ${lo} °C night, ${mm} mm rain (${days} days) in Kushalnagar. Holidays in 2027, what is open & best daily plan.`,
      h1: `Coorg in ${m.name}`,
      lead: `${m.tagline} Kushalnagar averages ${hi}\u00a0°C by day, ${lo}\u00a0°C at night and ${mm}\u00a0mm of rain over ${days} ${days === 1 ? 'day' : 'days'}.`,
      wa: `Hi Hornbill Adventure Coorg! We are planning to visit Coorg in ${m.name}. Which games are open and what times work best?`,
      endline: `Every month has its mud—see you in ${m.name}`,
      nextStop: [DIST.park.kushalnagar, '/adventure-park-in-coorg/', 'Hornbill Adventure Coorg', `${DIST.park.kushalnagar} km from Kushalnagar, open daily 9 AM–8 PM.`],
      sections: `
${panel(two(`<h2>${label} weather in Kushalnagar</h2>${facts([['Day high', `About ${hi}\u00a0°C`], ['Night low', `About ${lo}\u00a0°C (cooler in Madikeri)`], ['Average rain', `${mm} mm across ~${days} ${days === 1 ? 'day' : 'days'}`], ['2027 holidays', m.holidays], ['Pack', m.pack]])}`,
  `<h3>What is good in ${m.name}</h3>${ticks(m.good)}<h3 class="gap">Watch out for</h3>${ticks(m.skip)}`))}
${panel(`${head(`Best way to pace a day in ${m.name}`)}${day([
  [isHot ? '8:30 AM' : '9:30 AM', 'Start with elephants or nature', `Do ${links.dubare} or shady ${links.nisarga} early before crowds build.`],
  [isHot ? '12:00 PM' : '1:00 PM', 'Lunch & town break', 'Eat in Kushalnagar or grab momos in Bylakuppe while visiting the Golden Temple.'],
  [isHot ? '4:15 PM' : '2:30 PM', 'Hornbill Adventure Coorg', `Play ${links.quad} (${rs('quad')}), ${links.kart} (${rs('kart')} for 2) or ${links.paint}. ${isWet ? 'Message us that morning to check rain status.' : 'Open daily until 8 PM.'}`],
  ['Sunset', 'Chiklihole or Harangi', 'Wrap up beside quiet water and head back before roads get fully dark.'],
])}`)}
${parkCard(`Visiting in ${m.name}? Check conditions first`, [`East Coorg around Kushalnagar stays noticeably drier than Madikeri hills. Drop us a WhatsApp on your travel morning and we will tell you honestly how the red mud track looks.`], `Hi Hornbill Adventure Coorg! We are visiting in ${m.name}. How is the track looking?`, isWet ? 'a-kart' : 'a-quad')}`,
      faq: [
        [`Is ${m.name} a good time to visit Coorg?`, isWet ? `Yes if you love lush green hills and roaring waterfalls; pack rain gear and stay flexible with outdoor activities.` : isHot ? `Yes if you plan mornings early and shift outdoor games to after 4 PM.` : `Yes—${m.name} offers some of the most comfortable outdoor weather of the year in Coorg.`],
        [`Does it rain in Coorg in ${m.name}?`, `Kushalnagar averages about ${mm} mm of rain spread over ${days} ${days === 1 ? 'day' : 'days'} in ${m.name}; Madikeri hills receive higher rainfall.`],
        [`Are quad biking and paintball open in ${m.name}?`, 'Yes—Hornbill Adventure Coorg operates all twelve months from 9 AM to 8 PM. Only heavy downpours pause outdoor tracks temporarily.'],
      ],
      next: [m.prev, m.nextM, '/best-time-to-visit-coorg/', '/coorg-long-weekend-calendar-2027/'],
      sources: ['climate', 'holidays', 'osm'],
    };
  });
}
