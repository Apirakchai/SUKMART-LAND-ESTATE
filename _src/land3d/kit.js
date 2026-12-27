/* Model kit for the plot viewer: collects geometry in plan metres (east, north, height) into a few merged
   meshes, instanced trees and small props, with one shared shader patch for:
     · baked sky occlusion (uAOa / uAOb) looked up by ground position
     · the change-over ring: things inside the ring belong to the new state and grow, things outside to the old one
   World axes: X = east, Y = up, Z = south (Z = -(north)). */
import {
  BufferGeometry, Color, CustomBlending, DataTexture, DoubleSide, Float32BufferAttribute, FrontSide, Group,
  InstancedMesh, LinearFilter, LinearMipmapLinearFilter, Matrix4, Mesh, MeshBasicMaterial, MeshDepthMaterial,
  MeshStandardMaterial, OneFactor, Quaternion, RedFormat, RepeatWrapping, RGBAFormat, ShapeUtils, SRGBColorSpace,
  UnsignedByteType, Vector2, Vector3, ZeroFactor,
} from 'three';

/* ───────── small deterministic random ───────── */
export function rng(seed) {
  let s = seed >>> 0 || 1;
  const f = () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f.r = (a, b) => a + (b - a) * f();
  f.pick = (a) => a[Math.floor(f() * a.length)];
  return f;
}

/* ───────── shared uniforms ───────── */
export const U = {
  uRing: { value: 1e4 }, uGate: { value: new Vector2() }, uGlow: { value: 0 },
  uAOa: { value: null }, uAOb: { value: null }, uAOr: { value: [0, 0, 1, 1] },
  uNight: { value: 0 }, uSunC: { value: new Color(1, 1, 1) }, uTime: { value: 0 }, uR: { value: 1e4 }, uS: { value: 1 }, uDir: { value: new Vector2(1, 0) }, uNoise: { value: null }, uSplat: { value: null }, uSplatR: { value: [0, 0, 1, 1] },
};

/* ───────── textures (made here, nothing to download) ───────── */
function noiseTexture(N = 256) {
  const r = rng(7), out = new Uint8Array(N * N), acc = new Float32Array(N * N);
  let amp = 1, sum = 0;
  for (let cells = 8; cells <= 128; cells *= 2) {
    const g = new Float32Array(cells * cells).map(() => r());
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const fx = x / N * cells, fy = y / N * cells, x0 = Math.floor(fx), y0 = Math.floor(fy);
      let tx = fx - x0, ty = fy - y0; tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
      const a = g[y0 * cells + x0], b = g[y0 * cells + (x0 + 1) % cells], c = g[((y0 + 1) % cells) * cells + x0], d = g[((y0 + 1) % cells) * cells + (x0 + 1) % cells];
      acc[y * N + x] += amp * (a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty);
    }
    sum += amp; amp *= 0.72;
  }
  for (let i = 0; i < out.length; i++) out[i] = Math.max(0, Math.min(255, (acc[i] / sum - 0.5) * 2.2 * 127 + 127));
  const t = new DataTexture(out, N, N, RedFormat, UnsignedByteType);
  t.wrapS = t.wrapT = RepeatWrapping; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}

// 2×2 atlas: three leaf clusters and one palm frond. Mip levels keep the same coverage, so far trees stay full.
function leafAtlas(S = 256) {
  const N = S * 2, a = new Float32Array(N * N), l = new Float32Array(N * N).fill(0.86), r = rng(21);
  function leaf(ox, oy, cx, cy, ang, len, wid, lum) {
    const c = Math.cos(ang), s = Math.sin(ang), R = Math.ceil(len) + 1;
    for (let y = Math.floor(cy - R); y <= cy + R; y++) for (let x = Math.floor(cx - R); x <= cx + R; x++) {
      if (x < 1 || y < 1 || x >= S - 1 || y >= S - 1) continue;
      const dx = x - cx, dy = y - cy, u = (dx * c + dy * s) / len, v = (-dx * s + dy * c) / wid;
      if (Math.abs(u) > 1) continue;
      const half = Math.sin((u + 1) * Math.PI / 2) ** 0.8, d = half - Math.abs(v);
      if (d <= -0.12) continue;
      const k = Math.min(1, (d + 0.12) / 0.24), i = (y + oy) * N + x + ox;
      if (k > 0.5 || a[i] < k) { l[i] = lum * (0.9 + 0.16 * (Math.abs(v) < 0.1 ? 1 : 0.35)); }
      a[i] = Math.max(a[i], k);
    }
  }
  for (let q = 0; q < 3; q++) {
    const ox = (q % 2) * S, oy = (q >> 1) * S, n = 74;
    for (let i = 0; i < n; i++) {
      const t = i / n, rad = S * 0.40 * Math.sqrt(1 - t * 0.98) * r.r(0.75, 1.02), an = i * 2.39996 + r.r(-0.3, 0.3);
      leaf(ox, oy, S / 2 + Math.cos(an) * rad, S / 2 + Math.sin(an) * rad, an + r.r(-0.9, 0.9), S * r.r(0.075, 0.12), S * r.r(0.032, 0.046), r.r(0.72, 1.0));
    }
  }
  for (let i = 0; i < 30; i++) {                                    // frond: v runs along the rib
    const t = i / 29, y = S * (0.04 + 0.92 * t), len = S * 0.42 * Math.sin(Math.PI * (0.16 + 0.8 * t)) ** 0.7;
    for (const sd of [-1, 1]) leaf(S, S, S / 2 + sd * len * 0.52, y + S * 0.03, sd > 0 ? 0.42 : Math.PI - 0.42, len * 0.56, S * 0.017, 0.82 + 0.16 * ((i + (sd > 0)) % 2));
  }
  for (let y = 4; y < S - 4; y++) for (let x = S / 2 - 2; x <= S / 2 + 2; x++) { a[(y + S) * N + x + S] = 1; l[(y + S) * N + x + S] = 0.95; }

  const levels = []; let A = a, L = l, n = N; const cut = 0.5;
  const cover = (m, k) => { let c = 0; for (let i = 0; i < m.length; i++) if (m[i] * k > cut) c++; return c / m.length; };
  const base = cover(a, 1);
  for (;;) {
    let k = 1;
    if (n < N) { let lo = 0.5, hi = 6; for (let i = 0; i < 12; i++) { k = (lo + hi) / 2; if (cover(A, k) > base) hi = k; else lo = k; } }
    const d = new Uint8Array(n * n * 4);
    for (let i = 0; i < n * n; i++) { const v = Math.round(255 * L[i]); d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = v; d[i * 4 + 3] = Math.min(255, Math.round(255 * A[i] * k)); }
    levels.push({ data: d, width: n, height: n });
    if (n === 1) break;
    const m = n >> 1, A2 = new Float32Array(m * m), L2 = new Float32Array(m * m);
    for (let y = 0; y < m; y++) for (let x = 0; x < m; x++) {
      const i = y * 2 * n + x * 2, j = y * m + x;
      A2[j] = (A[i] + A[i + 1] + A[i + n] + A[i + n + 1]) / 4; L2[j] = (L[i] + L[i + 1] + L[i + n] + L[i + n + 1]) / 4;
    }
    A = A2; L = L2; n = m;
  }
  const t = new DataTexture(levels[0].data, N, N, RGBAFormat, UnsignedByteType);
  t.mipmaps = levels; t.generateMipmaps = false; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true;
  return t;
}

function ribTexture() {
  const N = 64, d = new Uint8Array(N * 4 * 4);
  for (let y = 0; y < 4; y++) for (let x = 0; x < N; x++) {
    const p = x / N, v = p < 0.10 ? 168 : p < 0.18 ? 255 : p < 0.22 ? 232 : 244, i = (y * N + x) * 4;
    d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255;
  }
  const t = new DataTexture(d, N, 4, RGBAFormat, UnsignedByteType);
  t.wrapS = t.wrapT = RepeatWrapping; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.colorSpace = SRGBColorSpace; t.needsUpdate = true;
  return t;
}

let TEX = null;
export function textures() { if (!TEX) { TEX = { noise: noiseTexture(), leaf: leafAtlas(), rib: ribTexture() }; U.uNoise.value = TEX.noise; } return TEX; }

/* ───────── shader patch ───────── */
const VERT_PARS = `
uniform float uRing; uniform float uMode; uniform vec2 uGate; uniform float uTime; uniform float uS;
varying vec3 vW; varying float vGrow;
#ifndef USE_INSTANCING
attribute vec3 aPv;
#endif
float growAt(vec2 p){
  float d = distance(p, uGate);
  if (uMode > .5) { float t = clamp((uRing - d) / (34. * uS), 0., 1.); float c = 1.9; float s = t - 1.; return t <= 0. ? 0. : 1. + (c + 1.) * s * s * s + c * s * s; }
  if (uMode < -.5) { float t = clamp((uRing - d + 16. * uS) / (16. * uS), 0., 1.); return 1. - t * t * (3. - 2. * t); }
  return 1.;
}
`;
const VERT_BEGIN = `
vec3 transformed = position;
#ifdef USE_INSTANCING
  vGrow = growAt(instanceMatrix[3].xz);
  transformed *= max(vGrow, 0.);
  #ifdef SWAY
    float sw = sin(uTime * 1.3 + instanceMatrix[3].x * .21 + instanceMatrix[3].z * .17) * .010 + sin(uTime * 2.9 + position.x * 1.7 + instanceMatrix[3].z) * .006;
    transformed.x += sw * position.y; transformed.z += sw * .6 * position.y;
  #endif
#else
  #ifdef GROUND
    vGrow = 1.;
  #else
    vGrow = growAt(aPv.xy);
    float gw = mix(.55, 1., min(vGrow, 1.));
    transformed = vec3(mix(aPv.x, position.x, gw), mix(aPv.z, position.y, vGrow), mix(aPv.y, position.z, gw));
    if (vGrow <= .002) transformed = vec3(aPv.x, -60., aPv.y);
  #endif
#endif
{ vec4 wq = vec4(transformed, 1.);
#ifdef USE_INSTANCING
  wq = instanceMatrix * wq;
#endif
  vW = (modelMatrix * wq).xyz; }
`;
const FRAG_PARS = `
uniform float uRing; uniform float uMode; uniform vec2 uGate; uniform float uGlow; uniform float uNight; uniform float uTime; uniform float uR; uniform float uS; uniform vec2 uDir; uniform vec3 uSunC;
uniform sampler2D uAOa; uniform sampler2D uAOb; uniform vec4 uAOr; uniform sampler2D uNoise; uniform sampler2D uSplat; uniform vec4 uSplatR;
varying vec3 vW; varying float vGrow;
#ifdef GROUND
varying float vKind;
#endif
`;

/** Patch a standard material. o: {ground, sway, clip, unlitAO} ; mode: the group's {value} (0 steady, 1 arriving, -1 leaving) */
export function patch(mat, mode, o = {}) {
  if (o.clip) mat.alphaToCoverage = true;
  mat.defines = { ...(mat.defines || {}), ...(o.ground ? { GROUND: 1 } : {}), ...(o.sway ? { SWAY: 1 } : {}), ...(o.clip ? { CLIPR: 1 } : {}), ...(o.foliage ? { FOLIAGE: 1 } : {}), ...(o.water ? { WATER: 1 } : {}), ...(o.glass ? { GLASS: 1 } : {}) };
  mat.onBeforeCompile = (s) => {
    for (const k in U) s.uniforms[k] = U[k];
    s.uniforms.uMode = mode;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\n' + VERT_PARS + (o.ground ? 'attribute float aKind; varying float vKind;' : ''))
      .replace('#include <begin_vertex>', VERT_BEGIN + (o.ground ? 'vKind = aKind;' : ''));
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\n' + FRAG_PARS)
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
        float dG = distance(vW.xz, uGate);
        #ifdef CLIPR
          float cd = uR - length(vW.xz); if (cd < -.4) discard;
        #endif
        #ifdef GROUND
          if (uMode > .5 && dG > uRing) discard;
          if (uMode < -.5 && dG < uRing) discard;
        #endif`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        #ifdef GROUND
          float n1 = texture2D(uNoise, vW.xz * .021).r - .5, n2 = texture2D(uNoise, vW.zx * .13 + .37).r - .5, n3 = texture2D(uNoise, vW.xz * .61).r - .5;
          if (vKind < .5) { diffuseColor.rgb *= 1. + n1 * .10 + n3 * .08; }
          else if (vKind < 1.5) {                          // the real ground, from the owner's drone photo
            vec3 sp = texture2D(uSplat, (vW.xz - uSplatR.xy) * uSplatR.zw).rgb;
            diffuseColor.rgb = sp * (1. + n2 * .16 + n3 * .34);
          }
          else if (vKind < 2.5) { float m = sin(dot(vW.xz, uDir) * 1.2 / uS); diffuseColor.rgb *= 1. + smoothstep(-.12, .12, m) * .055 - .027 + n1 * .20 + n2 * .16 + n3 * .20; }
          else if (vKind < 3.5) { diffuseColor.rgb *= 1. + n1 * .16 + n2 * .13 + n3 * .24; }   // rough field
          else if (vKind < 4.5) { float w = n3 * .5 + n2 * .3; diffuseColor.rgb *= 1. + w; }
          else {                                           // crop rows; the fraction is the direction (0…1 = 0…180° from east)
            float an = fract(vKind) * 3.14159, ph = dot(vec2(vW.x, -vW.z), vec2(-sin(an), cos(an))) * 1.9 / uS, fa = clamp(1.25 - fwidth(ph) * .55, 0., 1.);
            diffuseColor.rgb *= 1. + sin(ph) * .065 * fa + n1 * .22 + n2 * .12 + n3 * .14;
          }
        #endif`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        #ifdef WATER
          roughnessFactor = .07;
        #endif`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        #ifdef WATER
          { vec2 wv = vW.xz * .16; float a1 = texture2D(uNoise, wv + uTime * .012).r - texture2D(uNoise, wv + vec2(.013, 0.) + uTime * .012).r, a2 = texture2D(uNoise, wv * 1.7 - uTime * .015).r - texture2D(uNoise, wv * 1.7 + vec2(0., .013) - uTime * .015).r;
            normal = normalize(normal + (viewMatrix * vec4(a1, 0., a2, 0.)).xyz * .7); }
        #endif`)
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>
        { vec3 wn = inverseTransformDirection(normal, viewMatrix);
          vec2 auv = (vW.xz + wn.xz * 1.7 - uAOr.xy) * uAOr.zw;
          float k = smoothstep(dG - 9., dG + 9., uRing);
          vec2 st = mix(texture2D(uAOa, auv).rg, texture2D(uAOb, auv).rg, k);
          float side = mix(.60, 1., smoothstep(-.2, 4.2, vW.y));
          #ifdef FOLIAGE
            float ao = mix(.62, 1., smoothstep(0., 5., vW.y));
          #else
            float up = smoothstep(.35, .8, wn.y), ao = mix(side, st.r, up);
            ao *= 1. - .52 * up * smoothstep(.9, 2.4, st.g * 20. - vW.y);      // under a roof
          #endif
          reflectedLight.indirectDiffuse *= ao; reflectedLight.indirectSpecular *= ao;
          reflectedLight.directDiffuse *= mix(1., ao, .28);
          #ifdef FOLIAGE
            reflectedLight.indirectDiffuse += diffuseColor.rgb * uSunC * mix(.045, .075, smoothstep(0., 6., vW.y));     // light through the leaves
          #endif
          #ifdef WATER
            totalEmissiveRadiance += vec3(.03, .42, .50) * uNight * smoothstep(.22, .34, vColor.b);      // lit pool
          #endif
          #ifdef GLASS
            float room = step(.34, fract(sin(dot(floor(vW.xz * .22) + floor(vW.y * .3), vec2(12.98, 78.23))) * 43758.5));
            totalEmissiveRadiance += vec3(1., .72, .38) * uNight * (room * 1.35 + .12);
          #endif
        }`)
      .replace('#include <opaque_fragment>', `
        #ifdef GROUND
          { float e = (dG - uRing) / uS; outgoingLight += vec3(1., .74, .34) * uGlow * (exp(-e * e * .9) * 1.5 + exp(-abs(e) * .16) * .28); }
        #else
          { float e = (dG - uRing) / uS; outgoingLight += vec3(1., .74, .34) * uGlow * exp(-abs(e) * .14) * .10; }
        #endif
        #include <opaque_fragment>
        #ifdef CLIPR
          gl_FragColor.a *= clamp(cd / fwidth(cd) + .5, 0., 1.);      // smooth cut along the round edge
        #endif`);
  };
  const key = 'k' + JSON.stringify(mat.defines);
  mat.customProgramCacheKey = () => key;
  return mat;
}
function depthFor(mode, o = {}, map = null) {
  const m = new MeshDepthMaterial({ side: DoubleSide });
  if (map) { m.map = map; m.alphaTest = 0.5; }
  if (o.sway) m.defines = { SWAY: 1 };
  m.onBeforeCompile = (s) => {
    for (const k of ['uRing', 'uGate', 'uTime', 'uS']) s.uniforms[k] = U[k];
    s.uniforms.uMode = mode;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + VERT_PARS).replace('#include <begin_vertex>', VERT_BEGIN);
  };
  m.customProgramCacheKey = () => 'd' + (map ? 1 : 0) + (o.sway ? 1 : 0);
  return m;
}

/* ───────── colours: sRGB hex → linear ───────── */
const cc = new Map();
export function C(hex, k = 1) { const id = hex + '|' + k; let c = cc.get(id); if (!c) { c = new Color(hex); c.multiplyScalar(k); cc.set(id, c); } return c; }

/* ───────── plan frames ───────── */
export class Frame {
  constructor(o, a, b) { this.o = o; this.a = a; this.b = b; }
  p(u, v) { return [this.o[0] + u * this.a[0] + v * this.b[0], this.o[1] + u * this.a[1] + v * this.b[1]]; }
  sub(u, v, deg = 0) {
    const t = deg * Math.PI / 180, c = Math.cos(t), s = Math.sin(t), { a, b } = this;
    return new Frame(this.p(u, v), [c * a[0] + s * b[0], c * a[1] + s * b[1]], [-s * a[0] + c * b[0], -s * a[1] + c * b[1]]);
  }
}
export const PLAN = new Frame([0, 0], [1, 0], [0, 1]);

/* ───────── collector ───────── */
const V = (x, y, z) => new Vector3(x, y, z);
export class Kit {
  /** c: plan point at the world origin */
  constructor(c) { this.c = c; this.f = PLAN; this.buf = {}; this.pv = [0, 0, 0]; this.trees = []; this.solids = []; this.sx = this.sy = this.lift = 0; this.lod = null; }
  /** everything drawn next is moved by (x, y) plan metres and raised by h; lod renames tree types (null = leave it out) */
  move(x, y, h = 0, lod = null) { this.sx = x; this.sy = y; this.lift = h; this.lod = lod; return this; }
  in(frame, fn) { const old = this.f; this.f = frame; fn(this); this.f = old; return this; }
  at(u, v, deg, fn) { return this.in(this.f.sub(u, v, deg), fn); }
  w(u, v, h = 0) { const p = this.f.p(u, v); return V(p[0] + this.sx - this.c[0], h + this.lift, -(p[1] + this.sy - this.c[1])); }
  /** everything added next grows from this spot */
  obj(u, v, base = 0) { const p = this.w(u, v); this.pv = [p.x, p.z, base + this.lift]; return this; }
  b(mat) { return this.buf[mat] || (this.buf[mat] = { p: [], n: [], c: [], t: [], v: [], k: [] }); }

  tri(mat, P, N, col, uv, kind = 0) {
    const B = this.b(mat);
    for (let i = 0; i < 3; i++) {
      B.p.push(P[i].x, P[i].y, P[i].z); const n = N[i] || N[0]; B.n.push(n.x, n.y, n.z);
      const c = col[i] || col[0]; B.c.push(c.r, c.g, c.b); B.t.push(uv ? uv[i][0] : 0, uv ? uv[i][1] : 0); B.v.push(...this.pv); B.k.push(kind);
    }
  }
  /** flat polygon (convex, 3+ points as [u,v,h]); `inside` = a point the face must look away from */
  face(mat, pts, col, inside, uv) {
    const P = pts.map((q) => this.w(q[0], q[1], q[2])), n = new Vector3(), e = new Vector3();
    for (let i = 1; i < P.length - 1; i++) n.add(e.copy(P[i]).sub(P[0]).cross(V(0, 0, 0).copy(P[i + 1]).sub(P[0])));
    n.normalize();
    const I = this.w(inside[0], inside[1], inside[2] || 0), flip = e.copy(P[0]).sub(I).dot(n) < 0;
    if (flip) n.negate();
    const cols = Array.isArray(col) ? col : null;
    for (let i = 1; i < P.length - 1; i++) {
      const t = flip ? [0, i + 1, i] : [0, i, i + 1];
      this.tri(mat, t.map((k) => P[k]), [n], cols ? t.map((k) => cols[k]) : [col], uv && t.map((k) => uv[k]));
    }
    return this;
  }
  /** vertical wall between two plan points */
  wall(mat, a, b, y0, y1, col, inside, ribs) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return this.face(mat, [[a[0], a[1], y0], [b[0], b[1], y0], [b[0], b[1], y1], [a[0], a[1], y1]], col, [inside[0], inside[1], (y0 + y1) / 2], ribs ? [[0, 0], [L, 0], [L, y1 - y0], [0, y1 - y0]] : null);
  }
  /** box centred at (u,v): w along u, d along v, from y0 up to y0+h */
  box(u, v, w, d, h, col, o = {}) {
    const y0 = o.y || 0, y1 = y0 + h, m = o.mat || 'm', top = o.top || col, a = w / 2, b = d / 2, I = [u, v, (y0 + y1) / 2];
    const c = [[u - a, v - b], [u + a, v - b], [u + a, v + b], [u - a, v + b]];
    for (let i = 0; i < 4; i++) this.wall(m, c[i], c[(i + 1) % 4], y0, y1, col, I, o.ribs);
    this.face(o.topMat || m, c.map((q) => [q[0], q[1], y1]), top, I);
    if (y0 > 0.05 || o.bottom) this.face(m, c.map((q) => [q[0], q[1], y0]), col, I);
    return this;
  }
  /** extruded polygon in the current frame */
  prism(poly, h, col, o = {}) {
    const y0 = o.y || 0, y1 = y0 + h, m = o.mat || 'm', n = poly.length, ar = ShapeUtils.area(poly.map((p) => new Vector2(p[0], p[1])));
    if (h > 0.001) for (let i = 0; i < n; i++) {
      const a = poly[i], b = poly[(i + 1) % n], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const s = ar > 0 ? 1 : -1, nx = (b[1] - a[1]) / L * s, ny = -(b[0] - a[0]) / L * s;          // outward in the frame
      this.wall(o.sideMat || m, a, b, y0, y1, o.side || col, [mx - nx, my - ny]);
    }
    this.patch(poly, y1, o.top || col, { mat: o.topMat || m, kind: o.kind, holes: o.holes });
    return this;
  }
  /** flat horizontal polygon at height y */
  patch(poly, y, col, o = {}) {
    const A = poly.map((p) => new Vector2(p[0], p[1])), H = (o.holes || []).map((h) => h.map((p) => new Vector2(p[0], p[1])));
    if (ShapeUtils.area(A) < 0) A.reverse();
    H.forEach((h) => { if (ShapeUtils.area(h) > 0) h.reverse(); });
    const all = A.concat(...H), up = [V(0, 1, 0)], c = Array.isArray(col) ? col : [col];
    for (const t of ShapeUtils.triangulateShape(A, H)) {
      let P = t.map((i) => this.w(all[i].x, all[i].y, y));
      if (V(0, 0, 0).copy(P[1]).sub(P[0]).cross(V(0, 0, 0).copy(P[2]).sub(P[0])).y < 0) P = [P[0], P[2], P[1]];
      this.tri(o.mat || 'gnd', P, up, c, null, this.lod && o.kind === 1 ? 4 : o.kind || 0);
    }
    return this;
  }
  /** strip along a centre line: path, road, hedge… (h > 0 makes it solid) */
  strip(line, width, y, col, o = {}) {
    const n = line.length, L = [], R = [], hw = width / 2;
    for (let i = 0; i < n; i++) {
      const p = line[i], a = line[Math.max(0, i - 1)], b = line[Math.min(n - 1, i + 1)];
      let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
      let k = 1; if (i > 0 && i < n - 1) { const ex = p[0] - a[0], ey = p[1] - a[1], el = Math.hypot(ex, ey) || 1; k = 1 / Math.max(0.5, Math.abs((ex * dx + ey * dy) / el)); }
      L.push([p[0] - dy * hw * k, p[1] + dx * hw * k]); R.push([p[0] + dy * hw * k, p[1] - dx * hw * k]);
    }
    if (o.h) { for (let i = 0; i < n - 1; i++) this.prism([L[i], L[i + 1], R[i + 1], R[i]], o.h, col, { y, mat: o.mat, top: o.top }); return this; }
    for (let i = 0; i < n - 1; i++) this.patch([L[i], L[i + 1], R[i + 1], R[i]], y, col, o);
    return this;
  }
  /** pitched roof block centred at (u,v); the ridge runs along v (axis 'v') or u */
  gable(u, v, w, d, eave, ridge, o = {}) {
    const f = o.axis === 'u' ? (x, y) => [u + y, v + x] : (x, y) => [u + x, v + y], ww = o.axis === 'u' ? d : w, dd = o.axis === 'u' ? w : d;
    const a = ww / 2, b = dd / 2, ov = o.over ?? 0.6, og = o.overEnd ?? ov, th = o.th ?? 0.16, wall = o.wall || C('#F7F5F0'), roof = o.roof || C('#4A4D52'), wm = o.wallMat || 'm', rm = o.roofMat || 'r', y0 = o.y || 0;
    const I = [u, v, (eave + y0) / 2], G = (x, y, h) => [...f(x, y), h];
    if (o.walls !== false) {
      this.wall(wm, f(-a, -b), f(-a, b), y0, eave, wall, I, o.wallRibs); this.wall(wm, f(a, -b), f(a, b), y0, eave, wall, I, o.wallRibs);
      for (const s of [-1, 1]) this.face(o.endMat || wm, [G(-a, s * b, y0), G(a, s * b, y0), G(a, s * b, eave), G(0, s * b, ridge - th), G(-a, s * b, eave)], o.end || wall, I);
    }
    const sl = (ridge - eave) / a, ex = a + ov, ey = eave - sl * ov, bb = b + og, len = Math.hypot(ex, ridge - ey);
    for (const s of [-1, 1]) {
      const T = [G(0, -bb, ridge), G(0, bb, ridge), G(s * ex, bb, ey), G(s * ex, -bb, ey)], lo = T.map((q) => [q[0], q[1], q[2] - th]);
      const inn = [...f(s * ex * 0.4, 0), eave - 40], uv = [[0, 0], [2 * bb, 0], [2 * bb, len], [0, len]];
      if (o.vary) {                                                // sheets of slightly different age along the roof
        const m = Math.max(2, Math.round(2 * bb / (o.sheet || 3))), rr = rng(Math.round(Math.abs(u * 7 + v * 13)) + (s > 0 ? 5 : 9) + m);
        for (let i = 0; i < m; i++) { const a0 = i / m, a1 = (i + 1) / m, mix = (P, Q, t) => [0, 1, 2].map((z) => P[z] + (Q[z] - P[z]) * t); this.face(rm, [mix(T[0], T[1], a0), mix(T[0], T[1], a1), mix(T[3], T[2], a1), mix(T[3], T[2], a0)], rr.pick(o.vary), inn, [[a0, 0], [a1, 0], [a1, len], [a0, len]].map((q) => [q[0] * 2 * bb / (o.rib || 0.9), q[1]])); }
      } else this.face(rm, T, roof, inn, uv.map((q) => [q[0] / (o.rib || 0.9), q[1]]));
      this.face('m', lo, o.soffit || C('#CFC9BE'), [...f(s * ex * 0.4, 0), ridge + 40]);
      this.face('m', [T[3], T[2], lo[2], lo[3]], o.edge || roof, [...f(0, 0), ey]);
      for (const e of [0, 1]) this.face('m', [T[e], T[e ? 2 : 3], lo[e ? 2 : 3], lo[e]], o.edge || roof, [...f(s * ex / 2, 0), (ridge + ey) / 2]);
    }
    return this;
  }
  /** pyramid / hip roof */
  hip(u, v, w, d, eave, ridge, o = {}) {
    const ov = o.over ?? 0.5, a = w / 2 + ov, b = d / 2 + ov, th = o.th ?? 0.14, r = Math.max(0, b - a), q = Math.max(0, a - b), roof = o.roof, I = [u, v, eave - 40];
    const c = [[u - a, v - b, eave], [u + a, v - b, eave], [u + a, v + b, eave], [u - a, v + b, eave]], t1 = [u - q, v - r, ridge], t2 = [u + q, v + r, ridge];
    const m = o.roofMat || 'm';
    if (r > 0) { this.face(m, [c[0], c[1], t1], roof, I); this.face(m, [c[1], c[2], t2, t1], roof, I); this.face(m, [c[2], c[3], t2], roof, I); this.face(m, [c[3], c[0], t1, t2], roof, I); }
    else { this.face(m, [c[0], c[1], t2, t1], roof, I); this.face(m, [c[1], c[2], t2], roof, I); this.face(m, [c[2], c[3], t1, t2], roof, I); this.face(m, [c[3], c[0], t1], roof, I); }
    for (let i = 0; i < 4; i++) { const p = c[i], n = c[(i + 1) % 4]; this.face('m', [p, n, [n[0], n[1], eave - th], [p[0], p[1], eave - th]], o.edge || roof, [u, v, eave]); }
    this.face('m', c.map((p) => [p[0], p[1], eave - th]), o.soffit || C('#CFC9BE'), [u, v, eave + 40]);
    return this;
  }
  /** barrel tunnel (greenhouse) along v */
  tunnel(u, v, w, d, h, side, col, o = {}) {
    const N = 9, P = []; for (let i = 0; i <= N; i++) { const t = Math.PI * i / N; P.push([-Math.cos(t) * w / 2, side + Math.sin(t) * (h - side)]); }
    const prof = [[-w / 2, 0], ...P, [w / 2, 0]], m = o.mat || 'f';
    for (let i = 0; i < prof.length - 1; i++) this.face(m, [[u + prof[i][0], v - d / 2, prof[i][1]], [u + prof[i + 1][0], v - d / 2, prof[i + 1][1]], [u + prof[i + 1][0], v + d / 2, prof[i + 1][1]], [u + prof[i][0], v + d / 2, prof[i][1]]], col, [u, v, side * 0.6]);
    for (const s of [-1, 1]) this.face(m, prof.map((q) => [u + q[0], v + s * d / 2, q[1]]), col, [u, v, side * 0.6]);
    for (let j = 0; j <= Math.round(d / 4); j++) {                    // hoops
      const y = v - d / 2 + j * d / Math.round(d / 4);
      for (let i = 1; i < prof.length - 2; i++) { const a = prof[i], b = prof[i + 1], g = 0.05; this.face('m', [[u + a[0] * 1.006, y - g, a[1] + 0.02], [u + b[0] * 1.006, y - g, b[1] + 0.02], [u + b[0] * 1.006, y + g, b[1] + 0.02], [u + a[0] * 1.006, y + g, a[1] + 0.02]], o.hoop || C('#F4F4F0'), [u, v, 0]); }
    }
    return this;
  }
  /** round column / tank */
  cyl(u, v, r0, r1, y0, y1, col, o = {}) {
    const n = o.n || 14, m = o.mat || 'm', p = this.w(u, v), B = []; y0 += this.lift; y1 += this.lift;
    for (let i = 0; i <= n; i++) { const t = i / n * Math.PI * 2; B.push([Math.cos(t), Math.sin(t)]); }
    const sl = (r0 - r1) / Math.max(0.01, y1 - y0);
    for (let i = 0; i < n; i++) {
      const [c0, s0] = B[i], [c1, s1] = B[i + 1], n0 = V(c0, sl, s0).normalize(), n1 = V(c1, sl, s1).normalize();
      const a = V(p.x + c0 * r0, y0, p.z + s0 * r0), b = V(p.x + c1 * r0, y0, p.z + s1 * r0), c = V(p.x + c1 * r1, y1, p.z + s1 * r1), d = V(p.x + c0 * r1, y1, p.z + s0 * r1);
      this.tri(m, [a, c, b], [n0, n1, n1], [col]); this.tri(m, [a, d, c], [n0, n0, n1], [col]);
      if (r1 > 0.01 && o.cap !== false) this.tri(m, [V(p.x, y1, p.z), c, d].map((q) => q), [V(0, 1, 0)], [o.top || col]);
    }
    return this;
  }
  /** thin square bar between two 3-D points (frames, wires, fence rails) */
  bar(a, b, t, col, mat = 'm') {
    const A = this.w(...a), Bb = this.w(...b), d = V(0, 0, 0).copy(Bb).sub(A).normalize(), up = Math.abs(d.y) > 0.9 ? V(1, 0, 0) : V(0, 1, 0);
    const s = V(0, 0, 0).copy(d).cross(up).normalize().multiplyScalar(t / 2), q = V(0, 0, 0).copy(s).cross(d).normalize().multiplyScalar(t / 2);
    const c = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => V(0, 0, 0).addScaledVector(s, i).addScaledVector(q, j));
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4, n = V(0, 0, 0).copy(c[i]).add(c[j]).normalize(), P = [A.clone().add(c[i]), A.clone().add(c[j]), Bb.clone().add(c[j]), Bb.clone().add(c[i])];
      const g = V(0, 0, 0).copy(P[1]).sub(P[0]).cross(V(0, 0, 0).copy(P[2]).sub(P[0])).dot(n) < 0;
      this.tri(mat, g ? [P[0], P[2], P[1]] : [P[0], P[1], P[2]], [n], [col]); this.tri(mat, g ? [P[0], P[3], P[2]] : [P[0], P[2], P[3]], [n], [col]);
    }
    return this;
  }
  tree(type, u, v, s = 1, tint, y = 0) { if (this.lod) { const q = this.lod(type, s); if (!q) return this; [type, s] = q; } const p = this.w(u, v, y); this.trees.push({ type, x: p.x, y: p.y, z: p.z, s, tint }); return this; }
  glow(u, v, r, y = 0.12, k = 0.6) { const p = this.w(u, v, y), B = this.b('glow'), q = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]; for (const [a, b] of q) { B.p.push(p.x + a * r, p.y, p.z + b * r); B.n.push(0, 1, 0); B.c.push(k, .70 * k, .36 * k); B.t.push(a, b); B.v.push(...this.pv); B.k.push(0); } return this; }

  /** → Group of meshes. mode: uniform shared by the whole group */
  build(mode, { env, clip = false, foliage = 1, name = '' } = {}) {
    const T = textures(), g = new Group(); g.name = name;
    const M = {
      m: () => patch(new MeshStandardMaterial({ vertexColors: true, roughness: 0.86, metalness: 0 }), mode, { clip }),
      r: () => patch(new MeshStandardMaterial({ vertexColors: true, roughness: 0.52, metalness: 0.08, map: T.rib }), mode, { clip }),
      g: () => patch(new MeshStandardMaterial({ vertexColors: true, roughness: 0.12, metalness: 0.0, envMap: env, envMapIntensity: 1.25 }), mode, { clip, glass: true }),
      w: () => patch(new MeshStandardMaterial({ vertexColors: true, roughness: 0.08, metalness: 0.0, envMap: env, envMapIntensity: 0.85 }), mode, { clip, water: true }),
      f: () => patch(new MeshStandardMaterial({ vertexColors: true, roughness: 0.32, metalness: 0, transparent: true, opacity: 0.5, side: DoubleSide, depthWrite: false, envMap: env, envMapIntensity: 0.5, emissive: new Color('#F3E7A6'), emissiveIntensity: 0 }), mode, { clip }),
      gnd: () => patch(new MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 }), mode, { clip, ground: true }),
      e: () => patch(new MeshStandardMaterial({ vertexColors: true, roughness: 0.6, emissive: new Color('#FFB765'), emissiveIntensity: 0 }), mode, { clip }),
    };
    for (const k in this.buf) {
      const B = this.buf[k], G = new BufferGeometry();
      G.setAttribute('position', new Float32BufferAttribute(B.p, 3)); G.setAttribute('normal', new Float32BufferAttribute(B.n, 3));
      G.setAttribute('color', new Float32BufferAttribute(B.c, 3));
      if (k === 'r' || k === 'glow') G.setAttribute('uv', new Float32BufferAttribute(B.t, 2));
      if (k === 'gnd') G.setAttribute('aKind', new Float32BufferAttribute(B.k, 1));
      G.setAttribute('aPv', new Float32BufferAttribute(B.v, 3));
      let mesh;
      if (k === 'glow') { mesh = new Mesh(G, glowMat(mode)); mesh.renderOrder = 3; }
      else { mesh = new Mesh(G, M[k]()); mesh.receiveShadow = k !== 'f'; mesh.castShadow = k !== 'gnd' && k !== 'w' && k !== 'f'; if (mesh.castShadow) mesh.customDepthMaterial = depthFor(mode); if (k === 'f') mesh.renderOrder = 2; }
      mesh.frustumCulled = false; mesh.name = name + ':' + k; g.add(mesh);
    }
    const by = {}; for (const t of this.trees) (by[t.type] || (by[t.type] = [])).push(t);
    for (const type in by) for (const part of treeParts(type)) {
      const L = by[type], mat = part.leaf
        ? patch(new MeshStandardMaterial({ vertexColors: true, map: T.leaf, alphaTest: 0.5, alphaToCoverage: true, side: DoubleSide, roughness: 0.92, blending: CustomBlending, blendSrc: OneFactor, blendDst: ZeroFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneFactor }), mode, { clip, foliage: true, sway: true })
        : patch(new MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }), mode, { clip });
      const im = new InstancedMesh(part.geo, mat, L.length), m4 = new Matrix4(), q = new Quaternion(), r = rng(L.length * 131 + type.length), up = V(0, 1, 0);
      L.forEach((t, i) => {
        const s = t.s * r.r(0.92, 1.08); q.setFromAxisAngle(up, r() * 6.283); m4.compose(V(t.x, t.y, t.z), q, V(s, s * r.r(0.92, 1.1), s)); im.setMatrixAt(i, m4);
        im.setColorAt(i, part.leaf ? (t.tint || LEAF[type.replace(/^\w+-/, '')] || LEAF.broad)[Math.floor(r() * 3)] : (t.tint && t.tint.trunk) || C('#7C6650'));
      });
      im.castShadow = im.receiveShadow = true; im.customDepthMaterial = depthFor(mode, part.leaf ? { sway: true } : {}, part.leaf ? T.leaf : null);
      im.frustumCulled = false; im.name = name + ':tree:' + type + (part.leaf ? ':leaf' : ':trunk'); g.add(im);
    }
    return g;
  }
}

function glowMat(mode) {
  const m = new MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: DoubleSide, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneFactor });
  m.onBeforeCompile = (s) => {
    for (const k of ['uRing', 'uGate', 'uTime', 'uNight', 'uS']) s.uniforms[k] = U[k]; s.uniforms.uMode = mode;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + VERT_PARS + 'varying vec2 vq;').replace('#include <begin_vertex>', VERT_BEGIN + 'vq = uv;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vq; uniform float uNight; varying float vGrow;')
      .replace('#include <opaque_fragment>', 'float gr = clamp(1. - length(vq), 0., 1.); outgoingLight *= gr * gr * uNight * .85 * clamp(vGrow, 0., 1.);\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'glow';
  return m;
}

/* ───────── trees ───────── */
const L3 = (...h) => h.map((x) => C(x));
export const LEAF = {
  broad: L3('#5F8A45', '#55803F', '#6B954C'), round: L3('#6E9A4C', '#7AA653', '#648F47'), tall: L3('#4F7B42', '#5A8648', '#47723C'),
  palm: L3('#6F9A4F', '#7BA556', '#658F48'), bush: L3('#6B9449', '#7CA453', '#5D8743'), fruit: L3('#5C8C40', '#679748', '#548239'), flower: L3('#D98AA6', '#E7A3B6', '#F1E4DE'),
};
LEAF.ctx = Object.assign(L3('#C3CCB0', '#CDD4BC', '#B9C4A5'), { trunk: C('#D6CDBC') });
const partCache = {};
function leafGeo(blobs, n, size, seed, o = {}) {
  const r = rng(seed), p = [], nn = [], c = [], t = [], tot = blobs.reduce((a, b) => a + b[3] * b[3], 0);
  let y0 = 1e9, y1 = -1e9, cx = 0, cz = 0; blobs.forEach((b) => { y0 = Math.min(y0, b[1] - b[3]); y1 = Math.max(y1, b[1] + b[3]); });
  const cy = (y0 + y1) / 2, d = V(0, 0, 0), nr = V(0, 0, 0), a = V(0, 0, 0), b2 = V(0, 0, 0), q = V(0, 0, 0), sn = V(0, 0, 0);
  for (let i = 0; i < n; i++) {
    let k = r() * tot, B = blobs[0]; for (const b of blobs) { k -= b[3] * b[3]; if (k <= 0) { B = b; break; } }
    const z = r.r(-0.55, 1), an = r() * 6.283, s = Math.sqrt(1 - z * z); d.set(Math.cos(an) * s, z, Math.sin(an) * s);
    const rad = B[3] * r.r(0.68, 1.0), px = B[0] + d.x * rad, py = B[1] + d.y * rad * (o.flat || 0.82), pz = B[2] + d.z * rad;
    nr.copy(d).add(V(r.r(-.7, .7), r.r(-.5, .9), r.r(-.7, .7))).normalize();
    a.set(-nr.z, 0, nr.x); if (a.lengthSq() < 1e-4) a.set(1, 0, 0); a.normalize(); b2.copy(nr).cross(a);
    const ro = r() * 6.283, ca = Math.cos(ro), sa = Math.sin(ro), hs = size * r.r(0.78, 1.2) / 2, sp = Math.floor(r() * 3), ux = (sp % 2) * 0.5, uy = (sp >> 1) * 0.5;
    const depth = (rad / B[3] - 0.68) / 0.32, hgt = (py - y0) / (y1 - y0), l0 = (0.62 + 0.42 * Math.pow(Math.max(0, hgt), 0.8)) * (0.80 + 0.22 * depth) * r.r(0.90, 1.10), lum = o.soft ? 0.72 + 0.3 * l0 : l0;
    const co = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]];
    for (const [i0, j0] of co) {
      const x = i0 * ca - j0 * sa, y = i0 * sa + j0 * ca;
      q.set(px + (a.x * x + b2.x * y) * hs, py + (a.y * x + b2.y * y) * hs, pz + (a.z * x + b2.z * y) * hs); p.push(q.x, q.y, q.z);
      sn.set(q.x - cx, (q.y - cy) * 1.1 + 0.25 * (y1 - y0), q.z - cz).normalize().multiplyScalar(0.72).addScaledVector(d, 0.45).normalize(); nn.push(sn.x, sn.y, sn.z);
      c.push(lum, lum, lum); t.push(ux + (i0 + 1) / 4, uy + (j0 + 1) / 4);
    }
  }
  return mk(p, nn, c, t);
}
function mk(p, n, c, t) { const G = new BufferGeometry(); G.setAttribute('position', new Float32BufferAttribute(p, 3)); G.setAttribute('normal', new Float32BufferAttribute(n, 3)); G.setAttribute('color', new Float32BufferAttribute(c, 3)); if (t) G.setAttribute('uv', new Float32BufferAttribute(t, 2)); return G; }
function tubeGeo(paths, sides = 6) {
  const p = [], n = [], c = [];
  for (const P of paths) for (let i = 0; i < P.length - 1; i++) {
    const A = P[i], B = P[i + 1];
    for (let s = 0; s < sides; s++) {
      const a0 = s / sides * 6.2832, a1 = (s + 1) / sides * 6.2832, f = (Q, a) => [Q[0] + Math.cos(a) * Q[3], Q[1], Q[2] + Math.sin(a) * Q[3]], N = (a) => [Math.cos(a), 0.1, Math.sin(a)];
      const q = [f(A, a0), f(B, a1), f(A, a1), f(A, a0), f(B, a0), f(B, a1)], m = [N(a0), N(a1), N(a1), N(a0), N(a0), N(a1)];
      for (let k = 0; k < 6; k++) { p.push(...q[k]); n.push(...m[k]); const l = 0.72 + 0.28 * Math.min(1, q[k][1] / 1.5); c.push(l, l, l); }
    }
  }
  return mk(p, n, c);
}
function palmLeaves(H, seed) {
  const r = rng(seed), p = [], n = [], c = [], t = [], N = 13;
  for (let i = 0; i < N; i++) {
    const an = i / N * 6.283 + r.r(-.15, .15), up = i % 3 === 0 ? 0.95 : i % 3 === 1 ? 0.5 : 0.12, len = r.r(2.5, 3.0), seg = 5, wd = 0.62, dx = Math.cos(an), dz = Math.sin(an);
    let x = 0, y = H, sl = up; const pts = [];
    for (let k = 0; k <= seg; k++) { pts.push([x, y]); const st = len / seg, a = Math.atan(sl); x += Math.cos(a) * st; y += Math.sin(a) * st; sl -= 0.42; }
    for (let k = 0; k < seg; k++) for (const sd of [-1, 1]) {
      const [x0, h0] = pts[k], [x1, h1] = pts[k + 1], v0 = 0.5 + k / seg * 0.5, v1 = 0.5 + (k + 1) / seg * 0.5, drop = 0.24;
      const a = [dx * x0, h0, dz * x0], b = [dx * x1, h1, dz * x1], c0 = [a[0] - dz * wd * sd, h0 - drop, a[2] + dx * wd * sd], c1 = [b[0] - dz * wd * sd, h1 - drop, b[2] + dx * wd * sd];
      const uo = 0.75 + sd * 0.25, Q = [[a, 0.75, v0], [b, 0.75, v1], [c1, uo, v1], [a, 0.75, v0], [c1, uo, v1], [c0, uo, v0]];
      const l = 0.78 + 0.3 * (k / seg) * r.r(0.8, 1);
      for (const [P, uu, vv] of Q) { p.push(...P); n.push(dx * 0.35, 0.93, dz * 0.35); c.push(l, l, l); t.push(uu, vv); }
    }
  }
  return mk(p, n, c, t);
}
function treeParts(type) {
  if (partCache[type]) return partCache[type];
  const base = type.replace(/^(ctx|lo|xlo|cxl)-/, ''), pre = type === base ? '' : type.split('-')[0], lite = { '': 1, ctx: 0.42, lo: 0.3, xlo: 0.13, cxl: 0.13 }[pre], N = (n) => Math.round(n * 1.55 * lite), sz = (s) => s * { '': 0.84, ctx: 1.12, lo: 1.26, xlo: 1.85, cxl: 1.85 }[pre], so = pre[0] === 'c' ? { soft: 1 } : {}, far = pre[1] === 'l' || pre[0] === 'x', stem = (paths, sides) => tubeGeo(far ? [paths[0].filter((_, i, z) => i === 0 || i === z.length - 1)] : paths, far ? 3 : sides);
  let P;
  if (base === 'broad') P = [
    { leaf: 1, geo: leafGeo([[0, 5.1, 0, 2.5], [1.9, 4.5, 0.4, 1.9], [-1.7, 4.6, 0.9, 1.9], [0.3, 4.4, -1.9, 1.9], [-0.5, 4.3, 1.9, 1.7], [0.2, 6.5, 0.1, 1.7]], N(190), sz(1.75), 11, so) },
    { geo: stem([[[0, 0, 0, .27], [.05, 1.4, .02, .2], [.02, 3.2, 0, .15]], [[.04, 2, 0, .12], [1.1, 3.8, .2, .06]], [[.04, 2.3, 0, .12], [-1, 3.9, .5, .06]], [[.04, 2.5, 0, .1], [.2, 4, -1.1, .05]]]) }];
  else if (base === 'tall') P = [
    { leaf: 1, geo: leafGeo([[0, 5.2, 0, 1.9], [.9, 6.6, .3, 1.7], [-.8, 7.2, -.4, 1.7], [.1, 8.7, .1, 1.5], [.2, 4, .9, 1.4], [-.4, 4.2, -1, 1.4]], N(180), sz(1.6), 12, so) },
    { geo: stem([[[0, 0, 0, .24], [0, 3, 0, .17], [0, 7, 0, .07]]]) }];
  else if (base === 'round' || base === 'flower') P = [
    { leaf: 1, geo: leafGeo([[0, 2.7, 0, 1.35], [.6, 2.3, .3, 1], [-.5, 2.4, .4, 1], [0, 2.3, -.6, 1]], N(96), sz(1.15), 13, so) },
    { geo: stem([[[0, 0, 0, .12], [0, 1.8, 0, .08]]], 5) }];
  else if (base === 'fruit') P = [
    { leaf: 1, geo: leafGeo([[0, 2.5, 0, 1.75], [.7, 2.2, .5, 1.25], [-.8, 2.3, -.4, 1.25]], N(110), sz(1.3), 14, so) },
    { geo: stem([[[0, 0, 0, .15], [0, 1.4, 0, .1]]], 5) }];
  else if (base === 'bush') P = [{ leaf: 1, geo: leafGeo([[0, .55, 0, .85], [.5, .5, .2, .6], [-.45, .5, -.25, .62]], N(44), sz(1.0), 15, so) }];
  else P = [{ leaf: 1, geo: palmLeaves(6.2, 16) }, { geo: stem([[[0, 0, 0, .24], [.06, 1, 0, .16], [.12, 3.4, 0, .13], [0, 6.25, 0, .12]]], 7) }];
  return (partCache[type] = P);
}
