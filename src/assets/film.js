/* The film behind the page: one camera flight through the park.
   Scroll picks a moment; the player glides to it and draws the motion in between frames on the graphics card.
   Without WebGL 2 it falls back to a plain canvas, and with reduced motion or data saver it only shows still pictures. */
(function () {
  "use strict";
  var box = document.getElementById("film"); if (!box) return;
  var doc = document.documentElement, ROOT = doc.dataset.root || "/", canvas = box.querySelector("canvas");
  var SEG = [22, 22, 22, 22, 20, 18, 14, 14, 14], CUM = [0]; SEG.forEach(function (n) { CUM.push(CUM[CUM.length - 1] + n); });
  var N = CUM[CUM.length - 1] + 1, FROM = +box.dataset.from, TO = +box.dataset.to, ODD = 0, HOME = FROM === 0 && TO === N - 1;
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)"), net = navigator.connection || {};
  var light = net.saveData || /2g/.test(net.effectiveType || ""), slow = net.effectiveType === "3g", still = calm.matches || light;
  // a finger scrolls smoothly by itself, so on phones the film stays close to it; a mouse wheel comes in steps and needs a longer glide
  var touch = window.matchMedia("(pointer: coarse)").matches, PULL = touch ? 13 : 7.5, TOP = touch ? 240 : 110;
  var W = 0, H = 0, dpr = 1, set = "", cur = -1, want = 0, vel = 0, idleAt = 0, dirty = true, visible = true, t0 = performance.now(), now = 0, last = 0;
  var clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; }, mix = function (a, b, t) { return a + (b - a) * t; }, pad = function (n) { return ("00" + n).slice(-3); };
  var weather = { mist: 0, rain: 0, sun: 0 }, goalW = { mist: 0, rain: 0, sun: 0 };

  /* ---- where on the page each moment sits ---- */
  var map = [], marks = [].slice.call(document.querySelectorAll("[data-u]"));
  var lead = document.querySelector(".hero .lead"), leadB = 0, boards = [];
  function measure() {
    leadB = lead ? lead.getBoundingClientRect().bottom + window.scrollY : 0;
    boards = panels.map(function (p) { var y = 0, e = p; while (e) { y += e.offsetTop; e = e.offsetParent; } return [y, y + p.offsetHeight]; });
    var y0 = window.scrollY, h = window.innerHeight; map = [];
    marks.forEach(function (el) {
      var r = el.getBoundingClientRect(), u = el.dataset.u.split(",").map(Number), top = r.top + y0;
      if (u.length === 1) map.push([Math.max(0, top + r.height / 2 - h / 2), u[0]]);
      else map.push([top - h * 0.5, u[0]], [top + r.height - h * 0.5, u[1]]);
    });
    if (map.length) { map[0][0] = 0; var end = Math.max(1, doc.scrollHeight - h); map[map.length - 1][0] = Math.min(map[map.length - 1][0], end); }
  }
  function toU(y) {
    if (!map.length) return 0; if (y <= map[0][0]) return map[0][1];
    for (var i = 1; i < map.length; i++) if (y < map[i][0]) { var a = map[i - 1], b = map[i]; return mix(a[1], b[1], (y - a[0]) / Math.max(1, b[0] - a[0])); }
    return map[map.length - 1][1];
  }
  function toFrame(u) {
    if (!HOME) return mix(FROM, TO, clamp(u, 0, 1));
    var i = Math.min(Math.floor(u), SEG.length - 1); return CUM[i] + (u - i) * SEG[i];
  }
  function stopAt(f) { var i = 0; while (i < SEG.length - 1 && CUM[i + 1] <= f) i++; return i + (f - CUM[i]) / SEG[i]; }

  /* ---- frames: fetched in order of need, decoded off the main thread ---- */
  var blobs = [], state = [], bitmaps = [], going = 0, gen = 0, moved = false;
  function want4(i) {
    // close frames first, but a thin row across the whole film early, so that a jump never lands on nothing
    var d = Math.abs(i - Math.round(cur < 0 ? want : cur)), ahead = (i - want) * (vel < 0 ? -1 : 1) >= 0 ? 1 : 1.7;
    // nothing far away is fetched before it is needed: a visitor who only reads the first view pays for the first view
    // on a phone a flick crosses half the film, so there every eighth frame comes early, and the rest once the visitor moves
    if (i % 2 && i > ODD) return 1e5; if (touch && !slow) { if (i % 8 && !moved && d > 14) return 1e5; } else if ((i % 16 && d > (moved ? (i % 8 ? 34 : 60) : 14))) return 1e5;
    if (i % 8 === 0) return d * 0.3; if (i % 4 === 0) return 8 + d * 0.7 * ahead; if (d < 12) return 3 + d * ahead * (i % 2 ? 1.4 : 1);
    return (i % 2 === 0 ? 24 : slow ? 1e5 : 46) + d * 1.2 * ahead;
  }
  function pump() {
    if (still) return;
    while (going < 6) {
      var best = -1, bs = 1e4; for (var i = FROM; i <= TO; i++) if (!state[i]) { var c = want4(i); if (c < bs) { bs = c; best = i; } }
      if (best < 0) return; get(best);
    }
  }
  function get(i) {
    var g = gen; state[i] = 1; going++;
    fetch(ROOT + "ride/" + set + (calm.matches && !light ? "h/" : "/") + pad(i) + ".webp").then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (b) { going--; if (g !== gen) return; blobs[i] = b; state[i] = 2; if (Math.abs(i - cur) < 16) decode(i); pump(); }, function () { going--; if (g === gen) state[i] = 9; pump(); });
  }
  var plain = false, decoding = 0, fresh = [];
  function decode(i) {
    if (state[i] !== 2 || decoding > 4) return; var g = gen; state[i] = 3; decoding++;
    var opt = { premultiplyAlpha: "none", colorSpaceConversion: "none" }, p = plain ? createImageBitmap(blobs[i]) : createImageBitmap(blobs[i], opt).catch(function () { plain = true; return createImageBitmap(blobs[i]); });
    p.then(function (b) { decoding--; if (g !== gen) { b.close && b.close(); return; } bitmaps[i] = b; state[i] = 4; fresh.push(i); near(); wake(); }, function () { decoding--; if (g === gen) state[i] = 9; });
  }
  var KEEP = 28;
  function near() {
    var c = Math.round(cur), dir = vel < -0.02 ? -1 : 1, j, i;
    // what the next moments may need: twelve frames ahead, six behind, and a thin row further out
    function wanted(i) { var d = (i - c) * dir; return (d <= 12 && d >= -6) || (i % 8 === 0 && Math.abs(d) < 32); }
    // in a fast flick the thin row comes first: the motion maps fill the steps between
    if (touch && Math.abs(want - cur) > 6) for (j = 0; j < 40 && decoding < 4; j++) { i = c + j * (want < cur ? -1 : 1); if (i % 8 === 0 && state[i] === 2 && wanted(i)) decode(i); }
    for (j = 0; j <= 12 && decoding < 5; j++) { i = c + j * dir; if (state[i] === 2) decode(i); i = c - j * dir; if (j < 7 && state[i] === 2) decode(i); }
    if (decoding < 2) for (i = FROM + (8 - FROM % 8) % 8; i <= TO; i += 8) if (state[i] === 2 && wanted(i)) { decode(i); break; }
    // a frame that is still wanted is never thrown out, or it would be decoded again at once, for ever
    var have = []; for (i = FROM; i <= TO; i++) if (state[i] === 4) have.push(i);
    if (have.length > KEEP) { var far = have.filter(function (i) { return !wanted(i); }).sort(function (a, b) { return Math.abs(b - c) - Math.abs(a - c); }); far.slice(0, have.length - KEEP).forEach(function (k) { if (bitmaps[k] && bitmaps[k].close) bitmaps[k].close(); bitmaps[k] = null; state[k] = 2; painter && painter.drop(k); }); }
  }

  /* ---- when the page rests, the same picture in full size ---- */
  var hdWant = -1, hdHave = -1, hdMix = 0, hdLess = false;
  function rest(i, ts) {
    if (hdHave === i || hdWant === i || hdLess || slow || light || !live || ts - idleAt < 180) return; hdWant = i; var g = gen;
    fetch(ROOT + "ride/" + set + "h/" + pad(i) + ".webp").then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (b) { return plain ? createImageBitmap(b) : createImageBitmap(b, { premultiplyAlpha: "none", colorSpaceConversion: "none" }); }).then(function (b) {
      if (g !== gen || hdWant !== i) { b.close && b.close(); return; } if (Math.abs(want - i) > 1.7) { b.close && b.close(); hdWant = -1; return; } painter.sharp(i, b, function () { hdHave = i; hdMix = 0; }); wake();
    }, function () { if (hdWant === i) { hdWant = -1; hdLess = true; } });
  }

  /* ---- motion between frames ---- */
  var flow = null;
  function loadFlow() {
    if (still || typeof DecompressionStream === "undefined") return; var g = gen;
    fetch(ROOT + "ride/flow-" + set + ".bin").then(function (r) { if (!r.ok) throw 0; return new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(); }).then(function (buf) {
      if (g !== gen) return; var v = new DataView(buf), w = v.getUint16(0, true), h = v.getUint16(2, true), n = v.getUint16(4, true), src = new Uint8Array(buf, 8), len = w * h * 2, half = n * len, done = [];
      // bytes are split into low and high halves, and rows hold differences; a pair is unpacked when it is first shown, so the page never waits for all of them
      function pair(k) {
        if (done[k]) return done[k]; var out = new Int16Array(len), at = k * len;
        for (var q = 0; q < len; q++) out[q] = src[at + q] | (src[at + q + half] << 8);
        for (var c = 0; c < 2; c++) { var o = c * w * h; for (var i = 1; i < w * h; i++) out[o + i] = out[o + i] + out[o + i - (i % w ? 1 : w)]; }
        return (done[k] = out);
      }
      flow = { w: w, h: h, n: n, pair: pair, sum: new Float32Array(len), q: v.getUint16(6, true) }; dirty = true;
    }).catch(function () {});
  }

  /* ---- colours that go with the hour ---- */
  var SKY = [[0.94, 0.89, 0.82], [0.82, 0.88, 0.88], [0.82, 0.88, 0.92], [0.84, 0.90, 0.90], [0.92, 0.87, 0.78], [0.88, 0.70, 0.60], [0.66, 0.56, 0.62], [0.36, 0.43, 0.58], [0.58, 0.63, 0.73], [0.94, 0.88, 0.80]];
  var BIRD = [[1.04, 0.98, 0.90], [1, 1, 1], [1.03, 1.02, 1], [1, 1, 0.98], [1.04, 0.96, 0.86], [0.92, 0.70, 0.56], [0.62, 0.46, 0.50], [0.26, 0.31, 0.44], [0.48, 0.52, 0.60], [1.04, 0.97, 0.88]];
  var GLOW = [0.25, 0.1, 0.1, 0.12, 0.3, 0.45, 0.75, 1, 0.8, 0.25];
  function hue(T, u) { var i = Math.min(Math.floor(u), T.length - 2), t = u - i; return typeof T[0] === "number" ? mix(T[i], T[i + 1], t) : [0, 1, 2].map(function (k) { return mix(T[i][k], T[i + 1][k], t); }); }
  // the hornbill: place on screen (0..1) and size, per stop
  var PATH = { l: [[0.70, 0.25, 0.27], [0.76, 0.24, 0.24], [0.71, 0.20, 0.22], [0.62, 0.18, 0.21], [0.76, 0.19, 0.22], [0.66, 0.24, 0.25], [0.82, 0.22, 0.17], [0.16, 0.24, 0.16], [0.86, 0.26, 0.15], [0.70, 0.26, 0.28]],
    p: [[0.60, 0.475, 0.60], [0.52, 0.20, 0.52], [0.50, 0.21, 0.50], [0.36, 0.22, 0.48], [0.56, 0.17, 0.48], [0.50, 0.25, 0.54], [0.60, 0.20, 0.36], [0.40, 0.20, 0.34], [0.60, 0.20, 0.34], [0.62, 0.55, 0.50]] };

  // the board covers the lower half of a phone, so there the camera leans in and the action moves up above it;
  // a wide, short screen cuts the picture above and below, and by the river the sky matters more than the grass
  function ramp(u, a, b) { var t = clamp((u - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function lean(u) { return set === "p" && HOME ? ramp(u, 0.2, 0.95) * (1 - ramp(u, 4.2, 5)) : 0; }
  function lift(u) { return set === "l" ? 0.66 - 0.56 * ramp(u, 4.4, 4.95) * (1 - ramp(u, 5.3, 6.3)) : mix(0.38, 1, lean(u)); }

  /* ---- drawing with the graphics card ---- */
  var painter = null, live = false;
  function gpu() {
    var gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power", desynchronized: false, failIfMajorPerformanceCaveat: true }); if (!gl) return null; // without a graphics card the plain canvas is quicker
    var built = [];
    function prog(v, f) {
      var p = gl.createProgram(), parts = [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].map(function (s) { var o = gl.createShader(s[0]); gl.shaderSource(o, "#version 300 es\nprecision highp float;\n" + s[1]); gl.compileShader(o); gl.attachShader(p, o); return o; });
      gl.linkProgram(p); var x = { p: p, u: {}, parts: parts }; built.push(x); return x;
    }
    // all are started before the first is asked for, so the driver can build them side by side
    function check(x) {
      if (!gl.getProgramParameter(x.p, gl.LINK_STATUS)) throw new Error(x.parts.map(function (o) { return gl.getShaderInfoLog(o); }).join("") + gl.getProgramInfoLog(x.p));
      var n = gl.getProgramParameter(x.p, gl.ACTIVE_UNIFORMS); for (var i = 0; i < n; i++) { var a = gl.getActiveUniform(x.p, i); x.u[a.name] = gl.getUniformLocation(x.p, a.name); }
    }
    var FULL = "out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}";
    var film = prog(FULL, [
      "in vec2 v;out vec4 o;uniform sampler2D A,B,F,X,M;uniform vec2 hd;uniform float t,on,time,asp;uniform vec4 cover;uniform vec2 ptr;uniform vec3 wx,sky;",
      "float h1(float n){return fract(sin(n*127.1)*43758.5453);}float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",
      "float inb(vec2 p){vec2 e=smoothstep(vec2(-.002),vec2(.02),p)*smoothstep(vec2(-.002),vec2(.02),1.-p);return e.x*e.y;}",
      "float rain(vec2 p,float n,float sp){p.x+=p.y*.13;p.x*=n*asp;float c=floor(p.x);p.y=p.y*n*.085-time*sp*(.8+.4*h1(c))+h1(c*3.7)*9.;float r=h2(vec2(c,floor(p.y)));vec2 g=fract(vec2(p.x,p.y))-.5;return smoothstep(.055,.0,abs(g.x+(r-.5)*.7))*smoothstep(.5,.05,abs(g.y))*step(.5,r);}",
      "void main(){vec2 uv=v*cover.xy+cover.zw;vec2 f=texture(F,uv).rg*on;uv+=ptr*(.0025+.010*clamp(abs(f.x)*7.,0.,1.));",
      "vec2 ua=uv-t*f,ub=uv+(1.-t)*f;vec3 a=texture(A,ua).rgb,b=texture(B,ub).rgb;",
      "if(hd.x>.001)a=mix(a,texture(X,ua).rgb,hd.x);if(hd.y>.001)b=mix(b,texture(X,ub).rgb,hd.y);",
      "float d=length(a-b),w=mix(.5,.10,smoothstep(.10,.42,d)),k=smoothstep(.5-w,.5+w,t);float ia=inb(ua)+.002,ib=inb(ub)+.002;k=k*ib/(k*ib+(1.-k)*ia);if(on<.5)k=step(.5,t);vec3 c=mix(a,b,k);",
      "vec2 q=vec2(v.x*asp,v.y);float m=texture(M,v).r*smoothstep(.10,.40,v.y)*smoothstep(1.02,.62,v.y);c=mix(c,sky,m*(.07+.71*wx.x));c=mix(c,sky,wx.x*.20);",
      "if(wx.z>.001){c=mix(c,pow(c,vec3(.90))*vec3(1.13,1.05,.90),wx.z);}",
      "if(wx.y>.001){float l=dot(c,vec3(.3,.59,.11));c=mix(c,mix(vec3(l),c,.62)*vec3(.60,.70,.76)+vec3(.02,.03,.04),wx.y);float r=rain(q,26.,2.3)*.30+rain(q+3.1,46.,3.0)*.20+rain(q+8.7,80.,3.8)*.13;c+=r*wx.y*vec3(.86,.93,.96);}",
      "o=vec4(c,1.);}"].join("\n"));
    // two things that used to be worked out for every dot of every frame are now drawn once:
    // the drifting mist, which is soft, on a small sheet, and the crispening of a picture, when the picture arrives
    var mist = prog("out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=q;gl_Position=vec4(q*2.-1.,0.,1.);}", [
      "in vec2 v;out vec4 o;uniform float time,asp;float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",
      "float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}",
      "float fbm(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.29+ns(p*4.3+3.)*.16;}",
      "void main(){o=vec4(smoothstep(.42,.86,fbm(vec2(v.x*asp,v.y)*vec2(1.7,4.2)+vec2(time*.020,time*.004))));}"].join("\n"));
    var crisp = prog("void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(q*2.-1.,0.,1.);}", [
      "out vec4 o;uniform sampler2D S;ivec2 m;vec3 g(ivec2 p){return texelFetch(S,clamp(p,ivec2(0),m),0).rgb;}",
      "void main(){m=textureSize(S,0)-1;ivec2 p=ivec2(gl_FragCoord.xy);vec3 c=g(p);o=vec4(clamp(c+(c-(g(p+ivec2(1,0))+g(p-ivec2(1,0))+g(p+ivec2(0,1))+g(p-ivec2(0,1)))*.25)*.5,0.,1.),1.);}"].join("\n"));
    var sprite = prog("uniform vec4 box;uniform vec2 rot;uniform float flip,res;uniform vec2 cell;out vec2 v;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1);vec2 p=(q-.5)*box.zw;p.y/=res;p=vec2(p.x*rot.x-p.y*rot.y,p.x*rot.y+p.y*rot.x);p.y*=res;q.x=mix(q.x,1.-q.x,flip);v=(cell+q)/vec2(6.,4.);gl_Position=vec4((box.xy+p)*2.-1.,0.,1.)*vec4(1,-1,1,1);}",
      "in vec2 v;out vec4 o;uniform sampler2D S;uniform vec3 tint;uniform float al;void main(){vec4 c=texture(S,v);o=vec4(c.rgb*tint,c.a)*al;}");
    var dots = prog("uniform float time,asp,px,glow;out float a;out float g;float h(float n){return fract(sin(n*91.7)*47453.5);}void main(){float i=float(gl_VertexID);vec2 p=vec2(h(i),.30+.62*h(i+40.));p+=vec2(sin(time*.21*(.5+h(i+9.))+i),cos(time*.17*(.5+h(i+5.))+i*2.))*.05;float tw=pow(.5+.5*sin(time*(.7+1.3*h(i+3.))+i*4.),3.);a=mix(.10*h(i+2.),tw,glow)*step(h(i+7.),mix(.45,1.,glow));g=glow;gl_PointSize=px*mix(2.2+2.*h(i+1.),5.+7.*h(i+1.),glow);gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}",
      "in float a;in float g;out vec4 o;void main(){float d=length(gl_PointCoord-.5)*2.;float k=mix(smoothstep(1.,.2,d),smoothstep(1.,.0,d)*.35+smoothstep(.32,.05,d),g);vec3 c=mix(vec3(1.,.96,.86),vec3(1.,.86,.36),g);o=vec4(c,0.)*k*a;}");
    built.forEach(check);
    gl.bindVertexArray(gl.createVertexArray()); gl.disable(gl.DEPTH_TEST);
    function tex(l) { var x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, l || gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return x; }
    var up = {}, free = [], made = 0, dim = null, flowTex = tex(), flowKey = "", zero = tex(), birdTex = null, birdReady = false, fw = 0, hdTex = null, hdAt = -1, hdW = 0, hdH = 0, desk = null, fb = gl.createFramebuffer(), fog = tex(), FOG = 256;
    gl.bindTexture(gl.TEXTURE_2D, zero); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    gl.bindTexture(gl.TEXTURE_2D, fog); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, FOG, FOG);
    // draws into a texture; the next draw to the page sets its own view again
    function into(t, w, h, pr) { gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.invalidateFramebuffer(gl.FRAMEBUFFER, [gl.COLOR_ATTACHMENT0]); gl.viewport(0, 0, w, h); gl.disable(gl.BLEND); gl.useProgram(pr.p); }
    // pictures live on the card: room is made ahead of time, and copying one in is then almost free
    function room(w, h) { var x = { t: tex(), w: w, h: h }; gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, w, h); made++; return x; }
    // copying a whole picture in one go holds everything up for a moment, so it goes over in strips, a few per screen refresh
    var job = null, strips = false;
    (function () {
      var d = new ImageData(1, 2); d.data.set([0, 0, 0, 255, 255, 255, 255, 255]);
      createImageBitmap(d).then(function (b) { // strips are only used where a first small one lands where it should
        var x = tex(), px = new Uint8Array(4); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, 1, 1); gl.pixelStorei(gl.UNPACK_SKIP_ROWS, 1); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, b); gl.pixelStorei(gl.UNPACK_SKIP_ROWS, 0);
        gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, x, 0); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteTexture(x); strips = px[0] > 200;
      }).catch(function () {});
    })();
    function feed(all) {
      var j = job; if (!j) return; var h = j.b.height, w = j.b.width, n = strips && !all ? Math.ceil(w * h * 4 / 6e5) : 1, tall = Math.ceil(h / n), go = Math.ceil(n / 2);
      gl.bindTexture(gl.TEXTURE_2D, j.t);
      if (n === 1 && !j.y) { gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, j.b); j.y = h; }
      else { for (; j.y < h && go > 0; go--) { var part = Math.min(tall, h - j.y); gl.pixelStorei(gl.UNPACK_SKIP_ROWS, j.y); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, j.y, w, part, gl.RGBA, gl.UNSIGNED_BYTE, j.b); j.y += part; if (all) go = 2; } gl.pixelStorei(gl.UNPACK_SKIP_ROWS, 0); }
      if (j.y >= h) { job = j.next || null; j.end(); }
    }
    function put(i) {
      var b = bitmaps[i], x = null, k; if (!b || b === 1 || up[i] || (job && job.i === i)) return; dim = [b.width, b.height];
      if (!desk || desk.w !== b.width || desk.h !== b.height) { if (desk) gl.deleteTexture(desk.t); desk = room(b.width, b.height); made--; }
      job = { i: i, b: b, t: desk.t, y: 0, end: function () {
        for (k = free.length - 1; k >= 0; k--) if (free[k].w === b.width && free[k].h === b.height) { x = free.splice(k, 1)[0]; break; }
        if (!x) { if (free.length) { gl.deleteTexture(free.pop().t); made--; } x = room(b.width, b.height); }
        gl.bindTexture(gl.TEXTURE_2D, desk.t); into(x.t, x.w, x.h, crisp); gl.uniform1i(crisp.u.S, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindFramebuffer(gl.FRAMEBUFFER, null); up[i] = x; b.close && b.close(); bitmaps[i] = 1;
      } };
    }
    function frame(i) { if (!up[i]) { put(i); feed(true); } return up[i]; }
    function motion(a, b) {
      var key = set + a + "-" + b; if (key === flowKey) return true; if (!flow || b - a > 8 || b > flow.n) return false;
      var n = flow.w * flow.h, F = flow.sum; F.fill(0); for (var k = a; k < b; k++) { var d = flow.pair(k); for (var i = 0; i < n; i++) { F[i * 2] += d[i] / flow.q; F[i * 2 + 1] += d[n + i] / flow.q; } }
      gl.bindTexture(gl.TEXTURE_2D, flowTex); if (fw !== flow.w) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, flow.w, flow.h, 0, gl.RG, gl.FLOAT, F); fw = flow.w; } else gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, flow.w, flow.h, gl.RG, gl.FLOAT, F); flowKey = key; return true;
    }
    function perch(pic, raw) { birdTex = tex(); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, raw); gl.bindTexture(gl.TEXTURE_2D, birdTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pic); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); birdReady = true; dirty = true; }
    // unpacked away from the page's own work, so the first scroll does not wait for it
    if (!still) { var nest = ROOT + "ride/bird-" + (Math.min(window.innerWidth, window.innerHeight) < 700 ? "p" : "l") + ".webp";
      fetch(nest).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (b) { return createImageBitmap(b, { premultiplyAlpha: "premultiply" }); }).then(function (b) { perch(b, false); b.close && b.close(); }).catch(function () { if (birdReady) return; var im = new Image(); im.onload = function () { perch(im, true); }; im.src = nest; }); }
    return {
      spare: function (n) { if (dim && made < n) free.push(room(dim[0], dim[1])); },
      ready: function () { var w = set === "l" ? 1920 : 864, h = set === "l" ? 1080 : 1536; if (hdW !== w) { if (hdTex) gl.deleteTexture(hdTex); hdTex = tex(); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, w, h); hdW = w; hdH = h; hdAt = -1; } },
      sharp: function (i, b, end) { this.ready(); if (b.width !== hdW || b.height !== hdH) return; hdAt = -1; var j = { i: -1, b: b, t: hdTex, y: 0, end: function () { hdAt = i; b.close && b.close(); end(); } }; if (job) job.next = j; else job = j; },
      busy: function () { return !!job; }, feed: feed,
      put: put, has: function (i) { return !!up[i]; },
      drop: function (i) { if (job && job.i === i) job = job.next || null; if (up[i]) { free.push(up[i]); delete up[i]; } },
      reset: function () { job = null; Object.keys(up).forEach(function (i) { free.push(up[i]); }); free.forEach(function (x) { gl.deleteTexture(x.t); }); free = []; made = 0; up = {}; flowKey = ""; fw = 0; hdAt = -1; },
      draw: function (a, b, t, u, s) {
        var A = frame(a), B = b === a ? A : frame(b); if (!A || !B) return false; var on = b !== a && motion(a, b);
        var sa = W / H; into(fog, FOG, FOG, mist); gl.uniform1f(mist.u.time, s.time); gl.uniform1f(mist.u.asp, sa); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, canvas.width, canvas.height); gl.disable(gl.BLEND); gl.useProgram(film.p); var U = film.u, ia = A.w / A.h, cx = 1, cy = 1; if (sa > ia) cy = ia / sa; else cx = sa / ia; var z = 1 + 0.2 * lean(u); cx /= z; cy /= z;
        gl.uniform4f(U.cover, cx * 0.985, cy * 0.985, (1 - cx * 0.985) * (set === "l" ? 0.60 : 0.5), (1 - cy * 0.985) * lift(u)); gl.uniform1f(U.t, t); gl.uniform1f(U.on, on ? 1 : 0); gl.uniform1f(U.time, s.time); gl.uniform1f(U.asp, sa); gl.uniform2f(U.ptr, s.px, s.py); gl.uniform3f(U.wx, weather.mist, weather.rain, weather.sun); gl.uniform3fv(U.sky, hue(SKY, u)); gl.uniform2f(U.hd, a === hdAt && hdTex ? s.hd : 0, b === hdAt && hdTex ? s.hd : 0);
        [[film.u.A, A.t], [film.u.B, B.t], [film.u.F, on ? flowTex : zero], [film.u.X, hdTex || zero], [film.u.M, fog]].forEach(function (x, i) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x[1]); gl.uniform1i(x[0], i); }); gl.activeTexture(gl.TEXTURE0); gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        if (s.bird && birdReady) { gl.useProgram(sprite.p); U = sprite.u; var q = s.bird; gl.bindTexture(gl.TEXTURE_2D, birdTex); gl.uniform1i(U.S, 0); gl.uniform4f(U.box, q.x, q.y, q.w, q.w * (480 / 512) * sa); gl.uniform1f(U.res, sa); gl.uniform2f(U.rot, Math.cos(q.r), Math.sin(q.r)); gl.uniform1f(U.flip, q.flip); gl.uniform2f(U.cell, q.f % 6, Math.floor(q.f / 6)); gl.uniform3fv(U.tint, hue(BIRD, u)); gl.uniform1f(U.al, q.a); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
        if (!still) { gl.blendFunc(gl.ONE, gl.ONE); gl.useProgram(dots.p); U = dots.u; gl.uniform1f(U.time, s.time); gl.uniform1f(U.px, dpr); gl.uniform1f(U.glow, hue(GLOW, u)); gl.drawArrays(gl.POINTS, 0, 60); }
        return true;
      }
    };
  }
  function simple() {
    var c = canvas.getContext("2d"); if (!c) return null;
    return { drop: function () {}, reset: function () {}, put: function () {}, spare: function () {}, draw: function (a, b, t) { var m = bitmaps[t > 0.5 ? b : a]; if (!m) return false; var k = Math.max(canvas.width / m.width, canvas.height / m.height), w = m.width * k, h = m.height * k; c.drawImage(m, (canvas.width - w) * (set === "l" ? 0.6 : 0.5), (canvas.height - h) * (set === "l" ? 0.66 : 0.38), w, h); return true; } };
  }

  /* ---- layout ---- */
  var ease = 1, late = 0, seen = 0, poor = 0, panels = [].slice.call(document.querySelectorAll(".panel")), covered = false, skip = 0; // ease: canvas size steps down on slow graphics
  function size() {
    W = box.clientWidth; H = box.clientHeight; if (!W || !H) return; dpr = Math.min(window.devicePixelRatio || 1, W < 760 ? 2 : 1.6); var k = Math.min(1, 1920 / (W * dpr)) * ease;
    canvas.width = Math.round(W * dpr * k); canvas.height = Math.round(H * dpr * k); var s = W / H < 0.9 ? "p" : "l";
    if (s !== set) { set = s; ODD = +box.dataset["odd" + s.toUpperCase()] || 0; gen++; bitmaps.forEach(function (b) { b && b.close && b.close(); }); blobs = []; state = []; bitmaps = []; fresh = []; flow = null; going = 0; decoding = 0; KEEP = 28; hdWant = hdHave = -1; hdLess = false; painter && painter.reset(); shown = null; if (still) stills(); else { pump(); loadFlow(); } }
    measure(); aim(); dirty = true;
  }
  function stills() { (HOME ? CUM : [FROM, 2 * Math.round((FROM + TO) / 4), TO]).forEach(function (i) { if (!state[i]) get(i); }); }
  function aim() {
    var y = window.scrollY, h = window.innerHeight; covered = boards.some(function (b) { return b[0] - y < 70 && b[1] - y > h - 10; });
    if (y > 40) moved = true;
    var w = clamp(toFrame(toU(y)), FROM, TO); if (Math.abs(w - want) > 0.001) {
      // a link lands far away at once: cut to the nearest early frame there instead of racing through half the film
      if (cur >= 0 && Math.abs(w - want) > 40) { cur = clamp(Math.round(w / 16) * 16, FROM, TO); vel = 0; }
      want = w; idleAt = performance.now();
    }
    if (cur < 0) cur = want;
    var u = HOME ? stopAt(want) : 1, ride = HOME && u > 0.5 && u < 5.35, at = Math.round(u) - 1;
    if (ride !== riding) { riding = ride; doc.classList.toggle("riding", ride); }
    if (HOME && at !== railAt) { railAt = at; rail.forEach(function (a, i) { if (i === at) a.setAttribute("aria-current", "step"); else a.removeAttribute("aria-current"); }); }
    wake();
  }
  var rail = [].slice.call(document.querySelectorAll("#rail a")), riding = false, railAt = -2;

  /* ---- the loop ---- */
  var running = false, shown = null, phase = 0, flip = 0, px = 0, py = 0, gx = 0, gy = 0, enter = 0, fps = 0, heavy = 0, lazy = false;
  function wake() { if (!running && visible) { running = true; last = 0; requestAnimationFrame(tick); } }
  function tick(ts) {
    if (!visible) { running = false; return; }
    var raw = last ? ts - last : 0, dt = last ? Math.min(raw / 1000, 0.06) : 0.016; now = ts; last = ts;
    // a phone that shows 120 pictures a second gets 60 while nothing but the bird and the mist moves, and 30 behind a board: it stays cool
    if (touch && !still && raw && raw < (covered ? 30 : ts - idleAt > 400 && Math.abs(vel) < 0.05 && enter === 1 ? 13 : 0)) { last = ts - raw; requestAnimationFrame(tick); return; }
    // very slow: first a much smaller picture, then drawing only while something changes
    if (raw > 130 && raw < 3000) { if (++heavy > 7) { heavy = 0; if (ease > 0.5) { ease = 0.45; size(); } else lazy = true; } } else if (raw && raw < 60) heavy = Math.max(0, heavy - 1);
    // a page that cannot keep up gets a smaller picture; a board that hides the film gets fewer redraws
    if (enter === 1 && !covered) { seen++; if (dt > 0.026) late++; if (seen > 90) { poor = late > 45 ? poor + 1 : 0; if (poor > 1 && ease > 0.5) { ease *= 0.75; poor = 0; size(); } seen = late = 0; } }
    if (!touch && !still && covered && Math.abs(vel) < 0.6 && (skip = (skip + 1) % 4)) { last = ts - dt * 1000; requestAnimationFrame(tick); return; }
    if (still) { var best = null; for (var q = FROM; q <= TO; q++) if (state[q] >= 2 && state[q] !== 9 && (best === null || Math.abs(q - want) < Math.abs(best - want))) best = q; cur = best === null ? want : best; if (best !== null && state[best] === 2) decode(best); if (best !== null && state[best] === 4 && painter && painter.draw(best, best, 0, stopAt(best), { time: 3, px: 0, py: 0, hd: 0 })) show(); running = false; if (going || decoding) setTimeout(wake, 120); return; }
    // glide: a soft spring towards the scroll position, settling on a whole frame when the page rests
    var target = want; if (ts - idleAt > 160 && Math.abs(want - cur) < 1.6) target = clamp(Math.round(want / 2) * 2, FROM, TO); // full size pictures exist for every second frame
    var gap = target - cur, step = gap * (1 - Math.exp(-dt * (Math.abs(gap) > 30 && !touch ? 5 : PULL))), max = TOP * dt; step = clamp(step, -max, max); if (Math.abs(gap) < 0.004) step = gap; cur += step; vel = mix(vel, step / Math.max(dt, 0.001), 0.18);
    ["mist", "rain", "sun"].forEach(function (k) { weather[k] += (goalW[k] - weather[k]) * (1 - Math.exp(-dt * 2.2)); if (Math.abs(goalW[k] - weather[k]) < 0.002) weather[k] = goalW[k]; });
    px += (gx - px) * Math.min(1, dt * 3); py += (gy - py) * Math.min(1, dt * 3);
    if (painter) {
      if (live && painter.busy()) painter.feed();
      else if (fresh.length) { fresh.sort(function (x, y) { return Math.abs(x - cur) - Math.abs(y - cur); }); var nx = fresh.shift(); if (state[nx] === 4) { painter.put(nx); if (live) painter.feed(!shown); } }
      else { painter.spare(KEEP + 4); if (painter.ready) painter.ready(); }
    }
    if (cur === target && cur % 2 === 0 && Math.abs(want - cur) < 1.7) rest(cur, ts); hdMix = Math.min(1, hdMix + dt * 5);
    near(); if ((fps = (fps + 1) % 10) === 0) pump();
    var a = -1, b = -1, i; for (i = Math.floor(cur + 1e-4); i >= FROM && i > cur - 24; i--) if (up(i)) { a = i; break; } for (i = Math.ceil(cur - 1e-4); i <= TO && i < cur + 24; i++) if (up(i)) { b = i; break; }
    if (a < 0) a = b; if (b < 0) b = a;
    if (a >= 0 && painter) {
      var u = stopAt(cur), t = b === a ? 0 : (cur - a) / (b - a), time = (ts - t0) / 1000; enter = Math.min(1, enter + dt / 2.6);
      var P = PATH[set], n = Math.min(Math.floor(u), 8), k = u - n; k = k * k * (3 - 2 * k); var e = 1 - Math.pow(1 - enter, 3), beat = clamp(1 + Math.abs(vel) * 0.028, 1, 2.1), glide = Math.sin(time * 0.33 + 3.4) > 0.76 && Math.abs(vel) < 2;
      if (glide && Math.abs((phase % 24) - 15.6) < 0.6) beat = 0; phase += dt * 27 * beat; flip = clamp(flip + (vel < -6 ? dt * 5 : vel > 2 ? -dt * 5 : 0), 0, 1); var arc = Math.sin(k * Math.PI);
      var bird = { x: mix(P[n][0], P[n + 1][0], k) + 0.012 * Math.sin(time * 0.5) - (1 - e) * 0.85, y: mix(P[n][1], P[n + 1][1], k) + 0.010 * Math.sin(time * 0.9) + arc * 0.035 + (1 - e) * 0.16, w: mix(P[n][2], P[n + 1][2], k) * (1 - 0.12 * arc), r: -0.05 + clamp(vel * 0.004, -0.10, 0.10) + 0.03 * Math.sin(time * 0.7) - (1 - e) * 0.18, flip: flip > 0.5 ? 1 : 0, f: Math.floor(phase) % 24, a: 1 };
      if (set === "l") bird.w *= Math.min(1, 1.85 / (W / H)); bird.y = Math.max(bird.y, 70 / H + bird.w * W / H * 0.40, set === "p" && k < 1 && n === 0 ? mix((leadB + 6) / H + bird.w * W / H * 0.36, 0, Math.min(1, k * 2)) : 0); bird.w *= 0.35 + 0.65 * Math.abs(1 - 2 * flip); if (flip > 0.5) bird.r = -bird.r;
      if (painter.draw(a, b, clamp(t, 0, 1), u, { time: time, px: px, py: py, bird: bird, hd: hdHave >= 0 ? hdMix : 0 })) show();
    }
    if (lazy && ts - idleAt > 500 && weather.mist === goalW.mist && weather.rain === goalW.rain && weather.sun === goalW.sun && cur === target && shown && !fresh.length && !decoding && going === 0 && hdMix === 1) { running = false; return; }
    requestAnimationFrame(tick);
  }
  // only pictures already on the card: copying two in at once would cost a beat
  function up(i) { return state[i] === 4 && (!live || painter.has(i)); }
  function show() { if (!shown) { shown = true; box.classList.add("on"); } }

  /* ---- start ---- */
  try { painter = gpu(); } catch (err) { painter = null; if (window.console) console.warn("film: plain drawing,", err.message); var c2 = canvas.cloneNode(); canvas.replaceWith(c2); canvas = c2; }
  live = !!painter; if (!painter) { painter = simple(); lazy = true; }
  if (typeof createImageBitmap === "undefined" || !painter) return;
  canvas.addEventListener("webglcontextlost", function (e) { e.preventDefault(); box.classList.remove("on"); shown = null; visible = false; });
  canvas.addEventListener("webglcontextrestored", function () { try { painter = gpu(); set = ""; visible = true; size(); } catch (e) {} });
  size(); window.addEventListener("scroll", aim, { passive: true });
  var rs; window.addEventListener("resize", function () { clearTimeout(rs); rs = setTimeout(function () { if (box.clientWidth !== W || Math.abs(box.clientHeight - H) > 90) size(); else { measure(); aim(); } }, 140); });
  if (window.ResizeObserver) { var ro = new ResizeObserver(function () { measure(); aim(); }); ro.observe(document.getElementById("main")); }
  document.addEventListener("visibilitychange", function () { visible = !document.hidden; if (visible) wake(); });
  if (window.matchMedia("(hover:hover) and (pointer:fine)").matches && !still) window.addEventListener("pointermove", function (e) { gx = (e.clientX / W - 0.5) * 2; gy = (e.clientY / H - 0.5) * 2; }, { passive: true });
  if (calm.addEventListener) calm.addEventListener("change", function () { location.reload(); });
  window.FILM = { live: live, weather: function (k) { ["mist", "rain", "sun"].forEach(function (x) { goalW[x] = x === k ? 1 : 0; }); if (still) { weather = { mist: +(k === "mist"), rain: +(k === "rain"), sun: +(k === "sun") }; } wake(); }, _t: { toU: toU, toFrame: toFrame, stopAt: stopAt, measure: measure } };
})();
