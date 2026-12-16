"""Overí tému: predvolene podľa systému, ručné prepnutie, zapamätanie po obnovení stránky.
Použitie: python3 tests/theme.py <url>"""
import sys
from playwright.sync_api import sync_playwright
url = sys.argv[1]
with sync_playwright() as p:
    b = p.chromium.launch()
    for scheme in ['light', 'dark']:
        pg = b.new_page(color_scheme=scheme)
        pg.goto(url); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_selector('h1')
        theme = lambda: pg.evaluate('document.documentElement.dataset.theme')
        bg = lambda: pg.evaluate("getComputedStyle(document.querySelector('.screen')).backgroundColor")
        assert theme() == scheme, (scheme, theme())
        before = bg()
        btn = pg.get_by_role('button', name='Tmavý režim')
        assert btn.get_attribute('aria-pressed') == str(scheme == 'dark').lower()
        btn.click()
        other = 'light' if scheme == 'dark' else 'dark'
        assert theme() == other and bg() != before
        pg.reload(); pg.wait_for_selector('h1')
        assert theme() == other, 'voľba sa nezapamätala'
        # téma zostane aj po prechode na inú obrazovku a v angličtine
        pg.get_by_role('button', name='Košice 15:10').first.click()
        assert theme() == other
        pg.get_by_role('button', name='EN', exact=True).click()
        assert pg.get_by_role('button', name='Dark mode').count() == 1
        pg.close()
    print('OK theme')
