import { PARK, GAMES, PLACES, FAQ, road } from './data.mjs';
import { guides as makeGuides } from './guides.mjs';
import { seoPages as makeSeoPages } from './seo/index.mjs';
import { esc, rupees, tools, faqList } from './layout.mjs';

export function pages(cfg) {
  const t = tools(cfg), r = cfg.rating, G = Object.fromEntries(GAMES.map((g) => [g.id, g]));
  const pic = (n, alt, w = 800, h = 600, extra = 'loading="lazy"') => `<img src="/img/${n}.webp" alt="${esc(alt)}" width="${w}" height="${h}" ${extra} decoding="async">`;
  const waBtn = (label, text, cls = 'gold') => `<a class="btn ${cls}" href="${t.wa(text)}" target="_blank" rel="noopener" data-track="whatsapp">${label}</a>`;
  const callBtn = (label = 'Call the park', cls = 'plain') => `<a class="btn ${cls}" href="${t.tel}" data-track="call">${label}</a>`;
  const priceTag = (id) => { const p = t.price(id); return p.price ? `<p class="price"><b>${rupees(p.price)}</b> <span>${t.who(id)}, <br>${p.includes}</span></p>` : `<p class="price"><a class="ask" href="${t.wa(`Hi Hornbill Adventure Coorg! What is the price for ${G[id].name.toLowerCase()}?`)}" target="_blank" rel="noopener" data-track="whatsapp">Ask the price on WhatsApp</a></p>`; };
  const rs = (id) => rupees(t.price(id).price);
  const add = (id, label) => `<button type="button" class="btn gold" data-add="${id}" data-label="${label}">${label}</button>`;
  const bars = [['5', r.five], ['4', r.four], ['3', r.three], ['2', r.two], ['1', r.one]];

  const home = {
    path: '/', film: { from: 0, to: 168 },
    title: 'Hornbill Adventure Coorg | Quad Biking, Mud Kart and Paintball',
    og: 'Hornbill Adventure Coorg',
    description: `Quad biking ${rs('quad')}, mud kart ${rs('kart')} for two, paintball ${rs('paintball')}, archery and air rifle ${rs('archery')} near Kushalnagar, Coorg. Open every day, 9 AM to 8 PM. Book on WhatsApp.`,
    alternates: [['en-IN', '/'], ['kn', '/kn/'], ['x-default', '/']],
    faq: [FAQ.guide, FAQ.length, FAQ.age, FAQ.group, FAQ.rain, FAQ.pay, FAQ.access, FAQ.book],
    body: `
<section class="scene hero" id="ride" data-u="0">
  <div class="intro">
    <p class="kn" lang="kn">ಬನ್ನಿ, ಆಡೋಣ!</p>
    <h1><span>Ride, aim and play</span> <span>in Coorg&rsquo;s</span> <span>coffee country</span></h1>
    <p class="lead">Quad bikes, mud karts, paintball and archery, near the river town of Kushalnagar.</p>
    <div class="btns"><a class="btn gold" href="#plan">Plan and book</a><a class="btn plain" href="#prices">See prices</a></div>
    <p class="facts"><strong>${r.stars} on Google</strong> from ${r.total} reviews. Open every day, 9 AM to 8 PM.</p>
  </div>
</section>

<ol class="rail" id="rail" aria-label="Stops on the ride">
  <li><a href="#s-quad"><span>Quad biking</span></a></li><li><a href="#s-paint"><span>Paintball</span></a></li><li><a href="#s-kart"><span>Mud kart</span></a></li><li><a href="#s-range"><span>Archery</span></a></li><li><a href="#s-river"><span>The river</span></a></li>
</ol>
<button type="button" class="rainbtn" id="rainbtn" aria-pressed="false">Make it rain</button>

<section class="scene" id="s-quad" data-u="1"><article class="sign">
  <h2>Quad biking</h2>
  <p class="cost">${t.cost('quad')}</p>
  <p>Red mud, green bends. A guide comes along on every ride and controls the speed and the route.</p>
  <div class="btns">${add('quad', 'Add to my day')}<a class="more" href="/quad-biking-coorg/">About the ride</a></div>
</article></section>

<section class="scene" id="s-paint" data-u="2"><article class="sign">
  <h2>Paintball</h2>
  <p class="cost">${t.cost('paintball')}</p>
  <p>Pull on the camo, pick a side and hide behind the tyres. The field is netted all round.</p>
  <p class="cost">Paintball target, ${t.cost('target')}</p>
  <div class="btns">${add('paintball', 'Add paintball')}${add('target', 'Add target')}<a class="more" href="/paintball-coorg/">How a game goes</a></div>
</article></section>

<section class="scene" id="s-kart" data-u="3"><article class="sign">
  <h2>Mud kart</h2>
  <p class="cost">${t.cost('kart')}</p>
  <p>Three laps of the mud track, and the price covers two of you. Settle who drives before you get there.</p>
  <div class="btns">${add('kart', 'Add to my day')}<a class="more" href="/mud-kart-coorg/">About the laps</a></div>
</article></section>

<section class="scene" id="s-range" data-u="4"><article class="sign">
  <h2>Archery and air rifle</h2>
  <p class="cost">Archery ${t.cost('archery')}<br>Air rifle ${t.cost('rifle')}</p>
  <p>Take a lane, take a breath and go for the yellow. Settle who has the best aim before dinner.</p>
  <div class="btns">${add('archery', 'Add archery')}${add('rifle', 'Add air rifle')}<a class="more" href="/archery-coorg/">On the range</a></div>
</article></section>

<section class="scene" id="s-river" data-u="5"><article class="sign">
  <h2>The river is just past the trees</h2>
  <p>The park stays open until 8 in the evening, so there is time for one more round.</p>
  <p class="tally" data-tally>Nothing picked yet. You can choose your games below.</p>
  <div class="btns"><a class="btn gold" href="#plan">Plan my day</a></div>
</article></section>

<section class="panel prices" id="prices" data-u="5.6,6.2">
  <div class="head"><h2>Games and prices</h2><p>Pick what you like here. It goes straight into your plan.</p></div>
  <ul class="board">${GAMES.map((g) => `
    <li>${pic(g.img, g.alt)}
      <div><h3><a href="${g.page}">${g.name}</a></h3><p>${g.line}</p></div>${priceTag(g.id)}<button type="button" class="btn line" data-add="${g.id}" data-label="Add">Add</button></li>`).join('')}
  </ul>
  <p class="fine">Coming with an office, a college or a big family? <a href="/team-outing-coorg/">Plan a group outing</a></p>
</section>

<section class="panel plan" id="plan" data-u="6.7,7.2">
  <div class="cols">
    <form id="form" autocomplete="on">
      <h2>Plan your day and send it on WhatsApp</h2>
      <fieldset><legend>Your games</legend><div class="chips" id="games"></div></fieldset>
      <div class="pair">
        <fieldset><legend>How many of you?</legend><div class="stepper"><button type="button" id="less" aria-label="One person fewer">&minus;</button><output id="people" aria-live="polite">4</output><button type="button" id="more" aria-label="One person more">+</button></div></fieldset>
        <fieldset><legend>Coming as</legend><div class="chips" id="as"></div></fieldset>
      </div>
      <fieldset><legend>Which day?</legend><div class="chips" id="days"></div><label class="date" for="date">Another date <input type="date" id="date" name="date"></label></fieldset>
      <fieldset><legend>What time?</legend><div class="chips" id="times"></div></fieldset>
      <label class="field" for="who">Your name <input type="text" id="who" name="name" autocomplete="name" placeholder="So they know who is coming" maxlength="60"></label>
    </form>
    <div class="send">
      <p class="est"><span id="estlabel"></span> <b id="est">Pick a game</b></p>
      <p class="estnote" id="estnote">Your message writes itself as you choose.</p>
      <div class="phone"><p class="to">To Hornbill Adventure Coorg</p><p class="bubble" id="msg">Hi Hornbill Adventure Coorg! We would like to come.</p></div>
      <a class="btn dark" id="wa" href="${t.wa('Hi Hornbill Adventure Coorg! We would like to come. Which games can we play, and is there a free time?')}" target="_blank" rel="noopener" data-track="whatsapp">Send on WhatsApp</a>
      <div class="btns"><button type="button" class="btn plain" id="copy">Copy message</button>${callBtn('Call instead')}</div>
      <p class="fine">Nothing is booked until the park replies.</p>
    </div>
  </div>
</section>

<section class="panel reviews" id="reviews" data-u="7.5,7.7">
  <div class="score">
    <p class="big">${r.stars}</p>
    <div><h2>What people say on Google</h2><p>${r.total} reviews. ${r.five} of them give five stars.</p></div>
    <dl class="bars" aria-label="Reviews by number of stars">${bars.map(([s, n]) => `<div><dt>${s}</dt><dd><i style="width:${Math.max(1, (n / r.five) * 100).toFixed(1)}%"></i><span>${n}</span></dd></div>`).join('')}</dl>
  </div>
  <div class="quotes">
    <blockquote><p>The paintball shoot was fun, ATV ride was nice, Ganesh was a good instructor.</p><cite>Radha T., December 2026</cite></blockquote>
    <blockquote><p>It was a best experience and it had good facility and the members were also supportive.</p><cite>Goutam S., November 2026</cite></blockquote>
    <blockquote><p>Awesome place recommend everyone with friends to visit.</p><cite>Uday R., August 2026</cite></blockquote>
  </div>
  <p class="fine">Read on Google Maps on ${r.read}. <a href="${cfg.maps}" target="_blank" rel="noopener">Read them all</a></p>
</section>

<section class="panel season" id="season" data-u="7.9,8.1">
  <div class="head"><h2>Every month looks different here</h2><p>Pick a season and the park behind this page changes with it.</p></div>
  <div class="months" id="months">
    <article data-m="10,11,12,1,2">${pic('w-mist', 'The yard and its big tree in soft morning mist', 960, 720)}<div><h3>Cool and misty</h3><p class="when">October to February</p><p>About 14 to 26&nbsp;°C. The easiest months to be outdoors. Bring a layer for the evening.</p><button type="button" class="btn plain small" data-weather="mist">See the mist</button></div></article>
    <article data-m="3,4,5">${pic('w-sun', 'The red track through the coffee in bright sun', 960, 720)}<div><h3>Warm, with coffee in flower</h3><p class="when">March to May</p><p>About 20 to 32&nbsp;°C. Coffee blossoms around March. Come early, or after 4 PM.</p><button type="button" class="btn plain small" data-weather="sun">See the sun</button></div></article>
    <article data-m="6,7,8,9">${pic('w-rain', 'The mud kart track in monsoon rain', 960, 720)}<div><h3>Monsoon green</h3><p class="when">June to September</p><p>About 18 to 30&nbsp;°C, and wet. Heavy rain can stop some games, so message before you start.</p><button type="button" class="btn plain small" data-weather="rain">See the rain</button></div></article>
  </div>
  <p class="fine">Usual temperatures for Coorg, from karnataka.com.</p>
</section>

<section class="panel ready" id="ready" data-u="8.15,8.3">
  <div class="cols">
    <div>
      <h2>Before you come</h2>
      <ul class="bring">
        <li><b>Closed shoes.</b> The track is mud and sand.</li>
        <li><b>Clothes you can get dirty.</b> Paint and mud are part of it.</li>
        <li><b>Nothing loose.</b> Tie back long hair, and leave scarves and dupattas in the car before a quad or kart ride.</li>
        <li><b>A dry set of clothes.</b> Most useful from June to September.</li>
      </ul>
    </div>
    ${faqList([FAQ.guide, FAQ.length, FAQ.age, FAQ.group, FAQ.rain, FAQ.pay, FAQ.access, FAQ.book])}
  </div>
</section>

<section class="panel trips" id="trips">
  <div class="head"><h2>Planning the whole trip?</h2><p>Written from the Kushalnagar side, with hours and fees we checked.</p></div>
  <ul class="links">${[['/places-to-visit-on-the-way-bangalore-to-coorg/', 'On the way from Bangalore', 'Twelve stops in driving order, with km, fees and closing days.'], ['/bangalore-to-coorg-2-day-itinerary/', 'Two days from Bangalore', 'The plan hour by hour, and what it costs.'], ['/mysore-to-coorg-one-day-trip/', 'One day from Mysore', 'Out at 6:30 AM, home by seven.'], ['/dubare-elephant-camp-timings/', 'Dubare elephants', 'Timings, entry fee and the rules since 2026.']].map(([p, a, b]) => `<li><a href="${p}"><b>${a}</b><span>${b}</span></a></li>`).join('')}</ul>
  <p class="fine"><a href="/coorg-guides/">All the trip guides</a></p>
</section>

<section class="panel reach" id="reach" data-u="8.4,8.6">
  <div class="cols">
    <div>
      <h2>As the hornbill flies</h2>
      <p>Many of Coorg&rsquo;s favourite stops near Kushalnagar are within 10 km of the park in a straight line. Pick one and the hornbill shows you the way.</p>
      <ul class="places" id="places">${PLACES.map((p) => `<li><button type="button"><span>${p.name}</span><b>about ${p.km} km</b></button></li>`).join('')}</ul>
      <p class="fine">Straight-line distances. The road is longer. <a href="/things-to-do-near-kushalnagar/">Plan a full day around the park</a>, see <a href="/dubare-elephant-camp-timings/">Dubare&rsquo;s timings and new rules</a> or read <a href="/coorg-guides/">all our guides</a></p>
    </div>
    <div class="compass"><svg id="map" viewBox="0 0 600 600" role="img" aria-label="Places around the park, drawn at their true direction and distance"></svg><img id="bird" src="/img/bird.webp" alt="" width="346" height="196" loading="lazy"></div>
  </div>
  <div class="way">
    <div><h3>Find us</h3><address>Hornbill Adventure Coorg<br>${PARK.street}<br>${PARK.town}, ${PARK.region} ${PARK.pin}</address><p>Google plus code ${PARK.pluscode}</p><a class="btn gold" href="${cfg.maps}" target="_blank" rel="noopener" data-track="map">Open in Google Maps</a></div>
    <div><h3>Coming from</h3><ul><li><b><a href="/mysore-to-coorg-one-day-trip/">Mysuru</a></b> about 90 km to Kushalnagar</li><li><b><a href="/places-to-visit-on-the-way-bangalore-to-coorg/">Bengaluru</a></b> about 225 km to Kushalnagar</li><li><b>Madikeri</b> about 30 km to Kushalnagar</li></ul><p>KSRTC buses stop at Kushalnagar. The nearest big railway station is Mysuru.</p></div>
    <div><h3>Open</h3><p class="hours">9 AM to 8 PM<br>All seven days</p><p id="now"></p></div>
  </div>
</section>

<section class="scene last" data-u="9">
  <div class="intro"><h2>Tell us when you&rsquo;re coming</h2><div class="btns"><a class="btn gold" href="#plan">Plan and book</a>${callBtn(`Call ${cfg.phone}`)}</div></div>
</section>`,
  };

  /* ---- one page per game: its own facts, its own part of the film ---- */
  const facts = (rows) => `<dl class="facts-list">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  const others = (ids) => `<section class="panel others"><div class="head"><h2>Put it together with</h2><p>Most groups play two or three games in one visit.</p></div><ul class="cards">${ids.map((id) => `<li><a href="${G[id].page}">${pic(G[id].img, G[id].alt)}<b>${G[id].name}</b><span>${t.cost(id)}</span></a></li>`).join('')}</ul><p class="fine">Still planning? See the <a href="/bangalore-to-coorg-2-day-itinerary/">2-day trip from Bangalore</a>, the <a href="/mysore-to-coorg-one-day-trip/">day trip from Mysore</a>, a <a href="/things-to-do-in-coorg-with-friends/">day out with friends</a> or <a href="/adventure-park-in-coorg/">every ticket price in one list</a>.</p></section>`;
  const inner = (p) => ({
    ...p,
    body: `
<section class="scene hero" data-u="0"><div class="intro">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Hornbill Adventure Coorg</a> <span aria-hidden="true">/</span> <span>${p.crumb}</span></nav>
  <h1>${p.h1}</h1><p class="lead">${p.lead}</p>
  <div class="btns">${waBtn(p.cta || 'Book on WhatsApp', p.wa)}${callBtn()}</div>
</div></section>
${p.sections}
<section class="scene last" data-u="1"><div class="intro"><h2>${p.endline}</h2><div class="btns">${waBtn(p.cta || 'Book on WhatsApp', p.wa)}<a class="btn plain" href="/${p.game ? '?add=' + p.game : ''}#plan">Plan a full day</a></div></div></section>`,
  });

  const quad = inner({
    path: '/quad-biking-coorg/', short: 'The 1.3 km ride with a guide, and what it costs.', crumb: 'Quad biking', game: 'quad', film: { from: 20, to: 44 },
    title: `Quad Biking in Coorg: ATV Ride, ${rs('quad')} | Hornbill Adventure Coorg`,
    description: `Guided quad bike and ATV rides on a red mud track near Kushalnagar, Coorg. ${rs('quad')} per person for a 1.3 km ride, with a guide on every ride. Open daily 9 AM to 8 PM. Book on WhatsApp.`,
    h1: 'Quad biking in Coorg', lead: 'An ATV ride of 1.3 km on red mud between the coffee plants, with a guide alongside from start to finish.',
    wa: 'Hi Hornbill Adventure Coorg! We would like to book quad biking. Which times are free?', endline: 'The quads are ready when you are',
    faq: [FAQ.guide, FAQ.length, ['Do I need to know how to ride?', 'You do not have to be an expert. A guide goes with every ride and controls the speed and the route. Tell them if it is your first time.'], ['Is quad biking the same as an ATV ride?', 'Yes. Quad bike and ATV are two names for the same four-wheeled bike.'], ['Can we ride in the monsoon?', 'Often, yes. Rain makes the track softer and muddier, and the park may pause rides in heavy rain. Message on the day before you set out.'], FAQ.age],
    sections: `
<section class="panel split" data-u=".25,.75"><div class="cols"><div>
  <h2>How the ride goes</h2>
  <ol class="how"><li><b>Meet your guide.</b> One goes with every ride. If it is your first time, say so and ask them to show you the throttle and the brake.</li><li><b>Ride at the guide&rsquo;s pace.</b> They control the speed and the route. Keep a clear gap to the quad in front.</li><li><b>Take the bends slowly.</b> The track is laterite, the red earth you see all over Coorg. It is dusty in summer and slick after rain.</li><li><b>Roll back in.</b> The ride is measured by distance, 1.3 km, so nobody hurries you with a clock.</li></ol>
</div><div>
  ${facts([['Price', t.cost('quad')], ['Distance', '1.3 km on red mud and sand'], ['Guide', 'On every ride'], ['Open', 'Every day, 9 AM to 8 PM'], ['Wear', 'Closed shoes, nothing loose']])}
  <h3>Ride it well</h3><ul class="ticks"><li>Lean a little into the bend and look where you want to go.</li><li>Keep both hands on the bars and your feet on the rests.</li><li>Leave scarves and dupattas in the car, and tie back long hair.</li><li>Come before 11 AM or after 4 PM for softer light and cooler air.</li></ul>
</div></div></section>
<section class="panel ready"><h2>Quad biking questions</h2>${faqList([FAQ.guide, FAQ.length, ['Do I need to know how to ride?', 'You do not have to be an expert. A guide goes with every ride and controls the speed and the route. Tell them if it is your first time.'], ['Is quad biking the same as an ATV ride?', 'Yes. Quad bike and ATV are two names for the same four-wheeled bike.'], ['Can we ride in the monsoon?', 'Often, yes. Rain makes the track softer and muddier, and the park may pause rides in heavy rain. Message on the day before you set out.'], FAQ.age])}</section>
${others(['kart', 'paintball', 'archery'])}`,
  });

  const pbFaq = [['How many paintballs do we get?', `The price of ${rs('paintball')} per person covers 60 paintballs.`], ['How many people do we need?', 'You need two sides, so bring at least one friend. Bigger groups split into two teams. Tell the park your number on WhatsApp and ask what works best.'], ['Can we shoot without playing a match?', `Yes. Paintball target is ${rs('target')} per person for 20 paintballs, and you shoot at a target instead of at each other.`], ['Does paintball hurt?', 'You can feel a hit, a bit like a hard flick. The camo suit, vest and mask take most of it. Keep your mask on for the whole game.'], ['Will the paint wash out?', 'Paintball paint is made to wash off with water, but wear clothes you do not mind marking.'], FAQ.group, FAQ.rain];
  const paint = inner({
    path: '/paintball-coorg/', short: 'How a match goes, and how many balls you get.', crumb: 'Paintball', game: 'paintball', film: { from: 40, to: 64 },
    title: `Paintball in Coorg, ${rs('paintball')} for 60 Balls | Hornbill Adventure Coorg`,
    description: `Paintball near Kushalnagar, Coorg: ${rs('paintball')} per person for 60 paintballs on a netted field, or paintball target shooting at ${rs('target')} for 20. For friends, families and teams. Open daily.`,
    h1: 'Paintball in Coorg', lead: 'Two sides, sixty paintballs each and a netted field with tyre stacks to hide behind.',
    wa: 'Hi Hornbill Adventure Coorg! We would like to play paintball. We are 6 people. Which times are free?', endline: 'Pick your side',
    faq: pbFaq,
    sections: `
<section class="panel split" data-u=".25,.75"><div class="cols"><div>
  <h2>How a game goes</h2>
  <ol class="how"><li><b>Suit up.</b> Camo suit, vest and mask first. The mask matters most, so get the fit right.</li><li><b>Split into two sides.</b> The price of ${rs('paintball')} covers 60 paintballs for each player.</li><li><b>Use the cover.</b> Stacks of tyres stand between the two sides. Move while your team is firing.</li><li><b>Count your balls.</b> Sixty go faster than you think. Short, aimed shots beat holding the trigger.</li></ol>
</div><div>
  ${facts([['Match', t.cost('paintball')], ['Target', t.cost('target')], ['Field', 'Grass, netted all round'], ['Gear', 'Camo suit, vest and mask'], ['Good for', 'Friends, families, office and college groups'], ['Open', 'Every day, 9 AM to 8 PM']])}
  <h3>Three rules worth keeping</h3><ul class="ticks"><li>Masks stay on until everyone has stopped firing.</li><li>No shots at someone who has put a hand up.</li><li>Listen for the instructor. When they stop the game, it stops.</li></ul>
</div></div></section>
<section class="panel split" id="target"><div class="cols"><div>${pic('a-target', G.target.alt)}</div><div><h2>Paintball target</h2><p>All the aim and none of the ambush. You get 20 paintballs and a target, and nobody shoots back.</p>${facts([['Price', t.cost('target')], ['Good for', 'Anyone who would rather not play a match']])}<ul class="ticks"><li>Fire one ball first and see where it lands before you use the rest.</li><li>Squeeze the trigger. A hard pull drags the shot off to one side.</li><li>Keep the marker pointed at the target until you have put it down.</li></ul></div></div></section>
<section class="panel team" id="groups"><div class="cols"><div><h2>Bringing a team?</h2><p>An office outing or a college batch fills a paintball field nicely, and the mud karts, archery and air rifle keep the rest busy between rounds.</p><p>Send your number, your date and roughly when you will arrive. That helps the park get the field and the suits ready. <a href="/team-outing-coorg/">How to run a group day</a></p></div><div class="btns">${waBtn('Send your group size', 'Hi Hornbill Adventure Coorg! We are a group of 20 and would like to play paintball. Date: ')}${callBtn('Talk it over')}</div></div></section>
<section class="panel ready"><h2>Paintball questions</h2>${faqList(pbFaq)}</section>
${others(['quad', 'kart', 'rifle'])}`,
  });

  const kartFaq = [['Is this the same as go karting?', 'It is go karting on mud. You sit low, steer with a wheel and drive laps, but the track is earth instead of tarmac, so you slide more and race less.'], ['What does a mud kart ride cost?', `${rs('kart')} for two people, for 3 laps.`], ['I am coming alone. Can I still ride?', 'The price is for two people. Message the park and ask how they handle one person or an odd number.'], ['What is the difference between a mud kart and a quad bike?', `You sit down inside a kart and steer with a wheel, on a lap track. A quad is a four-wheeled bike with handlebars, and you ride it for 1.3 km with a guide. The quad is ${rs('quad')} per person.`], ['Will we get muddy?', 'Expect to. Wear clothes you do not mind washing twice, and bring a dry set for the drive back.'], FAQ.age, FAQ.rain];
  const kart = inner({
    path: '/mud-kart-coorg/', crumb: 'Mud kart', game: 'kart', film: { from: 62, to: 86 },
    title: `Mud Kart in Coorg: Off-Road Go Karting, ${rs('kart')} for Two`,
    description: `Mud karting near Kushalnagar, Coorg: ${rs('kart')} for two people, for 3 laps of the mud track. Open every day, 9 AM to 8 PM. Book on WhatsApp or call.`,
    h1: 'Mud kart in Coorg', lead: 'Three laps of mud, priced for two. One of you drives and the other one has opinions.',
    wa: 'Hi Hornbill Adventure Coorg! We would like to book the mud kart. Which times are free?', endline: 'Three laps. No clean shoes',
    faq: kartFaq,
    sections: `
<section class="panel split" data-u=".2,.75"><div class="cols"><div>
  <h2>How to spend three laps</h2>
  <ol class="how"><li><b>Lap one, look.</b> Find out where the mud is deep and where the bends tighten. Nobody wins on the first lap.</li><li><b>Lap two, settle in.</b> Slow down before the bend, not in the middle of it, and turn the wheel gently.</li><li><b>Lap three, enjoy it.</b> You know the track now. Keep a clear gap to anyone in front.</li><li><b>Stay seated till it stops.</b> Wait for the staff to tell you before you climb out.</li></ol>
</div><div>
  ${facts([['Price', t.cost('kart')], ['Laps', '3'], ['Open', 'Every day, 9 AM to 8 PM'], ['Wear', 'Closed shoes, nothing loose'], ['Bring', 'A second set of clothes']])}
  <h3>Before you start</h3><ul class="ticks"><li>Ask the staff to show you the pedals and how to stop.</li><li>Keep your arms and legs inside while you are moving.</li><li>Tie back long hair, and leave scarves and dupattas in the car.</li></ul>
</div></div></section>
<section class="panel ready"><h2>Mud kart questions</h2>${faqList(kartFaq)}</section>
${others(['quad', 'paintball', 'archery'])}`,
  });

  const arFaq = [['How many arrows and shots do we get?', `Archery is ${rs('archery')} per person for 8 arrows. The air rifle is ${rs('rifle')} per person for 10 shots.`], ['I have never held a bow. Is that all right?', 'Yes. Ask the staff to show you how to stand, draw and let go before your first arrow.'], ['Can children try archery?', 'Tell the park their ages when you book. The staff will say whether they have a bow that suits.'], ['What is an air rifle?', 'It fires a small pellet with compressed air at a paper or metal target. You only ever point it down the lane.'], FAQ.rain, FAQ.book];
  const arch = inner({
    path: '/archery-coorg/', crumb: 'Archery and air rifle', game: 'archery', film: { from: 84, to: 106 },
    title: `Archery and Air Rifle in Coorg from ${rs('archery')} | Hornbill Adventure Coorg`,
    description: `Archery near Kushalnagar, Coorg: ${rs('archery')} per person for 8 arrows. Air rifle shooting: ${rs('rifle')} for 10 shots. Beginners welcome. Open every day, 9 AM to 8 PM. Book on WhatsApp.`,
    h1: 'Archery and air rifle in Coorg', lead: 'The quiet corner of the park. Two ways to find out who really has the best aim in the family.',
    wa: 'Hi Hornbill Adventure Coorg! We would like to try archery and air rifle shooting. Which times are free?', endline: 'Loser buys the coffee',
    faq: arFaq,
    sections: `
<section class="panel split" data-u=".2,.5"><div class="cols"><div>
  <h2>Your first arrow</h2>
  <ol class="how"><li><b>Stand sideways to the target.</b> Feet as wide as your shoulders, front shoulder pointing at the yellow.</li><li><b>Draw slowly.</b> Pull the string back to your cheek with your back muscles, not your wrist.</li><li><b>Aim, breathe out, let go.</b> Open your fingers and leave your bow arm where it is.</li><li><b>Wait for the all clear.</b> Nobody walks to the targets until every bow is down.</li></ol>
</div><div>
  ${facts([['Archery', t.cost('archery')], ['Air rifle', t.cost('rifle')], ['Lanes', 'One of your own while you shoot'], ['Open', 'Every day, 9 AM to 8 PM'], ['Good for', 'All moods, and a rest between louder games']])}
</div></div></section>
<section class="panel split" id="air-rifle" data-u=".55,.8"><div class="cols"><div>${pic('a-rifle', G.rifle.alt)}</div><div><h2>Air rifle, small targets</h2><p>Shooting well is about stillness, not strength. Line up the sights, let half a breath go, and squeeze instead of pulling.</p><ul class="ticks"><li>Keep the barrel pointed down the lane at all times.</li><li>Finger off the trigger until you are on target.</li><li>You have ten shots. Take five slow ones before you try five fast ones.</li></ul></div></div></section>
<section class="panel ready"><h2>Range questions</h2>${faqList(arFaq)}</section>
${others(['target', 'kart', 'quad'])}`,
  });

  const grFaq = [['How big can our group be?', 'Send your number on WhatsApp and ask. The park will tell you how many can play each game at once and how long your group will need.'], ['Can we ask for a group price?', 'Yes, ask when you message. Say how many you are and which games you want, so they can give you one total.'], ['What if some people do not want to play?', 'They can watch, take photos and try the quieter games. Archery and air rifle shooting suit people who would rather not get muddy.'], ['What happens if it rains?', FAQ.rain[1]], ['How early should we book?', 'As early as you can for a weekend or a holiday. Send the date first, even if your final number is not ready.']];
  const team = inner({
    path: '/team-outing-coorg/', short: 'Running a day for an office or a college batch.', crumb: 'Team and college outings', film: { from: 42, to: 76 },
    title: 'Team Outing in Coorg: Games for Groups | Hornbill Adventure Coorg',
    description: 'Plan an office outing or college trip near Kushalnagar, Coorg: paintball, quad bikes, mud karts, archery and air rifle, with a price for each. Send your group size on WhatsApp.',
    h1: 'Team and college outings in Coorg', lead: 'Six games in one place, with something for the loud ones and the quiet ones.',
    wa: 'Hi Hornbill Adventure Coorg! We are planning a group outing.\nPeople: \nDate: \nArriving at about: \nGames we like: \nWhat would it cost for all of us?', endline: 'Send the number. Sort the teams later', cta: 'Plan it on WhatsApp',
    faq: grFaq,
    sections: `
<section class="panel split" data-u=".15,.5"><div class="cols"><div>
  <h2>One way to run it</h2>
  <ol class="how"><li><b>Split into three crews.</b> Mix departments, batches or cousins. People who already sit together do not need another day of it.</li><li><b>Start three games at once.</b> One crew on the quads, one on the paintball field, one at archery and air rifle.</li><li><b>Swap after each round.</b> The mud karts fill any gap while a crew waits.</li><li><b>End with a final.</b> Best shot from each crew, one arrow each, everyone watching.</li></ol>
</div><div>
  ${facts([['Loud', `<a href="/paintball-coorg/">Paintball</a>, ${t.cost('paintball')}`], ['Fast', `<a href="/quad-biking-coorg/">Quad biking</a>, ${t.cost('quad')}`], ['Muddy', `<a href="/mud-kart-coorg/">Mud kart</a>, ${t.cost('kart')}`], ['Calm', `<a href="/archery-coorg/">Archery</a>, ${t.cost('archery')}`], ['Steady', `<a href="/archery-coorg/#air-rifle">Air rifle</a>, ${t.cost('rifle')}`], ['Colourful', `<a href="/paintball-coorg/#target">Paintball target</a>, ${t.cost('target')}`], ['Open', 'Every day, 9 AM to 8 PM']])}
  <h3>Put this in your message</h3><ul class="ticks"><li>How many people, and roughly how many want each game.</li><li>The date, and when your bus or cars will arrive.</li><li>Anyone who needs step-free access. The entrance and parking are wheelchair accessible.</li><li>Whether you need a bill for the office.</li></ul>
</div></div></section>
<section class="panel" data-u=".6,.85"><div class="head"><h2>Make a day of it</h2><p>Kushalnagar is about 90 km from Mysuru and 225 km from Bengaluru.</p></div>
  <ol class="day"><li><time>Day trip</time><div><h3>From Mysuru</h3><p>Leave after breakfast and play from late morning. Eat in Kushalnagar, then stop at the Golden Temple in Bylakuppe on the way back.</p></div></li><li><time>One night</time><div><h3>From Bengaluru</h3><p>Reach Coorg by lunch, play through the afternoon and stay near Kushalnagar. Keep the <a href="/dubare-elephant-camp-timings/">elephants at Dubare</a> for the next morning.</p></div></li></ol></section>
<section class="panel ready"><h2>Questions from organisers</h2>${faqList(grFaq)}</section>
${others(['paintball', 'quad', 'kart'])}`,
  });

  const nearFaq = [['How far is the park from Kushalnagar?', `About ${road('kushalnagar', 'park')} km by road from the bus stand, on the way to Dubare.`], ['Is one day enough?', 'One day covers the elephants, the Golden Temple and an afternoon at the park. Stay a night in Kushalnagar if you also want Madikeri and the hills.'], ['When is the best season?', 'November to February is the coolest and driest. June to September is the greenest, with rain that can stop boats and some outdoor games.'], ['Where do buses stop?', 'KSRTC buses stop at Kushalnagar. From there, take an auto or a taxi to the park.']];
  const near = inner({
    path: '/things-to-do-near-kushalnagar/', short: 'One good day, in the right order.', crumb: 'Around the park', film: { from: 104, to: 136 },
    title: 'Things to Do near Kushalnagar: a One-Day Plan That Fits',
    description: 'A practical one-day plan around Kushalnagar, Coorg: Dubare Elephant Camp in the morning, the Golden Temple, Nisargadhama island and an afternoon of quad biking and paintball.',
    h1: 'Things to do near Kushalnagar', lead: 'Elephants, a golden temple, an island in the Kaveri and an adventure park, all within 20 km of each other by road.',
    wa: 'Hi Hornbill Adventure Coorg! We are planning a day around Kushalnagar and would like to come to the park in the afternoon. Which times are free?', endline: 'Save the afternoon for the park',
    faq: nearFaq,
    sections: `
<section class="panel" data-u=".2,.5"><div class="head"><h2>One good day, in order</h2><p>Mornings are for elephants, afternoons are for mud.</p></div>
  <ol class="day">
    <li><time>Morning</time><div><h3>Dubare Elephant Camp</h3><p>You cross the Kaveri by boat and watch the elephants from behind a barrier. The morning session is 9:30 to 11:30 AM and people go in by turns, so be there by 9. Bathing and feeding them stopped in 2026. <a href="/dubare-elephant-camp-timings/">Tickets, rest day and rules</a></p></div></li>
    <li><time>Late morning</time><div><h3>Golden Temple, Bylakuppe</h3><p>Namdroling Monastery stands in one of India&rsquo;s largest Tibetan settlements. Its main hall holds tall golden Buddha statues. Entry is free and it is usually open from 9 AM to 6 PM. Speak softly and cover your shoulders. <a href="/golden-temple-coorg/">More on the visit</a></p></div></li>
    <li><time>Lunch</time><div><h3>Kushalnagar town</h3><p>Eat here before you turn back towards the river. Order something light if a quad ride comes next.</p></div></li>
    <li><time>From 3 PM</time><div><h3>Hornbill Adventure Coorg</h3><p>Start with a <a href="/quad-biking-coorg/">quad ride</a>, then <a href="/paintball-coorg/">paintball</a> while everyone is already muddy. Finish on the <a href="/mud-kart-coorg/">mud karts</a> or the <a href="/archery-coorg/">archery lanes</a>. The park is open until 8 PM.</p></div></li>
  </ol></section>
<section class="panel" data-u=".6,.85"><div class="head"><h2>If you have longer</h2></div>
  <ul class="near">
    <li><h3><a href="/nisargadhama-coorg/">Nisargadhama</a></h3><p>A 64-acre island in the Kaveri with bamboo groves and deer, reached by a hanging bridge. Usually open from 9 AM to 5 PM.</p></li>
    <li><h3><a href="/chiklihole-reservoir/">Chiklihole Reservoir</a></h3><p>Small, quiet and ${road('park', 'chiklihole')} km from the park. Good for an evening by the water.</p></li>
    <li><h3>Harangi</h3><p>A backwater, a tree park and a second elephant camp, quieter than Dubare. <a href="/dubare-or-harangi-elephant-camp/">Which camp to pick</a></p></li>
    <li><h3>Madikeri</h3><p>The hill town is about 30 km from Kushalnagar. Allow a second day for the fort, the viewpoints and the coffee estates.</p></li>
  </ul>
  <p class="fine">Timings are the usual ones in December 2026. They change with the season, so check with each place before you go. <a href="/kushalnagar-tourist-places/">All the places, with road distances</a></p></section>
<section class="panel ready"><h2>Good to know</h2>${faqList(nearFaq)}</section>
${others(['quad', 'paintball', 'kart'])}`,
  });

  const knFaq = [['ಕ್ವಾಡ್ ಬೈಕ್ ರೈಡ್‌ಗೆ ಗೈಡ್ ಬರ್ತಾರಾ?', 'ಹೌದು. ಪ್ರತಿ ರೈಡ್‌ಗೂ ಗೈಡ್ ಜೊತೆಗಿರ್ತಾರೆ. ವೇಗ ಮತ್ತು ದಾರಿ ಎರಡನ್ನೂ ಅವರೇ ನೋಡಿಕೊಳ್ತಾರೆ.'], ['ಮಳೆ ಬಂದ್ರೆ ಏನು?', 'ಸಣ್ಣ ಮಳೆ ಕೊಡಗಿನಲ್ಲಿ ಸಾಮಾನ್ಯ. ಜೋರು ಮಳೆ ಇದ್ರೆ ಕೆಲವು ಆಟಗಳು ನಿಲ್ಲಬಹುದು. ಬರೋ ಮುಂಚೆ ಒಂದು ಮೆಸೇಜ್ ಮಾಡಿ.'], ['ಎಷ್ಟು ಹೊತ್ತಿನವರೆಗೆ ತೆರೆದಿರುತ್ತೆ?', 'ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 9 ರಿಂದ ರಾತ್ರಿ 8 ರವರೆಗೆ.']];
  const knWa = 'ನಮಸ್ಕಾರ Hornbill Adventure Coorg! ನಾವು ಬರಬೇಕು ಅಂತಿದ್ದೀವಿ. ಯಾವ ಸಮಯ ಖಾಲಿ ಇದೆ?';
  const kannada = {
    path: '/kn/', short: 'ಆಟಗಳು, ಬೆಲೆ ಮತ್ತು ವಿಳಾಸ.', lang: 'kn', crumb: 'ಕನ್ನಡ', film: { from: 0, to: 44 }, h1: 'ಕೊಡಗಿನ ಕಾಫಿ ತೋಟದ ನಡುವೆ ಆಟ, ಸಾಹಸ', wa: knWa,
    title: 'ಹಾರ್ನ್‌ಬಿಲ್ ಅಡ್ವೆಂಚರ್ ಕೂರ್ಗ್ | ಕ್ವಾಡ್ ಬೈಕ್, ಮಡ್ ಕಾರ್ಟ್, ಪೇಂಟ್‌ಬಾಲ್ | ಕುಶಾಲನಗರ',
    description: `ಕುಶಾಲನಗರದ ಹತ್ತಿರ ಕ್ವಾಡ್ ಬೈಕ್ (${rs('quad')}), ಮಡ್ ಕಾರ್ಟ್ (ಇಬ್ಬರಿಗೆ ${rs('kart')}), ಪೇಂಟ್‌ಬಾಲ್ (${rs('paintball')}), ಬಿಲ್ಲುಗಾರಿಕೆ (${rs('archery')}) ಮತ್ತು ಏರ್ ರೈಫಲ್ (${rs('rifle')}). ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 9 ರಿಂದ ರಾತ್ರಿ 8. ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಬುಕ್ ಮಾಡಿ.`,
    alternates: [['en-IN', '/'], ['kn', '/kn/'], ['x-default', '/']], faq: knFaq,
    body: `
<section class="scene hero" data-u="0"><div class="intro"><h1>ಕೊಡಗಿನ ಕಾಫಿ ತೋಟದ ನಡುವೆ ಆಟ, ಸಾಹಸ</h1><p class="lead">ಕ್ವಾಡ್ ಬೈಕ್, ಮಡ್ ಕಾರ್ಟ್, ಪೇಂಟ್‌ಬಾಲ್ ಮತ್ತು ಬಿಲ್ಲುಗಾರಿಕೆ. ಕುಶಾಲನಗರದ ಹತ್ತಿರ, ನದಿಯ ಪಕ್ಕದಲ್ಲಿ.</p>
  <div class="btns">${waBtn('ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಬುಕ್ ಮಾಡಿ', knWa)}${callBtn('ಕರೆ ಮಾಡಿ')}</div><p class="facts"><strong>Google ನಲ್ಲಿ ${r.stars}</strong>, ${r.total} ವಿಮರ್ಶೆಗಳು. ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 9 ರಿಂದ ರಾತ್ರಿ 8.</p></div></section>
<section class="panel prices" data-u=".3,.8"><div class="head"><h2>ಆಟಗಳು ಮತ್ತು ಬೆಲೆ</h2></div><ul class="board kn-board">${GAMES.map((g) => `
  <li>${pic(g.img, g.kn)}<div><h3>${g.kn}</h3><p>${{ quad: 'ಕೆಂಪು ಮಣ್ಣಿನ ದಾರಿಯಲ್ಲಿ 1.3 ಕಿ.ಮೀ ರೈಡ್. ಗೈಡ್ ಜೊತೆಗಿರ್ತಾರೆ.', paintball: 'ಎರಡು ತಂಡ, 60 ಪೇಂಟ್‌ಬಾಲ್. ಕ್ಯಾಮೊ ಸೂಟ್, ವೆಸ್ಟ್ ಮತ್ತು ಮಾಸ್ಕ್ ಕೊಡ್ತಾರೆ.', kart: 'ಮಣ್ಣಿನ ಟ್ರ್ಯಾಕ್‌ನಲ್ಲಿ 3 ಲ್ಯಾಪ್. ಈ ಬೆಲೆ ಇಬ್ಬರಿಗೆ.', target: '20 ಪೇಂಟ್‌ಬಾಲ್, ಒಂದು ಟಾರ್ಗೆಟ್. ತಂಡ ಬೇಕಿಲ್ಲ.', archery: '8 ಬಾಣ, ನಿಮ್ಮದೇ ಲೇನ್.', rifle: '10 ಶಾಟ್. ಸಣ್ಣ ಗುರಿ, ಸ್ಥಿರವಾದ ಕೈ.' }[g.id]}</p></div>${t.price(g.id).price ? `<p class="price"><b>${rs(g.id)}</b> <span>${t.price(g.id).for > 1 ? 'ಇಬ್ಬರಿಗೆ' : 'ಒಬ್ಬರಿಗೆ'}</span></p>` : '<p class="price"><span class="ask">ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೇಳಿ</span></p>'}</li>`).join('')}</ul></section>
<section class="panel ready"><h2>ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು</h2>${faqList(knFaq)}<p class="fine">ಸುತ್ತಮುತ್ತ ಏನಿದೆ? <a href="/kn/kushalnagar-pravasi-sthalagalu/">ಕುಶಾಲನಗರ ಪ್ರವಾಸಿ ಸ್ಥಳಗಳು</a>, <a href="/kn/dubare-ane-shibira/">ದುಬಾರೆ ಆನೆ ಶಿಬಿರ</a></p></section>
<section class="panel reach"><div class="way"><div><h3>ವಿಳಾಸ</h3><address>Hornbill Adventure Coorg<br>TGI ರೆಸಾರ್ಟ್ ಹತ್ತಿರ, ಬಾಳಗೋಡು<br>ಕುಶಾಲನಗರ, ಕರ್ನಾಟಕ ${PARK.pin}</address><a class="btn gold" href="${cfg.maps}" target="_blank" rel="noopener" data-track="map">ಮ್ಯಾಪ್ ತೆರೆಯಿರಿ</a></div><div><h3>ದೂರ</h3><ul><li><b>ಮೈಸೂರು</b> ಕುಶಾಲನಗರಕ್ಕೆ ಸುಮಾರು 90 ಕಿ.ಮೀ</li><li><b>ಬೆಂಗಳೂರು</b> ಕುಶಾಲನಗರಕ್ಕೆ ಸುಮಾರು 225 ಕಿ.ಮೀ</li><li><b>ಮಡಿಕೇರಿ</b> ಕುಶಾಲನಗರಕ್ಕೆ ಸುಮಾರು 30 ಕಿ.ಮೀ</li></ul></div><div><h3>ಸಮಯ</h3><p class="hours">ಬೆಳಿಗ್ಗೆ 9 ರಿಂದ ರಾತ್ರಿ 8<br>ವಾರದ ಏಳೂ ದಿನ</p></div></div></section>
<section class="scene last" data-u="1"><div class="intro"><h2 lang="kn">ಬನ್ನಿ, ಆಡೋಣ!</h2><div class="btns">${waBtn('ವಾಟ್ಸಾಪ್ ಮಾಡಿ', knWa)}<a class="btn plain" href="/" hreflang="en-IN">English</a></div></div></section>`,
  };

  const lost = {
    path: '/404.html', noindex: true, film: { from: 108, to: 112 }, title: 'Page not found | Hornbill Adventure Coorg', description: 'This page has flown off. Go back to the park or message us on WhatsApp.', h1: 'This page has flown off',
    body: `<section class="scene hero" data-u="0"><div class="intro"><h1>This page has flown off</h1><p class="lead">The games are all still here.</p><div class="btns"><a class="btn gold" href="/">Back to the park</a>${callBtn()}</div></div></section>`,
  };
  const basePages = [home, quad, kart, paint, arch, team, near, kannada];
  const guides = makeGuides(cfg, { t, G, rs, pic, waBtn, callBtn, facts, others, pages: basePages });
  const existing = [...basePages, ...guides];
  const seo = makeSeoPages(cfg, { t, G, rs, pic, waBtn, callBtn, facts, others }, existing);
  const all = [...existing, ...seo.pages];

  // Add reciprocal hreflang alternates automatically on any English page referenced by a Kannada page
  const byPath = new Map(all.map((p) => [p.path, p]));
  for (const p of all) {
    if (p.lang === 'kn' && p.alternates) {
      const en = p.alternates.find(([l]) => l === 'en-IN')?.[1];
      const target = en && byPath.get(en);
      if (target && !target.alternates) {
        target.alternates = [['en-IN', target.path], ['kn', p.path]];
      }
    }
  }
  return [...all, lost];
}
