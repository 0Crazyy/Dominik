#!/usr/bin/env node
// Writes data/catalog-data.js (for the site) and server/catalog.js (for the API): everything a team made in the Team Builder (/editor) can hold, and nothing else.
// The editor offers only these options, and the server will check every submitted team against the same list,
// so a team can never point at an image or a name the site does not have.
// Run it with: node tools/make-catalog.mjs      (tools/deploy.mjs runs it too)
// A character enters the catalog with a build on the site, or with a portrait (and the skill icons) in its folder.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const SITE = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = "data/catalog-data.js", SERVER_OUT = "server/catalog.js";
const read = file => readFileSync(join(SITE, file), "utf8");
const exists = path => existsSync(join(SITE, path));
const DATA_END = "const $ = (s, r = document)";

const app = read("app.js"), end = app.indexOf(DATA_END);
if (end < 0) throw new Error(`não achei a linha "${DATA_END}" no app.js; atualize DATA_END em tools/make-catalog.mjs`);
const names = "COMPS, PAGES, TEAM_LISTS, MEMORY_TABS, MEM_INDEX, memFile, CONSTRUCTS, RESONANCE_EFFECTS, WEAPON_RES, ALL_ATK, MEMORY_RES, MEMORY_RES_NAMES, WEAPONS, CHARS, classIcon, SIGNATURE_MEMORY, OTHER_WEAPONS, FIVE_STAR_WEAPONS, FIVE_STAR_WEAPON_OWNERS, WEAPON_USERS, EXTRA_CUBS";
const d = vm.runInNewContext(`${read("data/assets-data.js")}\n${app.slice(0, end)}\n;({ ${names} })`);

// Frames with a Leap: a Leap date on the Meta Timeline (tools/update-timeline.mjs, LEAPS) or Leap Skills in data/skills-data.js.
// The Team Builder offers the Leap switch only to these, and the server keeps it only for them
const { TIMELINE } = vm.runInNewContext(`${read("data/timeline-data.js")}
;({ TIMELINE })`);
const { CHARACTER_SKILLS } = vm.runInNewContext(`${read("data/skills-data.js")}
;({ CHARACTER_SKILLS })`);
const LEAP = new Set([...TIMELINE.filter(c => c.leap).map(c => c.name),
  ...Object.entries(CHARACTER_SKILLS).filter(([, skills]) => skills.some(s => s[0] === "Leap Skill")).map(([name]) => name)]);

const slug = s => s.toLowerCase().replace(/\s+/g, "-");
const linkId = s => slug(s).replace(/[^a-z0-9-]/g, "");
const charId = name => linkId(name.replace(":", ""));
const files = dir => exists(dir) ? readdirSync(join(SITE, dir)) : [];

// Skill icons for memory resonance choices. Rank, leader and awakening icons are not selectable resonances.
const NOT_SLOT = /^(Awakening|Leader|SS-Rank|SSS-Rank|SSS\+ Rank)\./;
const skillArt = name => {
  const dir = `${d.CHARS}/${charId(name)}/skills`;
  return Object.fromEntries(files(dir).filter(f => !NOT_SLOT.test(f)).sort().map(f => [f.replace(/\.[^.]+$/, ""), `${dir}/${f}`]));
};
const rankStep = rank => rank.match(/S/g).length * 100 + (rank.endsWith("+") ? 50 : Number(rank.replace(/\D/g, "") || 0));
const CLASS_FILE = { Tank: "Tanque", Vanguard: "Vanguard" };
const symbolOf = name => {
  const cls = d.CONSTRUCTS[name]?.[2];
  if (cls === "Overlinker") return `${d.CHARS}/adelyde-anabasis/Classe - Adelyde Anabasis.png`;
  return cls ? d.classIcon(CLASS_FILE[cls] || cls) : "";
};

const sharedWeapons = {
  Katana: ["Lucia: Lotus", "Lucia: Dawn", "Lucia: Crimson Abyss", "Lucia: Plume", "Vera: Rozen"],
  "Levi-Gun": ["Liv: Eclipse", "Liv: Lux", "Liv: Luminance"],
  "Dual Guns": ["Lee: Palefire", "Lee: Entropy", "Sophia: Silverfang"],
  Bow: ["Bianca: Veritas", "Alisa: Echo", "Bianca: Zero"],
  Cannon: ["Karenina: Blast", "Karenina: Ember"],
  Dagger: ["Watanabe: Astral", "Watanabe: Nightblade"],
  Greatsword: ["Kamui: Tenebrion", "Kamui: Bastion"],
  Scythe: ["Chrome: Arclight", "Ayla: Brilliance", "Haicma: Starveil"],
  Saw: ["Nanami: Storm", "Nanami: Pulse"]
};
const normalizeWeaponFile = file => file.replace(/\s+\([456]\)(?=\.[^.]+$)/, "");
const weapons = d.WEAPONS.filter(([owner]) => owner).map(([owner, name, type, path]) => {
  const [dir, file] = path.split("/");
  const stem = normalizeWeaponFile(file);
  const ranks = files(`${d.CHARS}/${dir}`).filter(f => /^Arma - /.test(f) && normalizeWeaponFile(f) === stem)
    .map(art => ({ rank: art.match(/\s\(([456])\)(?=\.[^.]+$)/)?.[1] || "6", art: `${d.CHARS}/${dir}/${art}` }));
  const found = ranks.length ? ranks : [{ rank: file.match(/\s\(([456])\)(?=\.[^.]+$)/)?.[1] || "6", art: `${d.CHARS}/${path}` }];
  // Every construct weapon can be 5★ or 6★. Where the game has one icon for both, a rank without its own file reuses the other's
  const withBoth = ["6", "5"].map(rank => found.find(r => r.rank === rank) || { rank, art: found.find(r => r.rank === "6")?.art || found[0].art });
  return { owner, name, type, ranks: [...withBoth, ...found.filter(r => !["5", "6"].includes(r.rank))] };
});

// Characters with a build: their kit as the site already shows it. A card can borrow another character's C.U.B.
// as a placeholder, so a card whose C.U.B. sits in the character's own folder wins
const characters = new Map();
const cards = Object.values(d.COMPS).flatMap(c => (c.variants || [c]).flatMap(t => t.cards));
for (const card of cards) {
  const own = card.construct?.split("/").at(-2) === charId(card.name), known = characters.get(card.name);
  if (known && (known.own || !own)) continue;
  characters.set(card.name, { own, kit: { name: card.name, symbol: card.symbol || symbolOf(card.name), portrait: card.portrait,
    weapon: card.weapon, construct: card.construct || "", skills: card.skills || [] } });
}
// Characters with art but no build yet: the portrait is enough. A frame still missing its weapon or C.U.B. art enters without them
// (the editor then offers no weapon or C.U.B. for it), and the ones with the full kit get it
for (const name of Object.keys(d.CONSTRUCTS)) {
  if (characters.has(name)) continue;
  const dir = `${d.CHARS}/${charId(name)}`, list = files(dir);
  const find = re => list.find(f => re.test(f));
  const portrait = find(/^Awaken - /), weapon = find(/^Arma[ -]/), cub = find(/^CUB - (?!Skill |Active )/);
  if (!portrait) continue;
  // EXTRA_CUBS can give the skill icons another order (a list of numbers), which teams already saved count on
  const order = d.EXTRA_CUBS.find(c => c[1] === name && c[4] === dir && Array.isArray(c[5]))?.[5] || [1, 2, 3, 4, 5, 6];
  const skills = order.map(i => find(new RegExp(`^CUB - Skill ${i}\\.`)));
  const whole = cub && skills.every(Boolean);
  characters.set(name, { kit: { name, symbol: symbolOf(name), portrait: `${dir}/${portrait}`, weapon: weapon ? `${dir}/${weapon}` : "",
    construct: whole ? `${dir}/${cub}` : "", skills: whole ? skills.map(s => `${dir}/${s}`) : [] } });
}

// A frame whose weapon has no art in its own folder still has one in the weapons pages. First by the owner the site lists for each
// weapon (FIVE_STAR_WEAPON_OWNERS: a weapon keeps its own rank, and a 6-star with no 5-star of the owner's also counts as 5),
// then by type: the only 6-star of the type it uses
const LISTED = [...d.FIVE_STAR_WEAPONS, ...d.OTHER_WEAPONS].filter(w => [5, 6].includes(w[5]));
const hasWeapon = name => weapons.some(w => w.owner === name) || Object.values(sharedWeapons).some(group => group.includes(name));
for (const name of characters.keys()) {
  const owned = LISTED.filter(w => d.FIVE_STAR_WEAPON_OWNERS[w[1]] === name);
  if (!owned.length) continue;
  // A weapon the site lists for this frame takes its rank over from one that only reused another weapon's icon
  const taken = new Set(owned.map(w => String(w[5])));
  for (const w of weapons.filter(w => w.owner === name && !owned.some(o => o[1] === w.name))) w.ranks = w.ranks.filter(r => !taken.has(r.rank));
  for (let i = weapons.length - 1; i >= 0; i--) if (!weapons[i].ranks.length) weapons.splice(i, 1);
  for (const [, weapon, type, art, , rank] of owned) {
    if (!weapons.some(w => w.owner === name && w.name === weapon)) weapons.push({ owner: name, name: weapon, type, ranks: [{ rank: String(rank), art }] });
  }
  const mine = weapons.filter(w => w.owner === name);
  if (!mine.some(w => w.ranks.some(r => r.rank === "5"))) {
    const six = mine.find(w => w.ranks.some(r => r.rank === "6"));
    if (six) six.ranks.push({ rank: "5", art: six.ranks.find(r => r.rank === "6").art });
  }
}
const SIX = d.OTHER_WEAPONS.filter(w => w[5] === 6);
for (const name of characters.keys()) {
  if (hasWeapon(name)) continue;
  const types = Object.entries(d.WEAPON_USERS).filter(([, users]) => users.includes(name)).map(([type]) => type);
  const found = SIX.filter(w => types.includes(w[2]));
  if (found.length !== 1) continue;
  const [, weapon, type, art] = found[0];
  weapons.push({ owner: name, name: weapon, type, ranks: ["6", "5"].map(rank => ({ rank, art })) });
}

// C.U.B.s: a frame without one in its own folder gets the one the site lists for it (EXTRA_CUBS, by owner). A rank A or S frame the site
// has none for uses the rank A C.U.B. of its element (shared by every such frame), and skill icons come only when the folder has them
for (const [name, entry] of characters) {
  if (entry.kit.construct) continue;
  const [, element, , rank] = d.CONSTRUCTS[name] || [];
  const cub = d.EXTRA_CUBS.find(c => c[1] === name) || (/^[AS]$/.test(rank) ? d.EXTRA_CUBS.find(c => c[2] === "A" && c[3] === element) : null);
  if (!cub) continue;
  const [cubName, , , , folder, hasSkills] = cub, list = files(folder);
  const art = list.find(f => f.replace(/\.[^.]+$/, "") === `CUB - ${cubName}`);
  if (!art) continue;
  const skills = hasSkills ? [1, 2, 3, 4, 5, 6].map(i => list.find(f => new RegExp(`^CUB - Skill ${i}\\.`).test(f))) : [];
  entry.kit.construct = `${folder}/${art}`;
  entry.kit.skills = skills.length && skills.every(Boolean) ? skills.map(f => `${folder}/${f}`) : [];
}

const catalog = {
  characters: [...characters.values()].map(({ kit }) => ({ ...kit, signature: d.MEM_INDEX.has(d.SIGNATURE_MEMORY[kit.name]) ? d.SIGNATURE_MEMORY[kit.name] : "", element: d.CONSTRUCTS[kit.name]?.[1] || "", class: d.CONSTRUCTS[kit.name]?.[2] || "", ...LEAP.has(kit.name) ? { leap: true } : {}, skillArt: skillArt(kit.name) }))
    // In order of launch (the wiki's "release" number), so the pickers list the oldest frames first
    .filter(c => Object.keys(c.skillArt).length).sort((a, b) => (d.CONSTRUCTS[a.name]?.[0] ?? 1e9) - (d.CONSTRUCTS[b.name]?.[0] ?? 1e9) || a.name.localeCompare(b.name)),
  sharedWeapons,
  weapons,
  // In the game's order: S, S5, SS, SS3, SS6, SSS, SSS3, SSS6, SSS+
  ranks: files("assets/rank").filter(f => /^S+\d?\+?\.png$/.test(f)).map(f => f.slice(0, -4))
    .sort((a, b) => rankStep(a) - rankStep(b)),
  memories: [...d.MEM_INDEX.keys()],
  harmony: [...d.MEM_INDEX.keys()].filter(name => exists(d.memFile(name, "WH", "png"))),
  matrix: Object.keys(d.RESONANCE_EFFECTS).filter(name => exists(d.WEAPON_RES(name))),
  allAtk: d.ALL_ATK,
  memoryResonances: Object.fromEntries(d.MEMORY_RES_NAMES.filter(name => exists(d.MEMORY_RES(name))).map(name => [name, d.MEMORY_RES(name)])),
  pages: Object.entries(d.TEAM_LISTS).flatMap(([kind, list]) => list.items.map(item => ({ path: `${kind}/${slug(item)}`, name: item, kind: list.label }))),
  // For the profiles: the icons a person can wear (assets/profile/, tools/import-profile-icons.py), newest frames first
  // (coatings whose frame is unknown come last, under the character's name), and the ranks each frame can be marked at, from its base rank up
  avatars: profileIcons(Object.keys(d.CONSTRUCTS).sort((a, b) => d.CONSTRUCTS[b][0] - d.CONSTRUCTS[a][0])),
  frameRanks: {}
};
function profileIcons(frames) {
  const found = files("assets/profile");
  const coatings = (name, id) => found.map(f => f.match(/^(.+)-coating-\d+\.webp$/)).filter(m => m && m[1] === id)
    .map(m => ({ key: m[0].slice(0, -5), name, kind: "coating" }));
  const persons = [...new Set(frames.map(name => name.split(": ")[0]))].filter(person => !frames.some(f => charId(f) === charId(person)));
  return [
    ...frames.flatMap(name => [...["default", "awakened"].map(kind => ({ key: `${charId(name)}-${kind}`, name, kind }))
      .filter(a => exists(`assets/profile/${a.key}.webp`)), ...coatings(name, charId(name))]),
    ...persons.flatMap(person => coatings(person, charId(person)))
  ];
}
const BASE_RANKS = { B: ["B", "A"], A: ["A"], S: [] };
for (const [name, [, , , base]] of Object.entries(d.CONSTRUCTS)) catalog.frameRanks[name] = [...BASE_RANKS[base], ...catalog.ranks];

const missing = [
  ...catalog.characters.flatMap(c => [c.symbol, c.portrait, c.weapon, c.construct, ...c.skills].filter(p => p && !exists(p)).map(p => `${c.name}: ${p}`)),
  ...catalog.weapons.flatMap(w => w.ranks.filter(r => !exists(r.art)).map(r => `${w.owner}: ${r.art}`))
];
if (missing.length) {
  console.error(`ERRO  ${missing.length} imagem(ns) do catálogo não existem:\n  ${missing.join("\n  ")}`);
  process.exit(1);
}
const body = `// Generated by tools/make-catalog.mjs: do not edit by hand.\n// What a team made in the Team Builder can hold. The server checks submitted teams against the same list.\nconst CATALOG = ${JSON.stringify(catalog, null, 1)};\n`;
writeFileSync(join(SITE, OUT), body);
// The same list for the API (functions/), which is bundled as a module and so needs an export
writeFileSync(join(SITE, SERVER_OUT), `// Generated by tools/make-catalog.mjs: do not edit by hand.\nexport const CATALOG = ${JSON.stringify(catalog)};\n`);
console.log(`OK  ${OUT} e ${SERVER_OUT}: ${catalog.characters.length} personagens, ${catalog.weapons.length} armas, ${catalog.memories.length} memórias, ${catalog.matrix.length} ressonâncias de arma, ${catalog.pages.length} páginas.`);
