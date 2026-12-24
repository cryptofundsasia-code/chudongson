from pathlib import Path
from zipfile import ZipFile
from fontTools.ttLib import TTFont
from playwright.sync_api import sync_playwright

codes=set(range(0xe000,0xe01b))|set(range(0xe020,0xe024))
for ext in ['ttf','woff2']:
    f=TTFont('DongSon.'+ext)
    assert set(f.getBestCmap())==codes|{32}
    assert all(f['glyf'][f.getBestCmap()[c]].numberOfContours>0 for c in codes)
assert len(ZipFile('DongSon-SVG.zip').namelist())==31
import csv, json
with open("Viet178.csv",encoding="utf-8-sig") as f:
    modern=list(csv.reader(f))[1:]
with open("DongSon.csv",encoding="utf-8-sig") as f:
    catalog=list(csv.reader(f))[1:]
assert len(catalog)==27 and {int(c[2:],16) for r in catalog for c in r[-1].split()}==codes
mapping=json.loads(Path("viet-map.js").read_text(encoding="utf8").split("=",1)[1].strip().rstrip(";"))
assert len(modern)==len(mapping)==178
for i,(line,row) in enumerate(zip(modern,mapping)):
    assert line[0]==row[0] and line[1]==f"U+{0xe100+i:04X}" and line[3]==row[-1]
    assert not row[1] or row[1] in {r[0] for r in catalog}
for ext in ["ttf","woff2"]:
    font=TTFont("DongSonViet."+ext)
    assert set(font.getBestCmap())==set(range(0xe100,0xe1b2))|{32}
with sync_playwright() as pw:
    import os
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox'])
    for width in [1366,375,390,320,820,1024]:
        page=browser.new_page(viewport={'width':width,'height':870})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_default_timeout(3000)
        page.goto(Path('DongSon.html' if width==390 else 'index.html').resolve().as_uri())
        assert page.locator('.tile').count()==27,errors
        page.evaluate("()=>document.fonts.ready")
        assert page.evaluate("async()=> (await document.fonts.load('22px DSV')).length===1")
        assert page.evaluate("()=>vietMap.every(([x])=>decodeViet(encodeViet(x))===x)&&new Set(vietMap.map(([x])=>encodeViet(x))).size===178")
        assert page.evaluate("()=>decodeViet(encoded.value)===sample")
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),width
        page.screenshot(path=f'/tmp/demo{width}.png')
        assert not page.is_visible('#song')
        page.click('nav a[href="#song"]')
        page.click('#song a[href="#ma"]')
        assert page.locator('#modernGrid button').count()==178
        page.fill('#findCode','ệ')
        assert page.locator('#modernGrid button').count()==2
        page.click('#modernGrid button')
        assert 'ệ' in page.input_value('#plain')
        page.fill('#plain','Tôi yêu tiếng Việt!  A\n😀\ue100\ue1ff')
        assert page.evaluate("()=>decodeViet(encoded.value)===plain.value.normalize('NFC')")
        page.fill('#encoded','\ue100\ue101')
        assert page.input_value('#plain')=='aA'
        page.click('#resetDemo')
        with page.expect_download() as d:
            page.click('#exportDemo')
        import xml.etree.ElementTree as ET
        ET.parse(d.value.path())
        page.click('#guide summary')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        assert page.evaluate("async()=> (await document.fonts.load('60px DS')).length===1")
        if width==390: assert page.locator('a[download]').first.get_attribute('href').startswith('data:')
        page.click('nav a[href="#bang"]')
        page.click('[data-group=N]')
        assert page.locator('.tile').count()==9
        page.click('[data-form="1"]')
        assert 'E021' in page.inner_text('#detail')
        page.click('#perma')
        page.wait_for_url('**#bang/N01/2')
        page.reload()
        assert 'E021' in page.inner_text('#detail')
        page.click('a[href="#doi"]')
        assert page.locator('#az button').count()==29
        page.click('[data-group=""]')
        page.fill('.search input','ŋ')
        assert 'P07' in page.inner_text('#compare tbody')
        page.click('#compare tbody a')
        assert 'P07' in page.inner_text('#detail')
        page.click('.tile[data-id="N01"]')
        page.click('#detail a[href="#ma/N01"]')
        page.wait_for_function("document.querySelectorAll('#modernGrid button').length===36")
        assert page.locator('#modernGrid button').count()==36
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        page.click('nav a[href="#viet"]')
        page.fill('#input','Thư phá ế')
        assert page.inner_text('#output')=='\ue003\ue014 \ue00a\ue013 ê'
        assert page.locator('#keys button').count()==31
        page.click('#keys button')
        with page.expect_download() as download:
            page.click('#save')
        assert '<path' in download.value.path().read_text()
        for link in ['nguon','tai','bang','doi','viet']:
            page.click(f'header a[href="#{link}"]')
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),link
        assert not errors,errors
        print(width,'OK')
    browser.close()
