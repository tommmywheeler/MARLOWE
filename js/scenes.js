// The big moving pixel pictures, 192 x 120, one for each game. Everything is drawn with hard edges, no smoothing.
const W = 192, H = 120, INK = '#1f1430', { sin, cos, abs, floor, round, PI, min, max, sqrt, hypot } = Math, TAU = PI * 2;
let c = null; const on = x => c = x;
const R = (x, y, w, h, k) => { c.fillStyle = k; c.fillRect(floor(x), floor(y), max(1, round(w)), max(1, round(h))); };
// a filled shape. p is [x, y, x, y, ...], and k can be a colour or a function of x and y
function poly(p, k, line) {
  let lo = 1e9, hi = -1e9; const n = p.length / 2; for (let i = 0; i < n; i++) { lo = min(lo, p[i * 2 + 1]); hi = max(hi, p[i * 2 + 1]); } if (typeof k === 'string') c.fillStyle = k;
  if (k) for (let y = max(0, floor(lo)); y <= min(H - 1, hi); y++) { const m = y + .5, X = []; for (let i = 0; i < n; i++) { const j = (i + 1) % n, y0 = p[i * 2 + 1], y1 = p[j * 2 + 1]; if ((y0 <= m) !== (y1 <= m)) X.push(p[i * 2] + (m - y0) / (y1 - y0) * (p[j * 2] - p[i * 2])); } X.sort((a, b) => a - b);
    for (let i = 0; i + 1 < X.length; i += 2) { const a = round(X[i]), b = round(X[i + 1]); if (b <= a) continue; if (typeof k === 'string') c.fillRect(a, y, b - a, 1); else for (let x = a; x < b; x++) { c.fillStyle = k(x, y); c.fillRect(x, y, 1, 1); } } }
  if (line) for (let i = 0; i < n; i++) { const j = (i + 1) % n; L(p[i * 2], p[i * 2 + 1], p[j * 2], p[j * 2 + 1], line === true ? INK : line); }
}
function L(x0, y0, x1, y1, k = INK, w = 1) { x0 = round(x0); y0 = round(y0); x1 = round(x1); y1 = round(y1); const n = max(abs(x1 - x0), abs(y1 - y0), 1), o = floor(w / 2); c.fillStyle = k; for (let i = 0; i <= n; i++) c.fillRect(round(x0 + (x1 - x0) * i / n) - o, round(y0 + (y1 - y0) * i / n) - o, w, w); }
function E(x, y, a, b, k, line) { if (line) E(x, y, a + 1, b + 1, line === true ? INK : line); c.fillStyle = k; for (let j = -floor(b); j <= b; j++) { const w = a * sqrt(max(0, 1 - (j / (b + .4)) ** 2)); c.fillRect(round(x - w), round(y + j), max(1, round(w * 2)), 1); } }
const bands = (cols, h, y0 = 0) => cols.forEach((k, i) => { const s = h / cols.length; R(0, y0 + i * s, W, s + 1, k); if (i) { c.fillStyle = k; for (let x = 0; x < W; x += 2) { c.fillRect(x, floor(y0 + i * s) - 1, 1, 1); if (x % 4) c.fillRect(x + 1, floor(y0 + i * s) - 2, 1, 1); } } });
const still = {}, keep = (id, f) => { if (!still[id]) { const q = document.createElement('canvas'), was = c; q.width = W; q.height = H; on(q.getContext('2d')); f(); still[id] = q; c = was; } c.drawImage(still[id], 0, 0); };   // the parts that never move are drawn once
export const BIG = {};

/* ---------- Paper Pilot: chasing the others through the great hall ---------- */
const FY = 66;                                                      // where the floor meets the back wall
const ring = (x, y, a, b, w, k, back) => { for (let i = 0; i < 24; i++) { const q = (i + .5) / 24 * TAU; if ((cos(q) < 0) !== back) continue; const a0 = i / 24 * TAU, a1 = (i + 1) / 24 * TAU, p = (r, z) => [x + cos(z) * (a + r), y + sin(z) * (b + r)]; poly([...p(-w, a0), ...p(w, a0), ...p(w, a1), ...p(-w, a1)], floor(i / 2) & 1 ? '#ffffff' : k); } for (let i = 0; i < 64; i++) { const q = i / 64 * TAU; if ((cos(q) < 0) !== back) continue; for (const r of [-w - 1, w]) R(x + cos(q) * (a + r), y + sin(q) * (b + r), 1, 1, INK); } };
// a paper plane seen from behind: nose far away, wings towards you
const plane = (x, y, s, k, d, tilt = 0, paint) => { const ct = cos(tilt), st = sin(tilt), p = (a, b) => [x + (a * ct - b * st) * s, y + (a * st + b * ct) * s], N = p(0, -11), l = p(-30, 7), r = p(30, 7), m = p(-1.5, 5), m2 = p(1.5, 5), K = p(0, 20); if (s > .3) poly([...N, ...m, ...K, ...m2], d, s > .8); else { poly([...N, ...l, ...m, ...r], k, true); return; } poly([...N, ...l, ...m], paint ? (X, Y) => paint(X, Y, 1) : d, true); poly([...N, ...r, ...m2], paint ? (X, Y) => paint(X, Y, 0) : k, true); L(...N, ...(s > .8 ? K : m), INK); };
BIG.paper = (ctx, t) => {
  on(ctx); keep('paper', () => {
    R(0, 0, W, FY, '#2c4fb4'); for (let j = 0; j < 7; j++) for (let i = 0; i < 20; i++) { const x = i * 11 + (j & 1) * 5, y = 14 + j * 8; poly([x, y - 3, x + 3, y, x, y + 3, x - 3, y], '#5b86e2'); R(x, y, 1, 1, '#9fc0ff'); }
    poly([0, 0, W, 0, W - 26, 9, 26, 9], '#e8cfd0'); for (const x of [30, 70, 110, 150]) poly([x + 6, 0, x + 14, 0, 96 + (x - 86) * .72, 9, 96 + (x - 92) * .72, 9], '#fff3dc', true); R(0, 9, W, 3, '#fff3dc'); R(0, 12, W, 1, INK);
    R(0, FY - 15, W, 15, '#b79ccb'); R(0, FY - 16, W, 2, '#fff3dc'); R(0, FY - 17, W, 1, INK); for (let i = 0; i < 16; i++) { R(i * 13 + 2, FY - 12, 9, 9, '#a78fbd'); R(i * 13 + 2, FY - 12, 9, 1, '#8d74a6'); } R(0, FY - 1, W, 1, INK);
    // the doorway, with the dining room behind it
    poly([82, 20, 128, 20, 128, FY, 82, FY], '#fff3dc', true); R(87, 25, 36, FY - 25, '#b52c3f'); for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) R(89 + i * 4 + (j & 1) * 2, 28 + j * 6, 1, 2, '#d8505f'); R(87, 25, 36, 1, INK); R(87, 25, 1, FY - 25, INK); R(122, 25, 1, FY - 25, INK); R(87, 50, 36, 1, '#7d1f30'); R(87, 51, 36, FY - 51, '#8a4a22'); R(94, 52, 22, 3, '#c98955'); R(96, 55, 2, 9, '#5a2f26'); R(112, 55, 2, 9, '#5a2f26'); L(105, 26, 105, 32, '#ffd84d'); R(99, 32, 13, 2, '#ffd84d'); for (const x of [99, 105, 111]) R(x, 30, 1, 2, '#fff6c8'); R(101, 49, 2, 3, '#4fb477'); R(108, 49, 3, 3, '#ffb02e');
    // window, painting and a suit of armour
    poly([142, 18, 168, 18, 168, 46, 142, 46], '#fff3dc', true); R(145, 21, 20, 22, '#ff9a6a'); R(145, 21, 20, 8, '#f07a9a'); R(145, 36, 20, 7, '#7a4a9c'); E(158, 34, 3, 3, '#fff0b8'); R(154, 21, 2, 22, '#fff3dc'); R(145, 31, 20, 1, '#fff3dc'); poly([137, 15, 144, 15, 142, 34, 137, 48], '#d8354a', true); poly([173, 15, 166, 15, 168, 34, 173, 48], '#d8354a', true);
    R(177, 60, 14, 9, '#c9b3d9'); R(177, 60, 14, 1, INK); R(180, 40, 8, 20, '#9fb0cc'); R(178, 42, 2, 12, '#7f93b8'); R(188, 42, 2, 12, '#7f93b8'); E(184, 35, 4, 4, '#c3d0e6', true); R(181, 35, 7, 1, INK); R(183, 26, 3, 5, '#e0362f'); R(183, 44, 2, 12, '#c3d0e6');
    // floor
    for (let y = FY; y < H; y++) { const d = (y - FY + 5) / 12, row = floor(16 / d + 60); for (let x = 0; x < W; x++) R(x, y, 1, 1, (floor((x - 96) / (d * 14) + 60.5) + row) & 1 ? '#fff3dc' : '#e8694a'); }
    poly([88, FY, 118, FY, 170, H, 40, H], (x, y) => { const k = (y - FY) / (H - FY), l = 88 - 48 * k, r = 118 + 52 * k, u = (x - l) / (r - l); return u < .06 || u > .94 ? '#ffd84d' : u < .1 || u > .9 ? '#7d1f30' : (floor(40 / (k * 12 + 1.2) + abs(u - .5) * 10) & 1) ? '#c02c42' : '#d8354a'; });
    // the staircase
    for (let i = 0; i < 9; i++) { const x = 66 - i * 7.6, y = 74 - i * 6.6; poly([-2, y - 7, x, y - 7, x + 5, y, -2, y], '#fff3dc'); R(-2, y, x + 7, 8, '#cdb8a4'); poly([-2, y - 7, x - 16, y - 7, x - 13, y, -2, y], '#d8354a'); R(-2, y, x - 11, 8, '#a8243a'); L(0, y, x + 5, y, INK); L(0, y - 7, x - 16, y - 7, '#f07a8a'); L(x + 5, y, x + 5, y + 7, INK); }
    for (let i = 0; i < 10; i++) { const x = 68 - i * 7.2, y = 74 - i * 6.3; L(x, y, x, y - 19, '#6b3520', 2); } L(70, 54, 0, -7, INK, 5); L(70, 54, 0, -7, '#a4562c', 3); R(67, 50, 7, 30, INK); R(68, 51, 5, 28, '#8a4a22'); E(70, 47, 4, 4, '#ffd84d', true);
  });
  // ceiling fan
  { const x = 124, y = 17; R(x, 0, 2, 15, '#ffb02e'); E(x + 1, y - 1, 5, 2, '#5a2f26', true); for (let i = 0; i < 4; i++) { const a = t * 5 + i * PI / 2, C = cos(a), S = sin(a); poly([x + 1 + C * 5 - S * 1.5, y + S * 1.5 - 1, x + 1 + C * 27 - S * 4, y + S * 6 - 1 + C, x + 1 + C * 27 + S * 4, y + S * 6 + 1 - C, x + 1 + C * 5 + S * 1.5, y + S * 1.5 + 1], S > 0 ? '#e0362f' : '#a8243a', true); } E(x + 1, y + 3, 3, 2, '#fff6c8', true); }
  // the far ring, rivals, boost arrows, then the near ring
  ring(105, 41, 11, 13, 1.5, '#53b8ff', true); ring(105, 41, 11, 13, 1.5, '#53b8ff', false);
  const far = [['#ffd02e', '#e0862e', .0, 98, 38], ['#53c0f0', '#2f6fc4', .5, 113, 45]]; for (const [a, b, o, x, y] of far) plane(x + sin(t * .9 + o * 9) * 5, y + sin(t * 1.3 + o * 7) * 3, .2, a, b, sin(t * .9 + o * 9) * .4);
  const NX = 128, NY = 58; ring(NX, NY, 25, 30, 3, '#ffb02e', true);
  { const y = 66 + sin(t * 3) * 1.5; for (const [q, k] of [[6, '#ff8a2e'], [0, '#ffd23f']]) poly([84, y + q - 5, 93, y + q + 2, 93, y + q + 6, 84, y + q - 1, 75, y + q + 6, 75, y + q + 2], k, true); }
  plane(130 + sin(t * .8 + 2) * 5, 58 + sin(t * 1.4) * 4, .52, '#ff5a4a', '#a81f2f', sin(t * .8 + 2) * .5, (x, y, l) => (floor((x + y) / 3) & 1) ? (l ? '#a81f2f' : '#ff5a4a') : (l ? '#2b2536' : '#3a3048'));
  plane(163 + sin(t * .7) * 4, 82 + sin(t * 1.2 + 1) * 3, .72, '#7fd06a', '#2f6b4f', sin(t * .7) * .4 - .2, (x, y, l) => ((floor(x / 4) + floor(y / 3)) & 1) ? (l ? '#2f6b4f' : '#4f9a63') : (l ? '#8fae52' : '#c9e07a'));
  ring(NX, NY, 25, 30, 3, '#ffb02e', false);
  // you, on lined paper, with speed lines
  const X = 98 + sin(t * .9) * 9, Y = 88 + sin(t * 1.6) * 2.5, tl = cos(t * .9) * .22; E(X, 113, 27, 3, 'rgba(60,20,60,.45)');
  for (let i = 0; i < 9; i++) { const q = (t * 1.5 + i * .37) % 1, a = i * 2.4 + .3, r = 48 + q * 60; L(96 + cos(a) * r * 1.3, 60 + sin(a) * r * .8, 96 + cos(a) * (r + 10) * 1.3, 60 + sin(a) * (r + 10) * .8, '#fff6e6'); }
  plane(X, Y, 1.05, '#ffffff', '#cfc0e6', tl, (x, y, l) => { const u = (x - X) * .35 + (l ? 1 : -1) * (y - Y); return abs(x - X - (l ? -14 : 14)) < .8 ? '#ee8f8a' : ((floor(u) % 4) + 4) % 4 === 0 ? '#8fbfe6' : l ? '#d5c8ea' : '#ffffff'; });
};

/* ---------- Sunken Sands: a broadside at sunset, with the Kraken coming up ---------- */
const cloud = (x, y, s) => { for (const o of [1, 0]) for (const [a, b, r, q] of [[0, 0, 13, 5], [11, -3, 10, 6], [-11, 2, 10, 3], [23, 1, 11, 4]]) E(x + a * s, y + b * s, r * s + o, q * s + o, o ? '#5a3a8f' : '#fff3dc'); for (const [a, b, r] of [[2, 3, 10], [18, 3, 9]]) E(x + a * s, y + b * s, r * s, 1.5 * s, '#f3b9d6'); };
const sea = (y, a, f, v, k, t, top) => { for (let x = 0; x < W; x++) { const Y = floor(y + sin(x * f + t * v) * a + sin(x * f * 2.3 - t * v * .6) * a * .4); R(x, Y, 1, H - Y, k); if (top) R(x, Y, 1, 1 + ((x * 7) % 5 === 0), top); } };
const arm = (x, y, s, t, k, lean) => { const n = 30, P = []; for (let i = 0; i <= n; i++) { const a = i / n; P.push([x + lean * a * a * 26 * s + sin(t * 1.3 + a * 4 + k) * 7 * a, y - a * 58 * s + a * a * a * 20 * s, (6 - a * 4.6) * s]); } for (const o of [1, 0]) P.forEach(([X, Y, r], i) => E(X, Y, r + o, r + o, o ? INK : i % 6 < 3 ? '#7a2f9e' : '#8f3db5')); P.forEach(([X, Y, r], i) => { if (i % 3 === 1 && r > 1.5) E(X - lean * r * .55, Y, max(1, r * .32), max(1, r * .32), '#f3a6e0'); }); };
BIG.pirate = (ctx, t) => {
  on(ctx); keep('pirate', () => { bands(['#5b3fae', '#7a50c4', '#a368d0', '#cf82d2', '#f0a0bf', '#ffcba6'], 72); E(150, 60, 17, 17, '#ffe2b0'); E(150, 60, 14, 14, '#fff3cf'); });
  for (const [x, y, s, v] of [[20, 14, 1, 2], [110, 9, 1.25, 1.4], [165, 26, .8, 2.2], [70, 30, .7, 1.7]]) cloud((x + t * v) % 250 - 30, y, s);
  for (const [x, y] of [[38, 28], [47, 24], [128, 33]]) { const f = sin(t * 7 + x) > 0 ? 1 : -1, X = x + sin(t * .4 + x) * 5; L(X - 3, y - f, X, y + 1); L(X, y + 1, X + 3, y - f); }
  // an island with a lighthouse and palms
  poly([-4, 74, 4, 62, 14, 60, 24, 64, 40, 68, 52, 74], '#4f9a5a', true); poly([-4, 76, 0, 70, 28, 69, 56, 75], '#f0cf8a', true); for (let i = 0; i < 5; i++) poly([8 - i * .4, 40 + i * 5, 14 + i * .4, 40 + i * 5, 14.5 + i * .4, 45 + i * 5, 7.5 - i * .4, 45 + i * 5], i & 1 ? '#fff6e6' : '#e0362f', true); R(7, 34, 8, 6, INK); R(8, 35, 6, 4, sin(t * 2) > -.3 ? '#ffe36b' : '#fff'); poly([6, 34, 11, 29, 16, 34], '#e0362f', true); { const a = sin(t * 2) * .3; poly([14, 37, 74, 28 + a * 30, 74, 40 + a * 30], (x, y) => (x + y) & 1 && x < 70 ? '#ffe9a8' : 'rgba(0,0,0,0)'); }
  for (const [x, y, s] of [[31, 69, 1], [41, 71, .75]]) { L(x, y, x + 4 * s, y - 16 * s, '#6b4526', 2); for (let i = 0; i < 6; i++) { const a = i / 5 * PI + PI + sin(t + i) * .06; L(x + 4 * s, y - 16 * s, x + 4 * s + cos(a) * 10 * s, y - 16 * s + sin(a) * 4 * s + 3, i & 1 ? '#2fa463' : '#3fbf73', 2); } }
  // an enemy ship far off
  { const x = 168, y = 71 + sin(t) * .6; R(x + 1, y - 17, 1, 17, INK); R(x + 10, y - 14, 1, 14, INK); R(x - 3, y - 15, 9, 9, '#3a2b58'); R(x + 7, y - 12, 8, 8, '#3a2b58'); poly([x - 6, y - 2, x + 19, y - 2, x + 15, y + 4, x - 3, y + 4], '#2b1f45'); }
  sea(73, .8, .16, 1, '#3f66bd', t, '#9db8ee'); for (let i = 0; i < 26; i++) R(134 + (i * 13) % 34 + sin(t * 2 + i) * 2, 75 + i % 9, 5, 1, '#ffdfae'); sea(80, 1.2, .1, 1.3, '#3558ab', t, '#6f95dc');
  arm(168, 98, 1.150, t, 0, -1); arm(184, 100, .8, t, 2, -.7); arm(146, 100, .6, t, 4, .8);
  // the ship
  const b = sin(t * 1.4) * 2, y = 83 + b, r = sin(t * 1.4 + 1) * 1.2; const m1 = 72, m2 = 104, wood = ['#a8503a', '#8f3f30', '#7d332a'];
  for (const [mx, top] of [[m1, 74], [m2, 60]]) { L(mx, y, mx + r, y - top, INK, 5); L(mx, y, mx + r, y - top, '#8a5a34', 3); }
  for (const [mx, top] of [[m1, 62], [m2, 50]]) for (const s of [-1, 1]) { L(mx + s * 13, y - 2, mx + r, y - top, '#3a2430'); L(mx + s * 9, y - 2, mx + r, y - top, '#3a2430'); for (let i = 1; i < 6; i++) L(mx + s * (13 - i * 2), y - 2 - i * top / 7, mx + s * (9 - i * 1.4), y - 2 - i * top / 7, '#3a2430'); }
  L(120, y - 4, 146, y - 18, INK, 4); L(120, y - 4, 146, y - 18, '#8a5a34', 2); poly([m2 + 3 + r, y - 55, 145, y - 18, 112, y - 13, 108, y - 28], (X, Y) => (X + Y) % 9 === 0 ? '#e4cfae' : '#fff3dc', true);
  const sail = (x, y0, w, h, red) => { const q = []; const P = 6 + sin(t * 1.8) * 1.2; for (let i = 0; i <= 8; i++) q.push(x - w / 2 + sin(i / 8 * PI) * 2, y0 + i / 8 * h); for (let i = 8; i >= 0; i--) q.push(x + w / 2 + sin(i / 8 * PI) * P, y0 + i / 8 * h); poly(q, (X, Y) => { const s = floor((X - x + 60) / 5) & 1, dk = Y - y0 > h - 3 || X < x - w / 2 + 3; return red && s ? (dk ? '#a8243a' : '#d8354a') : dk ? '#e0c8a8' : '#fff3dc'; }, true); L(x - w / 2 - 3, y0, x + w / 2 + 4, y0, INK, 4); L(x - w / 2 - 2, y0, x + w / 2 + 3, y0, '#a4684a', 2); };
  sail(m1 + 1, y - 66, 26, 16, 1); sail(m1 + 2, y - 46, 38, 34, 1); sail(m2 + 1, y - 54, 20, 13, 1); sail(m2 + 2, y - 38, 28, 26, 1);
  { const X = m1 + 3, Y = y - 34; E(X, Y, 6, 5, INK); E(X, Y, 5, 4, '#fff'); R(X - 3, Y - 1, 2, 2, INK); R(X + 2, Y - 1, 2, 2, INK); R(X - 2, Y + 4, 5, 3, '#fff'); R(X - 1, Y + 5, 1, 2, INK); R(X + 1, Y + 5, 1, 2, INK); L(X - 8, Y + 9, X + 8, Y + 4, INK, 2); L(X - 8, Y + 4, X + 8, Y + 9, INK, 2); }
  for (let i = 0; i < 16; i++) R(m1 + r - i, y - 79 + sin(t * 6 + i * .5) * 1.2, 1, 9, INK); R(m1 + r - 10, y - 77, 4, 3, '#fff'); R(m1 + r - 9, y - 73, 2, 1, '#fff'); poly([m1 - 6, y - 68, m1 + 8, y - 68, m1 + 6, y - 63, m1 - 4, y - 63], '#8a5a34', true);
  const men = [[58, '#4dabf7', '#2b2536'], [84, '#ffd43b', '#e0362f'], [94, '#4dd4ac', '#2b2536'], [112, '#ff8a2e', '#fff3dc']]; men.forEach(([x, k, h], i) => { const Y = y - 8 - (i ? 0 : 9) - abs(sin(t * 3 + i)) * 1; R(x - 1, Y - 1, 6, 9, INK); R(x, Y, 4, 7, k); R(x, Y - 5, 4, 5, '#e8b088'); R(x + 3, Y - 4, 1, 1, INK); R(x - 1, Y - 6, 6, 2, h); });
  poly([42, y - 14, 66, y - 13, 66, y - 1, 124, y - 3, 130, y - 6, 121, y + 13, 114, y + 19, 54, y + 19, 47, y + 12], (X, Y) => { const k = Y - y; return k > -3 && k < 0 && X > 60 ? '#ffcf4a' : k === -13 || k === -12 ? '#ffcf4a' : (floor(k + 20) % 4 === 0) ? '#5a221f' : (X * 3 + floor((k + 20) / 4) * 17) % 41 === 0 ? '#5a221f' : wood[floor((k + 20) / 8) % 3]; }, true);
  for (const x of [46, 53, 60]) { R(x - 1, y - 10, 6, 6, INK); R(x, y - 9, 4, 4, '#ffe36b'); } L(42, y - 14, 42, y - 22, INK); E(42, y - 23, 2, 2, '#ffd84d', true);
  const gx = [70, 82, 94, 106], S = (t * .8) % 3; gx.forEach((x, i) => { R(x - 1, y + 3, 9, 8, INK); R(x, y + 4, 7, 6, '#ffcf4a'); R(x + 1, y + 5, 5, 4, '#2b1a20'); R(x + 2, y + 6, 4, 4, '#4a5070'); R(x + 3, y + 7, 2, 2, INK); const q = S - i * .16; if (q > 0 && q < .16) { E(x + 4, y + 11, 6, 5, '#ffd84d', '#ff8a2e'); E(x + 4, y + 11, 3, 2, '#fff'); } });
  gx.forEach((x, i) => { const q = S - i * .16 - .1; if (q > 0 && q < 1) { E(x + 4 + q * 5, y + 13 + q * 3, 4 + q * 7, 3 + q * 4, q > .7 ? '#d8cbe8' : '#f4ecff', q > .7 ? 0 : '#8d7ab0'); E(x + 2 + q * 3, y + 11 - q * 5, 3 + q * 4, 2 + q * 3, '#ffffff'); } });
  sea(100, 1.8, .09, 1.7, '#2a4a98', t, '#cfe2ff'); for (let i = 0; i < 9; i++) { const q = (t * .7 + i * .29) % 1; E(48 - q * 34, 101 + (i % 3) * 2, 5 - q * 3, 1.5, '#ffffff'); E(124 + (i % 3) * 3 - q * 4, 100 - sin(q * PI) * 5, 2, 1.5, '#ffffff'); }
  for (let i = 0; i < 16; i++) R((i * 31 + t * 7) % 204 - 8, 105 + (i * 5) % 6, 8, 1, '#5f86d0'); sea(112, 1.6, .12, -1.5, '#1f3a80', t, '#5f86d0');
};

/* ---------- Mud and Glory: the whole festival, seen from the hill ---------- */
const hop = (t, n) => abs(sin(t * 5 + n * 1.7)) * 2.5, SK = ['#f2c79f', '#8d5a3b', '#c98a5e', '#ffe0c4'], SH = ['#ff4f8b', '#ffd43b', '#4dabf7', '#ffffff', '#8ce99a', '#b197fc', '#ff922b'];
const man = (x, y, n, up) => { R(x, y, 4, 6, SH[n % 7]); R(x, y + 6, 1, 2, INK); R(x + 3, y + 6, 1, 2, INK); R(x, y - 4, 4, 4, SK[n % 4]); R(x, y - 5, 4, 2, ['#3a2430', '#e8b14a', '#6b3520', '#e0486c'][(n * 3) % 4]); if (up) { R(x - 1, y - 5, 1, 6, SK[n % 4]); R(x + 4, y - 5, 1, 6, SK[n % 4]); } };
BIG.festival = (ctx, t) => {
  on(ctx); keep('festival', () => {
    bands(['#1a1450', '#2f1f6b', '#542a86', '#8a3b90', '#c9557f', '#f58a6a'], 56); for (let i = 0; i < 40; i++) R((i * 47) % W, (i * 13) % 30, 1, 1, i % 4 ? '#fff' : '#ffd84d'); E(172, 13, 6, 6, '#fff3cf'); E(175, 11, 5, 5, '#1a1450');
    for (let x = 0; x < W; x++) { const y = 48 + sin(x * .05) * 4 + sin(x * .13) * 1.5; R(x, y, 1, 20, '#3a2a6b'); } for (let x = 0; x < W; x += 5) { const y = 51 + (x * 7) % 5; poly([x - 3, 60, x + 1, y - 4, x + 5, 60], '#27205a'); }
    for (let y = 56; y < H; y++) for (let x = 0; x < W; x += 2) R(x, y, 2, 1, (floor(x / 6 + y / 9) + floor(y / 5)) & 1 ? '#4a9a4a' : '#43904a');
    poly([84, 78, 112, 78, 128, 98, 192, 104, 192, 114, 120, 112, 118, 120, 74, 120, 76, 110, 0, 108, 0, 99, 70, 98], (x, y) => (x * 7 + y * 13) % 11 === 0 ? '#7a4f2c' : (x * 3 + y * 5) % 17 === 0 ? '#b98556' : '#99683c'); for (const [x, y, a] of [[98, 104, 11], [150, 108, 9], [36, 104, 9]]) { E(x, y, a, 2, '#6b4526'); E(x - 1, y, a - 3, 1, '#8fb0d8'); }
    // the helter skelter
    poly([22, 24, 32, 24, 36, 72, 18, 72], (x, y) => (floor((y + x * .4) / 5) & 1) ? '#ffd43b' : '#ff7a1a', true); poly([18, 24, 27, 13, 36, 24], '#e8352e', true); R(27, 9, 1, 5, INK); R(28, 9, 5, 3, '#4dd4ac'); for (let i = 0; i < 4; i++) { L(15 - i * .3, 34 + i * 11, 39 + i * .5, 39 + i * 11, INK, 4); L(15 - i * .3, 34 + i * 11, 39 + i * .5, 39 + i * 11, '#1c9ad6', 2); } R(24, 64, 6, 8, INK);
    // the main stage
    R(52, 26, 4, 50, INK); R(53, 26, 2, 50, '#d9dbe8'); R(136, 26, 4, 50, INK); R(137, 26, 2, 50, '#d9dbe8'); for (let y = 28; y < 74; y += 5) { L(53, y, 54, y + 4, '#7f86a8'); L(137, y, 138, y + 4, '#7f86a8'); } poly([46, 28, 60, 17, 132, 17, 146, 28], '#ff3f7f', true); poly([46, 28, 146, 28, 146, 32, 46, 32], '#c02c62', true); for (let i = 0; i < 12; i++) R(50 + i * 8, 29, 2, 2, i & 1 ? '#fff' : '#ffe36b');
    R(57, 33, 78, 32, '#1c1440'); poly([52, 65, 140, 65, 146, 72, 46, 72], '#4a3a78', true); R(46, 72, 101, 7, INK); R(47, 73, 99, 5, '#2b2050'); for (let i = 0; i < 12; i++) R(49 + i * 8, 74, 5, 3, '#3d2f6b');
    { const p = []; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, r = i & 1 ? 4 : 10; p.push(96 + sin(a) * r, 11 - cos(a) * r); } poly(p, '#ffe14d', true); }
    for (const x of [46, 136]) for (let i = 0; i < 4; i++) { R(x, 38 + i * 8, 10, 8, INK); R(x + 1, 39 + i * 8, 8, 6, '#33304a'); E(x + 5, 42 + i * 8, 2, 2, '#8d95b5'); }
    // burger van and the loos
    R(2, 76, 36, 20, INK); R(3, 77, 34, 14, '#ff8fab'); R(3, 88, 34, 4, '#fff3dc'); R(7, 79, 20, 8, '#3a2430'); R(8, 80, 18, 6, '#ffe9a8'); for (let i = 0; i < 7; i++) R(5 + i * 4, 75, 4, 4, i & 1 ? '#fff' : '#e8352e'); R(30, 80, 5, 9, '#8fe0ff'); E(10, 94, 3, 3, '#33304a', true); E(30, 94, 3, 3, '#33304a', true); E(16, 71, 8, 3, '#e8a24a', true); R(8, 72, 17, 1, '#4fbf6b'); R(8, 73, 17, 2, '#7a3b1f'); R(9, 75, 15, 1, '#e8a24a');
    for (let i = 0; i < 4; i++) { const x = 154 + i * 9.5; R(x, 74, 9, 21, INK); R(x + 1, 76, 7, 18, '#1c7ed6'); R(x, 74, 9, 2, '#e7f5ff'); R(x + 2, 79, 5, 14, '#2f95ee'); R(x + 5, 86, 1, 2, '#fff'); R(x + 3, 81, 3, 2, i === 1 ? '#e8352e' : '#7dffa8'); }
  });
  // the show
  const lit = floor(t * 2) % 2; R(60, 35, 72, 17, lit ? '#7a35ff' : '#5a2be0'); for (let i = 0; i < 14; i++) { const h = 3 + abs(sin(t * 4 + i * 1.3) * cos(t * 2.1 + i)) * 13; R(62 + i * 5, 51 - h, 4, h, ['#ff7ab8', '#ffd84d', '#53e0ff', '#8dff7a'][i % 4]); }
  [[74, 0], [92, 1], [110, 2], [122, 3]].forEach(([x, i]) => { const y = 58 - floor(hop(t, i)); if (i === 3) { E(x + 2, 62, 5, 3, '#e8352e', true); E(x - 4, 57, 4, 1, '#ffd84d'); E(x + 8, 57, 4, 1, '#ffd84d'); } R(x - 1, y - 6, 6, 14, INK); man(x, y, i + 1, i === 1); if (!i || i === 2) { L(x - 3, y + 5, x + 9, y, INK, 3); L(x - 3, y + 5, x + 1, y + 3, i ? '#53e0ff' : '#e8352e', 3); } if (i === 1) { R(x + 6, y - 4, 1, 12, '#d9dbe8'); R(x + 5, y - 6, 3, 3, INK); } });
  ['#ff4fa0', '#57e0ff', '#ffe14d', '#8dff7a', '#ff9d42'].forEach((k, i) => { const x = 64 + i * 16, a = sin(t * 1.3 + i * 1.7) * .8; c.globalAlpha = .34; poly([x - 1, 32, x + 1, 32, x + a * 52 + 9, 92, x + a * 52 - 9, 92], k); c.globalAlpha = 1; R(x - 2, 31, 5, 3, INK); R(x - 1, 32, 3, 2, k); });
  for (let i = 0; i < 40; i++) { const x = 2 + i * 4.9, y = 26 + abs(((i % 14) - 7)) * -.7 + 6; if (x > 44 && x < 146) continue; poly([x, y, x + 4, y, x + 2, y + 4 + sin(t * 3 + i)], SH[i % 7]); }
  // the crowd in front of the stage, back rows first
  for (let j = 0; j < 4; j++) for (let i = 0; i < 17 - j; i++) { const n = i * 3 + j * 5, x = 54 + j * 2 + i * 5.3 + (j & 1) * 2, y = 84 + j * 5 - floor(hop(t, n)); R(x - 1, y - 6, 6, 13, 'rgba(31,20,48,.55)'); man(x, y, n, n % 4 === 0); }
  { const x = 84, y = 80 - floor(hop(t, 9)); L(x, y - 14, x, y + 6, '#fff'); poly([x, y - 14, x + 10, y - 12, x, y - 8], '#ff4f8b', true); }
  // people wandering, and queues for the van and the loos
  for (let i = 0; i < 5; i++) man(40 + i * 5 - (i ? 0 : 2), 90 + (i & 1), i * 2 + 1); for (let i = 0; i < 5; i++) man(150 + i * 7, 99 + (i % 2) * 2 - (i === 2 ? floor(hop(t * 1.3, 3)) : 0), i * 5 + 2); for (let i = 0; i < 5; i++) { const x = (i * 47 + t * (i & 1 ? 6 : -5) + 900) % 204 - 6; man(x, 104 + (i % 3) * 2 - floor(abs(sin(t * 6 + i))), i * 4 + 3); }
  // the campsite in front
  [[14, '#ff922b', '#d86a14'], [52, '#4dd4ac', '#2a9a7a'], [140, '#4dabf7', '#2b78c0'], [176, '#ffd43b', '#d8a21a']].forEach(([x, a, b], i) => { poly([x - 17, 121, x - 2, 105, x + 5, 121], a, true); poly([x - 2, 105, x + 13, 111, x + 20, 121, x + 5, 121], b, true); poly([x - 9, 121, x - 3, 110, x, 121], '#2b1a40', true); });
  { const f = sin(t * 9); R(96, 116, 12, 2, '#5a2f26'); poly([97, 116, 100 + f, 107, 103, 111, 105 - f, 105, 107, 116], '#ff7a1a', true); poly([100, 116, 103 + f * .5, 110, 105, 116], '#ffe14d'); }
};
