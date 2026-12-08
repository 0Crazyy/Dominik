#!/usr/bin/env node
// Escreve data/art-data.js com as artes que existem de cada frame: a caixa de artes da página do construct e os
// coatings da aba Summary mostram o que estiver na lista.
//   assets/characters/<frame>/art/sprite*.webp     aba "Sprite"
//   assets/characters/<frame>/art/render*.webp     aba "Render", nesta ordem: render-basic, render-modified (a que abre),
//                                                  render (Final), render-2 em diante (formas e skins)
//   assets/characters/<frame>/art/coating-<chave>.webp   aba "Coatings" e a Summary
//   assets/profile/<frame>-*.webp                  aba "Portrait" (sem o -awakened, que é a mesma arte do retrato)
// A chave de um coating é o nome dele em minúsculas com hífens ("End Messenger" -> end-messenger); sem nome na wiki,
// é a data do patch no Global e a posição na lista (2026-09-24-1).
// Uso: node tools/make-art.mjs            (o deploy roda)
//      node tools/make-art.mjs --chaves   lista as chaves dos coatings que ainda não têm imagem
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = file => readFileSync(join(ROOT, file), "utf8");
const list = dir => existsSync(join(ROOT, dir)) ? readdirSync(join(ROOT, dir)).filter(f => /\.(webp|png)$/i.test(f)).sort() : [];
const CONSTRUCTS = new Function(read("data/assets-data.js") + ";return CONSTRUCTS")();
// The same rules as app.js, taken from it so they can't drift
const app = read("app.js");
const line = start => app.split("\n").find(l => l.startsWith(start));
const { charId, coatingKey } = new Function(`${line("const slug = ")}\n${line("const linkId = ")}\n${line("const charId = ")}\n${line("const coatingKey = ")}\nreturn { charId, coatingKey };`)();

// Framing: every sprite and every render is shown with the same zoom and position, from three points read by eye on each
// picture, in percent of it. A new picture needs its line (the run warns); without one it is only cut to fit.
//   sprite: [middle of the torso from the left, height of the eyes, height of the waist]
//   render: [middle of the torso from the left, top of the head, soles of the feet]
// Renders are Huaxu captures (tools/capture-huaxu.mjs), which come in centred and trimmed: [50, 0, 100], no line needed.
// Only the ones where the character is off the middle of the picture have one (OFF_CENTRE in tools/import-art.py).
// "<frame>#2" is render-2 ("<frame>#modified" is render-modified); null shows it whole, for forms of another shape (WIDE_FORMS in tools/import-art.py)
const POINTS = {
  sprite: {
    "2b": [55, 22, 69], "9s": [50, 21, 69], "a2": [44, 21, 75], "adelyde-anabasis": [59, 21, 72],
    "alisa-echo": [36, 29, 76], "ayla-brilliance": [45, 26, 78], "ayla-kaleido": [49, 33, 80], "bambinata-vitrum": [49, 28, 82],
    "bianca-crepuscule": [50, 30, 77], "bianca-stigmata": [44, 24, 76], "bianca-veritas": [45, 24, 71], "bianca-zero": [36, 30, 76],
    "blackrock-shooter": [37, 28, 82], "bridget-ardeo": [59, 25, 75], "camu-crocotta": [40, 22, 71], "changyu-qilin": [58, 25, 75],
    "chrome-arclight": [49, 24, 77], "chrome-glory": [50, 22, 75], "dante": [52, 20, 71], "discord-secator": [54, 28, 76],
    "haicma-starveil": [43, 30, 75], "hanying-solacetune": [39, 21, 75], "hanying-zitherwoe": [42, 26, 77], "helentine-lacrimosa": [49, 24, 77],
    "ishmael-parhelion": [45, 31, 75], "jetavie-daybreak": [51, 27, 75], "kamui-aeternion": [48, 25, 75], "kamui-bastion": [53, 22, 75],
    "kamui-tenebrion": [46, 22, 77], "karenina-blast": [51, 31, 77], "karenina-effulgence": [58, 31, 80], "karenina-ember": [44, 23, 72],
    "karenina-scire": [41, 35, 72], "kurumi-tokisaki": [39, 28, 77], "lamia-lost-lullaby": [38, 33, 77], "lee-entropy": [54, 22, 74],
    "lee-hyperreal": [48, 22, 75], "lee-palefire": [54, 22, 75], "leia-fortunaster": [59, 31, 75], "lilith-daemonissa": [49, 34, 77],
    "liv-eclipse": [55, 33, 78], "liv-empyrea": [54, 31, 80], "liv-limpidity": [38, 36, 82], "liv-luminance": [36, 35, 78],
    "liv-lux": [50, 35, 77], "lucia-crimson-abyss": [49, 30, 80], "lucia-crimson-weave": [51, 32, 79], "lucia-dawn": [49, 32, 74],
    "lucia-inverse-crown": [31, 33, 80], "lucia-lotus": [61, 22, 76], "lucia-plume": [48, 25, 75], "lucia-pyroath": [44, 26, 80],
    "luna-laurel": [50, 29, 81], "luna-oblivion": [44, 30, 80], "nanami-pulse": [39, 21, 72], "nanami-starfarer": [38, 26, 77],
    "nanami-startrail": [48, 30, 77], "nanami-storm": [43, 21, 75], "nirvatia-dirge": [48, 23, 76], "no21-feral": [47, 32, 78],
    "no21-xxi": [49, 28, 75], "noan-arca": [52, 25, 73], "noctis-indomitus": [48, 22, 78], "pulao-dragontoll": [52, 29, 75],
    "qu-pavo": [55, 31, 78], "qu-shukra": [50, 20, 70], "roland-flambeau": [43, 21, 77], "rosetta-arete": [53, 28, 74],
    "rosetta-rigor": [27, 29, 75], "selena-capriccio": [50, 25, 73], "selena-pianissimo": [61, 24, 75], "selena-tempest": [51, 24, 73],
    "sophia-silverfang": [43, 34, 75], "teddy-decryptor": [49, 24, 74], "teddy-spectre": [56, 24, 74], "vera-garnet": [40, 22, 75],
    "vera-geiravor": [66, 29, 81], "vera-rozen": [49, 25, 77], "vergil": [55, 21, 71], "veronica-aegis": [47, 31, 70],
    "wanshi-hypnos": [48, 22, 73], "wanshi-lucid-dreamer": [50, 22, 73], "watanabe-astral": [53, 22, 73], "watanabe-epitaph": [43, 20, 73],
    "watanabe-nightblade": [41, 23, 75], "yata-fulgor": [58, 24, 75]
  },
  render: {
    "lucia-pyroath": [57, 0, 100], "luna-oblivion": [41, 3, 100], "nanami-starfarer": [47, 0, 100],
    "alisa-echo#2": null, "dante#2": null, "nanami-starfarer#2": null, "rosetta-arete#2": null, "vergil#2": null
  }
};
// The part of the picture each frame shows, in its pixels: { width, height, left, top }
const FRAMES = {
  // A square with the eyes at 24% and the waist at 74%. Where the picture ends above the bottom of that square, the square
  // moves up (same zoom), so no cut edge floats in the box
  sprite: ([x, eyes, waist], w, h) => {
    const side = (waist - eyes) / 100 * h / .5;
    // Sideways: a picture wider than the square covers it from side to side, even if the torso leaves the middle; a
    // narrower one goes in the middle, so no side is left emptier than the other
    const left = w >= side ? Math.max(0, Math.min(x / 100 * w - side / 2, w - side)) : (w - side) / 2;
    return { width: side, height: side, left, top: Math.min(eyes / 100 * h - .24 * side, h - side) };
  },
  // Upright (3:4), head to feet over 90% of the height; weapons and effects past the sides are cut
  render: ([x, head, feet], w, h) => {
    const height = (feet - head) / 100 * h / .9, width = height * .75;
    return { width, height, left: x / 100 * w - width / 2, top: head / 100 * h - .05 * height };
  }
};
// Width and height of a webp, from its header
const size = file => {
  const b = readFileSync(join(ROOT, file)), kind = b.toString("latin1", 12, 16);
  if (kind === "VP8X") return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (kind === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  const bits = b.readUInt32LE(21);
  return [1 + (bits & 0x3fff), 1 + (bits >>> 14 & 0x3fff)];
};
// Where the picture goes inside its frame: [width, left, top], in percent of the frame
const placement = (kind, id, file) => {
  const suffix = file.match(/-(\w+)\.\w+$/)?.[1];
  const key = suffix && file.includes(`/${kind}-`) ? `${id}#${suffix}` : id;
  if (POINTS[kind][key] === null) return null;
  const point = POINTS[kind][key] || (kind === "render" && [50, 0, 100]);
  if (!point) {
    console.log(`AVISO  sem os pontos de enquadramento em POINTS.${kind}: ${file}`);
    return null;
  }
  const [w, h] = size(file), f = FRAMES[kind](point, w, h), pct = n => Math.round(n * 1000) / 10;
  return [pct(w / f.width), pct(-f.left / f.width), pct(-f.top / f.height)];
};

const renderOrder = file => {
  const suffix = file.match(/\/render(?:-(\w+))?\.\w+$/)?.[1];
  return suffix === "basic" ? -2 : suffix === "modified" ? -1 : Number(suffix || 1);
};
const profile = list("assets/profile");
const art = {}, frames = {};
for (const name of Object.keys(CONSTRUCTS)) {
  const id = charId(name), dir = `assets/characters/${id}/art`, files = list(dir);
  // By name without the extension, so "render" comes before "render-2"
  const stem = f => f.replace(/\.\w+$/, "");
  const pick = re => files.filter(f => re.test(f)).sort((a, b) => stem(a).localeCompare(stem(b), "en", { numeric: true })).map(f => `${dir}/${f}`);
  const coating = Object.fromEntries(files.filter(f => f.startsWith("coating-")).map(f => [f.slice(8).replace(/\.\w+$/, ""), `${dir}/${f}`]));
  const entry = {
    sprite: pick(/^sprite/),
    // Basic, Modified, then the Final ("render") and the other forms by number
    render: pick(/^render/).sort((a, b) => renderOrder(a) - renderOrder(b)),
    portrait: profile.filter(f => f.startsWith(`${id}-`) && /^(default|coating-\w+)\.\w+$/.test(f.slice(id.length + 1)))
      .sort((a, b) => /coating/.test(a) - /coating/.test(b) || a.localeCompare(b, "en", { numeric: true }))
      .map(f => `assets/profile/${f}`),
    coating
  };
  const crop = Object.fromEntries(["sprite", "render"].flatMap(kind => {
    const at = entry[kind].map(file => placement(kind, id, file));
    return at.some(Boolean) ? [[kind, at]] : [];
  }));
  frames[name] = entry;
  const kept = Object.fromEntries(Object.entries(entry).filter(([, v]) => Object.keys(v).length));
  if (Object.keys(crop).length) kept.crop = crop;
  if (Object.keys(kept).length) art[name] = kept;
}

writeFileSync(join(ROOT, "data/art-data.js"), `// Gerado por tools/make-art.mjs a partir das pastas de assets; não edite à mão.
// ART[frame] = { sprite: [arquivos], render: [arquivos], portrait: [arquivos], coating: { chave: arquivo },
//   crop: { sprite|render: por arquivo, [largura, esquerda, topo] da imagem em % da moldura, ou null (inteira) } }
const ART = {
${Object.entries(art).map(([name, v]) => `  ${JSON.stringify(name)}: ${JSON.stringify(v)}`).join(",\n")}
};
`);

const COATINGS = new Function(read("data/coatings-data.js") + ";return COATINGS")();
let total = 0;
const missing = [], used = new Set();
for (const [date, coatings] of Object.entries(COATINGS)) coatings.forEach(([frame, name], i) => {
  total++;
  const key = coatingKey(name, date, i);
  if (frames[frame]?.coating[key]) used.add(`${frame}/${key}`);
  else missing.push(`${frame ? charId(frame) : "?"}  coating-${key}`);
});
if (process.argv.includes("--chaves")) console.log(missing.join("\n"));
for (const [name, v] of Object.entries(frames)) for (const key of Object.keys(v.coating)) if (!used.has(`${name}/${key}`)) console.log(`AVISO  coating sem entrada na Summary: ${v.coating[key]}`);
const count = kind => Object.values(frames).filter(v => Object.keys(v[kind]).length).length;
console.log(`art-data.js: ${count("sprite")} frames com sprite, ${count("render")} com render, ${count("portrait")} com retratos; ${total - missing.length} de ${total} coatings com imagem.`);
