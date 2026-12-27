"""Bake the sky-occlusion pictures of a plot model:  python3 _src/land3d/bake/ao.py salaya
R = open sky seen from the top surface, G = height of that surface (20 m = 255) so that ground under a roof can be told apart."""
import asyncio, base64, os, subprocess, sys, tempfile, functools, http.server, threading, numpy as np, cv2
from pathlib import Path
from playwright.async_api import async_playwright
HERE = Path(__file__).resolve().parent; ROOT = HERE.parents[2]; N = int(os.environ.get('N', 1024)); OUT = int(os.environ.get('OUT', 768))
def main(slug):
    t = Path(tempfile.mkdtemp()); subprocess.run(['node', str(HERE.parent / 'build.mjs'), '--entry', str(HERE / 'bake.entry.js'), '--out', str(t / 'bake.js')], check=True); (t / 'index.html').write_text((HERE / 'bake.html').read_text())
    subprocess.run(['gcc', '-O3', '-march=native', '-ffast-math', '-fopenmp', str(HERE / 'ao.c'), '-o', str(t / 'ao'), '-lm'], check=True)
    H = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(t)); H.log_message = lambda *a: None; srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start()
    async def go():
        async with async_playwright() as p:
            b = await p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
            g = await b.new_page(); g.on('pageerror', lambda e: print('PAGE', e)); await g.goto(f'http://127.0.0.1:{srv.server_port}/index.html'); await g.wait_for_function('window.ready===true')
            keys = await g.evaluate('(s)=>keys(s)', slug); rect = await g.evaluate('(s)=>rect(s)', slug)
            for i, k in enumerate(keys):
                r = await g.evaluate('([s,i,n])=>bake(s,i,n)', [slug, i, N]); a = np.frombuffer(base64.b64decode(r['solid']), np.float32).reshape(N, N); c = np.frombuffer(base64.b64decode(r['tree']), np.float32).reshape(N, N); a = np.maximum(a, 0)
                a.tofile(t / 's.f32'); np.maximum(c, 0).tofile(t / 't.f32'); subprocess.run([str(t / 'ao'), str(N), str(rect[2] / N), str(t / 's.f32'), str(t / 't.f32'), str(t / 'o.u8')], check=True)
                ao = cv2.GaussianBlur(np.fromfile(t / 'o.u8', np.uint8).reshape(N, N), (0, 0), 0.8); h = np.clip(a / 20 * 255, 0, 255).astype(np.uint8)
                im = cv2.resize(np.dstack([np.full_like(ao, 128), h, ao]), (OUT, OUT), interpolation=cv2.INTER_AREA); f = ROOT / f'assets/land3d/{slug}-ao-{k}.webp'; f.parent.mkdir(parents=True, exist_ok=True); cv2.imwrite(str(f), im, [cv2.IMWRITE_WEBP_QUALITY, 74]); print(f.name, im.shape, f.stat().st_size // 1024, 'KB')
            await b.close()
    asyncio.run(go()); srv.shutdown()
main(sys.argv[1])
