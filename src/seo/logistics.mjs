// Cluster 7: Getting Around & Travel Logistics (12) + Cluster 8: Culture, Food, Coffee & Master Guides (10) = 22 pages.
import { DIST } from './shared.mjs';

export function logisticsPages(b) {
  const { rs, links, panel, head, two, ticks, table, stones, facts } = b;
  const travelParent = ['Travel guide', '/coorg-travel-guide/'];

  return [
    /* -------- Cluster 7: Travel Logistics & Routes -------- */
    {
      path: '/how-to-reach-coorg/', cluster: 'travel', parent: travelParent, crumb: 'How to reach Coorg', short: 'Road, KSRTC bus, nearest rail & nearest airports.',
      title: 'How to Reach Coorg (Kodagu): Road, Bus, Train & Airport',
      description: 'How to reach Coorg easily: road routes from Bengaluru/Mysuru/Mangaluru, KSRTC buses to Kushalnagar & Madikeri, nearest railway stations & airports.',
      h1: 'How to reach Coorg', lead: `Kodagu has no railway station and no airport of its own—every journey finishes by road through Kushalnagar, Madikeri or Virajpet.`,
      sections: `
${panel(`${head('Distances to Kushalnagar (East Coorg gateway)')}${table(['Origin', 'Distance', 'Typical drive', 'Best option'], [
        ['<a href="/mysore-to-coorg-distance-route/">Mysuru</a>', `~${DIST.kushalnagar.mysuru} km`, '2 hrs', 'Car, taxi or frequent KSRTC bus'],
        ['<a href="/bangalore-to-coorg-distance-route/">Bengaluru</a>', `~${DIST.kushalnagar.bengaluru} km`, '4.5–5 hrs', 'Car via NH 275 Expressway or KSRTC Airavat'],
        ['<a href="/hassan-to-coorg-one-day-trip/">Hassan</a>', `~${DIST.kushalnagar.hassan} km`, '2.5 hrs', 'Car/bus via Arkalgud'],
        ['<a href="/kannur-to-coorg-distance-route/">Kannur (Airport)</a>', `~${DIST.kushalnagar.kannur} km`, '3.5–4 hrs', 'Cab via Virajpet/Siddapura'],
        ['<a href="/mangalore-to-coorg-distance-route/">Mangaluru</a>', `~${DIST.kushalnagar.mangaluru} km`, '4.5 hrs', 'KSRTC bus/cab via Sampaje Ghat'],
      ], 'wide')}`)}`,
      faq: [
        ['What is the nearest railway station to Coorg?', `Mysuru Junction (~${DIST.kushalnagar.mysuru} km to Kushalnagar) is the best-connected major rail hub; Hassan (~${DIST.kushalnagar.hassan} km) and Kannur also serve parts of Kodagu.`],
        ['What is the nearest airport to Coorg?', 'Mysuru (MYQ) and Kannur (CNN) are closest by road; Mangaluru (IXE) and Bengaluru (BLR) offer far more flights.'],
      ],
      next: ['/nearest-railway-station-to-coorg/', '/nearest-airport-to-coorg/', '/bangalore-to-coorg-distance-route/', '/bangalore-to-kushalnagar-bus-guide/'],
      sources: ['travelsa', 'osm'],
    },
    {
      path: '/bangalore-to-coorg-distance-route/', cluster: 'travel', parent: travelParent, crumb: 'Bangalore to Coorg route', short: 'NH 275 expressway vs Hassan, tolls & FASTag.',
      title: 'Bangalore to Coorg Distance, Best Route & Expressway Toll (2026)',
      description: `Bengaluru to Kushalnagar is ~${DIST.kushalnagar.bengaluru} km (~5 hrs) via NH 275 Expressway. Compare Mysuru vs Hassan route, toll rates (~₹360 one way) & bike rules.`,
      h1: 'Bangalore to Coorg: distance & route', lead: `Two highways lead to Coorg—NH 275 through Mysuru is faster for Kushalnagar, Dubare and Hornbill Adventure Coorg.`,
      sections: `
${panel(`${head('Route comparison')}${table(['Route', 'To Kushalnagar', 'To Madikeri', 'Notes'], [
        ['NH 275 (Mysuru Expressway)', `~${DIST.kushalnagar.bengaluru} km`, '~255 km', 'Faster 6/10-lane stretch, ~₹360–₹460 car toll; great food exits'],
        ['NH 75 (via Hassan & Arkalgud)', '~250 km', '~267 km', 'Calmer alternative during Mysuru Dasara peak'],
      ], 'wide')}`)}
${panel(`${head('Key highway notes')}${ticks(['Two-wheelers & autos are banned from the main Mysuru Expressway lanes—take the service road.', 'Exit intentionally for Bidadi (thatte idli) or Maddur (vada) before passing the bypass.', 'Fill fuel around Mysuru or Kushalnagar before heading deeper into plantations.'])}`)}`,
      faq: [
        ['How much is the Bengaluru to Coorg toll?', 'About ₹360–₹460 one way for a car on the Bengaluru–Mysuru Expressway (FASTag).'],
      ],
      next: ['/places-to-visit-on-the-way-bangalore-to-coorg/', '/bangalore-to-kushalnagar-bus-guide/', '/coorg-road-trip-bike-ride-guide/', '/bangalore-to-coorg-2-day-itinerary/'],
      sources: ['toll', 'travelsa', 'osm'],
    },
    {
      path: '/mysore-to-coorg-distance-route/', cluster: 'travel', parent: travelParent, crumb: 'Mysore to Coorg route', short: `~${DIST.kushalnagar.mysuru} km to Kushalnagar via Hunsur.`,
      title: 'Mysore to Coorg Distance & Route: Car, Bus & Stops (2026)',
      description: `Mysuru to Kushalnagar is ~${DIST.kushalnagar.mysuru} km (~2 hrs) and to Madikeri ~120 km (~3 hrs) via Hunsur & Periyapatna. Bus fares, road widening & stops.`,
      h1: 'Mysore to Coorg: distance & route', lead: `A straightforward highway drive straight into Kushalnagar—passing Bylakuppe’s Golden Temple just before Coorg begins.`,
      sections: `
${panel(`${stones('Mysuru to Hornbill km', [['Mysuru', 0, 'nh'], ['Hunsur', 45, 'nh'], ['Periyapatna', 65, 'nh'], ['Golden Temple', 85, 'nh'], ['Kushalnagar', DIST.kushalnagar.mysuru, 'nh'], ['Hornbill', DIST.park.mysuru, 'sh', 1]])}<p class="fine">Allow extra buffer for NH 275 road-widening diversions between Hunsur and Kushalnagar.</p>`)}`,
      faq: [
        ['How often do KSRTC buses run from Mysuru to Kushalnagar?', 'Very frequently throughout the day from Mysuru Suburban KSRTC bus stand, taking roughly 2–2.5 hours.'],
      ],
      next: ['/mysore-to-coorg-one-day-trip/', '/mysore-to-coorg-2-day-itinerary/', '/golden-temple-coorg/', '/how-to-reach-coorg/'],
      sources: ['travelsa', 'osm'],
    },
    {
      path: '/mangalore-to-coorg-distance-route/', cluster: 'travel', parent: travelParent, crumb: 'Mangalore to Coorg route', short: 'Via Mani, Puttur, Sullia & Sampaje Ghat.',
      title: 'Mangalore to Coorg Distance & Route via Sampaje Ghat',
      description: `Mangaluru to Madikeri is ~138 km (3.5 hrs) and Kushalnagar ~${DIST.kushalnagar.mangaluru} km (4.5 hrs) via Puttur, Sullia & Sampaje Ghat. Buses & monsoon safety.`,
      h1: 'Mangalore to Coorg: distance & route', lead: `A scenic climb from the coastal plains straight up the Western Ghats into Madikeri—plan daylight hours during heavy monsoon.`,
      sections: `
${panel(two(`<h2>Route facts</h2>${facts([['To Madikeri', '~138 km (~3.5 hrs)'], ['To Kushalnagar', `~${DIST.kushalnagar.mangaluru} km (~4.5 hrs)`], ['Via', 'Bantwal → Mani → Puttur → Sullia → Sampaje Ghat'], ['Buses', 'Frequent KSRTC & Airavat connections']])}`,
  `<h3>Monsoon caution</h3><p>Heavy July–August rains bring fog and occasional slips along Sampaje Ghat. Check live traffic updates before departing.</p>`))}`,
      faq: [
        ['Is Mangaluru Airport convenient for Coorg?', 'Yes—it sits ~145–155 km from Madikeri with steady cab availability.'],
      ],
      next: ['/mangalore-to-coorg-2-day-itinerary/', '/nearest-airport-to-coorg/', '/how-to-reach-coorg/', '/madikeri-tourist-places/'],
      sources: ['osm'],
    },
    {
      path: '/kannur-to-coorg-distance-route/', cluster: 'travel', parent: travelParent, crumb: 'Kannur to Coorg route', short: 'Closest airport corridor via Makutta & Virajpet.',
      title: 'Kannur to Coorg Distance & Route (Airport Transfer Guide)',
      description: `Kannur International Airport (CNN) to Virajpet is ~80–90 km and to Kushalnagar ~${DIST.kushalnagar.kannur} km via Makutta Ghat. Fastest gateway for South Coorg.`,
      h1: 'Kannur to Coorg: distance & route', lead: `For flyers from Mumbai, Delhi, Hyderabad or the Gulf, Kannur Airport lands you right beside South Coorg’s Makutta Ghat.`,
      sections: `
${panel(two(`<h2>Approximate road times</h2>${facts([['Kannur Airport → Virajpet', '~80–90 km (~2.5 hrs)'], ['Kannur → Madikeri', '~115 km (~3 hrs)'], ['Kannur → Kushalnagar', `~${DIST.kushalnagar.kannur} km (~3.5–4 hrs)`], ['Note', 'Kerala–Karnataka border check-post at Makutta']])}`,
  `<h3>Border tip</h3><p>Keep original ID, car papers and permit docs handy if driving a self-drive or yellow-board vehicle across the Kerala–Karnataka border.</p>`))}`,
      faq: [
        ['Is Kannur Airport closer to Coorg than Bengaluru?', 'Yes—dramatically closer (3 hours to Madikeri vs 6 hours from Bengaluru Airport).'],
      ],
      next: ['/nearest-airport-to-coorg/', '/things-to-do-in-virajpet/', '/south-coorg-tourist-places/', '/coorg-trip-from-hyderabad/'],
      sources: ['osm'],
    },
    {
      path: '/nearest-railway-station-to-coorg/', cluster: 'travel', parent: travelParent, crumb: 'Nearest railway station', short: 'Mysuru, Hassan, Kannur & Thalassery compared.',
      title: 'Nearest Railway Station to Coorg: Mysuru vs Hassan vs Kannur',
      description: 'Coorg has no train station. Compare the nearest railway stations: Mysuru Junction (~89 km to Kushalnagar), Hassan (~98 km), Kannur & Thalassery.',
      h1: 'Nearest railway station to Coorg', lead: `For most travellers coming to Kushalnagar, Dubare or Hornbill Adventure Coorg, Mysuru Junction is the easiest rail stop by far.`,
      sections: `
${panel(`${head('Nearest stations compared')}${table(['Station', 'To Kushalnagar', 'To Madikeri', 'Best for'], [
        ['Mysuru Junction (MYS)', `~${DIST.kushalnagar.mysuru} km`, '~120 km', 'Best train frequency + non-stop KSRTC buses'],
        ['Hassan Junction (HAS)', `~${DIST.kushalnagar.hassan} km`, '~115 km', 'Trains from Hubballi, Mangaluru or coastal line'],
        ['Kannur (CAN)', `~${DIST.kushalnagar.kannur} km`, '~115 km', 'South Coorg / Virajpet arrivals from Kerala'],
        ['Mangaluru Central (MAQ)', `~${DIST.kushalnagar.mangaluru} km`, '~138 km', 'Konkan / Mumbai coastal rail travellers'],
      ], 'wide')}`)}`,
      faq: [
        ['Does Kodagu (Coorg) have a railway station?', 'No—there is no railway line inside Kodagu district.'],
      ],
      next: ['/how-to-reach-coorg/', '/nearest-airport-to-coorg/', '/mysore-to-coorg-distance-route/', '/bangalore-to-kushalnagar-bus-guide/'],
      sources: ['travelsa', 'osm'],
    },
    {
      path: '/nearest-airport-to-coorg/', cluster: 'travel', parent: travelParent, crumb: 'Nearest airport', short: 'Mysuru, Kannur, Mangaluru & Bengaluru compared.',
      title: 'Nearest Airport to Coorg: Kannur, Mysuru, Mangaluru & BLR',
      description: 'Compare the nearest airports to Coorg: Mysuru (MYQ), Kannur (CNN), Mangaluru (IXE) and Bengaluru (BLR) with drive times to Kushalnagar & Madikeri.',
      h1: 'Nearest airport to Coorg', lead: `Mysuru and Kannur are closest in kilometres; Bengaluru and Mangaluru win on daily flight choices.`,
      sections: `
${panel(`${head('Airports compared')}${table(['Airport', 'To Kushalnagar', 'To Madikeri', 'Flight connectivity'], [
        ['Mysuru (MYQ)', '~100 km (~2.5 hrs)', '~130 km (~3 hrs)', 'Limited regional flights'],
        ['Kannur (CNN)', `~${DIST.kushalnagar.kannur} km (~3.5 hrs)`, '~115 km (~3 hrs)', 'Good domestic + Gulf links'],
        ['Mangaluru (IXE)', '~180 km (~4.5 hrs)', '~148 km (~3.5 hrs)', 'Strong metro & Gulf links'],
        ['Bengaluru (BLR)', '~260–270 km (~6 hrs)', '~292 km (~6.5 hrs)', 'Best flight frequency across India'],
      ], 'wide')}`)}`,
      faq: [
        ['Which airport is closest to Hornbill Adventure Coorg?', 'Mysuru Airport (MYQ) is closest to Kushalnagar and Hornbill, followed by Kannur (CNN).'],
      ],
      next: ['/how-to-reach-coorg/', '/kannur-to-coorg-distance-route/', '/mangalore-to-coorg-distance-route/', '/coorg-trip-from-hyderabad/'],
      sources: ['travelsa', 'osm'],
    },
    {
      path: '/bangalore-to-kushalnagar-bus-guide/', cluster: 'travel', parent: travelParent, crumb: 'Bangalore to Kushalnagar bus', short: 'KSRTC Airavat, Rajahamsa, fares & local autos.',
      title: 'Bangalore to Kushalnagar Bus Guide: KSRTC, Fares & Drop',
      description: 'KSRTC & private buses from Bengaluru (Majestic / Satellite) to Kushalnagar: ₹440–₹980 fares, travel time (~5.5 hrs) & reaching Dubare/Hornbill.',
      h1: 'Bangalore to Kushalnagar by bus', lead: `An easy overnight or morning journey—most KSRTC buses bound for Madikeri stop right at Kushalnagar bus stand.`,
      sections: `
${panel(two(`<h2>What to expect</h2>${facts([['Boarding', 'Majestic (Kempegowda) or Mysore Road Satellite Bus Stand'], ['Fare range', 'About ₹440 (ordinary/express) to ₹980 (Airavat AC)'], ['Duration', '5 to 6 hours (more on Friday nights)'], ['Last mile', `Auto or cab from Kushalnagar to Hornbill (${DIST.park.kushalnagar} km)`]])}`,
  `<h3>Return tip</h3><p>Book Sunday evening return seats a week ahead on long weekends—fares rise sharply near peak dates.</p>`))}`,
      faq: [
        ['Do Bengaluru to Madikeri buses stop at Kushalnagar?', 'Yes—nearly all standard NH 275 KSRTC buses drop passengers at Kushalnagar before climbing to Madikeri.'],
      ],
      next: ['/coorg-budget-trip-under-5000/', '/coorg-local-transport-taxi-auto-rates/', '/bangalore-to-coorg-distance-route/', '/kushalnagar-tourist-places/'],
      sources: ['travelsa', 'osm'],
    },
    {
      path: '/coorg-local-transport-taxi-auto-rates/', cluster: 'travel', parent: travelParent, crumb: 'Local taxi & auto guide', short: 'Day cabs (₹2,200–₹4,500), autos & scooters.',
      title: 'Coorg Local Transport: Taxi Fares, Auto Rates & Bike Rentals',
      description: 'Getting around Kushalnagar & Madikeri without your own car: full-day cab rates (₹2,200–₹4,500), return auto fares to Dubare/Hornbill & rental tips.',
      h1: 'Coorg local transport, taxis & autos', lead: `No Ola/Uber in Kodagu—agree on round-trip fares ahead, especially when visiting Balgodu, Dubare or Chiklihole.`,
      sections: `
${panel(`${head('Indicative local costs')}${table(['Option', 'Typical rate', 'Good to know'], [
        ['Local sightseeing cab (full day)', '₹2,200 to ₹4,500', 'Depends on vehicle & hill stops; confirm driver allowance'],
        ['Auto (Kushalnagar ↔ Dubare/Hornbill)', 'Round-trip agreed upfront', 'Ask driver to wait or schedule pickup—no cab apps'],
        ['KSRTC local buses', 'Very low', 'Best between Kushalnagar, Madikeri, Suntikoppa & Bylakuppe'],
        ['Scooter/bike rental', 'Check valid DL & helmet', 'Confirm deposit, brakes & rain gear before leaving'],
      ], 'wide')}`)}`,
      faq: [
        ['Are Ola or Uber available in Kushalnagar or Madikeri?', 'No—rely on local auto stands, pre-booked sightseeing cabs or your homestay’s trusted driver.'],
      ],
      next: ['/bangalore-to-kushalnagar-bus-guide/', '/coorg-budget-trip-under-5000/', '/coorg-distance-chart-from-kushalnagar/', '/how-to-reach-coorg/'],
      sources: ['travelsa', 'osm'],
    },
    {
      path: '/coorg-road-trip-bike-ride-guide/', cluster: 'travel', parent: travelParent, crumb: 'Coorg bike road trip', short: 'Expressway service-road rule, fuel & fog tips.',
      title: 'Coorg Bike Trip Guide from Bangalore: Expressway Rules & Safety',
      description: 'Riding a motorcycle from Bengaluru to Coorg: two-wheeler ban on Mysuru Expressway main lanes, service road tips, fuel stops & ghat fog safety.',
      h1: 'Coorg bike ride guide', lead: `Two-wheelers take the service road along the Bengaluru–Mysuru stretch—passing every famous idli and vada joint along the way.`,
      sections: `
${panel(two(`<h2>Key rules for riders</h2>${ticks(['Bikes are barred from the main Mysuru Expressway lanes—stick to the service road.', 'Fill tanks in Mysuru or Kushalnagar before turning toward Somwarpet/South Coorg.', 'Avoid ghat riding after dusk—unmarked speed breakers, mist and wild elephants pose real hazards.', 'Wear rain liners in May–October and keep goggles clear on dusty winter rides.'])}`,
  `<h3>Great pit stop</h3><p>Park your bikes safely at Hornbill Adventure Coorg for a mid-day break—swap two wheels for a 1.3 km four-wheel ${links.quad} ride (${rs('quad')}).</p>`))}`,
      faq: [
        ['Are motorcycles allowed on the Bengaluru–Mysuru Expressway?', 'No—two-wheelers and three-wheelers must use the parallel service roads.'],
      ],
      next: ['/bangalore-to-coorg-distance-route/', '/places-to-visit-on-the-way-bangalore-to-coorg/', '/coorg-safety-tips-rain-wildlife-roads/', '/quad-biking-coorg/'],
      sources: ['toll', 'osm'],
    },
    {
      path: '/coorg-with-seniors-easy-guide/', cluster: 'travel', parent: travelParent, crumb: 'Coorg with seniors', short: 'Flat walks, minimal stairs & calm stops.',
      title: 'Coorg with Seniors: Easy, Low-Walking Spots & Comfort Tips',
      description: 'Plan a senior-friendly Coorg trip around Kushalnagar: flat Golden Temple, shaded Nisargadhama paths, relaxed seating & Hornbill accessible entrance.',
      h1: 'Coorg with senior citizens', lead: `Keep the base near Kushalnagar where drives are flat and short—skip steep waterfall climbs like Mallalli and bumpy Mandalpatti jeeps.`,
      sections: `
${panel(`${head('Best low-effort stops')}${table(['Place', 'Walking / steps', 'Senior comfort note'], [
        ['<a href="/golden-temple-coorg/">Golden Temple, Bylakuppe</a>', 'Flat paved courtyard', 'Easy seating; socks for warm stone floors'],
        ['<a href="/nisargadhama-coorg/">Nisargadhama</a>', 'Flat bamboo trails', 'Hanging bridge sways slightly—take it slowly'],
        ['<a href="/dubare-elephant-camp-timings/">Dubare Elephant Camp</a>', 'Boat crossing + level viewing', 'Bank can get slick—assist boarding'],
        ['<a href="/">Hornbill Adventure Coorg</a>', 'Wheelchair accessible entry & seating', 'Restroom is NOT accessible; archery/air rifle are low-effort'],
        ['<a href="/rajas-seat-madikeri/">Raja’s Seat</a>', 'Flat garden paths', 'Benches facing the sunset'],
      ], 'wide')}`)}`,
      faq: [
        ['Which attractions should seniors skip?', 'Steep staircases like Mallalli Falls (400–500 steps), rough 4×4 Mandalpatti rides, and the 1 km uphill walk at Harangi elephant camp.'],
      ],
      next: ['/coorg-with-family/', '/kushalnagar-vs-madikeri-where-to-stay/', '/air-rifle-shooting-coorg/', '/archery-coorg/'],
      sources: ['osm'],
    },
    {
      path: '/coorg-packing-list-by-season/', cluster: 'travel', parent: travelParent, crumb: 'Coorg packing list', short: 'What to pack for winter, summer, monsoon & park games.',
      title: 'Coorg Packing List by Season (Winter, Summer & Monsoon)',
      description: 'Complete Coorg packing checklist: closed shoes & spare clothes for quad/mud kart games, temple socks, monsoon leech care & winter jackets.',
      h1: 'Coorg packing list by season', lead: `One list covering the hills, temples, rainstorms and our red mud track.`,
      sections: `
${panel(two(`<h2>Always pack (any month)</h2>${ticks(['Closed shoes with grip (mandatory comfort for mud karts, quads & wet bamboo trails).', 'One spare outfit + towel if playing paintball or riding after rain.', 'Socks for walking across stone temple floors.', 'Hair ties; leave loose scarves/dupattas inside the car before rides.', 'Small cash notes for small gates, parking & auto fares.'])}`,
  `<h2>By season</h2>${ticks(['<strong>Nov–Feb:</strong> Light jacket/hoodie (15 °C nights), sunglasses for dry red dust.', '<strong>Mar–May:</strong> Cotton shirts, cap, sunscreen, extra ORS/water.', '<strong>Jun–Sep:</strong> Waterproof jacket, quick-dry clothes, spare dry shoes, salt/cream for leeches, dry pouch for phones.'])}`))} `,
      faq: [
        ['Should we bring spare clothes for Hornbill Adventure Coorg?', 'Yes—especially after rain or if you plan to play mud karting, quad biking or paintball.'],
      ],
      next: ['/best-time-to-visit-coorg/', '/coorg-safety-tips-rain-wildlife-roads/', '/adventure-park-in-coorg/', '/coorg-trip-faqs/'],
      sources: ['climate'],
    },

    /* -------- Cluster 8: Food, Coffee, Culture, Budget & Master Guides -------- */
    {
      path: '/coorg-food-guide-kodava-cuisine/', cluster: 'travel', parent: travelParent, crumb: 'Kodava food guide', short: 'Pandi curry, kadambuttu, akki otti & veg picks.',
      title: 'Coorg Food Guide: Must-Try Kodava Dishes & Veg Options',
      description: 'What to eat in Coorg: pandi curry with kachampuli, kadambuttu, akki otti, nool puttu, seasonal bamboo shoot (baimbale) & Tibetan momos in Bylakuppe.',
      h1: 'Coorg food guide: Kodava cuisine', lead: `Rich black pepper, tangy dark kachampuli, and rice shaped five different ways—plus unexpectedly great Tibetan momos near Kushalnagar.`,
      sections: `
${panel(two(`<h2>Iconic Kodava dishes</h2>${ticks(['<strong>Pandi Curry:</strong> Slow-cooked pork spiced with pepper and tangy kachampuli extract.', '<strong>Kadambuttu:</strong> Soft steamed rice dumplings built to soak up gravy.', '<strong>Akki Otti:</strong> Crisp rice-flour flatbread, staple breakfast with chutney or curry.', '<strong>Nool Puttu:</strong> Fine steamed string hoppers served with coconut milk or chicken curry.', '<strong>Baimbale Curry:</strong> Tender bamboo shoot curry (seasonal monsoon star).'])}`,
  `<h2>Vegetarian favourites</h2>${ticks(['Akki otti with spiced vegetable gravies or coconut chutney.', 'Jackfruit (koovale puttu) & wild mango (maange) curries in season.', 'Tibetan veg momos, thukpa & tingmo in Bylakuppe near the Golden Temple.'])}`))} `,
      faq: [
        ['Is Kodava food always non-vegetarian?', 'No—akki otti, kadambuttu, bamboo shoot curry, mushroom (kummu) and jackfruit dishes are widely enjoyed vegetarian options.'],
        ['What is the tangy black sauce in pandi curry?', 'Kachampuli—a concentrated extract made from the native Garcinia fruit grown across Kodagu.'],
      ],
      next: ['/best-places-to-eat-in-kushalnagar/', '/coorg-spices-coffee-shopping-guide/', '/coorg-coffee-plantation-tour-guide/', '/things-to-do-in-gonikoppal/'],
      sources: ['amanvana'],
    },
    {
      path: '/best-places-to-eat-in-kushalnagar/', cluster: 'travel', parent: travelParent, crumb: 'Eating in Kushalnagar', short: 'Town Kodava spots, Bylakuppe momos & highway tiffins.',
      title: 'Where to Eat in Kushalnagar & Bylakuppe: Food Guide',
      description: 'Best food stops around Kushalnagar: traditional Kodava cuisine on BM Road, Tibetan momos & thukpa near Golden Temple, and Bidadi/Maddur highway breakfasts.',
      h1: 'Where to eat around Kushalnagar', lead: `Eat light before quad bikes and mud karts—then reward yourself with hearty Kodava meals or steaming Tibetan thukpa.`,
      sections: `
${panel(`${head('Food zones around Kushalnagar')}${table(['Zone / Style', 'What to order', 'Good timing'], [
        ['BM Road, Kushalnagar (Kodava)', 'Akki otti, pandi curry, chicken pepper fry (e.g., Bendhoota – Kodava Cuisine)', 'Lunch or dinner'],
        ['Bylakuppe monastery lanes (Tibetan)', 'Veg/mutton momos, thukpa, tingmo (e.g., Tibet Kitchen)', 'Late morning or lunch with Golden Temple'],
        ['Kushalnagar town bakeries & South Indian', 'Idli, dosa, filter coffee, quick snacks', 'Breakfast & tea breaks'],
        ['Before heading to Chiklihole/Dubare', 'Carry water & snacks—very limited stalls near reservoirs', 'Pack before turning off BM Road'],
      ], 'wide')}`)}`,
      faq: [
        ['Should we eat before or after playing at Hornbill Adventure Coorg?', 'Eat light before rides and have a full heavy Kodava meal afterwards in Kushalnagar town (9 km away).'],
      ],
      next: ['/coorg-food-guide-kodava-cuisine/', '/golden-temple-coorg/', '/kushalnagar-tourist-places/', '/evening-things-to-do-in-kushalnagar/'],
      sources: ['amanvana', 'osm'],
    },
    {
      path: '/coorg-coffee-plantation-tour-guide/', cluster: 'travel', parent: travelParent, crumb: 'Coffee estate tours', short: 'Blossom months, harvest season & estate etiquette.',
      title: 'Coorg Coffee Plantation Tour Guide: Blossom, Harvest & Tips',
      description: 'Experience real Kodagu coffee estates: Robusta vs Arabica, blossom (Feb–Mar) & harvest (Dec–Feb) calendar, Mercara Gold & etiquette.',
      h1: 'Coorg coffee plantation tours', lead: `Kodagu grows roughly a third of India’s coffee. Time your walk to the season and every estate smells completely different.`,
      sections: `
${panel(two(`<h2>The coffee calendar</h2>${facts([['Dec – Feb', 'Crimson berries ripe; active picking & drying in yards'], ['Feb – Mar', 'White jasmine-scented coffee blossom after first showers'], ['Jun – Sep', 'Thick emerald canopy, black pepper vines climbing silver oaks'], ['Estate walk', 'Check guided farm tours like Mercara Gold Estate (~8 km from Madikeri) or ask your homestay']])}`,
  `<h3>Estate etiquette</h3>${ticks(['Never walk into private coffee estates without permission.', 'Do not pluck ripe berries or pepper spikes off vines.', 'Wear closed shoes in monsoon—coffee shade is prime leech habitat.'])}`))} `,
      faq: [
        ['When do coffee flowers bloom in Coorg?', 'Typically between February and April, opening for a few brief days after a shower or irrigation sprinklers.'],
      ],
      next: ['/coorg-spices-coffee-shopping-guide/', '/coorg-in-february/', '/coorg-in-march/', '/madikeri-tourist-places/'],
      sources: ['mercara'],
    },
    {
      path: '/coorg-spices-coffee-shopping-guide/', cluster: 'travel', parent: travelParent, crumb: 'Coffee & spice shopping', short: 'What to buy in Coorg & how to check freshness.',
      title: 'Coorg Coffee & Spice Shopping Guide: What to Buy',
      description: 'Buy authentic Coorg coffee powder, black pepper, green cardamom, forest honey & homemade chocolates in Kushalnagar or Madikeri without tourist traps.',
      h1: 'What to buy in Coorg: coffee & spices', lead: `Skip roadside flashy signs promising "factory prices"—here is what actually grows well in Kodagu and how to spot fresh packs.`,
      sections: `
${panel(two(`<h2>Worth taking home</h2>${ticks(['<strong>Whole black pepper:</strong> Firm, dark, intensely aromatic.', '<strong>Green cardamom:</strong> Plump bright green pods (avoid faded yellow ones).', '<strong>Roasted coffee powder:</strong> Ask for fresh 80:20 or 100% pure coffee roast date.', '<strong>Coorg honey:</strong> Buy from trusted cooperative/farm stores.', '<strong>Kachampuli bottle:</strong> Essential if you want to recreate pandi curry at home.'])}`,
  `<h3>Where to shop</h3><p>Kushalnagar town, Bylakuppe Tibetan lanes (wool/prayer flags/handicrafts) and Madikeri market all have established family-run shops. Taste or smell before buying bulk bags.</p>`))}`,
      faq: [
        ['Is homemade wine in Coorg strictly regulated?', 'Only buy licensed packaged fruit beverages from authorized outlets with printed labels—avoid unlabeled roadside bottles.'],
      ],
      next: ['/coorg-coffee-plantation-tour-guide/', '/coorg-food-guide-kodava-cuisine/', '/kushalnagar-tourist-places/', '/madikeri-tourist-places/'],
      sources: ['mercara'],
    },
    {
      path: '/coorg-budget-trip-under-5000/', cluster: 'travel', parent: travelParent, crumb: 'Coorg under ₹5,000', short: 'Realistic student & solo budget plan via KSRTC.',
      title: 'Coorg Budget Trip Under ₹5,000 from Bangalore (Realistic Math)',
      description: 'How to do a 2-day Coorg trip from Bengaluru under ₹5,000 per person: KSRTC bus, shared stays, free sights (Golden Temple, Chiklihole) & park games.',
      h1: 'Coorg trip under ₹5,000', lead: `Skip expensive taxis and resorts. Stick to Kushalnagar, take the KSRTC bus and let free sights carry half the itinerary.`,
      sections: `
${panel(`${head('Realistic 2-day budget per person')}${table(['Expense', 'Low', 'Comfortable'], [
        ['KSRTC bus (both ways)', '₹880', '₹1,400'],
        ['1 night shared hostel / lodge', '₹600', '₹1,100'],
        ['Local transport (shared autos/bus)', '₹400', '₹600'],
        ['Simple town meals & momos (2 days)', '₹700', '₹1,000'],
        ['Sightseeing (Golden Temple ₹0, Chiklihole ₹0, Nisargadhama ₹80, Dubare ₹200)', '₹280', '₹280'],
        [`Hornbill games (${links.arch} + ${links.rifle} or ${links.quad})`, rs('archery'), rs('quad')],
        ['Total estimate', '<b>₹3,010</b>', '<b>₹4,880</b>'],
      ], 'pairs')}`)}`,
      faq: [
        ['Is it possible to visit Coorg under ₹5,000 from Bengaluru?', 'Yes—if travelling by KSRTC bus, choosing simple lodges/hostels around Kushalnagar and prioritizing free sights alongside selected park games.'],
      ],
      next: ['/college-trip-coorg-activities/', '/bangalore-to-kushalnagar-bus-guide/', '/coorg-trip-cost-from-bangalore/', '/kushalnagar-tourist-places/'],
      sources: ['travelsa', 'osm'],
    },
    {
      path: '/coorg-safety-tips-rain-wildlife-roads/', cluster: 'travel', parent: travelParent, crumb: 'Safety tips', short: 'Rivers, leeches, elephant corridors & night driving.',
      title: 'Coorg Safety Tips: Rivers, Elephants, Leeches & Night Roads',
      description: 'Essential safety advice for Coorg: Kaveri river currents, Chiklihole & Chelavara warnings, 2026 elephant camp barrier rules, leeches & night ghat fog.',
      h1: 'Coorg safety tips', lead: `Most Coorg trips are wonderfully easy—just respect moving river water, stay behind elephant barriers, and finish ghat drives before dark.`,
      sections: `
${panel(two(`<h2>Water & wildlife</h2>${ticks(['Do not swim in Chiklihole Reservoir, Chelavara pool or fast Kaveri currents.', 'At Dubare and Harangi, strictly stay behind the 10-metre barrier—zero feeding/touching since 2026.', 'Never stop, honk or flash cameras at wild elephants near Nagarahole or forest roads.'])}`,
  `<h2>Roads & weather</h2>${ticks(['Complete forest & ghat stretches (Chiklihole, Sampaje, Makutta) in daylight.', 'Check for leeches after walking wet grass/coffee paths June–October.', 'Confirm outdoor game status on WhatsApp during heavy storms.'])}`))} `,
      faq: [
        ['Is Coorg safe for solo travellers and families?', 'Yes—with sensible river, wildlife and daylight-driving precautions.'],
      ],
      next: ['/dubare-elephant-camp-timings/', '/coorg-monsoon-itinerary/', '/coorg-packing-list-by-season/', '/coorg-trip-faqs/'],
      sources: ['dh', 'nagarahole'],
    },
    {
      path: '/coorg-trip-faqs/', cluster: 'travel', parent: travelParent, crumb: 'Coorg trip FAQs', short: 'Fast answers to the 12 most searched Coorg questions.',
      title: 'Coorg Trip FAQs: Timings, Weather, Transport & Prices (2026–27)',
      description: 'Straight answers to the top Coorg questions: Dubare status, Golden Temple fee, train/airport, budget, best month & Hornbill Adventure Coorg prices.',
      h1: 'Coorg trip FAQs', lead: `Straight, dated answers—no filler paragraphs.`,
      sections: `
${panel(two(`<h2>Quick cheat sheet</h2>${facts([['Best dry months', 'Nov to Feb'], ['Peak waterfalls', 'Jul to Oct'], ['Dubare status', 'Open (9:30–11:30 & 4–5:30; usually closed Tue)'], ['Golden Temple', 'Free entry, modest dress'], ['Nearest rail/airport', 'Mysuru (~89 km) / Kannur (~142 km)'], ['Hornbill park', `Daily 9 AM–8 PM, games ${rs('archery')}–${rs('quad')}`]])}`,
  `<h3>Have a specific question?</h3><p>Check our dedicated guides below or ping us directly on WhatsApp for real-time local track and weather status around Kushalnagar.</p>`))}`,
      faq: [
        ['Are Coorg and Kodagu the same place?', 'Yes—Coorg is the older English name for Kodagu district in Karnataka.'],
        ['Is Dubare Elephant Camp open for bathing in 2026–27?', 'No. Bathing, feeding and touching elephants ended across Karnataka camps in 2026. Visitors view them from behind a 10 m barrier.'],
        ['How many days are ideal for Coorg?', '2 days for Kushalnagar + Madikeri; 3 to 4 days to add Talakaveri, Mallalli or South Coorg/Nagarahole.'],
        ['Does Hornbill Adventure Coorg require pre-booking?', 'Message or call before driving out to confirm free slots, especially on weekends or rainy mornings.'],
        ['Can we visit Golden Temple on Sunday?', 'Yes, it is open daily (Sundays are busiest).'],
        ['Is there a zip line at Hornbill Adventure Coorg?', 'No—zip lines in Coorg are located near Madikeri (e.g., The Quarry Adventures).'],
      ],
      next: ['/coorg-guides/', '/dubare-elephant-camp-timings/', '/adventure-park-in-coorg/', '/how-to-reach-coorg/'],
      sources: ['dh', 'travelsa', 'osm'],
    },
    {
      path: '/places-to-visit-near-coorg-within-100-km/', cluster: 'places', parent: ['Places', '/coorg-places/'], crumb: 'Within 100 km of Coorg', short: 'Mysuru, Nagarahole, Kabini, Wayanad & Sakleshpur.',
      title: 'Places to Visit near Coorg Within 100–160 km (Day & Add-on Trips)',
      description: 'Extend your Coorg trip: Mysuru (~89 km), Nagarahole (~65 km), Kabini (~110 km), Sakleshpur (~108 km), Wayanad (~118 km) & Chikmagalur (~162 km).',
      h1: 'Places to visit near Coorg (within 100–160 km)', lead: `Turn a quick Coorg weekend into a bigger southern loop—every distance measured from Kushalnagar.`,
      sections: `
${panel(`${head('Nearby getaways from Kushalnagar')}${table(['Destination', 'Approx. km', 'Known for'], [
        ['Nagarahole Tiger Reserve', `~${DIST.kushalnagar.nagarahole} km`, 'Wildlife & tiger-reserve safari'],
        ['Mysuru', `~${DIST.kushalnagar.mysuru} km`, 'Palace, zoo, heritage & food'],
        ['Sakleshpur', `~${DIST.kushalnagar.sakleshpur} km`, 'Quiet coffee hills & Manjarabad Fort'],
        ['Kabini backwaters', `~${DIST.kushalnagar.kabini} km`, 'Boat safari & luxury lodges'],
        ['Wayanad (Kerala)', `~${DIST.kushalnagar.wayanad} km`, 'Caves, dams, viewpoints'],
        ['Chikmagalur', `~${DIST.kushalnagar.chikmagalur} km`, 'Mullayanagiri peaks & estates'],
      ], 'wide')}`)}`,
      faq: [
        ['Which destination pairs easiest with Coorg?', 'Mysuru (under 2 hours from Kushalnagar) or Nagarahole/Kabini for wildlife lovers.'],
      ],
      next: ['/nagarhole-national-park-safari/', '/mysore-to-coorg-one-day-trip/', '/coorg-vs-wayanad/', '/coorg-vs-chikmagalur/'],
      sources: ['osm', 'nagarahole'],
    },
    {
      path: '/coorg-distance-chart-from-kushalnagar/', cluster: 'travel', parent: travelParent, crumb: 'Coorg distance chart', short: 'One master distance table from Kushalnagar & Hornbill.',
      title: 'Coorg Distance Chart from Kushalnagar & Hornbill Park (km)',
      description: 'Master road distance chart in km from Kushalnagar & Hornbill Adventure Coorg to every major attraction, town, station & airport.',
      h1: 'Coorg distance chart from Kushalnagar', lead: `Every major sight, town and transit hub measured cleanly in one table—bookmark it for road-trip planning.`,
      sections: `
${panel(`${head('Master distance table (approx. road km)')}${table(['Destination', 'From Kushalnagar', 'From Hornbill Park'], [
        ['Hornbill Adventure Coorg (Balgodu)', `${DIST.kushalnagar.park} km`, '0 km (here)'],
        ['Nisargadhama', `${DIST.kushalnagar.nisargadhama} km`, `${DIST.park.nisargadhama} km`],
        ['Dubare Elephant Camp', `${DIST.kushalnagar.dubare} km`, `${DIST.park.dubare} km`],
        ['Chiklihole Reservoir', `${DIST.kushalnagar.chiklihole} km`, `${DIST.park.chiklihole} km`],
        ['Golden Temple, Bylakuppe', `${DIST.kushalnagar.golden} km`, `${DIST.park.golden} km`],
        ['Harangi Dam & Elephants', `${DIST.kushalnagar.harangi} km`, `${DIST.park.harangi} km`],
        ['Suntikoppa', `${DIST.kushalnagar.suntikoppa} km`, `${DIST.park.suntikoppa} km`],
        ['Siddapura', `${DIST.kushalnagar.siddapura} km`, `${DIST.park.siddapura} km`],
        ['Madikeri', `${DIST.kushalnagar.madikeri} km`, `${DIST.park.madikeri} km`],
        ['Somwarpet', `${DIST.kushalnagar.somwarpet} km`, `${DIST.park.somwarpet} km`],
        ['Abbey Falls', `${DIST.kushalnagar.abbey} km`, `${DIST.park.abbey} km`],
        ['Virajpet', `${DIST.kushalnagar.virajpet} km`, `${DIST.park.virajpet} km`],
        ['Mandalpatti', `${DIST.kushalnagar.mandalpatti} km`, `${DIST.park.mandalpatti} km`],
        ['Mallalli Falls', `${DIST.kushalnagar.mallalli} km`, `${DIST.park.mallalli} km`],
        ['Nagarahole (Nanachi side)', `${DIST.kushalnagar.nagarahole} km`, `${DIST.park.nagarahole} km`],
        ['Talakaveri', `${DIST.kushalnagar.talakaveri} km`, `${DIST.park.talakaveri} km`],
        ['Iruppu Falls', `${DIST.kushalnagar.iruppu} km`, `${DIST.park.iruppu} km`],
        ['Mysuru', `${DIST.kushalnagar.mysuru} km`, `${DIST.park.mysuru} km`],
        ['Bengaluru', `${DIST.kushalnagar.bengaluru} km`, `${DIST.park.bengaluru} km`],
      ], 'wide')}`)}`,
      faq: [
        ['Why are these slightly different from straight-line distances?', 'Road km account for actual winding Kodagu highways and SH 91 bends.'],
      ],
      next: ['/kushalnagar-tourist-places/', '/coorg-tourist-places-complete-list/', '/how-to-reach-coorg/', '/adventure-park-in-coorg/'],
      sources: ['osm'],
    },
    {
      path: '/coorg-tourist-places-complete-list/', cluster: 'places', parent: ['Places', '/coorg-places/'], crumb: 'All Coorg places', short: 'Every major Kodagu spot grouped by zone.',
      title: 'Coorg Tourist Places Complete List (2027): Fees & Zones',
      description: 'Complete list of 20+ tourist places across East, Central, North & South Coorg with direct guides, entry fees, hours & distances from Kushalnagar.',
      h1: 'Complete list of Coorg tourist places', lead: `Over twenty places worth knowing across Kodagu—pick one zone per day so you spend time outside instead of stuck in traffic.`,
      sections: `
${panel(`${head('East Coorg (around Kushalnagar & Hornbill)')}${table(['Place', 'From Kushalnagar', 'Type'], [
        ['<a href="/">Hornbill Adventure Coorg</a>', `${DIST.kushalnagar.park} km`, 'Quads, mud karts, paintball, archery'],
        ['<a href="/dubare-elephant-camp-timings/">Dubare Elephant Camp</a>', `${DIST.kushalnagar.dubare} km`, 'Elephants & river crossing'],
        ['<a href="/nisargadhama-coorg/">Nisargadhama</a>', `${DIST.kushalnagar.nisargadhama} km`, 'Bamboo island & deer'],
        ['<a href="/golden-temple-coorg/">Golden Temple, Bylakuppe</a>', `${DIST.kushalnagar.golden} km`, 'Tibetan monastery (free)'],
        ['<a href="/sera-jey-monastery-bylakuppe/">Sera Jey Monastery</a>', `${DIST.kushalnagar.sera} km`, 'Monastic debates'],
        ['<a href="/harangi-dam-elephant-camp/">Harangi Dam & Elephants</a>', `${DIST.kushalnagar.harangi} km`, 'Backwater & elephants'],
        ['<a href="/chiklihole-reservoir/">Chiklihole Reservoir</a>', `${DIST.kushalnagar.chiklihole} km`, 'Quiet dam sunset (free)'],
      ])}`)}
${panel(`${head('Central, North & South Coorg')}${table(['Place', 'Zone', 'Guide'], [
        ['Abbey Falls', 'Madikeri', '<a href="/abbey-falls-coorg/">Hours & fee</a>'],
        ['Raja’s Seat', 'Madikeri', '<a href="/rajas-seat-madikeri/">Sunset & toy train</a>'],
        ['Madikeri Fort', 'Madikeri', '<a href="/madikeri-fort-coorg/">Museum hours</a>'],
        ['Omkareshwara Temple', 'Madikeri', '<a href="/omkareshwara-temple-madikeri/">Darshan timings</a>'],
        ['Gaddige (Raja’s Tomb)', 'Madikeri', '<a href="/gaddige-rajas-tomb-madikeri/">Visit guide</a>'],
        ['Mandalpatti Peak', 'Madikeri', '<a href="/mandalpatti-peak-coorg/">Jeep safari rates</a>'],
        ['Talakaveri & Bhagamandala', 'West', '<a href="/talakaveri-coorg/">Temple timings</a>'],
        ['Mallalli Falls', 'Somwarpet', '<a href="/mallalli-falls-coorg/">Steps & parking</a>'],
        ['Honnamana Kere Lake', 'Somwarpet', '<a href="/honnamana-kere-lake-coorg/">Free lake guide</a>'],
        ['Kotebetta & Tadiandamol', 'Peaks', '<a href="/tadiandamol-trek-coorg/">Trek & permits</a>'],
        ['Nagarahole Safari', 'South', '<a href="/nagarhole-national-park-safari/">Official booking</a>'],
        ['Iruppu Falls', 'South', '<a href="/iruppu-falls-coorg/">South falls guide</a>'],
      ])}`)}`,
      faq: [
        ['Which Coorg sights have free entry?', 'Golden Temple, Sera Jey Monastery, Chiklihole Reservoir, Mallalli Falls (parking extra), Honnamana Kere, Talakaveri & Omkareshwara Temple.'],
      ],
      next: ['/coorg-3-day-itinerary/', '/coorg-distance-chart-from-kushalnagar/', '/things-to-do-in-kodagu/', '/kushalnagar-tourist-places/'],
      sources: ['kodagu', 'travelsa', 'osm'],
    },
  ];
}
