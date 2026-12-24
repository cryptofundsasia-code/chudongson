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
with sync_playwright() as pw:
    import os
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox'])
    for width in [1366,375,390]:
        page=browser.new_page(viewport={'width':width,'height':870})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_default_timeout(3000)
        page.goto(Path('DongSon.html' if width==390 else 'index.html').resolve().as_uri())
        assert page.locator('.tile').count()==27,errors
        assert page.evaluate("async()=> (await document.fonts.load('60px DS')).length===1")
        if width==390: assert page.locator('a[download]').first.get_attribute('href').startswith('data:')
        page.click('[data-group=N]')
        assert page.locator('.tile').count()==9
        page.click('[data-form="1"]')
        assert 'E021' in page.inner_text('#detail')
        page.click('a[href="#doi"]')
        assert page.locator('#az button').count()==29
        page.click('[data-group=""]')
        page.fill('input','ŋ')
        assert 'P07' in page.inner_text('tbody')
        page.click('a[href="#viet"]')
        page.fill('textarea','Thư phá ế')
        assert page.inner_text('#output')=='\ue003\ue014 \ue00a\ue013 ê'
        assert page.locator('#keys button').count()==31
        page.click('#keys button')
        with page.expect_download() as download:
            page.click('#save')
        assert '<path' in download.value.path().read_text()
        for link in ['nguon','tai','bang','doi','viet']:
            page.click(f'a[href="#{link}"]')
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),link
        assert not errors,errors
        print(width,'OK')
    browser.close()
