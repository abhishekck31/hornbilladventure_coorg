// Cluster 4: Area, Town & Stay-Proximity Guides (16 pages) capturing local & resort-guest search queries.
import { DIST } from './shared.mjs';

export function areaPages(b) {
  const { rs, links, panel, head, two, ticks, table, parkCard, facts } = b;
  const parent = ['Places', '/coorg-places/'];

  const specs = [
    {
      path: '/things-to-do-in-bylakuppe/', crumb: 'Bylakuppe', h1: 'Things to do in Bylakuppe', short: 'Golden Temple, Sera monasteries & Tibetan food.',
      title: 'Things to Do in Bylakuppe (Coorg): Monasteries, Food & More',
      description: `Beyond the Golden Temple in Bylakuppe: Sera Jey debates, momos & thukpa lanes, Kushalnagar (${DIST.kushalnagar.bylakuppe} km) & Hornbill Adventure Coorg (${DIST.park.golden} km).`,
      lead: `One of India’s largest Tibetan settlements, right across the Kaveri from Kushalnagar. Free temples, great food, and an easy drive on to Dubare.`,
      dist: DIST.park.golden, fromName: 'Bylakuppe',
      body: `
${panel(two(`<h2>Must-see in Bylakuppe</h2>${ticks(['<a href="/golden-temple-coorg/">Golden Temple (Namdroling Monastery)</a> — towering gilded Buddhas, free entry.', '<a href="/sera-jey-monastery-bylakuppe/">Sera Jey & Sera Mey monasteries</a> — quieter courtyards & afternoon debates.', 'Tibetan eateries near the monastery gates — steaming momos, thukpa and tingmo.', 'Local handicraft shops for prayer flags, singing bowls & woollens.'])}`,
  `<h2>Practical notes</h2>${facts([['District', 'Technically Mysuru district, right beside Coorg'], ['From Kushalnagar', `About ${DIST.kushalnagar.bylakuppe} km`], ['From Hornbill park', `About ${DIST.park.golden} km`], ['Permit', 'Indians need none; foreign nationals require MHA permit']])}`))}`,
      next: ['/golden-temple-coorg/', '/sera-jey-monastery-bylakuppe/', '/things-to-do-near-golden-temple-bylakuppe/', '/best-places-to-eat-in-kushalnagar/'],
    },
    {
      path: '/things-to-do-in-suntikoppa/', crumb: 'Suntikoppa', h1: 'Things to do in Suntikoppa', short: 'Coffee-belt town midway between Kushalnagar & Madikeri.',
      title: 'Things to Do in Suntikoppa, Coorg: Distances & Day Plan',
      description: `Staying in Suntikoppa? You sit midway between Madikeri (14 km) and Kushalnagar (${DIST.kushalnagar.suntikoppa} km). Best nearby sights plus Hornbill park (${DIST.park.suntikoppa} km).`,
      lead: `Tucked neatly between Kushalnagar and Madikeri on NH 275—one of the smartest base towns for hitting both sides of Coorg without long drives.`,
      dist: DIST.park.suntikoppa, fromName: 'Suntikoppa',
      body: `
${panel(`${head('Distances from Suntikoppa')}${table(['Place', 'Approx. road km', 'Good for'], [
        ['Nisargadhama', '13 km', 'Bamboo island & deer'],
        ['<a href="/">Hornbill Adventure Coorg</a>', `${DIST.park.suntikoppa} km`, 'Quads, mud karts, paintball & archery'],
        ['Madikeri town', '14 km', 'Fort, Raja’s Seat, Abbey Falls'],
        ['<a href="/dubare-elephant-camp-timings/">Dubare Elephant Camp</a>', '19 km', 'Elephants (9:30 AM / 4 PM)'],
        ['<a href="/golden-temple-coorg/">Golden Temple</a>', '20 km', 'Tibetan monastery & lunch'],
      ])}`)}`,
      next: ['/kushalnagar-tourist-places/', '/madikeri-tourist-places/', '/adventure-park-in-coorg/', '/dubare-elephant-camp-timings/'],
    },
    {
      path: '/things-to-do-in-guddehosur/', crumb: 'Guddehosur', h1: 'Things to do near Guddehosur', short: `The Dubare-road junction, ${DIST.park.guddehosur} km from Hornbill.`,
      title: 'Things to Do near Guddehosur, Kushalnagar: Sights & Park',
      description: `Staying at Guddehosur junction? Nisargadhama is minutes away, Hornbill Adventure Coorg is ${DIST.park.guddehosur} km down SH 91, and Dubare is ~10 km.`,
      lead: `Every car heading from Kushalnagar to Dubare or Siddapura turns left at Guddehosur—making it the most connected junction in East Coorg.`,
      dist: DIST.park.guddehosur, fromName: 'Guddehosur',
      body: `
${panel(two(`<h2>Everything within 15 minutes</h2>${ticks(['<a href="/nisargadhama-coorg/">Nisargadhama</a> — right beside the highway, ~1–2 km away.', `<a href="/">Hornbill Adventure Coorg</a> — just ${DIST.park.guddehosur} km south on SH 91.`, '<a href="/dubare-elephant-camp-timings/">Dubare Elephant Camp</a> — ~10 km further on the same road.', '<a href="/harangi-dam-elephant-camp/">Harangi Backwater</a> — ~10 km north.'])}`,
  `<h2>Stay perk</h2><p>Several riverside resorts and homestays cluster around Guddehosur & Bollur—you avoid town traffic and can reach any Kushalnagar attraction in under 25 minutes.</p>`))}`,
      next: ['/things-to-do-near-nisargadhama/', '/dubare-elephant-camp-timings/', '/nisargadhama-coorg/', '/quad-biking-kushalnagar/'],
    },
    {
      path: '/things-to-do-in-siddapura-coorg/', crumb: 'Siddapura', h1: 'Things to do in Siddapura, Coorg', short: 'Coffee estate belt connected straight to Dubare & Hornbill.',
      title: 'Things to Do in Siddapura, Coorg: Estates, Dubare & Games',
      description: `Visiting Siddapura in Coorg? Explore quiet coffee estates plus Dubare (~15 km), Hornbill Adventure Coorg (${DIST.park.siddapura} km) & Chiklihole Reservoir.`,
      lead: `A calm plantation hub on SH 91 connecting East Coorg with Virajpet. Drive 25 minutes north to reach Dubare, Chiklihole and Hornbill.`,
      dist: DIST.park.siddapura, fromName: 'Siddapura',
      body: `
${panel(two(`<h2>Easy half-day loop from Siddapura</h2>${ticks(['Drive north on SH 91 past quiet estate bends toward Dubare (~15 km).', `Stop at <a href="/">Hornbill Adventure Coorg</a> (${DIST.park.siddapura} km) for ${links.quad}, ${links.paint} or ${links.arch}.`, 'Detour to <a href="/chiklihole-reservoir/">Chiklihole Reservoir</a> for sunset on the way back.'])}`,
  `<h2>Why guests stay here</h2><p>Siddapura hosts luxury and boutique plantation stays far quieter than Madikeri town, while keeping both Kushalnagar and Virajpet within a 30–40 minute drive.</p>`))}`,
      next: ['/dubare-elephant-camp-timings/', '/chiklihole-reservoir/', '/things-to-do-in-virajpet/', '/coorg-coffee-plantation-tour-guide/'],
    },
    {
      path: '/things-to-do-in-nanjarayapatna/', crumb: 'Nanjarayapatna', h1: 'Things to do in Nanjarayapatna', short: `Riverside belt ${DIST.park.nanjarayapatna} km from Hornbill.`,
      title: 'Things to Do in Nanjarayapatna (Dubare Road, Coorg)',
      description: `Staying in Nanjarayapatna near Dubare? Hornbill Adventure Coorg is just ${DIST.park.nanjarayapatna} km away. Combine elephants, still-water rafting & 6 adventure games.`,
      lead: `The peaceful riverfront village right next to Dubare—just ${DIST.park.nanjarayapatna} km from Hornbill Adventure Coorg.`,
      dist: DIST.park.nanjarayapatna, fromName: 'Nanjarayapatna',
      body: `
${panel(two(`<h2>Right on your doorstep</h2>${ticks([`<a href="/">Hornbill Adventure Coorg</a> — ~${DIST.park.nanjarayapatna} km away, open till 8 PM.`, '<a href="/dubare-elephant-camp-timings/">Dubare Elephant Camp</a> — jetty right nearby.', 'Seasonal Kaveri rafting & coracle operators (check water levels).', '<a href="/chiklihole-reservoir/">Chiklihole Reservoir</a> — ~5–6 km for a quiet sunset.'])}`,
  `<h2>Perfect afternoon fill</h2><p>Between resort check-in and dinner, pop over for a guided quad ride (${rs('quad')}) or mud kart (${rs('kart')} for two) without touching the highway.</p>`))}`,
      next: ['/adventure-park-near-dubare/', '/dubare-elephant-camp-timings/', '/coorg-river-rafting-guide/', '/things-to-do-in-balgodu-kushalnagar/'],
    },
    {
      path: '/things-to-do-in-somwarpet/', crumb: 'Somwarpet', h1: 'Things to do in Somwarpet', short: 'North Coorg: Mallalli Falls, Honnamana Kere & Harangi.',
      title: 'Things to Do in Somwarpet, Coorg: Waterfalls & Lakes',
      description: `North Coorg guide for Somwarpet: Mallalli Falls (23 km), Honnamana Kere (6 km), Kotebetta, Harangi & drive to Kushalnagar (${DIST.kushalnagar.somwarpet} km).`,
      lead: `Coffee hills, empty winding roads and Kodagu’s tallest waterfalls—North Coorg feels worlds apart from weekend Madikeri traffic.`,
      dist: DIST.park.somwarpet, fromName: 'Somwarpet',
      body: `
${panel(`${head('Top stops around Somwarpet')}${table(['Place', 'From Somwarpet', 'Best for'], [
        ['<a href="/honnamana-kere-lake-coorg/">Honnamana Kere Lake</a>', '~6 km', 'Free scenic lake & Gowri temple'],
        ['<a href="/mallalli-falls-coorg/">Mallalli Falls</a>', '~23 km', 'Towering drop, 400–500 steps'],
        ['<a href="/kotebetta-trek-coorg/">Kotebetta Trek</a>', '~28 km', 'High grassland hike'],
        ['<a href="/harangi-dam-elephant-camp/">Harangi Backwater</a>', '~24 km', 'Evening sunset & elephant camp'],
        ['<a href="/">Hornbill Adventure Coorg</a>', `~${DIST.park.somwarpet} km`, 'Quads, mud karts, paintball & archery'],
      ])}`)}`,
      next: ['/mallalli-falls-coorg/', '/honnamana-kere-lake-coorg/', '/kotebetta-trek-coorg/', '/harangi-dam-elephant-camp/'],
    },
    {
      path: '/things-to-do-in-virajpet/', crumb: 'Virajpet', h1: 'Things to do in Virajpet', short: 'South Coorg town, coffee estates & route north.',
      title: 'Things to Do in Virajpet, Coorg: Sights & Distances',
      description: `Guide to Virajpet in South Coorg: St. Anne’s Church, Perumbadi Lake, Kabbe Hills, drive to Kannur & ${DIST.kushalnagar.virajpet} km to Kushalnagar.`,
      lead: `One of Kodagu’s oldest market towns—closest to Kannur Airport and an easy gateway to both South Coorg forests and East Coorg adventures.`,
      dist: DIST.park.virajpet, fromName: 'Virajpet',
      body: `
${panel(two(`<h2>Around Virajpet</h2>${ticks(['St. Anne’s Church — historic Gothic-style church perched above town.', 'Tadiandamol, Chelavara Falls & Nalknad Palace (Kakkabe belt).', 'Spice & coffee shopping in local town markets.', `Drive ~${DIST.park.virajpet} km north via Siddapura to Hornbill Adventure Coorg.`])}`,
  `<h2>Route perk</h2><p>Travellers landing at Kannur Airport reach Virajpet first (~80–90 km through Makutta), skipping Mysuru completely.</p>`))}`,
      next: ['/south-coorg-tourist-places/', '/kannur-to-coorg-distance-route/', '/tadiandamol-trek-coorg/', '/things-to-do-in-gonikoppal/'],
    },
    {
      path: '/things-to-do-in-gonikoppal/', crumb: 'Gonikoppal', h1: 'Things to do in Gonikoppal', short: 'Gateway to Nagarahole, Iruppu & smoky Kodava food.',
      title: 'Things to Do in Gonikoppal, Coorg: Food, Safari & Sights',
      description: `Guide to Gonikoppal in South Coorg: gateway to Nagarahole Tiger Reserve, Iruppu Falls, grilled pandi pork eateries & ${DIST.park.gonikoppal} km to Hornbill park.`,
      lead: `The lively commercial heart of South Coorg—your last big town stop for fuel and Kodava lunches before Nagarahole or Iruppu Falls.`,
      dist: DIST.park.gonikoppal, fromName: 'Gonikoppal',
      body: `
${panel(two(`<h2>Why travellers stop in Gonikoppal</h2>${ticks(['Best base for South Coorg Kodava eateries (pandi pork grills, local rice dishes).', 'Gateway to <a href="/nagarhole-national-park-safari/">Nagarahole safari</a> and <a href="/iruppu-falls-coorg/">Iruppu Falls</a>.', 'About 45–50 minutes drive to Dubare & Hornbill Adventure Coorg via Siddapura.'])}`,
  `<h2>Fill fuel & stock up</h2><p>Petrol pumps, ATMs and pharmacies are far fewer once you turn into the forest stretches around Kutta and Nagarahole.</p>`))}`,
      next: ['/south-coorg-tourist-places/', '/nagarhole-national-park-safari/', '/iruppu-falls-coorg/', '/coorg-food-guide-kodava-cuisine/'],
    },
    {
      path: '/things-to-do-in-madikeri/', crumb: 'Things to do in Madikeri', short: '1-day walking & driving plan around town.',
      title: 'Things to Do in Madikeri in 1 Day: Walking & Driving Plan',
      description: `How to spend a day in Madikeri: Abbey Falls morning, Fort & Omkareshwara Temple, Kodava lunch, Gaddige, Raja’s Seat sunset & next-day Kushalnagar games.`,
      h1: 'Things to do in Madikeri', lead: `Keep the car parked in central Madikeri—the fort, temple and Raja’s Seat are all within a short walk.`,
      dist: DIST.park.madikeri, fromName: 'Madikeri',
      body: `
${panel(`${head('One easy day in Madikeri')}${b.day([
        ['9:00 AM', 'Abbey Falls', 'Beat tour buses on the 8 km morning drive.'],
        ['11:00 AM', 'Madikeri Fort', 'Explore the grounds & museum (skip museum on Monday).'],
        ['12:30 PM', 'Kodava lunch', 'Try pandi curry, kadambuttu or bamboo shoot curry in town.'],
        ['3:00 PM', 'Gaddige & coffee estate', 'Quiet tombs overlooking the valley, plus fresh filter coffee.'],
        ['5:15 PM', 'Raja’s Seat & Omkareshwara', 'Sunset view first, then evening lamps at the temple (reopens ~5 PM).'],
      ])}`)}`,
      next: ['/madikeri-tourist-places/', '/abbey-falls-coorg/', '/rajas-seat-madikeri/', '/kushalnagar-vs-madikeri-where-to-stay/'],
    },
    {
      path: '/things-to-do-near-nisargadhama/', crumb: 'Near Nisargadhama', h1: 'Things to do near Nisargadhama', short: `Hornbill is ${DIST.park.nisargadhama} km away; full-day loop.`,
      title: 'Things to Do near Nisargadhama (Coorg): Distances & Plan',
      description: `After Kaveri Nisargadhama, Hornbill Adventure Coorg is ${DIST.park.nisargadhama} km away, Golden Temple 8 km, Harangi 8 km & Dubare 11 km.`,
      lead: `The bamboo island takes 1 to 2 hours. Here are the closest stops by road to fill the rest of your day.`,
      dist: DIST.park.nisargadhama, fromName: 'Nisargadhama',
      body: `
${panel(`${head('Road distances from Nisargadhama')}${table(['Place', 'Road km', 'Time to keep'], [
        ['<a href="/">Hornbill Adventure Coorg</a>', `${DIST.park.nisargadhama} km`, '2–3 hours (open till 8 PM)'],
        ['<a href="/harangi-dam-elephant-camp/">Harangi Dam & Elephants</a>', '8 km', '1.5 hours'],
        ['<a href="/golden-temple-coorg/">Golden Temple, Bylakuppe</a>', '8 km', '1–2 hours'],
        ['<a href="/dubare-elephant-camp-timings/">Dubare Elephant Camp</a>', '11 km', '1.5 hours'],
        ['<a href="/chiklihole-reservoir/">Chiklihole Reservoir</a>', '11 km', '45 minutes'],
      ])}`)}`,
      next: ['/nisargadhama-coorg/', '/dubare-vs-nisargadhama/', '/adventure-park-in-coorg/', '/kushalnagar-tourist-places/'],
    },
    {
      path: '/things-to-do-near-golden-temple-bylakuppe/', crumb: 'Near Golden Temple', h1: 'Things to do near Golden Temple, Bylakuppe', short: 'Sera, Tibetan lunch, Nisargadhama & Hornbill.',
      title: 'Things to Do near Golden Temple (Bylakuppe, Coorg)',
      description: `Visited Namdroling Monastery? Add Sera Jey (4 km), Nisargadhama (8 km), Hornbill Adventure Coorg (${DIST.park.golden} km) & Dubare (19 km).`,
      lead: `Most visitors spend 90 minutes at Namdroling and wonder what is nearby. Five great stops sit under 30 minutes away.`,
      dist: DIST.park.golden, fromName: 'the Golden Temple',
      body: `
${panel(`${head('Closest stops after the temple')}${table(['Stop', 'Road km', 'Note'], [
        ['<a href="/sera-jey-monastery-bylakuppe/">Sera Jey Monastery</a>', '~4 km', 'Quiet courtyards & monk debates'],
        ['Kushalnagar town', '5 km', 'Lunch, spices, coffee'],
        ['<a href="/nisargadhama-coorg/">Nisargadhama</a>', '8 km', 'Shady hanging bridge island'],
        ['<a href="/">Hornbill Adventure Coorg</a>', `${DIST.park.golden} km`, 'Quads, mud karts, paintball till 8 PM'],
        ['<a href="/dubare-elephant-camp-timings/">Dubare Elephant Camp</a>', '19 km', '4–5:30 PM evening batch'],
      ])}`)}`,
      next: ['/golden-temple-coorg/', '/sera-jey-monastery-bylakuppe/', '/things-to-do-in-bylakuppe/', '/adventure-park-kushalnagar/'],
    },
    {
      path: '/things-to-do-near-harangi-dam/', crumb: 'Near Harangi Dam', h1: 'Things to do near Harangi Dam', short: `Hornbill is ${DIST.park.harangi} km south; easy afternoon.`,
      title: 'Things to Do near Harangi Dam & Elephant Camp',
      description: `Pair Harangi Dam & Elephant Camp with Hornbill Adventure Coorg (${DIST.park.harangi} km), Nisargadhama (8 km), Honnamana Kere & Golden Temple.`,
      lead: `Harangi is best around sunrise or sunset—pair it with Hornbill Adventure Coorg or Nisargadhama for the middle hours.`,
      dist: DIST.park.harangi, fromName: 'Harangi Dam',
      body: `
${panel(`${head('Nearby by road')}${table(['Stop', 'Distance from Harangi', 'Why go'], [
        ['<a href="/nisargadhama-coorg/">Nisargadhama</a>', '8 km', 'Bamboo shade & deer'],
        ['<a href="/">Hornbill Adventure Coorg</a>', `${DIST.park.harangi} km`, '6 games, open till 8 PM'],
        ['<a href="/golden-temple-coorg/">Golden Temple</a>', '14 km', 'Free monastery & momos'],
        ['<a href="/dubare-elephant-camp-timings/">Dubare</a>', '17 km', 'Second elephant camp across the river'],
        ['<a href="/honnamana-kere-lake-coorg/">Honnamana Kere</a>', '~22 km', 'Quiet hill lake toward Somwarpet'],
      ])}`)}`,
      next: ['/harangi-dam-elephant-camp/', '/dubare-or-harangi-elephant-camp/', '/things-to-do-in-somwarpet/', '/nisargadhama-coorg/'],
    },
    {
      path: '/things-to-do-near-chiklihole-reservoir/', crumb: 'Near Chiklihole', h1: 'Things to do near Chiklihole Reservoir', short: `Only ${DIST.park.chiklihole} km from Hornbill park.`,
      title: 'Things to Do near Chiklihole Reservoir, Coorg',
      description: `Chiklihole is ${DIST.park.chiklihole} km from Hornbill Adventure Coorg and 7 km from Dubare. Build a quiet river-and-mud half-day loop.`,
      lead: `Because Chiklihole has no shops or toilets, pair it as the calm final sunset stop right after playing at Hornbill.`,
      dist: DIST.park.chiklihole, fromName: 'Chiklihole Reservoir',
      body: `
${panel(two(`<h2>The 3-stop quiet loop</h2>${ticks([`<a href="/dubare-elephant-camp-timings/">Dubare Elephant Camp</a> (7 km) — morning or 4 PM elephants.`, `<a href="/">Hornbill Adventure Coorg</a> (${DIST.park.chiklihole} km) — play & wash up before heading to the dam.`, '<a href="/chiklihole-reservoir/">Chiklihole Reservoir</a> — final golden hour, leave before dark.'])}`,
  `<h2>Bring before turning in</h2><p>Pack water, snacks and a litter bag from Kushalnagar—there are zero stalls at Chiklihole.</p>`))}`,
      next: ['/chiklihole-reservoir/', '/places-to-visit-near-dubare-elephant-camp/', '/adventure-park-near-dubare/', '/dubare-elephant-camp-timings/'],
    },
    {
      path: '/things-to-do-in-balgodu-kushalnagar/', crumb: 'Balgodu, Kushalnagar', h1: 'Things to do in Balgodu, Kushalnagar', short: 'Our own doorstep on the Dubare road.',
      title: 'Things to Do in Balgodu, Kushalnagar (Near Dubare Road)',
      description: 'Guide to Balgodu village near Kushalnagar, home to Hornbill Adventure Coorg (near TGI Resort). Distances to Dubare, Chiklihole, Nisargadhama & Golden Temple.',
      lead: `Balgodu is where Hornbill Adventure Coorg sits—right off SH 91 between Guddehosur and Dubare, surrounded by coffee and river forest.`,
      dist: 1, fromName: 'Balgodu',
      body: `
${panel(two(`<h2>Distances right from Balgodu</h2>${facts([['Hornbill Adventure Coorg', 'Right here (near TGI Resort, Balgodu)'], ['Dubare jetty', `${DIST.park.dubare} km`], ['Chiklihole Reservoir', `${DIST.park.chiklihole} km`], ['Nisargadhama', `${DIST.park.nisargadhama} km`], ['Kushalnagar town', `${DIST.park.kushalnagar} km`], ['Golden Temple', `${DIST.park.golden} km`]])}`,
  `<h2>Open hours</h2><p>Hornbill Adventure Coorg welcomes guests from 9 AM to 8 PM daily, with free parking and wheelchair accessible entrance & seating.</p>`))}`,
      next: ['/things-to-do-near-tgi-resort-coorg/', '/adventure-park-in-coorg/', '/dubare-elephant-camp-timings/', '/chiklihole-reservoir/'],
    },
    {
      path: '/things-to-do-near-tgi-resort-coorg/', crumb: 'Near TGI Resort', h1: 'Things to do near TGI Resort, Coorg', short: 'Walking/short-drive guide around Balgodu.',
      title: 'Things to Do near TGI Resort, Kushalnagar (Coorg)',
      description: 'Staying near TGI Resort at Balgodu? Hornbill Adventure Coorg is right next door, Dubare is 5 km away, Chiklihole 6 km & Nisargadhama 6 km.',
      lead: `Guests staying around TGI Resort and nearby Balgodu/Rangasamudra homestays have six adventure games literally next door.`,
      dist: 1, fromName: 'TGI Resort',
      body: `
${panel(two(`<h2>What is right outside</h2>${ticks(['<a href="/">Hornbill Adventure Coorg</a> — right beside the TGI Resort stretch at Balgodu.', `<a href="/dubare-elephant-camp-timings/">Dubare Elephant Camp</a> — ~${DIST.park.dubare} km south.`, `<a href="/chiklihole-reservoir/">Chiklihole Reservoir</a> — ~${DIST.park.chiklihole} km for sunset.`, `<a href="/nisargadhama-coorg/">Nisargadhama</a> — ~${DIST.park.nisargadhama} km north.`, `<a href="/golden-temple-coorg/">Golden Temple</a> — ~${DIST.park.golden} km east.`])}`,
  `<h2>Independent local note</h2><p>Hornbill Adventure Coorg is an independent adventure park located near TGI Resort, not operated by the resort. Guests from any resort or homestay are welcome.</p>`))}`,
      next: ['/things-to-do-in-balgodu-kushalnagar/', '/adventure-park-in-coorg/', '/places-to-visit-near-dubare-elephant-camp/', '/chiklihole-reservoir/'],
    },
    {
      path: '/things-to-do-in-kodagu/', crumb: 'Kodagu guide', h1: 'Things to do in Kodagu (Coorg)', short: 'All four zones of Kodagu district mapped out.',
      title: 'Things to Do in Kodagu (Coorg): East, Central, North & South',
      description: 'Complete Kodagu district guide organized by direction: East (Kushalnagar, Dubare, Hornbill), Central (Madikeri), North (Somwarpet) & South (Nagarahole, Iruppu).',
      lead: `Coorg and Kodagu are the same district. Plan one zone per day instead of crisscrossing winding hill roads.`,
      dist: DIST.park.kushalnagar, fromName: 'Kushalnagar',
      body: `
${panel(`${head('Four zones of Kodagu')}${table(['Zone', 'Main base', 'Highlights', 'Ideal days'], [
        ['East (river side)', 'Kushalnagar', 'Dubare, Nisargadhama, Golden Temple, Harangi, Hornbill park', '1 day'],
        ['Central (hills)', 'Madikeri', 'Abbey Falls, Raja’s Seat, Fort, Mandalpatti, Talakaveri', '1–2 days'],
        ['North (falls)', 'Somwarpet', 'Mallalli Falls, Honnamana Kere, Kotebetta', '1 day'],
        ['South (forest)', 'Virajpet / Gonikoppal', 'Nagarahole safari, Iruppu Falls, Barapole, Tadiandamol', '1–2 days'],
      ], 'wide')}`)}`,
      next: ['/coorg-tourist-places-complete-list/', '/coorg-3-day-itinerary/', '/coorg-4-day-itinerary/', '/kushalnagar-tourist-places/'],
    },
  ];

  return specs.map((s) => ({
    cluster: 'places',
    parent,
    wa: `Hi Hornbill Adventure Coorg! We are near ${s.fromName} and would like to book games today.`,
    endline: 'Drop in for a game or two',
    nextStop: [s.dist, '/adventure-park-in-coorg/', 'Hornbill Adventure Coorg', `About ${s.dist} km by road from ${s.fromName}.`],
    sections: `${s.body}${parkCard('Stop by Hornbill Adventure Coorg', [`Six outdoor games priced separately from ${rs('archery')} to ${rs('quad')}, open 9 AM to 8 PM daily—about ${s.dist} km from ${s.fromName}.`], `Hi Hornbill Adventure Coorg! We are near ${s.fromName} and would like to book games today.`, 'a-quad')}`,
    faq: [
      [`How far is Hornbill Adventure Coorg from ${s.fromName}?`, `Approximately ${s.dist} km by road. Open every day from 9 AM to 8 PM.`],
      ['Do we need to book ahead?', 'Send a quick WhatsApp message with your group size and timing so games are ready when you arrive.'],
    ],
    sources: ['osm', 'kodagu'],
    ...s,
  }));
}
