"""Prueba de integración en Chromium real, servidor local. Requiere Playwright Python."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
import shutil
import os

root=Path(__file__).resolve().parents[1]
class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(QuietHandler,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/index.html'
try:
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox'])
        for width,height in [(1280,900),(390,844)]:
            page=browser.new_page(viewport={'width':width,'height':height})
            errors=[]
            page.on('pageerror',lambda e: errors.append(str(e)))
            page.goto(url,wait_until='networkidle')
            assert page.locator('#panel-acortar').is_visible()
            page.locator('#tab-escalas').click()
            assert page.locator('#panel-escalas').is_visible()
            page.locator('#tab-renal').click()
            f=page.frame_locator('#panel-renal iframe')
            assert f.locator('h1').inner_text()=='Ajuste renal · Vía intravenosa'
            f.locator('#age').fill('72');f.locator('#sex').select_option('m')
            f.locator('#weight').fill('70');f.locator('#creat').fill('1,4')
            f.locator('#calc').click()
            assert '47,22' in f.locator('#value').inner_text()
            f.locator('#drug').fill('levofloxacino 500 mg')
            f.locator('#product').select_option('levo-normon-500-iv')
            assert '125 mg/48 h' in f.locator('#drugResult').inner_text()
            f.locator('#renalState').select_option('stable')
            f.locator('#metric').select_option('crcl_absoluto')
            f.locator('#compare').click()
            assert '20–50' in f.locator('#comparison').inner_text()
            assert f.locator('tr.match').count()==1
            if os.environ.get('ZELOY_SCREENSHOTS'):
                f.locator('#drugResult').screenshot(path=f'/tmp/z-p4/levo-{width}.png')
            f.locator('#drug').fill('vancomicina 1 g')
            f.locator('#product').select_option('vanco-normon-1000-iv')
            assert f.locator('#context').is_hidden()
            assert 'monitorización de niveles' in f.locator('#drugResult').inner_text()
            f.locator('#drug').fill('soltrim')
            f.locator('#product').select_option('soltrim-160-800-iv')
            assert f.locator('#context').is_hidden()
            f.locator('#drug').fill('gentamicina 80 mg')
            assert f.locator('#product').is_disabled()
            f.locator('#drug').fill('linezolid')
            f.locator('#product').select_option('linez-normon-600-iv')
            f.locator('#renalState').select_option('aki')
            f.locator('#metric').select_option('crcl_absoluto')
            f.locator('#compare').click()
            assert f.locator('tr.match').count()==0
            assert 'sin función renal estable' in f.locator('#comparison').inner_text()
            assert f.locator('html').evaluate('(el)=>el.scrollWidth <= el.clientWidth+1')
            page.locator('#tab-acortar').click()
            assert page.locator('#panel-acortar').is_visible()
            assert not errors,errors
            print(f'PASS Chromium {width}x{height}: integración, cálculo, búsquedas, límites, bloqueo y sin desbordamiento horizontal.')
            page.close()
        browser.close()
finally:
    server.shutdown()
