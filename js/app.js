// The page is the studio, full screen. Pick a game, the camera flies to it, and there is one big Play button.
import { GAMES as G } from './games.js';
import { world } from './worlds.js';
import { draw, PW, PH } from './pics.js';
const $ = i => document.getElementById(i), E = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';'), ico = d => `<svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square" aria-hidden="true"><path d="${d}"/></svg>`;
const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches, NAME = 'Marlowe’s design studio', off = new Set();
const sty = id => { const w = world(id); return `--c:${w.color};--i:${w.ink}`; };
let st = null, cur = null;

/* the bar of games along the bottom, with a real picture from each game. No picture yet? It gets the drawn one */
$('bar').innerHTML = G.map(g => `<a href="#${g.id}" data-id="${g.id}" style="${sty(g.id)}">${g.thumb ? `<img src="${E(g.thumb)}" alt="" width="480" height="300">` : `<canvas width="${PW}" height="${PH}" aria-hidden="true"></canvas>`}<span>${E(g.name)}<small>${E(g.kind)}</small></span></a>`).join('');
const pics = [...document.querySelectorAll('#bar canvas')].map(c => [c.closest('a').dataset.id, c.getContext('2d')]), paint = t => { pics.forEach(([id, c]) => draw(id, c, t)); const b = $('big'); if (cur && b) draw(cur, b.getContext('2d'), t); };
paint(2.2); if (!reduced) setInterval(() => document.hidden || paint(performance.now() / 1000), 1000 / 14);

/* the card with the big Play button */
const card = g => { $('card').innerHTML = `<canvas id="big" width="${PW}" height="${PH}" aria-hidden="true"></canvas><a class="ib" href="#" aria-label="Close, back to all the games">${ico('M6 6l12 12M18 6L6 18')}</a><h2>${E(g.name)}</h2><p class="tag2">${E(g.tag)}</p>${off.has(g.id) ? '<p class="play soon">Coming soon</p>' : `<a class="play" href="${E(g.play)}" aria-label="Play ${E(g.name)}">Play</a>`}<p class="idea">${E(g.idea)}</p><p class="keys">${E(g.controls)}</p>`; };
const ins = () => {
  if (!st) return; const c = $('card'), wide = innerWidth > 860;
  if (cur) wide ? st.inset(c.offsetLeft + c.offsetWidth, $('bar').offsetHeight * .6) : st.inset(0, c.offsetHeight); else st.inset(0, $('bar').offsetHeight * (wide ? .8 : 1));
};
function route() {
  const g = G.find(g => g.id === location.hash.slice(1)), was = cur; cur = g ? g.id : null;
  document.title = g ? `${g.name} · ${NAME}` : NAME; document.body.classList.toggle('open', !!g); $('card').style.cssText = g ? sty(g.id) : ''; $('say').style.opacity = 0;
  if (g) { card(g); paint(reduced ? 2.2 : performance.now() / 1000); if (was !== cur && st) $('card').focus({ preventScroll: true }); }
  document.querySelectorAll('#bar a').forEach(a => a.dataset.id === cur ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  if (!g && was) document.querySelector(`#bar [data-id="${was}"]`).focus({ preventScroll: true });
  ins(); if (was !== cur) st?.go(cur);
}
const pick = id => location.hash = cur === id ? '' : id;
$('bar').onclick = e => { const a = e.target.closest('a'); if (a && a.dataset.id === cur) { e.preventDefault(); pick(cur); } };
addEventListener('hashchange', route); addEventListener('resize', ins);
addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; const n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0, i = G.findIndex(g => g.id === cur); if (n) location.hash = G[i < 0 ? (n > 0 ? 0 : G.length - 1) : (i + n + G.length) % G.length].id; else if (e.key === 'Escape' && cur) location.hash = ''; });

let night = true; try { night = localStorage.getItem('studio-lights') !== 'day'; } catch {}
const lights = () => { document.body.classList.toggle('day', !night); $('lights').textContent = night ? 'Daytime' : 'Evening'; st?.night(night); };
$('lights').onclick = () => { night = !night; try { localStorage.setItem('studio-lights', night ? 'night' : 'day'); } catch {} lights(); }; lights();
route(); document.fonts?.ready.then(ins);

// If a game's page is not switched on yet, say "Coming soon" rather than sending anyone to an error page.
// A game with a `live` address plays the copy in this repo until its own page is up, then moves over by itself.
G.forEach(g => fetch(g.live || g.play, { method: 'HEAD' }).then(r => { if (g.live) { if (!r.ok) return; g.play = g.live; } else if (r.status === 404) off.add(g.id); else return; if (cur === g.id) { card(g); paint(2.2); } }).catch(() => {}));

let sayT = 0; const tg = {}, half = {};
const tick = () => {
  if (!cur) for (const t of st.tags()) if (tg[t.id]) tg[t.id].style.transform = `translate(${Math.round(Math.max(half[t.id], Math.min(innerWidth - half[t.id], t.x)))}px,${Math.round(t.y)}px) translate(-50%,-100%)`;
  const h = st.head(), s = $('say'), on = h.on && performance.now() < sayT; s.style.opacity = on ? 1 : 0; if (on) s.style.transform = `translate(${Math.min(h.x + 10, innerWidth - 190)}px,${h.y - 54}px)`;
};
try {
  const { studio } = await import('./studio.js'); st = studio($('stage'), { games: G, reduced, onPick: id => { if (id === 'hi') { if (!cur) sayT = performance.now() + 3500; } else if (id !== cur) location.hash = id; } });
  for (const g of G) { const e = document.createElement('div'); e.className = 'tag'; e.textContent = g.name; $('tags').append(e); tg[g.id] = e; half[g.id] = e.offsetWidth / 2 + 8; }
  st.now(night); st.tick = tick; ins(); st.go(cur); st.settle(); sayT = performance.now() + 9000; window.studio = st;
} catch (e) { console.warn('No 3D here, showing the games without it.', e); st = null; }
$('wait').classList.add('off');
