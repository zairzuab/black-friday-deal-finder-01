"""Capture dated public price evidence; not needed to run the entry."""
import json
import datetime
from html.parser import HTMLParser
import requests

SOURCE = 'https://www.wired.com/story/best-black-friday-deals-11-27-2026/'
class EvidenceParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.hidden = 0
        self.link = None
        self.rows = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag in ('script', 'style'):
            self.hidden += 1
        if tag == 'a':
            self.link = attrs.get('data-offer-url') or attrs.get('href')
    def handle_endtag(self, tag):
        if tag in ('script', 'style'):
            self.hidden = max(0, self.hidden - 1)
        if tag == 'a':
            self.link = None
    def handle_data(self, text):
        if text.strip() and not self.hidden:
            self.rows.append({'text': text.strip(), 'link': self.link})

if __name__ == '__main__':
    response = requests.get(SOURCE, timeout=35)
    response.raise_for_status()
    parser = EvidenceParser()
    parser.feed(response.text)
    evidence = {'source': SOURCE, 'checked': datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'), 'rows': parser.rows}
    with open('research-evidence.json', 'w') as target:
        json.dump(evidence, target, indent=2)
    names = ['XPS 13 (2026)', '27 Plus 4K Monitor (S2725QS)', 'AirPods Pro 3', 'WH-1000XM6', 'Wonder', 'Dome 2', 'Bigger Carry-On', 'Carver Mat', 'Mini Evo', 'Hyken Ergonomic', 'C1 Pro 8K', 'Azul', 'Inspire 3', 'Moccamaster', 'QuietComfort']
    for i, row in enumerate(parser.rows):
        if any(name in row['text'] for name in names) and len(row['text']) < 100:
            print(' | '.join(row['text'] for row in parser.rows[i:i+13]))
    print('Checked at', evidence['checked'])
