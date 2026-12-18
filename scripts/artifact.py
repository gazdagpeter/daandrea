#!/usr/bin/env python3
"""Turn dist/ into a self-contained folder for a Claude artifact preview (relative paths, no _ prefix, no PDFs)."""
import glob, os, re, shutil, sys
src, out = 'dist', sys.argv[1] if len(sys.argv) > 1 else '/home/user/art-pub'
shutil.rmtree(out, ignore_errors=True); shutil.copytree(src, out)
os.chdir(out); shutil.rmtree('menu', ignore_errors=True); os.rename('_astro', 'assets')
for f in glob.glob('assets/*.woff'): os.remove(f)
for f in glob.glob('assets/*.woff2'):
    if not re.search(r'-(latin|latin-ext|symbols|math)-\d', f): os.remove(f)
SEARCH = '<meta name="claude:search" content="Clickable prototype of a dark, elegant restaurant homepage for an Italian fine-dining restaurant. Scroll through pinned two-state sections: chef hero with quote, menu with dish photos, rooms gallery, awards, Instagram grid and a map. Available in Slovak, English and Italian.">'
for f in ['index.html', 'en/index.html', 'it/index.html']:
    up = '../' * f.count('/')
    s = open(f).read()
    s = re.sub(r'(?<=["\s,])/_astro/', up + 'assets/', s)
    s = s.replace('"/logo.svg"', f'"{up}logo.svg"').replace('"/map-data.geojson"', f'"{up}map-data.geojson"').replace('"/maplibre-gl-worker.mjs"', f'"{up}maplibre-gl-worker.mjs"')
    s = re.sub(r'href="/menu/[^"]+"', 'href="https://daandrea.utaliana.sk/"', s)
    s = s.replace('href="/en/"', f'href="{up}en/index.html"').replace('href="/it/"', f'href="{up}it/index.html"').replace('href="/"', f'href="{up}index.html"')
    s = s.replace('</title>', '</title>' + SEARCH, 1)
    open(f, 'w').write(s)
for f in glob.glob('assets/*.css') + glob.glob('assets/*.js'):
    s = open(f).read().replace('/_astro/', './').replace('_astro/', 'assets/')
    s = s.replace("url('/grain.png')", "url('../grain.png')").replace("url('/flakes.webp')", "url('../flakes.webp')").replace('url(/grain.png)', 'url(../grain.png)').replace('url(/flakes.webp)', 'url(../flakes.webp)')
    open(f, 'w').write(s)
print(sum(len(fs) for _, _, fs in os.walk('.')), 'files')
