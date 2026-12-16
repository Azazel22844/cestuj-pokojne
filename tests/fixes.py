"""Regresné testy pre chyby nájdené pri testovaní (12/2026).
Použitie: python3 tests/fixes.py <url> [api]   – s „api“ overí aj odmietnutie nárokov na serveri."""
import sys, json, urllib.request, urllib.error
from playwright.sync_api import sync_playwright

url = sys.argv[1]
check_api = len(sys.argv) > 2 and sys.argv[2] == 'api'
ok = []

def step(name):
    ok.append(name)

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 390, 'height': 844})
    pg.goto(url); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_selector('h1')
    if check_api:
        urllib.request.urlopen(urllib.request.Request(url + 'api/reset', method='POST')); pg.reload(); pg.wait_for_selector('h1')
    btn = lambda n: pg.get_by_role('button', name=n)
    c = lambda n: (btn(n).first.click(), pg.wait_for_timeout(250))
    h1 = lambda: pg.locator('h1').inner_text()
    body = lambda: pg.inner_text('main')

    # 6 – pevný ukážkový čas
    assert '14:50' in body(); step('demo čas 14:50')

    # 2 – karta posledného spoja má trasu, čas a stav
    card = btn('Posledný spoj dnes').inner_text()
    assert 'R 521' in card and '21:15' in card and 'Zrušený' in card, card; step('karta posledného spoja')

    # 1 – zrušený spoj: alternatívy existujú → práva bez nocľahu, bez duplicity
    c('Košice 15:10'); c('Čo mi patrí?')
    t = body()
    assert 'nocľah' not in t.lower() and 'Dnes už nič nejde' not in t, t
    assert 'Iné spojenie bez doplatku alebo vrátenie ceny lístka' in t
    titles = pg.locator('.list .card__title').all_inner_texts()
    assert len(titles) == len(set(titles)) and 'Vrátenie ceny lístka' in titles, titles; step('práva pri zrušení zodpovedajú alternatívam')

    # 3 – systémové Späť prechádza obrazovkami a neopustí aplikáciu
    pg.go_back(); pg.wait_for_timeout(250); assert h1() == 'Spoj zrušený', h1()
    pg.go_back(); pg.wait_for_timeout(250); assert h1() == 'Moja cesta', h1()
    c('Košice 15:10'); c('Zobraziť alternatívy')
    assert pg.url.endswith('#alternatives'), pg.url
    pg.reload(); pg.wait_for_selector('h1'); assert h1() == 'Alternatívy', 'obnovenie stránky zachová obrazovku'
    c('Späť'); assert h1() == 'Spoj zrušený'
    pg.go_forward(); pg.wait_for_timeout(250); assert h1() == 'Alternatívy'
    step('systémové Späť / Dopredu / obnovenie')

    # 1 – autobus má rovnaký popis ako ostatné alternatívy
    infos = pg.locator('.list .card__sub').all_inner_texts()
    assert all('oproti pôvodnej ceste' in i for i in infos), infos; step('popis autobusu')

    # 5 – po výbere novej cesty ostáva „Čo mi patrí?“ pre pôvodný spoj
    c('Košice 17:10'); c('Použiť túto cestu'); pg.keyboard.press('Escape')
    assert h1() == 'Moja cesta'
    assert '15:10' in btn('Čo mi patrí?').first.locator('xpath=ancestor::li[1]').inner_text()
    c('Čo mi patrí?')
    assert 'Odškodné 50 % z ceny lístka' in body(), body()  # +2 h → 120 min
    step('práva aj po výbere novej cesty, nárok podľa neskoršieho príchodu')
    c('Uložiť doklady a pripraviť nárok'); c('Pripraviť nárok')
    assert h1() == 'Nárok je pripravený'
    pg.go_back(); pg.wait_for_timeout(250); assert h1() == 'Moja cesta', 'po nároku Späť vedie na úvod, nie do formulára'
    c('Čo mi patrí?')
    assert btn('Uložiť doklady a pripraviť nárok').count() == 0 and btn('Zobraziť nárok NK-').count() == 1
    step('druhý nárok na tú istú cestu sa nedá vytvoriť')
    c('Na hlavnú') if btn('Na hlavnú').count() else pg.go_back()
    pg.wait_for_timeout(250)

    # 4 – neznáme meškanie → nárok sa nedá pripraviť
    c('Poprad 17:40')
    assert 'Mešká ? min' in body()
    assert 'práve teraz' not in body()  # ešte nebolo obnovené
    c('Čo mi patrí?')
    assert 'Zatiaľ nie je jasné' in body() and btn('Uložiť doklady a pripraviť nárok').count() == 0
    assert 'Nárok zatiaľ nemôžete pripraviť' in body(); step('bez nároku pri neznámom meškaní')
    c('Späť'); c('Obnoviť stav')
    assert 'práve teraz' in body(), body(); step('„práve teraz“')
    c('Obnoviť stav'); c('Obnoviť stav')  # 130 min
    c('Hľadať iné spojenie')
    info = pg.locator('.list .card__sub').first.inner_text()
    assert 'o 1 h 55 min skôr ako meškajúci vlak' in info, info; step('porovnanie s meškajúcim vlakom')

    # 2 – posledný spoj: práva pre správny smer s nocľahom
    pg.goto(url); pg.wait_for_selector('h1')
    c('Posledný spoj dnes'); c('Čo mi patrí?')
    t = body()
    assert 'Žilina → Košice' in t and 'do Žiliny' not in t and 'Nocľah' in t, t; step('práva posledného spoja')

    # drobnosti – gramatika oznámenia, 44 px, favicon
    pg.goto(url); pg.wait_for_selector('h1')
    hs = [pg.locator(s).first.bounding_box()['height'] for s in ['.lang__btn', '.theme-btn']]
    assert min(hs) >= 44, hs; step('ciele dotyku 44 px')
    assert urllib.request.urlopen(url + 'favicon.svg').status == 200; step('favicon')
    c('Obnoviť demo údaje'); c('Košice 15:10'); c('Zobraziť alternatívy'); c('Košice 16:05'); c('Použiť túto cestu')
    n = pg.inner_text('.notif'); assert 'Pripomenieme vám odchod' in n, n; step('gramatika oznámenia')

    if check_api:
        def post(kind):
            r = urllib.request.Request(url + 'api/claims', method='POST', data=json.dumps({'kind': kind}).encode(), headers={'Content-Type': 'application/json'})
            try: return urllib.request.urlopen(r).status
            except urllib.error.HTTPError as e: return e.code
        urllib.request.urlopen(urllib.request.Request(url + 'api/reset', method='POST'))
        assert post('delayed') == 422, 'server odmietne nárok pri neznámom meškaní'
        assert post('last') == 201 and post('last') == 409, 'server odmietne duplicitný nárok'
        step('server: 422 / 409')

print('OK fixes:', len(ok), 'kontrol –', ', '.join(ok))
