import concurrent.futures
import json
import requests

capture = json.load(open('research-evidence.json'))
rows = capture['rows']
choices = [
    ('XPS 13 (2026)', 'Dell (8 GB)'),
    ('27 Plus 4K Monitor (S2725QS)', 'Dell'),
    ('AirPods Pro 3', 'Walmart'),
    ('WH-1000XM6', 'Best Buy'),
    ('QuietComfort Headphones (2nd Gen)', 'Bose'),
    ('Qrevo 2 Pro', 'Roborock'),
    ('C1 Pro 8K Wired Mechanical Keyboard', 'Keychron'),
    ('Softside Carry-On', 'Away'),
    ('Carver Mat', 'Aura'),
    ('Instax Mini Evo', 'B&H Photo'),
    ('Azul', 'Amazon'),
    ('Inspire 3', 'Amazon'),
    ('Sync Gold Wireless Wi-Fi Meat Thermometer', 'Typhur'),
    ('Moccamaster KBGT Coffee Machine', 'Walmart'),
    ('Kindle (2024, 11th Gen)', 'Amazon'),
]
def extract(choice):
    product, store = choice
    i = next(i for i, row in enumerate(rows) if row['text'] == product)
    block = rows[i:i+35]
    j = next(j for j, row in enumerate(block) if row['text'] == store and row['link'])
    link = block[j]['link']
    preceding = [r['text'] for r in block[:j] if r['link'] == link and r['text'].startswith('$')]
    result = {'product': product, 'store': store, 'prices': preceding, 'sourceLink': link, 'checked': capture['checked']}
    try:
        response = requests.get(link, timeout=18, allow_redirects=False)
        result['status'] = response.status_code
        result['storeUrl'] = response.headers.get('Location', '')
    except Exception as error:
        result['error'] = str(error)
    return result
with concurrent.futures.ThreadPoolExecutor(max_workers=15) as pool:
    results = list(pool.map(extract, choices))
with open('selected-evidence.json', 'w') as target:
    json.dump(results, target, indent=2)
for result in results:
    print(json.dumps({k:v for k,v in result.items() if k != 'sourceLink'}))
