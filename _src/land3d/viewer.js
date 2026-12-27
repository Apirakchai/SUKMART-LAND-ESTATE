/* Plot viewer: scene, light by the real sun of the day, camera, change-over between states, labels, small traffic. */
import {
  BufferGeometry, Color, CustomToneMapping, DataTexture, Float32BufferAttribute, DirectionalLight, HemisphereLight, InstancedMesh, LinearFilter,
  Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, NoColorSpace, PCFShadowMap, PerspectiveCamera, PlaneGeometry,
  PMREMGenerator, Quaternion, RGBAFormat, SRGBColorSpace, Scene, ShaderChunk, SphereGeometry, ShaderMaterial, BackSide, TextureLoader, Vector3, WebGLRenderer, CylinderGeometry, TorusGeometry,
} from 'three';
import { C, Kit, U, patch, textures, rng } from './kit.js';

/* keep colours as painted, only roll off the highlights */
ShaderChunk.tonemapping_pars_fragment = ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',
  'vec3 CustomToneMapping( vec3 c ) { c *= toneMappingExposure; float p = max( c.r, max( c.g, c.b ) ); if ( p < .72 ) return c; float n = 1. - .0784 / ( p + .28 - .72 ); c *= n / p; float g = 1. - 1. / ( .18 * ( p - n ) + 1. ); return mix( c, vec3( n ), g ); }');
const RAD = Math.PI / 180, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** sun height and compass bearing (radians) for a Thai clock time on the given day */
export function sunAt(date, hour, lat, lon) {
  const n = Math.floor((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - Date.UTC(date.getFullYear(), 0, 0)) / 864e5);
  const g = 2 * Math.PI / 365 * (n - 1 + (hour - 12) / 24);
  const dec = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const ha = ((hour * 60 + eq + 4 * lon - 420) / 4 - 180) * RAD, la = lat * RAD;
  const el = Math.asin(Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(ha));
  return { el, az: Math.atan2(Math.sin(ha), Math.cos(ha) * Math.sin(la) - Math.tan(dec) * Math.cos(la)) + Math.PI };
}

/* light and backdrop by sun height (degrees) */
const KEYS = [
  { e: -10, sun: '#A9BEF2', si: 0.62, sky: '#5A72B4', gr: '#363A55', hi: 1.25, b0: '#0B1B3C', b1: '#1A3364', n: 1, ex: 1.2 },
  { e: -4, sun: '#C3B4DC', si: 0.5, sky: '#7F8CC4', gr: '#6A6480', hi: 1.3, b0: '#1C2F5F', b1: '#454F80', n: 1, ex: 1.12 },
  { e: -1.4, sun: '#E0AFAE', si: 0.6, sky: '#A6A2C8', gr: '#9A8088', hi: 1.4, b0: '#2E4274', b1: '#665F86', n: 0.9, ex: 1.06 },
  { e: 0.2, sun: '#FF9A5C', si: 1.4, sky: '#CDB9CB', gr: '#BD9A8C', hi: 1.5, b0: '#D6BFC4', b1: '#F7D3B2', n: 0.6, ex: 1.03 },
  { e: 3.5, sun: '#FFA45E', si: 2.5, sky: '#D6C6CF', gr: '#C6A893', hi: 1.45, b0: '#DDCBC4', b1: '#FAE0BE', n: 0.34, ex: 1.02 },
  { e: 12, sun: '#FFCB8E', si: 3.1, sky: '#D3DBEA', gr: '#C4B49D', hi: 1.2, b0: '#EBDFCF', b1: '#FAF1E0', n: 0, ex: 1 },
  { e: 34, sun: '#FFF0DA', si: 3.5, sky: '#DFE9F6', gr: '#D2C6B0', hi: 1.32, b0: '#EEE8DC', b1: '#FBFAF6', n: 0, ex: 1 },
].map((k) => ({ ...k, sun: new Color(k.sun), sky: new Color(k.sky), gr: new Color(k.gr), c0: new Color(k.b0), c1: new Color(k.b1) }));

export class PlotViewer {
  /** o: {canvas, root, site:{PLOT, context, states:[fn…], keys:[…]}, assets, onTone} */
  constructor(o) {
    this.o = o; const { canvas, site } = o; this.site = site; this.P = site.PLOT;
    const r = this.r = new WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!o.keep });
    r.shadowMap.enabled = true; r.shadowMap.type = PCFShadowMap; r.shadowMap.autoUpdate = false; r.toneMapping = CustomToneMapping; r.setClearColor(0, 0);
    this.scene = new Scene(); this.cam = new PerspectiveCamera(26, 1, 40, 1600);
    this.sun = new DirectionalLight(0xffffff, 3); this.hemi = new HemisphereLight(0xffffff, 0xffffff, 1); this.scene.add(this.sun, this.sun.target, this.hemi);
    this.sun.castShadow = true; const R = this.P.R, K = this.K = R / 170, S = this.sun.shadow; S.mapSize.set(o.shadow || 2048, o.shadow || 2048); S.radius = o.shadow > 2048 ? 3.2 : 2.4; S.bias = -0.0008; S.normalBias = 0.14 * K; U.uS.value = K;
    const sc = S.camera; sc.left = sc.bottom = -R; sc.right = sc.top = R; sc.near = R * 1.4; sc.far = R * 4; sc.updateProjectionMatrix(); const dir = this.P.dir || [1, 0]; U.uDir.value.set(dir[0], dir[1]);
    const [cx, cy] = this.P.center, g = this.P.gate; U.uGate.value.set(g[0] - cx, -(g[1] - cy)); U.uR.value = R;
    this.maxRing = 0; for (const [x, y] of site.outline) this.maxRing = Math.max(this.maxRing, Math.hypot(x - g[0], y - g[1])); this.maxRing += 40 * K;

    textures(); this.white = dot(255); U.uAOa.value = U.uAOb.value = this.white; U.uSplat.value = dot(110);
    const A = site.aoRect; U.uAOr.value = [A[0], A[1], 1 / A[2], 1 / A[2]]; const Q = site.splatRect; if (Q) U.uSplatR.value = [Q[0], Q[1], 1 / Q[2], 1 / Q[3]];
    this.env = this.makeEnv(); this.ao = {}; this.groups = []; this.modes = []; this.state = o.first || 0; this.tr = null;
    this.t = 9.5; this.date = o.date || new Date();
    this.th = 2.1; this.ph = 1; this.zoom = 1; this.tgt = new Vector3(0, 0, 0); this.go = null; this.base = { d: 700, x: 0, y: 0 }; this.w = this.h = 100;
    this.auto = !o.still; this.sway = this.swT = this.swA = 0; this.vx = 0;
    const bg = this.bg = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms: { a: { value: new Color() }, b: { value: new Color() }, k: { value: 0 } },
      vertexShader: 'varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,1.,1.);}',
      fragmentShader: 'varying vec2 q;uniform vec3 a,b;uniform float k;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}void main(){float t=smoothstep(0.,1.,q.y);vec3 c=mix(b,a,t);c+=(h(gl_FragCoord.xy)-.5)/255.;gl_FragColor=vec4(c,1.);}' })); bg.frustumCulled = false; bg.renderOrder = -10; this.scene.add(bg);
    const i0 = this.state; this.buildContext(); this.ensure(i0); this.groups[i0].visible = true;
    this.labels = [].map.call(o.root ? o.root.querySelectorAll('[data-at]') : [], (el) => { const [x, y, h] = el.getAttribute('data-at').split(',').map(Number); return { el, slug: el.getAttribute('data-slab'), m: el.getAttribute('data-mode').split(' '), p: new Vector3(x - cx, h || 0, -(y - cy)), on: false }; }); this.pinSlabs();
    this.markLabels(); this.north = o.root && o.root.querySelector('.l3d-north svg');
    let left = 1 + (site.splat && !o.noAO ? 1 : 0); const done = () => { if (!--left && o.onReady) o.onReady(); };
    this.setTime(this.t); this.loadAO(i0, done); if (site.parts && !o.still) { left++; this.fill(i0, done); } if (site.splat && !o.noAO) this.tex(site.splat, (t) => { t.colorSpace = SRGBColorSpace; U.uSplat.value = t; this.dirty(); done(); });
  }
  tex(url, cb) { new TextureLoader().load(this.o.assets + url, (t) => { t.colorSpace = NoColorSpace; t.flipY = false; t.anisotropy = 4; t.needsUpdate = true; cb(t); }); }
  loadAO(i, cb) { const k = this.site.keys[i]; if (this.ao[k]) { cb && cb(); return; } if (this.o.noAO) { this.ao[k] = this.white; cb && cb(); return; } this.tex(this.site.aoFile(k), (t) => { this.ao[k] = t; if (this.state === i && !this.tr) U.uAOa.value = U.uAOb.value = t; this.dirty(); cb && cb(); }); }
  makeEnv() {
    const s = new Scene(), m = new ShaderMaterial({ side: BackSide, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 d;void main(){float h=normalize(d).y;vec3 c=h>0.?mix(vec3(.96,.93,.87),vec3(.42,.60,.86),pow(h,.55)):mix(vec3(.80,.76,.68),vec3(.55,.52,.47),pow(-h,.5));c+=vec3(1.,.9,.7)*1.6*pow(max(0.,dot(normalize(d),normalize(vec3(.5,.55,.6)))),40.);gl_FragColor=vec4(c,1.);}' });
    s.add(new Mesh(new SphereGeometry(50, 32, 16), m)); const p = new PMREMGenerator(this.r), t = p.fromScene(s, 0, 1, 100).texture; p.dispose(); return t;
  }
  buildContext() {
    const steady = { value: 0 }, P = this.P, k = new Kit(P.center); this.site.context(k);
    const g = k.build(steady, { env: this.env, clip: true, name: 'ctx' }); this.ctxGroup = g; this.scene.add(g);
    // the plinth
    const R = P.R, K = this.K, side = new Mesh(new CylinderGeometry(R, R - 1.2 * K, 7 * K, 160, 1, true), patchPlain(new MeshStandardMaterial({ color: '#E5DCCB', roughness: 0.9 }))); side.position.y = -3.5 * K - 0.02; side.receiveShadow = false; this.scene.add(side);
    const rim = this.rim = new Mesh(new TorusGeometry(R + 0.05 * K, 0.62 * K, 8, 220), new MeshStandardMaterial({ color: '#C9A45C', roughness: 0.34, metalness: 0.55, envMap: this.env, envMapIntensity: 1.1 })); rim.rotation.x = Math.PI / 2; rim.position.y = -0.1 * K; this.scene.add(rim);
    const sh = this.under = new Mesh(new PlaneGeometry(R * 3.1, R * 3.1), new MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false })); sh.material.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vq;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvq=uv;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vq;').replace('#include <opaque_fragment>', 'float d=length(vq-.5)*2.*1.55;float a=(1.-smoothstep(.80,1.5,d));gl_FragColor=vec4(diffuse,a*a*.34);'); };
    sh.material.color.set('#5b4c37'); sh.rotation.x = -Math.PI / 2; sh.position.y = -7.4 * K; sh.renderOrder = -2; this.scene.add(sh);
    // boundary: a gold line with corner pins; the frontage is wider
    if (this.site.table) return this.tableLines(steady);
    const kb = new Kit(P.center), O = this.site.outline, n = O.length, gold = C('#CDA04C'), hi = C('#E2B964');
    for (let q = 0; q < n; q++) {
      const i = (this.site.frontEdge + q) % n, f = q === 0, a = O[i], b = O[(i + 1) % n], w = (f ? 1.3 : 0.62) * K, y = f ? 0.24 : (this.site.wallTop || 2.2), L = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / L, dy = (b[1] - a[1]) / L, m = Math.ceil(L / (3 * K)), h = w / 2;
      for (let j = 0; j < m; j++) { const s0 = j / m * L - (j ? 0 : h), s1 = (j + 1) / m * L + (j === m - 1 ? h : 0), X = (s, o) => [a[0] + dx * s - dy * o, a[1] + dy * s + dx * o]; kb.patch([X(s0, -h), X(s1, -h), X(s1, h), X(s0, h)], y, f ? hi : gold, { mat: 'line' }); }
    }
    this.line = new Mesh(kbGeo(kb.buf.line), new MeshBasicMaterial({ vertexColors: true, toneMapped: false })); this.line.renderOrder = 1; this.scene.add(this.line);
    // traffic
    const kc = new Kit([0, 0]); this.site.car(kc, 0, 0, 0, '#FFFFFF'); kc.patch([[-2.4, -1.05], [2.4, -1.05], [2.4, 1.05], [-2.4, 1.05]], 0.03, C('#A79F92'), { mat: 'm' });
    const cg = kbGeo(kc.buf.m), cm = patch(new MeshStandardMaterial({ vertexColors: true, roughness: 0.4 }), steady, { clip: true }), cols = ['#FFFFFF', '#F2F0EA', '#4A4E55', '#D9D6CF', '#8C2F2C', '#FFFFFF', '#6B7A88'], r = rng(77);
    this.traffic = []; for (const T of this.site.traffic || []) { const path = arc(T.path); for (let i = 0; i < T.n; i++) { const off = T.off[i % T.off.length]; this.traffic.push({ path, off, dir: off >= 0 ? 1 : -1, s: r() * path.L, v: r.r(T.v[0], T.v[1]) }); } }
    const im = this.cars = new InstancedMesh(cg, cm, Math.max(1, this.traffic.length)); im.frustumCulled = false; im.receiveShadow = true; im.visible = this.traffic.length > 0; this.traffic.forEach((c, i) => im.setColorAt(i, new Color(cols[i % cols.length]))); this.moveCars(0); this.scene.add(im);
  }
  /* ── the table of the front page: several slabs instead of one plot ── */
  tableLines(steady) {
    const kc = new Kit([0, 0]); kc.box(0, 0, 0.1, 0.1, 0.1, C('#fff')); this.traffic = []; this.cars = new InstancedMesh(kbGeo(kc.buf.m), patch(new MeshStandardMaterial({ vertexColors: true }), steady, {}), 1); this.cars.visible = false; this.lines = [];
    const st = this.site.keys[this.state]; this.line = new Mesh(this.slabLines(st), new MeshBasicMaterial({ vertexColors: true, toneMapped: false })); this.line.renderOrder = 1; this.scene.add(this.line);
  }
  slabLines(st) {
    if (this.lines[st]) return this.lines[st]; const kb = new Kit([0, 0]), y = this.site.lift + 0.35, w = 2.6, h = w / 2, gold = C('#D2A650');
    for (const s of this.site.slugs) { const O = this.site.outlineAt(st, s), n = O.length; for (let i = 0; i < n; i++) { const a = O[i], b = O[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / L, dy = (b[1] - a[1]) / L, X = (q, o) => [a[0] + dx * q - dy * o, a[1] + dy * q + dx * o]; kb.patch([X(-h, -h), X(L + h, -h), X(L + h, h), X(-h, h)], y, gold, { mat: 'line' }); } }
    return (this.lines[st] = kbGeo(kb.buf.line));
  }
  pinSlabs() { if (!this.site.table) return; const st = this.site.keys[this.state]; for (const l of this.labels) if (l.slug === 'pitch') { const [x, y] = this.site.spot(st); l.p.set(x, 0.4, -y); } else if (l.slug) { const O = this.site.outlineAt(st, l.slug), x = O.reduce((a, p) => a + p[0], 0) / O.length, y = O.reduce((a, p) => a + p[1], 0) / O.length; l.p.set(x, this.site.lift + 6, -y); } }
  /** build the slabs one after another between frames */
  fill(i, cb) { const F = this.site.parts(this.site.keys[i]), g = this.groups[i], mode = this.modes[i]; let n = 0; const step = () => { if (n >= F.length) { this.r.shadowMap.needsUpdate = true; this.dimAll(); this.dirty(); cb && cb(); return; } const k = new Kit([0, 0]); F[n++](k); const q = k.build(mode, { env: this.env, name: this.site.keys[i] }); while (q.children.length) g.add(q.children[0]); this.r.shadowMap.needsUpdate = true; this.dirty(); setTimeout(step, 30); }; setTimeout(step, 0); }
  /** other arrangement (the stage was turned) */
  turn(i) { if (i === this.state) return; const a = this.state; this.groups[a].visible = false; this.state = i; const fresh = !this.groups[i]; this.ensure(i).visible = true; if (fresh && !this.o.still) this.fill(i); this.line.geometry = this.slabLines(this.site.keys[i]); this.pinSlabs(); this.loadAO(i, () => { U.uAOa.value = U.uAOb.value = this.ao[this.site.keys[this.state]] || this.white; this.dirty(); }); this.markLabels(); this.r.shadowMap.needsUpdate = true; this.dirty(); }
  /** the slab under a stage point */
  slabAt(x, y) { const g = this.pick(x, y, this.site.lift); if (!g) return null; let best = null, bd = 14; for (const s of this.site.slugs) { const O = this.site.outlineAt(this.site.keys[this.state], s), X = g.x, Y = -g.z; let c = false, d = 1e9; for (let i = 0, j = O.length - 1; i < O.length; j = i++) { const a = O[i], b = O[j]; if ((a[1] > Y) !== (b[1] > Y) && X < (b[0] - a[0]) * (Y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; const t = clamp(((X - a[0]) * (b[0] - a[0]) + (Y - a[1]) * (b[1] - a[1])) / ((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2), 0, 1); d = Math.min(d, Math.hypot(X - a[0] - t * (b[0] - a[0]), Y - a[1] - t * (b[1] - a[1]))); } if (c) return s; if (d < bd) { bd = d; best = s; } } return best; }
  /** camera place that shows one slab large inside the free part of the stage */
  aim(slug) {
    const keep = [this.th, this.ph, this.zoom, this.tgt.x, this.tgt.z, this.swA], O = this.site.outlineAt(this.site.keys[this.state], slug).map(([x, y]) => new Vector3(x, this.site.lift, -y)), f = this.free, W = this.w, H = this.h, L = this.site.look[slug];
    const box = { x: (f.x0 + f.x1) / W - 1, y: 1 - (f.y0 + f.y1) / H, w: (f.x1 - f.x0) / W * 2 * 0.8, h: (f.y1 - f.y0) / H * 2 * 0.72 }; this.swA = 0; this.th = L[0]; this.ph = L[1]; const c = new Vector3(); O.forEach((p) => c.add(p)); c.multiplyScalar(1 / O.length); this.tgt.set(c.x, 0, c.z); this.zoom = 2; const p = new Vector3();
    for (let n = 0; n < 6; n++) { this.place(); let a = 9, b = -9, e = 9, g = -9; for (const q of O) { p.copy(q).project(this.cam); a = Math.min(a, p.x); b = Math.max(b, p.x); e = Math.min(e, p.y); g = Math.max(g, p.y); } const at = (x, y) => this.pick((x + 1) / 2 * W, (1 - y) / 2 * H), m = at((a + b) / 2, (e + g) / 2), t = at(box.x, box.y); if (m && t) { this.tgt.x += m.x - t.x; this.tgt.z += m.z - t.z; } this.zoom = clamp(this.zoom * Math.min(box.w / (b - a), box.h / (g - e)), 1, 16); }
    const v = { th: this.th, ph: this.ph, zoom: this.zoom, x: this.tgt.x, z: this.tgt.z }; [this.th, this.ph, this.zoom, this.tgt.x, this.tgt.z, this.swA] = keep; return v;
  }
  /** how much of the boundary is drawn, 0…1 */
  lineAt(k) { const n = this.line.geometry.attributes.position.count / 6; this.line.geometry.setDrawRange(0, Math.round(n * k) * 6); this.dirty(); }
  moveCars(dt) {
    const m = new Matrix4(), q = new Quaternion(), up = new Vector3(0, 1, 0), one = new Vector3(1, 1, 1), [cx, cy] = this.P.center;
    this.traffic.forEach((c, i) => {
      c.s = (c.s + dt * c.v) % c.path.L; const s = c.dir > 0 ? c.s : c.path.L - c.s, [x, y, dx, dy] = c.path.at(s), X = x - dy * c.off - cx, Y = y + dx * c.off - cy;
      q.setFromAxisAngle(up, Math.atan2(dy * c.dir, dx * c.dir)); m.compose(new Vector3(X, 0.1, -Y), q, one); this.cars.setMatrixAt(i, m);
    });
    this.cars.instanceMatrix.needsUpdate = true;
  }
  ensure(i) {
    if (this.groups[i]) return this.groups[i];
    const mode = this.modes[i] = { value: 0 }, k = new Kit(this.P.center); if (!this.site.parts || this.o.still) this.site.states[i](k);
    const g = k.build(mode, { env: this.env, name: this.site.keys[i] }); g.visible = false; this.scene.add(g); this.groups[i] = g; if (this.night != null) this.dimAll(); return g;
  }
  /** cross over to another state */
  show(i, instant) {
    if (i === this.state && !this.tr) return;
    if (this.tr) this.finish();
    if (i === this.state) return;
    const a = this.state, b = i; this.ensure(b);
    const start = () => {
      this.state = b; U.uAOa.value = this.ao[this.site.keys[a]] || this.white; U.uAOb.value = this.ao[this.site.keys[b]] || this.white;
      this.modes[a].value = -1; this.modes[b].value = 1; this.groups[b].visible = true; U.uRing.value = 0; this.tr = { a, b, t: 0 }; this.markLabels();
      if (instant) this.finish(); this.dirty();
    };
    this.loadAO(b, start);
    this.touched = false; this.auto = !this.o.still; if (!instant) { const was = this.state; this.state = b; const v = this.view(b); this.frameUp2(v, was); }
  }
  /** glide to a view while the framing for the new state is worked out */
  frameUp2(v, was) { const from = { ...this.base }, th = this.th + this.swA, ph = this.ph, zm = this.zoom, x = this.tgt.x, z = this.tgt.z; this.go = {}; this.frameUp(); const to = this.base; this.base = from; this.state = was; this.th = th; this.sway = 0; this.swT = 0; this.swA = 0; this.ph = ph; this.zoom = zm; this.tgt.set(x, 0, z); this.fly(v, 2.3); this.go.base = [from, to]; }
  finish() { const T = this.tr; if (!T) return; this.groups[T.a].visible = false; this.modes[T.a].value = 0; this.modes[T.b].value = 0; U.uRing.value = 1e4; U.uGlow.value = 0; U.uAOa.value = U.uAOb.value; this.tr = null; this.r.shadowMap.needsUpdate = true; }
  fly(v, d = 2.2) { let th = v.th ?? this.th; while (th - this.th > Math.PI) th -= 2 * Math.PI; while (th - this.th < -Math.PI) th += 2 * Math.PI; this.go = { t: 0, d, a: [this.th, this.ph, this.zoom, this.tgt.x, this.tgt.z], b: [th, v.ph ?? this.ph, v.zoom ?? 1, v.x ?? 0, v.z ?? 0] }; this.dirty(); }
  setTime(h) {
    this.t = h; const s = sunAt(this.date, h, this.P.lat, this.P.lon), e = s.el / RAD; let i = 0; while (i < KEYS.length - 2 && e > KEYS[i + 1].e) i++;
    const A = KEYS[i], B = KEYS[i + 1], t = clamp((e - A.e) / (B.e - A.e), 0, 1), mix = (k) => A[k].clone().lerp(B[k], t), num = (k) => lerp(A[k], B[k], t);
    this.sun.color.copy(mix('sun')); this.sun.intensity = num('si'); this.hemi.color.copy(mix('sky')); this.hemi.groundColor.copy(mix('gr')); this.hemi.intensity = num('hi'); this.r.toneMappingExposure = num('ex'); U.uNight.value = num('n'); U.uSunC.value.copy(this.sun.color).multiplyScalar(this.sun.intensity);
    let el = s.el, az = s.az; if (e < 1.2) { const m = clamp((1.2 - e) / 4, 0, 1); el = lerp(Math.max(s.el, 0.05), 0.75, m); }       // after sunset a soft moonlight keeps the shapes readable
    el = Math.max(el, 0.055); this.sun.position.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)).multiplyScalar(this.P.R * 2.7);
    this.night = U.uNight.value; this.dimAll();
    this.bg.material.uniforms.a.value.copy(mix('c0')).convertLinearToSRGB(); this.bg.material.uniforms.b.value.copy(mix('c1')).convertLinearToSRGB();
    this.under.material.opacity = 1; this.under.material.color.set(e > 0 ? '#5b4c37' : '#050c1e');
    this.r.shadowMap.needsUpdate = true; if (this.o.onTone) this.o.onTone({ top: '#' + mix('c0').getHexString(), bottom: '#' + mix('c1').getHexString(), dark: e < -0.55, el: e }); this.dirty();
  }
  dimAll() {
    this.scene.traverse((o) => { const m = o.material; if (!m) return; if (o.name.endsWith(':e')) m.emissiveIntensity = this.night * 2.4; if (o.name.endsWith(':f')) m.emissiveIntensity = this.night * 0.62; if (m.envMap) { m.userData.env ??= m.envMapIntensity; m.envMapIntensity = m.userData.env * (1 - 0.86 * this.night); } });
  }
  /** free: the part of the stage the model may use, in css px {x0,y0,x1,y1} */
  resize(w, h, dpr, free) {
    this.w = w; this.h = h; this.free = free || { x0: 0, y0: 0, x1: w, y1: h }; this.r.setPixelRatio(dpr); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.frameUp(); this.dirty();
  }
  /** tall stage → the plot fills the width; wide stage → the whole round model is in view */
  wide() { const f = this.free; if (this.site.table) return this.state ? 0 : clamp(((f.x1 - f.x0) / (f.y1 - f.y0) - 1.12) / 0.3, 0, 1); return f.wide ? 1 : clamp(((f.x1 - f.x0) / (f.y1 - f.y0) - 1.02) / 0.42, 0, 1); }
  view(i) { const V = this.site.views[i], k = this.wide(), a = V.tall, b = V.wide; return { th: lerp(a.th, b.th, k), ph: lerp(a.ph, b.ph, k), zoom: 1, x: 0, z: 0 }; }
  frameUp() {
    const f = this.free, W = this.w, H = this.h, k = this.wide(), v = this.view(this.state), R = this.P.R, [cx, cy] = this.P.center;
    const box = { x: (f.x0 + f.x1) / W - 1, y: 1 - (f.y0 + f.y1) / H, w: (f.x1 - f.x0) / W * 2, h: (f.y1 - f.y0) / H * 2 };
    const disc = []; for (let i = 0; i < 28; i++) { const t = i / 28 * 6.2832; disc.push(new Vector3(Math.cos(t) * R, 2, Math.sin(t) * R)); }
    const plot = this.site.table ? this.site.slugs.flatMap((s) => this.site.outlineAt(this.site.keys[this.state], s)).map(([x, y]) => new Vector3(x, this.site.lift + 4, -y)) : this.site.outline.map(([x, y]) => new Vector3((x - cx) * 1.045, 3, -(y - cy) * 1.045));
    const solve = (pts, pad) => {
      let d = 700, o = null; const p = new Vector3(); this.cam.projectionMatrix.identity(); this.cam.updateProjectionMatrix();
      for (let n = 0; n < 7; n++) {
        this.eye(v.th, v.ph, d, 0, 0); let a = 9, b = -9, c = 9, e = -9; for (const q of pts) { p.copy(q).project(this.cam); a = Math.min(a, p.x); b = Math.max(b, p.x); c = Math.min(c, p.y); e = Math.max(e, p.y); }
        o = [(a + b) / 2, (c + e) / 2]; const s = Math.max((b - a) / (box.w * pad), (e - c) / (box.h * pad)); d *= s; if (Math.abs(s - 1) < 0.002) break;
      }
      return { d, x: box.x - o[0], y: box.y - o[1] };
    };
    const A = k < 1 ? solve(plot, this.site.table ? 0.93 : 0.95) : null, B = k > 0 ? solve(disc, 0.985) : null, C0 = A && B ? { d: Math.exp(lerp(Math.log(A.d), Math.log(B.d), k)), x: lerp(A.x, B.x, k), y: lerp(A.y, B.y, k) } : A || B;
    this.base = C0; if (!this.touched && !this.go) { this.th = v.th; this.ph = v.ph; this.zoom = 1; this.tgt.set(0, 0, 0); }
  }
  eye(th, ph, d, x, z) {
    const s = Math.sin(ph), c = Math.cos(ph); this.cam.position.set(x + d * s * Math.sin(th), d * c, z + d * s * Math.cos(th)); this.cam.near = Math.max(4, d * c * 0.35, d - this.P.R * 2.7); this.cam.far = d + this.P.R * 3.8; this.cam.updateProjectionMatrix(); this.cam.lookAt(x, 0, z); this.cam.updateMatrixWorld();
  }
  place() {
    this.eye(this.th + this.swA, this.ph, this.base.d / this.zoom, this.tgt.x, this.tgt.z);
    const k = 1 / Math.max(1, this.zoom), e = this.cam.projectionMatrix.elements; e[8] -= this.base.x * (0.35 + 0.65 * k); e[9] -= this.base.y * (0.35 + 0.65 * k); this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert();
  }
  /** plan position under a stage point (css px) */
  pick(x, y, h = 0) { const v = new Vector3(x / this.w * 2 - 1, 1 - y / this.h * 2, 0.5).unproject(this.cam).sub(this.cam.position); if (v.y > -1e-4) return null; const t = (h - this.cam.position.y) / v.y; return { x: this.cam.position.x + v.x * t, z: this.cam.position.z + v.z * t }; }
  markLabels() { const k = this.site.keys[this.state]; this.labels.forEach((l) => { const on = l.m.includes('all') || l.m.includes(this.dims ? 'dim' : k); if (on !== l.on) { l.on = on; l.el.classList.toggle('on', on); } }); this.spreadNow = true; }
  /** labels that would lie on top of each other: lift the farther one */
  spread() {
    this.spreadNow = false; const put = [], L = this.labels.filter((l) => l.on && !l.out && l.x != null).sort((a, b) => b.y - a.y);
    for (const l of L) {
      const w = l.w || (l.w = l.el.firstElementChild.offsetWidth); let up = 0;
      for (let n = 0; n < 5; n++) { const c = l.y - 40 - up, hit = put.find((p) => Math.abs(p.x - l.x - (l.sx || 0)) < (p.w + w) / 2 + 6 && Math.abs(p.c - c) < 32); if (!hit) break; up = l.y - 40 - hit.c + 32.5; }
      up = Math.round(up); put.push({ x: l.x + (l.sx || 0), w, c: l.y - 40 - up }); if (l.up !== up) { l.up = up; l.el.style.setProperty('--l', up + 'px'); }
    }
  }
  /** a slow device draws only a share of every tree's leaves (they are stored in random order) */
  thin(k) { this.leaf = k; const seen = new Set(); this.scene.traverse((o) => { if (!o.isInstancedMesh || !o.name.endsWith(':leaf') || o.name.includes('palm') || seen.has(o.geometry)) return; seen.add(o.geometry); o.geometry.setDrawRange(0, Math.floor(o.geometry.attributes.position.count / 6 * k) * 6); }); this.r.shadowMap.needsUpdate = true; this.dirty(); }
  setDims(on) { this.dims = on; this.line.visible = true; this.markLabels(); this.dirty(); }
  dirty() { this.need = true; if (this.onNeed) this.onNeed(); }
  /** advance and draw; returns true while something is moving */
  frame(dt, live = true) {
    let busy = false; U.uTime.value += dt;
    if (this.tr) { const T = this.tr; T.t = Math.min(1, T.t + dt / 2.5); const k = 1 - (1 - T.t) ** 1.7; U.uRing.value = k * (this.maxRing + 36 * this.K); U.uGlow.value = Math.min(1, T.t * 8) * (1 - T.t ** 4); this.r.shadowMap.needsUpdate = true; if (T.t >= 1) this.finish(); busy = true; }
    if (this.go) { const G = this.go; G.t = Math.min(1, G.t + dt / G.d); const k = ease(G.t), m = (i) => lerp(G.a[i], G.b[i], k); this.th = m(0); this.ph = m(1); this.zoom = Math.exp(lerp(Math.log(G.a[2]), Math.log(G.b[2]), k)); this.tgt.set(m(3), 0, m(4)); if (G.base) { const [p, q] = G.base; this.base = { d: Math.exp(lerp(Math.log(p.d), Math.log(q.d), k)), x: lerp(p.x, q.x, k), y: lerp(p.y, q.y, k) }; } if (G.t >= 1) this.go = null; busy = true; }
    if (Math.abs(this.vx) > 1e-4 && !this.drag) { this.th += this.vx * dt; this.vx *= Math.exp(-dt * 4.2); busy = true; }
    const want = this.auto && !this.drag && !this.go && live ? 1 : 0; this.sway += (want - this.sway) * Math.min(1, dt * 0.9); if (want) this.swT += dt; this.swA = this.sway * 0.17 * Math.sin(this.swT * 0.24);
    if (live) { this.moveCars(dt); busy = true; }
    this.place(); this.r.render(this.scene, this.cam); this.need = false;
    if (this.labels.length) { const v = new Vector3(); for (const l of this.labels) { if (!l.on) continue; v.copy(l.p).project(this.cam); const x = (v.x + 1) / 2 * this.w, y = (1 - v.y) / 2 * this.h, out = v.z > 1 || x < 4 || x > this.w - 4 || y < this.free.y0 + 44 || y > this.free.y1 + 30; l.el.classList.toggle('off', out); l.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; l.x = x; l.y = y; l.out = out; const hw = (l.w || 0) / 2, sx = hw ? Math.round(clamp(clamp(x, 8 + hw, this.w - 8 - hw) - x, 12 - hw, hw - 12)) : 0; if (sx !== l.sx) { l.sx = sx; l.el.style.setProperty('--x', sx + 'px'); } } if (this.spreadNow || (this.nf = (this.nf || 0) + 1) % 14 === 0) this.spread(); }
    if (this.north) this.north.style.transform = `rotate(${((this.th + this.swA) / RAD).toFixed(1)}deg)`;
    return busy;
  }
}

function dot(v) { const t = new DataTexture(new Uint8Array([v, 128, v, 255]), 1, 1, RGBAFormat); t.magFilter = t.minFilter = LinearFilter; t.needsUpdate = true; return t; }
function patchPlain(m) { return m; }
function kbGeo(B) { const G = new BufferGeometry(); G.setAttribute('position', new Float32BufferAttribute(B.p, 3)); G.setAttribute('normal', new Float32BufferAttribute(B.n, 3)); G.setAttribute('color', new Float32BufferAttribute(B.c, 3)); return G; }
function arc(P) {
  const S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  return { L: S[S.length - 1], at(s) { let i = 1; while (i < S.length - 1 && S[i] < s) i++; const a = P[i - 1], b = P[i], L = S[i] - S[i - 1], t = (s - S[i - 1]) / L; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, (b[0] - a[0]) / L, (b[1] - a[1]) / L]; } };
}
