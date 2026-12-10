"""Importa artes de personagens para assets/characters/<frame>/art/, em webp e sem a margem vazia.

Uso:
  python tools/import-art.py sprites "<pasta rolestory do Huaxu, baixada à mão>"
  python tools/import-art.py huaxu drafts/huaxu-renders     (capturas do tools/capture-huaxu.mjs: os renders)
  python tools/import-art.py formas drafts/huaxu-formas    (capture-huaxu --formas: o render-2)
  python tools/import-art.py modified drafts/huaxu-modified   (versão Generic - Modified; "basic" para a Generic)
  python tools/import-art.py coatings drafts/huaxu-coatings   (tools/capture-versoes.mjs: <frame>__<chave>.png)
  python tools/import-art.py um <arquivo> <pasta do frame> <nome>

Renders ficam cortados rente ao personagem; sprites inteiros (o enquadramento é do site). Arquivos de comparação
(<frame>--<animação>.png) são ignorados.

O arquivo sai como <frame>-<nome>.webp. O nome é "sprite", "render" (a versão Final), "render-basic", "render-modified", "render-2" em diante (formas e skins), ou "coating-<chave>" (a chave que o tools/make-art.mjs --chaves lista).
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
# Capturas em que o personagem não está no meio da tela: cortadas rente, e o enquadramento vem de POINTS no make-art
OFF_CENTRE = {"lucia-pyroath", "luna-oblivion", "nanami-starfarer"}
# Capturas com uma peça solta abaixo dos pés: chave pelo frame ou por <frame>-<arte>
LOOSE_BELOW = {"lucia-pyroath", "luna-laurel-coating-street-rebellion", "luna-laurel-coating-wispthorn"}
# Formas de outro feitio (asas, mecha, cavalo): cortadas rente e mostradas inteiras, sem entrada em POINTS no make-art
WIDE_FORMS = {"dante", "vergil", "rosetta-arete", "nanami-starfarer", "alisa-echo"}
# Frames em que a forma de --formas é a que o site mostra primeiro: ela vira o "render" e a captura normal o "render-2"
# (a Lamia abre com as pernas humanas, e a cauda é a outra forma)
FORM_FIRST = {"lamia-lost-lullaby"}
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


def tight_box(alpha, frame, name):
    """Rente ao que se vê. Em LOOSE_BELOW, para na primeira linha vazia: o que está abaixo dela é a peça solta"""
    solid = alpha.point(lambda a: 255 if a > 8 else 0)
    box = solid.getbbox()
    if frame in LOOSE_BELOW or f"{frame}-{name}" in LOOSE_BELOW:
        end = next((y for y in range(box[1], box[3]) if not solid.crop((0, y, solid.width, y + 1)).getbbox()), box[3])
        box = solid.crop((0, 0, solid.width, end)).getbbox()
    return box


def centred_box(alpha):
    """Captura do Huaxu: a câmera é centrada no personagem, então o corte é igual dos dois lados do meio da tela"""
    box = alpha.point(lambda a: 255 if a > 8 else 0).getbbox()
    middle = alpha.width // 2
    half = max(middle - box[0], box[2] - middle)
    return (middle - half, box[1], middle + half, box[3])


def save(source, frame, name, capture=False, tight=None):
    folder = os.path.join(ROOT, "assets", "characters", frame)
    if not os.path.isdir(folder):
        sys.exit(f"ERRO  não existe a pasta do frame: {folder}")
    image = Image.open(source).convert("RGBA")
    # Quase invisível conta como vazio: algumas artes têm um véu de alfa 1 ou 2 em volta
    alpha = image.getchannel("A")
    if tight is None:
        tight = not capture or frame in OFF_CENTRE or f"{frame}-{name}" in LOOSE_BELOW
    box = tight_box(alpha, frame, name) if tight else centred_box(alpha)
    image = image.crop(box)
    limit = MAX_CAPTURE if capture else MAX_SIDE
    image.thumbnail((limit, limit), Image.LANCZOS)
    os.makedirs(os.path.join(folder, "art"), exist_ok=True)
    out = os.path.join(folder, "art", f"{frame}-{name}.webp")
    image.save(out, "WEBP", quality=90, method=6)
    print(f"{os.path.relpath(out, ROOT)}  {image.width}x{image.height}  {os.path.getsize(out) // 1024} KB")


def main(args):
    if len(args) == 2 and args[0] == "sprites":
        files = {re.sub(r"^imgi_\d+_", "", f).rsplit(".", 1)[0].lower(): os.path.join(args[1], f) for f in os.listdir(args[1])}
        for frame, code in SPRITES.items():
            if code in files:
                save(files[code], frame, "sprite")
            else:
                print("AVISO  não achei", code)
    elif len(args) == 2 and args[0] == "huaxu":
        for file in sorted(os.listdir(args[1])):
            frame, kind = os.path.splitext(file)
            if kind.lower() == ".png" and "--" not in frame:
                save(os.path.join(args[1], file), frame, "render-2" if frame in FORM_FIRST else "render", True)
    elif len(args) == 2 and args[0] == "formas":
        for file in sorted(os.listdir(args[1])):
            frame, kind = os.path.splitext(file)
            if kind.lower() == ".png" and "--" not in frame:
                save(os.path.join(args[1], file), frame, "render" if frame in FORM_FIRST else "render-2", True, frame in WIDE_FORMS)
    elif len(args) == 2 and args[0] in ("basic", "modified"):
        for file in sorted(os.listdir(args[1])):
            frame, kind = os.path.splitext(file)
            if kind.lower() == ".png" and "--" not in frame:
                save(os.path.join(args[1], file), frame, "render-" + args[0], True)
    elif len(args) == 2 and args[0] == "coatings":
        for file in sorted(os.listdir(args[1])):
            stem, kind = os.path.splitext(file)
            if kind.lower() == ".png" and "__" in stem:
                frame, key = stem.split("__", 1)
                save(os.path.join(args[1], file), frame, "coating-" + key, True)
    elif len(args) == 4 and args[0] == "um":
        save(*args[1:])
    else:
        sys.exit(__doc__)


main(sys.argv[1:])
