#!/usr/bin/env python3
import os
import re
from urllib.request import urlopen, urlretrieve, Request
import ssl
import time

PAGES = {
    'bts': 'https://en.wikipedia.org/wiki/BTS',
    'bt21': 'https://en.wikipedia.org/wiki/BT21',
    'rm': 'https://en.wikipedia.org/wiki/RM_(musician)',
    'jin': 'https://en.wikipedia.org/wiki/Jin_(singer)',
    'suga': 'https://en.wikipedia.org/wiki/Suga',
    'j-hope': 'https://en.wikipedia.org/wiki/J-Hope',
    'jimin': 'https://en.wikipedia.org/wiki/Jimin',
    'v': 'https://en.wikipedia.org/wiki/V_(singer)',
    'jungkook': 'https://en.wikipedia.org/wiki/Jungkook'
}

OUT_DIR = 'public/images'
MEM_DIR = os.path.join(OUT_DIR, 'members')
BTS_DIR = os.path.join(OUT_DIR, 'bts')
BT21_DIR = os.path.join(OUT_DIR, 'bt21')
os.makedirs(MEM_DIR, exist_ok=True)
os.makedirs(BTS_DIR, exist_ok=True)
os.makedirs(BT21_DIR, exist_ok=True)

IMG_RE = re.compile(r'<table[^>]*class="[^"]*infobox[^"]*"[\s\S]*?<img[^>]*src="([^"]+)"', re.IGNORECASE)


def fetch_infobox_image(url):
    try:
        ctx = ssl.create_default_context()
        ctx.check_hostname = False
        ctx.verify_mode = ssl.CERT_NONE
        req = Request(url, headers={'User-Agent': 'Mozilla/5.0 (compatible; Project BTS Bot)'})
        with urlopen(req, context=ctx) as r:
            html = r.read().decode('utf-8', errors='ignore')
    except Exception as e:
        print(f'ERROR: failed to fetch {url}: {e}')
        return None
    m = IMG_RE.search(html)
    if not m:
        return None
    src = m.group(1)
    if src.startswith('//'):
        src = 'https:' + src
    elif src.startswith('/'):
        src = 'https://en.wikipedia.org' + src
    return src


def download(url, dest_dir):
    if not url:
        return False
    fname = os.path.basename(url.split('?')[0])
    dest = os.path.join(dest_dir, fname)
    if os.path.exists(dest):
        print(f'SKIP existing {dest}')
        return dest
    try:
        print(f'Downloading {url} -> {dest}')
        req = Request(url, headers={'User-Agent': 'Mozilla/5.0 (compatible; Project BTS Bot)'})
        ctx = ssl.create_default_context()
        ctx.check_hostname = False
        ctx.verify_mode = ssl.CERT_NONE
        with urlopen(req, context=ctx) as r, open(dest, 'wb') as out:
            out.write(r.read())
        return dest
    except Exception as e:
        print(f'ERROR downloading {url}: {e}')
        return False


if __name__ == '__main__':
    results = {}
    # BTS hero
    bts_img = fetch_infobox_image(PAGES['bts'])
    if bts_img:
        saved = download(bts_img, BTS_DIR)
        results['bts'] = saved

    # BT21 hero / main image
    bt21_img = fetch_infobox_image(PAGES.get('bt21'))
    if bt21_img:
        saved = download(bt21_img, BT21_DIR)
        results['bt21'] = saved

    for key in ['rm','jin','suga','j-hope','jimin','v','jungkook']:
        url = PAGES[key]
        src = fetch_infobox_image(url)
        saved = None
        if src:
            # retry up to 3 times on failure with 1s backoff
            attempts = 0
            while attempts < 3:
                saved = download(src, MEM_DIR)
                if saved:
                    break
                attempts += 1
                print(f'Retrying {key} ({attempts})...')
                time.sleep(1)
        results[key] = saved

    print('\nSummary:')
    for k,v in results.items():
        print(f'{k}: {v}')
