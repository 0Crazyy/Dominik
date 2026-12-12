// Confere as ligações que hoje só o CLAUDE.md lembra: todo loadScript aponta para um arquivo que existe e é publicado,
// as linhas que o deploy troca no app.js existem, e o sufixo dos títulos é igual nos três lugares.
// Uso: node tools/check-wiring.mjs   (saída 0 = ok, 1 = erro)
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = file => readFileSync(join(ROOT, file), "utf8");
const errors = [];

// Files that the deploy copies (SITE_FILES) and the ones it keeps out (DRAFT_PATHS).
const deploy = read("tools/deploy.mjs");
const siteFiles = JSON.parse((deploy.match(/const SITE_FILES = (\[[^\]]*\])/) || [])[1] || "[]");
if (!siteFiles.length) errors.push("tools/deploy.mjs: não achei a lista SITE_FILES");
const published = file => siteFiles.some(entry => file === entry || file.startsWith(entry + "/"));

// 1. loadScript("literal") in the site's scripts
for (const file of ["app.js", "editor.js", "admin-panel.js", "i18n.js"]) {
  if (!existsSync(join(ROOT, file))) continue;
  for (const [, src] of read(file).matchAll(/loadScript\(\s*["']([^"']+)["']/g)) {
    if (/^https?:/.test(src)) continue;
    if (!existsSync(join(ROOT, src))) errors.push(`${file}: loadScript("${src}") aponta para um arquivo que não existe`);
    else if (!published(src)) errors.push(`${file}: loadScript("${src}") não é publicado (falta em SITE_FILES de tools/deploy.mjs)`);
  }
}

// 2. Lists of the app.js loader, e.g. ["data/roadmap-data.js", ...].map(...)
for (const [, src] of read("app.js").matchAll(/["'](data\/[\w./-]+\.js)["']/g)) {
  if (src.includes("*")) continue;
  if (!existsSync(join(ROOT, src))) errors.push(`app.js cita "${src}", que não existe`);
}

// 3. Every .js of data/ and js/ must be published or be a known draft
const draft = [...deploy.matchAll(/join\(ROOT, "(data|js|css)", "([^"]+)"\)/g)].map(m => m[1] + "/" + m[2]);
for (const dir of ["data", "js", "css"]) for (const file of readdirSync(join(ROOT, dir)).filter(f => f.endsWith(dir === "css" ? ".css" : ".js"))) {
  if (!published(`${dir}/${file}`) && !draft.includes(`${dir}/${file}`)) errors.push(`${dir}/${file} fora de SITE_FILES e de DRAFT_PATHS`);
}

// 4. Lines the deploy replaces in the published files
const app = read("app.js");
for (const line of ["const DAMAGE_ENABLED = true;", "const MODES_DRAFT = true;"]) {
  if (app.split(line).length !== 2) errors.push(`app.js precisa ter exatamente uma linha "${line}" (o deploy troca por false)`);
}
if (!read("i18n.js").includes("const I18N_ENABLED = true;")) errors.push('i18n.js sem a linha "const I18N_ENABLED = true;" (o deploy exige)');
if (app.split("const $ = (s, r = document)").length !== 2) errors.push('app.js sem a linha "const $ = (s, r = document)" (check-assets, make-sitemap e make-embeds usam)');

// 5. Title suffix, the same in make-embeds, app.js and server/page-meta.js
const suffix = " | Dominik PGR";
if (!read("tools/make-embeds.mjs").includes(`const SUFFIX = "${suffix}"`)) errors.push("tools/make-embeds.mjs: SUFFIX diferente do título do site");
if (!app.includes("${heading}" + suffix)) errors.push("app.js: document.title com sufixo diferente");
if (!read("server/page-meta.js").includes("${title}" + suffix)) errors.push("server/page-meta.js: título com sufixo diferente");

// 6. The files of js/ load on their own, in any order: a name declared in one must not be used by another (the lint can't see it,
// since all scripts share their names). Shared helpers belong in app.js.
{
  const files = readdirSync(join(ROOT, "js")).filter(f => f.endsWith(".js"));
  // Comments and plain quoted strings (the texts the visitor reads) are left out, so a word like "whole" in a sentence isn't a use
  const text = Object.fromEntries(files.map(f => [f, read(`js/${f}`).replace(/\/\/[^\n]*/g, "").replace(/"(?:[^"\\\n]|\\.)*"/g, '""')]));
  const declared = Object.fromEntries(files.map(f => [f, new Set([...text[f].matchAll(/^(?:async\s+)?(?:function\s+|const\s+|let\s+)([\w$]+)/gm)].map(m => m[1]))]));
  const esc = name => name.replace(/[.*+?^${}()|[\]\\$]/g, "\\$&");
  for (const user of files) for (const owner of files) {
    if (user === owner) continue;
    for (const name of declared[owner]) {
      if (declared[user].has(name) || name.length < 4) continue;
      if (new RegExp("(?<![\\w$.])" + esc(name) + "(?![\\w$])").test(text[user])) errors.push(`js/${user} usa "${name}", declarado em js/${owner}; mova para o app.js`);
    }
  }
}

// 8. LAZY_CSS of app.js: each pair points to existing files, and every css/*.css is loaded by some file
{
  const map = [...(/const LAZY_CSS = \{([^}]*)\}/.exec(app)?.[1] || "").matchAll(/"([^"]+)":\s*"([^"]+)"/g)].map(m => [m[1], m[2]]);
  if (!map.length) errors.push("app.js sem LAZY_CSS");
  for (const [script, sheet] of map) {
    if (!existsSync(join(ROOT, script))) errors.push(`LAZY_CSS: ${script} não existe`);
    if (!existsSync(join(ROOT, sheet))) errors.push(`LAZY_CSS: ${sheet} não existe`);
  }
  for (const file of readdirSync(join(ROOT, "css")).filter(f => f.endsWith(".css"))) {
    if (!map.some(([, sheet]) => sheet === `css/${file}`)) errors.push(`css/${file} não está em LAZY_CSS do app.js (nenhum arquivo o carrega)`);
  }
}

// 7. The skill files per frame (data/skills, data/pt/skills) come from data/skills-data.js and data/pt/skills.js
//    (tools/make-skills.mjs), and use the same ids as charId() in app.js
for (const line of ['const slug = s => s.toLowerCase().replace(/\\s+/g, "-");', 'const linkId = s => slug(s).replace(/^★/, "star-").replace(/[^a-z0-9-]/g, "");', 'const charId = name => linkId(name.replace(":", ""));']) {
  if (!app.includes(line) || !read("tools/make-skills.mjs").includes(line.replace(/^const (\w+) = /, "const $1 = ").replace("const charId", "export const charId"))) errors.push(`${line.split(" =")[0]} do app.js diferente do tools/make-skills.mjs`);
}
{
  const r = spawnSync(process.execPath, ["tools/make-skills.mjs", "--check"], { cwd: ROOT, encoding: "utf8" });
  if (r.status !== 0) errors.push((r.stderr || r.stdout || "tools/make-skills.mjs --check falhou").trim());
}

if (errors.length) { for (const e of errors) console.error("ERRO   " + e); process.exit(1); }
console.log("check-wiring: tudo ligado (loadScript, linhas do deploy, títulos).");
