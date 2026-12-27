"""Vertical clips for posting (1080 x 1920, 14.5 s, no sound):   python3 _src/land3d/clip/film.py <folder> salaya farm1 …
Only a few moments, as pictures to check first:                 python3 _src/land3d/clip/film.py <folder> --look 0,2.6,6.8,9.9,13.9 salaya
The words, prices and the two ideas of each plot stand at the top of clip.html. Without a graphics card one clip takes about 6 minutes."""
import asyncio, base64, functools, http.server, os, subprocess, sys, tempfile, threading, time
from pathlib import Path
from playwright.async_api import async_playwright
HERE = Path(__file__).resolve().parent; ROOT = HERE.parents[2]
ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
X264 = '-vf scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p -c:v libx264 -preset veryfast -crf 20 -profile:v high -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv -movflags +faststart'.split()
async def main(out, look, slugs):
    t = Path(tempfile.mkdtemp()); subprocess.run(['node', str(HERE.parent / 'build.mjs'), '--entry', str(HERE / 'clip.entry.js'), '--out', str(t / 'clip.js')], check=True); own = {'/clip.html': (HERE / 'clip.html', 'text/html'), '/clip.js': (t / 'clip.js', 'text/javascript')}
    class H(http.server.SimpleHTTPRequestHandler):
        def __init__(s, *a, **k): super().__init__(*a, directory=str(ROOT), **k)
        def log_message(s, *a): pass
        def do_GET(s):
            f = own.get(s.path.split('?')[0])
            if not f: return super().do_GET()
            s.send_response(200); s.send_header('Content-Type', f[1]); s.end_headers(); s.wfile.write(f[0].read_bytes())
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start(); out.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=ARGS)
        for slug in slugs:
            g = await b.new_page(viewport={'width': 1080, 'height': 1920}); g.on('pageerror', lambda e: print('PAGE', e)); g.on('console', lambda m: 'WIDE' in m.text and print('text outside the safe area:', m.text))
            await g.goto(f'http://127.0.0.1:{srv.server_port}/clip.html?s={slug}'); await g.wait_for_function('window.ready===true', timeout=120000); n = await g.evaluate('N'); t0 = time.time()
            if not await g.evaluate("[...document.fonts].some((f) => f.family.includes('Noto Serif Thai') && f.status === 'loaded')"): sys.exit('the Thai typeface did not load (fonts.googleapis.com)')
            if look:
                for s in look: await g.evaluate('(i)=>{draw(i,true);draw(i,true)}', round(s * 30)); d = await g.evaluate("document.getElementById('o').toDataURL('image/jpeg',.95)"); (out / f'{slug}-{s:g}s.jpg').write_bytes(base64.b64decode(d.split(',')[1]))
            else:
                part, done = out / f'{slug}.part.mp4', out / f'sukmart-{slug}.mp4'; f = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', '30', '-i', '-', *X264, str(part)], stdin=subprocess.PIPE)
                for i in range(n): f.stdin.write(base64.b64decode((await g.evaluate('(i)=>film(i)', i)).split(',')[1]))
                f.stdin.close(); f.wait() == 0 and part.replace(done); print(done.name, round(time.time() - t0), 's', flush=True)
            await g.close()
        await b.close()
    srv.shutdown()
a = sys.argv[1:]; look = None
if '--look' in a: i = a.index('--look'); look = [float(x) for x in a[i + 1].split(',')]; del a[i:i + 2]
asyncio.run(main(Path(a[0]), look, a[1:]))
