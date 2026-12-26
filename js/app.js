// The site around the studio: the front page, a page for each game, and the banner at the top that moves between them.
import { GAMES as G } from './games.js';
import { world } from './worlds.js';
import { draw, PW, PH } from './pics.js';
const $ = i => document.getElementById(i), E = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches, NAME = 'Marlowe’s design studio';
const U = G.flatMap(g => g.updates.map(([at, text], n) => ({ g, at, text, n }))).sort((a, b) => a.at < b.at ? 1 : a.at > b.at ? -1 : a.n - b.n);
const when = s => { const [y, m, d] = s.split('-').map(Number), a = new Date(y, m - 1, d), n = new Date(), k = Math.round((new Date(n.getFullYear(), n.getMonth(), n.getDate()) - a) / 864e5); return k === 0 ? 'Today' : k === 1 ? 'Yesterday' : a.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...(a.getFullYear() !== n.getFullYear() && { year: 'numeric' }) }); };
const sty = id => { const w = world(id); return `--c:${w.color};--i:${w.ink}`; }, off = new Set();
let st = null, cur;

/* ---------- pieces ---------- */
const play = (g, cls = '') => off.has(g.id) ? `<span class="btn soon ${cls}">Coming soon</span>` : `<a class="btn ${cls}" data-play="${g.id}" href="${E(g.play)}" aria-label="Play ${E(g.name)}">Play</a>`;
const pic = (id, cls = '') => `<canvas class="pic ${cls}" data-pic="${id}" width="${PW}" height="${PH}" aria-hidden="true"></canvas>`;
const tile = g => `<article class="tile" style="${sty(g.id)}"><a class="cover" href="#${g.id}" tabindex="-1" aria-hidden="true">${pic(g.id)}</a><div><p class="kind">${E(g.kind)}</p><h3><a href="#${g.id}">${E(g.name)}</a></h3><p>${E(g.tag)}</p><p class="acts">${play(g)}<a class="more" href="#${g.id}">About the game</a></p></div></article>`;
const changes = (a, name) => `<ul class="up">${a.map(u => `<li style="${sty(u.g.id)}"><time datetime="${u.at}">${E(when(u.at))}</time><p>${name ? `<a href="#${u.g.id}">${E(u.g.name)}</a> ` : ''}${E(u.text)}</p></li>`).join('')}</ul>`;

function home() {
  $('lead').innerHTML = `<h1>${NAME}</h1><p>${G.length} games to play, free, right here in your browser.</p><p class="acts"><a class="btn sun" href="${E(G[0].play)}">Play ${E(G[0].name)}</a><a class="more" href="#games">See all the games</a></p>`;
  $('page').innerHTML = `<section id="games" aria-labelledby="gh"><h2 id="gh">Games</h2><div class="tiles">${G.map(tile).join('')}</div></section><section id="new" aria-labelledby="nh"><h2 id="nh">What’s new</h2>${changes(U.slice(0, 8), 1)}</section>`;
}
function game(g) {
  $('lead').innerHTML = `<p class="kind">${E(g.kind)}</p><h1>${E(g.name)}</h1><p>${E(g.tag)}</p><p class="acts">${play(g, 'big')}</p>`;
  $('page').innerHTML = `<div class="about" style="${sty(g.id)}"><div><section><h2>The idea</h2><p class="idea">${E(g.idea)}</p></section><section><h2>How you play</h2><ul class="how">${g.how.map(x => `<li>${E(x)}</li>`).join('')}</ul></section></div><div>${pic(g.id, 'framed')}<dl>${g.facts.map(([a, b]) => `<dt>${E(a)}</dt><dd>${E(b)}</dd>`).join('')}</dl><section><h2>Latest changes</h2>${changes(U.filter(u => u.g === g))}</section></div></div><section aria-labelledby="mh"><h2 id="mh">More games</h2><div class="tiles three">${G.filter(x => x !== g).map(tile).join('')}</div></section>`;
}

/* ---------- moving pictures: only the ones on screen ---------- */
const seen = new Set(), eye = new IntersectionObserver(l => l.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)), { rootMargin: '80px' });
const paint = (c, t) => draw(c.dataset.pic, c.getContext('2d'), t);
const watch = () => { eye.disconnect(); seen.clear(); document.querySelectorAll('[data-pic]').forEach(c => { paint(c, 2.2); eye.observe(c); }); };
if (!reduced) setInterval(() => { if (!document.hidden) seen.forEach(c => paint(c, performance.now() / 1000)); }, 1000 / 14);

/* ---------- getting about: #paper is a game, #games and #new are places on the front page ---------- */
const ins = () => { if (!st) return; const w = $('hero').clientWidth, wide = w > 860, l = $('lead'); st.inset(wide ? l.offsetLeft + l.offsetWidth * (cur ? 1 : .8) : 0, 0); };
function route(first) {
  const h = decodeURIComponent(location.hash.slice(1)), g = G.find(g => g.id === h), id = g ? g.id : null, moved = first === true || id !== cur;
  if (moved) {
    cur = id; g ? game(g) : home(); document.title = g ? `${g.name} · ${NAME}` : NAME; document.body.classList.toggle('ingame', !!g); $('hero').style.cssText = g ? sty(g.id) : ''; $('say').style.opacity = 0;
    watch(); ins(); st?.go(id); if (first !== true) { scrollTo(0, 0); $('main').focus({ preventScroll: true }); }
  }
  const to = !g && h && $(h); if (to && $('page').contains(to)) to.scrollIntoView({ behavior: moved || reduced ? 'auto' : 'smooth' }); else if (!moved) scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
}
addEventListener('hashchange', route); addEventListener('resize', ins);
// a second tap on a link to where you already are still takes you there
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.hash === location.hash) { e.preventDefault(); route(); } });

let night = true; try { night = localStorage.getItem('studio-lights') !== 'day'; } catch {}
const lights = () => { document.body.classList.toggle('day', !night); $('lights').textContent = night ? 'Daytime' : 'Evening'; st?.night(night); };
$('lights').onclick = () => { night = !night; try { localStorage.setItem('studio-lights', night ? 'night' : 'day'); } catch {} lights(); }; lights();
route(true); document.fonts?.ready.then(ins);

// If a game's page is not switched on yet, show "Coming soon" rather than sending anyone to an error page.
Promise.all(G.map(g => fetch(g.play, { method: 'HEAD' }).then(r => r.status === 404 && off.add(g.id)).catch(() => {}))).then(() => { if (off.size) document.querySelectorAll('[data-play]').forEach(a => { if (off.has(a.dataset.play)) a.outerHTML = play(G.find(g => g.id === a.dataset.play), a.classList.contains('big') ? 'big' : ''); }); });

/* ---------- the studio in the banner ---------- */
let sayT = 0; const tg = {}, half = {};
const tick = () => {
  const W = $('hero').clientWidth; if (!cur) for (const t of st.tags()) if (tg[t.id]) tg[t.id].style.transform = `translate(${Math.round(Math.max(half[t.id], Math.min(W - half[t.id], t.x)))}px,${Math.round(t.y)}px) translate(-50%,-100%)`;
  const h = st.head(), s = $('say'), on = h.on && performance.now() < sayT; s.style.opacity = on ? 1 : 0; if (on) s.style.transform = `translate(${Math.min(h.x + 10, W - 190)}px,${h.y - 54}px)`;
};
try {
  const { studio } = await import('./studio.js'); st = studio($('stage'), { games: G, reduced, onPick: id => { if (id === 'hi') sayT = performance.now() + 3500; else location.hash = id === 'news' ? 'new' : id; } });
  for (const g of G) { const e = document.createElement('div'); e.className = 'tag'; e.textContent = g.name; $('tags').append(e); tg[g.id] = e; half[g.id] = e.offsetWidth / 2 + 8; }
  st.now(night); st.tick = tick; ins(); st.go(cur); st.settle(); sayT = performance.now() + 9000; window.studio = st;
  new IntersectionObserver(l => st.show(l[0].isIntersecting)).observe($('hero')); $('hero').classList.add('on');
} catch (e) { console.warn('No 3D here, so the banner stays plain.', e); st = null; document.body.classList.add('flat'); }
