"""End-to-end test oboch scenárov, nových funkcií a responzivity.
Použitie: python3 tests/e2e.py <url> <online|offline>
  online  – Express server (npm start) – overí aj perzistenciu po obnovení stránky
  offline – požiadavky na /api sa blokujú – overí offline režim
"""
import sys
from playwright.sync_api import sync_playwright

url = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:3001'
mode = sys.argv[2] if len(sys.argv) > 2 else 'online'

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 390, 'height': 800}, accept_downloads=True)
    if mode == 'offline':
        ctx.route('**/api/**', lambda r: r.abort())  # simulácia nedostupného servera
    pg = ctx.new_page()
    errors = []
    pg.on('pageerror', lambda e: errors.append(str(e)))
    # v offline režime sú chyby načítania /api očakávané
    pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' and mode == 'online' else None)
    pg.goto(url)
    click = lambda t: pg.get_by_role('button', name=t).first.click()
    h1 = lambda: pg.locator('h1').inner_text()
    text = lambda t: pg.get_by_text(t).count()

    pg.get_by_role('heading', name='Moja cesta').wait_for()
    click('Obnoviť demo údaje')
    pg.wait_for_timeout(500)
    assert (text('Server nie je dostupný') == 1) == (mode == 'offline')

    # Hlavný scenár A
    click('Košice 15:10'); assert h1() == 'Spoj zrušený'
    click('Zobraziť alternatívy'); assert h1() == 'Alternatívy'
    click('Košice 16:05'); assert h1() == 'Potvrdiť cestu'
    click('Použiť túto cestu'); assert h1() == 'Moja cesta'
    assert text('Nová cesta') >= 1 and text('Nová cesta je uložená') >= 1 and text('Odchod o 16:05') >= 1

    # Problémový scenár B
    click('Poprad 17:40'); assert h1() == 'Spoj mešká'
    assert text('Mešká ? min') == 1
    click('Čakať a upozorniť ma'); assert text('Upozornenie zapnuté. Ozveme') == 1
    click('Hľadať iné spojenie'); assert h1() == 'Alternatívy'
    assert 'mešká' in pg.locator('p.muted', has_text='Pôvodne').inner_text()
    click('Späť')
    click('Obnoviť stav'); pg.get_by_text('Mešká 25 min').wait_for()
    click('Čo mi patrí?'); assert h1() == 'Čo mi patrí'
    assert text('Zatiaľ bez nároku na odškodné') == 1
    click('Späť'); click('Obnoviť stav'); pg.get_by_text('Mešká 70 min').wait_for(); click('Obnoviť stav')
    pg.get_by_text('Mešká 130 min').wait_for()
    click('Čo mi patrí?'); assert text('Odškodné 50 % z ceny lístka') >= 1
    click('Uložiť doklady'); assert h1() == 'Moje práva a doklady'
    pg.get_by_label('Bločky za výdavky').check()
    click('Pripraviť nárok'); pg.get_by_role('heading', name='Nárok je pripravený').wait_for()
    assert 'NK-' in pg.locator('p.card__headline').first.inner_text()
    with pg.expect_download() as d:
        click('Stiahnuť zhrnutie')
    assert d.value.suggested_filename.startswith('NK-')
    click('Moje nároky'); assert h1() == 'Moje nároky'
    click('Na hlavnú'); assert h1() == 'Moja cesta'
    assert text('Moje nároky (1)') == 1

    # Posledný spoj a „Na hlavnú“
    click('Posledný spoj dnes'); assert h1() == 'Posledný spoj dnes'
    click('Nastaviť upozornenie'); click('Na hlavnú'); assert h1() == 'Moja cesta'
    click('Zajtra'); click('Späť'); assert h1() == 'Moja cesta'

    # Perzistencia (len s backendom)
    pg.reload(); pg.get_by_role('heading', name='Moja cesta').wait_for()
    if mode == 'online':
        assert text('Moje nároky (1)') == 1, 'stav sa nezachoval po obnovení'
        assert text('Nová cesta') >= 1
    else:
        assert text('Moje nároky (1)') == 0

    # Responzivita – bez vodorovného posúvania
    for w in (320, 360, 768, 1280):
        pg.set_viewport_size({'width': w, 'height': 800})
        assert pg.evaluate('document.documentElement.scrollWidth <= window.innerWidth'), w
    assert not errors, errors
    print('OK', mode)
    b.close()
