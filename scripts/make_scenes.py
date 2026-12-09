#!/usr/bin/env python3
"""Turn a script file into <project>/vo/scenes.json (the file the pipeline reads) and a tidy <project>/script.md.

usage: python3 scripts/make_scenes.py <project-dir>

<project>/script.src.py  defines
    TITLE = "..."
    SCENES = [
        ("hook", "One Dream", "Gary the toaster has one dream. And it is not toast."),   # (name, scene title, narration)
        ...
    ]
    SUB = [("Schrödinger", "Shroedinger")]   # optional: respellings for the TTS only (captions keep the original spelling)
"""
import ast, json, os, re, sys

proj = os.path.abspath(sys.argv[1])
src_py = os.path.join(proj, 'script.src.py')
title, scenes, sub = os.path.basename(proj), [], []
if os.path.exists(src_py):
    tree = ast.parse(open(src_py, encoding='utf-8').read())
    vals = {}
    for node in tree.body:  # only literal assignments, nothing is executed
        if isinstance(node, ast.Assign) and len(node.targets) == 1 and isinstance(node.targets[0], ast.Name):
            vals[node.targets[0].id] = ast.literal_eval(node.value)
    title = vals.get('TITLE', title); scenes = [tuple(s) for s in vals['SCENES']]; sub = [tuple(s) for s in vals.get('SUB', [])]
else:
    sys.exit(f'no {src_py}: create it (see examples/*/script.src.py)')

def spoken(t):
    for a, b in sub: t = t.replace(a, b)
    return t

out, doc, tot = [], [f'# {title}\n'], 0
for i, (name, stitle, text) in enumerate(scenes):
    sid = f'{i + 1:02d}'; n = len(text.split()); tot += n
    out.append({'id': sid, 'name': name, 'title': stitle, 'text': text, 'tts': spoken(text)})
    doc.append(f'\n## {sid}. {stitle}  ({n} words)\n\n{text}\n')
doc.append(f'\n---\nTotal: {tot} words\n')
os.makedirs(os.path.join(proj, 'vo'), exist_ok=True)
json.dump(out, open(os.path.join(proj, 'vo', 'scenes.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
md = os.path.join(proj, 'script.md')
if os.path.exists(md):
    print(f'{len(out)} scenes, {tot} words -> {proj}/vo/scenes.json (kept existing script.md)')
else:
    open(md, 'w', encoding='utf-8').write(''.join(doc)); print(f'{len(out)} scenes, {tot} words -> {proj}/vo/scenes.json + script.md')
