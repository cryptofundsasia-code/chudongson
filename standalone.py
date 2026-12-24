"""Embed local assets so the site can run as one downloadable HTML file."""
from pathlib import Path
import base64, hashlib, re

def read(path):
    return Path(path).read_text(encoding='utf8')

def url(file):
    return 'data:application/octet-stream;base64,'+base64.b64encode(Path(file).read_bytes()).decode()

css=read('style.css')
for name in [p.name for p in Path('.').glob('*.woff2')]+['DongSon.ttf']:
    css=css.replace(name,url(name))
# Bind the published page to the current asset versions, including after rebuilds.
source=read('index.html')
html=source
for asset in ['style.css','data.js','viet-map.js','app.js','parallel.js']:
    tag=hashlib.sha256(Path(asset).read_bytes()).hexdigest()[:12]
    pattern='"'+re.escape(asset)+r'(?:[?]v=[a-f0-9]+)?"'
    source=re.sub(pattern,'"'+asset+'?v='+tag+'"',source)
    html=re.sub(pattern,'"'+asset+'"',html)
offline_link=r'"DongSon[.]html(?:[?]v=[a-f0-9]+)?"'
html=re.sub(offline_link,'"DongSon.html"',html)
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>')
html=html.replace('<a id="offline" href="DongSon.html" download>Tải ứng dụng ngoại tuyến (HTML) ↓</a>','<p>Bạn đang dùng bản ngoại tuyến.</p>')
for file in ['data.js' ,'app.js','viet-map.js','parallel.js']:
    html=html.replace('<script src="'+file+'"></script>','<script>'+read(file)+'</script>')
files=['DongSonViet.ttf','DongSonViet.woff2','Viet178.csv','DongSon.ttf','DongSon.woff2','DongSon-SVG.zip','DongSon.csv','glyphs.txt']
links=''.join('document.querySelectorAll(\'a[download][href="'+f+'"]\').forEach(a=>a.setAttribute("download","'+f+'"));' for f in files)
import json
html=html.replace('</html>','<script>'+links+'const embedded='+json.dumps({f:url(f) for f in files})+'; document.querySelectorAll("a[download]").forEach(a=>a.href=embedded[a.download]);</script></html>')
for license_file in sorted(Path('.').glob('*-OFL.txt')):
    html+='\n<!-- '+license_file.name+'\n'+read(license_file)+' -->'
Path('DongSon.html').write_text(html,encoding='utf8')

offline_hash=hashlib.sha256(Path("DongSon.html").read_bytes()).hexdigest()[:12]
source=re.sub(offline_link,'"DongSon.html?v='+offline_hash+'"',source)
Path('index.html').write_text(source,encoding="utf-8")
