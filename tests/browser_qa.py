"""Run after npm run build with Playwright Python and Chromium."""
import mimetypes
import os
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

root = Path('dist').resolve()
out = Path('docs/qa')
out.mkdir(parents=True, exist_ok=True)

# Supply the production bytes over a test origin without a production login.
def static(route):
    path = urlparse(route.request.url).path
    file = (root / path.lstrip('/')).resolve()
    if file.is_dir():
        file = file / 'index.html'
    if root not in file.parents or not file.exists():
        route.fulfill(status=404, body='missing')
        return
    route.fulfill(body=file.read_bytes(), content_type=mimetypes.guess_type(file)[0] or 'application/octet-stream')

with sync_playwright() as api:
    browser = api.chromium.launch(executable_path=os.getenv('UVIA_CHROMIUM'), args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    for width in (360,390,768,1024,1440,1920):
        height = 844 if width < 700 else 900
        ctx = browser.new_context(viewport={'width':width,'height':height}, reduced_motion='reduce')
        ctx.route('https://uvia.test/**', static)
        page = ctx.new_page()
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('console', lambda msg: errors.append(msg.text) if msg.type=='error' else None)
        page.goto('https://uvia.test/')
        def fits():
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        fits()
        assert page.locator('.poster').evaluate('el=>el.complete && el.naturalWidth>0')
        assert page.locator('.thumb').evaluate('el=>el.complete && el.naturalWidth>0')
        page.screenshot(path=out/f'portada-{width}.jpg', quality=83)
        page.keyboard.press('Tab')
        expect(page.locator('.skip')).to_be_focused()
        page.locator('#customize').click()
        if width==768:
            page.screenshot(path=out/'preferencias-768.jpg',quality=83)
        for box in page.locator('[name=topic]').all():
            box.uncheck()
        page.get_by_text('Aplicar',exact=True).click()
        expect(page.locator('.error')).to_be_visible()
        page.get_by_label('Cultura',exact=True).check()
        page.get_by_text('Aplicar',exact=True).click()
        expect(page.locator('.story')).to_have_count(1)
        page.reload()
        expect(page.locator('.story')).to_have_count(1)
        page.locator('.story h3 button').click()
        expect(page.locator('#reader')).to_be_visible()
        fits()
        if width==390:
            page.screenshot(path=out/'lector-390.jpg',quality=84)
        page.keyboard.press('Escape')
        expect(page.locator('.story h3 button')).to_be_focused()
        page.locator('.save').click()
        page.get_by_role('link',name='Guardadas',exact=True).click()
        page.reload()
        expect(page.locator('.story')).to_have_count(1)
        page.locator('#query').fill('sin-coincidencias')
        expect(page.locator('.story')).to_have_count(0)
        page.locator('#query').fill('unesco')
        expect(page.locator('.story')).to_have_count(1)
        page.locator('.save').click()
        expect(page.locator('.story')).to_have_count(0)
        page.get_by_role('link',name='Ver en 3D').click()
        page.wait_for_selector('canvas')
        for control in page.locator('nav button').all():
            control.click()
            expect(control).to_have_attribute('aria-pressed','true')
        fits()
        if width==1440:
            page.screenshot(path=out/'estudio-1440.jpg',quality=83)
        page.get_by_text('Volver a UVIA News').click()
        expect(page.locator('#claim')).to_be_visible()
        assert not errors,errors
        print(f'{width}px OK', flush=True)
        ctx.close()
    browser.close()
