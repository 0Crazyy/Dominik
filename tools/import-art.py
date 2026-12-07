"""Importa artes de personagens para assets/characters/<frame>/art/, em webp e sem a margem vazia.

Uso:
  python tools/import-art.py renders "<pasta Full Render Promo>"
  python tools/import-art.py sprites "<pasta rolestory do Huaxu, baixada à mão>"
  python tools/import-art.py huaxu drafts/huaxu-renders     (capturas do tools/capture-huaxu.mjs, nos frames sem arte oficial)
  python tools/import-art.py um <arquivo> <pasta do frame> <nome>

Renders ficam cortados rente ao personagem; sprites inteiros (o enquadramento é do site).

O nome é "sprite", "render", "render-2" etc., ou "coating-<chave>" (a chave que o tools/make-art.mjs --chaves lista).
Depois, rode: node tools/make-art.mjs  e  node tools/optimize-images.mjs
"""
import os
import re
import sys

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAX_SIDE = 1400
# As capturas do Huaxu guardam mais detalhe, que aparece ao clicar na imagem
MAX_CAPTURE = 2400
# Os renders são cortados rente ao personagem: a sombra do chão é translúcida e não conta (pode sair cortada)
SHADOW = 200
# Parte da altura, de cima para baixo, em que não há sombra
UPPER = 0.72

# Arquivo da pasta Full Render Promo -> pasta do frame (cada arte foi conferida olhando a imagem). As splash arts da
# pasta (personagem sobre um cenário) ficam de fora: não são renders
RENDERS = {
    "Bianca Crepuscule.png": "bianca-crepuscule", "Dante.png": "dante", "Discord Secator.png": "discord-secator",
    "Hanying Solacetune.png": "hanying-solacetune",
    "Jetavia.png": "jetavie-daybreak", "Liv Limpidity.png": "liv-limpidity",
    "Luna Oblivion.png": "luna-oblivion", "Nanami Startrail.png": "nanami-startrail",
    "Pyroath.png": "lucia-pyroath", "Qu Shukra.png": "qu-shukra",
    "Teddy.png": "teddy-decryptor", "Vera  Geiravor.png": "vera-geiravor",
    "Wanshi Lucid Dreamer.png": "wanshi-lucid-dreamer", "Watanabe.png": "watanabe-epitaph", "Yata.png": "yata-fulgor",
    "character (1).png": "selena-pianissimo", "character.png": "vergil",
}


# Sprite de história: pasta do frame -> arquivo da pasta rolestory (sem o prefixo imgi_N_). Um só por frame, no estado
# normal (sem outras expressões, poses ou roupas), de preferência sem o personagem cortado nas laterais. Os códigos
# saem do arquivo de sprites do Huaxu (huaxu.app/na/wiki/cast/static) e do campo "image" de
# api.huaxu.app/servers/na/characters (lidos pelo Firecrawl); cada um foi conferido olhando a imagem. O "Chaos" do
# arquivo de sprites é a aparência antiga da história, não o frame, e ficou de fora. O ponto do rosto de cada sprite,
# que o site usa para enquadrar, fica em FACES no tools/make-art.mjs
SPRITES = {
    "liv-empyrea": "lifunormal04",
    "lee-hyperreal": "v132lnormal01",
    "ayla-kaleido": "v200alnormal01",
    "no21-feral": "v23021normal01",
    "blackrock-shooter": "v270hynormal01",
    "watanabe-epitaph": "v280dbnormal01",
    "luna-oblivion": "v2110lnnormal01",
    "selena-pianissimo": "v3200sainormal01",
    "vergil": "v3500vergilnormal01",
    "dante": "v3500dantenormal01",
    "vera-geiravor": "v3400wlnormal09",
    "bianca-crepuscule": "v3600biankanormal05",
    "discord-secator": "v3700xznormal02",
    "veronica-aegis": "v3800wlnknormal04",
    "liv-limpidity": "v4000lifunormal01",
    "teddy-spectre": "v4100boxnormal01",
    "rosetta-arete": "v4200luosaitanormal01",
    "kamui-aeternion": "v4400shenweinormal01",
    "lucia-inverse-crown": "v4500aefnormal04",
    "helentine-lacrimosa": "v4500hltnormal01",
    "lucia-pyroath": "v2150lxynormal13",
    "leia-fortunaster": "v4600lynormal01",
    "kurumi-tokisaki": "v4800ksnormal01",
    "adelyde-anabasis": "v4700adldnormal01",
    "karenina-effulgence": "v4700klnnnormal01",
    "lucia-lotus": "luxiyanormal01",
    "liv-eclipse": "lifunormal01",
    "lee-palefire": "liangnomal01",
    "kamui-bastion": "shenweinormal01",
    "nanami-storm": "yongyechaonormal01",
    "bianca-zero": "olisuonomal01",
    "karenina-blast": "kalieninanomal01",
    "watanabe-nightblade": "dubiannormal01",
    "liv-lux": "r2lifunormal01",
    "lucia-dawn": "r2luxiyanormal01",
    "ayla-brilliance": "ailanormal01",
    "lee-entropy": "r3liangnormal01",
    "liv-luminance": "r3lifunormal01",
    "kamui-tenebrion": "r3shenweinormal01",
    "karenina-ember": "r3kalieninanormal01",
    "nanami-pulse": "r3yongyechaonormal01",
    "lucia-crimson-abyss": "r3luxiyanormal03",
    "watanabe-astral": "r3dubiannormal01",
    "bianca-veritas": "r3biankanormal01",
    "sophia-silverfang": "r2sufeiyanormal01",
    "chrome-arclight": "r2kuluomunormal01",
    "lucia-plume": "r4luxiyanormal04",
    "vera-rozen": "r2weilanormal01",
    "camu-crocotta": "r2kamunormal01",
    "rosetta-rigor": "luosaitanormal01",
    "qu-pavo": "qunormal02",
    "changyu-qilin": "changyunormal03",
    "luna-laurel": "lunanormal03",
    "2b": "r3twobnormal01",
    "9s": "r3ninesnormal01",
    "a2": "r3atwonormal01",
    "wanshi-hypnos": "wanshinormal01",
    "selena-tempest": "sailinnanormal05",
    "chrome-glory": "r3kuluomunormal02",
    "no21-xxi": "21haonormal01",
    "vera-garnet": "weilasnormal01",
    "roland-flambeau": "luolannormal04",
    "selena-capriccio": "sailinnanormal07",
    "pulao-dragontoll": "pulaonormal04",
    "nanami-starfarer": "qishichaonormal02",
    "haicma-starveil": "hakamanormal04",
    "karenina-scire": "kalieninanomal05",
    "noan-arca": "nuoannormal01",
    "bianca-stigmata": "v130baknormal01",
    "bambinata-vitrum": "v130bbntnormal01",
    "lucia-crimson-weave": "v210aefnormal01",
    "hanying-zitherwoe": "v220hynormal01",
    "noctis-indomitus": "v240nktnormal06",
    "alisa-echo": "v250ylsnormal01",
    "lamia-lost-lullaby": "v260lmynormal01",
    "qu-shukra": "v290qnormal01",
    "teddy-decryptor": "v2100boxnormal01",
    "bridget-ardeo": "v2120bljtnormal01",
    "hanying-solacetune": "v2130hynormal01",
    "wanshi-lucid-dreamer": "v2140wssnormal01",
    "yata-fulgor": "v2160bqnormal01",
    "nanami-startrail": "v2170qsnormal02",
    "ishmael-parhelion": "v3000cbznormal04",
    "lilith-daemonissa": "v3100llsnormal01",
    "jetavie-daybreak": "v3300jtwnormal02",
    "nirvatia-dirge": "v4100nietiyanormal04"
}


def render_box(alpha):
    """Rente ao personagem: o sólido inteiro, mais o que é translúcido (halos, cabelo, efeitos) na parte de cima.
    Embaixo, onde fica a sombra do chão, só o sólido conta"""
    mask = lambda level: alpha.point(lambda a: 255 if a > level else 0)
    solid = mask(SHADOW).getbbox()
    top = mask(8).getbbox()[1]
    upper = mask(8).crop((0, 0, alpha.width, top + int((solid[3] - top) * UPPER))).getbbox()
    return (min(solid[0], upper[0]), top, max(solid[2], upper[2]), solid[3])


def centred_box(alpha):
    """Captura do Huaxu: a câmera é centrada no personagem, então o corte é igual dos dois lados do meio da tela"""
    box = alpha.point(lambda a: 255 if a > 8 else 0).getbbox()
    middle = alpha.width // 2
    half = max(middle - box[0], box[2] - middle)
    return (middle - half, box[1], middle + half, box[3])


def save(source, frame, name, render=False):
    folder = os.path.join(ROOT, "assets", "characters", frame)
    if not os.path.isdir(folder):
        sys.exit(f"ERRO  não existe a pasta do frame: {folder}")
    image = Image.open(source).convert("RGBA")
    # Quase invisível conta como vazio: algumas artes têm um véu de alfa 1 ou 2 em volta
    alpha = image.getchannel("A")
    box = centred_box(alpha) if render == "huaxu" else render_box(alpha) if render else alpha.point(lambda a: 255 if a > 8 else 0).getbbox()
    image = image.crop(box)
    limit = MAX_CAPTURE if render == "huaxu" else MAX_SIDE
    image.thumbnail((limit, limit), Image.LANCZOS)
    os.makedirs(os.path.join(folder, "art"), exist_ok=True)
    out = os.path.join(folder, "art", name + ".webp")
    image.save(out, "WEBP", quality=90, method=6)
    print(f"{os.path.relpath(out, ROOT)}  {image.width}x{image.height}  {os.path.getsize(out) // 1024} KB")


def main(args):
    if len(args) == 2 and args[0] == "renders":
        missing = [f for f in RENDERS if not os.path.isfile(os.path.join(args[1], f))]
        for file, frame in RENDERS.items():
            if file not in missing:
                save(os.path.join(args[1], file), frame, "render", True)
        for file in missing:
            print("AVISO  não achei", file)
    elif len(args) == 2 and args[0] == "sprites":
        files = {re.sub(r"^imgi_\d+_", "", f).rsplit(".", 1)[0].lower(): os.path.join(args[1], f) for f in os.listdir(args[1])}
        for frame, code in SPRITES.items():
            if code in files:
                save(files[code], frame, "sprite")
            else:
                print("AVISO  não achei", code)
    elif len(args) == 2 and args[0] == "huaxu":
        for file in sorted(os.listdir(args[1])):
            frame, kind = os.path.splitext(file)
            if kind.lower() == ".png" and frame not in RENDERS.values():
                save(os.path.join(args[1], file), frame, "render", "huaxu")
    elif len(args) == 4 and args[0] == "um":
        save(*args[1:])
    else:
        sys.exit(__doc__)


main(sys.argv[1:])
