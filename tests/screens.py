"""Vytvorí snímky obrazoviek do docs/screens/ (telefón, tablet, desktop, tmavá téma).
Použitie: python3 tests/screens.py <url> <výstupný priečinok>"""
import sys, os
from playwright.sync_api import sync_playwright
url, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)

def walk(pg, shot):
    """Prejde oba scenáre a volá shot(meno) na každej obrazovke."""
    c = lambda n: (pg.get_by_role('button', name=n).first.click(), pg.wait_for_timeout(350))
    close_notif = lambda: (pg.keyboard.press('Escape'), pg.wait_for_timeout(200))
    shot('01-moja-cesta')
    c('Košice 15:10'); shot('02-spoj-zruseny')
    c('Zobraziť alternatívy'); shot('03-alternativy')
    c('Košice 16:05'); shot('04-potvrdit-cestu')
    c('Použiť túto cestu'); pg.wait_for_timeout(500); shot('09-oznamenie-nova-cesta')
    close_notif(); shot('01b-nova-cesta')
    c('Poprad 17:40'); shot('05-spoj-meska')
    c('Čakať a upozorniť ma'); shot('05b-upozornenie-zapnute')
    c('Hľadať iné spojenie'); shot('03b-alternativy-meskanie')
    c('Späť'); c('Obnoviť stav'); c('Obnoviť stav'); c('Obnoviť stav'); shot('05c-odhad-meskania')
    c('Čo mi patrí?'); shot('06-co-mi-patri')
    c('Uložiť doklady'); pg.get_by_label('Bločky za výdavky').check(); shot('07-doklady')
    c('Pripraviť nárok'); pg.wait_for_timeout(400); shot('08-narok-pripraveny')
    c('Moje nároky'); shot('10-moje-naroky')
    c('Na hlavnú'); c('Posledný spoj dnes'); shot('02b-posledny-spoj')

with sync_playwright() as p:
    b = p.chromium.launch()
    def run(prefix, w, h, scheme='light', names=None):
        pg = b.new_page(viewport={'width': w, 'height': h}, color_scheme=scheme, device_scale_factor=2 if w < 500 else 1)
        pg.goto(url); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_selector('h1'); pg.wait_for_timeout(400)
        def shot(n):
            if names is None or n in names:
                # toast necháme len tam, kde je súčasťou obrazovky
                if n not in ('05b-upozornenie-zapnute', '08-narok-pripraveny'):
                    pg.locator('.toast').wait_for(state='detached', timeout=6000)
                pg.screenshot(path=f'{out}/{prefix}{n}.png')
        walk(pg, shot); pg.close()
    run('', 390, 844)                                   # telefón – všetky obrazovky
    key = {'01-moja-cesta', '03-alternativy', '05-spoj-meska', '06-co-mi-patri', '08-narok-pripraveny'}
    run('tablet-768-', 768, 1024, names=key)            # tablet na výšku
    run('tablet-1024-', 1024, 768, names=key)           # tablet na šírku
    run('desktop-1440-', 1440, 900, names=key)          # desktop
    run('dark-', 390, 844, 'dark', names=key)           # tmavá téma – telefón
    run('dark-tablet-1024-', 1024, 768, 'dark', names=key)
    # offline režim (len s backendom – pri statickej verzii sa banner nezobrazuje)
    print('OK screens')
