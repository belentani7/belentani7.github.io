"""Publish the static reading library from a local checkout of lingua-aberta."""
from pathlib import Path
from urllib.parse import urljoin
import re
import sys

root = Path(__file__).resolve().parents[1]
source = Path(sys.argv[1]).resolve()
library = source / 'campus/lectura'
files = {}
for path in sorted(library.rglob('*')):
    if path.suffix not in {'.html', '.css'} or not path.is_file():
        continue
    name = path.relative_to(source / 'campus').as_posix()
    text = path.read_text()
    if name.endswith('.html'):
        for href in re.findall(r'href="([^"]+)"', text):
            destination = urljoin('/' + name, href)
            if destination == '/index.html' or destination.startswith('/itinerarios/'):
                text = text.replace(f'href="{href}"', f'href="https://lingua-aberta.vercel.app/campus{destination}"')
            elif destination.startswith('/cursos/') and destination.endswith('.md'):
                files[destination[1:]] = (source / 'campus' / destination[1:]).read_text()
    files[name] = text
files['LICENSE.txt'] = (source / 'LICENSE').read_text()
assert 'lectura/index.html' in files
for name, text in files.items():
    target = root / 'lingua-aberta' / name
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(text)
manifest = root / 'scripts/build-pages.mjs'
text = manifest.read_text()
text = re.sub(r"^  'lingua-aberta/[^']+',\n", '', text, flags=re.M)
marker = "  'ecosistema.html',\n"
assert text.count(marker) == 1
manifest.write_text(text.replace(marker, marker + ''.join(
    f"  'lingua-aberta/{name}',\n" for name in sorted(files))))
