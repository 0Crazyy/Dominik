#!/usr/bin/env node
// Escreve data/outfits-data.js: o nome de cada roupa (coating) de cada frame, a coleção dela e o ícone de perfil que a
// representa, pelos dados do jogo em api.huaxu.app. A legenda do visualizador de artes da página do construct sai daqui.
// SÓ COM A VPN LIGADA, como o capture-huaxu: nada de acessar sites de fora pelo IP do usuário.
// Uso: node tools/make-outfits.mjs      (rode quando sair frame ou roupa nova)
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = file => readFileSync(join(ROOT, file), "utf8");

function vpnOn() {
  const run = command => execFileSync("powershell", ["-NoProfile", "-Command", command], { encoding: "utf8" }).trim();
  const tunnels = run("Get-NetAdapter | Where-Object { $_.Status -eq 'Up' -and $_.InterfaceDescription -match 'WireGuard|TAP|OpenVPN|Wintun' } | ForEach-Object Name").split(/\r?\n/).filter(Boolean);
  const routes = prefix => run(`Get-NetRoute | Where-Object DestinationPrefix -eq '${prefix}' | ForEach-Object InterfaceAlias`).split(/\r?\n/).filter(Boolean);
  const through = prefix => routes(prefix).some(alias => tunnels.includes(alias));
  return through("0.0.0.0/1") && through("128.0.0.0/1") && routes("::/0").every(alias => tunnels.includes(alias));
}

// Pasta do frame -> nome no endereço do Huaxu: a lista do capture-huaxu
const source = read("tools/capture-huaxu.mjs");
const SLUGS = new Function(`return ${source.slice(source.indexOf("const SLUGS = {") + 14, source.indexOf("\n};", source.indexOf("const SLUGS = {")) + 2)}`)();
const CONSTRUCTS = new Function(read("data/assets-data.js") + ";return CONSTRUCTS")();
const app = read("app.js");
const line = start => app.split("\n").find(l => l.startsWith(start));
const charId = new Function(`${line("const slug = ")}\n${line("const linkId = ")}\n${line("const charId = ")}\nreturn charId;`)();

if (!vpnOn()) {
  console.error("PAREI  a VPN não está ligada (ou há rota fora dela). Ligue e rode de novo.");
  process.exit(1);
}
const outfits = {}, failed = [];
for (const name of Object.keys(CONSTRUCTS)) {
  const slug = SLUGS[charId(name)];
  if (!slug) continue;
  const res = await fetch(`https://api.huaxu.app/servers/na/characters/${slug}`, { headers: { "User-Agent": "Mozilla/5.0 (dominik-outfits)" } });
  if ([403, 429, 503].includes(res.status)) {
    console.error(`PAREI  o site respondeu ${res.status}. Nada foi gravado.`);
    process.exit(1);
  }
  const coatings = res.ok ? (await res.json()).data?.coatings : null;
  if (!coatings) failed.push(name);
  // "Yesterday Once More — Vera: Geiravor": a coleção é o que vem antes do travessão
  else outfits[name] = coatings.map(c => [c.name, String(c.description || "").split(" — ")[0].trim(), String(c.headIcon || "").split("/").pop().replace(/^rolehead/, ""), c.generic ? 1 : 0]);
  await new Promise(done => setTimeout(done, 1000));
}
writeFileSync(join(ROOT, "data/outfits-data.js"), `// Gerado por tools/make-outfits.mjs a partir de api.huaxu.app; não edite à mão.
// OUTFITS[frame] = [[nome da roupa, coleção, ícone de perfil (o que vem depois de "rolehead"), 1 se é uma das padrão], ...]
const OUTFITS = {
${Object.entries(outfits).map(([name, list]) => `  ${JSON.stringify(name)}: ${JSON.stringify(list)}`).join(",\n")}
};
`);
console.log(`outfits-data.js: ${Object.keys(outfits).length} frames, ${Object.values(outfits).flat().length} roupas.`);
if (failed.length) console.log(`AVISO  sem resposta: ${failed.join(", ")}`);
