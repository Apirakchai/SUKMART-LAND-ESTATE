"""Pictures rendered from the plot model:  python3 _src/land3d/bake/stills.py salaya   (after build.mjs, ao.py and build.py)
images/<slug>/idea-*.webp    one per land-use idea
images/<slug>/model-*.webp   what the section shows until the model is running (and where there is no WebGL)"""
import asyncio, base64, functools, http.server, os, subprocess, sys, tempfile, threading, numpy as np, cv2
from pathlib import Path
from playwright.async_api import async_playwright
HERE = Path(__file__).resolve().parent; ROOT = HERE.parents[2]
IDEAS = {'salaya': {
    'family': dict(i=1, t=8.75, th=1.93, ph=1.0, zoom=2.35, x=14, z=-4),
    'farm': dict(i=2, t=8.6, th=1.98, ph=0.98, zoom=2.0, x=22, z=-2),
    'holiday': dict(i=3, t=9.0, th=2.16, ph=1.02, zoom=2.5, x=16, z=-2),
}, 'farm1': {
    'renewed': dict(i=1, t=9.0, th=0.46, ph=0.94, zoom=1.95, x=0, z=8),
    'town': dict(i=2, t=9.0, th=0.3, ph=0.98, zoom=2.0, x=2, z=20),
}, 'farm3': {
    'renewed': dict(i=1, t=9.0, th=-0.55, ph=0.92, zoom=1.75, x=-14, z=6),
    'complete': dict(i=2, t=9.0, th=-0.82, ph=0.94, zoom=1.95, x=-28, z=-4),
}, 'kanchanaburi': {
    'lodge': dict(i=1, t=9.0, th=0.84, ph=0.92, zoom=2.7, x=-22, z=40),
    'retreat': dict(i=2, t=9.0, th=0.8, ph=0.92, zoom=2.7, x=-22, z=42),
    'mixed': dict(i=3, t=9.0, th=0.86, ph=0.9, zoom=2.25, x=-15, z=17),
}, 'phetchabun': {
    'orchard': dict(i=1, t=9.0, th=-0.86, ph=0.94, zoom=2.5, x=-180, z=-88),
    'farmstay': dict(i=2, t=9.0, th=-0.86, ph=0.94, zoom=2.7, x=-172, z=-84),
    'hub': dict(i=3, t=9.0, th=-0.9, ph=0.94, zoom=2.6, x=-204, z=-88),
}, 'home': {}}
ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
def save(im, name, q=80):
    f = ROOT / 'images' / name; cv2.imwrite(str(f), im, [cv2.IMWRITE_WEBP_QUALITY, q]); print(name, im.shape[1], 'x', im.shape[0], f.stat().st_size // 1024, 'KB')
def main(slug):
    t = Path(tempfile.mkdtemp()); subprocess.run(['node', str(HERE.parent / 'build.mjs'), '--entry', str(HERE / 'bake.entry.js'), '--out', str(t / 'bake.js')], check=True); page = (HERE / 'bake.html').read_bytes(); js = (t / 'bake.js').read_bytes()
    class H(http.server.SimpleHTTPRequestHandler):
        def __init__(s, *a, **k): super().__init__(*a, directory=str(ROOT), **k)
        def log_message(s, *a): pass
        def do_GET(s):
            b = {'/bake.html': (page, 'text/html'), '/bake.js': (js, 'text/javascript')}.get(s.path)
            if not b: return super().do_GET()
            s.send_response(200); s.send_header('Content-Type', b[1]); s.end_headers(); s.wfile.write(b[0])
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start(); base = f'http://127.0.0.1:{srv.server_port}'
    async def go():
        async with async_playwright() as p:
            b = await p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=ARGS)
            g = await b.new_page(); g.on('pageerror', lambda e: print('PAGE', e)); await g.goto(base + '/bake.html'); await g.wait_for_function('window.ready===true')
            for k, o in IDEAS[slug].items():
                d = await g.evaluate('([s,o])=>still(s,o,1920,1440)', [slug, o]); im = cv2.imdecode(np.frombuffer(base64.b64decode(d.split(',')[1]), np.uint8), 1); save(cv2.resize(im, (960, 720), interpolation=cv2.INTER_AREA), f'{slug}/idea-{k}.webp')
            await g.close()
            for name, w, h, s in [('wide', 1440, 900, 2), ('tall', 390, 844, 3)]:
                c = await b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=s, reduced_motion='reduce'); g = await c.new_page()
                await c.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url else r.abort()); await g.goto(f'{base}/' if slug == 'home' else f'{base}/{slug}/', wait_until='load')
                await g.add_style_tag(content='.l3d-ui{opacity:0!important}.l3d-labels,.l3d-head::before,.l3d-panel::before,.nav,.float-toolbar{display:none!important}')
                await g.evaluate("document.querySelector('.l3d').scrollIntoView()"); await g.wait_for_selector('.l3d.is-live', timeout=90000); await g.wait_for_timeout(2500)
                b64 = await g.locator('.l3d').screenshot(); im = cv2.imdecode(np.frombuffer(b64, np.uint8), 1); f = (1 / 1.25 if name == 'wide' else 2 / 3); im = cv2.resize(im, None, fx=f, fy=f, interpolation=cv2.INTER_AREA); save(im, f'{slug}/model-{name}.webp', 76); await c.close()
            await b.close()
    asyncio.run(go()); srv.shutdown()
main(sys.argv[1])
