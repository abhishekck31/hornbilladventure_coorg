// Cluster 1: Adventure & Activity Intent Pages (16) + Cluster 2: Comparisons (12) = 28 unique landing pages.
import { DIST } from './shared.mjs';

export function activityPages(b) {
  const { rs, t, total, each, links, panel, head, two, ticks, near, day, how, table, stones, parkCard, gameBoard, facts, FAQ } = b;
  const advParent = ['Adventures', '/coorg-adventures/'];

  return [
    /* -------- Cluster 1: Adventure & Activity Intent Pages -------- */
    {
      path: '/atv-ride-coorg/', cluster: 'adventures', parent: advParent, crumb: 'ATV ride in Coorg', short: '1.3 km guided ATV track near Kushalnagar.',
      title: `ATV Ride in Coorg: Price ${rs('quad')}, Track & Timings | Hornbill`,
      description: `Book an ATV ride in Coorg near Kushalnagar for ${rs('quad')} per person (1.3 km guided red mud track). Beginners welcome, open daily 9 AM to 8 PM. Book on WhatsApp.`,
      h1: 'ATV ride in Coorg', lead: `A guided 1.3 km ATV ride through red mud and coffee country near Kushalnagar, priced at ${rs('quad')} per person.`,
      wa: 'Hi Hornbill Adventure Coorg! We would like to book the ATV ride. Which times are free?',
      endline: 'Four wheels. Red mud. Guide alongside',
      nextStop: [DIST.park.dubare, '/dubare-elephant-camp-timings/', 'Dubare Elephant Camp', 'Down the same road after your ATV ride.'],
      sections: `
${panel(two(`<h2>ATV ride details at a glance</h2>${facts([['Price', t.cost('quad')], ['Track length', '1.3 km measured by distance'], ['Format', 'Guided ride (instructor sets pace & route)'], ['Open', 'Every day, 9 AM to 8 PM'], ['Location', `Balgodu, ${DIST.park.kushalnagar} km from Kushalnagar`], ['Experience', 'No prior ATV experience needed']])}`,
  `<h3>Why riders pick this track</h3><p>Short loop rides priced at ₹200–₹300 elsewhere often last just a couple of minutes. At Hornbill Adventure Coorg, the ${rs('quad')} rate is fixed for the full 1.3 km coffee-side red laterite track—no stopwatch pressure, and a guide alongside for safety.</p><h3 class="gap">Good to know before you ride</h3>${ticks(['Closed shoes are essential; flip-flops slip on mud pegs.', 'Leave loose dupattas, scarves and shawls in the car.', 'Morning (before 11 AM) and after 4 PM have cooler air and softer light.', 'After rain, the laterite turns slick and splashy—carry a spare change of clothes.'])}`))}
${panel(`${head('What to combine with an ATV ride', 'Most visitors pair two or three games on the same visit.')}${gameBoard(['quad', 'kart', 'paintball', 'archery'])}<p class="fine">Compare with our <a href="/mud-kart-coorg/">mud kart</a> or read <a href="/quad-biking-vs-mud-karting-coorg/">ATV vs mud kart</a> before you pick.</p>`)}
${parkCard('Ready for the ATV track?', [`Hornbill Adventure Coorg sits ${DIST.park.dubare} km before ${links.dubare} on SH 91. Message us on WhatsApp with your group size and arrival time so the quads are fuelled and waiting.`], 'Hi Hornbill Adventure Coorg! We would like to book the ATV ride. Which times are free?', 'a-quad')}`,
      faq: [
        ['How much does an ATV ride cost in Coorg?', `At Hornbill Adventure Coorg near Kushalnagar, a 1.3 km guided ATV ride is ${rs('quad')} per person.`],
        ['Are ATV ride and quad biking the same?', 'Yes. ATV (all-terrain vehicle) and quad bike refer to the same four-wheeled off-road bike.'],
        ['Is a guide included with every ATV ride?', FAQ.guide[1]],
        ['Can beginners do the ATV ride?', 'Yes. Tell the instructor it is your first time and they will explain throttle, brakes and cornering before moving out.'],
        ['What is the minimum age for ATV riding?', FAQ.age[1]],
      ],
      next: ['/quad-biking-coorg/', '/quad-biking-vs-mud-karting-coorg/', '/mud-kart-coorg/', '/adventure-park-in-coorg/'],
      sources: ['osm'],
    },
    {
      path: '/go-karting-coorg/', cluster: 'adventures', parent: advParent, crumb: 'Go karting in Coorg', short: 'Off-road mud karting for two, 3 laps.',
      title: `Go Karting in Coorg: Mud Kart Track, ${rs('kart')} for Two`,
      description: `Looking for go karting in Coorg? Try off-road mud karting at Hornbill Adventure Coorg near Kushalnagar: ${rs('kart')} for two people for 3 laps. Open 9 AM to 8 PM.`,
      h1: 'Go karting in Coorg (mud kart track)', lead: `Coorg swaps flat tarmac for wet red earth. Three laps of mud karting cost ${rs('kart')} for two people, right on the Kushalnagar–Dubare road.`,
      wa: 'Hi Hornbill Adventure Coorg! We want to try mud go karting. Is a slot free today?',
      endline: 'Slide through the bends. Skip the tarmac',
      sections: `
${panel(two(`<h2>Mud karting vs regular go karting</h2><p>In cities like Bengaluru or Mysuru, go karting happens on smooth asphalt circuits with timed laps. In Coorg, the rain and coffee-country soil make <strong>mud karting</strong> the real thrill—you sit low, steer with a wheel, grip through tyre-lined turns and expect splashes.</p>${facts([['Price', t.cost('kart')], ['Laps', '3 laps per booking'], ['Seats', 'Priced for 2 people together'], ['Hours', 'Every day, 9 AM to 8 PM'], ['Track surface', 'Red earth & mud lined with tyres']])}`,
  `<h3>Tips for a clean (or gloriously muddy) race</h3>${ticks(['Treat lap one as a sighting lap to spot softer mud patches.', 'Brake before entering a turn rather than halfway round it.', 'Ask staff about odd group sizes—they can advise how solo riders pair up.', 'Wear old clothes and keep a dry set plus a towel in the car.'])}`))}
${parkCard('Pair three laps with paintball or archery', [`Two people playing mud kart, ${links.quad} and ${links.arch} pay ${total(['kart', 'quad', 'archery'], 2)} total. Message us before you drive down from Kushalnagar or Madikeri.`], 'Hi Hornbill Adventure Coorg! We want to try mud go karting. Is a slot free today?', 'a-kart')}`,
      faq: [
        ['Is there go karting in Coorg?', `Yes—off-road mud karting at Hornbill Adventure Coorg near Kushalnagar, ${rs('kart')} for two people for 3 laps.`],
        ['Can one person ride the mud kart alone?', 'The ticket covers two people together. Message on WhatsApp if you are solo or have an odd number in your group.'],
        ['Will our clothes get dirty?', 'Yes, especially after rain. Bring a change of clothes and wear closed shoes.'],
        ['How far is it from Madikeri?', `About ${DIST.park.madikeri} km by road from Madikeri town, and ${DIST.park.kushalnagar} km from Kushalnagar bus stand.`],
      ],
      next: ['/mud-kart-coorg/', '/quad-biking-vs-mud-karting-coorg/', '/quad-biking-coorg/', '/adventure-park-kushalnagar/'],
      sources: ['osm'],
    },
    {
      path: '/paintball-near-dubare/', cluster: 'adventures', parent: advParent, crumb: 'Paintball near Dubare', short: `Netted arena ${DIST.park.dubare} km from the jetty.`,
      title: `Paintball near Dubare Elephant Camp: ${rs('paintball')} for 60 Balls`,
      description: `Play paintball just ${DIST.park.dubare} km from Dubare Elephant Camp at Hornbill Adventure Coorg. ${rs('paintball')} for 60 paintballs with camo suit, vest and mask.`,
      h1: 'Paintball near Dubare Elephant Camp', lead: `Just ${DIST.park.dubare} km up the road from the Dubare jetty. Swap quiet elephant-watching for 60 paintballs each on a netted field.`,
      wa: 'Hi Hornbill Adventure Coorg! We are visiting Dubare and want to play paintball nearby. Which slots are open?',
      endline: 'Five kilometres from the river to the arena',
      nextStop: [DIST.park.dubare, '/dubare-elephant-camp-timings/', 'Dubare Elephant Camp', 'Morning 9:30–11:30 AM or evening 4–5:30 PM.'],
      sections: `
${panel(two(`<h2>Match details & pricing</h2>${facts([['Distance from Dubare', `${DIST.park.dubare} km on the same road (SH 91)`], ['Paintball match', t.cost('paintball')], ['Target shooting', t.cost('target')], ['Gear included', 'Camo suit, vest and protective mask'], ['Open', 'Every day, 9 AM to 8 PM'], ['Best window', '11:30 AM after morning Dubare, or 2 PM before evening session']])}`,
  `<h3>Why groups stop here right after Dubare</h3><p>Because ${links.dubare} now runs strictly behind-barrier 45-minute batches (9:30–11:30 AM and 4–5:30 PM), most groups finish with half a day open. Our field is right on your drive back toward Kushalnagar—no detour required.</p>${ticks(['Full-face masks stay on for the whole round.', 'Short controlled bursts conserve your 60 paintballs.', 'Non-players can shoot the paintball target lane or try archery.'])}`))}
${parkCard('Lock in your slot before leaving Dubare', [`Tell us how many players you have so suits, masks and markers are ready when you pull in. For 6 players, paintball alone is ${total(['paintball'], 6)}.`], 'Hi Hornbill Adventure Coorg! We are visiting Dubare and want to play paintball nearby. Which slots are open?', 'a-paintball')}`,
      faq: [
        ['How far is paintball from Dubare Elephant Camp?', `Hornbill Adventure Coorg is ${DIST.park.dubare} km from the Dubare jetty on the road back toward Kushalnagar.`],
        ['How many paintballs are included?', `Each ${rs('paintball')} match ticket includes 60 paintballs, camo suit, vest and mask.`],
        ['What if only one or two people want to shoot?', `You can play paintball target shooting for ${rs('target')} (20 paintballs) with no team needed.`],
        ['Can we play paintball on Tuesday when Dubare is closed?', 'Yes. Hornbill Adventure Coorg is open all seven days from 9 AM to 8 PM.'],
      ],
      next: ['/paintball-coorg/', '/dubare-elephant-camp-timings/', '/places-to-visit-near-dubare-elephant-camp/', '/quad-biking-near-dubare/'],
      sources: ['dh', 'osm'],
    },
    {
      path: '/paintball-kushalnagar/', cluster: 'adventures', parent: advParent, crumb: 'Paintball in Kushalnagar', short: `${DIST.park.kushalnagar} km from the bus stand, open till 8 PM.`,
      title: `Paintball in Kushalnagar: ${rs('paintball')} per Person | Hornbill`,
      description: `Looking for paintball in Kushalnagar, Coorg? Play at Hornbill Adventure Coorg (${DIST.park.kushalnagar} km from town) for ${rs('paintball')} (60 balls) or target shooting at ${rs('target')}.`,
      h1: 'Paintball in Kushalnagar', lead: `Just ${DIST.park.kushalnagar} km from Kushalnagar bus stand on the Dubare road. Full netted field, tyre bunkers, camo gear and 60 paintballs each.`,
      wa: 'Hi Hornbill Adventure Coorg! We are staying in Kushalnagar and want to book paintball.',
      endline: 'Split into two teams. Aim steady',
      sections: `
${panel(two(`<h2>Arena & pricing near Kushalnagar</h2>${facts([['Match', t.cost('paintball')], ['Target lane', t.cost('target')], ['From bus stand', `${DIST.park.kushalnagar} km via Guddehosur`], ['Arena', 'Netted grass field with tyre-stack cover'], ['Included', 'Camo suit, chest vest & mask'], ['Hours', '9 AM to 8 PM, all days']])}`,
  `<h3>How teams run a session</h3>${how([['Gear check', 'Put on camo suit, vest and properly fitted mask before entering the net.'], ['Team split', 'Divide friends, family or office colleagues into two equal squads.'], ['Briefing', 'Safety rules and whistle signals from the instructor.'], ['Rounds', 'Play smart—60 paintballs go fast if you spray. Move behind tyre stacks while teammates cover.']])}`))}
${panel(`${head('Group cost estimator')}${table(['Group size', 'Paintball only', 'Paintball + Quad', 'Per head (combo)'], [2, 4, 6, 8, 10].map((n) => [`${n} players`, total(['paintball'], n), total(['paintball', 'quad'], n), each(['paintball', 'quad'])]))}`)}`,
      faq: [
        ['Where is the best paintball arena in Kushalnagar?', `Hornbill Adventure Coorg at Balgodu (near TGI Resort) is ${DIST.park.kushalnagar} km from Kushalnagar bus stand with a netted arena, tyre cover and transparent per-person pricing.`],
        ['Does paintball hurt?', 'A hit feels like a quick flick. The camo suit, vest and mask absorb most of it.'],
        ['Do we need to bring our own players?', 'Two sides are needed for a match. Message us with your headcount—even two people can play, or try the target range.'],
        ['Can we book an evening slot after sightseeing?', 'Yes. The park stays open until 8 PM, later than Dubare, Nisargadhama or the Golden Temple.'],
      ],
      next: ['/paintball-coorg/', '/paintball-vs-target-shooting-coorg/', '/team-outing-coorg/', '/kushalnagar-tourist-places/'],
      sources: ['osm'],
    },
    {
      path: '/quad-biking-kushalnagar/', cluster: 'adventures', parent: advParent, crumb: 'Quad biking Kushalnagar', short: `Guided 1.3 km ride ${DIST.park.kushalnagar} km from town.`,
      title: `Quad Biking in Kushalnagar: ${rs('quad')} Guided Ride | Hornbill`,
      description: `Book quad biking in Kushalnagar at Hornbill Adventure Coorg. ${rs('quad')} per person for a 1.3 km red mud ride with a guide. ${DIST.park.kushalnagar} km from town, open 9 AM to 8 PM.`,
      h1: 'Quad biking in Kushalnagar', lead: `Ride a 1.3 km red earth track flanked by coffee plants, ${DIST.park.kushalnagar} km from Kushalnagar bus stand.`,
      wa: 'Hi Hornbill Adventure Coorg! We are in Kushalnagar and want to book quad biking.',
      endline: 'Red earth beats traffic every time',
      sections: `
${panel(two(`<h2>From Kushalnagar to the track</h2>${stones('Kushalnagar to Hornbill quad track', [['Kushalnagar', 0, 'nh'], ['Nisargadhama', 3, 'nh'], ['Guddehosur turn', 4, 'nh'], ['Hornbill park', DIST.park.kushalnagar, 'sh', 1], ['Dubare jetty', DIST.kushalnagar.dubare, 'sh']])}<p class="fine">Turn left onto SH 91 (Siddapura/Dubare road) at Guddehosur. Auto and taxi drivers know Balgodu / near TGI Resort.</p>`,
  `<h2>Quick facts</h2>${facts([['Ride fee', t.cost('quad')], ['Distance', '1.3 km trail (not timed)'], ['Safety', 'Guide rides alongside & manages speed'], ['Timing', '9 AM to 8 PM daily'], ['Payment', 'UPI / Google Pay accepted']])}`))}
${parkCard('Want to add a second game?', [`A quick afternoon combo from Kushalnagar is ${links.quad} + ${links.kart} + ${links.arch} (${each(['quad', 'kart', 'archery'])} per person when coming in pairs).`], 'Hi Hornbill Adventure Coorg! We are in Kushalnagar and want to book quad biking.', 'a-quad')}`,
      faq: [
        ['How far is quad biking from Kushalnagar bus stand?', `About ${DIST.park.kushalnagar} km by road via Guddehosur on the Dubare road.`],
        ['How much does quad biking cost?', `${rs('quad')} per person for a 1.3 km guided ride.`],
        ['Is auto transport available back to Kushalnagar?', 'Arrange a round-trip auto or cab fare, as waiting autos near Balgodu can be scarce late in the evening.'],
      ],
      next: ['/quad-biking-coorg/', '/atv-ride-coorg/', '/kushalnagar-tourist-places/', '/evening-things-to-do-in-kushalnagar/'],
      sources: ['osm'],
    },
    {
      path: '/quad-biking-near-dubare/', cluster: 'adventures', parent: advParent, crumb: 'Quad biking near Dubare', short: `${DIST.park.dubare} km from the Dubare jetty.`,
      title: `Quad Biking near Dubare Elephant Camp: ${rs('quad')} | Hornbill`,
      description: `Ride quad bikes ${DIST.park.dubare} km from Dubare Elephant Camp. ${rs('quad')} per person for a 1.3 km guided coffee-country track. Open daily 9 AM to 8 PM.`,
      h1: 'Quad biking near Dubare Elephant Camp', lead: `Just ${DIST.park.dubare} km before the Dubare jetty on the exact same road. Fit a 1.3 km guided quad ride neatly before or after the elephants.`,
      wa: 'Hi Hornbill Adventure Coorg! We are visiting Dubare and want to add quad biking. Which slot is free?',
      endline: 'Elephants at nine. Quads at eleven',
      sections: `
${panel(`${head('Two ways to pair Dubare and quad biking')}${day([['Morning Dubare', '9:30 AM elephants → 11:30 AM quads', `Finish the 45-minute elephant viewing batch, drive ${DIST.park.dubare} km north and hit the red mud track before lunch in Kushalnagar.`], ['Evening Dubare', '2:00 PM quads → 4:00 PM elephants', `Arrive at Hornbill first for ${links.quad} and ${links.arch}, then reach the Dubare counter by 3:45 PM for the 4–5:30 PM session.`]])}`)}
${panel(two(`<h2>Quad ride facts</h2>${facts([['Price', t.cost('quad')], ['Track', '1.3 km guided ride'], ['From Dubare jetty', `${DIST.park.dubare} km`], ['From Chiklihole', `${DIST.park.chiklihole} km`], ['Parking', 'Free parking; wheelchair accessible entrance']])}`,
  `<h3>Note for Tuesday travellers</h3><p>Dubare usually takes Tuesday as its weekly rest day, leaving plenty of visitors looking for an alternative nearby. Hornbill Adventure Coorg runs all seven days, 9 AM to 8 PM.</p>`))}`,
      faq: [
        ['How close is Hornbill Adventure Coorg to Dubare?', `It is ${DIST.park.dubare} km from the Dubare jetty on SH 91.`],
        ['What happens if we come in heavy rain?', FAQ.rain[1]],
        ['Is there a discount if we ride twice or come as a group?', 'Message us on WhatsApp with your group size for group availability and totals.'],
      ],
      next: ['/dubare-elephant-camp-timings/', '/places-to-visit-near-dubare-elephant-camp/', '/paintball-near-dubare/', '/quad-biking-coorg/'],
      sources: ['dh', 'cnbc', 'osm'],
    },
    {
      path: '/archery-near-kushalnagar/', cluster: 'adventures', parent: advParent, crumb: 'Archery near Kushalnagar', short: `8 arrows for ${rs('archery')} with your own lane.`,
      title: `Archery near Kushalnagar, Coorg: ${rs('archery')} for 8 Arrows`,
      description: `Try target archery near Kushalnagar at Hornbill Adventure Coorg: ${rs('archery')} per person for 8 arrows. Beginners, kids (ask age) and seniors welcome. Open daily 9 AM to 8 PM.`,
      h1: 'Archery near Kushalnagar', lead: `Calm focus in the middle of coffee country. Eight arrows on your own lane for ${rs('archery')}—no mud, no running, ideal for mixed-age groups.`,
      wa: 'Hi Hornbill Adventure Coorg! We would like to try archery near Kushalnagar.',
      endline: 'Aim steady. Beat the family high score',
      sections: `
${panel(two(`<h2>What you get on the range</h2>${facts([['Archery', t.cost('archery')], ['Air rifle add-on', t.cost('rifle')], ['Target paintball', t.cost('target')], ['Experience', 'First-timers guided on stance & draw'], ['Good for', 'Families, couples, grandparents & quiet breaks']])}`,
  `<h3>Why families add archery first</h3><p>Not everyone in a group wants mud on their shoes or paintball welts. Archery, ${links.rifle} and ${links.target} give everyone a turn without getting messy—three quiet games together cost ${each(['archery', 'rifle', 'target'])} per person.</p>`))}
${parkCard('Walk in or ping ahead', [`Located ${DIST.park.kushalnagar} km from Kushalnagar bus stand. Message us if you are bringing children so we can advise which bows fit best.`], 'Hi Hornbill Adventure Coorg! We would like to try archery near Kushalnagar.', 'a-archery')}`,
      faq: [
        ['How much is archery at Hornbill Adventure Coorg?', `${rs('archery')} per person for 8 arrows.`],
        ['Can beginners try archery?', 'Yes. Staff show you how to stand sideways, draw cleanly and release safely.'],
        ['Do you have air rifle shooting too?', `Yes, ${rs('rifle')} per person for 10 shots right beside the archery lanes.`],
      ],
      next: ['/archery-coorg/', '/air-rifle-shooting-coorg/', '/paintball-target-shooting-coorg/', '/coorg-with-family/'],
      sources: ['osm'],
    },
    {
      path: '/air-rifle-shooting-coorg/', cluster: 'adventures', parent: advParent, crumb: 'Air rifle shooting', short: `10 shots for ${rs('rifle')} in Coorg.`,
      title: `Air Rifle Shooting in Coorg: ${rs('rifle')} for 10 Shots | Hornbill`,
      description: `Air rifle target shooting near Kushalnagar, Coorg for ${rs('rifle')} per person (10 shots). Safe supervised lane, open 9 AM to 8 PM daily at Hornbill Adventure Coorg.`,
      h1: 'Air rifle shooting in Coorg', lead: `Ten shots at small targets with compressed air, supervised on a dedicated lane near Kushalnagar—just ${rs('rifle')} per person.`,
      wa: 'Hi Hornbill Adventure Coorg! We want to try air rifle shooting and archery.',
      endline: 'Ten shots. Half a breath. Squeeze',
      sections: `
${panel(two(`<h2>Range details & pricing</h2>${facts([['Price', t.cost('rifle')], ['Shots', '10 shots per person'], ['Type', 'Compressed-air pellet rifle at fixed targets'], ['Supervision', 'Staff briefing & range rules'], ['Pair with', `Archery (${rs('archery')}) & target paintball (${rs('target')})`]])}`,
  `<h3>Four quick accuracy tips</h3>${ticks(['Rest your elbows comfortably and keep shoulders relaxed.', 'Line up front and rear sights cleanly before touching the trigger.', 'Pause on half a breath—holding too long makes the barrel wobble.', 'Squeeze smoothly instead of jerking the trigger.'])}`))}
${parkCard('Run a mini shooting championship', [`Between ${links.rifle}, ${links.arch} and ${links.target}, three players can run a full accuracy showdown for ${each(['rifle', 'archery', 'target'])} each.`], 'Hi Hornbill Adventure Coorg! We want to try air rifle shooting and archery.', 'a-rifle')}`,
      faq: [
        ['How much is air rifle shooting in Coorg?', `${rs('rifle')} per person for 10 shots at Hornbill Adventure Coorg.`],
        ['Is air rifle shooting safe for beginners?', 'Yes. Guns stay pointed strictly downrange and staff supervise finger discipline and loading.'],
        ['Can we combine it with quad biking or paintball?', 'Yes—all six games are at the same park near Kushalnagar.'],
      ],
      next: ['/archery-coorg/', '/paintball-target-shooting-coorg/', '/adventure-park-in-coorg/', '/coorg-with-seniors-easy-guide/'],
      sources: ['osm'],
    },
    {
      path: '/paintball-target-shooting-coorg/', cluster: 'adventures', parent: advParent, crumb: 'Paintball target shooting', short: `20 paintballs for ${rs('target')}, no team needed.`,
      title: `Paintball Target Shooting in Coorg: ${rs('target')} | Hornbill`,
      description: `Want to fire a paintball marker without getting hit? Try paintball target shooting near Kushalnagar: ${rs('target')} for 20 paintballs. Great for solo travellers and kids.`,
      h1: 'Paintball target shooting in Coorg', lead: `All the fun of firing a paintball marker, none of the bruises. Twenty paintballs at static targets for ${rs('target')}—no teams required.`,
      wa: 'Hi Hornbill Adventure Coorg! We want to try paintball target shooting.',
      endline: 'Splash the board, not your friend',
      sections: `
${panel(two(`<h2>Target range vs team match</h2>${table(['Feature', 'Paintball Target', 'Paintball Match'], [
        ['Price', `${rs('target')} per person`, `${rs('paintball')} per person`],
        ['Paintballs', '20 paintballs', '60 paintballs'],
        ['Team needed?', 'No—play solo', 'Yes—two sides'],
        ['Chance of getting hit', 'None', 'Moderate (camo, vest & mask worn)'],
        ['Best for', 'Solo guests, families, nervous first-timers', 'Friends, college & office groups'],
      ], 'pairs')}`,
  `<h3>How to make 20 shots count</h3>${ticks(['Use the first two shots to gauge the marker arc.', 'Aim for the centre ring of each target plate.', 'Follow up with archery or air rifle right next door.'])}`))}
${parkCard('Easy entry for solo visitors', [`Coming alone or as a couple where one person doesn’t want bruises? Target shooting (${rs('target')}) takes 15 minutes and zero team coordination.`], 'Hi Hornbill Adventure Coorg! We want to try paintball target shooting.', 'a-target')}`,
      faq: [
        ['Can a solo traveller do paintball target shooting?', `Yes. It is priced per person at ${rs('target')} for 20 paintballs with no minimum team size.`],
        ['Is target shooting less messy than a paintball match?', 'Yes, because you stand behind a firing line shooting fixed targets rather than dodging incoming paint.'],
      ],
      next: ['/paintball-vs-target-shooting-coorg/', '/paintball-coorg/', '/air-rifle-shooting-coorg/', '/things-to-do-in-coorg-for-couples/'],
      sources: ['osm'],
    },
    {
      path: '/adventure-park-kushalnagar/', cluster: 'adventures', parent: advParent, crumb: 'Adventure park Kushalnagar', short: 'Pay-per-game park vs nearby options honestly compared.',
      title: 'Adventure Park in Kushalnagar: Prices, Games & Comparison',
      description: `Compare adventure parks around Kushalnagar, Coorg. Hornbill Adventure Coorg offers pay-per-game quad biking (${rs('quad')}), mud kart (${rs('kart')}), paintball (${rs('paintball')}) & archery (${rs('archery')}).`,
      h1: 'Adventure parks in Kushalnagar', lead: `Pick the games you actually want instead of paying a bundled gate ticket. Here is what sits around Kushalnagar and how Hornbill compares honestly.`,
      wa: 'Hi Hornbill Adventure Coorg! We are comparing adventure parks in Kushalnagar. What is open today?',
      endline: 'Pay only for the rides you pick',
      sections: `
${panel(`${head('Options around Kushalnagar', 'Check what each venue actually runs before you drive out.')}${table(['Venue / Area', 'Location', 'What it focuses on', 'Good to know'], [
        ['<a href="/">Hornbill Adventure Coorg</a>', `Balgodu (${DIST.park.kushalnagar} km from town, ${DIST.park.dubare} km from Dubare)`, 'Quad biking, mud kart, paintball, target, archery, air rifle', `Pay per game (${rs('archery')}–${rs('quad')}), open 9 AM–8 PM`],
        ['Coorg Adventure Park', 'BM Road, near Nisargadhama', 'Rides & family park activities', 'Separate venue near Nisargadhama; confirm hours/packages directly'],
        ['Nanjarayapatna river operators', 'Near Dubare jetty', 'Still-water/seasonal river rafting', 'Water-level dependent; Hornbill does not run rafting'],
        ['The Quarry Adventures (Madikeri)', `~${DIST.kushalnagar.madikeri} km away`, 'Zip line & high-ropes', 'Best for zip lines (₹999–₹1,199); book ahead'],
      ], 'wide')}`)}
${panel(`${head('Hornbill price list')}${gameBoard()}<p class="fine">Honest note: Hornbill has no zip line, no rope course and no river rafting. What we run are six well-maintained ground, mud and target sports.</p>`)}`,
      faq: [
        ['Which adventure park is closest to Dubare Elephant Camp?', `Hornbill Adventure Coorg is ${DIST.park.dubare} km before the Dubare jetty on SH 91.`],
        ['Is there an entry fee at Hornbill Adventure Coorg?', 'No separate gate ticket on the price list—you pay only for the games you play.'],
        ['Do any parks in Kushalnagar stay open past 6 PM?', 'Hornbill Adventure Coorg stays open until 8 PM every day. Message first if arriving after sunset.'],
      ],
      next: ['/adventure-park-in-coorg/', '/adventure-park-near-dubare/', '/adventure-activities-in-coorg/', '/evening-things-to-do-in-kushalnagar/'],
      sources: ['quarry', 'osm'],
    },
    {
      path: '/adventure-park-near-dubare/', cluster: 'adventures', parent: advParent, crumb: 'Adventure park near Dubare', short: `${DIST.park.dubare} km away, no gate ticket.`,
      title: 'Adventure Park near Dubare Elephant Camp | Hornbill Coorg',
      description: `The closest adventure park to Dubare Elephant Camp is Hornbill Adventure Coorg (${DIST.park.dubare} km away). Quads, mud karts, paintball, archery & air rifle from ${rs('archery')}.`,
      h1: 'Adventure park near Dubare Elephant Camp', lead: `${DIST.park.dubare} km from the Dubare jetty, open 9 AM to 8 PM all seven days—including Tuesdays when the elephant camp usually rests.`,
      wa: 'Hi Hornbill Adventure Coorg! We are near Dubare and would like to visit the adventure park.',
      endline: 'Five km from Dubare. Six games waiting',
      sections: `
${panel(two(`<h2>Why it fits your Dubare day</h2>${ticks(['Same road (SH 91)—zero detour between Dubare and Kushalnagar.', 'Pay per game: start with ₹150 archery or go all in with quads and paintball.', 'Open until 8 PM so you can even play after the 4–5:30 PM evening elephant batch.', 'Free parking and wheelchair accessible entrance/seating (restroom is not accessible).'])}`,
  `<h2>Quick price snapshot</h2>${gameBoard(['quad', 'kart', 'paintball', 'archery'])}`))}
${parkCard('Fill a Tuesday or rainy afternoon', [`When Dubare is closed on its weekly rest day or water runs too high for boats, call or WhatsApp us first to check which outdoor tracks are open.`], 'Hi Hornbill Adventure Coorg! We are near Dubare and would like to visit the adventure park.', 'a-kart')}`,
      faq: [
        ['How far is Hornbill Adventure Coorg from Dubare?', `${DIST.park.dubare} km by road back toward Kushalnagar.`],
        ['Does Hornbill offer river rafting?', 'No. Private operators near the Dubare jetty handle rafting when river levels allow.'],
        ['How much time should we keep at the park?', 'Allow 1 hour for 1–2 games, or 2–3 hours for groups playing quads, karts and paintball.'],
      ],
      next: ['/dubare-elephant-camp-timings/', '/places-to-visit-near-dubare-elephant-camp/', '/paintball-near-dubare/', '/quad-biking-near-dubare/'],
      sources: ['dh', 'osm'],
    },
    {
      path: '/corporate-team-outing-coorg/', cluster: 'adventures', parent: advParent, crumb: 'Corporate team outing', short: 'Round-robin plan for IT & office offsites.',
      title: 'Corporate Team Outing in Coorg: Offsite Games & Packages',
      description: `Plan a corporate or IT team outing near Kushalnagar, Coorg. Rotate teams across paintball (${rs('paintball')}), quads (${rs('quad')}), mud karts (${rs('kart')}), archery & air rifle.`,
      h1: 'Corporate team outing in Coorg', lead: `Keep 15 to 60+ colleagues moving at once instead of waiting in a single queue. Kushalnagar is the flat, accessible side of Coorg—ideal for bus offsites from Bengaluru or Mysuru.`,
      wa: 'Hi Hornbill Adventure Coorg! We are planning a corporate team outing.\nCompany/Team:\nHeadcount:\nDate:\nGames:\nPlease share a quote and slot plan.',
      endline: 'Zero awkward icebreakers. Just mud and paint',
      sections: `
${panel(`${head('Sample 3-hour offsite rotation', 'Works best with 3 mixed teams rotating every 45–60 minutes.')}${table(['Slot', 'Team A', 'Team B', 'Team C'], [
        ['Hour 1', 'Paintball tournament', 'Guided quad biking', 'Archery + air rifle shootout'],
        ['Hour 2', 'Mud kart pairs relay', 'Paintball tournament', 'Guided quad biking'],
        ['Hour 3', 'Archery + air rifle final', 'Mud kart pairs relay', 'Paintball tournament'],
      ], 'wide')}`)}
${panel(two(`<h2>Typical budget per employee</h2>${facts([['Light / no-mud pack', `Archery + air rifle + target = ${each(['archery', 'rifle', 'target'])}`], ['Balanced offsite pack', `Quad + mud kart + archery = ${each(['quad', 'kart', 'archery'])}`], ['Full adrenaline pack', `Paintball + quad + mud kart = ${each(['paintball', 'quad', 'kart'])}`], ['All 6 games', `${each(['quad', 'kart', 'paintball', 'target', 'archery', 'rifle'])} per person (pairs)`]])}<p class="fine">Send final numbers on WhatsApp to ask about group pricing and billing/invoice needs.</p>`,
  `<h3>Why HR & leads pick Kushalnagar</h3>${ticks(['Shorter bus drive from Bengaluru (~225 km) vs Madikeri ghats.', 'No motion sickness from steep hairpins on day one.', 'Close to major resorts in Guddehosur, Siddapura & Dubare belt.', 'Open till 8 PM so teams can play after morning check-in or lunch.'])}`))}
${parkCard('Send your team size & date', [`Share headcount, bus arrival window, and whether you need a GST/office receipt. We will map out slots so nobody stands idle.`], 'Hi Hornbill Adventure Coorg! We are planning a corporate team outing.\nHeadcount:\nDate:\nPlease share a plan.', 'a-paintball')}`,
      faq: [
        ['Can you handle a corporate group of 30–50 people?', 'Yes—send the date and headcount early on WhatsApp so quads, paintball field and staff are scheduled around your bus arrival.'],
        ['What if some employees prefer not to get muddy or play paintball?', 'Archery, air rifle shooting and paintball target let non-combat players compete cleanly on the same visit.'],
        ['Can we get a bill for office reimbursement?', 'Mention that you need an office bill when messaging on WhatsApp so the team confirms what format they can issue.'],
      ],
      next: ['/team-outing-coorg/', '/adventure-park-in-coorg/', '/bangalore-to-coorg-2-day-itinerary/', '/coorg-trip-cost-from-bangalore/'],
      sources: ['osm'],
    },
    {
      path: '/college-trip-coorg-activities/', cluster: 'adventures', parent: advParent, crumb: 'College trip activities', short: 'Student-friendly budgets & group splits.',
      title: 'College Trip Activities in Coorg: Budget Games from ' + rs('archery'),
      description: `Planning a college IV or friends trip to Coorg? Play archery (${rs('archery')}), air rifle (${rs('rifle')}), mud kart (${rs('kart')} for 2), paintball & quads near Kushalnagar.`,
      h1: 'College trip activities in Coorg', lead: `Clear prices with no surprise gate tickets. Mix ₹150 shooting rounds with mud karts and paintball matches to match every student’s budget.`,
      wa: 'Hi Hornbill Adventure Coorg! We are a college group planning a visit.\nStudents:\nDate:\nGames:',
      endline: 'Split the kart. Settle the bragging rights',
      sections: `
${panel(`${head('Pick your budget tier', 'Worked out per student when pairing up for the two-seater mud kart.')}${table(['Budget tier', 'Games included', 'Cost per student', 'Total for 20 students'], [
        ['Under ₹350', 'Archery + Air rifle', each(['archery', 'rifle']), total(['archery', 'rifle'], 20)],
        ['₹500 exact', 'Paintball OR Quad bike', rs('paintball'), total(['paintball'], 20)],
        ['₹800 value pack', 'Paintball + Mud kart (shared)', each(['paintball', 'kart']), total(['paintball', 'kart'], 20)],
        ['₹1,300 all-in', 'Quad + Paintball + Mud kart', each(['quad', 'paintball', 'kart']), total(['quad', 'paintball', 'kart'], 20)],
      ], 'wide')}`)}
${panel(two(`<h2>How big college batches fit in</h2>${ticks(['Book slots in advance for batches over 15 students.', 'Bring UPI ready—fast split payments keep queues moving.', 'Carry extra clothes and slippers for after mud games.', 'Combine with free Golden Temple entry + Chiklihole sunset for a cheap full day.'])}`,
  `<h3>A budget-friendly Kushalnagar loop</h3><p>Morning free visit to ${links.golden} → Tibetan momos lunch → afternoon games at Hornbill → sunset at free ${links.chikli}. Total sightseeing gate fees outside the park: ₹0.</p>`))}`,
      faq: [
        ['What is the cheapest game for students?', `Archery (${rs('archery')}, 8 arrows) and air rifle shooting (${rs('rifle')}, 10 shots).`],
        ['How should we reach the park from Kushalnagar KSRTC bus stand?', `It is ${DIST.park.kushalnagar} km away. Book pre-arranged cabs or tempo travellers for college batches.`],
      ],
      next: ['/things-to-do-in-coorg-with-friends/', '/coorg-budget-trip-under-5000/', '/team-outing-coorg/', '/kushalnagar-tourist-places/'],
      sources: ['osm'],
    },
    {
      path: '/things-to-do-in-coorg-for-couples/', cluster: 'adventures', parent: advParent, crumb: 'Coorg for couples', short: 'Two-seater mud karts, archery duels & quiet sunsets.',
      title: 'Things to Do in Coorg for Couples: Fun, Calm & Sunset Ideas',
      description: `Beyond cafes and viewpoints: try a two-seater mud kart (${rs('kart')} for two), archery duel (${rs('archery')}), Chiklihole sunset and Golden Temple around Kushalnagar.`,
      h1: 'Things to do in Coorg for couples', lead: `Mix slow coffee-estate mornings with one playful afternoon—our mud kart is literally built for two.`,
      wa: 'Hi Hornbill Adventure Coorg! We are a couple visiting Coorg and would like to book mud kart, quad bikes and archery.',
      endline: 'Loser buys the Coorg filter coffee',
      sections: `
${panel(`${head('A relaxed couple’s day around Kushalnagar')}${day([
        ['9:30 AM', 'Nisargadhama or Dubare', `Walk the shady bamboo island (${links.nisarga}) before crowds build, or catch the morning ${links.dubare} session.`],
        ['12:30 PM', 'Slow lunch in Bylakuppe', `Momos, thukpa and peaceful courtyards at the ${links.golden}. Entry is free.`],
        ['3:00 PM', 'Hornbill Adventure Coorg', `Share a two-seater ${links.kart} (${rs('kart')} for both), run a best-of-eight ${links.arch} duel, and finish on the ${links.quad} track.`],
        ['5:15 PM', 'Sunset at Chiklihole', `Quiet curved dam wall ${DIST.park.chiklihole} km away with zero crowds and golden light.`],
      ])}`)}
${panel(two(`<h2>What two people pay at the park</h2>${facts([['Mud kart (both together)', rs('kart')], ['Archery for 2', total(['archery'], 2)], ['Air rifle for 2', total(['rifle'], 2)], ['Quad biking for 2', total(['quad'], 2)], ['Whole date combo', total(['kart', 'archery', 'quad'], 2)]])}`,
  `<h3>Prefer zero mud?</h3><p>Stick to ${links.arch}, ${links.rifle} and ${links.target} (${total(['archery', 'rifle', 'target'], 2)} for two), then drive straight to dinner without needing a shower stop.</p>`))}`,
      faq: [
        ['Is there a couple-friendly ride at Hornbill?', `Yes—the mud kart is priced at ${rs('kart')} for two people together.`],
        ['Is there a paintball option without shooting each other?', `Yes, paintball target (${rs('target')} per person) lets both of you compete on score instead.`],
      ],
      next: ['/coorg-honeymoon-itinerary-3-days/', '/mud-kart-coorg/', '/chiklihole-reservoir/', '/kushalnagar-vs-madikeri-where-to-stay/'],
      sources: ['osm'],
    },
    {
      path: '/outdoor-games-in-coorg/', cluster: 'adventures', parent: advParent, crumb: 'Outdoor games in Coorg', short: 'Six ground, mud & target games in one park.',
      title: 'Outdoor Games in Coorg: 6 Activities at One Park | Hornbill',
      description: `Compare 6 outdoor games near Kushalnagar, Coorg: quad biking, mud kart, paintball, paintball target, archery and air rifle shooting. Prices from ${rs('archery')}.`,
      h1: 'Outdoor games in Coorg', lead: `Six different ways to burn an afternoon outdoors—split between dusty mud adrenaline and calm target precision.`,
      wa: 'Hi Hornbill Adventure Coorg! We want to play multiple outdoor games. What time works best?',
      endline: 'Pick loud, muddy, fast—or steady',
      sections: `
${panel(`${head('All six games side by side')}${gameBoard()}`)}
${panel(two(`<h2>How they handle Coorg weather</h2>${ticks(['<strong>Dry months (Nov–May):</strong> Fast, dusty mud tracks. Sunglasses help on quads.', '<strong>Light rain:</strong> Tracks get softer and more fun; target games run carefully.', '<strong>Heavy monsoon downpour:</strong> Rides may pause for safety—always WhatsApp on the morning you plan to drive.'])}`,
  `<h3>Time needed</h3><p>Plan 45–60 minutes for 1–2 games, and 2–3 hours to enjoy all six comfortably with a group of 4 to 10.</p>`))}`,
      faq: [
        ['Are outdoor games open every day in Coorg?', 'Hornbill Adventure Coorg is open daily from 9 AM to 8 PM. Heavy rain can pause outdoor tracks temporarily.'],
        ['Do we need to book ahead?', FAQ.book[1]],
      ],
      next: ['/adventure-park-in-coorg/', '/team-outing-coorg/', '/coorg-in-june/', '/coorg-in-july/'],
      sources: ['osm'],
    },
    {
      path: '/evening-things-to-do-in-kushalnagar/', cluster: 'adventures', parent: advParent, crumb: 'Evening Kushalnagar', short: 'What is still open after 5 PM near Kushalnagar.',
      title: 'Evening Things to Do in Kushalnagar (Open After 5 PM)',
      description: 'Most Coorg sights close at 5–6 PM. See what stays open in the evening near Kushalnagar: Hornbill Adventure Coorg (till 8 PM), Harangi sunset, Chiklihole & food.',
      h1: 'Evening things to do in Kushalnagar', lead: `Nisargadhama shuts around 5 PM and Golden Temple around 6 PM—here is what still works after late afternoon.`,
      wa: 'Hi Hornbill Adventure Coorg! We want to come in the evening after 5 PM. Are you open today?',
      endline: 'The day does not end at 5 PM',
      sections: `
${panel(`${head('Closing times around Kushalnagar')}${table(['Place', 'Usual evening window', 'Best strategy'], [
        ['<a href="/nisargadhama-coorg/">Nisargadhama</a>', 'Closes ~5:00 PM', 'Enter before 4:00 PM'],
        ['<a href="/chiklihole-reservoir/">Chiklihole Reservoir</a>', 'Daylight only (leave before dark)', 'Best 5:00–5:45 PM'],
        ['<a href="/dubare-elephant-camp-timings/">Dubare Elephant Camp</a>', 'Evening batch 4:00–5:30 PM', 'Be at counter by 3:45 PM (not Tue)'],
        ['<a href="/harangi-dam-elephant-camp/">Harangi Backwater</a>', 'Sunset point till dusk', 'Start back before road gets dark'],
        ['<a href="/golden-temple-coorg/">Golden Temple</a>', 'Safe till 5:30–6:00 PM', 'Reach by 5:00 PM'],
        ['<a href="/">Hornbill Adventure Coorg</a>', 'Open until 8:00 PM', 'Message ahead for evening slots'],
      ], 'wide')}`)}
${parkCard('Coming after sunset?', [`Because we stay open until 8 PM every day, late arrivals from Bengaluru or Mysuru can still squeeze in games after checking in. Drop a WhatsApp first so the team keeps lights and slots ready.`], 'Hi Hornbill Adventure Coorg! We want to come in the evening after 5 PM. Are you open today?', 'a-archery')}`,
      faq: [
        ['What is open in Kushalnagar after 6 PM?', `Hornbill Adventure Coorg stays open until 8 PM daily, plus restaurants and spice shops along BM Road in Kushalnagar town.`],
        ['Is it safe to drive to Dubare/Chiklihole after dark?', 'Avoid unlit forest roads like Chiklihole after sunset. On the main Balgodu/Dubare road, drive cautiously and watch for wildlife and sharp turns.'],
      ],
      next: ['/kushalnagar-tourist-places/', '/best-places-to-eat-in-kushalnagar/', '/adventure-park-kushalnagar/', '/dubare-elephant-camp-timings/'],
      sources: ['osm', 'golden', 'cnbc'],
    },

    /* -------- Cluster 2: Comparisons & Honest Decision Guides -------- */
    {
      path: '/quad-biking-vs-mud-karting-coorg/', cluster: 'adventures', parent: advParent, crumb: 'Quad vs Mud Kart', short: 'Handlebars vs steering wheel, solo vs pair.',
      title: 'Quad Biking vs Mud Karting in Coorg: Which Should You Pick?',
      description: `Compare quad biking (${rs('quad')} solo, 1.3 km) vs mud karting (${rs('kart')} for 2, 3 laps) at Hornbill Adventure Coorg. Experience, mud level, speed & value.`,
      h1: 'Quad biking vs mud karting in Coorg', lead: `Pick quad biking for a solo 1.3 km coffee-side trail. Pick the mud kart to share a three-lap slide with a friend or partner.`,
      wa: 'Hi Hornbill Adventure Coorg! We want to try both quad biking and mud karting. What slot is free?',
      endline: 'Why choose? Run both in an hour',
      sections: `
${panel(`${head('Side by side')}${table(['Feature', 'Quad Biking (ATV)', 'Mud Kart'], [
        ['Price', `${rs('quad')} per person`, `${rs('kart')} for 2 people`],
        ['Effective cost per head', rs('quad'), `₹${Math.round(t.price('kart').price / 2)}`],
        ['Distance / duration', '1.3 km trail (not timed)', '3 laps of the mud circuit'],
        ['Controls', 'Handlebars & thumb throttle', 'Steering wheel & pedals'],
        ['Guide alongside?', 'Yes, on every ride', 'Staff briefing & track supervision'],
        ['Best for', 'Solo thrill, first-time ATV riders', 'Couples, friends racing in pairs, families'],
      ], 'pairs')}`)}
${parkCard('Play both for less than ₹1,000 each', [`In pairs, doing BOTH the guided ${links.quad} and 3 laps in the ${links.kart} costs ${each(['quad', 'kart'])} per person.`], 'Hi Hornbill Adventure Coorg! We want to try both quad biking and mud karting.', 'a-quad')}`,
      faq: [
        ['Which is easier for beginners, quad bike or mud kart?', 'The mud kart feels immediately familiar like a car, while the quad bike is easy once the guide shows you the throttle and brake.'],
        ['Which gets you muddier?', 'Both splash mud after rain; the lower seat of the mud kart tends to catch slightly more sideways spray.'],
      ],
      next: ['/quad-biking-coorg/', '/mud-kart-coorg/', '/adventure-park-in-coorg/', '/things-to-do-in-coorg-for-couples/'],
      sources: ['osm'],
    },
    {
      path: '/paintball-vs-target-shooting-coorg/', cluster: 'adventures', parent: advParent, crumb: 'Paintball vs Target', short: '60-ball team match vs 20-ball zero-bruise lane.',
      title: 'Paintball Match vs Target Shooting in Coorg: Which Fits You?',
      description: `Compare team paintball (${rs('paintball')}, 60 balls) vs paintball target shooting (${rs('target')}, 20 balls) in Coorg. Teams, pain level, safety gear & best fit.`,
      h1: 'Paintball match vs target shooting', lead: `Love adrenaline and flanking friends? Pick the match. Just want to fire a marker cleanly with zero hits? Pick target shooting.`,
      wa: 'Hi Hornbill Adventure Coorg! We want to book paintball. Can part of our group do target shooting?',
      endline: 'Mixed group? Do both at once',
      sections: `
${panel(`${head('Head to head')}${table(['', 'Paintball Match', 'Paintball Target'], [
        ['Cost', `${rs('paintball')} / person`, `${rs('target')} / person`],
        ['Balls', '60 paintballs', '20 paintballs'],
        ['Minimum players', '2 (better with 6+)', '1 (solo okay)'],
        ['Gear', 'Camo suit, vest & mask', 'Marker & lane briefing'],
        ['Pain / hits', 'Quick flick feeling through suit', 'Zero—nobody shoots back'],
        ['Time', '25–45 min depending on group', '10–15 min'],
      ], 'pairs')}`)}`,
      faq: [
        ['Can a big group split between match and target?', 'Yes—players who want a match take the netted field while cautious friends or seniors shoot targets cleanly.'],
        ['Do paintball stains come off?', 'Paintball paint is water-soluble, though older casual clothes are still smart to wear.'],
      ],
      next: ['/paintball-coorg/', '/paintball-target-shooting-coorg/', '/air-rifle-shooting-coorg/', '/team-outing-coorg/'],
      sources: ['osm'],
    },
    {
      path: '/coorg-river-rafting-guide/', cluster: 'adventures', parent: advParent, crumb: 'Coorg river rafting', short: 'Dubare vs Barapole rafting seasons & prices.',
      title: 'Coorg River Rafting Guide: Dubare & Barapole Seasons, Prices',
      description: 'Honest guide to river rafting in Coorg: Dubare/Nanjarayapatna calm & seasonal stretches vs Barapole white-water rapids. Prices, age rules & when water runs dry.',
      h1: 'River rafting in Coorg: honest guide', lead: `Hornbill Adventure Coorg does not run rafting—so here is the plain truth on Dubare and Barapole rafting before you plan around water levels.`,
      wa: 'Hi Hornbill Adventure Coorg! We are checking rafting near Dubare and want to add quads/paintball if water is low.',
      endline: 'If the river is low, hit the mud track',
      sections: `
${panel(`${head('Two rivers in Coorg')}${table(['River / Spot', 'Area', 'Type', 'Typical season', 'Indicative fee'], [
        ['Kaveri (Dubare / Nanjarayapatna)', `~${DIST.park.dubare} km from Hornbill`, 'Calm to mild Grade I–II', 'Jul–Sep (higher flow); still-water floats till Dec/Jan', '₹300 (short still-water) to ₹1,000–₹1,500'],
        ['Upper Barapole', 'South Coorg (~76 km from Kushalnagar)', 'Grade II–IV white-water rapids', 'Peak monsoon: Jun–Sep', 'Ask licensed operator; book ahead'],
      ], 'wide')}`)}
${panel(two(`<h2>Check water before promising rafting</h2><p>In dry summers—like March 2025—the Kaveri at Dubare can drop to shallow pools and rafting pauses completely. Conversely, extreme monsoon floods can shut boats for safety.</p>`,
  `<h3>Smart backup plan on the same road</h3><p>If rafting is paused when you reach Dubare, drive ${DIST.park.dubare} km back up SH 91 to Hornbill Adventure Coorg for ${links.quad}, ${links.kart} and ${links.paint}—running year-round except during heavy storms.</p>`))}`,
      faq: [
        ['Does Hornbill Adventure Coorg offer river rafting?', 'No. Private operators near Dubare jetty run Kaveri rafting, and South Coorg operators run Barapole white-water rafting.'],
        ['When is the best month for rafting in Coorg?', 'July to September gives the strongest rapids on Barapole and reliable flow on the Kaveri.'],
        ['What is the minimum age for rafting?', 'Operators commonly restrict white-water rafting to ages 14+; confirm with your operator directly.'],
      ],
      next: ['/barapole-vs-dubare-rafting/', '/dubare-elephant-camp-timings/', '/adventure-activities-in-coorg/', '/adventure-park-near-dubare/'],
      sources: ['dh', 'osm'],
    },
    {
      path: '/barapole-vs-dubare-rafting/', cluster: 'adventures', parent: advParent, crumb: 'Barapole vs Dubare rafting', short: 'Rapids, drive time & who each river suits.',
      title: 'Barapole vs Dubare Rafting in Coorg: Rapids, Season & Cost',
      description: 'Compare Barapole white-water rafting (South Coorg) vs Dubare Kaveri rafting (Kushalnagar): rapid grades, best months, distance, age rules & safety.',
      h1: 'Barapole vs Dubare river rafting', lead: `Barapole is serious monsoon white-water in South Coorg. Dubare is gentler, family-friendly and right beside Kushalnagar.`,
      wa: 'Hi Hornbill Adventure Coorg! We are near Dubare for the day and want to book park games.',
      sections: `
${panel(`${head('Comparison table')}${table(['Feature', 'Barapole (South Coorg)', 'Dubare (Kushalnagar)'], [
        ['Distance from Kushalnagar', `~${DIST.kushalnagar.barapole} km`, `${DIST.kushalnagar.dubare} km`],
        ['Rapid grade', 'Class II to IV (thrill)', 'Still water to mild I–II'],
        ['Best months', 'June to September', 'July–Dec (water dependent)'],
        ['Suitability', 'Strong thrill-seekers, 14+', 'Families & beginners'],
        ['Easy to pair with', 'Iruppu Falls, Nagarahole', 'Dubare elephants, Hornbill park, Golden Temple'],
      ], 'pairs')}`)}`,
      faq: [
        ['Which rafting in Coorg is better for beginners?', 'Dubare on the Kaveri is much gentler; Barapole is stronger white-water suited to adults comfortable with big splashes.'],
        ['Can we do both Dubare rafting and Hornbill on the same day?', `Yes—they are only ${DIST.park.dubare} km apart on SH 91.`],
      ],
      next: ['/coorg-river-rafting-guide/', '/iruppu-falls-coorg/', '/dubare-elephant-camp-timings/', '/south-coorg-tourist-places/'],
      sources: ['osm'],
    },
    {
      path: '/kushalnagar-vs-madikeri-where-to-stay/', cluster: 'places', parent: ['Places', '/coorg-places/'], crumb: 'Kushalnagar vs Madikeri', short: 'Flat river towns vs misty hill viewpoints.',
      title: 'Kushalnagar vs Madikeri: Where Should You Stay in Coorg?',
      description: 'Compare staying in Kushalnagar vs Madikeri in Coorg: drive time from Bengaluru, flat roads vs ghats, attractions nearby, room budgets, kids & adventure access.',
      h1: 'Kushalnagar vs Madikeri: where to stay', lead: `Kushalnagar is closer to Bengaluru with flatter roads, elephants and adventure games. Madikeri is cooler, hillier and best for waterfalls and misty sunsets.`,
      wa: 'Hi Hornbill Adventure Coorg! We are deciding between staying in Kushalnagar and Madikeri and plan to visit your park.',
      sections: `
${panel(`${head('Side-by-side comparison')}${table(['Factor', 'Kushalnagar', 'Madikeri'], [
        ['Drive from Bengaluru', `~${DIST.kushalnagar.bengaluru} km (~5 hrs)`, `~${DIST.kushalnagar.bengaluru + 30} km (~6 hrs, ghat finish)`],
        ['Road terrain', 'Mostly flat & easy', 'Winding hill roads'],
        ['Top nearby stops', 'Dubare, Nisargadhama, Golden Temple, Harangi, Hornbill park', 'Abbey Falls, Raja’s Seat, Fort, Mandalpatti, Talakaveri'],
        ['Weather', 'Slightly warmer & drier', 'Cooler, mistier & wetter in monsoon'],
        ['Best for', '1-day trips, families with kids/seniors, groups', '2–3 day stays, couples, photographers, hill lovers'],
      ], 'pairs')}`)}
${panel(two(`<h2>Split stay for 2–3 nights?</h2><p>Stay night one near Kushalnagar so you step off the highway into ${links.golden}, ${links.dubare} and Hornbill without hill fatigue. Drive ${DIST.kushalnagar.madikeri} km up to Madikeri fresh the next morning.</p>`,
  `<h3>Stay budget note</h3><p>Midweek rooms around Kushalnagar often run lower than central Madikeri on peak weekends, and driving between sights within 15 km cuts local taxi spend.</p>`))}`,
      faq: [
        ['Which is better for families with kids, Kushalnagar or Madikeri?', 'Kushalnagar—flat short drives to deer, elephants, Golden Temple and park games prevent car sickness.'],
        ['How far apart are Kushalnagar and Madikeri?', `About ${DIST.kushalnagar.madikeri} km (45–60 minutes by road on NH 275).`],
      ],
      next: ['/kushalnagar-tourist-places/', '/madikeri-tourist-places/', '/coorg-with-family/', '/coorg-3-day-itinerary/'],
      sources: ['travelsa', 'osm'],
    },
    {
      path: '/dubare-vs-nisargadhama/', cluster: 'places', parent: ['Places', '/coorg-places/'], crumb: 'Dubare vs Nisargadhama', short: 'Boat & elephants vs bamboo island & deer.',
      title: 'Dubare vs Nisargadhama: Which Coorg River Spot to Visit?',
      description: 'Compare Dubare Elephant Camp and Kaveri Nisargadhama: timings, entry fees (2026), Tuesday closures, walking effort, kids & how far Hornbill Adventure Coorg is.',
      h1: 'Dubare vs Nisargadhama', lead: `Both sit on the Kaveri near Kushalnagar. Dubare is about elephants on a strict schedule; Nisargadhama is a shady all-day bamboo island.`,
      wa: 'Hi Hornbill Adventure Coorg! We are visiting Nisargadhama and Dubare. Can we fit games in between?',
      sections: `
${panel(`${head('Quick comparison (2026)')}${table(['', 'Dubare Elephant Camp', 'Kaveri Nisargadhama'], [
        ['Timings', '9:30–11:30 AM & 4–5:30 PM', 'About 9:00 AM–5:00 PM'],
        ['Typical entry fee', '₹200 weekday / ₹230 holiday (boat incl.)', '₹60 weekday / ₹80 weekend (+ bird park)'],
        ['Weekly rest day', 'Usually Tuesday', 'Open all days (confirm in high water)'],
        ['Main draw', 'Boat ride & viewing elephants (10m barrier)', 'Hanging bridge, bamboo shade, deer & bird park'],
        ['From Hornbill park', `${DIST.park.dubare} km`, `${DIST.park.nisargadhama} km`],
      ], 'pairs')}`)}`,
      faq: [
        ['Can we visit both Dubare and Nisargadhama in one day?', `Yes—they are ${DIST.kushalnagar.dubare - 3} km apart by road via Guddehosur. Do Dubare at 9:30 AM and Nisargadhama after 12 PM or 3 PM.`],
        ['Which is better on a Tuesday?', 'Nisargadhama, because Dubare usually closes for its weekly rest day on Tuesday.'],
      ],
      next: ['/dubare-elephant-camp-timings/', '/nisargadhama-coorg/', '/dubare-or-harangi-elephant-camp/', '/things-to-do-near-nisargadhama/'],
      sources: ['dh', 'travelsa', 'osm'],
    },
    {
      path: '/coorg-vs-chikmagalur/', cluster: 'itineraries', parent: ['Itineraries', '/coorg-itineraries/'], crumb: 'Coorg vs Chikmagalur', short: 'Coffee hills, drive time & activities compared.',
      title: 'Coorg vs Chikmagalur: Which Weekend Trip from Bangalore?',
      description: 'Compare Coorg and Chikmagalur from Bengaluru: road distance, monsoon rain, family spots, peak treks, adventure parks & realistic 2-day budgets.',
      h1: 'Coorg vs Chikmagalur from Bengaluru', lead: `Both give you coffee estates and Western Ghats mist. Pick Coorg for variety—elephants, Tibetan monasteries, river islands and adventure parks in one loop.`,
      sections: `
${panel(`${head('Honest comparison')}${table(['Factor', 'Coorg (Kushalnagar + Madikeri)', 'Chikmagalur'], [
        ['Distance from Bengaluru', '~223 km to Kushalnagar / ~255 km to Madikeri', '~245 km'],
        ['Highlight sights', 'Golden Temple, Dubare, Abbey Falls, Mandalpatti', 'Mullayanagiri, Baba Budangiri, Hebbe Falls'],
        ['Family & kid options', 'Very strong (Nisargadhama, deer, elephants, archery)', 'Moderate (mostly viewpoints & estate stays)'],
        ['Highway route', 'Bengaluru–Mysuru Expressway (NH 275)', 'NH 75 via Hassan'],
        ['Best for', 'Families, groups, first-timers wanting variety', 'Peak drives, quiet estate retreats, trekkers'],
      ], 'pairs')}`)}`,
      faq: [
        ['Which is closer to Bengaluru, Coorg or Chikmagalur?', 'Kushalnagar (the gateway to Coorg) is slightly closer (~223 km via the Mysuru expressway) than Chikmagalur (~245 km).'],
        ['Which has more things to do with kids?', 'Coorg offers more varied daytime stops—deer park, hanging bridge, Golden Temple, elephant viewing and ground adventure games.'],
      ],
      next: ['/bangalore-to-coorg-2-day-itinerary/', '/coorg-trip-cost-from-bangalore/', '/coorg-vs-wayanad/', '/coorg-vs-sakleshpur/'],
      sources: ['travelsa', 'osm'],
    },
    {
      path: '/coorg-vs-wayanad/', cluster: 'itineraries', parent: ['Itineraries', '/coorg-itineraries/'], crumb: 'Coorg vs Wayanad', short: 'Karnataka vs Kerala Western Ghats getaway.',
      title: 'Coorg vs Wayanad: Drive Time, Weather & Best Trip Pick',
      description: 'Compare Coorg (Karnataka) and Wayanad (Kerala) for a 2–3 day road trip: distances from Bengaluru & Mysuru, wildlife, crowds, rules & family suitability.',
      h1: 'Coorg vs Wayanad: which to pick?', lead: `Coorg is closer to Bengaluru and blends Tibetan culture, Kodava food and adventure parks. Wayanad sits ~118 km further south-west across the Kerala border.`,
      sections: `
${panel(`${head('Comparison table')}${table(['', 'Coorg (Kodagu)', 'Wayanad (Kerala)'], [
        ['From Bengaluru', '~223–255 km', '~280–300 km (night forest closures on Bandipur/Nagarahole)'],
        ['From Mysuru', '~89 km to Kushalnagar', '~120–140 km'],
        ['Border note', 'Inside Karnataka (single state)', 'Kerala entry; check forest night gate hours'],
        ['Adventure & sights', 'Quads, mud karts, paintball, Dubare, Golden Temple, Abbey Falls', 'Edakkal Caves, Chembra, Banasura Dam, zip lines'],
      ], 'pairs')}`)}`,
      faq: [
        ['Can we combine Coorg and Wayanad in one trip?', 'Yes—with 4 to 5 days, Kushalnagar → Madikeri → South Coorg (Nagarahole/Iruppu) → Wayanad makes a scenic loop.'],
      ],
      next: ['/coorg-4-day-itinerary/', '/south-coorg-tourist-places/', '/places-to-visit-near-coorg-within-100-km/', '/coorg-vs-ooty/'],
      sources: ['osm'],
    },
    {
      path: '/coorg-vs-sakleshpur/', cluster: 'itineraries', parent: ['Itineraries', '/coorg-itineraries/'], crumb: 'Coorg vs Sakleshpur', short: 'Classic all-rounder vs quiet railway treks.',
      title: 'Coorg vs Sakleshpur: Best Weekend from Bengaluru?',
      description: 'Compare Coorg and Sakleshpur: driving times, sightseeing variety, homestay style, monsoon safety & which suits families vs trekking groups.',
      h1: 'Coorg vs Sakleshpur', lead: `Sakleshpur (~220 km) is quieter with estate homestays and railway-bridge views; Coorg (~223 km to Kushalnagar) packs far more structured attractions.`,
      sections: `
${panel(`${head('Side by side')}${table(['Factor', 'Coorg', 'Sakleshpur'], [
        ['Distance from Bengaluru', '~223 km (Kushalnagar)', '~220 km (NH 75)'],
        ['Sightseeing density', 'High—15+ major sights across north, east & south', 'Lower—Manjarabad Fort, Bisle, railway trail'],
        ['Food & cafés', 'Kodava eateries, Tibetan momos, town bakeries', 'Mostly homestay meals'],
        ['Group games & parks', 'Quad biking, paintball, mud karts, archery', 'Limited standalone parks'],
      ], 'pairs')}`)}`,
      faq: [
        ['Which is better for a 2-day group trip?', 'Coorg, because everyone can mix sightseeing, cafes and group adventure games like paintball and quad biking.'],
      ],
      next: ['/bangalore-to-coorg-2-day-itinerary/', '/coorg-vs-chikmagalur/', '/things-to-do-in-coorg-with-friends/', '/how-to-reach-coorg/'],
      sources: ['osm'],
    },
    {
      path: '/coorg-vs-ooty/', cluster: 'itineraries', parent: ['Itineraries', '/coorg-itineraries/'], crumb: 'Coorg vs Ooty', short: 'Coorg coffee hills vs Ooty tea & Nilgiris.',
      title: 'Coorg vs Ooty: Weather, Drive Time & Crowds Compared',
      description: 'Choosing between Coorg and Ooty from Bengaluru or Mysuru? Compare elevation, chill, traffic, e-pass rules, distance & best months.',
      h1: 'Coorg vs Ooty', lead: `Ooty is higher and colder (tea gardens and lakes). Coorg is closer, greener with coffee, less commercial in Kushalnagar/Bylakuppe, and easier on a 2-day weekend.`,
      sections: `
${panel(`${head('Key differences')}${table(['Factor', 'Coorg', 'Ooty'], [
        ['From Bengaluru', '~223–255 km (~5 hrs)', '~270–290 km (~6–7 hrs)'],
        ['Climate', 'Cool nights (15 °C winter), warm afternoons', 'Colder year-round (higher altitude)'],
        ['Terrain', 'Gentle East Coorg + Madikeri hills', '36 hairpin bends via Kalhatty or longer Gudalur'],
        ['Weekend traffic', 'Busy on long weekends', 'Very heavy; seasonal e-pass checks in Tamil Nadu'],
      ], 'pairs')}`)}`,
      faq: [
        ['Which is better for a quick 2-day trip from Bengaluru?', 'Coorg (especially starting in Kushalnagar) saves driving time and skips steep Tamil Nadu ghat queues.'],
      ],
      next: ['/bangalore-to-coorg-2-day-itinerary/', '/coorg-vs-wayanad/', '/best-time-to-visit-coorg/', '/coorg-with-family/'],
      sources: ['osm'],
    },
    {
      path: '/abbey-falls-vs-mallalli-falls/', cluster: 'places', parent: ['Places', '/coorg-places/'], crumb: 'Abbey vs Mallalli Falls', short: 'Easy town visit vs towering 400-step drop.',
      title: 'Abbey Falls vs Mallalli Falls: Which Coorg Waterfall Is Better?',
      description: 'Compare Abbey Falls (Madikeri) and Mallalli Falls (Somwarpet): height, steps, entry fee, parking, crowd level & distance from Kushalnagar.',
      h1: 'Abbey Falls vs Mallalli Falls', lead: `Abbey is quick, easy and 8 km from Madikeri. Mallalli is grander and wilder—with 400–500 concrete steps in the Pushpagiri foothills.`,
      sections: `
${panel(`${head('Side by side')}${table(['', 'Abbey Falls', 'Mallalli Falls'], [
        ['Location', 'Near Madikeri (~35 km from Kushalnagar)', 'Somwarpet side (~54 km from Kushalnagar)'],
        ['Entry fee', 'About ₹10–₹15 per person', 'Free (parking ~₹50 car / ₹30 bike)'],
        ['Hours', '9:00 AM–5:00 PM', '8:00 AM–5:30 PM (stairs close 5:00 PM)'],
        ['Walking effort', 'Short paved estate path', '400–500 steps down and back up'],
        ['Best season', 'July–November', 'July–December'],
      ], 'pairs')}`)}`,
      faq: [
        ['Which waterfall is better for seniors or toddlers?', 'Abbey Falls—the walk is shorter and much gentler than the steep stairs at Mallalli.'],
        ['Which waterfall is less crowded?', 'Mallalli Falls is quieter than Abbey Falls on ordinary weekdays, though weekends draw trekkers.'],
      ],
      next: ['/abbey-falls-coorg/', '/mallalli-falls-coorg/', '/madikeri-tourist-places/', '/things-to-do-in-somwarpet/'],
      sources: ['osm'],
    },
    {
      path: '/talakaveri-vs-mandalpatti/', cluster: 'places', parent: ['Places', '/coorg-places/'], crumb: 'Talakaveri vs Mandalpatti', short: 'Sacred river origin vs windy jeep viewpoint.',
      title: 'Talakaveri vs Mandalpatti: Which Coorg Viewpoint Fits Your Trip?',
      description: 'Compare Talakaveri (river Kaveri origin & temple) with Mandalpatti Peak (4×4 jeep safari): drive times, cost, mist chances & best time of day.',
      h1: 'Talakaveri vs Mandalpatti', lead: `Pick Talakaveri for sacred heritage and a smooth paved drive with Bhagamandala. Pick Mandalpatti for a bumpy 4×4 ridge ride above Pushpagiri grasslands.`,
      sections: `
${panel(`${head('Comparison table')}${table(['', 'Talakaveri', 'Mandalpatti Peak'], [
        ['From Madikeri', '~48 km (paved road)', '~18–20 km (last stretch jeep-only)'],
        ['Cost', 'Temple entry free (small parking fee)', '₹25 viewpoint fee + ₹1,500–₹3,500/jeep'],
        ['Best hour', 'Early morning, 6:30–9:30 AM', 'Sunrise or 4–5:30 PM (clear spells)'],
        ['Good for', 'Families, seniors, spiritual visit', 'Friends, couples, off-road fans'],
      ], 'pairs')}`)}`,
      faq: [
        ['Can we cover both Talakaveri and Mandalpatti in one day?', 'It is rushed—they sit in opposite directions from Madikeri. Dedicate separate half-days for a relaxed trip.'],
      ],
      next: ['/talakaveri-coorg/', '/mandalpatti-peak-coorg/', '/bhagamandala-triveni-sangama/', '/coorg-3-day-itinerary/'],
      sources: ['kodagu', 'osm'],
    },
  ];
}
