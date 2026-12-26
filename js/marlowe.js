// The pixel Marlowe who walks to whichever game you pick.
import { T, PI, TAU, V, clamp, damp, M, glow, mesh, box, bx, cyl, cone, sph, tor, grp, dyn, pixels, bake } from './kit.js';
const { sin, cos, min, max, abs, hypot, atan2 } = Math;
export function marlowe() {
  const root = grp(), HY = .76, body = dyn(root, 0, HY, 0), skin = '#f6c7a2', hood = '#ff7a2f', hood2 = '#d95a18', jean = '#2b3f7d'; root.scale.setScalar(1.5);
  // hoodie
  box(body, .52, .5, .32, hood, 0, .32, 0, .09); box(body, .5, .1, .31, hood2, 0, .08, 0, .04); box(body, .3, .15, .05, hood2, 0, .2, .155, .03); box(body, .34, .09, .1, hood, 0, .59, 0, .04);
  tor(body, .17, .075, hood2, 0, .6, -.05, TAU, 18).rotation.x = PI / 2 - .35; for (const s of [-1, 1]) box(body, .024, .17, .02, '#fff3dc', s * .075, .45, .17, .008);
  pixels(body, '..##|.##.|####|.##.|##..', M('#ffe27a'), .032, 0, .36, .168, .012);
  // headphones round the neck
  tor(body, .2, .028, '#23283f', 0, .655, 0, PI * 1.35, 20).rotation.set(PI / 2 - .2, 0, -PI * .175 + PI); for (const s of [-1, 1]) { const c = cyl(body, .075, .075, .07, '#23283f', s * .16, .6, .17, 14); c.rotation.set(PI / 2 - .2, 0, s * .3); cyl(body, .045, .045, .075, glow('#4df0ff', .9, 2.2), s * .16, .6, .176, 12).rotation.copy(c.rotation); }
  const legs = [-1, 1].map(s => { const l = dyn(root, s * .125, HY, 0); box(l, .21, .66, .24, jean, 0, -.29, 0, .06); box(l, .22, .07, .25, '#5d76bf', 0, -.59, 0, .025); const f = grp(l, 0, -.68, .05); box(f, .21, .13, .34, '#f4f6ff', 0, .01, 0, .05); box(f, .22, .05, .36, '#ff4d5e', 0, -.05, 0, .02); box(f, .215, .05, .12, '#ff4d5e', 0, .03, -.03, .015); return l; });
  const arms = [-1, 1].map(s => { const a = dyn(body, s * .32, .5, 0); box(a, .17, .32, .19, hood, 0, -.11, 0, .07); const e = dyn(a, 0, -.24, 0); box(e, .155, .26, .17, hood, 0, -.08, 0, .06); box(e, .16, .06, .175, hood2, 0, -.2, 0, .02); sph(e, .075, skin, 0, -.265, .005, 12); return { a, e }; });
  const head = dyn(body, 0, .66, 0); cyl(head, .085, .1, .14, skin, 0, 0, 0, 12);
  box(head, .56, .54, .5, skin, 0, .33, 0, .17); box(head, .34, .14, .3, skin, 0, .115, .075, .06); for (const s of [-1, 1]) box(head, .07, .13, .1, skin, s * .29, .31, 0, .03); box(head, .075, .07, .06, '#eeb189', 0, .265, .255, .02);
  const eyes = [-1, 1].map(s => { const e = dyn(head, s * .125, .335, .252); box(e, .06, .085, .02, '#23304f', 0, 0, 0, .01); return e; });
  for (const s of [-1, 1]) box(head, .14, .038, .04, '#a8741f', s * .13, .475, .27, .01).rotation.z = s * -.07;
  for (const [x, y, w] of [[0, .135, .13], [-.08, .16, .04], [.08, .16, .04]]) box(head, w, .034, .02, '#8a3328', x, y, .236, .006); box(head, .1, .022, .02, '#fff', 0, .16, .236, .006);
  // square glasses
  const fr = '#171a30'; for (const s of [-1, 1]) { const x = s * .135; box(head, .225, .038, .035, fr, x, .42, .292, .008); box(head, .225, .032, .035, fr, x, .255, .292, .008); for (const k of [-1, 1]) box(head, .034, .17, .035, fr, x + k * .1, .337, .292, .008); bx(head, .18, .14, .01, new T.MeshBasicMaterial({ color: '#bfe9ff', transparent: true, opacity: .2, depthWrite: false }), x, .337, .29).castShadow = false; box(head, .03, .036, .3, fr, s * .262, .42, .15, .008); } box(head, .06, .034, .035, fr, 0, .375, .292, .008);
  // a messy mop of blond curls down to the collar
  const hc = ['#e9b03a', '#ffd45c', '#c98420', '#ffe38c', '#d99a2c'].map(M), mop = dyn(head, 0, .33, -.03), soft = m => { m.updateMatrix(); const g = m.geometry, n = g.attributes.normal, p = g.attributes.position, v = V(), q = V(), iq = m.quaternion.clone().invert(); for (let k = 0; k < p.count; k++) { v.fromBufferAttribute(p, k).applyMatrix4(m.matrix); v.y *= .8; v.normalize().applyQuaternion(iq); q.fromBufferAttribute(n, k).multiplyScalar(.5).addScaledVector(v, .5).normalize(); n.setXYZ(k, q.x, q.y, q.z); } return m; };
  let n = 0; const curl = (x, y, z, R, w, c) => { const m = mesh(new T.TorusGeometry(R * 1.25, w * .86, 7, 12), hc[c ?? n % 5], mop, x, y, z); m.lookAt(m.parent.localToWorld(V(x * 2 + sin(n * 2.3) * .12, y * 1.6 + cos(n * 1.7) * .12, z * 2))); n++; soft(m); };
  for (const [r, x, y, z, a, b, c] of [[.33, 0, .07, -.03, 1.02, .88, .95], [.3, 0, -.13, -.15, 1.1, 1.05, .72]]) { const m = sph(mop, r, '#8f5a14', x, y, z, 18); m.scale.set(a, b, c); soft(m); }
  for (let i = 0; i < 66; i++) { const y = 1 - (i + .5) / 66 * 1.35, a = i * 2.39996, q = Math.sqrt(max(0, 1 - y * y)), x = sin(a) * q, z = cos(a) * q; if (z > .12 && y < .5 || z > -.05 && y < -.05) continue; curl(x * (.35 + .03 * sin(i)), y * .3 + .06, z * .33 - .02, .055 + .018 * (i % 3), .043); }
  [[-.25, .2, .23, .06], [-.14, .23, .28, .065], [-.02, .245, .3, .062], [.1, .235, .29, .066], [.21, .205, .25, .06], [-.2, .13, .28, .048], [.06, .17, .31, .045]].forEach(([x, y, z, R], i) => curl(x, y, z, R, .045, [1, 3, 0, 1, 4, 3, 1][i]));
  for (const s of [-1, 1]) [[.33, .09, .12], [.345, -.02, .1], [.35, -.13, .06], [.34, -.24, .04], [.31, -.345, .03], [.36, .03, -.03], [.365, -.1, -.06], [.35, -.22, -.09], [.31, -.34, -.1]].forEach(([x, y, z], i) => curl(s * x, y, z, .052 + .012 * (i % 2), .043, (i + (s > 0 ? 1 : 3)) % 5));
  for (let i = 0; i < 9; i++) { const a = (i / 8 - .5) * 2.2; curl(sin(a) * .31, -.33 - (i % 2) * .05, -.12 - cos(a) * .17, .056, .044); curl(sin(a) * .33, -.2 - (i % 2) * .04, -.13 - cos(a) * .18, .056, .044); }
  // something to hold for each game: paper plane, space helmet, microphone, pirate hat
  const hold = () => dyn(arms[1].e, 0, -.27, .04), P = {};
  { const a = grp(P.paper = hold(), 0, .06, .08); const q = (v, c) => { const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(v, 3)); b.computeVertexNormals(); mesh(b, new T.MeshLambertMaterial({ color: c, side: T.DoubleSide }), a); }; q([0, 0, .36, -.2, .06, -.2, 0, .03, -.2, 0, 0, .36, 0, .03, -.2, .2, .06, -.2], '#fffaf0'); q([0, 0, .36, 0, .03, -.2, 0, -.12, -.2], '#8fbfe6'); a.rotation.set(1.2, 0, 0); }
  { const h = P.deserted = dyn(head, 0, .33, 0); mesh(new T.SphereGeometry(.62, 24, 18), new T.MeshBasicMaterial({ color: '#9fe4ff', transparent: true, opacity: .07, depthWrite: false }), h).castShadow = false; const g = tor(h, .61, .02, new T.MeshBasicMaterial({ color: '#d8f6ff', transparent: true, opacity: .7, depthWrite: false }), 0, 0, 0, PI * .5, 16); g.rotation.set(0, .75, .5); g.castShadow = false; tor(h, .36, .055, '#f4f6ff', 0, -.5, 0, TAU, 20).rotation.x = PI / 2; }
  { const a = grp(P.festival = hold()); a.rotation.x = 1.3; cyl(a, .035, .03, .22, '#30364f', 0, .08, 0, 10); sph(a, .075, '#d5dce8', 0, .23, 0, 10); }
  { const h = P.pirate = dyn(head, 0, .72, -.02); box(h, .98, .07, .62, '#23283f', 0, 0, 0, .03); box(h, .56, .24, .46, '#23283f', 0, .12, 0, .09); for (const s of [-1, 1]) box(h, .52, .24, .07, '#2f3654', s * .2, .13, .27, .03).rotation.set(-.15, 0, s * -.3); box(h, .99, .025, .63, '#ffd84d', 0, .035, 0, .01); sph(h, .075, '#fff', 0, .16, .33, 12); box(h, .08, .05, .05, '#fff', 0, .09, .33, .01); }
  const pencil = dyn(arms[1].e, 0, -.27, .05); { const a = grp(pencil); a.rotation.x = .9; cyl(a, .026, .026, .3, '#ffd02e', 0, .03, 0, 6); cone(a, .026, .07, '#23283f', 0, -.15, 0, 6).rotation.x = PI; }
  bake(root);
  const A = { root, pos: root.position, yaw: 0, path: [], face: 0, mode: 'draw', prop: '', phase: 0, hop: 0, wave: 2, pal: 0 }, turn = (a, b) => ((a - b + PI) % TAU + TAU) % TAU - PI;
  A.go = (path, face, mode, prop) => { A.path = path; A.face = face; A.next = mode; A.nprop = prop; };
  A.up = (t, dt, cy) => {
    let v = 0; if (A.path.length) { const g = A.path[0], dx = g[0] - A.pos.x, dz = g[1] - A.pos.z, d = hypot(dx, dz), last = A.path.length < 2; v = last ? min(9.5, d * 7 + 1) : 9.5; if (d < (last ? .06 : .35)) { A.path.shift(); if (!A.path.length) { A.mode = A.next; A.prop = A.nprop; A.wave = 1.6; A.hop = 1; } } else { A.mode = 'walk'; A.prop = A.nprop; A.pos.x += dx / d * min(d, v * dt); A.pos.z += dz / d * min(d, v * dt); A.f2 = atan2(dx, dz); } }
    const go = A.mode === 'walk', f = go ? A.f2 : A.face; A.yaw += turn(f, A.yaw) * (1 - Math.exp(-11 * dt)); root.rotation.y = A.yaw;
    A.pal = damp(A.pal, go ? 1 : 0, 10, dt); A.phase += dt * (4 + v * .95); A.wave = max(0, A.wave - dt); A.hop = max(0, A.hop - dt * 2.4); const s = sin(A.phase) * A.pal, br = sin(t * 2.1);
    legs[0].rotation.x = s * .85; legs[1].rotation.x = -s * .85; root.position.y = sin(A.hop * PI) * .32 + abs(cos(A.phase)) * A.pal * .08; body.position.y = HY + br * .008; body.rotation.set(A.pal * .1, s * .1, 0);
    const L = [-s * .8, .06, .25 + A.pal * .7], R = [s * .8, -.06, .25 + A.pal * .7], wv = () => { L[0] = -2.7; L[1] = -.4 + sin(t * 12) * .35; L[2] = .35; };
    if (!go) {
      if (A.mode === 'show') { if (A.wave > 0) wv(); if (P[A.prop] && A.prop !== 'deserted' && A.prop !== 'pirate') { R[0] = -1 + sin(t * 3) * .15; R[2] = .7; } else { R[0] = -1.35; R[1] = .6; R[2] = .15; } }
      else { R[0] = -.95 + sin(t * 7) * .07; R[1] = .2 + sin(t * 4.3) * .2; R[2] = .5; L[0] = -.9; L[1] = -.15; L[2] = .5; if (A.wave > 0) wv(); }
    }
    [L, R].forEach((q, i) => { const a = arms[i], k = 1 - Math.exp(-12 * dt); a.a.rotation.x += (q[0] - a.a.rotation.x) * k; a.a.rotation.z += (q[1] - a.a.rotation.z) * k; a.e.rotation.x += (-q[2] - a.e.rotation.x) * k; });
    let hy = clamp(turn(cy, A.yaw), -.8, .8) * .8, hx = -.08; if (go) { hy = 0; hx = 0; } else if (A.mode === 'draw' && A.wave <= 0 && sin(t * .45) < .35) { hx = .24; hy *= .35; }
    head.rotation.y = damp(head.rotation.y, hy, 7, dt); head.rotation.x = damp(head.rotation.x, hx + br * .02, 7, dt); mop.rotation.x = -A.pal * .05; mop.rotation.z = -s * .04;
    eyes.forEach(e => e.scale.y = (t % 3.7) < .14 ? .15 : 1); for (const k in P) P[k].visible = A.prop === k; pencil.visible = A.mode === 'draw';
  };
  return A;
}
