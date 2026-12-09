"""Test jazykov (SK/EN), perzistencie voľby a „Vrátiť pôvodnú cestu“.
Použitie: python3 tests/i18n.py <url>   (funguje s serverom aj so statickou zostavou)
"""
import sys
from playwright.sync_api import sync_playwright

url = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:3001'
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_context(viewport={'width': 390, 'height': 800}).new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(url)
    click = lambda t: pg.get_by_role('button', name=t).first.click()
    pg.get_by_role('heading', name='Moja cesta').wait_for()
    assert pg.evaluate('document.documentElement.lang') == 'sk'
    click('Obnoviť demo údaje')

    click('EN')
    pg.get_by_role('heading', name='My journey').wait_for()
    assert pg.evaluate('document.documentElement.lang') == 'en'
    assert pg.get_by_role('button', name='EN').get_attribute('aria-pressed') == 'true'

    # scenár v angličtine + uloženie cesty
    click('Košice 15:10'); pg.get_by_role('heading', name='Connection cancelled').wait_for()
    click('Show alternatives'); click('Košice 16:05')
    click('Use this trip')
    pg.get_by_text('New trip saved').first.wait_for()
    pg.get_by_role('heading', name='My journey').wait_for()

    # voľba jazyka prežije obnovenie
    pg.reload(); pg.get_by_role('heading', name='My journey').wait_for()

    # vrátenie pôvodnej cesty
    click('Restore original trip')
    pg.get_by_text('The original trip has been restored.').first.wait_for()
    assert pg.get_by_role('button', name='Košice 15:10').count() >= 1
    assert pg.get_by_text('Restore original trip').count() == 0

    # späť na slovenčinu
    click('SK'); pg.get_by_role('heading', name='Moja cesta').wait_for()
    assert not errs, errs
    print('OK i18n + revert')
    b.close()
