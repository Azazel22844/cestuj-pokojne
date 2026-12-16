"""Poskladá súhrnné obrázky pre FigJam z docs/screens/ do docs/figjam/.
Použitie: python3 tests/figjam_boards.py   (najprv tests/screens.py)"""
from PIL import Image, ImageDraw, ImageFont
S = 'docs/screens/'
F = lambda w, s: ImageFont.truetype(f'/usr/share/fonts/opentype/inter/Inter-{w}.otf', s)

def board(path, title, subtitle, rows, tw=None):
    pad, gap, cap_h, rt_h = 60, 36, 70, 70
    def scale(im):
        w = tw or (390 if 700 <= im.width < 1000 else im.width)
        return im.resize((w, int(im.height * w / im.width)), Image.LANCZOS)
    loaded = [[(scale(Image.open(S + f).convert('RGB')), c) for f, c in items] for _, items in rows]
    W = max(sum(i.width for i, _ in r) + gap * (len(r) - 1) for r in loaded) + 2 * pad
    W = max(W, 1100)
    H = pad + 130 + sum(rt_h + max(i.height for i, _ in r) + cap_h + gap for r in loaded) + pad
    m = Image.new('RGB', (W, H), '#f6f6f5'); d = ImageDraw.Draw(m)
    d.text((pad, pad), title, font=F('Bold', 44), fill='#1b1b1b')
    d.text((pad, pad + 60), subtitle, font=F('Regular', 24), fill='#6a6a66')
    y = pad + 130
    for (rt, _), r in zip(rows, loaded):
        d.text((pad, y), rt, font=F('SemiBold', 30), fill='#1b1b1b'); y += rt_h
        x = pad; h = max(i.height for i, _ in r)
        for i, c in r:
            d.rounded_rectangle((x - 2, y - 2, x + i.width + 1, y + i.height + 1), radius=18, outline='#cfcfcc', width=2)
            m.paste(i, (x, y))
            d.text((x, y + i.height + 16), c, font=F('Medium', 22), fill='#3b3b38')
            x += i.width + gap
        y += h + cap_h + gap
    m.save(path); print(path, m.size)

board('docs/figjam/1-scenar-A-zruseny-spoj.png', 'Scenár A – zrušený spoj (hlavný scenár)',
      'Implementovaný prototyp v Reacte · telefón 390 px · ukážkový čas 14:50 · každá alternatíva vedie na vlastné potvrdenie',
      [('Krok za krokom', [('01-moja-cesta.png', '1 · Moja cesta'), ('02-spoj-zruseny.png', '2 · Spoj zrušený'), ('03-alternativy.png', '3 · Alternatívy'),
                           ('04-potvrdit-cestu.png', '4 · Potvrdiť cestu'), ('09-oznamenie-nova-cesta.png', '5 · Oznámenie'), ('01b-nova-cesta.png', '6 · Nová cesta + „Čo mi patrí?“')])])
board('docs/figjam/2-scenar-B-meskanie.png', 'Scenár B – meškajúci spoj (problémový scenár)',
      'Vieme / Nevieme · upozornenie · odhad meškania · nárok až keď naň vznikne právo',
      [('Meškanie a rozhodnutie', [('05-spoj-meska.png', '1 · Mešká ? min'), ('05b-upozornenie-zapnute.png', '2 · Upozornenie zapnuté'),
                                   ('03b-alternativy-meskanie.png', '3 · Alternatívy pri meškaní'), ('05c-odhad-meskania.png', '4 · Odhad 130 min')]),
       ('Práva a nárok', [('06-co-mi-patri.png', '5 · Čo mi patrí'), ('07-doklady.png', '6 · Doklady'),
                          ('08-narok-pripraveny.png', '7 · Nárok pripravený'), ('10-moje-naroky.png', '8 · Moje nároky')])])
board('docs/figjam/3-dalsie-stavy.png', 'Práva podľa situácie a neštandardné stavy',
      'Zrušený spoj s alternatívami ≠ zrušený posledný spoj (nocľah) · offline režim bez servera',
      [('Neštandardné stavy', [('06c-co-mi-patri-zruseny.png', 'Práva: zrušený spoj'), ('02b-posledny-spoj.png', 'Posledný spoj dnes'),
                               ('06d-co-mi-patri-posledny-spoj.png', 'Práva: posledný spoj (nocľah)'), ('offline-rezim.png', 'Offline režim')])])
board('docs/figjam/4-responzivita-tablet.png', 'Responzivita – tablet na výšku (768 px)',
      'Širšia karta, väčšie písmo, akčné tlačidlá vedľa seba',
      [('Tablet 768 × 1024', [('tablet-768-01-moja-cesta.png', 'Moja cesta'), ('tablet-768-05-spoj-meska.png', 'Spoj mešká'), ('tablet-768-06-co-mi-patri.png', 'Čo mi patrí')])], tw=460)
board('docs/figjam/5-responzivita-sirka.png', 'Responzivita – tablet na šírku a desktop',
      'Od 1024 px karta do 920 px a zoznamy v dvoch stĺpcoch',
      [('Tablet 1024 × 768', [('tablet-1024-01-moja-cesta.png', 'Moja cesta'), ('tablet-1024-03-alternativy.png', 'Alternatívy')]),
       ('Desktop 1440 × 900', [('desktop-1440-01-moja-cesta.png', 'Moja cesta'), ('desktop-1440-06-co-mi-patri.png', 'Čo mi patrí')])], tw=760)
board('docs/figjam/6-tmava-tema.png', 'Tmavá téma (SDS Dark)',
      'Podľa systému alebo prepínačom vedľa SK/EN · rovnaké tokeny, iné hodnoty · axe-core bez porušení',
      [('Telefón', [('dark-01-moja-cesta.png', 'Moja cesta'), ('dark-05-spoj-meska.png', 'Spoj mešká'), ('dark-06-co-mi-patri.png', 'Čo mi patrí'), ('dark-08-narok-pripraveny.png', 'Nárok pripravený')]),
       ('Tablet na šírku', [('dark-tablet-1024-01-moja-cesta.png', 'Moja cesta'), ('dark-tablet-1024-06-co-mi-patri.png', 'Čo mi patrí')])])
