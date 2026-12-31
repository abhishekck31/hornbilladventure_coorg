// Cluster 3: Coorg Tourist Places — 20 dedicated deep guides with checked 2026 facts & realistic Kushalnagar/Hornbill distances.
import { DIST } from './shared.mjs';

export function attractionPages(b) {
  const { rs, links, panel, head, two, ticks, near, day, table, parkCard, facts } = b;
  const parent = ['Places', '/coorg-places/'];

  return [
    {
      path: '/abbey-falls-coorg/', cluster: 'places', parent, crumb: 'Abbey Falls', short: 'Timings, ₹15 fee, best months & drive from Kushalnagar.',
      title: 'Abbey Falls Coorg: Timings, Entry Fee, Distance & Best Time',
      description: `Abbey Falls near Madikeri opens 9 AM to 5 PM (entry ₹10–₹15). Distance ${DIST.kushalnagar.abbey} km from Kushalnagar. Best season, parking, monsoon tips & route.`,
      h1: 'Abbey Falls, Coorg', lead: `A 70-foot waterfall tucked inside coffee and spice estates near Madikeri. Short walk from parking, loudest from July to November.`,
      wa: 'Hi Hornbill Adventure Coorg! We are driving between Kushalnagar and Abbey Falls and want to stop at the park.',
      sections: `
${panel(two(`<h2>At the gate</h2>${facts([['Hours', '9:00 AM to 5:00 PM daily'], ['Entry fee', 'About ₹10 to ₹15 per person'], ['Parking', '₹10 to ₹50 depending on vehicle'], ['From Madikeri', 'About 8 km'], ['From Kushalnagar', `About ${DIST.kushalnagar.abbey} km`], ['Time needed', '45–60 minutes']])}`,
  `<h3>What to expect</h3><p>A short paved path winds through private coffee and pepper estates to a viewing bridge facing the falls. Swimming is not permitted. By February–March the cascade shrinks noticeably; come right after monsoon rains for the roar.</p>`))}
${panel(`${head('Smart pairing on NH 275')}${day([['Morning', 'Abbey Falls at 9 AM', 'Beats mid-day Madikeri queues and tour buses.'], ['Late morning', 'Madikeri Fort & lunch', 'Pair with Omkareshwara Temple before midday break.'], ['Afternoon', 'Drive down to Kushalnagar', `On your way back toward Mysuru/Bengaluru, stop at Hornbill Adventure Coorg (${DIST.park.abbey} km from Abbey Falls) for games till 8 PM.`]])}`)}`,
      faq: [
        ['What are Abbey Falls timings?', 'Usually 9:00 AM to 5:00 PM all days of the week.'],
        ['Is Abbey Falls worth visiting in summer?', 'The shaded estate walk is pleasant, though water flow is thin from March to May.'],
        ['Can we swim at Abbey Falls?', 'No—visitors view the waterfall from the designated bridge only.'],
      ],
      next: ['/abbey-falls-vs-mallalli-falls/', '/madikeri-tourist-places/', '/rajas-seat-madikeri/', '/mandalpatti-peak-coorg/'],
      sources: ['kodagu', 'travelsa', 'osm'],
    },
    {
      path: '/rajas-seat-madikeri/', cluster: 'places', parent, crumb: 'Raja’s Seat', short: 'Sunset garden, toy train, fee & parking tips.',
      title: 'Raja’s Seat, Madikeri: Timings, Entry Fee & Toy Train',
      description: 'Raja’s Seat Coorg garden timings, entry fee (₹20), toy train (₹30), parking & best sunset time. Distance from Kushalnagar & Madikeri tips.',
      h1: 'Raja’s Seat, Madikeri', lead: `Madikeri’s classic sunset garden looking west across layered Kodagu hills. Best right before dusk—just arrive early on weekends.`,
      sections: `
${panel(two(`<h2>Timings & fees</h2>${facts([['Park entry', 'About ₹20 per adult (less for kids)'], ['Toy train', 'About ₹30 per person (separate ticket)'], ['Parking', 'About ₹40 for cars; fills quickly after 5 PM'], ['From Madikeri bus stand', 'Under 1 km (easy walk)'], ['From Kushalnagar', `About ${DIST.kushalnagar.madikeri} km`], ['Best time', 'Sunrise for mist, 5:15–6:15 PM for sunset']])}`,
  `<h3>Tips to avoid crowds</h3>${ticks(['Arrive by 4:45 PM on weekends for a parking spot.', 'In monsoon (Jul–Aug), thick cloud often hides the valley—mornings can clear briefly.', 'Walk over from Madikeri Fort (under 15 min) rather than moving your car twice.'])}`))}
${parkCard('Coming from Kushalnagar?', [`Save Madikeri sunset for day two—spend day one around ${links.dubare}, ${links.golden} and Hornbill Adventure Coorg (${DIST.park.madikeri} km down the hill).`], 'Hi Hornbill Adventure Coorg! We are visiting Madikeri tomorrow and want to play today near Kushalnagar.', 'a-quad')}`,
      faq: [
        ['What is the entry fee for Raja’s Seat?', 'About ₹20 per person, with toy train rides charged separately (around ₹30).'],
        ['How long do you need at Raja’s Seat?', '45 minutes to 1 hour, longer if waiting for sunset.'],
      ],
      next: ['/madikeri-fort-coorg/', '/omkareshwara-temple-madikeri/', '/madikeri-tourist-places/', '/kushalnagar-vs-madikeri-where-to-stay/'],
      sources: ['travelsa', 'osm'],
    },
    {
      path: '/madikeri-fort-coorg/', cluster: 'places', parent, crumb: 'Madikeri Fort', short: 'Fort grounds, museum hours & Monday closure.',
      title: 'Madikeri Fort, Coorg: Timings, Museum Closure & Entry Fee',
      description: 'Guide to 17th-century Madikeri Fort: outer courtyard hours, archaeological museum (closed Mondays), life-size stone elephants & nearby walks.',
      h1: 'Madikeri Fort', lead: `A hilltop 17th-century fort right in the centre of Madikeri—stone ramparts, two life-size elephants and a small palace building inside.`,
      sections: `
${panel(two(`<h2>Hours & access</h2>${facts([['Fort grounds', 'Open daytime, free entry'], ['Inner museum', '10:00 AM to 5:30 PM; closed Mondays & public holidays'], ['Entry fee', 'Free courtyard; ~₹10 museum ticket'], ['Time needed', '45–60 minutes'], ['Nearby', 'Raja’s Seat & Omkareshwara Temple within ~1 km']])}`,
  `<h3>What to see inside</h3><p>Originally built by Mudduraja in the late 1600s and rebuilt in granite under Tipu Sultan and later Kodagu kings, the courtyard holds a colonial clock tower, twin masonry elephants and a small museum covering Kodagu history.</p>`))}`,
      faq: [
        ['Is Madikeri Fort open on Monday?', 'The outer courtyard is accessible in daylight, but the archaeological museum typically closes on Mondays and public holidays.'],
        ['Is there an entry fee for Madikeri Fort?', 'The fort grounds are free; the small museum charges a nominal fee (~₹10).'],
      ],
      next: ['/omkareshwara-temple-madikeri/', '/gaddige-rajas-tomb-madikeri/', '/rajas-seat-madikeri/', '/madikeri-tourist-places/'],
      sources: ['travelsa', 'osm'],
    },
    {
      path: '/omkareshwara-temple-madikeri/', cluster: 'places', parent, crumb: 'Omkareshwara Temple', short: '1820 Shiva temple, split darshan hours.',
      title: 'Omkareshwara Temple, Madikeri: Timings, Dress & History',
      description: 'Omkareshwara Temple (1820) darshan timings: ~6:30 AM–12 PM and 5–8 PM, free entry. Unique Gothic-Islamic-style dome architecture in central Madikeri.',
      h1: 'Omkareshwara Temple, Madikeri', lead: `Built in 1820 by Linga Rajendra II, this quiet Shiva temple mixes Indo-Islamic domes with Kodagu stonework beside a reflecting tank.`,
      sections: `
${panel(two(`<h2>Darshan timings</h2>${facts([['Morning', 'About 6:30 AM to 12:00 PM'], ['Evening', 'About 5:00 PM to 8:00 PM'], ['Midday break', 'Closed roughly 12:00 to 5:00 PM'], ['Entry', 'Free'], ['Dress', 'Modest; leave footwear at entrance']])}`,
  `<h3>Plan around the midday closure</h3><p>Many day-trippers reach at 1 PM and find the inner sanctum shut. Visit right after morning Abbey Falls or right after Raja’s Seat sunset when the evening lamps reflect in the tank.</p>`))}`,
      faq: [
        ['Is Omkareshwara Temple open in the afternoon?', 'No—it typically observes a midday break between about 12:00 PM and 5:00 PM.'],
        ['Is there an entry fee?', 'No, entry is free.'],
      ],
      next: ['/madikeri-fort-coorg/', '/rajas-seat-madikeri/', '/gaddige-rajas-tomb-madikeri/', '/madikeri-tourist-places/'],
      sources: ['travelsa', 'osm'],
    },
    {
      path: '/gaddige-rajas-tomb-madikeri/', cluster: 'places', parent, crumb: 'Gaddige (Raja’s Tomb)', short: 'Quiet hilltop tombs overlooking Madikeri.',
      title: 'Gaddige (Raja’s Tomb), Madikeri: Timings, Fee & History',
      description: 'Visit Gaddige (Raja’s Tomb) in Madikeri: 8:30 AM to 6 PM, ~₹10 entry, hilltop view over town. Quiet alternative to busy central sights.',
      h1: 'Gaddige (Raja’s Tomb), Madikeri', lead: `Indo-Saracenic domed tombs of Kodagu rulers perched on a quiet hill just north of Madikeri town.`,
      sections: `
${panel(two(`<h2>Visiting facts</h2>${facts([['Hours', 'About 8:30 AM to 6:00 PM'], ['Entry fee', 'Nominal (~₹10 per person)'], ['From town', 'About 1.5–2 km north of central Madikeri'], ['Time needed', '30–40 minutes']])}`,
  `<h3>Why stop here</h3><p>Three white-domed shrines set inside a breezy garden give sweeping views over Madikeri’s tiled roofs—especially peaceful late afternoon if Raja’s Seat feels crowded.</p>`))}`,
      faq: [
        ['What is the entry fee for Gaddige?', 'A small fee around ₹10 per person; verify at the gate.'],
        ['How far is Gaddige from Abbey Falls?', 'About 6–7 km; easy to visit right after Abbey Falls on your way back into town.'],
      ],
      next: ['/madikeri-fort-coorg/', '/abbey-falls-coorg/', '/omkareshwara-temple-madikeri/', '/madikeri-tourist-places/'],
      sources: ['osm'],
    },
    {
      path: '/mandalpatti-peak-coorg/', cluster: 'places', parent, crumb: 'Mandalpatti Peak', short: '4×4 jeep safari prices, timings & sunrise tips.',
      title: 'Mandalpatti Peak, Coorg: Jeep Safari Price, Timings & Entry',
      description: 'Complete Mandalpatti Peak guide: 6 AM–6 PM timings, ₹25 viewpoint fee, ₹1,500–₹3,500 jeep safari cost & route via Abbey Falls road. Distance from Kushalnagar.',
      h1: 'Mandalpatti Peak & jeep safari', lead: `Grassland ridges and rolling cloud views above the Pushpagiri range—the final steep stretch is strictly for 4×4 jeeps.`,
      sections: `
${panel(two(`<h2>Timings & typical cost</h2>${facts([['Hours', '6:00 AM to 6:00 PM'], ['Forest/viewpoint fee', 'About ₹25 per person'], ['4×4 jeep ride', '₹1,500–₹2,000 (base gate) up to ₹3,500 (from Madikeri town, up to 6 people)'], ['From Madikeri', 'About 18–20 km (deviates ~4 km before Abbey Falls)'], ['From Kushalnagar', `About ${DIST.kushalnagar.mandalpatti} km`], ['Time needed', '3 to 4 hours round trip']])}`,
  `<h3>Sunrise vs afternoon</h3>${ticks(['<strong>Sunrise (5:30 AM departure):</strong> Best chance of sea-of-clouds and fewer jeeps.', '<strong>Monsoon (Jun–Aug):</strong> Very foggy—views can disappear completely behind mist.', '<strong>Agree on the rate first:</strong> Clarify whether Kote Abbey Falls is included before boarding.'])}`))}
${parkCard('Want to drive an off-road machine yourself?', [`Mandalpatti is a passenger jeep ride. If you want your own hands on the handlebars, stop at Hornbill Adventure Coorg near Kushalnagar (${DIST.park.mandalpatti} km away) for ${links.quad} (${rs('quad')}) and ${links.kart}.`], 'Hi Hornbill Adventure Coorg! We are doing Mandalpatti and want to book quad biking near Kushalnagar.', 'a-quad')}`,
      faq: [
        ['Can private cars go all the way to Mandalpatti Peak?', 'Only up to the base jeep stand; the rough final hill track requires a local 4×4 jeep.'],
        ['How much does the Mandalpatti jeep cost?', 'Roughly ₹1,500–₹2,000 from the base point, or ₹3,000–₹3,500 round-trip from Madikeri town for up to 6 passengers.'],
      ],
      next: ['/talakaveri-vs-mandalpatti/', '/abbey-falls-coorg/', '/kotebetta-trek-coorg/', '/madikeri-tourist-places/'],
      sources: ['kodagu', 'osm'],
    },
    {
      path: '/talakaveri-coorg/', cluster: 'places', parent, crumb: 'Talakaveri', short: 'Origin of River Kaveri: timings & Brahmagiri steps.',
      title: 'Talakaveri, Coorg: Temple Timings, Fee & How to Reach',
      description: `Talakaveri temple timings (6 AM–6 PM), free entry, Brahmagiri hill viewpoint & pairing with Bhagamandala (8 km away). ${DIST.kushalnagar.talakaveri} km from Kushalnagar.`,
      h1: 'Talakaveri: origin of River Kaveri', lead: `Perched high in the Brahmagiri hills, 48 km west of Madikeri. Come early for temple calm and clear valley views before clouds roll in.`,
      sections: `
${panel(two(`<h2>Darshan & drive info</h2>${facts([['Hours', '6:00 AM to 6:00 PM (no entry overnight)'], ['Entry fee', 'Free (nominal parking charges)'], ['Key poojas', 'Abhisheka ~7:00 AM; Mahamangalarathi ~5:45 PM'], ['From Bhagamandala', '8 km uphill'], ['From Madikeri', '48 km (~1.5 hrs)'], ['From Kushalnagar', `About ${DIST.kushalnagar.talakaveri} km`]])}`,
  `<h3>Visitor tips</h3>${ticks(['Dress modestly; shorts and sleeveless tops are discouraged inside temple areas.', 'Over 300 steps lead up behind the shrine to the Brahmagiri peak viewpoint.', 'Tula Sankramana (18 October 2027 in Kodagu) draws massive pilgrim crowds.'])}`))} `,
      faq: [
        ['Is there an entry ticket for Talakaveri?', 'No official entry fee; only vehicle parking charges apply.'],
        ['Can we visit Talakaveri and Dubare on the same day?', 'They sit on opposite ends of Kodagu (~77 km apart). Split them across two separate days for a relaxed drive.'],
      ],
      next: ['/bhagamandala-triveni-sangama/', '/talakaveri-vs-mandalpatti/', '/madikeri-tourist-places/', '/coorg-3-day-itinerary/'],
      sources: ['kodagu', 'holidays', 'osm'],
    },
    {
      path: '/bhagamandala-triveni-sangama/', cluster: 'places', parent, crumb: 'Bhagamandala', short: 'Triveni Sangama & Bhagandeshwara Temple.',
      title: 'Bhagamandala & Triveni Sangama, Coorg: Timings & Tips',
      description: 'Plan Bhagamandala (Bhagandeshwara Temple & Triveni Sangama), 8 km below Talakaveri and 40 km from Madikeri. Timings, Kerala-style architecture & lunch tips.',
      h1: 'Bhagamandala & Triveni Sangama', lead: `Where the Kaveri, Kannike and mythical Sujyoti meet—8 km below Talakaveri and the natural lunch/tea halt on that road.`,
      sections: `
${panel(two(`<h2>Key facts</h2>${facts([['Location', '40 km from Madikeri; 8 km below Talakaveri'], ['Temple', 'Sri Bhagandeshwara Temple (Kerala-style sloped roofs)'], ['Entry', 'Free'], ['Timings', 'Morning to early evening; midday break varies'], ['Best pairing', 'Talakaveri early → Bhagamandala late morning']])}`,
  `<h3>What to look for</h3><p>Notice the traditional tiled Kerala-influenced roof geometry and copper-plated carvings honoring Shiva, Subramanya and Vishnu. In heavy monsoon the sangama riverbank floods—stay behind markers.</p>`))}`,
      faq: [
        ['How far is Bhagamandala from Talakaveri?', 'Only 8 km uphill along a winding paved road.'],
        ['Are there eateries near Bhagamandala?', 'Simple South Indian hotels sit near the temple square; pack snacks if heading up further toward Madikeri.'],
      ],
      next: ['/talakaveri-coorg/', '/padi-igguthappa-temple-coorg/', '/coorg-3-day-itinerary/', '/madikeri-tourist-places/'],
      sources: ['kodagu', 'osm'],
    },
    {
      path: '/iruppu-falls-coorg/', cluster: 'places', parent, crumb: 'Iruppu Falls', short: 'South Coorg waterfall near Brahmagiri & Nagarahole.',
      title: 'Iruppu Falls, Coorg: Timings, Entry Fee & Best Season',
      description: `Iruppu Falls (Lakshmana Tirtha) in South Coorg: timings, forest gate, steps, best monsoon months & distance from Gonikoppal, Nagarahole & Kushalnagar.`,
      h1: 'Iruppu Falls, South Coorg', lead: `A dramatic multi-tier forest waterfall on the edge of Brahmagiri Wildlife Sanctuary in South Coorg, fed by the Lakshmana Tirtha river.`,
      sections: `
${panel(two(`<h2>At a glance</h2>${facts([['Location', 'South Coorg, near Kutta / Srimangala'], ['From Kushalnagar', `About ${DIST.kushalnagar.iruppu} km (~2.5 hrs)`], ['From Gonikoppal', 'About 35 km'], ['From Nagarahole gate', 'About 25–30 km'], ['Hours', 'Daylight, typically ~8 AM to 5 PM'], ['Best water', 'July to December']])}`,
  `<h3>Before you climb</h3>${ticks(['Expect a 15–20 minute forest walk up uneven steps from the parking gate.', 'Visit Rameshwara Shiva Temple right at the base.', 'Monsoon rocks get slippery and leeches appear—good grip shoes and salt/cream help.', 'Combine with Nagarahole safari for a full South Coorg day.'])}`))} `,
      faq: [
        ['Can we visit Iruppu Falls and Kushalnagar on the same day?', 'It adds ~5 hours of driving round-trip. Better to stay in South Coorg or dedicate Day 3 of a 3–4 day trip.'],
      ],
      next: ['/nagarhole-national-park-safari/', '/south-coorg-tourist-places/', '/barapole-vs-dubare-rafting/', '/coorg-4-day-itinerary/'],
      sources: ['nagarahole', 'osm'],
    },
    {
      path: '/nagarhole-national-park-safari/', cluster: 'places', parent, crumb: 'Nagarahole safari', short: 'Official booking portal, safari timings & gates.',
      title: 'Nagarahole National Park Safari (2026): Timings, Fees & Gates',
      description: `Official Nagarahole Tiger Reserve safari guide: morning (6–9 AM) & afternoon (3–5 PM) timings, gates (Nanachi, Kakanakote, Veeranahosahalli) & booking cautions.`,
      h1: 'Nagarahole National Park safari', lead: `Part of the Nilgiri Biosphere Reserve straddling Kodagu and Mysuru districts—elephants, deer, gaur, wild dogs and, with luck, tigers or leopards.`,
      sections: `
${panel(two(`<h2>Safari essentials</h2>${facts([['Morning slot', 'About 6:00 AM to 9:00 AM'], ['Afternoon slot', 'About 3:00 PM to 5:00 PM'], ['Entry fees', 'Indian ~₹150 / foreigner ~₹1,500 (+ bus/jeep safari & lens fees)'], ['Minimum rule', 'Official bus/canter rules require minimum seats booked to run'], ['From Kushalnagar', `About ${DIST.kushalnagar.nagarahole} km to Nanachi side`], ['Camera fee', 'Heavy lens (above 200 mm) charged extra']])}`,
  `<h3>Watch out for fake booking sites</h3><p>Only trust the official Nagarahole Tiger Reserve booking portal (<a href="https://ticket.nagaraholetigerreserve.com/" target="_blank" rel="noopener">ticket.nagaraholetigerreserve.com</a>) or verified Forest Department counters. Reach the gate at least 45–60 minutes before departure with original photo ID.</p>`))}
${panel(`${head('Main safari entry gates')}${near([['Nanachi Gate (Kutta / Coorg side)', 'Closest for guests staying in South Coorg or Virajpet/Gonikoppal. Pair with Iruppu Falls.'], ['Veeranahosahalli Gate (Hunsur side)', 'Sits right off the Hunsur–Nagarahole corridor—easiest from Kushalnagar or Mysuru.'], ['Kakanakote Gate (Kabini side)', 'Famous backwater sightings; ~110 km from Kushalnagar via Hunsur/HD Kote.']])}`)}`,
      faq: [
        ['How far is Nagarahole from Kushalnagar?', `About ${DIST.kushalnagar.nagarahole} km depending on which safari gate you choose.`],
        ['Where should we book Nagarahole safari tickets?', 'Use only the official portal ticket.nagaraholetigerreserve.com or the authorised gate counter—avoid third-party lookalikes.'],
        ['Can we drive our own car through Nagarahole?', 'Transit roads have strict speed and daylight gate timings; private cars cannot enter safari tracks.'],
      ],
      next: ['/iruppu-falls-coorg/', '/south-coorg-tourist-places/', '/places-to-visit-near-coorg-within-100-km/', '/coorg-4-day-itinerary/'],
      sources: ['nagarahole', 'nagaraholeTix', 'osm'],
    },
    {
      path: '/mallalli-falls-coorg/', cluster: 'places', parent, crumb: 'Mallalli Falls', short: '400–500 steps, free entry, Somwarpet side.',
      title: 'Mallalli Falls, Coorg: Timings, Steps, Parking Fee & Route',
      description: `Mallalli Falls in Somwarpet (Pushpagiri foothills): 8 AM–5:30 PM (stairs close 5 PM), free entry, ₹50 car parking. ${DIST.kushalnagar.mallalli} km from Kushalnagar.`,
      h1: 'Mallalli Falls, Somwarpet', lead: `Coorg’s towering Kumaradhara River drop at the foot of the Pushpagiri hills. Free to enter, dramatic in monsoon, and 400–500 stone steps back up.`,
      sections: `
${panel(two(`<h2>At the gate</h2>${facts([['Hours', '8:00 AM to 5:30 PM daily'], ['Stairs cutoff', 'Downward access closes sharply at 5:00 PM'], ['Entry fee', 'Free'], ['Parking', 'About ₹50 car/jeep, ₹30 two-wheeler (cash)'], ['From Somwarpet', 'About 23 km'], ['From Kushalnagar', `About ${DIST.kushalnagar.mallalli} km`]])}`,
  `<h3>Plan the climb</h3>${ticks(['Carry water and grip shoes—climbing 400–500 wet steps takes effort.', 'Food stalls near the top are basic; eat a proper meal in Somwarpet.', 'In extreme monsoon weeks, check road alerts for landslides near Pushpagiri.'])}`))} `,
      faq: [
        ['Is there an entry fee for Mallalli Falls?', 'General entry is free; parking is about ₹50 for cars and ₹30 for bikes.'],
        ['What time do the steps close?', 'Attendants close downward access around 5:00 PM so visitors climb out before dusk.'],
      ],
      next: ['/abbey-falls-vs-mallalli-falls/', '/honnamana-kere-lake-coorg/', '/things-to-do-in-somwarpet/', '/kotebetta-trek-coorg/'],
      sources: ['kodagu', 'osm'],
    },
    {
      path: '/honnamana-kere-lake-coorg/', cluster: 'places', parent, crumb: 'Honnamana Kere', short: 'Quiet holy lake near Somwarpet, free entry.',
      title: 'Honnamana Kere Lake, Coorg: Timings, Entry Fee & Best Season',
      description: 'Visit Honnamana Kere, the largest natural lake in Kodagu near Somwarpet. Free entry, sacred Gowri cave temple, coffee hills & Mallalli pairing.',
      h1: 'Honnamana Kere Lake', lead: `Kodagu’s largest natural lake tucked in a bowl of coffee hills near Somwarpet—free, quiet, and an effortless stop before Mallalli Falls.`,
      sections: `
${panel(two(`<h2>Key facts</h2>${facts([['Entry', 'Free'], ['From Somwarpet', 'About 6 km'], ['From Kushalnagar', `About ${DIST.kushalnagar.honnamana} km`], ['From Madikeri', 'About 45 km'], ['Highlights', 'Gowri festival, lakeside walk, cave shrine']])}`,
  `<h3>Best way to visit</h3><p>Combine ${links.harangi} → Honnamana Kere → Mallalli Falls as a single North Coorg loop from Kushalnagar. Keep snacks and drinking water in the car.</p>`))}`,
      faq: [
        ['Is boating available at Honnamana Kere?', 'Availability varies by season and local maintenance; treat it primarily as a scenic lakeside stop.'],
        ['When is Honnamana Kere most scenic?', 'September to January when surrounding hills are lush and morning mist hangs low.'],
      ],
      next: ['/mallalli-falls-coorg/', '/things-to-do-in-somwarpet/', '/harangi-dam-elephant-camp/', '/coorg-distance-chart-from-kushalnagar/'],
      sources: ['kodagu', 'osm'],
    },
    {
      path: '/kotebetta-trek-coorg/', cluster: 'places', parent, crumb: 'Kotebetta Trek', short: 'Third-highest peak in Kodagu, quiet day hike.',
      title: 'Kotebetta Trek, Coorg: Distance, Difficulty & Best Months',
      description: 'Trek Kotebetta, the third-highest peak in Coorg after Tadiandamol & Brahmagiri. Route via Hattihole, difficulty, Shiva temple summit & permits.',
      h1: 'Kotebetta trek', lead: `Kodagu’s third-highest peak with rolling shola grasslands and a small Shiva temple near the summit—less crowded than Tadiandamol.`,
      sections: `
${panel(two(`<h2>Trek overview</h2>${facts([['Difficulty', 'Moderate (10–12 km round trip from base)'], ['Trailhead', 'Near Hattihole, between Madikeri & Somwarpet'], ['From Madikeri', 'About 22 km'], ['From Kushalnagar', `About ${DIST.kushalnagar.kotebetta} km`], ['Best season', 'October to February']])}`,
  `<h3>Tips before starting</h3>${ticks(['Start by 7:00 AM to beat midday sun on exposed grassland ridges.', 'Carry 2 litres of water and packed lunch—no shops on the trail.', 'Check local Forest Department permit requirements before hiking.'])}`))} `,
      faq: [
        ['Is Kotebetta suitable for beginners?', 'Fit first-timers can complete it with an early start, sturdy shoes and a local guide if unfamiliar with the fork near the top.'],
      ],
      next: ['/tadiandamol-trek-coorg/', '/mandalpatti-peak-coorg/', '/things-to-do-in-somwarpet/', '/best-time-to-visit-coorg/'],
      sources: ['kodagu', 'osm'],
    },
    {
      path: '/tadiandamol-trek-coorg/', cluster: 'places', parent, crumb: 'Tadiandamol Trek', short: 'Highest peak in Coorg, permit & trail info.',
      title: 'Tadiandamol Trek, Coorg: Permit, Timings, Distance & Tips',
      description: 'Guide to Tadiandamol, the highest peak in Kodagu: 6 AM–6 PM hours, forest permit reminder, Yevakapadi / Kakkabe route & best months (Oct–Feb).',
      h1: 'Tadiandamol trek', lead: `Kodagu’s highest peak above Kakkabe and Nalknad Palace—sweeping Western Ghats ridges rewarding a steady half-day hike.`,
      sections: `
${panel(two(`<h2>Trek facts</h2>${facts([['Elevation', '~1,748 m (highest in Kodagu)'], ['Hours', 'Daylight window ~6:00 AM to 6:00 PM'], ['Difficulty', 'Moderate (about 4–5 hrs up & down)'], ['Base village', 'Kakkabe / Yevakapadi (~38 km from Madikeri)'], ['From Kushalnagar', `About ${DIST.kushalnagar.tadiandamol} km`], ['Permits', 'Verify current Forest Department online/gate permit before driving']])}`,
  `<h3>Smart hike tips</h3>${ticks(['Pair with Nalknad Palace right near the base road.', 'Avoid heavy monsoon July–Aug when mist hides views and leeches multiply.', 'Carry ID proof for forest check-posts and take all plastic wrappers back down.'])}`))} `,
      faq: [
        ['How long does the Tadiandamol trek take?', 'Most hikers take 2.5–3 hours up and 1.5–2 hours back down from the lower vehicle point.'],
        ['Do we need a permit for Tadiandamol?', 'Yes—check current Karnataka Forest Department booking rules and daily caps before your trip.'],
      ],
      next: ['/nalknad-palace-coorg/', '/kotebetta-trek-coorg/', '/chelavara-falls-coorg/', '/adventure-activities-in-coorg/'],
      sources: ['kodagu', 'osm'],
    },
    {
      path: '/chelavara-falls-coorg/', cluster: 'places', parent, crumb: 'Chelavara Falls', short: 'Tortoise-shaped rock waterfall near Kakkabe.',
      title: 'Chelavara Falls, Coorg: Timings, Safety & Kakkabe Route',
      description: 'Visit Chelavara Falls near Cheyyandane / Kakkabe in Coorg. Free entry, short walk, deep plunge pool safety warning & Tadiandamol pairing.',
      h1: 'Chelavara Falls', lead: `A dramatic 150-foot cascade sliding over a dark tortoise-shaped rock face near Cheyyandane—best paired with Tadiandamol or Nalknad Palace.`,
      sections: `
${panel(two(`<h2>Key facts</h2>${facts([['Location', 'Near Cheyyandane / Kakkabe, ~42 km from Madikeri'], ['From Kushalnagar', `About ${DIST.kushalnagar.chelavara} km`], ['Entry', 'Free / nominal parking'], ['Best season', 'July to December']])}`,
  `<h3>Critical safety warning</h3><p>The plunge pool below Chelavara is deceptively deep with strong undertows. Stay well back on the viewing rocks and do not enter the water.</p>`))}`,
      faq: [
        ['Is swimming safe at Chelavara Falls?', 'No—strong currents and hidden drop-offs make the pool dangerous. Enjoy the falls from the viewing area only.'],
      ],
      next: ['/tadiandamol-trek-coorg/', '/nalknad-palace-coorg/', '/padi-igguthappa-temple-coorg/', '/coorg-safety-tips-rain-wildlife-roads/'],
      sources: ['kodagu', 'osm'],
    },
    {
      path: '/nalknad-palace-coorg/', cluster: 'places', parent, crumb: 'Nalknad Palace', short: 'Historic two-storey Kodagu palace in Kakkabe.',
      title: 'Nalknad Palace, Coorg: History, Timings & How to Reach',
      description: 'Explore Nalknad Aramane Palace near Kakkabe, Coorg—built in 1792 by Dodda Virarajendra. Timings, quiet architecture & Tadiandamol pairing.',
      h1: 'Nalknad Palace (Aramane)', lead: `A quiet 1792 two-storey Kodagu palace tucked beneath Tadiandamol peak—wooden carvings, murals and almost zero crowds.`,
      sections: `
${panel(two(`<h2>Visitor info</h2>${facts([['Built', '1792 (Dodda Virarajendra)'], ['Location', 'Yevakapadi / Kakkabe village'], ['From Madikeri', 'About 38 km'], ['From Kushalnagar', `About ${DIST.kushalnagar.nalknad} km`], ['Time needed', '30–45 minutes']])}`,
  `<h3>Pair with</h3><p>Right on the approach road to Tadiandamol trek and close to Padi Igguthappa Temple. Confirm caretaker opening hours if visiting late afternoon.</p>`))}`,
      faq: [
        ['Is Nalknad Palace worth a stop?', 'Yes if you are already near Kakkabe for Tadiandamol or Chelavara Falls—it offers quiet Kodagu royal history away from town crowds.'],
      ],
      next: ['/tadiandamol-trek-coorg/', '/padi-igguthappa-temple-coorg/', '/chelavara-falls-coorg/', '/coorg-4-day-itinerary/'],
      sources: ['kodagu', 'osm'],
    },
    {
      path: '/padi-igguthappa-temple-coorg/', cluster: 'places', parent, crumb: 'Padi Igguthappa', short: 'Most sacred Kodava temple, darshan hours.',
      title: 'Padi Igguthappa Temple, Coorg: Darshan Timings & Rules',
      description: 'Padi Sri Igguthappa Temple in Kakkabe, Coorg: timings (5 AM–12:15 PM & 6–7 PM), dress code, Kodava heritage & road route.',
      h1: 'Padi Igguthappa Temple', lead: `The most revered temple of the Kodava community, set in quiet forest hills near Kakkabe. Plan around its strict midday closing.`,
      sections: `
${panel(two(`<h2>Darshan hours</h2>${facts([['Morning', 'About 5:00 AM to 12:15 PM'], ['Evening', 'About 6:00 PM to 7:00 PM'], ['Entry', 'Free'], ['From Kushalnagar', `About ${DIST.kushalnagar.padi} km`], ['Dress', 'Traditional / modest attire requested']])}`,
  `<h3>Good manners</h3>${ticks(['Keep voices low and leave footwear outside the designated steps.', 'Ask before taking photographs inside the temple complex.', 'Check exact festival dates around Puttari / Kail Muhurtha for heavy crowds.'])}`))} `,
      faq: [
        ['What time does Padi Igguthappa Temple close in the afternoon?', 'Morning darshan generally ends around 12:15 PM and reopens briefly from 6:00 PM to 7:00 PM.'],
      ],
      next: ['/nalknad-palace-coorg/', '/talakaveri-coorg/', '/tadiandamol-trek-coorg/', '/coorg-food-guide-kodava-cuisine/'],
      sources: ['kodagu', 'osm'],
    },
    {
      path: '/sera-jey-monastery-bylakuppe/', cluster: 'places', parent, crumb: 'Sera Jey Monastery', short: 'Monk debates & quiet courtyards near Golden Temple.',
      title: 'Sera Jey & Sera Mey Monasteries, Bylakuppe: Timings & Guide',
      description: 'Visit Sera Jey & Sera Mey Tibetan monasteries near Kushalnagar and the Golden Temple: afternoon debates, peaceful halls & permit note for foreigners.',
      h1: 'Sera Jey & Sera Mey Monasteries', lead: `Often skipped by tour buses rushing straight to the Golden Temple—Sera Jey and Sera Mey are huge living monastic colleges just minutes away.`,
      sections: `
${panel(two(`<h2>Key facts</h2>${facts([['From Kushalnagar', `About ${DIST.kushalnagar.sera} km`], ['From Golden Temple', 'About 3–5 km'], ['From Hornbill park', 'About 15 km'], ['Entry', 'Free (donations welcome)'], ['Foreign nationals', 'Protected area permit required for Bylakuppe']])}`,
  `<h3>What makes Sera different</h3><p>If Namdroling (Golden Temple) is known for gleaming gold statues, Sera Jey is known for its lively courtyard debates where monks clap and challenge each other on Buddhist philosophy in the afternoons.</p>`))}`,
      faq: [
        ['Can we visit Golden Temple and Sera Jey in one morning?', `Yes—they are only a few kilometres apart in Bylakuppe. Eat Tibetan momos or thukpa between the two.`],
      ],
      next: ['/golden-temple-coorg/', '/things-to-do-in-bylakuppe/', '/things-to-do-near-golden-temple-bylakuppe/', '/kushalnagar-tourist-places/'],
      sources: ['golden', 'monastery', 'osm'],
    },
    {
      path: '/madikeri-tourist-places/', cluster: 'places', parent, crumb: 'Madikeri places', short: 'Every Madikeri sight with distance from Kushalnagar.',
      title: 'Madikeri Tourist Places: Complete List, Timings & Distances',
      description: `All major Madikeri sights in one guide: Abbey Falls, Raja’s Seat, Madikeri Fort, Omkareshwara Temple, Gaddige & Mandalpatti with drive times from Kushalnagar.`,
      h1: 'Madikeri tourist places', lead: `Madikeri sits ${DIST.kushalnagar.madikeri} km west of Kushalnagar. Group town sights on foot and keep half a day each for Mandalpatti or Talakaveri.`,
      sections: `
${panel(`${head('Complete Madikeri checklist')}${table(['Place', 'From Madikeri', 'From Kushalnagar', 'Hours / Fee'], [
        ['<a href="/rajas-seat-madikeri/">Raja’s Seat</a>', '< 1 km', `${DIST.kushalnagar.madikeri} km`, '₹20 entry; best at sunset'],
        ['<a href="/madikeri-fort-coorg/">Madikeri Fort</a>', 'Centre', `${DIST.kushalnagar.madikeri} km`, 'Free grounds; museum closed Mon'],
        ['<a href="/omkareshwara-temple-madikeri/">Omkareshwara Temple</a>', '< 1 km', `${DIST.kushalnagar.madikeri} km`, 'Free; closed ~12–5 PM'],
        ['<a href="/gaddige-rajas-tomb-madikeri/">Gaddige (Raja’s Tomb)</a>', '~2 km', '~32 km', '8:30 AM–6 PM; ~₹10'],
        ['<a href="/abbey-falls-coorg/">Abbey Falls</a>', '~8 km', `${DIST.kushalnagar.abbey} km`, '9 AM–5 PM; ₹10–₹15'],
        ['<a href="/mandalpatti-peak-coorg/">Mandalpatti Peak</a>', '~18–20 km', `${DIST.kushalnagar.mandalpatti} km`, '6 AM–6 PM; 4×4 jeep extra'],
        ['<a href="/talakaveri-coorg/">Talakaveri</a>', '~48 km', `${DIST.kushalnagar.talakaveri} km`, '6 AM–6 PM; free'],
      ], 'wide')}`)}
${parkCard('Heading down to Kushalnagar tomorrow?', [`Stop at Hornbill Adventure Coorg (${DIST.park.madikeri} km from Madikeri) on your way back to Mysuru or Bengaluru for ${links.quad}, ${links.kart} and ${links.paint}.`], 'Hi Hornbill Adventure Coorg! We are driving from Madikeri toward Kushalnagar and want to book games.', 'a-quad')}`,
      faq: [
        ['How many days are needed for Madikeri?', '1 full day covers the town sights + Abbey Falls; 2 days lets you add Mandalpatti and Talakaveri calmly.'],
        ['Is Madikeri colder than Kushalnagar?', 'Yes—being higher up, Madikeri is typically 2–4 °C cooler and gets more monsoon rain.'],
      ],
      next: ['/kushalnagar-tourist-places/', '/kushalnagar-vs-madikeri-where-to-stay/', '/coorg-3-day-itinerary/', '/things-to-do-in-madikeri/'],
      sources: ['travelsa', 'kodagu', 'osm'],
    },
    {
      path: '/south-coorg-tourist-places/', cluster: 'places', parent, crumb: 'South Coorg places', short: 'Virajpet, Gonikoppal, Iruppu, Nagarahole & Barapole.',
      title: 'South Coorg Tourist Places: Iruppu, Nagarahole, Virajpet',
      description: 'Explore quieter South Coorg: Iruppu Falls, Nagarahole Tiger Reserve safari, Barapole rafting, Virajpet & Gonikoppal. Drive times from Kushalnagar & Madikeri.',
      h1: 'South Coorg tourist places', lead: `Fewer tour buses, deeper forests and bold Kodava pork grills—South Coorg rewards travellers staying 3 or 4 days.`,
      sections: `
${panel(`${head('Main stops in South Coorg')}${table(['Place', 'From Kushalnagar', 'Known for'], [
        ['<a href="/things-to-do-in-virajpet/">Virajpet</a>', `~${DIST.kushalnagar.virajpet} km`, 'Gateway town, St. Anne’s Church, coffee estates'],
        ['<a href="/things-to-do-in-gonikoppal/">Gonikoppal</a>', `~${DIST.kushalnagar.gonikoppal} km`, 'Famous Kodava eateries & supply hub'],
        ['<a href="/nagarhole-national-park-safari/">Nagarahole Tiger Reserve</a>', `~${DIST.kushalnagar.nagarahole} km`, 'Morning/afternoon wildlife safaris'],
        ['<a href="/iruppu-falls-coorg/">Iruppu Falls</a>', `~${DIST.kushalnagar.iruppu} km`, 'Lush forest cascade near Kutta'],
        ['<a href="/barapole-vs-dubare-rafting/">Upper Barapole River</a>', `~${DIST.kushalnagar.barapole} km`, 'Monsoon white-water rafting (Jun–Sep)'],
      ], 'wide')}`)}`,
      faq: [
        ['Is South Coorg worth it over Madikeri?', 'Yes for wildlife safaris, quiet estates and monsoon rafting. First-timers with only 2 days usually prefer Kushalnagar + Madikeri.'],
      ],
      next: ['/nagarhole-national-park-safari/', '/iruppu-falls-coorg/', '/things-to-do-in-gonikoppal/', '/coorg-4-day-itinerary/'],
      sources: ['nagarahole', 'osm'],
    },
  ];
}
