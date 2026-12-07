#!/usr/bin/env node
// Checks that every image the site uses exists, with the exact upper/lower case of the file name:
// Windows ignores case, but the server does not, so a wrong case only breaks once published.
// Run it with: node tools/check-assets.mjs     (the pre-commit hook in tools/githooks runs it too)
// Exit code 1 = something is broken. A missing home thumbnail or light copy is only a warning: the site falls back to the full art.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const SITE = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = file => readFileSync(join(SITE, file), "utf8");
// app.js touches the page right after its data, so only the part before this line can run outside a browser
const DATA_END = "const $ = (s, r = document)";

function loadData() {
  const app = read("app.js"), end = app.indexOf(DATA_END);
  if (end < 0) throw new Error(`não achei a linha "${DATA_END}" no app.js; atualize DATA_END em tools/check-assets.mjs`);
  const names = "COMPS, PAGES, MEMORY_TABS, MEM_INDEX, MEMORY_EFFECTS, MEMORY_STATS, MEMORY_RELEASE, CONSTRUCTS, LEADER_SKILLS, WEAPONS, WEAPON_STATS, WEAPON_SKILL_NAMES, WEAPON_HARMONY, CHARACTER_SKILLS, ENERGY, EFFECT, SPECIAL_EFFECT, CHARS, memFile, memSet, COMBOS, COMBO_ICONS";
  return vm.runInNewContext(`${read("data/assets-data.js")}\n${read("data/skills-data.js")}\n${app.slice(0, end)}\n;({ ${names} })`);
}

function listFiles(dir, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, e.name);
    if (e.isDirectory()) listFiles(full, out);
    else out.push(relative(SITE, full).split(sep).join("/"));
  }
  return out;
}

// Image paths written in full in the code. Paths built with ${...} are covered by the data checks below.
function literalPaths(file) {
  const code = read(file).replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
  return [...code.matchAll(/assets\/[^"'`()$<>\n]+?\.(?:png|webp|jpe?g|gif|svg)/g)].map(m => m[0]);
}

const fold = s => s.normalize("NFC").toLowerCase();
const slug = s => s.toLowerCase().replace(/\s+/g, "-");

function check() {
  const errors = [], warnings = [], used = new Map();
  const use = (path, where) => { if (!used.has(path)) used.set(path, where); };
  const d = loadData();

  const teams = Object.entries(d.COMPS).flatMap(([id, c]) => {
    return (c.variants || [{ id, cards: c.cards }]).map(t => ({ label: t.id === id ? id : `${id} / ${t.id}`, cards: t.cards }));
  });
  const builtNames = new Set(teams.flatMap(({ cards }) => cards.map(card => card.name)));
  const thumbs = new Map();
  for (const { label, cards } of teams) for (const card of cards) {
    const where = `${card.name} (${label})`;
    for (const value of Object.values(card).flat()) {
      if (typeof value === "string" && value.startsWith("assets/")) use(value, where);
    }
    if (card.wh) {
      if (d.MEM_INDEX.has(card.wh)) use(d.memFile(card.wh, "WH", "png"), where);
      else errors.push(`memória "${card.wh}" não existe em MEMORY_TABS: ${where}`);
    }
    if (!d.CONSTRUCTS[card.name]) errors.push(`personagem sem dados em CONSTRUCTS (a página Constructs quebra): ${where}`);
    if (card.role.includes("captain") && !d.LEADER_SKILLS[card.name]) errors.push(`capitão sem texto em LEADER_SKILLS: ${where}`);
    if (card.portrait) thumbs.set(`assets/home/${slug(card.name.replace(":", ""))}.jpg`, card.name);
  }

  for (const name of Object.keys(d.CONSTRUCTS)) {
    if (builtNames.has(name)) continue;
    const folder = slug(name.replace(":", "")).replace(/[^a-z0-9-]/g, "");
    use(`${d.CHARS}/${folder}/Awaken - ${name.replace(":", "").trim()}.webp`, `construct ${name}`);
  }

  for (const [path, ids] of Object.entries(d.PAGES)) for (const id of ids) {
    if (!d.COMPS[id]) errors.push(`PAGES["${path}"] cita "${id}", que não existe em COMPS`);
  }
  for (const [tab, sets] of Object.entries(d.MEMORY_TABS)) for (const [name, , ext] of sets) {
    if (ext) d.memSet(name).forEach(path => use(path, `memória ${name} (${tab})`));
    if (!d.MEMORY_EFFECTS[name]) errors.push(`memória "${name}" não tem texto em MEMORY_EFFECTS (a página Memories quebra)`);
    if (!d.MEMORY_STATS[name]) errors.push(`memória "${name}" não tem stats em MEMORY_STATS (a página dela quebra)`);
    if (!d.MEMORY_RELEASE[name]) errors.push(`memória "${name}" não tem ordem em MEMORY_RELEASE (o Sort quebra)`);
  }
  for (const [owner, name, , file] of d.WEAPONS) if (file) {
    const path = file.startsWith("assets/") ? file : `${d.CHARS}/${file}`;
    use(path, owner ? `arma de ${owner}` : `arma ${name}`);
  }
  for (const [owner, name] of d.WEAPONS) if (owner && !d.CONSTRUCTS[owner]) errors.push(`dono da arma "${name}" sem dados em CONSTRUCTS (a página Weapons quebra): ${owner}`);
  for (const [owner, name, , , effect] of d.WEAPONS) if (effect && !d.WEAPON_SKILL_NAMES[name]) warnings.push(`arma "${name}" (${owner || "sem dono"}) não tem nome de efeito em WEAPON_SKILL_NAMES (a página mostra só "Effect"); veja weaponSkill.name no huaxu`);
  for (const [owner, name] of d.WEAPONS) if (!d.WEAPON_STATS[name]) errors.push(`arma "${name}" (${owner}) não tem stats em WEAPON_STATS (a página Weapons quebra)`);
  // Mesma regra do skillIcon do app.js: Leap e Uniframe pelo nome da skill; as 3 Enhanced são comuns a todos os Uniframe
  const SHARED = new Set(["Enhanced Speed Attack", "Enhanced Team", "Enhanced Finishing Move"]);
  for (const [name, skills] of Object.entries(d.CHARACTER_SKILLS)) for (const [type, skill] of skills) {
    const file = type === "Leap Skill" || type === "Uniframe Skill" ? skill : type;
    use(SHARED.has(skill) ? `assets/icons/uniframe/${skill}.png`
      : `${d.CHARS}/${slug(name.replace(":", "")).replace(/[^a-z0-9-]/g, "")}/skills/${file}.png`, `skill de ${name}`);
  }
  // Combos (COMBOS): the same rule as comboIcon in app.js. Connectors and "::" notes have no icon
  for (const [name, rows] of Object.entries(d.COMBOS)) {
    if (!d.CONSTRUCTS[name]) errors.push(`COMBOS["${name}"] não existe em CONSTRUCTS`);
    const folder = `${d.CHARS}/${slug(name.replace(":", "")).replace(/[^a-z0-9-]/g, "")}`;
    for (const item of rows.flat()) {
      if (item.startsWith("::") || /^(→|\+|=|or|\/|←|⇒|×\d+)(?: |$)/.test(item)) continue;
      const icon = item.split(/[*|]/)[0];
      use(d.COMBO_ICONS[icon] || (icon.startsWith("~") ? `${folder}/combo/${icon.slice(1)}.png` : `${folder}/skills/${icon}.png`), `combo de ${name}`);
    }
  }
  for (const [weapon, [, , icon]] of Object.entries(d.WEAPON_HARMONY)) use(`${d.CHARS}/${icon}`, `Harmony da arma ${weapon}`);
  for (const [name, [title, text]] of Object.entries(d.LEADER_SKILLS)) {
    const skill = d.CHARACTER_SKILLS[name]?.find(([type]) => type === "Leader");
    // The color marks of tools/fetch-colors.mjs ([r]...[/r], [b]...[/b]) are only in skills-data.js
    if (skill?.[1] !== title || skill?.[2].replace(/\[\/?[rb]\]/g, "") !== text) errors.push(`LEADER_SKILLS["${name}"] difere de skills-data.js`);
  }
  // Team Effects (data/team-effects-data.js): each source exists, kind and to are known values, and each text is a piece of
  // the game's text as the site has it (never rewritten). Entries still marked draft are only counted
  {
    const fx = vm.runInNewContext(`${read("data/assets-data.js")}\n${read("data/skills-data.js")}\n${read("data/team-effects-data.js")}\n;({ TEAM_EFFECTS, MEMORY_EFFECTS, WEAPONS, WEAPON_HARMONY, RESONANCE_EFFECTS, CUB_SKILLS, LEADER_SKILLS, CHARACTER_SKILLS })`);
    const flat = s => String(s).replace(/\[\/?[rb]\]/g, "").replace(/\s+/g, " ");
    const weaponText = Object.fromEntries(fx.WEAPONS.map(w => [w[1], w[4]]));
    const sources = {
      leader: key => fx.LEADER_SKILLS[key]?.[1], weapon: key => weaponText[key], harmony: key => fx.WEAPON_HARMONY[key]?.[1],
      resonance: key => fx.RESONANCE_EFFECTS[key], memory: (key, pcs) => fx.MEMORY_EFFECTS[key]?.[pcs / 2 - 1], cub: (key, i) => fx.CUB_SKILLS[key]?.[i]?.[1],
      class: key => fx.CHARACTER_SKILLS[key]?.find(([type]) => type === "Class")?.[2],
      // The other skills: the entry's own skill type, every text of that type the frame has
      skill: key => fx.CHARACTER_SKILLS[key] && fx.CHARACTER_SKILLS[key]
    };
    let drafts = 0;
    const checkList = (group, label, list, source) => {
      if (source === undefined) return errors.push(`team-effects-data.js: ${label} não existe nos dados do site`);
      const skills = group === "skill" ? source : null;
      for (const e of list) {
        if (skills) {
          source = skills.filter(([type]) => type === e.skill).map(([, , text]) => text).join("\n");
          if (!source) { errors.push(`team-effects-data.js: ${label}: skill "${e.skill}" não existe`); continue; }
          if (e.rank !== undefined && !["S", "S5", "SS", "SS3", "SS6", "SSS", "SSS3", "SSS6", "SSS+"].includes(e.rank)) errors.push(`team-effects-data.js: ${label}: rank desconhecido "${e.rank}"`);
        }
        if (!["passive", "active"].includes(e.kind) || !["team", "self", "enemy"].includes(e.to)) errors.push(`team-effects-data.js: ${label} com kind/to inválido: ${e.kind}/${e.to}`);
        if (!flat(source).includes(flat(e.text))) errors.push(`team-effects-data.js: ${label}: texto que não está no texto do jogo: "${e.text.slice(0, 60)}"`);
        if (e.draft) drafts++;
        // Each buff: a known stat, a known class, and a number the sentence writes (a Class buff: the Class text, as
        // "regarded as Dark" takes the 20% of the sentence before it)
        if (!Array.isArray(e.buffs)) { errors.push(`team-effects-data.js: ${label} sem buffs (rode tools/team-effects-draft.mjs)`); continue; }
        for (const b of e.buffs) {
          if (!/^(?:ATK|DEF|DMG|Element DMG|CRIT DMG|CRIT Rate|Extra DMG Bonus|Extra DMG Reduction|All Elemental DMG|All Resistance|(?:Physical|Fire|Ice|Lightning|Dark|Nihil) (?:DMG|Resistance)|(?:Ignition|Plasma Beam|Glaciation|Darkflow|Ultima Slash|Disruption|Raydiance) (?:DMG|Resistance))$/.test(b.stat)) errors.push(`team-effects-data.js: ${label}: atributo desconhecido "${b.stat}"`);
          if (b.class && !/^(?:Attacker|Tank|Amplifier|Support|Vanguard|Annihilator|Breaker|Originator|Overlinker)$/.test(b.class)) errors.push(`team-effects-data.js: ${label}: classe desconhecida "${b.class}"`);
          if (!new RegExp(String.raw`(?<![\d.])${String(Math.abs(b.value)).replace(".", "\\.")}(?![\d.]*\d)`).test(group === "class" ? flat(source) : e.text)) errors.push(`team-effects-data.js: ${label}: o valor ${b.value} de ${b.stat} não está na frase`);
        }
      }
    };
    for (const [group, entries] of Object.entries(fx.TEAM_EFFECTS)) for (const [key, value] of Object.entries(entries)) {
      if (group === "memory") for (const [pcs, list] of Object.entries(value)) checkList(group, `memory/${key} ${pcs} peças`, list, sources.memory(key, Number(pcs)));
      else if (group === "cub") value.forEach((list, i) => checkList(group, `cub/${key} skill ${i + 1}`, list, sources.cub(key, i)));
      else if (sources[group]) checkList(group, `${group}/${key}`, value, sources[group](key));
      else errors.push(`team-effects-data.js: grupo desconhecido "${group}"`);
    }
    if (drafts) warnings.push(`team-effects-data.js: ${drafts} efeitos ainda em rascunho (draft: true), só aparecem no site local; revise e tire a marca`);
  }
  for (const { head, role, name } of vm.runInNewContext(`${read("data/timeline-data.js")}\n;TIMELINE`)) {
    use(head, `linha do tempo: ${name}`);
    if (role !== "Overlinker") use(`assets/classes/${role === "Tank" ? "Tanque" : role}.png`, `linha do tempo: ${name}`);
  }
  for (const e of d.ENERGY) use(`assets/energy-type/${e}.png`, "ícones de Energy Type");
  for (const e of [...d.EFFECT, ...d.SPECIAL_EFFECT]) use(`assets/effects/${e}.png`, "ícones de Effect");
  for (const file of ["app.js", "index.html", "style.css", "data/calculator-data.js"]) literalPaths(file).forEach(path => use(path, file));

  // Profile icons (assets/profile/, listed by tools/make-catalog.mjs): app.js and the API build their paths from the key
  const { CATALOG } = vm.runInNewContext(`${read("data/catalog-data.js")}
;({ CATALOG })`);
  for (const { key, name } of CATALOG.avatars) use(`assets/profile/${key}.webp`, `ícone de perfil de ${name}`);
  for (const name of Object.keys(d.CONSTRUCTS)) if (!CATALOG.frameRanks[name]) errors.push(`"${name}" não está em frameRanks: rode node tools/make-catalog.mjs`);
  const noIcon = Object.keys(d.CONSTRUCTS).filter(name => !CATALOG.avatars.some(a => a.name === name));
  if (noIcon.length) warnings.push(`sem ícone de perfil (tools/import-profile-icons.py): ${noIcon.join(", ")}`);

  // Game modes and One-Time Rewards (data/modes-data.js): portraits of the Warzone supports, weakness icons and checklist ids
  const modes = vm.runInNewContext(`${read("data/modes-data.js")}\n;({ MODES_INFO, WARZONE_ZONES, WARZONE_SUPPORTS, PPC_BOSSES, PPC_SCORE, PPC_REWARDS, PPC_INTENSIVE, MODE_ITEMS, NRP_DATA, ONE_TIME })`);
  const charId = name => slug(name.replace(":", "")).replace(/[^a-z0-9-]/g, "");
  const areas = modes.WARZONE_ZONES.list.map(z => z.area);
  for (const z of modes.WARZONE_ZONES.list) if (!d.ENERGY.includes(z.element)) errors.push(`WARZONE_ZONES: elemento "${z.element}" de ${z.area} não existe em ENERGY`);
  for (const s of modes.WARZONE_SUPPORTS.list) {
    for (const area of s.areas) if (!areas.includes(area)) errors.push(`WARZONE_SUPPORTS: a área "${area}" de ${s.name} não está em WARZONE_ZONES`);
    if (!s.areas.length && !s.entropic) errors.push(`WARZONE_SUPPORTS: ${s.name} sem área e sem Entropic Distortion`);
    use(`assets/modes/warzone/support/${s.art}.webp`, `Full-Realm Support ${s.name}`);
    if (!s.frame) { /* a support the spreadsheet doesn't have: no Construct */ }
    else if (!d.CONSTRUCTS[s.frame]) errors.push(`WARZONE_SUPPORTS: "${s.frame}" (${s.name}) não existe em CONSTRUCTS`);
    else use(`${d.CHARS}/${charId(s.frame)}/Awaken - ${s.frame.replace(":", "").trim()}.webp`, `Full-Realm Support ${s.name}`);
    if (!d.ENERGY.includes(s.element)) errors.push(`WARZONE_SUPPORTS: elemento "${s.element}" de ${s.name} não existe em ENERGY`);
  }
  for (const b of [...modes.PPC_BOSSES.list, ...modes.PPC_BOSSES.archive]) {
    if (d.ENERGY.includes(b.weakness)) use(`assets/energy-type/${b.weakness}.png`, `chefe ${b.name}`);
    else if ([...d.EFFECT, ...d.SPECIAL_EFFECT].includes(b.weakness)) use(`assets/effects/${b.weakness}.png`, `chefe ${b.name}`);
    use(`assets/modes/phantom-pain-cage/bosses/${b.art}.png`, `retrato do chefe ${b.name}`);
  }
  // Intensive Battle: affix and module icons, weakness icons, and a portrait for every boss of the pool
  const ix = modes.PPC_INTENSIVE, ppcNames = [...modes.PPC_BOSSES.list, ...modes.PPC_BOSSES.archive];
  for (const name of [ix.boss, ...ix.pool]) {
    const art = ix.art[name] || ppcNames.find(b => b.name === name)?.art;
    if (!art) errors.push(`PPC_INTENSIVE: "${name}" não está em PPC_BOSSES nem em PPC_INTENSIVE.art`);
    else use(`assets/modes/phantom-pain-cage/bosses/${art}.png`, `retrato do chefe ${name} (Intensive Battle)`);
  }
  if (!ix.pool.includes(ix.boss)) errors.push(`PPC_INTENSIVE: o chefe da semana "${ix.boss}" não está no pool`);
  for (const a of ix.affixes) {
    use(`assets/modes/phantom-pain-cage/intensive/${a.icon}.png`, `afixo ${a.name}`);
    for (const [icon] of a.modules) use(`assets/modes/phantom-pain-cage/intensive/${icon}.png`, `módulo de ${a.name}`);
    if (d.ENERGY.includes(a.weakness)) use(`assets/energy-type/${a.weakness}.png`, `afixo ${a.name}`);
    else if ([...d.EFFECT, ...d.SPECIAL_EFFECT].includes(a.weakness)) use(`assets/effects/${a.weakness}.png`, `afixo ${a.name}`);
    else errors.push(`PPC_INTENSIVE: fraqueza "${a.weakness}" de ${a.name} não está em ENERGY, EFFECT nem SPECIAL_EFFECT`);
  }
  // Reward items of the mode pages: every key exists in MODE_ITEMS, and every icon exists
  for (const item of Object.values(modes.MODE_ITEMS)) if (item.art) use(item.art, `item ${item.name}`);
  const itemLists = [...modes.PPC_REWARDS.weekly.map(([, items]) => items), ...ix.ranking.map(([, items]) => items), ...modes.PPC_REWARDS.achievements.map(([, , items]) => items),
    ...modes.NRP_DATA.mines.flatMap(m => [...Object.values(m.elimination), ...Object.values(m.challenges || {}).flat().map(c => c.items)])];
  for (const [key] of itemLists.flat()) if (!modes.MODE_ITEMS[key]) errors.push(`MODE_ITEMS não tem o item "${key}"`);
  for (const c of modes.PPC_REWARDS.shop) if (c.art && !modes.MODE_ITEMS[c.art]) errors.push(`PPC_REWARDS.shop: MODE_ITEMS não tem "${c.art}"`);
  for (const row of modes.PPC_SCORE.perSecond) if (row.length !== modes.PPC_SCORE.diffs.length) errors.push(`PPC_SCORE: uma linha tem ${row.length} valores para ${modes.PPC_SCORE.diffs.length} dificuldades`);
  for (const key of ["warzone", "ppc", "clash", "nrp"]) if (!modes.MODES_INFO[key]) errors.push(`MODES_INFO não tem "${key}"`);
  const seenIds = new Set();
  for (const set of modes.ONE_TIME) for (const item of [set, ...set.items]) {
    const id = `${item === set ? "grupo" : "item"} ${item.id}`;
    if (seenIds.has(id)) errors.push(`ONE_TIME: id repetido (o checklist salvo se mistura): ${item.id}`);
    seenIds.add(id);
  }

  // Recommended builds (data/builds-data.js): known frames, memories, resonances and Effects; at most 8 pieces; one signature build
  const b = vm.runInNewContext(`${read("data/assets-data.js")}\n${read("data/builds-data.js")}\n;({ BUILDS, CONSTRUCTS, MEMORY_EFFECTS, RESONANCE_EFFECTS, SIGNATURE_MEMORY })`);
  const resonanceSlots = /^(ATK|Red Orb|Yellow Orb|Blue Orb|Basic Attack|Class Skill|Signature Move|Core Passive|QTE Skill)$/;
  for (const [frame, { builds, weapon }] of Object.entries(b.BUILDS)) {
    if (!b.CONSTRUCTS[frame]) { errors.push(`BUILDS["${frame}"] não existe em CONSTRUCTS`); continue; }
    for (const build of builds) {
      const label = `BUILDS["${frame}"] "${build.n}"`;
      for (const memory of build.sets.flatMap(([names]) => [names].flat())) {
        if (!b.MEMORY_EFFECTS[memory]) errors.push(`${label}: memória "${memory}" não está em MEMORY_EFFECTS`);
      }
      const pieces = build.sets.reduce((n, [, count]) => n + count, 0);
      if (pieces > 8) errors.push(`${label}: ${pieces} peças (no máximo 8, com Weapon Harmony)`);
      for (const slot of [...build.top, ...build.bottom]) if (!resonanceSlots.test(slot)) errors.push(`${label}: ressonância de memória desconhecida "${slot}"`);
      if (build.fx && ![...d.EFFECT, ...d.SPECIAL_EFFECT].includes(build.fx)) errors.push(`${label}: fx "${build.fx}" não é um Effect (build de Energy fica sem fx)`);
      if (build.main && !build.sets.some(([names]) => [names].flat().includes(b.SIGNATURE_MEMORY[frame]))) errors.push(`${label}: marcada como main mas não usa a memória signature`);
    }
    if (builds.filter(build => build.main).length > 1) errors.push(`BUILDS["${frame}"] tem mais de uma build main`);
    for (const [name] of weapon?.list || []) if (!b.RESONANCE_EFFECTS[name]) errors.push(`BUILDS["${frame}"]: ressonância de arma "${name}" não está em RESONANCE_EFFECTS`);
  }

  const files = listFiles(join(SITE, "assets"));
  const exact = new Set(files), folded = new Map(files.map(f => [fold(f), f]));
  for (const [path, where] of used) {
    if (exact.has(path)) continue;
    const near = folded.get(fold(path));
    errors.push(near ? `nome difere do arquivo: ${path}\n    arquivo real: ${near}\n    usado em: ${where}` : `não encontrado: ${path}\n    usado em: ${where}`);
  }
  for (const [path, name] of thumbs) {
    if (!exact.has(path)) warnings.push(`sem miniatura: ${path} (${name}); rode tools/make-thumbs.ps1`);
  }
  const light = new Set(listFiles(join(SITE, "assets-web")));
  for (const path of used.keys()) {
    // SVGs are vectors served as they are: optimize-images makes no WebP copy of them
    if (exact.has(path) && !path.startsWith("assets/embed-icon") && !/\.svg$/i.test(path) && !light.has(path.replace("assets/", "assets-web/").replace(/\.[^./]+$/, ".webp"))) {
      warnings.push(`sem cópia leve: ${path}; rode node tools/optimize-images.mjs`);
    }
  }
  return { errors, warnings, total: used.size };
}

// The pages served by functions/ set the security headers themselves (server/security-headers.js): they must be the "/*" rule of _headers
async function checkHeaders() {
  const { SECURITY_HEADERS } = await import(new URL("../server/security-headers.js", import.meta.url));
  const rule = read("_headers").split(/\r?\n/), start = rule.indexOf("/*"), found = {};
  for (const line of rule.slice(start + 1)) {
    if (!/^\s+\S/.test(line)) break;
    const at = line.indexOf(":");
    found[line.slice(0, at).trim()] = line.slice(at + 1).trim();
  }
  const names = new Set([...Object.keys(found), ...Object.keys(SECURITY_HEADERS)]);
  return [...names].filter(n => found[n] !== SECURITY_HEADERS[n])
    .map(n => `cabeçalho ${n} difere entre _headers e server/security-headers.js; mude os dois juntos`);
}

// Square corners: no border-radius above 6px (pills like 999px), unless the user asked for it and the line says
// /* round: asked */. 50% is allowed: it draws small circles (avatars, round icons)
function checkRadius() {
  const out = [];
  for (const file of ["style.css", "app.js", "editor.js", "admin-panel.js"]) {
    if (!existsSync(join(SITE, file))) continue;
    read(file).split(/\r?\n/).forEach((line, i) => {
      if (line.includes("round: asked")) return;
      for (const m of line.matchAll(/border-radius\s*:\s*([^;}"'`]+)/g)) {
        const big = [...m[1].matchAll(/([\d.]+)(px|rem|em)/g)].some(([, n, u]) => (u === "px" ? +n : +n * 16) > 6);
        if (big) out.push(`${file}:${i + 1}: border-radius ${m[1].trim()} é alto demais; use cantos retos ou até 4px (exceção pedida pelo usuário: /* round: asked */ na linha)`);
      }
    });
  }
  return out;
}

if (!existsSync(join(SITE, "app.js"))) {
  console.error(`app.js não encontrado em ${SITE}`);
  process.exit(1);
}
try {
  const { errors, warnings, total } = check();
  errors.push(...await checkHeaders(), ...checkRadius());
  warnings.forEach(w => console.warn(`AVISO  ${w}`));
  errors.forEach(e => console.error(`ERRO   ${e}`));
  console.log(`${total} imagens verificadas: ${errors.length} erro(s), ${warnings.length} aviso(s).`);
  process.exit(errors.length ? 1 : 0);
} catch (err) {
  console.error(`ERRO   não consegui ler os dados do site: ${err.message}`);
  process.exit(1);
}
