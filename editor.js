/* ---------- Team Builder: the /editor page. app.js loads this file, after data/catalog-data.js, only on that page ---------- */
// A team is kept as names from CATALOG, never as image paths: edCards() turns it into the cards the site draws.
// Submitted teams have this same shape, and the server checks them against the same catalog (server/team.js).
// The cards are the editor: equipment slots open searchable icon pickers directly on the card.
/* exported teamBuilder, edPaint, edClean, edCards, edTheme, edFocus, edTeamCost, ED_VOUCHER, ED_UNLOCK_SHARDS */ // app.js calls these
const EDITOR_KEY = "dominik-editor";
const ED_BARS = ["blue", "red", "gold"];
const ED_SLOTS = ["Blue", "Red", "Yellow"];
// Tags are free text, written by whoever publishes: up to 3, 2 to 12 letters, numbers, spaces and - + & '. The same rules
// are in server/team.js (cleanTag): keep the two alike. The seeds are suggested next to the tags the site's teams use
const ED_TAG_MAX = 3, ED_TAG_LEN = 12;
const ED_TAG_SEEDS = ["Budget", "Warzone", "PPC", "General", "F2P", "Boss", "Beginner"];
// One tag as it is kept: only the allowed characters, single spaces, no more than ED_TAG_LEN long; "" when too short
function edTag(raw) {
  const tag = typeof raw === "string" ? raw.normalize("NFKC").replace(/[^\p{L}\p{N} '+&-]/gu, " ").replace(/\s+/g, " ").trim().slice(0, ED_TAG_LEN).trim() : "";
  return [...tag].length >= 2 ? tag : "";
}
// A list of tags without repeats (case aside) and no longer than ED_TAG_MAX
function edTagList(raw) {
  const out = [];
  for (const tag of (Array.isArray(raw) ? raw : []).map(edTag))
    if (tag && out.length < ED_TAG_MAX && !out.some(t => t.toLowerCase() === tag.toLowerCase())) out.push(tag);
  return out;
}
const ED_LIMITS = { name: 60, sub: 90, order: 120, desc: 3000, rotation: 3000 };
const ED_MAIN = [0, 1, 2, 4], ED_SUB = [3, 5]; // 4 pieces of the main set (slots 1, 2, 3, 5) and 2 of the sub set (slots 4, 6)
const ED_CUB_SKILL_ORDER = [0, 1, 2, 3, 4, 5];
// Resonance picker art when no character is picked: Lucia: Lotus's Basic Attack, and a plain white card for the rest
const ED_BASIC_ATTACK_ART = "assets/characters/lucia-lotus/skills/Basic Attack.png", ED_BLANK_RESONANCE = "assets/icons/resonance-blank.png";
const ED_MATRIX_COMMON = ["Incandescence", "Dead Line Timing", "Matrix Lightning", "Shock Saturation", "Nsec Transmission", "Shock Echo"];
const ED_MATRIX_TANK = ["Resonant Echo", "Domain Deconstruction", "Boundary's Annihilation", "Gravity Barrier", "Absolute Defense"];
const ED_MATRIX_SUPPORT = ["Glorious Spear", "Superconducting Axial Ray", "Honed Gel", "Stellar Magnetic Rail", "Peaceful Radiant"];
const ED_MATRIX_CLASS = {
  Attacker: ["Glorious Afterglow"],
  Annihilator: ["Glorious Afterglow"],
  Breaker: [...ED_MATRIX_TANK, "Glorious Afterglow"],
  Tank: ED_MATRIX_TANK,
  Support: ED_MATRIX_SUPPORT,
  Amplifier: ED_MATRIX_SUPPORT,
  Overlinker: ED_MATRIX_SUPPORT
};
// Weapon resonances a new character comes with, by class (the others start empty)
const ED_MATRIX_DEFAULT = {
  Tank: ["Domain Deconstruction"], Breaker: ["Domain Deconstruction"],
  Amplifier: ["Superconducting Axial Ray", "Glorious Spear"], Overlinker: ["Superconducting Axial Ray", "Glorious Spear"], Support: ["Superconducting Axial Ray", "Glorious Spear"]
};
const ED_SIGNATURE_MEMORY_SLOTS = [0, 1, 2, 4];
// Vanguard (the uniframes) has three of its own and only three of the common ones, as the game's menu shows for Camu: Crocotta
// (the wiki lists the common ones as "for all Classes except Vanguard"). Every other class takes the common ones and its own
const ED_MATRIX_VANGUARD = ["Matrix Outburst", "Overload Signal", "Limit Break", "Shock Saturation", "Nsec Transmission", "Shock Echo"];
// A 5-star weapon only takes its own resonance (FIVE_STAR_RESONANCE in app.js). Same rule in matrixFor of server/team.js
const edMatrixOptions = (ch, weaponRank) => weaponRank === "5" ? [FIVE_STAR_RESONANCE] : CATALOG.matrix.filter(name => ch?.class === "Vanguard" ? ED_MATRIX_VANGUARD.includes(name)
  : ED_MATRIX_COMMON.includes(name) || (ED_MATRIX_CLASS[ch?.class] || []).includes(name));
// How often each weapon resonance appears in the site's own builds, overall and per class: the most used lead the menu.
// Counted again each time a menu opens (a pass over the cards already loaded), so teams that arrive later or were just published count too
const edSiteCards = () => Object.values(COMPS).flatMap(comp => [...(comp.cards || []), ...(comp.variants || []).flatMap(v => v.cards || [])]);
const edBump = (map, key) => map.set(key, (map.get(key) || 0) + 1);
// In how many builds of the site this character wears each memory (once per card, whichever slots it fills)
function edMemoryUse(char) {
  const use = new Map();
  if (!char) return use;
  const byArt = new Map(CATALOG.memories.flatMap(name => memSet(name).map(art => [art, name])));
  edSiteCards().forEach(card => {
    if (card.name === char) new Set((card.memories || []).map(art => byArt.get(art)).filter(Boolean)).forEach(name => edBump(use, name));
  });
  return use;
}
// In how many builds of the site this character wears each memory as its Weapon Harmony
function edHarmonyUse(char) {
  const use = new Map();
  if (char) edSiteCards().forEach(card => { if (card.name === char && card.wh) edBump(use, card.wh); });
  return use;
}
function edMatrixCounts() {
  const byArt = new Map(CATALOG.matrix.map(name => [WEAPON_RES(name), name]));
  const use = { all: new Map(), cls: new Map() };
  edSiteCards().forEach(card => {
    const cls = edChar(card.name)?.class || "";
    (card.matrix || []).forEach(art => {
      const name = byArt.get(art);
      if (!name) return;
      edBump(use.all, name);
      edBump(use.cls, `${cls}|${name}`);
    });
  });
  return use;
}
// Options for the weapon resonance menu: most used first (class of the character, then overall), the first few up front
function edMatrixChoices(ch, weaponRank) {
  if (weaponRank === "5") return [{ value: FIVE_STAR_RESONANCE, label: FIVE_STAR_RESONANCE, art: WEAPON_RES(FIVE_STAR_RESONANCE), info: t(FIVE_STAR_RESONANCE_EFFECT) }];
  const use = edMatrixCounts(), cls = ch?.class || "";
  return edMatrixOptions(ch).map((name, index) => ({ name, index, own: use.cls.get(`${cls}|${name}`) || 0, all: use.all.get(name) || 0 }))
    .sort((a, b) => b.own - a.own || b.all - a.all || a.index - b.index)
    .map(({ name }, rank) => ({ value: name, label: name, art: WEAPON_RES(name), more: rank >= ED_MATRIX_MAIN }));
}
// Options flagged "more" sit behind an "Others" button, unless the current choice is one of them
function edMoreSplit(options, current, keepClosed = false) {
  const extra = options.filter(option => option.more);
  return { ordered: [...options.filter(option => !option.more), ...extra], open: !keepClosed && extra.some(option => option.value === current), count: extra.length };
}
const edMoreButton = (count, open) => count
  ? `<button type="button" class="ed-picker-more" data-ed-more aria-expanded="${open}">${open ? t("Show fewer") : t("Others ({n})", { n: count })}</button>` : "";
const edSkillOrder = value => Array.isArray(value) && value.length === ED_CUB_SKILL_ORDER.length
  && value.every(index => Number.isInteger(index) && index >= 0 && index < ED_CUB_SKILL_ORDER.length)
  && new Set(value).size === ED_CUB_SKILL_ORDER.length ? value.slice() : ED_CUB_SKILL_ORDER.slice();
const ED_UPPER_RESONANCES = [
  ["Red Orb", "Red Orb Level +1"], ["Yellow Orb", "Yellow Orb Level +1"], ["Blue Orb", "Blue Orb Level +1"],
  ["Basic Attack", "Basic Attack Level +1"], ["Ex- Precision Action", "Ex- Precision Action · HP +75, CRIT +15"],
  ["Ex- Enhanced Power", "Ex- Enhanced Power · ATK +15, DEF +23"],
  ["Ex- Precision Attack", "Ex- Precision Attack · ATK +15, CRIT +15"],
  ["Ex- Tactical Adjustment", "Ex- Tactical Adjustment · HP +75, ATK +15"],
  ["Any ATK", "Any ATK · Any of the 3 ATK Resonance"],
  ["Random", "Random · Left as rolled, to save materials"], ["None", "None · No resonance"]
];
const ED_BOTTOM_RESONANCES = [
  ["Signature Move", "Signature Move Level +1"], ["QTE", "QTE Level +1"], ["Core Passive", "Core Passive +1"],
  ["Class Skill", "Class Skill Level +1"], ["Ex- Precision Action", "Ex- Precision Action · HP +75, CRIT +15"],
  ["Ex- Enhanced Power", "Ex- Enhanced Power · ATK +15, DEF +23"],
  ["Ex- Precision Attack", "Ex- Precision Attack · ATK +15, CRIT +15"],
  ["Ex- Tactical Adjustment", "Ex- Tactical Adjustment · HP +75, ATK +15"],
  ["Any ATK", "Any ATK · Any of the 3 ATK Resonance"],
  ["Random", "Random · Left as rolled, to save materials"], ["None", "None · No resonance"]
];
// Memory resonances shown up front; the rest sit behind the "Others" button
const ED_UPPER_MAIN = ["Any ATK", "Ex- Enhanced Power", "Ex- Precision Attack", "Ex- Tactical Adjustment"];
const ED_BOTTOM_MAIN = ["Signature Move", "Core Passive", "Class Skill"];
const ED_MATRIX_MAIN = 4, ED_MEMORY_MAIN = 6;
const ED_NEUTRAL = { c1: "#8a8f98", c2: "#101114", cp: "#26282d" };
const ED_ROTATION_HINT = "# Turn 1: Start\nSwap in\nTap Signature\n# Turn 4\nTap Yellow Orb ASAP";
const ED_LEGACY_RESONANCE = { "ALL ATK": "Any ATK", Signature: "Signature Move", Core: "Core Passive", Class: "Class Skill" };

const edChar = name => CATALOG.characters.find(c => c.name === name);
// Memories whose set bonus fits a character, read from the bonus name of each set ("Fire Boost", "Plasma Beam Boost", "Support Boost I"):
// its element first, then its Effect, then its class. Each one maps to { order, label }
const ED_MEMORY_BOOST = new Map(Object.values(MEMORY_TABS).flat().map(([name, boost]) => [name, ` ${boost} `]));
// A healing set (its 2 pieces raise healing) is only suggested to the classes that heal. Anyone can still pick it from "Others"
const ED_HEAL_CLASSES = ["Support", "Amplifier", "Overlinker"];
const edHealingSet = name => /^(Healing effect|Increase Heal)/.test(MEMORY_EFFECTS[name]?.[0] || "");
const edNoHeal = (ch, name) => Boolean(ch) && !ED_HEAL_CLASSES.includes(CONSTRUCTS[ch.name]?.[2] || ch.class) && edHealingSet(name);
function edMemoryFit(ch) {
  const fit = new Map();
  if (!ch) return fit;
  const [, element = ch.element, cls = ch.class, , effect = ""] = CONSTRUCTS[ch.name] || [];
  const traits = [element, effect, cls].filter(Boolean);
  for (const name of CATALOG.memories) {
    // A signature memory belongs to its own frame, so it never fits another one by element or Effect
    if (SIGNATURE_OWNER[name] && SIGNATURE_OWNER[name] !== ch.name) continue;
    if (edNoHeal(ch, name)) continue;
    const boost = ED_MEMORY_BOOST.get(name) || "", at = traits.findIndex(trait => boost.includes(` ${trait} `));
    if (at >= 0) fit.set(name, { order: at, label: traits[at] });
  }
  return fit;
}
const edWeapon = name => CATALOG.weapons.find(w => w.name === name);
// Every weapon of the type the frame uses: its own first, then by stars
const edWeaponOptions = name => CATALOG.weapons.filter(w => w.type === CATALOG.weaponTypes[name])
  .sort((a, b) => (b.owner === name) - (a.owner === name) || b.rank - a.rank)
  .map(w => ({ name: w.name, owner: w.owner, rank: w.rank, label: `${w.name} · ${w.rank}★`, art: w.art, info: [w.owner, w.type].filter(Boolean).join(" · ") }));
// A team saved before named its weapon by a frame and the rank (CATALOG.legacyWeapons). Same in cleanTeam of server/team.js
const edWeaponName = c => CATALOG.legacyWeapons[c.weapon]?.[c.weaponRank] || c.weapon;
const edBlankCard = () => ({
  char: "", cub: "", rank: "SS", mem: ["", "", "", "", "", ""],
  memRes: Array.from({ length: 6 }, () => ["Any ATK", "Signature Move"]),
  wh: "", matrix: ["", "", ""], cubSkills: ED_CUB_SKILL_ORDER.slice(), cubOff: ED_CUB_SKILL_ORDER.map(() => false),
  res: "Any ATK", core: "Signature Move", leap: false, desc: "", rotation: ""
});
const edBlank = () => ({ v: 1, page: "", name: "", sub: "", order: "", captain: 1, starter: 0, focus: -1, tags: [], desc: "", cards: ED_BARS.map(edBlankCard) });

// A YouTube video as its 11-character id, from the id itself or a link to a video on YouTube; anything else gives "".
// Only the id is kept, so nothing typed goes into an address. youtubeId() of server/team.js does the same: keep the two alike
const ED_YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;
const ED_YOUTUBE_HOSTS = ["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com"];
function edYoutubeId(value) {
  if (typeof value !== "string") return "";
  const text = value.trim();
  if (ED_YOUTUBE_ID.test(text)) return text;
  let url;
  try { url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`); } catch { return ""; }
  if (!/^https?:$/.test(url.protocol) || url.username || url.password || url.port) return "";
  const host = url.hostname.toLowerCase(), parts = url.pathname.split("/").filter(Boolean);
  let id = "";
  if (host === "youtu.be" || host === "www.youtu.be") id = parts.length === 1 ? parts[0] : "";
  else if (ED_YOUTUBE_HOSTS.includes(host)) {
    if (parts.length === 1 && parts[0] === "watch") id = url.searchParams.get("v") || "";
    else if (parts.length === 2 && ["shorts", "embed", "live"].includes(parts[0])) id = parts[1];
  }
  return ED_YOUTUBE_ID.test(id) ? id : "";
}

// An image from a site that keeps direct links for good, as "host/path" (no scheme), from a direct link or an Imgur page
// link; anything else gives "". GUIDE_IMAGE in app.js checks the same shape before drawing it: keep the two alike
const ED_IMAGE_REF = /^(?:i\.imgur\.com\/[A-Za-z0-9]{5,10}|i\.ibb\.co\/[A-Za-z0-9]{4,12}\/[A-Za-z0-9_.-]{1,80}|i\.postimg\.cc\/[A-Za-z0-9]{4,12}\/[A-Za-z0-9_.-]{1,80}|files\.catbox\.moe\/[A-Za-z0-9]{4,12}|image\.prntscr\.com\/image\/[A-Za-z0-9_-]{6,40})\.(?:png|jpe?g|gif|webp)$/i;
function edImageRef(value) {
  if (typeof value !== "string") return "";
  let url;
  try { url = new URL(/^https?:\/\//i.test(value.trim()) ? value.trim() : `https://${value.trim()}`); } catch { return ""; }
  if (!/^https?:$/.test(url.protocol) || url.username || url.password || url.port) return "";
  let host = url.hostname.toLowerCase(), path = url.pathname;
  // An Imgur page link (imgur.com/AbC123x) points at one image: its direct link works with any image extension
  if ((host === "imgur.com" || host === "www.imgur.com" || host === "m.imgur.com") && /^\/[A-Za-z0-9]{5,10}$/.test(path)) { host = "i.imgur.com"; path += ".png"; }
  if (host === "i.imgur.com" && /^\/[A-Za-z0-9]{5,10}$/.test(path)) path += ".png";
  const ref = host + path;
  return ED_IMAGE_REF.test(ref) ? ref : "";
}

// Whatever comes from a link, from storage or from the API passes through here: unknown names are dropped and text is
// cut to size. cleanTeam() of server/team.js does the same to teams sent for review: keep the two alike
// Pages that changed address: teams saved before keep theirs (Disruption is a Special Derivative Effect)
const ED_MOVED_PAGES = { "effect/disruption": "special/disruption" };
function edClean(raw) {
  const r = raw && typeof raw === "object" ? raw : {}, team = edBlank();
  const text = (value, max) => typeof value === "string" ? value.slice(0, max) : "";
  const pick = (value, list, fallback = "") => list.includes(value) ? value : fallback;
  const list = (value, n, options) => Array.from({ length: n }, (_, i) => pick(Array.isArray(value) ? value[i] : "", options));
  const cards = Array.isArray(r.cards) ? r.cards : [], usedChars = new Set();
  const cubs = new Set(CATALOG.characters.map(ch => ch.construct).filter(Boolean));
  return {
    ...team,
    page: pick(ED_MOVED_PAGES[r.page] || r.page, CATALOG.pages.map(p => p.path)),
    name: text(r.name, ED_LIMITS.name),
    // A short line under the name in the lists of teams
    sub: text(r.sub, ED_LIMITS.sub),
    order: text(r.order, ED_LIMITS.order),
    captain: pick(r.captain, [0, 1, 2], team.captain),
    starter: pick(r.starter, [0, 1, 2], team.starter),
    // The character the team is shown by on the site: a slot, or -1 to pick the most invested one (edFocus)
    focus: pick(r.focus, [0, 1, 2], -1),
    tags: edTagList(r.tags),
    desc: text(r.desc, ED_LIMITS.desc),
    cards: team.cards.map((blank, i) => {
      const c = cards[i] && typeof cards[i] === "object" ? cards[i] : {};
      let ch = edChar(c.char);
      if (ch && usedChars.has(ch.name)) ch = null;
      if (ch) usedChars.add(ch.name);
      const weaponOptions = ch ? edWeaponOptions(ch.name) : [];
      const named = edWeaponName(c), weapon = weaponOptions.find(w => w.name === named);
      // On a 5-star weapon, whatever resonance a slot had becomes the one that weapon takes
      const matrix = weapon?.rank === "5"
        ? [0, 1, 2].map(k => [...CATALOG.matrix, FIVE_STAR_RESONANCE].includes(c.matrix?.[k]) ? FIVE_STAR_RESONANCE : "")
        : list(c.matrix, 3, edMatrixOptions(ch));
      const legacyUpper = ED_LEGACY_RESONANCE[c.res] || c.res;
      const legacyBottom = ED_LEGACY_RESONANCE[c.core] || c.core;
      const memRes = Array.from({ length: 6 }, (_, slot) => {
        const pair = Array.isArray(c.memRes?.[slot]) ? c.memRes[slot] : [];
        return [
          pick(pair[0], ED_UPPER_RESONANCES.map(([value]) => value), legacyUpper && ED_UPPER_RESONANCES.some(([value]) => value === legacyUpper) ? legacyUpper : blank.memRes[slot][0]),
          pick(pair[1], ED_BOTTOM_RESONANCES.map(([value]) => value), legacyBottom && ED_BOTTOM_RESONANCES.some(([value]) => value === legacyBottom) ? legacyBottom : blank.memRes[slot][1])
        ];
      });
      const cub = c.cub === "" ? "" : cubs.has(c.cub) ? c.cub : ch?.construct || "";
      return {
        char: ch ? ch.name : "",
        cub,
        rank: pick(c.rank, CATALOG.ranks, blank.rank),
        weapon: weapon ? weapon.name : "",
        weaponRank: weapon ? weapon.rank : "",
        mem: list(c.mem, 6, CATALOG.memories),
        memRes,
        // Only a 6-star weapon takes a Weapon Harmony, as in the game
        wh: weapon && weapon.rank !== "6" ? "" : pick(c.wh, CATALOG.harmony),
        matrix,
        cubSkills: edSkillOrder(c.cubSkills),
        // Which C.U.B. skills the owner has not unlocked at SSS+, by skill (not by position)
        cubOff: ED_CUB_SKILL_ORDER.map(k => Array.isArray(c.cubOff) && c.cubOff[k] === true),
        res: memRes[0][0],
        core: memRes[0][1],
        // Whether the character plays with their Leap Skills. Only a frame that has a Leap (catalog) keeps it
        leap: Boolean(ch?.leap) && c.leap === true,
        desc: text(c.desc, ED_LIMITS.desc),
        rotation: text(c.rotation, ED_LIMITS.rotation)
      };
    })
  };
}

let edDraft = (() => {
  try { return edClean(JSON.parse(localStorage.getItem(EDITOR_KEY))); } catch { return edBlank(); }
})();
const edSave = () => {
  try { localStorage.setItem(EDITOR_KEY, JSON.stringify(edDraft)); } catch { /* storage blocked: the team lasts until the page closes */ }
  // The open team follows the account too, except while a team already on the site is being edited (it isn't a draft)
  if (!edEditing) syncChanged("editor");
};
// The account's copy of the open team (see SYNC in app.js). Logged in already? Bring it into step now
SYNC.editor = {
  get: () => edDraft,
  paused: () => !!edEditing,
  blank: () => JSON.stringify(edDraft) === JSON.stringify(edBlank()),
  set(data) {
    edDraft = edClean(data);
    edSetDraftId(0);
    try { localStorage.setItem(EDITOR_KEY, JSON.stringify(edDraft)); } catch { /* storage blocked: the team lasts until the page closes */ }
  }
};
if (account.ready && account.user) syncKey("editor").then(changed => changed && route());

// Share links carry the whole team after #t=, so they need no server
const edEncode = team => btoa(Array.from(new TextEncoder().encode(JSON.stringify(team)), b => String.fromCharCode(b)).join(""))
  .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const edDecode = code => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(code.replace(/-/g, "+").replace(/_/g, "/")), ch => ch.charCodeAt(0))));
// The short link (/editor?s=<code>) is made by /api/share. If it can't be made, the long link above still works
async function edCopyLink() {
  const long = `${location.origin}/editor#t=${edEncode(edDraft)}`;
  const copy = (link, ok) => navigator.clipboard?.writeText(link).then(() => edStatus(ok), () => edStatus(t("Copy this link: {link}", { link })))
    ?? edStatus(t("Copy this link: {link}", { link }));
  if (!edDraft.cards.some(c => c.char)) return copy(long, "Link copied.");
  edStatus("Making the link...");
  const result = await fetch("/api/share", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ team: edDraft }) })
    .then(r => r.json()).catch(() => ({}));
  if (result.code) return copy(`${location.origin}/editor?s=${result.code}`, "Short link copied.");
  const reasons = { links: "Links are not allowed in the texts, so only the long link was made.", limit: "Too many short links made for now, so the long link was copied." };
  copy(long, reasons[result.error] || "The short link is not available right now: the long link was copied.");
}
let edMessage = "";
// A short link names a team stored by the API: it is fetched, and the page draws again once it is here
async function edLoadShared(code) {
  const result = await fetch(`/api/share?c=${code}`).then(r => r.ok ? r.json() : null).catch(() => null);
  if (!result?.team) return edStatus("This team link is broken or has expired. Your saved team is still here.");
  edDraft = edClean(result.team);
  edSave();
  edMessage = "Team loaded from the link.";
  route();
}
// /editor?edit=<id>: a team already on the site is opened to be changed. The server decides who may save it
let edEditing = 0;
async function edLoadEdit(id) {
  const list = await fetch(`/api/teams?fresh=${Date.now()}`).then(r => r.ok ? r.json() : null).catch(() => null);
  const item = Array.isArray(list) ? list.find(x => x?.id === id) : null;
  if (!item?.team) return edStatus("That team could not be opened. Your saved team is still here.");
  edDraft = edClean(item.team);
  edEditing = id;
  clearTimeout(syncTimers.editor); // a push queued before this page opened must not send the published team as the open team
  edSave();
  edMessage = "Editing a team on the site. Save changes when you are done.";
  route();
}
// /editor?copy=<id>: a new team with the setup of one on the site. The author's own words (name, tags, guide, notes,
// rotations) stay behind
async function edLoadCopy(id) {
  const list = await fetch("/api/teams").then(r => r.ok ? r.json() : null).catch(() => null);
  const item = Array.isArray(list) ? list.find(x => x?.id === id) : null;
  if (!item?.team) return edStatus("That team could not be opened. Your saved team is still here.");
  const team = edClean(item.team);
  Object.assign(team, { name: "", sub: "", order: "", tags: [], desc: "" });
  for (const card of team.cards) Object.assign(card, { desc: "", rotation: "" });
  edDraft = team;
  edEditing = 0;
  edSetDraftId(0);
  edChoosing = !edDraft.page;
  edSave();
  edMessage = "Team setup copied. Name it and make it yours.";
  route();
}
/* ---------- Drafts: teams kept in the account without publishing them (/api/drafts). Private, up to 20, on any device ---------- */
const ED_DRAFT_KEY = "dominik-editor-draft";
// The draft the open team came from, so "Save draft" updates it instead of making another
let edDraftId = (() => { try { return Number(localStorage.getItem(ED_DRAFT_KEY)) || 0; } catch { return 0; } })();
let edDraftsOpen = false, edDraftsList = null;
function edSetDraftId(id) {
  edDraftId = id;
  try { localStorage.setItem(ED_DRAFT_KEY, id ? String(id) : ""); } catch { /* storage blocked: the next save makes a new draft */ }
}
const ED_DRAFT_ERRORS = {
  login: "Log in with Discord to keep drafts in your account.",
  full: "You have 20 drafts. Delete one to save another.",
  bad: "The draft could not be saved. Reload the page and try again.",
  gone: "That draft no longer exists.",
  network: "The draft could not be saved. Check your connection and try again."
};
async function edSaveDraft() {
  if (!account.user && account.ready) await loadAccount();
  if (!account.user) return edStatus(ED_DRAFT_ERRORS.login);
  if (!edDraft.name.trim() && !edDraft.cards.some(c => c.char)) return edStatus("Add a name or a character before saving a draft.");
  edStatus("Saving draft...");
  let result = edDraftId ? await postJson("/api/drafts", { id: edDraftId, team: edDraft }, "PUT") : { error: "gone" };
  // Erased from another device, or never made: it becomes a new draft
  if (result.error === "gone") result = await postJson("/api/drafts", { name: edDraft.name.trim() || "Untitled draft", team: edDraft });
  if (!result.ok) return edStatus(ED_DRAFT_ERRORS[result.error] || ED_DRAFT_ERRORS.network);
  edSetDraftId(result.id);
  edStatus("Draft saved to your account.");
  edLoadDrafts();
}
async function edLoadDrafts() {
  const box = $("#edDrafts");
  if (!account.user) { edDraftsList = null; if (box) box.innerHTML = edDraftsBody(); return; }
  const result = await fetch("/api/drafts").then(r => r.ok ? r.json() : null).catch(() => null);
  edDraftsList = result?.drafts || [];
  const now = $("#edDrafts");
  if (now) now.innerHTML = edDraftsBody();
}
function edDraftsBody() {
  if (!account.user) return `<p>${t("Log in with Discord to keep drafts in your account, on any device.")} <a href="${esc(signInHref("/editor"))}" rel="nofollow">${t("Sign in")}</a></p>`;
  if (!edDraftsList) return `<p>${t("Loading drafts...")}</p>`;
  if (!edDraftsList.length) return `<p>${t("No drafts yet. Use Save draft to keep a team without publishing it.")}</p>`;
  return `<ul class="ed-draft-list">${edDraftsList.map(d => {
    const page = CATALOG.pages.find(p => p.path === d.page)?.name;
    return `<li${d.id === edDraftId ? ' aria-current="true"' : ""}>
      <span class="ed-draft-name"><b>${esc(d.name)}</b><small>${esc([page, d.char, localDateTime(d.updated)].filter(Boolean).join(" · "))}</small></span>
      <span class="ed-draft-actions">
        <button type="button" class="ed-pill" data-draft-open="${d.id}">${t("Open")}</button>
        <button type="button" class="ed-pill" data-draft-rename="${d.id}">${t("Rename")}</button>
        <button type="button" class="ed-pill ed-pill-danger" data-draft-delete="${d.id}">${t("Delete")}</button>
      </span></li>`;
  }).join("")}</ul>`;
}
// Opens a draft in the editor, replacing the team on screen (the one on screen is asked about first when it has characters)
async function edOpenDraft(id, ask = true) {
  if (ask && edDraft.cards.some(c => c.char) && id !== edDraftId && !confirm(t("Open this draft? The team on screen is replaced, so save it first if you want to keep it."))) return;
  edStatus("Loading the draft...");
  const result = await fetch(`/api/drafts?id=${id}`).then(r => r.json()).catch(() => ({}));
  if (!result.draft) return edStatus(ED_DRAFT_ERRORS[result.error] || ED_DRAFT_ERRORS.gone);
  edDraft = edClean(result.draft.team);
  edEditing = 0;
  edChoosing = !edDraft.page;
  edSave();
  edSetDraftId(id);
  edMessage = "Draft opened.";
  route();
  scrollTo({ top: 0 });
}
addEventListener("click", async e => {
  const open = e.target.closest?.("[data-draft-open]"), rename = e.target.closest?.("[data-draft-rename]"), del = e.target.closest?.("[data-draft-delete]");
  if (open) return edOpenDraft(Number(open.dataset.draftOpen));
  const id = Number((rename || del)?.dataset[rename ? "draftRename" : "draftDelete"]);
  if (!id) return;
  const draft = edDraftsList?.find(d => d.id === id);
  if (rename) {
    const name = prompt(t("Draft name"), draft?.name || "");
    if (name === null || !name.trim()) return;
    const result = await postJson("/api/drafts", { id, name }, "PUT");
    if (!result.ok) return edStatus(ED_DRAFT_ERRORS[result.error] || ED_DRAFT_ERRORS.network);
  } else {
    if (!confirm(t("Delete this draft? This cannot be undone."))) return;
    const result = await postJson("/api/drafts", { id }, "DELETE");
    if (!result.ok) return edStatus(ED_DRAFT_ERRORS[result.error] || ED_DRAFT_ERRORS.network);
    if (id === edDraftId) edSetDraftId(0);
  }
  edLoadDrafts();
});
function edImport() {
  const params = new URLSearchParams(location.search), editId = Number(params.get("edit"));
  const draftId = Number(params.get("draft"));
  if (/^\d{1,9}$/.test(params.get("draft") || "") && draftId > 0) {
    edMessage = "Loading the draft...";
    // The account may not be known yet: the draft is asked for once it is. The address keeps ?draft= until then, so a login brings the visitor back to it
    (account.ready ? Promise.resolve() : loadAccount()).then(() => {
      if (!account.user) return edStatus(ED_DRAFT_ERRORS.login);
      history.replaceState(null, "", location.pathname);
      pageUrl = location.href;
      edOpenDraft(draftId, false);
    });
    return;
  }
  if (/^\d{1,9}$/.test(params.get("edit") || "") && editId > 0) {
    history.replaceState(null, "", location.pathname);
    pageUrl = location.href;
    edMessage = "Loading the team...";
    edLoadEdit(editId);
    return;
  }
  const copyId = Number(params.get("copy"));
  if (/^\d{1,9}$/.test(params.get("copy") || "") && copyId > 0) {
    history.replaceState(null, "", location.pathname);
    pageUrl = location.href;
    edMessage = "Loading the team...";
    edLoadCopy(copyId);
    return;
  }
  const shared = params.get("s");
  if (/^[a-z0-9]{6,12}$/.test(shared || "")) {
    history.replaceState(null, "", location.pathname);
    pageUrl = location.href;
    edMessage = "Loading the team from the link...";
    edLoadShared(shared);
    return;
  }
  const code = location.hash.match(/^#t=([\w-]+)$/)?.[1];
  if (!code) return;
  try {
    edDraft = edClean(edDecode(code));
    edSave();
    edMessage = "Team loaded from the link.";
  } catch {
    edMessage = "This team link is broken. Your saved team is still here.";
  }
  history.replaceState(null, "", location.pathname);
  pageUrl = location.href;
}

// A rotation is typed as lines: "# Turn name" starts a turn, each other line is a step
function edTurns(text) {
  const turns = [];
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("#")) turns.push({ turn: line.replace(/^#+\s*/, "") || "Turn", steps: [] });
    else {
      if (!turns.length) turns.push({ turn: "Rotation", steps: [] });
      turns.at(-1).steps.push(line);
    }
  }
  return turns.filter(t => t.steps.length);
}
// One slot of the team as a card the site can draw, even while it has no character yet
function edCardView(c, i, team) {
  const ch = edChar(c.char);
  const cub = CATALOG.characters.find(candidate => candidate.construct === c.cub);
  const kit = ch ? (({ skillArt, element, class: cls, signature, leap, ...rest }) => rest)(ch)
    : { name: "", symbol: "", portrait: "", weapon: "", construct: "", skills: [] };
  const role = [i === team.captain && "captain", i === team.starter && "starter"].filter(Boolean).join(" ");
  const turns = edTurns(c.rotation);
  const weapon = ch && edWeapon(c.weapon);
  return {
    ...kit, weaponName: weapon?.name || "", construct: cub?.construct || "", skills: cub ? c.cubSkills.map(index => cub.skills[index] || "") : [],
    skillsOff: cub ? c.cubSkills.map(index => c.cubOff[index]) : [],
    weapon: weapon?.art || "",
    weaponRank: c.weaponRank, bar: ED_BARS[i], role, rank: ch ? `assets/rank/${c.rank}.png` : "", leap: Boolean(ch?.leap && c.leap),
    memories: c.mem.map((name, slot) => name ? memSet(name)[slot % 3] : ""),
    wh: c.wh, matrix: c.matrix.map(name => name ? WEAPON_RES(name) : ""),
    memoryResonances: c.memRes,
    resonance: ch && c.memRes.every(pair => pair[0] === c.memRes[0][0])
      ? edResonanceArt(ch, c.memRes[0][0]) : "",
    core: ch && c.memRes.every(pair => pair[1] === c.memRes[0][1])
      ? edResonanceArt(ch, c.memRes[0][1]) : "",
    desc: c.desc, rotation: turns.length ? { order: team.order, turns, source: null } : undefined
  };
}
function edResonanceArt(ch, name) {
  const skill = { "Signature Move": "Signature", "Core Passive": "Core", "Class Skill": "Class" }[name] || name;
  return name === "Any ATK" ? CATALOG.allAtk : ch.skillArt[skill] || CATALOG.memoryResonances[name] || "";
}
// How much was put into a card: its rank first, then memories and weapon resonances, C.U.B. skills, weapon and harmony.
// -1 for an empty slot
function edInvestment(c) {
  if (!c || !edChar(c.char)) return -1;
  const filled = list => list.filter(Boolean).length;
  return CATALOG.ranks.indexOf(c.rank) * 1000 + (filled(c.mem) + filled(c.matrix)) * 20
    + (c.cub ? c.cubOff.filter(off => !off).length : 0) * 10 + (Number(c.weaponRank) || 0) * 2 + (c.wh ? 1 : 0);
}
/* What a team costs to own, for the tags of each community team: Black Cards at the banners' worst case (pity), and
   how many weapon resonances it fills. Sources:
   - Inver-Shards (grayravens.com wiki, "Rank"): a duplicate gives 30 for an S-Rank frame (Uniframes too) and 18 for an
     A-Rank; A to S takes 20, S to SS 30, SS to SSS 90, SSS to SSS+ 180. The middle passives (S5, SS3...) are nodes of
     3, 9 and 18 shards (docs/mecanicas-pgr.md, "Evolução e shards").
   - Free shards: 30 for each S Omniframe in the Phantom Pain Cage shop, 30 for each Uniframe in the guild shop
     (docs/mecanicas-pgr.md).
   - Black Cards per copy, banner and weapon costs: COST and COLLAB_COST in app.js (the Planner's own numbers).
   - Voucher Shop (Trade Vouchers): Inver-Shards of S-Rank frames that got a Leap or an Ascension buff, and of some free
     frames. 804 each for the first 20 of the month, 1,200 after (grayravens.com wiki, "Tactical Assessment Manual").
     A Leap frame can be bought whole with them: 50 shards unlock an S-Rank frame (the site's owner, 2026-12-04).
   - Frames given away for good (TL_FREE in app.js: Dorm Dispatch, Service Shop, modes, missions): the first copy, the
     signature weapon and the C.U.B. came free with them, so none of the three counts. The copies after the first do, in
     Black Cards or, for the frames the Voucher Shop sells (Leaps included, like Alisa: Echo), Trade Vouchers.
     Collab frames were only ever free for a while (Dante, A2, 9S: during their event), so their weapon and C.U.B. count.
     NieR: 9S and A2 got only their first copy free (see edFrameCost). From the Devil May Cry collab on (ED_COLLAB_BONUS), each
     copy pulled on the banner brought 1 bonus copy, 2 at most, and Dante got his first copy from the
     collab story, so only his banner pulls count. BLACK★ROCK SHOOTER was an A-Rank: a copy every 10 pulls
     (COLLAB_COST.A). Confirmed by the site's owner on 2026-12-04. */
const ED_COLLAB_BONUS = "2025-05-22";
const ED_RANK_SHARDS = { S: 0, S5: 15, SS: 30, SS3: 57, SS6: 84, SSS: 120, SSS3: 174, SSS6: 228, "SSS+": 300 };
// Frames whose shards the Voucher Shop sells besides the S-Rank Leaps: the battle pass shop's first list (Ascension buffs),
// Wanshi (TL_FREE in app.js) and Teddy: Spectre (Sightline Breach notes, data/notes/gl-2025-12-23.js)
const ED_VOUCHER_EXTRA = new Set(["Selena: Capriccio", "Ayla: Kaleido", "Kamui: Tenebrion", "Karenina: Ember", "Lee: Entropy", "Wanshi: Lucid Dreamer", "Teddy: Spectre"]);
const ED_VOUCHER = { promo: 804, regular: 1200, promoPerMonth: 20 };
// Inver-Shards that unlock a frame not owned yet, by its base rank (the site's owner, 2026-12-04). The Voucher Shop sells a
// Leap frame's shards, so the whole frame can be bought there: these plus the rank-up shards
const ED_UNLOCK_SHARDS = { S: 50, A: 30 };
// A frame given away for good with its whole kit (see above): any free frame but a collab one (collab in TIMELINE)
const edFreeKit = name => Boolean(TL_FREE[name]) && !TIMELINE.find(f => f.name === name)?.collab;
// One card's frame: { name, rank, bc, rankBc, shards, voucher, voucherBc, whole, free, freeKit, firstFree, collab }. rankBc: the part
// of bc that pays the rank-ups (copies after the first). voucher (frames in the Voucher Shop): the shards it can buy there instead,
// the rank-ups only, or the whole frame (whole: a Leap frame whose first copy costs); voucherBc: the Black Cards they replace.
// free: no Black Cards for any copy (B-Rank). freeKit: given away for good, so only the copies after the first cost (edFreeKit).
// firstFree: a collab frame whose first copy was free during its collab (9S, A2, Dante)
function edFrameCost(c) {
  const ch = edChar(c.char), info = ch && TIMELINE.find(f => f.name === ch.name);
  if (!info) return null;
  const freeKit = edFreeKit(ch.name), free = !freeKit && (Boolean(TL_FREE[ch.name]) || info.rank === "B"), uniframe = info.role === "Vanguard", rankA = info.rank === "A";
  const fromS = ED_RANK_SHARDS[c.rank] ?? 0;
  // The shops' 30 free shards: S Omniframes and Uniframes. BLACK★ROCK SHOOTER got 30 from the Chessboard Realms event
  // (docs/patch-notes-cn.md, 2023-08-24); none for the other collab frames
  const shopShards = info.collab ? (rankA ? 30 : 0) : rankA ? 0 : 30;
  const need = Math.max(0, fromS + (rankA ? 20 : 0) - shopShards);
  const perCopy = rankA ? 18 : 30;
  const dupes = Math.ceil(need / perCopy);
  let bc = 0, rankBc = 0, firstFree = false;
  if (info.collab && info.date >= ED_COLLAB_BONUS) {
    // From the Devil May Cry collab on (Global notes: data/notes/gl-2025-08-06.js, gl-2026-09-24.js): 175 BC a pull, and the
    // first two copies pulled each bring a bonus copy. Dante also got one copy from his collab story
    // (TL_FREE). Free pulls an event gave (Kurumi Tokisaki's 24) don't count: the site's owner wants the full price shown
    firstFree = Boolean(TL_FREE[ch.name]);
    const pulls = collabPulls(info, 1 + dupes - (firstFree ? 1 : 0));
    bc = pulls * COLLAB_COST.S;
    rankBc = firstFree ? bc : pulls ? (pulls - 1) * COLLAB_COST.S : 0;
  } else if (info.collab && !rankA) {
    // NieR (grayravens.com wiki, "NieR Collab"): 10,500 BC a copy with the banner's rebate, no free pulls. 9S came from the
    // login rewards and A2 from farmed shards, so only their later copies count. Evolving gave bonus shards in the first run:
    // 30 on reaching SS, 60 more on reaching SSS
    firstFree = Boolean(TL_FREE[ch.name]);
    const bonus = (fromS > ED_RANK_SHARDS.SS ? 30 : 0) + (fromS > ED_RANK_SHARDS.SSS ? 60 : 0);
    rankBc = Math.ceil(Math.max(0, need - bonus) / perCopy) * COLLAB_COST.S;
    bc = (firstFree ? 0 : COLLAB_COST.S) + rankBc;
  } else if (!free) {
    // BLACK★ROCK SHOOTER was an A-Rank collab frame: a copy every 10 pulls, the first one too
    const each = info.collab ? COLLAB_COST.A : rankA ? COST.A : uniframe ? 2500 : COST.S;
    rankBc = dupes * each;
    bc = (freeKit ? 0 : each) + rankBc;
  }
  const today = localDay(Date.now());
  const leap = (info.leapGl || info.leap) && (info.leapGl || info.leap) <= today && info.rank === "S";
  // A Leap frame can be bought whole there: its first copy too (ED_UNLOCK_SHARDS), unless it came free
  const whole = Boolean(leap) && !freeKit && !free;
  const voucher = whole ? need + ED_UNLOCK_SHARDS.S : ED_VOUCHER_EXTRA.has(ch.name) || leap ? need : 0;
  // voucherBc: the Black Cards those shards stand in for
  const voucherBc = !voucher ? 0 : whole ? bc : rankBc;
  // collab: obtainable only during its collab, with no rerun announced (the Black Cards are what it cost then)
  return { name: ch.name, rank: c.rank, bc, rankBc, free: free && !firstFree, freeKit, firstFree, collab: Boolean(info.collab), shards: need, voucher, voucherBc, whole };
}
// The whole team: { bc, frames, weapons, cubs, freeWeapons, freeCubs, resonances, cards: [per card], voucher: [frames with a Voucher Shop way] }.
// freeWeapons and freeCubs: the ones that came free with a frame given away at launch
function edTeamCost(team) {
  const cards = team.cards.filter(c => edChar(c.char));
  const frames = cards.map(edFrameCost).filter(Boolean);
  const sixStar = cards.filter(c => c.weapon && c.weaponRank === "6"), withCub = cards.filter(c => c.cub);
  // Any C.U.B. fits any frame, but only S-Rank ones are a frame's own (signature, owner in EXTRA_CUBS); A-Rank ones are for
  // general use, with no owner. So a C.U.B. is free only when it is the S-Rank one of a frame given away for good.
  // Camu: Crocotta and Selena: Capriccio have no signature C.U.B.: whatever they carry counts as usual
  const cubFree = c => {
    const cub = EXTRA_CUBS.find(([name, , , , dir, , ext = "png"]) => `${dir}/CUB - ${name}.${ext}` === c.cub);
    return cub?.[2] === "S" && edFreeKit(cub[1]);
  };
  const freeWeapons = sixStar.filter(c => edFreeKit(edWeapon(c.weapon)?.owner)).length, freeCubs = withCub.filter(cubFree).length;
  const weapons = sixStar.length - freeWeapons, cubs = withCub.length - freeCubs;
  const resonances = cards.reduce((sum, c) => sum + (c.weapon && c.weaponRank === "6" ? c.matrix.filter(Boolean).length : 0), 0);
  const framesBc = frames.reduce((sum, f) => sum + f.bc, 0);
  return { bc: framesBc + weapons * COST.weapon + cubs * COST.cub, framesBc, weapons, cubs, freeWeapons, freeCubs, resonances, frames,
    voucher: frames.filter(f => f.voucher) };
}
// The slot the team is shown by (portrait of its row, end of the page path): the one chosen in the Team Builder, or else
// the most invested character, the leader winning a tie. -1 when the team has no character
function edFocus(team) {
  if (edChar(team.cards[team.focus]?.char)) return team.focus;
  let best = -1, top = -1;
  for (const i of [team.captain, 0, 1, 2]) {
    const score = edInvestment(team.cards[i]);
    if (score > top) { top = score; best = i; }
  }
  return best;
}
// The team as the cards the rest of the site draws. Slots without a character are left out
function edCards(team) {
  return team.cards.flatMap((c, i) => edChar(c.char) ? [edCardView(c, i, team)] : []);
}
// The page's colors (PAGE_THEME in app.js); gray while no page is picked
const edTheme = team => PAGE_THEME[team.page] || ED_NEUTRAL;

/* ---------- Team Effects: what the team's equipment does, from data/team-effects-data.js, in a box under the cards
   (Team Builder and team pages). Character skills are not in it yet. Entries not reviewed (draft) only show on this
   computer's local site, so a guessed kind never goes out ---------- */
const FX_KINDS = [["passive", "Passive", "Always on."], ["active", "Active", "Not always on: set off by a skill, QTE, 3-Ping or entering battle, or only in a certain state, like Matrix or a target with an effect. A total in this color counts something of this kind, so it is the most the team reaches with all of it running at once."]];
// Stats that do not change the damage dealt: left out of the box (a DEF reduction on the enemy still counts)
const FX_NOT_DAMAGE = new Set(["DEF"]);
const FX_DRAFTS = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
// Frames whose Effect reduction takes the place of an Energy one ("instead", "becomes", "is changed to" in their skills),
// as [new stat, replaced stat]. Only on that Effect's page: an Energy page does not show the Effect one
const FX_REPLACES = {
  "Hanying: Solacetune": ["Ultima Slash Resistance", "Physical Resistance"],
  "Kamui: Aeternion": ["Plasma Beam Resistance", "Fire Resistance"],
  "Karenina: Effulgence": ["Darkflow Resistance", "Physical Resistance"],
  "Nanami: Startrail": ["Ignition Resistance", "Fire Resistance"],
  "Watanabe: Epitaph": ["Darkflow Resistance", "Fire Resistance"]
};
// The order stats are listed in; debuffs on the enemy follow the same list
const FX_STAT_ORDER = ["ATK", "DMG", "Extra DMG Bonus", "All Elemental DMG", ...CUB_ELEMENTS.map(e => `${e} DMG`), ...[...EFFECT, ...SPECIAL_EFFECT].map(e => `${e} DMG`),
  "CRIT Rate", "CRIT DMG", "DEF", "All Resistance", "All Elemental Resistance", ...CUB_ELEMENTS.map(e => `${e} Resistance`), ...[...EFFECT, ...SPECIAL_EFFECT].map(e => `${e} Resistance`), "Extra DMG Reduction"];
// Every effect of the team as { kind, to, texts, buffs, source, art, info, owners: [{ slot, count }], draft }: the sentences of
// one source with the same kind and target make one entry. The same source worn by two characters is one entry with both
// owners; a resonance worn twice by one character counts 2
// What Ishmael: Parhelion becomes (Core skill "Observation Notes"): with only one Ice/Nihil/Fire/Lightning Tank/Breaker, the Amplifier of its
// element; with only one Dark Tank/Breaker, the Overlinker of Dark (the only Overlinker there is); with only one Dark/Nihil/Fire/Ice
// Support/Amplifier/Overlinker, the Breaker of its element; with only one Support/Amplifier of the other elements, the Tank of its element
function observerMode(team, slot) {
  const others = team.cards.map((c, i) => i === slot ? null : edChar(c.char)).filter(Boolean);
  const tb = others.filter(c => ["Tank", "Breaker"].includes(c.class)), sao = others.filter(c => ["Support", "Amplifier", "Overlinker"].includes(c.class));
  if (tb.length === 1 && ["Ice", "Nihil", "Fire", "Lightning"].includes(tb[0].element)) return { mode: "Amplifier", element: tb[0].element };
  if (tb.length === 1 && tb[0].element === "Dark") return { mode: "Overlinker", element: "Dark" };
  if (sao.length === 1 && ["Dark", "Nihil", "Fire", "Ice"].includes(sao[0].element)) return { mode: "Breaker", element: sao[0].element };
  if (sao.length === 1) return { mode: "Tank", element: sao[0].element };
  return null;
}
function teamEffects(team) {
  const fx = typeof TEAM_EFFECTS === "object" ? TEAM_EFFECTS : null, found = new Map();
  if (!fx) return [];
  // stack: what two copies of the same buff share. The same buff under one stack is not added twice (two Amplifiers give
  // ATK +20%, not +40%); by default each source is its own stack
  // type: what kind of thing the source is, shown beside its name
  const add = (type, entries, slot, source, art, info, swap, stack = source) => {
    const counted = new Set();
    for (const e of entries || []) {
      if (e.draft && !FX_DRAFTS) continue;
      const text = swap ? swapElement(e.text, swap) : e.text, key = `${e.kind}|${e.to}|${source}`;
      const item = found.get(key) || found.set(key, { kind: e.kind, to: e.to, texts: [], buffs: [], source, type, stack, art, info, owners: [], draft: false }).get(key);
      // The same sentence on two rank levels counts twice (Watanabe's "+10%" at SS3 and again at SSS)
      const said = `${e.rank || ""}|${text}`;
      // Each buff keeps its sentence and kind: a reduction on the enemy shows the condition in its tip (teamBuffs)
      if (!item.texts.includes(said)) { item.texts.push(said); item.buffs.push(...(e.buffs || []).map(b => ({ ...b, text, kind: e.kind, rank: e.rank }))); }
      item.draft ||= Boolean(e.draft);
      // One owner per source, however many sentences it has
      if (counted.has(key)) continue;
      counted.add(key);
      const owner = item.owners.find(o => o.slot === slot);
      if (owner) owner.count++;
      else item.owners.push({ slot, count: 1 });
    }
  };
  // The class a member counts as: Ishmael: Parhelion is the class her Observation Notes make her
  const classOf = (c, i) => { const ch = edChar(c.char); return ch?.class === "Observer" ? observerMode(team, i)?.mode : ch?.class; };
  const tankBreakers = team.cards.filter((c, i) => ["Tank", "Breaker"].includes(classOf(c, i))).length;
  team.cards.forEach((c, slot) => {
    const ch = edChar(c.char);
    if (!ch) return;
    if (slot === team.captain && LEADER_SKILLS[ch.name]) add("Leader", fx.leader[ch.name], slot, LEADER_SKILLS[ch.name][0], ch.portrait, LEADER_SKILLS[ch.name][1]);
    // The class of each frame (its Class skill): one stack per class, so two Amplifiers don't add up
    // "only": counts with exactly one team member of those classes (Overlink Ascension: "only one Support/Amplifier/Overlinker")
    const only = list => team.cards.filter((m, i) => i !== slot && list.includes(classOf(m, i)) || i === slot && list.includes(ch.class)).length === 1;
    // Ishmael: Parhelion's Observation Notes (her Core skill): the one Tank/Breaker or Support/Amplifier/Overlinker of the team makes her a class of its element
    const observer = ch.class === "Observer" ? observerMode(team, slot) : null;
    const modes = (fx.class?.[ch.name] || []).filter(e => (!e.only || only(e.only)) && (!e.mode || e.mode.includes(observer?.mode)))
      .map(e => observer && e.mode ? { ...e, buffs: e.buffs.map(b => b.stat === "Element DMG" ? { ...b, stat: `${observer.element} DMG` } : b) } : e);
    add("Class", modes, slot, `${ch.name} · ${t(ch.class)}`, ch.skillArt?.Class || ch.symbol, "", "", `class:${ch.class}`);
    // The other skills: a rank skill's level only from the rank it unlocks at, a Leap skill only with the Leap on the card
    const reached = rank => CATALOG.ranks.indexOf(c.rank) >= CATALOG.ranks.indexOf(rank);
    // solo: only with exactly one Tank or Breaker in the team ("if there is only one Tank/Breaker member")
    const skillFx = (fx.skill?.[ch.name] || []).filter(e => (!e.rank || reached(e.rank)) && (!e.leap || c.leap) && (!e.solo || tankBreakers === 1));
    // One stack per frame: its reductions are one effect, made stronger by its own ranks ("adds")
    for (const [type, list] of Object.entries(edGroupBy(skillFx, e => e.skill))) add("Skill", list, slot, `${ch.name} · ${t(type)}`, ch.skillArt?.[type] || "", "", "", `frame:${slot}`);
    // Memory sets: a Weapon Harmony on a memory adds 2 pieces of it (Harmony Absorption), as on the card
    const pieces = new Map();
    for (const name of c.mem) if (name) pieces.set(name, (pieces.get(name) || 0) + 1);
    if (c.wh) pieces.set(c.wh, (pieces.get(c.wh) || 0) + 2);
    for (const [name, count] of pieces) {
      const art = memSet(name)[0], sets = MEMORY_EFFECTS[name] || [];
      for (const pcs of [2, 4]) if (count >= pcs) add("Memory", fx.memory[name]?.[pcs], slot, t("{name} {n}-piece", { name, n: pcs }), art.startsWith("assets/") ? art : "", sets[pcs / 2 - 1]);
    }
    const weapon = edWeapon(c.weapon);
    if (weapon) {
      const row = WEAPONS.find(w => w[1] === weapon.name);
      add("Weapon", fx.weapon[weapon.name], slot, weapon.name, weapon.art, row?.[4]);
      // The Harmony skill comes with harmonizing the signature weapon (level 2 of its Harmonization)
      const harmony = c.wh && WEAPON_HARMONY[weapon.name];
      if (harmony) add("Harmony", fx.harmony[weapon.name], slot, harmony[0], `${CHARS}/${harmony[2]}`, harmony[1]);
    }
    for (const name of c.matrix) if (name) add("Resonance", fx.resonance[name], slot, name, WEAPON_RES(name), RESONANCE_EFFECTS[name]);
    const cub = c.cub && CATALOG.characters.find(other => other.construct === c.cub);
    if (cub) {
      const folder = c.cub.split("/").at(-2), skills = CUB_SKILLS[folder] || [];
      skills.forEach(([name, text], index) => {
        if (c.cubOff[index]) return;
        // The Active skill takes the element of whoever carries the C.U.B.
        const active = index === 0 && CUB_ACTIVE.includes(folder), element = active ? ch.element : "";
        add("C.U.B.", fx.cub[folder]?.[index], slot, active ? swapElement(name, element) : name, cubActiveFor(cub.skills[index], element) || cub.construct, active ? swapElement(text, element) : text, element);
      });
    }
  });
  return [...found.values()];
}
/* The team's buffs summed, in three parts: what every member gets, what each character gets on top of that, and the debuffs
   on the enemy. Each part maps "stat|flat" to { stat, flat, total, kind, sources, draft }: total is everything that counts,
   Passive and Active together, and kind is "active" when any of it is not always on. sources lists where it comes from, as
   { label, value, per, max, kind, text, note, counted }: a buff that stacks keeps its value per stack and the number of
   stacks (per × max), shown as "+3% ×5"; counted is false for what does not add up, and note says why.
   A source counts once per part, however many wear it ("This effect does not stack"); a negative value is a debuff; a buff
   for one class goes to the teammates of that class; a buff in an enemy sentence that raises a stat is the wearer's own */
// The elements and Effects a team's page is about: an Energy page keeps only its element (Ice: Ice Resistance, not Glaciation
// Resistance: the game's "DMG Boost Description" says Energy DMG ignores Effect Resistance), an Effect page keeps the Effect
// and its element (Darkflow: Darkflow and Dark). null while no page is picked
function fxPageTypes(path) {
  const name = path ? pageName(path) : "";
  if (!name) return null;
  if (path.startsWith("energy/")) return new Set([name]);
  return new Set([name, ...ENERGY.filter(e => ENERGY_EFFECT[e] === name || ENERGY_SPECIAL[e] === name)]);
}
// A buff of an element or Effect the page is not about ("Dark DMG" on a Fire team) does nothing for the team: left out
const FX_TYPED = new RegExp(String.raw`^(${[...ENERGY, ...EFFECT, ...SPECIAL_EFFECT].join("|")}) (?:DMG|Resistance)$`);
function teamBuffs(team) {
  const whole = new Map(), enemy = new Map(), chars = team.cards.map(() => new Map()), types = fxPageTypes(team.page);
  // An Annihilator "makes the elemental resistance reductions and DMG bonuses the other members apply count for all elements,
  // without changing the DMG type; Physical effects are not converted" (CN notice of Stars Ensnared, docs/patch-notes-cn.md)
  const annihilator = team.cards.some(c => edChar(c.char)?.class === "Annihilator");
  // A buff: stacks[kind] maps a stack to the strongest value under it (two Amplifiers: one ATK +20%)
  const put = (part, b, item) => {
    // "Element DMG": the element of the frame the effect comes from (the Amplifier's element)
    const own = b.stat === "Element DMG" ? `${edChar(team.cards[item.owners[0].slot].char).element} DMG` : b.stat;
    let stat = own;
    // Not the Annihilator's own buffs: the notice speaks of what the other members apply
    const fromAnnihilator = item.owners.every(o => edChar(team.cards[o.slot].char)?.class === "Annihilator");
    const elemental = annihilator && !fromAnnihilator && stat.match(/^(?:Fire|Lightning|Ice|Dark|Nihil) (DMG|Resistance)$/);
    if (elemental) stat = `All Elemental ${elemental[1]}`;
    const type = stat.match(FX_TYPED)?.[1];
    if (types && type && !types.has(type)) return;
    // The rank a skill's level unlocks at tells apart two lines of one skill (Watanabe's SSS-Rank at SS3 and at SSS)
    const value = b.value * (b.max || 1);
    // An Active buff keeps its sentence: what sets it off and how long it lasts (Da Vinci's +20% lasts 2s)
    const entry = { label: `${item.source}${b.rank ? ` (${b.rank})` : ""}`, type: item.type, value, per: b.max ? b.value : 0, max: b.max || 0, kind: item.kind,
      text: item.kind !== "passive" && b.text ? t(b.text) : "", note: elemental ? t("{stat}, made all-elemental by the Annihilator", { stat: t(own) }) : "", counted: true };
    if (value < 0) return reduce(stat, own, b, item, entry);
    if (FX_NOT_DAMAGE.has(stat)) return;
    const key = `${stat}|${b.flat ? 1 : 0}`;
    const row = part.get(key) || part.set(key, { stat, flat: !!b.flat, stacks: { passive: new Map(), active: new Map() }, draft: false }).get(key);
    const stacks = row.stacks[item.kind], had = stacks.get(item.stack);
    const stack = had || stacks.set(item.stack, { best: entry, all: [] }).get(item.stack);
    stack.all.push(entry);
    if (had) {
      const loser = value > had.best.value ? had.best : entry;
      if (loser !== entry) stack.best = entry;
      loser.counted = false;
      const why = item.stack.startsWith("class:") ? t("does not add up with the same class") : t("does not add up with the stronger one");
      loser.note = [loser.note, why].filter(Boolean).join("; ");
    }
    row.draft ||= item.draft;
  };
  /* Reductions on the enemy. Those of constructs' skills and classes are shared: they only renew, whatever the effect is
     called, and the strongest prevails (a Tank swapping to a Breaker leaves one "Extra DMG Reduction decreases" in the game).
     Each memory set (2 and 4 pieces apart), weapon and resonance is an effect of its own and adds on top, even when its text
     uses the name of a frame's effect (Unimate's Scorching Invasion). Each stack (a frame, a memory, a resonance) has its
     base, the strongest it applies, and a frame's ranks add to its own ("adds": Watanabe's Scorching Invasion −25%, −10% at
     SS3 and −10% at SSS, makes −45%). It is one value, shown as Active; each base has its sentence in the tip, so a source
     that needs a state says so (Breaker's −30% during Hypermatrix Deduction).
     cuts: stat → { stat, flat, draft, stacks: Map(stack|own stat → { shared, base: entry, adds: [entry] }) } */
  const cuts = new Map();
  const reduce = (stat, own, b, item, entry) => {
    entry.kind = "active";
    entry.text = !b.adds && b.text ? t(b.text) : "";
    const cut = cuts.get(stat) || cuts.set(stat, { stat, flat: !!b.flat, draft: false, stacks: new Map() }).get(stat);
    // own: the stat before an Annihilator turns it into All Elemental. A rank adds only to the reduction of its own element
    // (Nanami: Startrail's Lightning −45% and Fire −45% are two options, not one of −65%)
    const id = `${item.stack}|${own}`;
    const shared = item.type === "Skill" || item.type === "Class";
    const stack = cut.stacks.get(id) || cut.stacks.set(id, { shared, base: null, adds: [] }).get(id);
    if (b.adds) stack.adds.push(entry);
    // A weaker base of the same stack is covered by the stronger one, and not listed
    else if (!stack.base || entry.value < stack.base.value) stack.base = entry;
    cut.draft ||= item.draft;
  };
  const items = teamEffects(team), replaced = new Set();
  // Counts only when the new reduction is really on (its Leap, its one Tank/Breaker: teamEffects already checked both)
  for (const item of items) for (const b of item.buffs) {
    const swap = item.type === "Skill" && FX_REPLACES[team.cards[item.owners[0].slot].char];
    if (swap && b.stat === swap[0] && types?.has(b.stat.match(FX_TYPED)[1])) replaced.add(`${item.stack}|${swap[1]}`);
  }
  for (const item of items) {
    // The same buff of one source lands once in each part, even when two characters wear the source
    const done = new Set();
    item.buffs.forEach((b, i) => {
      const once = (id, part) => {
        if (done.has(`${id}|${i}`)) return;
        done.add(`${id}|${i}`);
        put(part, b, item);
      };
      if (b.value < 0 && replaced.has(`${item.stack}|${b.stat}`)) return;
      if (b.value < 0) once("enemy", enemy);
      else if (item.to === "team" && b.class) team.cards.forEach((c, slot) => { if (edChar(c.char)?.class === b.class) once(slot, chars[slot]); });
      else if (item.to === "team") once("whole", whole);
      else for (const { slot } of item.owners) once(slot, chars[slot]);
    });
  }
  const sum = list => list.reduce((total, s) => total + s.value, 0);
  // What counts first, Passive before Active, the strongest first
  const sorted = list => list.sort((a, b) => b.counted - a.counted || (a.kind === "active") - (b.kind === "active") || Math.abs(b.value) - Math.abs(a.value));
  // Each buff: the total is the strongest of every stack, Passive and Active
  for (const row of [whole, ...chars].flatMap(part => [...part.values()])) {
    const stacks = [...row.stacks.passive.values(), ...row.stacks.active.values()];
    row.total = sum(stacks.map(s => s.best));
    row.kind = row.stacks.active.size ? "active" : "passive";
    row.sources = sorted(stacks.flatMap(s => s.all));
  }
  // Each reduction: the strongest shared stack (its base plus its own adds) and every stack that is not shared; the other
  // shared ones are listed as renewed over
  for (const cut of cuts.values()) {
    const stacks = [...cut.stacks.values()].filter(s => s.base);
    if (!stacks.length) continue;
    const options = stacks.filter(s => s.shared).map(s => [s.base, ...s.adds]).sort((a, b) => sum(a) - sum(b));
    const counted = [...(options[0] || []), ...stacks.filter(s => !s.shared).flatMap(s => [s.base, ...s.adds])];
    const renewed = options.slice(1).flat();
    for (const entry of renewed) {
      entry.counted = false;
      entry.note = [entry.note, t("renewed over by the stronger one")].filter(Boolean).join("; ");
    }
    enemy.set(cut.stat, { stat: cut.stat, flat: cut.flat, draft: cut.draft, kind: "active", total: sum(counted), sources: [...counted, ...renewed] });
  }
  return { whole, enemy, chars };
}
const fxValue = (n, flat) => `${n < 0 ? "−" : "+"}${Math.round(Math.abs(n) * 100) / 100}${flat ? "" : "%"}`;
// Whether the sources and "Per character" are open: kept here because the box is drawn again whenever the team changes
let edFxSourcesOpen = false, edFxPeopleOpen = false;
const fxToggleLabel = () => t(edFxSourcesOpen ? "Hide sources" : "Show sources");
addEventListener("toggle", e => { if (e.target.matches?.(".fx-people")) edFxPeopleOpen = e.target.open; }, true);
addEventListener("click", e => {
  const button = e.target.closest?.(".fx-toggle");
  if (!button) return;
  edFxSourcesOpen = !edFxSourcesOpen;
  button.closest(".team-fx").classList.toggle("fx-open", edFxSourcesOpen);
  button.setAttribute("aria-expanded", edFxSourcesOpen);
  button.textContent = fxToggleLabel();
});
function teamEffectsHtml(team) {
  const { whole, enemy, chars } = teamBuffs(team);
  if (!whole.size && !enemy.size && !chars.some(part => part.size)) return "";
  const { c1, c2, cp } = edTheme(team);
  const kindName = kind => t(FX_KINDS.find(k => k[0] === kind)?.[1] || "Active");
  const chip = (kind, text, tip) => `<span class="fx-v fx-${kind}"${tip ? tipAttr(kindName(kind), tip) : ""}>${text}<span class="vh"> ${kindName(kind)}</span></span>`;
  // A source that stacks shows its value per stack and how many stacks: "+3% ×5"
  const amount = (s, flat) => s.max ? `${fxValue(s.per, flat)}<small class="fx-max">×${s.max}</small>` : fxValue(s.value, flat);
  const tipLine = (s, flat) => `${s.label} [${t(s.type)}]: ${fxValue(s.value, flat)}${s.max ? ` (${fxValue(s.per, flat)} × ${s.max})` : ""}${s.text ? ` (${s.text})` : ""}${s.note ? ` (${s.note})` : ""}`;
  const sources = row => `<ul class="fx-src">${row.sources.map(s => `<li${s.counted ? "" : ' class="fx-off"'}>${chip(s.kind, amount(s, row.flat))}
      <div><b>${esc(s.label)}</b> <small class="fx-type">${esc(t(s.type))}</small>${s.text ? `<p>${esc(s.text)}</p>` : ""}${s.note ? `<p class="fx-note">${esc(s.note)}</p>` : ""}</div></li>`).join("")}</ul>`;
  const order = row => (i => i < 0 ? FX_STAT_ORDER.length : i)(FX_STAT_ORDER.indexOf(row.stat)) * 2 + (row.flat ? 1 : 0);
  const rows = part => [...part.values()].sort((a, b) => order(a) - order(b)).map(row => `<li class="fx-stat-row${row.draft ? " fx-draft" : ""}">
      <span class="fx-stat">${esc(t(row.stat))}${row.flat ? ` <small>${t("flat")}</small>` : ""}</span>
      ${chip(row.kind, fxValue(row.total, row.flat), row.sources.map(s => tipLine(s, row.flat)).join("\n\n"))}${sources(row)}</li>`).join("");
  const list = part => part.size ? `<ul class="fx-stats">${rows(part)}</ul>` : `<p class="empty">${t("None")}</p>`;
  const people = team.cards.map((c, slot) => ({ ch: edChar(c.char), slot })).filter(({ ch }) => ch).map(({ ch, slot }) => `<div class="fx-char ed-${ED_BARS[slot]}">
      <p class="fx-char-name">${pic(ch.portrait)}<b>${esc(ch.name)}</b></p>${list(chars[slot])}</div>`).join("");
  const legend = FX_KINDS.map(([kind, label, hint]) => `<span class="fx-v fx-${kind}"${tipAttr(t(label), t(hint))}>${t(label)}</span>`).join("");
  return `<section class="team-fx${edFxSourcesOpen ? " fx-open" : ""}" aria-labelledby="teamFxTitle" style="--c1:${c1};--c2:${c2};--cp:${cp}">
    <div class="team-fx-head"><h2 id="teamFxTitle"${tipAttr(t("Team Effects"), t("Buffs from the classes, rank skills, Leader Skill, memories, weapons, resonances and C.U.B.s, and every reduction on the enemy, for the team's Energy or Effect. Each value is the total, Passive and Active together: the most the team reaches with everything running at once. Reductions from constructs' skills and classes only renew (the strongest counts); memories, weapons and resonances add on top. Bonuses to a single skill are not counted. Use Show sources, or hover or tap a value, to see where it comes from."))} tabindex="0">${t("Team Effects")}</h2><p class="fx-legend">${legend}<button type="button" class="fx-toggle" aria-expanded="${edFxSourcesOpen}">${fxToggleLabel()}</button></p></div>
    <div class="fx-parts">
      <div class="fx-part fx-whole"><h3>${t("Whole team")}</h3>${list(whole)}</div>
      <div class="fx-part fx-enemy"><h3>${t("Enemy debuffs")}</h3>${list(enemy)}</div>
    </div>
    <details class="fx-people"${edFxPeopleOpen ? " open" : ""}><summary>${t("Per character")}</summary><div class="fx-char-grid">${people}</div></details></section>`;
}

/* form pieces, used by the Team box and by the panel a card opens */
const edGroupBy = (list, key) => list.reduce((out, item) => ((out[key(item)] ||= []).push(item), out), {});
const edField = (label, control, wide) => `<label class="ed-field${wide ? " wide" : ""}"><span>${label}</span>${control}</label>`;

const edShortName = card => card.char ? card.char.split(":")[0] : "";
const ED_ORDER_SEP = " → ";
// The rotation order is kept as text ("Teddy → Lucia → Teddy"), the same text the site shows; the chips just edit it
const edOrderTokens = order => order.split("→").map(t => t.trim()).filter(Boolean);
function edOrderBody(team) {
  const tokens = edOrderTokens(team.order);
  const slotOf = token => team.cards.findIndex(c => edShortName(c) === token);
  const chips = tokens.map((token, n) => {
    const i = slotOf(token), ch = i >= 0 ? edChar(team.cards[i].char) : null;
    return `<button type="button" class="ed-order-chip ed-${ED_BARS[Math.max(i, 0)]}" data-ed-order-remove="${n}" aria-label="${esc(t("Remove {name} (step {n})", { name: token, n: n + 1 }))}"${tipAttr(token, t("Click to remove"))}>
      <b>${n + 1}</b>${ch ? pic(ch.portrait) : ""}<span>${esc(token)}</span></button>`;
  }).join(`<i class="ed-order-arrow" aria-hidden="true">→</i>`);
  const adds = team.cards.map((c, i) => {
    const ch = edChar(c.char);
    return `<button type="button" class="ed-order-add ed-${ED_BARS[i]}" data-ed-order-add="${i}"${ch ? "" : " disabled"}
      aria-label="${esc(t("Add {name} to the rotation", { name: ch ? edShortName(c) : t("{slot} slot", { slot: ED_SLOTS[i] }) }))}"${tipAttr(ch ? edShortName(c) : "", t("Add to the rotation"))}>
      ${ch ? pic(ch.portrait) : `<span class="ed-order-empty" aria-hidden="true">+</span>`}<span>${esc(ch ? edShortName(c) : ED_SLOTS[i])}</span></button>`;
  }).join("");
  return `<div class="ed-order-line" aria-live="polite">${chips || `<span class="ed-order-hint">${strong(t("**Tap a character** below to build the **order they swap in**."))}</span>`}</div>
    <div class="ed-order-bar"><span class="ed-order-label">${t("Add")}</span><div class="ed-order-adds">${adds}</div>
    <button type="button" class="ed-order-tool" data-ed-order-undo${tokens.length ? "" : " disabled"}>↶ ${t("Undo")}</button>
    <button type="button" class="ed-order-tool" data-ed-order-clear${tokens.length ? "" : " disabled"}>${t("Clear")}</button></div>`;
}
function edPageBody(team) {
  const dir = kind => kind === "Energy" ? "energy-type" : "effects";
  return Object.entries(edGroupBy(CATALOG.pages, p => p.kind)).map(([kind, list]) => `<div class="ed-page-group">
    <small>${esc(t(kind))}</small><div class="ed-page-options">${list.map(p => `<button type="button" class="ed-page-option${p.path === team.page ? " on" : ""}"
      data-ed-page="${esc(p.path)}" aria-pressed="${p.path === team.page}"${tipAttr(t(p.name), t(kind))}>${menuIcon(dir(kind), p.name)}<span>${esc(t(p.name))}</span></button>`).join("")}</div></div>`).join("");
}
// The tag field: the team's tags as chips, then a box to type in. Typing lists the tags other teams already use
// (most used first), and Enter or a comma adds what is typed as it is, the way Tenor tags a GIF
const edTagsBody = team => `${team.tags.map((tag, i) => `<span class="ed-tag-chip">${esc(tag)}<button type="button" data-ed-tag-remove="${i}"
    aria-label="${esc(t("Remove the tag {tag}", { tag }))}">×</button></span>`).join("")}${team.tags.length < ED_TAG_MAX
  ? `<input id="edTagInput" class="ed-tag-input" maxlength="${ED_TAG_LEN}" autocomplete="off" role="combobox" aria-autocomplete="list"
    aria-expanded="false" aria-controls="edTagList" aria-label="${t("Add a tag")}" placeholder="${team.tags.length ? t("Add a tag") : t("Type a tag, like Warzone or Budget")}">`
  : `<small class="ed-tag-full">${t("{n} tags at most", { n: ED_TAG_MAX })}</small>`}`;
// Every tag the teams on the site use, with how many use it, most used first; the seeds come after them
function edTagPool() {
  const count = new Map();
  const add = (tag, n) => { const key = tag.toLowerCase(), had = count.get(key); count.set(key, { tag: had?.tag || tag, n: (had?.n || 0) + n }); };
  for (const comp of Object.values(typeof COMPS === "object" ? COMPS : {}))
    for (const v of comp.variants || []) for (const tag of v.tags || []) add(tag, 1);
  for (const tag of ED_TAG_SEEDS) add(tag, 0);
  return [...count.values()].sort((a, b) => b.n - a.n || a.tag.localeCompare(b.tag));
}
let edTagActive = -1;
// The suggestions under the box: tags that start with what is typed, then those that only contain it, leaving out the team's own;
// a new tag ("Add …") comes last when no suggestion is exactly what is typed
function edTagOptions(typed) {
  const query = typed.trim().toLowerCase(), have = new Set(edDraft.tags.map(t => t.toLowerCase()));
  const pool = edTagPool().filter(o => !have.has(o.tag.toLowerCase()));
  const starts = o => o.tag.toLowerCase().startsWith(query);
  const found = query ? [...pool.filter(starts), ...pool.filter(o => !starts(o) && o.tag.toLowerCase().includes(query))] : pool;
  const list = found.slice(0, 8);
  const fresh = edTag(typed);
  if (fresh && !have.has(fresh.toLowerCase()) && !list.some(o => o.tag.toLowerCase() === fresh.toLowerCase())) list.push({ tag: fresh, fresh: true });
  return list;
}
function edTagMenu(show = true) {
  const input = $("#edTagInput"), menu = $("#edTagList");
  if (!menu) return;
  const options = input && show ? edTagOptions(input.value) : [];
  if (edTagActive >= options.length) edTagActive = options.length - 1;
  menu.hidden = !options.length;
  input?.setAttribute("aria-expanded", String(!!options.length));
  if (edTagActive >= 0) input?.setAttribute("aria-activedescendant", `edTagOpt${edTagActive}`);
  else input?.removeAttribute("aria-activedescendant");
  menu.innerHTML = options.map((o, i) => `<li id="edTagOpt${i}" role="option" class="ed-tag-option${i === edTagActive ? " on" : ""}" data-ed-tag-pick="${esc(o.tag)}"
    aria-selected="${i === edTagActive}">${o.fresh ? `<span>${t("Add")} <b>${esc(o.tag)}</b></span><small>${t("new tag")}</small>`
    : `<span>${esc(o.tag)}</span>${o.n ? `<small>${esc(tn(o.n, "{n} team", "{n} teams"))}</small>` : ""}`}</li>`).join("");
}
// Adds a tag to the draft, written the way the site already has it when it is an existing one
function edAddTag(raw) {
  const tag = edTag(raw);
  if (!tag) return;
  const known = edTagPool().find(o => o.tag.toLowerCase() === tag.toLowerCase());
  edSetTags([...edDraft.tags, known?.tag || tag]);
}
// Saves the tags and draws the field again, keeping the typing box focused
function edSetTags(tags) {
  edDraft = edClean({ ...edDraft, tags });
  edSave();
  edStatus("");
  edTagActive = -1;
  $("#edTags").innerHTML = edTagsBody(edDraft);
  // Focusing the new box opens the suggestions again, for the next tag
  $("#edTagInput")?.focus();
}
// Leader and Starter list the characters by name, so this part is drawn again when a character changes
// Leader, Starter and Focus as rows of buttons: each position by its character's portrait, or by the game's orb icon of its
// color while empty. They are radio buttons, so edRead() reads them as it read the old selects
function edRolesBody(team) {
  const label = i => edShortName(team.cards[i]) || t("{slot} slot", { slot: ED_SLOTS[i] });
  const face = i => { const ch = edChar(team.cards[i].char); return pic(ch ? ch.portrait : MEMORY_RES(`${ED_SLOTS[i]} Orb`)); };
  const pick = (key, value, current, inner, name, slot = "") => `<label class="ed-role-pick${slot}"${tipAttr(name, "")}>
    <input type="radio" name="${key}" value="${value}"${value === current ? " checked" : ""} aria-label="${esc(name)}">${inner}</label>`;
  const group = (key, title, auto) => `<div class="ed-field ed-role" role="radiogroup" aria-labelledby="edRole-${key}"><span id="edRole-${key}">${t(title)}</span>
    <div class="ed-role-picks">${auto ? pick(key, -1, team[key], `<span class="ed-role-auto" aria-hidden="true">${t("Auto")}</span>`, t("Automatic: most invested")) : ""}
    ${[0, 1, 2].map(i => pick(key, i, team[key], face(i), label(i), ` ed-${ED_BARS[i]}${team.cards[i].char ? "" : " ed-empty"}`)).join("")}</div></div>`;
  return `<h2 class="ed-team-heading">${t("Battle positions")}</h2>
      ${group("captain", "Leader")}${group("starter", "Starter")}${group("focus", "Focus", true)}`;
}
/* The guide: the team's own text, written in a small Markdown editor below the cards and shown at the bottom of the team's page
   (guideHtml() in app.js draws it, here for Preview too). Links stay out, as in every text of a team; videos go in with the
   YouTube button, as a [video:id] line, so only YouTube videos can be shown, and images with the Image button, as an
   [img:host/path] line, only from the image sites of edImageRef() */
const ED_GUIDE_TOOLS = [
  ["h", "Heading", `<b class="md-glyph">H</b>`],
  ["b", "Bold", `<b class="md-glyph">B</b>`],
  ["i", "Italic", `<i class="md-glyph">I</i>`],
  ["s", "Strikethrough", `<s class="md-glyph">S</s>`],
  "|",
  ["quote", "Quote", `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 9.5C2 6.5 3.6 4.4 6.3 3.5l.5 1.1C5.3 5.3 4.6 6.3 4.5 7.5H7V13H2zm7 0c0-3 1.6-5.1 4.3-6l.5 1.1c-1.5.7-2.2 1.7-2.3 2.9H14V13H9z"/></svg>`],
  ["code", "Code", `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.3 4.3 1.6 8l3.7 3.7-1 1L-.1 8l4.4-4.7zm5.4 0 1-1L16.1 8l-4.4 4.7-1-1L14.4 8z"/></svg>`],
  "|",
  ["ul", "Bulleted list", `<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="2.5" cy="3.5" r="1.5"/><circle cx="2.5" cy="8" r="1.5"/><circle cx="2.5" cy="12.5" r="1.5"/><path d="M6 2.7h9v1.6H6zm0 4.5h9v1.6H6zm0 4.5h9v1.6H6z"/></svg>`],
  ["ol", "Numbered list", `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.2 1.5h1.9v4H2V2.6h-.8zM1 8.6c0-.9.6-1.4 1.4-1.4s1.4.5 1.4 1.2c0 .6-.4 1-1 1.5l-.5.4h1.5v1H1v-.9l1.3-1.1c.3-.3.4-.5.4-.7s-.1-.4-.3-.4-.4.2-.4.5zM6 2.7h9v1.6H6zm0 4.5h9v1.6H6zm0 4.5h9v1.6H6z"/></svg>`],
  "|",
  ["img", "Image", `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 2h14v12H1zm1.5 1.5v7.4l3.2-3.4 2.6 2.7 1.8-1.8 3.4 3.4V3.5zM11 4.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"/></svg>`],
  ["yt", "YouTube video",`<svg class="md-yt" viewBox="0 0 24 17" aria-hidden="true"><path d="M23.5 2.7A3 3 0 0 0 21.4.5C19.5 0 12 0 12 0S4.5 0 2.6.5A3 3 0 0 0 .5 2.7C0 4.6 0 8.5 0 8.5s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8z"/><path fill="#fff" d="m9.6 12.1 6.2-3.6-6.2-3.6z"/></svg>`]
];
// The Notes of each position use the same editor with the text tools only: the card's box is small, so no headings, images or videos
const ED_NOTES_TOOLS = ["b", "i", "s", "|", "quote", "code", "|", "ul", "ol"].map(key => key === "|" ? key : ED_GUIDE_TOOLS.find(tool => tool[0] === key));
/* A Markdown box: Write/Preview and the formatting buttons above a textarea. "notes" marks the boxes of the positions,
   whose preview is drawn as the card shows it (guideHtml() without media) */
function edMdEditor({ tools, notes, textarea }) {
  const buttons = tools.map(tool => tool === "|" ? `<span class="md-sep" aria-hidden="true"></span>`
    : `<button type="button" class="md-tool" data-md="${tool[0]}" aria-label="${t(tool[1])}"${tipAttr(t(tool[1]))}>${tool[2]}</button>`).join("");
  return `<div class="md-editor${notes ? " md-notes-editor" : ""}">
      <div class="md-bar" role="toolbar" aria-label="${t("Formatting")}">
        <button type="button" class="md-mode on" data-md-mode="write" aria-pressed="true">${t("Write")}</button>
        <button type="button" class="md-mode" data-md-mode="preview" aria-pressed="false">${t("Preview")}</button>
        <span class="md-tools">${buttons}</span>
      </div>
      ${textarea}
      <div class="md-preview ${notes ? "md-notes" : "guide-body"}" hidden></div>
    </div>`;
}
function edGuideBody(team) {
  return `<section class="ed-guide" aria-labelledby="edGuideTitle">
    <div class="ed-guide-head"><p>${t("How the team works, step by step. It shows below the cards on the team's page.")}</p></div>
    ${edMdEditor({ tools: ED_GUIDE_TOOLS, textarea: `<textarea name="desc" class="md-text" maxlength="${ED_LIMITS.desc}" aria-labelledby="edGuideTitle"
        placeholder="${t("How the team plays, where it shines, and what to swap in")}">${esc(team.desc)}</textarea>` })}
    <p class="ed-hint">${t("Optional. ## for a heading, **bold**, *italic*, - for a list. Links are not allowed; add images and videos with their buttons.")}</p>
  </section>`;
}
// A toolbar button applied to the guide's text: around the selection, or at the start of each selected line
function edGuideTool(kind, area) {
  const { value, selectionStart: from, selectionEnd: to } = area;
  const wrap = { b: "**", i: "*", s: "~~", code: "`" }[kind];
  const prefix = { h: "## ", quote: "> ", ul: "- " }[kind];
  let text, caret;
  if (wrap) {
    const picked = value.slice(from, to) || t("text");
    text = value.slice(0, from) + wrap + picked + wrap + value.slice(to);
    caret = [from + wrap.length, from + wrap.length + picked.length];
  } else if (prefix || kind === "ol") {
    const start = value.lastIndexOf("\n", from - 1) + 1, lines = value.slice(start, to).split("\n");
    const block = lines.map((line, n) => (prefix || `${n + 1}. `) + line).join("\n");
    text = value.slice(0, start) + block + value.slice(to);
    caret = [start + block.length, start + block.length];
  } else if (kind === "yt" || kind === "img") {
    let line;
    if (kind === "yt") {
      const link = prompt(t("Paste the link of a YouTube video"));
      if (link === null || !link.trim()) return;
      const id = edYoutubeId(link);
      if (!id || ED_YOUTUBE_ID.test(link.trim())) return edStatus("That is not a link to a YouTube video.");
      line = `[video:${id}]`;
    } else {
      const link = prompt(t("Paste the direct link of an image on Imgur, ImgBB, Postimages, Catbox or Lightshot"));
      if (link === null || !link.trim()) return;
      const ref = edImageRef(link);
      if (!ref) {
        if (/(^|\/\/|\.)(prnt\.sc|prntscr\.com)\//i.test(link.trim())) return edStatus("Lightshot: right-click the image and copy the image address.");
        if (/(^|\/\/|\.)ibb\.co\//i.test(link.trim())) return edStatus("ImgBB: use the Direct link of the image.");
        return edStatus("That is not a direct link to an image on Imgur, ImgBB, Postimages, Catbox or Lightshot.");
      }
      line = `[img:${ref}]`;
    }
    // The video or image goes on a line of its own, after the line the cursor is on, which stays as it was
    const end = value.indexOf("\n", to) < 0 ? value.length : value.indexOf("\n", to);
    const before = value.slice(0, end), block = (before ? "\n" : "") + line + (value.slice(end) ? "" : "\n");
    text = before + block + value.slice(end);
    caret = [end + block.length, end + block.length];
  } else return;
  if (text.length > area.maxLength) return edStatus("The text is too long for that.");
  area.value = text;
  area.focus();
  area.setSelectionRange(...caret);
  area.dispatchEvent(new Event("input", { bubbles: true }));
}
addEventListener("click", e => {
  const mode = e.target.closest?.("[data-md-mode]"), tool = e.target.closest?.("[data-md]");
  const box = (mode || tool)?.closest(".md-editor");
  if (!box) return;
  const area = $(".md-text", box), preview = $(".md-preview", box);
  if (mode) {
    const show = mode.dataset.mdMode === "preview";
    box.querySelectorAll("[data-md-mode]").forEach(b => { b.classList.toggle("on", b === mode); b.setAttribute("aria-pressed", String(b === mode)); });
    if (show) preview.innerHTML = guideHtml(area.value, !box.classList.contains("md-notes-editor")) || `<p class="empty">${t("Nothing to preview yet.")}</p>`;
    area.hidden = show;
    preview.hidden = !show;
    $(".md-tools", box).classList.toggle("off", show);
    return;
  }
  if (!area.hidden) edGuideTool(tool.dataset.md, area);
});
// The Team box in four rows: name and the battle positions side by side; the subtitle; the tags; the battle positions side by side; the rotation across the whole width
function edTeamBody(team) {
  return `<legend>${t("Team")}</legend><div class="ed-team-layout">
    <label class="ed-team-name"><span class="ed-team-heading">${t("Team name")}</span>
      <input name="name" maxlength="${ED_LIMITS.name}" value="${esc(team.name)}" placeholder="${t("Team name")}" autocomplete="off"></label>
    <label class="ed-team-block ed-team-sub"><span class="ed-team-heading">${t("Subtitle")}</span>
      <input name="sub" maxlength="${ED_LIMITS.sub}" value="${esc(team.sub)}" placeholder="${t("Short line under the name (optional)")}" autocomplete="off"></label>
    <div class="ed-team-block ed-team-tags"><h2 class="ed-team-heading">${t("Tags")}</h2><div class="ed-tag-field"><div id="edTags" class="ed-tags">${edTagsBody(team)}</div>
      <ul id="edTagList" class="ed-tag-list" role="listbox" aria-label="${t("Tags")}" hidden></ul></div></div>
    <input type="hidden" name="page" value="${esc(team.page)}">
    <section id="edRoles" class="ed-team-roles" aria-label="${t("Battle positions")}">${edRolesBody(team)}</section>
  </div>`;
}
// The Team Builder opens on step 1, the choice of the team's element or Effect page, until the draft has one.
// "Change" on step 2 goes back to it; the team and its equipment stay as they are
let edChoosing = false;
function edChooseBody(team) {
  return `<section class="ed-choose" aria-label="${t("Team page")}">
    <h2>${t("Which Energy or Effect is your team for?")}</h2>
    <p class="sub">${strong(t("The team is published **on that page**. You can **change it later**."))}</p>
    <div class="ed-page-groups ed-page-step">${edPageBody(team)}</div>
    ${team.page ? `<p><button type="button" class="ed-pill" data-ed="back">← ${t("Back to the team")}</button></p>` : ""}
  </section>`;
}
// Step 2: one header. The actions, with Publish last, line up with the row under the title: the chosen page
// with Change and the how-to. Publish sends right away: the verification runs out of sight and only shows up, floating at
// the bottom of the screen, when Cloudflare asks the visitor to click it, so it never pushes the page down
function edHead(team) {
  const page = CATALOG.pages.find(p => p.path === team.page);
  const dir = page?.kind === "Energy" ? "energy-type" : "effects";
  const help = edHelpOpen();
  return `<header class="ed-head">
      <div class="ed-head-title">
        <h1>${t("Team Builder")}</h1>
        <div class="ed-head-meta">
          <div class="ed-head-page">${page ? menuIcon(dir, page.name) : ""}<span><small>${esc(t(page?.kind || "Page"))}</small><b>${esc(page?.name || "")}</b></span>
            <button type="button" class="ed-pill" data-ed="choose">${t("Change")}</button></div>
          <button type="button" class="ed-link" data-ed-help aria-expanded="${help}" aria-controls="edHelp">${t("How to use the Team Builder")}</button>
        </div>
      </div>
      <div class="ed-head-actions" role="group" aria-label="${t("Share and send")}">
        <button type="button" class="ed-pill" data-ed="link" title="${t("Copy link")}">${t("Link")}</button>
        <button type="button" class="ed-pill" data-export>${t("Export")}</button>
        <button type="button" class="ed-pill ed-pill-danger" data-ed="reset">${t("Clear all")}</button>
        <span class="ed-head-sep" aria-hidden="true"></span>
        ${edEditing
          ? `<button type="button" class="ed-pill" data-ed="stop-edit">${t("Stop editing")}</button>
        <button type="button" class="ed-cta" data-ed="save-edit">${t("Save changes")}</button>`
          : `<button type="button" class="ed-pill" data-ed="drafts" aria-expanded="${edDraftsOpen}" aria-controls="edDrafts">${t("My drafts")}</button>
        <button type="button" class="ed-pill" data-ed="save-draft"${tipAttr(t("Save draft"), t("Keeps this team in your account, on any device, without publishing it. Only you can see it."))}>${t("Save draft")}</button>
        <button type="button" class="ed-cta" data-ed="send"${tipAttr(t("Publish"), t("Your team goes on its page right away, under your Discord name. Admins take down teams that break the rules."))}>${t("Publish")}</button>`}
      </div>
      <label class="ed-trap" aria-hidden="true">Website<input id="edWebsite" tabindex="-1" autocomplete="off"></label>
    </header>
    <div id="edCaptcha" class="ed-captcha" role="dialog" aria-label="${t("Verification")}"><p>${t("Confirm you are human to publish the team.")}</p></div>
    <div id="edDrafts" class="ed-help-box ed-drafts"${edDraftsOpen ? "" : " hidden"}>${edDraftsOpen ? edDraftsBody() : ""}</div>
    <div id="edHelp" class="ed-help-box"${help ? "" : " hidden"}>
      <button type="button" class="ed-help-close" data-ed-help aria-label="${t("Close")}"${tipAttr(t("Close"), "")}>${edRotIco("x")}</button>
      <ol class="ed-help">${ED_HELP.map(line => `<li>${strong(esc(t(line)))}</li>`).join("")}</ol></div>`;
}
// Reads the form back into a team. Fields the page doesn't show right now keep what the team had
function edRead(form) {
  const value = (key, old) => form.elements[key] ? form.elements[key].value : old;
  const radio = (key, old) => form.elements[key]?.value === "" ? old : Number(form.elements[key]?.value ?? old);
  return edClean({
    page: value("page", edDraft.page), name: value("name", edDraft.name), sub: value("sub", edDraft.sub), order: value("order", edDraft.order),
    captain: radio("captain", edDraft.captain), starter: radio("starter", edDraft.starter), focus: radio("focus", edDraft.focus), tags: edDraft.tags,
    desc: value("desc", edDraft.desc),
    cards: edDraft.cards.map((c, i) => {
      const v = (key, old) => value(`c${i}.${key}`, old);
      return { char: c.char, cub: c.cub, rank: v("rank", c.rank), weapon: c.weapon, weaponRank: c.weaponRank,
        wh: v("wh", c.wh), res: c.res, core: c.core, leap: c.leap,
        desc: v("desc", c.desc), rotation: v("rotation", c.rotation),
        mem: c.mem.slice(), memRes: c.memRes.map(pair => pair.slice()), matrix: c.matrix.slice(),
        cubSkills: c.cubSkills.slice(), cubOff: c.cubOff.slice() };
    })
  });
}

/* searchable icon choices for each equipment slot */
// The tint of a memory in the menus, from the bonus name of its set: its element or Effect, else what it helps with
const ED_BOOST_TINT = [["Support", "#ff8fc7"], ["Survival", "#ff8fc7"], ["Weaken", "#ff9f45"], ["Dodge", "#d9dde6"], ["Basic Attack", "#b98a5e"]];
function edMemTint(name) {
  const boost = ED_MEMORY_BOOST.get(name) || "";
  if (!boost || boost.includes(" Event Set ")) return "";
  const kind = Object.keys(TILE_COLOR).find(key => boost.includes(` ${key} `));
  return TILE_COLOR[kind] || ED_BOOST_TINT.find(([word]) => boost.includes(word))?.[1] || "#7d8799";
}
const edMemInfo = name => MEMORY_EFFECTS[name] ? memoryInfo(name) : "";
let edPickerTarget = null;
let edCubSkillPick = null;

const ED_RES_SKILL_KEYS = { "Red Orb": "Red Orb", "Yellow Orb": "Yellow Orb", "Blue Orb": "Blue Orb", "Basic Attack": "Basic Attack",
  "Signature Move": "Signature", "QTE": "QTE", "Core Passive": "Core", "Class Skill": "Class" };
const edMemResArt = (ch, name) => name === "Any ATK" ? CATALOG.allAtk : ch?.skillArt?.[ED_RES_SKILL_KEYS[name]] || CATALOG.memoryResonances[name]
  || (!ch && name === "Basic Attack" ? ED_BASIC_ATTACK_ART : ED_BLANK_RESONANCE);
function edPickerOptions(kind, i, side) {
  const c = edDraft.cards[i];
  const ch = edChar(c.char);
  if (kind === "char") {
    // With a team page chosen, its element (or Derivative Effect) decides who is up front; the rest wait behind "Others"
    const page = CATALOG.pages.find(p => p.path === edDraft.page);
    const fits = character => !page || (page.kind === "Energy" ? character.element === page.name : (CONSTRUCTS[character.name]?.[4] || "") === page.name);
    return CATALOG.characters.map(character => ({
      value: character.name, label: character.name, art: character.portrait,
      info: [character.element, character.class].filter(Boolean).map(v => t(v)).join(" · "), more: !fits(character)
    })).sort((a, b) => (CONSTRUCTS[b.value]?.[0] ?? 0) - (CONSTRUCTS[a.value]?.[0] ?? 0)); // newest first
  }
  // What puts a memory up front for this character: its signature, a bonus that fits it, or being in a build of this team or of the site
  const edUpFront = () => {
    const signatures = new Map();
    if (ch?.signature) signatures.set(ch.signature, edShortName(c));
    return { signatures, worn: edMemoryUse(c.char), fit: edMemoryFit(ch), inDraft: new Set(edDraft.cards.flatMap(card => [...card.mem, card.wh].filter(Boolean))) };
  };
  if (kind === "mem") {
    // This character's signature memory comes first, then the memories the site's builds of this character use most
    const { signatures, worn, fit } = edUpFront();
    const rank = name => signatures.has(name) ? [0, [...signatures.keys()].indexOf(name)] : edNoHeal(ch, name) ? [3, 0] : worn.has(name) ? [1, -worn.get(name)]
      : fit.has(name) ? [2, fit.get(name).order] : [3, 0];
    const list = CATALOG.memories.map((name, index) => ({
      value: name, label: name, art: MEM_INDEX.get(name).ext ? memFile(name, "1-4") : "",
      info: (signatures.has(name) ? `${t("Signature memory of {name}", { name: signatures.get(name) })}\n\n` : "") + edMemInfo(name),
      badge: signatures.has(name) ? "Signature" : worn.has(name) && !edNoHeal(ch, name) ? tn(worn.get(name), "In {n} build", "In {n} builds") : "",
      tint: edMemTint(name),
      fit: fit.get(name)?.label || "", order: [...rank(name), index]
    })).sort((a, b) => a.order[0] - b.order[0] || a.order[1] - b.order[1] || a.order[2] - b.order[2]);
    // Up front: this character's signature, memories already in this team, the few the site's builds of this character use most,
    // and every memory whose bonus fits the character. With no character picked, the first few of the list
    const inDraft = new Set(edDraft.cards.flatMap(card => card.mem.filter(Boolean)));
    let shown = 0;
    list.forEach(option => {
      const name = option.value;
      option.more = edNoHeal(ch, name) || !(signatures.has(name) || inDraft.has(name) || fit.has(name) || ((worn.has(name) || !ch) && shown++ < ED_MEMORY_MAIN));
    });
    return list;
  }
  // The catalog lists frames oldest first; C.U.B.s are picked newest first
  if (kind === "cub") {
    // Like the memories: the C.U.B.s of the character's element up front, the rest (even other frames' signatures) behind "Others".
    // Lingya always stays up front, for its exclusive orb generation. A C.U.B. goes on one character only, so those on other cards are left out
    return CATALOG.characters.filter((character, at, all) => character.construct && all.findIndex(other => other.construct === character.construct) === at
      && !edDraft.cards.some((card, k) => k !== i && card.cub === character.construct)).reverse().map(character => ({
      value: character.construct, label: iconName(character.construct), art: character.construct, info: `${character.name}'s C.U.B.`,
      more: !!ch && character.element !== ch.element && !character.construct.includes("/lingya/")
    }));
  }
  if (kind === "rank") return CATALOG.ranks.map(rank => ({ value: rank, label: rank, art: `assets/rank/${rank}.png` }));
  if (kind === "weapon") return edWeaponOptions(c.char).map(option => ({
    value: `${option.name}::${option.rank}`, label: option.label, art: option.art, info: option.info, stars: option.rank
  }));
  if (kind === "mx") return edMatrixChoices(ch, c.weaponRank);
  if (kind === "memres") {
    const options = side === "bottom" ? ED_BOTTOM_RESONANCES : ED_UPPER_RESONANCES;
    const main = side === "bottom" ? ED_BOTTOM_MAIN : ED_UPPER_MAIN;
    // The subtext is what tells apart skills that share an icon, so it is shown under the name, not only in the tooltip
    return options.map(([name, info]) => ({
      value: name, label: name, art: edMemResArt(ch, name), info, more: !main.includes(name),
      sub: info.replace(name, "").replace(/^[\s·]+/, "") || info
    }));
  }
  if (kind === "wh") {
    // Same rule as the memories: only the signature, the ones of the same element or Effect and those in use stay up front. The rest wait behind "Others"
    // Order: the signature, then the Harmonies this character's builds use most, then the rest as the catalog lists them
    const { signatures, fit, inDraft } = edUpFront();
    const worn = edHarmonyUse(c.char);
    const rank = name => signatures.has(name) ? 0 : worn.has(name) ? 1 : 2;
    return CATALOG.harmony.map((name, index) => ({
      value: name, label: name, art: memFile(name, "WH", "png"),
      info: (signatures.has(name) ? `${t("Signature memory of {name}", { name: signatures.get(name) })}\n\n` : "") + edMemInfo(name),
      badge: signatures.has(name) ? "Signature" : worn.has(name) && !edNoHeal(ch, name) ? tn(worn.get(name), "In {n} build", "In {n} builds") : "",
      tint: edMemTint(name),
      more: edNoHeal(ch, name) || !(signatures.has(name) || fit.has(name) || worn.has(name) || inDraft.has(name)),
      order: [rank(name), -(worn.get(name) || 0), index]
    })).sort((a, b) => a.order[0] - b.order[0] || a.order[1] - b.order[1] || a.order[2] - b.order[2]);
  }
  return [];
}
function edPickerCurrent(kind, c, slot, side) {
  if (kind === "char") return c.char;
  if (kind === "cub") return c.cub;
  if (kind === "rank") return c.rank;
  if (kind === "weapon") return c.weapon ? `${c.weapon}::${c.weaponRank}` : "";
  if (kind === "mem") return c.mem[slot];
  if (kind === "mx") return c.matrix[slot];
  if (kind === "memres") return c.memRes[slot][side === "bottom" ? 1 : 0];
  if (kind === "wh") return c.wh;
  return "";
}
const ED_PICKER_LABELS = {
  char: "Character", cub: "C.U.B.", rank: "Rank", weapon: "Weapon", mem: "Memory",
  mx: "Weapon resonance", memres: "Memory resonance", wh: "Weapon Harmony"
};
function edPositionPicker(picker, stage, anchor) {
  const bounds = stage.getBoundingClientRect(), rect = anchor.getBoundingClientRect();
  const width = Math.max(1, Math.min(440, stage.clientWidth - 16));
  const left = Math.max(8, Math.min(rect.left - bounds.left, stage.clientWidth - width - 8));
  const anchorBottom = rect.bottom - bounds.top, gap = 6;
  // Always opens below the icon, like every menu: the C.U.B. sits at the bottom of its card, where the stage ends, and the menu
  // simply runs over what follows (the stage does not clip it)
  picker.style.width = `${width}px`;
  picker.style.left = `${left}px`;
  // The memory resonance menu shows its six slots and the options together, so it gets more room
  picker.style.maxHeight = picker.classList.contains("ed-res-menu") ? `${Math.min(window.innerHeight * .88, 680)}px` : `${Math.min(window.innerHeight * .7, 500)}px`;
  picker.style.top = `${anchorBottom + gap}px`;
}
function edShowPicker(kind, i, slot, side, anchor) {
  const picker = $("#edPicker"), stage = $("#edStage");
  if (!picker || !stage) return;
  clearTimeout(edTimer);
  edTimer = 0;
  picker.className = "ed-picker";
  picker.classList.remove("ed-res-menu");
  const c = edDraft.cards[i], options = edPickerOptions(kind, i, side);
  const current = edPickerCurrent(kind, c, slot, side);
  const title = kind === "memres"
    ? `${ED_SLOTS[i]} · ${t("Slot {n}", { n: slot + 1 })} · ${t(side === "bottom" ? "Bottom resonance" : "Upper resonance")}`
    : `${ED_SLOTS[i]} · ${kind === "mem" ? t("Memory {n}", { n: slot + 1 }) : t(ED_PICKER_LABELS[kind])}`;
  const choices = [
    ...(kind === "char" || kind === "mem" || kind === "cub" || kind === "weapon" || kind === "mx" || kind === "wh"
      ? [{ value: "", label: t("None") }] : []),
    ...options
  ];
  edPickerTarget = { kind, card: i, slot, side };
  const split = edMoreSplit(choices, current, kind === "char");
  picker.innerHTML = `<div class="ed-picker-head"><strong>${esc(title)}</strong><small>${t("Choose an icon")}</small></div>
    <button type="button" class="ed-picker-close" data-ed-picker-close aria-label="${t("Close")}">×</button>
    <input id="edPickerSearch" type="search" placeholder="${esc(t("Search {name}", { name: t(ED_PICKER_LABELS[kind]) }))}" aria-label="${esc(t("Search {name}", { name: t(ED_PICKER_LABELS[kind]) }))}" autocomplete="off">
    <div id="edPickerOptions" class="ed-picker-options" role="group" aria-label="${esc(t("{name} options", { name: title }))}">
      ${split.ordered.map((option, at) => `<button type="button" class="ed-picker-option${option.value === current ? " on" : ""}${option.badge ? " hot" : option.fit ? " fit" : ""}${option.more ? " more" : ""}${option.tint ? " tint" : ""}"${option.tint ? ` style="--tint:${option.tint}"` : ""}${option.more && !split.open ? " hidden" : ""}
        data-ed-picker-value="${esc(option.value)}" data-ed-picker-name="${esc(option.label)}" data-ed-picker-at="${at}" data-ed-picker-search="${esc(plain(`${option.label} ${option.info || ""}`))}"
        aria-pressed="${option.value === current}"${tipAttr(option.label, option.info || "")}>
        ${option.badge || option.fit ? `<em class="ed-badge">${esc(option.badge || option.fit)}</em>` : ""}
        ${option.art ? pic(option.art) : `<span class="ed-picker-noart" aria-hidden="true">×</span>`}${option.stars ? starOverlay(Number(option.stars)) : ""}<span>${esc(option.label)}</span></button>`).join("")}
      ${edMoreButton(split.count, split.open)}
    </div><p class="ed-picker-empty" hidden>${t("No options match this search.")}</p>`;
  picker.querySelectorAll("img").forEach(img => { img.draggable = false; });
  picker.hidden = false;
  edPositionPicker(picker, stage, anchor);
  picker.querySelector("#edPickerSearch")?.focus({ preventScroll: true });
}
// A resonance as a row button shows it: its icon and its name
const ED_RES_FAINT = ["Random", "None"]; // resonances that matter little: shown dimmed
let edApplyAll = { top: false, bottom: false };
const edResChip = (ch, name) => `<span class="ed-res-chip${ED_RES_FAINT.includes(name) ? " faint" : ""}">${pic(edMemResArt(ch, name))}<span>${esc(t(name))}</span></span>`;
// One resonance chosen in the menu. With "apply to all" on for that side, the six memories of the card take it
function edSetMemRes(card, slot, side, value) {
  const c = edDraft.cards[card], at = side === "bottom" ? 1 : 0;
  if (edApplyAll[side === "bottom" ? "bottom" : "top"]) c.memRes.forEach(pair => { pair[at] = value; });
  else c.memRes[slot][at] = value;
  c.res = c.memRes[0][0];
  c.core = c.memRes[0][1];
}
function edShowResonanceMenu(i, anchor, selectedSlot = -1, side = "") {
  const picker = $("#edPicker"), stage = $("#edStage");
  if (!picker || !stage || !anchor) return;
  clearTimeout(edTimer);
  edTimer = 0;
  const c = edDraft.cards[i], ch = edChar(c.char), choosing = selectedSlot >= 0;
  const options = choosing ? edPickerOptions("memres", i, side) : [];
  const current = choosing ? c.memRes[selectedSlot][side === "bottom" ? 1 : 0] : "";
  const split = edMoreSplit(options, current);
  edPickerTarget = { kind: "memresmenu", card: i, slot: selectedSlot, side };
  anchor.setAttribute("aria-expanded", "true");
  picker.className = `ed-picker ed-res-menu${choosing ? " has-options" : ""}`;
  picker.innerHTML = `<div class="ed-picker-head"><strong>${ED_SLOTS[i]} · ${t("Memory resonances")}</strong><small>${t("Choose a memory and resonance side")}</small></div>
    <button type="button" class="ed-picker-close" data-ed-picker-close aria-label="${t("Close")}">×</button>
    <div class="ed-res-menu-list"><div class="ed-res-menu-cols" aria-hidden="true"><span></span><small>${t("UPPER")}</small><small>${t("BOTTOM")}</small></div>
    ${c.memRes.map(([upper, bottom], slot) => `<section class="ed-res-menu-row">
      <strong>${t("Slot {n}", { n: slot + 1 })}</strong>
      <button type="button" data-ed-mem-side="top" data-ed-mem-slot="${slot}" aria-pressed="${choosing && selectedSlot === slot && side === "top"}" aria-label="${t("Slot {n}", { n: slot + 1 })}, ${t("Upper resonance")}">
        ${edResChip(ch, upper)}</button>
      <button type="button" data-ed-mem-side="bottom" data-ed-mem-slot="${slot}" aria-pressed="${choosing && selectedSlot === slot && side === "bottom"}" aria-label="${t("Slot {n}", { n: slot + 1 })}, ${t("Bottom resonance")}">
        ${edResChip(ch, bottom)}</button>
    </section>`).join("")}</div>`;
  if (choosing) picker.insertAdjacentHTML("beforeend", `<div class="ed-res-menu-options">
    <div class="ed-res-menu-choice-head"><strong>${t("Slot {n}", { n: selectedSlot + 1 })} · ${t(side === "bottom" ? "Bottom resonance" : "Upper resonance")}</strong>
      <label class="ed-res-menu-all"><input type="checkbox" data-ed-apply-all="${side === "bottom" ? "bottom" : "top"}"${edApplyAll[side === "bottom" ? "bottom" : "top"] ? " checked" : ""}> ${t("Apply to all 6")}</label></div>
    <div class="ed-picker-options" role="group" aria-label="${t("Slot {n}", { n: selectedSlot + 1 })}, ${t(side === "bottom" ? "Bottom resonance" : "Upper resonance")}">
      ${split.ordered.map(option => `<button type="button" class="ed-picker-option${option.value === current ? " on" : ""}${option.more ? " more" : ""}"${option.more && !split.open ? " hidden" : ""}
        data-ed-memres-value="${esc(option.value)}" aria-pressed="${option.value === current}"${tipAttr(option.label, option.info || "")}>
        ${option.art ? pic(option.art) : `<span class="ed-picker-noart" aria-hidden="true">×</span>`}<span>${esc(t(option.label))}</span>${option.sub ? `<small>${esc(t(option.sub))}</small>` : ""}</button>`).join("")}
      ${edMoreButton(split.count, split.open)}
    </div></div>`);
  picker.querySelectorAll("img").forEach(img => { img.draggable = false; });
  picker.hidden = false;
  edPositionPicker(picker, stage, anchor);
}
function edFilterPicker(query) {
  const term = searchQueries(query).length, box = $("#edPickerOptions");
  if (!box) return;
  let visible = 0;
  const more = $("[data-ed-more]", box), expanded = more?.getAttribute("aria-expanded") === "true";
  // Searching looks through every option, the closest names first (nameCloseness), then the ones that
  // match only in their info (a memory's boost); with no search, the first order comes back and the
  // "Others" ones follow the button
  const options = [...box.querySelectorAll(".ed-picker-option")];
  const found = searchRank(options, query, option => option.dataset.edPickerName, () => "", option => option.dataset.edPickerSearch);
  const ranked = options.map(option => ({ option, tier: term ? found.get(option) ?? -1 : 0, at: Number(option.dataset.edPickerAt) }));
  ranked.sort((a, b) => (a.tier < 0) - (b.tier < 0) || a.tier - b.tier || a.at - b.at);
  ranked.forEach(({ option, tier: rank }) => {
    box.insertBefore(option, more || null);
    option.hidden = term ? rank < 0 : option.classList.contains("more") && !expanded;
    if (rank >= 0) visible++;
  });
  if (more) more.hidden = !!term;
  const empty = $(".ed-picker-empty");
  if (empty) empty.hidden = visible > 0;
}
// The six resonances of each side of a card, counted, with their icons: shown in the box beside the memories.
// Each side is a button that opens the resonance menu on it
function edResTotals(c, i) {
  const ch = edChar(c.char);
  return ["top", "bottom"].map((side, at) => {
    const counts = new Map();
    c.memRes.forEach(pair => counts.set(pair[at], (counts.get(pair[at]) || 0) + 1));
    return `<button type="button" class="ed-res-total" data-ed-res-side="${side}" data-ed-res-card="${i}" aria-haspopup="dialog" aria-controls="edPicker"
      title="${t("Choose {name}", { name: t(at ? "Bottom resonance" : "Upper resonance") })}"><small>${t(at ? "Bottom" : "Upper")} · 6</small>
      <span class="ed-res-lines">${[...counts].map(([name, count]) => `<span class="ed-res-line">${pic(edMemResArt(ch, name), 'alt="" draggable="false"')}<span>${count}× ${esc(t(name))}</span></span>`).join("")}</span></button>`;
  }).join("");
}

/* stage: the three cards as the site draws them, with every icon slot an editor target */
function edStageBody() {
  const theme = edTheme(edDraft), views = edDraft.cards.map((c, i) => edCardView(c, i, edDraft));
  shownTeam = { id: "", title: edDraft.name.trim() || t("Untitled team"), cards: edCards(edDraft), theme };
  // #compBox is what the sliding cards measure, as on team pages
  return `<div id="compBox">${pager(views)}<section class="comp ed-live" style="--c1:${theme.c1};--c2:${theme.c2};--cp:${theme.cp}">${views.map(card).join("")}</section></div><div id="edPicker" class="ed-picker" hidden></div>`;
}
function edSetDetailWidth() {
  $("#edStage")?.classList.toggle("ed-sliding", isSliding());
  const card = $("#edStage .comp .card"), detail = $("#edDetail");
  if (card && detail) detail.style.setProperty("--ed-slide-width", `${card.offsetWidth}px`);
}
function edBeltIndex(belt) {
  const middle = belt.scrollLeft + belt.clientWidth / 2;
  return [...belt.children].reduce((best, item, i) => {
    const distance = Math.abs(item.offsetLeft + item.offsetWidth / 2 - middle);
    return distance < best.distance ? { index: i, distance } : best;
  }, { index: 0, distance: Infinity }).index;
}
function edSyncDetailBelt(source) {
  if (!matchMedia("(max-width:600px)").matches) return;
  const target = source.matches("#edDetail") ? $("#edStage .comp") : $("#edDetail");
  if (!target) return;
  if (!source.children.length || source.children.length !== target.children.length) return;
  const active = edBeltIndex(source);
  const item = target.children[active];
  const left = item.offsetLeft + item.offsetWidth / 2 - target.clientWidth / 2;
  if (Math.abs(target.scrollLeft - left) > 1) target.scrollLeft = left;
}
let edBeltTouch = null;
$("#main").addEventListener("touchstart", e => {
  const belt = e.target.closest?.("#edStage .comp, #edDetail");
  if (!belt || e.touches.length !== 1 || e.target.closest("input,textarea,select,button,a")) return;
  edBeltTouch = { belt, index: edBeltIndex(belt), x: e.touches[0].clientX, y: e.touches[0].clientY, horizontal: false };
}, { passive: true });
$("#main").addEventListener("touchmove", e => {
  if (!edBeltTouch || e.touches.length !== 1) return;
  const dx = e.touches[0].clientX - edBeltTouch.x, dy = e.touches[0].clientY - edBeltTouch.y;
  if (!edBeltTouch.horizontal && Math.abs(dx) < 8) return;
  if (Math.abs(dx) <= Math.abs(dy)) return;
  edBeltTouch.horizontal = true;
  e.preventDefault();
}, { passive: false });
const edEndBeltTouch = e => {
  const touch = edBeltTouch;
  edBeltTouch = null;
  if (!touch?.horizontal) return;
  const end = e.changedTouches[0]?.clientX;
  if (end === undefined || Math.abs(end - touch.x) < 36) return;
  const step = end < touch.x ? 1 : -1;
  const target = touch.belt.children[Math.max(0, Math.min(touch.index + step, touch.belt.children.length - 1))];
  if (target) touch.belt.scrollTo({
    left: target.offsetLeft + target.offsetWidth / 2 - touch.belt.clientWidth / 2,
    behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth"
  });
};
$("#main").addEventListener("touchend", edEndBeltTouch, { passive: true });
$("#main").addEventListener("touchcancel", () => { edBeltTouch = null; }, { passive: true });
const edDetailSizer = new ResizeObserver(edSetDetailWidth);
// The cards come out of card() as the site shows them; links and native image dragging are disabled for editing.
function edWire() {
  const stage = $("#edStage");
  if (!stage) return;
  const comp = $(".comp", stage);
  edDetailSizer.disconnect();
  if (comp) edDetailSizer.observe(comp);
  edSetDetailWidth();
  stage.querySelectorAll("a[href]").forEach(a => a.removeAttribute("href"));
  stage.querySelectorAll("img").forEach(img => { img.draggable = false; });
  stage.querySelectorAll(".card").forEach((el, i) => {
    el.dataset.edCard = i;
    el.removeAttribute("tabindex");
    el.removeAttribute("role");
    el.setAttribute("aria-label", t("Edit the {slot} slot", { slot: ED_SLOTS[i] }));
    const mark = (node, drop, slot, side) => {
      if (!node) return;
      node.dataset.edDrop = drop;
      if (slot !== undefined) node.dataset.edSlot = slot;
      if (side) node.dataset.edSide = side;
      node.draggable = false;
      node.tabIndex = 0;
      node.setAttribute("role", "button");
      const labels = { char: t("character"), rank: t("rank"), weapon: t("weapon"), wh: "Weapon Harmony",
          mem: t("Memory {n}", { n: Number(slot) + 1 }), mx: t("Weapon resonance {n}", { n: Number(slot) + 1 }), cub: "C.U.B.",
          cubskill: t("C.U.B. skill {n}", { n: Number(slot) + 1 }) };
      // An accessible name has to include the text the slot shows (an empty slot shows "Construct", a weapon its name)
      const shown = node.textContent.trim().replace(/\s+/g, " ");
      node.setAttribute("aria-label", `${shown ? `${shown}, ` : ""}${t("{name} selector", { name: labels[drop] })}`);
      node.title = t("Choose {name}", { name: labels[drop] });
      if (drop === "mem" || drop === "mx") node.title += t(". Drag it onto another slot of this card to swap them");
    };
    const c = edDraft.cards[i], ch = edChar(c.char), cardMemories = $(".mem", el);
    const memoryGroup = document.createElement("div");
    memoryGroup.className = "ed-memory-group";
    cardMemories.before(memoryGroup);
    memoryGroup.insertAdjacentHTML("beforeend", `<button type="button" class="ed-memory-resonance-button" data-ed-memres-menu="${i}"
      aria-haspopup="dialog" aria-controls="edPicker" aria-expanded="false">${t("Memory Resonances")}</button>`);
    memoryGroup.append(cardMemories);
    mark($(".portrait", el), "char");
    if (c.char) $(".portrait", el).title = t("Choose character, or drag it onto another card to swap positions");
    mark($(".rank", el), "rank");
    // Leap switch under the portrait, for a frame that has a Leap. It stands in for the badge the card shows once published
    $(".portrait .leap", el)?.remove();
    if (ch?.leap) $(".top", el).insertAdjacentHTML("beforeend", `<button type="button" class="ed-leap leap${c.leap ? "" : " off"}" data-ed-leap="${i}"
      aria-pressed="${c.leap}" title="${t(c.leap ? "Uses the Leap Skills. Click to turn off" : "Click if this character uses the Leap Skills")}">Leap</button>`);
    const wp = el.querySelectorAll(".wp > .slot");
    if (ch && edWeaponOptions(ch.name).length) mark(wp[0], "weapon");
    else if (!ch) mark(wp[0], "char");
    if (!c.weaponRank || c.weaponRank === "6") mark(wp[1], "wh");
    el.querySelectorAll(".mem .slot").forEach((s, k) => {
      mark(s, "mem", k);
      s.setAttribute("aria-label", t("Memory {n}", { n: k + 1 }));
    });
    el.querySelectorAll(".mx .slot").forEach((s, k) => mark(s, "mx", k));
    const res = $(".res", el);
    res.innerHTML = edResTotals(c, i);
    const cubSlot = $(".kit > .slot", el);
    mark(cubSlot, "cub");
    const cub = CATALOG.characters.find(candidate => candidate.construct === c.cub);
    el.querySelectorAll(".kit > .cell > .slot").forEach((skill, k) => {
      if (!cub?.skills.length) return;
      mark(skill, "cubskill", k);
      skill.dataset.edCubSkillIndex = k;
      skill.setAttribute("aria-pressed", String(edCubSkillPick?.card === i && edCubSkillPick.index === k));
      skill.classList.toggle("ed-cub-skill-selected", edCubSkillPick?.card === i && edCubSkillPick.index === k);
      skill.title = t("C.U.B. skill {n}. Drag it onto another skill to swap positions, or right-click it (or press and hold) to grey it out (not unlocked).", { n: k + 1 });
    });
    // A picked skill gets its actions in plain sight, so a touch screen needs no hidden gesture to grey it out
    if (cub?.skills.length && edCubSkillPick?.card === i) {
      const off = c.cubOff[c.cubSkills[edCubSkillPick.index]];
      $(".kit", el).insertAdjacentHTML("beforeend", `<div class="ed-cub-actions" role="group" aria-label="${t("C.U.B. skill {n}", { n: edCubSkillPick.index + 1 })}">
        <span>${t(matchMedia("(pointer:coarse)").matches ? "Skill {n} · tap another skill to swap" : "Skill {n} · click another skill to swap", { n: edCubSkillPick.index + 1 })}</span>
        <button type="button" data-ed-cub-action="off">${t(off ? "Use again" : "Grey out")}</button>
        <button type="button" data-ed-cub-action="cancel">${t("Cancel")}</button></div>`);
    }
    el.querySelectorAll(".tag.captain,.tag.starter").forEach(tag => {
      const roleName = tag.classList.contains("captain") ? "captain" : "starter";
      tag.dataset.edRole = roleName;
      tag.title = t("Drag to move {role} to another position", { role: roleName === "captain" ? "Leader" : "Starter" });
    });
    // Swapping two positions: one button on each edge two cards share, or on phones, where one card shows at a time, arrows inside it
    if (i < ED_BARS.length - 1) el.insertAdjacentHTML("beforeend", `<button type="button" class="ed-swap" data-ed-move="${i}" data-ed-to="${i + 1}"
      aria-label="${t("Swap {a} and {b}", { a: ED_SLOTS[i], b: ED_SLOTS[i + 1] })}" title="${t("Swap {a} and {b}, with their equipment", { a: ED_SLOTS[i], b: ED_SLOTS[i + 1] })}">${gameIcon("shuffle")}</button>`);
    el.insertAdjacentHTML("beforeend", `<div class="ed-move">${[i - 1, i + 1].filter(to => ED_BARS[to]).map(to => `<button type="button"
      class="ed-move-${to < i ? "left" : "right"}" data-ed-move="${i}" data-ed-to="${to}" aria-label="${t("Move to {slot}", { slot: ED_SLOTS[to] })}"
      title="${t("Move to {slot}, with the equipment", { slot: ED_SLOTS[to] })}">${to < i ? "‹" : "›"}</button>`).join("")}</div>`);
  });
}
// On phones the cards slide: drawing them again keeps the one on screen, or shows "follow" (where a card just moved)
function edRender(follow) {
  const stage = $("#edStage");
  if (!stage) return;
  const at = follow ?? ($(".comp", stage) && isSliding() ? activeSlide() : 0);
  // The cards grow with their rotation and notes. When the person is working in the boxes below them (adding steps, typing),
  // the page scrolls by the same amount, so what they are using stays where it was instead of sliding away
  const detail = $("#edDetail"), seen = () => detail?.getBoundingClientRect();
  const before = seen(), working = before && before.top < innerHeight && before.bottom > 0 && before.top > stage.getBoundingClientRect().top;
  stage.innerHTML = edStageBody();
  const effects = $("#edEffects");
  if (effects) effects.innerHTML = teamEffectsHtml(edDraft);
  edWire();
  edPaint();
  const box = $(".comp", stage), card = box?.children[at];
  if (at > 0 && card && isSliding()) box.scrollLeft = card.offsetLeft + card.offsetWidth / 2 - box.clientWidth / 2;
  const moved = working ? seen().top - before.top : 0;
  if (moved) scrollBy(0, moved);
}
// Moves a whole position, character and equipment, to another slot. Leader and Starter stay with their characters
function edMoveCard(from, to) {
  if (from === to || !edDraft.cards[from] || !edDraft.cards[to]) return;
  [edDraft.cards[from], edDraft.cards[to]] = [edDraft.cards[to], edDraft.cards[from]];
  for (const field of ["captain", "starter", "focus"]) {
    if (edDraft[field] === from) edDraft[field] = to;
    else if (edDraft[field] === to) edDraft[field] = from;
  }
  edDraft = edClean(edDraft);
  edSave();
  edPickerTarget = null;
  edCubSkillPick = null;
  edRender(to);
  $("#edRoles").innerHTML = edRolesBody(edDraft);
  $("#edOrder").innerHTML = edOrderBody(edDraft);
  edDetailRedraw();
  edStatus(`${ED_SLOTS[from]} and ${ED_SLOTS[to]} swapped, with their equipment.`);
}
function edPaint() {
  const c = edTheme(edDraft);
  $("#main").style.background = edDraft.page ? `linear-gradient(180deg, ${c.c1}38 0%, ${c.c2}1f 100%), var(--bg)` : "";
  const exportButton = $("#main [data-export]");
  if (exportButton) exportButton.disabled = !edCards(edDraft).length;
}
let edTimer = 0;
function edRefresh(now) {
  clearTimeout(edTimer);
  if (now) edRender();
  else edTimer = setTimeout(edRender, 150);
}
// Messages show as a toast at the bottom of the screen, so they are seen wherever the page is scrolled. Each fades after a while
let edStatusTimer = 0;
const edStatus = text => {
  const box = $("#edStatus");
  if (!box) return;
  clearTimeout(edStatusTimer);
  box.textContent = text && t(text);
  box.classList.toggle("on", !!text);
  if (text) edStatusTimer = setTimeout(() => box.classList.remove("on"), 7000);
};

/* Rotation builder. The rotation stays the text of the position ("# Turn" lines and one step per line); the buttons read and write
   that text, so links, saving, sending and the cards need nothing else. A step is "Tap X", "Hold X" or the move alone, plus " 2x" */
const edRotText = turns => turns.map(t => [...(t.name === null ? [] : [`# ${t.name}`]), ...t.steps].join("\n")).join("\n");
function edRotParse(text) {
  const turns = [];
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("#")) turns.push({ name: line.replace(/^#+\s*/, ""), steps: [] });
    else {
      if (!turns.length) turns.push({ name: null, steps: [] });
      turns.at(-1).steps.push(line);
    }
  }
  return turns;
}
// Attacks, Orbs, Actions: the group a step belongs to ("free" for a step written by hand)
const edStepCat = name => (ED_ROT_GROUPS.find(([, names]) => names.includes(name))?.[0] || "free").toLowerCase();
// A step written the standard way, or null for a free step
function edStepParse(text) {
  for (const move of ROTATION_MOVES) {
    const hit = text.match(new RegExp(`^${move.press ? "(Tap|Hold) " : move.hold ? "(?:(Hold) )?" : "()"}${move.name}(?: (\\d+)x)?$`));
    if (hit) return { move, hold: hit[1] === "Hold", count: Number(hit[2]) || 1 };
  }
  return null;
}
const edStepText = ({ move, hold, count }) =>
  `${move.press ? (hold ? "Hold " : "Tap ") : move.hold && hold ? "Hold " : ""}${move.name}${count > 1 ? ` ${count}x` : ""}`;
const ED_ROT_GROUPS = [["Attacks", ["Basic Attack", "Signature", "QTE"]], ["Orbs", ["1st Orb", "Red Orb", "Yellow Orb", "Blue Orb"]],
  ["Actions", ["Swap in", "Swap out", "Dodge"]]];
let edRotActive = [null, null, null]; // the turn each position adds its next step to
let edTab = ["notes", "notes", "notes"];
const edRotIcon = (ch, text) => rotationIcon(ch?.name, text);
function edRotPalette(i) {
  const ch = edChar(edDraft.cards[i].char);
  return ED_ROT_GROUPS.map(([label, names]) => `<div class="ed-rot-group"><small>${t(label)}</small><div>${names.map(name => {
    const move = ROTATION_MOVES.find(m => m.name === name);
    return `<button type="button" class="ed-rot-move" data-rot-act="add" data-rot-i="${i}" data-rot-move="${esc(name)}" aria-label="${esc(t("Add {name}", { name: t(name) }))}">
      ${edRotIcon(ch, move.word) || `<span class="ed-rot-glyph" aria-hidden="true">${edRotIco("plus")}</span>`}<span>${esc(t(name))}</span></button>`;
  }).join("")}</div></div>`).join("");
}
// The small icons of the rotation buttons: strokes on a 16 grid with square ends, so they sit centred and look alike (text arrows fall back to emoji fonts)
const ED_ROT_ICONS = { up: "M8 13V3M3 8l5-5 5 5", down: "M8 3v10M3 8l5 5 5-5", x: "M3.5 3.5l9 9M12.5 3.5l-9 9", minus: "M3 8h10", plus: "M3 8h10M8 3v10" };
const edRotIco = name => `<svg class="ed-rot-ico" viewBox="0 0 16 16" aria-hidden="true"><path d="${ED_ROT_ICONS[name]}"/></svg>`;
// Lines a written step needs before the browser measures it (browsers without field-sizing); about `per` characters fit in one line
const edRotRows = (text, per) => Math.min(6, Math.max(1, Math.ceil(text.length / per)));
// The turns and steps, redrawn on every change; the palette and the text box around it stay where they are
function edRotTurnsBody(i) {
  const c = edDraft.cards[i], ch = edChar(c.char), turns = edRotParse(c.rotation);
  const active = Math.min(edRotActive[i] ?? turns.length - 1, turns.length - 1);
  const btn = (act, ti, s, label, inner, extra = "") => `<button type="button" class="ed-rot-btn" data-rot-act="${act}" data-rot-i="${i}" data-rot-t="${ti}" data-rot-s="${s}" aria-label="${label}"${extra}>${inner}</button>`;
  const body = turns.map((turn, ti) => `<section class="ed-rot-turn${ti === active ? " on" : ""}">
    <div class="ed-rot-turn-head">${turn.name === null ? `<span>${t("Steps")}</span>` : `<textarea class="ed-rot-name" rows="${edRotRows(turn.name, 26)}" data-rot-name data-rot-i="${i}" data-rot-t="${ti}" maxlength="60" aria-label="${t("Turn name")}" autocomplete="off">${esc(turn.name)}</textarea>`}
      ${btn("pick", ti, 0, t("Add the next steps to this turn"), t(ti === active ? "Adding here" : "Add here"), ` aria-pressed="${ti === active}"`)}
      ${btn("copy", ti, 0, t("Duplicate this turn"), t("Duplicate"))}${btn("drop", ti, 0, t("Remove this turn"), edRotIco("x"))}</div>
    <ol>${turn.steps.map((text, s) => {
      const step = edStepParse(text), last = turn.steps.length - 1;
      return `<li class="ed-rot-step" data-cat="${edStepCat(step?.move.name)}"><b>${s + 1}</b>${edRotIcon(ch, text) || `<span class="ed-rot-pad" aria-hidden="true"></span>`}
        ${step ? `<span class="ed-rot-text">${esc(tRot(text))}</span>` : `<textarea class="ed-rot-text" rows="${edRotRows(text, 34)}" data-rot-text data-rot-i="${i}" data-rot-t="${ti}" data-rot-s="${s}" maxlength="200" aria-label="${t("Step {n}", { n: s + 1 })}" autocomplete="off">${esc(text)}</textarea>`}
        <span class="ed-rot-tools">
        ${step?.move.press || step?.move.hold ? btn("hold", ti, s, t(step.hold ? "Hold: on" : "Hold: off"), t("Hold"), ` aria-pressed="${step.hold}"`) : ""}
        ${step ? btn("less", ti, s, t("Fewer times"), edRotIco("minus"), step.count > 1 ? "" : " disabled") + btn("more", ti, s, t("More times"), edRotIco("plus")) : ""}
        ${btn("up", ti, s, t("Move up"), edRotIco("up"), s ? "" : " disabled")}${btn("down", ti, s, t("Move down"), edRotIco("down"), s < last ? "" : " disabled")}${btn("del", ti, s, t("Remove step"), edRotIco("x"))}</span></li>`;
    }).join("")}</ol></section>`).join("");
  return `${body || `<p class="ed-hint">${strong(t("**Tap a move** above to start the rotation."))}</p>`}
    <div class="ed-rot-actions"><button type="button" class="tool" data-rot-act="turn" data-rot-i="${i}">+ ${t("Turn")}</button>
      ${turns.length ? `<button type="button" class="tool ed-rot-clear" data-rot-act="clear" data-rot-i="${i}">${t("Clear rotation")}</button>` : ""}
      <span class="ed-rot-count${c.rotation.length > ED_LIMITS.rotation * 0.9 ? " warn" : ""}" title="${esc(t("A rotation can have up to {n} characters.", { n: ED_LIMITS.rotation }))}">${c.rotation.length} / ${ED_LIMITS.rotation}</span></div>`;
}
// How the rotation reads on the card, kept apart from the steps so it can sit beside them
function edRotPreviewBody(i) {
  const c = edDraft.cards[i], ch = edChar(c.char);
  if (!ch || !edRotParse(c.rotation).some(turn => turn.steps.length)) return "";
  return `<div class="rotation ed-rot-preview"><h3>${t("On the card")}</h3>${rotationBox({ name: ch.name, rotation: { order: edDraft.order, turns: edTurns(c.rotation), source: null } })}</div>`;
}
const edRotDraw = i => {
  const turns = $(`#edRotTurns${i}`), preview = $(`#edRotPreview${i}`);
  if (turns) turns.innerHTML = edRotTurnsBody(i);
  if (preview) preview.innerHTML = edRotPreviewBody(i);
};
function edRotBody(i) {
  const c = edDraft.cards[i];
  // The moves and the free step sit in one column (ed-rot-side) and the turns in the next; on a wide screen the text box is open in a third
  return `<div class="ed-rot" data-ed-rot="${i}"><div class="ed-rot-side">
    <div class="ed-rot-palette" role="group" aria-label="${t("Add a move")}">${edRotPalette(i)}</div>
    <div class="ed-rot-free"><input data-rot-free="${i}" maxlength="200" placeholder="${t("Other step…")}" aria-label="${t("Other step")}" autocomplete="off">
      <button type="button" class="tool" data-rot-act="free" data-rot-i="${i}">${t("Add")}</button></div>
</div>
    <div class="ed-rot-main"><div id="edRotTurns${i}" class="ed-rot-turns">${edRotTurnsBody(i)}</div>
    <div id="edRotLive${i}" class="ed-rot-live" role="status" aria-live="polite"></div></div>
    <div class="ed-rot-aside"><div id="edRotPreview${i}">${edRotPreviewBody(i)}</div>
    <details class="ed-rot-text-edit"${matchMedia("(min-width:1000px)").matches ? " open" : ""}><summary>${t("Edit as text")}</summary>
      ${edField(t("One step per line, # starts a turn"), `<textarea name="c${i}.rotation" rows="10" maxlength="${ED_LIMITS.rotation}" placeholder="${esc(ED_ROTATION_HINT)}">${esc(c.rotation)}</textarea>`)}</details>
  </div></div>`;
}
/* Each position keeps its Notes and Rotation below the team cards, in two tabs so the page stays short. Both stay in the form.
   Desktop and tablet open one position at a time across the whole width, chosen with the buttons above; phones keep a panel per card in the slide belt */
let edDetailCard = 3; // 0-2: a position; 3: the team tab (swap order and guide)
const ED_DETAIL_KEY = "dominik-ed-detail";
let edDetailMode = (() => { try { return localStorage.getItem(ED_DETAIL_KEY) === "all" ? "all" : "one"; } catch { return "one"; } })();
// The layout switch, and the buttons under each card that choose which position's panel is open
const edDetailModeBtn = () => `<button type="button" class="ed-detail-mode" data-ed-detail-mode>${t(edDetailMode === "all" ? "One at a time" : "Side by side")}</button>`;
const edBoxTabs = () => [3, 0, 1, 2].map(i => {
  const ch = i < 3 ? edChar(edDraft.cards[i].char) : null;
  return `<button type="button" class="ed-box-tab${i < 3 ? ` ed-${ED_BARS[i]}` : ""}${i === edDetailCard ? " on" : ""}" data-ed-detail-pick="${i}" aria-pressed="${i === edDetailCard}">${i === 3 ? t("Team") : esc(ch ? edShortName(edDraft.cards[i]) : ED_SLOTS[i])}</button>`;
}).join("");
const edPick = n => {
  edDetailCard = n;
  document.querySelectorAll("#edDetail, .ed-box").forEach(x => { x.dataset.pick = n; });
  edDetailMark();
};
const edDetailMark = () => document.querySelectorAll("[data-ed-detail-pick]").forEach(x => {
  const on = Number(x.dataset.edDetailPick) === edDetailCard;
  x.classList.toggle("on", on);
  x.setAttribute("aria-pressed", on);
});
// The panels, drawn again when a character changes or two positions swap
const edDetailRedraw = () => {
  const detail = $("#edDetail");
  if (detail) { detail.innerHTML = edDetailBody(); detail.dataset.pick = edDetailCard; detail.dataset.mode = edDetailMode; }
  const tabs = $("#edBoxTabs");
  if (tabs) tabs.innerHTML = edBoxTabs();
  const mode = $("[data-ed-detail-mode]");
  if (mode) mode.outerHTML = edDetailModeBtn();
  edDetailMark();
};
function edDetailBody() {
  return edDraft.cards.map((c, i) => {
    const ch = edChar(c.char), tab = (key, label) => `<button type="button" class="${edTab[i] === key ? "on" : ""}" data-ed-tab="${key}" data-ed-tab-i="${i}" aria-pressed="${edTab[i] === key}">${t(label)}</button>`;
    return `<fieldset class="ed-card ed-detail ed-${ED_BARS[i]}">
      <legend>${ED_SLOTS[i]} · ${esc(ch?.name || t("No character"))}</legend>
      <div class="ed-tabs">${tab("notes", "Notes")}${tab("rotation", "Rotation")}</div><div class="ed-detail-fields">
    <div data-ed-pane="notes"${edTab[i] === "notes" ? "" : " hidden"}><div class="ed-field"><span id="edNotes${i}">${t("Notes")}</span>
      ${edMdEditor({ tools: ED_NOTES_TOOLS, notes: true, textarea: `<textarea name="c${i}.desc" class="md-text" rows="8" maxlength="${ED_LIMITS.desc}" aria-labelledby="edNotes${i}"
        placeholder="${t("Why this build, and what to change at other ranks")}">${esc(c.desc)}</textarea>` })}
      <p class="ed-hint">${t("Optional. **bold**, *italic*, - for a list, > for a quote.")}</p></div></div>
    <div data-ed-pane="rotation"${edTab[i] === "rotation" ? "" : " hidden"}>${edRotBody(i)}</div>
      </div></fieldset>`;
  }).join("");
}
// Changes the rotation of one position through its text field, so everything that listens to the form follows
function edRotEdit(i, change, say, focus) {
  const turns = edRotParse(edDraft.cards[i].rotation);
  change(turns);
  const text = edRotText(turns);
  if (text.length > ED_LIMITS.rotation) return edStatus(t("A rotation can have up to {n} characters.", { n: ED_LIMITS.rotation }));
  const field = $("#edForm").elements[`c${i}.rotation`];
  field.value = text;
  field.dispatchEvent(new Event("input", { bubbles: true })); // the form handler saves and redraws the turns
  const live = $(`#edRotLive${i}`);
  if (live && say) live.textContent = t(say);
  for (const selector of [focus].flat()) {
    const target = selector && $(`#edRotTurns${i} ${selector}`);
    if (target && !target.disabled) return target.focus({ preventScroll: true });
  }
}
function edRotAdd(i, text) {
  let at;
  edRotEdit(i, turns => {
    if (!turns.length) turns.push({ name: "Turn 1", steps: [] });
    at = Math.min(edRotActive[i] ?? turns.length - 1, turns.length - 1);
    turns[at].steps.push(text);
    edRotActive[i] = at;
  }, t("{text} added", { text: tRot(text) }));
}

/* applying a selection */
function edApply(kind, name, i, slot, rank = "", side = "") {
  let c = edDraft.cards[i];
  if (kind === "char" && name) {
    const from = edDraft.cards.findIndex((other, index) => index !== i && other.char === name);
    if (from >= 0) {
      [edDraft.cards[i], edDraft.cards[from]] = [edDraft.cards[from], edDraft.cards[i]];
      for (const field of ["captain", "starter", "focus"]) {
        if (edDraft[field] === from) edDraft[field] = i;
        else if (edDraft[field] === i) edDraft[field] = from;
      }
      c = edDraft.cards[i];
    } else {
      const ch = edChar(name), old = edChar(c.char);
      c.char = name;
      c.leap = false;
      // What the previous character brought (its signature C.U.B., memory and resonances) is replaced by the new one's;
      // anything the person picked themselves stays
      const oldMatrix = ED_MATRIX_DEFAULT[old?.class] || [];
      // Signature C.U.B. with skills 1, 2 and 3 on (4 to 6 off)
      // Always the new character's own; a frame with no C.U.B. art leaves the card without one
      // A C.U.B. goes on one character only, so a rank A one another card already carries is left off
      const cubWanted = ch?.construct && !edDraft.cards.some((other, k) => k !== i && other.cub === ch.construct) ? ch.construct : "";
      if (c.cub !== cubWanted) {
        c.cub = cubWanted;
        c.cubSkills = ED_CUB_SKILL_ORDER.slice();
        c.cubOff = ED_CUB_SKILL_ORDER.map(k => k > 2);
      }
      // Signature memory in slots 1, 2, 3 and 5
      // A new character's signature replaces whatever was there; with none, only the previous character's own signature goes
      for (const slot of ED_SIGNATURE_MEMORY_SLOTS) {
        if (ch?.signature) c.mem[slot] = ch.signature;
        else if (old?.signature && c.mem[slot] === old.signature) c.mem[slot] = "";
      }
      // The class's weapon resonances
      const matrixNow = ED_MATRIX_DEFAULT[ch?.class] || [];
      for (let slot = 0; slot < 3; slot++) {
        if (c.matrix[slot] && c.matrix[slot] !== oldMatrix[slot] && c.matrix[slot] !== FIVE_STAR_RESONANCE) continue;
        const res = matrixNow[slot];
        c.matrix[slot] = res && edMatrixOptions(ch).includes(res) ? res : "";
      }
      // A new character comes with the signature weapon at 6★, unless the weapon already set still fits
      const options = edWeaponOptions(name);
      if (!options.some(w => w.name === c.weapon)) {
        // Its own weapon; a frame with none gets the 6-star of its type when there is only one
        const six = options.filter(w => w.rank === "6");
        const signature = options.find(w => w.owner === name && w.rank === "6") || options.find(w => w.owner === name) || (six.length === 1 ? six[0] : null);
        c.weapon = signature ? signature.name : "";
        c.weaponRank = signature ? signature.rank : "";
      }
    }
  } else if (kind === "char") c.char = "";
  else if (kind === "cub") {
    if (c.cub !== name) {
      c.cubSkills = ED_CUB_SKILL_ORDER.slice();
      c.cubOff = ED_CUB_SKILL_ORDER.map(() => false);
    }
    c.cub = name;
  }
  else if (kind === "rank") c.rank = name || "SS";
  else if (kind === "weapon") { c.weapon = name; c.weaponRank = rank; }
  else if (kind === "mem") {
    c.mem[slot] = name;
    if (!name) c.memRes[slot] = ["Any ATK", "Signature Move"];
  }
  else if (kind === "memres") c.memRes[slot][side === "bottom" ? 1 : 0] = name || (side === "bottom" ? "Signature Move" : "Any ATK");
  else if (kind === "mx") c.matrix[slot] = name;
  else if (kind === "wh") c.wh = name;
  c.res = c.memRes[0][0];
  c.core = c.memRes[0][1];
  edDraft = edClean(edDraft);
  edSave();
  edStatus("");
  edPickerTarget = null;
  edCubSkillPick = null;
  edRender();
  if (kind === "char") {
    if ($("#edRoles")) $("#edRoles").innerHTML = edRolesBody(edDraft);
    if ($("#edOrder")) $("#edOrder").innerHTML = edOrderBody(edDraft);
  }
  if (kind === "char") edDetailRedraw();
}
/* publishing a team: /api/submit. Only logged in accounts can publish */
const ED_ERRORS = {
  page: "Pick the page this team belongs to before sending it.",
  name: "Give the team a name before sending it.",
  characters: "A team needs three different characters to be sent.",
  memories: "Fill in the six memories of each character before sending.",
  links: "Links are not allowed in the texts. Remove them and send again.",
  captcha: "The verification failed. Wait for it to finish and send again.",
  early: "That was fast. Wait a few seconds and send again.",
  stale: "This page was open for too long. Send again.",
  duplicate: "This exact team is already on the site.",
  limit: "You published 5 teams on this page in the last 24 hours. Try another page or come back later.",
  "hour-limit": "You published 10 teams in the last hour. Wait a little and try again.",
  "day-limit": "You published 20 teams in the last 24 hours. Come back later.",
  reported: "This team has open reports, so it can't be changed until an admin looks at them.",
  login: "Log in with Discord to publish.",
  origin: "The site could not read this team. Reload the page and send again.",
  off: "Publishing teams is not available right now.",
  bad: "The site could not read this team. Reload the page and send again.",
  restamped: "This page was open for too long. Wait a few seconds and send again.",
  network: "The team could not be sent. Check your connection and try again.",
  forbidden: "Only the author or an admin can change this team.",
  gone: "This team is no longer on the site.",
  state: "This team is no longer on the site."
};
// Mirrors teamProblem() of server/team.js, so most mistakes are caught before the verification shows up
function edProblem(team) {
  if (!team.page) return "page";
  if (team.name.trim().length < 3) return "name";
  const chars = team.cards.map(c => c.char);
  if (chars.some(c => !c) || new Set(chars).size < 3) return "characters";
  if (team.cards.some(c => c.mem.some(m => !m))) return "memories";
  return "";
}
// What the form needs from the server: whether sending is open, the key of the verification and a time stamp
let edConfig = null, edCaptcha = null, edToken = "", edWidget, edWidgetBox = null, edBusy = false;
const edLoadConfig = () => fetch("/api/submit").then(r => r.json()).catch(() => ({ open: false }));
const edSendButton = on => { const b = $('[data-ed="send"]'); if (b) b.disabled = !on; };
const edDone = () => { edBusy = false; edSendButton(true); $("#edCaptcha")?.classList.remove("on"); };
// Publish: checks the team, then runs the verification and sends as soon as it passes. The widget stays out of sight
// unless Cloudflare wants a click, and then floats at the bottom of the screen (.ed-captcha.on)
async function edOpenSend() {
  if (edBusy) return;
  // The draft stays saved in this browser, so the login can take the visitor away and bring them back to it
  // The account known when the page loaded can be out of date: ask again before sending the visitor to Sign in,
  // which shows their own account page when they are in fact logged in
  if (!account.user && account.ready) await loadAccount();
  if (!account.user) {
    if (account.ready) location.href = signInHref("/editor");
    return edStatus(ED_ERRORS.login);
  }
  const problem = edProblem(edDraft);
  if (problem) return edStatus(ED_ERRORS[problem]);
  const config = await edConfig;
  const box = $("#edCaptcha");
  if (!config.open || !box) return edStatus(ED_ERRORS.off);
  edBusy = true;
  edSendButton(false);
  edStatus("Verifying...");
  try {
    await (edCaptcha ||= loadScript("https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"));
  } catch {
    edCaptcha = null;
    edDone();
    return edStatus(ED_ERRORS.network);
  }
  edToken = "";
  // The page is drawn again after some changes, which drops the old widget with its box
  if (edWidgetBox !== box) {
    if (edWidgetBox) try { window.turnstile.remove(edWidget); } catch { /* already gone with its box */ }
    edWidgetBox = box;
    edWidget = window.turnstile.render(box, { sitekey: config.siteKey, theme: "dark", language: LANG === "pt" ? "pt-br" : "en",
      execution: "execute", appearance: "interaction-only",
      "before-interactive-callback": () => box.classList.add("on"),
      "after-interactive-callback": () => box.classList.remove("on"),
      callback: token => { edToken = token; box.classList.remove("on"); edSend(); },
      "expired-callback": () => { edToken = ""; },
      "error-callback": () => { edToken = ""; edDone(); edStatus(ED_ERRORS.captcha); } });
  } else window.turnstile.reset(edWidget);
  window.turnstile.execute(box);
}
async function edSend() {
  edStatus("Sending...");
  const { stamp } = await edConfig;
  const body = { team: edDraft, website: $("#edWebsite").value, stamp, token: edToken };
  const result = await fetch("/api/submit", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })
    .then(r => r.json()).catch(() => ({ error: "network" }));
  // A verification is good for one try: the next click on Publish runs a new one
  edToken = "";
  // Published: open the team's own page, asking for the list again so it is there
  if (result.ok) {
    markFresh();
    location.href = buildHref(result.page, `c-${result.id}`, result.name);
    return;
  }
  edDone();
  if (result.error === "login") { location.href = signInHref("/editor"); return; }
  // A new time stamp starts the 10 seconds the server waits for again, so the message says to wait
  if (result.error === "stale") { edConfig = edLoadConfig(); return edStatus(ED_ERRORS.restamped); }
  edStatus(ED_ERRORS[result.error] || ED_ERRORS.network);
}
// Saves the open team over the one on the site (/api/team-edit). No verification step: the account is the proof
async function edSaveEdit() {
  const problem = edProblem(edDraft);
  if (problem) return edStatus(ED_ERRORS[problem]);
  if (!account.user) return edStatus(ED_ERRORS.login);
  edStatus("Saving...");
  const result = await postJson("/api/team-edit", { id: edEditing, team: edDraft });
  if (result.ok) {
    markFresh();
    edEditing = 0;
    location.href = buildHref(result.page, `c-${result.id}`, result.name);
    return;
  }
  if (result.error === "login") { location.href = signInHref("/editor"); return; }
  edStatus(ED_ERRORS[result.error] || ED_ERRORS.network);
}

const ED_HELP = [ // the steps of the how-to, in the order a team is built; **text** shows in bold
  "Click any **equipment slot** to search and choose from its icons. **Right-click** an equipped item to remove it.",
  "Choose **None** in a selector to clear its slot. Selecting a character already on the team **moves it** to the chosen slot.",
  "Use the **Memory Resonances** button on the memory box to set each memory's **Upper** and **Bottom** resonance.",
  "Click one **C.U.B. skill** and then another to swap their positions, or drag it onto the other. **Right-click** a C.U.B. skill, or press and hold it on a touch screen, to grey it out as not unlocked. Drag **Leader** and **Starter** to another card.",
  "**Drag a portrait** onto another card, or use the **arrows** between the cards, to swap two positions with all their equipment.",
  "Each position has **Notes** and **Rotation** tabs below the cards. Build a rotation by tapping moves, or switch to **\"Edit as text\"**.",
  "The team stays **saved in this browser**, and you can share it as a **link** or an **image**.",
  "You can also **publish** it on the site: **log in with Discord**, and it shows up on its page right away, under your name."
];
// The how-to opens by itself on the first visit only; after that it stays the way the visitor left it
const ED_HELP_KEY = "dominik-editor-help";
function edHelpOpen() {
  try {
    const kept = localStorage.getItem(ED_HELP_KEY);
    if (kept === null) localStorage.setItem(ED_HELP_KEY, "closed");
    return kept === null || kept === "open";
  } catch { return false; }
}
addEventListener("click", e => {
  const button = e.target.closest?.("[data-ed-help]"), box = $("#edHelp");
  if (!button || !box) return;
  const open = box.hidden;
  box.hidden = !open;
  document.querySelectorAll(".ed-link[data-ed-help]").forEach(b => b.setAttribute("aria-expanded", String(open)));
  try { localStorage.setItem(ED_HELP_KEY, open ? "open" : "closed"); } catch { /* storage blocked: it opens closed next time */ }
});

function teamBuilder() {
  edImport();
  edConfig ||= edLoadConfig();
  const message = edMessage;
  edMessage = "";
  // The cards go out as plain HTML with the page; editable slots are marked once they are in the document
  queueMicrotask(() => { edWire(); edPaint(); edStatus(message); });
  const head = `<h1>${t("Team Builder")}</h1>`;
  if (edChoosing || !edDraft.page) return `${head}${edChooseBody(edDraft)}<div id="edStatus" class="ed-status" role="status" aria-live="polite"></div>`;
  return `${edHead(edDraft)}
    <form id="edForm" class="ed" data-detail="${edDetailMode}" autocomplete="off">
      <fieldset id="edTeam" class="ed-team">${edTeamBody(edDraft)}</fieldset>
      <div id="edStatus" class="ed-status" role="status" aria-live="polite"></div>
      <div class="ed-studio">
        <div class="ed-work">
          <div id="edEffects">${teamEffectsHtml(edDraft)}</div>
          <div id="edStage">${edStageBody()}</div>
          <section class="ed-box" aria-labelledby="edGuideTitle" data-pick="${edDetailCard}">
            <div class="ed-box-head"><h2 id="edGuideTitle" class="ed-team-heading">${t("Team guide")}</h2>${edDetailModeBtn()}</div>
            <div id="edBoxTabs" class="ed-box-tabs">${edBoxTabs()}</div>
            <div class="ed-box-team"><h3 class="ed-team-heading">${t("Team rotation")}</h3>
              <input type="hidden" name="order" value="${esc(edDraft.order)}"><div id="edOrder">${edOrderBody(edDraft)}</div>
              ${edGuideBody(edDraft)}</div>
            <div id="edDetail" data-pick="${edDetailCard}" data-mode="${edDetailMode}">${edDetailBody()}</div>
          </section>
        </div>
      </div>
    </form>`;
}

$("#main").addEventListener("scroll", e => {
  if (e.target.matches?.("#edStage .comp, #edDetail")) edSyncDetailBelt(e.target);
}, true);
addEventListener("input", e => {
  const el = e.target;
  if (el.id === "edPickerSearch") {
    edFilterPicker(el.value);
    return;
  }
  const form = el.closest?.("#edForm");
  if (!form || !el.name) return;
  edDraft = edRead(form);
  // Picking a main or sub set fills its memory slots; each slot can still be changed on its own, on the card
  const set = el.name.match(/^c(\d)\.(main|sub)$/);
  if (set && el.value) (set[2] === "main" ? ED_MAIN : ED_SUB).forEach(s => { edDraft.cards[set[1]].mem[s] = el.value; });
  edSave();
  edStatus("");
  edRefresh(el.tagName === "SELECT" || el.type === "radio");
  const rot = el.name.match(/^c(\d)\.rotation$/);
  if (rot) edRotDraw(Number(rot[1]));
});
addEventListener("submit", e => { if (e.target.id === "edForm") e.preventDefault(); });
/* Dragging with a mouse: a C.U.B. skill onto another skill of its card, Leader or Starter onto another card, and a portrait onto
   another card to swap the two positions. A copy of the icon follows the pointer at full strength while its own spot stays empty;
   let go anywhere it can't land, and it goes back. Touch screens use taps and the arrow buttons instead */
let edDrag = null, edDragged = false;
const ED_DRAG_FROM = "#edStage [data-ed-cub-skill-index], #edStage [data-ed-role], #edStage .portrait[data-ed-drop], #edStage [data-ed-drop=mem], #edStage [data-ed-drop=mx]";
function edDropTarget(drag, under) {
  const card = under?.closest?.("#edStage .card[data-ed-card]");
  if (!card) return null;
  const at = Number(card.dataset.edCard);
  if (drag.kind === "skill") {
    const skill = under.closest("[data-ed-cub-skill-index]");
    return skill && at === drag.card && skill !== drag.source ? skill : null;
  }
  if (drag.kind === "mem" || drag.kind === "mx") {
    const slot = under.closest(`[data-ed-drop="${drag.kind}"]`);
    return slot && at === drag.card && slot !== drag.source ? slot : null;
  }
  return at !== drag.card ? card : null;
}
function edDropOn(drag, target) {
  if (drag.kind === "card") return edMoveCard(drag.card, Number(target.dataset.edCard));
  if (drag.kind === "mem" || drag.kind === "mx") {
    const c = edDraft.cards[drag.card], from = Number(drag.source.dataset.edSlot), to = Number(target.dataset.edSlot);
    // A memory moves with its own resonances; weapon resonances move alone
    const list = drag.kind === "mem" ? [c.mem, c.memRes] : [c.matrix];
    for (const items of list) [items[from], items[to]] = [items[to], items[from]];
    c.res = c.memRes[0][0];
    c.core = c.memRes[0][1];
    edDraft = edClean(edDraft);
    edStatus(drag.kind === "mem" ? "Memory positions updated." : "Weapon resonance positions updated.");
  } else if (drag.kind === "skill") {
    const order = edDraft.cards[drag.card].cubSkills, from = Number(drag.source.dataset.edCubSkillIndex), to = Number(target.dataset.edCubSkillIndex);
    [order[from], order[to]] = [order[to], order[from]];
    edCubSkillPick = null;
    edStatus("C.U.B. skill positions updated.");
  } else {
    edDraft[drag.source.dataset.edRole] = Number(target.dataset.edCard);
    $("#edRoles").innerHTML = edRolesBody(edDraft);
  }
  edSave();
  edRender();
}
function edEndDrag(drop) {
  const drag = edDrag;
  edDrag = null;
  if (!drag?.ghost) return;
  edDragged = true;
  setTimeout(() => { edDragged = false; }, 0);
  document.documentElement.classList.remove("ed-dragging");
  drag.target?.classList.remove("ed-drop-on");
  if (drop && drag.target) {
    drag.ghost.remove();
    return edDropOn(drag, drag.target);
  }
  const done = () => { drag.ghost.remove(); drag.source.classList.remove("ed-drag-origin"); };
  drag.ghost.classList.add("back");
  drag.ghost.style.transform = "";
  drag.ghost.addEventListener("transitionend", done, { once: true });
  setTimeout(done, 260);
}
addEventListener("pointerdown", e => {
  if (e.button !== 0 || e.pointerType === "touch") return;
  const source = e.target.closest?.(ED_DRAG_FROM);
  if (!source) return;
  const card = Number(source.closest(".card").dataset.edCard);
  const kind = source.matches("[data-ed-cub-skill-index]") ? "skill" : source.matches("[data-ed-role]") ? "role" : source.matches(".portrait") ? "card" : source.dataset.edDrop;
  if (kind === "card" && !edDraft.cards[card]?.char) return;
  // An empty memory or resonance slot has nothing to move: a click still opens its menu
  if ((kind === "mem" || kind === "mx") && !(kind === "mem" ? edDraft.cards[card]?.mem : edDraft.cards[card]?.matrix)?.[Number(source.dataset.edSlot)]) return;
  // Keeps the browser from selecting text or starting its own drag; the click still comes when the pointer doesn't move
  e.preventDefault();
  edDrag = { kind, source, card, x: e.clientX, y: e.clientY, ghost: null, target: null };
});
addEventListener("pointermove", e => {
  if (!edDrag) return;
  const drag = edDrag;
  if (!drag.ghost) {
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
    const rect = drag.source.getBoundingClientRect(), cardBox = drag.source.closest(".card");
    const ghost = drag.ghost = drag.source.cloneNode(true);
    for (const name of [...ghost.attributes].map(a => a.name)) if (name.startsWith("data-") || ["id", "title", "tabindex", "role", "aria-pressed", "aria-label"].includes(name)) ghost.removeAttribute(name);
    ghost.classList.remove("ed-cub-skill-selected");
    ghost.classList.add("ed-ghost");
    ghost.setAttribute("aria-hidden", "true");
    // The copy leaves the card, so it takes the card's scale (--u) and the icon's size with it
    ghost.style.cssText = `--u:${Math.min(1, cardBox.clientWidth / 360)}px;left:${rect.left}px;top:${rect.top}px;width:${rect.width}px;height:${rect.height}px`;
    document.body.append(ghost);
    drag.source.classList.add("ed-drag-origin");
    document.documentElement.classList.add("ed-dragging");
  }
  drag.ghost.style.transform = `translate(${e.clientX - drag.x}px,${e.clientY - drag.y}px)`;
  const target = edDropTarget(drag, document.elementFromPoint(e.clientX, e.clientY));
  if (target === drag.target) return;
  drag.target?.classList.remove("ed-drop-on");
  target?.classList.add("ed-drop-on");
  drag.target = target;
});
addEventListener("pointerup", () => edEndDrag(true));
addEventListener("pointercancel", () => edEndDrag(false));
addEventListener("keydown", e => { if (e.key === "Escape" && edDrag?.ghost) edEndDrag(false); });
// The click that ends a drag is not a click on the icon
addEventListener("click", e => {
  if (!edDragged) return;
  edDragged = false;
  e.preventDefault();
  e.stopImmediatePropagation();
}, true);
// No native dragging of the card art
addEventListener("dragstart", e => { if (e.target.closest?.("#edStage")) e.preventDefault(); });
/* Greying out a C.U.B. skill (not unlocked): right-click with a mouse, press and hold on a touch screen,
   or pick the same skill twice, which also works from the keyboard */
function edToggleCubSkill(card, index) {
  const off = edDraft.cards[card].cubOff, skill = edDraft.cards[card].cubSkills[index];
  off[skill] = !off[skill];
  edCubSkillPick = null;
  edSave();
  edRender();
  edStatus(off[skill] ? "C.U.B. skill greyed out: not unlocked." : "C.U.B. skill back in use.");
}
const edCubSkillAt = node => {
  const skill = node?.closest?.("#edStage [data-ed-cub-skill-index]");
  const card = Number(skill?.closest(".card")?.dataset.edCard), index = Number(skill?.dataset.edCubSkillIndex);
  return skill && edDraft.cards[card] && Number.isInteger(index) ? { skill, card, index } : null;
};
let edHold = null, edHeldAt = 0;
const edEndHold = () => {
  if (!edHold) return;
  clearTimeout(edHold.timer);
  edHold.skill.classList.remove("ed-holding");
  edHold = null;
};
addEventListener("pointerdown", e => {
  if (e.pointerType !== "touch") return;
  const at = edCubSkillAt(e.target);
  if (!at) return;
  edEndHold();
  at.skill.classList.add("ed-holding");
  edHold = { ...at, x: e.clientX, y: e.clientY, timer: setTimeout(() => {
    const { card, index } = edHold;
    edEndHold();
    edHeldAt = Date.now();
    navigator.vibrate?.(15);
    edToggleCubSkill(card, index);
  }, 450) };
});
addEventListener("pointermove", e => {
  // Scrolling or swiping the cards is not a hold
  if (edHold && Math.hypot(e.clientX - edHold.x, e.clientY - edHold.y) > 8) edEndHold();
});
addEventListener("pointerup", edEndHold);
addEventListener("pointercancel", edEndHold);
// The tap that ends a hold doesn't also pick the skill
addEventListener("click", e => {
  if (Date.now() - edHeldAt > 800 || !edCubSkillAt(e.target)) return;
  edHeldAt = 0;
  e.preventDefault();
  e.stopImmediatePropagation();
}, true);
addEventListener("contextmenu", e => {
  const cubSkill = edCubSkillAt(e.target);
  if (cubSkill) {
    // A long press on a phone opens this menu too: the hold above already did the work
    e.preventDefault();
    if (e.button === 2 && Date.now() - edHeldAt > 800) edToggleCubSkill(cubSkill.card, cubSkill.index);
    return;
  }
  if (e.button !== 2) return;
  const drop = e.target.closest?.("#edStage [data-ed-drop]");
  if (!drop || !["char", "mem", "weapon", "wh", "mx", "cub"].includes(drop.dataset.edDrop)) return;
  const card = Number(drop.closest(".card")?.dataset.edCard);
  const slot = Number(drop.dataset.edSlot);
  const kind = drop.dataset.edDrop;
  if (!Number.isInteger(card) || !edDraft.cards[card]) return;
  if (!edPickerCurrent(kind, edDraft.cards[card], slot)) return;
  e.preventDefault();
  edApply(kind, "", card, slot);
});
addEventListener("keydown", e => {
  if (e.key === "Escape") {
    if (edPickerTarget) {
      if (edPickerTarget.kind === "memresmenu")
        $(`#edStage [data-ed-memres-menu="${edPickerTarget.card}"]`)?.setAttribute("aria-expanded", "false");
      edPickerTarget = null;
      $("#edPicker").hidden = true;
    }
  }
  const drop = e.target.closest?.("#edStage [data-ed-drop]");
  if (drop && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    drop.click();
  }
});

addEventListener("click", e => {
  const picker = $("#edPicker");
  if (edPickerTarget?.kind === "memresmenu" && e.target.closest?.("[data-ed-mem-side]")) {
    const resonanceChoice = e.target.closest("[data-ed-mem-side]");
    return edShowResonanceMenu(edPickerTarget.card,
      $(`#edStage [data-ed-memres-menu="${edPickerTarget.card}"]`),
      Number(resonanceChoice.dataset.edMemSlot), resonanceChoice.dataset.edMemSide);
  }
  const applyAll = e.target.closest?.("[data-ed-apply-all]");
  if (edPickerTarget?.kind === "memresmenu" && applyAll) {
    const { card, slot, side } = edPickerTarget, key = applyAll.dataset.edApplyAll;
    edApplyAll[key] = applyAll.checked;
    // Turning it on spreads the value the chosen slot has now, when the open side is the one just ticked
    if (applyAll.checked && slot >= 0 && (side === "bottom") === (key === "bottom")) edSetMemRes(card, slot, side, edDraft.cards[card].memRes[slot][key === "bottom" ? 1 : 0]);
    edDraft = edClean(edDraft);
    edSave();
    edRender();
    return edShowResonanceMenu(card, $(`#edStage [data-ed-memres-menu="${card}"]`), slot, side);
  }
  if (edPickerTarget?.kind === "memresmenu" && e.target.closest?.("[data-ed-memres-value]")) {
    const { card, slot, side } = edPickerTarget;
    edSetMemRes(card, slot, side, e.target.closest("[data-ed-memres-value]").dataset.edMemresValue);
    edDraft = edClean(edDraft);
    edSave();
    edStatus("");
    const cardEl = $(`#edStage .card[data-ed-card="${card}"]`), c = edDraft.cards[card];
    const res = $(".res", cardEl);
    res.innerHTML = edResTotals(c, card);
    return edShowResonanceMenu(card, $(`#edStage [data-ed-memres-menu="${card}"]`), slot, side);
  }
  if (edPickerTarget && picker && !picker.contains(e.target)) {
    if (edPickerTarget.kind === "memresmenu")
      $(`#edStage [data-ed-memres-menu="${edPickerTarget.card}"]`)?.setAttribute("aria-expanded", "false");
    edPickerTarget = null;
    picker.hidden = true;
  }
  // A side of the resonance box opens the menu on its first slot, ready to change all six when they are alike
  const resSide = e.target.closest?.("#edStage [data-ed-res-side]");
  if (resSide) {
    const card = Number(resSide.dataset.edResCard), side = resSide.dataset.edResSide, at = side === "bottom" ? 1 : 0;
    const pairs = edDraft.cards[card].memRes;
    edApplyAll[side] = pairs.every(pair => pair[at] === pairs[0][at]);
    return edShowResonanceMenu(card, $(`#edStage [data-ed-memres-menu="${card}"]`), 0, side);
  }
  const resonanceMenuButton = e.target.closest?.("[data-ed-memres-menu]");
  if (resonanceMenuButton) {
    const card = Number(resonanceMenuButton.dataset.edMemresMenu);
    if (edPickerTarget?.kind === "memresmenu" && edPickerTarget.card === card) {
      edPickerTarget = null;
      picker.hidden = true;
      resonanceMenuButton.setAttribute("aria-expanded", "false");
      return;
    }
    return edShowResonanceMenu(card, resonanceMenuButton);
  }
  const leap = e.target.closest?.("#edStage [data-ed-leap]");
  if (leap) {
    const c = edDraft.cards[Number(leap.dataset.edLeap)];
    if (!c) return;
    c.leap = !c.leap;
    edSave();
    edRender();
    $(`#edStage [data-ed-leap="${leap.dataset.edLeap}"]`)?.focus();
    return edStatus(c.leap ? "Leap on: the card shows that this character uses the Leap Skills." : "Leap off.");
  }
  const cubAction = e.target.closest?.("#edStage [data-ed-cub-action]");
  if (cubAction && edCubSkillPick) {
    if (cubAction.dataset.edCubAction === "off") return edToggleCubSkill(edCubSkillPick.card, edCubSkillPick.index);
    edCubSkillPick = null;
    edRender();
    return edStatus("");
  }
  const cubSkill = e.target.closest?.("#edStage [data-ed-cub-skill-index]");
  if (cubSkill) {
    const card = Number(cubSkill.closest(".card")?.dataset.edCard);
    const index = Number(cubSkill.dataset.edCubSkillIndex);
    if (!Number.isInteger(card) || !edDraft.cards[card] || !Number.isInteger(index)) return;
    if (edCubSkillPick?.card === card) {
      if (edCubSkillPick.index !== index) {
        const order = edDraft.cards[card].cubSkills;
        [order[edCubSkillPick.index], order[index]] = [order[index], order[edCubSkillPick.index]];
        edSave();
        edStatus("C.U.B. skill positions updated.");
      } else {
        // Clicking the chosen skill again (a double click) greys it out, or brings it back
        return edToggleCubSkill(card, index);
      }
      edCubSkillPick = null;
      edRender();
    } else {
      edCubSkillPick = { card, index };
      edRender();
      edStatus(matchMedia("(pointer:coarse)").matches
        ? "Tap another skill to swap them, or Grey out if it isn't unlocked."
        : "Click another skill to swap, or drag it onto another skill. Right-click a skill to grey it out.");
    }
    return;
  }
  const moreButton = e.target.closest?.("[data-ed-more]");
  if (moreButton) {
    const open = moreButton.getAttribute("aria-expanded") !== "true", extra = moreButton.parentElement.querySelectorAll(".ed-picker-option.more");
    extra.forEach(option => { option.hidden = !open; });
    moreButton.setAttribute("aria-expanded", String(open));
    moreButton.textContent = open ? t("Show fewer") : t("Others ({n})", { n: extra.length });
    return;
  }
  const pickerChoice = e.target.closest?.("[data-ed-picker-value]");
  if (pickerChoice && edPickerTarget) {
    const { kind, card, slot, side } = edPickerTarget, value = pickerChoice.dataset.edPickerValue;
    const [name, rank = ""] = kind === "weapon" && value ? value.split("::") : [value, ""];
    return edApply(kind, name, card, slot, rank, side);
  }
  if (e.target.closest?.("[data-ed-picker-close]")) {
    if (edPickerTarget?.kind === "memresmenu")
      $(`#edStage [data-ed-memres-menu="${edPickerTarget.card}"]`)?.setAttribute("aria-expanded", "false");
    edPickerTarget = null;
    $("#edPicker").hidden = true;
    return;
  }
  const button = e.target.closest?.("[data-ed]");
  if (button) {
    if (button.dataset.ed === "reset") {
      if (!confirm(t("Clear this team and start over?"))) return;
      edDraft = edBlank();
      edEditing = 0;
      edSetDraftId(0);
      edSave();
      edPickerTarget = null;
      edCubSkillPick = null;
      edChoosing = false;
      return route();
    }
    // Step 1 and back: the team itself is kept
    if (button.dataset.ed === "choose" || button.dataset.ed === "back") {
      edChoosing = button.dataset.ed === "choose";
      edPickerTarget = null;
      route();
      return scrollTo({ top: 0 });
    }
    if (button.dataset.ed === "send") edOpenSend();
    if (button.dataset.ed === "save-draft") edSaveDraft();
    if (button.dataset.ed === "drafts") {
      edDraftsOpen = !edDraftsOpen;
      button.setAttribute("aria-expanded", edDraftsOpen);
      const box = $("#edDrafts");
      if (box) box.hidden = !edDraftsOpen;
      if (edDraftsOpen) { if (box) box.innerHTML = edDraftsBody(); edLoadDrafts(); }
    }
    if (button.dataset.ed === "save-edit") edSaveEdit();
    if (button.dataset.ed === "stop-edit") {
      // The draft stays, now as a new team that can be published separately
      edEditing = 0;
      edStatus("");
      route();
    }
    if (button.dataset.ed === "link") edCopyLink();
    return;
  }
  if (!$("#edStage") || e.defaultPrevented) return; // a tap on a card at the side only slides it to the center
  const move = e.target.closest("#edStage [data-ed-move]");
  if (move) return edMoveCard(Number(move.dataset.edMove), Number(move.dataset.edTo));
  const cardEl = e.target.closest("[data-ed-card]");
  if (!cardEl) {
    return;
  }
  if (cardEl.classList.contains("peek")) return;
  const i = Number(cardEl.dataset.edCard);
  const drop = e.target.closest("[data-ed-drop]");
  if (e.target.closest("[data-note]")) return; // the Notes/Rotation tabs of the card keep working as everywhere else
  if (drop) {
    const type = drop.dataset.edDrop, s = Number(drop.dataset.edSlot);
    return edShowPicker(type, i, s, drop.dataset.edSide, drop);
  }
});

/* Step 1: picking the page saves it and opens the cards */
addEventListener("click", e => {
  const page = e.target.closest?.(".ed-choose [data-ed-page]");
  if (!page) return;
  edDraft = edClean({ ...edDraft, page: page.dataset.edPage });
  edSave();
  edChoosing = false;
  route();
  scrollTo({ top: 0 });
});

/* Team box controls: rotation chips and tags */
addEventListener("click", e => {
  const form = $("#edForm");
  if (!form || !e.target.closest) return;
  const set = (name, value) => {
    form.elements[name].value = value;
    form.elements[name].dispatchEvent(new Event("input", { bubbles: true }));
  };
  const removeTag = e.target.closest("[data-ed-tag-remove]"), pickTag = e.target.closest("[data-ed-tag-pick]");
  if (removeTag) return edSetTags(edDraft.tags.filter((_, i) => i !== Number(removeTag.dataset.edTagRemove)));
  if (pickTag) return edAddTag(pickTag.dataset.edTagPick);
  // A click on the empty part of the field goes to the typing box
  if (e.target.id === "edTags") return $("#edTagInput")?.focus();
  const add = e.target.closest("[data-ed-order-add]"), remove = e.target.closest("[data-ed-order-remove]");
  const undo = e.target.closest("[data-ed-order-undo]"), clear = e.target.closest("[data-ed-order-clear]");
  if (!add && !remove && !undo && !clear) return;
  const tokens = edOrderTokens(edDraft.order);
  if (add) tokens.push(edShortName(edDraft.cards[Number(add.dataset.edOrderAdd)]));
  else if (remove) tokens.splice(Number(remove.dataset.edOrderRemove), 1);
  else if (undo) tokens.pop();
  else tokens.length = 0;
  let order = tokens.join(ED_ORDER_SEP);
  while (order.length > ED_LIMITS.order && tokens.length) { tokens.pop(); order = tokens.join(ED_ORDER_SEP); }
  set("order", order);
  $("#edOrder").innerHTML = edOrderBody(edDraft);
});

// The layout switch and the buttons under each card: show that position's panel
addEventListener("click", e => {
  if (e.target.closest?.("[data-ed-detail-mode]") && $("#edDetail")) {
    edDetailMode = edDetailMode === "all" ? "one" : "all";
    try { localStorage.setItem(ED_DETAIL_KEY, edDetailMode); } catch { /* storage blocked: the choice lasts until the page closes */ }
    $("#edForm").dataset.detail = edDetailMode;
    edDetailRedraw();
    return;
  }
  const b = e.target.closest?.("[data-ed-detail-pick]");
  if (!b || !$("#edDetail")) return;
  edPick(Number(b.dataset.edDetailPick));
});
/* Rotation builder controls: the Notes/Rotation tabs, the move buttons, and the buttons of each turn and step */
addEventListener("click", e => {
  if (!$("#edForm") || !e.target.closest) return;
  const tab = e.target.closest("[data-ed-tab]");
  if (tab) {
    const i = Number(tab.dataset.edTabI);
    edTab[i] = tab.dataset.edTab;
    const box = tab.closest(".ed-detail");
    box.querySelectorAll("[data-ed-tab]").forEach(b => { b.classList.toggle("on", b === tab); b.setAttribute("aria-pressed", b === tab); });
    box.querySelectorAll("[data-ed-pane]").forEach(pane => { pane.hidden = pane.dataset.edPane !== edTab[i]; });
    return;
  }
  const b = e.target.closest("[data-rot-act]");
  if (!b || b.disabled) return;
  const i = Number(b.dataset.rotI), ti = Number(b.dataset.rotT), s = Number(b.dataset.rotS), act = b.dataset.rotAct;
  const at = `[data-rot-act="${act}"][data-rot-t="${ti}"][data-rot-s="${s}"]`;
  const edit = (change, say, focus) => edRotEdit(i, turns => change(turns, turns[ti]?.steps), say, focus);
  const redraw = () => edRotDraw(i);
  if (act === "add") return edRotAdd(i, edStepText({ move: ROTATION_MOVES.find(m => m.name === b.dataset.rotMove), hold: false, count: 1 }));
  if (act === "free") {
    const input = $(`[data-rot-free="${i}"]`), text = input.value.replace(/\s+/g, " ").trim();
    if (!text) return input.focus();
    input.value = "";
    return edRotAdd(i, text.startsWith("#") ? text.replace(/^#+\s*/, "") : text);
  }
  if (act === "turn") {
    return edRotEdit(i, turns => { turns.push({ name: `Turn ${turns.length + 1}`, steps: [] }); edRotActive[i] = turns.length - 1; }, "Turn added");
  }
  if (act === "pick") { edRotActive[i] = ti; redraw(); return $(`#edRotTurns${i} .ed-rot-turn.on [data-rot-act="pick"]`)?.focus(); }
  if (act === "drop") {
    return edRotEdit(i, turns => { turns.splice(ti, 1); edRotActive[i] = null; }, "Turn removed");
  }
  // A copy of the turn right after it, where the next steps go. An unnamed turn needs a name, or the copy would merge into it
  if (act === "copy") {
    return edRotEdit(i, turns => {
      const turn = turns[ti];
      if (!turn) return;
      turns.splice(ti + 1, 0, { name: turn.name ?? `Turn ${ti + 2}`, steps: turn.steps.slice() });
      edRotActive[i] = ti + 1;
    }, "Turn duplicated", `.ed-rot-turn.on [data-rot-act="copy"]`);
  }
  // Every turn and step of this position, e.g. after the character changed and the old rotation no longer fits
  if (act === "clear") {
    if (!confirm(t("Remove every step of this rotation?"))) return;
    return edRotEdit(i, turns => { turns.length = 0; edRotActive[i] = null; }, "Rotation cleared");
  }
  const withStep = change => edit((turns, steps) => { const step = edStepParse(steps[s]); if (step) steps[s] = edStepText(change(step)); }, "", at);
  if (act === "hold") return withStep(step => ({ ...step, hold: !step.hold }));
  if (act === "less") return withStep(step => ({ ...step, count: Math.max(1, step.count - 1) }));
  if (act === "more") return withStep(step => ({ ...step, count: step.count + 1 }));
  if (act === "up" || act === "down") {
    const to = s + (act === "up" ? -1 : 1);
    return edit((turns, steps) => { [steps[s], steps[to]] = [steps[to], steps[s]]; }, t("Step moved to {n}", { n: to + 1 }),
      [`[data-rot-act="${act}"][data-rot-t="${ti}"][data-rot-s="${to}"]`, `[data-rot-act="${act === "up" ? "down" : "up"}"][data-rot-t="${ti}"][data-rot-s="${to}"]`]);
  }
  if (act === "del") {
    return edit((turns, steps) => { steps.splice(s, 1); }, "Step removed", [`[data-rot-act="del"][data-rot-t="${ti}"][data-rot-s="${s}"]`, `[data-rot-act="pick"][data-rot-t="${ti}"]`]);
  }
});
// Typing into a turn name or a free step is applied once the field is left
addEventListener("change", e => {
  const el = e.target;
  if (!el.matches?.("[data-rot-name], [data-rot-text]") || !$("#edForm")) return;
  const i = Number(el.dataset.rotI), t = Number(el.dataset.rotT), s = Number(el.dataset.rotS);
  const value = el.value.replace(/\s+/g, " ").trim().replace(/^#+\s*/, "");
  edRotEdit(i, turns => {
    if (el.matches("[data-rot-name]")) turns[t].name = value || "Turn";
    else if (value) turns[t].steps[s] = value;
    else turns[t].steps.splice(s, 1);
  });
});
addEventListener("keydown", e => {
  // A turn name or a written step is one line: Enter applies it, as leaving the box does
  if (e.key === "Enter" && e.target.matches?.("[data-rot-name], [data-rot-text]")) { e.preventDefault(); e.target.blur(); return; }
  const input = e.target.matches?.("[data-rot-free]") ? e.target : null;
  if (input && e.key === "Enter") {
    e.preventDefault();
    input.closest(".ed-rot-free").querySelector("[data-rot-act]").click();
  }
});

/* The tag field: typing opens the suggestions; arrows move in them, Enter or a comma adds, Backspace on an empty box removes the last tag */
addEventListener("input", e => {
  if (e.target.id !== "edTagInput") return;
  // A comma typed or pasted adds what comes before it
  if (e.target.value.includes(",")) {
    const parts = e.target.value.split(","), rest = parts.pop();
    edSetTags([...edDraft.tags, ...parts]);
    const input = $("#edTagInput");
    if (input) { input.value = rest; edTagMenu(); }
    return;
  }
  edTagActive = e.target.value.trim() ? 0 : -1;
  edTagMenu();
});
addEventListener("focusin", e => { if (e.target.id === "edTagInput") edTagMenu(); });
addEventListener("focusout", e => {
  if (e.target.id !== "edTagInput") return;
  // A click on a suggestion lands after the box loses focus: wait for it before closing the list
  setTimeout(() => { if (document.activeElement?.id !== "edTagInput") edTagMenu(false); }, 150);
});
addEventListener("keydown", e => {
  if (e.target.id !== "edTagInput") return;
  const input = e.target, count = $("#edTagList")?.children.length || 0;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    if (!count) return;
    edTagActive = (edTagActive + (e.key === "ArrowDown" ? 1 : -1) + count) % count;
    edTagMenu();
  } else if (e.key === "Enter" || (e.key === "Tab" && input.value.trim())) {
    // Enter never sends the form; with a suggestion picked it adds that one, else what is typed
    e.preventDefault();
    const picked = $(`#edTagOpt${edTagActive}`)?.dataset.edTagPick;
    edAddTag(picked || input.value);
  } else if (e.key === "Backspace" && !input.value && edDraft.tags.length) {
    edSetTags(edDraft.tags.slice(0, -1));
  } else if (e.key === "Escape") {
    edTagActive = -1;
    edTagMenu(false);
  }
});
