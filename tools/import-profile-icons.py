#!/usr/bin/env python3
"""Importa os ícones de perfil (default e Awakening) de cada frame de CONSTRUCTS.

Origem: <pasta>/<Nome>/<Frame>/Portrait/*_default.png e *_awakened.png
        (frames sem ":" no nome ficam em <pasta>/<Nome>/<Nome>/Portrait/)
Destino: assets/profile/<id do frame>-default.webp e -awakened.webp (256 px), e a mesma cópia em assets-web/profile/.

Ícones de coating: os arquivos rolehead* da pasta glb/image/rolecharacter do Huaxu, baixada à mão (o prefixo
"imgi_NNN_" que alguns baixadores põem é ignorado). Entram as variantes de 5 a 9 dos códigos de COATING_CODES e os
arquivos listados um a um em COATING_FILES (aí a "variante" é o nome do arquivo sem as letras).
Destino: <id do frame>-coating-<variante>.webp, ou <nome>-coating-<variante>.webp quando só o personagem é certo.

Uso: python tools/import-profile-icons.py "<pasta Constructs Files>" [--force]
     python tools/import-profile-icons.py --coatings "<pasta rolecharacter>" [--force]
Só grava o que falta (--force refaz tudo). Depois rode: node tools/make-catalog.mjs. Precisa do Pillow.
"""
import re
import shutil
import sys
from pathlib import Path

from PIL import Image

SITE = Path(__file__).resolve().parent.parent
SIZE = 256

# Internal code of the game's files -> who it is. Each code was checked on 2026-12-06 by finding its default or
# Awakening art among the icons of that frame. A code with only a name is a coating whose frame could not be told.
# A new code is reported and skipped: look at the art before adding it
COATING_CODES = {
    "lifu": "Liv: Eclipse", "luna": "Luna: Laurel", "pulao": "Pulao: Dragontoll", "shenwei_ss": "Kamui: Tenebrion",
    "r3adelaide": "Adelyde: Anabasis", "r3aila": "Ayla: Kaleido", "r3bianka_ss": "Bianca", "r3buouxiong": "Teddy: Spectre",
    "r3cibeizhe": "Ishmael: Parhelion", "r3hanying": "Hanying: Solacetune", "r3helentine": "Helentine: Lacrimosa",
    "r3kalienina": "Karenina", "r3kuluomu": "Chrome: Glory", "r3laiya": "Leia: Fortunaster", "r3lamiya": "Lamia: Lost Lullaby",
    "r3li": "Lee", "r3lilith": "Lilith: Daemonissa", "r3nietiya": "Nirvatia: Dirge", "r3qu": "Qu: Shukra",
    "r3sailinna": "Selena: Capriccio", "r3twentyone": "No.21: Feral", "r3wanshi": "Wanshi: Lucid Dreamer",
    "r3weila": "Vera: Garnet", "r3weiluonika": "Veronica: Aegis", "r3yalisha": "Alisa: Echo", "r4bianka": "Bianca: Stigmata",
    "r4dubian": "Watanabe: Epitaph", "r4kalienina": "Karenina: Scire", "r4li": "Lee: Hyperreal", "r4lifu": "Liv: Empyrea",
    "r4luna": "Luna: Oblivion", "r4luosaita": "Rosetta: Arete", "r4luxiya": "Lucia: Plume", "r4shenwei": "Kamui: Aeternion",
    "r4weila": "Vera: Geiravor", "r5bianka": "Bianca: Crepuscule", "r5kalienina": "Karenina: Effulgence",
    "r5lifu": "Liv: Limpidity", "r5luxiya": "Lucia: Crimson Weave", "r5sailinna": "Selena: Pianissimo",
    "r6luxiya": "Lucia: Pyroath", "r6yongyechao": "Nanami: Startrail", "r7luxiya": "Lucia: Inverse Crown",
}

# Files whose name does not tell who they are (a number, or a code with no frame of its own), identified by the user
# on 2026-12-06 from the art. A new "rolehead<number>" is reported and skipped until someone says who it is
COATING_FILES = {
    "6000205": "Chrome: Arclight", "6000505": "Rosetta: Rigor", "6000705": "Qu: Pavo", "6000804": "Luna: Laurel",
    "6000805": "Luna: Laurel", "6001305": "Selena: Tempest", "6001404": "Chrome: Glory", "6110306": "Lee: Entropy",
    "6210306": "Lucia: Crimson Abyss", "6210307": "Lucia: Crimson Abyss", "6210308": "Lucia: Crimson Abyss",
    "6210404": "Lucia: Plume", "6210405": "Lucia: Plume", "6310205": "Liv: Lux", "6310306": "Liv: Luminance",
    "6410305": "Bianca: Veritas", "6410306": "Bianca: Veritas", "6510306": "Nanami: Pulse", "6510307": "Nanami: Pulse",
    "6610306": "Kamui: Tenebrion", "6710306": "Karenina: Ember", "r3luosaita3": "Rosetta: Rigor",
}


def construct_names():
    source = (SITE / "data/assets-data.js").read_text(encoding="utf-8")
    block = source[source.index("const CONSTRUCTS = {"):]
    return re.findall(r'^\s*"([^"]+)": \[', block[:block.index("\n};")], re.M)


def frame_id(name):
    # The same as charId() in app.js: the folder name in assets/characters
    return re.sub(r"[^a-z0-9-]", "", re.sub(r"\s+", "-", name.replace(":", "", 1).lower()))


def save(source, name):
    out, web = SITE / "assets/profile", SITE / "assets-web/profile"
    out.mkdir(parents=True, exist_ok=True)
    web.mkdir(parents=True, exist_ok=True)
    target = out / f"{name}.webp"
    with Image.open(source) as image:
        small = image.convert("RGBA")
        small.thumbnail((SIZE, SIZE), Image.LANCZOS)
        small.save(target, "WEBP", quality=88, method=6)
    # Already small: the light copy is the same file, as tools/optimize-images.mjs would make it
    shutil.copyfile(target, web / target.name)


def coatings(source, force):
    written, unknown = 0, []
    for path in sorted(source.glob("*.png")):
        icon = re.fullmatch(r"(?:imgi_\d+_)?rolehead(\w+)\.png", path.name)
        if not icon:
            continue
        match = re.fullmatch(r"([a-z0-9]*?[a-z])([5-9])(ss)?", icon[1])
        code = match and match[1] + ("_ss" if match[3] else "")
        if icon[1] in COATING_FILES:
            who, variant = COATING_FILES[icon[1]], re.search(r"\d+$", icon[1])[0]
        elif code in COATING_CODES:
            who, variant = COATING_CODES[code], match[2]
        else:
            if match or icon[1].isdigit():
                unknown.append(path.name)
            continue
        name = f"{frame_id(who)}-coating-{variant}"
        if (SITE / f"assets/profile/{name}.webp").exists() and not force:
            continue
        save(path, name)
        written += 1
    print(f"{written} coating(s) gravado(s) em assets/profile/")
    if unknown:
        print("Sem identificação (veja a arte e acrescente em COATING_CODES ou COATING_FILES):\n  " + "\n  ".join(unknown))


def main():
    args = [a for a in sys.argv[1:] if a not in ("--force", "--coatings")]
    if len(args) != 1 or not Path(args[0]).is_dir():
        sys.exit(__doc__)
    source, force = Path(args[0]), "--force" in sys.argv
    if "--coatings" in sys.argv:
        return coatings(source, force)
    written, missing = 0, []
    for name in construct_names():
        person, frame = name.split(": ", 1) if ": " in name else (name, name)
        for kind in ("default", "awakened"):
            target = f"{frame_id(name)}-{kind}"
            if (SITE / f"assets/profile/{target}.webp").exists() and not force:
                continue
            found = sorted((source / person / frame / "Portrait").glob(f"*_{kind}.png"))
            if len(found) != 1:
                missing.append(f"{name} ({kind}): {len(found)} arquivo(s)")
                continue
            save(found[0], target)
            written += 1
    print(f"{written} ícone(s) gravado(s) em assets/profile/")
    if missing:
        print("Sem ícone:\n  " + "\n  ".join(missing))


if __name__ == "__main__":
    main()
