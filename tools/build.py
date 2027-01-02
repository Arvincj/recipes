#!/usr/bin/env python3
"""Rebuild everything derived from <id>/recipe.js: <id>/index.html, <id>/cover.webp, <id>/og.jpg, recipes.json.

  python3 tools/build.py                     rebuild all
  python3 tools/build.py --check <id>        also write phone screenshots of every view to /tmp/check-<id>/

Needs: pip install playwright pillow, and a Chromium (playwright install chromium).
"""
import hashlib, html, http.server, io, json, pathlib, sys, threading
from functools import partial
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = (ROOT / 'CNAME').read_text().strip() if (ROOT / 'CNAME').exists() else ''
PAGE = '''<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="article">
{og}<meta name="theme-color" content="{cover}">
<link rel="icon" href="../engine/icon.svg">
<link rel="stylesheet" href="{css}">
<style>:root {{ --bg: {cover}; --text: {text}; }}</style>
</head>
<body>
<noscript>برای دیدن این دستور، جاوااسکریپت مرورگر باید روشن باشه.</noscript>
<script type="importmap">{imports}</script>
<script type="module">
import recipe from './recipe.js';
import {{ play }} from '../engine/player.js';
play(recipe, '{id}');
</script>
</body>
</html>
'''


def versioned(folder, path):
    """Add a content hash, so a browser never mixes a cached old file with new ones."""
    return f'{path}?v={hashlib.sha256((folder / path).read_bytes()).hexdigest()[:10]}'


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def main():
    check = sys.argv[2] if sys.argv[1:2] == ['--check'] else None
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{srv.server_port}/'
    out, errors = [], []
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={'width': 390, 'height': 780}, device_scale_factor=2)
        pg.on('pageerror', lambda e: errors.append(str(e)))
        for d in sorted(x.parent for x in ROOT.glob('*/recipe.js')):
            i = d.name
            pg.goto(base + 'engine/icon.svg')
            r = pg.evaluate('''async id => { const r = (await import(`/${id}/recipe.js`)).default;
              const kit = (await import('/engine/kit.js')).createKit(document.createElementNS('http://www.w3.org/1999/xhtml','canvas').getContext('2d'));
              const a = r.art(kit), ids = r.ingredients.map(g => g.id);
              const bad = a.steps.flatMap(s => [...s.text.matchAll(/\\{(\\w+)\\}/g)].map(m => m[1])).filter(k => !ids.includes(k));
              const noIcon = ids.filter(k => !a.icons[k]);
              if (bad.length || noIcon.length) throw new Error(`${id}: unknown amounts ${bad} / missing icons ${noIcon}`);
              const c = document.createElementNS('http://www.w3.org/1999/xhtml','canvas'); c.width = c.height = 800;
              const x = c.getContext('2d'); x.fillStyle = r.palette.cover; x.fillRect(0,0,800,800); x.scale(.8,.8); x.translate(-40,-585);
              r.art((await import('/engine/kit.js')).createKit(x)).cover(4);
              const fa = n => n.toLocaleString('fa-IR');
              return { cover: c.toDataURL('image/png'), meta: { id, title: r.title, tagline: r.tagline, tags: r.tags, added: r.added,
                ingredients: r.ingredients.map(g => g.name), palette: { cover: r.palette.cover, text: r.palette.text, accent: r.palette.accent },
                facts: [`${fa(a.steps.length)} مرحله`, r.waitText].filter(Boolean).join('، ') } } }''', i)
            m = r['meta']
            import base64
            im = Image.open(io.BytesIO(base64.b64decode(r['cover'].split(',')[1]))).convert('RGB')
            im.save(d / 'cover.webp', quality=88)
            og = Image.new('RGB', (1200, 630), m['palette']['cover'])
            og.paste(im.resize((630, 630)), (285, 0))
            og.save(d / 'og.jpg', quality=88)
            tag = f'<meta property="og:image" content="https://{SITE}/{i}/og.jpg">\n' if SITE else ''
            (d / 'index.html').write_text(PAGE.format(id=i, title=html.escape(m['title']), desc=html.escape(m['tagline']), og=tag, css=versioned(d, '../engine/style.css'),
                imports=json.dumps({'imports': {f: versioned(d, f) for f in ['./recipe.js'] + sorted(f'../engine/{x.name}' for x in (ROOT / 'engine').glob('*.js') if x.name != 'home.js')}}), **{k: m['palette'][k] for k in ('cover', 'text')}))
            out.append(m)
        out.sort(key=lambda m: (m['added'], m['id']), reverse=True)
        (ROOT / 'recipes.json').write_text(json.dumps(out, ensure_ascii=False, indent=1) + '\n')
        if check:
            dst = pathlib.Path(f'/tmp/check-{check}')
            dst.mkdir(exist_ok=True)
            pg.goto(f'{base}{check}/')
            pg.wait_for_function('window.recipeTest')
            for v in range(pg.evaluate('recipeTest.views')):
                for t in (1.5, 3.5, 8):
                    pg.evaluate(f'recipeTest.still({v},{t})')
                    pg.add_style_tag(content='.words>*{animation:none!important}')
                    pg.screenshot(path=str(dst / f'{v:02d}_{t}.jpg'), type='jpeg', quality=85)
        b.close()
    srv.shutdown()
    print('built', [m['id'] for m in out])
    if errors:
        sys.exit('page errors: ' + '; '.join(errors))


main()
