/* The floating islands on the home page. Plain WebGL, no library. One island per app group (apps.json); the app icons fly round it.
   VisaWorld(canvas, stage, groups, { onSelect, onOpen, label }) -> { select, hover } or null when the browser can't do it (the page works without). */
(function () {
"use strict";
const PI2 = Math.PI * 2, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
/* ---- small matrix kit (column major) ---- */
const I = () => [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1];
function mul(a, b) { const o = new Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c*4+r] = a[r]*b[c*4] + a[4+r]*b[c*4+1] + a[8+r]*b[c*4+2] + a[12+r]*b[c*4+3]; return o; }
const T = (x, y, z) => [1,0,0,0, 0,1,0,0, 0,0,1,0, x,y,z,1], S = (x, y = x, z = x) => [x,0,0,0, 0,y,0,0, 0,0,z,0, 0,0,0,1];
const RX = a => { const c = Math.cos(a), s = Math.sin(a); return [1,0,0,0, 0,c,s,0, 0,-s,c,0, 0,0,0,1]; };
const RY = a => { const c = Math.cos(a), s = Math.sin(a); return [c,0,-s,0, 0,1,0,0, s,0,c,0, 0,0,0,1]; };
const RZ = a => { const c = Math.cos(a), s = Math.sin(a); return [c,s,0,0, -s,c,0,0, 0,0,1,0, 0,0,0,1]; };
const M = (...m) => m.reduce(mul), at = (m, p) => [0,1,2,3].map(r => m[r]*p[0] + m[4+r]*p[1] + m[8+r]*p[2] + m[12+r]);
function rng(s) { return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255);

/* ---- low-poly builder: flat triangles with colour + own light (glow 0..1) or a polished surface (METAL, POLISH) ---- */
const METAL = -1, POLISH = -2, GOLD = "#f2bd4b", PLAT = "#e3e6ea", ROSE = "#dc9a76", ONYX = "#1b1a1c", EMER = "#0c6b43";
function Mesh(seed) {
  const v = [], rnd = rng(seed || 7); let m = I();
  const o = {
    v, rnd, set(x) { m = x || I(); return o; },
    tri(a, b, c, col, glow = 0, vary = .08) {
      a = at(m, a); b = at(m, b); c = at(m, c);
      const u = [b[0]-a[0], b[1]-a[1], b[2]-a[2]], w = [c[0]-a[0], c[1]-a[1], c[2]-a[2]];
      let n = [u[1]*w[2]-u[2]*w[1], u[2]*w[0]-u[0]*w[2], u[0]*w[1]-u[1]*w[0]]; const l = Math.hypot(...n) || 1; n = n.map(x => x / l);
      const k = 1 + (rnd() - .5) * 2 * vary, C = (typeof col === "string" ? hex(col) : col).map(x => x * k);
      for (const p of [a, b, c]) v.push(p[0], p[1], p[2], ...n, ...C, glow); return o;
    },
    quad(a, b, c, d, col, g, vy) { return o.tri(a, b, c, col, g, vy).tri(a, c, d, col, g, vy); },
    /* tapered tube standing on y0 */
    tube(r0, r1, y0, y1, n, col, g = 0, capCol) {
      for (let i = 0; i < n; i++) { const a = i / n * PI2, b = (i + 1) / n * PI2, p = (r, t, y) => [Math.sin(t) * r, y, Math.cos(t) * r];
        if (r1 > 0) o.quad(p(r0,a,y0), p(r0,b,y0), p(r1,b,y1), p(r1,a,y1), col, g); else o.tri(p(r0,a,y0), p(r0,b,y0), [0,y1,0], col, g);
        if (r1 > 0) o.tri([0,y1,0], p(r1,a,y1), p(r1,b,y1), capCol || col, g);
        if (r0 > 0) o.tri([0,y0,0], p(r0,b,y0), p(r0,a,y0), col, g); } return o;
    },
    box(x, y, z, col, g = 0) { x /= 2; z /= 2;
      const P = [[-x,0,z],[x,0,z],[x,y,z],[-x,y,z],[-x,0,-z],[x,0,-z],[x,y,-z],[-x,y,-z]];
      for (const [a,b,c,d] of [[0,1,2,3],[1,5,6,2],[5,4,7,6],[4,0,3,7],[3,2,6,7],[4,5,1,0]]) o.quad(P[a],P[b],P[c],P[d],col,g,.04); return o; },
    torus(R, r, n, k, col, g = 0, a0 = 0, a1 = PI2) {
      const p = (i, j) => { const a = mix(a0, a1, i / n), b = j / k * PI2, q = R + r * Math.cos(b); return [Math.cos(a) * q, Math.sin(a) * q, Math.sin(b) * r]; };
      for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) o.quad(p(i,j), p(i+1,j), p(i+1,j+1), p(i,j+1), col, g, .03); return o; },
    gear(R, teeth, d, col, col2) {
      const n = teeth * 4, r = i => [R * .84, R, R, R * .84][((i % n) + n) % 4], p = (i, q, z) => { const a = (i + .5) / n * PI2; return [Math.cos(a) * q, Math.sin(a) * q, z]; };
      for (let i = 0; i < n; i++) { const a = r(i), b = r(i + 1), h = R * .42;
        o.quad(p(i,h,d), p(i,a,d), p(i+1,b,d), p(i+1,h,d), col, METAL, .05).quad(p(i+1,h,-d), p(i+1,b,-d), p(i,a,-d), p(i,h,-d), col, METAL, .05);
        o.quad(p(i,a,-d), p(i+1,b,-d), p(i+1,b,d), p(i,a,d), col2, METAL, .03).quad(p(i,h,d), p(i+1,h,d), p(i+1,h,-d), p(i,h,-d), col2, METAL, .03); } return o; },
    /* turned on a lathe: [radius, height] from the foot up */
    lathe(pts, n, col, g) { const q = (r, i, y) => { const a = i / n * PI2; return [Math.sin(a) * r, y, Math.cos(a) * r]; };
      for (let j = 0; j + 1 < pts.length; j++) { const [r0, y0] = pts[j], [r1, y1] = pts[j + 1]; for (let i = 0; i < n; i++) { if (r0 > 0) o.tri(q(r0,i,y0), q(r0,i+1,y0), q(r1,i+1,y1), col, g, .02); if (r1 > 0) o.tri(q(r0,i,y0), q(r1,i+1,y1), q(r1,i,y1), col, g, .02); } } return o; },
    /* brilliant cut, point down */
    gem(col, g) { return o.lathe([[0,-.5],[.5,.08],[.5,.14],[.3,.34],[0,.34]], 10, col, g); }
  };
  return o;
}
function ground(m, top, inlay, gem) {
  const n = 28, R = [], r = m.rnd; for (let i = 0; i < n; i++) R.push(1.62 * (.96 + r() * .08)); R[n] = R[0];
  /* a polished stone top with a metal edge, black cut stone below with thin inlays */
  m.lathe([[1.5, .1], [0, .1]], 56, top, POLISH).lathe([[1.62, -.03], [1.64, .04], [1.6, .12], [1.5, .12], [1.5, .1]], 56, inlay, METAL).lathe([[1.1, .1], [1.1, .112], [1.07, .112], [1.07, .1]], 56, inlay, METAL);
  let prev = Array.from({ length: n + 1 }, (_, i) => { const a = i / n * PI2; return [Math.sin(a) * 1.62, -.03, Math.cos(a) * 1.62]; });
  for (const [y, k, metal] of [[-.2, .97], [-.24, .955, 1], [-.5, .9], [-.78, .7], [-.81, .68, 1], [-1.12, .57], [-1.42, .36], [-1.45, .34, 1], [-2.25, .012]]) { const nx = Array.from({ length: n }, (_, i) => { const a = i / n * PI2, q = 1.62 * k * (metal ? 1 : (i % 2 ? 1.035 : .955) + r() * .02); return [Math.sin(a) * q, y, Math.cos(a) * q]; }); nx.push(nx[0]);
    for (let i = 0; i < n; i++) m.quad(prev[i+1], prev[i], nx[i], nx[i+1], metal ? inlay : ONYX, metal ? METAL : POLISH, metal ? .02 : .5); prev = nx; }
  for (let i = 0; i < 8; i++) { const a = i / 8 * PI2 + .2, q = 1.02; m.set(M(T(Math.sin(a) * q, -.98 - (i % 2) * .12, Math.cos(a) * q), S(.2 + (i % 2) * .08))).gem(gem, POLISH).set(M(T(Math.sin(a) * q, -.88 - (i % 2) * .12, Math.cos(a) * q))).tube(.008, .008, 0, .3, 4, inlay, METAL); } m.set();
}

/* ---- the three worlds. A new group without its own world gets the crystal one ---- */
/* ---- each app has its own piece, standing on its group's island. put(...) places the next shape inside the piece.
   A new app without a piece here gets a cut stone on a stand; add one by its lower-case name. ---- */
const PIECES = {
  /* VisaSched: a fine watch that tells the real time */
  visasched(m, put, parts, B) {
    put().lathe([[.46, 0], [.46, .05], [.33, .1], [.27, .16], [.27, .26]], 32, GOLD, METAL);
    put(T(0, 1.02, 0)).torus(.78, .08, 64, 12, GOLD, METAL); put(T(0, 1.02, .05)).torus(.68, .028, 64, 8, PLAT, METAL);
    put(T(0, 1.02, -.06), RX(Math.PI / 2)).lathe([[.76, -.08], [.76, .07], [0, .07]], 48, "#0a3d28", POLISH);
    put(T(.86, 1.02, 0), RZ(-Math.PI / 2)).tube(.07, .07, 0, .13, 14, GOLD, METAL);
    for (let i = 0; i < 60; i++) put(T(0, 1.02, .02), RZ(i * PI2 / 60), T(0, i % 5 ? .6 : .49, 0)).box(i % 5 ? .01 : i % 15 ? .034 : .066, i % 5 ? .033 : .14, .03, i % 5 ? PLAT : GOLD, i % 5 ? .5 : METAL);
    const hand = (w, l, c, g) => Mesh(3).set(T(0, -.09, 0)).box(w, l, .025, c, g);
    const now = () => { const d = new Date(); return d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds() + d.getMilliseconds() / 1000; };
    parts.push({ m: hand(.066, .45, PLAT, .55), at: () => M(B, T(0, 1.02, .06), RZ(-now() / 43200 * PI2)) }, { m: hand(.045, .65, PLAT, .6), at: () => M(B, T(0, 1.02, .085), RZ(-now() / 3600 * PI2)) }, { m: hand(.016, .7, "#ffcf6a", .9), at: () => M(B, T(0, 1.02, .11), RZ(-now() / 60 * PI2)) },
      { m: Mesh(4).set(RX(Math.PI / 2)).tube(.042, .03, 0, .05, 16, GOLD, METAL), at: () => M(B, T(0, 1.02, .1)) }); },
  /* VisaKeep: the calendar and the family car */
  visakeep(m, put) { const C = M(T(-.06, 0, -.14), RX(-.16));
    put(C).box(.72, .64, .07, PLAT, METAL); put(C, T(0, .5, .03)).box(.72, .14, .05, GOLD, METAL);
    for (const x of [-.2, .2]) put(C, T(x, .64, .02), RY(Math.PI / 2)).torus(.055, .014, 16, 6, GOLD, METAL);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const hit = i === 3 && j === 1; put(C, T((i - 2) * .13, .07 + j * .14, .042)).box(.09, .09, .02, hit ? "#2fd68c" : ONYX, hit ? .85 : POLISH); }
    const K = M(T(.1, .0, .42), RY(.25)); put(K, T(0, .07, 0)).box(.66, .12, .28, GOLD, METAL); put(K, T(-.02, .19, 0)).box(.36, .11, .25, ONYX, POLISH); put(K, T(-.02, .3, 0)).box(.31, .025, .24, GOLD, METAL);
    for (const x of [-.2, .2]) for (const z of [-.14, .1]) { put(K, T(x, .075, z), RX(Math.PI / 2)).tube(.075, .075, 0, .045, 16, ONYX, POLISH); put(K, T(x, .075, z), RX(Math.PI / 2)).tube(.04, .04, -.004, .05, 12, PLAT, METAL); }
    for (const z of [-.09, .09]) put(K, T(.33, .1, z)).box(.015, .045, .06, "#fff3cf", 1); },
  /* VisaReport: the megaphone */
  visareport(m, put) { put().lathe([[.24, 0], [.24, .04], [.05, .08], [.04, .4]], 20, PLAT, METAL); const C = M(T(-.16, .5, 0), RY(-.35), RZ(-Math.PI / 2 + .28));
    put(C).lathe([[0, -.06], [.1, -.06], [.12, -.02], [.12, .16], [.14, .18], [.17, .34], [.31, .62], [.34, .64], [.34, .67], [.29, .65], [.12, .3], [0, .28]], 32, GOLD, METAL); put(C, T(0, .02, 0)).lathe([[.12, 0], [.145, .01], [.145, .09], [.12, .1]], 28, PLAT, METAL); put(C, T(0, .3, 0)).tube(.05, .04, 0, .16, 12, "#2fd68c", .7);
    [.44, .58].forEach((r, i) => put(C, T(0, .52, 0), RY(0)).torus(r, .014, 14, 6, "#ffe7ad", .8, Math.PI / 2 - .42, Math.PI / 2 + .42)); },
  /* VisaPlay: the play medallion */
  visaplay(m, put) { put().lathe([[.42, 0], [.42, .05], [.3, .1], [.22, .16], [.22, .3]], 32, PLAT, METAL); const C = T(0, .95, 0);
    put(C).torus(.68, .075, 64, 12, GOLD, METAL); put(C, T(0, 0, .04)).torus(.58, .022, 64, 8, PLAT, METAL); put(C, T(0, 0, -.05), RX(Math.PI / 2)).lathe([[.66, -.05], [.66, .06], [0, .06]], 48, "#0a3d28", POLISH);
    const P3 = [[-.2, -.31], [.36, 0], [-.2, .31]], f = z => P3.map(p => [...p, z]); put(C); m.tri(...f(.16), GOLD, METAL, .02); for (let i = 0; i < 3; i++) { const a = P3[i], b = P3[(i + 1) % 3]; m.quad([...a, .02], [...b, .02], [...b, .16], [...a, .16], "#ffe09a", METAL, .02); }
    for (let i = 0; i < 24; i++) { const a = i / 24 * PI2; put(C, T(Math.sin(a) * .68, Math.cos(a) * .68, .07), RX(Math.PI / 2), S(.075)).gem("#ffffff", .55); } },
  /* VisaCook: a pot, and tonight's dish under its cover */
  visacook(m, put) { const C = T(-.16, 0, -.2); put(C).lathe([[.27, 0], [.31, .03], [.32, .32], [.345, .33], [.345, .355], [.3, .41], [.15, .47], [.05, .49], [.03, .53], [.06, .56], [.05, .6], [0, .61]], 36, PLAT, METAL); put(C, T(0, .3, 0)).lathe([[.32, 0], [.34, .01], [.34, .04], [.32, .05]], 36, GOLD, METAL);
    for (const x of [-1, 1]) put(C, T(x * .36, .22, 0), RX(Math.PI / 2)).torus(.07, .02, 18, 8, GOLD, METAL);
    const D = T(.2, 0, .36); put(D).lathe([[.22, 0], [.24, .015], [.43, .05], [.44, .065], [.42, .07], [.24, .045], [0, .045]], 40, PLAT, METAL); put(D).lathe([[.32, .05], [.33, .08], [.31, .17], [.25, .26], [.14, .33], [.05, .35], [.03, .37], [.05, .4], [.04, .43], [0, .44]], 36, GOLD, METAL); },
  /* VisaPdf: a page and a pen */
  visapdf(m, put) { const C = M(T(-.06, 0, -.05), RX(-.14)); put(C, T(-.05, 0, -.07), RZ(.07)).box(.58, .78, .025, GOLD, METAL); put(C).box(.58, .78, .03, "#efe6d4", POLISH); put(C, T(-.12, .62, .02)).box(.24, .06, .02, EMER, POLISH);
    for (let i = 0; i < 5; i++) put(C, T(i === 4 ? -.1 : 0, .52 - i * .075, .02)).box(i === 4 ? .24 : .44, .018, .015, "#7b6a4a", 0); put(C, T(-.08, .09, .02), RZ(-.12)).box(.2, .014, .018, GOLD, METAL); put(C, T(.02, .1, .02), RZ(.5)).box(.014, .09, .018, GOLD, METAL);
    put(T(.12, .02, .22), RZ(-.62), RX(-.18)).tube(0, .035, 0, .1, 12, GOLD, METAL).tube(.035, .042, .1, .42, 14, ONYX, POLISH).tube(.046, .046, .42, .45, 14, GOLD, METAL).tube(.042, .034, .45, .7, 14, ONYX, POLISH).tube(.034, 0, .7, .73, 14, GOLD, METAL); },
  /* VisaSense: the battery, charging */
  visasense(m, put, parts, B) { put().lathe([[.25, 0], [.25, .07], [.22, .09], [0, .09]], 32, PLAT, METAL); put(T(0, .72, 0)).lathe([[.0, 0], [.22, 0], [.25, .02], [.25, .08], [.1, .09], [.1, .15], [0, .15]], 32, PLAT, METAL); put(T(0, .81, 0)).lathe([[.1, 0], [.105, .01], [.105, .05], [.1, .06]], 24, GOLD, METAL);
    for (let i = 0; i < 6; i++) { const a = i / 6 * PI2; put(T(Math.sin(a) * .225, .08, Math.cos(a) * .225)).tube(.014, .014, 0, .65, 8, GOLD, METAL); }
    for (let i = 0; i < 4; i++) parts.push({ m: Mesh(5).lathe([[0, 0], [.17, 0], [.185, .015], [.185, .115], [.17, .13], [0, .13]], 28, "#2fd68c", .8), at: t => M(B, T(0, .115 + i * .15, 0), S(i <= (t * .9) % 5.5 ? 1 : .35, 1, i <= (t * .9) % 5.5 ? 1 : .35)) }); },
  /* VisaRelax: gold against platinum on a stone board */
  visarelax(m, put, parts, B) {
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) put(T((i - 2) * .27, .03, (j - 2) * .27)).box(.27, .03, .27, (i + j) % 2 ? "#d8cdb8" : "#0f0e10", POLISH); put().box(1.45, .035, 1.45, GOLD, METAL);
    const foot = [[.24, 0], [.24, .05], [.2, .09], [.21, .13], [.13, .2], [.085, .34]], man = (x, z, k, ...q) => put(T(x, .06, z), S(k), ...q);
    man(-.16, -.1, 1.3).lathe([...foot, [.07, .72], [.15, .78], [.15, .81], [.09, .85], [.15, 1.06], [.13, 1.09], [.05, 1.13], [0, 1.14]], 32, GOLD, METAL); man(-.16, -.1, 1.3, T(0, 1.12, 0)).box(.045, .2, .045, GOLD, METAL); man(-.16, -.1, 1.3, T(0, 1.19, 0)).box(.14, .045, .045, GOLD, METAL);
    man(.36, -.26, 1.18).lathe([...foot, [.065, .66], [.14, .72], [.14, .75], [.08, .79], [.17, 1.0], [.1, .98], [.04, 1.03], [0, 1.04]], 32, PLAT, METAL); man(.36, -.26, 1.18, T(0, 1.06, 0)).lathe([[0, -.03], [.045, .01], [.03, .05], [0, .06]], 14, PLAT, METAL); for (let i = 0; i < 8; i++) { const a = i / 8 * PI2; man(.36, -.26, 1.18, T(Math.sin(a) * .155, .99, Math.cos(a) * .155)).tube(.024, 0, 0, .1, 6, PLAT, METAL); }
    const pawn = [...foot, [.06, .42], [.12, .46], [.06, .49], [.1, .54], [.115, .6], [.1, .67], [.05, .71], [0, .72]]; man(-.5, .3, .8).lathe(pawn, 24, PLAT, METAL); man(.45, .36, .8).lathe(pawn, 24, GOLD, METAL); },
  /* VisaCode: </> on a screen */
  visacode(m, put) { put().lathe([[.24, 0], [.24, .03], [.05, .06], [.045, .22]], 20, PLAT, METAL); const C = M(T(0, .2, .02), RX(-.1)); put(C).box(.92, .62, .05, PLAT, METAL); put(C, T(0, .035, .015)).box(.85, .55, .045, "#0b120e", POLISH);
    const bar = (x, y, a, l) => put(C, T(x, y, .05), RZ(a), T(0, -l / 2, 0)).box(.05, l, .03, "#ffcf6a", .85); bar(-.23, .37, -.75, .2); bar(-.23, .25, .75, .2); bar(0, .31, -.3, .36); bar(.23, .37, .75, .2); bar(.23, .25, -.75, .2); },
  /* VisaKids: counting beads */
  visakids(m, put) { put(T(0, 0, 0)).box(.92, .06, .2, GOLD, METAL); for (const x of [-.42, .42]) put(T(x, .05, 0)).box(.055, .72, .07, GOLD, METAL); put(T(0, .75, 0)).box(.94, .055, .09, GOLD, METAL);
    [[1, "#17a868"], [3, PLAT], [2, ROSE], [4, GOLD]].forEach(([left, c], j) => { const y = .17 + j * .155; put(T(-.42, y, 0), RZ(-Math.PI / 2)).tube(.011, .011, 0, .84, 8, PLAT, METAL);
      for (let i = 0; i < 5; i++) put(T(i < left ? -.35 + i * .092 : .35 - (4 - i) * .092, y, 0), RZ(-Math.PI / 2)).lathe([[.02, -.043], [.055, -.03], [.07, 0], [.055, .03], [.02, .043]], 16, c, j ? METAL : POLISH); }); },
  other(m, put) { put().lathe([[.2, 0], [.2, .05], [.06, .1], [.05, .22], [.13, .26], [0, .26]], 24, GOLD, METAL); put(T(0, .5, 0), S(.5)).gem("#f4f8ff", POLISH); }
};
/* where the pieces stand: x, z, turn, size. The first app of a group gets the middle */
const SLOTS = [[0, -.32, 0, 1], [-.95, .5, .42, .92], [.95, .5, -.42, .92], [0, 1.0, 0, .8], [-1.05, -.6, .5, .75], [1.05, -.6, -.5, .75]];
const stone = (top, inlay, gem) => apps => { const m = Mesh(11), parts = []; ground(m, top, inlay, gem);
  apps.slice(0, SLOTS.length).forEach((a, i) => { const [x, z, r, k] = SLOTS[i], B = M(T(x, .1, z), RY(r), S(k)); (PIECES[a.name.toLowerCase()] || PIECES.other)(m, (...q) => m.set(q.length ? M(B, ...q) : B), parts, B); }); m.set(); return { m, parts }; };
const WORLDS = {
  day: { tint: "#ffbf5e", build: stone("#17130f", GOLD, "#fff4d8") },
  tools: { tint: "#58d39b", build: stone("#0a2a1e", PLAT, "#2fd68c") },
  learn: { tint: "#e9e2d2", build: stone("#15141a", GOLD, "#f4f8ff") },
  other: { tint: "#e8c98a", build: stone("#17130f", PLAT, "#fff4d8") }
};

/* ---- shaders ---- */
const P = "precision highp float;";
const SKY_V = "attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
const SKY_F = P + `varying vec2 u;uniform float t,asp,flash;uniform vec3 tint;uniform vec2 c,par;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
void main(){vec2 q=vec2(u.x*asp,u.y)+par*.02;
 vec3 col=mix(vec3(.045,.036,.024),vec3(.012,.011,.012),smoothstep(.05,.8,u.y));
 for(int i=0;i<3;i++){float f=float(i);
  float w=fb(vec2(q.x*(1.1+f*.4)+t*.035*(1.+f*.5)+f*9.,t*.04+f*3.));
  float y0=.42+f*.13+(w-.5)*.55, d=u.y-y0;
  float ray=.55+.45*n(vec2(q.x*(16.+f*7.)+w*9.+t*.25,t*.18));
  float a=(d>0.?exp(-d*4.6):exp(d*26.))*ray*smoothstep(.2,.62,w+.12);
  vec3 lo=i==1?tint*.75:vec3(.95,.62,.2), hi=i==2?vec3(.05,.34,.2):mix(vec3(.42,.2,.05),tint*.5,.4);
  col+=mix(lo,hi,clamp(d*2.6,0.,1.))*a*(.36-f*.07);}
 vec2 g=vec2((u.x-c.x)*asp,u.y-c.y);float r=length(g);
 col+=tint*(.2+flash*.45)*exp(-r*r*7.)+tint*flash*.5*exp(-pow((r-(1.-flash)*1.1)*9.,2.));
 float cl=fb(vec2(q.x*2.2+t*.03,u.y*5.-t*.012)),c2=fb(vec2(q.x*4.-t*.05,u.y*9.+3.));
 float m=smoothstep(.34,-.02,u.y-(cl-.5)*.42);
 vec3 cc=mix(vec3(.022,.018,.013),mix(vec3(.30,.21,.10),tint*.6,.35),pow(cl*.65+c2*.45,2.2)*(.65+.8*exp(-r*r*3.)));
 col=mix(col,cc,m*.9);
 col+=(h(u*917.+t)-.5)*.014;gl_FragColor=vec4(col,1.);}`;
const COPY_F = P + "varying vec2 u;uniform sampler2D s;void main(){gl_FragColor=texture2D(s,u);}";
const LIT_V = "attribute vec3 p,n,k;attribute float g;uniform mat4 vp,m;uniform vec4 fit;varying vec3 N,K,W;varying float G;void main(){vec4 w=m*vec4(p,1.);W=w.xyz;N=mat3(m)*n;K=k;G=g;gl_Position=vp*w;gl_Position.xy=gl_Position.xy*fit.xy+fit.zw*gl_Position.w;}";
const LIT_F = P + `varying vec3 N,K,W;varying float G;uniform vec3 eye,tint;uniform float dim,add,t;
vec3 room(vec3 r){float a=dot(r,normalize(vec3(-.5,.62,.6))),b=dot(r,normalize(vec3(.9,.25,.35))),c=dot(r,normalize(vec3(.1,.2,-1.)));
 return vec3(.05,.047,.045)+vec3(.30,.29,.28)*smoothstep(-.3,1.,r.y)+vec3(1.9,1.8,1.65)*smoothstep(.62,.86,a)+vec3(1.1,.95,.75)*smoothstep(.78,.92,b)+vec3(.5)*smoothstep(.75,.95,c)+vec3(.55,.5,.42)*smoothstep(.10,.0,abs(r.y-.12))+vec3(.34,.2,.08)*max(-r.y,0.)+tint*.12;}
void main(){vec3 n=normalize(N),v=normalize(eye-W);float key=max(dot(n,normalize(vec3(-.55,.75,.6))),0.),bk=max(dot(n,normalize(vec3(.8,.15,-.5))),0.);
 float rim=pow(1.-max(dot(n,v),0.),3.);vec3 c=K*K;
 vec3 l=c*(vec3(.2,.19,.18)+vec3(1.3,1.12,.86)*key+tint*bk*.9+vec3(.12,.2,.2)*max(-n.y,0.))+tint*rim*.38;
 l=mix(l,c*1.5+tint*.06,G*(.9+.1*sin(t*2.+W.x*4.)));
 if(G<-.5){vec3 e=room(reflect(-v,n));float fr=pow(1.-max(dot(n,v),0.),4.);l=G>-1.5?c*(e*1.25+.10+key*.35)+e*fr*.35:c*(.3+key*.8)+e*(.035+fr*.3)+e*c*.6;}
 l=l/(l*.35+.8);l=pow(l,vec3(1./2.05));
 l=mix(l,vec3(.045,.04,.034)+tint*.08,dim);gl_FragColor=add>0.?vec4(l*add*(1.-dim),0.):vec4(l,1.);}`;
const TILE_V = "attribute vec2 p;uniform mat4 vp,m;uniform vec4 fit;uniform float z;varying vec2 u;void main(){u=p;gl_Position=vp*m*vec4(p,z,1.);gl_Position.xy=gl_Position.xy*fit.xy+fit.zw*gl_Position.w;}";
const TILE_F = P + `varying vec2 u;uniform sampler2D s;uniform float z,t,dim,hot,face;uniform vec3 tint;
void main(){vec2 q=abs(u)-.5;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.48;
 if(z<-.5){gl_FragColor=vec4(tint*exp(-max(length(u)-.75,0.)*3.6)*(.34+hot*.5)*(1.-dim)*smoothstep(2.2,1.,length(u)),0.);return;}
 float a=1.-smoothstep(-.02,.02,d);if(a<.5)discard;
 if(face<.5){gl_FragColor=vec4(vec3(.62,.36,.08)*(1.-dim*.7),1.);return;}
 vec3 c=texture2D(s,vec2(u.x*.5+.5,.5-u.y*.5)).rgb;
 float sw=u.x*.8+u.y*.6-mod(t*.9,7.)+2.5;c+=vec3(1.,.95,.8)*exp(-sw*sw*26.)*.55+vec3(.16)*smoothstep(-.1,1.,u.y)*smoothstep(1.3,.2,length(u-vec2(0.,1.)));
 c=mix(c,vec3(1.,.83,.32),smoothstep(-.10,-.05,d)*(.75+hot*.25));gl_FragColor=vec4(mix(c,vec3(.045,.04,.034),dim*.62),1.);}`;
/* kinds: 0 star, 1 firefly, 2 falling light, 3 running dots, 4 spark (moved by the page) */
const DOT_V = `attribute vec4 a,b;uniform mat4 vp,m;uniform vec4 fit;uniform float t,px,kind,asp;uniform vec2 par;varying float A;varying vec3 C;uniform vec3 tint;
void main(){A=1.;C=tint;if(kind<.5){vec2 q=a.xy+par*.012*a.z;gl_Position=vec4(q,.999,1.);A=(.35+.65*pow(.5+.5*sin(t*(1.+b.x*2.)+b.y*40.),2.))*a.w;C=mix(vec3(1.),vec3(1.,.85,.55),b.z);gl_PointSize=(1.2+a.z*2.6)*px;return;}
 vec3 p;float s=1.;
 if(kind<1.5){float w=t*(.12+b.x*.25)+b.y*6.28;p=vec3(cos(w)*(1.+a.x*2.2),a.y*3.6-1.5+sin(t*.7+b.z*6.)*.3,sin(w)*(1.+a.x*2.2));A=.25+.75*pow(.5+.5*sin(t*(1.+b.w*2.)+b.z*9.),2.);s=5.+a.z*7.;}
 else if(kind<2.5){float f=fract(t*(.13+b.x*.09)+b.y);float an=a.x;p=vec3(sin(an)*(1.58+f*.16+a.y*.08),-.05-f*f*2.8,cos(an)*(1.58+f*.16+a.y*.08));A=(1.-f)*smoothstep(0.,.08,f)*.85;s=5.+a.z*5.;C=mix(tint,vec3(1.),.45);}
 else if(kind<3.5){float w=a.x+t*.35;p=vec3(cos(w)*a.y,a.z+sin(w*2.)*.05,sin(w)*a.y);s=13.;C=vec3(1.,.8,.25);A=.7+.3*sin(a.x*6.+t*4.);}
 else{p=a.xyz;A=a.w;s=b.x;C=b.yzw;}
 vec4 w=m*vec4(p,1.);gl_Position=vp*w;gl_PointSize=s*px*9./gl_Position.w;gl_Position.xy=gl_Position.xy*fit.xy+fit.zw*gl_Position.w;}`;
const DOT_F = P + "varying float A;varying vec3 C;void main(){float r=length(gl_PointCoord-.5)*2.;float g=exp(-r*r*4.5)+.7*smoothstep(.34,.1,r);gl_FragColor=vec4(C*g*A*smoothstep(1.,.7,r),0.);}";

window.VisaWorld = function (canvas, stage, groups, opt) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: true, powerPreference: "high-performance", failIfMajorPerformanceCaveat: false });
  if (!gl) return null;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function prog(vs, fs) { const p = gl.createProgram();
    for (const [ty, s] of [[gl.VERTEX_SHADER, "precision highp float;" + vs], [gl.FRAGMENT_SHADER, fs]]) { const sh = gl.createShader(ty); gl.shaderSource(sh, s); gl.compileShader(sh); if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh)); gl.attachShader(p, sh); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}, a = {}; for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i--;) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } for (let i = gl.getProgramParameter(p, gl.ACTIVE_ATTRIBUTES); i--;) { const n = gl.getActiveAttrib(p, i).name; a[n] = gl.getAttribLocation(p, n); }
    return { p, u, a }; }
  let sky, copy, lit, tile, dot; try { sky = prog(SKY_V, SKY_F); copy = prog(SKY_V, COPY_F); lit = prog(LIT_V, LIT_F); tile = prog(TILE_V, TILE_F); dot = prog(DOT_V, DOT_F); } catch (e) { console.warn("World off:", e.message); return null; }
  const buf = (d, dyn) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), dyn ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); return b; };
  const on = new Set();
  function use(pr, b, spec, stride) { gl.useProgram(pr.p); gl.bindBuffer(gl.ARRAY_BUFFER, b); const want = new Set(); let off = 0;
    for (const [n, k] of spec) { const l = pr.a[n]; if (l !== undefined) { want.add(l); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, k, gl.FLOAT, false, stride * 4, off * 4); } off += k; }
    for (const l of on) if (!want.has(l)) gl.disableVertexAttribArray(l); on.clear(); want.forEach(l => on.add(l)); }
  const quad = buf([-1,-1, 1,-1, -1,1, 1,1]), tileBuf = buf([-2.2,-2.2, 2.2,-2.2, -2.2,2.2, 2.2,2.2]);
  const up = m => ({ b: buf(m.v), n: m.v.length / 10 });
  const isles = groups.map((g, i) => { const w = WORLDS[g.id] || WORLDS.other, d = w.build(g.apps); return { g, tint: hex(w.tint), mesh: up(d.m), parts: d.parts.map(p => ({ ...p, mesh: up(p.m) })), i }; });
  const tex = {}, blank = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, blank); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([220, 140, 40, 255]));
  groups.forEach(g => g.apps.forEach(a => { if (tex[a.icon]) return; tex[a.icon] = blank; const im = new Image(); im.onload = () => { const c = document.createElement("canvas"); c.width = c.height = 256; c.getContext("2d").drawImage(im, 0, 0, 256, 256);
    const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); tex[a.icon] = x; if (still) draw(); }; im.src = a.icon; }));
  const r = rng(99), many = (n, f) => { const o = []; for (let i = 0; i < n; i++) o.push(...f(i)); return { b: buf(o), n }; };
  const stars = many(260, () => [r()*2-1, r()*1.5-.5, r()*r(), .4+r()*.6, r(), r(), r(), 0]), flies = many(46, () => [r(), r(), r(), 0, r(), r(), r(), r()]);
  const fall = many(120, () => { const s = [.5, 2.4, 4.3][Math.floor(r()*3)]; return [s + (r()-.5)*.5, r(), r(), 0, r(), r(), 0, 0]; }), ring = many(56, i => [i/56*PI2, 2.0, -.18, 0, 0, 0, 0, 0]);
  const SP = 220, sparks = Array.from({ length: SP }, () => ({ l: 0 })), spArr = new Float32Array(SP * 8), spBuf = buf(spArr, true); let spI = 0;
  function spark(p, v, l, s, c) { Object.assign(sparks[spI = (spI + 1) % SP], { p: [...p], v, l, L: l, s, c }); }
  let fbo = gl.createFramebuffer(), ft = gl.createTexture(), W = 0, H = 0, fw = 0, fh = 0, dpr = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.75 : 2), fit = [1,1,0,0], asp = 1, box = null, scaleW = 1;
  function size() { const c = canvas.getBoundingClientRect(), s = stage.getBoundingClientRect(); if (!c.width || !s.width) return false;
    const w = Math.round(c.width * dpr), h = Math.round(c.height * dpr);
    if (w !== W || h !== H) { W = canvas.width = w; H = canvas.height = h; fw = Math.max(64, Math.round(c.width / 3)); fh = Math.max(64, Math.round(c.height / 3));
      gl.bindTexture(gl.TEXTURE_2D, ft); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, fw, fh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, ft, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null); }
    asp = s.width / s.height; fit = [s.width / c.width, s.height / c.height, (s.left + s.width / 2 - c.left) / c.width * 2 - 1, 1 - (s.top + s.height / 2 - c.top) / c.height * 2]; box = s; scaleW = s.height / 620; return true; }
  let sel = 0, turn = still ? 0 : -1.6, goal = 0, flash = 0, hot = null, t = 20, last = 0, intro = still ? 1 : 0, par = [0, 0], ptr = [0, 0], tint = [...isles[0].tint], hits = [], vp = I(), eye = [0, 0, 0], N = isles.length;
  const depthOf = i => { let a = (i - turn) * PI2 / N; return a; };
  function place(o) { const a = depthOf(o.i), R = N > 1 ? 3.7 : 0, k = (1 - Math.cos(a)) / 2, rise = 1 - Math.pow(1 - clamp(intro * 1.5 - o.i * .22, 0, 1), 3);
    o.k = k; return M(T(Math.sin(a) * R * (asp < 1.02 ? .86 : 1.06), .0 + k * 1.75 + Math.sin(t * .8 + o.i * 2.1) * .1 - (1 - rise) * 6, Math.cos(a) * R - R), RY(Math.sin(t * .35 + o.i) * .22 + ptr[0] * .22), RX(ptr[1] * .05), S(mix(1, .8, k))); }
  function draw() {
    if (!size()) return; gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
    /* sky, small then stretched: soft anyway, and light work for a phone */
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, fw, fh); use(sky, quad, [["p", 2]], 2); let u = sky.u;
    gl.uniform1f(u.t, t); gl.uniform1f(u.asp, W / H); gl.uniform1f(u.flash, flash); gl.uniform3fv(u.tint, tint); gl.uniform2f(u.c, fit[2] * .5 + .5, fit[3] * .5 + .5); gl.uniform2f(u.par, par[0], par[1]); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.clear(gl.DEPTH_BUFFER_BIT); use(copy, quad, [["p", 2]], 2); gl.bindTexture(gl.TEXTURE_2D, ft); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    const f = 1 / Math.tan(.33), zoom = Math.max(1, 1.02 / asp), D = 8.5 * zoom + flash * .8; eye = [par[0] * .7, 2.3 + par[1] * .4, D];
    const pitch = Math.atan2(eye[1] - .35, D), proj = [f / asp,0,0,0, 0,f,0,0, 0,0,-(60 + 1) / 59,-1, 0,0,-120 / 59,0]; vp = M(proj, RX(pitch), RY(-Math.atan2(eye[0], D)), T(-eye[0], -eye[1], -eye[2]));
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); const pxs = dpr;
    const dots = (set, kind, m, c, size = 1) => { use(dot, set.b, [["a", 4], ["b", 4]], 8); const u = dot.u; gl.uniformMatrix4fv(u.vp, false, vp); gl.uniformMatrix4fv(u.m, false, m); gl.uniform4fv(u.fit, fit); gl.uniform1f(u.t, t); gl.uniform1f(u.px, pxs * size * (kind ? clamp(scaleW, .6, 1.15) : 1)); gl.uniform1f(u.kind, kind); gl.uniform2f(u.par, par[0], par[1]); gl.uniform3fv(u.tint, c); gl.drawArrays(gl.POINTS, 0, set.n); };
    dots(stars, 0, I(), tint); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
    hits = []; const ms = isles.map(place), solid = (mesh, m, o, add = 0) => { use(lit, mesh.b, [["p", 3], ["n", 3], ["k", 3], ["g", 1]], 10); const u = lit.u; gl.uniformMatrix4fv(u.vp, false, vp); gl.uniformMatrix4fv(u.m, false, m); gl.uniform4fv(u.fit, fit); gl.uniform3fv(u.eye, eye); gl.uniform3fv(u.tint, o.tint); gl.uniform1f(u.dim, o.k * .42); gl.uniform1f(u.add, add); gl.uniform1f(u.t, t); gl.drawArrays(gl.TRIANGLES, 0, mesh.n); };
    gl.disable(gl.BLEND); isles.forEach((o, i) => { solid(o.mesh, ms[i], o); o.parts.forEach(p => { if (!p.add) { if (p.m && p.at) { gl.disable(gl.CULL_FACE); solid(p.mesh, mul(ms[i], p.at(t)), o); gl.enable(gl.CULL_FACE); } } }); });
    const scr = p => { const c = at(vp, p); return [(c[0] / c[3] * fit[0] + fit[2]) * .5 + .5, .5 - (c[1] / c[3] * fit[1] + fit[3]) * .5, c[3]]; };
    gl.disable(gl.CULL_FACE); const tiles = [];
    isles.forEach((o, i) => { const n = o.g.apps.length; hits.push({ isle: i, s: scr(at(ms[i], [0, .5, 0])), r: .235 });
      o.g.apps.forEach((a, j) => { const rows = Math.ceil(n / 8), row = j % rows, cnt = Math.ceil((n - row) / rows), w = Math.floor(j / rows) / cnt * PI2 + t * .22 * (row % 2 ? -1 : 1) + o.i + row, h = hot === a ? 1 : 0; o.hot = o.hot || {}; const hk = o.hot[a.id || j] = mix(o.hot[a.id || j] || 0, h, .14);
        const rad = 2.3 + row * .35, c = at(ms[i], [Math.sin(w) * rad, .6 - Math.cos(w) * .92 + row * .7 + Math.sin(t * 1.1 + j * 1.9) * .08, Math.cos(w) * rad * .82]);
        const s = (.39 - Math.min(.12, Math.max(0, n - 8) * .012)) * (1 + hk * .4) * mix(1, .8, o.k); tiles.push({ a, o, c, hk, s, m: M(T(c[0], c[1], c[2]), RY(Math.sin(w) * .5 + Math.sin(t * .9 + j) * .12), RX(Math.sin(t * .7 + j * 2) * .1), S(s)) });
        hits.push({ app: a, isle: i, s: scr(c), r: .06 }); }); });
    tiles.sort((p, q) => p.c[2] - q.c[2]);
    const one = (q, z, face) => { const u = tile.u; gl.uniform1f(u.z, z); gl.uniform1f(u.face, face); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
    use(tile, tileBuf, [["p", 2]], 2); gl.uniformMatrix4fv(tile.u.vp, false, vp); gl.uniform4fv(tile.u.fit, fit);
    for (const q of tiles) { const u = tile.u; gl.uniformMatrix4fv(u.m, false, q.m); gl.uniform1f(u.t, t + q.c[0]); gl.uniform1f(u.dim, q.o.k * .7); gl.uniform1f(u.hot, q.hk); gl.uniform3fv(u.tint, q.hk > .1 ? [1, .8, .3] : q.o.tint); gl.bindTexture(gl.TEXTURE_2D, tex[q.a.icon]); for (let i = 5; i > 0; i--) one(q, -i * .06, 0); one(q, 0, 1); }
    gl.enable(gl.BLEND); gl.depthMask(false);
    for (const q of tiles) { const u = tile.u; gl.uniformMatrix4fv(u.m, false, q.m); gl.uniform1f(u.dim, q.o.k * .7); gl.uniform1f(u.hot, q.hk); gl.uniform3fv(u.tint, q.hk > .1 ? [1, .8, .3] : q.o.tint); one(q, -.7, 0); }
    isles.forEach((o, i) => { o.parts.forEach(p => p.add && solid(p.mesh, mul(ms[i], p.at(t)), o, p.add)); const c = o.tint.map(x => x * (1 - o.k * .75)); dots(fall, 2, ms[i], c); dots(flies, 1, ms[i], c); if (o.k < .5) dots(ring, 3, ms[i], c); });
    sparks.forEach((s, i) => { const k = s.l > 0 ? s.l / s.L : 0; spArr.set(k ? [...s.p, k, s.s * (.4 + k * .6), ...s.c] : [0, 0, 0, 0, 0, 0, 0, 0], i * 8); });
    gl.bindBuffer(gl.ARRAY_BUFFER, spBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, spArr); dots({ b: spBuf, n: SP }, 4, I(), tint); gl.depthMask(true);
  }
  function step(dt) { t += dt; intro = Math.min(1, intro + dt / 2.2); const e = 1 - Math.exp(-dt * 3.4); turn += (goal - turn) * e; flash *= Math.exp(-dt * 1.9); for (let i = 0; i < 2; i++) { par[i] += (ptr[i] - par[i]) * e; } tint = tint.map((x, i) => mix(x, isles[sel].tint[i], e));
    for (const s of sparks) if (s.l > 0) { s.l -= dt; for (let i = 0; i < 3; i++) { s.p[i] += s.v[i] * dt; s.v[i] *= 1 - dt * 1.3; } s.v[1] -= dt * .9; } }
  /* only runs while it is on screen; if a phone is slow it drops the sharpness, never the page */
  let seen = true, raf = 0, slow = 0, cnt = 0; const run = now => { raf = 0; if (!seen || document.hidden) return; const dt = last ? (now - last) / 1000 : .016; last = now; step(Math.min(dt, .05)); draw(); if (++cnt > 40) { slow = mix(slow, dt, .06); if (slow > .034 && dpr > .8) { dpr = Math.max(.8, dpr * .8); slow = .016; cnt = 0; } } raf = requestAnimationFrame(run); };
  const go = () => { if (still) { turn = goal; tint = [...isles[sel].tint]; flash = 0; draw(); } else if (!raf && seen && !document.hidden) { last = 0; raf = requestAnimationFrame(run); } };
  new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; go(); }).observe(canvas); document.addEventListener("visibilitychange", go); addEventListener("resize", () => still && draw());
  canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); seen = false; canvas.closest(".hero").classList.remove("world"); });
  function select(i, quiet) { const d = ((i - goal) % N + N + N / 2) % N - N / 2; goal += Math.round(d); const was = sel; sel = i; if (!quiet && was !== i && !still) { flash = 1; const c = isles[i].tint; for (let k = 0; k < 110; k++) { const a = r() * PI2, b = (r() - .3) * 1.6, v = 1.5 + r() * 3.6; spark([0, .6, .6], [Math.cos(a) * v, b * v * .8 + .6, Math.sin(a) * v * .6], .9 + r() * 1.1, 6 + r() * 12, r() > .4 ? c : [1, .85, .4]); } } go(); }
  /* touch: tap an island = that group, tap an icon = that app, swipe = next island */
  const find = e => { const c = canvas.getBoundingClientRect(), x = e.clientX - c.left, y = e.clientY - c.top; let best = null; for (const h of hits) { const d = Math.hypot(h.s[0] * c.width - x, h.s[1] * c.height - y) / box.height, k = 9.4 / h.s[2]; if (d < h.r * k * (e.pointerType === "touch" && h.app ? 1.25 : 1)) { const score = (h.app ? 0 : 100) + h.s[2]; if (!best || score < best.score) best = { ...h, score }; } } return best; };
  let down = null;
  const move = e => { const c = canvas.getBoundingClientRect(), x = (e.clientX - c.left) / c.width * 2 - 1, y = 1 - (e.clientY - c.top) / c.height * 2; if (y < -1 || y > 1) return; if (e.pointerType !== "touch") ptr = [x, y];
    if (box && !still && c.width) { const q = [(x - fit[2]) / fit[0], (y - fit[3]) / fit[1]], k = 6.9 * Math.tan(.33) * Math.max(1, 1.02 / asp); spark([q[0] * asp * k + par[0] * .7, q[1] * k + .95, 2.4], [(r() - .5) * .5, r() * .5, 0], .5 + r() * .5, 3 + r() * 6, r() > .5 ? [1, .85, .4] : tint); } };
  canvas.closest(".hero").addEventListener("pointermove", move, { passive: true });
  stage.addEventListener("pointermove", e => { if (e.pointerType === "touch") return; const h = find(e); hot = h && h.app || null; stage.style.cursor = h ? "pointer" : ""; opt.label && opt.label(hot, h && h.s); });
  stage.addEventListener("pointerleave", () => { hot = null; opt.label && opt.label(null); });
  stage.addEventListener("pointerdown", e => { down = [e.clientX, e.clientY]; });
  stage.addEventListener("pointerup", e => { if (!down) return; const dx = e.clientX - down[0], dy = e.clientY - down[1]; down = null; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) return opt.onSelect((sel + (dx < 0 ? 1 : N - 1)) % N);
    if (Math.hypot(dx, dy) > 12) return; const h = find(e); if (!h) return; if (h.app && h.isle === sel) opt.onOpen(h.app); else opt.onSelect(h.isle); });
  stage.addEventListener("pointercancel", () => { down = null; });
  go(); return { select, hover(a) { hot = a; if (still) draw(); }, stats: () => ({ fps: slow ? Math.round(1 / slow) : 0, dpr, W, H, tris: Math.round(isles.reduce((s, o) => s + o.mesh.n, 0) / 3), err: gl.getError() }) };
};
})();
