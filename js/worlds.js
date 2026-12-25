// One small moving world per game. build(g) makes it and returns a function that moves it each step.
import { T, PI, TAU, V, clamp, lerp, ss, Std, glow, mesh, box, cyl, cone, sph, cap, tor, grp, dyn, rod, canvas, land } from './kit.js';
const { sin, cos, max, abs, hypot, atan2, random, floor } = Math, O = new T.Object3D();
export const WORLDS = {}, W = WORLDS;

W.rocket = { color: '#e8352e', ink: '#fff', sign: '.....#.....|....###....|...#####...|...##.##...|...##.##...|...#####...|...#####...|..#######..|.####.####.|.##..#..##.|.....#.....', build(g) {
  cyl(g, 1.42, 1.42, .1, '#2f9e44', 0, .05, 0, 48); for (let x = -5; x <= 5; x++) for (let z = -5; z <= 5; z++) if (hypot(x, z) < 5.6 && hypot(x, z) > 2.4) cyl(g, .07, .07, .05, '#37b24d', x * .235, .12, z * .235, 10);
  cyl(g, .55, .6, .16, '#868e96', 0, .18, 0, 28); cyl(g, .4, .4, .05, '#495057', 0, .28, 0, 24);
  for (const x of [-.62, -.36]) for (const z of [-.5, -.24]) box(g, .05, 2.1, .05, '#ffd43b', x, 1.2, z - .1);
  for (let i = 0; i < 7; i++) { rod(g, V(-.62, .35 + i * .28, -.6), V(-.36, .63 + i * .28, -.6), .016, '#fab005'); rod(g, V(-.36, .35 + i * .28, -.34), V(-.62, .63 + i * .28, -.34), .016, '#fab005'); }
  box(g, .42, .06, .1, '#ffd43b', -.24, 1.75, -.45); box(g, .42, .06, .1, '#ffd43b', -.24, 1.1, -.45);
  const pc = ['#1c7ed6', '#f03e3e', '#ffd43b', '#f8f9fa']; for (let i = 0; i < 9; i++) { const a = .35 + i * .24, b = box(g, .26, .14, .14, pc[i % 4], cos(a) * 1.1, .2, sin(a) * 1.1, .015); b.rotation.y = i; for (const s of [-.065, .065]) cyl(b, .04, .04, .04, pc[i % 4], s, .085, 0, 10); }
  const r = dyn(g, 0, .36, 0), st = (y, rad, h, c) => cyl(r, rad, rad, h - .012, c, 0, y + h / 2, 0, 28);
  st(.12, .26, .3, '#f8f9fa'); st(.42, .26, .16, '#e8352e'); st(.58, .26, .34, '#f8f9fa'); st(.92, .26, .1, '#1c7ed6'); st(1.02, .24, .24, '#f8f9fa');
  mesh(new T.LatheGeometry([[.24, 0], [.22, .12], [.16, .28], [.07, .4], [0, .44]].map(a => new T.Vector2(...a)), 28), '#e8352e', r, 0, 1.26, 0); sph(r, .05, '#ffd43b', 0, 1.71, 0, 12);
  sph(r, .1, '#74c0fc', 0, .76, .2, 16); tor(r, .1, .026, '#ffd43b', 0, .76, .25);
  for (let i = 0; i < 4; i++) { const f = grp(r); f.rotation.y = i * PI / 2 + PI / 4; const s = new T.Shape([[.22, 0], [.55, -.1], [.55, .1], [.22, .48]].map(a => new T.Vector2(...a))); mesh(new T.ExtrudeGeometry(s, { depth: .06, bevelSize: .012, bevelThickness: .012, bevelSegments: 2 }), '#1c7ed6', f, 0, .1, -.03); cyl(f, .08, .08, .42, '#ffd43b', .42, .28, 0, 16); cone(f, .08, .14, '#e8352e', .42, .56, 0); }
  cyl(r, .13, .2, .14, '#495057', 0, .05, 0, 20);
  const fl = dyn(r, 0, -.02, 0), f1 = cone(fl, .17, .7, glow('#ff922b', 2, 3), 0, -.35, 0), f2 = cone(fl, .09, .45, glow('#fff3bf', 2.4, 3), 0, -.22, 0); f1.rotation.x = f2.rotation.x = PI; f1.castShadow = f2.castShadow = false;
  const N = 30, sm = new T.InstancedMesh(new T.SphereGeometry(.13, 10, 8), Std({ color: '#fff' }), N), S = [...Array(N)].map((_, i) => ({ a: i * 2.4, l: 9 })); sm.frustumCulled = false; g.add(sm);
  let t0 = 0, next = 0; return (t, dt, on) => {
    const u = on ? (t - t0) % 9 : 0; if (!on) t0 = t - 6.5; let y = 0, burn = 0; // it launches when you visit
    if (u > 1 && u < 4.2) { burn = 1; y = u > 1.7 ? .99 * (u - 1.7) ** 2 : 0; } else if (u >= 4.2) y = 6 * (1 - ss(4.2, 8, u)); if (u >= 4.2 && u < 8) burn = u > 6.6 ? .8 : .25;
    r.position.y = .36 + y; r.position.x = burn && y < .1 ? sin(t * 70) * .008 : 0; r.rotation.y = y * .5; fl.visible = burn > 0; fl.scale.set(1, burn * (.85 + .3 * sin(t * 50)), 1);
    if (burn > .5 && y < 2.4 && t > next) { next = t + .05; const p = S.find(p => p.l > 1.6); if (p) { p.l = 0; p.y = .3 + y * .25; } }
    S.forEach((p, i) => { p.l += dt; const k = clamp(p.l / 1.6, 0, 1); O.position.set(cos(p.a) * k * 1.1, (p.y || 0) + k * .35, sin(p.a) * k * 1.1); O.rotation.set(0, 0, 0); O.scale.setScalar(p.l < 1.6 ? sin(k * PI) * 1.7 + .01 : 0); O.updateMatrix(); sm.setMatrixAt(i, O.matrix); }); sm.instanceMatrix.needsUpdate = true;
  };
} };

W.alien = { color: '#7d4be0', neon: '#b98bff', ink: '#fff', sign: '...#####...|..#######..|.#########.|.#########.|.#..###..#.|.#...#...#.|.##..#..##.|..#######..|...#####...|....#.#....|...........', build(g) {
  const h = (x, z) => .1 + .1 * sin(x * 3 + z * 1.4) + .09 * sin(z * 4 - x) + (z < -.3 ? .12 : 0);
  land(g, h, (x, y, z) => sin((x * 3 + z * 1.4) * 7 + sin(z * 4) * 2) > .45 ? '#d8456b' : y > .27 ? '#ffb454' : '#ff6f7d');
  // the dead city of Meridian
  for (const [x, z, w, H, c] of [[-.95, -.5, .24, 1.15, '#6d45bd'], [-.62, -.82, .3, 1.75, '#7a50cc'], [-.22, -1.05, .22, 1.2, '#6d45bd'], [-.45, -.45, .2, .7, '#8c62d8']]) {
    const y = h(x, z) - .1; box(g, w, H, w, c, x, y + H / 2, z, .02); const top = box(g, w * .62, .26, w * .62, c, x + w * .15, y + H + .1, z, .02); top.rotation.z = .18; box(g, w * 1.12, .05, w * 1.12, '#a27be8', x, y + H * .62, z, .01);
    for (let i = 0; i < floor(H * 5); i++) if ((i * 7 + floor(x * 10) + 20) % 3) { const wy = y + .22 + i * .18; box(g, w * .22, .07, .02, glow('#7ff4ff', .5, 1.9), x - w * .2, wy, z + w / 2 + .005, .004); if (i % 2) box(g, .02, .07, w * .22, glow('#7ff4ff', .5, 1.9), x + w / 2 + .005, wy, z + w * .1, .004); }
  }
  // the crashed shuttle
  const s = grp(g, .5, .32, .5); s.rotation.set(.12, .6, -.24); mesh(new T.CapsuleGeometry(.23, .55, 8, 18), '#f1eadb', s).rotation.z = PI / 2; box(s, .5, .05, 1.05, '#4a90d9', -.12, -.04, 0); const fin = box(s, .3, .42, .05, '#4a90d9', -.38, .28, 0); fin.rotation.z = .4; sph(s, .17, '#3a2b6b', .34, .1, 0, 16); cyl(s, .13, .17, .14, '#5b4b8a', -.58, 0, 0, 16).rotation.z = PI / 2; box(s, .62, .05, .5, '#ff7043', .02, .2, 0);
  for (const [x, z, r] of [[1.05, .1, .3], [.95, .75, 1.2], [.15, 1.05, 2]]) { const b = box(g, .2, .04, .13, '#d7ccd8', x, h(x, z) * .9 + .03, z, .01); b.rotation.set(.3, r, .2); }
  const pl = dyn(g, .5, 2.45, -.75), P = mesh(new T.SphereGeometry(.4, 28, 20), Std({ map: canvas(128, 64, (c, w, H) => { for (let y = 0; y < H; y++) { c.fillStyle = ['#b98a78', '#a8688f', '#8c5fae', '#c08a6a'][floor(y / 6 + sin(y) * .6) & 3]; c.fillRect(0, y, w, 1); } }) }), pl); const rg = mesh(new T.RingGeometry(.52, .78, 64), Std({ color: '#a9789c', side: T.DoubleSide }), pl); rg.rotation.x = 1.25; pl.rotation.z = .3;
  // the giant sandworm, diving round the wreck
  const n = 20, worm = [...Array(n)].map((_, i) => { const q = dyn(g), k = i ? 1 - i / n * .6 : 1.15, m = sph(q, .18 * k, i % 2 ? '#4b2a9e' : '#ffd43b', 0, 0, 0, 14); m.scale.z = .8; if (!i) { const e = cyl(q, .1, .06, .06, '#24103f', 0, 0, .1, 12); e.rotation.x = PI / 2; for (let j = 0; j < 6; j++) { const f = cone(q, .022, .07, '#fff6e0', cos(j * TAU / 6) * .09, sin(j * TAU / 6) * .09, .14, 5); f.rotation.x = PI / 2; } } return q; });
  const at = u => { const a = u, r = 1.06; return V(cos(a) * r, .1 + sin(a * 3) * .8, sin(a) * r); };
  const N = 26, sm = new T.InstancedMesh(new T.IcosahedronGeometry(.085, 1), Std({ color: '#5b3a8f', flatShading: true }), N); sm.frustumCulled = false; g.add(sm);
  return (t, dt, on) => {
    P.rotation.y = t * .2; pl.position.y = 2.45 + sin(t * .8) * .05;
    worm.forEach((q, i) => { const u = t * .55 - i * .088, p = at(u); q.position.copy(p); q.visible = p.y > -.05; q.lookAt(q.parent.localToWorld(at(u + .05))); });
    for (let i = 0; i < N; i++) { const k = (t * .25 + i / N) % 1; O.position.set(.25 + sin(i * 7.3) * .16 * k - k * .35, .5 + k * 1.15, .77 - k * .1 + cos(i * 4.1) * .16 * k); O.scale.setScalar(.45 + (.9 + .5 * sin(i * 3.7)) * k); O.rotation.set(0, 0, 0); if (k > .6) O.scale.multiplyScalar((1 - k) / .4); O.updateMatrix(); sm.setMatrixAt(i, O.matrix); } sm.instanceMatrix.needsUpdate = true;
  };
} };

W.festival = { color: '#f5b400', ink: '#3b1d4a', sign: '....#######|....#######|....#.....#|....#.....#|....#.....#|....#.....#|..###...###|.####..####|.####..####|..##....##.|...........', build(g) {
  const h = (x, z) => .08 + .03 * sin(x * 4) * sin(z * 4); land(g, h, (x, y, z) => abs(z - .15 - .2 * sin(x * 2)) < .13 || abs(x + .05) < .1 && z > 0 ? '#b98556' : sin(x * 11) * sin(z * 11) > 0 ? '#5fbf4a' : '#54b040');
  const stripe = (a, b, n = 12) => Std({ map: canvas(256, 8, (c, w, H) => { for (let i = 0; i < n; i++) { c.fillStyle = i & 1 ? a : b; c.fillRect(i * w / n, 0, w / n + 1, H); } }) });
  const s = grp(g, -.15, .08, -.92); box(s, 1.35, .16, .55, '#33224f', 0, .08, 0); box(s, 1.3, .8, .05, glow('#7a35ff', .35, 1.1), 0, .62, -.24); for (const x of [-.68, .68]) { box(s, .07, 1.25, .07, '#d9dbe8', x, .65, .2); box(s, .07, 1.25, .07, '#d9dbe8', x, .65, -.24); box(s, .22, .52, .2, '#1d1430', x * .82, .42, .12); } box(s, 1.45, .07, .07, '#d9dbe8', 0, 1.28, .2); box(s, 1.5, .05, .6, '#ff3f7f', 0, 1.33, 0);
  mesh(new T.ExtrudeGeometry(new T.Shape([...Array(10)].map((_, i) => new T.Vector2(sin(i * PI / 5) * (i & 1 ? .1 : .23), cos(i * PI / 5) * (i & 1 ? .1 : .23)))), { depth: .05, bevelEnabled: false }), glow('#ffe14d', .9, 2.4), s, 0, 1.58, .1);
  const band = [-.3, 0, .3].map((x, i) => { const b = dyn(s, x, .16, .04); cap(b, .05, .12, ['#ffd43b', '#4dd4ac', '#ff922b'][i], 0, .13, 0); sph(b, .055, ['#8d5a3b', '#f2c79f', '#c98a5e'][i], 0, .28, 0, 12); if (i - 1) { const q = box(b, .2, .05, .03, '#e8352e', 0, .14, .06); q.rotation.z = .5; } else cyl(b, .01, .01, .24, '#ddd', 0, .13, .09, 8); return b; });
  const beam = ['#ff4fa0', '#57e0ff', '#ffe14d', '#8dff7a'].map((c, i) => { const b = dyn(s, -.48 + i * .32, 1.26, .2), m = mesh(new T.CylinderGeometry(.02, .24, 1.7, 20, 1, true), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { c: { value: new T.Color(c) }, k: { value: .5 } }, vertexShader: 'varying float y;void main(){y=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 c;uniform float k;varying float y;void main(){gl_FragColor=vec4(c*k*y*y,1.);}' }), b, 0, -.85, 0); m.castShadow = m.receiveShadow = false; return { b, m }; });
  const tent = (x, z, r, H, a, b) => { const m = stripe(a, b); mesh(new T.CylinderGeometry(r, r, H * .45, 24, 1, true), m, g, x, .08 + H * .22, z); mesh(new T.ConeGeometry(r * 1.18, H * .6, 24, 1, true), m, g, x, .08 + H * .72, z); cyl(g, .008, .008, .2, '#fff', x, .08 + H * 1.08, z, 6); box(g, .12, .07, .01, a, x + .06, .08 + H * 1.14, z, .003); };
  tent(-.98, -.28, .27, .75, '#ff3f5f', '#fff6e6'); tent(.95, -.42, .3, .9, '#ffb400', '#fff6e6'); tent(-.98, .42, .2, .55, '#1c9ad6', '#fff6e6');
  const hs = grp(g, .95, .08, .4); cyl(hs, .12, .2, 1.05, stripe('#ff7a1a', '#ffd43b'), 0, .52, 0); cone(hs, .2, .26, '#e8352e', 0, 1.18, 0); { const p = []; for (let i = 0; i <= 60; i++) { const k = i / 60, a = k * TAU * 2.3; p.push(V(cos(a) * (.3 - .09 * k), .05 + k * .85, sin(a) * (.3 - .09 * k))); } mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p), 90, .035, 6), '#1c9ad6', hs); }
  const van = grp(g, .42, .08, .98); van.rotation.y = .4; box(van, .44, .24, .22, '#ff8fab', 0, .2, 0); box(van, .5, .03, .32, '#fff', 0, .34, .04); for (const x of [-.13, .13]) cyl(van, .05, .05, .24, '#222', x, .05, 0).rotation.x = PI / 2; cone(van, .06, .14, '#e8b36a', 0, .42, 0).rotation.x = PI; sph(van, .07, '#fff0f5', 0, .52, 0, 12);
  for (let i = 0; i < 4; i++) { box(g, .12, .26, .13, '#1c7ed6', -.75 + i * .14, .21, .95, .01); box(g, .13, .03, .14, '#e7f5ff', -.75 + i * .14, .35, .95, .01); }
  const bp = []; for (let i = 0; i < 22; i++) { const k = i / 21, x = lerp(-1.1, .95, k), y = 1.1 - sin(k * PI) * .28, z = lerp(.1, -.05, k); const f = cone(g, .045, .09, ['#ff3f5f', '#ffd43b', '#1c9ad6', '#4dd4ac'][i % 4], x, y - .05, z, 4); f.rotation.x = PI; f.scale.z = .2; bp.push(V(x, y, z)); } mesh(new T.TubeGeometry(new T.CatmullRomCurve3(bp), 40, .006, 5), '#fff', g); rod(g, V(-1.1, .08, .1), V(-1.1, 1.12, .1), .015, '#fff'); rod(g, V(.95, .08, -.05), V(.95, 1.12, -.05), .015, '#fff');
  const N = 120, cr = new T.InstancedMesh(new T.CapsuleGeometry(.03, .07, 3, 8), Std({}), N), hd = new T.InstancedMesh(new T.SphereGeometry(.031, 8, 6), Std({}), N), C = [], k = new T.Color(); cr.castShadow = true;
  for (let i = 0; i < N; i++) { const r = .1 + .68 * Math.sqrt((i * .618) % 1), a = i * 2.399, x = cos(a) * r * 1.05 - .12, z = sin(a) * r * .62 - .02; C.push([x, z, random() * 9]); cr.setColorAt(i, k.set(['#ff4f8b', '#ffd43b', '#4dabf7', '#fff', '#8ce99a', '#b197fc', '#ff922b'][i % 7])); hd.setColorAt(i, k.set(['#f2c79f', '#8d5a3b', '#c98a5e', '#ffe0c4'][i % 4])); } g.add(cr, hd);
  return (t, dt, on, night) => {
    O.rotation.set(0, 0, 0); O.scale.setScalar(1); C.forEach(([x, z, p], i) => { const y = abs(sin(t * (on ? 6 : 3) + p)) * (on ? .09 : .03); O.position.set(x, h(x, z) + .07 + y, z); O.updateMatrix(); cr.setMatrixAt(i, O.matrix); O.position.y += .09; O.updateMatrix(); hd.setMatrixAt(i, O.matrix); }); cr.instanceMatrix.needsUpdate = hd.instanceMatrix.needsUpdate = true;
    band.forEach((b, i) => { b.position.y = .16 + abs(sin(t * 6 + i)) * .05; b.rotation.y = sin(t * 3 + i) * .4; }); beam.forEach(({ b, m }, i) => { b.rotation.x = -.75 + sin(t * .9 + i) * .25; b.rotation.z = sin(t * 1.2 + i * 1.6) * .45; m.material.uniforms.k.value = lerp(.35, .85, night) * (on ? 1 : .7); });
  };
} };

W.expedition = { color: '#17759c', neon: '#7fe3ff', ink: '#fff', sign: '...........|.....#.....|....###....|....#.#....|...#...#.#.|..##.#.####|..###.#####|.##########|.##########|###########|...........', build(g) {
  const pk = (x, z, X, Z, r, h) => h * max(0, 1 - hypot(x - X, z - Z) / r) ** 1.35, lake = (x, z) => ss(.52, .34, hypot(x - .42, (z - .62) * 1.25)), h = (x, z) => (.14 + .05 * sin(x * 5 + 1) * cos(z * 4) + pk(x, z, -.1, -.75, .5, 1.95) + pk(x, z, -.55, -.62, .45, 1.45) + pk(x, z, .38, -.7, .45, 1.55) + pk(x, z, .95, -.3, .4, .5)) * (1 - lake(x, z)) + .05 * lake(x, z);
  land(g, h, (x, y, z, n) => y > .75 ? '#ffffff' : y > .42 ? (n > .55 ? '#f1f6fb' : '#7f93ab') : n < .6 ? '#8a94a0' : z < -.05 ? '#e9f2f7' : hypot(x - .42, (z - .62) * 1.25) < .52 ? '#e3cf9c' : sin(x * 9 + z * 7) > .2 ? '#6fae5b' : '#5f9e50', 1.42, 34, 72);
  const wa = mesh(new T.CircleGeometry(.5, 40), Std({ color: '#2fa7c9' }), g, .42, .105, .62); wa.rotation.x = -PI / 2; wa.scale.y = .82; wa.castShadow = false;
  const pine = (x, z, s, sn) => { const y = h(x, z) * (1 - ss(.86, 1, hypot(x, z) / 1.42)) - .02; cyl(g, .022 * s, .03 * s, .14 * s, '#6b4a2e', x, y + .06 * s, z, 6); for (let i = 0; i < 3; i++) { cone(g, (.15 - .035 * i) * s, .2 * s, sn ? '#2f6b58' : '#2e7d4f', x, y + (.2 + i * .11) * s, z, 7); if (sn) cone(g, (.11 - .03 * i) * s, .1 * s, '#fff', x, y + (.262 + i * .11) * s, z, 7); } };
  for (let i = 0; i < 46; i++) { const a = i * 2.399, r = .42 + .88 * ((i * .618) % 1), x = cos(a) * r, z = sin(a) * r; if (h(x, z) < .36 && lake(x, z) < .02 && hypot(x + .5, z - .6) > .34 && hypot(x - .42, (z - .62) * 1.25) > .55) pine(x, z, 1 + ((i * 7) % 5) * .13, z < -.02); }
  const c = grp(g, -.55, .15, .58); c.rotation.y = .5; box(c, .36, .2, .28, '#8a5a34', 0, .1, 0, .01); for (let i = 0; i < 4; i++) box(c, .38, .02, .3, '#6e4526', 0, .03 + i * .05, 0, .008); const rf = mesh(new T.CylinderGeometry(.24, .24, .44, 3), '#b5482f', c, 0, .24, 0); rf.rotation.set(PI / 2, 0, PI / 2); rf.scale.x = .62; box(c, .07, .18, .07, '#8f98a3', .1, .38, -.05, .01); box(c, .08, .08, .01, glow('#ffd873', 1, 3), .09, .12, .152, .002); box(c, .07, .13, .01, '#4b2e18', -.08, .07, .152, .002);
  const fl = cone(dyn(g, -.2, .17, .92), .045, .14, glow('#ff8a2b', 2, 4), 0, .07, 0, 7); for (let i = 0; i < 5; i++) sph(g, .025, '#8a94a0', -.2 + cos(i * 1.26) * .075, .17, .92 + sin(i * 1.26) * .075, 6);
  const an = (col, s) => { const o = dyn(g), b = grp(o); b.scale.setScalar(s); cap(b, .06, .12, col, 0, .17, 0).rotation.x = PI / 2; const L = [[-.035, -.07], [.035, -.07], [-.035, .07], [.035, .07]].map(([x, z]) => { const l = dyn(b, x, .14, z); box(l, .026, .14, .026, col, 0, -.07, 0, .008); return l; }); const hd = grp(b, 0, .25, .13); sph(hd, .046, col, 0, 0, 0, 10); box(hd, .035, .03, .06, col, 0, -.01, .045, .01); for (const e of [-.03, .03]) sph(hd, .014, col, e, .045, -.01, 6); return { o, L, b }; };
  const bear = an('#fbfaf3', 1.35), deer = an('#b27a45', 1); for (const s of [-1, 1]) { rod(deer.b, V(s * .02, .29, .12), V(s * .07, .4, .1), .007, '#e8d9b8'); rod(deer.b, V(s * .045, .345, .11), V(s * .09, .36, .13), .006, '#e8d9b8'); }
  const N = 90, sn = new Float32Array(N * 3); for (let i = 0; i < N; i++) { sn[i * 3] = (random() * 2 - 1) * 1.2; sn[i * 3 + 1] = random() * 2; sn[i * 3 + 2] = -random() * 1.1; } const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(sn, 3)); const sp = new T.Points(pg, new T.PointsMaterial({ color: '#fff', size: .03, transparent: true, opacity: .95 })); sp.frustumCulled = false; g.add(sp);
  const go = (k, t, cx, cz, r, v) => { const a = t * v, x = cx + cos(a) * r, z = cz + sin(a) * r * .6; k.o.position.set(x, h(x, z) - .01, z); k.o.rotation.y = atan2(-sin(a) * v, cos(a) * .6 * v); k.L.forEach((l, i) => l.rotation.x = sin(t * 6 + (i % 3 ? PI : 0)) * .4); };
  return (t, dt) => { go(bear, t, -.75, .08, .2, .3); go(deer, t, -.1, .32, .17, -.35); fl.scale.set(1 + .2 * sin(t * 17), 1 + .3 * sin(t * 13), 1); for (let i = 0; i < N; i++) { sn[i * 3 + 1] -= dt * .22; sn[i * 3] += sin(t + i) * dt * .05; if (sn[i * 3 + 1] < .2) sn[i * 3 + 1] = 2.1; } pg.attributes.position.needsUpdate = true; };
} };

// A game with no world of its own yet gets a mystery box.
const mystery = { color: '#20a4c9', ink: '#fff', sign: '...####....|..##..##...|......##...|.....##....|....##.....|....##.....|...........|....##.....|....##.....|...........|...........', build(g) {
  cyl(g, 1.42, 1.42, .08, '#dfe5ff', 0, .04, 0, 48); const cs = ['#e8352e', '#ffd02e', '#1c7ed6', '#0ca37f']; for (let k = 0; k < 11; k++) { const a = k * 2.4, r = .5 + .5 * ((k * .618) % 1); box(g, .28, .28, .28, cs[k % 4], cos(a) * r, .22, sin(a) * r, .03).rotation.y = k; }
  box(g, .9, .7, .9, '#c99a62', 0, .46, 0, .03); box(g, .92, .72, .16, '#e8c48c', 0, .46, 0, .03); const s = dyn(g, 0, 1.25, 0); mesh(new T.OctahedronGeometry(.26), glow('#ffd02e', .7, 2), s); return t => { s.position.y = 1.3 + sin(t * 2) * .1; s.rotation.y = t * 1.5; };
} };
export const world = id => W[id] || mystery;
