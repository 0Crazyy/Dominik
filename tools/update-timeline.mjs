#!/usr/bin/env node
// Refreshes timeline-data.js for the Meta Timeline page, and downloads the portrait of any new character.
// Dates come from the S-RANK TIMER tab of the spreadsheet, which shows characters as pictures, so names come from the wiki:
// each column of the tab holds the S-Rank frames of one element and class, in release order.
// tools/deploy.mjs runs it before publishing. By hand: node tools/update-timeline.mjs
// Needs ImageMagick (magick). Any mismatch stops here and keeps the current file.
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import vm from "node:vm";

const run = promisify(execFile);
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SHEET = "1h1fmMIC0zn_XPgAP8iVCEoNGgFV_DQ2-S44JNqErXFw", TAB = "681191739";
const WIKI = "https://huaxu.app/na/wiki/constructs", ART = "https://assets.huaxu.app/glb/image";
const FOLDER = "assets/timeline", FILE = join(ROOT, "data/timeline-data.js");
// The column of each element and class in the tab. Its headers are pictures, so this list is written by hand
const COLUMNS = {
  9: ["Fire", "Attacker"], 13: ["Fire", "Tank"], 17: ["Fire", "Amplifier"], 21: ["Fire", "Breaker"],
  28: ["Physical", "Support"], 32: ["Physical", "Attacker"], 36: ["Physical", "Tank"], 40: ["Physical", "Amplifier"], 44: ["Physical", "Breaker"],
  51: ["Lightning", "Attacker"], 55: ["Lightning", "Tank"], 59: ["Lightning", "Amplifier"],
  66: ["Dark", "Attacker"], 70: ["Dark", "Tank"], 74: ["Dark", "Amplifier"], 78: ["Dark", "Breaker"], 82: ["Dark", "Overlinker"],
  89: ["Ice", "Attacker"], 93: ["Ice", "Tank"], 97: ["Ice", "Amplifier"], 101: ["Ice", "Breaker"],
  108: ["Nihil", "Annihilator"], 112: ["Nihil", "Observer"], 116: ["Nihil", "Amplifier"]
};

// S-Rank frames announced but not out yet: neither the tab nor the wiki has them, so they are written by hand (replace them with the
// generated entry once the wiki lists them). The site already shows them, with the release date ahead, and their predecessor stays in place until that day. A frame with no portrait yet can use its class icon
const UPCOMING = [
  { name: "Chaos", date: "2026-12-17", gl: "2026-12-17", patch: "Let There Be Tomorrow", element: "Nihil", role: "Originator", effect: "Disruption", head: "assets/timeline/chaos.png", rank: "S" }
];

// The China patch of each older release date. The tab shows patches as banners, so this list is written by hand. Dates after it
// come from calculator-data.js. Each CN version keeps its own name, even where Global merged several into one patch
const PATCH_NAMES = {
  "2019-12-05": "Base Game", "2019-12-24": "Frozen Darkness", "2020-03-19": "Eternal Engine", "2020-06-10": "Kowloong Metropolis",
  "2020-09-03": "Firn Night", "2020-11-26": "Fake Ascension", "2021-04-08": "Imprisoned Sight", "2021-07-01": "The Last Spark",
  "2021-09-30": "The Surviving Lucem", "2021-11-11": "Recitativo di Fantasia", "2022-01-27": "Her Last Bow", "2022-04-21": "A New Divide",
  "2022-07-08": "Across the Ruined Sea", "2022-09-29": "Spiral of Chronos", "2022-11-17": "Renaissance de Fantastique", "2022-12-24": "Wintry Shackles",
  "2023-03-23": "Chaos Unsnarled", "2023-06-08": "Everglowing Justice", "2023-07-20": "Cradle Parade", "2023-09-28": "Aeon Reforged",
  "2023-11-09": "Polaris Bond", "2024-02-01": "Stars Ensnared", "2024-04-18": "Soaring Beyond", "2024-05-30": "The Long Goodbye",
  "2024-07-11": "Shaper's Ripples", "2024-08-26": "To The Galaxies", "2024-11-07": "Wither to Shine", "2024-12-19": "Deceivers' Rapture",
  "2025-01-23": "Dream Till the Timeless End", "2025-04-10": "Spark To Wildfire", "2025-07-03": "Through the Tide Home",
  "2025-10-10": "Ideal Cage", "2025-11-13": "Where Nightmares Dwell", "2025-12-23": "Sightline Breach", "2026-03-16": "A Better Tomorrow"
};

// Dates of the tab that the other sources correct: the Chinese wiki (战双大事记), grayravens.com/wiki/Patches and the CN news
// (pns.kurogames.com/news). Aegis follows the wiki alone; Wintry Shackles follows the CN news, where grayravens.com says 2022-12-24
const CN_DATES = { "2022-12-24": "2022-12-29", "2024-08-26": "2024-09-26", "2025-10-10": "2025-09-25", "2026-03-16": "2026-03-17" };

// The Global release of each China release date, for the Global view of the page. Before the Where Nightmares Dwell patch the servers
// ran on separate schedules, and from the Stars Ensnared patch on, Global took several China patches at once (integration patches).
// Source: the "CN Release" and "GL Release" of grayravens.com/wiki/Patches, checked against the RESUME tab of the PGR Global Tickets
// Income sheet (1r8iFS0PIB6KDwWg35MxwjZ0MBaIOjW1GYO5_qcvOYR4). The base game came to Global on 2021-07-16. The wiki gives 2025-09-19 for
// the Through the Tide Home group where the sheet says 18/09/25. From SYNC_DATE on, both servers get a patch on the same day
// Blazing Simulacrum reached Global on 2024-09-27 (maintenance 02:00-09:00 UTC in the official update note, pgr.kurogame.net/news/1380)
const SYNC_DATE = "2025-11-13";
const GLOBAL_DATES = {
  "2019-12-05": "2021-07-16", "2019-12-24": "2021-08-03", "2020-02-06": "2021-09-09",
  "2020-03-19": "2021-10-12", "2020-04-29": "2021-11-17", "2020-06-10": "2021-12-22",
  "2020-07-23": "2022-01-26", "2020-09-03": "2022-03-02", "2020-10-22": "2022-04-13",
  "2020-11-26": "2022-05-18", "2021-01-07": "2022-07-05", "2021-02-25": "2022-08-16",
  "2021-04-08": "2022-09-16", "2021-05-20": "2022-10-18", "2021-07-01": "2022-11-17",
  "2021-09-30": "2023-01-19", "2021-11-11": "2023-03-01", "2022-01-27": "2023-05-11",
  "2022-04-21": "2023-07-13", "2022-07-08": "2023-09-26", "2022-08-18": "2023-11-09",
  "2022-09-29": "2023-12-12", "2022-11-17": "2024-01-18", "2022-12-29": "2024-02-23",
  "2023-02-09": "2024-04-08", "2023-03-23": "2024-05-09", "2023-04-27": "2024-06-14",
  "2023-06-08": "2024-07-15", "2023-07-20": "2024-08-21", "2023-08-24": "2024-09-27",
  "2023-09-28": "2024-10-31", "2023-11-09": "2024-12-04", "2023-12-21": "2025-01-10",
  "2024-02-01": "2025-01-10", "2024-04-18": "2025-02-20", "2024-05-30": "2025-02-20",
  "2024-07-11": "2025-04-02", "2024-09-26": "2025-04-02", "2024-11-07": "2025-05-14",
  "2024-12-19": "2025-05-14", "2025-01-23": "2025-06-25", "2025-03-06": "2025-06-25",
  "2025-04-10": "2025-06-25", "2025-05-22": "2025-08-06", "2025-07-03": "2025-09-19",
  "2025-09-25": "2025-09-19",
  // China patches with no new S-Rank frame, here for the Leaps (LEAPS below). Woven Prologue reached Global in the Through the Tide Home group
  "2021-12-16": "2023-04-07", "2022-03-10": "2023-06-15", "2022-06-02": "2023-08-22", "2025-08-21": "2025-09-19",
  // Evernight Beat (Roland: Flambeau), for the Uniframes (EXTRA_DATES)
  "2021-08-12": "2022-12-22",
  // When Day Breaks (Bridget: Ardeo), one of the China patches of the Stars Ensnared integration patch
  "2024-03-14": "2025-01-10",
  // Crescent Sun (Yata: Fulgor), in the Shaper's Ripples integration patch
  "2024-08-22": "2025-04-02"
};
function globalDate(date, name) {
  const gl = date >= SYNC_DATE ? date : GLOBAL_DATES[date];
  if (!gl) throw new Error(`${name}: sem data do Global para ${date}: atualize GLOBAL_DATES`);
  return gl;
}

// The China date each frame got its Leap (Leap Skills). Source: the "New Skills" column of grayravens.com/wiki/PGR_Roadmap/Past_Content
// (character icons, by patch), with the China date of that patch from grayravens.com/wiki/Patches. Uniframe skills of that column
// (Tempest, Flambeau, Crocotta) are not Leaps. An announced Leap uses the
// date of its patch: Ishmael: Parhelion gets hers in Let There Be Tomorrow, the patch of Chaos (UPCOMING)
const LEAPS = {
  "Lucia: Dawn": "2021-12-16", "Lee: Palefire": "2022-03-10", "Liv: Luminance": "2022-04-21", "Watanabe: Astral": "2022-06-02",
  "Rosetta: Rigor": "2022-07-08", "Vera: Rozen": "2022-11-17", "Nanami: Pulse": "2023-03-23", "Lucia: Crimson Abyss": "2023-04-27",
  "Bianca: Veritas": "2023-08-24", "Vera: Garnet": "2023-11-09", "Liv: Empyrea": "2023-12-21", "Karenina: Scire": "2024-04-18",
  "Bianca: Stigmata": "2024-07-11", "Lucia: Crimson Weave": "2024-09-26", "Alisa: Echo": "2025-01-23", "Watanabe: Epitaph": "2025-08-21",
  "Luna: Oblivion": "2025-11-13", "Hanying: Solacetune": "2026-04-21", "Nanami: Startrail": "2026-07-17", "Lucia: Pyroath": "2026-08-19",
  "Ishmael: Parhelion": "2026-12-17"
};

// A-Rank frames and collabs are not in the sheet tab, so their China release dates are written by hand: [date, patch].
// Source: the patch blocks of https://punishing-gray-raven.fandom.com/wiki/Characters ("China Server Release" and the constructs of each).
// Those blocks follow the Global patches, so a frame of a merged China patch takes the date of the first one: the update notices of the
// official CN site (pns.kurogames.com/news, from Nov 2021 on) settle the date and patch of each frame they list, as Bridget, Yata and Discord.
// Kurumi Tokisaki has no block there yet, so it takes the start of its patch in calculator-data.js. Uniframes (role Vanguard) come
// from grayravens.com/wiki/Patches; the page shows them only with its "Vanguards" option on
const EXTRA_DATES = {
  "Lee: Palefire": ["2019-12-05", "Base Game"], "Bianca: Zero": ["2019-12-05", "Base Game"], "Karenina: Blast": ["2019-12-05", "Base Game"],
  "Watanabe: Nightblade": ["2019-12-05", "Base Game"], "Liv: Lux": ["2019-12-05", "Base Game"], "Lucia: Dawn": ["2019-12-05", "Base Game"],
  "Kamui: Bastion": ["2019-12-24", "Frozen Darkness"],
  "Ayla: Brilliance": ["2020-02-06", "Fallen Star"], "Watanabe: Astral": ["2020-02-06", "Fallen Star"],
  "Sophia: Silverfang": ["2020-03-19", "Eternal Engine"], "Chrome: Arclight": ["2020-04-29", "Nona Ouroboros"],
  "Vera: Rozen": ["2020-07-23", "Grand Blue"], "Changyu: Qilin": ["2020-10-22", "Lost Chapter"],
  "Wanshi: Hypnos": ["2021-02-25", "Echo Aria"], "No.21: XXI": ["2021-05-20", "Inscription of Labyrinth"],
  "Bambinata: Vitrum": ["2022-08-18", "Left Unsaid"], "Hanying: Zitherwoe": ["2023-02-09", "The Floating Reverie"],
  "Noctis: Indomitus": ["2023-04-27", "Sands of Wrath"], "BLACK★ROCK SHOOTER": ["2023-08-24", "Blazing Simulacrum"],
  // CN update notices: Bridget pns.kurogames.com/news/672, Yata /1223, Jetavie /2224, Discord /3100. Patch names: grayravens.com/wiki/Patches
  "Teddy: Decryptor": ["2023-12-21", "Source Beacon"], "Bridget: Ardeo": ["2024-03-14", "When Day Breaks"],
  "Yata: Fulgor": ["2024-08-22", "Crescent Sun"], "Jetavie: Daybreak": ["2025-03-06", "Begin Anew"],
  "Discord: Secator": ["2025-08-21", "Woven Prologue"],
  "2B": ["2021-01-07", "Untold Naraka"], "9S": ["2021-01-07", "Untold Naraka"], "A2": ["2021-01-07", "Untold Naraka"],
  "Vergil": ["2025-05-22", "Lamento di Phantasma"], "Dante": ["2025-05-22", "Lamento di Phantasma"],
  "Kurumi Tokisaki": ["2026-09-24", "Anchored in Faith"],
  "Camu: Crocotta": ["2020-07-23", "Grand Blue"], "Qu: Pavo": ["2020-10-22", "Lost Chapter"], "Selena: Tempest": ["2021-02-25", "Echo Aria"],
  "Roland: Flambeau": ["2021-08-12", "Evernight Beat"], "Pulao: Dragontoll": ["2021-12-16", "Reveries With A Whale"],
  "Haicma: Starveil": ["2022-03-10", "The Ark Beyond"], "Noan: Arca": ["2022-06-02", "Cinder Burns"]
};

// The sheet as CSV. Every value comes quoted, so a quote only ever opens or closes one
function readCsv(text) {
  const rows = [[]];
  for (const [, value, end] of text.matchAll(/"((?:[^"]|"")*)"(,|\n|$)/g)) {
    rows.at(-1).push(value.replace(/""/g, '"'));
    if (end !== ",") rows.push([]);
  }
  return rows;
}
async function get(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} respondeu ${response.status}`);
  return response;
}
// The release dates of each column, oldest first. A date row is followed by a row with day counts, one per frame of that patch
async function sheetDates() {
  const rows = readCsv(await (await get(`https://docs.google.com/spreadsheets/d/${SHEET}/gviz/tq?tqx=out:csv&headers=0&gid=${TAB}`)).text());
  const dates = {};
  let date = "";
  for (const row of rows.slice(3)) {
    const [, d, m, y] = row[0]?.match(/^(\d\d)\/(\d\d)\/(\d{4})$/) || [];
    if (d) date = `${y}-${m}-${d}`;
    row.forEach((cell, column) => {
      if (column && COLUMNS[column] && /^\d/.test(cell.trim())) (dates[column] ||= []).unshift(date);
    });
  }
  return dates;
}
// The wiki keeps its data in a devalue payload: numbers point to other positions of the same list
function wikiData(html) {
  const list = JSON.parse(html.match(/<script[^>]*id="__NUXT_DATA__"[^>]*>([\s\S]*?)<\/script>/)[1]);
  const seen = new Map();
  const read = at => {
    if (seen.has(at)) return seen.get(at);
    const value = list[at];
    if (value === null || typeof value !== "object") return value;
    if (Array.isArray(value) && ["Reactive", "ShallowReactive", "Ref", "ShallowRef"].includes(value[0])) return read(value[1]);
    const out = Array.isArray(value) ? [] : {};
    seen.set(at, out);
    for (const [key, item] of Object.entries(value)) out[key] = typeof item === "number" ? read(item) : item;
    return out;
  };
  const data = read(0).data;
  return Object.values(data).find(Array.isArray) || Object.values(Object.values(data)[0]).find(Array.isArray) || Object.values(data)[0];
}
// Collab frames carry the character's own name, and the tab leaves them out, like uniframes and A-Rank frames
const inTimeline = c => c.quality === 3 && c.frameType === "omniframe" && c.characterName !== c.frameName;
const title = text => text === "void" ? "Nihil" : text[0].toUpperCase() + text.slice(1);
const slug = name => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const dates = await sheetDates();
const frames = wikiData(await (await get(WIKI)).text()).filter(inTimeline).sort((a, b) => a.priority - b.priority);
const site = vm.runInNewContext(`${readFileSync(join(ROOT, "data/assets-data.js"), "utf8")}\n;CONSTRUCTS`);
const patches = vm.runInNewContext(`${readFileSync(join(ROOT, "data/calculator-data.js"), "utf8")}\n;CALC_PATCHES`).filter(p => p.patch);
const patchOf = date => PATCH_NAMES[date] || patches.find(p => date >= p.start && date <= p.end)?.patch || "";
const entries = [];
for (const [column, [element, role]] of Object.entries(COLUMNS)) {
  const group = frames.filter(c => title(c.element) === element && c.class === role), days = dates[column] || [];
  if (group.length !== days.length) throw new Error(`${element} ${role}: ${group.length} personagens na wiki e ${days.length} datas na planilha`);
  group.forEach((c, i) => {
    const name = `${c.characterName}: ${c.frameName}`, onSite = site[name] || site[name.replace("No. ", "No.")];
    const date = CN_DATES[days[i]] || days[i];
    entries.push({ name, date, gl: globalDate(date, name), patch: patchOf(days[i]), element, role, effect: onSite?.[4] || "", head: `${FOLDER}/${slug(name)}.png`, rank: "S", icon: c.icons.normal });
  });
}
if (entries.length !== frames.length) throw new Error(`${frames.length - entries.length} personagens da wiki sem coluna: atualize COLUMNS`);

// A-Rank frames and collabs (a collab carries the character's own name as its frame name), from EXTRA_DATES
const wikiName = c => (c.characterName === c.frameName ? c.characterName : `${c.characterName}: ${c.frameName}`).replace("No. ", "No.");
const wikiAll = wikiData(await (await get(WIKI)).text());
for (const [name, [date, patch]] of Object.entries(EXTRA_DATES)) {
  const c = wikiAll.find(item => wikiName(item) === name), onSite = site[name];
  if (!c || !onSite) throw new Error(`${name}: não achei na wiki ou no site`);
  entries.push({ name, date, gl: globalDate(date, name), patch, element: onSite[1], role: onSite[2], effect: onSite[4] || "", head: `${FOLDER}/${slug(name)}.png`, rank: onSite[3], ...(c.characterName === c.frameName ? { collab: true } : {}), icon: c.icons.normal });
}

for (const frame of UPCOMING) if (!entries.some(e => e.name === frame.name)) entries.push(frame);
for (const [name, leap] of Object.entries(LEAPS)) {
  const entry = entries.find(e => e.name === name);
  if (!entry) throw new Error(`${name}: está em LEAPS mas não na linha do tempo`);
  if (leap < entry.date) throw new Error(`${name}: Leap em ${leap}, antes do lançamento (${entry.date})`);
  Object.assign(entry, { leap, leapGl: globalDate(leap, name) });
}
mkdirSync(join(ROOT, FOLDER), { recursive: true });
for (const { head, icon } of entries) {
  const file = join(ROOT, head);
  if (existsSync(file)) continue;
  writeFileSync(file, Buffer.from(await (await get(`${ART}/${icon.replace(/^image\//, "")}.png`)).arrayBuffer()));
  await run("magick", [file, "-resize", "256x256>", file]);
}
const list = entries.sort((a, b) => a.date.localeCompare(b.date)).map(({ icon, ...entry }) => `  ${JSON.stringify(entry)}`).join(",\n");
writeFileSync(FILE, `// Who held each element and class, for the Meta Timeline page. Generated: node tools/update-timeline.mjs\nconst TIMELINE = [\n${list}\n];\n`);
console.log(`${entries.length} personagens salvos em timeline-data.js`);
