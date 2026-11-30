#!/usr/bin/env python3
"""Black copies of the white icons, for the link previews on WhatsApp.

WhatsApp paints a transparent preview picture on white, so the white icons of the site (energies, effects, classes,
weapon resonances, mode icons) came out as a blank square. This asks tools/make-embeds.mjs for every preview picture
and, for each one whose visible part is all white, writes a black copy (same size and transparency) to
assets/whatsapp/<same path inside assets/>. Copies no preview uses anymore are deleted.
make-embeds points the og:image of these pages at /embed/<path>, and functions/embed/[[path]].js answers WhatsApp with the
black copy and every other app (Discord...) with the original.

Uso:   python tools/whatsapp-icons.py
tools/deploy.mjs roda sozinho antes do make-embeds. Faça commit das cópias novas em assets/whatsapp/. Precisa de pillow e numpy.
"""
import json
import os
import subprocess
import sys

import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets", "whatsapp")


def white_icon(im):
    """True when every pixel that shows is (nearly) white: a silhouette that disappears on white."""
    px = np.asarray(im).astype(float)
    shown = px[..., 3] > 32
    if not shown.any() or shown.all():
        return False
    rgb = px[..., :3][shown]
    return rgb.min() >= 235


def main():
    listing = subprocess.run(["node", "tools/make-embeds.mjs", "--list"], cwd=ROOT, capture_output=True, text=True, encoding="utf-8")
    if listing.returncode:
        sys.exit(f"ERRO   make-embeds --list falhou:\n{listing.stderr}")
    wanted, made = set(), 0
    for picture in json.loads(listing.stdout):
        if not picture.startswith("assets/") or not picture.lower().endswith(".png"):
            continue
        src = os.path.join(ROOT, picture)
        im = Image.open(src).convert("RGBA")
        if not white_icon(im):
            continue
        out = os.path.join(OUT, picture.removeprefix("assets/"))
        wanted.add(os.path.normcase(out))
        if os.path.exists(out) and os.path.getmtime(out) >= os.path.getmtime(src):
            continue
        black = Image.new("RGBA", im.size, (0, 0, 0, 255))
        black.putalpha(im.getchannel("A"))
        os.makedirs(os.path.dirname(out), exist_ok=True)
        black.save(out, optimize=True)
        made += 1
    gone = 0
    for folder, _, files in os.walk(OUT, topdown=False):
        for name in files:
            path = os.path.join(folder, name)
            if os.path.normcase(path) not in wanted:
                os.remove(path)
                gone += 1
        if folder != OUT and not os.listdir(folder):
            os.rmdir(folder)
    print(f"{len(wanted)} ícones pretos para o WhatsApp em assets/whatsapp/ ({made} novos, {gone} apagados)")


if __name__ == "__main__":
    main()
