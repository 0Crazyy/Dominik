#!/usr/bin/env python3
"""Opaque copies of the link-preview pictures.

WhatsApp (and some other apps) paint a transparent picture on white, so the white icons of the site
(energies, effects, classes, the logo) showed up as a blank square. This writes, for every picture
tools/make-embeds.mjs uses that is not a JPG already, a JPG on the site's dark background to
.embed-cache/<path inside assets/>.jpg. make-embeds copies them to .deploy/embed/ and points og:image at them.

Uso:   python tools/embed-images.py          (só refaz o que mudou)
       python tools/embed-images.py --all    (refaz tudo)
tools/deploy.mjs roda sozinho antes do make-embeds. Precisa de pillow e numpy (pip install pillow numpy).
"""
import json
import os
import subprocess
import sys

import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, ".embed-cache")
SIZE = 512
# A dim red glow in the middle fading to the site's background (--bg in style.css)
CENTER, EDGE = np.array([46, 16, 20]), np.array([11, 11, 12])


def background():
    y, x = np.mgrid[0:SIZE, 0:SIZE]
    d = np.clip(np.hypot(x - SIZE / 2, y - SIZE / 2) / (SIZE * 0.62), 0, 1)[..., None]
    return Image.fromarray((CENTER * (1 - d) + EDGE * d).astype(np.uint8), "RGB")


def flatten(src, out, bg):
    im = Image.open(src).convert("RGBA")
    # Trim the empty border, then fit: icons get some room around them, big art fills more of the square
    box = im.getchannel("A").getbbox()
    if box:
        im = im.crop(box)
    room = 0.9 if max(im.size) >= SIZE else 0.72
    scale = SIZE * room / max(im.size)
    im = im.resize((max(1, round(im.width * scale)), max(1, round(im.height * scale))), Image.LANCZOS)
    canvas = bg.copy()
    canvas.paste(im, ((SIZE - im.width) // 2, (SIZE - im.height) // 2), im)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    canvas.save(out, "JPEG", quality=86, optimize=True, progressive=True)


def main():
    listing = subprocess.run(["node", "tools/make-embeds.mjs", "--list"], cwd=ROOT, capture_output=True, text=True, encoding="utf-8")
    if listing.returncode:
        sys.exit(f"ERRO   make-embeds --list falhou:\n{listing.stderr}")
    pictures = json.loads(listing.stdout)
    bg, made, wanted = background(), 0, set()
    for picture in pictures:
        if picture.lower().endswith(".jpg"):
            continue
        src = os.path.join(ROOT, picture)
        rel = os.path.splitext(picture.removeprefix("assets/"))[0] + ".jpg"
        out = os.path.join(CACHE, rel)
        wanted.add(os.path.normcase(out))
        if "--all" in sys.argv or not os.path.exists(out) or os.path.getmtime(out) < os.path.getmtime(src):
            flatten(src, out, bg)
            made += 1
    # Pictures no page uses anymore
    gone = 0
    for folder, _, files in os.walk(CACHE):
        for name in files:
            path = os.path.join(folder, name)
            if os.path.normcase(path) not in wanted:
                os.remove(path)
                gone += 1
    print(f"{len(wanted)} imagens de embed opacas ({made} refeitas, {gone} apagadas) em .embed-cache")


if __name__ == "__main__":
    main()
