#!/usr/bin/env node
// Gives every page its own link preview. Discord and similar apps don't run app.js, so they only see the HTML of the address:
// this writes a copy of index.html with the title, description and image of each page to .deploy/<address>.html, which is also
// how the address gets served. The text comes from the site data, so new teams and characters get theirs by themselves.
// tools/deploy.mjs runs it after copying the site. A page missing from this list would answer with 404.html.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const STAGE = join(ROOT, ".deploy");
const SITE = "https://dominiko.app";
const read = file => readFileSync(join(ROOT, file), "utf8");
// app.js touches the page right after its data, so only the part before this line can run outside a browser
const app = read("app.js"), dataEnd = app.indexOf("const $ = (s, r = document)");
if (dataEnd < 0) throw new Error("não achei o fim dos dados no app.js; atualize dataEnd em tools/make-embeds.mjs");
const names = "CLASS_INFO, COMPS, PAGES, TEAM_LISTS, ENERGY, MEMORY_TABS, MEMORY_EFFECTS, MEMORY_RELEASE, MEMORY_STATS, WEAPONS, WEAPON_STATS, RESONANCE_EFFECTS, CUB_SKILLS, EXTRA_CUBS, CONSTRUCTS, CHARACTER_SKILLS, TIMELINE, CHARS, WEAPON_RES, memFile, FIVE_STAR_WEAPON_OWNERS, WEAPON_TYPE_EXTRA, WEAPON_RELEASE_FRAME, MEMORY_PATCH, SIGNATURE_MEMORY, FRAME_PATCH";
const { CLASS_INFO, COMPS, PAGES, TEAM_LISTS, ENERGY, MEMORY_TABS, MEMORY_EFFECTS, MEMORY_RELEASE, MEMORY_STATS, WEAPONS, WEAPON_STATS, RESONANCE_EFFECTS, CUB_SKILLS, EXTRA_CUBS, CONSTRUCTS, CHARACTER_SKILLS, TIMELINE, CHARS, WEAPON_RES, memFile, FIVE_STAR_WEAPON_OWNERS, WEAPON_TYPE_EXTRA, WEAPON_RELEASE_FRAME, MEMORY_PATCH, SIGNATURE_MEMORY, FRAME_PATCH } =
  vm.runInNewContext(`${["data/assets-data.js", "data/skills-data.js", "data/timeline-data.js"].map(read).join("\n")}\n${app.slice(0, dataEnd)}\n;({ ${names} })`);

// Same as in app.js
const slug = s => s.toLowerCase().replace(/\s+/g, "-");
const linkId = s => slug(s).replace(/[^a-z0-9-]/g, "");
const charId = name => linkId(name.replace(":", ""));
const constructId = name => linkId(name.split(":").at(-1).trim());
const fileName = src => src.split("/").pop().replace(/\.\w+$/, "").replace(/^(Memoria|CUB) - /, "").replace(/ (HD|1-4|2-5|3-6)$/, "");
const memoryName = piece => piece.startsWith("assets/") ? fileName(piece) : piece;
function memorySummary(memories) {
  const count = new Map();
  for (const piece of memories) count.set(memoryName(piece), (count.get(memoryName(piece)) || 0) + 1);
  return [...count].map(([name, pieces]) => `${pieces}× ${name}`).join(" · ");
}

const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;
const teamsOf = id => COMPS[id].variants || [{ id, cards: COMPS[id].cards }];
// Every card of every team on a page, as characters() in app.js counts them
const builds = Object.entries(PAGES).flatMap(([path, ids]) => ids.flatMap(id => teamsOf(id).flatMap(team =>
  team.cards.map(card => ({ path, team: COMPS[id].name, card })))));
const characters = [...new Map(builds.map(({ card }) => [card.name, card])).values()].map(({ name, portrait }) =>
  ({ name, portrait, builds: builds.filter(b => b.card.name === name) }));
// A card can borrow another character's CUB as a placeholder, so the owner is the character named after the folder of the art
const cubs = [...new Map(builds.filter(({ card }) => card.construct?.split("/").at(-2) === charId(card.name)).map(({ card }) =>
  [fileName(card.construct), { name: fileName(card.construct), owner: card.name, rank: "S", element: CONSTRUCTS[card.name]?.[1] || "", art: card.construct }])).values()];
// The CUBs no build uses yet
for (const [name, owner, rank, element, dir, , ext = "png"] of EXTRA_CUBS) if (!cubs.some(c => c.name === name)) cubs.push({ name, owner, rank, element, art: `${dir}/CUB - ${name}.${ext}` });

// The file has to exist, or the card would show a broken picture. Discord keeps a preview picture per URL, so new art needs a new file name
const DEFAULT_IMAGE = "assets/embed-icon-4.png";
function image(...options) {
  const found = options.find(src => src && existsSync(join(ROOT, src)));
  if (!found) console.warn(`AVISO  sem imagem para o embed: ${options.filter(Boolean).join(", ") || "(vazio)"}`);
  return found || DEFAULT_IMAGE;
}
// The light square thumbnail of the home page, or the full art when there is none
const portrait = ({ name, portrait: art }) => image(`assets/home/${slug(name.replace(":", ""))}.jpg`, art);
const constructPortrait = name => `${CHARS}/${charId(name)}/Awaken - ${name.replace(":", "").trim()}.webp`;
const memoryArt = ([name, , ext]) => ext ? memFile(name, "1-4") : "";
const weaponArt = ([, , , file]) => file ? (file.startsWith("assets/") ? file : `${CHARS}/${file}`) : "";

const pages = new Map();
// The color marks of tools/fetch-colors.mjs ([r]...[/r], [b]...[/b]) never reach a link preview
// canonical: the address search engines should list when two addresses show the same page. links: [text, path] pairs written
// under the description, so crawlers that don't run app.js still reach the pages it links to
// description: the text of the page. card: the link preview, only what matters at a glance (the whole description when
// none is given). search: the one sentence of search results, which names the game (the description when none is given)
const unmark = text => text.replace(/\[\/?[rb]\]/g, "");
const add = (path, title, description, picture = DEFAULT_IMAGE, { canonical = path, links = [], card = description, search = "" } = {}) =>
  pages.set(path, { title, description: unmark(description), card: unmark(card), search: unmark(search), picture, canonical, links });
// After the title of every page but the home, in search results and the browser tab (app.js and server/page-meta.js write the same)
const SUFFIX = " | Dominik PGR";
const GAME = "Punishing: Gray Raven";
const releaseOf = name => CONSTRUCTS[name]?.[0] ?? 0;
const article = word => /^[AEFHILMNORSX](-|$)|^[AEIOU]/.test(word) ? "an" : "a";
const constructLinks = names => names.map(name => [name, `constructs/${constructId(name)}`]);
const teamListOf = effect => Object.keys(TEAM_LISTS).find(kind => kind !== "energy" && TEAM_LISTS[kind].items.includes(effect));
// "Signature - Lotus Flurry" is listed under Signature already
const skillName = name => name.replace(/^(Signature|Leader) - /, "");
// "A · B · C (+4 more)", at most max names
const some = (list, max) => `${list.slice(0, max).join(" · ")}${list.length > max ? ` (+${list.length - max} more)` : ""}`;

/* ---------- teams ---------- */
const roster = cards => cards.map(c => `${c.name}${c.role.includes("captain") ? " (Captain)" : ""}${c.memories ? ` - ${memorySummary(c.memories)}` : ""}`).join("\n");
const teamImage = cards => portrait(cards.find(c => c.role.includes("captain")) || cards[0]);
for (const [kind, { items, label }] of Object.entries(TEAM_LISTS)) for (const item of items) {
  const path = `${kind}/${slug(item)}`, ids = PAGES[path] || [];
  const what = kind === "energy" ? `${item} energy` : `the ${item} ${label.toLowerCase()}`;
  // The frames of this energy or effect, newest first
  const frames = Object.keys(CONSTRUCTS).filter(name => CONSTRUCTS[name][kind === "energy" ? 1 : 4] === item).sort((a, b) => releaseOf(b) - releaseOf(a));
  if (!ids.length) {
    // Teams come from the Team Builder after the page loads, so this text can't count them
    const sRank = frames.filter(name => CONSTRUCTS[name][3] === "S");
    add(path, `${item} Teams`, [`${GAME} teams for ${what}, made by players`,
      "Lineups with memories, weapons, resonances and C.U.B.s",
      sRank.length && `S-Rank: ${some(sRank, 8)}`].filter(Boolean).join("\n"),
      image(`assets/${kind === "energy" ? "energy-type" : "effects"}/${item}.png`), { links: constructLinks(frames), card: "Teams made by players",
      search: `${GAME} ${item} teams made by players, with memories, weapons, resonances and C.U.B.s.` });
    continue;
  }
  // The page lists every build; the newest composition comes first
  const count = ids.reduce((sum, id) => sum + teamsOf(id).length, 0), [first] = teamsOf(ids[0]);
  add(path, `${item} Teams`, `${plural(count, "team")} for ${what}, with memories, weapons and resonances\nNewest: ${COMPS[ids[0]].name}\n▸ ${first.cards.map(c => c.name).join(" · ")}`, teamImage(first.cards));
  for (const id of ids) {
    const { name, variants } = COMPS[id];
    const teamPage = (linkPart, team) => add(`${path}/${linkPart}`, [name, team.name].filter(Boolean).join(" · "), `${item} team\n${roster(team.cards).split("\n").map(line => `▸ ${line}`).join("\n")}`, teamImage(team.cards));
    // A link to a composition with variants opens the first one
    if (variants) teamPage(id, variants[0]);
    for (const team of teamsOf(id)) teamPage(team.id, team);
  }
}

/* ---------- constructs ---------- */
const builtByName = new Map(characters.map(ch => [ch.name, ch]));
const constructRoster = Object.keys(CONSTRUCTS).map(name => builtByName.get(name) || ({ name, portrait: constructPortrait(name), builds: [] }));
const newestConstructs = [...constructRoster].sort((a, b) => releaseOf(b.name) - releaseOf(a.name));
add("constructs", "Constructs", `${plural(constructRoster.length, "construct")} of ${GAME}, filtered by Energy, class, rank and Effect\nNewest: ${newestConstructs.slice(0, 3).map(c => c.name).join(" · ")}`, portrait(newestConstructs[0]), { links: constructLinks(newestConstructs.map(c => c.name)), card: `${plural(constructRoster.length, "construct")}\nNewest: ${newestConstructs[0].name}`,
  search: `All ${constructRoster.length} constructs of ${GAME}, by Energy, class, rank and Effect.` });
for (const ch of constructRoster) {
  const [, element, type, rank, effect] = CONSTRUCTS[ch.name];
  // As frameWeapon in app.js: its own row, or one listed for it in FIVE_STAR_WEAPON_OWNERS, the 6-star one first
  const ownWeapons = WEAPONS.filter(w => w[0] === ch.name || FIVE_STAR_WEAPON_OWNERS[w[1]] === ch.name);
  const weapon = ownWeapons.find(w => w[5] === 6 || /\/6stars\//.test(w[3])) || ownWeapons[0], cub = cubs.find(c => c.owner === ch.name);
  // Rank, class, Energy and Effect, then the signature weapon (with its stars) and the C.U.B.
  const weaponStars = weapon && (weapon[5] || Number(weapon[3].match(/\/(\d)stars\//)?.[1]) || 6);
  const description = [
    [`${rank}-Rank`, type, element, effect].filter(Boolean).join(" · "),
    weapon && `${weaponStars}★ Weapon: ${weapon[1]}`,
    cub && `C.U.B.: ${cub.name}`
  ].filter(Boolean).join("\n");
  const skills = CHARACTER_SKILLS[ch.name] || [];
  const home = `constructs/${constructId(ch.name)}`;
  const links = [[`${ch.name} skills`, `assets/skill/${charId(ch.name)}`], weapon && [weapon[1], `assets/weapon/${linkId(weapon[1])}`],
    cub && [`${cub.name} C.U.B.`, `assets/cub/${linkId(cub.name)}`], [`${element} teams`, `energy/${slug(element)}`],
    effect && teamListOf(effect) && [`${effect} teams`, `${teamListOf(effect)}/${slug(effect)}`]].filter(Boolean);
  const has = ["Skills", weapon && "weapon"].filter(Boolean);
  const search = `${has.length > 1 ? `${has.slice(0, -1).join(", ")} and ${has.at(-1)}` : has[0]} for ${ch.name}, ${article(rank)} ${rank}-Rank ${[element, type].filter(Boolean).join(" ")} in ${GAME}.`;
  add(home, ch.name, description, portrait(ch), { links, search });
  // Older addresses of the same page
  add(`character/${charId(ch.name)}`, ch.name, description, portrait(ch), { canonical: home, links, search });
  add(`character/${constructId(ch.name)}`, ch.name, description, portrait(ch), { canonical: home, links, search });
  // The active skills and the core passive, one per line ("Red Orb: Thundering Rush"); passives by rank and Leap skills only as a count
  const main = skills.filter(([kind]) => !/Rank|Leap|Leader|Class|Awakening/.test(kind)).map(([kind, name]) => `▸ ${kind}: ${skillName(name)}`);
  const extra = skills.length - main.length;
  add(`assets/skill/${charId(ch.name)}`, `${ch.name} Skills`, skills.length ? [`${element} · ${GAME}`, ...main, extra && `+ ${plural(extra, "more passive")}`].filter(Boolean).join("\n") : `Skills of ${ch.name} in ${GAME}.`, portrait(ch), { links: [[ch.name, home]], card: [`${rank}-Rank`, type, element, effect].filter(Boolean).join(" · "),
    search: `Every skill of ${ch.name} in ${GAME}, with its full description.` });
}

/* ---------- assets ---------- */
// The list pages of Assets and their tabs. The newest items are the ones with the highest release number
function listPages(base, single, title, tabs, count, summary, release, nameOf, artOf) {
  for (const [tab, items] of tabs) {
    const sorted = [...items].sort((a, b) => release(b) - release(a));
    const newest = sorted.slice(0, 3).map(nameOf).join(" · ");
    const card = [count(items.length), sorted.length && `Newest: ${nameOf(sorted[0])}`].filter(Boolean).join("\n");
    const art = sorted.map(artOf).find(Boolean);
    const page = [tab === "All" ? title : `${tab} ${title}`, `${count(items.length)}, ${summary}${newest ? `\nNewest: ${newest}` : ""}`, art ? image(art) : DEFAULT_IMAGE];
    const links = sorted.map(item => [nameOf(item), `assets/${single}/${linkId(nameOf(item))}`]);
    const search = `${GAME} ${tab === "All" ? "" : `${tab} `}${title}: ${count(items.length)}, ${summary}.`;
    if (tab === "All") add(`assets/${base}`, ...page, { card, links, search });
    // The All tab shows the same list as the page without a tab
    add(`assets/${base}/${slug(tab)}`, ...page, { card, links, search, canonical: tab === "All" ? `assets/${base}` : `assets/${base}/${slug(tab)}` });
  }
}

const memories = Object.values(MEMORY_TABS).flat();
// By patch, as on the page, then MEMORY_RELEASE (the page also puts the rarer set first; only the three newest names use this)
const framePatch = frame => FRAME_PATCH[frame] || TIMELINE.find(c => c.name === frame)?.patch;
// A patch's place: the earliest release (CONSTRUCTS) of its frames, as patchIndex in app.js
const patchRelease = {};
for (const frame of Object.keys(CONSTRUCTS)) {
  const own = framePatch(frame), release = CONSTRUCTS[frame][0];
  if (own && !(patchRelease[own] <= release)) patchRelease[own] = release;
}
const signatureOwner = Object.fromEntries(Object.entries(SIGNATURE_MEMORY).map(([frame, memory]) => [memory, frame]));
const memoryPatch = name => MEMORY_PATCH[name] || framePatch(signatureOwner[name]);
const memoryRelease = ([name]) => (patchRelease[memoryPatch(name)] ?? -1) * 1e5 + (MEMORY_RELEASE[name] ?? 0);
listPages("memories", "memory", "Memories", [["All", memories], ...Object.entries(MEMORY_TABS)], count => plural(count, "memory set"), "sortable by ATK, DEF, CRIT and HP, each with its set bonuses", memoryRelease, ([name]) => name, memoryArt);
for (const set of memories) {
  const [name, boost] = set, [ATK, DEF, CRIT, HP] = MEMORY_STATS[name];
  const bonuses = MEMORY_EFFECTS[name].map((text, i) => `▸ ${(i + 1) * 2}-piece: ${text}`).join("\n");
  add(`assets/memory/${linkId(name)}`, `${name} Memory`, `${boost}\nATK ${ATK ?? "?"} · DEF ${DEF ?? "?"} · CRIT ${CRIT ?? "?"} · HP ${HP ?? "?"}\n${bonuses}`, memoryArt(set) ? image(memoryArt(set)) : DEFAULT_IMAGE, { card: `${boost}\n${bonuses}`,
    search: `Set bonuses and stats of the ${name} memory in ${GAME}.` });
}

// As weaponRows in app.js: a weapon goes in its frame's element tab (its row's owner, or the one FIVE_STAR_WEAPON_OWNERS lists);
// one with no frame goes in the tab of every element whose frames use its type
const weaponOwnerOf = ([owner, name]) => owner || FIVE_STAR_WEAPON_OWNERS[name];
const frameType = frame => WEAPONS.find(w => weaponOwnerOf(w) === frame)?.[2] || WEAPON_TYPE_EXTRA[frame];
const weaponTabs = [["All", WEAPONS], ...ENERGY.map(e => {
  const types = new Set(Object.keys(CONSTRUCTS).filter(frame => CONSTRUCTS[frame][1] === e).map(frameType).filter(Boolean));
  return [e, WEAPONS.filter(w => weaponOwnerOf(w) ? CONSTRUCTS[weaponOwnerOf(w)]?.[1] === e : types.has(w[2]))];
})];
// In one release the rarer weapon comes first, as on the page
listPages("weapons", "weapon", "Weapons", weaponTabs, count => plural(count, "weapon"), "sortable by ATK and CRIT, each with its effect",
  w => releaseOf(weaponOwnerOf(w) || WEAPON_RELEASE_FRAME[w[1]]) + (w[5] || Number(w[3].match(/\/(\d)stars\//)?.[1]) || 6) / 10, ([, name]) => name, weaponArt);
for (const weapon of WEAPONS) {
  const [owner, name, type, file = "", effect, rank] = weapon, [ATK, CRIT] = WEAPON_STATS[name];
  // Signature weapons are 6 stars unless their art sits in another stars folder
  const stars = rank || Number(file.match(/\/(\d)stars\//)?.[1]) || 6, user = owner || FIVE_STAR_WEAPON_OWNERS[name];
  const head = [`${stars}★ ${type || "Weapon"}`, user && `Signature weapon of ${user}`].filter(Boolean).join(" · ");
  const bonus = effect && `▸ ${effect}`;
  add(`assets/weapon/${linkId(name)}`, name, [head, `ATK ${ATK ?? "?"} · CRIT ${CRIT ?? "?"}`, bonus].filter(Boolean).join("\n"),
    weaponArt(weapon) ? image(weaponArt(weapon)) : DEFAULT_IMAGE, { card: [head, bonus].filter(Boolean).join("\n"),
    search: `Stats and effect of ${name}, a ${stars}★ ${type || "weapon"} in ${GAME}.` });
}

const resonances = Object.entries(RESONANCE_EFFECTS);
add("assets/resonances", "Weapon Resonance", `${plural(resonances.length, "weapon resonance")} and what each one does\n▸ ${resonances.map(([name]) => name).join(" · ")}`, image(WEAPON_RES(resonances[0][0])), { card: plural(resonances.length, "weapon resonance"),
  links: resonances.map(([name]) => [name, `assets/resonance/${linkId(name)}`]), search: `Every weapon resonance of ${GAME} and what each one does.` });
for (const [name, effect] of resonances) {
  add(`assets/resonance/${linkId(name)}`, name, `Weapon Resonance · ${GAME}\n▸ ${effect}`, image(WEAPON_RES(name)), { card: effect, search: `What the ${name} weapon resonance does in ${GAME}.` });
}

// The Classes page: what each class does, from CLASS_INFO
const classes = Object.entries(CLASS_INFO);
add("assets/classes", "Classes", `${classes.length} classes of ${GAME} and what each one does
${classes.filter(([, { text }]) => text).map(([name, { text }]) => `${name}: ${text}`).join("\n")}`,
  image("assets/classes/Attacker.png"), { card: classes.map(([name]) => name).join(" · "), search: `The ${classes.length} classes of ${GAME} and what each one does.` });

listPages("cubs", "cub", "C.U.B.s", [["All", cubs], ...ENERGY.map(e => [e, cubs.filter(cub => cub.element === e)])], count => `${count} C.U.B.${count === 1 ? "" : "s"}`, "each with its skills", cub => releaseOf(cub.owner), cub => cub.name, cub => cub.art);
for (const cub of cubs) {
  const skills = CUB_SKILLS[cub.art.split("/").at(-2)] || [];
  // The first entry holds both active skills, as "Thunder Surge: Lightning / Wheel Drift: Lightning"
  const [actives, ...passives] = skills.map(([name]) => name);
  const head = `${cub.element} · ${cub.owner ? `C.U.B. of ${cub.owner}` : `Rank ${cub.rank} C.U.B.`}`;
  add(`assets/cub/${linkId(cub.name)}`, `${cub.name} C.U.B.`, [
    head,
    actives && `▸ Active: ${actives.split(" / ").map(name => name.replace(/: \w+$/, "")).join(" · ")}`,
    passives.length && `▸ Passives: ${passives.join(" · ")}`
  ].filter(Boolean).join("\n"), image(cub.art), { card: head, search: `Skills of the ${cub.name} C.U.B. in ${GAME}.` });
}

/* ---------- tools ---------- */
// The Teams page (/teams): every Energy and Effect page, as the grid of the home
add("teams", "Teams", `${GAME} teams made by players for every Energy, Derivative Effect and Special Derivative Effect
${Object.values(TEAM_LISTS).map(({ items }) => items.join(" · ")).join("\n")}`,
  DEFAULT_IMAGE, { links: Object.entries(TEAM_LISTS).flatMap(([kind, { items }]) => items.map(item => [`${item} Teams`, `${kind}/${slug(item)}`])), card: "Teams made by players, by Energy and Effect",
    search: `${GAME} teams made by players for every Energy and Effect.` });
// The Assets page (/assets): links to every list above
add("assets", "Assets", `Constructs, memories, weapons, weapon resonances and C.U.B.s of ${GAME}
${[`${plural(Object.keys(CONSTRUCTS).length, "construct")}`, `${plural(memories.length, "memory set")}`, `${plural(WEAPONS.length, "weapon")}`, `${plural(resonances.length, "weapon resonance")}`, `${cubs.length} C.U.B.s`].join(" · ")}`,
  DEFAULT_IMAGE, { links: [["Constructs", "constructs"], ["Memories", "assets/memories"], ["Weapons", "assets/weapons"], ["Weapon Resonance", "assets/resonances"], ["C.U.B.s", "assets/cubs"], ["Classes", "assets/classes"]], card: "Constructs, memories, weapons, resonances and C.U.B.s",
    search: `Constructs, memories, weapons, weapon resonances and C.U.B.s of ${GAME}.` });
add("calculator", "Planner", "Plan your Black Cards across upcoming patches\nAdd up the cost of the passes you pick\nCheck your pull odds on any banner, including how often pity triggers", image("assets/calculator/black-card.png"), { card: "Black Card budget and pull odds", search: `Plan your Black Cards and check pull odds for ${GAME}.` });
const sFrames = TIMELINE.filter(c => c.rank === "S" && !c.collab), newestFrame = sFrames.at(-1);
add("timeline", "Meta Timeline", `How long each of ${sFrames.length} S-Rank frames held its place in the meta before a newer one replaced it\nRankings, class averages and a replacement watch\nNewest: ${newestFrame.name}`, image(newestFrame.head), { card: "How long each S-Rank frame stayed in the meta", search: `How long each S-Rank frame of ${GAME} stayed in the meta.` });
add("editor", "Team Builder", "Put a full team together from the site's characters, memories and resonances\nSee its cards as the site shows them\nShare it as a link or an image, or publish it on the site", DEFAULT_IMAGE, { card: "Build, share and publish teams", search: `${GAME} team builder: put a team together, share it or publish it.` });
/* ---------- game modes ---------- */
// Names and art as ROUND_MODES in app.js; the texts come from data/modes-data.js.
// Only Warzone, Phantom Pain Cage and Norman Revival Plan are published for now (MODES_DRAFT in app.js, switched off by tools/deploy.mjs): the other modes and /one-time
// get no page here, and their menu links (data-draft in index.html) come out of the template. The /modes index lists the live ones.
// To publish another, add its key here (and to MODES_PUBLISHED in app.js); the /modes index and /one-time come back once all four are in
const MODES_LIVE = ["warzone", "ppc", "nrp"];
const { MODES_INFO, WARZONE_ZONES, WARZONE_SUPPORTS, PPC_BOSSES, ONE_TIME } = vm.runInNewContext(`${read("data/modes-data.js")}\n;({ MODES_INFO, WARZONE_ZONES, WARZONE_SUPPORTS, PPC_BOSSES, ONE_TIME })`);
const MODE_LIST = [["warzone", "warzone", "Warzone"], ["ppc", "phantom-pain-cage", "Phantom Pain Cage"], ["nrp", "norman-revival-plan", "Norman Revival Plan"], ["clash", "clash-reflection", "Clash Reflection"]];
const modeLinks = MODE_LIST.filter(([key]) => MODES_LIVE.includes(key)).map(([, path, name]) => [name, `modes/${path}`]);
// The /modes index is the page of the Game Modes group of the side menu, so it is always published, with the modes already live
const allModes = MODES_LIVE.length === MODE_LIST.length;
add("modes", "Game Modes", `Rules, effects and rewards of the ${GAME} modes that come back every week or two${allModes ? ", and a checklist of the rewards you only get once" : ""}\n▸ ${modeLinks.map(([name]) => name).join(" · ")}`,
  image("assets/icons/warzone.png"), { links: [...modeLinks, ...allModes ? [["One-Time Rewards", "one-time"]] : []], card: modeLinks.map(([name]) => name).join(" · "),
    search: `Rules, effects and rewards of the ${GAME} game modes.` });
const modeExtra = {
  warzone: `Zones: ${some(WARZONE_ZONES.list.map(z => z.area), 6)}\nFull-Realm Support: ${some(WARZONE_SUPPORTS.list.map(s => s.name), 6)}`,
  ppc: `Ultimate bosses: ${some(PPC_BOSSES.list.map(b => b.name.replace(/"/g, "")), 6)}`
};
// The card of each mode, from its summary in data/modes-data.js
const modeCard = {
  warzone: "Endless waves against the clock, two zones a week",
  ppc: "Boss fights scored on time and HP, three bosses a week",
  nrp: "Mines for Tantalum Ore, which buys C.U.B. parts"
};
for (const [key, path, name] of MODE_LIST.filter(([key]) => MODES_LIVE.includes(key))) {
  const info = MODES_INFO[key];
  add(`modes/${path}`, name, [`${info.summary}`, `Unlock: ${info.unlock}`, modeExtra[key]].filter(Boolean).join("\n"), image(`assets/calculator/mode-${key}.png`),
    { links: [...pages.has("modes") ? [["Game Modes", "modes"]] : [], ...modeLinks.filter(([, link]) => link !== `modes/${path}`), ["Planner", "calculator"]], card: modeCard[key], search: `${name} in ${GAME}: rules, effects and rewards.` });
}
const oneTimeBc = ONE_TIME.flatMap(set => set.items).reduce((sum, item) => sum + (item.bc || 0), 0);
if (MODES_LIVE.length === MODE_LIST.length) add("one-time", "One-Time Rewards", `Checklist of the ${GAME} rewards paid only once: ${oneTimeBc.toLocaleString("en-US")} Black Cards and more from the story, challenges and starting missions\n▸ ${ONE_TIME.map(set => set.title).join(" · ")}`,
  image("assets/calculator/black-card.png"), { links: [["Game Modes", "modes"]], card: "Checklist of one-time rewards" });
// One page per post (data/updates-data.js): the card shows its badge and date
const UPDATES = vm.runInNewContext(`${read("data/updates-data.js")}\n;UPDATES`);
for (const post of UPDATES) add(`news/${post.id}`, post.title, post.summary, DEFAULT_IMAGE,
  { card: `${post.type} · ${new Date(`${post.date}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}`, links: [["News", "news"]] });
add("news", "News", "Changes made to Dominik, post by post: new pages, tools, builds and fixes", DEFAULT_IMAGE, { card: "What's new on Dominik", links: UPDATES.map(post => [post.title, `news/${post.id}`]), search: "What's new on Dominik, a Punishing: Gray Raven fan site." });
add("update-notes/summary", "Update Notes · Summary", `Every patch of the ${GAME} Global and China servers in short: new characters, Leaps and the changes to game systems and modes`, DEFAULT_IMAGE, { card: "Every patch in short, Global and China" });
add("update-notes", "Update Notes", `The full update notes of every ${GAME} patch, Global and China`, DEFAULT_IMAGE, { card: "Full patch notes, Global and China" });
add("privacy", "Privacy", "How Dominik handles your data: what logging in with Discord shares, the cookies, how long things are kept, and your rights under the LGPD and the GDPR", DEFAULT_IMAGE, { card: "How Dominik handles your data" });
add("account", "Account", "Your Dominik account: your teams, and your data to download or erase", DEFAULT_IMAGE, { card: "Your teams and your data" });
add("admin", "Admin panel", "Moderation of the teams published on Dominik.", DEFAULT_IMAGE);
add("credits", "Credits", "Questions, suggestions and corrections are welcome on Discord (crazy117)\nData and art sources are credited on this page", image("assets/credits/crazy117.png"), { card: "Contact: crazy117 on Discord", search: `Contact and credits of Dominik, a ${GAME} fan site.` });

/* ---------- writing ---------- */
const attr = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/\n/g, "&#10;");
// Left to Discord, a long text is cut in the middle of a word. Whole lines go first; the last one is cut at a word only when
// enough of it fits to be worth reading, so a card never ends on a stub like "4-piece: When…"
const MAX_TEXT = 300, MIN_PART = 60;
function clip(text) {
  if (text.length <= MAX_TEXT) return text;
  let out = "";
  for (const line of text.split("\n")) {
    const next = out ? `${out}\n${line}` : line;
    if (next.length <= MAX_TEXT) { out = next; continue; }
    const room = MAX_TEXT - (out ? out.length + 1 : 0) - 1;
    if (room >= MIN_PART || !out) out = `${out ? `${out}\n` : ""}${line.slice(0, room + 1).replace(/\s+\S*$/, "")}…`;
    break;
  }
  return out;
}
// Menu links of pages still being built (data-draft) stay out of the published pages
// Scripts and the stylesheet get ?v=<hash of the published file>: each deploy gives them new addresses, so a browser can never pair an old app.js
// (kept by its cache) with new data or a new page. The hash comes from .deploy when the deploy already copied the file there (app.js is edited on the way)
const stamp = file => createHash("sha1").update(readFileSync(existsSync(join(STAGE, file)) ? join(STAGE, file) : join(ROOT, file))).digest("hex").slice(0, 8);
const versioned = page => page.replace(/(<script src="|<link rel="stylesheet" href=")([^"?:]+\.(?:js|css))"/g, (_, start, file) => `${start}${file}?v=${stamp(file)}"`);
const template = versioned(read("index.html").replace(/^.*\sdata-draft[\s>].*\r?\n/gm, ""));
function swap(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`tag não encontrada no index.html: ${pattern}`);
  return html.replace(pattern, () => value);
}
const meta = (key, name, value) => [new RegExp(`<meta ${key}="${name}" content="[^"]*">`), `<meta ${key}="${name}" content="${attr(value)}">`];
const html = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
// What the page says before app.js runs, for search engines and AI crawlers that read only the HTML. app.js replaces it with the page
function body(title, description, links, search = "") {
  // A page whose text never names the game starts with its search sentence
  if (search && !description.includes(GAME)) description = `${search}\n${description}`;
  const lines = description.split("\n").map(line => `<p>${html(line)}</p>`).join("");
  const list = links.length ? `<ul>${links.map(([text, path]) => `<li><a href="/${encodeURI(path)}">${html(text)}</a></li>`).join("")}</ul>` : "";
  return [/<main id="main"><\/main>/, `<main id="main"><div class="page prerender"><h1>${html(title)}</h1>${lines}${list}</div></main>`];
}
const fingerprints = new Map();
const fingerprint = file => fingerprints.get(file) ?? fingerprints.set(file, createHash("sha1").update(readFileSync(join(ROOT, file))).digest("hex").slice(0, 8)).get(file);
const canonicalTag = path => [/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${SITE}/${encodeURI(path)}">`];
// The bullets are for the card: search results and the text of the page go without them
const plain = text => text.replace(/▸ /g, "");
// The address of a picture: replaced art gets a new one by itself (fingerprint above).
// A white icon with a black copy in assets/whatsapp/ (tools/whatsapp-icons.py) goes through /embed/<path>, where
// functions/embed/[[path]].js gives WhatsApp, which paints transparency white, the black one
function pictureUrl(picture) {
  const rel = picture.replace(/^assets\//, ""), black = `assets/whatsapp/${rel}`;
  if (rel !== picture && existsSync(join(ROOT, black))) return `${SITE}/embed/${encodeURI(rel)}?v=${fingerprint(picture).slice(0, 4)}${fingerprint(black).slice(0, 4)}`;
  return `${SITE}/${encodeURI(picture)}?v=${fingerprint(picture)}`;
}
function pageHtml(path, { title, description, card, search, picture, canonical, links }) {
  const tags = [
    [/<title>[^<]*<\/title>/, `<title>${attr(title)}${SUFFIX}</title>`],
    canonicalTag(canonical),
    body(title, plain(description), links, search),
    // Search results show one line, so the line breaks only stay in the card
    meta("name", "description", search || plain(clip(description)).replace(/\n/g, " / ")),
    meta("property", "og:title", title),
    meta("property", "og:description", clip(card)),
    meta("property", "og:url", `${SITE}/${path}`),
    // Discord keeps a preview picture per URL, so the address carries a fingerprint of the file: replaced art gets a new address by itself
    meta("property", "og:image", pictureUrl(picture)),
    meta("property", "og:image:alt", title),
    // The site name for Google belongs to the home page only
    [/<script type="application\/ld\+json">.*<\/script>\r?\n/, ""],
    // These describe the logo of the home page
    ...["type", "width", "height"].map(field => [new RegExp(`<meta property="og:image:${field}" content="[^"]*">\\r?\\n`), ""])
  ];
  return tags.reduce((html, [pattern, value]) => swap(html, pattern, value), template);
}
// tools/whatsapp-icons.py asks for the pictures with --list, before any page is written
if (process.argv.includes("--list")) {
  process.stdout.write(JSON.stringify([...new Set([DEFAULT_IMAGE, ...[...pages.values()].map(page => page.picture)])]));
  process.exit(0);
}
for (const [path, page] of pages) {
  const file = join(STAGE, `${path}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, pageHtml(path, page));
}
// The home page keeps its own card and gets the links of the teams menu, which app.js builds
const teamLinks = Object.entries(TEAM_LISTS).flatMap(([kind, { items }]) => items.map(item => [`${item} Teams`, `${kind}/${slug(item)}`]));
const toolLinks = ["constructs", "teams", "assets", "assets/memories", "assets/weapons", "assets/resonances", "assets/cubs", "assets/classes", "editor", "calculator", "timeline", ...["modes", "one-time", ...modeLinks.map(([, path]) => path)].filter(path => pages.has(path)), "update-notes", "update-notes/summary", "news"].map(path => [pages.get(path).title, path]);
// The text of the page is the long description; the card of index.html (og:description) is the short one
const homeText = template.match(/<meta name="description" content="([^"]*)">/)[1].replace(/&#10;/g, "\n").replace(/&amp;/g, "&");
const homeTitle = template.match(/<title>([^<]*)<\/title>/)[1].replace(/&amp;/g, "&");
const homeTags = [body(homeTitle, plain(homeText), [...teamLinks, ...toolLinks]), meta("property", "og:image", pictureUrl(DEFAULT_IMAGE))];
writeFileSync(join(STAGE, "index.html"), homeTags.reduce((html, [pattern, value]) => swap(html, pattern, value), template));
// The picture of each character's card, the one of its construct page: a community team's card shows its focus character
// (server/team-page.js reads this file, as the teams have no file of their own)
const characterCards = Object.fromEntries(Object.keys(CONSTRUCTS).map(name => [name, pictureUrl(pages.get(`constructs/${constructId(name)}`).picture)]));
mkdirSync(join(STAGE, "embed"), { recursive: true });
writeFileSync(join(STAGE, "embed", "characters.json"), JSON.stringify(characterCards));
// The published sitemap: every page under its main address, the items of Assets included. The sitemap.xml of the root
// (tools/make-sitemap.mjs) is the shorter list tools/smoke.mjs opens
const listed = ["", ...[...pages].filter(([path, page]) => page.canonical === path && !["account", "admin"].includes(path)).map(([path]) => path)];
writeFileSync(join(STAGE, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${
  listed.map(path => `  <url><loc>${SITE}/${encodeURI(path).replace(/&/g, "&amp;")}</loc></url>`).join("\n")}\n</urlset>\n`);
console.log(`${pages.size} páginas com embed próprio em .deploy, ${listed.length} no sitemap`);
