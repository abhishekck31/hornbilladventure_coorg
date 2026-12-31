// Cluster 6: Itineraries, Multi-Day Plans, City Routes & 2027 Holiday Calendar (12 unique pages).
import { DIST, HOLIDAYS_2027 } from './shared.mjs';

export function itineraryPages(b) {
  const { rs, total, links, panel, head, two, ticks, day, table, parkCard, facts } = b;
  const parent = ['Itineraries', '/coorg-itineraries/'];

  return [
    {
      path: '/coorg-3-day-itinerary/', cluster: 'itineraries', parent, crumb: '3-day Coorg itinerary', short: 'Kushalnagar + Madikeri + North or South Coorg.',
      title: 'Coorg 3 Day Itinerary: Best Route with Timings & Tips',
      description: 'Complete 3-day Coorg itinerary: Day 1 Kushalnagar (Golden Temple, Dubare, Hornbill park), Day 2 Madikeri & Abbey Falls, Day 3 Talakaveri or Mallalli Falls.',
      h1: 'Coorg 3-day itinerary', lead: `Three days is the sweet spot for Coorg: zero rushing, one zone per day, and a proper balance of river, hills, waterfalls and adventure.`,
      wa: 'Hi Hornbill Adventure Coorg! We are doing a 3-day Coorg trip and want to play on Day 1 afternoon.',
      sections: `
${panel(`${head('Day 1 — East Coorg (Kushalnagar side)')}${day([
        ['10:30 AM', 'Golden Temple, Bylakuppe', 'Right as you enter Coorg. Free entry; momos nearby for lunch.'],
        ['1:30 PM', 'Hornbill Adventure Coorg', `Shake off highway stiffness: ${links.quad} (${rs('quad')}), ${links.paint} or ${links.kart} (${rs('kart')} for 2).`],
        ['4:00 PM', 'Dubare Elephant Camp', `Evening session runs 4–5:30 PM (usually rests Tuesday). ${DIST.park.dubare} km down the road.`],
        ['Night', 'Stay near Kushalnagar / Guddehosur', 'Avoid hill fatigue after your drive in.'],
      ])}`)}
${panel(`${head('Day 2 — Madikeri & Hills')}${day([
        ['8:30 AM', 'Abbey Falls', 'Early arrival beats town bus traffic.'],
        ['10:30 AM', 'Madikeri Fort & Gaddige', 'Remember the Fort museum closes Mondays.'],
        ['1:00 PM', 'Kodava lunch in Madikeri', 'Try pandi curry, kadambuttu or bamboo shoot curry.'],
        ['3:00 PM', 'Coffee estate walk', 'Learn Arabica/Robusta roasting and pick up fresh grounds.'],
        ['5:15 PM', 'Raja’s Seat + Omkareshwara', 'Sunset view first, evening lamps at the temple after.'],
      ])}`)}
${panel(`${head('Day 3 — Choose your finale')}${table(['Option', 'Best for', 'Key stops'], [
        ['A: Talakaveri & Bhagamandala', 'Families & heritage', 'Origin of Kaveri, Triveni Sangama, Brahmagiri views'],
        ['B: Mandalpatti + drive home', 'Adventure & views', 'Early 4×4 sunrise jeep ride, brunch, start home by noon'],
        ['C: Somwarpet & Mallalli Falls', 'Monsoon & fewer crowds', 'Honnamana Kere Lake + 400-step waterfall drop'],
      ], 'wide')}`)}`,
      faq: [
        ['Is 3 days enough to see all of Coorg?', 'It covers Kushalnagar, Madikeri and one extra zone (Talakaveri, Mandalpatti or Mallalli) comfortably. Add Day 4 for Nagarahole & Iruppu.'],
        ['Which day should we put Hornbill Adventure Coorg?', 'Day 1 afternoon works best right after arriving from Bengaluru or Mysuru—it saves backtracking later.'],
      ],
      next: ['/bangalore-to-coorg-3-day-itinerary/', '/coorg-4-day-itinerary/', '/coorg-trip-cost-from-bangalore/', '/kushalnagar-vs-madikeri-where-to-stay/'],
      sources: ['dh', 'travelsa', 'osm'],
    },
    {
      path: '/coorg-4-day-itinerary/', cluster: 'itineraries', parent, crumb: '4-day Coorg itinerary', short: 'Slow Coorg adding Nagarahole safari & Iruppu Falls.',
      title: 'Coorg 4 Day Itinerary: Kushalnagar, Madikeri & Nagarahole',
      description: 'Slow 4-day Coorg itinerary adding South Coorg wildlife: Day 1 Kushalnagar & games, Day 2 Madikeri, Day 3 Talakaveri/Mandalpatti, Day 4 Nagarahole & Iruppu.',
      h1: 'Coorg 4-day itinerary', lead: `With four full days you can see every corner of Kodagu—Tibetan monasteries, adventure tracks, misty peaks, sacred river origins and tiger-reserve safaris.`,
      sections: `
${panel(`${head('4-day overview')}${table(['Day', 'Base / Zone', 'Main plan'], [
        ['Day 1', 'Kushalnagar (East)', 'Golden Temple → Hornbill Adventure Coorg → Dubare evening batch (or Chiklihole sunset)'],
        ['Day 2', 'Madikeri (Central)', 'Abbey Falls → Fort → Omkareshwara → estate walk → Raja’s Seat'],
        ['Day 3', 'West / Hills', 'Sunrise Mandalpatti OR Talakaveri + Bhagamandala, then drive toward Virajpet/Gonikoppal'],
        ['Day 4', 'South Coorg', 'Morning Nagarahole safari (Nanachi Gate) → Iruppu Falls → return via Hunsur/Mysuru'],
      ], 'wide')}`)}`,
      faq: [
        ['Do we need to change hotels on a 4-day trip?', 'Splitting 1 night Kushalnagar + 1–2 nights Madikeri + 1 night South Coorg cuts hours of daily backtracking.'],
      ],
      next: ['/coorg-3-day-itinerary/', '/nagarhole-national-park-safari/', '/iruppu-falls-coorg/', '/south-coorg-tourist-places/'],
      sources: ['nagarahole', 'osm'],
    },
    {
      path: '/bangalore-to-coorg-3-day-itinerary/', cluster: 'itineraries', parent, crumb: 'Bangalore 3-day trip', short: 'Long-weekend drive from Bengaluru with cost & tolls.',
      title: 'Bangalore to Coorg 3 Day Itinerary (2027 Long Weekends)',
      description: 'Plan a 3-day road trip from Bengaluru to Coorg via the Mysuru Expressway (NH 275): stops, tolls (~₹360 one way), Kushalnagar, Madikeri & realistic budget.',
      h1: 'Bangalore to Coorg: 3-day itinerary', lead: `Designed for Karnataka long weekends—leave at 5:30 AM on Day 1, beat expressway crowds, and return refreshed before Sunday night gridlock.`,
      sections: `
${panel(two(`<h2>Drive timing facts</h2>${facts([['Distance (Kushalnagar)', `~${DIST.kushalnagar.bengaluru} km (~5 hrs w/ breakfast)`], ['Expressway toll', '~₹360–₹460 one way for cars (FASTag)'], ['Best exit', 'Off at Bidadi or Maddur for classic breakfast'], ['Return tip', 'Start before 2 PM on final day to dodge city entry jams']])}`,
  `<h3>3-day rhythm</h3>${ticks(['<strong>Day 1:</strong> Drive → Golden Temple → Hornbill park → Dubare 4 PM batch.', '<strong>Day 2:</strong> Abbey Falls → Madikeri town → coffee estate → Raja’s Seat.', '<strong>Day 3:</strong> Morning Mandalpatti jeep OR Talakaveri → lunch → drive home.'])}`))}
${parkCard('Stretch your legs after 5 hours on NH 275', [`For 4 friends sharing a car, ${links.quad} + ${links.kart} + ${links.paint} at Hornbill costs ${total(['quad', 'kart', 'paintball'], 4)} total.`], 'Hi Hornbill Adventure Coorg! We are driving from Bengaluru for a 3-day trip and want to stop on Day 1.', 'a-paintball')}`,
      faq: [
        ['Which route from Bengaluru to Coorg is better?', 'NH 275 via Mysuru Expressway is faster for East Coorg (Kushalnagar/Dubare) and packs great food and heritage stops.'],
        ['How much is the petrol + toll cost round trip?', 'Roughly ₹4,500–₹5,500 for an average petrol car covering Bengaluru–Kushalnagar–Madikeri–Bengaluru.'],
      ],
      next: ['/bangalore-to-coorg-2-day-itinerary/', '/places-to-visit-on-the-way-bangalore-to-coorg/', '/coorg-long-weekend-calendar-2027/', '/coorg-trip-cost-from-bangalore/'],
      sources: ['toll', 'osm'],
    },
    {
      path: '/mysore-to-coorg-2-day-itinerary/', cluster: 'itineraries', parent, crumb: 'Mysore 2-day trip', short: 'Relaxed weekend drive from Mysuru (~89 km).',
      title: 'Mysore to Coorg 2 Day Itinerary: Relaxed Weekend Plan',
      description: `Mysuru to Kushalnagar is just ~${DIST.kushalnagar.mysuru} km (2 hrs). Spend Day 1 on elephants, Golden Temple & Hornbill games, and Day 2 in Madikeri.`,
      h1: 'Mysore to Coorg: 2-day itinerary', lead: `Living in Mysuru puts Coorg at an easy two-hour drive—no 4 AM starts needed.`,
      sections: `
${panel(`${head('Relaxed 2-day plan from Mysuru')}${day([
        ['Day 1 · 7:30 AM', 'Leave Mysuru on NH 275', 'Breakfast in Hunsur (~45 km) or directly in Kushalnagar.'],
        ['Day 1 · 10:00 AM', 'Dubare or Nisargadhama', 'Pick Dubare (not Tue) or shady Nisargadhama.'],
        ['Day 1 · 1:00 PM', 'Lunch + Hornbill park', `Play ${links.quad}, ${links.kart} and ${links.paint} till late afternoon.`],
        ['Day 1 · 4:30 PM', 'Chiklihole or Harangi sunset', 'Peaceful water stop before checking into your homestay.'],
        ['Day 2 · Morning', 'Madikeri + Abbey Falls', 'Fort, lunch, Raja’s Seat or coffee shopping.'],
        ['Day 2 · 3:30 PM', 'Golden Temple on the way home', 'Right on the Mysuru side of Kushalnagar; back home by ~7 PM.'],
      ])}`)}`,
      faq: [
        ['How long does Mysuru to Kushalnagar take by car?', 'About 2 hours depending on NH 275 road widening and weekend traffic.'],
      ],
      next: ['/mysore-to-coorg-one-day-trip/', '/mysore-to-coorg-distance-route/', '/golden-temple-coorg/', '/dubare-elephant-camp-timings/'],
      sources: ['osm', 'kstdc'],
    },
    {
      path: '/mangalore-to-coorg-2-day-itinerary/', cluster: 'itineraries', parent, crumb: 'Mangalore 2-day trip', short: 'Via Sampaje Ghat to Madikeri & Kushalnagar.',
      title: 'Mangalore to Coorg 2 Day Itinerary via Sampaje Ghat',
      description: 'Drive from Mangaluru to Coorg via Puttur, Sullia & Sampaje Ghat: Day 1 Madikeri & Abbey Falls, Day 2 Kushalnagar (Golden Temple, Dubare & Hornbill park).',
      h1: 'Mangalore to Coorg: 2-day itinerary', lead: `From the coast you hit Madikeri hills FIRST—then roll downhill to Kushalnagar on Day 2 for elephants and adventure games.`,
      sections: `
${panel(two(`<h2>Route order (reversed from Bengaluru)</h2>${facts([['To Madikeri', '~138 km (~3.5 hrs via Sampaje Ghat)'], ['To Kushalnagar', `~${DIST.kushalnagar.mangaluru} km (~4.5 hrs)`], ['Day 1', 'Drive up → Raja’s Seat → Fort → Abbey Falls'], ['Day 2', 'Drive down to Kushalnagar → Dubare → Hornbill → Golden Temple']])}`,
  `<h3>Ghat tip</h3><p>Sampaje Ghat bends tightly and gets foggy in monsoon. Start early in daylight both ways and take motion-sickness tablets for kids if needed.</p>`))}`,
      faq: [
        ['Which is the nearest Coorg town to Mangaluru?', 'Madikeri (~138 km via Mani–Puttur–Sullia–Sampaje Ghat).'],
      ],
      next: ['/mangalore-to-coorg-distance-route/', '/madikeri-tourist-places/', '/kushalnagar-tourist-places/', '/adventure-park-in-coorg/'],
      sources: ['osm'],
    },
    {
      path: '/hassan-to-coorg-one-day-trip/', cluster: 'itineraries', parent, crumb: 'Hassan day trip', short: `~${DIST.kushalnagar.hassan} km via Arkalgud or Sakleshpur.`,
      title: 'Hassan to Coorg One Day Trip: Route, Timings & Stops',
      description: `Hassan to Kushalnagar is ~${DIST.kushalnagar.hassan} km (~2.5 hrs). Cover Mallalli Falls or Golden Temple, Dubare & Hornbill Adventure Coorg in one day.`,
      h1: 'Hassan to Coorg in one day', lead: `Closer than most think—Kushalnagar sits roughly ${DIST.kushalnagar.hassan} km south of Hassan via Arkalgud and Konanur, skipping Bengaluru/Mysuru traffic completely.`,
      sections: `
${panel(`${head('Two ways to spend your Hassan day trip')}${day([
        ['East Coorg route', 'Via Arkalgud → Kushalnagar', 'Hit Golden Temple, lunch in town, Hornbill Adventure Coorg and 4 PM Dubare elephants before driving back.'],
        ['North Coorg route', 'Via Shanivarasanthe → Somwarpet', 'Focus on Mallalli Falls, Honnamana Kere Lake and Harangi backwater sunset.'],
      ])}`)}`,
      faq: [
        ['How far is Kushalnagar from Hassan?', `Roughly ${DIST.kushalnagar.hassan} km by road (about 2.5 hours).`],
      ],
      next: ['/mallalli-falls-coorg/', '/kushalnagar-tourist-places/', '/things-to-do-in-somwarpet/', '/nearest-railway-station-to-coorg/'],
      sources: ['osm'],
    },
    {
      path: '/coorg-monsoon-itinerary/', cluster: 'itineraries', parent, crumb: 'Monsoon itinerary', short: 'Rain-smart 2–3 day plan for June–September.',
      title: 'Coorg Monsoon Itinerary (June–September): Waterfalls & Backup Plans',
      description: 'Plan a rain-proof Coorg monsoon trip: roaring Abbey, Mallalli & Iruppu waterfalls, Barapole rafting, spilling Chiklihole wall & flexible Hornbill slots.',
      h1: 'Coorg monsoon itinerary', lead: `Rain transforms Kodagu into pure emerald—just build flexible slots and always have a Plan B when river water rises.`,
      sections: `
${panel(two(`<h2>What peaks in monsoon</h2>${ticks(['Waterfalls: Abbey Falls, Mallalli Falls & Iruppu Falls.', 'Chiklihole Reservoir spilling across its curved stone wall.', 'Upper Barapole white-water rafting (Jul–Sep).', 'Lush mist-covered drives & lower weekday hotel tariffs.'])}`,
  `<h2>What to keep flexible</h2>${ticks(['Dubare boat crossing (can pause in flood conditions).', 'Mandalpatti viewpoints (often fogged out).', 'Outdoor mud rides at Hornbill—light rain is thrilling, heavy storms pause rides. WhatsApp us that morning!'])}`))} `,
      faq: [
        ['Is Coorg safe to visit during monsoon?', 'Yes with daylight driving, good tyres, leech precautions and avoiding flooded riverbanks or slippery waterfall rocks.'],
      ],
      next: ['/coorg-in-july/', '/coorg-in-august/', '/coorg-river-rafting-guide/', '/coorg-safety-tips-rain-wildlife-roads/'],
      sources: ['climate', 'osm'],
    },
    {
      path: '/coorg-honeymoon-itinerary-3-days/', cluster: 'itineraries', parent, crumb: 'Honeymoon 3-day plan', short: 'Slow mornings, misty estates & playful afternoons.',
      title: 'Coorg Honeymoon Itinerary (3 Days): Calm, Scenic & Fun',
      description: 'Romantic 3-day Coorg itinerary for couples: private estate mornings, Golden Temple calm, Chiklihole sunset, two-seater mud kart & Raja’s Seat views.',
      h1: 'Coorg honeymoon itinerary (3 days)', lead: `Skip hectic checklist rushing. Pair slow estate breakfasts with one quiet sunset and one playful muddy afternoon.`,
      sections: `
${panel(`${head('3 unhurried days for couples')}${day([
        ['Day 1', 'River side & sunset', 'Check into a riverside stay near Guddehosur/Siddapura → Golden Temple → Hornbill two-seater mud kart & archery → Chiklihole sunset.'],
        ['Day 2', 'Misty hills', 'Slow estate walk & coffee tasting → Abbey Falls → lunch in Madikeri → Gaddige or Raja’s Seat at golden hour.'],
        ['Day 3', 'Sunrise ridge or quiet temple', 'Early Mandalpatti jeep (or quiet sleep-in!) → brunch → spice/coffee shopping before heading home.'],
      ])}`)}`,
      faq: [
        ['When is the best month for a Coorg honeymoon?', 'October to February for crisp cool nights, mist and fireplaces—February is the least crowded of the four.'],
      ],
      next: ['/things-to-do-in-coorg-for-couples/', '/coorg-in-february/', '/kushalnagar-vs-madikeri-where-to-stay/', '/coorg-food-guide-kodava-cuisine/'],
      sources: ['climate', 'osm'],
    },
    {
      path: '/coorg-long-weekend-calendar-2027/', cluster: 'itineraries', parent, crumb: '2027 long weekends', short: 'All Karnataka & Kodagu holidays in 2027.',
      title: 'Coorg Long Weekend Calendar 2027 (Karnataka & Kodagu Holidays)',
      description: 'Plan your 2027 Coorg trip around official Karnataka public holidays and Kodagu local festivals (Kail Muhurtha, Tula Sankramana, Huthari) plus crowd tips.',
      h1: 'Coorg long weekend calendar 2027', lead: `Every Karnataka gazetted holiday and Kodagu-only festival date for 2027—so you can either grab the break or dodge the peak rush.`,
      sections: `
${panel(`${head('Full 2027 holiday & crowd table')}${table(['Date', 'Day', 'Holiday', 'Break shape', 'Coorg tip'], HOLIDAYS_2027, 'wide')}<p class="fine">Private-sector offices follow their own 10-day Karnataka holiday pick—confirm with HR. Kodagu-only dates close local banks/offices but attractions stay open.</p>`)}`,
      faq: [
        ['Which 2027 long weekends will be busiest in Coorg?', 'Republic Day (23–26 Jan), Good Friday (26–28 Mar), Bakrid (15–17 May), Deepavali/Rajyotsava (28 Oct–1 Nov) and Christmas (24–26 Dec).'],
        ['Do Kodagu local festivals close tourist sites?', 'Usually no—banks and district offices shut on Kail Muhurtha, Tula Sankramana and Huthari, while Hornbill Adventure Coorg remains open.'],
      ],
      next: ['/best-time-to-visit-coorg/', '/coorg-in-january/', '/coorg-in-october/', '/coorg-in-december/'],
      sources: ['holidays'],
    },
    {
      path: '/coorg-trip-from-chennai/', cluster: 'itineraries', parent, crumb: 'Chennai to Coorg', short: 'Train/flight via Bengaluru or Mysuru + 3-day plan.',
      title: 'Coorg Trip from Chennai: Best Route, Train, Flight & 3-Day Plan',
      description: `How to reach Coorg (~${DIST.kushalnagar.chennai} km) from Chennai by overnight train/flight to Mysuru or Bengaluru, KSRTC bus to Kushalnagar & 3-day plan.`,
      h1: 'Coorg trip from Chennai', lead: `Fly or take the overnight train to Mysuru or Bengaluru, then switch to road—Kushalnagar is only 2 hours past Mysuru.`,
      sections: `
${panel(two(`<h2>Best travel combos</h2>${ticks(['<strong>Fastest:</strong> Direct flight Chennai → Bengaluru (or Mysuru) → cab/KSRTC Airavat to Kushalnagar.', '<strong>Budget train:</strong> Overnight train Chennai → Mysuru Junction (~89 km from Kushalnagar).', '<strong>Direct overnight bus:</strong> Sleeper buses occasionally run to Madikeri/Kushalnagar (verify operators).'])}`,
  `<h2>Quick facts</h2>${facts([['Road distance', `~${DIST.kushalnagar.chennai} km via Bengaluru–Mysuru`], ['Nearest rail', 'Mysuru Junction (~89 km to Kushalnagar)'], ['Ideal duration', '3 days / 2 nights minimum']])}`))}`,
      faq: [
        ['Is there a direct train from Chennai to Coorg?', 'No—Kodagu has no railway station. Ride to Mysuru Junction and take a 2-hour bus or cab to Kushalnagar.'],
      ],
      next: ['/coorg-3-day-itinerary/', '/nearest-railway-station-to-coorg/', '/nearest-airport-to-coorg/', '/how-to-reach-coorg/'],
      sources: ['travelsa', 'osm'],
    },
    {
      path: '/coorg-trip-from-hyderabad/', cluster: 'itineraries', parent, crumb: 'Hyderabad to Coorg', short: 'Fly via Bengaluru/Kannur/Mysuru + road transfer.',
      title: 'Coorg Trip from Hyderabad: Flight, Train & 3-Day Itinerary',
      description: `Reach Coorg (~${DIST.kushalnagar.hyderabad} km) from Hyderabad: flights to Bengaluru, Kannur or Mysuru, trains to Mysuru/Hassan & smooth 3–4 day route.`,
      h1: 'Coorg trip from Hyderabad', lead: `Fly into Bengaluru, Kannur or Mysuru and spend 3 to 4 days splitting Kushalnagar, Madikeri and South Coorg.`,
      sections: `
${panel(two(`<h2>Fastest options</h2>${ticks(['<strong>Flight to Bengaluru + drive (~5 hrs):</strong> Best flight frequency.', '<strong>Flight to Kannur (~2.5–3 hrs to Virajpet/Madikeri):</strong> Skip Bengaluru highway traffic.', '<strong>Flight/train to Mysuru (~2 hrs to Kushalnagar):</strong> Closest hub to East Coorg & Hornbill park.'])}`,
  `<h2>Distance snapshot</h2>${facts([['By road', `~${DIST.kushalnagar.hyderabad} km (best split overnight in Bengaluru/Mysuru)`], ['Recommended stay', '3–4 nights']])}`))}`,
      faq: [
        ['Which airport is best from Hyderabad for Coorg?', 'Mysuru (closest to Kushalnagar) or Kannur (close to South Coorg/Virajpet) when direct flights match your schedule; Bengaluru has the most daily options.'],
      ],
      next: ['/coorg-3-day-itinerary/', '/coorg-4-day-itinerary/', '/nearest-airport-to-coorg/', '/how-to-reach-coorg/'],
      sources: ['travelsa', 'osm'],
    },
    {
      path: '/coorg-trip-from-coimbatore/', cluster: 'itineraries', parent, crumb: 'Coimbatore to Coorg', short: `~${DIST.kushalnagar.coimbatore} km drive via Bandipur & Mysuru.`,
      title: 'Coorg Trip from Coimbatore: Route, Drive Time & 2–3 Day Plan',
      description: `Drive from Coimbatore to Coorg (~${DIST.kushalnagar.coimbatore} km) via Sathyamangalam–Chamrajnagar–Mysuru or Wayanad/Kutta. Daylight forest timings & plan.`,
      h1: 'Coorg trip from Coimbatore', lead: `A scenic ~6.5–7 hour drive crossing into Karnataka—watch forest gate timings near Sathyamangalam/Bandipur if travelling late.`,
      sections: `
${panel(two(`<h2>Route options</h2>${ticks(['<strong>Via Sathyamangalam → Chamrajnagar → Mysuru → Kushalnagar:</strong> Easiest road to East Coorg.', '<strong>Via Gudalur → Wayanad → Kutta:</strong> Enters South Coorg (Nagarahole/Iruppu) directly. Check forest night closures (typically 9 PM–6 AM).'])}`,
  `<h2>Quick facts</h2>${facts([['Distance to Kushalnagar', `~${DIST.kushalnagar.coimbatore} km`], ['Drive time', '6.5 to 7.5 hours'], ['Ideal break', '3 days / 2 nights']])}`))}`,
      faq: [
        ['Can we drive at night through Bandipur/Sathyamangalam?', 'No—forest stretches enforce night bans (usually 9 PM to 6 AM). Start early morning from Coimbatore.'],
      ],
      next: ['/coorg-3-day-itinerary/', '/coorg-vs-ooty/', '/coorg-vs-wayanad/', '/how-to-reach-coorg/'],
      sources: ['osm'],
    },
  ];
}
