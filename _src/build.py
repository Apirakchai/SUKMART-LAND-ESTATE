#!/usr/bin/env python3
"""Build sukmartland.com from _src/ into the repo root.

    python3 _src/build.py

Sources: _src/pages/*.html (one per page), _src/partials/*.html, _src/site.css + extra.css,
_src/site.js, _src/i18n/<lang>.json (Thai text -> translation).
Outputs: index.html, <page>/index.html, assets/, i18n/, sitemap.xml, robots.txt, 404.html, _headers
"""
import hashlib, json, os, re, shutil, sys
from html.parser import HTMLParser

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import landplan  # noqa: E402
import landuse  # noqa: E402
import model3d  # noqa: E402

SRC = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(SRC)
SITE = 'https://sukmartland.com'
LANGS = ['en', 'zh', 'ja', 'ko', 'my', 'ru']
PHONE = '081-713-2111'

def read(p):
    with open(os.path.join(SRC, p), encoding='utf8') as f:
        return f.read()

def write(p, s):
    p = os.path.join(ROOT, p)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, 'w', encoding='utf8') as f:
        f.write(s)

# slug -> page meta.  kind: 'site' (home / brokers / faq) or 'detail' (a property)
PAGES = {
    'home': dict(path='', kind='site',
        title='ขายที่ดิน เพชรบูรณ์ ศาลายา กาญจนบุรี · เจ้าของขายเอง · SUKMART',
        og_title='SUKMART · ที่ดินทำเลศักยภาพ 5 แปลง',
        desc='คอลเลกชันที่ดินทำเลศักยภาพ 5 แปลง รวม 170+ ไร่ จากตระกูล SUKMART · เพชรบูรณ์ ศาลายา กาญจนบุรี · เจ้าของขายเอง เปิดรับนายหน้า · 081-713-2111',
        og='og-image.jpg'),
    'phetchabun': dict(path='phetchabun/', kind='detail',
        title='ขายที่ดินเพชรบูรณ์ 110 ไร่ บึงสามพัน ติดถนน 2275 · SUKMART',
        desc='ที่ดิน 110-1-59 ไร่ ต.กันจุ อ.บึงสามพัน จ.เพชรบูรณ์ ติดถนนสาย 2275 หน้ากว้าง 250 เมตร โฉนด 3 แปลง · ไร่ละ 700,000 บาท · เจ้าของขายเอง 081-713-2111',
        card=('ที่ดิน 110 ไร่ ติดถนน 2275', 'เพชรบูรณ์ · บึงสามพัน', 'images/home/main-01.jpg')),
    'salaya': dict(path='salaya/', kind='detail',
        title='ขายที่ดินศาลายา 10 ไร่ พุทธมณฑล ติดถนน 4006 · SUKMART',
        desc='ที่ดิน 10-2-16 ไร่ ต.มหาสวัสดิ์ อ.พุทธมณฑล จ.นครปฐม ติดถนนสาย 4006 ถมแล้ว มีรั้วรอบ ใกล้ Central ศาลายา · เจ้าของขายเอง 081-713-2111',
        card=('ที่ดิน 10 ไร่ ติดถนน 4006', 'นครปฐม · ศาลายา', 'images/home/main-02.jpg')),
    'kanchanaburi': dict(path='kanchanaburi/', kind='detail',
        title='ขายที่ดินกาญจนบุรี 9 ไร่ ท่าม่วง เดิมเป็นรีสอร์ท · SUKMART',
        desc='ที่ดิน 9 ไร่ 36 ตร.ว. ต.หนองขาว อ.ท่าม่วง จ.กาญจนบุรี เดิมเป็นรีสอร์ท บ้านพัก 10 หลัง ใกล้ทางขึ้นมอเตอร์เวย์ M81 · ไร่ละ 2,900,000 บาท · เจ้าของขายเอง 081-713-2111',
        card=('ที่ดิน 9 ไร่ เดิมเป็นรีสอร์ท', 'กาญจนบุรี · ท่าม่วง', 'images/home/main-03.jpg')),
    'farm1': dict(path='farm1/', kind='detail',
        title='ขายฟาร์มไก่ดำ 8 ไร่ กาญจนบุรี พร้อมกิจการ · SUKMART',
        desc='ฟาร์มไก่ดำ 8-2-21.2 ไร่ ต.ท่ามะขาม อ.เมือง จ.กาญจนบุรี โรงเรือน 14 โรง พร้อมโรงฟักไข่ · 89 ล้านบาทเหมาทั้งกิจการ · เจ้าของขายเอง 081-713-2111',
        card=('ฟาร์มไก่ดำ ฟาร์ม 1', 'กาญจนบุรี · ท่ามะขาม', 'images/home/main-04.jpg')),
    'farm3': dict(path='farm3/', kind='detail',
        title='ขายฟาร์มไก่ 31 ไร่ กาญจนบุรี พร้อมกิจการ · SUKMART',
        desc='ฟาร์มไก่ไทย 31-2-50 ไร่ ต.ปากแพรก อ.เมือง จ.กาญจนบุรี โรงเรือน 12 โรง รองรับ 66,000 ตัว · 89 ล้านบาทเหมาทั้งกิจการ · เจ้าของขายเอง 081-713-2111',
        card=('ฟาร์มไก่ไทย ฟาร์ม 3', 'กาญจนบุรี · ปากแพรก', 'images/home/main-05.jpg')),
    'brokers': dict(path='brokers/', kind='site',
        title='สำหรับนายหน้า · ค่านายหน้า 3% · SUKMART',
        desc='เปิดรับนายหน้าทุกราย ค่านายหน้า 3% ของราคาขาย พร้อมเครื่องมือสร้างลิงก์เฉพาะแปลงสำหรับส่งลูกค้า 7 ภาษา · SUKMART 081-713-2111',
        og='og-image.jpg'),
    'faq': dict(path='faq/', kind='site',
        title='คำถามที่พบบ่อย · SUKMART',
        desc='คำถามที่พบบ่อยเรื่องราคา เอกสารสิทธิ์ ค่านายหน้า การชำระเงิน และการนัดดูพื้นที่ · SUKMART 081-713-2111',
        og='og-image.jpg'),
}
PROPS = [k for k, v in PAGES.items() if v['kind'] == 'detail']

SITE_MENU = [('home', '/', 'ที่ดินทั้งหมด'), ('brokers', '/brokers/', 'สำหรับนายหน้า'), ('faq', '/faq/', 'คำถามที่พบบ่อย')]
DETAIL_MENU = [('sec-overview', 'ภาพรวม'), ('sec-specs', 'รายละเอียด'), ('sec-dim', 'รูปแปลง'), ('sec-gallery', 'ภาพ'),
               ('sec-loc', 'ทำเล'), ('sec-docs', 'เอกสารสิทธิ์'), ('contact', 'ติดต่อ')]

DRAWER_SHARE = '\n    <li class="drawer-sep"><a role="button" tabindex="0" onclick="shareLink()">แชร์ลิงก์</a></li>'

def menus(slug):
    if PAGES[slug]['kind'] == 'detail':
        nav = '\n'.join(f'      <li><a data-section="{s}">{t}</a></li>' for s, t in DETAIL_MENU)
        drawer = nav.replace('      <li>', '    <li>') + '\n    <li class="drawer-sep"><a href="/" data-home>ที่ดินทั้งหมด</a></li>'
        drawer += DRAWER_SHARE + '\n    <li><a role="button" tabindex="0" onclick="downloadBrochure()">ดาวน์โหลด Brochure (PDF)</a></li>'
        return nav, drawer
    def item(k, href, t, ind):
        cls = ' class="here"' if k == slug else ''
        return f'{ind}<li><a href="{href}"{cls}>{t}</a></li>'
    nav = '\n'.join(item(k, h, t, '      ') for k, h, t in SITE_MENU)
    nav += '\n      <li><a href="tel:0817132111">โทร ' + PHONE + '</a></li>'
    drawer = '\n'.join(item(k, h, t, '    ') for k, h, t in SITE_MENU)
    drawer += '\n    <li><a href="https://line.me/R/ti/p/0817132111" target="_blank" rel="noopener">แชท Line</a></li>'
    drawer += '\n    <li><a href="tel:0817132111">โทร ' + PHONE + '</a></li>' + DRAWER_SHARE
    return nav, drawer

def home_tiles():
    """the five plots as tall photo tiles under the front-page headline"""
    out = []
    for k in PROPS:
        t, loc, _ = PAGES[k]['card']
        out.append(f'''          <a class="hero-tile" href="/{k}/">
            <img src="/images/home/tile-{k}.webp" alt="{t}" loading="eager" width="540" height="720" decoding="async">
            <span class="hero-tile-t"><b>{t}</b><small>{loc}</small></span>
          </a>''')
    return '        <div class="hero-tiles">\n' + '\n'.join(out) + '\n        </div>'

def more_props(slug):
    cards = []
    for k in PROPS:
        if k == slug:
            continue
        t, loc, img = PAGES[k]['card']
        cards.append(f'''        <a class="more-card" href="/{k}/">
          <img src="/{img}" alt="{t}" loading="lazy" width="600" height="375" decoding="async">
          <div><b>{t}</b><span>{loc}</span></div>
        </a>''')
    return f'''
  <section class="more-props">
    <div class="container">
      <div class="section-head reveal">
        <div><div class="section-num">แปลงอื่น</div></div>
        <div><h2 class="section-title">ที่ดิน <em>แปลงอื่น</em></h2></div>
      </div>
      <div class="more-grid reveal">
{chr(10).join(cards)}
      </div>
    </div>
  </section>
'''

HEAD = '''<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>{title}</title>
  <meta name="description" content="{desc}">
  <meta name="author" content="SUKMART">
  <link rel="canonical" href="{url}">
{robots}
  <meta property="og:type" content="website">
  <meta property="og:url" content="{url}">
  <meta property="og:title" content="{og_title}">
  <meta property="og:description" content="{desc}">
  <meta property="og:image" content="{og}">
  <meta property="og:image:secure_url" content="{og}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:locale" content="th_TH">
  <meta property="og:site_name" content="SUKMART">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{og_title}">
  <meta name="twitter:description" content="{desc}">
  <meta name="twitter:image" content="{og}">
  <script>(function(){{try{{var L=['en','zh','ja','ko','my','ru'],p=location.pathname,m=p.match(/^\\/(en|zh|ja|ko|my|ru)\\//),c=m?m[1]:'th',q=new URLSearchParams(location.search),w=q.get('lang');if(!w||(w!=='th'&&L.indexOf(w)<0)){{if(c!=='th')return;w=localStorage.getItem('sukmart-lang');if(!w){{var n=(navigator.language||'').slice(0,2).toLowerCase();w=['zh','ja','ko','my','ru'].indexOf(n)>-1?n:'th'}}}}if(w!==c&&(w==='th'||L.indexOf(w)>-1)){{q.delete('lang');var s=q.toString();location.replace((w==='th'?'':'/'+w)+p.replace(/^\\/(en|zh|ja|ko|my|ru)(?=\\/)/,'')+(s?'?'+s:'')+location.hash)}}}}catch(e){{}}}})();</script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Serif+Thai:wght@300;400;500;600;700&family=Sarabun:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/site.css?v={ver}">
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-RS5FRK6VMZ"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments);}}gtag('js',new Date());gtag('config','G-RS5FRK6VMZ');</script>
  <link rel="icon" type="image/x-icon" href="/favicon.ico">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <meta name="theme-color" content="#0a1f44">
</head>
<body class="{body_cls}" data-page="{slug}" data-ver="{ver}" data-lang="th">
'''

TAIL = '''
<!-- ───── LIGHTBOX ───── -->
<div class="lb" id="lb" role="dialog" aria-label="ขยายภาพ">
  <button class="lb-close" id="lbClose" aria-label="ปิด">×</button>
  <button class="lb-prev" aria-label="ก่อนหน้า">‹</button>
  <img id="lbImg" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt="">
  <button class="lb-next" aria-label="ถัดไป">›</button>
</div>

<div id="floatToast" class="float-toast" data-noi18n></div>
{extra_js}<script src="/assets/site.js?v={ver}"></script>
</body>
</html>
'''
OLD_CTA = re.compile(r'<a href="#" onclick="event\.preventDefault\(\); const c = document\.querySelector[^"]*"')

# ───── SEO: structured data (schema.org JSON-LD) ─────
LISTING = {
    'phetchabun': dict(name='ที่ดิน 110 ไร่ ติดถนนสาย 2275 บึงสามพัน เพชรบูรณ์', price=77278250, per='700,000 บาท/ไร่', area='110-1-59 ไร่',
                       locality='บึงสามพัน', region='เพชรบูรณ์', street='ตำบลกันจุ', geo=(15.8623, 101.11831)),
    'salaya': dict(name='ที่ดิน 10 ไร่ ติดถนนสาย 4006 ศาลายา นครปฐม', price=368900000, per='35,000,000 บาท/ไร่', area='10-2-16 ไร่',
                   locality='พุทธมณฑล', region='นครปฐม', street='9/1 หมู่ 3 ตำบลมหาสวัสดิ์', geo=(13.803725, 100.272635), postal='73170'),
    'kanchanaburi': dict(name='ที่ดิน 9 ไร่ เดิมเป็นรีสอร์ท ท่าม่วง กาญจนบุรี', price=26361000, per='2,900,000 บาท/ไร่', area='9-0-36 ไร่',
                         locality='ท่าม่วง', region='กาญจนบุรี', street='ตำบลหนองขาว'),
    'farm1': dict(name='ฟาร์มไก่ดำ 8 ไร่ ท่ามะขาม กาญจนบุรี', price=89000000, per='เหมารวมทั้งกิจการ', area='8-2-21.2 ไร่',
                  locality='เมืองกาญจนบุรี', region='กาญจนบุรี', street='88 หมู่ 1 ตำบลท่ามะขาม', geo=(14.04585, 99.513814)),
    'farm3': dict(name='ฟาร์มไก่ไทย 31 ไร่ ปากแพรก กาญจนบุรี', price=89000000, per='เหมารวมทั้งกิจการ', area='31-2-50 ไร่',
                  locality='เมืองกาญจนบุรี', region='กาญจนบุรี', street='22/27 หมู่ 8 ตำบลปากแพรก', geo=(14.0503395, 99.5597844)),
}
SELLER = {'@type': 'Organization', '@id': SITE + '/#org', 'name': 'SUKMART Land Estate', 'url': SITE + '/',
          'logo': SITE + '/android-chrome-512x512.png', 'telephone': '+66817132111',
          'contactPoint': {'@type': 'ContactPoint', 'telephone': '+66817132111', 'contactType': 'sales',
                           'availableLanguage': ['th', 'en', 'zh', 'ja', 'ko', 'my', 'ru']}}

def strip_tags(h):
    return ' '.join(re.sub(r'<[^>]+>', ' ', h).split())

def json_ld(slug, m, url, og):
    out = []
    if slug in LISTING:
        L = LISTING[slug]
        place = {'@type': 'Place', 'name': L['name'],
                 'address': {'@type': 'PostalAddress', 'streetAddress': L['street'], 'addressLocality': L['locality'],
                             'addressRegion': L['region'], 'addressCountry': 'TH', **({'postalCode': L['postal']} if 'postal' in L else {})}}
        if 'geo' in L:
            place['geo'] = {'@type': 'GeoCoordinates', 'latitude': L['geo'][0], 'longitude': L['geo'][1]}
        out.append({'@context': 'https://schema.org', '@type': 'RealEstateListing', 'name': L['name'], 'url': url,
                    'description': m['desc'], 'image': og, 'inLanguage': 'th', 'about': place,
                    'offers': {'@type': 'Offer', 'price': L['price'], 'priceCurrency': 'THB', 'availability': 'https://schema.org/InStock',
                               'description': f"เนื้อที่ {L['area']} · {L['per']} · ขายทั้งแปลง", 'seller': {'@id': SITE + '/#org'}, 'url': url},
                    'provider': SELLER})
        out.append({'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
            {'@type': 'ListItem', 'position': 1, 'name': 'ที่ดินทั้งหมด', 'item': SITE + '/'},
            {'@type': 'ListItem', 'position': 2, 'name': L['name'], 'item': url}]})
    elif slug == 'home':
        out.append({'@context': 'https://schema.org', **SELLER})
        out.append({'@context': 'https://schema.org', '@type': 'WebSite', 'name': 'SUKMART Land Estate', 'url': SITE + '/', 'inLanguage': 'th'})
        out.append({'@context': 'https://schema.org', '@type': 'ItemList', 'name': 'ที่ดินและฟาร์มที่เปิดขาย', 'itemListElement': [
            {'@type': 'ListItem', 'position': i, 'name': LISTING[k]['name'], 'url': f'{SITE}/{k}/'} for i, k in enumerate(LISTING, 1)]})
    elif slug == 'faq':
        faq = read('partials/faq-section.html')
        qs = re.findall(r'<span class="faq-q-text">(.*?)</span>', faq, re.S)
        ans = re.findall(r'<div class="faq-a-inner">(.*?)</div>', faq, re.S)
        out.append({'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
            {'@type': 'Question', 'name': strip_tags(q), 'acceptedAnswer': {'@type': 'Answer', 'text': strip_tags(a)}} for q, a in zip(qs, ans)]})
    return ''.join('  <script type="application/ld+json">' + json.dumps(o, ensure_ascii=False, separators=(',', ':')) + '</script>\n' for o in out)

def lazy_images(html):
    """Only the first two images of a page load eagerly; the rest wait until they are near the viewport."""
    n = [0]
    def rep(mm):
        n[0] += 1
        return mm.group(0) if n[0] <= 2 else mm.group(0).replace('loading="eager"', 'loading="lazy"')
    html = re.sub(r'<img\b[^>]*>', rep, html)
    return re.sub(r'(<iframe\b[^>]*?)loading="eager"', r'\1loading="lazy"', html)

def page_html(slug, ver):
    m = PAGES[slug]
    body = read(f'pages/{slug}.html')
    contact = read('partials/contact.html').rstrip()
    body = body.replace('<!--HOME_EXTRA-->', read('partials/home-extra.html'))
    body = body.replace('{{TILES}}', home_tiles())
    body = body.replace('{{TABLE}}', model3d.render_home(ver)).replace('{{COMPARE}}', model3d.render_compare())
    body = body.replace('{{FAQ}}', read('partials/faq-section.html').rstrip())
    body = body.replace('{{CONTACT}}', contact)
    if '{{PLOT}}' in body:
        plot = landplan.render(slug)
        if not plot:
            sys.exit(f'{slug}: {{{{PLOT}}}} but no _src/land/{slug}.json')
        body = body.replace('{{PLOT}}', plot)
    if '{{MODEL}}' in body:
        body = body.replace('{{MODEL}}', model3d.render(slug, ver, landuse.USE[slug]['ideas']))
    if '{{USE}}' in body:
        body = body.replace('{{USE}}', landuse.render(slug))
    if m['kind'] == 'detail':
        i = body.rindex('  <footer>')
        body = body[:i] + more_props(slug).lstrip('\n') + '\n' + body[i:]
    body = re.sub(r'<div id="page-(\w+)" class="page[^"]*">', r'<div id="page-\1" class="page active">', body, count=1)
    body = OLD_CTA.sub('<a href="#contact" onclick="scrollToContact(event)"', body)
    nav_menu, drawer_menu = menus(slug)
    nav = read('partials/nav.html').replace('{{NAV_MENU}}', nav_menu).replace('{{DRAWER_MENU}}', drawer_menu)
    url = f'{SITE}/{m["path"]}'
    og = f'{SITE}/' + (m.get('og') or f'og/{slug}.jpg')
    head = HEAD.format(title=m['title'], og_title=m.get('og_title', m['title']), desc=m['desc'], url=url, og=og, ver=ver, slug=slug,
                       body_cls=m['kind'], robots=json_ld(slug, m, url, og).rstrip('\n'))
    tail = TAIL.format(ver=ver, extra_js=f'<script src="/assets/qrcode.js?v={ver}"></script>\n' if slug == 'brokers' else '')
    html = head + nav + '\n' + body + tail
    # root-absolute asset paths so pages work from any folder
    html = re.sub(r'(src|href)="images/', r'\1="/images/', html)
    html = html.replace('</head>', hreflang(m['path']) + '</head>', 1)
    return lazy_images(html)

class Keys(HTMLParser):
    """Collect translatable text nodes exactly like site.js does."""
    VOID = {'meta', 'link', 'img', 'br', 'input', 'hr', 'source', 'path', 'circle', 'rect', 'line', 'polyline', 'stop'}
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack, self.keys, self.in_body = [], [], False
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'body':
            self.in_body = True
        skip = tag in ('script', 'style', 'noscript') or 'data-noi18n' in a or 'lang-dd' in (a.get('class') or '').split()
        if tag not in self.VOID:
            self.stack.append((tag, skip))
    def handle_startendtag(self, tag, attrs):
        pass
    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                del self.stack[i:]
                return
    def handle_data(self, data):
        if not self.in_body or any(s for _, s in self.stack):
            return
        k = ' '.join(data.split())
        if k:
            self.keys.append(k)

def check_balance(slug, html):
    opens = len(re.findall(r'<div\b', html)); closes = html.count('</div>')
    if opens != closes:
        sys.exit(f'{slug}: <div> {opens} vs </div> {closes}')

# ───── Static pages per language (/en/…, /zh/… ) so search engines can index every language ─────
HREFLANG = {'th': 'th', 'en': 'en', 'zh': 'zh-Hans', 'ja': 'ja', 'ko': 'ko', 'my': 'my', 'ru': 'ru'}
HTML_LANG = {'en': 'en', 'zh': 'zh-CN', 'ja': 'ja', 'ko': 'ko', 'my': 'my', 'ru': 'ru'}
OG_LOCALE = {'en': 'en_US', 'zh': 'zh_CN', 'ja': 'ja_JP', 'ko': 'ko_KR', 'my': 'my_MM', 'ru': 'ru_RU'}
LANG_NAME = {'en': 'English', 'zh': '中文', 'ja': '日本語', 'ko': '한국어', 'my': 'မြန်မာ', 'ru': 'Русский'}
THAI_RE = re.compile('[฀-๿]')
INLINE = {'em', 'b', 'strong', 'br', 'span', 'sup', 'small', 'i'}
JS_STRINGS = ['คัดลอกลิงก์เรียบร้อย']

def lang_url(lang, path):
    return f'{SITE}/' + ('' if lang == 'th' else lang + '/') + path

def hreflang(path):
    out = ''.join(f'  <link rel="alternate" hreflang="{HREFLANG[l]}" href="{lang_url(l, path)}">\n' for l in ['th'] + LANGS)
    return out + f'  <link rel="alternate" hreflang="x-default" href="{lang_url("th", path)}">\n'

def translate_page(html, d, lang, slug):
    """Apply the Thai→<lang> dictionary to a built page. Mirrors the block / text-node rules the keys were made with:
    an element whose Thai text is split by inline tags is one key with tags as <1>…</1>; other text nodes are keys by themselves."""
    from bs4 import BeautifulSoup
    from bs4.element import Comment, NavigableString, Tag
    m = PAGES[slug]
    soup = BeautifulSoup(html, 'html.parser')
    body = soup.body

    def excluded(node):
        for a in ([node] if isinstance(node, Tag) else []) + list(node.parents):
            if a.name in ('script', 'style', 'noscript') or a.has_attr('data-noi18n') or 'lang-dd' in (a.get('class') or []):
                return True
        return False

    def norm(t):
        return ' '.join(t.split())

    def start_tag(el):
        attrs = ''.join(f' {k}="{" ".join(v) if isinstance(v, list) else v}"' for k, v in el.attrs.items())
        return f'<{el.name}{attrs}>'

    def serialize(el, tags):
        out = ''
        for n in el.children:
            if isinstance(n, Comment):
                continue
            if isinstance(n, NavigableString):
                out += str(n)
            elif n.name == 'br':
                out += '<br>'
            else:
                tags.append(n)
                i = len(tags)
                out += f'<{i}>' + serialize(n, tags) + f'</{i}>'
        return out

    missing, blocks = [], set()
    for el in body.find_all(['h1', 'h2', 'h3', 'h4', 'p', 'li', 'blockquote', 'div', 'span', 'a', 'button']):
        if all(a is not body for a in el.parents):      # replaced by an earlier block translation
            continue
        if excluded(el) or any(id(a) in blocks for a in el.parents):
            continue
        desc = el.find_all(True)
        if not desc or any(x.name not in INLINE or x.has_attr('data-noi18n') or x.has_attr('data-thb') or x.has_attr('onclick') for x in desc):
            continue
        letters = sum(1 for t in el.find_all(string=True) if not isinstance(t, Comment) and THAI_RE.search(t))
        if letters < 2:
            continue
        blocks.add(id(el))
        tags = []
        key = norm(serialize(el, tags))
        tr = d.get(key)
        if not tr:
            missing.append(key)
            continue
        inner = re.sub(r'<(/?)(\d+)>', lambda mm: (f'</{tags[int(mm.group(2)) - 1].name}>' if mm.group(1) else start_tag(tags[int(mm.group(2)) - 1])), tr)
        el.clear()
        el.append(BeautifulSoup(inner, 'html.parser'))
    for t in list(body.find_all(string=True)):
        if isinstance(t, Comment) or excluded(t) or any(id(a) in blocks for a in t.parents):
            continue
        raw = str(t)
        key = norm(raw)
        if not key or not THAI_RE.search(key):
            continue
        tr = d.get(key)
        if not tr:
            missing.append(key)
            continue
        lead = raw[:len(raw) - len(raw.lstrip())]
        trail = raw[len(raw.rstrip()):]
        t.replace_with(lead + tr + trail)

    # links between pages stay inside the language
    paths = {'/' + pm['path'] for pm in PAGES.values()}
    for a in soup.find_all('a', href=True):
        if a['href'] in paths:
            a['href'] = '/' + lang + a['href']

    # head
    title = d.get(m['title'], m['title'])
    lead_el = body.select_one('.hero-sub') or body.select_one('.lead')
    desc_txt = norm(lead_el.get_text(' ')) if lead_el else title
    if len(desc_txt) > 300:
        desc_txt = desc_txt[:297].rstrip() + '…'
    url = lang_url(lang, m['path'])
    soup.html['lang'] = HTML_LANG[lang]
    body['data-lang'] = lang
    soup.title.string = title
    for sel, val in [('meta[name="description"]', desc_txt), ('meta[property="og:description"]', desc_txt), ('meta[name="twitter:description"]', desc_txt),
                     ('meta[property="og:title"]', title), ('meta[name="twitter:title"]', title), ('meta[property="og:url"]', url),
                     ('meta[property="og:locale"]', OG_LOCALE[lang])]:
        soup.select_one(sel)['content'] = val
    soup.select_one('link[rel="canonical"]')['href'] = url
    for sc in soup.find_all('script', type='application/ld+json'):
        sc.decompose()
    head = soup.head
    if slug in LISTING:
        L = LISTING[slug]
        ld = {'@context': 'https://schema.org', '@type': 'RealEstateListing', 'name': title.replace(' · SUKMART', ''), 'url': url,
              'description': desc_txt, 'image': f'{SITE}/og/{slug}.jpg', 'inLanguage': HREFLANG[lang],
              'offers': {'@type': 'Offer', 'price': L['price'], 'priceCurrency': 'THB', 'availability': 'https://schema.org/InStock', 'url': url}}
        if 'geo' in L:
            ld['about'] = {'@type': 'Place', 'geo': {'@type': 'GeoCoordinates', 'latitude': L['geo'][0], 'longitude': L['geo'][1]},
                           'address': {'@type': 'PostalAddress', 'addressCountry': 'TH'}}
        tag = soup.new_tag('script', type='application/ld+json'); tag.string = json.dumps(ld, ensure_ascii=False, separators=(',', ':'))
        head.append(tag)
    strings = {k: d[k] for k in JS_STRINGS if k in d}
    tag = soup.new_tag('script'); tag.string = 'window.__T=' + json.dumps(strings, ensure_ascii=False, separators=(',', ':')) + ';'
    head.append(tag)
    if lang == 'my':
        head.append(soup.new_tag('link', rel='stylesheet', id='font-my',
                    href='https://fonts.googleapis.com/css2?family=Noto+Sans+Myanmar:wght@300;400;500;600;700&family=Noto+Serif+Myanmar:wght@400;500;600&display=swap'))
    cur = soup.select_one('#langDdCur')
    if cur:
        cur.string = LANG_NAME[lang]
    for el in soup.select('[data-thb-short]'):       # static fallback; site.js re-renders with live currency
        v = int(el['data-thb-short'])
        el.string = '฿' + (('%.1f' % (v / 1e6)).rstrip('0').rstrip('.') + 'M' if v >= 1e6 else format(v, ','))
    return soup.decode(formatter='minimal'), missing

def main():
    css = read('site.css') + '\n' + read('extra.css') + '\n' + read('land3d/land3d.css')
    js = read('site.js')
    js3d = read('plot3d.js')
    i18n = {}
    for l in LANGS:
        p = os.path.join(SRC, 'i18n', l + '.json')
        i18n[l] = json.load(open(p, encoding='utf8')) if os.path.exists(p) else {}
    # the plot models are bundled separately (node _src/land3d/build.mjs); their files share the same version tag
    model_files = [os.path.join(ROOT, 'assets', 'land3d.js')] + sorted(os.path.join(ROOT, 'assets', 'land3d', f) for f in os.listdir(os.path.join(ROOT, 'assets', 'land3d')))
    model_sum = ''.join(hashlib.sha1(open(f, 'rb').read()).hexdigest() for f in model_files)
    ver = hashlib.sha1((css + js + js3d + model_sum + json.dumps(i18n, sort_keys=True)).encode()).hexdigest()[:8]

    keys, seen = [], set()
    def add(k):
        if k not in seen and re.search('[\u0e00-\u0e7f]', k):
            seen.add(k); keys.append(k)
    for slug, m in PAGES.items():
        html = page_html(slug, ver)
        check_balance(slug, html)
        write(m['path'] + 'index.html', html)
        add(m['title'])
        p = Keys(); p.feed(html)
        for k in p.keys:
            add(k)
    add('คัดลอกลิงก์เรียบร้อย')
    json.dump(keys, open(os.path.join(SRC, 'i18n', '_keys.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=0)

    write('assets/site.css', css)
    write('assets/site.js', js)
    write('assets/plot3d.js', js3d)
    shutil.copy(os.path.join(SRC, 'vendor', 'qrcode.js'), os.path.join(ROOT, 'assets', 'qrcode.js'))
    thai_pages = {slug: open(os.path.join(ROOT, m['path'], 'index.html'), encoding='utf8').read() for slug, m in PAGES.items()}
    for l in LANGS:
        miss = set()
        for slug, m in PAGES.items():
            out, missing = translate_page(thai_pages[slug], i18n[l], l, slug)
            write(f"{l}/{m['path']}index.html", out)
            miss.update(missing)
        print(f'{l}: {len(PAGES)} static pages, {len(miss)} untranslated strings', *[f'\n     - {k[:70]}' for k in sorted(miss)[:6]])
    for l in LANGS:
        used = i18n[l]
        write(f'i18n/{l}.json', json.dumps(used, ensure_ascii=False, separators=(',', ':')))
        missing = [k for k in keys if k not in i18n[l]]

    import datetime
    today = datetime.date.today().isoformat()
    urls = ''.join(f'  <url><loc>{lang_url(l, m["path"])}</loc><lastmod>{today}</lastmod></url>\n' for l in ['th'] + LANGS for m in PAGES.values())
    write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '</urlset>\n')
    write('robots.txt', f'User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n')
    write('_headers', '/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n/images/*\n  Cache-Control: public, max-age=604800\n/i18n/*\n  Cache-Control: public, max-age=31536000, immutable\n')
    write('404.html', '<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>ไม่พบหน้านี้ · SUKMART</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#fbfaf6;color:#0a1f44;font-family:Sarabun,-apple-system,sans-serif;text-align:center;padding:24px}a{color:#0a1f44;border-bottom:1px solid #c9a961;text-decoration:none}</style></head><body><div><h1 style="font-weight:300">ไม่พบหน้านี้</h1><p><a href="/">กลับไปหน้าที่ดินทั้งหมด · Back to all properties</a></p></div></body></html>\n')
    print('built', len(PAGES), 'pages · ver', ver, '·', len(keys), 'text keys')

if __name__ == '__main__':
    main()
