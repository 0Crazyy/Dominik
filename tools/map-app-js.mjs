// Gera docs/mapa-app-js.md: as seções do app.js, o que cada uma declara e de quais outras ela depende.
// Só leitura do app.js (nada é movido). Análise de texto, sem AST: nomes de nível superior (function, const, let, var, class).
// Uso: node tools/map-app-js.mjs   (reescreve o mapa)
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const lines = readFileSync(join(ROOT, "app.js"), "utf8").split("\n");

// Sections: the data block before `const $ =`, then each /* ---------- name ---------- */ marker
const dollar = lines.findIndex(l => l.startsWith("const $ = (s, r = document)"));
const marks = [];
lines.forEach((l, i) => { const m = l.match(/^\/\* -{5,} (.+?) -{5,} \*\//); if (m) marks.push({ name: m[1], start: i }); });
const sections = [{ name: "(dados e cabeçalho)", start: 0, end: dollar }];
sections.push({ name: "(base, antes da primeira seção)", start: dollar, end: marks[0].start });
marks.forEach((m, i) => sections.push({ name: m.name, start: m.start, end: i + 1 < marks.length ? marks[i + 1].start : lines.length }));
for (const s of sections) s.text = lines.slice(s.start, s.end).join("\n");

// Top-level declarations: column 0 only
const declRe = /^(?:async\s+)?(?:function\s*\*?\s*|const\s+|let\s+|var\s+|class\s+)([A-Za-z_$][\w$]*)/;
const owner = new Map();
for (const s of sections) {
  s.decl = [];
  s.loose = 0;
  for (const l of lines.slice(s.start, s.end)) {
    const m = l.match(declRe);
    if (m) { s.decl.push(m[1]); if (!owner.has(m[1])) owner.set(m[1], s); }
    else if (/^[A-Za-z$_(]/.test(l) && !/^(?:\/\/|else|catch|finally|\}|import|export)/.test(l)) s.loose++;
  }
  // destructured declarations: const { a, b } = ... or const [a, b] = ...
  for (const m of s.text.matchAll(/^(?:const|let)\s+[{[]\s*([^}\]=]+)[}\]]\s*=/gm))
    for (const n of m[1].split(",").map(x => x.trim().split(/[:=\s]/)[0]).filter(Boolean)) { s.decl.push(n); if (!owner.has(n)) owner.set(n, s); }
}

const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
for (const s of sections) {
  s.uses = new Map(); // section name -> Set of names
  const body = s.text.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, "");
  for (const [name, own] of owner) {
    if (own === s || name.length < 3) continue;
    if (new RegExp("(?<![\\w$.])" + esc(name) + "(?![\\w$])").test(body)) {
      if (!s.uses.has(own.name)) s.uses.set(own.name, new Set());
      s.uses.get(own.name).add(name);
    }
  }
}
// Names the other scripts use (editor.js, admin-panel.js, js/, data/ but not data/notes or data/pt): these can't leave app.js without a loader
const others = ["editor.js", "admin-panel.js", "i18n.js", ...["js", "data"].flatMap(dir => readdirSync(join(ROOT, dir)).filter(f => f.endsWith(".js")).map(f => `${dir}/${f}`))];
const otherText = others.map(file => [file, readFileSync(join(ROOT, file), "utf8").replace(/\/\/[^\n]*/g, "")]);
for (const s of sections) {
  s.outside = new Map();
  for (const name of s.decl) {
    if (name.length < 3) continue;
    const re = new RegExp("(?<![\\w$.])" + esc(name) + "(?![\\w$])");
    for (const [file, text] of otherText) if (re.test(text)) { if (!s.outside.has(file)) s.outside.set(file, new Set()); s.outside.get(file).add(name); }
  }
}
const usedBy = new Map(sections.map(s => [s.name, new Set()]));
for (const s of sections) for (const o of s.uses.keys()) usedBy.get(o).add(s.name);

let out = `# Mapa do app.js (gerado)\n\nGerado por \`node tools/map-app-js.mjs\` em ${new Date().toISOString().slice(0, 10)}; não edite à mão. Análise de texto: um nome conta como "usado" se aparece como palavra na seção, mesmo que só dentro de uma função chamada depois do carregamento. Serve para escolher o que separar primeiro, não como prova.\n\n`;
out += `- Total: ${lines.length} linhas, ${sections.length} blocos.\n- **Código solto** = linhas de nível superior que não são declarações (executam ao carregar o arquivo, então a ordem importa).\n\n`;
out += "| Bloco | Linhas | Tam. | Declara | Código solto | Usa de (nº de nomes) | Usado por (nº de blocos) | Usado fora do app.js |\n|---|---|---|---|---|---|---|---|\n";
for (const s of sections) {
  const uses = [...s.uses].map(([k, v]) => `${k} (${v.size})`).join("; ") || "—";
  out += `| ${s.name} | ${s.start + 1}–${s.end} | ${s.end - s.start} | ${s.decl.length} | ${s.loose} | ${uses} | ${usedBy.get(s.name).size} | ${[...s.outside].map(([f, v]) => `${f} (${v.size})`).join("; ") || "—"} |\n`;
}
out += "\n## Nomes usados de outros blocos\n\n";
for (const s of sections) {
  if (!s.uses.size) continue;
  out += `### ${s.name}\n\n`;
  for (const [k, v] of s.uses) out += `- de **${k}**: ${[...v].slice(0, 25).map(n => "`" + n + "`").join(", ")}${v.size > 25 ? ", …" : ""}\n`;
  out += "\n";
}
writeFileSync(join(ROOT, "docs", "mapa-app-js.md"), out);
console.log(`mapa gravado: ${sections.length} blocos.`);
