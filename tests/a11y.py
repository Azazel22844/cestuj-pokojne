"""Audit prístupnosti (axe-core, WCAG 2.0/2.1 A + AA + best-practice) na všetkých obrazovkách.
Použitie: python3 tests/a11y.py <url>"""
import sys
from playwright.sync_api import sync_playwright

url = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:3001'
# voliteľne: python3 tests/a11y.py <url> dark  → audit v tmavej téme
scheme = sys.argv[2] if len(sys.argv) > 2 else 'light'
axe = open('node_modules/axe-core/axe.min.js').read()
bad = 0
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 390, 'height': 800}, color_scheme=scheme)
    pg.goto(url)
    click = lambda t: pg.get_by_role('button', name=t).first.click()

    def check(label):
        global bad
        pg.wait_for_timeout(300)
        pg.evaluate(axe)
        r = pg.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','best-practice']})")
        v = [(x['id'], len(x['nodes'])) for x in r['violations']]
        bad += len(v)
        print(f'{label:14}', v or 'OK')

    pg.get_by_role('heading', name='Moja cesta').wait_for()
    click('Obnoviť demo údaje'); check('home')
    click('Košice 15:10'); check('cancelled')
    click('Zobraziť alternatívy'); check('alternatives')
    click('Košice 16:05'); check('confirm')
    click('Použiť túto cestu'); check('home+saved')
    click('Poprad 17:40'); check('delayed')
    click('Čo mi patrí?'); check('rights?')    # neznáme meškanie – bez nároku
    click('Späť')
    for _ in range(3): click('Obnoviť stav'); pg.wait_for_timeout(150)
    click('Čo mi patrí?'); check('rights')
    click('Uložiť doklady'); check('documents')
    pg.get_by_label('Cestovný lístok').check(); click('Pripraviť nárok')
    pg.get_by_role('heading', name='Nárok je pripravený').wait_for(); check('claim')
    click('Moje nároky'); check('claims'); click('Na hlavnú')
    click('Posledný spoj dnes'); check('last'); click('Späť')
    click('Zajtra'); check('tomorrow')
    # Angličtina
    click('Na hlavnú'); click('EN'); pg.get_by_role('heading', name='My journey').wait_for(); check('en home')
    click('Poprad 17:40'); check('en delayed')
    click('What am I entitled to?'); check('en rights+claim'); click('Back')
    click('Back')
    click('Last connection today'); click('What am I entitled to?'); check('en rights last')
    click('Save documents'); check('en documents')
    click('Prepare claim'); pg.get_by_role('heading', name='Claim is ready').wait_for(); check('en claim')
    b.close()
raise SystemExit(1 if bad else 0)
