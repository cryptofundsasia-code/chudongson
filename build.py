"""Generate private-use fonts, browser data, CSV and vector pack from glyphs.txt."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import csv, json
from shapely import LineString, orient_polygons
from svgpathtools import parse_path
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

def outline(path,modern=False,signs=""):
    pen = TTGlyphPen(None)
    if path:
        shape = None
        strokes = [(sub,modern) for sub in parse_path(path).continuous_subpaths()]
        if signs:
            strokes.extend((sub,False) for sub in parse_path(signs).continuous_subpaths())
        for sub,scale in strokes:
            points = [s.point(i/32) for s in sub for i in range(33)]
            if scale:
                points = [p*0.68+16+29j for p in points]
            if modern:
                points = [p-8 for p in points]
            line = LineString([(10*p.real, 850-10*p.imag) for p in points])
            stroke = line.buffer(29 if modern else 42, quad_segs=10)
            shape = stroke if shape is None else shape.union(stroke)
        shape = orient_polygons(shape.simplify(1.4), exterior_cw=True)
        for poly in getattr(shape, 'geoms', [shape]):
            for ring in [poly.exterior, *poly.interiors]:
                pen.moveTo(ring.coords[0])
                for p in ring.coords[1:-1]:
                    pen.lineTo(p)
                pen.closePath()
    return pen.glyph()

rows = []
glyphs = {'.notdef': outline('M25 18H75V82H25Z'), 'space':outline('')}
cmap = {32:'space'}
extra = 0xE020
with ZipFile('DongSon-SVG.zip','w',ZIP_DEFLATED) as pack, open('DongSon.csv','w',encoding='utf-8-sig',newline='') as out:
    writer = csv.writer(out)
    writer.writerow(['Mã','Nhãn','Latinh','IPA hiện đại','Ví dụ','Mô tả','Mã riêng'])
    for line in Path('glyphs.txt').read_text(encoding='utf8').splitlines():
        if not line or line.startswith('#'):
            continue
        label,latin,ipa,example,note,paths = line.split('|')
        n = len(rows)
        key = f'P{n+1:02}' if n < 18 else f'N{n-17:02}'
        codes = []
        for j,path in enumerate(paths.split(';')):
            code = 0xE000+n if not j else extra
            extra += int(j>0)
            name = f'uni{code:04X}'
            codes.append(code)
            cmap[code] = name
            glyphs[name] = outline(path)
            pack.writestr(f'{key}-{j+1}.svg',f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="{path}" fill="none" stroke="#162f2b" stroke-width="8.4" stroke-linecap="round" stroke-linejoin="round"/></svg>')
        rows.append(dict(id=key,label=label,latin=latin.split(),ipa=ipa,example=example.strip(),note=note,codes=codes,paths=paths.split(';')))
        writer.writerow([key,label,latin,ipa,example,note,' '.join(f'U+{c:04X}' for c in codes)])
assert len(rows)==27 and len(cmap)==32
Path('data.js').write_text('const letters = '+json.dumps(rows,ensure_ascii=False,indent=2)+';\n',encoding='utf8')
fb = FontBuilder(1000,isTTF=True)
fb.setupGlyphOrder(list(glyphs))
fb.setupCharacterMap(cmap)
fb.setupGlyf(glyphs)
fb.setupHorizontalMetrics({k:(1000 if k!='space' else 450,getattr(g,'xMin',0)) for k,g in glyphs.items()})
fb.setupHorizontalHeader(ascent=900,descent=-200)
fb.setupNameTable(dict(familyName='Dong Son Study',styleName='Regular',psName='DongSonStudy-Regular',fullName='Dong Son Study Regular',version='Version 1.0'))
fb.setupOS2(sTypoAscender=900,sTypoDescender=-200,usWinAscent=900,usWinDescent=200)
fb.setupPost()
fb.save('DongSon.ttf')
fb.font.flavor='woff2'
fb.save('DongSon.woff2')
