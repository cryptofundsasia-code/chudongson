"""Embed local assets so the site can run as one downloadable HTML file."""
from pathlib import Path
import base64

def read(path):
    return Path(path).read_text(encoding='utf8')

def url(file):
    return 'data:application/octet-stream;base64,'+base64.b64encode(Path(file).read_bytes()).decode()

css=read('style.css')
for name in ['DongSon.ttf','DongSon.woff2']:
    css=css.replace(name,url(name))
html=read('index.html').replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>')
for file in ['data.js','app.js']:
    html=html.replace('<script src="'+file+'"></script>','<script>'+read(file)+'</script>')
files=['DongSon.ttf','DongSon.woff2','DongSon-SVG.zip','DongSon.csv','glyphs.txt']
links=''.join('document.querySelector(\'a[download][href="'+f+'"]\').setAttribute("download","'+f+'");' for f in files)
import json
html=html.replace('</html>','<script>'+links+'const embedded='+json.dumps({f:url(f) for f in files})+'; document.querySelectorAll("a[download]").forEach(a=>a.href=embedded[a.download]);</script></html>')
Path('DongSon.html').write_text(html,encoding='utf8')
