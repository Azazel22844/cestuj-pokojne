"""Overí, že oznámenie a toast sa preložia aj po prepnutí jazyka počas ich zobrazenia
a že sa oznámenie samo zavrie. Použitie: python3 tests/toast_lang.py <url>"""
import sys
from playwright.sync_api import sync_playwright
url = sys.argv[1]
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 390, 'height': 800})
    pg.goto(url); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_selector('h1')
    btn = lambda n: pg.get_by_role('button', name=n).first.click()
    btn('Košice 15:10'); btn('Zobraziť alternatívy'); btn('Košice 16:05'); btn('Použiť túto cestu')
    pg.wait_for_selector('.notif')
    sk = pg.inner_text('.notif')
    # oznámenie prekrýva hlavičku (ako banner na iPhone) – jazyk sa prepne klávesnicou
    pg.get_by_role('button', name='EN', exact=True).focus(); pg.keyboard.press('Enter'); pg.wait_for_timeout(200)
    en = pg.inner_text('.notif')
    assert sk != en and 'saved' in en.lower(), (sk, en)
    pg.keyboard.press('Escape')
    btn('Restore original trip'); pg.wait_for_selector('.toast')
    assert 'original trip' in pg.inner_text('.toast')
    pg.get_by_role('button', name='SK', exact=True).click(); pg.wait_for_timeout(200)
    assert 'pôvodn' in pg.inner_text('.toast').lower(), pg.inner_text('.toast')
    pg.wait_for_timeout(6500)
    assert pg.locator('.notif').count() == 0, 'oznámenie sa nezavrelo'
    print('OK toast/notice lang')
