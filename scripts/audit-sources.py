"""Rebuild the quotation audit from the project root with Python 3, Node and curl."""
import concurrent.futures
import json
import re
import subprocess
import unicodedata
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

# The signature ties an audit result to the precise text and source, including edits.
node = """
import { entries } from './src/catalog.ts';
import { studies, witnesses } from './src/studies.ts';
import { signature } from './src/lib/signature.ts';
const items = [...entries, ...studies.flatMap(s => witnesses(s).map(w => w.source))];
console.log(JSON.stringify(items.filter(x=>x.quote).map(x=>[signature(x),x.url.split('#')[0],x.quote])));
"""
items = json.loads(subprocess.check_output(
    ['node', '--import', './tests/ts-loader.mjs', '--input-type=module', '-e', node]
))


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
        self.skip = False

    def handle_starttag(self, tag, attrs):
        if tag in ('script', 'style'):
            self.skip = True

    def handle_endtag(self, tag):
        if tag in ('script', 'style'):
            self.skip = False

    def handle_data(self, data):
        if not self.skip:
            self.parts.append(data)


def normalize(text):
    return re.sub('[^a-z0-9]', '', unicodedata.normalize('NFKD', text.lower()))


def check(url):
    try:
        body = subprocess.check_output([
            'curl', '-fsSL', '-A', 'Theochron/1.0 (+https://www.theochron.com/about/)', '--proto', '=https', '--max-time', '20',
            '--max-filesize', '8000000', url
        ])
        page = Page()
        page.feed(body.decode(errors='ignore'))
        text = normalize(' '.join(page.parts))
    except (subprocess.CalledProcessError, ValueError):
        text = ''
    return {key: ('unavailable' if len(text) < 250 else
                  'matched' if normalize(quote) in text else 'review')
            for key, quote in groups[url]}


groups = {}
for key, url, quote in items:
    assert urlsplit(url).scheme == 'https'
    groups.setdefault(url, []).append((key, quote))
results = {}
with concurrent.futures.ThreadPoolExecutor(6) as pool:
    for result in pool.map(check, groups):
        results.update(result)
if 'matched' not in results.values():
    raise RuntimeError("No successful matches. Check connectivity before replacing the audit.")
Path('src/lib/sourceAudit.json').write_text(json.dumps(results, sort_keys=True, indent=2) + '\n')
