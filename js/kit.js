// Shared building blocks for the 3D studio.
import * as T from 'three';
import { RoundedBoxGeometry } from './../vendor/RoundedBoxGeometry.js';
import { mergeGeometries } from './../vendor/BufferGeometryUtils.js';
export { T };
export const PI = Math.PI, TAU = PI * 2, V = (x, y, z) => new T.Vector3(x, y, z);
export const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k;
export const ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export const damp = (a, b, l, dt) => lerp(a, b, 1 - Math.exp(-l * dt));
export const Std = q => new T.MeshLambertMaterial(q);
const PLAIN = Std({ vertexColors: true }), cache = {};
export const glows = [];
export const M = c => cache[c] || (cache[c] = Object.assign(Std({ color: c }), { userData: { plain: 1 } }));
export const glow = (c, d = .5, n = 2) => { const m = Std({ color: c, emissive: c, emissiveIntensity: d }); glows.push({ m, d, n }); return m; }; // d by day, n by night
const mat = c => typeof c === 'object' ? c : M(c);
export const mesh = (g, c, p, x = 0, y = 0, z = 0) => { const m = new T.Mesh(g, mat(c)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; p && p.add(m); return m; };
export const box = (p, w, h, d, c, x, y, z, r = .03) => mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), c, p, x, y, z);
export const bx = (p, w, h, d, c, x, y, z) => mesh(new T.BoxGeometry(w, h, d), c, p, x, y, z);
export const cyl = (p, a, b, h, c, x, y, z, n = 20) => mesh(new T.CylinderGeometry(a, b, h, n), c, p, x, y, z);
export const cone = (p, r, h, c, x, y, z, n = 16) => mesh(new T.ConeGeometry(r, h, n), c, p, x, y, z);
export const sph = (p, r, c, x, y, z, n = 20) => mesh(new T.SphereGeometry(r, n, Math.max(8, n * .7 | 0)), c, p, x, y, z);
export const cap = (p, r, l, c, x, y, z) => mesh(new T.CapsuleGeometry(r, l, 6, 14), c, p, x, y, z);
export const tor = (p, R, r, c, x, y, z, a = TAU, n = 32) => mesh(new T.TorusGeometry(R, r, 10, n, a), c, p, x, y, z);
export const grp = (p, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); p && p.add(g); return g; };
export const dyn = (p, x, y, z) => { const g = grp(p, x, y, z); g.userData.dyn = 1; return g; }; // a part that moves
export const rod = (p, a, b, r, c) => { const d = b.clone().sub(a), m = mesh(new T.CylinderGeometry(r, r, d.length(), 8), c, p); m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return m; };
// Merge everything that never moves, so a whole station costs only a handful of draws.
export function bake(g) {
  g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), B = new Map(), gone = [], q = new T.Matrix4();
  (function walk(o) {
    for (const c of [...o.children]) {
      if (c.userData.dyn) { bake(c); continue; }
      if (c.isMesh && !c.isInstancedMesh && !c.userData.keep) {
        const e = c.geometry.index ? c.geometry.toNonIndexed() : c.geometry.clone(); e.applyMatrix4(q.multiplyMatrices(inv, c.matrixWorld));
        const pl = c.material.userData.plain, n = e.attributes.position.count;
        if (!e.attributes.uv) e.setAttribute('uv', new T.BufferAttribute(new Float32Array(n * 2), 2));
        if (pl) { if (!e.attributes.color) { const a = new Float32Array(n * 3), k = c.material.color; for (let i = 0; i < n; i++) { a[i * 3] = k.r; a[i * 3 + 1] = k.g; a[i * 3 + 2] = k.b; } e.setAttribute('color', new T.BufferAttribute(a, 3)); } } else e.deleteAttribute('color');
        for (const k in e.attributes) if (!['position', 'normal', 'uv', 'color'].includes(k)) e.deleteAttribute(k);
        const m = pl ? PLAIN : c.material, key = m.uuid + c.castShadow; if (!B.has(key)) B.set(key, { m, cs: c.castShadow, l: [] }); B.get(key).l.push(e); gone.push(c);
      }
      walk(c);
    }
  })(g);
  gone.forEach(c => { while (c.children.length) c.parent.add(c.children[0]); c.removeFromParent(); c.geometry.dispose(); });
  for (const { m, cs, l } of B.values()) { const o = new T.Mesh(mergeGeometries(l), m); o.castShadow = cs; o.receiveShadow = true; g.add(o); }
}
export const canvas = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
export const px = (w, h, f) => { const t = canvas(w, h, f); t.magFilter = T.NearestFilter; t.generateMipmaps = false; t.minFilter = T.LinearFilter; return t; };
// A round landscape: hf gives height, cf gives colour.
export function land(p, hf, cf, R = 1.42, rings = 24, seg = 54) {
  const P = [], C = [], col = new T.Color(), pt = (i, j) => { const r = R * i / rings, a = j / seg * TAU + (i % 2) * .06, x = Math.cos(a) * r, z = Math.sin(a) * r; return [x, hf(x, z) * (1 - ss(.86, 1, r / R)), z]; };
  const tri = (a, b, c) => { const n = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]).cross(V(c[0] - a[0], c[1] - a[1], c[2] - a[2])).normalize(); P.push(...a, ...b, ...c); col.set(cf((a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (a[2] + b[2] + c[2]) / 3, n.y)); for (let i = 0; i < 3; i++) C.push(col.r, col.g, col.b); };
  for (let i = 0; i < rings; i++) for (let j = 0; j < seg; j++) { const a = pt(i, j), b = pt(i + 1, j), c = pt(i + 1, j + 1), d = pt(i, j + 1); tri(a, c, b); if (i) tri(a, d, c); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.computeVertexNormals();
  return mesh(g, '#ffffff', p);
}
// Pixel pictures made of small blocks: '#' is a block, '|' starts a new row.
export const pixels = (p, s, m, u, x, y, z, d = u) => s.split('|').forEach((r, j, a) => { let i = 0; while (i < r.length) { if (r[i] !== '#') { i++; continue; } let k = i; while (r[k] === '#') k++; const b = bx(p, (k - i) * u, u, d, m, x + ((i + k) / 2 - r.length / 2) * u, y + ((a.length - 1) / 2 - j) * u, z); b.castShadow = false; i = k; } });
