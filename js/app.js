// The page around the studio: the bar of games, the overview panel and the links.
import { GAMES as G } from './games.js';
import { world } from './worlds.js';
import { picture, draw, PW, PH } from './pics.js';
const $ = i => document.getElementById(i), E = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';'), ico = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square" aria-hidden="true"><path d="${d}"/></svg>`;
const X = 'M6 6l12 12M18 6L6 18', LT = 'M15 5l-7 7 7 7', RT = 'M9 5l7 7-7 7', reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
const U = G.flatMap(g => g.updates.map(([at, text], n) => ({ g, at, text, n }))).sort((a, b) => a.at < b.at ? 1 : a.at > b.at ? -1 : a.n - b.n);
const when = s => { const [y, m, d] = s.split('-').map(Number), a = new Date(y, m - 1, d), n = new Date(), k = Math.round((new Date(n.getFullYear(), n.getMonth(), n.getDate()) - a) / 864e5); return k === 0 ? 'Today' : k === 1 ? 'Yesterday' : a.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...(a.getFullYear() !== n.getFullYear() && { year: 'numeric' }) }); };
const sty = id => { const w = world(id); return `--c:${w.color};--i:${w.ink}`; }, low = s => s.replace(/^(T|Y)/, c => c.toLowerCase());
let st = null, cur = null, live = null;

$('sub').textContent = `${G.length} games to play. Tap one.`;
$('nav').innerHTML = `<button type="button" data-id="news" style="--c:#ff8fb8;--i:#2a1450"><i>${ico('M6 4h12v16l-6-4-6 4z')}</i><span>What’s new<small>${E(when(U[0].at))}</small></span></button>` + G.map(g => `<button type="button" data-id="${g.id}" style="${sty(g.id)}"><b></b><span>${E(g.name)}<small>Updated ${E(low(when(g.updates[0][0])))}</small></span></button>`).join('');
G.forEach(g => document.querySelector(`#nav [data-id="${g.id}"] b`).append(picture(g.id)));

function panel() {
  const p = $('panel'); live = null; if (!cur) return;
  const top = (n, s) => `<div class="top"><h2 id="pt">${E(n)}</h2><button class="ib" data-x aria-label="Close">${ico(X)}</button><p>${E(s)}</p></div>`, ups = (a, name) => { let d = ''; return `<ul class="up">${a.map(u => { const w = when(u.at), s = w === d ? '' : w; d = w; return `<li><time datetime="${u.at}">${E(s)}</time><div>${name ? `<button class="lnk" data-go="${u.g.id}">${E(u.g.name)}</button>` : ''}<span>${E(u.text)}</span></div></li>`; }).join('')}</ul>`; };
  if (cur === 'news') { p.style.cssText = '--c:#ff8fb8;--i:#2a1450'; p.innerHTML = top('What’s new', 'The latest changes to every game') + `<div class="body" tabindex="0">${ups(U, 1)}</div>`; return; }
  const g = G.find(g => g.id === cur); p.style.cssText = sty(g.id);
  p.innerHTML = top(g.name, g.tag) + `<div class="body" tabindex="0"><canvas class="pic" width="${PW}" height="${PH}" aria-hidden="true"></canvas><section><h3>The idea</h3><p>${E(g.idea)}</p></section><section><h3>How you play</h3><ul class="how">${g.how.map(x => `<li>${E(x)}</li>`).join('')}</ul><p class="cap">${E(g.controls)}</p></section><section><h3>Latest changes</h3>${ups(U.filter(u => u.g === g))}</section></div><div class="row"><button class="ib" data-n="-1" aria-label="Previous game">${ico(LT)}</button><a class="play" href="${E(g.play)}">Play</a><button class="ib" data-n="1" aria-label="Next game">${ico(RT)}</button></div>`;
  const c = p.querySelector('.pic').getContext('2d'); live = t => draw(g.id, c, t); live(2.2);
}
if (!reduced) setInterval(() => live && !document.hidden && live(performance.now() / 1000), 1000 / 14);
const ins = () => { if (!st) return; const n = innerWidth <= 760; cur ? st.inset(n ? 0 : 472, n ? innerHeight * .58 : 78) : st.inset(0, n ? 40 : 62); };
function go(id, focus = 1) {
  if (id && id !== 'news' && !G.some(g => g.id === id)) id = null; cur = id || null; $('say').style.opacity = 0; const p = $('panel'); panel(); p.classList.toggle('on', !!cur); document.body.classList.toggle('open', !!cur);
  document.querySelectorAll('#nav button').forEach(b => b.dataset.id === cur ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  if ((location.hash.slice(1) || null) !== cur) history.replaceState(null, '', cur ? '#' + cur : location.pathname + location.search);
  ins(); st?.go(cur); if (cur) { if (focus) p.focus({ preventScroll: true }); document.querySelector(`#nav [data-id="${cur}"]`).scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduced ? 'auto' : 'smooth' }); }
}
const close = () => { const c = cur; go(null); document.querySelector(`#nav [data-id="${c}"]`)?.focus(); }, step = n => { const i = G.findIndex(g => g.id === cur); go(G[i < 0 ? (n > 0 ? 0 : G.length - 1) : (i + n + G.length) % G.length].id); };
$('nav').onclick = e => { const b = e.target.closest('button'); if (b) go(cur === b.dataset.id ? null : b.dataset.id); };
$('panel').onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('x' in b.dataset) close(); else if (b.dataset.go) go(b.dataset.go); else if (b.dataset.n) step(+b.dataset.n); };
addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; if (e.key === 'Escape' && cur) close(); else if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1); });
addEventListener('hashchange', () => go(location.hash.slice(1))); addEventListener('resize', ins);
let night = true; try { night = localStorage.getItem('studio-lights') !== 'day'; } catch {}
const lights = () => { document.body.classList.toggle('day', !night); $('lights').textContent = night ? 'Daytime' : 'Evening'; st?.night(night); };
$('lights').onclick = () => { night = !night; try { localStorage.setItem('studio-lights', night ? 'night' : 'day'); } catch {} lights(); }; lights();

let sayT = 0; const tg = {}, half = {};
const tick = () => {
  if (!cur) for (const t of st.tags()) tg[t.id].style.transform = `translate(${Math.round(Math.max(half[t.id], Math.min(innerWidth - half[t.id], t.x)))}px,${Math.round(t.y)}px) translate(-50%,-100%)`;
  const h = st.head(), s = $('say'), on = h.on && performance.now() < sayT; s.style.opacity = on ? 1 : 0; if (on) s.style.transform = `translate(${Math.min(h.x + 10, innerWidth - 190)}px,${h.y - 54}px)`;
};
try {
  const { studio } = await import('./studio.js'); st = studio($('stage'), { games: G, reduced, onPick: id => { if (id === 'hi') sayT = performance.now() + 3500; else go(id); } });
  for (const g of [...G, { id: 'news', name: 'What’s new' }]) { const e = document.createElement('div'); e.className = 'tag'; e.textContent = g.name; $('tags').append(e); tg[g.id] = e; half[g.id] = e.offsetWidth / 2 + 8; }
  st.now(night); st.tick = tick; sayT = performance.now() + 9000; window.studio = st;
} catch (e) { console.warn('No 3D here, showing the plain list.', e); st = null; document.body.classList.add('flat'); }
$('wait').classList.add('off'); go(location.hash.slice(1), 0);
