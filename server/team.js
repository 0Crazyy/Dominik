// What the API accepts as a team. cleanTeam() is edClean() of editor.js: keep the two alike.
// Everything in a team is a name from the catalog or a short text, so a stored team can never carry an image path or markup.
import { CATALOG } from "./catalog.js";

// Tags are free text: up to 3, 2 to 12 letters, numbers, spaces and - + & '. Same as edTag()/edTagList() in editor.js: keep them alike
export const TAG_MAX = 3, TAG_LEN = 12;
export function cleanTag(raw) {
  const tag = typeof raw === "string" ? raw.normalize("NFKC").replace(/[^\p{L}\p{N} '+&-]/gu, " ").replace(/\s+/g, " ").trim().slice(0, TAG_LEN).trim() : "";
  return [...tag].length >= 2 ? tag : "";
}
export function cleanTags(raw) {
  const out = [];
  for (const tag of (Array.isArray(raw) ? raw : []).map(cleanTag))
    if (tag && out.length < TAG_MAX && !out.some(t => t.toLowerCase() === tag.toLowerCase())) out.push(tag);
  return out;
}
// Teams of one account that can go up on one page in 24 hours: /api/submit, and /api/team-edit when a team moves to another page
export const PER_PAGE_DAY = 5;
export const LIMITS = { name: 60, sub: 90, order: 120, desc: 3000, rotation: 3000, author: 32 };
const BLANK = { rank: "SS", res: "Any ATK", core: "Signature Move" };
const UPPER_RESONANCES = [
  "Red Orb", "Yellow Orb", "Blue Orb", "Basic Attack", "Ex- Precision Action", "Ex- Enhanced Power",
  "Ex- Precision Attack", "Ex- Tactical Adjustment", "Any ATK", "Random", "None"
];
const BOTTOM_RESONANCES = [
  "Signature Move", "QTE", "Core Passive", "Class Skill", "Ex- Precision Action", "Ex- Enhanced Power",
  "Ex- Precision Attack", "Ex- Tactical Adjustment", "Any ATK", "Random", "None"
];
const MATRIX_COMMON = ["Incandescence", "Dead Line Timing", "Matrix Lightning", "Shock Saturation", "Nsec Transmission", "Shock Echo"];
const MATRIX_TANK = ["Resonant Echo", "Domain Deconstruction", "Boundary's Annihilation", "Gravity Barrier", "Absolute Defense"];
const MATRIX_SUPPORT = ["Glorious Spear", "Superconducting Axial Ray", "Honed Gel", "Stellar Magnetic Rail", "Peaceful Radiant"];
const MATRIX_CLASS = {
  Attacker: ["Glorious Afterglow"],
  Annihilator: ["Glorious Afterglow"],
  Breaker: [...MATRIX_TANK, "Glorious Afterglow"],
  Tank: MATRIX_TANK,
  Support: MATRIX_SUPPORT,
  Amplifier: MATRIX_SUPPORT,
  Overlinker: MATRIX_SUPPORT
};
// Vanguard (the uniframes) has three of its own and only three of the common ones, as the game's menu shows for Camu: Crocotta
// (the wiki lists the common ones as "for all Classes except Vanguard"). Every other class takes the common ones and its own
const MATRIX_VANGUARD = ["Matrix Outburst", "Overload Signal", "Limit Break", "Shock Saturation", "Nsec Transmission", "Shock Echo"];
// A 5-star weapon only takes its own resonance: FIVE_STAR_RESONANCE in app.js, same rule as edMatrixOptions in editor.js
const FIVE_STAR_RESONANCE = "Precision Attack";
const matrixFor = ch => CATALOG.matrix.filter(name => ch?.class === "Vanguard" ? MATRIX_VANGUARD.includes(name)
  : MATRIX_COMMON.includes(name) || (MATRIX_CLASS[ch?.class] || []).includes(name));
const CUB_SKILL_ORDER = [0, 1, 2, 3, 4, 5];
const LEGACY_RESONANCE = { "ALL ATK": "Any ATK", Signature: "Signature Move", Core: "Core Passive", Class: "Class Skill" };
// Every weapon of the type the frame uses
const weaponsFor = name => CATALOG.weapons.filter(w => w.type === CATALOG.weaponTypes[name]);

// Pages that changed address: teams saved before keep theirs (ED_MOVED_PAGES in editor.js)
export const MOVED_PAGES = { "effect/disruption": "special/disruption" };
export function cleanTeam(raw) {
  const r = raw && typeof raw === "object" ? raw : {};
  const text = (value, max) => typeof value === "string" ? value.slice(0, max).trim() : "";
  const pick = (value, list, fallback = "") => list.includes(value) ? value : fallback;
  const list = (value, n, options) => Array.from({ length: n }, (_, i) => pick(Array.isArray(value) ? value[i] : "", options));
  const cards = Array.isArray(r.cards) ? r.cards : [], cubs = new Set(CATALOG.characters.map(ch => ch.construct).filter(Boolean));
  return {
    v: 1,
    page: pick(MOVED_PAGES[r.page] || r.page, CATALOG.pages.map(p => p.path)),
    name: text(r.name, LIMITS.name),
    sub: text(r.sub, LIMITS.sub),
    order: text(r.order, LIMITS.order),
    captain: pick(r.captain, [0, 1, 2], 1),
    starter: pick(r.starter, [0, 1, 2], 0),
    focus: pick(r.focus, [0, 1, 2], -1),
    tags: cleanTags(r.tags),
    desc: text(r.desc, LIMITS.desc),
    cards: [0, 1, 2].map(i => {
      const c = cards[i] && typeof cards[i] === "object" ? cards[i] : {};
      const ch = CATALOG.characters.find(x => x.name === c.char);
      // A team saved before named its weapon by a frame and the rank, as edWeaponName of editor.js reads it
      const named = CATALOG.legacyWeapons[c.weapon]?.[c.weaponRank] || c.weapon;
      const weapon = ch && weaponsFor(ch.name).find(w => w.name === named);
      const weaponRank = weapon?.rank || "";
      const oldUpper = LEGACY_RESONANCE[c.res] || c.res;
      const oldBottom = LEGACY_RESONANCE[c.core] || c.core;
      const memRes = Array.from({ length: 6 }, (_, slot) => {
        const pair = Array.isArray(c.memRes?.[slot]) ? c.memRes[slot] : [];
        return [
          pick(pair[0], UPPER_RESONANCES, UPPER_RESONANCES.includes(oldUpper) ? oldUpper : BLANK.res),
          pick(pair[1], BOTTOM_RESONANCES, BOTTOM_RESONANCES.includes(oldBottom) ? oldBottom : BLANK.core)
        ];
      });
      const cubSkills = Array.isArray(c.cubSkills) && c.cubSkills.length === CUB_SKILL_ORDER.length
        && c.cubSkills.every(index => Number.isInteger(index) && index >= 0 && index < CUB_SKILL_ORDER.length)
        && new Set(c.cubSkills).size === CUB_SKILL_ORDER.length ? c.cubSkills.slice() : CUB_SKILL_ORDER.slice();
      return {
        char: ch ? ch.name : "",
        cub: c.cub === "" ? "" : cubs.has(c.cub) ? c.cub : ch?.construct || "",
        rank: pick(c.rank, CATALOG.ranks, BLANK.rank),
        weapon: weapon?.name || "",
        weaponRank,
        mem: list(c.mem, 6, CATALOG.memories),
        memRes,
        // Only a 6-star weapon takes a Weapon Harmony, as in the game (same rule as edClean in editor.js)
        wh: weaponRank && weaponRank !== "6" ? "" : pick(c.wh, CATALOG.harmony),
        matrix: weaponRank === "5"
          ? [0, 1, 2].map(k => [...CATALOG.matrix, FIVE_STAR_RESONANCE].includes(c.matrix?.[k]) ? FIVE_STAR_RESONANCE : "")
          : list(c.matrix, 3, matrixFor(ch)),
        cubSkills,
        cubOff: CUB_SKILL_ORDER.map(k => Array.isArray(c.cubOff) && c.cubOff[k] === true),
        res: memRes[0][0],
        core: memRes[0][1],
        leap: Boolean(ch?.leap) && c.leap === true,
        desc: text(c.desc, LIMITS.desc),
        rotation: text(c.rotation, LIMITS.rotation)
      };
    })
  };
}
// The character a team is shown by: the one chosen in the Team Builder, or else the most invested, the leader winning a tie.
// Same as edFocus and edInvestment in editor.js: change both together. "" when the team has no character
export function teamFocus(team) {
  const cards = Array.isArray(team?.cards) ? team.cards : [];
  const known = c => c && CATALOG.characters.some(x => x.name === c.char);
  if (known(cards[team.focus])) return cards[team.focus].char;
  const filled = list => Array.isArray(list) ? list.filter(Boolean).length : 0;
  const investment = c => !known(c) ? -1 : CATALOG.ranks.indexOf(c.rank) * 1000 + (filled(c.mem) + filled(c.matrix)) * 20
    + (c.cub && Array.isArray(c.cubOff) ? c.cubOff.filter(off => !off).length : 0) * 10 + (Number(c.weaponRank) || 0) * 2 + (c.wh ? 1 : 0);
  let best = "", top = -1;
  for (const i of [team.captain, 0, 1, 2]) {
    const score = investment(cards[i]);
    if (score > top) { top = score; best = cards[i].char; }
  }
  return best;
}
// The name part of a team's address (/energy/fire/5/lucia-burn-team). Only the number finds the team; this part just reads well,
// and server/team-page.js sends an old or wrong one on to the current one. Keep in step with teamSlug in app.js
export const teamSlug = name => String(name || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase()
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).replace(/-+$/, "") || "team";
export const cleanAuthor = raw => typeof raw === "string" ? raw.replace(/\s+/g, " ").trim().slice(0, LIMITS.author) : "";

// Links are what spam is sent for, and nothing in a build needs one
const LINK = /https?:|www\.|discord\.gg|t\.me\/|\b[\w-]+\.(com|net|org|gg|io|ru|xyz|top|shop|site|online|info|link|ly|app|dev)\b/i;
// A guide's image line, [img:i.imgur.com/AbC12.png], as the Team Builder writes it. Same shape as GUIDE_IMAGE in app.js and
// ED_IMAGE_REF in editor.js (keep the three alike): only these lines may name a site, the rest of the text still can't
const IMAGE_LINE = /^\[img:(?:i\.imgur\.com\/[A-Za-z0-9]{5,10}|i\.ibb\.co\/[A-Za-z0-9]{4,12}\/[A-Za-z0-9_.-]{1,80}|i\.postimg\.cc\/[A-Za-z0-9]{4,12}\/[A-Za-z0-9_.-]{1,80}|files\.catbox\.moe\/[A-Za-z0-9]{4,12}|image\.prntscr\.com\/image\/[A-Za-z0-9_-]{6,40})\.(?:png|jpe?g|gif|webp)]$/i;
// Whether one text holds a link
export const textLinks = text => LINK.test(text);
// The same for a guide text, leaving out its image lines
const guideLinks = text => text.split("\n").some(line => !IMAGE_LINE.test(line.trim()) && LINK.test(line));
// Whether any text of a clean team holds a link
export const teamLinks = (team, author = "") =>
  [team.name, team.order, author, ...team.tags].some(t => LINK.test(t))
  || [team.desc, ...team.cards.flatMap(c => [c.desc, c.rotation])].some(guideLinks);
// Why a clean team can't be sent: a code the Team Builder turns into a message, or "" when it can
export function teamProblem(team, author = "") {
  if (!team.page) return "page";
  if (team.name.length < 3) return "name";
  const chars = team.cards.map(c => c.char);
  if (chars.some(c => !c) || new Set(chars).size < 3) return "characters";
  if (team.cards.some(c => c.mem.some(m => !m))) return "memories";
  if (teamLinks(team, author)) return "links";
  return "";
}
