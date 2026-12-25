// Little moving pixel pictures, 96 x 60. Used on the screens in the studio, in the bar and at the top of each overview.
export const PW = 96, PH = 60;
const { sin, cos, abs, floor, PI, max, min } = Math;
const sky = (r, cols) => cols.forEach((c, i) => { const h = Math.ceil(PH / cols.length); r(0, i * h, PW, h, c); if (i) for (let x = i & 1; x < PW; x += 2) r(x, i * h - 1, 1, 1, c); });
const disc = (r, x, y, R, c) => { for (let j = -R; j <= R; j++) { const w = floor(Math.sqrt(R * R - j * j + R * .6)); r(x - w, y + j, w * 2 + 1, 1, c); } };
const P = {
  alien(r, t) {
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
  rocket(r, t) {
    sky(r, ['#0d1440', '#152565', '#1f4594', '#2f7bc4', '#6cc1ee']);
    for (let i = 0; i < 34; i++) { const y = (i * 23 + t * 9) % PH; if (y < 38) r((i * 37) % PW, y, 1, 1, (i + floor(t * 2)) % 5 ? '#fff' : '#7fb6ff'); }
    disc(r, 77, 13, 7, '#f3e9cf'); r(74, 10, 3, 3, '#d8caa4'); r(79, 15, 2, 2, '#d8caa4'); r(78, 8, 2, 1, '#d8caa4');
    for (let i = 0; i < 6; i++) { const y = (i * 21 + t * 26) % 84 - 12, x = [6, 60, 22, 72, 2, 48][i]; r(x, y, 18, 4, '#ffffff'); r(x + 4, y - 2, 9, 2, '#ffffff'); r(x + 2, y + 4, 14, 1, '#bfe0f5'); }
    const x = 40 + floor(sin(t * 1.3) * 1.5), y = 9 + floor(sin(t * 2) * 1.2);
    const f = 8 + floor(abs(sin(t * 21)) * 5); r(x + 4, y + 34, 7, f, '#ff7a1a'); r(x + 5, y + 34, 5, f - 3, '#ffd84d'); r(x + 6, y + 34, 3, f - 6, '#fff');
    r(x + 6, y - 5, 3, 2, '#e8352e'); r(x + 5, y - 3, 5, 3, '#e8352e'); r(x + 4, y, 7, 4, '#e8352e');
    r(x + 3, y + 4, 9, 27, '#f8f9fa'); r(x + 10, y + 4, 2, 27, '#cfd8e6'); r(x + 3, y + 17, 9, 3, '#1c7ed6'); r(x + 3, y + 25, 9, 3, '#ffd02e');
    r(x + 5, y + 8, 5, 5, '#ffd02e'); r(x + 6, y + 9, 3, 3, '#53c8ff');
    r(x - 1, y + 22, 4, 11, '#1c7ed6'); r(x - 3, y + 27, 2, 7, '#1c7ed6'); r(x + 12, y + 22, 4, 11, '#1c7ed6'); r(x + 16, y + 27, 2, 7, '#1c7ed6'); r(x + 4, y + 31, 7, 3, '#495057');
    for (let i = 0; i < 9; i++) { r(3, (i * 8 + t * 30) % 72 - 6, i % 3 ? 3 : 6, 1, '#fff'); }
  },
  expedition(r, t) {
    sky(r, ['#4d7fc9', '#7aa6dd', '#a9c8ea', '#e3d3e0', '#ffd9b8']);
    const m = (cx, top, w, a, b, s) => { for (let y = top; y < 40; y++) { const h = (y - top) * w + 1, j = (y * 7) % 3 - 1; r(cx - h + j, y, h * 2, 1, a); r(cx, y, h + j, 1, b); if (y < top + s + (y * 5) % 3) r(cx - h * .9, y, h * 1.5, 1, '#fff'); } };
    m(16, 17, 1, '#7d92bd', '#6a7fae', 6); m(84, 14, 1.1, '#7d92bd', '#6a7fae', 7); m(40, 10, .55, '#8391b0', '#66759b', 9); m(52, 5, .55, '#8391b0', '#66759b', 11); m(63, 12, .55, '#8391b0', '#66759b', 8);
    r(0, 37, PW, 24, '#3f7f86'); for (let i = 0; i < 16; i++) r((i * 31 + floor(t * 3)) % PW, 40 + (i * 7) % 11, 5, 1, '#6fb3b5');
    const pine = (x, y, s, c) => { for (let i = 0; i < s; i++) { const w = 1 + floor((i % 5) * .7 + i * .28); r(x - w, y - s + i, w * 2 + 1, 1, c); } r(x, y, 1, 2, '#5a3a26'); };
    for (let i = 0; i < 15; i++) pine(2 + i * 7, 38 + (i % 2), 9 + (i * 5) % 5, i % 2 ? '#2b5d57' : '#34705f');
    for (let x = 0; x < PW; x++) r(x, 50 - max(0, sin(x * .045 + 2.6)) * 5, 1, 20, '#5f9e50');
    for (let i = 0; i < 26; i++) r((i * 17) % PW, 53 + (i * 5) % 6, 1, 2, '#7cba62');
    r(8, 41, 17, 9, '#8a5a34'); for (let i = 0; i < 4; i++) r(6 + i * 2, 40 - i * 2, 21 - i * 4, 2, '#b5482f'); r(11, 44, 4, 6, '#4b2e18'); r(18, 44, 4, 3, floor(t * 3) % 7 ? '#ffd873' : '#ffb84d'); r(20, 32, 3, 5, '#8f98a3');
    for (let i = 0; i < 5; i++) { const q = (t * .3 + i / 5) % 1; r(20 + sin(q * 6 + i) * 2 + q * 5, 31 - q * 17, 3, 2, '#f1f5fa'); }
    const x = 58 + floor(sin(t * .35) * 9), d = cos(t * .35) > 0 ? 1 : -1, g = floor(t * 4) % 2, q = (a, y, w, h, c) => r(d > 0 ? x + a : x - a - w, y, w, h, c);
    q(0, 43, 12, 5, '#a86c39'); q(10, 38, 3, 6, '#a86c39'); q(11, 36, 5, 3, '#a86c39'); q(11, 32, 1, 4, '#f0dfbd'); q(9, 33, 1, 2, '#f0dfbd'); q(14, 32, 1, 4, '#f0dfbd'); q(-1, 42, 2, 2, '#fff');
    for (const [a, k] of [[1, 0], [3, 1], [8, 1], [10, 0]]) q(a + (g === k ? 1 : 0), 48, 1, 5, '#7b4a26');
    for (let i = 0; i < 24; i++) r((i * 29 + sin(t + i) * 3 + PW) % PW, (i * 13 + t * (7 + i % 4)) % PH, 1, 1, '#fff');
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
