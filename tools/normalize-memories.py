"""Padroniza a arte das memórias (assets/memories/**/Memoria - <nome> 1-4, 2-5, 3-6).

O padrão é o cartão do jogo: proporção 146:205, com a moldura preta dentro do arquivo. Alguns arquivos
(Pavlichenko, Cogito, Bulgakov, Chaos) vieram num quadrado 256x256 com margem transparente em volta do
cartão, e por isso não preenchiam a caixa da página. Este script:
  1. corta a margem transparente, se houver;
  2. se a proporção ainda passa de 3% da padrão, corta o excesso pelo centro.
Arquivos em formato próprio (os hexágonos das Uniframes: o recorte tem transparência dentro) ficam como estão.
Não redimensiona: o que já está no padrão não é tocado. Uso: python tools/normalize-memories.py [--dry]
Depois, rode node tools/optimize-images.mjs para refazer as cópias leves em assets-web/.
"""
import glob, re, sys
import numpy as np
from PIL import Image

RATIO = 146 / 205
dry = "--dry" in sys.argv
changed = 0
for f in sorted(glob.glob("assets/memories/**/Memoria - *", recursive=True)):
    if " WH." in f or not re.search(r" \d-\d\.", f):
        continue
    im = Image.open(f)
    box = (0, 0, *im.size)
    if im.mode == "RGBA":
        ys, xs = np.where(np.array(im)[..., 3] > 128)
        box = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
        if im.size[0] - (box[2] - box[0]) < 4 and im.size[1] - (box[3] - box[1]) < 4:
            box = (0, 0, *im.size)  # no real margin: ignore stray edge pixels
        crop = im.crop(box)
        if (np.array(crop)[..., 3] <= 128).mean() > 0.02:
            continue  # shaped art (hexagon)
        im = crop
    w, h = im.size
    if abs(w / h - RATIO) / RATIO > 0.03:
        if w / h > RATIO:
            nw = round(h * RATIO); x = (w - nw) // 2; im = im.crop((x, 0, x + nw, h))
        else:
            nh = round(w / RATIO); y = (h - nh) // 2; im = im.crop((0, y, w, y + nh))
    if im.size != Image.open(f).size:
        changed += 1
        print(("seria cortado: " if dry else "cortado: ") + f, Image.open(f).size, "->", im.size)
        if not dry:
            im.save(f, **({"lossless": True} if f.endswith(".webp") else {}))
print(f"{changed} arquivo(s)")
