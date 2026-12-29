(function () {
  "use strict";
  var P = window.PARK, $ = function (q, r) { return (r || document).querySelector(q); }, $$ = function (q, r) { return [].slice.call((r || document).querySelectorAll(q)); };
  var rupees = function (n) { return "\u20B9" + n.toLocaleString("en-IN"); };
  var act = {}; P.games.forEach(function (a) { act[a.id] = a; });
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var tt, toastEl = $("#toast");
  function toast(t) { toastEl.textContent = t; toastEl.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove("on"); }, 3000); }

  // count this page and the booking taps on our own site only: no cookie, nothing about the visitor (worker/index.js)
  function count(kind) {
    if (!P.home || location.origin.replace("//www.", "//") !== P.home || !navigator.sendBeacon) return;
    navigator.sendBeacon("/count", JSON.stringify({ kind: kind, page: location.pathname, from: kind === "view" ? document.referrer : "" }));
  }
  count("view");
  document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest("[data-track]"); if (a) count(a.dataset.track); });

  /* ---------- Dubare: what today usually means, by the clock in India ---------- */
  $$("[data-dubare]").forEach(function (box) {
    var kn = box.dataset.dubare === "kn", now = new Date(Date.now() + 198e5), d = now.getUTCDay(), m = now.getUTCHours() * 60 + now.getUTCMinutes(), rest = d === 2;
    var name = (kn ? "ಭಾನುವಾರ ಸೋಮವಾರ ಮಂಗಳವಾರ ಬುಧವಾರ ಗುರುವಾರ ಶುಕ್ರವಾರ ಶನಿವಾರ" : "Sunday Monday Tuesday Wednesday Thursday Friday Saturday").split(" ")[d];
    var line = kn
      ? "ಇವತ್ತು " + name + ". " + (rest ? "ದುಬಾರೆಗೆ ಸಾಮಾನ್ಯವಾಗಿ ರಜೆ." : m < 660 ? "ಸಾಮಾನ್ಯವಾಗಿ ತೆರೆದಿರುತ್ತೆ: 9:30 ರಿಂದ 11:30, ಆಮೇಲೆ ಸಂಜೆ 4 ರಿಂದ 5:30." : m < 1020 ? "ಮುಂದಿನ ಸಮಯ ಸಾಮಾನ್ಯವಾಗಿ ಸಂಜೆ 4 ರಿಂದ 5:30." : d === 1 ? "ಇವತ್ತಿನ ಸಮಯ ಮುಗೀತು. ನಾಳೆ ಮಂಗಳವಾರ, ಸಾಮಾನ್ಯವಾಗಿ ರಜೆ." : "ಇವತ್ತಿನ ಸಮಯ ಮುಗೀತು. ನಾಳೆ ಬೆಳಿಗ್ಗೆ 9:30 ಕ್ಕೆ ಬನ್ನಿ.")
      : "Today is " + name + ". " + (rest ? "Dubare is usually closed on Tuesdays." : m < 660 ? "Dubare is usually open: 9:30 to 11:30 AM, then 4 to 5:30 PM." : m < 1020 ? "The next session is usually 4 to 5:30 PM." : d === 1 ? "The sessions are over, and tomorrow is Tuesday, the usual rest day." : "The sessions are over. The next one is usually at 9:30 tomorrow morning.");
    $("b", box).textContent = line; box.classList.toggle("rest", rest);
  });

  /* ---------- weather over the film ---------- */
  var rb = $("#rainbtn"), sky = "";
  if (!window.FILM || !window.FILM.live) { if (rb) rb.remove(); rb = null; $$("[data-weather]").forEach(function (b) { b.remove(); }); }
  function weather(k, quiet) {
    sky = sky === k ? "" : k; if (window.FILM) window.FILM.weather(sky);
    if (rb) { rb.setAttribute("aria-pressed", String(sky === "rain")); rb.textContent = sky === "rain" ? "Stop the rain" : "Make it rain"; }
    $$("[data-weather]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.weather === sky)); });
    if (!quiet) toast(sky === "rain" ? "Monsoon is on. Look past the page." : sky === "mist" ? "Morning mist is rolling in." : sky === "sun" ? "Clear skies over the park." : "Back to today\u2019s weather.");
  }
  if (rb) rb.addEventListener("click", function () { weather("rain", true); });
  $$("[data-weather]").forEach(function (b) { b.addEventListener("click", function () { weather(b.dataset.weather); }); });

  /* ---------- panels open like boards being turned ---------- */
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -12% 0px", threshold: 0 });
    $$(".panel,.sign").forEach(function (p) { if (p.getBoundingClientRect().top > window.innerHeight * 0.9) { p.classList.add("wait"); io.observe(p); } });
  }

  /* ---------- home page only from here ---------- */
  if (!$("#form")) return;
  var KEY = "hornbill-plan", state = { games: [], people: 4, as: "", date: "", time: "", who: "" };
  try { var old = JSON.parse(sessionStorage.getItem(KEY) || "null"); if (old) for (var k in state) if (k in old) state[k] = old[k]; } catch (e) {}
  var asked = new URLSearchParams(location.search).get("add"); if (asked && act[asked] && state.games.indexOf(asked) < 0) state.games.push(asked);
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  var DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var india = new Date(Date.now() + (new Date().getTimezoneOffset() + 330) * 60000), today = new Date(india); today.setHours(0, 0, 0, 0);
  function plus(n) { var d = new Date(today); d.setDate(d.getDate() + n); return d; }
  function iso(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function nice(s) { var p = s.split("-"), d = new Date(+p[0], p[1] - 1, +p[2]); return DAY[d.getDay()] + ", " + d.getDate() + " " + MON[d.getMonth()]; }
  var sat = (6 - today.getDay() + 7) % 7; if (sat < 2) sat += 7;
  var days = [["Today", 0], ["Tomorrow", 1], [sat > 6 ? "Next Saturday" : "This Saturday", sat], [sat > 6 ? "Next Sunday" : "This Sunday", sat + 1]].map(function (x) { return { label: x[0], v: iso(plus(x[1])) }; });
  if (india.getHours() >= 19) days.shift();
  if (state.date && state.date < iso(today)) state.date = "";
  function chips(box, list, pick) { box.textContent = ""; list.forEach(function (o) { var b = el("button", "", o.label); b.type = "button"; b.addEventListener("click", function () { pick(o); draw(); }); o.el = b; box.append(b); }); }
  var one = function (x) { return { label: x, v: x }; };
  var L = { games: P.games.map(function (a) { return { label: a.name + (a.price ? ", " + rupees(a.price) + (a["for"] > 1 ? " for " + a["for"] : "") : ""), v: a.id }; }), as: ["Family", "Friends", "Couple", "Office or college"].map(one), days: days, times: ["Morning, from 9", "Afternoon", "Evening, till 8"].map(one) };
  function toggle(id) { var i = state.games.indexOf(id); if (i < 0) state.games.push(id); else state.games.splice(i, 1); return i < 0; }
  chips($("#games"), L.games, function (o) { toggle(o.v); });
  chips($("#as"), L.as, function (o) { state.as = state.as === o.v ? "" : o.v; });
  chips($("#days"), L.days, function (o) { state.date = state.date === o.v ? "" : o.v; });
  chips($("#times"), L.times, function (o) { state.time = state.time === o.v ? "" : o.v; });
  $("#less").addEventListener("click", function () { state.people = Math.max(1, state.people - 1); draw(); });
  $("#more").addEventListener("click", function () { state.people = Math.min(99, state.people + 1); draw(); });
  var date = $("#date"), who = $("#who"); date.min = iso(today);
  date.addEventListener("change", function () { state.date = date.value; draw(); });
  who.addEventListener("input", function () { state.who = who.value; message(); save(); });
  $("#form").addEventListener("submit", function (e) { e.preventDefault(); });
  $$("[data-add]").forEach(function (b) { b.addEventListener("click", function () { var on = toggle(b.dataset.add); draw(); toast(act[b.dataset.add].name + (on ? " is in your plan" : " is out of your plan")); }); });

  function picked() { return P.games.filter(function (a) { return state.games.indexOf(a.id) >= 0; }); }
  function list(a) { return a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]; }
  var low = function (a) { return a.name.toLowerCase(); };
  function draw() {
    [["games", function (o) { return state.games.indexOf(o.v) >= 0; }], ["as", function (o) { return state.as === o.v; }], ["days", function (o) { return state.date === o.v; }], ["times", function (o) { return state.time === o.v; }]].forEach(function (x) { L[x[0]].forEach(function (o) { o.el.setAttribute("aria-pressed", String(x[1](o))); }); });
    $("#people").textContent = state.people; if (date.value !== state.date) date.value = state.date; if (who.value !== state.who) who.value = state.who;
    $$("[data-add]").forEach(function (b) { var on = state.games.indexOf(b.dataset.add) >= 0; b.setAttribute("aria-pressed", String(on)); b.textContent = on ? "In your plan" : b.dataset.label; if (b.dataset.label === "Add") b.setAttribute("aria-label", (on ? "Remove " : "Add ") + act[b.dataset.add].name); });
    var p = picked();
    $$("[data-tally]").forEach(function (t) { t.textContent = p.length ? "In your plan: " + list(p.map(low)) + "." : "Nothing picked yet. You can choose your games below."; });
    message(); save();
  }
  // some prices cover more than one person: a mud kart is for two, so five people need three of them
  function sets(a) { return Math.ceil(state.people / (a["for"] || 1)); }
  function message() {
    var p = picked(), known = p.filter(function (a) { return a.price; }), ask = p.filter(function (a) { return !a.price; }), sum = known.reduce(function (s, a) { return s + a.price * sets(a); }, 0);
    $("#estlabel").textContent = known.length ? "About" : ""; $("#est").textContent = known.length ? rupees(sum) : p.length ? "Ask us" : "Pick a game";
    var a1 = list(ask.map(function (a, i) { return i || known.length ? low(a) : a.name; })); a1 = a1.charAt(0).toUpperCase() + a1.slice(1);
    $("#estnote").textContent = !p.length ? "Your message writes itself as you choose." : (known.length ? "That is " + list(known.map(low)) + (known.length > 1 ? " once each" : " once") + (state.people === 1 ? ", for one person. " : ", for all " + state.people + " of you. ") : "") + known.filter(function (a) { return a["for"] > 1; }).map(function (a) { var n = sets(a); return a.name + " is priced for " + a["for"] + " people, so that part is " + n + " x " + rupees(a.price) + ". " + (state.people % a["for"] ? "Ask the park about the odd one out. " : ""); }).join("") + (ask.length ? a1 + (ask.length > 1 ? " prices come" : " price comes") + " in the reply." : "");
    var t = ["Hi Hornbill Adventure Coorg!" + (state.who.trim() ? " This is " + state.who.trim() + "." : ""), "We\u2019d like to come" + (state.date ? " on " + nice(state.date) : "") + (state.time ? ", in the " + state.time.split(",")[0].toLowerCase() : "") + ".", "People: " + state.people + (state.as ? " (" + state.as.toLowerCase() + ")" : ""), "Games: " + (p.length ? list(p.map(function (a) { return a.name + (a.price && a["for"] > 1 ? " (" + sets(a) + " x " + rupees(a.price) + ", for " + a["for"] + " people each)" : ""); })) : "please suggest")];
    if (known.length) t.push("Website estimate: " + rupees(sum) + (ask.length ? " plus " + list(ask.map(low)) : "")); t.push("Is this time free?");
    var m = t.join("\n"); $("#msg").textContent = m; $("#wa").href = "https://wa.me/" + P.wa + "?text=" + encodeURIComponent(m); dock();
  }
  // on phones the bar at the bottom sends the message once the planner is on screen
  var inPlan = false, dockb = $("#dockbook");
  function dock() {
    var n = picked().length; dockb.textContent = inPlan ? "Send on WhatsApp" : n ? "Book " + n + (n > 1 ? " games" : " game") : "Plan and book"; dockb.href = inPlan ? $("#wa").href : "#plan";
    if (inPlan) { dockb.target = "_blank"; dockb.rel = "noopener"; dockb.dataset.track = "whatsapp"; } else { dockb.removeAttribute("target"); delete dockb.dataset.track; }
  }
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { inPlan = es[0].isIntersecting; dock(); }, { rootMargin: "-45% 0px -45% 0px" }).observe($("#plan"));
  $("#copy").addEventListener("click", function () { var ok = function () { toast("Message copied"); }, no = function () { toast("Copying is blocked here. Press and hold the message instead."); }; try { navigator.clipboard.writeText($("#msg").textContent).then(ok, no); } catch (e) { no(); } });

  /* ---------- seasons, opening hours ---------- */
  var mo = String(india.getMonth() + 1), hr = india.getHours(); $$("#months article").forEach(function (a) { if (a.dataset.m.split(",").indexOf(mo) >= 0) a.classList.add("nowm"); });
  $("#now").textContent = hr >= 9 && hr < 20 ? "Open now, until 8 PM." : hr < 9 ? "Opens today at 9 AM." : "Opens tomorrow at 9 AM.";

  /* ---------- as the hornbill flies: true direction and distance from the park ---------- */
  var svg = $("#map"), NS = "http://www.w3.org/2000/svg", K = 27, OX = 274, OY = 326, bird = $("#bird"), route, goal = -1;
  var FLY = { s: [0, -98], w: [-56, -98], n: [0, -116], e: [0, 16] }, OWN = { "Dubare Elephant Camp": [0, 40], "Golden Temple, Bylakuppe": [90, -72] };
  function s(tag, at, text) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (text) e.textContent = text; svg.append(e); return e; }
  [10, 7.5, 5, 2.5].forEach(function (r, i) { s("circle", { cx: OX, cy: OY, r: r * K, fill: ["#d3dfd7", "#c1d3c7", "#aac4b3", "#8db09a"][i] }); });
  [5, 10].forEach(function (r) { s("text", { x: OX - r * K * 0.707 + 6, y: OY + r * K * 0.707 - 6, "font-size": 16, "font-weight": 600, fill: "#123a2b" }, r + " km"); });
  route = s("line", { x1: OX, y1: OY, x2: OX, y2: OY, stroke: "#123a2b", "stroke-width": 4, "stroke-dasharray": "2 10", "stroke-linecap": "round" });
  P.places.forEach(function (p) {
    p.px = OX + p.x * K; p.py = OY - p.y * K; p.dot = s("circle", { cx: p.px, cy: p.py, r: 9, fill: "#123a2b", stroke: "#fff", "stroke-width": 3 }); var a = p.a;
    s("text", { x: a === "e" ? p.px + 16 : a === "w" ? p.px - 14 : p.px, y: a === "s" ? p.py + 30 : a === "n" ? p.py - 18 : p.py + 6, "text-anchor": a === "e" ? "start" : a === "w" ? "end" : "middle", "font-size": 20, "font-weight": 700, fill: "#123a2b" }, p.short);
  });
  s("circle", { cx: OX, cy: OY, r: 15, fill: "#f7b81c", stroke: "#15130f", "stroke-width": 4 }); s("text", { x: OX + 24, y: OY + 26, "font-size": 21, "font-weight": 800, fill: "#15130f" }, "The park");
  s("path", { d: "M560 60 l9 26 h-18z", fill: "#123a2b" }); s("text", { x: 560, y: 108, "text-anchor": "middle", "font-size": 18, "font-weight": 700, fill: "#123a2b" }, "N");
  $$("#places button").forEach(function (b, i) { P.places[i].b = b; b.addEventListener("click", function () { fly(i); }); });
  function fly(i) {
    goal = i; var p = P.places[i], w = svg.getBoundingClientRect().width / 600, o = OWN[p.name] || FLY[p.a];
    P.places.forEach(function (q, j) { q.b.setAttribute("aria-pressed", String(i === j)); q.dot.setAttribute("fill", i === j ? "#ad2f29" : "#123a2b"); });
    route.setAttribute("x2", p.px); route.setAttribute("y2", p.py); bird.style.transform = "translate(" + (p.px - 78 + o[0]) * w + "px," + (p.py + o[1]) * w + "px) scaleX(" + (p.x < 0 ? -1 : 1) + ")";
  }
  draw(); fly(2);
  var rs; window.addEventListener("resize", function () { clearTimeout(rs); rs = setTimeout(function () { fly(goal); }, 150); });
})();
