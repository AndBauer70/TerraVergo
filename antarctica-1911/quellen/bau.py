"""Baut ../index.html aus src/, ton/, schrift/, stimme.json und karte.json."""
import json, base64, re
from pathlib import Path
Q = Path(__file__).resolve().parent
b = lambda p: base64.b64encode(p.read_bytes()).decode()
s = (Q / 'src/seite.html').read_text()
for f in re.findall(r'/\*@@([\w.]+)@@\*/', s): s = s.replace('/*@@' + f + '@@*/', (Q / 'src' / f).read_text())
for m, f in (('FED', 'federant-latin-400'), ('L4', 'libre-franklin-latin-400'), ('L7', 'libre-franklin-latin-700')): s = s.replace(f'@@{m}@@', b(Q / f'schrift/{f}-normal.woff2'))
s = s.replace('"@@KLANG@@"', json.dumps({f.stem: b(f) for f in sorted((Q / 'ton').glob('*.mp3'))})).replace('"@@STIMME@@"', json.dumps(json.loads((Q / 'stimme.json').read_text())))
k = json.loads((Q / 'karte.json').read_text()); s = s.replace('@@LAND@@', k['land']).replace('"@@K1910@@"', k['k1910']).replace('@@ARKTIS@@', k['arktis'])
s = re.sub(r'@@ALT:([\w-]+)@@', lambda m: b(Q / f'schrift/{m[1]}.woff2'), s)
assert '@@' not in s
(Q.parent / 'index.html').write_text(s)
