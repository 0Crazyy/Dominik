#!/usr/bin/env node
// Captura de uma vez o que falta: as versões "Generic" e "Generic - Modified" de cada frame e depois todas as roupas
// (coatings) de cada um, pela lista de data/outfits-data.js. Uma por vez pelo capture-huaxu (que confere a VPN antes de cada
// modelo), importa as imagens para o site e atualiza os índices. SÓ COM A VPN LIGADA.
//
// Uso:  node tools/capture-versoes.mjs            tudo o que falta, dos frames mais novos para os mais antigos
//       node tools/capture-versoes.mjs versoes    só Generic e Generic - Modified ("coatings": só as roupas)
//       node tools/capture-versoes.mjs 10         só as próximas 10 capturas (vale junto com os de cima)
//       node tools/capture-versoes.mjs --faltam   só lista
//
// Pode parar (Ctrl+C) e rodar de novo: o que já foi capturado ou já está no site é pulado. Para refazer uma, apague o
// arquivo em drafts/huaxu-basic/, huaxu-modified/ ou huaxu-coatings/ e a imagem dele em assets/characters/<frame>/art/.
// As roupas aparecem na aba Full-body do construct, depois das renders padrão, e na aba Summary do Update Notes.
// Depois, olhe as imagens no site local antes do deploy: alguma pode sair com defeito (foi o caso da meia da Vera: Geiravor)
// ou com a pose errada. A Nanami: Starfarer fica de fora (precisa escolher o quadro à mão; ver o topo do capture-huaxu).
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, renameSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = file => readFileSync(join(ROOT, file), "utf8");
const source = read("tools/capture-huaxu.mjs");
const SLUGS = new Function(`return ${source.slice(source.indexOf("const SLUGS = {") + 14, source.indexOf("\n};", source.indexOf("const SLUGS = {")) + 2)}`)();
const CONSTRUCTS = new Function(read("data/assets-data.js") + ";return CONSTRUCTS")();
const OUTFITS = new Function(read("data/outfits-data.js") + ";return OUTFITS")();
const app = read("app.js");
const line = start => app.split("\n").find(l => l.startsWith(start));
const { linkId, charId, coatingKey } = new Function(`${line("const slug = ")}\n${line("const linkId = ")}\n${line("const charId = ")}\n${line("const coatingKey = ")}\nreturn { linkId, charId, coatingKey };`)();
const COATINGS = new Function(read("data/coatings-data.js") + ";return COATINGS")();
const frameName = Object.fromEntries(Object.keys(CONSTRUCTS).map(name => [charId(name), name]));
const SKIP = ["nanami-starfarer"];

// Só as versões que o jogo tem para o frame (OUTFITS): os de colaboração, por exemplo, não têm todas
const VERSIONS = [["basic", "Generic"], ["modified", "Generic - Modified"]];
// Cada captura: a versão (o botão do visualizador, com o nome do jogo) e onde ela vai parar, drafts/<pasta>/<arquivo>.png
const versions = Object.entries(SLUGS).flatMap(([frame, slug]) => VERSIONS
  .filter(([key, version]) => (OUTFITS[frameName[frame]] || []).some(o => o[3] && o[0] === version)
    && !existsSync(join(ROOT, `assets/characters/${frame}/art/${frame}-render-${key}.webp`)))
  .map(([key, version]) => ({ frame, slug, version, folder: `huaxu-${key}`, file: frame })));
// A Summary vem da wiki: quando ela tem a roupa (os nomes se comparam sem pontuação), o arquivo leva a chave de lá, para a
// imagem aparecer nas duas páginas
const fold = name => name.toLowerCase().replace(/[^a-z0-9]/g, "");
const summary = new Map();
for (const [date, list] of Object.entries(COATINGS)) list.forEach(([name, coating], i) => {
  if (name && coating) summary.set(`${name}|${fold(coating)}`, coatingKey(coating, date, i));
});
const coatings = Object.entries(SLUGS).flatMap(([frame, slug]) => (OUTFITS[frameName[frame]] || []).filter(o => !o[3]).map(([version]) => {
  const key = summary.get(`${frameName[frame]}|${fold(version)}`) || linkId(version);
  return { frame, slug, version, key, folder: "huaxu-coatings", file: `${frame}__${key}` };
})).filter(m => !existsSync(join(ROOT, `assets/characters/${m.frame}/art/${m.frame}-coating-${m.key}.webp`)));
const only = ["versoes", "coatings"].find(word => process.argv.includes(word));
const missing = [...(only === "coatings" ? [] : versions), ...(only === "versoes" ? [] : coatings)]
  .filter(m => !SKIP.includes(m.frame) && !existsSync(join(ROOT, `drafts/${m.folder}/${m.file}.png`)));

if (process.argv.includes("--faltam")) {
  missing.forEach(m => console.log(`${m.frame}  ${m.version}`));
  console.log(`${missing.length} capturas faltando.`);
  process.exit(0);
}
const queue = missing.slice(0, Number(process.argv.find(a => /^\d+$/.test(a)) || missing.length));
console.log(`${queue.length} de ${missing.length} capturas que faltam. Cada uma leva cerca de um minuto.`);
const failed = [];
let inARow = 0;
for (const [i, { frame, slug, version, folder, file }] of queue.entries()) {
  console.log(`\n[${i + 1}/${queue.length}] ${frame}: ${version}`);
  const run = spawnSync(process.execPath, ["tools/capture-huaxu.mjs", slug, `--versao=${version}`], { cwd: ROOT, encoding: "utf8" });
  process.stdout.write(run.stdout + run.stderr);
  // O mesmo nome de arquivo que o capture-huaxu dá (sem os caracteres que o Windows não aceita)
  const shot = join(ROOT, `drafts/huaxu-renders/${frame}--${version.replace(/[<>:"/\\|?*]/g, "_")}.png`);
  if (run.status === 0 && existsSync(shot)) {
    mkdirSync(join(ROOT, `drafts/${folder}`), { recursive: true });
    renameSync(shot, join(ROOT, `drafts/${folder}/${file}.png`));
    inARow = 0;
  } else {
    failed.push(`${frame} (${version})`);
    // "PAREI": a VPN caiu ou o site recusou. Três erros seguidos também param.
    // Roupa sem botão no visualizador não conta como erro seguido
    if (/PAREI/.test(run.stdout + run.stderr) || !/não achei a versão/.test(run.stderr) && ++inARow >= 3) break;
  }
  if (i < queue.length - 1) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 20000);
}
if (failed.length) console.log(`\nNão capturadas: ${failed.join(", ")}`);
// Importa o que estiver nas pastas e atualiza os índices
const after = (command, args) => spawnSync(command, args, { cwd: ROOT, stdio: "inherit" });
for (const key of [...VERSIONS.map(v => v[0]), "coatings"]) if (existsSync(join(ROOT, `drafts/huaxu-${key}`))) after("python", ["tools/import-art.py", key, `drafts/huaxu-${key}`]);
after(process.execPath, ["tools/make-art.mjs"]);
after(process.execPath, ["tools/optimize-images.mjs"]);
console.log("\nPronto. Olhe as imagens no site local antes do deploy.");
