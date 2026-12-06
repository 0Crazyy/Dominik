#!/usr/bin/env node
// Compares what the game has (api.huaxu.app, free JSON, no scraping) with what the site lists, and says what is missing.
// Nothing is written to the site. Names differ in spelling now and then, so read "só no site" and "só no jogo" together.
// Uso: node tools/huaxu-diff.mjs                 frames, armas, memórias e C.U.B.s que faltam num lado ou no outro
//      node tools/huaxu-diff.mjs --textos        também compara o texto das skills com a última rodada (1 pedido por frame)
//      node tools/huaxu-diff.mjs --textos --salvar   grava a rodada atual como referência (tools/.huaxu-seen.json, fora do git)
// Com --textos, a primeira rodada só cria a referência. Nas seguintes, lista os frames cujas skills mudaram no jogo
// (nerf, buff ou correção de texto sem aviso). Sai com código 1 se achar algo, para um cron poder avisar: sem referência,
// qualquer item que falte; com ela (--salvar), só o que é novo desde então e as skills que mudaram.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const API = "https://api.huaxu.app/servers/na";
const SEEN = join(ROOT, "tools/.huaxu-seen.json");
const args = process.argv.slice(2);
const flag = f => args.includes(f);

const get = async path => {
  const r = await fetch(`${API}/${path}`, { headers: { "User-Agent": "Mozilla/5.0 (dominik-diff)" } });
  const body = await r.json().catch(() => null);
  if (!r.ok || body?.status !== "success") throw new Error(`${path}: ${body?.message || `HTTP ${r.status}`}`);
  return body.data;
};
// The API sometimes sends the same data with its keys in another order: sort them, or the hash would change at random
const stable = v => Array.isArray(v) ? v.map(stable) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map(k => [k, stable(v[k])])) : v;
const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "");
const site = new Function(readFileSync(join(ROOT, "data/assets-data.js"), "utf8")
  + ";return {CONSTRUCTS,FIVE_STAR_WEAPONS,OTHER_WEAPONS,WEAPONS,EXTRA_CUBS,MEMORY_EFFECTS}")();

const [{ characters }, { weapons }, { cubs }, { memories }] = await Promise.all(["characters", "weapons", "cubs", "memories"].map(get));
const fullName = c => c.characterName === c.frameName ? c.characterName : `${c.characterName}: ${c.frameName}`;

const gaps = []; // everything the game has and the site lacks, as "section|name", so a run can tell what is new
// `game` is what the site should have; `everything` (default: the same list) is every game entry, so a 3★ weapon the site lists is not "only on the site"
function compare(title, game, mine, everything = game) {
  const gameKeys = new Map(game.map(([key, label]) => [norm(key), label]));
  const allKeys = new Set(everything.map(([key]) => norm(key)));
  const mineKeys = new Map(mine.map(([key, label]) => [norm(key), label]));
  const onlyGame = [...gameKeys].filter(([k]) => !mineKeys.has(k)).map(([, l]) => l);
  const onlyMine = [...mineKeys].filter(([k]) => !allKeys.has(k)).map(([, l]) => l);
  console.log(`\n## ${title}: jogo ${gameKeys.size}, site ${mineKeys.size}`);
  console.log(onlyGame.length ? `  só no jogo (${onlyGame.length}): ${onlyGame.join(", ")}` : "  nada falta no site");
  if (onlyMine.length) console.log(`  só no site (${onlyMine.length}): ${onlyMine.join(", ")}`);
  gaps.push(...onlyGame.map(n => `${title}|${n}`));
}

const pair = (key, label = key) => [key, label];
compare("Frames", characters.map(c => pair(fullName(c))), Object.keys(site.CONSTRUCTS).map(k => pair(k)));
// Weapons: the site lists them as [owner, name, ...]; the game's 3★ and 4★ starter weapons are not worth a page
const siteWeapons = [...site.FIVE_STAR_WEAPONS, ...site.OTHER_WEAPONS, ...site.WEAPONS].map(w => pair(w[1]));
compare("Armas (5★ e 6★)", weapons.filter(w => w.star >= 5).map(w => pair(w.name)), siteWeapons, weapons.map(w => pair(w.name)));
compare("C.U.B.s", cubs.map(c => pair(c.name)), site.EXTRA_CUBS.map(c => pair(c[0])));
compare("Memórias (5★ e 6★)", memories.filter(m => m.quality >= 5).map(m => pair(m.name)), Object.keys(site.MEMORY_EFFECTS).map(k => pair(k)), memories.map(m => pair(m.name)));

const before = existsSync(SEEN) ? JSON.parse(readFileSync(SEEN, "utf8")) : null;
const oldSkills = before?.skills, oldGaps = before?.gaps;
let changedTexts = 0;
const now = {};
if (flag("--textos")) {
  // Skill texts: one hash per frame, so a changed word anywhere in its kit shows up
  for (const c of characters) {
    try { now[c.slug] = createHash("sha1").update(JSON.stringify(stable(await get(`characters/${c.slug}/skills`)))).digest("hex").slice(0, 12); }
    catch (e) { console.log(`  ${fullName(c)}: ${e.message}`); }
  }
  console.log("\n## Texto das skills");
  if (!oldSkills) console.log("  primeira rodada: sem referência para comparar. Use --salvar para criar.");
  else {
    const name = new Map(characters.map(c => [c.slug, fullName(c)]));
    const changed = Object.keys(now).filter(s => oldSkills[s] && oldSkills[s] !== now[s]).map(s => name.get(s));
    const fresh = Object.keys(now).filter(s => !oldSkills[s]).map(s => name.get(s));
    console.log(changed.length ? `  mudaram no jogo (${changed.length}): ${changed.join(", ")}` : "  nenhuma skill mudou desde a referência");
    if (fresh.length) console.log(`  frames novos desde a referência: ${fresh.join(", ")}`);
    changedTexts = changed.length;
  }
}
// With a saved reference, only what is new since then counts (a gap that was already there does not fire every run)
const newGaps = oldGaps ? gaps.filter(g => !oldGaps.includes(g)) : gaps;
if (oldGaps && newGaps.length) console.log(`\n## Novos desde a referência\n  ${newGaps.map(g => g.replace("|", ": ")).join("\n  ")}`);
if (flag("--salvar")) {
  writeFileSync(SEEN, JSON.stringify({ skills: flag("--textos") ? now : oldSkills || {}, gaps }));
  console.log("\nReferência gravada em tools/.huaxu-seen.json");
}
process.exit(newGaps.length + changedTexts ? 1 : 0);
