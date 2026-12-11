"""Convert WooCommerce API dumps into src/data/*.json and list images to download."""
import json, glob, re, html, sys, os
SRC, OUT = sys.argv[1], sys.argv[2]
# Adresse du site WooCommerce d'où viennent les exports (3e argument facultatif)
SITE = (sys.argv[3] if len(sys.argv) > 3 else 'https://labopeptide.com').rstrip('/')
imgs = {}
def local(url):
    if not url: return ''
    name = url.split('/wp-content/uploads/')[-1].replace('/', '_')
    imgs[url] = name
    return '/images/' + name
def clean(h):
    h = re.sub(r'<script.*?</script>|<style.*?</style>', '', h or '', flags=re.S)
    h = re.sub(r'\s(class|id|style|data-[\w-]+)="[^"]*"', '', h)
    h = re.sub(r'<div[^>]*>|</div>', '', h)
    h = re.sub(r'<p>\s*</p>', '', h)
    h = re.sub(r'src="(' + re.escape(SITE) + r'/wp-content/uploads/[^"]+)"', lambda m: 'src="%s"' % local(m.group(1)), h)
    h = re.sub(r'\ssrcset="[^"]*"|\ssizes="[^"]*"', '', h)
    h = h.replace(SITE, '')
    return h.strip()
money = lambda s: int(s) / 100 if s not in (None, '') else 0
var = {}
for f in glob.glob(f'{SRC}/var/*.json'):
    v = json.load(open(f)); var[v['id']] = v
prods = []
for p in json.load(open(f'{SRC}/products1.json')):
    pr = p['prices']
    variations = []
    for v in p['variations']:
        d = var.get(v['id'])
        if not d: continue
        variations.append({'id': v['id'], 'attrs': {a['name']: a['value'] for a in v['attributes']},
                           'price': money(d['prices']['price']), 'regular': money(d['prices']['regular_price']),
                           'inStock': d['is_in_stock']})
    rng = pr.get('price_range') or {}
    prods.append({
        'id': p['id'], 'slug': p['slug'], 'name': html.unescape(p['name']), 'type': p['type'],
        'sku': p['sku'], 'short': clean(p['short_description']), 'description': clean(p['description']),
        'categories': [{'name': html.unescape(c['name']), 'slug': c['slug']} for c in p['categories']],
        'tags': [html.unescape(t['name']) for t in p.get('tags', [])],
        'rating': float(p['average_rating'] or 0), 'reviews': p['review_count'],
        'images': [local(i['src']) for i in p['images']],
        'price': money(pr['price']), 'regular': money(pr['regular_price']),
        'min': money(rng.get('min_amount')) if rng else None, 'max': money(rng.get('max_amount')) if rng else None,
        'onSale': p['on_sale'], 'inStock': p['is_in_stock'],
        'attributes': [{'name': a['name'], 'options': [t['name'] for t in a['terms']]} for a in p['attributes'] if a['has_variations']],
        'variations': variations,
    })
cats = [{'name': html.unescape(c['name']), 'slug': c['slug'], 'count': c['count']} for c in json.load(open(f'{SRC}/cats.json'))]
os.makedirs(OUT, exist_ok=True)
json.dump(prods, open(f'{OUT}/products.json', 'w'), ensure_ascii=False)
json.dump(cats, open(f'{OUT}/categories.json', 'w'), ensure_ascii=False)
# extra site images
extra = ['2026/05/Logo-removebg-preview-e1762657002149.png', '2026/05/37-2.png',
 '2021/09/Gemini_Generated_Image_1f59v81f59v81f59-e1762814278782.png', '2026/05/Brand-1.png', '2026/05/8.png',
 '2026/05/product-12-2.png', '2026/05/product-12-3.png', '2026/05/broduct-12-B-2.png', '2026/05/brand-3-1.png', '2026/05/24.png',
 '2026/05/cropped-Logo-removebg-preview-e1762657002149-192x192.png']
extra += ['2026/06/' + x for x in ['tr30-566x800.png','rt15-619x800.png','cgl15-542x800.jpeg','bpc-157-542x800.jpeg','RT60-542x800.jpeg','RT30-542x800.jpeg','sk10-542x800.png','TR60-542x800.jpeg','TR30-542x800.jpeg','tsm10-542x800.png','nj500-1-542x800.png']]
for e in extra: local(SITE + '/wp-content/uploads/' + e)
with open(f'{SRC}/imglist.txt', 'w') as fh:
    for u, n in imgs.items(): fh.write(f'{u} {n}\n')
print(len(prods), 'products', len(imgs), 'images')
