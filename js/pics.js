// Little moving pixel pictures, 96 x 60. Used on the screens in the studio, in the bar and at the top of each overview.
export const PW = 96, PH = 60;
const { sin, cos, abs, floor, PI, max, min } = Math;
const sky = (r, cols) => cols.forEach((c, i) => { const h = Math.ceil(PH / cols.length); r(0, i * h, PW, h, c); if (i) for (let x = i & 1; x < PW; x += 2) r(x, i * h - 1, 1, 1, c); });
const disc = (r, x, y, R, c) => { for (let j = -R; j <= R; j++) { const w = floor(Math.sqrt(R * R - j * j + R * .6)); r(x - w, y + j, w * 2 + 1, 1, c); } };
const P = {
  deserted(r, t) {
    sky(r, ['#5b2a86', '#8a3a8c', '#c94f83', '#f07a6a', '#ffb15e']);
    disc(r, 72, 15, 9, '#ffe0c2'); for (let j = -6; j < 7; j += 4) r(66, 15 + j, 13, 1, '#f3b5c8'); for (let x = -16; x <= 16; x++) if (abs(x) > 8 || x * .25 > 0) r(72 + x, 15 - floor(x * .25), 1, 1, '#fff3dc');
    for (const [x, h, w] of [[6, 15, 5], [13, 22, 4], [19, 11, 6], [27, 18, 4]]) { r(x, 38 - h, w, h, '#6d3479'); r(x + w - 1, 38 - h, 1, h, '#8c4a8a'); if (x === 13) r(x, 14, 2, 4, '#c94f83'); }
    for (let x = 0; x < PW; x++) r(x, 34 + sin(x * .09 + 1) * 3, 1, 30, '#d4586f');
    const k = (t * .16) % 1; // the worm
    for (let i = 0; i < 26; i++) { const a = PI * (k * 1.9 - i * .032); if (a < 0 || a > PI) continue; const x = 54 - cos(a) * 17, y = 41 - sin(a) * 17, w = i ? max(2, 7 - i * .2) : 7; r(x - 3, y - 3, w, w, i % 3 ? '#4b2a9e' : '#b98bff'); if (!i) { r(x - 1, y - 1, 3, 3, '#2a1450'); } }
    for (let x = 0; x < PW; x++) r(x, 42 + sin(x * .07 + 3) * 2.5, 1, 24, '#ff8a5c');
    for (let x = 0; x < PW; x++) if ((x + floor(t * 14)) % 9 < 4) r(x, 50 + sin(x * .1) * 1.5, 1, 1, '#ffb878');
    const bx = 22 + sin(t * .7) * 9, b = floor(abs(sin(t * 6)) * 1.6), y = 46 - b;
    r(bx, y, 18, 4, '#ffd84d'); r(bx + 5, y - 4, 7, 4, '#8fe6ff'); r(bx + 5, y - 5, 8, 1, '#ffd84d'); r(bx + 16, y - 1, 3, 3, '#fff3dc');
    for (const w of [1, 12]) { r(bx + w, 49, 5, 5, '#2a1450'); r(bx + w + 2, 51, 1, 1, '#fff3dc'); }
    for (let i = 0; i < 5; i++) { const q = (t * 1.6 + i / 5) % 1; r(bx - 2 - q * 14, 51 - q * 5, 2, 2, '#ffcf9a'); }
  },
  paper(r, t) {
    r(0, 0, PW, 42, '#2f4fb0'); for (let j = 0; j < 6; j++) for (let i = 0; i < 13; i++) { const x = i * 8 + (j & 1) * 4, y = 3 + j * 6; r(x, y, 1, 3, '#5f86e0'); r(x - 1, y + 1, 3, 1, '#5f86e0'); }
    r(0, 0, PW, 3, '#fff3dc'); r(0, 34, PW, 9, '#b79ccb'); r(0, 34, PW, 1, '#fff3dc'); for (let i = 0; i < 14; i++) r(i * 7 + 3, 36, 1, 6, '#9a7fb2');
    r(41, 13, 19, 29, '#5a2f26'); r(43, 15, 15, 27, '#c23a4a'); r(43, 15, 15, 3, '#8f2436'); r(47, 24, 7, 1, '#ffd84d'); r(50, 18, 1, 6, '#ffd84d'); r(44, 34, 13, 2, '#8a4a22'); r(46, 36, 1, 6, '#8a4a22'); r(54, 36, 1, 6, '#8a4a22');
    r(64, 9, 13, 11, '#ffd84d'); r(65, 10, 11, 9, '#8fe0ff'); r(65, 15, 11, 4, '#4fb477'); r(70, 11, 3, 3, '#fff3dc');
    for (let i = 0; i < 10; i++) { const w = 34 - i * 3.6, y = 41 - i * 3.4; r(0, y, w, 5, '#e8d5bd'); r(0, y, w, 1, '#ffffff'); r(0, y + 1, w - 7, 4, i & 1 ? '#d8354a' : '#c02c42'); r(w - 3, y - 9, 1, 9, '#6b3520'); } for (let i = 0; i < 36; i++) r(34 - i, 31 - i * .94, 2, 2, '#8a4a22'); r(33, 29, 4, 17, '#6b3520'); r(32, 26, 6, 5, '#ffd84d');
    r(83, 40, 9, 5, '#c9b3d9'); r(85, 28, 5, 12, '#9fb0cc'); r(83, 29, 2, 8, '#7f93b8'); r(90, 29, 2, 8, '#7f93b8'); r(85, 22, 5, 5, '#c3d0e6'); r(85, 24, 5, 1, '#2b2536'); r(87, 18, 2, 4, '#e0362f');
    for (let y = 43; y < PH; y++) { const d = (y - 38) / 5, row = floor(12 / d + 9); for (let x = 0; x < PW; x += 1) { const q = floor((x - 48) / (d * 3.2) + 40); r(x, y, 1, 1, (q + row) & 1 ? '#fff3dc' : '#e8694a'); } }
    const ring = (cx, cy, R, back) => { for (let i = 0; i < 64; i++) { const a = i / 64 * PI * 2; if ((cos(a) < 0) !== back) continue; r(cx + cos(a) * R * .62 - 1, cy + sin(a) * R - 1, 3, 3, floor(i / 5) & 1 ? '#ffffff' : '#ffb02e'); } };
    const tri = (a, b, c, col) => { const lo = floor(min(a[1], b[1], c[1])), hi = Math.ceil(max(a[1], b[1], c[1])); for (let y = lo; y < hi; y++) { const m = y + .5, X = []; for (const [p, q] of [[a, b], [b, c], [c, a]]) if ((p[1] <= m) !== (q[1] <= m)) X.push(p[0] + (m - p[1]) / (q[1] - p[1]) * (q[0] - p[0])); if (X.length === 2) r(min(...X), y, abs(X[0] - X[1]), 1, col); } };
    const plane = (x, y, k, c, d) => { const q = (a, b) => [x + a * k, y + b * k]; tri(q(26, 1), q(0, 5), q(8, 9), c); tri(q(26, 1), q(8, 9), q(10, 17), d); tri(q(26, 1), q(12, 11), q(20, 17), c); };
    ring(58, 25, 15, true);
    [[.1, .5, '#ffd02e', '#e4574c', -8], [.45, .6, '#fffaf0', '#8fbfe6', 0], [.8, .45, '#5fc48f', '#2f6b4f', -5]].forEach(([o, s, a, b, dy]) => { const k = (t * .2 + o) % 1; plane(k * 130 - 20, 22 + dy + sin(k * 7 + o * 9) * 4, s, a, b); });
    ring(58, 25, 15, false);
    { const x = 38 + sin(t * .8) * 7, y = 38 + sin(t * 1.7) * 2; for (let i = 0; i < 4; i++) { const q = (t * 1.8 + i / 4) % 1; r(x - 2 - q * 18, y + 7 + i * 3 + q * 3, 6, 1, '#ffffff'); } plane(x + 1, y + 1, 1.15, '#8f1f1c', '#2b2536'); plane(x, y, 1.15, '#ff4a3d', '#a81f1f'); }
  },
  pirate(r, t) {
    sky(r, ['#6d4bb8', '#9a63cc', '#d07fd0', '#f3a6c4', '#ffd2a8']);
    disc(r, 74, 27, 8, '#fff0c9'); for (const [x, y, w, v] of [[8, 7, 22, 2], [50, 4, 27, 1.4], [30, 15, 16, 2.6], [80, 13, 20, 1.8]]) { const X = (x + t * v) % 125 - 26; r(X, y, w, 3, '#fff3dc'); r(X + 4, y - 2, w * .5, 2, '#fff3dc'); r(X + 2, y + 3, w - 5, 1, '#eab8dd'); }
    for (let i = 0; i < 9; i++) r(i * 2, 34 - i % 5 - (i < 5 ? i : 9 - i), 3, 12, '#5b3a8f'); r(8, 18, 4, 12, '#fff3dc'); r(8, 21, 4, 3, '#e0362f'); r(8, 27, 4, 3, '#e0362f'); r(7, 15, 6, 3, floor(t * 1.5) % 3 ? '#ffe36b' : '#fff'); r(8, 13, 4, 2, '#23283f');
    const sea = (y, a, f, v, c) => { for (let x = 0; x < PW; x++) r(x, y + sin(x * f + t * v) * a, 1, PH - y + 4, c); };
    sea(35, 1, .12, .8, '#3f6fc0'); for (let i = 0; i < 9; i++) r(66 + (i % 2) * 4 + sin(t * 2 + i) * 2, 36 + (i % 3) * 2, 6, 1, '#ffdfae');
    const ten = (x, s, k) => { for (let i = 0; i < 20 * s; i++) { const a = i / (20 * s), X = x + sin(t * 1.4 + a * 4 + k) * 5 * a + a * a * 6 * (k ? -1 : 1), w = 5 - a * 3.4; r(X - w / 2, 44 - i, w, 1, '#7a2f9e'); if (i % 4 === 1) r(X - w / 2, 44 - i, 2, 1, '#f0a6e6'); } };
    ten(84, 1.25 + sin(t * .8) * .15, 1); ten(91, .8 + sin(t * .9 + 2) * .15, 0);
    const b = sin(t * 1.5) * 1.4, y = 36 + b; // the ship
    r(41, y - 29, 2, 31, '#5a2f26'); r(53, y - 24, 2, 26, '#5a2f26'); for (let j = 0; j < 17; j++) { const w = 15 + sin(j / 16 * PI) * 3; for (let i = 0; i < w; i++) r(34 + i, y - 26 + j, 1, 1, floor(i / 3) & 1 ? '#d8354a' : '#fff6e0'); } for (let j = 0; j < 13; j++) r(50, y - 21 + j, 9 + sin(j / 12 * PI) * 3, 1, j % 4 < 2 ? '#fff6e0' : '#efd9c0'); for (let i = 0; i < 13; i++) r(61 + i * .5, y - 18 + i, 1 + i * .6, 1, '#fff6e0');
    r(34, y - 33 + sin(t * 5) * .6, 8, 5, '#23283f'); r(37, y - 32, 2, 2, '#fff'); for (let i = 0; i < 8; i++) r(66 + i, y + 1 - i * .5, 2, 1, '#5a2f26');
    for (let j = 0; j < 11; j++) r(26 + j * .7, y + j, 43 - j * 1.6, 1, j === 2 ? '#ffd84d' : j < 2 ? '#a8483a' : '#7d2e2a'); r(26, y - 5, 12, 5, '#8f3a2c'); r(25, y - 6, 14, 1, '#ffd84d'); r(28, y - 3, 2, 2, '#ffe36b'); r(33, y - 3, 2, 2, '#ffe36b'); for (let i = 0; i < 4; i++) r(37 + i * 7, y + 4, 3, 3, '#23283f'); for (const [x, c] of [[43, '#4dabf7'], [48, '#ffd43b'], [58, '#4dd4ac']]) { r(x, y - 4, 2, 4, c); r(x, y - 6, 2, 2, '#e0a878'); }
    const s = (t * .7) % 2.4; if (s < 1) { r(38 + s * 3, y + 5 + s * 6, 5 + s * 5, 3 + s * 3, s < .15 ? '#ffd84d' : '#f4ecff'); r(45 + s * 6, y + 7 + s * 7, 4, 3, '#f4ecff'); }
    sea(45, 1.4, .16, 1.4, '#2f5aa8'); for (let i = 0; i < 12; i++) r((i * 23 + t * 5) % 104 - 6, 47 + (i * 5) % 9, 5, 1, '#7fb6e8'); sea(54, 1.6, .13, -1.7, '#24458c'); for (let i = 0; i < 9; i++) r((i * 29 - t * 6 + 900) % 104 - 6, 56 + i % 3, 4, 1, '#5f93d6');
  },
  festival(r, t) {
    sky(r, ['#1c1450', '#33206e', '#5c2d8a', '#94408f', '#d9617f']);
    for (let i = 0; i < 18; i++) r((i * 41) % PW, (i * 11) % 20, 1, 1, '#fff');
    r(0, 41, PW, 20, '#3f8f45');
    const tent = (x, w, h, a, b) => { for (let i = 0; i < h; i++) { const q = floor(i / h * w / 2); for (let k = -q; k <= q; k++) r(x + k, 42 - h + i, 1, 1, floor((k + 90) / 3) % 2 ? a : b); } r(x, 38 - h, 1, 4, '#fff'); r(x + 1, 38 - h, 3, 2, a); };
    tent(9, 20, 16, '#ff3f5f', '#fff6e6'); tent(86, 22, 19, '#ffb400', '#fff6e6');
    r(25, 15, 46, 28, '#241a4e'); r(23, 12, 50, 4, '#ff3f7f'); r(27, 18, 42, 18, floor(t * 2) % 2 ? '#7a35ff' : '#5a2be0'); r(25, 36, 46, 6, '#120c2c');
    for (let i = 0; i < 6; i++) { const h = 3 + floor(abs(sin(t * 5 + i * 1.3)) * 10); r(30 + i * 7, 34 - h, 3, h, ['#ff7ab8', '#ffd84d', '#53e0ff'][i % 3]); }
    ['#ff4fa0', '#57e0ff', '#ffe14d', '#8dff7a'].forEach((c, i) => { const a = sin(t * 1.4 + i * 1.7) * .7; for (let k = 0; k < 40; k++) if ((k + i) % 2) r(31 + i * 11 + a * k, 16 + k, 1 + k * .08, 1, c); });
    [[36, '#ffd43b'], [47, '#4dd4ac'], [58, '#ff922b']].forEach(([x, c], i) => { const y = 29 - floor(abs(sin(t * 5 + i))*2); r(x, y, 4, 6, c); r(x, y - 3, 4, 3, ['#8d5a3b', '#f2c79f', '#c98a5e'][i]); r(x + 1, y + 6, 1, 2, '#23283f'); r(x + 3, y + 6, 1, 2, '#23283f'); });
    for (let j = 0; j < 3; j++) for (let i = 0; i < 25; i++) { const x = i * 4 - (j & 1) * 2, y = 45 + j * 5 - floor(abs(sin(t * 5 + i * 1.9 + j)) * 2.4), n = i * 3 + j * 5; r(x, y, 3, 8, ['#ff4f8b', '#ffd43b', '#4dabf7', '#ffffff', '#8ce99a', '#b197fc', '#ff922b'][n % 7]); r(x, y - 2, 3, 3, ['#f2c79f', '#8d5a3b', '#c98a5e', '#ffe0c4'][n % 4]); if (n % 6 === 0) { r(x - 1, y - 4, 1, 4, '#f2c79f'); r(x + 3, y - 4, 1, 4, '#f2c79f'); } }
  },
  next(r, t) {
    sky(r, ['#26206b', '#3a2f91', '#5443b5']);
    for (let i = 0; i < 24; i++) r((i * 37) % PW, (i * 19) % PH, 1, 1, (i + floor(t * 3)) % 4 ? '#b9a3ff' : '#ffd84d');
    const y = floor(sin(t * 2) * 2); ['..####..', '.##..##.', '.....##.', '....##..', '...##...', '...##...', '........', '...##...', '...##...'].forEach((s, j) => [...s].forEach((c, i) => c === '#' && r(32 + i * 4, 12 + j * 4 + y, 4, 4, '#ffd84d')));
  },
};
export const draw = (id, ctx, t) => (P[id] || P.next)((x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(floor(x), floor(y), max(1, Math.round(w)), Math.round(h)); }, t);
export const picture = (id, t = 2.2) => { const c = document.createElement('canvas'); c.width = PW; c.height = PH; draw(id, c.getContext('2d'), t); return c; };
