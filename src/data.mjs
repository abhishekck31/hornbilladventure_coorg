// Facts about the park that do not change with the season. Prices and numbers live in site.config.json.
export const PARK = {
  name: 'Hornbill Adventure Coorg',
  street: 'Near TGI Resort, Balgodu',
  town: 'Kushalnagar',
  district: 'Kodagu',
  region: 'Karnataka',
  pin: '571234',
  lat: 12.407775,
  lng: 75.9099449,
  pluscode: 'CW55+4X Kushalnagar',
  opens: '09:00',
  closes: '20:00',
};

export const GAMES = [
  { id: 'quad', name: 'Quad biking', kn: 'ಕ್ವಾಡ್ ಬೈಕ್', page: '/quad-biking-coorg/', img: 'a-quad', alt: 'Riders on quad bikes on a red mud track between coffee plants',
    line: 'A 1.3 km ride with a guide alongside, who controls the speed and the route.' },
  { id: 'kart', name: 'Mud kart', kn: 'ಮಡ್ ಕಾರ್ಟ್', page: '/mud-kart-coorg/', img: 'a-kart', alt: 'Two people in a red mud kart on a loop of wet red earth lined with tyres',
    line: 'Three laps of the mud track. The price is for two people.' },
  { id: 'paintball', name: 'Paintball', kn: 'ಪೇಂಟ್‌ಬಾಲ್', page: '/paintball-coorg/', img: 'a-paintball', alt: 'Two paintball players in camouflage and masks behind stacks of tyres',
    line: 'Two sides, a netted field and tyre stacks for cover. Camo suits, vests and masks.' },
  { id: 'target', name: 'Paintball target', kn: 'ಪೇಂಟ್‌ಬಾಲ್ ಟಾರ್ಗೆಟ್', page: '/paintball-coorg/#target', img: 'a-target', alt: 'A person with a paintball marker facing three round targets covered in splashes of paint',
    line: 'Twenty paintballs and a target to cover in colour. No teams needed.' },
  { id: 'archery', name: 'Archery', kn: 'ಬಿಲ್ಲುಗಾರಿಕೆ', page: '/archery-coorg/', img: 'a-archery', alt: 'An archer drawing a bow at a row of round targets',
    line: 'Eight arrows and a lane of your own, with the target at the far end.' },
  { id: 'rifle', name: 'Air rifle shooting', kn: 'ಏರ್ ರೈಫಲ್', page: '/archery-coorg/#air-rifle', img: 'a-rifle', alt: 'A person aiming an air rifle at small round targets',
    line: 'Ten shots, small targets and steady hands. A good one to finish on.' },
];

// straight-line distance in km, worked out from map coordinates; x and y are km east and north of the park
export const PLACES = [
  { name: 'Chiklihole Reservoir', short: 'Chiklihole', x: -3.9, y: -1.2, km: 4, a: 's' },
  { name: 'Dubare Elephant Camp', short: 'Dubare', x: -0.4, y: -4.1, km: 4, a: 's' },
  { name: 'Nisargadhama river island', short: 'Nisargadhama', x: 2.9, y: 3.6, km: 5, a: 'w' },
  { name: 'Golden Temple, Bylakuppe', short: 'Golden Temple', x: 6.4, y: 2.4, km: 7, a: 's' },
  { name: 'Kushalnagar bus station', short: 'Kushalnagar', x: 5.5, y: 5.4, km: 8, a: 'n' },
  { name: 'Harangi Reservoir', short: 'Harangi', x: -0.5, y: 9.3, km: 9, a: 'e' },
];

// Road distances in km, worked out on OpenStreetMap roads on 27 December 2026. Dubare is the jetty on the near bank, where cars stop.
const ROADS = {
  park: { guddehosur: 5.0, dubare: 5.2, chiklihole: 5.5, nisargadhama: 5.9, kushalnagar: 9.3, harangi: 11.6, golden: 13.6, siddapura: 18.6, madikeri: 31.1, abbey: 35.2, mysuru: 97.6, bengaluru: 232 },
  dubare: { chiklihole: 7.2, guddehosur: 10.1, nisargadhama: 11.1, kushalnagar: 14.5, siddapura: 14.7, harangi: 16.7, golden: 18.8, madikeri: 27.6, abbey: 34.1, mysuru: 102.8 },
  kushalnagar: { nisargadhama: 3.4, guddehosur: 4.3, golden: 4.5, harangi: 9.9, chiklihole: 14.8, madikeri: 30.5, abbey: 34.6, mysuru: 88.5, bengaluru: 223 },
  golden: { nisargadhama: 7.7, harangi: 14.2, chiklihole: 19.1, madikeri: 34.9, mysuru: 88.7 },
  harangi: { nisargadhama: 7.5, chiklihole: 17.0, madikeri: 32.8 },
  madikeri: { abbey: 7.9, chiklihole: 24.1, nisargadhama: 27.9, mysuru: 119.5 },
};
export function road(a, b) {
  const n = ROADS[a]?.[b] ?? ROADS[b]?.[a];
  if (!n) throw new Error(`No road distance for ${a} to ${b}`);
  return n >= 150 ? Math.round(n / 5) * 5 : Math.round(n);
}

// Bengaluru to Mysuru and beyond, km from the centre of Bengaluru, as the sources on the "on the way" guide give them
export const WAY = { bidadi: 35, janapada: 53, channapatna: 65, maddur: 80, srirangapatna: 125, ranganathittu: 130, mysuru: 140, hunsur: 190 };

// What a weekend from Bengaluru costs, lowest and highest seen in December 2026, in rupees. Our own prices come from site.config.json.
export const TRIP = {
  petrol: 112, kmpl: 15, // a litre in Bengaluru, and what an ordinary car does on the highway
  toll: [720, 820], // both ways, one car
  bus: [440, 980], // KSRTC, one seat, one way
  local: [300, 1000], // local rides over two days, each person
  room: [1200, 3500], // one simple homestay room for two, one night
  food: [800, 1500], // two days, each person
  dubare: [200, 230], // each person, working day and holiday
};

// Kushalnagar, monthly averages for 1991 to 2021 from climate-data.org: day high, night low, rain in mm, days with rain
export const CLIMATE = [
  ['January', 28, 15, 5, 1], ['February', 30, 17, 6, 2], ['March', 32, 19, 15, 2], ['April', 32, 21, 52, 8], ['May', 30, 21, 109, 14], ['June', 25, 20, 213, 19],
  ['July', 24, 20, 243, 20], ['August', 25, 20, 177, 18], ['September', 26, 19, 118, 14], ['October', 26, 19, 157, 14], ['November', 26, 17, 62, 8], ['December', 26, 15, 19, 3],
];

// The day the older pages last changed. Guides carry their own date.
export const UPDATED = '2026-12-27';

export const FAQ = {
  guide: ['Does someone ride with us on the quads?', 'Yes. A guide goes with every ride and controls the speed and the route, to keep everyone safe.'],
  length: ['How long is the quad ride?', 'It is 1.3 km. The price is for the distance, not for a number of minutes.'],
  age: ['Is there an age or weight limit?', 'Tell us the ages when you book, and we will tell you which games suit everyone.'],
  group: ['We are a big group. What should we do?', 'Send the number before you travel, so the quads and the paintball field can be kept ready for you.'],
  rain: ['What happens if it rains?', 'Light rain is part of Coorg. In heavy rain some outdoor games may pause. Message on the day and ask what is open.'],
  pay: ['Can we pay by UPI?', 'The park accepts Google Pay, going by its Google listing. Ask on WhatsApp if you need another way to pay.'],
  access: ['Is the park wheelchair accessible?', 'Google lists a wheelchair accessible entrance, parking and seating. The restroom is not accessible.'],
  book: ['Do we have to book?', 'Message or call before you come. It takes a minute, and you will know your games are free.'],
};
