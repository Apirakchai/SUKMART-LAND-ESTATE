/* bake helper (never shipped): top-down height map of one state plus its surroundings, trees kept apart */
import { DoubleSide, FloatType, NearestFilter, OrthographicCamera, RGBAFormat, Scene, ShaderMaterial, Texture, WebGLRenderTarget, Mesh, InstancedMesh } from 'three';
import { textures } from '../kit.js';
export function heights(v, i, N = 1024) {
  const [x0, z0, size] = v.site.aoRect, cam = new OrthographicCamera(-size / 2, size / 2, size / 2, -size / 2, 1, 200); cam.position.set(x0 + size / 2, 100, z0 + size / 2); cam.up.set(0, 0, -1); cam.lookAt(x0 + size / 2, 0, z0 + size / 2); cam.updateMatrixWorld();
  const vs = 'varying float h; varying vec2 vu; void main(){ vec4 p=vec4(position,1.);\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\nvu=uv; p=modelMatrix*p; h=p.y; gl_Position=projectionMatrix*viewMatrix*p; }';
  const solid = new ShaderMaterial({ side: DoubleSide, vertexShader: vs, fragmentShader: 'varying float h; void main(){ gl_FragColor=vec4(h,1.,0.,1.); }' });
  const leaf = new ShaderMaterial({ side: DoubleSide, uniforms: { t: { value: textures().leaf } }, vertexShader: vs, fragmentShader: 'uniform sampler2D t; varying vec2 vu; varying float h; void main(){ if(texture2D(t,vu).a<.5) discard; gl_FragColor=vec4(h,1.,0.,1.); }' });
  const g = v.ensure(i), out = {};
  for (const pass of ['solid', 'tree']) {
    const s = new Scene();
    for (const grp of [v.ctxGroup, g]) for (const m of grp.children) {
      const tree = m.name.includes(':tree:'), k = m.name.split(':')[1]; if (pass === 'tree' ? !m.name.endsWith(':leaf') : (tree || k === 'f' || k === 'glow' || k === 'e')) continue;
      let c; if (m.isInstancedMesh) { c = new InstancedMesh(m.geometry, leaf, m.count); c.instanceMatrix = m.instanceMatrix; } else c = new Mesh(m.geometry, solid); c.frustumCulled = false; s.add(c);
    }
    const rt = new WebGLRenderTarget(N, N, { type: FloatType, format: RGBAFormat, minFilter: NearestFilter, magFilter: NearestFilter }); const r = v.r, sh = r.shadowMap.enabled; r.shadowMap.enabled = false; r.setRenderTarget(rt); r.setClearColor(0, 0); r.clear(); r.render(s, cam);
    const b = new Float32Array(N * N * 4); r.readRenderTargetPixels(rt, 0, 0, N, N, b); r.setRenderTarget(null); r.shadowMap.enabled = sh; rt.dispose();
    const o = new Float32Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) o[y * N + x] = b[((N - 1 - y) * N + x) * 4];   // row 0 = north
    out[pass] = o;
  }
  return out;
}
