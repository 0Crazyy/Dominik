#!/usr/bin/env node
// Gera data/coatings-data.js (os coatings de cada patch do Global, mostrados na aba Summary do Patch History) a partir da página
// https://grayravens.com/wiki/PGR_Roadmap/Past_Content, salva antes pelo Firecrawl ou pelo Jina (nunca baixada pelo seu IP).
// Uso: node tools/make-coatings.mjs <arquivo.json do Firecrawl (campo "markdown") ou arquivo .md>
// Guarda só texto (personagem, nome e preço); nenhuma imagem é baixada.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const SITE = join(dirname(fileURLToPath(import.meta.url)), "..");
const input = process.argv[2];
if (!input) { console.error("Uso: node tools/make-coatings.mjs <página salva em .json ou .md>"); process.exit(1); }
const raw = readFileSync(input, "utf8");
const markdown = raw.trimStart().startsWith("{") ? JSON.parse(raw).markdown : raw;

const roadmap = readFileSync(join(SITE, "data", "roadmap-data.js"), "utf8");
const start = roadmap.indexOf("const HISTORY_GLOBAL");
const patches = vm.runInNewContext(`${roadmap.slice(start, roadmap.indexOf("\n];", start) + 3)}\n;HISTORY_GLOBAL`);
const fold = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const day = 86400000;
const findPatch = (name, date) => patches.find(p => [p.name, ...(p.versions || [])].some(n => fold(n) === fold(name)))
  || patches.find(p => Math.abs(Date.parse(p.date) - date) <= 3 * day);

const out = {}, unmatched = [];
for (const row of markdown.split("\n")) {
  const cells = row.split(" | ");
  if (cells.length < 5 || !row.includes("/Gallery")) continue;
  const name = cells[0].match(/\[([^\][!]+)\]\(https:\/\/grayravens\.com\/wiki\//)?.[1];
  const date = Date.parse(`${cells[1].replace(/(\d)(st|nd|rd|th)\b/, "$1")} UTC`);
  if (!name || Number.isNaN(date)) { unmatched.push(row.slice(0, 80)); continue; }
  const coatings = [];
  for (const cell of cells.slice(4)) {
    const link = cell.match(/\]\(https:\/\/grayravens\.com\/wiki\/\S*?\/Gallery(?:#(\S+?))?(?:\s+"([^"]*)")?\)/);
    if (!link) continue;
    const anchor = decodeURIComponent((link[1] || "").replace(/-\d+$/, "")).replace(/_/g, " ");
    const frame = (link[2] || "").replace(/\/Gallery$/, "");
    const price = cell.slice(link.index + link[0].length).replace(/<br>/g, " ").replace(/\\/g, "").replace(/\|\s*$/, "").replace(/\s+/g, " ").trim();
    coatings.push([frame, /^Alt\d*$/i.test(anchor) ? "" : anchor, price.replace(/FREE!?\*?/g, "Free")]);
  }
  const patch = findPatch(name.trim(), date);
  if (!patch) { unmatched.push(`${name} (${cells[1]})`); continue; }
  // An integrated Global patch gathers the coatings of every row that falls on it
  if (coatings.length) (out[patch.date] ||= []).push(...coatings);
}

const body = Object.keys(out).sort().map(date => `  "${date}": ${JSON.stringify(out[date])}`).join(",\n");
writeFileSync(join(SITE, "data", "coatings-data.js"), `// Gerado por tools/make-coatings.mjs a partir de grayravens.com/wiki/PGR_Roadmap/Past_Content; não edite à mão.
// COATINGS[data do patch no Global] = [[frame, nome do coating ("" quando a wiki não dá), preço], ...]
const COATINGS = {
${body}
};
`);
console.log(`${Object.keys(out).length} patches, ${Object.values(out).flat().length} coatings em data/coatings-data.js.`);
if (unmatched.length) console.warn(`Sem patch correspondente: ${unmatched.join("; ")}`);
