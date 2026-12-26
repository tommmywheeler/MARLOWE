// Moving pixel pictures. The big ones are 192 x 120 and are used on the screens in the studio, in the bar and at the top of each card.
import { BIG } from './scenes.js';
export const PW = 192, PH = 120;
const { sin, cos, abs, floor, PI, max, min } = Math;
const sky = (r, cols) => cols.forEach((c, i) => { const h = Math.ceil(60 / cols.length); r(0, i * h, 96, h, c); if (i) for (let x = i & 1; x < 96; x += 2) r(x, i * h - 1, 1, 1, c); });
const disc = (r, x, y, R, c) => { for (let j = -R; j <= R; j++) { const w = floor(Math.sqrt(R * R - j * j + R * .6)); r(x - w, y + j, w * 2 + 1, 1, c); } };
const P = {
  deserted(r, t) {
    sky(r, ['#5b2a86', '#8a3a8c', '#c94f83', '#f07a6a', '#ffb15e']);
    disc(r, 72, 15, 9, '#ffe0c2'); for (let j = -6; j < 7; j += 4) r(66, 15 + j, 13, 1, '#f3b5c8'); for (let x = -16; x <= 16; x++) if (abs(x) > 8 || x * .25 > 0) r(72 + x, 15 - floor(x * .25), 1, 1, '#fff3dc');
    for (const [x, h, w] of [[6, 15, 5], [13, 22, 4], [19, 11, 6], [27, 18, 4]]) { r(x, 38 - h, w, h, '#6d3479'); r(x + w - 1, 38 - h, 1, h, '#8c4a8a'); if (x === 13) r(x, 14, 2, 4, '#c94f83'); }
    for (let x = 0; x < 96; x++) r(x, 34 + sin(x * .09 + 1) * 3, 1, 30, '#d4586f');
    const k = (t * .16) % 1; // the worm
    for (let i = 0; i < 26; i++) { const a = PI * (k * 1.9 - i * .032); if (a < 0 || a > PI) continue; const x = 54 - cos(a) * 17, y = 41 - sin(a) * 17, w = i ? max(2, 7 - i * .2) : 7; r(x - 3, y - 3, w, w, i % 3 ? '#4b2a9e' : '#b98bff'); if (!i) { r(x - 1, y - 1, 3, 3, '#2a1450'); } }
    for (let x = 0; x < 96; x++) r(x, 42 + sin(x * .07 + 3) * 2.5, 1, 24, '#ff8a5c');
    for (let x = 0; x < 96; x++) if ((x + floor(t * 14)) % 9 < 4) r(x, 50 + sin(x * .1) * 1.5, 1, 1, '#ffb878');
    const bx = 22 + sin(t * .7) * 9, b = floor(abs(sin(t * 6)) * 1.6), y = 46 - b;
    r(bx, y, 18, 4, '#ffd84d'); r(bx + 5, y - 4, 7, 4, '#8fe6ff'); r(bx + 5, y - 5, 8, 1, '#ffd84d'); r(bx + 16, y - 1, 3, 3, '#fff3dc');
    for (const w of [1, 12]) { r(bx + w, 49, 5, 5, '#2a1450'); r(bx + w + 2, 51, 1, 1, '#fff3dc'); }
    for (let i = 0; i < 5; i++) { const q = (t * 1.6 + i / 5) % 1; r(bx - 2 - q * 14, 51 - q * 5, 2, 2, '#ffcf9a'); }
  },
  next(r, t) {
    sky(r, ['#26206b', '#3a2f91', '#5443b5']);
    for (let i = 0; i < 24; i++) r((i * 37) % 96, (i * 19) % 60, 1, 1, (i + floor(t * 3)) % 4 ? '#b9a3ff' : '#ffd84d');
    const y = floor(sin(t * 2) * 2); ['..####..', '.##..##.', '.....##.', '....##..', '...##...', '...##...', '........', '...##...', '...##...'].forEach((s, j) => [...s].forEach((c, i) => c === '#' && r(32 + i * 4, 12 + j * 4 + y, 4, 4, '#ffd84d')));
  },
};
// games without a big picture of their own use the small 96 x 60 ones, doubled up
const small = (id, ctx, t) => (P[id] || P.next)((x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(floor(x) * 2, floor(y) * 2, max(1, Math.round(w)) * 2, Math.round(h) * 2); }, t);
// each picture is drawn once per tick and copied to wherever it is shown
const shots = {}; const shot = (id, t) => { const s = shots[id] ||= (() => { const c = document.createElement('canvas'); c.width = PW; c.height = PH; return { c, x: c.getContext('2d') }; })(), k = floor(t * 14); if (s.k !== k) { s.k = k; BIG[id] ? BIG[id](s.x, k / 14) : small(id, s.x, k / 14); } return s.c; };
export const draw = (id, ctx, t) => ctx.drawImage(shot(id, t), 0, 0);
