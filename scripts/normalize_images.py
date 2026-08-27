#!/usr/bin/env python3
import os
import shutil

BASE = 'public/images'
MEM_DIR = os.path.join(BASE, 'members')
BTS_DIR = os.path.join(BASE, 'bts')

mappings = {
    'rm': ['RM_at', 'RM_at_', 'RM_'],
    'jin': ['BTS_Jin', 'BTS_Jin_', 'Jin_at', 'Jin_'],
    'suga': ['Suga_for', 'Suga_'],
    'j-hope': ['J-Hope', 'J-Hope_', 'J-Hope_at', 'J-Hope'],
    'jimin': ['Jimin_on', 'Jimin_'],
    'v': ['V_2025', 'BTS%27s_V', "BTS's_V", 'V_'],
    'jung-kook': ['Jung_Kook', 'Jung_Kook_of', 'Jung_Kook_'],
}

# helper to find file containing any substring
def find_file_with_substrings(dirpath, substrings):
    for fname in os.listdir(dirpath):
        for s in substrings:
            if s in fname:
                return os.path.join(dirpath, fname)
    return None

os.makedirs(MEM_DIR, exist_ok=True)
os.makedirs(BTS_DIR, exist_ok=True)

results = {}

for key, subs in mappings.items():
    src = find_file_with_substrings(MEM_DIR, subs)
    if src:
        ext = os.path.splitext(src)[1]
        dest = os.path.join(MEM_DIR, f"{key}-infobox{ext}")
        if not os.path.exists(dest):
            shutil.copy2(src, dest)
        results[key] = dest
    else:
        results[key] = None

# bts hero
bts_src = None
for fname in os.listdir(BTS_DIR):
    if 'BTS_during' in fname or 'bts-hero' in fname or 'bts_during' in fname.lower():
        bts_src = os.path.join(BTS_DIR, fname)
        break
if bts_src:
    bext = os.path.splitext(bts_src)[1]
    bdest = os.path.join(BTS_DIR, f'bts-hero-infobox{bext}')
    if not os.path.exists(bdest):
        shutil.copy2(bts_src, bdest)
    results['bts-hero'] = bdest
else:
    results['bts-hero'] = None

print('Normalize results:')
for k,v in results.items():
    print(k, '->', v)
