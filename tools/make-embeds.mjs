#!/usr/bin/env node
// Gives every page its own link preview. Discord and similar apps don't run app.js, so they only see the HTML of the address:
// this writes a copy of index.html with the title, description and image of each page to .deploy/<address>.html, which is also
// how the address gets served. The text comes from the site data, so new teams and characters get theirs by themselves.
// tools/deploy.mjs runs it after copying the site. A page missing from this list would answer with 404.html.
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const STAGE = join(ROOT, ".deploy");
const SITE = "https://dominiko.pages.dev";
const read = file => readFileSync(join(ROOT, file), "utf8");
// app.js touches the page right after its data, so only the part before this line can run outside a browser
const app = read("app.js"), dataEnd = app.indexOf("const $ = (s, r = document)");
if (dataEnd < 0) throw new Error("não achei o fim dos dados no app.js; atualize dataEnd em tools/make-embeds.mjs");
const names = "CLASS_INFO, COMPS, PAGES, TEAM_LISTS, ENERGY, MEMORY_TABS, MEMORY_EFFECTS, MEMORY_RELEASE, MEMORY_STATS, WEAPONS, WEAPON_STATS, RESONANCE_EFFECTS, CUB_SKILLS, EXTRA_CUBS, CONSTRUCTS, CHARACTER_SKILLS, TIMELINE, CHARS, WEAPON_RES, memFile, FIVE_STAR_WEAPON_OWNERS, WEAPON_TYPE_EXTRA, WEAPON_RELEASE_FRAME, MEMORY_PATCH, SIGNATURE_MEMORY, FRAME_PATCH, COMBOS";
const { CLASS_INFO, COMPS, PAGES, TEAM_LISTS, ENERGY, MEMORY_TABS, MEMORY_EFFECTS, MEMORY_RELEASE, MEMORY_STATS, WEAPONS, WEAPON_STATS, RESONANCE_EFFECTS, CUB_SKILLS, EXTRA_CUBS, CONSTRUCTS, CHARACTER_SKILLS, TIMELINE, CHARS, WEAPON_RES, memFile, FIVE_STAR_WEAPON_OWNERS, WEAPON_TYPE_EXTRA, WEAPON_RELEASE_FRAME, MEMORY_PATCH, SIGNATURE_MEMORY, FRAME_PATCH, COMBOS } =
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
const add = (path, title, description, picture = DEFAULT_IMAGE, { canonical = path, links = [] } = {}) =>
  pages.set(path, { title, description: description.replace(/\[\/?[rb]\]/g, ""), picture, canonical, links });
const GAME = "Punishing: Gray Raven";
const releaseOf = name => CONSTRUCTS[name]?.[0] ?? 0;
const constructLinks = names => names.map(name => [name, `constructs/${constructId(name)}`]);
const teamListOf = effect => Object.keys(TEAM_LISTS).find(kind => kind !== "energy" && TEAM_LISTS[kind].items.includes(effect));
// "Signature - Lotus Flurry" is listed under Signature already
const skillName = name => name.replace(/^(Signature|Leader) - /, "");
const unmark = text => text.replace(/\[\/?[rb]\]/g, "");
const firstLine = text => unmark(text).split("\n")[0].trim();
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
      image(`assets/${kind === "energy" ? "energy-type" : "effects"}/${item}.png`), { links: constructLinks(frames) });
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
add("constructs", "Constructs", `${plural(constructRoster.length, "construct")} of ${GAME}, filtered by element, class, rank and effect\nNewest: ${newestConstructs.slice(0, 3).map(c => c.name).join(" · ")}`, portrait(newestConstructs[0]), { links: constructLinks(newestConstructs.map(c => c.name)) });
for (const ch of constructRoster) {
  const [, element, type, rank, effect] = CONSTRUCTS[ch.name];
  // As frameWeapon in app.js: its own row, or one listed for it in FIVE_STAR_WEAPON_OWNERS, the 6-star one first
  const ownWeapons = WEAPONS.filter(w => w[0] === ch.name || FIVE_STAR_WEAPON_OWNERS[w[1]] === ch.name);
  const weapon = ownWeapons.find(w => w[5] === 6 || /\/6stars\//.test(w[3])) || ownWeapons[0], cub = cubs.find(c => c.owner === ch.name);
  const teams = [...new Set(ch.builds.map(b => b.team))];
  const skills = CHARACTER_SKILLS[ch.name] || [];
  const skill = category => skills.find(([kind]) => kind === category);
  const leader = skill("Leader");
  // What the page has, in the order it shows it
  // What the page has besides the gear named on the line after
  const has = ["Skills", COMBOS[ch.name] && "basic combo", skills.some(([kind]) => kind === "Leap Skill") && "Leap skills"].filter(Boolean);
  const description = [
    [element, `${rank}-Rank ${type}`, effect && effect].filter(Boolean).join(" · "),
    ch.builds.length ? `${plural(ch.builds.length, "build")}: ${teams.join(" · ")}` : `${has.join(", ").replace(/, (?=[^,]*$)/, " and ")} in ${GAME}`,
    weapon && `Weapon: ${weapon[1]}`,
    cub && `C.U.B.: ${cub.name}`,
    [skill("Core") && `Core: ${skillName(skill("Core")[1])}`, skill("Signature") && `Signature: ${skillName(skill("Signature")[1])}`].filter(Boolean).join(" · "),
    leader && `Leader: ${firstLine(leader[2])}`
  ].filter(Boolean).join("\n");
  const home = `constructs/${constructId(ch.name)}`;
  const links = [[`${ch.name} skills`, `assets/skill/${charId(ch.name)}`], weapon && [weapon[1], `assets/weapon/${linkId(weapon[1])}`],
    cub && [`${cub.name} C.U.B.`, `assets/cub/${linkId(cub.name)}`], [`${element} teams`, `energy/${slug(element)}`],
    effect && teamListOf(effect) && [`${effect} teams`, `${teamListOf(effect)}/${slug(effect)}`]].filter(Boolean);
  add(home, ch.name, description, portrait(ch), { links });
  // Older addresses of the same page
  add(`character/${charId(ch.name)}`, ch.name, description, portrait(ch), { canonical: home, links });
  add(`character/${constructId(ch.name)}`, ch.name, description, portrait(ch), { canonical: home, links });
  // The active skills and the core passive, one per line ("Red Orb: Thundering Rush"); passives by rank and Leap skills only as a count
  const main = skills.filter(([kind]) => !/Rank|Leap|Leader|Class|Awakening/.test(kind)).map(([kind, name]) => `▸ ${kind}: ${skillName(name)}`);
  const extra = skills.length - main.length;
  add(`assets/skill/${charId(ch.name)}`, `${ch.name} Skills`, skills.length ? [`${element} · ${GAME}`, ...main, extra && `+ ${plural(extra, "more passive")}`].filter(Boolean).join("\n") : `Skills of ${ch.name} in ${GAME}.`, portrait(ch), { links: [[ch.name, home]] });
}

/* ---------- assets ---------- */
// The list pages of Assets and their tabs. The newest items are the ones with the highest release number
function listPages(base, title, tabs, summary, release, nameOf, artOf) {
  for (const [tab, items] of tabs) {
    const sorted = [...items].sort((a, b) => release(b) - release(a));
    const newest = sorted.slice(0, 3).map(nameOf).join(" · ");
    const art = sorted.map(artOf).find(Boolean);
    const page = [tab === "All" ? title : `${tab} ${title}`, `${summary(items.length)}${newest ? `\nNewest: ${newest}` : ""}`, art ? image(art) : DEFAULT_IMAGE];
    if (tab === "All") add(`assets/${base}`, ...page);
    // The All tab shows the same list as the page without a tab
    add(`assets/${base}/${slug(tab)}`, ...page, { canonical: tab === "All" ? `assets/${base}` : `assets/${base}/${slug(tab)}` });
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
listPages("memories", "Memories", [["All", memories], ...Object.entries(MEMORY_TABS)], count => `${plural(count, "memory set")}, sortable by ATK, DEF, CRIT and HP, each with its set bonuses`, memoryRelease, ([name]) => name, memoryArt);
for (const set of memories) {
  const [name, boost] = set, [ATK, DEF, CRIT, HP] = MEMORY_STATS[name];
  const bonuses = MEMORY_EFFECTS[name].map((text, i) => `▸ ${(i + 1) * 2}-piece: ${text}`).join("\n");
  add(`assets/memory/${linkId(name)}`, `${name} Memory`, `${boost}\nATK ${ATK ?? "?"} · DEF ${DEF ?? "?"} · CRIT ${CRIT ?? "?"} · HP ${HP ?? "?"}\n${bonuses}`, memoryArt(set) ? image(memoryArt(set)) : DEFAULT_IMAGE);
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
listPages("weapons", "Weapons", weaponTabs, count => `${plural(count, "weapon")}, sortable by ATK and CRIT, each with its effect`,
  w => releaseOf(weaponOwnerOf(w) || WEAPON_RELEASE_FRAME[w[1]]) + (w[5] || Number(w[3].match(/\/(\d)stars\//)?.[1]) || 6) / 10, ([, name]) => name, weaponArt);
for (const weapon of WEAPONS) {
  const [owner, name, type, file = "", effect, rank] = weapon, [ATK, CRIT] = WEAPON_STATS[name];
  // Signature weapons are 6 stars unless their art sits in another stars folder
  const stars = rank || Number(file.match(/\/(\d)stars\//)?.[1]) || 6, user = owner || FIVE_STAR_WEAPON_OWNERS[name];
  add(`assets/weapon/${linkId(name)}`, name, [`${[`${stars}★ ${type || "Weapon"}`, user && `Signature weapon of ${user}`].filter(Boolean).join(" · ")}`,
    `ATK ${ATK ?? "?"} · CRIT ${CRIT ?? "?"}`, effect && `▸ ${effect}`].filter(Boolean).join("\n"), weaponArt(weapon) ? image(weaponArt(weapon)) : DEFAULT_IMAGE);
}

const resonances = Object.entries(RESONANCE_EFFECTS);
add("assets/resonances", "Weapon Resonance", `${plural(resonances.length, "weapon resonance")} and what each one does\n▸ ${resonances.map(([name]) => name).join(" · ")}`, image(WEAPON_RES(resonances[0][0])));
for (const [name, effect] of resonances) {
  add(`assets/resonance/${linkId(name)}`, name, `Weapon Resonance · ${GAME}\n▸ ${effect}`, image(WEAPON_RES(name)));
}

// The Classes page: what each class does, from CLASS_INFO
const classes = Object.entries(CLASS_INFO);
add("assets/classes", "Classes", `${classes.length} classes of ${GAME} and what each one does
${classes.filter(([, { text }]) => text).map(([name, { text }]) => `${name}: ${text}`).join("\n")}`,
  image("assets/classes/Attacker.png"));

listPages("cubs", "C.U.B.s", [["All", cubs], ...ENERGY.map(e => [e, cubs.filter(cub => cub.element === e)])], count => `${count} C.U.B.${count === 1 ? "" : "s"}, each with its skills and the builds that use it`, cub => releaseOf(cub.owner), cub => cub.name, cub => cub.art);
for (const cub of cubs) {
  const skills = CUB_SKILLS[cub.art.split("/").at(-2)] || [];
  // The first entry holds both active skills, as "Thunder Surge: Lightning / Wheel Drift: Lightning"
  const [actives, ...passives] = skills.map(([name]) => name);
  add(`assets/cub/${linkId(cub.name)}`, `${cub.name} C.U.B.`, [
    `${cub.element} · ${cub.owner ? `C.U.B. of ${cub.owner}` : `Rank ${cub.rank} C.U.B.`}`,
    actives && `▸ Active: ${actives.split(" / ").map(name => name.replace(/: \w+$/, "")).join(" · ")}`,
    passives.length && `▸ Passives: ${passives.join(" · ")}`
  ].filter(Boolean).join("\n"), image(cub.art));
}

/* ---------- tools ---------- */
// The Teams page (/teams): every Energy and Effect page, as the grid of the home
add("teams", "Teams", `${GAME} teams made by players for every Energy, Derivative Effect and Special Derivative Effect
${Object.values(TEAM_LISTS).map(({ items }) => items.join(" · ")).join("\n")}`,
  DEFAULT_IMAGE, { links: Object.entries(TEAM_LISTS).flatMap(([kind, { items }]) => items.map(item => [`${item} Teams`, `${kind}/${slug(item)}`])) });
// The Assets page (/assets): links to every list above
add("assets", "Assets", `Constructs, memories, weapons, weapon resonances and C.U.B.s of ${GAME}
${[`${plural(Object.keys(CONSTRUCTS).length, "construct")}`, `${plural(memories.length, "memory set")}`, `${plural(WEAPONS.length, "weapon")}`, `${plural(resonances.length, "weapon resonance")}`, `${cubs.length} C.U.B.s`].join(" · ")}`,
  DEFAULT_IMAGE, { links: [["Constructs", "constructs"], ["Memories", "assets/memories"], ["Weapons", "assets/weapons"], ["Weapon Resonance", "assets/resonances"], ["C.U.B.s", "assets/cubs"], ["Classes", "assets/classes"]] });
add("calculator", "Planner", "Plan your Black Cards across upcoming patches\nAdd up the cost of the passes you pick\nCheck your pull odds on any banner, including how often pity triggers", image("assets/calculator/black-card.png"));
const sFrames = TIMELINE.filter(c => c.rank === "S" && !c.collab), newestFrame = sFrames.at(-1);
add("timeline", "Meta Timeline", `How long each of ${sFrames.length} S-Rank frames held its place in the meta before a newer one replaced it\nRankings, class averages and a replacement watch\nNewest: ${newestFrame.name}`, image(newestFrame.head));
add("editor", "Team Builder", "Put a full team together from the site's characters, memories and resonances\nSee its cards as the site shows them\nShare it as a link or an image, or publish it on the site", DEFAULT_IMAGE);
/* ---------- game modes ---------- */
// Names and art as ROUND_MODES in app.js; the texts come from data/modes-data.js.
// Only Warzone is published for now (MODES_DRAFT in app.js, switched off by tools/deploy.mjs): the other modes and /one-time
// get no page here, and their menu links (data-draft in index.html) come out of the template. The /modes index lists the live ones.
// To publish another, add its key here (and to modeLive in app.js); the /modes index and /one-time come back once all four are in
const MODES_LIVE = ["warzone"];
const { MODES_INFO, WARZONE_ZONES, WARZONE_SUPPORTS, PPC_BOSSES, ONE_TIME } = vm.runInNewContext(`${read("data/modes-data.js")}\n;({ MODES_INFO, WARZONE_ZONES, WARZONE_SUPPORTS, PPC_BOSSES, ONE_TIME })`);
const MODE_LIST = [["warzone", "warzone", "Warzone"], ["ppc", "phantom-pain-cage", "Phantom Pain Cage"], ["clash", "clash-reflection", "Clash Reflection"], ["nrp", "norman-revival-plan", "Norman Revival Plan"]];
const modeLinks = MODE_LIST.filter(([key]) => MODES_LIVE.includes(key)).map(([, path, name]) => [name, `modes/${path}`]);
// The /modes index is the page of the Game Modes group of the side menu, so it is always published, with the modes already live
const allModes = MODES_LIVE.length === MODE_LIST.length;
add("modes", "Game Modes", `Rules, effects and rewards of the ${GAME} modes that come back every week or two${allModes ? ", and a checklist of the rewards you only get once" : ""}\n▸ ${modeLinks.map(([name]) => name).join(" · ")}`,
  image("assets/calculator/mode-warzone.png"), { links: [...modeLinks, ...allModes ? [["One-Time Rewards", "one-time"]] : []] });
const modeExtra = {
  warzone: `Zones: ${some(WARZONE_ZONES.list.map(z => z.area), 6)}\nFull-Realm Support: ${some(WARZONE_SUPPORTS.list.map(s => s.name), 6)}`,
  ppc: `Ultimate bosses: ${some(PPC_BOSSES.list.map(b => b.name.replace(/"/g, "")), 6)}`
};
for (const [key, path, name] of MODE_LIST.filter(([key]) => MODES_LIVE.includes(key))) {
  const info = MODES_INFO[key];
  add(`modes/${path}`, name, [`${info.summary}`, `Unlock: ${info.unlock}`, modeExtra[key]].filter(Boolean).join("\n"), image(`assets/calculator/mode-${key}.png`),
    { links: [...pages.has("modes") ? [["Game Modes", "modes"]] : [], ...modeLinks.filter(([, link]) => link !== `modes/${path}`), ["Planner", "calculator"]] });
}
const oneTimeBc = ONE_TIME.flatMap(set => set.items).reduce((sum, item) => sum + (item.bc || 0), 0);
if (MODES_LIVE.length === MODE_LIST.length) add("one-time", "One-Time Rewards", `Checklist of the ${GAME} rewards paid only once: ${oneTimeBc.toLocaleString("en-US")} Black Cards and more from the story, challenges and starting missions\n▸ ${ONE_TIME.map(set => set.title).join(" · ")}`,
  image("assets/calculator/black-card.png"), { links: [["Game Modes", "modes"]] });
add("updates", "Updates", "Changes made to Dominik, post by post: new pages, tools, builds and fixes", DEFAULT_IMAGE);
add("privacy", "Privacy", "How Dominik handles your data: what logging in with Discord shares, the cookies, how long things are kept, and your rights under the LGPD and the GDPR", DEFAULT_IMAGE);
add("account", "Account", "Your Dominik account: your teams, and your data to download or erase", DEFAULT_IMAGE);
add("admin", "Admin panel", "Moderation of the teams published on Dominik.", DEFAULT_IMAGE);
add("credits", "Credits", "Found a wrong build, or have a question or suggestion? Message me on Discord (crazy117)\nAlso the credits of the people behind the site's data and art", image("assets/credits/crazy117.png"));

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
const template = read("index.html").replace(/^.*\sdata-draft[\s>].*\r?\n/gm, "");
function swap(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`tag não encontrada no index.html: ${pattern}`);
  return html.replace(pattern, () => value);
}
const meta = (key, name, value) => [new RegExp(`<meta ${key}="${name}" content="[^"]*">`), `<meta ${key}="${name}" content="${attr(value)}">`];
const html = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
// What the page says before app.js runs, for search engines and AI crawlers that read only the HTML. app.js replaces it with the page
function body(title, description, links) {
  const lines = description.split("\n").map(line => `<p>${html(line)}</p>`).join("");
  const list = links.length ? `<ul>${links.map(([text, path]) => `<li><a href="/${encodeURI(path)}">${html(text)}</a></li>`).join("")}</ul>` : "";
  return [/<main id="main"><\/main>/, `<main id="main"><div class="page prerender"><h1>${html(title)}</h1>${lines}${list}</div></main>`];
}
const fingerprints = new Map();
const fingerprint = file => fingerprints.get(file) ?? fingerprints.set(file, createHash("sha1").update(readFileSync(join(ROOT, file))).digest("hex").slice(0, 8)).get(file);
const canonicalTag = path => [/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${SITE}/${encodeURI(path)}">`];
// The bullets are for the card: search results and the text of the page go without them
const plain = text => text.replace(/▸ /g, "");
// WhatsApp paints a transparent picture on white, so the white icons came out as a blank square. tools/embed-images.py
// writes an opaque JPG of each picture to .embed-cache/ (tools/deploy.mjs runs it first); it goes up as embed/<same path>.jpg
const CACHE = join(ROOT, ".embed-cache");
const opaque = new Map(), missingOpaque = new Set();
function cardPicture(picture) {
  if (/\.jpe?g$/i.test(picture)) return picture;
  if (opaque.has(picture)) return opaque.get(picture);
  const rel = `${picture.replace(/^assets\//, "").replace(/\.\w+$/, "")}.jpg`, cached = join(CACHE, rel);
  let result = picture;
  if (existsSync(cached) && statSync(cached).mtimeMs >= statSync(join(ROOT, picture)).mtimeMs) {
    mkdirSync(dirname(join(STAGE, "embed", rel)), { recursive: true });
    copyFileSync(cached, join(STAGE, "embed", rel));
    result = `embed/${rel}`;
  } else missingOpaque.add(picture);
  opaque.set(picture, result);
  return result;
}
// The address of a picture: replaced art gets a new one by itself (fingerprint above). Files under embed/ are read from the cache
const pictureUrl = picture => `${SITE}/${encodeURI(picture)}?v=${fingerprint(picture.startsWith("embed/") ? join(".embed-cache", picture.slice(6)) : picture)}`;
function pageHtml(path, { title, description, picture, canonical, links }) {
  const text = clip(description), card = cardPicture(picture);
  const tags = [
    [/<title>[^<]*<\/title>/, `<title>${attr(title)} - Dominik</title>`],
    canonicalTag(canonical),
    body(title, plain(description), links),
    // Search results show one line, so the line breaks only stay in the card
    meta("name", "description", plain(text).replace(/\n/g, " / ")),
    meta("property", "og:title", title),
    meta("property", "og:description", text),
    meta("property", "og:url", `${SITE}/${path}`),
    // Discord keeps a preview picture per URL, so the address carries a fingerprint of the file: replaced art gets a new address by itself
    meta("property", "og:image", pictureUrl(card)),
    meta("property", "og:image:alt", title),
    // These describe the logo of the home page
    ...["type", "width", "height"].map(field => [new RegExp(`<meta property="og:image:${field}" content="[^"]*">\\r?\\n`), ""])
  ];
  return tags.reduce((html, [pattern, value]) => swap(html, pattern, value), template);
}
// tools/embed-images.py asks for the pictures with --list, before any page is written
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
const toolLinks = ["constructs", "teams", "assets", "assets/memories", "assets/weapons", "assets/resonances", "assets/cubs", "assets/classes", "editor", "calculator", "timeline", ...["modes", "one-time", ...modeLinks.map(([, path]) => path)].filter(path => pages.has(path)), "updates"].map(path => [pages.get(path).title, path]);
const homeText = template.match(/<meta property="og:description" content="([^"]*)">/)[1].replace(/&#10;/g, "\n").replace(/&amp;/g, "&");
const homeTitle = template.match(/<title>([^<]*)<\/title>/)[1].replace(/&amp;/g, "&");
const homeCard = cardPicture(DEFAULT_IMAGE);
const homeTags = [body(homeTitle, plain(homeText), [...teamLinks, ...toolLinks]), meta("property", "og:image", pictureUrl(homeCard)),
  // The opaque copy is a JPG of another size
  ...homeCard === DEFAULT_IMAGE ? [] : ["type", "width", "height"].map(field => [new RegExp(`<meta property="og:image:${field}" content="[^"]*">\\r?\\n`), ""])];
writeFileSync(join(STAGE, "index.html"), homeTags.reduce((html, [pattern, value]) => swap(html, pattern, value), template));
// The picture of each character's card, the one of its construct page: a community team's card shows its focus character
// (server/team-page.js reads this file, as the teams have no file of their own)
const characterCards = Object.fromEntries(Object.keys(CONSTRUCTS).map(name => [name, pictureUrl(cardPicture(pages.get(`constructs/${constructId(name)}`).picture))]));
mkdirSync(join(STAGE, "embed"), { recursive: true });
writeFileSync(join(STAGE, "embed", "characters.json"), JSON.stringify(characterCards));
console.log(`${pages.size} páginas com embed próprio em .deploy`);
if (missingOpaque.size) console.warn(`AVISO  ${missingOpaque.size} imagens de embed sem cópia opaca (o WhatsApp mostra a transparência em branco): rode python tools/embed-images.py`);
