#!/usr/bin/env bash
set -euo pipefail

if [ ! -d /var/www/html.bak-20261208 ]; then
  cp -a /var/www/html /var/www/html.bak-20261208
fi
if [ ! -f /etc/caddy/Caddyfile.bak-20261208 ]; then
  cp -a /etc/caddy/Caddyfile /etc/caddy/Caddyfile.bak-20261208
fi

rm -rf /var/www/html.new
mkdir -p /var/www/html.new/notes
tar -xzf /tmp/leg15-deploy.tar.gz -C /var/www/html.new

python3 - <<'PY'
import json
import os
import urllib.parse
import urllib.request

with open('/tmp/notes.json', 'r', encoding='utf-8') as f:
    notes = json.load(f)

base = 'https://raw.githubusercontent.com/Leg15Coder/Digital-garden/master/' + urllib.parse.quote('Полные конспекты курсов')
for n in notes:
    url = base + '/' + urllib.parse.quote(n['filename'])
    out = f"/var/www/html.new/notes/{n['slug']}.pdf"
    req = urllib.request.Request(url, headers={'User-Agent': 'leg15-site-deploy'})
    with urllib.request.urlopen(req, timeout=60) as resp, open(out, 'wb') as wf:
        wf.write(resp.read())
    print(f"synced {n['slug']}.pdf ({os.path.getsize(out)} bytes)")
PY

rm -rf /var/www/html
mv /var/www/html.new /var/www/html
rm -f /tmp/leg15-deploy.tar.gz /tmp/notes.json /tmp/remote-install.sh

python3 - <<'PY'
from pathlib import Path
import re

p = Path('/etc/caddy/Caddyfile')
text = p.read_text(encoding='utf-8')
new_block = """leg15.com, www.leg15.com {
\troot * /var/www/html
\tencode gzip zstd
\tfile_server

\thandle_errors {
\t\t@notfound expression {http.error.status_code} == 404
\t\thandle @notfound {
\t\t\trewrite * /404.html
\t\t\tfile_server
\t\t}
\t}
}"""
updated, count = re.subn(
    r'leg15\.com,\s*www\.leg15\.com\s*\{.*?\n\}',
    new_block,
    text,
    count=1,
    flags=re.DOTALL
)
assert count == 1, f'Expected 1 leg15.com block, found {count}'
p.write_text(updated, encoding='utf-8')
print('Caddyfile updated successfully')
PY

caddy validate --config /etc/caddy/Caddyfile
systemctl reload caddy
ls -lh /var/www/html /var/www/html/notes
