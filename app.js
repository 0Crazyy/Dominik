/* =====================================================
   DATA. The site has no builds of its own: every team comes from the Team Builder (/editor), sent by its users,
   and joins COMPS and PAGES after the page loads (loadCommunity). A card of a team holds:
   name, portrait, symbol (class icon), weapon, wh (Weapon Harmony memory name, framed in WH_FRAME),
   memories (6), matrix (3 weapon resonances), resonance + core (the two "6x" icons), construct (CUB), skills (6 CUB skills),
   rank (badge beside the portrait; left out, it is SSS on free frames and SS on the rest).
   ===================================================== */
const CHARS = "assets/characters", MEM = "assets/memories", RES = "assets/resonances";
const WEAPON_RES = n => `${RES}/Ressonancia de Arma - ${n} HD.png`;
// Read by tools/make-catalog.mjs for the Team Builder
/* exported ALL_ATK */
const ALL_ATK = `${RES}/Ressonancia - ALL ATK.png`;
// Memory resonances of the Team Builder that have their own icon: the four "Ex-" ones and the three orbs.
/* exported MEMORY_RES, MEMORY_RES_NAMES */ // tools/make-catalog.mjs reads them
const MEMORY_RES = n => `${RES}/Ressonancia - ${n}.png`;
const MEMORY_RES_NAMES = ["Ex- Enhanced Power", "Ex- Precision Action", "Ex- Precision Attack", "Ex- Tactical Adjustment", "Red Orb", "Yellow Orb", "Blue Orb"];
// Memory sets, in the tabs and order of the game's Select Memory Set screen, plus Nihil and Uniframe.
// Each tab is a folder in assets/memories, and files are named "Memoria - <name> <1-4|2-5|3-6|WH>.<ext>".
// Entry: [name, boost, art extension]. No extension = no art yet: its Assets card shows empty slots
// and a build shows its name instead. When the art arrives, just add the extension here.
const MEMORY_TABS = {
  Common: [["Frederick", "Dodge Boost", "png"], ["Cottie", "Signature Move Boost", "png"], ["Hanna", "3-Ping Boost", "png"], ["Carrielynn", "Basic Attack Boost", "png"], ["Aife", "Matrix Boost", "png"], ["Mozart", "Matrix Boost", "png"], ["Ike", "Elemental Boost", "png"],
    ["Darwin", "Orb Skill Boost", "png"], ["Condelina", "Basic Attack Boost", "png"]],
  Support: [["Guinevere", "Support Boost II", "png"], ["Philip II", "Support Boost I", "png"], ["Einsteina", "Survival Boost II", "png"], ["Voltaire", "Weaken Enemy I", "png"], ["Samantha", "Elemental Support Boost", "png"],
    ["Catherine", "Survival Boost I", "png"], ["Da Vinci", "QTE Boost", "png"], ["Gloria", "Weaken Enemy II", "png"]],
  Effect: [["Clusius", "Ignition Boost", "png"], ["Bunsen", "Ultima Slash Boost", "png"], ["Poincare", "Darkflow Boost", "png"],
    ["Klenova", "Glaciation Boost", "png"], ["Wilde", "Plasma Beam Boost", "png"]],
  Physical: [["Santiago", "Physical Boost", "webp"], ["Keats", "Physical Boost", "png"], ["Burana", "Physical Boost", "png"], ["Richelieu", "Physical Support Boost", "png"],
    ["Chang Wuzi", "Physical Boost", "png"], ["Signa", "Physical Boost", "png"], ["Charlotte", "Physical Boost", "png"],
    ["Leeuwenhoek", "Physical Support Boost", "png"], ["Patton", "Physical Boost", "png"]],
  Fire: [["Feynman", "Fire Boost", "webp"], ["Hervor", "Fire Boost", "png"], ["Heraclitus", "Fire Boost", "png"],
    ["Alphonse", "Fire Boost", "png"], ["Turing", "Fire Boost", "png"], ["Unimate", "Fire Boost", "png"],
    ["Elizabeth", "Fire Boost", "png"], ["Shakespeare", "Fire Boost", "png"]],
  Ice: [["Pavlichenko", "Ice Boost", "webp"], ["Joanna", "Ice Boost", "png"], ["Liston", "Ice Boost", "png"],
    ["Ji Bo'an", "Ice Boost", "png"], ["Aline", "Ice Boost", "png"], ["Chen Jiyuan", "Ice Boost", "png"], ["Mousme", "Ice Boost", "png"]],
  Lightning: [["Cogito", "Lightning Boost", "webp"], ["Natasha", "Lightning Boost", "png"], ["Herschell", "Lightning Boost", "png"],
    ["Fran", "Lightning Boost", "png"], ["Diesel", "Lightning Boost", "png"], ["Tifa", "Lightning Boost", "png"], ["Heisen", "Lightning Boost", "png"]],
  Dark: [["Pesanteur", "Dark Boost", "webp"], ["Nimue", "Dark Boost", "png"], ["Jeanne", "Dark Boost", "png"],
    ["Barcelo", "Dark Boost", "png"], ["Derketo", "Dark Boost", "webp"], ["Boone", "Dark Boost", "png"],
    ["Seraphine", "Dark Boost", "png"], ["Flamel", "ATK Boost", "png"], ["Bathlon", "Dark Boost", "png"]],
  Nihil: [["Bulgakov", "Nihil Boost", "webp"], ["Sothoth", "Nihil Boost", "png"], ["Cleopatra", "Nihil Boost", "png"], ["Chaos", "Nihil Boost", "webp"]],
  Uniframe: [["Liliana", "ATK Boost", "png"], ["Shelley", "Lightning Boost", "png"], ["Isabel", "Ice Boost", "png"], ["Marco", "Physical Boost", "png"],
    ["Jack", "Fire Boost", "png"], ["Lucrezia", "Lightning Boost", "png"], ["Wu'an", "ATK Boost", "png"], ["Koya", "ATK Boost", "png"], ["Boudica", "Event Set", "png"]],
  Event: [["Lucia - Summer Daze", "Event Set", "png"], ["Lee - Celebration under the Moon", "Event Set", "png"], ["Liv - United", "Event Set", "png"], ["Chrome - Banquet", "Event Set", "png"], ["Luna - Fullmoon Laurel", "Event Set", "png"], ["Bianca - Tipsy Night", "Event Set", "png"], ["Cerberus - Rave Party", "Event Set", "png"], ["Liv - Reindeer", "Event Set", "png"], ["Vera - Scarlet Summers", "Event Set", "png"], ["New Year Fireworks", "Event Set", "png"], ["Lantern Festival - Reunion", "Event Set", "png"], ["Liv - Ceremony", "Event Set", "png"], ["Kuriko - Eternal", "Event Set", "png"]]
};
const MEM_INDEX = new Map(Object.entries(MEMORY_TABS).flatMap(([tab, sets]) => sets.map(([name, , ext]) => [name, { tab, ext }])));
const memFile = (name, piece, ext = MEM_INDEX.get(name).ext) => `${MEM}/${MEM_INDEX.get(name).tab.toLowerCase()}/Memoria - ${name} ${piece}.${ext}`;
// The three arts of a memory set, in slot order: 1-4, 2-5, 3-6
const memSet = name => ["1-4", "2-5", "3-6"].map(p => MEM_INDEX.get(name).ext ? memFile(name, p) : name);
// Full portrait arts ("Art - <name> 1|2|3.png" beside the card icons). Most sets have 3; these are the exceptions
const MEMORY_ART_COUNT = { "Liv - Reindeer": 1, "Vera - Scarlet Summers": 1, "Lantern Festival - Reunion": 1, "Liv - Ceremony": 1, "Kuriko - Eternal": 1 };
const memArts = name => Array.from({ length: MEMORY_ART_COUNT[name] ?? 3 }, (_, i) => `${MEM}/${MEM_INDEX.get(name).tab.toLowerCase()}/Art - ${name} ${i + 1}.webp`);
const cubSkills = (dir, ext = "png") => [1, 2, 3, 4, 5, 6].map(i => `${dir}/CUB - Skill ${i}.${ext}`);

// Weapon Harmony: each memory is framed once here, as [x%, y%, zoom]. A card only says wh: "Da Vinci".
// A memory missing from this list still works: it just shows the whole art until a frame is added.
const WH_FRAME = {
  "Aline": [26.3, 12.0, 3.6],
  "Alphonse": [39.3, -4.6, 3.6],
  "Barcelo": [37.1, 5.1, 3.6],
  "Bathlon": [54, 15, 5.4],
  "Boone": [31.2, 24.3, 3.4],
  "Bulgakov": [50.0, 39.0, 3.0],
  "Bunsen": [47.3, 21.7, 3.6],
  "Burana": [54.2, 16.2, 3.6],
  "Catherine": [53.1, 11.0, 3.8],
  "Chang Wuzi": [45.9, -2.6, 3.8],
  "Charlotte": [51.5, 8.3, 3.8],
  "Chen Jiyuan": [50, 21, 3.5],
  "Cleopatra": [54.7, 13.4, 3.6],
  "Clusius": [50.0, 48.4, 3.4],
  "Cogito": [51.9, 35.7, 3.4],
  "Condelina": [45.4, 9.6, 3.8],
  "Cottie": [49, 6, 3.2],
  "Da Vinci": [50, 31, 4.6],
  "Darwin": [48, 21, 4.07],
  "Derketo": [44.6, 7.8, 3.6],
  "Diesel": [36.1, 16.2, 3.6],
  "Einsteina": [48, 33, 5.5],
  "Elizabeth": [52.3, 2.9, 3.8],
  "Feynman": [32.8, 16.4, 3.8],
  "Flamel": [50.0, 12.4, 3.8],
  "Fran": [62.1, 31.4, 3.4],
  "Frederick": [50.0, 1.5, 3.8],
  "Guinevere": [50, 48, 6],
  "Hanna": [50.0, 42.8, 3.4],
  "Heisen": [44, 9, 3.7],
  "Heraclitus": [44.3, 28.6, 3.4],
  "Herschell": [43.8, 25.8, 3.6],
  "Hervor": [50.9, 16.2, 3.6],
  "Jeanne": [48.7, 49.8, 3.4],
  "Ji Bo'an": [49.1, 13.7, 3.8],
  "Keats": [50.0, 59.1, 3.2],
  "Klenova": [56, 41, 3.5],
  "Leeuwenhoek": [39.6, 6.5, 3.6],
  "Mousme": [40.4, 25.8, 3.6],
  "Natasha": [37.3, 25.8, 3.6],
  "Nimue": [52.8, 25.6, 3.2],
  "Patton": [52, 23, 4.3],
  "Pavlichenko": [50.8, 28.6, 3.6],
  "Pesanteur": [55.8, 16.2, 3.6],
  "Philip II": [45.8, 17.8, 3.8],
  "Poincare": [42.7, 23.1, 3.6],
  "Santiago": [50.0, 51.8, 3.2],
  "Seraphine": [48.3, 12.4, 3.8],
  "Shakespeare": [33, 6, 3],
  "Signa": [41.8, 13.7, 3.8],
  "Sothoth": [53.4, 42.0, 3.0],
  "Tifa": [47.9, 13.7, 3.8],
  "Turing": [42.9, 24.5, 3.6],
  "Unimate": [51.0, 5.6, 3.8],
  "Wilde": [54.2, 28.6, 3.6]
};

const classIcon = name => `assets/classes/${name}.png`;

// The bar at the top of every page. Closing it is remembered in this browser; change the version to show it again
const SITE_NOTICE = {
  version: "construction-1",
  text: "Dominik is still under construction. Things may break or not work properly while it grows."
};
const NOTICE_KEY = "dominik-site-notice";
const noticeClosed = () => { try { return localStorage.getItem(NOTICE_KEY) === SITE_NOTICE.version; } catch { return false; } };
const siteNotice = () => noticeClosed() ? "" : `<div id="noticeBox" data-nosnippet><p class="notice" role="note"><span>${esc(t(SITE_NOTICE.text))}</span><button type="button" class="notice-x" data-notice-close aria-label="${t("Close")}">×</button></p></div>`;

// Rank badge of a card: its own, or SSS on free frames and SS on the rest
const rankArt = c => c.rank || (TL_FREE[c.name] ? "assets/rank/SSS.png" : "assets/rank/SS.png");

// Compositions by id, and the ids each page lists (PAGES, below). The site has no builds of its own:
// the community teams of the Team Builder fill both after the page loads (loadCommunity)
const COMPS = {};

// Left to right on the home grid and top to bottom in the menu
const ENERGY = ["Fire", "Lightning", "Ice", "Dark", "Physical", "Nihil"];
const EFFECT = ["Ignition", "Plasma Beam", "Glaciation", "Darkflow", "Ultima Slash"];
// Add a name here to list it in the menu (icon in assets/effects/<name>.png, teams in PAGES as "special/<slug>")
const SPECIAL_EFFECT = ["Raydiance", "Disruption"];
const TEAM_LISTS = {
  energy: { label: "Energy", items: ENERGY },
  effect: { label: "Derivative Effect", items: EFFECT },
  special: { label: "Special Derivative Effect", items: SPECIAL_EFFECT }
};
// Home grid: what sits under each energy, as in the game's Energy and Effect screen
const ENERGY_EFFECT = { "Physical": "Ultima Slash", "Fire": "Ignition", "Ice": "Glaciation", "Lightning": "Plasma Beam", "Dark": "Darkflow" };
const ENERGY_SPECIAL = { "Lightning": "Raydiance", "Nihil": "Disruption" };
// Home tile colors: each effect shares the color of its energy type
const TILE_COLOR = {
  "Fire": "#ff6a5e", "Lightning": "#e6bd52", "Ice": "#3fc1ff", "Physical": "#5fdca6", "Dark": "#b38aff", "Nihil": "#ac2c75",
  "Ignition": "#ff6a5e", "Plasma Beam": "#e6bd52", "Glaciation": "#3fc1ff", "Ultima Slash": "#5fdca6", "Darkflow": "#b38aff"
};
// Home conveyor: these characters come first
const HERO_FIRST = ["Wanshi: Lucid Dreamer", "Vera: Geiravor", "Nanami: Startrail", "Lilith: Daemonissa", "Veronica: Aegis"];
// Everyone on the conveyor, in order (each needs its square in assets/home/<slug>.jpg)
const HOME_BELT = [...HERO_FIRST, "Selena: Pianissimo", "Helentine: Lacrimosa", "Leia: Fortunaster", "Lucia: Inverse Crown", "Teddy: Spectre",
  "Luna: Oblivion", "Rosetta: Arete", "Nirvatia: Dirge", "Watanabe: Epitaph", "Kamui: Aeternion", "Lucia: Pyroath", "Liv: Limpidity",
  "Bianca: Crepuscule", "Adelyde: Anabasis", "Kurumi Tokisaki", "Hanying: Solacetune", "Karenina: Effulgence"];
// Each page lists its available compositions (COMPS ids)
const PAGES = {};
// Colors of a team on each page (card glow, card back, panel), by energy: each effect takes its energy's.
// edTheme() of editor.js reads them for the Team Builder and for the community teams
const FIRE_THEME = { c1: "#f57f80", c2: "#170f0f", cp: "#3a2326" };
const LIGHTNING_THEME = { c1: "#c3a14e", c2: "#13110b", cp: "#332c19" };
const ICE_THEME = { c1: "#2fb4e0", c2: "#07131a", cp: "#0d2c3a" };
const DARK_THEME = { c1: "#b38aff", c2: "#120f17", cp: "#2a2347" };
const PHYSICAL_THEME = { c1: "#7ff0bc", c2: "#0f1515", cp: "#1e332c" };
const NIHIL_THEME = { c1: "#ee77b2", c2: "#160f12", cp: "#361d2a" };
/* exported PAGE_THEME */ // editor.js reads it
const PAGE_THEME = {
  "energy/fire": FIRE_THEME, "energy/lightning": LIGHTNING_THEME, "energy/ice": ICE_THEME,
  "energy/dark": DARK_THEME, "energy/physical": PHYSICAL_THEME, "energy/nihil": NIHIL_THEME,
  "effect/ignition": FIRE_THEME, "effect/plasma-beam": LIGHTNING_THEME, "effect/glaciation": ICE_THEME,
  "effect/darkflow": DARK_THEME, "effect/ultima-slash": PHYSICAL_THEME,
  "special/raydiance": LIGHTNING_THEME, "special/disruption": NIHIL_THEME
};

const $ = (s, r = document) => r.querySelector(s);
const slug = s => s.toLowerCase().replace(/\s+/g, "-");
// **text** in a line of guidance shows in bold: the words to look for or to click. Use it after esc() and t()
const strong = s => String(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// Images load from the light copies made by tools/optimize-images.mjs. The data keeps the original path, which stays in
// data-full: the error handler falls back to it, and style.css reads its extension to scale the memory art
// ?v=4: browsers kept the old rank badges for 7 days under these same names, and a new address is the only way past that copy
const web = src => src.replace("assets/", "assets-web/").replace(/\.[^./]+$/, ".webp") +(src.startsWith("assets/rank/") ? "?v=6" : "");
// A white icon of the game as a mask, so it takes the colour of the text around it (art in assets/icons/game, classes in style.css)
const gameIcon = name => `<svg class="gi gi-${name}" aria-hidden="true"><rect width="100%" height="100%"/></svg>`;
// Images load lazily unless attrs says otherwise (the first image a page shows)
const pic = (src, attrs = 'alt=""') => `<img src="${esc(web(src))}" data-full="${esc(src)}" ${attrs}${attrs.includes("loading=") ? "" : ' loading="lazy"'} decoding="async">`;
// Name shown when hovering an icon, read from its file name ("Memoria - Cottie 1-4.png" is "Cottie")
function iconName(src = "") {
  const file = src.split("/").pop().replace(/\.\w+$/, "");
  if (file === "Tanque") return "Tank";
  if (file === "Skill - Orb Vermelho") return "Red Orb";
  if (file === "Skill - Ataque Basico") return "Basic Attack";
  if (file === "Ressonancia - ALL ATK") return "Any ATK";
  if (file === "Classe - Adelyde Anabasis") return "Overlinker";
  if (file.startsWith("Skill - Signature")) return "Signature";
  if (file.startsWith("Skill - Core")) return "Core Passive";
  if (file.startsWith("Skill - Class")) return "Class Skill";
  const name = file.replace(/^(Memoria|Ressonancia de Arma|Ressonancia|CUB) - /, "").replace(/ (HD|1-4|2-5|3-6)$/, "");
  const skill = name.match(/^Skill (\d)$/), active = name.match(/^Active (\w+)$/);
  if (active) return swapElement(cubSkill(src, 1)?.[0], active[1]) || `CUB ${name}`;
  return skill ? cubSkill(src, skill[1])?.[0] || `CUB ${name}` : name;
}
const cubSkill = (src, n) => CUB_SKILLS[src.split("/").at(-2)]?.[n - 1];
// The Active skill of a C.U.B. takes the element of whoever carries it: its icon, name and text change. The texts are
// written for one element: only the element tags ("Skill Name: Fire", "Skill Name - Fire") and "<element> DMG" are swapped,
// never a word inside a skill name, and the numbers stay the same in every element
const CUB_ELEMENT_SPOT = new RegExp(String.raw`(?<=[:-] )(?:${CUB_ELEMENTS.join("|")})\b|\b(?:${CUB_ELEMENTS.join("|")})(?= DMG)`, "g");
const swapElement = (text = "", element) => CUB_ELEMENTS.includes(element) ? text.replace(CUB_ELEMENT_SPOT, element) : text;
// The icon of "CUB - Skill 1" for that element, when the C.U.B. has one
const cubActiveFor = (src, element) => src && CUB_ELEMENTS.includes(element) && CUB_ACTIVE.includes(src.split("/").at(-2))
  ? src.replace(/CUB - Skill 1\.(\w+)$/, `CUB - Active ${element}.$1`) : src;
// The skills a card shows: the Active one in the element of the character in the card
const cardSkills = c => (c.skills || []).map(src => cubActiveFor(src, CONSTRUCTS[c.name]?.[1]));
// "active" is how many pieces of this set a card wears: the bonuses it reaches start with a check mark, which the tooltip draws highlighted
const memoryInfo = (name, active = 0) => MEMORY_EFFECTS[name].map((text, i) => `${(i + 1) * 2 <= active ? "✓ " : ""}${t("{n} pcs: {text}", { n: (i + 1) * 2, text: t(text) })}`).join("\n\n");
// What an icon does, when known: shown under its name
function iconInfo(src = "") {
  const memory = src.match(/Memoria - (.+) (?:1-4|2-5|3-6)\.\w+$/)?.[1], skill = src.match(/CUB - Skill (\d)\.\w+$/)?.[1];
  const active = src.match(/CUB - Active (\w+)\.\w+$/)?.[1];
  if (memory) return memoryInfo(memory);
  if (active) return swapElement(t(cubSkill(src, 1)?.[1] || ""), active);
  if (skill) return t(cubSkill(src, skill)?.[1] || "");
  return t(RESONANCE_EFFECTS[iconName(src)] || MEMORY_RESONANCE_EFFECTS[iconName(src)] || "");
}
// Tooltips are plain text: the color marks of the skill and C.U.B. texts come off
const tipAttr = (name, info) => (name ? ` data-tip="${esc(name)}"` : "") + (name && info ? ` data-info="${esc(String(info).replace(/\[\/?[rb]\]/g, ""))}"` : "");
// The game calls the captain role "Leader": role keys in the data stay as they are, only the label changes
const TAG_LABEL = { captain: "LEADER" };
// Detail pages: /assets/<memory|weapon|resonance|cub|skill>/<id> and /constructs/<id>
// A name that starts with a star ("★Rock Cannon") keeps a mark, so it does not share an address with the weapon of the same name without it
const linkId = s => slug(s).replace(/^★/, "star-").replace(/[^a-z0-9-]/g, "");
const memoryHref = name => `/assets/memory/${linkId(name)}`;
const weaponHref = name => `/assets/weapon/${linkId(name)}`;
const resonanceHref = name => `/assets/resonance/${linkId(name)}`;
const cubHref = name => `/assets/cub/${linkId(name)}`;
const charId = name => linkId(name.replace(":", ""));
/* exported coatingKey */
// The file name of a coating's art: its name, or the patch date and its place in the list when the source names none (tools/make-art.mjs)
const coatingKey = (name, date, i) => name ? linkId(name) : `${date}-${i + 1}`;
const constructId = name => linkId(name.split(":").at(-1).trim());
const skillHref = name => `/assets/skill/${charId(name)}`;
const characterHref = name => `/constructs/${constructId(name)}`;
// With href, the slot is a link. With a tip but no image, it shows that name in place of the art
const slot = (src, label = "", overlay = "", tip = iconName(src), href = "", info = iconInfo(src)) => {
  const tag = href ? "a" : "div", named = !src && tip;
  return `<${tag} class="slot${named ? " named" : ""}"${href ? ` href="${esc(href)}"` : ""}${tipAttr(tip, info)}>${src ? pic(src) : esc(label)}${src || named ? overlay : ""}</${tag}>`;
};
// Both bars are 2048x230 and span the whole slot
const STAR_BARS = {
  2: "assets/overlay/UI-Supply-2Star.png",
  3: "assets/overlay/UI-Supply-3Star.png",
  4: "assets/overlay/UI-Supply-4Star.png",
  5: "assets/overlay/UI-Supply-5Star.png",
  6: "assets/overlay/UI-Supply-6Star.png"
};
const STARS_BAR = STAR_BARS[6], WH_BAR = "assets/overlay/UI-Weapon-Harmony.png", WH_STARS_BAR = "assets/overlay/UI-Weapon-Harmony-Stars.png", BAR_RATIO = 230 / 2048;
const starOverlay = rank => pic(STAR_BARS[rank] || STARS_BAR, `class="stars" alt="${t("{n} stars", { n: rank || 6 })}"`);
const STARS = starOverlay(6);
// With a Weapon Harmony chosen, the weapon icon wears a red 6-star bar instead of the plain one
const whOverlay = pic(WH_STARS_BAR, 'class="stars" alt="Weapon Harmony"');
// A rank A C.U.B. has 5 stars, an S rank one 6 (EXTRA_CUBS lists the rank A ones)
const CUB_RANK_A = new Set(EXTRA_CUBS.filter(c => c[2] === "A").map(([name, , , , dir]) => `${dir}/CUB - ${name}.png`));
const cubStars = art => CUB_RANK_A.has(art) ? starOverlay(5) : STARS;
// The weapon icon gets one blue arrow (the game's own icon) per weapon resonance filled in (0-3), stacked in its top right corner; the exported image draws the same
// The art has empty space below the arrow: like in the game, each arrow starts about half its width below the one above (style.css: .wh-arrows)
const RESONANCE_ARROW = "assets/icons/weapon-resonance.png", RESONANCE_ARROW_RATIO = 26 / 33, RESONANCE_ARROW_STEP = .49;
const harmonyArrows = count => count > 0 ? `<span class="wh-arrows" aria-hidden="true">${pic(RESONANCE_ARROW).repeat(count)}</span>` : "";
const resonanceCount = c => (c.matrix || []).filter(Boolean).length;
const numbered = (src, i, href = "", off = false) => `<div class="cell${off ? " off" : ""}">${slot(src, "", "", undefined, href)}<span>${i}</span></div>`;
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i));

/* ---------- sidebar ---------- */
const assetsMenu = $("#assetsMenu"), assetsBtn = $("#assetsBtn"), modesMenu = $("#modesMenu"), modesBtn = $("#modesBtn");
// Effect icons have transparent padding (Energy Type icons fill their file): enlarge and center each art to match
const ICON_FIT = {
  "Ignition": "scale(1.26) translate(-1.4%,1.8%)",
  "Plasma Beam": "scale(1.08) translate(1.6%,0)",
  "Glaciation": "scale(1.15) translate(-.4%,.1%)",
  "Ultima Slash": "scale(1.13) translate(-4.7%,-1.7%)",
  "Darkflow": "scale(1.19) translate(3%,2.5%)"
};
const menuIcon = (dir, e) => pic(`assets/${dir}/${e}.png`, `alt=""${ICON_FIT[e] ? ` style="transform:${ICON_FIT[e]}"` : ""}`);
// A list of the side menu glides open and shut at one pace, so the group closing and the one opening balance out. Only clicks animate: a page opening its own group doesn't
const MENU_SLIDE = { duration: 280, easing: "cubic-bezier(.4,0,.2,1)" };
function slideMenu(el, open, animate) {
  if (el.sliding ? el.slidingOpen === open : el.hidden === !open) return;
  const from = el.hidden ? 0 : el.getBoundingClientRect().height;
  el.sliding?.cancel();
  el.sliding = null;
  if (!animate || matchMedia("(prefers-reduced-motion:reduce)").matches) {
    el.style.overflow = "";
    el.hidden = !open;
    return;
  }
  el.hidden = false;
  el.style.overflow = "hidden";
  const to = open ? el.scrollHeight : 0, margin = getComputedStyle(el).marginBottom;
  const frames = [{ height: `${from}px`, opacity: from ? 1 : 0, marginBottom: from ? margin : "0px" }, { height: `${to}px`, opacity: open ? 1 : 0, marginBottom: open ? margin : "0px" }];
  el.slidingOpen = open;
  el.sliding = el.animate(frames, MENU_SLIDE);
  el.sliding.onfinish = () => {
    el.sliding = null;
    el.style.overflow = "";
    el.hidden = !open;
  };
}
// One group open at a time on each level: open together, the groups outgrow the screen
function toggle(open, b, m, animate = true) {
  b.setAttribute("aria-expanded", open);
  slideMenu(m, open, animate);
  if (!open) return;
  for (const [otherBtn, otherMenu] of [[assetsBtn, assetsMenu], [modesBtn, modesMenu]]) {
    if (otherBtn === b) continue;
    otherBtn.setAttribute("aria-expanded", false);
    slideMenu(otherMenu, false, animate);
  }
}
// Phones: the side panel is a top bar and its menu opens with the ☰ button
const menuBtn = $("#menuBtn");
function setNav(open) {
  $("#side").classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
}
menuBtn.onclick = () => setNav(!$("#side").classList.contains("open"));
$("#sideNav").addEventListener("click", e => {
  if (e.target.closest("a")) setNav(false);
  // Enter on a result leaves the focus in the box, which would hold the menu open over the new page
  if (e.target.closest("a.sr")) searchBox.blur();
});
assetsBtn.onclick = () => toggle(assetsBtn.getAttribute("aria-expanded") !== "true", assetsBtn, assetsMenu);
modesBtn.onclick = () => toggle(modesBtn.getAttribute("aria-expanded") !== "true", modesBtn, modesMenu);
// Desktop: the side menu is a rail of icons that opens over the page while in use, so the page never moves.
// Open groups stay open in the rail, showing their icons: every link keeps its height, so nothing moves under the mouse
const side = $("#side"), pinBtn = $("#pinBtn"), railScreen = matchMedia("(min-width:761px) and (hover:hover)"), PIN_KEY = "dominik-menu-pinned";
const isRail = () => railScreen.matches && !side.classList.contains("pinned");
// Opens the groups of the page on screen and closes the rest, so a group left open from another page doesn't linger
function showGroups() {
  const kind = location.pathname.split("/")[1];
  toggle(kind === "assets", assetsBtn, assetsMenu, false);
  toggle(kind === "modes" || kind === "one-time", modesBtn, modesMenu, false);
  // The team pages have no list in the menu: the Teams entry stays lit for all of them
  $('#side .nav-head[href="/teams"]').classList.toggle("on", !!TEAM_LISTS[kind] || kind === "teams");
}
let sideTimer, changingPage = false, pointer = null;
addEventListener("pointermove", e => { pointer = e; }, { passive: true });
// The page change animation covers the whole window, so the browser counts the mouse as gone from the menu.
// The menu ignores that exit, and closes after the animation only if the mouse really is off it
function holdRail(done) {
  changingPage = true;
  done.finally(() => {
    changingPage = false;
    const under = pointer && document.elementFromPoint(pointer.clientX, pointer.clientY);
    if (under && !side.contains(under)) setWide(false, 0);
  });
}
// The waits keep a mouse just passing by from opening it, and a slip off the edge from closing it
function setWide(wide, wait) {
  clearTimeout(sideTimer);
  sideTimer = setTimeout(() => {
    if (!isRail() || side.classList.contains("wide") === wide) return;
    if (!wide && (changingPage || side.matches(":hover") || $(":focus-visible", side))) return;
    side.classList.toggle("wide", wide);
    if (!wide) clearSearch();
  }, wait);
}
side.addEventListener("mouseenter", () => setWide(true, 90));
side.addEventListener("mouseleave", () => setWide(false, 260));
side.addEventListener("focusin", e => { if (e.target.matches(":focus-visible")) setWide(true, 0); });
side.addEventListener("focusout", () => setWide(false, 200));
function setPinned(on) {
  side.classList.toggle("pinned", on);
  side.classList.toggle("wide", !on);
  pinBtn.setAttribute("aria-pressed", on);
}
pinBtn.onclick = () => {
  const on = !side.classList.contains("pinned");
  setPinned(on);
  // The switch only slides after a click, not when the saved choice is restored on load
  pinBtn.classList.add("pin-anim");
  try { localStorage.setItem(PIN_KEY, on ? "1" : ""); }
  catch { /* the choice just lasts until the page closes */ }
};
railScreen.addEventListener("change", () => side.classList.remove("wide"));
try {
  if (localStorage.getItem(PIN_KEY)) { side.classList.add("pinned"); pinBtn.setAttribute("aria-pressed", true); }
} catch { /* no saved choice: the rail stays */ }

/* ---------- cards ---------- */
function weaponArt(c) {
  if (!c.wh) return slot("", "");
  const [x, y, zoom] = WH_FRAME[c.wh] || [50, 50, 1];
  // The tip shows the set bonus, as on the memory slots: the harmonized memory counts 2 pieces (Harmony Absorption) on top of the worn ones
  const worn = (c.memories || []).filter(piece => piece && (piece.startsWith("assets/") ? iconName(piece) : piece) === c.wh).length;
  return `<a class="slot" href="${esc(memoryHref(c.wh))}"${tipAttr(c.wh, MEMORY_EFFECTS[c.wh] ? memoryInfo(c.wh, worn + 2) : "")}>${pic(memFile(c.wh, "WH", "png"), `alt="" style="transform-origin:${x}% ${y}%;transform:scale(${zoom})"`)}<span class="wh-bar">${pic(WH_BAR, 'alt=""')}<b>WEAPON HARMONY</b></span></a>`;
}
// A rotation step shows the icon of the first button it names, from the character's skills. The 1st Orb has no fixed color, so no icon
// The standard moves of a rotation, also the buttons of the Team Builder. press: written as "Tap X" or "Hold X". word: what the step text is searched for. art: the skill icon of the character, if the move has one. icon: a picture shared by every character
const ROTATION_MOVES = [
  { name: "1st Orb", word: "1st Orb", press: true },
  { name: "Basic Attack", word: "Basic", art: "Basic Attack", press: true },
  { name: "Signature", word: "Signature", art: "Signature", press: true },
  { name: "Red Orb", word: "Red", art: "Red Orb", press: true },
  { name: "Yellow Orb", word: "Yellow", art: "Yellow Orb", press: true },
  { name: "Blue Orb", word: "Blue", art: "Blue Orb", press: true },
  { name: "QTE", word: "QTE", art: "QTE", press: true },
  // hold: the move alone is a tap, and "Hold X" holds it (no "Tap" word, so older "Dodge" steps stay as they were)
  { name: "Dodge", word: "Dodge", icon: "assets/icons/rotation/dodge.png", hold: true },
  { name: "Ping", word: "Ping" },
  { name: "Swap in", word: "Swap in", icon: "assets/icons/rotation/swap-in.png" },
  { name: "Swap out", word: "Swap out", icon: "assets/icons/rotation/swap-out.png" }
];
const ROTATION_ART = Object.fromEntries(ROTATION_MOVES.filter(m => m.art).map(m => [m.word, m.art]));
const ROTATION_ICON = Object.fromEntries(ROTATION_MOVES.filter(m => m.icon).map(m => [m.word, m.icon]));
const ROTATION_WORD = new RegExp(["White", "Green", ...ROTATION_MOVES.map(m => m.word)].join("|"));
// The icon of a step: a skill of the character, or the picture shared by Dodge, Swap in and Swap out. "" when it has none
function rotationIcon(name, text) {
  const word = text.match(ROTATION_WORD)?.[0];
  return ROTATION_ICON[word] ? pic(ROTATION_ICON[word]) : ROTATION_ART[word] && name ? pic(skillIcon(name, ROTATION_ART[word])) : "";
}
// A rotation step or turn as written ("Tap Red Orb 2x", "Turn 1: Start"): its own entry in the dictionary, or else only its first word.
// The icon is still found in the English text
// Button names inside a step ("Tap Signature") also take their Portuguese name when they have one
const ROTATION_NAMES = new RegExp(`\\b(${ROTATION_MOVES.map(m => m.name).join("|")})\\b`, "g");
const tRot = (text = "") => LANG !== "pt" || I18N_PT[text] ? t(text) : text.replace(/^(Tap|Hold|Turn)(?= )/, word => t(word)).replace(ROTATION_NAMES, word => t(word));
function rotationLine(name, text) {
  return `<span class="rot-line">${rotationIcon(name, text)}<span>${esc(tRot(text))}</span></span>`;
}
function rotationBox(c) {
  const turns = c.rotation.turns.map(({ turn, steps, note }) => `<h4>${esc(tRot(turn))}</h4>
    <ol>${steps.map(step => `<li>${[step].flat().map(text => rotationLine(c.name, text)).join("")}</li>`).join("")}</ol>${note ? `<p class="rot-note">${esc(t(note))}</p>` : ""}`).join("");
  // A rotation without a source (as the Team Builder writes them) shows no source link
  const source = c.rotation.source;
  return `<p class="rot-order">${esc(t(c.rotation.order))}</p>${turns}${source ? `<a class="rot-source" href="${esc(source.href)}" target="_blank" rel="noopener noreferrer">${esc(t("Source: {label}", { label: t(source.label) }))}</a>` : ""}`;
}
// With a rotation, the text box of the card gets a tab for each. A card with no notes opens on the rotation
// The notes are Markdown, as in the team guide (guideHtml(), without images or videos)
const notesHtml = c => c.desc ? guideHtml(t(c.desc), false) : "";
function cardNotes(c) {
  if (!c.rotation) return `<div class="desc md-notes">${notesHtml(c)}</div>`;
  const tab = (key, label, on) => `<button type="button" class="${on ? "on" : ""}" data-note="${key}" aria-pressed="${on}">${label}</button>`;
  return `<div class="notes"><div class="note-tabs">${c.desc ? tab("desc", t("Notes"), true) : ""}${tab("rotation", t("Rotation"), !c.desc)}</div>
    ${c.desc ? `<div class="desc md-notes" data-pane="desc">${notesHtml(c)}</div>` : ""}<div class="desc rotation" data-pane="rotation"${c.desc ? " hidden" : ""}>${rotationBox(c)}</div></div>`;
}
function showNote(tab) {
  const box = tab.closest(".notes");
  box.querySelectorAll("[data-note]").forEach(button => {
    button.classList.toggle("on", button === tab);
    button.setAttribute("aria-pressed", button === tab);
  });
  box.querySelectorAll("[data-pane]").forEach(pane => { pane.hidden = pane.dataset.pane !== tab.dataset.note; });
}
function card(c) {
  const [, weapon = "", weaponType = "weapon", , weaponEffect = ""] = WEAPONS.find(w => w[0] === c.name) || [];
  const memoryName = piece => piece.startsWith("assets/") ? iconName(piece) : piece;
  const worn = (c.memories || []).filter(Boolean).map(memoryName);
  const memory = (piece, i) => {
    if (!piece) return slot("", i + 1);
    const art = piece.startsWith("assets/") ? piece : "", name = memoryName(piece);
    return slot(art, name, `<span class="n">${i + 1}</span>`, name, memoryHref(name), memoryInfo(name, worn.filter(other => other === name).length + (c.wh === name ? 2 : 0)));
  };
  const tags = c.role.split(" ").filter(Boolean).map(role => `<span class="tag ${role}"${role === "captain" ? tipAttr(LEADER_SKILLS[c.name]?.[0], t(LEADER_SKILLS[c.name]?.[1] || "")) : ""}>${TAG_LABEL[role] || role.toUpperCase()}</span>`).join("");
  const cub = c.construct ? cubHref(iconName(c.construct)) : "";
  // A skill icon leads to the character's skills; "Any ATK" is not a skill of theirs
  const skillSlot = src => slot(src, "", "", undefined, src?.includes("/Skill - ") ? skillHref(c.name) : "");
  const resonance = src => src ? resonanceHref(iconName(src)) : "";
  // The memory resonances also say which one they are under the icon, as several skills look alike from a distance
  const resName = src => `<small class="res-name">${src ? esc(t(iconName(src))) : ""}</small>`;
  return `<article class="card c-${c.bar}" tabindex="0" role="button" aria-label="${esc(t("Expand {name}", { name: c.name }))}"><div class="cin">
    <h3><a href="${characterHref(c.name)}">${esc(c.name)}</a></h3>
    <div class="top">${c.symbol && CONSTRUCTS[c.name] ? `<a class="sym slot" href="${classHref(CONSTRUCTS[c.name][2])}"${tipAttr(iconName(c.symbol))}>${pic(c.symbol)}</a>` : `<div class="sym slot"${tipAttr(c.symbol && iconName(c.symbol))}>${c.symbol ? pic(c.symbol) : t("Class")}</div>`}
      <div class="portrait slot"${tipAttr(c.portrait && c.name)}>${c.portrait ? pic(c.portrait, `alt="${esc(c.name)}"`) : t("Construct")}${c.leap ? `<span class="leap"${tipAttr("Leap", t("This character uses the Leap Skills."))}>Leap</span>` : ""}</div>
      <div class="rank"${tipAttr(c.name && iconName(rankArt(c)))}>${c.name ? pic(rankArt(c), 'alt="rank"') : ""}</div></div>
    <div class="box">
      <div class="mem">${n(6, i => memory((c.memories || [])[i], i)).join("")}</div>
      <div class="wp">${slot(c.weapon, weaponType, c.weapon ? (c.wh ? whOverlay : starOverlay(weaponRank(weapon, c.weapon, c.weaponRank))) + harmonyArrows(resonanceCount(c)) : "", weapon, weapon && weaponHref(weapon), weaponEffect)}${weaponArt(c)}</div>
      <div class="mxw">
        <div class="mx">${n(3, i => numbered((c.matrix || [])[i], i + 1, resonance((c.matrix || [])[i]))).join("")}</div>
        <div class="res"><span>6×</span>${skillSlot(c.resonance)}${resName(c.resonance)}<span>6×</span>${skillSlot(c.core)}${resName(c.core)}</div>
      </div>
    </div>
    <div class="box kit">${slot(c.construct, "C.U.B.", cubStars(c.construct), undefined, cub)}${n(6, i => numbered(cardSkills(c)[i], i + 1, cub, (c.skillsOff || [])[i])).join("")}</div>
    ${cardNotes(c)}
    </div><i class="bar bar-top"></i><i class="bar bar-bot"></i><div class="tags">${tags}</div>
  </article>`;
}
function comp(id, cards = COMPS[id].cards) {
  const c = COMPS[id];
  return `<section class="comp" style="--c1:${c.c1};--c2:${c.c2};--cp:${c.cp}">${cards.map(card).join("")}</section>`;
}

/* ---------- focus view: enlarged card in the center, the others behind it ---------- */
const FOCUS_CLOSE_MS = 360; // keep in sync with .stage.closing in style.css
// The source card fades back this long before the enlarged one lands on it (the opacity transition of .comp .card)
const FOCUS_FADE_MS = 180;
// The enlarged card is laid out at this width, then scaled to fill the screen
const FOCUS_W = 640;
// The text box of the enlarged card opens beside it, at the card's full height. Its width on screen, whatever the card's scale:
// narrower on small windows, to leave room for the card
const focusPanel = w => Math.min(460, w * .36);
let view = null;
const place = (el, x, y, s) => { el.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px) scale(${s})`; };
function toOrigin(v) {
  const { clientWidth: w, clientHeight: h } = v.stage;
  v.clones.forEach((el, i) => {
    const r = v.sources[i].getBoundingClientRect();
    const s = r.width / el.offsetWidth;
    // Lined up by the top: without its text box, the enlarged card is shorter than the one it came from
    place(el, r.left + r.width / 2 - w / 2, r.top + el.offsetHeight * s / 2 - h / 2, s);
  });
}
function layout() {
  const { stage, clones, active } = view, count = clones.length;
  const w = stage.clientWidth, h = stage.clientHeight, cw = clones[0].offsetWidth, ch = clones[active].offsetHeight;
  const extended = clones[active].classList.contains("extended");
  // With the panel, the margins stay wide enough for the Export button, so it never covers the tabs
  const big = Math.min(1.6, (h - 110) / ch, (w - (extended ? 290 + focusPanel(w) : 32)) / cw), small = big * .68;
  const panel = extended ? focusPanel(w) / big : 0;
  stage.style.setProperty("--panel", `${panel}px`);
  stage.style.setProperty("--panel-u", `${1.1 / big}px`);
  const spread = Math.min(((cw + panel) * big + cw * small) / 2 - cw * small * .25, w / 2 - cw * small * .2);
  clones.forEach((el, i) => {
    const d = (i - active + count) % count, pos = d <= count / 2 ? d : d - count, side = pos !== 0;
    place(el, side ? pos * spread : -panel * big / 2, 0, side ? small : big);
    el.classList.toggle("side", side);
    el.tabIndex = side ? 0 : -1;
    el.setAttribute("aria-label", el.dataset.name);
    if (side) el.setAttribute("role", "button"); else el.removeAttribute("role");
  });
}
function go(step) {
  view.active = (view.active + step + view.clones.length) % view.clones.length;
  layout();
}
function setBackground(locked) {
  document.documentElement.classList.toggle("locked", locked);
  $("#main").inert = $("#side").inert = locked;
}
// With less room than this three cards no longer fit at a readable size: they slide one at a time, each already at full size,
// so there is nothing to enlarge. Keep in sync with the @container of .comp in style.css
const isSliding = () => ($("#compBox")?.clientWidth || 0) < 960;
function openFocus(src) {
  if (isSliding()) return;
  const comp = src.closest(".comp"), sources = [...comp.querySelectorAll(".card")];
  setBackground(true);
  const stage = document.createElement("div");
  stage.className = "stage";
  stage.style.cssText = comp.style.cssText;
  stage.setAttribute("role", "dialog");
  stage.setAttribute("aria-modal", "true");
  stage.setAttribute("aria-label", t("Character card"));
  stage.innerHTML = `<button class="ctl close" aria-label="${t("Close")}">×</button>
    <button class="ctl prev" aria-label="${t("Previous character")}">‹</button>
    <button class="ctl next" aria-label="${t("Next character")}">›</button>
    <button class="ctl export" data-export-active>${t("Export image")}</button>`;
  // Same proportions as the card on the page (--u in style.css), so nothing jumps on the first frame of the move
  const unit = FOCUS_W * Math.min(1, src.offsetWidth / 360) / src.offsetWidth;
  const clones = sources.map(s => {
    const c = s.cloneNode(true);
    c.classList.add("fcard");
    c.dataset.name = $("h3", c).textContent;
    c.style.width = `${FOCUS_W}px`;
    c.style.setProperty("--u", `${unit}px`);
    c.classList.toggle("extended", !!$(".notes,.desc:not(:empty)", c));
    return c;
  });
  stage.append(...clones);
  document.body.append(stage);
  clones.forEach(c => {
    const h = Math.round(c.offsetHeight / 2) * 2; // even sizes keep the center on a whole pixel
    c.style.height = `${h}px`;
    c.style.margin = `${-h / 2}px 0 0 ${-FOCUS_W / 2}px`;
  });
  view = { stage, clones, sources, comp, src, active: sources.indexOf(src) };
  stage.onclick = e => {
    if (e.target.closest(".close")) return closeFocus();
    if (e.target.closest(".prev")) return go(-1);
    if (e.target.closest(".next")) return go(1);
    const save = e.target.closest("[data-export-active]");
    if (save) return exportBuild(save, [shownTeam.cards[view.active]]);
    const c = e.target.closest(".fcard");
    if (!c) return closeFocus();
    if (c.classList.contains("side")) { e.preventDefault(); view.active = clones.indexOf(c); layout(); }
    else if (e.target.closest("[data-note]")) showNote(e.target.closest("[data-note]"));
  };
  toOrigin(view);
  comp.classList.add("focused");
  stage.offsetWidth; // commit the start position so the move below animates
  stage.classList.add("open");
  layout();
  $(".close", stage).focus();
}
function closeFocus(instant) {
  if (!view) return;
  const v = view;
  view = null;
  setBackground(false);
  const showSources = () => v.comp.classList.remove("focused");
  const finish = () => { v.stage.remove(); showSources(); };
  if (instant) return finish();
  v.src.focus({ preventScroll: true });
  v.stage.classList.remove("open");
  v.stage.classList.add("closing");
  v.clones.forEach(c => c.classList.remove("side"));
  toOrigin(v);
  const time = matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : FOCUS_CLOSE_MS;
  setTimeout(showSources, Math.max(0, time - FOCUS_FADE_MS));
  setTimeout(finish, time);
}
$("#main").addEventListener("click", e => {
  setNav(false);
  const c = e.target.closest(".comp .card");
  // A card at the side comes to the center first, even if the tap lands on one of its links
  if (c?.classList.contains("peek")) { e.preventDefault(); return slideTo([...c.parentNode.children].indexOf(c)); }
  const step = e.target.closest("[data-slide],[data-slide-step]");
  if (step) return slideTo(step.dataset.slide ? Number(step.dataset.slide) : activeSlide() + Number(step.dataset.slideStep));
  const save = e.target.closest("[data-export]");
  if (save) return exportBuild(save, shownTeam.cards);
  const note = e.target.closest("[data-note]");
  if (note) return showNote(note);
  // Team Builder cards are for editing: clicks there place and clear pieces instead of enlarging the card
  if (c && !e.target.closest("a") && !c.closest(".ed-live")) openFocus(c);
});
$("#main").addEventListener("click", e => {
  const tab = e.target.closest("[data-cub-element]");
  if (!tab) return;
  const box = tab.closest(".cub-active");
  for (const other of box.querySelectorAll("[data-cub-element]")) {
    other.classList.toggle("on", other === tab);
    other.setAttribute("aria-pressed", String(other === tab));
  }
  for (const block of box.querySelectorAll(".cub-skill")) block.hidden = block.dataset.element !== tab.dataset.cubElement;
});
$("#main").addEventListener("click", e => {
  const filter = e.target.closest("[data-filter]");
  if (filter) {
    const { filter: group, value } = filter.dataset;
    constructFilter[group] = value;
    showFilters(`[data-filter="${group}"][data-value="${CSS.escape(value)}"]`);
    return;
  }
  if (e.target.closest("[data-clear-filters]")) {
    CONSTRUCT_FILTERS.forEach(group => { constructFilter[group] = ""; });
    showFilters("[data-toggle-filters]");
    return;
  }
  if (e.target.closest("[data-toggle-filters]")) {
    filtersOpen = !filtersOpen;
    showFilters("[data-toggle-filters]");
    return;
  }
  const copy = e.target.closest("[data-copy]");
  if (copy) {
    navigator.clipboard?.writeText(copy.dataset.copy).then(() => {
      copy.textContent = t("Copied!");
      setTimeout(() => { copy.textContent = t("Copy"); }, 1500);
    });
    return;
  }
  const stars = e.target.closest("[data-stars]");
  if (stars) {
    const { table } = $("#starFilter").dataset;
    tableStars[table] = stars.dataset.stars;
    const tab = location.pathname.split("/").filter(Boolean).at(2) || "all";
    shownRows[table] = table === "weapons" ? weaponRows(["All", ...ENERGY].find(t => slug(t) === tab) || "All")
      : memoryRows(["All", ...Object.keys(MEMORY_TABS)].find(t => slug(t) === tab) || "All");
    $("#starFilter").outerHTML = starBar(table);
    $("#sortTable").innerHTML = sortTable(table);
    setQuery(sortQuery(table));
    $(`[data-stars="${tableStars[table]}"]`).focus();
    return;
  }
  const column = e.target.closest("[data-sort]")?.dataset.sort;
  if (!column) return;
  const box = $("#sortTable"), { table } = box.dataset;
  tableSort[table] = nextSort(table, column);
  box.innerHTML = sortTable(table);
  setQuery(sortQuery(table));
  $(`[data-sort="${column}"]`).focus();
});
addEventListener("keydown", e => {
  const activate = e.key === "Enter" || e.key === " ";
  if (e.key === "Escape") setNav(false);
  if (!view) {
    if (activate && e.target.matches(".comp .card")) { e.preventDefault(); openFocus(e.target); }
    return;
  }
  if (e.key === "Escape") closeFocus();
  else if (e.key === "ArrowLeft") go(-1);
  else if (e.key === "ArrowRight") go(1);
  else if (activate && e.target.matches(".fcard.side")) { e.preventDefault(); e.target.click(); }
});
addEventListener("resize", () => { if (view) layout(); });

/* ---------- sliding cards: narrow windows and phones ---------- */
// The swipe itself is the browser's scroll snap; this only follows it
function activeSlide() {
  const box = $(".comp");
  if (!box) return 0;
  const middle = box.scrollLeft + box.clientWidth / 2, cards = [...box.children];
  const gap = c => Math.abs(c.offsetLeft + c.offsetWidth / 2 - middle);
  return cards.indexOf(cards.reduce((best, c) => gap(c) < gap(best) ? c : best));
}
function slideTo(index) {
  const box = $(".comp"), card = box.children[(index + box.children.length) % box.children.length];
  box.scrollTo({ left: card.offsetLeft + card.offsetWidth / 2 - box.clientWidth / 2, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
}
function showSlide() {
  const box = $(".comp");
  if (!box) return;
  const on = isSliding(), active = on ? activeSlide() : -1, cards = [...box.children];
  if (on) closeFocus(true);
  cards.forEach((c, i) => c.classList.toggle("peek", on && i !== active));
  document.querySelectorAll("[data-slide]").forEach((b, i) => b.setAttribute("aria-current", i === active));
  // The page ends with the card on screen, not with the tallest of the three. 30 is the padding of .comp
  box.style.height = on ? `${cards[active].offsetHeight + 30}px` : "";
}
const slideSizes = new ResizeObserver(showSlide);
new MutationObserver(() => {
  slideSizes.disconnect();
  document.querySelectorAll(".comp .card").forEach(c => slideSizes.observe(c));
  showSlide();
}).observe($("#main"), { childList: true, subtree: true });
$("#main").addEventListener("scroll", e => { if (e.target.matches?.(".comp")) showSlide(); }, true);

/* ---------- pages ---------- */
// Every character with a build and all their builds, read from PAGES and COMPS, so a new team shows up by itself
// on the conveyor and on the character pages. Energy pages come first, then Derivative Effect pages.
let characterList = null;
// A community team (id c-12) has its number and name in the address: /energy/fire/12/lucia-burn-team. No file exists for it:
// functions/energy (server/team-page.js) serves the page with the team's link preview, and only the number finds the team.
// Keep teamSlug in step with the one in server/team.js, which sends any other name part on to this one
const teamSlug = name => String(name || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase()
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).replace(/-+$/, "") || "team";
// The team a page address picks: /energy/fire/12/name is community team c-12, and so is the older /energy/fire?team=c-12
const teamPick = (kind, part) => TEAM_LISTS[kind] && /^\d+$/.test(part || "") ? `c-${part}` : part || new URLSearchParams(location.search).get("team");
// name: the team's name as saved. Without it, the name comes from the team loaded on the page
function buildHref(path, id, name) {
  const number = /^c-(\d+)$/.exec(id)?.[1];
  if (!number) return `/${path}/${id}`;
  const part = name !== undefined ? teamSlug(name) : COMPS[`community-${path}`]?.variants.find(v => v.id === id)?.slug || "team";
  return `/${path}/${number}/${part}`;
}
function characters() {
  if (characterList) return characterList;
  const found = new Map();
  const pages = Object.entries(PAGES).sort(([a], [b]) => b.startsWith("energy") - a.startsWith("energy"));
  for (const [path, ids] of pages) for (const id of ids) {
    const { name: team, cards, variants } = COMPS[id], [kind, key] = path.split("/");
    const page = TEAM_LISTS[kind].items.find(e => slug(e) === key);
    for (const t of variants || [{ id, cards }]) for (const c of t.cards) {
      if (!found.has(c.name)) found.set(c.name, { name: c.name, portrait: c.portrait, symbol: c.symbol, builds: [] });
      found.get(c.name).builds.push({ href: buildHref(path, t.id), page, team, variant: t.name, card: c, mates: t.cards.filter(x => x !== c) });
    }
  }
  return characterList = [...found.values()];
}
const constructPortrait = name => `${CHARS}/${charId(name)}/Awaken - ${name.replace(":", "").trim()}.webp`;
function constructRoster() {
  const built = new Map(characters().map(ch => [ch.name, ch]));
  return Object.keys(CONSTRUCTS).map(name => built.get(name) || ({ name, portrait: constructPortrait(name), builds: [] }));
}
// Each CUB shown in a build, under the character it belongs to. A card can borrow another character's CUB as a
// placeholder, so the owner is the character named after the folder of the art
function cubList() {
  const found = new Map();
  for (const ch of characters()) for (const { card } of ch.builds) {
    if (!card.construct || card.construct.split("/").at(-2) !== charId(ch.name)) continue;
    const name = iconName(card.construct);
    if (!found.has(name)) found.set(name, { name, owner: ch.name, rank: "S", element: CONSTRUCTS[ch.name][1], art: card.construct, skills: card.skills || [] });
  }
  // Every other CUB, from EXTRA_CUBS
  for (const [name, owner, rank, element, dir, icons, ext = "png"] of EXTRA_CUBS) {
    const skills = Array.isArray(icons) ? icons.map(i => `${dir}/CUB - Skill ${i}.${ext}`) : icons ? cubSkills(dir, ext) : [];
    if (!found.has(name)) found.set(name, { name, owner, rank, element, art: `${dir}/CUB - ${name}.${ext}`, skills });
  }
  return [...found.values()].sort((a, b) => a.name.localeCompare(b.name));
}
// A fixed list, since the community teams arrive after the page is drawn and may name frames with no square
const heroChars = () => HOME_BELT.map(name => ({ name, portrait: constructPortrait(name), href: characterHref(name) }));
function heroBelt() {
  const chars = heroChars();
  // data-start is a random point in the loop (5s per character), so each visit begins somewhere else; the loop itself runs in the belt code below
  const start = (Math.random() * chars.length * 5).toFixed(1), first = Math.floor(start / 5);
  // The pictures on screen when the page opens (a wide screen fits about 11) load at once, and the first ones before anything else:
  // one of them is the largest thing on the home page, and a lazy picture waits for layout before it even starts
  const link = (c, i) => {
    const at = i - first, load = at >= 0 && at < 12 ? at < 3 ? ` fetchpriority="high"` : "" : ` loading="lazy"`;
    return `<a href="${c.href}"${i >= chars.length ? ` tabindex="-1" aria-hidden="true"` : ""}>
    <img src="assets/home/${slug(c.name.replace(":", ""))}.jpg" data-full="${esc(c.portrait)}" alt=""${load} decoding="async">
    <span class="hero-name">${esc(c.name)}</span></a>`;
  };
  // The list runs twice so the loop has no visible seam; the track moves exactly half its width
  return `<div class="hero-art" role="navigation" aria-label="${t("Constructs")}"><div class="hero-track" style="--n:${chars.length}" data-start="${start}">${[...chars, ...chars].map(link).join("")}</div></div>`;
}
// A link tile of the home and of the Assets page. The game data and the tools (Planner, Meta Timeline, Team Builder) use the drawn art, like the side menu; the rest are the symbols in index.html
const HOME_ART_ICONS = new Set(["constructs", "memories", "weapons", "resonance", "cubs", "classes", "planner", "timeline", "builder"]);
const homeLink = ([name, href, icon, text]) => `<a class="home-link" href="${href}"><span class="hl-art">${
    HOME_ART_ICONS.has(icon)
      ? `<svg class="ico ico-art ico-${icon}" aria-hidden="true"><rect width="100%" height="100%"/></svg>`
      : `<svg class="ico" aria-hidden="true"><use href="#i-${icon}"/></svg>`
  }</span><span class="hl-tx"><b>${t(name)}</b><small>${text}</small></span></a>`;
// The game data, with live counts: the home lists it, and the Assets page (/assets) too
function dataLinks() {
  const count = (list, one) => tn(list.length, one);
  const cubs = cubList(), memories = Object.values(MEMORY_TABS).flat(), resonances = Object.keys(RESONANCE_EFFECTS);
  return [
    ["Constructs", "/constructs", "constructs", count(Object.keys(CONSTRUCTS), "{n} construct")],
    ["Memories", "/assets/memories", "memories", count(memories, "{n} set")],
    ["Weapons", "/assets/weapons", "weapons", count(WEAPONS, "{n} weapon")],
    ["Weapon Resonance", "/assets/resonances", "resonance", count(resonances, "{n} resonance")],
    ["C.U.B.s", "/assets/cubs", "cubs", count(cubs, "{n} C.U.B.")],
    ["Classes", "/assets/classes", "classes", tn(Object.keys(CLASS_INFO).length, "{n} class", "{n} classes")]
  ];
}
// Below the team grid, and quieter than it: the tools, then the game data
function homeLinks() {
  const tools = [
    ["Planner", "/calculator", "planner", t("Plan your Black Cards across patches and check your pull odds.")],
    ["Meta Timeline", "/timeline", "timeline", t("See how long each frame held its place and who may be replaced next.")],
    ["Team Builder", "/editor", "builder", t("Put a team together, see its cards and share it as a link or an image.")]
  ];
  // Game modes use their art from the game, like the Planner does
  // Modes whose page is not out yet still show, greyed and without a link, as "Soon"
  const modeLink = ([name, href, art, text]) => {
    const inner = `<span class="hl-art hl-img">${pic(art)}</span><span class="hl-tx"><b>${t(name)}</b><small>${href ? text : t("Soon")}</small></span>`;
    return href ? `<a class="home-link" href="${href}">${inner}</a>` : `<div class="home-link soon" aria-disabled="true">${inner}</div>`;
  };
  const modes = [
    ...ROUND_MODES.map(mode => [mode.name, modeLive(mode.key) && modeHref(mode.key), mode.art, t(mode.weekly ? "Weekly" : "Every 14 days")]),
    ["One-Time Rewards", MODES_DRAFT && "/one-time", "assets/icons/one-time.png", t("Checklist of rewards paid once")]
  ];
  // On wide screens the three groups sit side by side as columns; narrower screens stack them
  return `<div class="home-dir">
    <section class="home-col"><h2 class="grp">${t("Tools")}</h2><div class="home-links tools">${tools.map(homeLink).join("")}</div></section>
    <section class="home-col"><h2 class="grp"><a href="/assets">${t("Game data")}</a></h2><div class="home-links data">${dataLinks().map(homeLink).join("")}</div></section>
    <section class="home-col"><h2 class="grp"><a href="/modes">${t("Game Modes")}</a></h2><div class="home-links data modes">${modes.map(modeLink).join("")}</div></section>
  </div>`;
}
// Teams are named after the patch of their newest character, so a team named after the patch running today is new. The tag leaves by itself when that patch ends
const isNewTeam = id => CALC_PATCHES.some(p => patchTime(p, calcToday()) && p.patch.toLowerCase() === COMPS[id].name.toLowerCase());
// A New tag shows until the visitor clicks what it marks; the clicks are remembered in this browser. A new patch makes new keys, so tags come back for new content only
const SEEN_KEY = "dominik-seen";
const seenList = () => {
  try { return JSON.parse(localStorage.getItem(SEEN_KEY)) || []; }
  catch { return []; }
};
const isSeen = key => seenList().includes(key);
function markSeen(key) {
  try { localStorage.setItem(SEEN_KEY, JSON.stringify([...new Set([...seenList(), key])])); }
  catch { /* storage blocked: the tag only goes until the page reloads */ }
}
// Phrases come from a shuffled deck, so none repeats until all have been shown. The remaining deck and the last phrases
// shown are kept in localStorage, so they also hold across visits (and in memory when storage is blocked).
// After a reshuffle, the recent phrases go to the bottom of the deck, so none comes back soon; phrases added to the
// list since the deck was made are slipped in at random places, so they show up soon
const SPLASH_RECENT = 12;
let splashMemory = { deck: [], recent: [], count: 0 }, splashNow = "", splashKeep = false;
function nextSplash() {
  const KEY = "dominik-splash-deck", RECENT = "dominik-splash-recent", COUNT = "dominik-splash-count";
  const load = (key, fallback) => {
    try { const v = JSON.parse(localStorage.getItem(key)); if (Array.isArray(v)) return v; } catch { /* storage unavailable */ }
    return fallback;
  };
  const shuffle = list => {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  };
  const valid = list => [...new Set(list)].filter(phrase => HOME_SPLASHES.includes(phrase));
  let deck = valid(load(KEY, splashMemory.deck));
  const recent = valid(load(RECENT, splashMemory.recent));
  // How many phrases the list had when the deck was made: new ones are added at the end of the list
  let count = splashMemory.count;
  try { const stored = localStorage.getItem(COUNT); if (stored !== null) count = Number(stored) || 0; } catch { /* storage unavailable */ }
  if (!deck.length) {
    // The deck is popped from the end: the recent phrases (the newest last in `recent`) are placed at the start, so they are drawn last
    const keep = Math.min(SPLASH_RECENT, Math.floor(HOME_SPLASHES.length / 3));
    const held = recent.slice(-keep);
    deck = [...held.slice().reverse(), ...shuffle(HOME_SPLASHES.filter(phrase => !held.includes(phrase)))];
  } else {
    for (const phrase of shuffle(HOME_SPLASHES.slice(count).filter(p => !deck.includes(p) && !recent.includes(p)))) deck.splice(Math.floor(Math.random() * (deck.length + 1)), 0, phrase);
  }
  const phrase = deck.pop();
  recent.push(phrase);
  splashMemory = { deck, recent: recent.slice(-SPLASH_RECENT), count: HOME_SPLASHES.length };
  try {
    localStorage.setItem(KEY, JSON.stringify(splashMemory.deck));
    localStorage.setItem(RECENT, JSON.stringify(splashMemory.recent));
    localStorage.setItem(COUNT, String(splashMemory.count));
  } catch { /* storage unavailable */ }
  return phrase;
}
// Years since the Chinese launch (2019-12-05), for the "{years}" in a phrase
const cnYears = () => { const now = new Date(); return now.getUTCFullYear() - 2019 - (now.getUTCMonth() + 1 < 12 || (now.getUTCMonth() + 1 === 12 && now.getUTCDate() < 5) ? 1 : 0); };
function splashMarkup(phrase) {
  let splashChar = 0;
  phrase = t(phrase).replace("{years}", cnYears());
  const typed = text => Array.from(text, char => `<span style="animation-delay:${splashChar++ * 30}ms">${esc(char)}</span>`).join("");
  return phrase.split(/(\*\*.+?\*\*)/g).map(part => {
    const bold = part.startsWith("**") && part.endsWith("**");
    const text = typed(bold ? part.slice(2, -2) : part);
    return bold ? `<strong>${text}</strong>` : text;
  }).join("");
}
// The tiles of the home page, with the number of teams on each page. Drawn apart so the community teams can update them alone
function homeGrid() {
  const tile = (e, p, iconDir, color = TILE_COLOR[e]) => {
    if (!e) return `<span class="tile-gap">N/A</span>`;
    const ids = PAGES[`${p}/${slug(e)}`] || [], count = ids.reduce((sum, id) => sum + (COMPS[id].variants || [0]).length, 0);
    const fresh = ids.find(isNewTeam), key = fresh && `tile:${p}/${slug(e)}:${COMPS[fresh].name}`, tag = key && !isSeen(key);
    return `<a class="tile${count ? "" : " none"}" style="--c:${color}" href="/${p}/${slug(e)}"${tag ? ` data-new="${esc(key)}"` : ""}>
      <span class="t-bg" aria-hidden="true" style="--art:url('${esc(web(`assets/${iconDir}/${e}.png`))}')"></span>
      <span class="t-ic">${menuIcon(iconDir, e)}</span>
      <span class="t-tx"><b>${t(e)}</b><small>${count ? tn(count, "{n} team") : t("No teams yet")}</small></span>
      ${tag ? `<span class="t-new">${t("New")}</span>` : ""}
    </a>`;
  };
  // Cells go column by column: the row names, then each energy with its effects
  const labels = Object.values(TEAM_LISTS).map(l => `<h2 class="home-label">${t(l.label)}</h2>`).join("");
  const columns = ENERGY.map(e => tile(e, "energy", "energy-type") + tile(ENERGY_EFFECT[e], "effect", "effects", TILE_COLOR[e]) + tile(ENERGY_SPECIAL[e], "special", "effects", TILE_COLOR[e])).join("");
  return `<div class="home-grid">${labels}${columns}</div>`;
}
// The switcher at the top of every team page, laid out like the home: Energy in one row, each Effect under its Energy, the
// Special Effects under those. Links, not filters: each Energy and Effect is a page of its own (/energy/fire); `active` is
// the page on screen, "" for /teams
function teamTabs(active = "") {
  const tab = (path, color) => !path ? `<span class="ltab-gap"></span>` : `<a href="/${path}" style="--c:${color}"${path === active ? ` class="on" aria-current="page"` : ""}><span class="chip-icon">${pageIcon(path)}</span><span class="ltab-name">${t(pageName(path))}</span></a>`;
  const cells = ENERGY.map(e => [TILE_COLOR[e], `energy/${slug(e)}`, ENERGY_EFFECT[e] && `effect/${slug(ENERGY_EFFECT[e])}`, ENERGY_SPECIAL[e] && `special/${slug(ENERGY_SPECIAL[e])}`]);
  // Each row starts with its name and the icon the side menu used to show for it
  const label = (kind, icon) => `<span class="tt-label">${icon}${t(TEAM_LISTS[kind].label)}</span>`;
  const art = kind => kind === "special" ? `<svg class="ico" aria-hidden="true"><use href="#i-special"/></svg>` : `<svg class="ico ico-art ico-${kind}" aria-hidden="true"><rect width="100%" height="100%"/></svg>`;
  const rows = [["energy", 1], ["effect", 2], ["special", 3]].map(([kind, r]) => label(kind, art(kind)) + cells.map(c => tab(c[r], c[0])).join("")).join("");
  return `<div class="team-tabs" role="navigation" aria-label="${t("Energy or Effect")}"><a class="ltab-all${active ? "" : " on"}" href="/teams"${active ? "" : ` aria-current="page"`}>${t("All")}</a><div class="team-tabs-rows">${rows}</div></div>`;
}
// /teams: every team of the site in one list, under the same switcher as each Energy and Effect page. Read from the
// community teams, so it waits for them to load (communityReady)
function teamsPage() {
  const head = `${crumbs([[t("Teams")]], " one-row")}<h1>${t("Teams")}</h1>${typeInfo("", "")}`;
  const builds = Object.keys(PAGES).flatMap(path => pageBuilds(path)).sort((a, b) => b.teamId - a.teamId);
  if (builds.length) return `${head}<div class="teams-all">${teamTabs()}${buildList("", builds, true)}</div>`;
  return `${head}<div class="teams-all">${teamTabs()}</div>${communityReady ? emptyTeams() : `<p class="empty">${t("Loading...")}</p>`}`;
}
// The whole box opens the Team Builder
const emptyTeams = () => `<a class="empty empty-link" href="/editor">${t("No teams yet. Make your own in the {link} and publish it.", { link: `<u>${t("Team Builder")}</u>` })}</a>`;
function home() {
  // A redraw of the page on screen keeps its phrase; only a new visit to the home draws the next one
  const splash = splashKeep && splashNow ? splashNow : (splashNow = nextSplash());
  return `<section class="hero">
      <div class="hero-tx">
        <button class="hero-mark" type="button" aria-label="${t("Show another phrase")}" data-splash="${esc(splash)}"><img src="assets-web/logo.webp" alt=""></button>
        <p class="hero-splash">${splashMarkup(splash)}</p>
      </div>
      ${heroBelt()}
    </section>
    ${homePatch()}
    ${homeGrid()}
    ${homeLinks()}`;
}
// A team page lists its builds, newest patch first, with a search box above. Each build has a page of its own with the
// cards, at /energy/ice/<build>: the variant id, or the composition id when it has no variants (a composition id with
// variants opens its first one, as older links did)
let shown = "", chosen = "";
// Every build of a page, flat: a composition with variants gives one per variant
const pageBuilds = path => PAGES[path].flatMap(id => (COMPS[id].variants || [{ id, name: COMPS[id].name, cards: COMPS[id].cards }])
  .map(v => ({ path, comp: id, variant: COMPS[id].variants ? v.id : "", name: v.name, sub: v.sub, group: v.group, author: v.author, user: v.user, date: v.date,
    cards: v.cards, likes: v.likes, focus: v.focus, teamId: v.teamId, tags: v.tags || [], updated: v.updated, cost: v.cost })));
// A moment (ms) as the day it is where the visitor is, "2026-11-15": a team posted late at night counts on the visitor's own day
const localDay = ms => { const d = new Date(ms); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
// A moment (ms) with its date and time in the visitor's time zone
const localDateTime = ms => new Date(ms).toLocaleString(loc("en-US"), { dateStyle: "medium", timeStyle: "short" });
// The game's times are written in UTC in the data and texts ("Monday 7:00 UTC", "05:00 UTC"). The site shows them in the
// visitor's own time zone, with its short name ("Monday 4:00 AM GMT-3"), and the UTC time on hover. The hour is taken in the
// current week, so daylight saving time follows the visitor's clock. html = false gives plain text, for a title attribute
const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const CLOCK = { hour: "numeric", minute: "2-digit", timeZoneName: "short" };
function localTimes(text, html = true) {
  const today = Math.floor(Date.now() / 864e5), monday = today - (today + 3) % 7;
  return String(text).replace(/(?:\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday) )?\b(\d{1,2}):(\d\d) UTC\b/g, (all, weekday, h, m) => {
    const day = weekday ? monday + WEEKDAYS.indexOf(weekday) : today, at = new Date(day * 864e5 + h * 36e5 + m * 6e4);
    const shown = at.toLocaleString(loc("en-US"), weekday ? { weekday: "long", ...CLOCK } : CLOCK);
    return html ? `<time datetime="${at.toISOString()}" title="${esc(all)}">${esc(shown)}</time>` : shown;
  });
}
// "2026-11-15" as "Nov 15, 2026"; empty for a build without a date
const postedOn = date => /^\d{4}-\d\d-\d\d$/.test(date || "") ? new Date(date + "T12:00:00Z").toLocaleDateString(loc("en-US"), { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }) : "";
// A moment (ms) as the time since it: "2 days ago", with the full date and time on hover
const AGO_STEPS = [["year", 31536e6], ["month", 2592e6], ["day", 864e5], ["hour", 36e5], ["minute", 6e4]];
function timeAgo(ms) {
  if (!Number.isFinite(ms)) return "";
  const past = Math.max(0, Date.now() - ms), [unit, size] = AGO_STEPS.find(([, step]) => past >= step) || AGO_STEPS.at(-1);
  const text = new Intl.RelativeTimeFormat(loc("en-US"), { numeric: "auto" }).format(-Math.floor(past / size), unit);
  return `<time datetime="${new Date(ms).toISOString()}" title="${esc(localDateTime(ms))}">${esc(text)}</time>`;
}
// The author opens their page (userPage) when the team has an account behind it. Inside a row, which is a link itself,
// it can't be a link: a span with data-href, followed by the click handler at the end of this file
const userHref = (id, name) => `/user/${id}/${teamSlug(name)}`;
function byLine(author, date, user = "", inLink = false) {
  const name = !author ? "" : !/^[\w-]{1,32}$/.test(user || "") ? esc(author)
    : inLink ? `<span class="by-user" data-href="${esc(userHref(user, author))}">${esc(author)}</span>`
    : `<a class="by-user" href="${esc(userHref(user, author))}">${esc(author)}</a>`;
  return [name && t("by {name}", { name }), postedOn(date) && `<time datetime="${esc(date)}">${postedOn(date)}</time>`].filter(Boolean).join(" · ");
}
// The patch and the group, without repeating the patch when a build has no group of its own
// Community teams all sit in one "Community" composition per page, so that name says nothing and is left out.
// extra: more tags, like the page of a team on a user's page
const buildTags = (comp, group, key, extra = []) => `${key ? `<i class="new">${t("New")}</i>` : ""}${[comp.startsWith("community-") ? "" : COMPS[comp].name,
  group !== COMPS[comp].name && group, ...extra].filter(Boolean).map(t => `<i>${esc(t)}</i>`).join("")}`;
// The character a build is shown by: its focus, or else its leader
const focusCard = b => b.cards.find(c => c.name === b.focus) || b.cards.find(c => /\bcaptain\b/.test(c.role)) || b.cards[0];
// The name of the page at a path ("energy/fire" gives "Fire")
const pageName = path => { const [kind, key] = path.split("/"); return TEAM_LISTS[kind]?.items.find(e => slug(e) === key) || ""; };
// The official number of each patch, the same on both servers since they synced (2025-11-13), and the number of the China
// client before that (Global patches carry the China name and number). Source: the China client's version history
// (m.3839.com/gamehistorylog/98964.htm), matched by the date of each notice. A patch without a number here shows its name alone
const PATCH_VERSIONS = {
  "Frozen Darkness": "1.8", "Fallen Star": "1.9", "Eternal Engine": "1.10", "Nona Ouroboros": "1.11", "Kowloong Metropolis": "1.12",
  "Grand Blue": "1.13", "Firn Night": "1.14", "Lost Chapter": "1.15", "Fake Ascension": "1.16", "Untold Naraka": "1.17",
  "Echo Aria": "1.18", "Imprisoned Sight": "1.19", "Inscription of Labyrinth": "1.20", "The Last Spark": "1.21",
  "Evernight Beat": "1.22", "The Surviving Lucem": "1.23", "Recitativo di Fantasia": "1.24", "Reveries With A Whale": "1.25",
  "Her Last Bow": "1.26", "The Ark Beyond": "1.27", "A New Divide": "1.28", "Cinder Burns": "1.29", "Across the Ruined Sea": "1.30",
  "Left Unsaid": "1.31", "Spiral of Chronos": "1.32", "Renaissance du Fantastique": "2.0", "Wintry Shackles": "2.1",
  "The Floating Reverie": "2.2", "Chaos Unsnarled": "2.3", "Sands of Wrath": "2.4", "Everglowing Justice": "2.5",
  "Cradle Parade": "2.6", "Blazing Simulacrum": "2.7", "Aeon Reforged": "2.8", "Polaris Bond": "2.9", "Source Beacon": "2.10",
  "Stars Ensnared": "2.11", "When Day Breaks": "2.12", "Soaring Beyond": "2.13", "The Long Goodbye": "2.14",
  "Shaper's Ripples": "2.15", "Crescent Sun": "2.16", "To The Galaxies": "2.17", "Wither to Shine": "3.0",
  "Deceivers' Rapture": "3.1", "Dream Till the Timeless End": "3.2", "Begin Anew": "3.3", "Spark To Wildfire": "3.4",
  "Lamento di Phantasma": "3.5", "Through the Tide Home": "3.6", "Woven Prologue": "3.7", "Ideal Cage": "3.8",
  "Where Nightmares Dwell": "4.0", "Sightline Breach": "4.1", "Withering Crown": "4.2", "A Better Tomorrow": "4.3",
  "The Dying Sun": "4.4", "Homecoming Voyage": "4.5", "Of Solitude And Stillness": "4.6", "Steering By Light": "4.7",
  "Anchored in Faith": "4.8", "A Comet's Afterglow": "4.9" };
// The patch that was live on a day ("2026-11-15")
const patchOn = day => day && CALC_PATCHES.find(p => p.patch && p.start <= day && (!p.end || day <= p.end));
// "4.9 A Comet's Afterglow", or the name alone
const patchLabel = p => PATCH_VERSIONS[p.patch] ? `${PATCH_VERSIONS[p.patch]} ${p.patch}` : p.patch;
// How many patches ago a patch was (0: the current one), for the color of the version tag
function patchAge(p) {
  const today = localDay(Date.now()), out = CALC_PATCHES.filter(x => x.patch && x.start && x.start <= today);
  return Math.max(0, out.filter(x => x.start > p.start).length);
}
// The version tag goes from green (current patch) to yellow (6 patches old or more): a hue for the CSS
const VERSION_AGE_YELLOW = 6;
const versionHue = p => Math.round(120 - Math.min(patchAge(p), VERSION_AGE_YELLOW) / VERSION_AGE_YELLOW * 70);
// The day a team last changed: its edit, or else its post
const lastActive = b => b.updated && b.updated > (b.date || "") ? b.updated : b.date || "";
// The hover text of a team's Black Cards: one line per frame, then the 6★ weapons and C.U.B.s that cost and those that came
// free with a frame given away at launch (edTeamCost in editor.js)
const costLines = cost => [...cost.frames.map(f => `${f.name} ${f.rank}: ${f.free || (f.freeKit || f.firstFree) && !f.bc ? t("free")
    : f.freeKit || f.firstFree ? t("{bc} BC (first copy free)", { bc: amount(f.bc) }) : `${amount(f.bc)} BC`}`),
  ...cost.weapons ? [`${tn(cost.weapons, "{n} 6★ weapon", "{n} 6★ weapons")}: ${amount(cost.weapons * COST.weapon)} BC`] : [],
  ...cost.cubs ? [`${tn(cost.cubs, "{n} C.U.B.", "{n} C.U.B.s")}: ${amount(cost.cubs * COST.cub)} BC`] : [],
  ...cost.freeWeapons ? [`${tn(cost.freeWeapons, "{n} 6★ weapon", "{n} 6★ weapons")}: ${t("free with its frame")}`] : [],
  ...cost.freeCubs ? [`${tn(cost.freeCubs, "{n} C.U.B.", "{n} C.U.B.s")}: ${t("free with its frame")}`] : []];
// Collab frames could only be had during their collab, with no rerun announced: the team's cost says so
const collabNames = cost => [...new Set(cost.frames.filter(f => f.collab).map(f => f.name))];
const collabNote = names => t(names.length > 1 ? "{names}: collab frames, only obtainable during their collab, with no rerun announced."
  : "{names}: collab frame, only obtainable during its collab, with no rerun announced.", { names: names.join(", ") });
// The first tags of a community team, as on overframe.gg: the patch it was posted or last updated in, the Black Cards
// it takes at the banners' worst case, and its weapon resonances (edTeamCost in editor.js)
function costTags(b) {
  if (!b.cost) return "";
  const { cost } = b, day = lastActive(b), patch = patchOn(day), version = patch && PATCH_VERSIONS[patch.patch], collab = collabNames(cost);
  const when = patch && t(b.updated && day === b.updated ? "Updated in {patch}" : "Posted in {patch}", { patch: patch.patch });
  const bcTip = [t("Black Cards to own this team at the banners' worst case (pity), after the free shop shards:"), ...costLines(cost),
    ...cost.voucher.length ? [t(cost.voucher.some(f => f.whole) ? "Some frames can be bought with Trade Vouchers instead: see the team's page."
      : "Some rank-ups can be bought with Trade Vouchers instead: see the team's page.")] : [],
    ...collab.length ? [`† ${collabNote(collab)}`] : []].join("\n");
  return `${version ? `<i class="tag-ver" style="--h:${versionHue(patch)}"${when ? ` title="${esc(when)}"` : ""}>${esc(version)}</i>` : ""}`
    + `<i class="tag-cost tag-bc" title="${esc(bcTip)}">${amount(cost.bc)} BC${cost.voucher.length ? "*" : ""}${collab.length ? "†" : ""}</i>`
    + `<i class="tag-cost tag-res" title="${esc(t("Weapon resonance slots filled on the team's 6★ weapons"))}">${esc(tn(cost.resonances, "{n} Weapon Res.", "{n} Weapon Res."))}</i>`;
}
// " (4.9 A Comet's Afterglow)" after the time of the last update on a team's page, linked to the notes of the patch live that day
function patchRef(day) {
  const patch = patchOn(day);
  if (!patch) return "";
  const when = t("Updated in {patch}", { patch: patch.patch });
  return ` (<a href="/update-notes#gl-${esc(patch.start)}" title="${esc(when)}">${esc(patchLabel(patch))}</a>)`;
}
// The same facts on a team's page, as plain text with icons: the
// Black Cards, and for frames whose shards the Voucher Shop sells, the range of Black Cards (all from the banner, or
// those rank-ups bought with vouchers) and the Trade Vouchers that buys (discounted and regular prices)
function buildCost(v) {
  if (!v?.cost) return "";
  const { cost } = v;
  // name: the currency, shown only by its icon (alt text) and its hover text
  const item = (icon, html, tip = "", name = "") => `<span class="bcost-item"${tip ? ` title="${esc(tip)}"` : ""}>${pic(icon, `alt="${esc(name)}"`)}${html}</span>`;
  // A Leap frame is bought whole with vouchers (first copy too); the other Voucher Shop frames only their rank-ups (edFrameCost)
  const shards = cost.voucher.reduce((sum, f) => sum + f.voucher, 0), saved = cost.voucher.reduce((sum, f) => sum + (f.voucherBc ?? f.rankBc), 0);
  const names = list => list.map(f => f.name).join(", "), whole = cost.voucher.filter(f => f.whole), ranks = cost.voucher.filter(f => !f.whole);
  const bcTip = [t("Black Cards to own this team at the banners' worst case (pity), after the free shop shards:"), ...costLines(cost),
    ...whole.length ? [t("The lower value buys {names} with Trade Vouchers instead, first copy included.", { names: names(whole) })] : [],
    ...ranks.length ? [t("The lower value buys the rank-ups of {names} with Trade Vouchers instead.", { names: names(ranks) })] : []].join("\n");
  // Each end of a range has its own hover text, saying where that number comes from
  const value = (html, tip) => `<span class="bcost-val" title="${esc(tip)}">${html}</span>`;
  // What each Voucher Shop frame takes: shards to unlock it (Leap frames) and its rank-up shards
  const shardLines = cost.voucher.map(f => f.whole
    ? t("{name} {rank}: {unlock} Inver-Shards to unlock + {ranks} for the ranks = {n}", { name: f.name, rank: f.rank, unlock: ED_UNLOCK_SHARDS.S, ranks: f.shards, n: f.voucher })
    : t("{name} {rank}: {n} Inver-Shards for the ranks", { name: f.name, rank: f.rank, n: f.voucher }));
  const bcMaxTip = [t("All from the banners at the worst case (pity), after the free shop shards:"), ...costLines(cost)].join("\n");
  const bcMinTip = [t("With Trade Vouchers in place of these Black Cards ({max} − {saved} BC):", { max: amount(cost.bc), saved: amount(saved) }),
    ...cost.voucher.map(f => `${f.name} ${f.rank}: −${amount(f.voucherBc ?? f.rankBc)} BC (${f.whole ? t("the whole frame") : t("the rank-ups")})`),
    t("The rest still comes from the banners.")].join("\n");
  const months = Math.ceil(shards / ED_VOUCHER.promoPerMonth);
  const promoTip = [t("{n} Inver-Shards × {price} Trade Vouchers, the monthly discount. Only {per} a month are discounted, so this takes {months} months.", {
    n: amount(shards), price: amount(ED_VOUCHER.promo), per: ED_VOUCHER.promoPerMonth, months }), ...shardLines].join("\n");
  const regularTip = [t("{n} Inver-Shards × {price} Trade Vouchers, the regular price, all at once.", { n: amount(shards), price: amount(ED_VOUCHER.regular) }), ...shardLines].join("\n");
  return `<p class="bcost">`
    + item(`${CALC_ART}/black-card.png`, shards ? `${value(amount(cost.bc - saved), bcMinTip)}–${value(amount(cost.bc), bcMaxTip)}` : amount(cost.bc),
      shards ? "" : bcTip, t("Black Cards"))
    + (shards ? item(`${CALC_ART}/voucher.png`, `${value(amount(shards * ED_VOUCHER.promo), promoTip)}–${value(amount(shards * ED_VOUCHER.regular), regularTip)}`,
      "", t("Trade Vouchers")) : "")
    + item("assets/icons/weapon-resonance-material.png", amount(cost.resonances), t("Weapon resonance slots filled on the team's 6★ weapons"), t("Weapon Resonances"))
    + (collabNames(cost).length ? `<span class="bcost-collab">${esc(collabNote(collabNames(cost)))}</span>` : "") + "</p>";
}
// extra: more tags for the row (the page, on a user's page); the author's own tags follow in alphabetical order
function listRow(path, b, extra = []) {
  const { name: patch } = COMPS[b.comp];
  const main = focusCard(b), mates = b.cards.filter(c => c !== main);
  const search = [b.name, b.sub, patch, b.group, b.author, ...b.tags, ...b.cards.map(c => c.name)].filter(Boolean).join(" ").toLowerCase();
  const key = isNewTeam(b.comp) && `row:${b.variant || b.comp}`, tag = key && !isSeen(key) ? key : "";
  // data-likes, data-date and data-name feed the Sort and Posted since filters above the list (applyListFilters)
  return `<a class="brow" href="${buildHref(path, b.variant || b.comp)}" data-search="${esc(search)}" data-likes="${b.likes || 0}" data-date="${esc(b.date || "")}" data-active="${esc(lastActive(b))}" data-name="${esc(b.name.toLowerCase())}" data-page="${esc(path)}"${tag ? ` data-new="${esc(tag)}"` : ""}>
    <span class="brow-art">${main.portrait ? pic(main.portrait) : ""}</span>
    <span class="brow-tx"><b>${esc(b.name)}</b>${b.sub ? `<span class="brow-sub">${esc(b.sub)}</span>` : ""}${b.author || b.date ? `<span class="brow-by">${byLine(b.author, b.date, b.user, true)}</span>` : ""}
      <small>${t("{main} with {mates}", { main: `<em>${esc(main.name)}</em>`, mates: mates.map(c => esc(c.name.split(":")[0])).join(t(" and ")) })}</small>
      <span class="brow-tags">${costTags(b)}${buildTags(b.comp, b.group, tag, [...extra, ...[...b.tags].sort((x, y) => x.localeCompare(y))])}</span></span>
    <span class="b-mates brow-mates" aria-hidden="true">${mates.map(c => `<span class="slot">${c.portrait ? pic(c.portrait) : ""}</span>`).join("")}</span>
    ${b.teamId ? `<span class="brow-votes" title="${esc(tn(b.likes || 0, "{n} like", "{n} likes"))}"><small>${t("Likes")}</small><b>${gameIcon("like")}${b.likes || 0}</b></span>` : ""}
  </a>`;
}
// The filters above a list of builds, kept while the page is drawn again (the account arriving, a like)
const LIST_SORTS = [["likes", "Most liked"], ["new", "Newest"], ["old", "Oldest"], ["name", "Name"]];
const listFilter = { sort: "likes", since: "" };
// The patches a "Posted since" can start from: those already out, newest first, back to the one the oldest build was posted in.
// A team edited later counts from its edit, like a new post
function sincePatches(builds) {
  const today = localDay(Date.now()), dates = builds.map(lastActive).filter(Boolean).sort();
  if (!dates.length) return [];
  const out = CALC_PATCHES.filter(p => p.patch && p.start && p.start <= today).sort((a, b) => b.start.localeCompare(a.start));
  const oldest = out.findIndex(p => p.start <= dates[0]);
  return oldest < 0 ? out : out.slice(0, oldest + 1);
}
// builds: the rows to list (a page's own by default); pageTags puts each build's page among its tags
// tabs: team pages (like "energy/fire") to split the list by, under the filters (userPage)
function buildList(path, builds = pageBuilds(path), pageTags = false, tabs = []) {
  const patches = sincePatches(builds);
  if (!patches.some(p => p.start === listFilter.since)) listFilter.since = "";
  const option = (value, label, on) => `<option value="${esc(value)}"${on ? " selected" : ""}>${esc(label)}</option>`;
  const sort = `<label class="bfilter"><span>${t("Sort")}</span><select data-list-sort>${LIST_SORTS.map(([key, label]) => option(key, t(label), key === listFilter.sort)).join("")}</select></label>`;
  const since = patches.length ? `<label class="bfilter"><span>${t("Posted since")}</span><select data-list-since>${option("", t("Any time"), !listFilter.since)}${patches.map((p, i) =>
    option(p.start, i ? patchLabel(p) : t("{patch} (current)", { patch: patchLabel(p) }), p.start === listFilter.since)).join("")}</select></label>` : "";
  return `<div class="picker"><div class="bfilters">${sort}${since}<label class="bfilter bfilter-search"><span>${t("Build name")}</span><span class="bsearch"><svg class="ico" aria-hidden="true"><use href="#i-search"/></svg><input type="search" placeholder="${esc(tn(builds.length, "Search {n} build", "Search {n} builds"))}" aria-label="${t("Search builds by name, patch or character")}"></span></label></div>
    ${tabs.length ? listTabs(tabs) : ""}
    <div class="blist">${builds.map(b => listRow(b.path, b, pageTags ? [pageName(b.path)] : [])).join("")}</div>
    <p class="empty" hidden>${t("No builds match this search.")}</p></div>`;
}
// The tabs of a list split by team page; "" is All. Buttons, not links: they only hide rows (applyListFilters)
// When the names don't fit in one row, the tabs keep only their icons (fitListTabs), and the name shows on hover
const listTabs = tabs => `<div class="ltabs" role="group" aria-label="${t("Energy or Effect")}">${["", ...tabs].map(path =>
  `<button type="button" data-list-tab="${path}" aria-pressed="${path === listFilter.tab}"${path === listFilter.tab ? ` class="on"` : ""}${path ? `${tipAttr(t(pageName(path)))} aria-label="${esc(t(pageName(path)))}"` : ""}>${path ? `<span class="chip-icon">${pageIcon(path)}</span><span class="ltab-name">${t(pageName(path))}</span>` : t("All")}</button>`).join("")}</div>`;
// Measured with the names shown, so the tabs go back to names when the window grows
function fitListTabs() {
  const row = $(".ltabs");
  if (!row) return;
  row.classList.remove("icons");
  row.classList.toggle("icons", row.scrollWidth > row.clientWidth + 1);
}
addEventListener("resize", fitListTabs);
// Sorts and hides the rows of a list; the search words, the patch, the tab and the order all apply together.
// Ties keep the order the rows came in (newest first)
function applyListFilters(picker, rows) {
  const words = $(".bsearch input", picker).value.toLowerCase().split(/\s+/).filter(Boolean), since = listFilter.since;
  const tab = $(".ltabs", picker) && listFilter.tab;
  for (const row of rows) row.hidden = !words.every(w => row.dataset.search.includes(w)) || Boolean(since && row.dataset.active < since) || Boolean(tab && row.dataset.page !== tab);
  const by = {
    likes: (a, b) => b.dataset.likes - a.dataset.likes,
    new: (a, b) => b.dataset.date.localeCompare(a.dataset.date),
    old: (a, b) => a.dataset.date.localeCompare(b.dataset.date),
    name: (a, b) => a.dataset.name.localeCompare(b.dataset.name)
  }[listFilter.sort];
  const list = $(".blist", picker), sorted = by ? [...rows].sort(by) : rows;
  if (sorted.some((row, i) => list.children[i] !== row)) list.append(...sorted);
  const none = $(".empty", picker);
  if (none) none.hidden = rows.some(row => !row.hidden);
}
let shownTeam = null; // the build on screen, for the export button
const pickedVariant = sel => COMPS[sel].variants?.find(x => x.id === chosen);
const pickedCards = sel => sel && (COMPS[sel].variants ? pickedVariant(sel)?.cards : COMPS[sel].cards);
// Only shows while the cards slide: who is in the team, and a way to change card without swiping
function pager(cards) {
  const member = (c, i) => `<button class="pg-${c.bar}" data-slide="${i}" aria-label="${esc(t("Show {name}", { name: c.name }))}">${c.portrait ? pic(c.portrait) : ""}<span>${esc(c.name.split(":")[0])}</span></button>`;
  return `<div class="pager" role="group" aria-label="${t("Team members")}"><button class="pg-step" data-slide-step="-1" aria-label="${t("Previous character")}">‹</button>${cards.map(member).join("")}<button class="pg-step" data-slide-step="1" aria-label="${t("Next character")}">›</button></div>`;
}
// The buttons of a build, at the top beside like and dislike
const buildTools = v => `<div class="comp-tools">${copyButton(v)}<button class="tool" data-export>${t("Export")}</button>${teamActions(v)}</div>`;
function compBody(sel) {
  const shownCards = pickedCards(sel);
  if (!shownCards) return "";
  shownTeam = { id: sel, title: [COMPS[sel].name, pickedVariant(sel)?.name].filter(Boolean).join(" · "), cards: shownCards };
  return pager(shownCards) + comp(sel, shownCards);
}
// A path of pages, like a breadcrumb: [label, href] pairs, the label alone where there is no page to open
// A div, not a nav: the side menu's "nav a" style would apply to its links
const crumbs = (items, extra = "") => `<div class="crumbs${extra}" role="navigation" aria-label="${t("You are here")}">${items.map(([label, href]) =>
  href ? `<a href="${esc(href)}">${esc(label)}</a>` : `<span>${esc(label)}</span>`).join("")}</div>`;
// /user/<Discord id>/<name>: the account's profile (/api/profile) and every team it has on the site, newest first.
// The teams come from the community teams, so they wait for them to load (communityReady); server/user-page.js serves the address
const profiles = new Map(); // account id -> its public profile: undefined while it loads, null when there is none
function loadProfile(id) {
  profiles.set(id, undefined);
  fetch(`/api/profile?id=${encodeURIComponent(id)}`).then(r => r.ok ? r.json() : null).catch(() => null).then(out => {
    profiles.set(id, out?.profile || null);
    if (location.pathname.startsWith(`/user/${id}/`) || location.pathname === `/user/${id}`) route(true);
  });
}
// The constructs a person marked as owned, in order of launch, each with its rank
const ownedFrames = frames => `<ul class="frames">${Object.keys(CONSTRUCTS).filter(name => frames[name]).map(name =>
  `<li><a href="${characterHref(name)}" title="${esc(`${name} · ${frames[name]}`)}"><span class="frame-art">${pic(constructPortrait(name))}</span><span class="frame-name">${esc(name)}</span>${pic(`assets/rank/${frames[name]}.png`, `class="frame-rank" alt="${esc(frames[name])}"`)}</a></li>`).join("")}</ul>`;
function userPage(id) {
  if (!profiles.has(id)) loadProfile(id);
  const builds = Object.keys(PAGES).flatMap(path => pageBuilds(path)).filter(b => b.user && b.user === id).sort((a, b) => b.teamId - a.teamId);
  const trail = [[t("Teams"), "/teams"], [t("Builders")]];
  const profile = profiles.get(id), name = profile?.name || builds[0]?.author;
  if (!name) return `${crumbs(trail)}<p class="empty">${profile === undefined || !communityReady ? t("Loading...") : t("This account has no page on the site.")}</p>`;
  // One tab per page the author has teams on, in menu order (Energy, Derivative Effect, Special), after "All", as on overframe.gg
  if (listFilter.user !== id) Object.assign(listFilter, { user: id, tab: "" });
  const tabs = Object.entries(TEAM_LISTS).flatMap(([kind, { items }]) => items.map(e => `${kind}/${slug(e)}`)).filter(path => builds.some(b => b.path === path));
  if (!tabs.includes(listFilter.tab)) listFilter.tab = "";
  // The author's totals sit at the right of the title, like the like button of a build page
  const likes = profile ? profile.likes : builds.reduce((sum, b) => sum + (b.likes || 0), 0);
  const stat = (label, value, icon = "") => `<span class="brow-votes user-stat"><small>${label}</small><b>${icon}${value}</b></span>`;
  const since = profile ? `<span>${t("Member since {date}", { date: `<time datetime="${localDay(profile.since)}">${postedOn(localDay(profile.since))}</time>` })}</span>` : "";
  const mine = account.user?.id === id;
  const tools = [mine ? `<a class="tool" href="/account">${t("Edit profile")}</a>` : "",
    !mine && account.user?.admin && profile?.bio ? `<button type="button" class="tool ed-danger" data-bio-remove="${esc(id)}">${t("Remove description (admin)")}</button>` : ""].join("");
  const frames = Object.keys(profile?.frames || {}).length;
  const teams = builds.length ? buildList("", builds, true, tabs)
    : `<p class="empty">${communityReady ? t("No teams published yet.") : t("Loading...")}</p>`;
  return `${crumbs([...trail, [name]])}<div class="build-head user-head">${avatar(profile?.avatar, " large")}<div class="build-head-tx"><h1>${esc(name)}</h1>
      <p class="user-facts">${since}</p></div>
    <div class="build-head-acts user-stats">${stat(t("Teams"), profile ? profile.teams : builds.length)}${stat(t("Likes"), likes, gameIcon("like"))}</div></div>
    ${profile?.bio ? `<p class="user-bio">${esc(profile.bio)}</p>` : ""}${tools ? `<div class="user-tools">${tools}</div>` : ""}
    ${frames ? `<h2 class="grp">${t("Constructs ({n})", { n: frames })}</h2>${ownedFrames(profile.frames)}` : ""}
    <h2 class="grp">${t("Teams by {name}", { name: esc(name) })}</h2>
    ${teams}`;
}
// The icon of a team page: energy types and effects keep theirs in different folders
const pageIcon = path => menuIcon(path.startsWith("energy/") ? "energy-type" : "effects", pageName(path));
function team(path, pick) {
  const [kind, key] = path.split("/");
  const list = TEAM_LISTS[kind]?.items.find(e => slug(e) === key);
  if (!list) return `${lostPage()}`;
  const ids = PAGES[path] || [];
  // Where the page sits: Teams › Energy › Fire, and on a build the character it is shown by
  const trail = [[t("Teams"), "/teams"], [t(TEAM_LISTS[kind].label)], [t(list), `/${path}`]];
  if (pick) {
    if (!shown) return `${crumbs(trail)}<p class="empty">${t("Build not found.")}</p>`;
    const v = pickedVariant(shown), name = v?.name || COMPS[shown].name, ago = timeAgo(v?.active);
    const by = [byLine(v?.author, "", v?.user), ago && `${t("Last updated {date}", { date: ago })}${patchRef(lastActive(v))}`].filter(Boolean).join(" · ");
    const main = focusCard({ cards: pickedCards(shown) || [], focus: v?.focus });
    const tags = buildTags(shown, v?.group, "", v?.tags);
    // The build's buttons, then like and dislike, sit at the right of the title, as on build sites like overframe.gg
    const like = likeButton(v) + dislikeButton(v);
    return `${crumbs(main ? [...trail, [main.name, characterHref(main.name)]] : trail)}<div class="build-head"><div class="build-head-tx"><div class="build-title"><span class="build-icon" title="${esc(t(list))}">${pageIcon(path)}</span><div><h1>${esc(name)}</h1>
      ${by ? `<p class="brow-by">${by}</p>` : ""}${buildCost(v)}</div></div>${tags ? `<p class="brow-tags build-tags">${tags}</p>` : ""}</div><div class="build-head-acts">${buildTools(v)}${like}</div></div>
      ${v?.team ? teamEffectsHtml(v.team) : ""}<div id="compBox">${compBody(shown)}</div>${teamGuide(v, name)}`;
  }
  const head = `${crumbs(trail, " one-row")}<h1>${t(list)}</h1>${typeInfo(kind, list)}`;
  if (!ids.length) return head + `<div class="teams-all">${teamTabs(path)}</div>` + emptyTeams();
  return head + `<div class="teams-all">${teamTabs(path)}${buildList(path)}</div>` + pageCharacters(path);
}
// Under the title of a Teams page: the game's text for the Energy or Effect (ENERGY_INFO), the Energy and Effects it pairs
// with, and which values change its damage (DMG_RULES, from the game's "DMG Boost Description")
// With no name (/teams, no Energy or Effect picked) it explains the page and the rules box in general, in the same places
const TEAMS_INTRO = "Community teams for every Energy, Derivative Effect and Special Derivative Effect. Pick one below to see its teams and which values change its damage. Until then, every team of the site is listed.";
function typeInfo(kind, name) {
  const general = !name;
  const rule = general ? { rules: DMG_RULES.effect.rules, factors: DMG_RULES.energy.factors.map(([label]) => [label, null]) }
    : DMG_RULES[name === "Raydiance" ? "raydiance" : kind === "energy" ? "energy" : "effect"];
  const info = general ? TEAMS_INTRO : ENERGY_INFO[name];
  const factor = ([label, on]) => on === null ? `<li class="any"><b aria-hidden="true">•</b>${esc(t(label))}</li>`
    : `<li class="${on ? "on" : "off"}"><b aria-hidden="true">${on ? "✓" : "✕"}</b>${esc(t(label))}<span class="vh">${t(on ? "applies" : "does not apply")}</span></li>`;
  // Every page has the same boxes in the same places: the text, the rules and the six factors each sit in a cell as big as the
  // biggest one any page puts there. The biggest is drawn too, invisible (.ti-ghost), under the real one in the same grid cell
  const longest = [...Object.values(ENERGY_INFO), TEAMS_INTRO].filter(Boolean).reduce((a, b) => b.length > a.length ? b : a, "");
  const ghostRules = `<div class="ti-ghost" aria-hidden="true">${DMG_RULES.effect.rules.map(r => `<p>${esc(t(r))}</p>`).join("")}<small>${esc(t("Pick an Energy or Effect to see which of these apply to it."))}</small></div>`;
  const slots = [...rule.factors.map(factor), ...Array(Math.max(0, 6 - rule.factors.length)).fill(`<li class="ghost" aria-hidden="true">&nbsp;</li>`)];
  return `<div class="type-info"><div class="ti-stack">${info ? `<p class="ti-text">${esc(t(info))}</p>` : ""}<p class="ti-text ti-ghost" aria-hidden="true">${esc(t(longest))}</p></div>
    <div class="ti-rule"><h2>${t("DMG Mechanics")}</h2><div class="ti-stack"><div>${rule.rules.map(r => `<p>${esc(t(r))}</p>`).join("")}${name === "Raydiance" ? `<small>${t("Resistance, DMG Boost, Weakness")}</small>` : general ? `<small>${t("Pick an Energy or Effect to see which of these apply to it.")}</small>` : ""}</div>${ghostRules}</div>
      <ul class="ti-factors">${slots.join("")}</ul></div></div>`;
}
/* A community team's guide: the text written under "Team guide" in the Team Builder, at the bottom of the team's page,
   in a box with two tabs, Guide and Comments. The text is escaped first, so it can never add HTML, and it has no links.
   A "[video:id]" line is a YouTube video: a button until clicked, so nothing loads from YouTube for people who don't play it */
const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;
const GUIDE_VIDEOS = 3; // more video lines than this stay as plain text
const guideInline = s => esc(s)
  .replace(/`([^`]+)`/g, "<code>$1</code>")
  .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
  .replace(/\*([^*]+)\*/g, "<i>$1</i>")
  .replace(/~~([^~]+)~~/g, "<s>$1</s>");
// The thumbnail comes from this site (functions/api/yt-thumb.js, cached a week), lazy, so the visitor's browser never asks YouTube
const videoBox = id => `<div class="yt-box"><button type="button" class="yt-facade" data-yt="${id}">
    <img class="yt-thumb" src="/api/yt-thumb?id=${id}" alt="" width="480" height="360" loading="lazy" decoding="async">
    <svg class="yt-play" viewBox="0 0 68 48" aria-hidden="true"><path d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.2.3 34 .3 34 .3s-21.2 0-26.5 1.4a8.5 8.5 0 0 0-6 6C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6C12.8 47.7 34 47.7 34 47.7s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z"/><path class="yt-arrow" d="M27 34V14l18 10z"/></svg>
    <b>${t("Play the video")}</b><small>${t("Loads the YouTube player (youtube-nocookie.com)")}</small></button></div>`;
/* An "[img:host/path]" line is an image kept on an image site whose direct links don't expire. Only these shapes pass, the
   same as edImageRef() in editor.js (keep the two alike), and the hosts are the only outside images the CSP in _headers allows */
const GUIDE_IMAGE = /^\[img:((?:i\.imgur\.com\/[A-Za-z0-9]{5,10}|i\.ibb\.co\/[A-Za-z0-9]{4,12}\/[A-Za-z0-9_.-]{1,80}|i\.postimg\.cc\/[A-Za-z0-9]{4,12}\/[A-Za-z0-9_.-]{1,80}|files\.catbox\.moe\/[A-Za-z0-9]{4,12}|image\.prntscr\.com\/image\/[A-Za-z0-9_-]{6,40})\.(?:png|jpe?g|gif|webp))\]$/i;
const GUIDE_IMAGES = 6; // more image lines than this stay as plain text
const imageBox = ref => `<figure class="guide-img"><img src="https://${esc(ref)}" alt="${t("Image from the team's author")}" loading="lazy" decoding="async" referrerpolicy="no-referrer"></figure>`;
// An image that no longer loads (deleted, or the site blocked where the visitor is) leaves a note in its place
document.addEventListener("error", e => {
  const img = e.target;
  if (!(img instanceof HTMLImageElement) || !img.parentElement?.classList.contains("guide-img")) return;
  img.parentElement.innerHTML = `<p class="guide-img-gone">${t("Image unavailable")}</p>`;
}, true);
// Blocks: ## and ### headings, > quotes, - and 1. lists, --- lines, [video:id] and [img:...] lines and paragraphs (each line break kept).
// Without media (the Notes of a card), video and image lines stay as plain text
function guideHtml(src, media = true) {
  let html = "", para = [], quote = [], list = null, videos = media ? 0 : GUIDE_VIDEOS, images = media ? 0 : GUIDE_IMAGES;
  const flush = () => {
    if (para.length) html += `<p>${para.map(guideInline).join("<br>")}</p>`;
    if (quote.length) html += `<blockquote>${quote.map(guideInline).join("<br>")}</blockquote>`;
    if (list) html += `<${list.tag}>${list.items.map(item => `<li>${guideInline(item)}</li>`).join("")}</${list.tag}>`;
    para = []; quote = []; list = null;
  };
  for (const raw of String(src || "").split("\n")) {
    const line = raw.trimEnd(), item = line.match(/^\s*(?:([-*])|\d+\.)\s+(.*)$/), video = line.trim().match(/^\[video:([A-Za-z0-9_-]{11})\]$/),
      image = line.trim().match(GUIDE_IMAGE);
    if (item) {
      const tag = item[1] ? "ul" : "ol";
      if (list?.tag !== tag) { flush(); list = { tag, items: [] }; }
      list.items.push(item[2]);
    } else if (/^>/.test(line)) {
      if (!quote.length) flush();
      quote.push(line.replace(/^>\s?/, ""));
    } else if (line.trim() && !video && !image && !/^(#{1,3}\s|---+$)/.test(line.trim())) {
      if (!para.length) flush();
      para.push(line.trim());
    } else {
      flush();
      if (video && videos < GUIDE_VIDEOS) { videos++; html += videoBox(video[1]); }
      else if (video) html += `<p>${guideInline(line.trim())}</p>`;
      else if (image && images < GUIDE_IMAGES) { images++; html += imageBox(image[1]); }
      else if (image) html += `<p>${guideInline(line.trim())}</p>`;
      else if (/^###\s/.test(line)) html += `<h4>${guideInline(line.replace(/^###\s+/, ""))}</h4>`;
      else if (/^##?\s/.test(line)) html += `<h3>${guideInline(line.replace(/^##?\s+/, ""))}</h3>`;
      else if (/^---+$/.test(line.trim())) html += "<hr>";
    }
  }
  flush();
  return html;
}
// The tab open in the guide box of each team, kept while the page is drawn again (the account arriving, a like)
const guideTabs = new Map();
const commentsLabel = teamId => { const n = commentsCache.get(teamId) && commentCount(commentsCache.get(teamId)); return `${t("Comments")}${n === undefined ? "" : ` (${n})`}`; };
function teamGuide(v, name) {
  const id = v?.teamId, body = v?.desc ? guideHtml(v.desc) : "";
  if (!body) return commentsSection(id);
  // A link to one comment (#comment-12, from a notification) opens on the comments
  const tab = id && (guideTabs.get(id) ?? (/^#comment-\d+$/.test(location.hash) ? "comments" : "guide")) === "comments" ? "comments" : "guide";
  const button = (key, label) => `<button type="button" role="tab" class="guide-tab${tab === key ? " on" : ""}" data-guide-tab="${key}"
    aria-selected="${tab === key}" aria-controls="guide-${key}">${label}</button>`;
  return `<section class="guide-box" data-guide="${id || ""}">
    <div class="guide-tabs" role="tablist">${button("guide", gameIcon("book") + t("Guide"))}${id ? button("comments", `${gameIcon("chat")}<span data-guide-count="${id}">${commentsLabel(id)}</span>`) : ""}</div>
    <div class="guide-panel" id="guide-guide" role="tabpanel"${tab === "guide" ? "" : " hidden"}><p class="guide-eyebrow">${t("Team guide")}</p><h2 class="guide-title">${esc(name)}</h2><div class="guide-body">${body}</div></div>
    ${id ? `<div class="guide-panel guide-comments" id="guide-comments" role="tabpanel"${tab === "comments" ? "" : " hidden"}>${commentsSection(id)}</div>` : ""}
  </section>`;
}
document.addEventListener("click", e => {
  const tab = e.target.closest("[data-guide-tab]"), box = tab?.closest("[data-guide]");
  if (!box) return;
  const key = tab.dataset.guideTab;
  if (box.dataset.guide) guideTabs.set(Number(box.dataset.guide), key);
  box.querySelectorAll("[data-guide-tab]").forEach(b => { b.classList.toggle("on", b === tab); b.setAttribute("aria-selected", String(b === tab)); });
  box.querySelectorAll(".guide-panel").forEach(panel => { panel.hidden = panel.id !== `guide-${key}`; });
});
// A thumbnail that does not come (video gone, local site without the API): the dark facade stays
document.addEventListener("error", e => { if (e.target.classList?.contains("yt-thumb")) e.target.remove(); }, true);
document.addEventListener("click", e => {
  const button = e.target.closest("[data-yt]");
  if (!button || !YOUTUBE_ID.test(button.dataset.yt)) return;
  const frame = document.createElement("iframe");
  frame.className = "yt-frame";
  frame.src = `https://www.youtube-nocookie.com/embed/${button.dataset.yt}?autoplay=1&rel=0`;
  frame.title = t("YouTube video");
  frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  frame.allowFullscreen = true;
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  button.replaceWith(frame);
});
// Below the list: every character in the builds of the page, each a link to its construct page
function pageCharacters(path) {
  const seen = new Map();
  for (const b of pageBuilds(path)) for (const c of b.cards) if (c.name && !seen.has(c.name)) seen.set(c.name, c);
  if (!seen.size) return "";
  return `<section class="page-chars"><h2 class="grp">${t("Characters on this page")}</h2><div class="page-chars-list">${[...seen.values()].map(c =>
    `<a href="${characterHref(c.name)}" title="${esc(c.name)}"><span class="slot">${c.portrait ? pic(c.portrait, `alt=""`) : ""}</span><span>${esc(c.name)}</span></a>`).join("")}</div></section>`;
}

/* ---------- assets pages ---------- */
const thumb = (src, overlay = "") => `<div class="slot">${src ? pic(src) + overlay : ""}</div>`;
const FIVE_STAR = new Set(["Gloria", "Carrielynn", "Aife", "Mozart", "Ike", "Voltaire", "Samantha", "Richelieu", "Lucia - Summer Daze", "Lee - Celebration under the Moon", "Liv - United", "Chrome - Banquet", "Luna - Fullmoon Laurel", "Bianca - Tipsy Night", "Cerberus - Rave Party", "Liv - Reindeer", "Vera - Scarlet Summers", "New Year Fireworks", "Lantern Festival - Reunion", "Liv - Ceremony", "Kuriko - Eternal", "Boudica"]);
const weaponRank = (name, file = "", rank = "") => Number(rank || String(file || "").match(/\s\(([456])\)(?=\.[^.]+$)/)?.[1] || (FIVE_STAR.has(name) ? 5 : 6));
const starsOf = (name, file = "", rank = "") => starOverlay(weaponRank(name, file, rank));
const memoryArt = (name, ext) => (ext ? memSet(name) : ["", "", ""]).map(src => thumb(src, starsOf(name))).join("");
// The tables of the Assets pages. Clicking a column header or the release button goes through its two orders, then
// back to the default one. The order stays while browsing and goes in the address (?sort=), so a link keeps it
const STAT_NAMES = ["ATK", "DEF", "CRIT", "HP"];
const SORT_DEFAULT = { memories: "Release-high", weapons: "Release-high", cubs: "Release-high", resonances: "" };
const tableSearch = { memories: "", weapons: "", cubs: "", resonances: "" }; // what the search box above each table looks for
const tableSort = { ...SORT_DEFAULT }, shownRows = { memories: [], weapons: [], cubs: [], resonances: [] };
// The default order stays out of the address
const sortQuery = table => ({ sort: tableSort[table] === SORT_DEFAULT[table] ? "" : tableSort[table], ...(table in tableStars && { stars: tableStars[table] }) });
// Weapons page: filter by rank (4, 5 or 6 stars). It goes in the address (?stars=6) next to the element tab and the sort
// The Memories page has the same filter (5 or 6 stars)
const tableStars = { weapons: "", memories: "" };
const allMemories = () => Object.values(MEMORY_TABS).flat();
const starList = table => [...new Set(table === "weapons" ? WEAPONS.map(w => weaponRank(w[1], w[3], w[5])) : allMemories().map(([name]) => weaponRank(name)))]
  .sort((a, b) => b - a);
// The ?stars= of the address, when the table has that rank. Without one, the rank picked before stays (like the order), so
// switching the element or type tab keeps it; openTable writes it back in the address
const starsFromQuery = table => {
  const stars = new URLSearchParams(location.search).get("stars");
  return starList(table).map(String).includes(stars) ? stars : tableStars[table];
};
// A weapon's frame: the owner in its row, or the one the site lists for it
const weaponOwner = ([owner, name]) => owner || FIVE_STAR_WEAPON_OWNERS[name];
// The three versions of a weapon (4, 5 and 6 stars) share a model in the file name (e2halberdmd01..., e2halberdmd02..., e3halberdmd01...:
// same name and same last digits). A weapon with no frame of its own takes the release of the earliest frame that has one of its versions
const weaponModel = file => { const m = /\/e\d([a-z0-9]+?)md\d\d(\d+)\.\w+$/i.exec(file || ""); return m ? `${m[1]}|${m[2]}` : ""; };
let modelFrames;
function weaponFrame(weapon) {
  const owner = weaponOwner(weapon) || WEAPON_RELEASE_FRAME[weapon[1]];
  if (owner) return owner;
  if (!modelFrames) {
    modelFrames = new Map();
    for (const w of WEAPONS) {
      const frame = weaponOwner(w), model = weaponModel(w[3]);
      if (frame && CONSTRUCTS[frame] && model && !(CONSTRUCTS[modelFrames.get(model)]?.[0] <= CONSTRUCTS[frame][0])) modelFrames.set(model, frame);
    }
  }
  return modelFrames.get(weaponModel(weapon[3])) || "";
}
// A frame's weapon: the 6-star signature first (its own row, or one the site lists for it), then its 5-star one
const frameWeapon = frame => {
  const own = WEAPONS.find(w => w[0] === frame), listed = WEAPONS.filter(w => FIVE_STAR_WEAPON_OWNERS[w[1]] === frame);
  const six = [own, ...listed].find(w => w && weaponRank(w[1], w[3], w[5]) === 6);
  return six || own || listed[0];
};
// A frame's weapon type: the type of its weapon above
const weaponTypeOf = frame => frameWeapon(frame)?.[2] || WEAPON_TYPE_EXTRA[frame] || "";
// The icon of a type is the silhouette of one of its weapons, in white: the 6 star one if there is one, else the highest rank
const weaponTypeArt = type => {
  const best = WEAPONS.filter(w => w[2] === type && w[3]).sort((a, b) => weaponRank(b[1], b[3], b[5]) - weaponRank(a[1], a[3], a[5]) || (a[0] ? 1 : 0) - (b[0] ? 1 : 0))[0];
  return best ? weaponFile(best[3]) : "";
};
const typeIcon = type => {
  const art = weaponTypeArt(type);
  return art ? `<span class="wtype" role="img" aria-label="${esc(type)}" style="-webkit-mask-image:url('/${esc(encodeURI(web(art)))}');mask-image:url('/${esc(encodeURI(web(art)))}')"></span>` : "";
};
// An element tab lists the weapons of its frames, and also the ones with no frame (4-star and lower, old 6-star) whose type
// a frame of that element uses
const elementTypes = tab => new Set(Object.keys(CONSTRUCTS).filter(frame => CONSTRUCTS[frame][1] === tab).map(weaponTypeOf).filter(Boolean));
const weaponRows = tab => {
  const types = tab === "All" ? null : elementTypes(tab);
  return WEAPONS.filter(w => (!types || (weaponOwner(w) ? CONSTRUCTS[weaponOwner(w)]?.[1] === tab : types.has(w[2])))
    && (!tableStars.weapons || weaponRank(w[1], w[3], w[5]) === Number(tableStars.weapons)));
};
const memoryRows = tab => (tab === "All" ? allMemories() : MEMORY_TABS[tab])
  .filter(([name]) => !tableStars.memories || weaponRank(name) === Number(tableStars.memories));
const starBar = table => `<div class="sortbar star-filter" id="starFilter" data-table="${table}" role="group" aria-label="${t(table === "weapons" ? "Weapon rank" : "Memory rank")}"><span>${t("Rank")}</span>${["", ...starList(table)].map(n =>
  `<button class="tool${String(n) === tableStars[table] ? " on" : ""}" data-stars="${n}" aria-pressed="${String(n) === tableStars[table]}">${n ? `${n}<b class="star s${n}">★︎</b>` : t("All")}</button>`).join("")}</div>`;
// The two orders of a column: Name goes A to Z first, the others start from the highest value
const columnSorts = column => column === "Name" ? ["az", "za"] : [`${column}-high`, `${column}-low`];
function nextSort(table, column) {
  const [first, second] = columnSorts(column), sort = tableSort[table];
  return sort === first ? second : sort === second ? SORT_DEFAULT[table] : first;
}
function sortedRows(table) {
  const sort = tableSort[table], { name, value, text } = SORT_TABLES[table];
  // A search puts the rows whose name is closest first (nameCloseness), then the ones that match only
  // in the rest of the text (a memory's boost, a weapon's owner); the chosen order applies within each group
  const term = plain(tableSearch[table].trim()), tier = new Map();
  if (term) for (const row of shownRows[table]) {
    const close = nameCloseness(name(row), term);
    tier.set(row, close >= 0 ? close : plain(text(row)).includes(term) ? 4 : -1);
  }
  const rows = term ? shownRows[table].filter(row => tier.get(row) >= 0) : shownRows[table];
  const closer = (a, b) => term ? tier.get(a) - tier.get(b) : 0;
  if (!sort) return term ? [...rows].sort(closer) : rows;
  const byName = (a, b) => name(a).localeCompare(name(b));
  if (sort === "az") return [...rows].sort((a, b) => closer(a, b) || byName(a, b));
  if (sort === "za") return [...rows].sort((a, b) => closer(a, b) || byName(b, a));
  const [column, order] = sort.split("-"), sign = order === "high" ? -1 : 1;
  // A stat not known yet (null, a beta item) goes last in both orders
  const known = row => value(row, column) != null;
  // A tie (weapons of one release) puts the rarer one first, in both orders
  const tie = SORT_TABLES[table].tie || (() => 0);
  return [...rows].sort((a, b) => closer(a, b) || known(b) - known(a) || sign * (value(a, column) - value(b, column)) || tie(a, b) || byName(a, b));
}
// A stat the game has not shown yet (null in MEMORY_STATS or WEAPON_STATS, beta items) shows as "?"
const statValue = value => value ?? "?";
const memoryStats = name => { const [ATK, DEF, CRIT, HP] = MEMORY_STATS[name]; return { ATK, DEF, CRIT, HP }; };
const memoryRow = ([name, boost, ext]) => `<tr>
    <td><div class="mt-name"><div class="mt-art">${thumb(ext && memFile(name, "1-4"), starsOf(name))}</div>
      <div><a href="${memoryHref(name)}">${esc(name)}</a><small>${esc(boost)}</small></div></div></td>
    ${MEMORY_STATS[name].map((value, i) => `<td data-label="${STAT_NAMES[i]}">${statValue(value)}</td>`).join("")}${MEMORY_PATCH[name] ? `<td class="txt rel" data-label="${t("Release")}">${esc(MEMORY_PATCH[name])}</td>` : patchCell(SIGNATURE_OWNER[name])}</tr>`;
const weaponFile = file => file && (file.startsWith("assets/") ? file : `${CHARS}/${file}`);
const weaponThumb = (file, name, rank = "") => thumb(weaponFile(file), file ? starsOf(name, file, rank) : "");
// A character without a build has no page to link to
const ownerLink = name => CONSTRUCTS[name] ? `<a href="${characterHref(name)}">${esc(name)}</a>` : esc(name);
// The patch a frame came with: FRAME_PATCH first, then the Meta Timeline data. A frame in neither shows a dash
const patchOf = frame => FRAME_PATCH[frame] || TIMELINE.find(c => c.name === frame)?.patch || "";
// The frame each signature memory belongs to. Memories with no frame (Liliana, Wilde, Klenova, Poincare and the early generic ones) show a dash
const SIGNATURE_OWNER = Object.fromEntries(Object.entries(SIGNATURE_MEMORY).map(([frame, memory]) => [memory, frame]));
// A patch's place in release order: the earliest release (CONSTRUCTS) of its frames, from the Meta Timeline and FRAME_PATCH
let patchRelease;
const patchIndex = patch => {
  if (!patchRelease) {
    patchRelease = {};
    for (const frame of Object.keys(CONSTRUCTS)) {
      const own = patchOf(frame), release = CONSTRUCTS[frame][0];
      if (own && !(patchRelease[own] <= release)) patchRelease[own] = release;
    }
  }
  return patchRelease[patch] ?? null;
};
const memoryPatch = name => MEMORY_PATCH[name] || patchOf(SIGNATURE_OWNER[name]);
const patchCell = frame => `<td class="txt rel" data-label="${t("Release")}">${esc(patchOf(frame)) || "—"}</td>`;
const weaponRow = ([owner, name, type, file, , rank]) => {
  const listedOwner = owner || FIVE_STAR_WEAPON_OWNERS[name];
  const subtitle = owner
    ? `${ownerLink(owner)}${type ? ` · ${esc(type)}` : ""}`
    : listedOwner ? `${ownerLink(listedOwner)}${type ? ` · ${esc(type)}` : ""}` : esc(type);
  return `<tr>
    <td><div class="mt-name"><div class="mt-art wpn-art">${weaponThumb(file, name, rank)}</div>
      <div><a href="${weaponHref(name)}">${esc(name)}</a><small>${subtitle}</small></div></div></td>
    ${WEAPON_STATS[name].map((value, i) => `<td data-label="${["ATK", "CRIT"][i]}">${statValue(value)}</td>`).join("")}${WEAPON_PATCH[name] ? `<td class="txt rel" data-label="${t("Release")}">${esc(WEAPON_PATCH[name])}</td>` : patchCell(weaponFrame([owner, name, type, file]))}</tr>`;
};
const SORT_TABLES = {
  memories: { columns: STAT_NAMES, release: true, row: set => memoryRow(set), name: ([name]) => name, text: ([name, boost]) => `${name} ${boost}`,
    // By patch; in one patch the rarer set first, then the newer one (MEMORY_RELEASE). A set with no patch goes last
    tie: ([a], [b]) => weaponRank(b) - weaponRank(a) || (MEMORY_RELEASE[b] ?? 0) - (MEMORY_RELEASE[a] ?? 0),
    value: ([name], column) => column === "Release" ? patchIndex(memoryPatch(name)) : MEMORY_STATS[name][STAT_NAMES.indexOf(column)] },
  // Character-bound weapons follow their frame's release; standalone weapons sort after them
  weapons: { columns: ["ATK", "CRIT"], release: true, row: weapon => weaponRow(weapon), name: ([, name]) => name,
    text: ([owner, name, type]) => `${name} ${weaponOwner([owner, name]) || ""} ${type}`,
    // A weapon with no frame comes after them, the higher stars first
    tie: ([, a, , fileA, , rankA], [, b, , fileB, , rankB]) => weaponRank(b, fileB, rankB) - weaponRank(a, fileA, rankA),
    value: ([owner, name, , file, , rank], column) => column === "Release" ? CONSTRUCTS[weaponFrame([owner, name, "", file])]?.[0] ?? weaponRank(name, file, rank) / 100 : WEAPON_STATS[name][column === "ATK" ? 0 : 1] },
  // Same for a CUB. They all have the same ATK, so no stat column
  cubs: { columns: [], plain: ["Recommended user", "Energy"], release: true, row: cub => cubRow(cub), name: cub => cub.name, text: cub => `${cub.name} ${cub.owner || ""}`, value: cub => CONSTRUCTS[cub.owner]?.[0] ?? 0 },
  resonances: { columns: [], row: resonance => resonanceRow(resonance), name: ([name]) => name, text: ([name]) => name, noRelease: true }
};
// Replaces the query of the address without adding a history entry. Empty values are left out
function setQuery(values) {
  const query = new URLSearchParams(Object.entries(values).filter(([, value]) => value)).toString();
  const url = location.pathname + (query ? `?${query}` : "");
  if (url === location.pathname + location.search) return;
  history.replaceState(null, "", url);
  pageUrl = location.href;
}
// Shows a table with the order in the address, if it has one, or else the one in use
function openTable(table, rows) {
  shownRows[table] = rows;
  tableSearch[table] = "";
  const sort = new URLSearchParams(location.search).get("sort");
  if (["Name", "Release", ...SORT_TABLES[table].columns].flatMap(columnSorts).includes(sort)) tableSort[table] = sort;
  setQuery(sortQuery(table));
  const label = t({ memories: "Search memories", weapons: "Search weapons", cubs: "Search C.U.B.s", resonances: "Search weapon resonances" }[table]);
  return `<div class="tbl"><input class="cx-search tb-search" type="search" placeholder="${label}" aria-label="${label}" data-table-search="${table}">
    <div id="sortTable" data-table="${table}">${sortTable(table)}</div></div>`;
}
function sortTable(table) {
  const sort = tableSort[table], { columns, plain = [], release: releaseColumn, row, noRelease } = SORT_TABLES[table];
  const state = column => { const [first, second] = columnSorts(column); return sort === first ? 1 : sort === second ? 2 : 0; };
  const sortHead = column => {
    const on = state(column), arrow = ["", "▼", "▲"][on];
    const aria = !on ? "none" : (on === 1) === (column === "Name") ? "ascending" : "descending";
    return `<th scope="col" aria-sort="${aria}"${column === "Release" ? ` class="txt rel"` : ""}><button data-sort="${column}">${t(column)}<i>${arrow}</i></button></th>`;
  };
  // Text columns (who uses it, element) leave the phone layout, where the subtitle under the name says the same
  const head = [sortHead("Name"), ...plain.map(label => `<th scope="col" class="txt wide">${t(label)}</th>`), ...columns.map(sortHead), ...(releaseColumn ? [sortHead("Release")] : [])].join("");
  const release = state("Release");
  const bar = noRelease || releaseColumn ? "" : `<div class="sortbar"><span>${t("Sort by")}</span><button class="tool${release ? " on" : ""}" data-sort="Release" aria-pressed="${!!release}" title="${t(["Sort by release order", "Newest first", "Oldest first"][release])}">${t("Release")}<i>${["", "▼", "▲"][release]}</i></button></div>`;
  return `${bar}
    <table class="mtable"><thead><tr>${head}</tr></thead><tbody>${sortedRows(table).map(row).join("")}</tbody></table>`;
}
// Element tabs get the element's icon, and Support the icon of the Support class
const tabIcon = name => ENERGY.includes(name) ? menuIcon("energy-type", name) : name === "Support" ? pic(classIcon("Support")) : "";
const assetTabs = (base, tabs, tab, label) => `<div class="atabs" role="navigation" aria-label="${t(label)}">${tabs.map(name =>
  `<a href="/assets/${base}/${slug(name)}"${name === tab ? ` class="on" aria-current="page"` : ""}>${tabIcon(name) ? `<span class="chip-icon">${tabIcon(name)}</span>` : ""}${t(name)}</a>`).join("")}</div>`;
// Constructs page: newest first. The filters stay while browsing and go in the address (?element=Ice), so a link keeps them
const CONSTRUCT_FILTERS = ["Element", "Class", "Rank", "Effect"];
// What the page calls each group: the data says Element, the game and the Teams menu say Energy
const groupLabel = group => group === "Element" ? "Energy" : group;
const constructFilter = {};
let filtersOpen = false; // the filters are a menu that drops over the constructs, opened by a button
// A click outside the menu, or Escape, closes it. Read while the click goes down: choosing a filter redraws the box it came from
function closeFilters() {
  filtersOpen = false;
  $(".filter-drop .filters")?.classList.remove("open");
  $(".filter-drop [data-toggle-filters]")?.setAttribute("aria-expanded", "false");
}
document.addEventListener("click", e => { if (filtersOpen && !e.target.closest(".filter-drop")) closeFilters(); }, true);
document.addEventListener("keydown", e => {
  if (e.key !== "Escape" || !filtersOpen) return;
  const inside = e.target.closest?.(".filter-drop");
  closeFilters();
  if (inside) $(".filter-drop [data-toggle-filters]")?.focus();
});
addEventListener("pagechange", () => { filtersOpen = false; });
const filterQuery = () => Object.fromEntries(CONSTRUCT_FILTERS.map(group => [group.toLowerCase(), constructFilter[group]]));
function readFilters() {
  const query = new URLSearchParams(location.search);
  for (const group of CONSTRUCT_FILTERS) if (query.has(group.toLowerCase())) constructFilter[group] = query.get(group.toLowerCase());
  setQuery(filterQuery());
}
// Order of the Class filter; a class not listed goes last, alphabetically
const CLASS_ORDER = ["Attacker", "Tank", "Support", "Amplifier", "Breaker", "Overlinker", "Annihilator", "Observer", "Originator", "Vanguard"];
const classOrder = c => { const i = CLASS_ORDER.indexOf(c); return i < 0 ? CLASS_ORDER.length : i; };
const constructValue = (c, group) => CONSTRUCTS[c.name][CONSTRUCT_FILTERS.indexOf(group) + 1];
// Class files that are not named after the class. Only rank S has art: any other rank shows its letter
const CLASS_ART = { Tank: classIcon("Tanque"), Overlinker: `${CHARS}/adelyde-anabasis/Classe - Adelyde Anabasis.png`, Vanguard: classIcon("Vanguard") };
const filterIcon = (group, value) => group === "Element" ? menuIcon("energy-type", value) : group === "Effect" ? menuIcon("effects", value)
  : group === "Class" ? pic(CLASS_ART[value] || classIcon(value))
    : ["S", "A", "B"].includes(value) ? pic(`assets/rank-letters/${value}.png`) : `<b>${esc(value)}</b>`;
function constructFilters() {
  const active = CONSTRUCT_FILTERS.filter(group => constructFilter[group]).length;
  const bar = `<div class="filter-bar"><input class="cx-search" type="search" placeholder="${t("Search constructs")}" aria-label="${t("Search constructs")}" value="${esc(constructSearch)}" data-construct-search><button class="tool filter-toggle" data-toggle-filters aria-expanded="${filtersOpen}">${t("Filters")}${active ? ` (${active})` : ""}</button><button class="tool" data-clear-filters${active ? "" : " data-empty"} aria-disabled="${!active}">${t("Clear filters")}</button></div>`;
  return `<div class="filter-drop">${bar}<div class="filters${filtersOpen ? " open" : ""}">${CONSTRUCT_FILTERS.map(group => {
    const tally = new Map();
    for (const c of constructRoster()) { const v = constructValue(c, group); if (v) tally.set(v, (tally.get(v) || 0) + 1); }
    const found = new Set(tally.keys());
    const values = group === "Element" ? ENERGY.filter(e => found.has(e)) : group === "Rank" ? ["S", "A", "B"].filter(r => found.has(r)) : group === "Class" ? [...found].sort((a, b) => classOrder(a) - classOrder(b) || a.localeCompare(b)) : [...found].sort();
    const chip = (label, value) => {
      const on = (constructFilter[group] || "") === value;
      const style = group === "Element" && value ? ` style="--c:${TILE_COLOR[value] || ""}"` : "";
      const icon = value ? `<span class="chip-icon">${filterIcon(group, value)}</span>` : "";
      const name = group === "Rank" && value ? t("Rank {n}", { n: esc(value) }) : esc(t(label));
      return `<button class="tool chip${on ? " on" : ""}"${style} data-filter="${group}" data-value="${esc(value)}" aria-pressed="${on}"${value ? ` title="${name}" aria-label="${name} ${tally.get(value)}"` : ""}>${icon}${value ? "" : name}${value ? ` <small class="chip-n">${tally.get(value)}</small>` : ""}</button>`;
    };
    return `<div class="filter filter-${group.toLowerCase()}" role="group" aria-label="${t(groupLabel(group))}"><span>${t(groupLabel(group))}</span><div class="filter-bar-tools">${chip("All", "")}${values.map(v => chip(v, v)).join("")}</div></div>`;
  }).join("")}</div></div>`;
}
// A tile per construct: the portrait with its name over it, the class and element icons on the
// top left and the Effect on the top right, all tinted by the element. Newest first
let constructSearch = "";
function constructCards() {
  // A search puts the closest names first (nameCloseness), the newest first within each group
  const term = plain(constructSearch.trim()), close = c => term ? nameCloseness(c.name, term) : 0;
  const list = constructRoster().filter(c => CONSTRUCT_FILTERS.every(group => !constructFilter[group] || constructValue(c, group) === constructFilter[group]) && close(c) >= 0)
    .sort((a, b) => close(a) - close(b) || CONSTRUCTS[b.name][0] - CONSTRUCTS[a.name][0]);
  const count = `<p class="cx-count">${tn(list.length, "{n} construct", "{n} constructs")}</p>`;
  if (!list.length) return `${count}<p class="sub">${t("No constructs match these filters.")}</p>`;
  const badge = (group, value) => value ? `<span class="ct-b" title="${esc(t(value))}"><span class="chip-icon">${filterIcon(group, value)}</span></span>` : "";
  const tile = c => {
    const [, element, type, rank, effect] = CONSTRUCTS[c.name];
    const [who, ...frame] = c.name.split(": ");
    const info = [c.name, [type, element, effect].filter(Boolean).map(v => t(v)).join(" · "), c.builds.length ? tn(c.builds.length, "{n} build") : t("No builds yet")].join("\n");
    return `<a class="ctile" href="${characterHref(c.name)}" style="--c:${TILE_COLOR[element] || "#5a5a62"}" title="${esc(info)}" aria-label="${esc(`${c.name.replace(": ", " ")}, ${t(type)}, ${t(element)}${effect ? `, ${t(effect)}` : ""}, ${t("Rank {n}", { n: rank })}`)}">
      <div class="slot">${c.portrait ? pic(c.portrait, 'alt=""') : ""}</div>
      <span class="ct-top">${badge("Class", type)}${badge("Element", element)}</span><span class="ct-fx">${badge("Effect", effect)}</span>
      <span class="ct-name"><b>${esc(who)}</b>${frame.length ? ` <small>${esc(frame.join(": "))}</small>` : ""}</span></a>`;
  };
  return `${count}<div class="ctiles">${list.map(tile).join("")}</div>`;
}
const constructsView = () => `${constructFilters()}<div id="constructGrid">${constructCards()}</div>`;
$("#main").addEventListener("input", e => {
  if (e.target.matches("[data-table-search]")) {
    const table = e.target.dataset.tableSearch;
    tableSearch[table] = e.target.value;
    $("#sortTable").innerHTML = sortTable(table);
    return;
  }
  if (!e.target.matches("[data-construct-search]")) return;
  constructSearch = e.target.value;
  $("#constructGrid").innerHTML = constructCards();
});
function showFilters(focus) {
  $("#constructs").innerHTML = constructsView();
  setQuery(filterQuery());
  $(focus).focus();
}
const statRow = stats => `<dl class="stats">${Object.entries(stats).map(([label, value]) => `<div><dt>${label}</dt><dd>${statValue(value)}</dd></div>`).join("")}</dl>`;
// Top of a detail page. Coming from a team, it also leads back to that exact build
let buildReturn = "";
// The top of a page below another: where it sits (crumbs), and a way back to the build it was opened from
const pageTrail = items => `<div class="backs">${crumbs(items)}${buildReturn ? `<a class="back-build" href="${esc(buildReturn)}">‹ ${t("Back to build")}</a>` : ""}</div>`;
// Assets › Memories, and the tab when it is not All: the top of a list of Assets
const assetsTrail = (label, href, tab) => crumbs([[t("Assets"), "/assets"], [label, href], ...(tab && tab !== "All" ? [[t(tab)]] : [])]);
// Every build where a card passes the test, for the bottom of a detail page
// The characters that use a piece of equipment, shown by portrait. Those are frame names from CONSTRUCTS
function usedBy(names) {
  const roster = new Map(constructRoster().map(ch => [ch.name, ch]));
  const links = names.filter(name => roster.has(name)).map(name => {
    const [, element, role] = CONSTRUCTS[name];
    return `<a href="${characterHref(name)}">${pic(roster.get(name).portrait)}<span><b>${esc(name)}</b><small>${esc([t(element), t(role)].join(" · "))}</small></span></a>`;
  }).join("");
  return links ? `<section class="used"><h2>${t("Used by")}</h2><div class="used-list">${links}</div></section>` : "";
}
// Every character with a build where a card passes the test
const usedIn = test => usedBy(characters().filter(ch => ch.builds.some(b => test(b.card))).map(ch => ch.name));
// A memory fits a frame when its set bonus names the frame's element, Effect or class. A signature memory only fits its own frame
const MEMORY_BOOST = new Map(Object.values(MEMORY_TABS).flat().map(([name, boost]) => [name, ` ${boost} `]));
function memoryFits(name, frame) {
  if (SIGNATURE_OWNER[name]) return SIGNATURE_OWNER[name] === frame;
  const [, element, role, , effect = ""] = CONSTRUCTS[frame];
  return [element, effect, role].filter(Boolean).some(trait => MEMORY_BOOST.get(name)?.includes(` ${trait} `));
}
// Sets that no element, Effect or class bonus ties to a frame (Dodge Boost, Signature Move Boost...) list who wears them in a build
function usedMemory(name) {
  const frames = Object.keys(CONSTRUCTS).filter(frame => memoryFits(name, frame));
  return frames.length ? usedBy(frames) : usedIn(c => c.wh === name || (c.memories || []).some(piece => piece === name || iconName(piece) === name));
}
function memoryPage([name, boost, ext]) {
  const { tab } = MEM_INDEX.get(name);
  const effects = MEMORY_EFFECTS[name].map((text, i) => `<h2>${t("{n} pcs", { n: (i + 1) * 2 })}</h2>${describe(t(text), hasMarks(text) ? "" : "plain")}`).join("");
  return `${pageTrail([[t("Assets"), "/assets"], [t("Memories"), "/assets/memories"], [t(tab), `/assets/memories/${slug(tab)}`], [name]])}<h1>${esc(name)}</h1><p class="sub">${esc(boost)}</p>${betaItem("memory", name)}
    <div class="detail${memArts(name).length ? " solo" : ""}">${memArts(name).length ? "" : `<div class="mem">${memoryArt(name, ext)}</div>`}
      <div class="fx">${statRow(memoryStats(name))}<p class="note">${t("HP and CRIT are on slots 1, 2 and 3. ATK and DEF are on slots 4, 5 and 6.")}</p>${effects}</div></div>
    ${memArts(name).length ? `<section class="mem-arts"><h2>${t("Art")}</h2><div class="mem-arts-list">${memArts(name).map((src, i) => `<div class="mem-art-col"><p class="mem-art-head">${["1 / 4", "2 / 5", "3 / 6"][i]}</p>${ext ? `<div class="mt-art">${thumb(memSet(name)[i], starsOf(name))}</div>` : ""}${pic(src, `alt="${esc(t("{name} art", { name }))}"`)}</div>`).join("")}</div></section>` : ""}
    ${usedMemory(name)}`;
}
// The Harmonization levels of a signature weapon, from WEAPON_HARMONY in assets-data.js. Level 2 unlocks the Harmony skill, shown inside it
function weaponHarmony(weapon) {
  const harmony = WEAPON_HARMONY[weapon];
  if (!harmony) return "";
  const [skill, effect, icon, levels] = harmony;
  const skillHtml = `<div class="cub-skill">${thumb(`${CHARS}/${icon}`)}<div><h2>${esc(skill)}</h2>${describe(t(effect), "plain")}</div></div>`;
  const rows = levels.map(([name, text], i) => `<li><span class="wh-lv">${i + 1}</span><div><h3>${esc(name)}</h3><p>${esc(t(text))}</p>${i === 1 ? skillHtml : ""}</div></li>`);
  return `<h2 class="wh-head">${t("Harmonization")}</h2><ol class="wh-levels">${rows.join("")}</ol>`;
}
function weaponPage([owner, name, type, file, effect, rank]) {
  const [ATK, CRIT] = WEAPON_STATS[name];
  const listedOwner = owner || FIVE_STAR_WEAPON_OWNERS[name];
  const subtitle = listedOwner
    ? [type, listedOwner].filter(Boolean).join(" · ")
    : [type, t("{n}-star weapon", { n: rank || weaponRank(name, file) })].filter(Boolean).join(" · ");
  // A weapon belongs to one frame, except the types listed in WEAPON_USERS that are shared by several
  const users = listedOwner ? [listedOwner] : WEAPON_USERS[type] || [];
  return `${pageTrail([[t("Assets"), "/assets"], [t("Weapons"), "/assets/weapons"], [name]])}<h1>${esc(name)}</h1><p class="sub">${esc(subtitle)}</p>${betaItem("weapon", name)}
    <div class="detail wpn-detail">${weaponThumb(file, name, rank)}<div class="fx">${statRow({ ATK, CRIT })}${effect ? `<h2 class="wtype-head">${typeIcon(type)}${WEAPON_SKILL_NAMES[name] ? esc(WEAPON_SKILL_NAMES[name]) : t("Effect")}</h2>${describe(t(effect), hasMarks(effect) ? "" : "plain")}` : ""}${weaponHarmony(name)}</div></div>
    ${usedBy(users)}${weaponKin(name, type)}`;
}
// The other weapons of the same type, as icons with their stars: the highest rank first, then the site's order
function weaponKin(name, type) {
  if (!type) return "";
  const kin = WEAPONS.filter(w => w[2] === type && w[1] !== name && w[3])
    .map((w, i) => [w, i]).sort(([a, i], [b, j]) => weaponRank(b[1], b[3], b[5]) - weaponRank(a[1], a[3], a[5]) || i - j).map(([w]) => w);
  if (!kin.length) return "";
  const links = kin.map(([, other, , file, , rank]) => `<a class="mt-art wpn-art" href="${weaponHref(other)}"${tipAttr(other)} aria-label="${esc(other)}">${weaponThumb(file, other, rank)}</a>`).join("");
  return `<section class="used"><h2>${t("Other {type} weapons", { type })}</h2><div class="wpn-kin">${links}</div></section>`;
}
const resonanceRow = ([name, effect]) => `<tr>
    <td><div class="mt-name"><div class="mt-art wpn-art">${thumb(WEAPON_RES(name))}</div>
      <div><a href="${resonanceHref(name)}">${esc(name)}</a><small>${esc(t(effect))}</small></div></div></td></tr>`;
function resonancePage([name, effect]) {
  return `${pageTrail([[t("Assets"), "/assets"], [t("Weapon Resonance"), "/assets/resonances"], [name]])}<h1>${esc(name)}</h1><p class="sub">${t("Weapon Resonance")}</p>
    <div class="detail wpn-detail">${thumb(WEAPON_RES(name))}<div class="fx"><h2>${t("Effect")}</h2>${describe(t(effect), "resonance")}</div></div>
    ${usedIn(c => (c.matrix || []).includes(WEAPON_RES(name)))}`;
}
// /assets/classes: each class with its icon, what it does (CLASS_INFO) and its frames, newest first. A class link is
// /assets/classes#tank, and the page scrolls to that class once drawn
const classHref = name => `/assets/classes#${slug(name)}`;
function classesPage() {
  const roster = constructRoster();
  // The mechanic is a frame's Class skill text, from skills-data.js, which loads with the page
  if (skillsState !== "ready") loadSkills();
  const mechanic = (frame, name) => {
    const skill = skillsState === "ready" && CHARACTER_SKILLS[frame]?.find(s => s[0] === "Class");
    if (!skill) return skillsState === "failed" || skillsState === "ready" ? "" : `<p class="empty">${t("Loading skills...")}</p>`;
    const text = t(skill[2]), kind = hasMarks(skill[2]) ? "" : "plain";
    if (name !== "Observer") return `<div class="cls-mech"><h3>${t("Mechanic")}</h3>${describe(text, kind)}</div>`;
    // Observer: one block per role, with that role's class icon(s). Lines that name no role follow the role above them
    const icons = list => `<span class="cls-roles">${list.map(r => `<span class="chip-icon" title="${esc(t(r))}">${filterIcon("Class", r)}</span>`).join("")}</span>`;
    const roles = line => {
      const plain = unmark(line);
      if (/^When there['’]s only one [\w/ ]+ on the team/.test(plain)) return ["Support", "Amplifier", "Overlinker"].filter(r => plain.includes(r));
      const m = plain.match(/^When \w+ is (Tank|Breaker|Amplifier|Dark Overlinker)\b/);
      return m ? [m[1] === "Dark Overlinker" ? "Overlinker" : m[1]] : null;
    };
    const lines = String(text).split("\n").map(l => l.trim().replace(/^[-•]\s*/, "")).filter(Boolean);
    const groups = [];
    for (const line of lines) { const r = roles(line); if (r || !groups.length) groups.push({ roles: r, lines: [line] }); else groups.at(-1).lines.push(line); }
    const body = groups.map(g => `<div class="cls-role">${g.roles ? icons(g.roles) : ""}${describe(g.lines.join("\n"), kind)}</div>`).join("");
    return `<div class="cls-mech"><h3>${t("Mechanic")}</h3>${body}</div>`;
  };
  const sections = Object.entries(CLASS_INFO).sort(([a], [b]) => classOrder(a) - classOrder(b)).map(([name, { text, mechanic: frame }]) => {
    const frames = roster.filter(c => CONSTRUCTS[c.name][2] === name).sort((a, b) => CONSTRUCTS[b.name][0] - CONSTRUCTS[a.name][0]);
    const links = frames.map(c => `<a class="slot" href="${characterHref(c.name)}"${tipAttr(c.name)} aria-label="${esc(c.name)}">${pic(c.portrait, 'alt=""')}</a>`).join("");
    return `<section class="cls" id="${slug(name)}"><div class="cls-head"><span class="chip-icon">${filterIcon("Class", name)}</span><div><h2>${esc(t(name))}</h2>
      ${text ? `<p>${esc(t(text))}</p>` : ""}</div></div>${mechanic(frame, name)}
      ${links ? `<small>${tn(frames.length, "{n} construct")}</small><div class="cls-frames">${links}</div>` : ""}</section>`;
  }).join("");
  return `${assetsTrail(t("Classes"), "/assets/classes")}<h1>${t("Classes")}</h1><p class="sub">${t("Each class sets a character's role in the team: what it does, the passive its Class Skill gives, and the constructs of that class.")}</p><div class="cls-list">${sections}</div>`;
}
const cubRow = cub => `<tr>
    <td><div class="mt-name"><div class="mt-art cub-art">${thumb(cub.art, cub.rank === "A" ? starOverlay(5) : STARS)}</div>
      <div><a href="${cubHref(cub.name)}">${esc(cub.name)}</a><small><span class="desk">${t("Rank {n}", { n: cub.rank })}</span><span class="mob">${cub.owner ? ownerLink(cub.owner) : t("Rank {n}", { n: cub.rank })} · ${esc(t(cub.element))}</span></small></div></div></td>
    <td class="txt wide">${cub.owner ? ownerLink(cub.owner) : "—"}</td><td class="txt wide">${esc(t(cub.element))}</td>${CUB_PATCH[cub.name] ? `<td class="txt rel" data-label="${t("Release")}">${esc(CUB_PATCH[cub.name])}</td>` : patchCell(cub.owner)}</tr>`;
// The Active skill with a picker for the element it is cast in: one block per element, only the chosen one shown
function activeSkill(cub, folder, name, effect) {
  const ext = cub.skills[0]?.match(/\.(\w+)$/)?.[1] || "png", chosen = CUB_ELEMENTS.includes(cub.element) ? cub.element : CUB_ELEMENTS[0];
  const tab = element => `<button type="button" class="el-tab${element === chosen ? " on" : ""}" data-cub-element="${element}" aria-pressed="${element === chosen}" aria-label="${element}">${thumb(`${cub.art.split("/").slice(0, -1).join("/")}/CUB - Active ${element}.${ext}`)}</button>`;
  return `<div class="cub-active"><div class="el-tabs" role="group" aria-label="${t("Energy of the carrier")}">${CUB_ELEMENTS.map(tab).join("")}</div>${CUB_ELEMENTS.map(element =>
    `<div class="cub-skill" data-element="${element}"${element === chosen ? "" : " hidden"}>${thumb(`${cub.art.split("/").slice(0, -1).join("/")}/CUB - Active ${element}.${ext}`)}<div><h2>${esc(swapElement(name, element))}</h2>${describe(swapElement(t(effect), element))}</div></div>`).join("")}</div>`;
}
function cubPage(cub) {
  const folder = cub.art.split("/").at(-2), skills = CUB_SKILLS[folder] || [];
  // Some builds show their CUB skills in another order, so each icon is found by its file number
  const icon = i => cub.skills.find(src => src.includes(`${folder}/CUB - Skill ${i + 1}.`));
  return `${pageTrail([[t("Assets"), "/assets"], ["C.U.B.s", "/assets/cubs"], [cub.name]])}<h1>${esc(cub.name)}</h1><p class="sub">${cub.owner ? ownerLink(cub.owner) : t("Rank {n} C.U.B.", { n: cub.rank })} · ${esc(cub.element)}</p>${betaItem("cub", cub.name)}
    <div class="detail wpn-detail">${thumb(cub.art)}<div class="fx">${skills.map(([name, effect], i) => i === 0 && CUB_ACTIVE.includes(folder) ? activeSkill(cub, folder, name, effect) :
      `<div class="cub-skill">${icon(i) ? thumb(icon(i)) : ""}<div><h2>${esc(name)}</h2>${describe(t(effect))}</div></div>`).join("") || `<p>${t("No skill text yet.")}</p>`}</div></div>
    ${cub.owner ? usedBy([cub.owner]) : usedIn(c => c.construct === cub.art)}`;
}
// skills-data.js is long, so it only loads when a skill page opens
let skillsState = "";
function loadSkills() {
  if (skillsState) return;
  skillsState = "loading";
  const script = document.createElement("script");
  script.src = "data/skills-data.js";
  // The Portuguese texts are one more script, only for a Portuguese visit; if it fails the skills stay in English
  const pt = LANG === "pt" ? loadScript("data/pt/skills.js").catch(() => {}) : null;
  script.onload = () => Promise.resolve(pt).then(() => { skillsState = "ready"; route(); toClass(); });
  script.onerror = () => { skillsState = "failed"; route(); };
  document.head.append(script);
}
// Each skill's icon is named after its type, in the character's skills folder. A frame has several Leap or Uniframe
// skills, so those are named after the skill, and the three Enhanced Uniframe skills share one icon across every Uniframe
const UNIFRAME_SHARED = new Set(["Enhanced Speed Attack", "Enhanced Team", "Enhanced Finishing Move"]);
const skillIcon = (name, type, skill) => UNIFRAME_SHARED.has(skill) ? `assets/icons/uniframe/${skill}.png`
  : `${CHARS}/${charId(name)}/skills/${type === "Leap Skill" || type === "Uniframe Skill" ? skill : type}.png`;
// The skills of a character with their icons and texts, for the Skills page and for the character page
function skillList(ch) {
  if (skillsState !== "ready") {
    loadSkills();
    return `<p class="empty">${t(skillsState === "failed" ? "Could not load the skills. Reload the page to try again." : "Loading skills...")}</p>`;
  }
  const skills = CHARACTER_SKILLS[ch.name];
  if (!skills) return `<p class="empty">${t("No skill text for this character yet.")}</p>`;
  return `<div class="skills">${skills.map(([type, name, effect]) =>
    `<section class="fx">${thumb(skillIcon(ch.name, type, name))}<div><p class="kind">${esc(type)}</p><h2>${esc(name)}</h2><p>${esc(unmark(t(effect)))}</p></div></section>`).join("")}</div>`;
}
const skillPage = ch => `${pageTrail([[t("Constructs"), "/constructs"], [ch.name, characterHref(ch.name)], [t("Skills")]])}<h1>${esc(ch.name)}</h1><p class="sub"><a href="${characterHref(ch.name)}">${t("Construct page")}</a></p>${skillList(ch)}`;
function assetsPage(key, pick = "all") {
  const notFound = `${lostPage()}`;
  // /assets: every list of game data, the same links as on the home
  if (!key) return `<h1>${t("Assets")}</h1><p class="sub">${t("Constructs, memories, weapons, weapon resonances and C.U.B.s, with what each one does.")}</p>
    <div class="home-links data">${dataLinks().map(homeLink).join("")}</div>`;
  if (key === "memory") {
    const set = Object.values(MEMORY_TABS).flat().find(([name]) => linkId(name) === pick);
    return set ? memoryPage(set) : notFound;
  }
  if (key === "weapon") {
    const weapon = WEAPONS.find(w => linkId(w[1]) === pick);
    return weapon ? weaponPage(weapon) : notFound;
  }
  if (key === "resonance") {
    const resonance = Object.entries(RESONANCE_EFFECTS).find(([name]) => linkId(name) === pick);
    return resonance ? resonancePage(resonance) : notFound;
  }
  if (key === "cub") {
    const cub = cubList().find(c => linkId(c.name) === pick);
    return cub ? cubPage(cub) : notFound;
  }
  if (key === "skill") {
    const ch = constructRoster().find(c => charId(c.name) === pick);
    return ch ? skillPage(ch) : notFound;
  }
  if (key === "classes") return classesPage();
  if (key === "resonances") return `${assetsTrail(t("Weapon Resonance"), "/assets/resonances")}<h1>${t("Weapon Resonance")}</h1>${openTable("resonances", Object.entries(RESONANCE_EFFECTS))}`;
  if (key === "cubs") {
    const tabs = ["All", ...ENERGY], tab = tabs.find(t => slug(t) === pick);
    if (!tab) return notFound;
    shownRows.cubs = tab === "All" ? cubList() : cubList().filter(c => c.element === tab);
    return `${assetsTrail("C.U.B.s", "/assets/cubs", tab)}<h1>C.U.B.s</h1>
    <div class="assets">${assetTabs("cubs", tabs, tab, "C.U.B. Energy")}
      ${openTable("cubs", shownRows.cubs)}</div>`;
  }
  if (key === "weapons") {
    const tabs = ["All", ...ENERGY], tab = tabs.find(t => slug(t) === pick);
    if (!tab) return notFound;
    tableStars.weapons = starsFromQuery("weapons");
    return `${assetsTrail(t("Weapons"), "/assets/weapons", tab)}<h1>${t("Weapons")}</h1>
    <div class="assets">${assetTabs("weapons", tabs, tab, "Weapon Energy")}
      <div>${starBar("weapons")}${openTable("weapons", weaponRows(tab))}</div></div>`;
  }
  if (key !== "memories") return notFound;
  const tabs = ["All", ...Object.keys(MEMORY_TABS)], tab = tabs.find(t => slug(t) === pick);
  if (!tab) return notFound;
  tableStars.memories = starsFromQuery("memories");
  shownRows.memories = memoryRows(tab);
  return `${assetsTrail(t("Memories"), "/assets/memories", tab)}<h1>${t("Memories")}</h1>
    <div class="assets">${assetTabs("memories", tabs, tab, "Memory type")}
      <div>${starBar("memories")}${openTable("memories", shownRows.memories)}</div></div>`;
}

/* ---------- character pages ---------- */
function charactersPage() {
  readFilters();
  return `<h1>${t("Constructs")}</h1><p class="sub">${t("Every playable construct")}</p><div id="constructs">${constructsView()}</div>`;
}
// Credits page. No art = the first letter of the name in a circle; art goes in assets/credits
const CREDITS = [
  { name: "sidewayz.", text: "An extremely skilled graphic designer; this site wouldn't be possible without him. Co-designed the layout and look with me, remastered game icons in higher resolution (skills, classes, energies), co-made the Tickets Income spreadsheet behind the Planner, and helps with the site overall.", art: "assets/credits/sidewayz.png", youtube: "https://youtube.com/@sidewayzs" },
  { name: "blacknovatech", text: "Creator of Huaxu, the foundation this site is built on. Game art and icons, skill text colors, Leap skills, weapon, memory and C.U.B. effects, and War Zone records. Huaxu also inspired some of the site's designs.", href: "https://huaxu.app/na/wiki", art: "assets/credits/blacknovatech.png", support: "https://ko-fi.com/blacknova" },
  { name: "GRAY RAVENS wiki", text: "Skill texts, weapon and memory stats, resonances, game mode rules and Leap dates.", href: "https://grayravens.com/wiki", art: "assets/credits/grayravens.png" },
  { name: "Weisstersire", text: "CN Beta translation doc, the source of every CN beta preview on the site.", href: "https://x.com/Weisstersire2", art: "assets/credits/weisstersire.png" }
];
const KOFI = "https://ko-fi.com/ofcrazy";
const DISCORD_INVITE = "https://discord.gg/cMmqgRaKGq";
// youtube and support (Ko-fi) are icon buttons at the right end of the name line
const creditButton = (href, label, art) => `<a class="tool contact-kofi icon-only credit-kofi" href="${esc(href)}" target="_blank" rel="noopener noreferrer" aria-label="${t(label)}" title="${t(label)}">${pic(art)}</a>`;
const creditRow = ({ name, text, href, art, support, youtube }) => `<li><span class="credit-art">${art ? pic(art) : esc(name[0].toUpperCase())}</span>
  <span class="credit-body"><span class="credit-name">${href ? `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(name)}</a>` : `<strong>${esc(name)}</strong>`}${youtube ? creditButton(youtube, "YouTube channel", "assets/credits/youtube.png") : ""}${support ? creditButton(support, "Support on Ko-fi", "assets/credits/kofi.png") : ""}</span>
  <span class="credit-desc">${esc(t(text))}</span></span></li>`;
const MADE_WITH = [
  { name: "Claude", info: "AI coding assistant. It wrote code around the designs and organised existing data from the sources above, like skills, stats and the patch history. The layout, the look and the art direction were made by hand.", art: "assets/credits/made-with/claude.png" },
  { name: "VSC", info: "Visual Studio Code, the editor where the site is written.", art: "assets/credits/made-with/vscode.png" },
  { name: "Cloudflare", info: "Hosts the site and runs the Team Builder's submissions and short links.", art: "assets/credits/made-with/cloudflare.png" },
  { name: "Node.js", info: "Runs the development tools: checks, image optimisation and data updates.", art: "assets/credits/made-with/nodejs.png" }
];
const creditsPage = () => `<div class="credits-page"><h1>${t("Credits")}</h1><p class="sub">${t("Questions, suggestions and corrections are welcome. Data and art sources are credited below.")}</p>
  <div class="contact">
    <section class="contact-card">
      <p class="contact-label">Discord</p>
      <div class="contact-name"><span class="credit-art big">${pic("assets/credits/crazy117.png")}</span><strong>crazy117</strong><button class="tool" data-copy="crazy117">${t("Copy")}</button></div>
      <p class="contact-label contact-gap">Email</p>
      <div class="contact-name"><strong class="contact-mail"><a href="mailto:info@dominiko.app">info@dominiko.app</a></strong><button class="tool" data-copy="info@dominiko.app">${t("Copy")}</button></div>
      <div class="contact-links">
        <a class="tool contact-kofi icon-only" href="${KOFI}" target="_blank" rel="noopener noreferrer" aria-label="${t("Support me on Ko-fi")}" title="${t("Support me on Ko-fi")}">${pic("assets/credits/kofi.png")}</a>
      </div>
    </section>
    <section class="contact-card">
      <p class="contact-label">${t("Credits")}</p>
      <ul>${CREDITS.map(creditRow).join("")}</ul>
    </section>
  </div>
  <section class="made-with">
    <p class="contact-label">${t("Made with:")}</p>
    <ul>${MADE_WITH.map(({ name, info, art }) => `<li${tipAttr(name, t(info))}>${pic(art, `alt="${esc(name)}"`)}<span>${esc(name)}</span></li>`).join("")}</ul>
  </section></div>`;
// The footer of every page (route()): logo, links and the notice. Privacy lives only here, not in the side menu
const siteFooter = () => {
  const out = (href, label) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  return `<footer class="site-foot">
  <div class="foot-row"><a class="foot-logo" href="/">${pic("assets/logo.webp")}<span>Dominik</span></a>
    <div class="foot-links">${out(DISCORD_INVITE, "Discord")}${out(KOFI, "Ko-fi")}<a href="/credits">${t("Credits")}</a><a href="mailto:info@dominiko.app">${t("Contact")}</a><a href="/privacy">${t("Privacy")}</a></div></div>
  <p class="legal">© ${new Date().getFullYear()} Dominik. ${t("Dominik is an independent, unofficial project and is not affiliated with Kuro Games. Punishing: Gray Raven and its characters and art belong to their respective owners.")}</p></footer>`;
};

/* ---------- News: posts written in Markdown (data/updates-data.js), which only loads when the page opens ---------- */
let updatesState = "";
function loadUpdates() {
  if (updatesState) return;
  updatesState = "loading";
  // In Portuguese the translated posts come along; if they fail, the posts still show in English
  const pt = LANG === "pt" ? loadScript("data/pt/updates.js").catch(() => {}) : null;
  Promise.all([loadScript("data/updates-data.js"), pt]).then(() => { updatesState = "ready"; }, () => { updatesState = "failed"; }).then(() => route());
}
// The text is escaped first, so a post can never add HTML. Only https links and links inside the site are kept
const mdInline = s => esc(s)
  .replace(/`([^`]+)`/g, "<code>$1</code>")
  .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
  .replace(/\*([^*]+)\*/g, "<i>$1</i>")
  .replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+|\/(?!\/)[^\s)]*)\)/g, (_, text, url) =>
    `<a href="${url}"${url[0] === "/" ? "" : ' target="_blank" rel="noopener noreferrer"'}>${text}</a>`);
// Blocks: ### subtitles, "- " lists (two spaces of indent make a sub-item), --- and paragraphs
function mdBlocks(src) {
  let html = "", para = [], ul = false, sub = false, li = false;
  const closeList = () => { html += (sub ? "</ul>" : "") + (li ? "</li>" : "") + (ul ? "</ul>" : ""); ul = sub = li = false; };
  const flush = () => { if (para.length) html += `<p>${mdInline(para.join(" "))}</p>`; para = []; };
  for (const line of src.split("\n")) {
    const item = line.match(/^( *)- (.*)$/);
    if (item) {
      flush();
      if (item[1].length >= 2 && li) {
        if (!sub) { html += "<ul>"; sub = true; }
        html += `<li>${mdInline(item[2])}</li>`;
      } else {
        html += (sub ? "</ul>" : "") + (li ? "</li>" : "") + (ul ? "" : "<ul>");
        sub = false; ul = li = true;
        html += `<li>${mdInline(item[2])}`;
      }
      continue;
    }
    flush();
    closeList();
    if (/^### /.test(line)) html += `<h4>${mdInline(line.slice(4))}</h4>`;
    else if (/^---+\s*$/.test(line)) html += "<hr>";
    else if (line.trim()) para.push(line.trim());
  }
  flush();
  closeList();
  return html;
}
// Each "## Title" becomes a section the reader can collapse. They all start closed
function mdPost(body) {
  const [intro, ...sections] = body.split(/^## /m);
  return mdBlocks(intro) + sections.map(section => {
    const [title, ...rest] = section.split("\n");
    return `<details class="upd-sec"><summary>${mdInline(title)}</summary><div class="upd-sec-body">${mdBlocks(rest.join("\n"))}</div></details>`;
  }).join("");
}
const updateDate = date => new Date(`${date}T00:00:00Z`).toLocaleDateString(loc("en-US"), { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
function updatesPage() {
  const head = `<h1>${t("News")}</h1><p class="sub">${t("Changes made to the site.")}</p>`;
  loadUpdates();
  if (updatesState !== "ready") return `${head}<p class="empty">${t(updatesState === "failed" ? "Could not load the news. Reload the page to try again." : "Loading...")}</p>`;
  const target = decodeURIComponent(location.hash.slice(1));
  return `${head}<div class="upd-list">${UPDATES.map((post, i) => `<article class="upd" id="${esc(post.id)}">
    <details class="upd-post"${i === 0 || post.id === target ? " open" : ""}>
      <summary>
        <div class="upd-meta"><span class="upd-type">${esc(t(post.type))}</span><time datetime="${esc(post.date)}">${updateDate(post.date)}</time><span class="upd-toggle"><span class="upd-more">${t("Expand")}</span><span class="upd-less">${t("Collapse")}</span></span></div>
        <h2>${esc(t(post.title))}</h2>
        <p class="upd-sum">${esc(t(post.summary))}</p>
      </summary>
      <div class="upd-body">${mdPost(t(post.body))}</div>
    </details>
  </article>`).join("")}</div>`;
}

/* ---------- Update Notes: two tabs, the full update notes of each patch (/update-notes: data/patch-history.js draws it, the notes
   are in data/notes/) and a summary of each (/update-notes/summary, the old Roadmap: data/roadmap-data.js draws it) ---------- */
let roadmapState = "", patchHistoryState = "";
// One load of roadmap-data.js, shared by both tabs (a second run of the file would redeclare its constants)
let roadmapScript = null;
// In Portuguese the translated notes come along; if they fail, the notes still show in English
const loadRoadmapScript = () => roadmapScript ||= Promise.all([loadScript("data/roadmap-data.js"), loadScript("data/coatings-data.js").catch(() => {}),
  LANG === "pt" ? loadScript("data/pt/roadmap.js").catch(() => {}) : null]);
function loadRoadmap() {
  if (roadmapState) return;
  roadmapState = "loading";
  loadRoadmapScript().then(() => { roadmapState = "ready"; }, () => { roadmapState = "failed"; roadmapScript = null; }).then(() => route());
}
function loadPatchHistory() {
  if (patchHistoryState) return;
  patchHistoryState = "loading";
  Promise.all(["data/roadmap-data.js", "data/patch-notes-index.js", "data/patch-history.js"].map(src => src.includes("roadmap") ? loadRoadmapScript() : loadScript(src)))
    .then(() => { patchHistoryState = roadmapState = "ready"; }, () => { patchHistoryState = "failed"; }).then(() => route());
}
// The two tabs keep the server: on CN (#cn, or #cn-<date> of an open patch) the other tab opens on CN too
const PATCH_VIEWS = [["", "Full notes"], ["summary", "Summary"]];
const patchCnHash = () => location.hash.startsWith("#cn") ? "#cn" : "";
const patchViews = view => `<div class="ph-views" role="navigation" aria-label="${t("Update Notes")}">${PATCH_VIEWS.map(([key, name]) =>
  `<a href="/update-notes${key ? `/${key}` : ""}${patchCnHash()}" data-patch-view${key === view ? ` class="on" aria-current="page"` : ""}>${t(name)}</a>`).join("")}</div>`;
// The server tabs change the hash without redrawing the page: the link takes it when clicked (capture runs before the router)
document.addEventListener("click", e => {
  const link = e.target.closest?.("[data-patch-view]");
  if (link) link.hash = patchCnHash();
}, true);
function patchHistoryPage(view) {
  const summary = view === "summary";
  const head = `<h1>${t("Update Notes")}</h1><p class="sub">${summary
    ? t("Every patch of the Global and China servers in short: new characters, Leaps and the changes to game systems and modes.")
    : t("The full update notes of every patch of the Global and China servers.")}</p>${patchViews(summary ? "summary" : "")}`;
  if (summary) loadRoadmap(); else loadPatchHistory();
  const state = summary ? roadmapState : patchHistoryState;
  // Both tabs sit in the same centred column
  const page = body => `<div class="ph-page">${head}${body}</div>`;
  if (state !== "ready") return page(`<p class="empty">${t(state === "failed" ? "Could not load this page. Reload the page to try again." : "Loading...")}</p>`);
  if (summary) {
    roadmapServer = patchCnHash() ? "cn" : "global";
    return page(roadmapView());
  }
  patchServer = patchCnHash() ? "cn" : "global";
  return page(patchView());
}

/* ---------- BC calculator: the BC Planner tab of the spreadsheet, with patch income from calculator-data.js ---------- */
const CALC_SHEET = "https://docs.google.com/spreadsheets/d/1h1fmMIC0zn_XPgAP8iVCEoNGgFV_DQ2-S44JNqErXFw/edit";
const CALC_ART = "assets/calculator";
const RC_ART = `${CALC_ART}/rainbow-card.png`;
const ODDS_METHOD = "https://wiki.warframe.com/w/User_blog:FINNER/Warframe_Expected_%26_Nearly_Guaranteed_Numbers_-_An_Explanation";
// "color" is the tint of the number in the final balance and the export; keep it equal to the data-left rules in style.css
const CURRENCIES = [
  { key: "bc", name: "Black Cards", art: `${CALC_ART}/black-card.png`, color: "#fbbc04" },
  { key: "limited", name: "Limited Tickets", art: `${CALC_ART}/limited-ticket.png`, color: "#ff9900" },
  { key: "weapon", name: "Weapon Tickets", art: `${CALC_ART}/weapon-ticket.png`, color: "#ea4335" },
  { key: "cub", name: "C.U.B. Tickets", art: `${CALC_ART}/cub-ticket.png`, color: "#00deca" },
  { key: "construct", name: "Construct Tickets", art: `${CALC_ART}/construct-ticket.png`, color: "#4285f4" },
  { key: "basicWeapon", name: "Basic Weapon Tickets", tip: "Basic Weapon R&D Tickets", art: `${CALC_ART}/basic-weapon-ticket.png`, color: "#4285f4" },
  { key: "voucher", name: "Vouchers", art: `${CALC_ART}/voucher.png`, color: "#fcf7cc" },
  { key: "shard", name: "Shards", tip: "6★ Weapon Resonance Shards", art: `${CALC_ART}/shard.png`, color: "#eb5b07" }
];
// Tooltip name: "tip" when the short name is not enough
const coinTip = c => t(c.tip || c.name);
// Tactical Assessment pays by level, from the in-game manual. "repeat" pays again at every level from "from" to "to".
// Basic Intel is free and the spreadsheet already counts all of it in each patch: basicIntel() keeps only the part still to come
const intelLevels = (gains, ...levels) => levels.map(level => [level, gains]);
const INTEL = {
  basic: { levels: intelLevels({ voucher: 280 }, 8, 19, 28, 39, 48), repeat: { from: 51, to: 70, gains: { voucher: 80 } } },
  encrypted: { levels: [...intelLevels({ voucher: 550 }, 4, 8, 14, 18, 24, 28, 34, 38, 44, 48), ...intelLevels({ cub: 500 }, 10, 20, 30, 40, 50)],
    repeat: { from: 51, to: 80, gains: { voucher: 150 } } },
  topSecret: { levels: [...intelLevels({ voucher: 1780 }, 5, 15, 25, 34, 44), [10, { limited: 1000 }], ...intelLevels({ limited: 500 }, 20, 30, 50)],
    repeat: { from: 51, to: 80, gains: { voucher: 320 } } }
};
const INTEL_TOP = 80;
// What a tier pays for the levels after "above"
function intelGains(tier, above = 0) {
  const { levels, repeat } = INTEL[tier], out = {};
  const add = gains => { for (const c in gains) out[c] = (out[c] || 0) + gains[c]; };
  for (const [level, gains] of levels) if (level > above) add(gains);
  for (let level = Math.max(repeat.from, above + 1); level <= repeat.to; level++) add(repeat.gains);
  return out;
}
// What each pass pays when bought ("upfront") and then once a day for "days" days, in the currencies above.
// The two paid tiers of Tactical Assessment ("intel") pay by level instead, all of it once the levels are done.
// Rewards the calculator doesn't track, like Serum, are left out. Monthly bundles from huaxu.app/na/shops/rc/2
const CALC_PASSES = [
  { key: "bcPass", name: "Monthly Pass A", rc: 30, max: 2, art: `${CALC_ART}/bc-pass.png`, upfront: { bc: 300 }, daily: { bc: 100 }, days: 30 },
  { key: "passC", name: "Monthly Pass C", rc: 28, max: 2, art: `${CALC_ART}/monthly-pass-c.png`, upfront: { bc: 300 }, daily: { bc: 90 }, days: 30 },
  { key: "weaponPass", name: "Weapon Resonance Monthly Pass Bundle", short: "Weapon Resonance Bundle", rc: 98, max: 1, art: `${CALC_ART}/weapon-pass.png`, upfront: { bc: 980, shard: 30 }, daily: { weapon: 50, shard: 4 }, days: 30 },
  { key: "serumPass", name: "Advanced Character Serum Monthly Pass Bundle", short: "Serum Monthly Pass Bundle", rc: 30, max: 1, art: `${CALC_ART}/serum-pass.png`, upfront: { bc: 300 } },
  { key: "encrypted", name: "Encrypted Pass", rc: 30, max: 1, art: `${CALC_ART}/encrypted-pass.png`, intel: "encrypted" },
  { key: "topSecret", name: "Top-Secret Pass", rc: 68, max: 1, art: `${CALC_ART}/top-secret-pass.png`, intel: "topSecret" }
];
for (const pass of CALC_PASSES) if (pass.intel) pass.upfront = intelGains(pass.intel);
const DAILY_PASSES = CALC_PASSES.filter(pass => pass.daily);
const INTEL_PASSES = CALC_PASSES.filter(pass => pass.intel);
// "15,000 [BC]/[ticket] each": the cost of a copy and the currencies that pay it, as icons. A frame is paid in Construct Tickets when its rank is A
const frameTicket = patch => patch.rank === "A" ? "construct" : "limited";
const eachCost = (n, ticket) => t("{n} each", { n: `${amount(n)} <span class="calc-cost-icons">${coinIcon("bc")}/${coinIcon(ticket)}</span>` });
const CALC_SPENDING = [
  // A collab has one frame banner, so it shows a single "Frame copies" row
  { key: "themed", name: "Themed Construct", note: patch => patch.collab ? t(patch.rank === "S" ? "{first} BC the first, {n} BC each after. The first 2 pulled bring a bonus copy each"
    : "{first} BC the first, {n} BC each after", { first: amount(COLLAB_COST.firstFrame), n: amount(COLLAB_COST[patch.rank]) }) : eachCost(frameCost(patch.rank, "Themed Construct"), frameTicket(patch)) },
  { key: "arrival", name: "Arrival Construct", note: patch => eachCost(frameCost(patch.rank, "Arrival Construct"), frameTicket(patch)) },
  { key: "weapons", name: "Weapon Target", note: patch => patch.collab ? t("{first} BC the first, {n} BC each after", { first: amount(COLLAB_COST.firstWeapon), n: amount(COST.weapon) }) : eachCost(COST.weapon, "weapon") },
  { key: "cubs", name: "CUB Target", note: () => eachCost(COST.cub, "cub") },
  { key: "member", name: "Member Target", note: () => eachCost(COST.S, "construct") },
  { key: "uniframes", name: "Target Uniframe", note: () => eachCost(2500, "limited") },
  { key: "basicWeapons", name: "Weapon Research", note: () => eachCost(COST.weapon, "basicWeapon") },
  { key: "custom", name: "Other BC spend", note: "Skins, special banners...", step: 1000 },
  { key: "resonance", name: "6★ Resonance", note: "150 Shards each" },
  { key: "shards", name: "Frame shards", note: "804 Vouchers each" }
];
// Codashop prices of the Android packs (BRL from its Brazilian page, USD from its US page): [RC, BRL, USD]. tools/update-prices.mjs rewrites these two lines
const RC_PRICES_DATE = "7 Dec 2026";
const RC_PACKS = [[5, 4.99, 0.99], [28, 25.99, 4.99], [34, 31.99, 5.99], [59, 52.99, 9.99], [71, 62.99, 11.99], [119, 104.99, 19.99], [299, 264.99, 49.99], [600, 529.99, 99.99]];
const RC_STORE = { USD: "https://www.codashop.com/en-us/punishing-gray-raven", BRL: "https://www.codashop.com/pt-br/punishing-gray-raven" };
const COST = { S: 15000, A: 2500, weapon: 7500, cub: 5000, frameShard: 804, resonance: 150, shardVouchers: 120 };
// A collab gives free pulls, so its first frame and weapon are cheaper. It pays in BC only, and tickets carry over untouched
const COLLAB_COST = { S: 10500, A: 2500, firstFrame: 6300, firstWeapon: 4000 };
// Since the Devil May Cry collab, the first two copies of an S-Rank collab frame pulled on its banner each bring a bonus copy
// (data/notes/gl-2025-08-06.js, gl-2026-09-24.js), so the copies planned take fewer pulls. BLACK★ROCK SHOOTER (A-Rank) had none
const collabPulls = (patch, copies) => patch.rank !== "S" || copies <= 0 ? Math.max(0, copies) : copies <= 4 ? Math.ceil(copies / 2) : copies - 2;
// Base rates from each banner's in-game Drop Details. The first key is the banner the page opens on
// "pity" is the pull that is guaranteed, or [first, last] when the game draws it at random. "cost" is the worst case in BC
const PULL_BC = 250;
const FRAME_ODDS = { rate: 0.005, pity: 60, cost: COST.S };
// Fate pools: 1.5% base (1.9% with the guarantee) and a guarantee drawn between 80 and 100 pulls, so the worst case is 100 pulls at 250 BC
const FATE_ODDS = { rate: 0.015, pity: [80, 100], cost: 100 * COST.S / FRAME_ODDS.pity };
const FATE_BANNERS = ["Themed Construct", "Arrival Construct"];
const PULL_ODDS = {
  "Themed Construct": FRAME_ODDS, "Arrival Construct": FRAME_ODDS,
  "Target Weapon Research": { rate: 0.04, pity: 30, cost: COST.weapon }, "CUB Target": { rate: 0.0582, pity: 20, cost: COST.cub },
  // Omniframe pools, from their in-game Drop Details: 250 BC a pull
  "Member Target": { rate: 0.005, pity: 60, cost: COST.S },
  "Weapon Research": { rate: 0.05, pity: 30, cost: COST.weapon },
  "Target Uniframe": { rate: 0.05, pity: 10, cost: 2500 }
};
// Banner names the planner saved before they matched the game
const OLD_BANNERS = { "Target Weapon": "Target Weapon Research", "C.U.B. Target": "CUB Target" };
// The Fate switch only changes the construct pools. A frame's worst-case cost follows it
const fateOn = kind => Boolean(calc.fate?.[kind]) && FATE_BANNERS.includes(kind);
const oddsOf = kind => fateOn(kind) ? FATE_ODDS : PULL_ODDS[kind];
const frameCost = (rank, banner) => rank === "S" && fateOn(banner) ? FATE_ODDS.cost : COST[rank];
// Each banner keeps its own count, and the Fate version of a pool counts apart
const pullKey = kind => fateOn(kind) ? `Fate ${kind}` : kind;
const pullsDone = () => calc.pullsBy[pullKey(calc.pullKind)] || 0;
// The spending rows that are banners, with the banner each one counts its pulls in. Omniframe rows are paid in BC only
const BANNER_SPENDING = [
  { key: "themed", banner: "Themed Construct" }, { key: "arrival", banner: "Arrival Construct" },
  { key: "weapons", banner: "Target Weapon Research" }, { key: "cubs", banner: "CUB Target" },
  // Member Target spends Construct Tickets first, Target Uniframe Limited Tickets and Weapon Research Basic Weapon Tickets, before BC
  { key: "member", banner: "Member Target", omni: "construct" }, { key: "uniframes", banner: "Target Uniframe", omni: "limited" },
  { key: "basicWeapons", banner: "Weapon Research", omni: "basicWeapon" }
];
const bannerOf = key => BANNER_SPENDING.find(s => s.key === key)?.banner;
// What's left after one patch. "start" is the balance going in, "plan" what was typed in that patch's card.
// "passDays" holds how many days of each daily pass fall in this patch, and "extra" what passes bought before today still pay in it.
// The frame's rank comes from the spreadsheet, or from the forecast for patches it doesn't have yet
// The Researched box of a card ("r_" + the spending key) sets the pulls already made in that banner when the patch starts.
// They carry from patch to patch until one plans copies of that banner: the first copy takes them off its cost, at 250 BC a pull,
// and the patches after it start at 0 unless a box says otherwise. A collab has its own banners, so it never uses them
const researchedKey = key => `r_${key}`;
const researchedMax = key => pullStats(bannerOf(key), 0).last - 1;
function patchResult(patch, start, plan, { calibration, useVouchers }, passDays = {}, extra = {}, credit = {}) {
  const count = key => plan[key] || 0;
  const discount = (key, cost) => {
    const used = Math.min(credit[key] || 0, Math.floor(cost / PULL_BC));
    credit[key] = (credit[key] || 0) - used;
    return cost - used * PULL_BC;
  };
  const rank = patch.rank;
  const weaponCost = COST.weapon * (calibration ? 2 : 1);
  const left = { ...start };
  let bcSpent = count("custom");
  if (patch.collab) {
    const pulled = collabPulls(patch, count("themed") + count("arrival"));
    if (pulled) bcSpent += COLLAB_COST.firstFrame + (pulled - 1) * COLLAB_COST[rank];
    if (count("weapons")) bcSpent += COLLAB_COST.firstWeapon + (count("weapons") - 1) * weaponCost;
    bcSpent += count("cubs") * COST.cub;
  } else {
    for (const { key } of CURRENCIES) left[key] += (patch.gains[key] || 0) + (extra[key] || 0);
    for (const { key, upfront, daily = {} } of CALC_PASSES) {
      for (const c in upfront) left[c] += count(key) * upfront[c];
      for (const c in daily) left[c] += (passDays[key] || 0) * daily[c];
    }
    // Tickets pay first, and BC covers what they can't
    const pay = (cost, ticket) => {
      const used = Math.min(cost, left[ticket]);
      left[ticket] -= used;
      bcSpent += cost - used;
    };
    for (const { key, banner } of BANNER_SPENDING.filter(s => s.key === "themed" || s.key === "arrival")) {
      const cost = count(key) * frameCost(rank, banner);
      pay(rank === "S" ? discount(key, cost) : cost, rank === "A" ? "construct" : "limited");
    }
    pay(discount("weapons", count("weapons") * weaponCost), "weapon");
    pay(discount("cubs", count("cubs") * COST.cub), "cub");
    // The Omniframe pools: their own ticket first, and BC covers the rest
    for (const { key, banner, omni } of BANNER_SPENDING.filter(s => s.omni)) pay(discount(key, count(key) * PULL_ODDS[banner].cost), omni);
  }
  left.bc -= bcSpent;
  const shardCost = count("resonance") * COST.resonance;
  const bought = useVouchers ? Math.max(shardCost - left.shard, 0) : 0;
  left.shard += bought - shardCost;
  left.voucher -= count("shards") * COST.frameShard + bought * COST.shardVouchers;
  return left;
}
// Warframe's "Expected" and "Nearly Guaranteed" numbers with pity added: the average stops at the pull that is guaranteed,
// and the last pull before pity is the last one that can come from luck
const NEARLY_SURE = 0.99;
// A guarantee drawn at random counts every value from "first" to "last" as equally likely
function pullStats(kind, pulls) {
  const { rate, pity, cost } = oddsOf(kind), miss = 1 - rate;
  const [first, last] = [].concat(pity, pity), guarantees = Array.from({ length: last - first + 1 }, (_, i) => first + i);
  const mean = f => guarantees.reduce((total, p) => total + f(p), 0) / guarantees.length;
  const average = mean(p => (1 - miss ** p) / rate);
  return {
    rate, first, last, average, averageCost: average * cost / last,
    early: mean(p => 1 - miss ** Math.min(pulls, p - 1)),
    noPity: Math.ceil(Math.log(1 - NEARLY_SURE) / Math.log(miss))
  };
}

// What was typed stays in this browser, so a plan is still there on the next visit
const CALC_KEY = "dominik-calculator";
function readCalc() {
  try { return JSON.parse(localStorage.getItem(CALC_KEY)) || {}; }
  catch { return {}; }
}
function saveCalc() {
  try { localStorage.setItem(CALC_KEY, JSON.stringify(calc)); }
  catch { /* Private windows can refuse storage: the page still works, it just won't remember */ }
  syncChanged("calculator");
}
// "owned" is what was bought or done before today: the day each daily pass was bought, and the rounds already played ("done").
// The Tactical Assessment level and paid tiers are typed in each patch's card (plans[id])
const newCalc = () => ({ balance: {}, plans: {}, owned: {}, pick: "", tab: "plan", hidePasses: true, calibration: false, useVouchers: true, warzone: "", fate: {}, pullKind: Object.keys(PULL_ODDS)[0], pullsBy: {}, doneEvents: {} });
let calc = { ...newCalc(), ...readCalc() };
// Plans saved while patches were folding cards still carry which ones were open
delete calc.open;
// A plan saved before a banner was renamed still holds the old name
// Fate was one switch for both construct pools: it is now one per pool
if (typeof calc.fate !== "object" || !calc.fate) calc.fate = calc.fate ? Object.fromEntries(FATE_BANNERS.map(b => [b, true])) : {};
// Frame copies were one row: they become Themed Construct copies
for (const id in calc.plans) if (calc.plans[id].copies) { calc.plans[id].themed ||= calc.plans[id].copies; delete calc.plans[id].copies; }
calc.pullKind = OLD_BANNERS[calc.pullKind] || calc.pullKind;
if (!PULL_ODDS[calc.pullKind]) calc.pullKind = newCalc().pullKind;
// Pulls used to be one number for whichever banner was picked: it goes to that banner
calc.pullsBy ||= {};
if (calc.pulls) calc.pullsBy[calc.pullKind] ||= calc.pulls;
delete calc.pulls;
calc.owned ||= {};
// The level used to be typed once, for the patch running then: it moves into that patch's card
if (calc.owned.level && calc.owned.patch) {
  calc.plans[calc.owned.patch] ||= {};
  calc.plans[calc.owned.patch].level ||= calc.owned.level;
}
delete calc.owned.level;
// A paid tier of Tactical Assessment used to be marked as already bought in the patch running then, at no cost: it becomes a purchase in that patch's card
for (const { key } of INTEL_PASSES) {
  if (calc.owned[key] && calc.owned.patch) (calc.plans[calc.owned.patch] ||= {})[key] = 1;
  delete calc.owned[key];
}
delete calc.owned.patch;
// Events marked as done, by eventId(): an id the sheet no longer lists is simply never matched
calc.doneEvents ||= {};
const calcId = patch => patch.patch || patch.frame;
// The game day turns at the daily reset, 05:00 UTC, wherever the player is
const calcToday = () => new Date(Date.now() - 5 * 36e5).toISOString().slice(0, 10);
const dayNumber = iso => Date.parse(`${iso}T00:00Z`) / 864e5;
// Weeklies reset on Mondays: the spreadsheet's weekly income matches the Mondays of each patch. Day 0 was a Thursday
const mondays = (from, to) => Math.floor((to + 3) / 7) - Math.floor((from + 2) / 7);
// Norman Revival Plan and Clash Reflection reset every other Thursday and take turns: these are one reset of each.
// tools/update-calculator.mjs keeps the same dates for the forecast
const FORTNIGHTLY = [
  { key: "nrp", name: "Norman Revival Plan", reset: "2026-11-12", art: `${CALC_ART}/mode-nrp.png` },
  { key: "clash", name: "Clash Reflection", reset: "2026-11-19", art: `${CALC_ART}/mode-clash.png` }
];
// Resets of a fortnightly mode from day "from" to day "to", both counted
const fortnights = (from, to, reset) => Math.floor((to - dayNumber(reset)) / 14) - Math.floor((from - 1 - dayNumber(reset)) / 14);
// How much of the patch running today is still ahead, counting today. Any other patch has no answer here
function patchTime(patch, today) {
  if (!patch.patch || today < patch.start || today > patch.end) return null;
  const start = dayNumber(patch.start), end = dayNumber(patch.end), now = dayNumber(today);
  return { day: now - start + 1, days: end - start + 1, daysLeft: end - now + 1, weeks: mondays(start, end), weeksLeft: mondays(now, end),
    cycles: FORTNIGHTLY.map(mode => ({ ...mode, total: fortnights(start, end, mode.reset), left: fortnights(now, end, mode.reset) })) };
}
// A patch that hasn't started: the same counts as patchTime, with all of it still ahead
function patchAhead(patch) {
  if (!patch.patch || patch.collab) return null;
  const start = dayNumber(patch.start), end = dayNumber(patch.end), days = end - start + 1, weeks = mondays(start, end);
  return { days, daysLeft: days, weeks, weeksLeft: weeks,
    cycles: FORTNIGHTLY.map(mode => { const total = fortnights(start, end, mode.reset); return { ...mode, total, left: total }; }) };
}
// Weeklies of the sheet that are kept apart, so one can be marked as done. The rest of the weekly income stays together
const WEEKLY_MODES = [{ key: "warzone", name: "Warzone", art: `assets/icons/warzone.png` }, { key: "ppc", name: "Phantom Pain Cage", art: `${CALC_ART}/mode-ppc.png` }];
const ROUND_MODES = [...WEEKLY_MODES.map(mode => ({ ...mode, weekly: true })), ...FORTNIGHTLY];
// Trade Vouchers a week of Warzone pays by squad and result, from the game's Grade Reward screen (levels 80-120, 2026-12).
// Elite can't be demoted and Legend can't be promoted. The spreadsheet counts Elite's week (285) in every patch.
// The third value is what the squad's Mission Rewards (score milestones, reset every run) pay in Trade Vouchers, from the
// GRAY RAVENS wiki (War Zone, "Mission Rewards", one tab per squad) and the "Weekly Income" spreadsheet, which adds the same amounts
const WARZONE_GRADES = [
  ["Elite", { defending: 225, promotion: 300 }, 60],
  ["Leader", { demotion: 340, defending: 420, promotion: 540 }, 150],
  ["Hero", { demotion: 600, defending: 720, promotion: 900 }, 200],
  ["Legend", { demotion: 1000, defending: 1200 }, 300]
];
// One week of a squad and result: its grade reward plus all its Mission Rewards
const warzonePay = ([, pay, missions], result) => pay[result] === undefined ? null : pay[result] + missions;
// The squad of a choice kept as "Hero|defending". The Planner offers only Defending, the result a player keeps week after week;
// anything else (an old saved choice, or none) counts as Elite, the spreadsheet's own amount
const warzoneGrade = choice => {
  const [squad, result] = (choice || "").split("|");
  return result === "defending" && WARZONE_GRADES.find(([name]) => name === squad) || WARZONE_GRADES[0];
};
const warzoneWeek = choice => warzonePay(warzoneGrade(choice), "defending");
// The vouchers a Warzone round ticked as done still pays: its grade reward comes only when the round closes on Sunday, while the
// Mission Rewards were already paid
const warzoneAfterDone = choice => warzoneWeek(choice) - warzoneGrade(choice)[2];
// A patch with the Warzone rank picked in the Planner: its weeks of vouchers replace the spreadsheet's, in the mode, the weekly
// income and the total alike, so every count after this (income left, rounds, plans) follows
function withWarzone(patch) {
  const week = warzoneWeek(calc.warzone), mode = patch.weeklyModes?.warzone;
  if (patch.collab || !mode) return patch;
  const total = week * mondays(dayNumber(patch.start), dayNumber(patch.end)), shift = total - (mode.voucher || 0);
  return { ...patch, gains: { ...patch.gains, voucher: (patch.gains.voucher || 0) + shift },
    weekly: { ...patch.weekly, voucher: (patch.weekly?.voucher || 0) + shift }, weeklyModes: { ...patch.weeklyModes, warzone: { ...mode, voucher: total } } };
}
// The day the round running on day "today" of a mode began: the last Monday, or the last reset of a fortnightly mode
const roundDay = (key, today) => {
  const mode = ROUND_MODES.find(m => m.key === key);
  if (mode.weekly) return today - (today + 3) % 7;
  const first = dayNumber(mode.reset);
  return first + Math.floor((today - first) / 14) * 14;
};
// What one round of a mode pays in a patch, or nothing when the data doesn't have it
function roundPay(patch, mode, time) {
  const pay = mode.weekly ? patch.weeklyModes?.[mode.key] : patch.fortnightly?.[mode.key];
  const rounds = mode.weekly ? time.weeks : time.cycles.find(cycle => cycle.key === mode.key).total;
  return pay && rounds ? Object.fromEntries(Object.entries(pay).map(([c, n]) => [c, n / rounds])) : null;
}
// The round running now began before today, so "left" no longer counts it, but it can still be played: unticked, it is added back.
// A round that began today is already in "left": ticked, it is taken out. A round from before the patch is not in it at all.
// A ticked Warzone round keeps its grade reward (warzoneAfterDone), as if unticked: only its missions were paid. Once Warzone
// closes on Sunday the round can't be played and its grade reward is paid, so it leaves "left" whole, ticked or not
function roundShift(patch, today) {
  const time = patchTime(patch, today), now = dayNumber(today), shift = {};
  for (const mode of ROUND_MODES) {
    const day = roundDay(mode.key, now), pay = time && day >= dayNumber(patch.start) && roundPay(patch, mode, time);
    if (!pay || mode.key === "warzone" && Date.now() >= (day + 6) * 864e5 + WARZONE_HOURS.close * 36e5) continue;
    const open = day < now ? 1 : 0, times = calc.owned.done?.[mode.key] === day ? (day === now ? -1 : 0) : open;
    const kept = mode.key === "warzone" && times !== open ? { voucher: warzoneAfterDone(calc.warzone) } : {};
    for (const [c, n] of Object.entries(pay)) {
      const stays = Math.min(kept[c] || 0, n);
      shift[c] = (shift[c] || 0) + Math.round((n - stays) * times + stays * open);
    }
  }
  return shift;
}
// The part of a patch's income that can still be earned: dailies and weeklies shrink as the patch goes on, and events leave once they end
function incomeLeft(patch, today) {
  const time = patchTime(patch, today), ticked = patchEvents(patch).filter(event => calc.doneEvents[event.id]);
  const paid = (events, key) => events.reduce((total, event) => total + (event.gains[key] || 0), 0);
  // Events ticked as done leave the income of any patch, running or not
  if (!time || !patch.daily) return Object.fromEntries(CURRENCIES.map(({ key }) => [key, Math.max(0, (patch.gains[key] || 0) - paid(ticked, key))]));
  // A part with no reset in the patch counts in full
  const missed = (part = {}, key, left, total) => total ? Math.round((part[key] || 0) * (1 - left / total)) : 0;
  // An event that ended and was also ticked leaves once
  const ended = patchEvents(patch).filter(event => event.end < today || calc.doneEvents[event.id]), shift = roundShift(patch, today);
  return Object.fromEntries(CURRENCIES.map(({ key }) => [key, Math.max(0, (patch.gains[key] || 0)
    - missed(patch.daily, key, time.daysLeft, time.days) - missed(patch.weekly, key, time.weeksLeft, time.weeks)
    - time.cycles.reduce((total, cycle) => total + missed(patch.fortnightly?.[cycle.key], key, cycle.left, cycle.total), 0)
    - paid(ended, key) + (shift[key] || 0))]));
}
// The timed events of a patch, each with an id that survives a refresh of the data and a type. tools/update-calculator.mjs
// keeps only the ones that end before the patch does, so permanent content is never listed. The sheet has no type column,
// so "recurring" is any event whose name (before " - " or ": ") shows up in more than one patch
const eventName = event => event.name.split(/ - |: /)[0].trim().toLowerCase();
let recurringNames;
function patchEvents(patch) {
  recurringNames ||= (() => {
    const seen = new Map();
    for (const p of CALC_PATCHES) for (const name of new Set((p.events || []).map(eventName))) seen.set(name, (seen.get(name) || 0) + 1);
    return new Set([...seen].filter(([, count]) => count > 1).map(([name]) => name));
  })();
  const used = {};
  return (patch.events || []).map(event => {
    const name = event.name.trim().toLowerCase(), n = used[name] = (used[name] || 0) + 1;
    return { ...event, id: `${calcId(patch)}|${name}${n > 1 ? `#${n}` : ""}`, recurring: recurringNames.has(eventName(event)) };
  });
}
// The Tactical Assessment level reached in a patch: where you are now in the one running, or where you expect to be when you buy in a later one
const levelOf = patch => Math.min(calc.plans[calcId(patch)]?.level || 0, INTEL_TOP);
// The spreadsheet counts all of Basic Intel in each patch. In the patch running now, only the levels above the one typed in are still to come
function basicIntel(gains, level) {
  const all = intelGains("basic"), left = intelGains("basic", level);
  return { ...gains, ...Object.fromEntries(Object.keys(all).map(c => [c, Math.max(0, gains[c] - all[c]) + (left[c] || 0)])) };
}
// The Daily Log-in calendar, from the game's Daily Log-in screen: 28 days that start over, with Construct and Basic Weapon Tickets on
// days 7, 14, 21 and 28 (the other days pay items the calculator doesn't track). It counts the days you logged in, not the game's
// calendar, so the day you are on is typed in the card of the patch running now (calc.owned.login: the last day claimed, and when).
// "login" in each patch is what the spreadsheet counts for it: the page swaps that for the calendar.
// The spreadsheet treats the calendar as the same for everyone: a reward every 7 days from 2021-07-23, which it counts as day 7
const LOGIN_DAYS = 28;
const LOGIN_PAY = { 7: { construct: 100 }, 14: { basicWeapon: 100 }, 21: { construct: 150 }, 28: { basicWeapon: 150 } };
const LOGIN_SHEET = "2021-07-23";
// Where the calendar stands: "day" was the last one claimed on day number "date", and what comes after "from" is still to be claimed.
// Typed in, it is that day, from tomorrow on. Not typed in, it is the spreadsheet's calendar, and today is still to be claimed
const loginTyped = () => { const own = calc.owned.login; return own?.day >= 1 && own.day <= LOGIN_DAYS && /^\d{4}-\d{2}-\d{2}$/.test(own.on || "") ? own : null; };
function loginAnchor(today) {
  const own = loginTyped(), now = dayNumber(today);
  return own ? { day: own.day, date: dayNumber(own.on), from: Math.max(dayNumber(own.on) + 1, now) } : { day: 7, date: dayNumber(LOGIN_SHEET), from: now };
}
const loginDay = (anchor, date) => ((anchor.day - 1 + date - anchor.date) % LOGIN_DAYS + LOGIN_DAYS) % LOGIN_DAYS + 1;
// What the calendar pays in a patch, from the day the patch starts or the first one still to be claimed
function loginPay(patch, anchor) {
  const total = {};
  for (let date = Math.max(dayNumber(patch.start), anchor.from); date <= dayNumber(patch.end); date++) {
    for (const [c, n] of Object.entries(LOGIN_PAY[loginDay(anchor, date)] || {})) total[c] = (total[c] || 0) + n;
  }
  return total;
}
// The patch's income with the sheet's guess for the calendar replaced by the calendar
function withLogin(gains, patch, anchor) {
  const pay = loginPay(patch, anchor);
  return Object.fromEntries(Object.entries(gains).map(([c, n]) => [c, Math.max(0, n - (patch.login?.[c] || 0)) + (pay[c] || 0)]));
}
// The patch running today and the ones after it. Patches that already ended don't matter for a plan
function calcPlan() {
  const today = calcToday();
  const current = CALC_PATCHES.findIndex(p => p.patch && today <= p.end);
  const first = current >= 0 ? current : CALC_PATCHES.findLastIndex(p => p.patch);
  const anchor = loginAnchor(today);
  return CALC_PATCHES.slice(first).map(withWarzone).map(p => p.collab ? p
    : { ...p, gains: withLogin(basicIntel(incomeLeft(p, today), levelOf(p)), p, anchor) });
}
// The first patch of the plan, when it is the one running today
const runningPatch = (patches, today) => patches[0] && patchTime(patches[0], today) ? patches[0] : null;
// Days a plan can use in a patch: from today in the one running now, all of them later on, and none in a collab, which has no dates
function planDays(patch, today) {
  if (patch.collab) return 0;
  return patchTime(patch, today)?.daysLeft ?? dayNumber(patch.end) - dayNumber(patch.start) + 1;
}
// A daily pass bought before today: its days still to come, counting today, as the rest of the plan does
function boughtDaysLeft(date, days, today) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || "")) return 0;
  return Math.max(0, Math.min(dayNumber(date), dayNumber(today)) + days - dayNumber(today));
}
// Each patch starts with what the one before it left. Copies of the same daily pass run one after the other, and what doesn't fit moves on.
// In the patch running now, the first copy of a daily pass is the one bought on the day typed in, and only its days left count
function calcRun() {
  const today = calcToday(), patches = calcPlan();
  let balance = Object.fromEntries(CURRENCIES.map(({ key }) => [key, calc.balance[key] || 0]));
  // Pulls already made in each banner, used up by the first copies planned
  // Pulls already made in each banner at this point of the plan, by spending key
  const credit = Object.fromEntries(BANNER_SPENDING.map(({ key }) => [key, 0]));
  const queued = Object.fromEntries(DAILY_PASSES.map(({ key }) => [key, 0]));
  return patches.map(patch => {
    const plan = { ...calc.plans[calcId(patch)] }, passDays = {}, passLeft = {}, extra = {}, level = levelOf(patch);
    // In the patch running now, the first copy of a daily pass is the one bought on the day typed in: it was paid before today,
    // so it costs nothing here and only its remaining days count. The other copies run after it. With no copy picked (0), the date is ignored
    if (patchTime(patch, today)) for (const { key, days } of DAILY_PASSES) {
      if (!plan[key] || !/^\d{4}-\d{2}-\d{2}$/.test(calc.owned[key] || "")) continue;
      queued[key] = boughtDaysLeft(calc.owned[key], days, today);
      plan[key]--;
    }
    // A paid tier bought in a patch only pays the levels above the one reached by then
    if (level && !patch.collab) for (const { key, intel } of INTEL_PASSES) {
      if (!plan[key]) continue;
      const all = intelGains(intel), above = intelGains(intel, level);
      for (const c in all) extra[c] = (extra[c] || 0) + (above[c] || 0) - all[c];
    }
    for (const { key, days } of DAILY_PASSES) {
      const total = (queued[key] || 0) + (patch.collab ? 0 : plan[key] || 0) * days;
      passDays[key] = Math.min(total, planDays(patch, today));
      queued[key] = passLeft[key] = total - passDays[key];
    }
    // What the passes picked in this card add, to show next to the patch income
    const bonus = { ...extra };
    if (!patch.collab) for (const { key, upfront, daily = {} } of CALC_PASSES) {
      for (const c in upfront) bonus[c] = (bonus[c] || 0) + (plan[key] || 0) * upfront[c];
      for (const c in daily) bonus[c] = (bonus[c] || 0) + (passDays[key] || 0) * daily[c];
    }
    // A number typed in this card's box replaces what carried over
    for (const { key } of BANNER_SPENDING) if (plan[researchedKey(key)] !== undefined) credit[key] = Math.min(plan[researchedKey(key)], researchedMax(key));
    const before = { ...credit };
    balance = patchResult(patch, balance, plan, calc, passDays, extra, credit);
    return { patch, plan, left: balance, passDays, passLeft, bonus, before };
  });
}
const whole = value => Math.max(0, Math.floor(Number(value)) || 0);
const amount = n => n.toLocaleString(loc("en-US"));
const shortDate = iso => new Date(`${iso}T00:00`).toLocaleDateString(loc("en-GB"), { day: "numeric", month: "short", year: "numeric" });
const passCost = plan => CALC_PASSES.reduce((total, { key, rc }) => total + (plan[key] || 0) * rc, 0);
// The store sells packs, not loose cards, so this is the cheapest mix that reaches the amount
function packCost(rc, column) {
  const best = [0];
  for (let n = 1; n <= rc; n++) best[n] = Math.min(...RC_PACKS.map(pack => pack[column] + best[Math.max(0, n - pack[0])]));
  return best[rc];
}
const rcPrice = rc => rc ? t("≈ {usd} · {brl} on Codashop", { usd: packCost(rc, 2).toLocaleString(loc("en-US"), { style: "currency", currency: "USD" }), brl: packCost(rc, 1).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) }) : "";
const calcIcon = art => `<span class="calc-icon">${pic(art)}</span>`;
const numberBox = (attr, value, label, step = 1) => `<input type="number" inputmode="numeric" min="0" step="${step}" placeholder="0" ${attr} value="${whole(value) || ""}" aria-label="${esc(label)}">`;
// Add or subtract from a balance without doing the math elsewhere
const currencyGrid = (values, cell) => `<div class="calc-money">${CURRENCIES.map(c => `<div class="calc-coin">${calcIcon(c.art)}<small title="${esc(coinTip(c))}">${esc(t(c.name))}</small>${cell(c, values[c.key])}</div>`).join("")}</div>`;
const frameLink = name => CONSTRUCTS[name] ? `<a href="${characterHref(name)}">${esc(name)}</a>` : esc(name || t("Frame to be confirmed"));
// What a pass gives, as small currency icons with amounts: on purchase, once a day, or over the Tactical Assessment levels
const coinIcon = key => { const c = CURRENCIES.find(c => c.key === key), name = esc(coinTip(c)); return `<span class="calc-mini" title="${name}">${pic(c.art, `alt="${name}"`)}</span>`; };
const rewardList = gains => Object.entries(gains).filter(([, n]) => n).map(([c, n]) => `<span class="calc-reward">${coinIcon(c)}${amount(n)}</span>`).join("");
function passLegend({ upfront, daily, days, intel }) {
  const part = (when, gains) => `<span class="calc-legend-part"><i>${when}</i><span class="calc-rewards">${rewardList(gains)}</span></span>`;
  return `<span class="calc-legend">${intel ? part(`Lv 1–${INTEL_TOP}`, upfront) : part(t("Now"), upfront) + (daily ? part(t("Daily ×{n}", { n: days }), daily) : "")}</span>`;
}
// The belt: one stop per patch, in order, with the BC it leaves and the RC spent in it. Picking a stop shows that patch's card
const dayMonth = iso => new Date(`${iso}T00:00`).toLocaleDateString(loc("en-GB"), { day: "numeric", month: "short" });
function patchStop(patch, today, picked) {
  const time = patchTime(patch, today);
  const name = patch.collab ? esc(patch.frame || t("Frame to be confirmed")) : esc(patch.patch);
  const when = patch.collab ? "Collab" : `${dayMonth(patch.start)} – ${dayMonth(patch.end)}`;
  const tag = time ? `<span class="calc-tag">${t("Now")}</span>` : patch.predicted ? `<span class="calc-tag guess">${t("Predicted")}</span>` : "";
  return `<button class="calc-stop${patch.collab ? " collab" : ""}${patch.predicted ? " guess" : ""}" type="button" role="tab" data-pick="${esc(calcId(patch))}" aria-selected="${picked}" tabindex="${picked ? 0 : -1}">
    <span class="calc-stop-top"><b>${name}</b>${tag}</span><small>${when}</small>
    <span class="calc-stop-bc">${calcIcon(CURRENCIES[0].art)}<output data-stop-bc></output></span><small data-stop-rc></small>
  </button>`;
}
// " · 2 planned" beside the Passes heading, so a folded list still tells that a patch has passes in it
const passCount = plan => {
  const n = CALC_PASSES.filter(({ key }) => plan[key]).length;
  return n ? ` · ${t("{n} planned", { n })}` : "";
};
// The Daily Log-in day, typed in the card of the patch running now. It shows the day you reach today if you keep logging in
function loginBox(today) {
  const day = loginTyped() ? loginDay(loginAnchor(today), dayNumber(today)) : "";
  return `<label class="calc-own level calc-level"><span>${t("Daily Log-in day")}<small>${t("Last day you claimed (1–28)")}</small></span><input type="number" inputmode="numeric" min="1" max="${LOGIN_DAYS}" placeholder="–" data-login value="${day}" aria-label="${esc(t("Daily Log-in day"))}"></label>`;
}
function patchCard(patch, today, picked) {
  const plan = calc.plans[calcId(patch)] || {}, time = patchTime(patch, today);
  const field = ({ key, name, note, step = 1 }) => {
    const text = typeof note === "function" ? note(patch) : t(note || ""), html = typeof note === "function", banner = bannerOf(key);
    if (patch.collab && (key === "arrival" || BANNER_SPENDING.find(s => s.key === key)?.omni)) return "";
    if (patch.collab && key === "themed") name = "Frame copies";
    // Researched: the pulls already made in this banner, the same number in every card, taken off the first copy planned.
    // Its hint shows the pity as the game does, "0/60" or "0/80~100"
    const odds = banner && !patch.collab ? pullStats(banner, 0) : null;
    // A pull count at the pity or above would already be a guaranteed copy, so the most it takes is one pull short of the last pity.
    // The hint shows that last pity, so a Fate pool reads "0/100"
    const done = odds ? `<input type="number" inputmode="numeric" min="0" max="${odds.last - 1}" class="calc-researched${fateOn(banner) ? " fate" : ""}" placeholder="0/${odds.last}" data-researched="${key}" value="${Math.min(whole(plan[researchedKey(key)]), odds.last - 1) || ""}" title="${esc(t("Researched"))}" aria-label="${esc(t("Researched: {name}", { name: t(name) }))}">` : "";
    // The Fate switch sits left of the title of a pool that has one, and is the same setting in every card
    const fate = odds && FATE_BANNERS.includes(banner) ? `<label class="calc-fate" title="${esc(t("Fate banner: 1.5% base and a pity drawn between 80 and 100 pulls"))}"><input type="checkbox" data-fate="${esc(banner)}"${calc.fate[banner] ? " checked" : ""} aria-label="${esc(t("Fate: {name}", { name: t(name) }))}"><span>${t("Fate")}</span></label>` : "";
    return `<div class="calc-field${odds ? " has-researched" : ""}"><span class="calc-fname${fate ? " has-fate" : ""}">${fate}<span class="calc-name">${esc(t(name))}</span>${text ? `<small>${html ? text : esc(text)}</small>` : ""}</span><span class="calc-ctl">${done}<span class="calc-step"><button type="button" data-step="-${step}" aria-label="${esc(t("Less: {name}", { name: t(name) }))}">−</button>${numberBox(`data-plan="${key}"`, plan[key], t(name))}<button type="button" data-step="${step}" aria-label="${esc(t("More: {name}", { name: t(name) }))}">+</button></span></span></div>`;
  };
  const passes = CALC_PASSES.map(pass => {
    const { key, name, art, rc, max } = pass;
    // A Tactical Assessment pass is one checkbox, to buy in this patch. It pays only the levels above the one typed in the card
    const intel = INTEL_PASSES.some(p => p.key === key);
    const control = intel ? `<input type="checkbox" data-state="${key}"${plan[key] ? " checked" : ""} aria-label="${esc(name)}">`
      : max > 1 ? `<select data-plan="${key}" aria-label="${esc(name)}">${Array.from({ length: max + 1 }, (_, n) => `<option${n === (plan[key] || 0) ? " selected" : ""}>${n}</option>`).join("")}</select>`
        : `<input type="checkbox" data-plan="${key}"${plan[key] ? " checked" : ""} aria-label="${esc(name)}">`;
    // A daily pass: the day the first copy was bought, asked only in the patch running now (it is the first copy of that card)
    const bought = time && DAILY_PASSES.some(p => p.key === key)
      ? `<span class="calc-pass-own">${t("Already bought on")}<input type="date" data-own="${key}" max="${today}" value="${esc(calc.owned[key] || "")}"${plan[key] ? "" : " disabled"} aria-label="${esc(t("{name}: day it was bought", { name }))}"></span>` : "";
    return `<label class="calc-pass${intel ? " intel" : ""}">${calcIcon(art)}<span class="calc-pass-tx"><b title="${esc(name)}">${esc(pass.short || name)} <small>${rc} RC${max > 1 ? t(" each") : ""}</small></b>${passLegend(pass)}</span>${control}${bought}</label>`;
  }).join("");
  const head = patch.collab
    ? `<h3>${frameLink(patch.frame)}</h3><p>${t("Collab banner · no income of its own, and tickets don't apply")}</p>`
    : `<h3>${esc(patch.patch)}${time ? `<span class="calc-tag">${t("Day {day} of {days}", time)}</span>` : ""}${patch.predicted ? `<span class="calc-tag guess">${t("Predicted")}</span>` : ""}</h3>
      <p class="calc-meta"><span>${t("{from} to {to}", { from: shortDate(patch.start), to: shortDate(patch.end) })}</span><span>${tn(time?.days ?? planDays(patch, today), "{n} day")}</span><span>${patch.patch === patch.frame ? "" : frameLink(patch.frame)}</span></p>`;
  // Tactical Assessment level and Daily Log-in day: in the left column of every patch card, under the Events List button when it has one
  const levels = patch.collab ? "" : `<div class="calc-levels"><label class="calc-own level calc-level"><span>${t("Tactical Assessment level")}<small>${t(time ? "Where you are now" : "Where you expect to be when this patch starts")}</small></span>${numberBox(`data-plan="level" max="${INTEL_TOP}"`, plan.level, t("Tactical Assessment level"))}</label>${time ? loginBox(today) : ""}</div>`;
  const span = time || patchAhead(patch), events = patch.events || [];
  const income = patch.collab ? "" : `<div class="calc-incleft">${span ? `<p class="calc-label has-icon">${calcIcon(`${CALC_ART}/income-left.png`)}${t("Income left")}</p><ul class="calc-hint calc-left"><li>${calcIcon(`${CALC_ART}/mode-daily.png`)}<span class="calc-n">${t("{left} of {total}", { left: span.daysLeft, total: span.days })}</span><span>${t("days of dailies")}</span></li>${WEEKLY_MODES.map(({ name, art }) => `<li>${calcIcon(art)}<span class="calc-n">${t("{left} of {total}", { left: span.weeksLeft, total: span.weeks })}</span><span>${t("{name} resets", { name })}</span></li>`).join("")}${span.cycles.map(cycle => `<li>${calcIcon(cycle.art)}<span class="calc-n">${t("{left} of {total}", { left: cycle.left, total: cycle.total })}</span><span>${t("{name} resets", { name: cycle.name })}</span></li>`).join("")}<li>${calcIcon("assets/icons/events.png")}<span class="calc-n">${t("{left} of {total}", { left: events.filter(event => event.end >= today).length, total: events.length })}</span><span>${t("limited events")}</span></li></ul>${events.length && !patch.forecast ? `<button class="tool calc-events-open" type="button" data-events-open="${esc(calcId(patch))}">${t("Events List")}<span data-events-count></span></button>` : ""}` : ""}${levels}</div>`;
  return `<section class="calc-patch${patch.collab ? " collab" : ""}" role="tabpanel" data-id="${esc(calcId(patch))}"${picked ? "" : " hidden"}>
    ${patch.collab ? "" : `<div class="calc-income" role="group" aria-label="${t(time ? "Income left" : "Patch income")}" title="${t("Includes the passes picked in this card")}"><small>${t(time ? "Left" : "Income")}</small>${CURRENCIES.map(c => `<div class="calc-gain" title="${esc(coinTip(c))}">${calcIcon(c.art)}<output data-gain="${c.key}" aria-label="${esc(coinTip(c))}"></output></div>`).join("")}</div>`}
    <div class="calc-head"><div>${head}</div></div>
    <div class="calc-cols${income ? "" : " solo"}">
      ${income}
      <div class="calc-side">
        <p class="calc-label">${t("Research type")}<span class="calc-label-hint">${t("Insert the research type")}</span></p><div class="calc-fields">${CALC_SPENDING.map(field).join("")}</div>
        <div class="calc-patch-actions">${patch.collab ? "" : `<button class="tool calc-copy" type="button" data-calc-copy>${gameIcon("refresh")}${t("Repeat this plan in later patches")}</button>`}<button class="tool calc-clear-patch" type="button" data-calc-clear-patch>${t("Clear this patch")}</button></div>
      </div>
    </div>
        ${patch.collab ? "" : `<button class="calc-label calc-fold" type="button" data-calc-passes aria-expanded="${!calc.hidePasses}" title="${t(calc.hidePasses ? "Show passes" : "Hide passes")}">${calcIcon(`${CALC_ART}/passes.png`)}${t("Passes")}<small data-pass-count>${passCount(plan)}</small><span aria-hidden="true">▾</span></button><div class="calc-passes"${calc.hidePasses ? " hidden" : ""}>${passes}</div><div class="calc-lvl-row">
        <div class="calc-rc-row"><span class="calc-rc">${calcIcon(RC_ART)}<output data-rc></output></span><b class="calc-rc-price">${gameIcon("cart")}<span data-rc-price></span></b><small data-monthly></small></div></div>`}
  </section>`;
}
// One row of the final balance column: what each patch leaves. Picking a row picks that patch
const finalRow = (patch, picked) => `<button class="calc-final-row" type="button" data-pick="${esc(calcId(patch))}" aria-current="${picked}">
  <b>${esc(patch.collab ? patch.frame || "Collab" : patch.patch)}</b>
  <span class="calc-final-coins">${CURRENCIES.map(c => `<span class="calc-final-coin" title="${esc(coinTip(c))}"><output data-left="${c.key}" aria-label="${esc(coinTip(c))}"></output></span>`).join("")}</span>
</button>`;
// The stop picked last time, or the first one when that patch has already left the plan
const pickedId = patches => patches.some(p => calcId(p) === calc.pick) ? calc.pick : calcId(patches[0]);
// Keeps the picked stop in the middle of the belt, and its row in view in the final balance, without moving the page
function centerStop(smooth = true) {
  const belt = $(".calc-belt"), stop = $('.calc-stop[aria-selected="true"]'), list = $(".calc-final-list"), row = $('.calc-final-row[aria-current="true"]');
  const behavior = smooth && !matchMedia("(prefers-reduced-motion:reduce)").matches ? "smooth" : "auto";
  if (belt && stop) belt.scrollTo({ left: stop.offsetLeft - (belt.clientWidth - stop.offsetWidth) / 2, behavior });
  if (list && row && list.scrollHeight > list.clientHeight) list.scrollTo({ top: row.offsetTop - list.offsetTop - (list.clientHeight - row.offsetHeight) / 2, behavior });
}
function pickPatch(id, focus) {
  calc.pick = id;
  saveCalc();
  const stops = [...document.querySelectorAll(".calc-stop")], at = stops.findIndex(s => s.dataset.pick === id);
  stops.forEach((stop, i) => { stop.setAttribute("aria-selected", i === at); stop.tabIndex = i === at ? 0 : -1; });
  document.querySelectorAll(".calc-final-row").forEach(row => row.setAttribute("aria-current", row.dataset.pick === id));
  document.querySelectorAll(".calc-patch").forEach(card => { card.hidden = card.dataset.id !== id; });
  document.querySelectorAll("[data-belt=prev]").forEach(b => { b.disabled = at === 0; });
  document.querySelectorAll("[data-belt=next]").forEach(b => { b.disabled = at === stops.length - 1; });
  if (focus) stops[at].focus({ preventScroll: true });
  centerStop();
}
const calcStat = (label, value, note) => `<div class="calc-stat"><small>${esc(label)}</small><b>${esc(value)}</b><small>${esc(note)}</small></div>`;
function showCalc() {
  syncEvents();
  const cards = document.querySelectorAll(".calc-patch"), stops = document.querySelectorAll(".calc-stop"), rows = document.querySelectorAll(".calc-final-row"), run = calcRun();
  run.forEach(({ patch, plan, left, passDays, passLeft, bonus, before }, i) => {
    // The box of a card shows what carried over to it, and keeps what is typed in it while it is being edited
    cards[i].querySelectorAll("[data-researched]").forEach(box => { if (box !== document.activeElement) box.value = before[box.dataset.researched] || ""; });
    for (const { key } of CURRENCIES) {
      const out = $(`[data-left="${key}"]`, rows[i]);
      out.textContent = amount(left[key]);
      out.classList.toggle("short", left[key] < 0);
      const gain = $(`[data-gain="${key}"]`, cards[i]);
      if (gain) gain.textContent = amount(patch.gains[key] + (bonus[key] || 0));
    }
    const bc = $("[data-stop-bc]", stops[i]);
    bc.textContent = amount(left.bc);
    bc.classList.toggle("short", left.bc < 0);
    $("[data-stop-rc]", stops[i]).textContent = passCost(plan) ? t("{n} RC on passes", { n: passCost(plan) }) : t("No passes");
    const cost = $("[data-rc]", cards[i]);
    if (cost) cost.textContent = `${passCost(plan)} RC`;
    const price = $("[data-rc-price]", cards[i]);
    if (price) price.textContent = rcPrice(passCost(plan));
    const monthly = $("[data-monthly]", cards[i]);
    if (monthly) monthly.textContent = DAILY_PASSES.filter(({ key }) => passDays[key]).map(({ key, name }) =>
      `${name}: ${tn(passDays[key], "{n} day in this patch", "{n} days in this patch")}${passLeft[key] ? t(", {n} more after it", { n: passLeft[key] }) : ""}`).join(" · ");
  });
  const bought = CALC_PASSES.map(({ key, name }) => [name, run.reduce((total, { plan }) => total + (plan[key] || 0), 0)]).filter(([, count]) => count);
  const totalRc = run.reduce((total, { plan }) => total + passCost(plan), 0);
  $("#calcBarRc").textContent = `${amount(totalRc)} RC`;
  $("#calcBarPrice").textContent = rcPrice(totalRc) || t("No passes picked yet");
  $("#calcBarPrice").title = bought.map(([name, count]) => `${count}× ${name}`).join("\n");
  const lastBc = run.at(-1).left.bc;
  $("#calcBarBc").textContent = `${amount(lastBc)} BC`;
  $("#calcBarBc").classList.toggle("short", lastBc < 0);
  const pulls = pullsDone(), { rate, first, last, average, averageCost, early, noPity } = pullStats(calc.pullKind, pulls);
  const pity = first === last ? `${first}` : `${first}–${last}`;
  const tone = early >= 0.66 ? "high" : early >= 0.33 ? "mid" : "low";
  const progress = Math.min(pulls, first) / first;
  $("#calcOdds").innerHTML = `<div class="calc-hero ${tone}">
      <small>${t("Chance before pity")}</small>
      <b>${(early * 100).toFixed(2)}%</b>
      <div class="calc-meter" role="img" aria-label="${t("{n} of {pity} pulls to pity", { n: pulls, pity })}"><span></span></div>
      <div class="calc-meter-note"><span>${pulls >= last ? t("Pity reached: guaranteed by pull {n}", { n: last }) : pulls >= first ? t("Pity can hit any pull now: guaranteed by pull {n}", { n: last }) : t("{n} to pity", { n: first - pulls })}</span><span>${t("{n}% per pull", { n: (rate * 100).toFixed(2).replace(/\.?0+$/, "") })}</span></div>
    </div>
    <div class="calc-stats">`
    + calcStat(t("Pity hits"), first === last ? `${Math.floor(pulls / first)}×` : `${Math.floor(pulls / last)}–${Math.floor(pulls / first)}×`, t("Every {pity} pulls · {n} to the next", { pity, n: first - pulls % first }))
    + calcStat(t("Expected"), tn(Math.round(average), "{n} pull"), t("About {n} BC", { n: amount(Math.round(averageCost / 10) * 10) }))
    + calcStat(t("Nearly Guaranteed"), tn(noPity, "{n} pull"), t("{n}% chance without pity", { n: NEARLY_SURE * 100 }))
    + `</div>`;
  $("#calcOdds .calc-meter span").style.width = `${progress * 100}%`;
}
// The rail above the belt: its thumb follows the belt, and dragging it or clicking its track scrolls the belt
function syncRail() {
  const belt = $(".calc-belt"), thumb = $(".calc-rail-thumb");
  if (!belt || !thumb) return;
  const share = Math.min(1, belt.clientWidth / belt.scrollWidth);
  thumb.style.width = `${share * 100}%`;
  thumb.style.left = `${belt.scrollWidth > belt.clientWidth ? belt.scrollLeft / belt.scrollWidth * 100 : 0}%`;
  $(".calc-rail").classList.toggle("full", share >= 1);
  document.querySelectorAll("[data-rail]").forEach(b => {
    b.disabled = b.dataset.rail < 0 ? belt.scrollLeft <= 1 : belt.scrollLeft >= belt.scrollWidth - belt.clientWidth - 1;
  });
}
// Phones keep the explanations closed, and only one patch open, so the page stays short
const calcPhone = matchMedia("(max-width:760px)");
const calcMore = (title, content) => `<details class="calc-more"${calcPhone.matches ? "" : " open"}><summary>${gameIcon("help")}${t(title)}</summary>${content}</details>`;
const calcNotes = notes => `<dl class="calc-info">${notes.map(([title, text]) => `<div><dt>${t(title)}</dt><dd>${localTimes(text)}</dd></div>`).join("")}</dl>`;
function ownedBox(now) {
  if (!now) return "";
  const today = calcToday(), day = dayNumber(today);
  // The days of the round running now, from its reset to the day before the next one
  const short = n => new Date(n * 864e5).toLocaleDateString(loc("en-GB"), { day: "numeric", month: "short", timeZone: "UTC" });
  const round = ({ key, name, weekly }) => {
    const from = roundDay(key, day), dates = t("Round: {from} – {to}", { from: short(from), to: short(from + (weekly ? 6 : 13)) });
    return `<label class="calc-check" title="${esc(dates)} · ${esc(localTimes(resetHourText(key, new Date((from + (weekly ? 7 : 14)) * 864e5).toISOString().slice(0, 10)), false))}"><input type="checkbox" data-round="${key}"${calc.owned.done?.[key] === from ? " checked" : ""}><span>${esc(name)}<small>${esc(dates)}</small></span></label>`;
  };
  const modes = ROUND_MODES.filter(mode => roundPay(now, mode, patchTime(now, today)));
  if (!modes.length) return "";
  return `<p class="calc-label">${t("Already done this round")}</p>
    <div class="calc-owned"><div class="calc-own-checks">${modes.map(round).join("")}</div></div>`;
}
// Events of earlier patches that are still running when this one starts (Time Trace spans two patches). They keep the id of the
// patch whose sheet pays them, so ticking one here or there is the same mark, and only that patch's income changes
function carriedEvents(patch, patches) {
  const own = new Set(patchEvents(patch).map(event => event.name.trim().toLowerCase()));
  return patches.filter(p => !p.collab && !p.forecast && p.start < patch.start).flatMap(p => patchEvents(p)
    .filter(event => event.end > p.end && event.end >= patch.start && !own.has(event.name.trim().toLowerCase()))
    .map(event => ({ ...event, carried: calcId(p) })));
}
// The menu behind the "Events List" button: the timed events of each patch, to tick the ones already done. An event with no reward left in the count
// (the sheet pays it all as permanent content) has nothing to take out, so it is not listed
function eventsMenu(patches) {
  const gainChips = gains => CURRENCIES.filter(c => gains[c.key]).map(c => `<span class="calc-ev-gain" title="${esc(coinTip(c))}">${calcIcon(c.art)}${amount(gains[c.key])}</span>`).join("");
  // An event that already ended is out of the count by itself, so Done and Skip are locked on it
  const today = calcToday(), ended = event => event.end < today;
  const toggle = (event, set, label, tip) => ended(event)
    ? `<button type="button" data-ev-set="${set}" disabled aria-pressed="false" title="${t("This event has ended: its rewards are already out of the count")}">${label}</button>`
    : `<button type="button" data-event="${esc(event.id)}" data-ev-set="${set}" title="${tip}" aria-pressed="${calc.doneEvents[event.id] === (set === "skip" ? "skip" : true)}">${label}</button>`;
  const row = event => `<div class="calc-ev${ended(event) ? " ended" : ""}${event.carried ? " carried" : ""}"><span>${esc(event.name)}<small>${t(ended(event) ? "Ended {date}" : "Ends {date}", { date: esc(event.end) })}${event.carried ? ` · ${t("from {patch}", { patch: esc(event.carried) })}` : ""}</small></span><span class="calc-ev-gains">${gainChips(event.gains)}</span><span class="calc-ev-state" role="group" aria-label="${esc(event.name)}">${toggle(event, "done", t("Done"), t("Already did it"))}${toggle(event, "skip", t("Skip"), t("Won't do it"))}</span></div>`;
  const group = (title, events) => events.length ? `<p class="calc-ev-group">${title}</p>${events.map(row).join("")}` : "";
  const sections = patches.filter(p => !p.collab && !p.forecast).map(p => ({ patch: p, events: [...patchEvents(p), ...carriedEvents(p, patches)].filter(event => CURRENCIES.some(c => event.gains[c.key])) })).filter(s => s.events.length);
  return `<dialog class="calc-events" id="calcEvents" aria-label="${t("Events List")}">
    <div class="calc-ev-head"><h2>${t("Events List")}</h2><button class="tool" type="button" data-events-close aria-label="${t("Close")}">✕</button></div>
    <p class="calc-hint">${strong(t("Mark each timed event as **Done** or **Skip** (you won't do it). Either way its rewards are taken out of that patch, so they aren't counted twice. The list follows the spreadsheet, so new, changed and removed events show up after each update."))}</p>
    ${sections.map(({ patch, events }) => `<section class="calc-ev-patch" data-ev-patch="${esc(calcId(patch))}">
      <h3>${esc(calcId(patch))}<small data-ev-count></small></h3>
      ${group(t("Recurring"), events.filter(e => e.recurring))}${group(t("Limited"), events.filter(e => !e.recurring))}
    </section>`).join("") || `<p class="calc-hint">${t("No events in the coming patches yet.")}</p>`}
  </dialog>`;
}
// "X done · Y skipped" for each patch in the menu, and the total on the button
function syncEvents() {
  const marked = {};
  document.querySelectorAll("#calcEvents [data-ev-patch]").forEach(section => {
    const rows = [...section.querySelectorAll(".calc-ev:not(.ended):not(.carried)")], mark = row => calc.doneEvents[row.querySelector("[data-event]").dataset.event];
    const done = rows.filter(row => mark(row) === true).length, skipped = rows.filter(row => mark(row) === "skip").length;
    marked[section.dataset.evPatch] = done + skipped;
    section.querySelectorAll("[data-ev-set][data-event]").forEach(button => button.setAttribute("aria-pressed", calc.doneEvents[button.dataset.event] === (button.dataset.evSet === "skip" ? "skip" : true)));
    section.querySelector("[data-ev-count]").textContent = ` · ${t("{n} of {total} done", { n: done, total: rows.length })}${skipped ? t(", {n} skipped", { n: skipped }) : ""}`;
  });
  // Each button counts only the events of its own patch
  document.querySelectorAll("[data-events-count]").forEach(count => { const n = marked[count.closest("[data-events-open]").dataset.eventsOpen]; count.textContent = n ? ` (${n})` : ""; });
}
function calculatorPage() {
  const option = (key, name, note, art) => `<label class="calc-check${art ? " has-icon" : ""}"><input type="checkbox" data-option="${key}"${calc[key] ? " checked" : ""}>${art ? calcIcon(art) : ""}<span>${esc(t(name))}<small>${esc(t(note))}</small></span></label>`;
  const tab = (key, name) => `<button class="tool${calc.tab === key ? " on" : ""}" type="button" data-calc-tab="${key}">${t(name)}</button>`;
  const margin = (tone, value, what) => `<div class="calc-margin ${tone}"><b>${value}</b><span>${t(what)}</span></div>`;
  const sideNav = (to, label) => `<button class="calc-side-nav" type="button" data-belt="${to}" aria-label="${t(label)}"${picked === calcId(to === "prev" ? patches[0] : patches.at(-1)) ? " disabled" : ""}><span aria-hidden="true">${to === "prev" ? "‹" : "›"}</span><small>${t(label)}</small></button>`;
  const today = calcToday(), patches = calcPlan(), picked = calc.pick = pickedId(patches);
  return `<div id="calc">
    <div class="calc-title">
      <div><h1>${t("Planner")}</h1><p class="sub">${t("Plan your Black Cards across patches. Same math as my {link}, made with Sidewayz.", { link: `<a href="${CALC_SHEET}" target="_blank" rel="noopener noreferrer">${t("Tickets Income spreadsheet")}</a>` })}</p></div>
      <div class="calc-top">
        <div class="calc-tabs">${tab("plan", "Planner")}${tab("pull", "Pull chance")}</div>
      </div>
      <div class="calc-bar"${calc.tab === "plan" ? "" : " hidden"}>
        <span class="calc-bar-item">${calcIcon(RC_ART)}<span><output id="calcBarRc"></output><small id="calcBarPrice"></small></span></span>
        <span class="calc-bar-item">${calcIcon(CURRENCIES[0].art)}<span><output id="calcBarBc"></output><small>${t("BC left after the last patch")}</small></span></span>
      </div>
    </div>
    <div data-calc-panel="plan"${calc.tab === "plan" ? "" : " hidden"}>
      <div class="calc-board">
        <section class="calc-card calc-balance">
          <div class="calc-head"><div><h3>${t("Starting balance")}</h3><p>${t("What you have right now")}</p></div></div>
          <div class="calc-start">${currencyGrid(calc.balance, (c, value) => numberBox(`data-balance="${c.key}"`, value, coinTip(c), c.key === "shard" ? 25 : 250))}</div>
          ${ownedBox(runningPatch(patches, today))}
          <div class="calc-checks">${option("calibration", "Calibration mode", "Counts each weapon at double cost")}${option("useVouchers", "Buy missing Shards with Vouchers", "120 Vouchers per 6★ Weapon Resonance Shard", CURRENCIES.find(c => c.key === "shard").art)}</div>
          <label class="calc-field calc-warzone"><span class="has-icon">${calcIcon(`assets/icons/warzone.png`)}${t("Warzone rank")}</span>
            <select data-warzone aria-label="${t("Warzone rank")}">${WARZONE_GRADES.map(grade =>
              `<option value="${grade[0]}|defending"${warzoneGrade(calc.warzone) === grade ? " selected" : ""}>${esc(t("{squad} · {n}", { squad: t(grade[0]), n: amount(warzonePay(grade, "defending")) }))}</option>`).join("")}</select>
            <small>${t("Trade Vouchers a week for keeping your place in the squad (Defending), with its Mission Rewards")}</small></label>
          <button class="tool calc-clear" type="button" data-calc-clear>${t("Clear all")}</button>
        </section>
        <div class="calc-center">
          ${sideNav("prev", "Previous patch")}
          <section class="calc-card calc-stage">
            <div class="calc-rail">
              <button class="calc-rail-step" type="button" data-rail="-1" aria-label="${t("Scroll the patches back")}">‹</button>
              <div class="calc-rail-track" title="${t("Each stop shows the BC left after that patch. Pick one to plan it.")}"><span class="calc-rail-thumb"></span></div>
              <button class="calc-rail-step" type="button" data-rail="1" aria-label="${t("Scroll the patches forward")}">›</button>
            </div>
            <div class="calc-belt"><div class="calc-track" role="tablist" aria-label="${t("Patches")}">${patches.map(p => patchStop(p, today, calcId(p) === picked)).join("")}</div></div>
            ${patches.map(p => patchCard(p, today, calcId(p) === picked)).join("")}
          </section>
          ${sideNav("next", "Next patch")}
        </div>
        <section class="calc-card calc-final">
          <div class="calc-final-head"><h3>${t("Final balance")}</h3><button class="tool" type="button" data-calc-export>${t("Export image")}</button></div>
          <div class="calc-final-list"><div class="calc-final-icons calc-final-coins" aria-hidden="true">${CURRENCIES.map(c => `<span class="calc-final-coin" title="${esc(coinTip(c))}">${calcIcon(c.art)}</span>`).join("")}</div>${patches.map(p => finalRow(p, calcId(p) === picked)).join("")}</div>
        </section>
      </div>
      <div class="calc-notes">
        ${calcMore("How it's calculated", `<section class="calc-card">${calcNotes([
          ["Worst-case costs", t("A frame counts as 60/60 pulls (15,000) and a weapon as 30/30 (7,500). Its rank, S or A, comes from the spreadsheet, or from the forecast for later patches.")],
          ["Current patch", t("Dailies shrink with the days left, weeklies with the Monday resets left, Norman Revival Plan and Clash Reflection with their own resets left (every other Thursday, taking turns), and timed events leave after their last day. Today's dailies and running events count in full, even if you already collected them. Every reset happens at 05:00 UTC.")],
          ["Daily passes", t(`Monthly Pass A and C and the Weapon Resonance bundle pay part when bought and the rest once a day for 30 days. A second copy of the same pass adds 30 more days, not more per day. Days that don't fit move to the next patch. Serum and other rewards the calculator doesn't track are left out.`) + " " + t("In the patch running now, \"Already bought on\" is the day the first copy was bought: it costs nothing here and only its days left count.")],
          ["Tactical Assessment", t(`Basic Intel is free and counts in every patch. Encrypted and Top-Secret Pass pay their rewards over levels 1 to {top}. Type the level you have reached in each patch's card: Basic Intel and a pass bought in that patch pay only the levels above it, so use 0 for a patch you start from scratch.`, { top: INTEL_TOP })],
          ["Already bought", t("A daily pass bought before today pays only its days still to come, and they run before any copy planned now: set the day in its row in the first patch card. A round of Warzone, Phantom Pain Cage, Norman Revival Plan or Clash Reflection that already reset can still be played, so it counts as income left until you tick it as done. A Warzone round ticked as done still counts its rank reward, which arrives only when it closes on Sunday at 18:00 UTC; from then on the round leaves the income, done or not.")],
          ["Patch income", t("Only the highest difficulty of each mode counts.")],
          ["Warzone rank", t("Warzone pays Trade Vouchers by your squad and where you finish in it, every week. Pick your squad under the starting balance to count what it pays for keeping your place in it (Defending, from the game's Grade Reward screen, levels 80 to 120), plus the Trade Vouchers of the squad's Mission Rewards, which pay for reaching score goals in each run. Elite is the amount the spreadsheet counts.")],
          ["RC prices", t("From Codashop ({us} · {br}) on {date}: the cheapest mix of its packs, at the lowest price each pack is listed for. They change often, so treat them as an estimate.", { us: `<a href="${RC_STORE.USD}" target="_blank" rel="noopener noreferrer">US</a>`, br: `<a href="${RC_STORE.BRL}" target="_blank" rel="noopener noreferrer">${t("Brazil")}</a>`, date: RC_PRICES_DATE })]
        ])}</section>`)}
        ${calcMore("Predicted patches", `<section class="calc-card">
          <p class="calc-text">${t("The calculator always looks 9 patches past the last one in the spreadsheet. Each of them repeats the same period of the year before, with no collabs and no one-off compensation. Expect this much variation per patch:")}</p>
          <div class="calc-margins">
            ${margin("low", "±5%", "Black Cards (±510) and C.U.B. Tickets")}
            ${margin("mid", "±20-30%", "Vouchers, Construct Tickets and Shards")}
            ${margin("high", "±50%+", "Limited and Weapon Tickets, which depend on each year's events")}
          </div>
          <p class="calc-text">${t("Over a full year, Black Cards stay within about ±3.5% (±3,200). Based on how far 8 real patches landed from the same period a year before.")}</p>
        </section>`)}
      </div>
    </div>
    ${eventsMenu(patches)}
    <div class="calc-pull-page" data-calc-panel="pull"${calc.tab === "pull" ? "" : " hidden"}>
      <section class="calc-card">
        <div class="calc-fields calc-pull">
          <label class="calc-field"><span>${t("Banner")}</span><select data-pull-kind aria-label="${t("Banner")}">${Object.keys(PULL_ODDS).map(k => `<option${k === calc.pullKind ? " selected" : ""}>${esc(k)}</option>`).join("")}</select></label>
          <label class="calc-field"><span>${t("Pulls")}</span>${numberBox("data-pulls", pullsDone(), t("Pulls"))}</label>
        </div>
        ${FATE_BANNERS.includes(calc.pullKind) ? `<label class="calc-check"><input type="checkbox" data-fate="${esc(calc.pullKind)}"${calc.fate[calc.pullKind] ? " checked" : ""}><span>Fate<small>${t("1.5% base and a pity drawn between 80 and 100 pulls")}</small></span></label>` : ""}
        <div class="calc-quick" aria-label="${t("Quick pulls")}"><button class="tool" type="button" data-pulls-add="10">+10</button><button class="tool" type="button" data-pulls-add="30">+30</button><button class="tool" type="button" data-pulls-add="pity">${t("To pity")}</button><button class="tool" type="button" data-pulls-add="0">${t("Clear")}</button></div>
        <div class="calc-odds" id="calcOdds"></div>
      </section>
      ${calcMore("What the numbers mean", `<section class="calc-card">${calcNotes([
        ["Chance before pity", t("The odds of getting it from luck alone. It stops growing one pull before pity, because the next pull is guaranteed.")],
        ["Pity hits", t("How many times pity triggers in these pulls if luck never comes first. Getting it early restarts the count.")],
        ["Expected", t("What one copy takes on average once pity is counted, at 250 BC per pull.")],
        ["Nearly Guaranteed", t("How many pulls a {n}% chance would take if pity didn't exist.", { n: NEARLY_SURE * 100 })],
        ["Fate banners", t("Fate pools have a 1.5% base rate (1.9% with the guarantee) and a guarantee drawn at random between 80 and 100 pulls, so each of those values is counted as equally likely. Pulls are kept apart for each banner, and the Fate version of a pool counts on its own.")],
        ["Method", t("The rate is treated as flat until pity. Expected and Nearly Guaranteed adapt {link} from Warframe.", { link: `<a href="${ODDS_METHOD}" target="_blank" rel="noopener noreferrer">${t("FINNER's numbers")}</a>` })]
      ])}</section>`)}
    </div>
  </div>`;
}
// Redraws the planner where it was: the page, the belt and the final balance keep their scroll
function redrawCalc() {
  const top = scrollY;
  route();
  scrollTo(0, top);
}
$("#main").addEventListener("input", e => {
  const el = e.target;
  if (!el.closest("#calc")) return;
  const { balance, plan, option, own, state, round, researched } = el.dataset;
  if (balance) calc.balance[balance] = whole(el.value);
  else if (researched) {
    // Typed in a card, it replaces what carried over to that patch, and carries on from there. Empty goes back to the carried value.
    // A count at the pity or above isn't possible
    const plans = (calc.plans[el.closest(".calc-patch").dataset.id] ||= {}), max = Number(el.max);
    if (el.value === "") delete plans[researchedKey(researched)];
    else plans[researchedKey(researched)] = Math.min(whole(el.value), max);
    if (whole(el.value) > max) el.value = max;
  }
  else if (state) {
    // One checkbox per paid tier, to buy in that patch
    (calc.plans[el.closest(".calc-patch").dataset.id] ||= {})[state] = Number(el.checked);
    saveCalc();
    return redrawCalc();
  }
  else if (plan) {
    const id = el.closest(".calc-patch").dataset.id;
    (calc.plans[id] ||= {})[plan] = el.type === "checkbox" ? Number(el.checked) : plan === "level" ? Math.min(whole(el.value), INTEL_TOP) : whole(el.value);
    // A daily pass picked 0 times has no bought copy: its date box is locked until a copy is picked
    const dateBox = el.closest(".calc-pass")?.querySelector("input[data-own]");
    if (dateBox) dateBox.disabled = !calc.plans[id][plan];
  }
  else if (own && el.type === "date") {
    calc.owned[own] = el.value && el.value <= calcToday() ? el.value : "";
    document.querySelectorAll(`#calc input[type=date][data-own="${own}"]`).forEach(box => { if (box !== el) box.value = calc.owned[own]; });
  }
  else if ("login" in el.dataset) {
    // The last day claimed in the Daily Log-in calendar, as of today. Empty forgets it, and the plan assumes the spreadsheet calendar
    const day = Math.min(whole(el.value), LOGIN_DAYS);
    if (day) calc.owned.login = { day, on: calcToday() };
    else delete calc.owned.login;
    if (whole(el.value) > LOGIN_DAYS) el.value = LOGIN_DAYS;
  }
  else if (round) {
    // Ticked for this round only: the day its reset fell on is what is kept, so the next round starts unticked
    (calc.owned.done ||= {})[round] = el.checked ? roundDay(round, dayNumber(calcToday())) : 0;
    saveCalc();
    return redrawCalc();
  }
  else if (el.dataset.fate) {
    // The switch of a pool is the same one in every card and in the Pull chance tab. Costs and the pity shown follow it
    calc.fate[el.dataset.fate] = el.checked;
    saveCalc();
    return redrawCalc();
  }
  else if (option) calc[option] = el.checked;
  else if ("warzone" in el.dataset) {
    // The income of every patch card changes with it
    calc.warzone = `${warzoneGrade(el.value)[0]}|defending`;
    saveCalc();
    return redrawCalc();
  }
  else if ("pullKind" in el.dataset) {
    // The Fate switch only shows for the construct pools, and the count shown belongs to the banner picked
    calc.pullKind = el.value;
    saveCalc();
    return redrawCalc();
  }
  else if ("pulls" in el.dataset) {
    calc.pullsBy[pullKey(calc.pullKind)] = whole(el.value);
  }
  saveCalc();
  showCalc();
});
// Pull chance shortcuts: add pulls, jump to the pity, or clear
$("#main").addEventListener("click", e => {
  const add = e.target.closest?.("[data-pulls-add]");
  if (!add) return;
  const by = add.dataset.pullsAdd;
  const pulls = by === "pity" ? pullStats(calc.pullKind, 0).first : by === "0" ? 0 : pullsDone() + Number(by);
  calc.pullsBy[pullKey(calc.pullKind)] = pulls;
  $("#calc [data-pulls]").value = pulls || "";
  saveCalc();
  showCalc();
});
// A level over the top shows as the top once the box is left
$("#main").addEventListener("change", e => {
  if (e.target.matches?.('#calc [data-plan="level"]') && Number(e.target.value) > INTEL_TOP) e.target.value = INTEL_TOP;
});
// Moves the pick one stop along the belt: -1 back, 1 forward
function stepBelt(by, focus) {
  const stops = [...document.querySelectorAll(".calc-stop")], at = stops.findIndex(s => s.dataset.pick === calc.pick);
  const next = stops[Math.min(Math.max((at < 0 ? 0 : at) + by, 0), stops.length - 1)];
  if (next) pickPatch(next.dataset.pick, focus);
}
// A drag on the belt that just ended: the click that follows it is not a pick
let beltDragged = false;
$("#main").addEventListener("click", e => {
  if (beltDragged && e.target.closest(".calc-belt")) {
    beltDragged = false;
    return;
  }
  const tab = e.target.closest("[data-calc-tab]"), stop = e.target.closest("[data-pick]"), nav = e.target.closest("[data-belt]");
  const step = e.target.closest("[data-step]"), copy = e.target.closest("[data-calc-copy]"), rail = e.target.closest("[data-rail]");
  const evSet = e.target.closest("[data-ev-set]");
  if (evSet) {
    // Done and Skip are exclusive, and pressing the lit one clears it
    const id = evSet.dataset.event, mark = evSet.dataset.evSet === "skip" ? "skip" : true;
    if (calc.doneEvents[id] === mark) delete calc.doneEvents[id];
    else calc.doneEvents[id] = mark;
    saveCalc();
    showCalc();
  }
  if (e.target.closest("[data-events-open]")) {
    const menu = $("#calcEvents"), id = e.target.closest("[data-events-open]").dataset.eventsOpen;
    // The list opens on the patch of the card that asked for it, not on the others
    menu?.querySelectorAll("[data-ev-patch]").forEach(section => { section.hidden = section.dataset.evPatch !== id; });
    if (menu && !menu.open) menu.showModal();
  }
  // The close button, or a click on the backdrop (which lands on the dialog itself)
  if (e.target.closest("[data-events-close]") || e.target.id === "calcEvents") $("#calcEvents").close();
  // Folding the passes holds for every patch card, and across visits
  if (e.target.closest("[data-calc-passes]")) {
    calc.hidePasses = !calc.hidePasses;
    saveCalc();
    document.querySelectorAll("[data-calc-passes]").forEach(button => {
      button.setAttribute("aria-expanded", !calc.hidePasses);
      button.title = t(calc.hidePasses ? "Show passes" : "Hide passes");
      $("[data-pass-count]", button).textContent = passCount(calc.plans[button.closest(".calc-patch").dataset.id] || {});
      button.nextElementSibling.hidden = calc.hidePasses;
    });
  }
  if (stop) pickPatch(stop.dataset.pick);
  if (nav) stepBelt(nav.dataset.belt === "next" ? 1 : -1);
  if (rail) {
    const belt = $(".calc-belt");
    belt.scrollBy({ left: Number(rail.dataset.rail) * belt.clientWidth * 0.8, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
  }
  if (step) {
    const box = step.parentElement.querySelector("input");
    box.value = Math.max(0, whole(box.value) + Number(step.dataset.step)) || "";
    box.dispatchEvent(new Event("input", { bubbles: true }));
  }
  if (copy) {
    const id = copy.closest(".calc-patch").dataset.id, plan = { ...calc.plans[id] };
    // Plans saved while the rank could still be picked by hand carry it
    delete plan.rank;
    // The level is where each patch starts, so it isn't repeated
    delete plan.level;
    for (const key in plan) if (key.startsWith("r_")) delete plan[key];
    const patches = calcPlan().filter(p => !p.collab);
    for (const patch of patches.slice(patches.findIndex(p => calcId(p) === id) + 1)) calc.plans[calcId(patch)] = { ...plan };
    saveCalc();
    redrawCalc();
  }
  // Clears only the picked patch. Daily pass dates stay, since every card shares them
  const clearPatch = e.target.closest("[data-calc-clear-patch]");
  if (clearPatch) {
    const id = clearPatch.closest(".calc-patch").dataset.id;
    delete calc.plans[id];
    saveCalc();
    redrawCalc();
  }
  if (tab) {
    calc.tab = tab.dataset.calcTab;
    saveCalc();
    document.querySelectorAll("[data-calc-tab]").forEach(b => b.classList.toggle("on", b === tab));
    document.querySelectorAll("[data-calc-panel]").forEach(panel => { panel.hidden = panel.dataset.calcPanel !== calc.tab; });
    $(".calc-bar").hidden = calc.tab !== "plan";
    if (calc.tab === "plan") { centerStop(false); syncRail(); }
  }
  const exportButton = e.target.closest("[data-calc-export]");
  if (exportButton) exportCalc(exportButton);
  if (!e.target.closest("[data-calc-clear]")) return;
  // Folded passes are a way of viewing the page, not part of the plan, so they stay as they were
  calc = { ...newCalc(), hidePasses: calc.hidePasses };
  saveCalc();
  route();
});
// Arrow keys walk the belt, as in any row of tabs
$("#main").addEventListener("keydown", e => {
  if (!e.target.matches(".calc-stop")) return;
  const by = { ArrowLeft: -1, ArrowRight: 1, Home: -Infinity, End: Infinity }[e.key];
  if (!by) return;
  e.preventDefault();
  stepBelt(by, true);
});
$("#main").addEventListener("scroll", e => { if (e.target.matches?.(".calc-belt")) syncRail(); }, true);
addEventListener("resize", syncRail);
// The mouse wheel scrolls the belt sideways while the pointer is on it
$("#main").addEventListener("wheel", e => {
  const belt = e.target.closest?.(".calc-belt");
  if (!belt || belt.scrollWidth <= belt.clientWidth || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  const max = belt.scrollWidth - belt.clientWidth;
  if ((e.deltaY < 0 && belt.scrollLeft <= 0) || (e.deltaY > 0 && belt.scrollLeft >= max)) return;
  e.preventDefault();
  belt.scrollLeft += e.deltaY * (e.deltaMode === 1 ? 40 : 1);
}, { passive: false });
// A mouse can drag the belt sideways, and drag the rail's thumb or click its track. Touch keeps the browser's own swipe
let beltDrag = null;
$("#main").addEventListener("pointerdown", e => {
  if (e.pointerType !== "mouse" || e.button !== 0) return;
  const belt = $(".calc-belt"), track = e.target.closest?.(".calc-rail-track");
  if (track) {
    const thumb = $(".calc-rail-thumb"), rect = track.getBoundingClientRect();
    if (e.target !== thumb) belt.scrollLeft = ((e.clientX - rect.left) / rect.width) * belt.scrollWidth - belt.clientWidth / 2;
    beltDrag = { belt, x: e.clientX, left: belt.scrollLeft, scale: -belt.scrollWidth / rect.width, moved: true, rail: true };
  } else if (e.target.closest?.(".calc-belt")) beltDrag = { belt, x: e.clientX, left: belt.scrollLeft, scale: 1, moved: false };
  else return;
  beltDrag.belt.classList.add("dragging");
  e.preventDefault();
});
addEventListener("pointermove", e => {
  if (!beltDrag) return;
  const dx = e.clientX - beltDrag.x;
  if (!beltDrag.moved && Math.abs(dx) < 6) return;
  beltDrag.moved = true;
  beltDrag.belt.scrollLeft = beltDrag.left - dx * beltDrag.scale;
});
addEventListener("pointerup", () => {
  if (!beltDrag) return;
  beltDragged = beltDrag.moved && !beltDrag.rail;
  beltDrag.belt.classList.remove("dragging");
  beltDrag = null;
  // Nothing was under the pointer to click (it left the belt): the flag must not eat the next real click
  setTimeout(() => { beltDragged = false; }, 0);
});
/* ---------- patch card: the patch running now on the home, with its dates, resets and income, and the next one, from calculator-data.js ---------- */
// Full sprites of a patch's frame, from the game (api.huaxu.app, the "image" of each character). A frame without one shows its Awaken portrait
const FRAME_SPRITES = { "Leia: Fortunaster": "assets/characters/leia-fortunaster/Sprite - Leia Fortunaster.webp" };
// Weekly hours of the Warzone, in UTC: open from Monday 5:00 to Sunday 18:00 (the schedule in data/modes-data.js, which the home doesn't load).
// Global patch notes: Soaring Beyond set the Battle Phase to Monday 7:00 - Sunday 20:00 UTC, and Through the Tide Home moved the server
// reset 2 hours earlier from 2025-09-22, War Zone included (docs/patch-notes-global.md). 18:00 UTC is 15:00 in Brasília
const WARZONE_HOURS = { open: 5, close: 18 };
const HOUR = 36e5, DAY = 864e5;
// The moment a patch ends: the hour of its poster ("endTime", UTC) on its last day, or else the daily reset after that day
const patchEndsAt = p => p.endTime ? Date.parse(`${p.end}T${p.endTime}:00Z`) : (dayNumber(p.end) + 1) * DAY + 5 * HOUR;
// The patch running now and the one after it. Between the end of one and the start of the next, only the next one shows
function patchPair(now = Date.now()) {
  const list = CALC_PATCHES.filter(p => p.patch && !p.collab), today = calcToday();
  const at = list.findIndex(p => p.start <= today && now < patchEndsAt(p));
  const current = at >= 0 ? list[at] : null;
  return { current, next: current ? list[at + 1] : list.find(p => p.start > today) };
}
// "14d 17h 15m", or with seconds when asked; a moment already past gives "now"
function countdown(ms, seconds = false) {
  if (ms <= 0) return t("now");
  const s = Math.floor(ms / 1e3), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
  return [d && `${d}d`, (d || h) && `${h}h`, `${m}m`, seconds && `${s % 60}s`].filter(Boolean).join(" ");
}
// Dates of the patch card as numbers only: 12/16/2026 (the visitor's language decides the order)
const NUM_DATE = { year: "numeric", month: "2-digit", day: "2-digit" };
const numDate = iso => new Date(`${iso}T12:00:00Z`).toLocaleDateString(loc("en-US"), { ...NUM_DATE, timeZone: "UTC" });
// A moment as the visitor's own date and hour, with the UTC time on hover
function exactTime(ms) {
  const at = new Date(ms), utc = at.toLocaleString("en-US", { ...NUM_DATE, hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "UTC" });
  return `<time datetime="${at.toISOString()}" title="${esc(`${utc} UTC`)}">${esc(at.toLocaleString(loc("en-US"), { ...NUM_DATE, ...CLOCK }))}</time>`;
}
// The same moment as plain text for a tooltip: the visitor's own date and hour, then UTC
function exactText(ms) {
  const at = new Date(ms), utc = at.toLocaleString("en-US", { ...NUM_DATE, hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "UTC" });
  return `${at.toLocaleString(loc("en-US"), { ...NUM_DATE, ...CLOCK })} (${utc} UTC)`;
}
// The rewards a mode's chip shows for one round: Black Cards, tickets and vouchers (no shards)
const ROUND_COINS = CURRENCIES.filter(c => c.key !== "shard");
// Warzone's Trade Vouchers depend on the squad and the place in it, so its chip shows the range: the game's Grade Reward screen
// (WARZONE_GRADES), with each squad's Mission Rewards, pays from 285 (Elite, Defending) to 1,500 (Legend, Defending): the chip shows that range. Its Black Cards come from
// the weekly missions, whatever the rank (modes-data.js), and stay as the Planner counts them
const WARZONE_VOUCHERS = (all => [Math.min(...all), Math.max(...all)])(WARZONE_GRADES.flatMap(grade => Object.keys(grade[1]).map(result => warzonePay(grade, result))));
const roundRange = (key, pay) => key === "warzone" ? { ...pay, voucher: WARZONE_VOUCHERS } : pay;
// The resets of the card: each with its name, the moment it comes, and its art. A mode's chip ("mode") also carries what one round
// pays in this patch (roundPay, as the Planner counts it) and, when "at" is its deadline, the moment its last 24 hours begin, unless the
// round is already ticked as done in the Planner
function patchTimers(current, now = Date.now()) {
  const today = dayNumber(calcToday()), monday = roundDay("warzone", today);
  const at = (day, hour) => day * DAY + hour * HOUR;
  const warzoneOpen = now >= at(monday, WARZONE_HOURS.open) && now < at(monday + 6, WARZONE_HOURS.close);
  const fortnightly = FORTNIGHTLY.map(mode => {
    const resetDay = modeRound(mode.key).end + 1, iso = new Date(resetDay * DAY).toISOString().slice(0, 10);
    return { name: t("{mode} reset", { mode: mode.name }), at: at(resetDay, resetHour(mode.key, iso)), art: mode.art,
      href: modeLive(mode.key) && modeHref(mode.key), mode: mode.key, deadline: true,
      count: [t("Round {n}", { n: amount((resetDay - 14 - dayNumber(ROUND_DEBUT[mode.key])) / 14 + 1) }),
        t("Rounds since the mode's debut on the China server ({date}), every 14 days: the first round was round 1", { date: ROUND_DEBUT[mode.key] })] };
  });
  const time = current && patchTime(current, calcToday());
  return [
    current && { name: t("Patch ends"), at: patchEndsAt(current), main: true },
    { name: t("Daily reset"), at: at(today + 1, 5), seconds: true, art: `${CALC_ART}/mode-daily.png`,
      count: [t("Day {n}", { n: amount(today - CN_LAUNCH + 1) }), t("Days since the China launch (2019-12-05): the launch day was day 1")] },
    { name: t("Weekly reset"), at: at(monday + 7, 5), art: `${CALC_ART}/mode-weekly.png`, cls: "pc-weekly",
      count: [t("Week {n}", { n: amount((monday - CN_LAUNCH_MONDAY) / 7 + 1) }), t("Weeks since the China launch (2019-12-05): the launch week was week 1")] },
    { name: t(warzoneOpen ? "Warzone closes" : "Warzone opens"), at: warzoneOpen ? at(monday + 6, WARZONE_HOURS.close) : at(now < at(monday, WARZONE_HOURS.open) ? monday : monday + 7, WARZONE_HOURS.open),
      art: `assets/icons/warzone.png`, href: modeLive("warzone") && modeHref("warzone"), mode: "warzone", deadline: warzoneOpen },
    { name: t("{mode} reset", { mode: "Phantom Pain Cage" }), at: at(monday + 7, 5), art: `${CALC_ART}/mode-ppc.png`, href: modeLive("ppc") && modeHref("ppc"), mode: "ppc", deadline: true },
    ...fortnightly
  ].filter(Boolean).map(timer => {
    const mode = timer.mode && ROUND_MODES.find(m => m.key === timer.mode);
    if (!mode) return timer;
    const done = calc.owned.done?.[mode.key] === roundDay(mode.key, today);
    return { ...timer, modeName: mode.name, pay: roundRange(mode.key, time && roundPay(current, mode, time)), alertAt: timer.deadline && !done ? timer.at - DAY : 0 };
  });
}
// One round's rewards under a mode's countdown. A reward that depends on the rank is a [least, most] pair, shown as "225–1,200"
function roundCoins(pay, modeName) {
  const coins = ROUND_COINS.map(c => [c, [pay?.[c.key] || 0].flat().map(Math.round)]).filter(([, n]) => n.at(-1) > 0);
  return coins.length ? `<span class="pc-pay" title="${esc(t("{mode}: rewards per round", { mode: modeName }))}">${coins.map(([c, n]) =>
    `<span title="${esc(n.length > 1 ? t("{name}: depends on your rank", { name: coinTip(c) }) : coinTip(c))}">${pic(c.art, `alt="${esc(coinTip(c))}"`)}${n.map(amount).join("–")}</span>`).join("")}</span>` : "";
}
// Days and weeks of the game since the China launch (2019-12-05, a Thursday): the day counts from 1 on the launch day, and the week from 1 in
// the Monday week the launch fell in, each turning over at the 05:00 UTC reset
const CN_LAUNCH = dayNumber("2019-12-05"), CN_LAUNCH_MONDAY = CN_LAUNCH - 3;
// The fortnightly modes count their rounds from the debut of the mode on the CN server (CN history in roadmap-data.js: Norman Revival Plan
// permanent on 2021-02-25, Clash Reflection on 2023-06-08); each reset of ours falls a whole number of fortnights after that day
const ROUND_DEBUT = { nrp: "2021-02-25", clash: "2023-06-08" };
const timerChip = ({ name, at, seconds, art, href, main, cls, modeName, pay, alertAt, count }) => {
  const tag = href ? "a" : "div", alert = alertAt > 0 && Date.now() >= alertAt;
  return `<${tag} class="pc-time${main ? " main" : ""}${cls ? ` ${cls}` : ""}${alert ? " pc-due" : ""}" title="${esc(exactText(at))}"${href ? ` href="${esc(href)}"` : ""}${alertAt > Date.now() ? ` data-alert="${alertAt}"` : ""}>${art ? `<span class="pc-time-art">${pic(art)}</span>` : ""}
    <span class="pc-time-tx"><small title="${esc(name)}">${esc(name)}</small><span class="pc-time-row"><b data-until="${at}"${seconds ? " data-sec" : ""}>${countdown(at - Date.now(), seconds)}</b>${alert ? `<em class="pc-alert" title="${esc(`${t("Less than 24h left to play {mode}", { mode: modeName })}. ${t("Ticking it as done in the Planner hides this")}`)}">${esc(t("Under 24h left"))}</em>` : ""}</span>${modeName ? roundCoins(pay, modeName) : ""}</span>${count ? `<span class="pc-count" title="${esc(count[1])}">${esc(count[0])}</span>` : ""}</${tag}>`;
};
// "11/05/2026 – 12/16/2026"
const patchSpan = p => `${numDate(p.start)} – ${numDate(p.end)}`;
// The frame of a patch: its sprite (or portrait), name and badges, linking to its construct page
function patchFrame(name, label) {
  if (!CONSTRUCTS[name]) return "";
  const [, element, type, , effect] = CONSTRUCTS[name], [who, ...frame] = name.split(": ");
  const art = FRAME_SPRITES[name], badge = (group, value) => value ? `<span class="pc-badge" title="${esc(t(value))}"><span class="chip-icon">${filterIcon(group, value)}</span>${esc(t(value))}</span>` : "";
  return `<a class="pc-frame${art ? "" : " pc-portrait"}" href="${characterHref(name)}" style="--c:${TILE_COLOR[element] || "#5a5a62"}">
    <span class="pc-frame-tx"><small class="pc-kicker">${esc(label)}</small><b>${esc(who)}${frame.length ? `<span>: ${esc(frame.join(": "))}</span>` : ""}</b>
      <span class="pc-badges">${badge("Class", type)}${badge("Element", element)}${badge("Effect", effect)}</span></span>
    <span class="pc-frame-art">${pic(art || constructPortrait(name))}</span></a>`;
}
// The next patch's frame inside its card (over the patch banner): one line with its name and badges, linking to its construct page
function nextConstruct(name) {
  if (!CONSTRUCTS[name]) return "";
  const [, element, type, , effect] = CONSTRUCTS[name], [who, ...frame] = name.split(": ");
  const badge = (group, value) => value ? `<span class="pc-badge" title="${esc(t(value))}"><span class="chip-icon">${filterIcon(group, value)}</span>${esc(t(value))}</span>` : "";
  return `<a class="pc-nc" href="${characterHref(name)}"><small class="pc-kicker">${t("Next construct")}</small><b>${esc(who)}${frame.length ? `<span>: ${esc(frame.join(": "))}</span>` : ""}</b>
    <span class="pc-badges">${badge("Class", type)}${badge("Element", element)}${badge("Effect", effect)}</span></a>`;
}
// The preview livestream of the next patch (live in calculator-data.js), under its name: a countdown before it, a LIVE NOW
// badge while it runs and the replay after it. The card's ticker draws it again when the countdown runs out, so it changes by itself
function patchLive(next) {
  const live = next.live;
  if (!live) return "";
  const start = Date.parse(live.start), end = Date.parse(live.end), now = Date.now();
  // The livestreams are on YouTube: its logo before the text, as the YouTube button of the Team Builder
  const link = text => `<a href="${esc(live.url)}" target="_blank" rel="noopener"><svg class="pc-yt" viewBox="0 0 24 17" aria-hidden="true"><path d="M23.5 2.7A3 3 0 0 0 21.4.5C19.5 0 12 0 12 0S4.5 0 2.6.5A3 3 0 0 0 .5 2.7C0 4.6 0 8.5 0 8.5s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8z"/><path fill="#fff" d="m9.6 12.1 6.2-3.6-6.2-3.6z"/></svg>${esc(text)} ›</a>`;
  if (now >= end) return `<p class="pc-live">${link(t("Watch the preview livestream replay"))}</p>`;
  if (now >= start) return `<p class="pc-live on"><span hidden data-until="${end}"></span><span class="pc-live-dot">${t("LIVE NOW")}</span>${esc(t("Preview livestream"))} ${link(t("Watch live"))}</p>`;
  return `<p class="pc-live">${esc(t("Preview livestream"))} ${exactTime(start)} · ${t("in")} <b data-until="${start}">${countdown(start - now)}</b> ${link(t("Watch on YouTube"))}</p>`;
}
// The gift codes of the preview livestream (codes in calculator-data.js), redeemed in the game profile: shown until they expire.
// Each code copies on click (data-copy, handled with the other copy buttons)
function patchCodes(next) {
  const c = next.codes;
  if (!c || Date.now() > Date.parse(c.until)) return "";
  return `<div class="pc-codes"><p class="pc-sub">${t("Livestream gift codes")} <small>${t("Redeem in the game profile")} · ${t("until {date}", { date: numDate(c.until.slice(0, 10)) })} 23:59 UTC</small></p>
    <div class="pc-code-list">${c.list.map(([code]) => `<span class="pc-code"><b>${esc(code)}</b><button type="button" data-copy="${esc(code)}">${t("Copy")}</button></span>`).join("")}</div>
    <p class="pc-reward">${esc(c.reward)}</p></div>`;
}
function homePatch() {
  const pair = patchPair(), current = pair.current && withWarzone(pair.current), { next } = pair;
  if (!current && !next) return "";
  let now = "";
  if (current) {
    const today = calcToday(), time = patchTime(current, today), timers = patchTimers(current);
    // What the patch pays in all, and what can still be earned from today: the same numbers as the Planner
    const left = basicIntel(incomeLeft(current, today), levelOf(current));
    const coins = CURRENCIES.filter(c => current.gains[c.key]).map(c => `<div class="pc-coin" title="${esc(coinTip(c))}">${pic(c.art, `alt="${esc(coinTip(c))}"`)}
      <span><b>${amount(current.gains[c.key])}</b><small>${t("{n} left", { n: amount(left[c.key] || 0) })}</small></span></div>`).join("");
    now = `<article class="pcard pc-now">
      ${current.banner ? `<span class="pc-bg" aria-hidden="true">${pic(current.banner, 'alt="" loading="eager" fetchpriority="high"')}</span>` : ""}
      <div class="pc-head"><small class="pc-kicker">${t("Current patch")}</small>
        <h2 class="pc-name">${esc(current.patch)}${current.version ? ` <span class="pc-ver">v${esc(current.version)}</span>` : ""}</h2>
        <p class="pc-span">${patchSpan(current)}${time ? ` · ${t("day {n} of {total}", { n: time.day, total: time.days })}` : ""}</p></div>
      ${timers.filter(timer => timer.main).map(timer => `<div class="pc-ends">${timerChip(timer)}</div>`).join("")}
      <div class="pc-times">${timers.filter(timer => !timer.main).map(timerChip).join("")}</div>
      <div class="pc-income"><p class="pc-sub">${t("Free income this patch")} <a href="/calculator">${t("Plan it in the Planner")} ›</a></p><div class="pc-coins">${coins}</div></div>
    </article>`;
  }
  const nextCard = next ? `<article class="pcard pc-next">
      ${next.banner ? `<span class="pc-bg" aria-hidden="true">${pic(next.banner)}</span>` : ""}
      <div class="pc-head"><small class="pc-kicker">${t("Next patch")}</small>
        <h2 class="pc-name">${esc(next.patch)}${next.version ? ` <span class="pc-ver">v${esc(next.version)}</span>` : ""}</h2>
        <p class="pc-span">${t("Starts {date}", { date: numDate(next.start) })}${next.predicted ? ` · ${t("expected")}` : ""}${current ? ` · ${t("in")} <b class="pc-in" data-until="${patchEndsAt(current)}">${countdown(patchEndsAt(current) - Date.now())}</b>` : ""}</p>
        ${nextConstruct(next.frame)}
        ${patchLive(next)}${patchCodes(next)}</div>
    </article>` : "";
  const frames = current ? patchFrame(current.frame, t("Patch construct")) : "";
  return `<section class="pcards" id="patchCard" aria-label="${t("Current patch")}">${now}<div class="pc-side">${frames}${nextCard}</div></section>`;
}
// The countdowns tick every second while the home is open, and the card is drawn again once one of them runs out
// or a mode's last 24 hours begin
setInterval(() => {
  const card = $("#patchCard");
  if (!card || document.hidden) return;
  let due = [...card.querySelectorAll("[data-alert]")].some(el => Date.now() >= Number(el.dataset.alert));
  for (const el of card.querySelectorAll("[data-until]")) {
    const ms = Number(el.dataset.until) - Date.now();
    if (ms <= 0) due = true;
    else el.textContent = countdown(ms, "sec" in el.dataset);
  }
  if (due) card.outerHTML = homePatch();
}, 1e3);
/* ---------- modes: pages of the recurring game modes (/modes) and the One-Time Rewards checklist (/one-time), from data/modes-data.js ---------- */
// Address of each mode page, by its key in ROUND_MODES. Known before the data loads, for the side menu and the search
const MODE_PAGES = [["warzone", "warzone"], ["ppc", "phantom-pain-cage"], ["nrp", "norman-revival-plan"], ["clash", "clash-reflection"]];
const modeHref = key => `/modes/${MODE_PAGES.find(([k]) => k === key)[1]}`;
// Still being built: only the modes in MODES_PUBLISHED go live. tools/deploy.mjs publishes this switched off, and the published site then lists
// only those on the /modes index, answers the other modes and /one-time with "Page not found" and leaves them out of the menu, home and search.
// The local site shows them all. Their menu links carry data-draft in index.html, and tools/make-embeds.mjs takes those out
const MODES_DRAFT = true;
const MODES_PUBLISHED = ["warzone", "ppc", "nrp"];
const modeLive = key => MODES_DRAFT || MODES_PUBLISHED.includes(key);
// Wide art behind the title of a mode page, from the game files (assets.huaxu.app). Phantom Pain Cage's is Warzone's globe
// recolored red and black (by luminance: dark background to black, lit lines to red)
const MODE_BANNERS = { warzone: "assets/modes/warzone/Banner.png", ppc: "assets/modes/phantom-pain-cage/Banner.png", clash: "assets/modes/clash-reflection/Banner.png", nrp: "assets/modes/norman-revival-plan/Banner.png" };
let modesState = "";
function loadModes() {
  if (modesState) return;
  modesState = "loading";
  // In Portuguese the translated texts of these pages come along; if they fail, the pages still show in English
  const pt = LANG === "pt" ? loadScript("data/pt/modes.js").catch(() => {}) : null;
  Promise.all([loadScript("data/modes-data.js"), pt]).then(() => { modesState = "ready"; }, () => { modesState = "failed"; }).then(() => route());
}
// Filters and fields of these pages live here, so they outlive the redraws of route()
let wzElement = "", ppcDiff = "Hell", ppcCodex = "pool";
const ppcTimes = { Knight: "", Chaos: "", Hell: "" };
const modeDate = day => new Date(day * 864e5).toLocaleDateString(loc("en-US"), { month: "short", day: "numeric", timeZone: "UTC" });
// The round running today and the next reset, by the same count of days as the Planner (roundDay)
function modeRound(key) {
  const mode = ROUND_MODES.find(m => m.key === key), today = dayNumber(calcToday()), start = roundDay(key, today), next = start + (mode.weekly ? 7 : 14);
  return { start, end: next - 1, left: next - today };
}
// One-off opening times announced by the game (UTC hour), by mode and reset date. Remove the entry once the date has passed.
// Each one is added only when the site owner says so
const RESET_HOUR_OVERRIDES = { clash: { "2026-12-03": 8 } };
const resetHour = (key, iso) => RESET_HOUR_OVERRIDES[key]?.[iso] ?? 5;
const resetHourText = (key, iso) => t("resets at {hour}:00 UTC", { hour: String(resetHour(key, iso)).padStart(2, "0") });
const modeRoundText = key => {
  const round = modeRound(key);
  // The next reset at 05:00 UTC (or the announced hour), shown at the visitor's own date and hour
  const resetDay = (round.end + 1) * 864e5;
  const hour = resetHour(key, new Date(resetDay).toISOString().slice(0, 10));
  const reset = new Date(resetDay + hour * 36e5);
  const when = `<time datetime="${reset.toISOString()}">${esc(reset.toLocaleString(loc("en-US"), { weekday: "short", month: "short", day: "numeric", ...CLOCK }))}</time>`;
  return t("{from} to {to} · next reset {date} (in {n})", { from: modeDate(round.start), to: modeDate(round.end), date: when, n: tn(round.left, "{n} day") });
};
const modesHead = (title, sub) => `<h1>${t(title)}</h1><p class="sub">${strong(sub)}</p>`;
// While data/modes-data.js loads (or if it fails), the page shows only its title and a line saying so
function modesWait(title) {
  loadModes();
  if (modesState === "ready") return "";
  return `${modesHead(title, "")}<p class="empty">${t(modesState === "failed" ? "Could not load this page. Reload the page to try again." : "Loading...")}</p>`;
}
function modesPage(slugPart, part) {
  const key = slugPart && MODE_PAGES.find(([, s]) => s === slugPart)?.[0];
  if ((slugPart && !key) || part || (key && !modeLive(key))) return `${lostPage()}`;
  const waiting = modesWait(key ? ROUND_MODES.find(m => m.key === key).name : "Game Modes");
  if (waiting) return waiting;
  return key ? modePage(key) : modesIndex();
}
function modesIndex() {
  const card = key => {
    const mode = ROUND_MODES.find(m => m.key === key), info = MODES_INFO[key];
    return `<a class="mode-tile" href="${modeHref(key)}">
      <span class="mode-tile-art">${pic(mode.art)}</span>
      <span class="mode-tile-tx"><b>${t(mode.name)}</b><small>${esc(t(info.summary))}</small>
      <span class="mode-tile-round">${t(mode.weekly ? "Weekly" : "Every 14 days")} · ${modeRoundText(key)}</span></span></a>`;
  };
  // Published with the modes already live; the others and One-Time Rewards show only on the local site (MODES_DRAFT)
  const oneTime = MODES_DRAFT ? `<a class="mode-tile" href="/one-time"><span class="mode-tile-art">${pic("assets/icons/one-time.png")}</span>
      <span class="mode-tile-tx"><b>${t("One-Time Rewards")}</b><small>${t("Black Cards and tickets from the story and challenges, each paid only once, with a checklist of what you already claimed.")}</small></span></a>` : "";
  return `${modesHead("Game Modes", MODES_DRAFT ? t("Rules, effects and rewards of the modes that come back every week or two, and a checklist of the rewards you only get once.") : t("Rules, effects and rewards of the modes that come back every week or two."))}
    <div class="mode-tiles">${MODE_PAGES.filter(([key]) => modeLive(key)).map(([key]) => card(key)).join("")}${oneTime}</div>`;
}
// The source line at the end of a mode page. A page read in the game says so, and names only what came from the wiki
const modeSource = info => {
  const wiki = `<a href="${esc(info.source)}" target="_blank" rel="noopener noreferrer">${t("GRAY RAVENS wiki")}</a>`;
  if (!info.game) return `${t("Source")}: ${wiki}`;
  // One short line per source: the game, then only what the wiki filled in
  const lines = [t("Sources, checked {date}:", { date: esc(info.game.date) }),
    `· ${t("Game (Global): everything not listed below.")}`,
    `· ${wiki}: ${esc(t(info.game.wiki))}.`];
  // The PPC also takes the bosses' numbers and the points by second from a spreadsheet
  if (info === MODES_INFO.ppc) lines.push(`· <a href="${esc(PPC_BOSSES.source)}" target="_blank" rel="noopener noreferrer">${t("Ultimate PPC spreadsheet")}</a> ${t("(patch {patch}): boss weaknesses, stats and points by second.", { patch: esc(PPC_BOSSES.patch) })}`);
  return lines.join("<br>");
};
function modePage(key) {
  const mode = ROUND_MODES.find(m => m.key === key), info = MODES_INFO[key], banner = MODE_BANNERS[key];
  const fact = (label, value) => `<div><dt>${t(label)}</dt><dd>${value}</dd></div>`;
  const head = `<header class="mode-head">${banner ? `<span class="mode-banner" aria-hidden="true">${pic(banner)}</span>` : ""}
    <span class="mode-head-art">${pic(mode.art)}</span>
    <div class="mode-head-tx"><a class="mode-back" href="/modes">${t("Game Modes")}</a><h1>${t(mode.name)}</h1><p>${esc(t(info.summary))}</p></div></header>
    <dl class="mode-facts">${fact("Unlock", esc(t(info.unlock)))}${fact("Schedule", localTimes(esc(t(info.schedule))))}${fact("This round", modeRoundText(key))}</dl>`;
  const extra = key === "warzone" ? `<section class="mode-block"><h2 class="grp">${t("Waves, zones and Full-Realm Support")}</h2><div id="wzSupports">${wzSupports()}</div></section>`
    : key === "ppc" ? `<section class="mode-block"><h2 class="grp" id="ppcCodexTitle">${ppcCodexTitle()}</h2><div id="ppcCodex">${ppcBosses()}</div></section>
      <div class="ppc-ult"${ppcCodex === "intensive" ? " hidden" : ""}><section class="mode-block"><h2 class="grp">${t("Weekly rewards")}</h2>${ppcWeekly()}</section>
      <section class="mode-block"><h2 class="grp">${t("Progress calculator")}</h2>${ppcScore()}</section>
      <section class="mode-block"><h2 class="grp">${t("Achievements")}</h2>${ppcAchievements()}</section>
      <section class="mode-block"><h2 class="grp">${t("Phantom Pain Shop")}</h2>${ppcShop()}</section></div>`
    : "";
  const sections = info.sections.map(s => `<section class="mode-card"><h2>${esc(t(s.title))}</h2>${mdBlocks(t(s.body))}</section>`).join("");
  if (key === "nrp") return `${head}${nrpNav()}<div id="nrpPage">${nrpPage()}</div>
    <section class="nrp-sec" id="nrp-rules"><h2 class="grp">${t("Rules and rewards")}</h2><div class="mode-cards">${sections}</div></section>${nrpSource()}`;
  // On the PPC, the Intensive Battle tab hides everything that is about the Ultimate Zone and the mode in general
  const rules = `<h2 class="grp">${t("Rules and rewards")}</h2><div class="mode-cards">${sections}</div>`;
  return `${head}${extra}${key === "ppc" ? `<div class="ppc-ult"${ppcCodex === "intensive" ? " hidden" : ""}>${rules}</div>` : rules}
    <p class="mode-src">${modeSource(info)}</p>`;
}
// The most a support adds, one line per buff ("60% Fire", "40% Ignition"), each with its element or effect icon. CRIT uses the
// game's CRIT stat icon (characterlvupicon3 of atlas/uicharacter on Huaxu); anything else takes the support's element
function wzTotal(s) {
  if (!s.total) return "";
  const line = part => {
    const [, pct, name] = part.match(/^(\d+%)\s+(.+?)(?:\s+DMG)?$/) || [null, "", part];
    const icon = ENERGY.includes(name) ? menuIcon("energy-type", name) : EFFECT.includes(name) || SPECIAL_EFFECT.includes(name) ? menuIcon("effects", name)
      : name === "CRIT" ? pic("assets/icons/CRIT.png", 'alt=""') : menuIcon("energy-type", s.element);
    return `<span>${icon}${esc(`${pct} ${t(name)}`.trim())}</span>`;
  };
  return `<span class="wz-total">${s.total.split(/,\s*/).map(line).join("")}</span>`;
}
// The kinds of enemy waves, then zones and Full-Realm Supports in two compact grids; the element filter is the supports'. In
// Entropic Distortion the two supports of a week don't follow its areas, so a support there is only said to come in Entropic
// Distortion. Supports not seen for a year fold away under the list
function wzSupports() {
  const { list } = WARZONE_SUPPORTS, zones = WARZONE_ZONES.list, ent = WARZONE_ZONES.entropic;
  const elements = ENERGY.filter(e => list.some(s => s.element === e));
  const chip = (value, label, icon = "") => `<button class="tool chip${wzElement === value ? " on" : ""}" type="button" data-wz-el="${esc(value)}" aria-pressed="${wzElement === value}"${value ? ` style="--c:${TILE_COLOR[value]}"` : ""}>${icon}${t(label)}</button>`;
  const filters = `<div class="wz-filter" role="group" aria-label="${t("Energy")}">${chip("", "All")}${elements.map(e => chip(e, e, menuIcon("energy-type", e))).join("")}</div>`;
  const link = (href, text) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;
  const rotation = (id, text) => link(`https://huaxu.app/na/warzone/${id}/16`, text);
  const week = day => new Date(`${day}T00:00:00Z`).toLocaleDateString(loc("en-US"), { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
  const zone = z => `<article class="wz-zone" style="--c:${TILE_COLOR[z.element]}">
      <div class="wz-zone-top">${menuIcon("energy-type", z.element)}<b>${esc(z.area)}</b>${z.entropicOnly ? `<small>${t("Entropic only")}</small>` : ""}</div>
      <p>${esc(t(z.effect))}</p>
      ${z.patch ? `<span class="wz-since">${z.note ? link(`https://pgr.kurogame.net/news/${z.note}`, esc(z.patch)) : esc(z.patch)} · ${rotation(z.rotation, t("first week {date}", { date: week(z.week) }))}</span>` : ""}</article>`;
  const support = s => {
    const art = s.frame ? constructRoster().find(c => c.name === s.frame)?.portrait || constructPortrait(s.frame) : `assets/modes/warzone/support/${s.art}.webp`;
    const face = pic(art, `alt="${esc(s.frame || s.name)}"`);
    const where = [...s.areas, ...s.entropic ? [t("Entropic Distortion")] : []].map(esc).join(", ");
    const first = s.first > WARZONE_SUPPORTS.records ? rotation(s.rotation, t("since {date}", { date: week(s.first) })) : "";
    return `<article class="wz-sup" style="--c:${TILE_COLOR[s.element]}">
      ${s.frame ? `<a class="wz-face" href="${characterHref(s.frame)}" title="${esc(s.frame)}">${face}</a>` : `<span class="wz-face">${face}</span>`}
      <div class="wz-tx"><div class="wz-sup-top"><b>${esc(s.name)}</b>${wzTotal(s)}</div>
      <span class="wz-meta">${s.frame ? `<a href="${characterHref(s.frame)}">${esc(s.frame)}</a> · ` : ""}${where}${first ? ` · ${first}` : ""}</span>
      <p>${esc(t(s.effect))}</p></div></article>`;
  };
  // By element, in the order of the filter, newest first
  const shownSups = list.filter(s => !wzElement || s.element === wzElement)
    .sort((x, y) => elements.indexOf(x.element) - elements.indexOf(y.element) || y.first.localeCompare(x.first));
  const latest = list.reduce((max, s) => s.last > max ? s.last : max, "");
  const yearAgo = new Date(Date.parse(`${latest}T00:00:00Z`) - 365 * 864e5).toISOString().slice(0, 10);
  const recent = shownSups.filter(s => s.last >= yearAgo), old = shownSups.filter(s => s.last < yearAgo);
  const note = t("Entropic Distortion, the third zone for the Hero and Legend grades, began in {patch} (first week {date}) and joins two areas each week. Huaxu's records start on {start}, when the five first areas were already in the game.", {
    patch: link(`https://pgr.kurogame.net/news/${ent.note}`, esc(ent.patch)), date: rotation(ent.rotation, week(ent.week)), start: week(WARZONE_ZONES.records) });
  const waves = WARZONE_WAVES.map(w => `<div class="wz-wave"><b>${esc(w.name)}</b>${w.also ? ` <small>${t("also called {name}", { name: esc(w.also) })}</small>` : ""}<p>${esc(t(w.effect))}</p></div>`).join("");
  return `<h3 class="wz-h">${t("Enemy waves")}</h3><p class="mode-note">${t("Each zone of the week has one of these, in any pairing: two zones can even share one.")}</p><div class="wz-waves">${waves}</div>
    <h3 class="wz-h">${t("Zones")}</h3><div class="wz-zones">${zones.map(zone).join("")}</div><p class="mode-note">${note}</p>
    <h3 class="wz-h" id="wzSupportsHead">${t("Full-Realm Support")}</h3>${filters}<div class="wz-list">${recent.map(support).join("")}</div>
    ${old.length ? `<details class="wz-old"><summary>${tn(old.length, "{n} support not seen in the past year", "{n} supports not seen in the past year")}</summary><div class="wz-list">${old.map(support).join("")}</div></details>` : ""}
    <p class="mode-src">${t("Last checked {date} (patch {patch})", { date: esc(WARZONE_SUPPORTS.checked), patch: esc(WARZONE_SUPPORTS.patch) })} · ${t("Sources")}: ${link(WARZONE_SUPPORTS.source, "Huaxu")}, ${link(WARZONE_SUPPORTS.sheet, t("PGR INFO spreadsheet"))}</p>`;
}
// A weakness drawn with its element or effect icon; a mechanic (3-Ping) or no weakness stays text
function ppcWeakness(weakness) {
  if (!weakness) return `<span class="ppc-weak none">${t("No weakness")}</span>`;
  const dir = ENERGY.includes(weakness) ? "energy-type" : EFFECT.includes(weakness) || SPECIAL_EFFECT.includes(weakness) ? "effects" : "";
  return `<span class="ppc-weak"${TILE_COLOR[weakness] ? ` style="--c:${TILE_COLOR[weakness]}"` : ""}>${dir ? menuIcon(dir, weakness) : ""}${esc(t(weakness))}</span>`;
}
const PPC_ART = "assets/modes/phantom-pain-cage";
const ppcNum = n => n.toLocaleString(loc("en-US"));
// A boss's stats from the spreadsheet: one value, or one per difficulty (Knight · Chaos · Hell). HP in millions or thousands
const ppcShort = n => n >= 1e6 ? `${(n / 1e6).toLocaleString(loc("en-US"), { maximumFractionDigits: 1 })}M` : `${Math.round(n / 1e3).toLocaleString(loc("en-US"))}K`;
// A value no source confirms is null: "?"
const ppcStat = (v, fmt = ppcNum) => (Array.isArray(v) ? v : [v]).map(n => n == null ? "?" : fmt(n)).join(" · ");
function ppcStats(st) {
  if (!st) return "";
  const row = (label, value, tip) => `<div title="${esc(t(tip))}"><dt>${t(label)}</dt><dd>${value}</dd></div>`;
  const per = "Knight · Chaos · Hell";
  // hpEstimate: a difficulty no source gives, worked out from the share of the Hell HP the other bosses keep
  const hp = st.hpEstimate ? st.hp.map((n, i) => n == null ? "?" : `${st.hpEstimate[i] ? "~" : ""}${ppcShort(n)}`).join(" · ") : ppcStat(st.hp, ppcShort);
  const hpTip = st.hpEstimate ? `${t(per)}. ${t("~: an estimate from the share of the Hell HP the recent bosses keep; no source gives it yet.")}` : per;
  return `<dl class="ppc-stats">${row("HP", hp, hpTip)}${row("DEF", ppcStat(st.def), "Flat DEF")}${row("Res", ppcStat(st.res, n => `${ppcNum(n)}%`), "Elemental Resistance")}
    ${st.sa ? row("Armor", ppcStat(st.sa, ppcShort), `${t("Super Armor")}: ${ppcStat(st.sa)}`) : ""}${st.edr ? row("EDR", ppcStat(st.edr), "Extra DMG Reduction") : ""}${row("Start", st.start == null ? "?" : `${ppcNum(st.start)}s`, "The spreadsheet's Start Time")}</dl>`;
}
// A Boss Codex card: the game's portrait, then name, weakness, the Trait (its name and text), what it does in numbers, and the stats
function ppcCard(b) {
  return `<article class="ppc-card">
    <div class="ppc-card-side"><span class="ppc-card-art">${pic(`${PPC_ART}/bosses/${b.art}.png`, `alt="${esc(b.name)}"`)}</span>${ppcWeakness(b.weakness)}</div>
    <div class="ppc-card-tx"><b class="ppc-card-name" title="${esc(b.name)}">${esc(b.name)}</b>
    <p class="ppc-trait">${b.affix ? `<span class="ppc-affix">${esc(b.affix)}</span> ${esc(t(b.trait || ""))}` : ""}</p>
    <p class="ppc-effect">${b.effect ? esc(t(b.effect)) : ""}</p>${ppcStats(b.stats)}${b.note ? `<p class="ppc-note">${esc(t(b.note))}</p>` : ""}</div></article>`;
}
// Intensive Battle: the week's boss and its three affixes (each one a stage, with its optional modules), the boss pool and
// the ranking rewards. Boss and affixes change every week, so the note says which week they are from
function ppcIntensive() {
  const I = PPC_INTENSIVE, all = [...PPC_BOSSES.list, ...PPC_BOSSES.archive];
  const art = name => I.art[name] || all.find(b => b.name === name)?.art || name;
  const portrait = name => pic(`${PPC_ART}/bosses/${art(name)}.png`, `alt="${esc(name)}"`);
  const icon = name => pic(`${PPC_ART}/intensive/${name}.png`, 'alt=""');
  const weekStart = new Date(modeRound("ppc").start * 864e5).toISOString().slice(0, 10);
  const weekDate = modeDate(Date.parse(`${I.week}T00:00:00Z`) / 864e5);
  const weekNote = weekStart === I.week
    ? t("**The boss and the affixes change every week.** These are the ones of the current week, which started on {date}.", { date: weekDate })
    : t("**The boss and the affixes change every week.** These are the ones of the week that started on {date}; the current week may have others.", { date: weekDate });
  const module = ([ico, text, bonus]) => `<li>${icon(ico)}<span>${esc(t(text))}</span><b>+${ppcNum(bonus)}%</b></li>`;
  // Each card spans one subgrid row per part (name, text, "Modules", then one per module), so the parts line up across cards
  const rows = 3 + Math.max(...I.affixes.map(a => a.modules.length));
  const affix = a => `<article class="ppc-ix-affix" style="--rows:${rows}">
    <div class="ppc-ix-head">${icon(a.icon)}<b>${esc(a.name)}</b>${ppcWeakness(a.weakness)}</div>
    <p>${esc(t(a.text))}</p>
    <h4>${t("Modules")} <small>+${ppcNum(a.modules.reduce((n, m) => n + m[2], 0))}% ${t("Progress")}</small></h4><ul>${a.modules.map(module).join("")}</ul></article>`;
  const poolBoss = name => `<figure class="ppc-ix-boss${name === I.boss ? " on" : ""}"><span class="ppc-card-art">${portrait(name)}</span><figcaption>${esc(name)}${name === I.boss ? `<small>${t("This week")}</small>` : ""}</figcaption></figure>`;
  const rank = ([bracket, items]) => `<div class="ppc-ms"><b>${esc(bracket)}<small>${t("Ranked No.")}</small></b>${modeItems(items)}</div>`;
  return `<p class="mode-note">${t("Opens after {n} Progress in an Ultimate week. One boss, three stages: each stage has its own affix, which boosts one element or effect. Attempts are unlimited, and the week's Total Progress counts the two best stages. Modules make a stage harder for more Progress.", { n: ppcNum(PPC_REWARDS.intensive) })}</p>
    <p class="mode-note">${strong(weekNote)}</p>
    <div class="ppc-ix-week"><figure class="ppc-ix-boss on big"><span class="ppc-card-art">${portrait(I.boss)}</span><figcaption>${esc(I.boss)}</figcaption></figure>
    <div class="ppc-ix-affixes">${I.affixes.map(affix).join("")}</div></div>
    <h3 class="grp">${t("Boss Overview")}</h3><div class="ppc-ix-pool">${I.pool.map(poolBoss).join("")}</div>
    <h3 class="grp">${t("Weekly ranking rewards")}</h3><p class="mode-note">${t("Rewards by ranking bracket of the week's Total Progress, sent when the week resets.")}</p>
    <div class="ppc-rewards">${I.ranking.map(rank).join("")}</div>`;
}
const ppcCodexTitle = () => t(ppcCodex === "intensive" ? "Intensive Battle" : "Boss Codex");
// The pool, the retired bosses and Intensive Battle, as tabs (the first two are the game's Boss Codex)
function ppcBosses() {
  const tab = (key, label, n) => `<button class="tool${ppcCodex === key ? " on" : ""}" type="button" data-ppc-codex="${key}" aria-pressed="${ppcCodex === key}">${t(label)}${n ? `<small> · ${n}</small>` : ""}</button>`;
  const tabs = `<div class="calc-tabs ppc-tabs" role="group" aria-label="${t("Boss Codex")}">${tab("pool", "Current", PPC_BOSSES.list.length)}${tab("archive", "Outlier", PPC_BOSSES.archive.length)}${tab("intensive", "Intensive Battle", 0)}</div>`;
  const stats = t("Stats with three values are Knight · Chaos · Hell.");
  if (ppcCodex === "intensive") return `${tabs}${ppcIntensive()}`;
  if (ppcCodex === "archive") return `${tabs}<p class="mode-note">${t("Bosses taken out of the weekly rotation. They can be fought at any time in the Ultimate Zone, with no AP cost, so their achievements stay open.")} ${stats}</p>
    <div class="ppc-cards">${PPC_BOSSES.archive.map(ppcCard).join("")}</div>`;
  return `${tabs}<p class="mode-note">${t("The bosses that can come in Ultimate. Each week draws three of them at random, never the same boss twice.")} ${stats}</p>
    <div class="ppc-cards">${PPC_BOSSES.list.map(ppcCard).join("")}</div>`;
}
const ppcSum = (lists, key) => lists.flat().reduce((n, [k, v]) => k === key ? n + v : n, 0);
// The ten milestones of the week's cumulative Progress in Ultimate, and what they add up to
function ppcWeekly() {
  const lists = PPC_REWARDS.weekly.map(([, items]) => items);
  const row = ([at, items]) => `<div class="ppc-ms${at === PPC_REWARDS.intensive ? " on" : ""}"><b>${ppcNum(at)}${at === PPC_REWARDS.intensive ? `<small>${t("Opens Intensive Battle")}</small>` : ""}</b>${modeItems(items)}</div>`;
  return `<p class="mode-note">${t("Ultimate pays these for the Progress of the whole week (the three bosses added up). In all: {scars} Phantom Pain Scars and {bc} Black Cards.", { scars: `<b>${ppcNum(ppcSum(lists, "scar"))}</b>`, bc: `<b>${ppcNum(ppcSum(lists, "bc"))}</b>` })}</p>
    <div class="ppc-rewards">${PPC_REWARDS.weekly.map(row).join("")}</div>`;
}
// The five achievements every boss has, by its own best Ultimate Progress
function ppcAchievements() {
  const lists = PPC_REWARDS.achievements.map(([, , items]) => items);
  const row = ([tier, at, items]) => `<div class="ppc-ms"><b>${t("Challenge {n}", { n: tier })}<small>${ppcNum(at)}</small></b>${modeItems(items)}</div>`;
  return `<p class="mode-note">${t("Each boss has the same five, paid once, for its best Progress in Ultimate (its three difficulties added up). One boss gives {cogs} Cogs and {scars} Phantom Pain Scars in all.", { cogs: `<b>${ppcNum(ppcSum(lists, "cogs"))}</b>`, scars: `<b>${ppcNum(ppcSum(lists, "scar"))}</b>` })}</p>
    <div class="ppc-rewards ach">${PPC_REWARDS.achievements.map(row).join("")}</div>`;
}
// The Phantom Pain Shop: what each price tier costs, and the whole of it when it has a limit
function ppcShop() {
  const scar = n => `<span class="ppc-price">${pic(MODE_ITEMS.scar.art, `alt="${esc(MODE_ITEMS.scar.name)}"`)}${ppcNum(n)}</span>`;
  // Every price line is a label and a price, in two columns of the same width on every card
  const line = (label, price, each = true) => `<li><span>${label}</span><span>${scar(price)}${each ? ` ${t("each")}` : ""}</span></li>`;
  const tier = ([n, price], i) => n === null ? line(t(i ? "After that" : "No limit"), price) : line(t(i ? "Next {n}" : "First {n}", { n }), price);
  const card = c => {
    const limited = c.tiers.every(([n]) => n !== null);
    const total = limited ? c.tiers.reduce((sum, [n, price]) => sum + n * price, 0) : 0;
    return `<article class="ppc-shop-card"><div class="ppc-shop-top">${c.art ? modeIcon(c.art) : `<span class="nrp-ico rank r-${c.rank}">${pic(`assets/rank/${c.rank}.png`, `alt="${esc(c.rank)}"`)}</span>`}<div><b>${t(c.name)}</b><small>${esc(t(c.item))}</small></div></div>
      <ul>${c.tiers.map(tier).join("")}${limited ? line(t("All {n}", { n: c.tiers.reduce((sum, [n]) => sum + n, 0) }), total, false).replace("<li>", '<li class="ppc-shop-total">') : ""}</ul>
      <div class="ppc-shop-foot">${c.full ? `<p class="ppc-shop-note">${t("The game shows these prices as discounts off {n}.", { n: c.full })}</p>` : ""}
      ${c.note ? `<p class="ppc-shop-note">${esc(t(c.note))}</p>` : ""}</div></article>`;
  };
  return `<p class="mode-note">${t("Phantom Pain Scars buy Inver-Shards of Constructs you already own (not Uniframes) and Harmony Accelerators.")}</p>
    <div class="ppc-shop">${PPC_REWARDS.shop.map(card).join("")}</div>`;
}
// The difficulties a boss adds up, and the score of a kill at the typed second on each: 0 when the field is empty, null
// when it is outside the table
const PPC_DIFFS = ["Knight", "Chaos", "Hell"];
const ppcDiffIndex = (name = ppcDiff) => Math.max(0, PPC_SCORE.diffs.findIndex(d => d.name === name));
function ppcLookup(diff) {
  const value = ppcTimes[diff], second = Number(value);
  if (value === "") return 0;
  if (!Number.isInteger(second) || second < 0 || second >= PPC_SCORE.perSecond.length) return null;
  return PPC_SCORE.perSecond[second][ppcDiffIndex(diff)];
}
// The boss's Progress from its three clear times, the week at that pace (three bosses) and the reward it reaches
const ppcResult = () => {
  if (PPC_DIFFS.every(d => ppcTimes[d] === "")) return strong(t("**Type a clear time** on one or more difficulties to see the boss's Progress."));
  const scores = PPC_DIFFS.map(ppcLookup);
  if (scores.includes(null)) return t("The table covers 0 to {n} seconds.", { n: PPC_SCORE.perSecond.length - 1 });
  const boss = scores.reduce((a, b) => a + b, 0), week = boss * 3;
  const max = PPC_DIFFS.reduce((n, d) => n + PPC_SCORE.diffs[ppcDiffIndex(d)].max, 0);
  const reached = PPC_REWARDS.weekly.filter(([at]) => at <= week).pop();
  const gap = PPC_REWARDS.intensive - week;
  const reward = reached ? t("up to the {n} reward", { n: ppcNum(reached[0]) }) : t("below the first reward ({n})", { n: ppcNum(PPC_REWARDS.weekly[0][0]) });
  return `${t("Boss Progress: {n} of {max}", { n: `<b>${ppcNum(boss)}</b>`, max: ppcNum(max) })}
    <small>${t("Three bosses like this: {week} for the week, {reward}.", { week: `<b>${ppcNum(week)}</b>`, reward })} ${gap > 0 ? t("{n} short of Intensive Battle.", { n: ppcNum(gap) }) : t("Intensive Battle opens.")}</small>`;
};
// Points by second on one difficulty, with the row of its typed time lit
function ppcTable() {
  const at = ppcDiffIndex(), diff = PPC_SCORE.diffs[at], first = PPC_SCORE.perSecond[0][at], time = ppcTimes[diff.name] ?? "";
  const tab = d => `<button class="tool${d.name === diff.name ? " on" : ""}" type="button" data-ppc-diff="${esc(d.name)}" aria-pressed="${d.name === diff.name}">${t(d.name)}${d.removed ? `<small> · ${t("removed")}</small>` : ""}</button>`;
  const rows = PPC_SCORE.perSecond.map((row, s) => `<tr data-ppc-row="${s}"${String(s) === time ? ' class="on"' : ""}><td>${s}s</td><td>${ppcNum(row[at])}</td><td>${s ? `−${ppcNum(first - row[at])}` : "—"}</td></tr>`).join("");
  return `<p class="mode-note">${t("Points for killing the boss at each second of an Ultimate fight, as the community spreadsheet works them out. Max score on {diff}: {max}.", { diff: t(diff.name), max: ppcNum(diff.max) })}${diff.removed ? ` ${t("This difficulty was removed in Stars Ensnared.")}` : ""}</p>
    <div class="calc-tabs ppc-tabs" role="group" aria-label="${t("Difficulty")}">${PPC_SCORE.diffs.map(tab).join("")}</div>
    <div class="ppc-table"><table><thead><tr><th>${t("Kill at")}</th><th>${t("Score")}</th><th>${t("Lost since 0s")}</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
function ppcScore() {
  const field = d => `<label class="ppc-time"><span>${t(d)}</span><input type="number" inputmode="numeric" min="0" max="${PPC_SCORE.perSecond.length - 1}" step="1" value="${esc(ppcTimes[d])}" placeholder="${t("seconds")}" data-ppc-time="${d}"></label>`;
  return `<p class="mode-note">${t("Type the second the boss fell on each difficulty you cleared. A boss's Progress adds up its three difficulties, and the week adds up its three bosses.")}</p>
    <div class="ppc-times">${PPC_DIFFS.map(field).join("")}</div>
    <p class="ppc-result" id="ppcResult" aria-live="polite">${ppcResult()}</p>
    <h3 class="ppc-h">${t("Points by second")}</h3><div id="ppcTable">${ppcTable()}</div>`;
}
// Norman Revival Plan has a page of its own: what a full cycle pays and how it goes, the Mines as a route with one Mine open
// (stage map, Electricity, Perfect Tactics, rewards), every Mine's rewards in one table, the Energy Fields listed as in the
// game, and the Ore Shop. From NRP_DATA; every total is added up by the site
let nrpBattle = "pioneer", nrpMineAt = 0, nrpFieldAt = 0;
const NRP_ART = "assets/modes/norman-revival-plan";
const nrpSlug = name => name.toLowerCase().replace(/α/g, "alpha").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const nrpNum = n => n.toLocaleString(loc("en-US"));
const NRP_BATTLES = ["pioneer", "regular"];
const nrpShown = (battle = nrpBattle) => NRP_DATA.mines.filter(m => battle === "pioneer" || !m.pioneerOnly);
const nrpRewards = (m, battle = nrpBattle) => [...m.elimination[battle], ...(m.challenges?.[battle] || []).flatMap(c => c.items)];
const nrpSum = (list, key) => list.reduce((n, [k, v]) => k === key ? n + v : n, 0);
const nrpTotal = (key, battle) => nrpShown(battle).reduce((n, m) => n + nrpSum(nrpRewards(m, battle), key), 0);
const nrpBattleName = battle => t(battle === "pioneer" ? "Pioneer Battle" : "Regular Battle");
// Every version a button can show is drawn in the same grid cell, and only the chosen one is visible: the box keeps the size
// of its largest version, so switching Mine, Field or Battle never moves the page
const nrpStack = (layers, at) => `<div class="nrp-stack">${layers.map((html, i) => `<div class="nrp-layer"${i === at ? "" : ' aria-hidden="true"'}>${html}</div>`).join("")}</div>`;
const nrpByBattle = draw => nrpStack(NRP_BATTLES.map(draw), NRP_BATTLES.indexOf(nrpBattle));
// An item's icon, with the site's star bar when it has a rank; an item without art shows its name in the same box
function modeIcon(key) {
  const item = MODE_ITEMS[key];
  return item.art ? `<span class="nrp-ico">${pic(item.art, `alt="${esc(item.name)}"`)}${item.rank ? starOverlay(item.rank) : ""}</span>`
    : `<span class="nrp-ico tx">${esc(item.name)}</span>`;
}
const modeItem = ([key, n]) => `<span class="nrp-item" title="${esc(MODE_ITEMS[key].name)}">${modeIcon(key)}<b>${nrpNum(n)}</b></span>`;
const modeItems = items => `<div class="nrp-items">${items.map(modeItem).join("")}</div>`;
const nrpTeams = n => `<span class="nrp-pips" role="img" aria-label="${tn(n, "{n} team")}" title="${tn(n, "{n} team")}">${"<i></i>".repeat(n)}</span>`;
const nrpMost = m => Math.max(...m.stages.map(s => s.teams));
function nrpOverview() {
  const stat = (b, key, label) => `<div class="nrp-stat">${modeIcon(key)}<div><b>${nrpNum(nrpTotal(key, b))}</b><span>${t(label)}</span></div></div>`;
  const battle = (key, label, note) => `<button class="${nrpBattle === key ? "on" : ""}" type="button" data-nrp-battle="${key}" aria-pressed="${nrpBattle === key}"><b>${t(label)}</b><small>${note}</small></button>`;
  const mines = NRP_DATA.mines, regular = mines.filter(m => !m.pioneerOnly).length;
  return `<div class="nrp-over">
    <div class="nrp-card"><div class="nrp-battle" role="group" aria-label="${t("Battle")}">
      ${battle("pioneer", "Pioneer Battle", t("Level 85 and above · {n} Mines", { n: mines.length }))}${battle("regular", "Regular Battle", t("Below level 85 · {n} Mines", { n: regular }))}</div>
      <h3 class="nrp-h">${t("A full cycle pays")}</h3>
      ${nrpByBattle(b => `<div class="nrp-stats">${stat(b, "ore", "Tantalum Ore")}${stat(b, "bc", "Black Cards")}${stat(b, "cub", "C.U.B. R&D Tickets")}${stat(b, "shard", "6★ Weapon Resonance Shards")}</div>
        ${b === "regular" ? `<p class="nrp-fine">${t("The rewards of Regular Battle come from the wiki.")}</p>` : ""}`)}</div>
    <div class="nrp-card"><h3 class="nrp-h">${t("How a cycle goes")}</h3><ol class="nrp-steps">
      <li><span>${strong(t("**Build the teams.** A stage takes one to four of them, and each picks one of the six **Energy Fields** and one of its three Modules."))}</span></li>
      <li><span>${strong(t("**Clear the two Link Stages.** Each one puts its affix on itself and on the Deep Hive until it is cleared."))}</span></li>
      <li><span>${strong(t("**Clear the Deep Hive** with as little Electricity as you can: the Challenge Missions pay only under their limit."))}</span></li>
      <li><span>${strong(t("**Spend the Tantalum Ore** on C.U.B. parts in the **Ore Shop**."))}</span></li></ol></div></div>`;
}
// The route always shows every Mine; in Regular Battle the Pioneer-only ones are off, so the route keeps its size
function nrpMines() {
  const shown = nrpShown();
  // Clamped only here: back in Pioneer Battle, the Pioneer-only Mine picked before is still the one shown
  const mineAt = Math.min(nrpMineAt, shown.length - 1);
  const stop = (m, i) => {
    const off = !shown.includes(m);
    return `<button class="nrp-stop${i === mineAt ? " on" : ""}" type="button" data-nrp-mine="${i}" aria-pressed="${i === mineAt}"${off ? ` disabled title="${t("Pioneer only")}"` : ""}>
    <span class="nrp-stop-n">${String(i + 1).padStart(2, "0")}</span><b>${esc(m.name.replace(/ Mine$/, ""))}</b>
    <span class="nrp-stop-meta">${nrpTeams(nrpMost(m))}<small>${nrpNum(m.bp)} BP</small></span></button>`;
  };
  const layers = NRP_BATTLES.flatMap(b => nrpShown(b).map(m => nrpMine(m, b)));
  const at = (nrpBattle === "pioneer" ? 0 : nrpShown("pioneer").length) + mineAt;
  return `<div class="nrp-route">${NRP_DATA.mines.map(stop).join("")}</div>${nrpStack(layers, at)}`;
}
function nrpMine(mine, battle) {
  const pioneer = battle === "pioneer", [recommended, limit] = mine.battery;
  // Icon: assets/modes/norman-revival-plan/affixes/<name in lower case, words joined by "-", α as "alpha">.png
  const affix = ([name, text]) => `<div class="nrp-affix">${pic(`${NRP_ART}/affixes/${nrpSlug(name)}.png`, 'alt=""')}<p><b>${esc(name)}</b>${esc(t(text))}</p></div>`;
  const node = (s, deep) => `<div class="nrp-node${deep ? " deep" : ""}">
    <div class="nrp-node-top"><span class="nrp-kind">${t(deep ? "Deep Hive" : "Link Stage")}</span>${nrpTeams(s.teams)}</div>
    <h4>${esc(s.name)}</h4>${s.affixes.map(affix).join("")}
    ${deep ? "" : `<p class="nrp-carry">${t("Also on the Deep Hive until this stage is cleared")}</p>`}</div>`;
  // The affixes change every cycle: say which cycle they are from, and warn once a newer cycle has started
  const cycleStart = new Date(modeRound("nrp").start * 864e5).toISOString().slice(0, 10);
  const cycleDate = modeDate(Date.parse(`${NRP_DATA.affixCycle}T00:00:00Z`) / 864e5);
  const affixNote = cycleStart === NRP_DATA.affixCycle
    ? t("**Affixes change every cycle.** These are the ones of the current cycle, which started on {date}.", { date: cycleDate })
    : t("**Affixes change every cycle.** These are the ones of the cycle that started on {date}; the current cycle may have others.", { date: cycleDate });
  const challenges = mine.challenges?.[battle] || [];
  const elec = pic(`${NRP_ART}/Electricity.png`, 'alt=""');
  // Battery Limit and Recommended Battery were read in Pioneer Battle; Regular shows only the Challenge Missions
  const gauge = pioneer ? `<div class="nrp-gauge" role="img" aria-label="${t("Battery Limit {n}", { n: nrpNum(limit) })}">
      ${recommended === null ? "" : `<span class="nrp-gauge-fill" style="--w:${recommended / limit * 100}%"></span>`}${challenges.map(c => `<i style="--at:${Math.min(100, c.max / limit * 100)}%"></i>`).join("")}</div>
    <div class="nrp-gauge-scale"><span>${recommended === null ? "" : t("Recommended {n}", { n: nrpNum(recommended) })}</span><span>${t("Battery Limit {n}", { n: nrpNum(limit) })}</span></div>` : "";
  const row = (label, items) => `<div class="nrp-row"><div class="nrp-row-h">${label}</div>${modeItems(items)}</div>`;
  const pt = NRP_DATA.perfectTactics[mine.pt];
  return `<div class="nrp-mine">
      <div class="nrp-mine-main"><div class="nrp-mine-top"><h3>${esc(mine.name)}</h3>${mine.pioneerOnly ? `<span class="nrp-tag">${t("Pioneer only")}</span>` : ""}</div>
        <div class="nrp-map"><div class="nrp-links">${node(mine.stages[0])}${node(mine.stages[1])}</div><span class="nrp-arrow" aria-hidden="true"></span>${node(mine.stages[2], true)}</div>
        <p class="nrp-fine">${strong(affixNote)}</p>
        <div class="nrp-card nrp-pt"><div><h3 class="nrp-h">${t("Perfect Tactics")}</h3><b class="nrp-bp">${nrpNum(mine.bp)} <small>BP</small></b></div>
          <p class="nrp-fine">${t("Mean Battle Power of the members on the battlefield, with every team deployed full.")}</p>
          <p class="nrp-pt-tx">${esc(t(pt)).replace(/\n/g, "<br>")}</p></div>
</div>
      <div class="nrp-side">
        <div class="nrp-card"><h3 class="nrp-h nrp-h-ico">${elec}${t("Electricity and Challenge Missions")}</h3>${gauge}
          <div class="nrp-rows">${challenges.map(c => row(`${elec}${t("Deep Hive with at most {n} Electricity", { n: nrpNum(c.max) })}`, c.items)).join("")}
          ${row(t("Clear the Deep Hive (Elimination)"), mine.elimination[battle])}</div></div>
      </div></div>`;
}
function nrpTable(battle) {
  const shown = nrpShown(battle), rewards = m => nrpRewards(m, battle);
  const keys = Object.keys(MODE_ITEMS).filter(k => shown.some(m => nrpSum(rewards(m), k)));
  const head = keys.map(k => `<th title="${esc(MODE_ITEMS[k].name)}">${modeIcon(k)}</th>`).join("");
  const cells = sums => keys.map((k, i) => `<td${sums[i] ? "" : ' class="zero"'}>${sums[i] ? nrpNum(sums[i]) : "—"}</td>`).join("");
  const rows = shown.map((m, i) => `<tr><td>${String(i + 1).padStart(2, "0")} · ${esc(m.name)}</td>${cells(keys.map(k => nrpSum(rewards(m), k)))}</tr>`).join("");
  const totals = keys.map(k => nrpTotal(k, battle));
  return `<p class="mode-note">${t("Everything a Mine pays in {battle}: clearing the Deep Hive and every Challenge Mission.", { battle: nrpBattleName(battle) })}</p>
    <div class="nrp-table"><table><thead><tr><th>${t("Mine")}</th>${head}</tr></thead><tbody>${rows}</tbody>
    <tfoot><tr><td>${t("Full cycle")}</td>${cells(totals)}</tr></tfoot></table></div>`;
}
// Site Bonus: one card per Site, with the element it boosts
function nrpSites() {
  // One box per element: +30% in the slot of its Site; Nihil, with no Site, +20% in every slot
  const box = (element, bonus, where, tip = "") => `<div class="nrp-site"${tip ? ` title="${esc(t(tip))}"` : ""}>${pic(`assets/energy-type/${element}.png`, 'alt=""')}
    <div><h3>${esc(t(element))}</h3><b>+${bonus}%</b><small>${where}</small></div></div>`;
  const sites = NRP_DATA.sites.map(s => box(s.element, s.bonus, s.name ? esc(t(s.name)) : t("Name unknown"), s.effect || ""));
  const every = NRP_DATA.everySite.map(([element, bonus]) => box(element, bonus, t("Every Site")));
  return `<p class="mode-note">${strong(t("Each team slot is a **Site** that gives **+30%** to one element. The elements without a Site in that cycle, and Nihil, get **+20%** in every slot. **The Sites change every cycle.**"))}</p>
    <div class="nrp-sites">${[...sites, ...every].join("")}</div>`;
}
function nrpFields() {
  const { fields, modules } = NRP_DATA;
  const btn = (x, i) => `<button class="nrp-fbtn${i === nrpFieldAt ? " on" : ""}" type="button" data-nrp-field="${i}" aria-pressed="${i === nrpFieldAt}">${pic(`${NRP_ART}/fields/${x.name}.png`, 'alt=""')}<span>${esc(x.name)}</span></button>`;
  const mod = (text, i) => `<div class="nrp-mod"><div class="nrp-mod-top">${pic(`${NRP_ART}/fields/${modules[i]}.png`, 'alt=""')}<b>${esc(modules[i])}</b></div><p>${esc(t(text))}</p></div>`;
  const detail = f => `<div class="nrp-fhead">${pic(`${NRP_ART}/fields/${f.name}.png`, 'alt=""')}<div><h3>${esc(f.name)}</h3><p>${esc(t(f.effect))}</p></div></div>
      <h4 class="nrp-h">${t("Energy Modules")}</h4><div class="nrp-mods">${f.modules.map(mod).join("")}</div>`;
  return `<p class="mode-note">${t("Each team picks one Field and one of its three Modules.")}</p>
    <div class="nrp-fields"><div class="nrp-flist" role="group" aria-label="${t("Energy Fields")}">${fields.map(btn).join("")}</div>
    <div class="nrp-fdetail">${nrpStack(fields.map(detail), nrpFieldAt)}</div></div>`;
}
// Tantalum Ore for a number of S-rank parts of one C.U.B., bought cheapest first; null once a price or a part count is not known
function nrpOreFor(parts) {
  if (parts === null) return null;
  let left = parts, sum = 0;
  for (const [count, cost] of NRP_DATA.shop.s.tiers) {
    if (!left) break;
    if (cost === null) return null;
    const n = count === null ? left : Math.min(left, count);
    sum += n * cost;
    left -= n;
  }
  return left ? null : sum;
}
// Parts from S up to each Evolution rank, added up: [rank, parts or null]
const nrpEvolve = () => {
  let parts = 0;
  return NRP_DATA.shop.evolve.map(([rank, step]) => [rank, parts = parts === null || step === null ? null : parts + step]);
};
const nrpOrePrice = n => n === null ? `<span class="nrp-price">?</span>`
  : `<span class="nrp-price">${pic(MODE_ITEMS.ore.art, `alt="${esc(MODE_ITEMS.ore.name)}"`)}${nrpNum(n)}</span>`;
// Ore Shop calculator: the ore typed in stays while the page redraws. One row per rank: how many C.U.B.s the ore already
// takes from S to that rank (each C.U.B. has its own discount ladder, so N of them cost N times one), and the ore, cycles and
// days still missing for the next one
let nrpHave = "";
function nrpCalcResult(battle = nrpBattle) {
  const have = Math.max(0, Number(nrpHave.replace(/\D/g, "")) || 0), perCycle = nrpTotal("ore", battle);
  const q = '<span class="zero">?</span>';
  const rows = nrpEvolve().map(([rank, parts]) => {
    const need = nrpOreFor(parts);
    const count = need ? Math.floor(have / need) : null, missing = need ? need - have % need : null;
    const cycles = missing === null ? null : Math.ceil(missing / perCycle);
    return `<tr${count ? ' class="ok"' : ""}><td><span class="nrp-rank">${pic(`assets/rank/${rank}.png`, `alt="${rank}"`)}</span></td>
      <td class="nrp-calc-n">${count === null ? q : `<b>${nrpNum(count)}</b>`}</td><td>${missing === null ? q : nrpOrePrice(missing)}</td>
      <td>${cycles === null ? q : nrpNum(cycles)}</td><td>${cycles === null ? q : nrpNum(cycles * 14)}</td></tr>`;
  }).join("");
  return `<table><thead><tr><th>${t("Rank")}</th><th>${t("C.U.B.s")}</th><th>${t("Missing for the next")}</th><th>${t("Cycles")}</th><th>${t("Days")}</th></tr></thead><tbody>${rows}</tbody></table>`;
}
function nrpShop() {
  const { shop } = NRP_DATA;
  let from = 1;
  const step = ([count, cost, off]) => {
    const range = count === null ? t("{n} and after", { n: from }) : `${from}–${from + count - 1}`;
    if (count !== null) from += count;
    return `<div class="nrp-step"><span class="nrp-step-n">${range}</span>
      <span class="nrp-step-bar">${cost === null ? "" : `<i style="--w:${cost / shop.s.full * 100}%"></i>`}</span>
      ${off === null ? `<span class="nrp-off unknown">${t("not known")}</span>` : `<span class="nrp-off${off ? "" : " none"}">${off ? "−" : ""}${off}%</span>`}${nrpOrePrice(cost)}</div>`;
  };
  const evolve = nrpEvolve(), q = '<span class="zero">?</span>';
  const table = battle => {
    const perCycle = nrpTotal("ore", battle);
    const rows = evolve.map(([rank, parts]) => {
      const ore = nrpOreFor(parts), cycles = ore === null ? null : Math.ceil(ore / perCycle);
      return `<tr><td><span class="nrp-rank">${pic(`assets/rank/${rank}.png`, `alt="${rank}"`)}</span></td><td>${parts === null ? q : nrpNum(parts)}</td>
        <td>${ore === null ? q : nrpOrePrice(ore)}</td><td>${cycles === null ? q : nrpNum(cycles)}</td></tr>`;
    }).join("");
    return `<p class="mode-note">${strong(t("The site's math: parts bought cheapest first, paid with the **{ore}** Tantalum Ore of each full {battle} cycle. A cycle comes every 14 days.", { ore: nrpNum(perCycle), battle: nrpBattleName(battle) }))}</p>
      <div class="nrp-table nrp-evo"><table><thead><tr><th>${t("From S to")}</th><th>${t("Parts")}</th><th>${t("Tantalum Ore")}</th><th>${t("NRP cycles")}</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  };
  return `<p class="mode-note">${t("Shop › Daily › Ore Shop sells a Booster Structural Part of every C.U.B. for Tantalum Ore.")}</p>
    <div class="nrp-shop">
      <div class="nrp-card"><h3 class="nrp-h">${t("A-rank part")}</h3>${nrpOrePrice(shop.a)}<p class="nrp-fine">${t("Each, with no discount.")}</p></div>
      <div class="nrp-card"><h3 class="nrp-h">${t("S-rank part")} <span class="nrp-full">${t("full price {n}", { n: nrpNum(shop.s.full) })}</span></h3>
        <div class="nrp-ladder">${shop.s.tiers.map(step).join("")}</div>
      </div></div>
    <div class="nrp-evo-grid">
      <div><h3 class="nrp-h nrp-evo-h">${t("Time to evolve one S-rank C.U.B.")}</h3>${nrpByBattle(table)}
        ${evolve.some(([, n]) => n === null) ? `<p class="nrp-fine">${t("The parts for SSS and SSS+ are not confirmed yet.")}</p>` : ""}</div>
      <div class="nrp-card nrp-calc"><h3 class="nrp-h">${t("Calculator")}</h3>
        <label class="nrp-calc-in"><span>${t("Tantalum Ore you have")}</span><input type="text" inputmode="numeric" autocomplete="off" data-nrp-have value="${esc(nrpHave)}" placeholder="0"></label>
        <div class="nrp-calc-out" id="nrpCalc" aria-live="polite">${nrpCalcResult()}</div>
        <p class="nrp-fine">${t("C.U.B.s: how many your ore takes from S to that rank. The rest is what one more still needs, paid with full cycles of the Battle picked at the top.")}</p></div>
    </div>`;
}
const NRP_SECTIONS = [["nrp-mines", "Mines"], ["nrp-rewards", "Rewards"], ["nrp-sites", "Site Bonus"], ["nrp-fields", "Energy Fields"], ["nrp-shop", "Ore Shop"], ["nrp-rules", "Rules"]];
function nrpPage() {
  const part = (id, title, body) => `<section class="nrp-sec" id="${id}"><h2 class="grp">${t(title)}</h2>${body}</section>`;
  return `${nrpOverview()}${part("nrp-mines", "Mines", nrpMines())}${part("nrp-rewards", "Rewards", nrpByBattle(nrpTable))}
    ${part("nrp-sites", "Site Bonus", nrpSites())}${part("nrp-fields", "Energy Fields", nrpFields())}${part("nrp-shop", "Ore Shop", nrpShop())}`;
}
const nrpNav = () => `<div class="nrp-nav" role="navigation" aria-label="${t("On this page")}">${NRP_SECTIONS.map(([id, label]) => `<button type="button" data-nrp-jump="${id}">${t(label)}</button>`).join("")}</div>`;
const nrpSource = () => `<p class="mode-src">${t("Last checked {date} (patch {patch}) in game", { date: esc(NRP_DATA.checked), patch: esc(NRP_DATA.patch) })} · ${t("Source")}: ${t("the game's own data")} · ${t("Regular Battle")}: <a href="${esc(NRP_DATA.source)}" target="_blank" rel="noopener noreferrer">${t("GRAY RAVENS wiki")}</a></p>`;
$("#main").addEventListener("click", e => {
  const battle = e.target.closest("[data-nrp-battle]"), mine = e.target.closest("[data-nrp-mine]"), field = e.target.closest("[data-nrp-field]");
  const jump = e.target.closest("[data-nrp-jump]");
  if (jump) document.getElementById(jump.dataset.nrpJump)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  if (!battle && !mine && !field) return;
  if (battle) nrpBattle = battle.dataset.nrpBattle;
  if (mine) nrpMineAt = Number(mine.dataset.nrpMine);
  if (field) nrpFieldAt = Number(field.dataset.nrpField);
  $("#nrpPage").innerHTML = nrpPage();
});
// The calculator redraws only its result, so the field keeps the focus while typing
$("#main").addEventListener("input", e => {
  if (!e.target.matches("[data-nrp-have]")) return;
  nrpHave = e.target.value;
  $("#nrpCalc").innerHTML = nrpCalcResult();
});
// On leaving the field, the number gets its thousands separators
$("#main").addEventListener("change", e => {
  if (!e.target.matches("[data-nrp-have]")) return;
  const n = Number(e.target.value.replace(/\D/g, ""));
  e.target.value = nrpHave = n ? nrpNum(n) : "";
});
$("#main").addEventListener("click", e => {
  const el = e.target.closest("[data-wz-el]"), diff = e.target.closest("[data-ppc-diff]"), codex = e.target.closest("[data-ppc-codex]");
  if (el) {
    wzElement = el.dataset.wzEl;
    $("#wzSupports").innerHTML = wzSupports();
  }
  if (diff) {
    ppcDiff = diff.dataset.ppcDiff;
    const scroll = $("#ppcTable .ppc-table")?.scrollTop || 0;
    $("#ppcTable").innerHTML = ppcTable();
    $("#ppcTable .ppc-table").scrollTop = scroll;
  }
  if (codex) {
    ppcCodex = codex.dataset.ppcCodex;
    $("#ppcCodex").innerHTML = ppcBosses();
    $("#ppcCodexTitle").textContent = ppcCodexTitle();
    document.querySelectorAll(".ppc-ult").forEach(el => { el.hidden = ppcCodex === "intensive"; });
  }
});
$("#main").addEventListener("input", e => {
  const field = e.target.closest("[data-ppc-time]");
  if (!field) return;
  const diff = field.dataset.ppcTime, time = ppcTimes[diff] = field.value.trim();
  $("#ppcResult").innerHTML = ppcResult();
  // The table follows the difficulty being typed
  if (diff !== ppcDiff) { ppcDiff = diff; $("#ppcTable").innerHTML = ppcTable(); }
  document.querySelectorAll("[data-ppc-row]").forEach(row => row.classList.toggle("on", row.dataset.ppcRow === time));
  const row = $(`[data-ppc-row="${CSS.escape(time)}"]`);
  // Scrolls only the table box, never the page
  if (row) { const box = row.closest(".ppc-table"); box.scrollTop = row.offsetTop - box.clientHeight / 2; }
});

// One-Time Rewards: the ids of the items already claimed, saved in this browser. An id the data no longer has is kept and ignored
const ONE_TIME_KEY = "dominik-one-time";
function readOneTime() {
  try {
    const saved = JSON.parse(localStorage.getItem(ONE_TIME_KEY));
    return new Set(Array.isArray(saved) ? saved.filter(id => typeof id === "string") : []);
  } catch { return new Set(); }
}
let oneTimeDone = null;
const oneTimeOpen = new Set();
function saveOneTime() {
  try { localStorage.setItem(ONE_TIME_KEY, JSON.stringify([...oneTimeDone])); }
  catch { /* Private windows can refuse storage: the checklist still works until the page closes */ }
  syncChanged("one-time");
}
// The rewards the checklist counts, with the art and names of the Planner (CURRENCIES)
const ONE_TIME_COINS = [["bc", "Black Cards"], ["limited", "Event Construct R&D Tickets"], ["cub", "C.U.B. R&D Tickets"], ["voucher", "Trade Vouchers"]]
  .map(([key, tip]) => ({ ...CURRENCIES.find(c => c.key === key), tip }));
// Sum of one reward over some items: { n, unknown } (unknown: some item has it as null, shown as "?")
const otSum = (items, key) => items.reduce((sum, item) => item[key] === null ? { ...sum, unknown: true } : { ...sum, n: sum.n + (item[key] || 0) }, { n: 0, unknown: false });
const otAmount = ({ n, unknown }) => `${n.toLocaleString(loc("en-US"))}${unknown ? " + ?" : ""}`;
const otHas = (items, key) => items.some(item => item[key] === null || item[key] > 0);
const otCoin = (coin, text) => `<span class="ot-coin" title="${esc(coinTip(coin))}">${pic(coin.art, `alt="${esc(coinTip(coin))}"`)}${text}</span>`;
function otGain(item) {
  const coins = ONE_TIME_COINS.filter(c => item[c.key] === null || item[c.key] > 0);
  return coins.length ? coins.map(c => otCoin(c, item[c.key] === null ? "?" : item[c.key].toLocaleString(loc("en-US")))).join("") : `<span class="ot-none">${t("No Black Cards")}</span>`;
}
// What is still to claim of each reward, out of the total, for some items
function otTotals(items) {
  const left = items.filter(item => !oneTimeDone.has(item.id));
  return ONE_TIME_COINS.filter(c => otHas(items, c.key)).map(c => otCoin(c, `${otAmount(otSum(left, c.key))}<small> / ${otAmount(otSum(items, c.key))}</small>`)).join("");
}
const otProgress = set => {
  const done = set.items.filter(item => oneTimeDone.has(item.id)).length;
  return `<span class="ot-count">${done}/${set.items.length}</span>${otTotals(set.items)}`;
};
const otMarkLabel = set => t(set.items.every(item => oneTimeDone.has(item.id)) ? "Unmark all" : "Mark all");
function oneTimePage(part) {
  if (part || !MODES_DRAFT) return `${lostPage()}`;
  const waiting = modesWait("One-Time Rewards");
  if (waiting) return waiting;
  oneTimeDone ||= readOneTime();
  const all = ONE_TIME.flatMap(set => set.items);
  const item = it => `<li><label class="ot-item"><input type="checkbox" data-ot-item="${esc(it.id)}"${oneTimeDone.has(it.id) ? " checked" : ""}>
    <span class="ot-name">${esc(t(it.name))}${it.sub ? `<small>${esc(t(it.sub))}</small>` : ""}</span><span class="ot-gain">${otGain(it)}</span></label></li>`;
  const set = s => `<details class="ot-set" data-ot-set="${esc(s.id)}"${oneTimeOpen.has(s.id) ? " open" : ""}>
    <summary><span class="ot-title">${esc(t(s.title))}</span><span class="ot-prog" data-ot-prog="${esc(s.id)}">${otProgress(s)}</span></summary>
    <div class="ot-body">${s.note ? `<p class="mode-note">${esc(t(s.note))}</p>` : ""}
      <button class="tool ot-mark" type="button" data-ot-mark="${esc(s.id)}">${otMarkLabel(s)}</button>
      <ul class="ot-items">${s.items.map(item).join("")}</ul></div></details>`;
  const groups = [...new Set(ONE_TIME.map(s => s.group))];
  return `${modesHead("One-Time Rewards", t("Black Cards and tickets that the story, the challenges and the starting missions pay only once. **Tick what you already claimed** to see what is left; the list stays in this browser."))}
    <div class="ot-totals"><span class="ot-label">${t("Still to claim")}</span><span id="otTotals">${otTotals(all)}</span></div>
    ${groups.map(g => `<h2 class="grp">${t(g)}</h2><div class="ot-sets">${ONE_TIME.filter(s => s.group === g).map(set).join("")}</div>`).join("")}
    <p class="mode-src">${t("Sources")}: <a href="https://docs.google.com/spreadsheets/d/1bJnnC_xOSPB132GX17VS2KeKWhZz3cVBj36yY39OJ94" target="_blank" rel="noopener noreferrer">${t("PGR INFO spreadsheet")}</a>, <a href="https://grayravens.com/wiki/Guides/Beginner%27s_Guide" target="_blank" rel="noopener noreferrer">${t("Beginner's Guide (GRAY RAVENS wiki)")}</a>. ${t("Totals are added up by the site.")}</p>`;
}
// After a change, only the counts are redrawn: the boxes keep their focus
function otRefresh(sets) {
  $("#otTotals").innerHTML = otTotals(ONE_TIME.flatMap(s => s.items));
  for (const s of sets) {
    $(`[data-ot-prog="${CSS.escape(s.id)}"]`).innerHTML = otProgress(s);
    $(`[data-ot-mark="${CSS.escape(s.id)}"]`).textContent = otMarkLabel(s);
  }
}
$("#main").addEventListener("change", e => {
  const box = e.target.closest("[data-ot-item]");
  if (!box) return;
  oneTimeDone[box.checked ? "add" : "delete"](box.dataset.otItem);
  saveOneTime();
  otRefresh(ONE_TIME.filter(s => s.items.some(item => item.id === box.dataset.otItem)));
});
$("#main").addEventListener("click", e => {
  const mark = e.target.closest("[data-ot-mark]");
  if (!mark) return;
  const set = ONE_TIME.find(s => s.id === mark.dataset.otMark), on = !set.items.every(item => oneTimeDone.has(item.id));
  for (const item of set.items) {
    oneTimeDone[on ? "add" : "delete"](item.id);
    const box = $(`[data-ot-item="${CSS.escape(item.id)}"]`);
    if (box) box.checked = on;
  }
  saveOneTime();
  otRefresh([set]);
});
// Which lists are open survives the redraws ("toggle" does not bubble, so it is caught on the way down)
$("#main").addEventListener("toggle", e => {
  const id = e.target.dataset?.otSet;
  if (id) oneTimeOpen[e.target.open ? "add" : "delete"](id);
}, true);

/* ---------- Art close up: memory art, and the pictures of a construct's art box ---------- */
// arts: [{ src, alt }]; with more than one, arrows (and the arrow keys) go through them
// A finger swipe sideways on "selector" inside "root": go(1) for the next picture, go(-1) for the one before. Two fingers
// (pinch) and a zoomed-in page are left to the browser
function onSwipe(root, selector, go) {
  let from = null;
  root.addEventListener("pointerdown", e => {
    const area = e.pointerType === "touch" && e.isPrimary && !(window.visualViewport?.scale > 1.01) && e.target.closest(selector);
    from = area ? { x: e.clientX, y: e.clientY, area } : null;
  });
  root.addEventListener("pointercancel", () => { from = null; });
  root.addEventListener("pointerup", e => {
    if (!from || !e.isPrimary) return;
    const dx = e.clientX - from.x, dy = e.clientY - from.y, { area } = from;
    from = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > 1.5 * Math.abs(dy)) go(dx < 0 ? 1 : -1, area);
  });
}
// The close-up viewer: title and version on top, the picture in the middle and, with more than one, a strip of thumbnails
// below. arts: [{ src, alt, title, name, group }]; title, name (of the version) and group (of the strip) are optional
function zoomArt(arts, at, label) {
  const box = document.createElement("div");
  box.className = "art-zoom";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", label);
  const nav = arts.length > 1;
  const groups = [...new Set(arts.map(a => a.group || ""))];
  const strip = nav ? `<div class="az-strip">${groups.map(group => `<div class="az-group">${group ? `<small>${esc(group)}</small>` : ""}<div>${arts.map((a, i) => (a.group || "") === group
    ? `<button type="button" class="slot az-thumb" data-az="${i}" aria-label="${esc([group, a.name || a.alt].filter(Boolean).join(" · "))}">${pic(a.src)}</button>` : "").join("")}</div></div>`).join("")}</div>` : "";
  box.innerHTML = `<div class="az-panel">
    <header class="az-head"><div><h2></h2><p></p></div><a class="az-full" target="_blank" rel="noopener">${t("Full size")}</a><button type="button" class="close" aria-label="${t("Close")}">×</button></header>
    <div class="az-stage"><img alt="">${nav ? `<button type="button" class="prev" aria-label="${t("Previous art")}">‹</button><button type="button" class="next" aria-label="${t("Next art")}">›</button>` : ""}</div>
    ${nav ? `<footer class="az-foot"><span class="az-count"></span>${strip}</footer>` : ""}
  </div>`;
  const $in = sel => box.querySelector(sel);
  const show = to => {
    at = Math.max(0, Math.min(to, arts.length - 1));
    const art = arts[at], big = $in(".az-stage img");
    big.src = art.src;
    big.alt = art.alt;
    $in("h2").textContent = art.title || art.alt;
    $in(".az-head p").textContent = [art.group, art.name].filter(Boolean).join(" · ");
    $in(".az-full").href = "/" + art.src.replace(/^\//, "");
    if (!nav) return;
    $in(".prev").hidden = at === 0;
    $in(".next").hidden = at === arts.length - 1;
    $in(".az-count").textContent = `${at + 1} / ${arts.length}`;
    box.querySelectorAll(".az-thumb").forEach(b => b.setAttribute("aria-current", Number(b.dataset.az) === at));
    // Keeps the current thumbnail in sight without moving anything but the strip
    const thumb = $in(`.az-thumb[data-az="${at}"]`), bar = $in(".az-strip");
    if (bar.clientWidth) bar.scrollLeft += thumb.getBoundingClientRect().left - bar.getBoundingClientRect().left - (bar.clientWidth - thumb.offsetWidth) / 2;
  };
  // The box lives on <body>, outside the page that gets redrawn: leaving the page (Back, Forward) must close it too
  const close = () => { box.remove(); document.removeEventListener("keydown", onKey); removeEventListener("popstate", close); };
  const onKey = k => {
    if (k.key === "Escape") close();
    else if (nav && k.key === "ArrowLeft") show(at - 1);
    else if (nav && k.key === "ArrowRight") show(at + 1);
  };
  box.addEventListener("click", ev => {
    const btn = ev.target.closest("button");
    if (btn?.classList.contains("prev")) show(at - 1);
    else if (btn?.classList.contains("next")) show(at + 1);
    else if (btn?.dataset.az) show(Number(btn.dataset.az));
    // The dark around the panel closes it, as does the button; clicks inside the panel don't
    else if (btn?.classList.contains("close") || ev.target === box) close();
  });
  if (nav) onSwipe(box, ".az-stage", step => show(at + step));
  document.addEventListener("keydown", onKey);
  addEventListener("popstate", close);
  document.body.append(box);
  show(at);
  $in(".close").focus();
}
document.addEventListener("click", e => {
  const img = e.target.closest?.(".mem-art-col > img");
  if (!img) return;
  const arts = [...img.closest(".mem-arts-list").querySelectorAll(":scope > .mem-art-col > img")];
  zoomArt(arts.map(a => ({ src: a.dataset.full, alt: a.alt })), arts.indexOf(img), t("Memory art, close up"));
});

/* ---------- New tags: gone once the tile or build is clicked ---------- */
$("#main").addEventListener("click", e => {
  const item = e.target.closest?.("[data-new]");
  if (!item) return;
  markSeen(item.dataset.new);
  item.removeAttribute("data-new");
  item.querySelector(".t-new, i.new")?.remove();
});
/* ---------- Hero belt: scrolls by itself, and a mouse or a finger can drag it ---------- */
// One loop for the page's life: it finds the track on each frame, so a re-rendered home page needs no setup
const heroBeltState = { track: null, x: 0, drag: null, dragged: false, touched: 0 };
const heroReduced = matchMedia("(prefers-reduced-motion:reduce)");
function heroBeltFrame(last, now) {
  const track = $(".hero-track"), s = heroBeltState, half = track ? track.scrollWidth / 2 : 0;
  if (track && half) {
    const loop = track.children.length / 2 * 5;
    if (s.track !== track) { s.track = track; s.x = -(track.dataset.start / loop) * half; }
    // Hover or focus holds the belt only while the visitor keeps touching it: after 1.5s without a move, click or drag it runs again
    const hold = s.drag || heroReduced.matches || (track.matches(":hover, :focus-within") && now - s.touched < 1500);
    if (!hold) s.x -= Math.min(now - last, 100) / 1000 * (half / loop);
    s.x = ((s.x % half) - half) % half;
    track.style.transform = `translateX(${s.x}px)`;
  }
  requestAnimationFrame(t => heroBeltFrame(now, t));
}
requestAnimationFrame(t => heroBeltFrame(t, t));
$("#main").addEventListener("pointerdown", e => {
  const art = e.target.closest?.(".hero-art");
  if (!art || (e.pointerType === "mouse" && e.button !== 0)) return;
  heroBeltState.touched = e.timeStamp;
  heroBeltState.drag ={ art, id: e.pointerId, from: e.clientX, x: heroBeltState.x, moved: false };
});
addEventListener("pointermove", e => {
  const s = heroBeltState, drag = s.drag;
  if (e.target.closest?.(".hero-art")) s.touched = e.timeStamp;
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.from;
  if (!drag.moved) {
    if (Math.abs(dx) < 6) return;
    drag.moved = true;
    drag.art.classList.add("dragging");
    drag.art.setPointerCapture?.(e.pointerId);
  }
  s.x = drag.x + dx;
});
const heroBeltEnd = () => {
  const s = heroBeltState;
  if (!s.drag) return;
  s.drag.art.classList.remove("dragging");
  s.touched = performance.now();
  s.dragged = s.drag.moved;
  s.drag = null;
  // If the pointer left the links there is no click to swallow, and the flag must not eat the next real one
  setTimeout(() => { s.dragged = false; }, 0);
};
addEventListener("pointerup", heroBeltEnd);
addEventListener("pointercancel", heroBeltEnd);
// A drag ends with a click on the link under the finger; it must not open the character
$("#main").addEventListener("click", e => {
  if (heroBeltState.dragged && e.target.closest?.(".hero-art")) { e.preventDefault(); e.stopPropagation(); }
}, true);
$("#main").addEventListener("dragstart", e => { if (e.target.closest?.(".hero-art")) e.preventDefault(); });
/* ---------- Team Builder: its code (editor.js) and catalog load only when the page opens ---------- */
let editorState = "", editorLoad = null;
// editor.js and admin-panel.js sit in the browser cache for hours (the zone sets a browser TTL): they borrow the ?v= of this file's own address, which changes every deploy
const APP_VERSION = new URL(document.currentScript?.src || location.href).search;
const loadScript = src => new Promise((done, fail) => {
  const script = document.createElement("script");
  script.src = src + APP_VERSION;
  script.onload = done;
  script.onerror = fail;
  document.head.append(script);
});
// Loads once, whoever asks first: the Team Builder page, or the community teams of the other pages
function loadEditor() {
  if (editorLoad) return editorLoad;
  editorState = "loading";
  return editorLoad = loadScript("data/catalog-data.js").then(() => Promise.all([loadScript("data/team-effects-data.js"), LANG === "pt" ? loadScript("data/pt/effects.js").catch(() => {}) : null])).then(() => loadScript("editor.js"))
    .then(() => { editorState = "ready"; }, () => { editorState = "failed"; throw new Error("editor.js failed to load"); });
}
function editorPage() {
  if (editorState === "ready") return teamBuilder();
  const head = `<h1>${t("Team Builder")}</h1>`;
  if (editorState === "failed") return `${head}<p class="empty">${t("The Team Builder failed to load. Reload the page to try again.")}</p>`;
  loadEditor().catch(() => {}).then(() => { if (location.pathname === "/editor") route(); });
  return `${head}<p class="empty">${t("Loading...")}</p>`;
}

/* ---------- community teams: approved teams sent from the Team Builder, read from /api/teams ---------- */
// They join PAGES and COMPS as one more composition on their page, so the lists, the character pages and the search
// show them like any other build. If the API fails or has no teams, the site stays as it is
function addCommunity(list) {
  let added = 0;
  for (const item of list) {
    const team = edClean(item?.team), cards = edCards(team), id = `c-${item?.id}`;
    if (!team.page || cards.length < 3 || !/^c-\d+$/.test(id)) continue;
    const comp = `community-${team.page}`;
    if (!COMPS[comp]) {
      const { c1, c2, cp } = edTheme(team);
      COMPS[comp] = { name: "Community", c1, c2, cp, variants: [] };
      (PAGES[team.page] ||= []).push(comp);
    }
    const author = typeof item.author === "string" ? item.author.slice(0, 32) : "";
    const date = Number.isFinite(item.created) ? localDay(item.created) : undefined;
    const updated = Number.isFinite(item.updated) ? localDay(item.updated) : undefined;
    // teamId, user and likes are for the buttons of the build page: like, report, delete
    // focus: the character the team is shown by (chosen in the Team Builder, or else the most invested one)
    COMPS[comp].variants.push({ id, name: team.name.trim() || t("Untitled team"), sub: team.sub.trim(), slug: teamSlug(team.name), author: author || undefined, date, cards,
      focus: team.cards[edFocus(team)]?.char || "",
      // The team as the Team Builder keeps it, for the Team Effects box (teamEffectsHtml() in editor.js)
      team,
      desc: team.desc.trim(), tags: team.tags,
      teamId: item.id, user: typeof item.user === "string" ? item.user : "", likes: Number(item.likes) || 0,
      // updated: the day of its last edit; cost: Black Cards and weapon resonances it takes (the first tags of its row and page)
      // active: the moment of its last edit, or else of its post (ms), for "Last updated" on its page
      updated, active: Number.isFinite(item.updated) ? item.updated : item.created, cost: edTeamCost(team) });
    added++;
  }
  return added;
}
// Turns true once the community teams arrived (or failed to): a user's page says "Loading..." until then
let communityReady = false;
function loadCommunity() {
  const get = url => fetch(url).then(r => r.ok ? r.json() : []).catch(() => []);
  get(`/api/teams${freshQuery()}`).then(async list => {
    try { await addCommunityList(list); } finally {
      communityReady = true;
      if (location.pathname.startsWith("/user/")) route(true);
    }
  });
}
async function addCommunityList(list) {
  if (!Array.isArray(list) || !list.length) return;
  const before = pageSignatures();
  try { await loadEditor(); } catch { return; /* the editor did not load: the pages stay empty */ }
  if (!addCommunity(list)) return;
  characterList = null;
  searchItems = null;
  redrawCommunity(before);
}
// What each page lists, to tell which pages the community teams changed
const pageSignatures = () => Object.fromEntries(Object.entries(PAGES).map(([path, ids]) =>
  [path, JSON.stringify(ids.map(id => [id, (COMPS[id]?.variants || []).map(v => v.id)]))]));
// Draws again only what the community teams changed on the page on screen. Drawing the whole page again
// looks like a second load: images reappear, and the home page restarts its animation with a new phrase
function redrawCommunity(before) {
  const [kind, key, part] = location.pathname.split("/").filter(Boolean);
  if (kind === "teams" && !key) return route(true);
  if (!kind) {
    const grid = $(".home-grid"), next = document.createElement("template");
    next.innerHTML = homeGrid();
    if (grid) morph(grid, next.content.firstElementChild);
    return;
  }
  if (kind === "constructs") return route(true);
  if (!TEAM_LISTS[kind] || !key) return;
  const path = `${kind}/${key}`;
  if (before[path] === pageSignatures()[path]) return;
  // A build open on its own page stays as it is while it still exists
  const pick = teamPick(kind, part);
  if (pick && shown && COMPS[shown] && (!COMPS[shown].variants || COMPS[shown].variants.some(v => v.id === chosen))) return;
  route(true);
}

/* ---------- accounts: log in with Discord, like, report and delete teams (functions/api/) ---------- */
// The account of this browser, from /api/me. ready turns true once the answer arrives, logged in or not
const account = { user: null, liked: new Set(), disliked: new Set(), ready: false, teams: null, drafts: null,
  profile: null, unread: 0, notes: null }; // profile: the account's own; notes: its notifications, read again on each visit
const loginHref = (back = location.pathname + location.search) => `/api/auth/login?back=${encodeURIComponent(back)}`;
// The Sign in page (/account while logged out) lists the ways to log in; it remembers the page to come back to
const signInHref = (back = location.pathname + location.search) => `/account?back=${encodeURIComponent(back)}`;
// Only a path of this site, never another site (//example.com) or the Sign in page itself
const backPath = () => {
  const back = new URLSearchParams(location.search).get("back") || "";
  return /^\/(?![/\\])/.test(back) && !/^\/account(?:[/?#]|$)/.test(back) ? back : "/account";
};
// After a change of their own (publish, like, delete), the visitor's next pages skip the 30 s cache of /api/teams for a minute
const FRESH_KEY = "dominik-fresh";
function markFresh() { try { sessionStorage.setItem(FRESH_KEY, String(Date.now())); } catch { /* storage blocked: the change shows within 30 s */ } }
function freshQuery() {
  try { const at = Number(sessionStorage.getItem(FRESH_KEY)); return Date.now() - at < 60e3 ? `?fresh=${at}` : ""; } catch { return ""; }
}
const postJson = (url, body, method = "POST") => fetch(url, { method, headers: { "content-type": "application/json" }, body: body && JSON.stringify(body) })
  .then(async r => ({ status: r.status, ...(await r.json().catch(() => ({}))) })).catch(() => ({ error: "network" }));
// Keep in step with REASONS in functions/api/report.js
const REPORT_REASONS = ["Offensive or hateful", "Spam or advertising", "Wrong or misleading build", "Copied from someone else", "Other"];
// Keep in step with COMMENT_REASONS in functions/api/report.js
const COMMENT_REASONS = ["Offensive or hateful", "Spam or advertising", "Other"];
// The pages that change with the account, drawn again once it is known: a build page, a user's page, /account and /admin
const accountPages = () => ["account", "admin", "user"].includes(location.pathname.split("/")[1]) || Boolean(shown);

// Resolves once the answer is in. The Team Builder asks again before sending a "logged out" visitor to Sign in:
// they may have logged in after this page loaded (another tab, or the Back button bringing back this page)
function loadAccount() {
  return fetch("/api/me").then(r => r.ok ? r.json() : null).catch(() => null).then(me => {
    account.user = me?.user || null;
    account.liked = new Set(me?.liked || []);
    account.disliked = new Set(me?.disliked || []);
    account.unread = me?.unread || 0;
    account.ready = true;
    drawAccount();
    if (accountPages()) route(true);
    if (account.user) syncAll();
  });
}

/* ---------- sync: the Planner, the checklist and the Team Builder's open team follow the account (functions/api/sync.js) ----------
   The browser's own copy stays the one the page reads and works logged out. Logged in, each edit is also sent to the account,
   and on load the newest copy wins. The Team Builder adds its own entry to SYNC (editor.js) */
// get: what is sent. set: puts what came from the account in memory and in this browser
const SYNC = {
  calculator: {
    get: () => calc,
    blank: () => JSON.stringify(calc) === JSON.stringify(newCalc()),
    set(data) {
      for (const key of Object.keys(calc)) delete calc[key];
      Object.assign(calc, newCalc(), data);
      if (!PULL_ODDS[calc.pullKind]) calc.pullKind = newCalc().pullKind;
      for (const key of ["owned", "plans", "pullsBy", "doneEvents"]) if (!calc[key] || typeof calc[key] !== "object") calc[key] = {};
      try { localStorage.setItem(CALC_KEY, JSON.stringify(calc)); } catch { /* storage blocked: it lasts until the page closes */ }
    }
  },
  "one-time": {
    get: () => [...(oneTimeDone ||= readOneTime())],
    blank: () => !(oneTimeDone ||= readOneTime()).size,
    set(data) {
      oneTimeDone = new Set(data.filter(id => typeof id === "string"));
      try { localStorage.setItem(ONE_TIME_KEY, JSON.stringify([...oneTimeDone])); } catch { /* storage blocked: it lasts until the page closes */ }
    }
  }
};
// Per key: at is when this browser's copy was last edited, base the account's time it was last in step with
const SYNC_META = "dominik-sync";
const syncMeta = key => { try { return JSON.parse(localStorage.getItem(SYNC_META))?.[key] || {}; } catch { return {}; } };
function syncWrite(key, part) {
  try {
    const all = JSON.parse(localStorage.getItem(SYNC_META)) || {};
    all[key] = { ...all[key], ...part };
    localStorage.setItem(SYNC_META, JSON.stringify(all));
  } catch { /* storage blocked: the account's copy is checked again on the next visit */ }
}
const syncTimers = {};
// Keys whose copies differ and wait for their page to be opened to ask which one to keep
const syncWaiting = new Set();
// Called after every save of a synced thing in this browser: stamps it, and sends it a moment later when logged in
function syncChanged(key) {
  syncWrite(key, { at: Date.now() });
  if (!account.user) return;
  clearTimeout(syncTimers[key]);
  syncTimers[key] = setTimeout(() => syncPush(key), 2000);
}
async function syncPush(key) {
  const { at = 0 } = syncMeta(key);
  if (!account.user || !SYNC[key] || !at || SYNC[key].paused?.()) return;
  const result = await postJson("/api/sync", { key, data: SYNC[key].get(), updated: at }, "PUT");
  // Not sent (offline, logged out, too big, or the account already holds a newer copy): this browser's copy stays,
  // and the next load compares them again
  if (result.ok) syncWrite(key, { base: result.updated });
}
// Brings this browser and the account into step for one key. Returns true when the account's copy replaced this browser's
const syncKey = async key => {
  const spec = SYNC[key], meta = syncMeta(key);
  // The server never stamps more than 5 minutes ahead (functions/api/sync.js): a base further on was not written by it,
  // and trusting it would send this browser's copy over the account's without asking. Read as never in step
  const base = meta.base > Date.now() + 10 * 60e3 ? 0 : meta.base || 0;
  let { at = 0 } = meta;
  const remote = await fetch(`/api/sync?key=${key}`).then(r => r.ok ? r.json() : null).catch(() => null);
  // paused: the thing is not this browser's own copy right now (a published team being edited), so nothing is swapped or sent
  if (!spec || !remote || spec.paused?.()) return false;
  // Data made before the sync existed has no stamp: count it as an edit, so it is sent or asked about, never silently replaced
  if (!at && !base && !spec.blank?.()) syncWrite(key, { at: at = Date.now() });
  const theirs = remote.updated || 0;
  if (!remote.data || theirs <= base) {
    if (at > base) syncPush(key);
    return false;
  }
  // Another device saved after this one was last in step. If this browser also has newer edits that differ, ask which to keep,
  // but only on that thing's own page (/calculator, /one-time, /editor): elsewhere nothing changes until the visitor opens it
  const differ = at > base && JSON.stringify(spec.get()) !== JSON.stringify(remote.data);
  if (differ && location.pathname.split("/")[1] !== key) {
    syncWaiting.add(key);
    return false;
  }
  syncWaiting.delete(key);
  if (differ && !confirm(t("This device and your account have different saved data for {what}. OK uses your account's copy; Cancel keeps this device's.", { what: t(key === "calculator" ? "the Planner" : key === "one-time" ? "the One-Time checklist" : "the Team Builder") }))) {
    syncWrite(key, { at: Date.now(), base: theirs });
    syncPush(key);
    return false;
  }
  spec.set(remote.data);
  syncWrite(key, { at: theirs, base: theirs });
  return true;
};
async function syncAll() {
  const changed = await Promise.all(Object.keys(SYNC).map(syncKey));
  if (changed.some(Boolean)) route(true);
}
// A page restored from the back/forward cache keeps the account it had when it was left
addEventListener("pageshow", e => { if (e.persisted) loadAccount(); });
// The account line at the foot of the side menu: who is signed in, then the notifications and the admin panel as icons
function drawAccount() {
  const box = $("#accountBox");
  if (!box) return;
  const user = account.user, unread = user ? account.unread : 0;
  // The bell leads to the list on /account. The closed rail only shows the avatar, which gets a mark, and on phones,
  // where the menu is closed, the menu button gets one too
  const label = unread ? tn(unread, "{n} unread notification", "{n} unread notifications") : t("Notifications");
  const icon = (cls, href, name, art, extra = "") => `<a class="account-ico ${cls}" href="${href}" aria-label="${esc(name)}" title="${esc(name)}"><svg class="ico" aria-hidden="true"><use href="#${art}"/></svg>${extra}</a>`;
  $("#menuBtn")?.classList.toggle("has-news", unread > 0);
  const person = '<svg class="ico ico-art ico-person" aria-hidden="true"><rect width="100%" height="100%"/></svg>';
  box.innerHTML = user
    ? `<a class="account-me${unread ? " has-news" : ""}" href="/account" title="${esc(user.name)}">${AVATAR_KEY.test(user.avatar || "") ? avatar(user.avatar) : person}<span>${esc(user.name)}</span></a>`
      + icon("account-bell", "/account#notifications", label, "i-bell", unread ? `<b aria-hidden="true">${unread > 99 ? "99+" : unread}</b>` : "")
      + (user.admin || user.no2fa ? icon("account-admin", "/admin", t("Admin panel"), "i-shield") : "")
    : `<a class="account-login" href="${esc(signInHref())}" data-signin>${person}${t("Sign in")}</a>`;
}
// A login link carries the page the visitor is on, which changes as they browse
document.addEventListener("click", e => {
  const login = e.target.closest("[data-login]"), signIn = e.target.closest("[data-signin]");
  if (login) login.href = loginHref(login.dataset.back || location.pathname + location.search);
  if (signIn && location.pathname !== "/account") signIn.href = signInHref();
}, true);
async function logOut() {
  await postJson("/api/auth/logout");
  location.href = "/";
}

// The like button of a community build, at the right of its title: the game's thumbs-up icon and the count
function likeButton(v) {
  if (!v?.teamId) return "";
  const liked = account.liked.has(v.teamId), inner = `${gameIcon("like")}<span>${v.likes}</span>`;
  return account.user
    ? `<button class="like-btn${liked ? " on" : ""}" data-like="${v.teamId}" aria-pressed="${liked}" aria-label="${t("Like")}" title="${t("Like")}">${inner}</button>`
    : `<a class="like-btn" href="${esc(signInHref())}" data-signin title="${t("Log in to like")}">${inner}</a>`;
}
// The dislike button, beside the like one: the same icon upside down and no count. Dislikes are only collected
// (admins see them in /admin); they never change the count or the order of the teams. Not on the visitor's own team
function dislikeButton(v) {
  if (!v?.teamId || (account.user && v.user === account.user.id)) return "";
  const on = account.disliked.has(v.teamId), inner = gameIcon("like");
  return account.user
    ? `<button class="like-btn dislike-btn${on ? " on" : ""}" data-dislike="${v.teamId}" aria-pressed="${on}" aria-label="${t("Dislike")}" title="${t("Dislike")}">${inner}</button>`
    : `<a class="like-btn dislike-btn" href="${esc(signInHref())}" data-signin title="${t("Log in to dislike")}">${inner}</a>`;
}
// Anyone, logged in or not, can start a new team from a published one (edLoadCopy in editor.js)
const copyButton = v => v?.teamId ? `<button class="tool" data-team-copy="${v.teamId}" title="${t("Copy to Team Builder")}">${t("Copy")}</button>` : "";
// Report, edit and delete, beside Export on a community build
function teamActions(v) {
  if (!v?.teamId) return "";
  const user = account.user, mine = Boolean(user) && v.user === user.id;
  const report = user && !mine ? `<button class="tool" data-report="${v.teamId}">${t("Report")}</button>` : "";
  const edit = user && (mine || user.admin) ? `<button class="tool" data-team-edit="${v.teamId}">${t("Edit")}</button>` : "";
  const remove = user && (mine || user.admin) ? `<button class="tool ed-danger" data-team-delete="${v.teamId}">${mine ? t("Delete") : t("Remove (admin)")}</button>` : "";
  return `<span class="team-actions">${report}${edit}${remove}</span>`;
}
const variantOf = teamId => Object.values(COMPS).flatMap(c => c.variants || []).find(v => v.teamId === teamId);
// A like or a dislike (down). Giving one takes the other back, here and on the server
async function toggleLike(button, down = false) {
  const id = Number(down ? button.dataset.dislike : button.dataset.like), v = variantOf(id);
  const mine = down ? account.disliked : account.liked, other = down ? account.liked : account.disliked, on = !mine.has(id);
  button.disabled = true;
  const result = await postJson("/api/like", { id, on, down });
  button.disabled = false;
  if (result.error === "login") { location.href = signInHref(); return; }
  if (result.error === "limit") { alert(t("Too many likes and dislikes in the last hour. Try again later.")); return; }
  if (result.error === "own") { alert(t("You can't dislike your own team.")); return; }
  if (result.error) { alert(t("That didn't work. Reload the page and try again.")); return; }
  if (on) { mine.add(id); other.delete(id); } else mine.delete(id);
  if (v) v.likes = result.likes;
  const likeBtn = $(`[data-like="${id}"]`), dislikeBtn = $(`[data-dislike="${id}"]`);
  for (const [b, pressed] of [[likeBtn, account.liked.has(id)], [dislikeBtn, account.disliked.has(id)]]) {
    if (!b) continue;
    b.classList.toggle("on", pressed);
    b.setAttribute("aria-pressed", pressed);
  }
  // The count, not the icon, which is a span too
  if (likeBtn) $("span:not(.gi)", likeBtn).textContent = result.likes;
  markFresh();
}
async function deleteTeam(id) {
  const mine = variantOf(id)?.user === account.user?.id;
  if (!confirm(mine ? t("Delete this team for good? Its likes and dislikes go with it.") : t("Take this team off the site? It can be restored from the admin panel."))) return;
  const result = await postJson("/api/team-delete", { id });
  if (!result.ok) { alert(t("The team could not be deleted. Reload the page and try again.")); return; }
  markFresh();
  location.href = `/${location.pathname.split("/").filter(Boolean).slice(0, 2).join("/")}`;
}
$("#main").addEventListener("click", e => {
  const like = e.target.closest("[data-like]"), dislike = e.target.closest("[data-dislike]"), report = e.target.closest("[data-report]"), remove = e.target.closest("[data-team-delete]"), edit = e.target.closest("[data-team-edit]");
  if (edit && confirm(t("Open this team in the Team Builder? It replaces the team saved in your editor."))) location.href = `/editor?edit=${Number(edit.dataset.teamEdit)}`;
  const copyTeam = e.target.closest("[data-team-copy]");
  if (copyTeam && confirm(t("Copy this team's setup to the Team Builder? It replaces the team saved in your editor."))) location.href = `/editor?copy=${Number(copyTeam.dataset.teamCopy)}`;
  if (like) toggleLike(like);
  if (dislike) toggleLike(dislike, true);
  if (report) openReport(Number(report.dataset.report));
  if (remove) deleteTeam(Number(remove.dataset.teamDelete));
});
/* ---------- comments under a community team, with one level of replies: /api/comments ---------- */
const COMMENT_MAX = 500;
const commentsCache = new Map(); // team id -> its comments, so a redraw of the page doesn't blink
const replyingTo = new Map(); // team id -> the comment whose reply box is open
// A deleted comment keeps its place while it has replies, and doesn't count
const commentCount = list => list.filter(c => !c.deleted).length;
const COMMENT_ERRORS = {
  links: "Links are not allowed in comments.",
  long: "That comment is too long.",
  limit: "You are commenting too fast. Wait a little and try again.",
  duplicate: "You already wrote that.",
  gone: "This team is no longer on the site.",
  nocomment: "The comment you were answering is gone.",
  login: "Log in with Discord to comment.",
  network: "The comment could not be sent. Check your connection and try again."
};
function commentRow(c, list) {
  const target = location.hash === `#comment-${c.id}` ? " cm-target" : "";
  if (c.deleted) return `<div class="cm cm-deleted${target}" id="comment-${c.id}"><p>${t("Comment deleted")}</p></div>`;
  const mine = account.user?.id === c.user, canDelete = mine || account.user?.admin;
  const del = canDelete ? `<button type="button" class="cm-del" data-comment-delete="${c.id}">${mine ? t("Delete") : t("Remove (admin)")}</button>` : "";
  // The name and the icon open the person's page; a deleted account has none
  const known = /^[\w-]{1,32}$/.test(c.user || "") && c.author !== "Deleted account";
  const face = known ? `<a class="cm-face" href="${esc(userHref(c.user, c.author))}" tabindex="-1" aria-hidden="true">${avatar(c.avatar)}</a>` : `<span class="cm-face">${avatar("")}</span>`;
  const name = known ? `<a href="${esc(userHref(c.user, c.author))}">${esc(c.author)}</a>` : esc(c.author);
  // Under the top comment of its group, who is being answered goes without saying
  const answered = c.replyTo && c.replyTo !== c.parent && list.find(o => o.id === c.replyTo && !o.deleted);
  const to = answered ? `<small class="cm-to">${t("Replying to {name}", { name: esc(answered.author) })}</small>` : "";
  const actions = account.user ? `<div class="cm-actions"><button type="button" data-comment-reply="${c.id}">${t("Reply")}</button>${mine ? "" : `<button type="button" data-comment-report="${c.id}">${t("Report")}</button>`}</div>` : "";
  return `<div class="cm${target}" id="comment-${c.id}">${face}<div class="cm-main"><div class="cm-head"><b>${name}</b><time datetime="${new Date(c.created).toISOString()}">${esc(localDateTime(c.created))}</time>${del}</div>${to}<p>${esc(c.body)}</p>${actions}</div></div>`;
}
// The form for a new comment, or, with the comment answered, for a reply
function commentForm(teamId, answered) {
  const label = answered ? t("Write a reply...") : t("Write a comment...");
  const cancel = answered ? `<button type="button" class="tool" data-reply-cancel>${t("Cancel")}</button>` : "";
  return `<form class="cm-form" data-comment-form="${teamId}"${answered ? ` data-reply-to="${answered.id}"` : ""}><textarea name="body" rows="${answered ? 2 : 3}" maxlength="${COMMENT_MAX}" required placeholder="${label}" aria-label="${label}"></textarea>
    <div class="cm-bar"><span class="cm-status" role="status" aria-live="polite"></span>${cancel}<button class="tool ed-primary">${answered ? t("Post reply") : t("Post comment")}</button></div></form>`;
}
// Each top comment with its replies under it, and the open reply box at the end of its group
function commentThreads(teamId, list) {
  const open = account.user && list.find(c => c.id === replyingTo.get(teamId) && !c.deleted);
  return list.filter(c => !c.parent).map(top => {
    const replies = list.filter(c => c.parent === top.id).map(c => `<li>${commentRow(c, list)}</li>`).join("");
    const form = open && (open.parent || open.id) === top.id ? commentForm(teamId, open) : "";
    return `<li>${commentRow(top, list)}${replies || form ? `<div class="cm-replies">${replies ? `<ul>${replies}</ul>` : ""}${form}</div>` : ""}</li>`;
  }).join("");
}
function commentsSection(teamId, load = true) {
  if (!teamId) return "";
  const list = commentsCache.get(teamId);
  if (load) queueMicrotask(() => loadComments(teamId));
  const form = account.user ? commentForm(teamId)
    : account.ready ? `<p class="cm-login"><a href="${esc(signInHref())}" data-signin>${t("Log in with Discord to comment")}</a></p>` : "";
  return `<section class="comments" id="comments" data-comments="${teamId}"><h2>${gameIcon("chat")}${t("Comments")}${list ? ` (${commentCount(list)})` : ""}</h2>${form}
    ${list ? (list.length ? `<ul class="cm-list">${commentThreads(teamId, list)}</ul>` : `<p class="empty">${t("No comments yet.")}</p>`) : `<p class="empty">${t("Loading...")}</p>`}</section>`;
}
async function loadComments(teamId) {
  const result = await fetch(`/api/comments?team=${teamId}`).then(r => r.ok ? r.json() : null).catch(() => null);
  if (!result?.comments) return;
  commentsCache.set(teamId, result.comments);
  paintComments(teamId);
  toComment();
}
// A link to one comment scrolls to it once, when the comments arrive
let anchoredAt = "";
function toComment() {
  const row = /^#comment-\d+$/.test(location.hash) && anchoredAt !== location.href && $(location.hash);
  if (!row || row.closest("[hidden]")) return;
  anchoredAt = location.href;
  row.scrollIntoView({ block: "center" });
}
// Draws the section again keeping what is typed in the comment box and in the reply box, and where the cursor was
function paintComments(teamId) {
  const count = $(`[data-guide-count="${teamId}"]`);
  if (count) count.textContent = commentsLabel(teamId);
  const box = $(`[data-comments="${teamId}"]`);
  if (!box) return;
  const find = reply => $(reply ? "[data-reply-to] textarea" : "[data-comment-form]:not([data-reply-to]) textarea", box);
  const typed = [false, true].map(reply => {
    const area = find(reply);
    return area && { reply, text: area.value, at: area === document.activeElement ? [area.selectionStart, area.selectionEnd] : null };
  }).filter(Boolean);
  const next = document.createElement("template");
  next.innerHTML = commentsSection(teamId, false);
  box.innerHTML = $("section", next.content).innerHTML;
  for (const { reply, text, at } of typed) {
    const area = find(reply);
    if (!area) continue;
    area.value = text;
    if (at) { area.focus({ preventScroll: true }); area.setSelectionRange(...at); }
  }
}
async function postComment(form) {
  const teamId = Number(form.dataset.commentForm), replyTo = Number(form.dataset.replyTo) || null;
  const area = form.elements.body, status = $(".cm-status", form), button = $("button:not([type=button])", form);
  const text = area.value.trim();
  if (!text) return;
  button.disabled = true;
  status.textContent = "";
  const result = await postJson("/api/comments", { team: teamId, body: text, replyTo });
  button.disabled = false;
  if (result.error === "login") { location.href = signInHref(); return; }
  if (!result.ok) { status.textContent = t(COMMENT_ERRORS[result.error] || COMMENT_ERRORS.network); return; }
  area.value = "";
  if (replyTo) replyingTo.delete(teamId);
  commentsCache.set(teamId, [...(commentsCache.get(teamId) || []), result.comment]);
  paintComments(teamId);
}
async function deleteComment(button) {
  const id = Number(button.dataset.commentDelete), box = button.closest("[data-comments]"), teamId = Number(box.dataset.comments);
  const mine = commentsCache.get(teamId)?.find(c => c.id === id)?.user === account.user?.id;
  if (!confirm(mine ? t("Delete this comment for good?") : t("Hide this comment? It stays in the database, out of sight."))) return;
  const result = await postJson("/api/comments", { id }, "DELETE");
  if (!result.ok) { alert(t("The comment could not be deleted. Reload the page and try again.")); return; }
  // Read again: with replies the comment stays as "deleted", and an empty one may have gone with its last reply
  loadComments(teamId);
}
// Opens the reply box under a comment's group, or closes it (id null)
function replyBox(teamId, id) {
  const open = $(`[data-comments="${teamId}"] [data-reply-to] textarea`);
  // A reply box open under another comment is closed first, so its text isn't carried to someone else
  if (open) open.value = "";
  if (id) replyingTo.set(teamId, id);
  else replyingTo.delete(teamId);
  paintComments(teamId);
  if (id) $(`[data-comments="${teamId}"] [data-reply-to] textarea`)?.focus();
}
addEventListener("submit", e => {
  if (!e.target.matches?.("[data-comment-form]")) return;
  e.preventDefault();
  postComment(e.target);
});
addEventListener("click", e => {
  const box = e.target.closest?.("[data-comments]");
  if (!box) return;
  const teamId = Number(box.dataset.comments);
  const del = e.target.closest("[data-comment-delete]"), reply = e.target.closest("[data-comment-reply]"), report = e.target.closest("[data-comment-report]");
  if (del) deleteComment(del);
  if (reply) replyBox(teamId, Number(reply.dataset.commentReply));
  if (e.target.closest("[data-reply-cancel]")) replyBox(teamId, null);
  if (report) openReport(Number(report.dataset.commentReport), true);
});
// The report form: a reason from the list and an optional note
function openReport(id, onComment = false) {
  const box = document.createElement("dialog");
  box.className = "report-box";
  box.innerHTML = `<h2>${onComment ? t("Report this comment") : t("Report this team")}</h2><p class="sub">${t("Tell the admins what is wrong with it. They review every report.")}</p>
    <div class="report-reasons">${(onComment ? COMMENT_REASONS : REPORT_REASONS).map((r, i) => `<label><input type="radio" name="reportReason" value="${esc(r)}"${i ? "" : " checked"}> ${t(r)}</label>`).join("")}</div>
    <label class="ed-field"><span>${t("Details · optional")}</span><textarea maxlength="300" rows="3"></textarea></label>
    <p class="report-status" role="status"></p>
    <div class="report-buttons"><button class="tool" data-report-cancel>${t("Cancel")}</button><button class="tool ed-primary" data-report-send>${t("Send report")}</button></div>`;
  document.body.append(box);
  box.addEventListener("close", () => box.remove());
  box.addEventListener("click", async e => {
    if (e.target === box || e.target.closest("[data-report-cancel]")) return box.close();
    const send = e.target.closest("[data-report-send]");
    if (!send) return;
    send.disabled = true;
    const result = await postJson("/api/report", { [onComment ? "comment" : "id"]: id, reason: $("input[name=reportReason]:checked", box).value, note: $("textarea", box).value });
    const status = $(".report-status", box);
    if (result.ok) {
      const again = onComment ? t("You already reported this comment.") : t("You already reported this team.");
      status.textContent = result.already ? again : t("Thanks. The admins will take a look.");
      send.hidden = true;
      $("[data-report-cancel]", box).textContent = t("Close");
      return;
    }
    send.disabled = false;
    status.textContent = { limit: t("You sent many reports today. Try again tomorrow."), login: t("Log in with Discord to report.") }[result.error]
      || t("The report could not be sent. Try again.");
  });
  box.showModal();
}

/* ---------- profiles and notifications: the icon, description and constructs a person shows (/api/profile), and what
   happened on their teams (/api/notifications). The editing is on /account; the page others see is userPage ---------- */
const BIO_MAX = 300; // keep in step with server/profile.js
const AVATAR_KEY = /^[a-z0-9-]{1,60}-(default|awakened|coating-\d+)$/;
// The icon of an account, wherever a person is shown: one of the game's profile icons (assets/profile/), or else a silhouette.
// extra: " large" for the head of a page
function avatar(key, extra = "") {
  return AVATAR_KEY.test(key || "") ? `<span class="avatar${extra}">${pic(`assets/profile/${key}.webp`)}</span>`
    : `<span class="avatar none${extra}"><svg class="ico ico-art ico-person" aria-hidden="true"><rect width="100%" height="100%"/></svg></span>`;
}
function loadNotes() {
  account.notes = fetch("/api/notifications").then(r => r.ok ? r.json() : null).catch(() => null);
  account.notes.then(out => {
    account.notes = out?.notifications || [];
    if (out) { account.unread = out.unread; drawAccount(); }
    if (location.pathname === "/account") route(true);
  });
}
// A comment on one of the account's teams, or a reply to one of its comments
const NOTE_TEXT = { comment: "{name} commented on {team}", reply: "{name} replied to your comment on {team}" };
function noteRow(n) {
  const href = `${buildHref(n.page, `c-${n.team}`, n.name)}#comment-${n.comment}`;
  return `<li class="note${n.read ? "" : " unread"}"><a href="${esc(href)}" data-notice="${n.id}">${avatar(n.avatar)}<span class="note-tx">
    <span>${t(NOTE_TEXT[n.type], { name: `<b>${esc(n.actorName)}</b>`, team: `<b>${esc(n.name)}</b>` })}${n.read ? "" : ` <i class="note-new">${t("New")}</i>`}</span>
    <span class="note-body">${esc(n.excerpt)}</span><small><time datetime="${new Date(n.created).toISOString()}">${esc(localDateTime(n.created))}</time></small></span></a></li>`;
}
function notesSection() {
  const list = Array.isArray(account.notes) ? account.notes.filter(n => NOTE_TEXT[n.type]) : null;
  return `<section class="account-card" id="notifications"><h2>${t("Notifications")}</h2>
    ${!list ? `<p class="sub">${t("Loading...")}</p>` : !list.length ? `<p class="sub">${t("Nothing yet. Comments on your teams and replies to your comments show up here.")}</p>`
      : `<ul class="note-list">${list.map(noteRow).join("")}</ul>${list.some(n => !n.read) ? `<div class="account-buttons"><button type="button" class="tool" data-notes-read>${t("Mark all as read")}</button></div>` : ""}`}</section>`;
}
async function readNotes(body) {
  for (const n of Array.isArray(account.notes) ? account.notes : []) if (body.all || n.id === body.id) n.read = true;
  const result = await postJson("/api/notifications", body);
  if (!result.ok) return;
  account.unread = result.unread;
  drawAccount();
}
// The Profile card of /account shows what is saved; the fields come out with Edit, and close again on the next visit
let editingProfile = false;
function profileSection() {
  const own = account.profile, head = `<section class="account-card" id="profile"><h2>${t("Profile")}</h2>`;
  if (!own || own.then) return `${head}<p class="sub">${t("Loading...")}</p></section>`;
  const count = Object.keys(own.frames).length;
  const intro = `<p class="sub">${t("Anyone can see it on your profile page. Your icon also shows beside your comments.")}</p>`;
  if (!editingProfile) return `${head}${intro}
    <div class="profile-icon">${avatar(own.avatar, " large")}<p class="profile-text${own.bio ? "" : " sub"}">${own.bio ? esc(own.bio) : t("No description yet.")}</p></div>
    <p class="sub">${count ? tn(count, "{n} construct marked.", "{n} constructs marked.") : t("No constructs marked.")}${own.hideFrames ? ` ${t("Hidden from your profile.")}` : ""}</p>
    <div class="account-buttons"><button type="button" class="tool" data-profile-edit>${t("Edit")}</button></div></section>`;
  return `${head}${intro}
    <div class="profile-icon">${avatar(own.avatar, " large")}<div class="account-buttons"><button type="button" class="tool" data-pick-avatar>${t("Choose icon")}</button>${own.avatar ? `<button type="button" class="tool" data-avatar-none>${t("Remove icon")}</button>` : ""}</div></div>
    <form class="profile-bio" data-bio><label class="ed-field"><span>${t("Description · optional")}</span><textarea name="bio" rows="3" maxlength="${BIO_MAX}">${esc(own.bio)}</textarea></label>
      <div class="cm-bar"><span class="cm-status" role="status" aria-live="polite"></span><button class="tool">${t("Save description")}</button></div></form>
    <h3>${t("Your constructs")}</h3>
    <p class="sub">${count ? tn(count, "{n} construct marked.", "{n} constructs marked.") : t("Mark the constructs you own and their ranks.")}</p>
    <div class="account-buttons"><button type="button" class="tool" data-edit-frames>${t("Edit constructs")}</button></div>
    <label class="profile-hide"><input type="checkbox" data-hide-frames${own.hideFrames ? " checked" : ""}> ${t("Hide my constructs from my profile")}</label>
    <div class="account-buttons profile-done"><button type="button" class="tool" data-profile-done>${t("Done")}</button></div></section>`;
}
// The card is replaced whole, not patched (route(true)): patching would turn the button just clicked into another one
// while its click is still being handled
function openProfile(editing) {
  editingProfile = editing;
  $("#profile").outerHTML = profileSection();
}
const PROFILE_ERRORS = {
  links: "Links are not allowed in the description.",
  long: "That description is too long.",
  wait: "Wait a minute before writing the description again.",
  daily: "You wrote too many descriptions today. Try again tomorrow.",
  saves: "Too many profile changes in the last hour. Try again later."
};
// Sends only what changed. Returns the answer, with ok when it was saved
async function saveProfile(change) {
  const result = await postJson("/api/profile", change, "PUT");
  if (result.error === "login") location.href = signInHref();
  if (result.ok) {
    account.profile = result.profile;
    account.user.avatar = result.profile.avatar;
    profiles.delete(account.user.id);
    commentsCache.clear();
  }
  return result;
}
const profileError = result => t(PROFILE_ERRORS[result.error] || "That didn't work. Reload the page and try again.");
const profileFailed = (result = {}) => alert(profileError(result));
// A box over the page with a search that hides the entries ([data-name]) that don't match. The text typed has to start
// a word of the name: "liv" finds Liv, not Oblivion
function profileBox(title, body, buttons = "") {
  const box = document.createElement("dialog");
  box.className = "report-box profile-box";
  box.innerHTML = `<h2>${title}</h2><input type="search" placeholder="${t("Search a construct")}" aria-label="${t("Search a construct")}">
    <div class="profile-grid">${body}</div><p class="report-status" role="status"></p>
    <div class="report-buttons"><button type="button" class="tool" data-box-close>${t("Cancel")}</button>${buttons}</div>`;
  document.body.append(box);
  box.addEventListener("close", () => box.remove());
  box.addEventListener("click", e => { if (e.target === box || e.target.closest("[data-box-close]")) box.close(); });
  $("input[type=search]", box).addEventListener("input", e => {
    const term = e.target.value.trim().toLowerCase();
    // Split before each word: after the start, or after anything that is not a letter or a number
    box.querySelectorAll("[data-name]").forEach(item => {
      item.hidden = !item.dataset.name.split(/(?<![\p{L}\p{N}])/u).some((_, i, words) => words.slice(i).join("").startsWith(term));
    });
  });
  box.showModal();
  return box;
}
// The icons and the ranks come from the catalog, which loads with the Team Builder's code
async function pickAvatar() {
  try { await loadEditor(); } catch { return profileFailed(); }
  // One grid of icons, with no captions: the name is in the hover hint and is what the search looks at
  const kinds = { default: t("Default"), awakened: "Awakening", coating: "Coating" };
  const box = profileBox(t("Choose icon"), CATALOG.avatars.map(a => {
    const label = esc(`${a.name} · ${kinds[a.kind]}`);
    return `<button type="button" class="pick-icon${a.key === account.profile?.avatar ? " on" : ""}" data-avatar="${a.key}" data-name="${esc(a.name.toLowerCase())}" title="${label}" aria-label="${label}">${pic(`assets/profile/${a.key}.webp`)}</button>`;
  }).join(""));
  box.addEventListener("click", async e => {
    const choice = e.target.closest("[data-avatar]");
    if (!choice) return;
    const result = await saveProfile({ avatar: choice.dataset.avatar });
    if (!result.ok) return profileFailed(result);
    box.close();
    drawAccount();
    route(true);
  });
}
async function editFrames() {
  try { await loadEditor(); } catch { return profileFailed(); }
  const own = account.profile?.frames || {};
  const box = profileBox(t("Your constructs"), Object.keys(CONSTRUCTS).filter(name => CATALOG.frameRanks[name]).map(name =>
    `<label class="own-frame${own[name] ? " on" : ""}" data-name="${esc(name.toLowerCase())}"><span class="frame-art">${pic(constructPortrait(name))}</span><span class="frame-name">${esc(name)}</span>
      <select data-frame="${esc(name)}" aria-label="${esc(t("Rank of {name}", { name }))}"><option value="">—</option>${CATALOG.frameRanks[name].map(rank => `<option${own[name] === rank ? " selected" : ""}>${rank}</option>`).join("")}</select></label>`).join(""),
    `<button type="button" class="tool ed-primary" data-frames-save>${t("Save")}</button>`);
  box.addEventListener("change", e => e.target.closest(".own-frame")?.classList.toggle("on", Boolean(e.target.value)));
  box.addEventListener("click", async e => {
    const save = e.target.closest("[data-frames-save]");
    if (!save) return;
    save.disabled = true;
    const frames = Object.fromEntries([...box.querySelectorAll("[data-frame]")].filter(s => s.value).map(s => [s.dataset.frame, s.value]));
    const result = await saveProfile({ frames });
    save.disabled = false;
    if (!result.ok) { $(".report-status", box).textContent = profileError(result); return; }
    box.close();
    route(true);
  });
}
$("#main").addEventListener("submit", async e => {
  const form = e.target.closest("[data-bio]");
  if (!form) return;
  e.preventDefault();
  const status = $(".cm-status", form), button = $("button", form);
  button.disabled = true;
  const result = await saveProfile({ bio: form.elements.bio.value });
  button.disabled = false;
  if (result.ok) form.elements.bio.value = result.profile.bio;
  status.textContent = result.ok ? t("Saved.") : profileError(result);
});
$("#main").addEventListener("change", async e => {
  const hide = e.target.closest("[data-hide-frames]");
  if (!hide) return;
  const result = await saveProfile({ hideFrames: hide.checked });
  if (!result.ok) { hide.checked = !hide.checked; profileFailed(result); }
});
$("#main").addEventListener("click", async e => {
  if (e.target.closest("[data-profile-edit]")) return openProfile(true);
  if (e.target.closest("[data-profile-done]")) {
    const typed = $("[data-bio] textarea")?.value.trim();
    if (typed !== undefined && typed !== account.profile.bio && !confirm(t("Discard the description you have not saved?"))) return;
    return openProfile(false);
  }
  if (e.target.closest("[data-pick-avatar]")) pickAvatar();
  if (e.target.closest("[data-edit-frames]")) editFrames();
  if (e.target.closest("[data-avatar-none]")) {
    const result = await saveProfile({ avatar: "" });
    if (!result.ok) return profileFailed(result);
    drawAccount();
    route(true);
  }
  if (e.target.closest("[data-notes-read]")) { await readNotes({ all: true }); route(true); }
  // data-notice, not data-note: the cards' Notes tabs use that one
  const notice = e.target.closest("[data-notice]");
  if (notice) {
    const id = Number(notice.dataset.notice), found = Array.isArray(account.notes) && account.notes.find(n => n.id === id);
    if (found) guideTabs.set(found.team, "comments");
    readNotes({ id });
  }
  const remove = e.target.closest("[data-bio-remove]");
  if (remove && confirm(t("Erase this person's description? This can't be undone."))) {
    const id = remove.dataset.bioRemove, result = await postJson("/api/profile", { id }, "DELETE");
    if (!result.ok) return profileFailed();
    profiles.delete(id);
    route(true);
  }
});

// /account: the visitor's account, their teams, and their data (download or erase)
const LOGIN_NOTES = {
  expired: "The login took too long. Try again.",
  failed: "Discord did not confirm the login. Try again.",
  banned: "This account is banned from the site."
};
function accountPage() {
  const head = `<h1>${t("Account")}</h1>`, note = LOGIN_NOTES[new URLSearchParams(location.search).get("login")];
  const notice = note ? `<p class="notice" role="alert">${t(note)}</p>` : "";
  if (!account.ready) return `${head}${notice}<p class="empty">${t("Loading...")}</p>`;
  const user = account.user;
  // Sent here to sign in while already logged in (a page that still thought otherwise): straight back to that page
  if (user && !note && backPath() !== "/account") {
    location.replace(backPath());
    return `${head}<p class="empty">${t("Loading...")}</p>`;
  }
  // Logged out, this is the Sign in page: one button per way to log in (only Discord for now)
  if (!user) return `<h1>${t("Sign in")}</h1>${notice}<section class="account-card signin-card">
    <p>${t("Sign in to publish teams from the Team Builder, like teams and report the ones that break the rules.")}</p>
    <div class="signin-options"><a class="signin-option" href="${esc(loginHref(backPath()))}">${pic("assets/credits/discord.png")}<span>${t("Continue with Discord")}</span></a></div>
    <p class="sub">${t("The site only reads your Discord id and name.")} <a href="/privacy">${t("How the site handles your data")}</a></p></section>`;
  if (!account.teams) {
    account.teams = fetch("/api/me?teams=1").then(r => r.json()).then(me => me.teams || []).catch(() => []);
    account.teams.then(list => { account.teams = list; if (location.pathname === "/account") route(true); });
  }
  if (!account.drafts) {
    account.drafts = fetch("/api/drafts").then(r => r.json()).then(out => out.drafts || []).catch(() => []);
    account.drafts.then(list => { account.drafts = list; if (location.pathname === "/account") route(true); });
  }
  const drafts = Array.isArray(account.drafts) ? account.drafts : null;
  const teams = Array.isArray(account.teams) ? account.teams : null;
  const row = team => `<li><a href="${esc(buildHref(team.page, `c-${team.id}`, team.name))}">${esc(team.name)}</a> <small>${esc(team.page)} · ${postedOn(localDay(team.created))} · ${gameIcon("like")}${team.likes}${team.status === "approved" ? "" : ` · ${t("taken down by an admin")}`}</small></li>`;
  if (!account.profile) {
    account.profile = fetch("/api/me?profile=1").then(r => r.json()).then(me => me.profile || null).catch(() => null);
    account.profile.then(own => { account.profile = own; if (location.pathname === "/account") route(true); });
  }
  if (!account.notes) loadNotes();
  return `${head}${notice}<section class="account-card">
      <div class="account-who">${avatar(user.avatar, " large")}<div><strong>${esc(user.name)}</strong>
        <small>Discord ${esc(user.id)}</small></div></div>
      <div class="account-buttons"><a class="tool" href="${esc(userHref(user.id, user.name))}">${t("My profile")}</a>${user.admin || user.no2fa ? `<a class="tool" href="/admin">${t("Admin panel")}</a>` : ""}<button class="tool" data-logout>${t("Log out")}</button></div>
    </section>
    ${notesSection()}
    ${profileSection()}
    <section class="account-card"><h2>${t("Username")}</h2>
      <p class="sub">${t("The name shown as the author of your teams and comments. You can change it once an hour.")}</p>
      <form class="account-buttons" data-rename><input type="text" name="name" maxlength="32" minlength="2" required value="${esc(user.name)}" aria-label="${t("Username")}" autocomplete="off">
        <button class="tool" type="submit">${t("Save name")}</button></form>
      <p class="sub" data-rename-note role="status">${user.nameNext > Date.now() ? t("You can change it again in {n} min.", { n: Math.ceil((user.nameNext - Date.now()) / 60e3) }) : ""}</p>
    </section>
    <section class="account-card"><h2>${t("Your teams")}</h2>
      ${!teams ? `<p class="sub">${t("Loading...")}</p>` : teams.length ? `<ul class="account-teams">${teams.map(row).join("")}</ul>` : `<p class="sub">${t("You have not published a team yet. Make one in the {link}.", { link: `<a href="/editor">${t("Team Builder")}</a>` })}</p>`}</section>
    <section class="account-card"><h2>${t("Your drafts")}</h2>
      <p class="sub">${t("Teams saved from the Team Builder without publishing. Only you can see them, on any device.")}</p>
      ${!drafts ? `<p class="sub">${t("Loading...")}</p>` : drafts.length ? `<ul class="account-teams">${drafts.map(d => `<li><a href="/editor?draft=${d.id}">${esc(d.name)}</a> <small>${esc([d.page, d.char].filter(Boolean).join(" · "))} · ${postedOn(localDay(d.updated))}</small></li>`).join("")}</ul>` : `<p class="sub">${t("No drafts yet. Use Save draft in the {link}.", { link: `<a href="/editor">${t("Team Builder")}</a>` })}</p>`}</section>
    <section class="account-card"><h2>${t("Your data")}</h2>
      <p class="sub">${t("Download everything the site keeps about your account, or erase the account with your profile, teams, drafts, likes, dislikes, comments and reports. Erasing can't be undone.")} <a href="/privacy">${t("Privacy")}</a></p>
      <div class="account-buttons"><a class="tool" href="/api/me/export" download>${gameIcon("download")}${t("Download my data")}</a>${user.owner ? "" : `<button class="tool ed-danger" data-erase>${t("Delete my account")}</button>`}</div>
    </section>`;
}
async function eraseAccount() {
  if (!confirm(t("Delete your account? Your profile, teams, likes, dislikes, comments and reports are erased too, and this can't be undone."))) return;
  const result = await postJson("/api/me", null, "DELETE");
  if (!result.ok) { alert(t("The account could not be deleted. Try again.")); return; }
  markFresh();
  location.href = "/";
}
$("#main").addEventListener("submit", async e => {
  const form = e.target.closest("[data-rename]");
  if (!form) return;
  e.preventDefault();
  const note = $("[data-rename-note]", form.parentNode), result = await postJson("/api/me/name", { name: form.elements.name.value });
  if (result.ok) {
    account.user.name = result.name; account.user.nameNext = result.next;
    markFresh(); drawAccount(); route(true);
    return;
  }
  if (result.error === "cooldown") { account.user.nameNext = result.next; note.textContent = t("You can change it again in {n} min.", { n: Math.ceil((result.next - Date.now()) / 60e3) }); }
  else note.textContent = {
    name: t("Pick a name with 2 to 32 characters."),
    links: t("The name cannot contain a link."),
    taken: t("Another account already uses this name.")
  }[result.error] || t("The name could not be changed. Try again.");
});
$("#main").addEventListener("click", e => {
  if (e.target.closest("[data-logout]")) logOut();
  if (e.target.closest("[data-erase]")) eraseAccount();
});

// /admin: the panel itself (admin-panel.js) loads only for admins, on this page. It reuses the Team Builder's code to draw teams
let adminState = "";
// The error page for any address that leads nowhere, and for /admin to everyone who is not an admin (the page looks like any missing one)
function lostPage() {
  return `<div class="lost-view"><p class="lost-tag">${t("Unreachable data")}</p><h1>${t("Page not found")}</h1>`
    + `<p class="sub">${t("This address doesn't lead anywhere on Dominik.")}</p><a class="tool" href="/">${t("Back to the home page")}</a></div>`;
}
function adminPage() {
  const head = `<h1>${t("Admin panel")}</h1>`;
  if (!account.ready) return `${head}<p class="empty">${t("Loading...")}</p>`;
  if (!account.user || (!account.user.admin && !account.user.no2fa)) return lostPage();
  if (account.user.no2fa) return `${head}<p class="empty">${t("Admin actions need two-factor login on your Discord account. Turn it on, then log out and back in here.")}</p>`;
  if (adminState === "ready") return adminPanel();
  if (adminState === "failed") return `${head}<p class="empty">${t("The admin panel failed to load. Reload the page to try again.")}</p>`;
  if (!adminState) {
    adminState = "loading";
    loadEditor().then(() => loadScript("admin-panel.js")).then(() => { adminState = "ready"; }, () => { adminState = "failed"; })
      .then(() => { if (location.pathname === "/admin") route(true); });
  }
  return `${head}<p class="empty">${t("Loading...")}</p>`;
}

/* ---------- Privacy: how the site handles personal data (LGPD, GDPR, CCPA) ---------- */
// Written for visitors. Change PRIVACY_UPDATED whenever the text changes, and keep it true to what functions/api/ does
const PRIVACY_UPDATED = "2026-12-07";
const PRIVACY = [
  ["Who is responsible", [
    "Dominik is an independent site run by one person, known on Discord as crazy117, who decides how its data is used (the \"controller\" under Brazil's LGPD and the EU's GDPR). Questions and requests go to crazy117 on Discord or to {mail}; the contact is on the {credits} page.",
    "The site is not affiliated with Kuro Games."
  ]],
  ["What the site collects, and why", [
    "Browsing needs no account, and the site itself keeps no record of who visits it.",
    "When you log in with Discord, the site receives your Discord user id and display name, and nothing else: no email, no password, no avatar, no list of servers. The id tells your account apart; the name is shown as the author of your teams.",
    "What you do with an account is kept with it: the teams you publish, the teams you like or dislike, the comments you write, and the reports you send.",
    "Every account has a public profile page with its name, the day it first logged in, its teams and their likes. If you choose to, it also shows an icon from the game, a short description and the constructs you own with their ranks; you can hide the constructs. Your icon also shows beside your comments. To limit abuse, the site counts how many profile changes you made in the last hour and how many descriptions you wrote in the last day.",
    "When someone comments on one of your teams or replies to one of your comments, the site keeps a notification for you, so you can see it when you come back.",
    "When you are logged in, the site also keeps your Planner and One-Time checklist entries, the team open in the Team Builder, and the drafts you save there, so they follow you to other devices. Only you can see them, and they are never published.",
    "When you publish a team or create a short link in the Team Builder, the site keeps your internet address in hashed form (scrambled with a secret, so it can't be turned back into the address) to limit how many each address can send. It is erased after 2 days.",
    "Publishing a team runs Cloudflare Turnstile, a check that tells people from bots without puzzles. Cloudflare Web Analytics counts page views without cookies and without identifying anyone.",
    "A team can show a YouTube video. Nothing loads from YouTube until you press play; then the player comes from youtube-nocookie.com, and YouTube (Google) receives your visit under its own privacy policy.",
    "A team's guide can also show images its author keeps on an image site (Imgur, ImgBB, Postimages, Catbox or Lightshot). Those load from that site when you open the team, so it receives your internet address under its own privacy policy, but not the page you came from."
  ]],
  ["Legal basis", [
    "Your account and what you publish: providing the service you asked for (LGPD art. 7, V; GDPR art. 6(1)(b)).",
    "Hashed addresses, bot checks and moderation records: the site's legitimate interest in keeping spam and abuse out (LGPD art. 7, IX; GDPR art. 6(1)(f)).",
    "The site has no advertising and sells no data."
  ]],
  ["Cookies", [
    "The site sets two cookies, both strictly necessary: one that keeps you logged in (for 30 days, or until you log out), and one that lasts 10 minutes during the Discord login to make sure the login came from you. Neither is used for tracking or advertising.",
    "Strictly necessary cookies don't need consent under the LGPD or the EU ePrivacy rules, so the site shows no cookie banner. The site also keeps a few settings in your browser's own storage (like the open menu or the Team Builder draft); they never leave your device."
  ]],
  ["Who else handles the data", [
    "Cloudflare hosts the site and its database, and runs Turnstile and Web Analytics, as a processor that acts on the site's instructions.",
    "Discord confirms your login. What Discord itself does with your data is covered by Discord's own privacy policy.",
    "Nothing is sold or shared with anyone else."
  ]],
  ["Data stored outside your country", [
    "Cloudflare's servers are spread around the world, so your data may be handled outside Brazil or the European Union. Cloudflare covers these transfers with the standard contractual clauses and its data processing terms (LGPD art. 33; GDPR chapter V)."
  ]],
  ["How long data is kept", [
    "Your account, profile, teams, drafts, saved Planner data, likes, dislikes, comments and reports: until you delete them or your account. If a comment you delete has replies, its place stays, with no name or text, until the replies are gone.",
    "Notifications: about 90 days. Login sessions: 30 days. Hashed addresses: 2 days. The record of admin actions: 1 year.",
    "A team taken down by an admin stays stored, off the site, so the decision can be reviewed or undone."
  ]],
  ["Your rights", [
    "Under the LGPD (art. 18) you can confirm what is kept, see it, correct it, take a copy, have it erased, and be told who it is shared with. The GDPR (arts. 15 to 21) gives the same rights, plus objecting to processing based on legitimate interest. The UK GDPR gives UK residents the same rights. The United States has no single federal privacy law, but state laws such as California's CCPA/CPRA and those of Virginia, Colorado and other states give similar rights (to know, correct and delete your data, and to opt out of its sale or sharing); the site does not sell or share personal information.",
    "On your {account} page you can download everything the site keeps about you, or erase your account with your profile, teams, likes, dislikes, comments and reports. For anything else, message crazy117 on Discord or write to {mail}.",
    "You can also complain to a data protection authority: the ANPD in Brazil, the authority of your country, or your state attorney general in the US."
  ]],
  ["Age", [
    "Accounts need a Discord account, and Discord requires its users to be at least 13 (or older where local law sets a higher age, like 16 in parts of the EU). Children under 13 should not log in, and the site does not knowingly collect data from them (US COPPA). If you think a child's data is here, write to crazy117 and it will be erased."
  ]],
  ["Security", [
    "The site is served only over HTTPS. Login tokens are stored only in hashed form, and the login cookie can't be read by scripts. Every change needs a request from the site itself, admin rights are checked by the server on every action, and admin actions are recorded."
  ]],
  ["Disclaimer", [
    "Dominik is a fan-made, unofficial project. It is not affiliated with, endorsed by or sponsored by Kuro Games or Discord. Punishing: Gray Raven, its characters, names, art and music belong to Kuro Games and their respective owners, and are shown here only to describe the game.",
    "The game data, numbers, skill texts and release dates are collected with care from the game and public sources, but the game changes often. They may be wrong or out of date, so check them in the game before spending resources. Nothing here is official or guaranteed.",
    "Teams, notes and comments come from the community, not from the site. Each author is responsible for what they publish, and the site does not review or endorse it. Tools such as the Planner and the damage calculator are estimates.",
    "The site is provided \"as is\", without warranties of any kind, and may be unavailable or change without notice. To the extent the law allows, its owner is not liable for losses from using it, or from external sites it links to.",
    "To report content that breaks someone's rights, message crazy117 on Discord or write to {mail}."
  ]],
  ["Changes", [
    "If this page changes, the date below changes with it, and important changes are announced on the {updates} page."
  ]]
];
function privacyPage() {
  const links = { mail: `<a href="mailto:info@dominiko.app">info@dominiko.app</a>`, credits: `<a href="/credits">${t("Credits")}</a>`, account: `<a href="/account">${t("Account")}</a>`, updates: `<a href="/news">${t("News")}</a>` };
  return `<div class="privacy-page"><h1>${t("Privacy")}</h1>
    <p class="sub">${t("How Dominik handles your data, under Brazil's LGPD, the EU's GDPR, US state laws and similar laws.")}</p>
    ${PRIVACY.map(([title, paragraphs]) => `<section><h2>${t(title)}</h2>${paragraphs.map(text => `<p>${t(text, links)}</p>`).join("")}</section>`).join("")}
    <p class="sub">${t("Last updated: {date}", { date: postedOn(PRIVACY_UPDATED) })}</p></div>`;
}

/* ---------- Meta timeline: who held each class of an element or Effect, from timeline-data.js ---------- */
// Vanguard (Uniframes) only shows with the "Vanguards" option on
const TL_ROLES = ["Attacker", "Vanguard", "Tank", "Breaker", "Support", "Amplifier", "Overlinker", "Annihilator", "Originator", "Observer"];
// Each class here is the next step of the one before it, so a newer frame of any of them replaces the older ones
const TL_LINES = [["Tank", "Breaker"], ["Support", "Amplifier", "Overlinker"], ["Annihilator", "Originator"]];
const roleLine = role => TL_LINES.find(line => line.includes(role)) || [role];
const TL_VIEWS = {
  element: { field: "element", rank: "S", name: "S-rank Energy", groups: () => ENERGY, dir: "energy-type", rule: "class and Energy", plural: "Energies", by: "Energy" },
  effect: { field: "effect", rank: "S", name: "S-rank Effect", groups: () => [...EFFECT, ...SPECIAL_EFFECT], dir: "effects", rule: "class and Effect", plural: "Effects" },
  elementA: { field: "element", rank: "A", name: "A-rank Energy", groups: () => ENERGY, dir: "energy-type", rule: "class and Energy", plural: "Energies", by: "Energy" }
};
// The characters a tab counts: its rank, and collabs and Uniframes only when their option is on
// On the Global calendar a frame takes its Global date. `cn` keeps the China date, which orders frames that arrive on the same day
// Frames announced but not out yet (UPCOMING in tools/update-timeline.mjs) show too: their release day is ahead of today
const tlFrames = view => TIMELINE.filter(c => c.rank === view.rank && (timelineCollabs || !c.collab) && (timelineVanguards || c.role !== "Vanguard")).map(c => ({ ...c, cn: c.date, date: timelineServer === "global" ? c.gl : c.date, leap: timelineServer === "global" ? c.leapGl : c.leap })).sort((x, y) => x.date.localeCompare(y.date) || x.cn.localeCompare(y.cn));
const TL_ZOOMS = [1, 2, 4, 8, 16];
const TL_MONTHS = LANG === "pt" ? ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"] : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
// Effects with no color of their own on the home page
const tlColor = group => TILE_COLOR[group] || { Disruption: TILE_COLOR.Nihil, Raydiance: "#e6bd52" }[group];
const TL_SKIP = "Lee: Entropy", TL_SKIP_NOTE = () => `${timelineServer === "global" ? 18 : 19} days between Lee: Entropy and Lucia: Crimson Abyss`;
// Frames the community moved on from before anything newer of their class took their place, and what took it over, by what the tab
// groups by. The reign ends on the release date of that frame. the Tanks below: judged from what teams use today
const TL_PRACTICAL = {
  // Stigmata and Scire: the dates of the community's CN and Global "meta lifespan" sheets (by email, 2026-12)
  "Bianca: Stigmata": { effect: "Selena: Pianissimo" },
  // Only with "Vanguards" on: the same sheets end Ember's reign with Roland's patch
  "Karenina: Ember": { element: "Roland: Flambeau" },
  // A Tank kept after a Breaker (see timelineLanes), except where the Breaker took over in practice
  "Watanabe: Epitaph": { element: "Kamui: Aeternion", effect: "Karenina: Effulgence" },
  "Hanying: Solacetune": { element: "Karenina: Effulgence" },
  "Wanshi: Lucid Dreamer": { element: "Leia: Fortunaster", effect: "Leia: Fortunaster" },
  "Karenina: Scire": { element: "Rosetta: Arete", effect: "Lilith: Daemonissa" }
};
// Frames Kuro lets anyone get without pulling, and how
const TL_FREE = {
  "Selena: Capriccio": "farmable from the Recitativo di Fantasia mode",
  "Ayla: Kaleido": "farmable from dorm commissions",
  "Alisa: Echo": "Dorm Dispatch shop",
  "Wanshi: Lucid Dreamer": "Dorm Dispatch and Voucher shops",
  "Lilith: Daemonissa": "Insatiable Research",
  "Teddy: Spectre": "Service Shop",
  "Nirvatia: Dirge": "Service Shop and Journal of Promise",
  "Helentine: Lacrimosa": "Service Shop and Journal of Promise",
  "Adelyde: Anabasis": "Service Shop and Journal of Promise",
  // From the CN update notices (docs/patch-notes-cn.md) and, for the NieR pair, the community patch sheet (版本顺序统计: "（送）A2、（送）9S")
  "Camu: Crocotta": "a level 52 mission in Grand Blue",
  "Dante": "the Lamento di Phantasma collab story",
  "A2": "the NieR:Automata collab",
  "9S": "the NieR:Automata collab"
};
const TL_CN_HISTORY = "https://wiki.biligame.com/zspms/%E6%88%98%E5%8F%8C%E5%A4%A7%E4%BA%8B%E8%AE%B0";
// The first patch both servers got on the same day
const TL_SYNC = "2025-11-13";
let timelineView = "element", timelineGroup = "", timelineRole = "", timelineRank = "lasted", timelineOrder = "desc", timelineLeapBy = "until", timelineClassTab = "replaced", timelineRankAll = false, timelineNow = false, timelineCollabs = false, timelineZoom = 1;
let timelineServer = "cn", timelinePractical = false, timelineVanguards = false;
const TL_ROW = 46, TL_RANKED = 6;
const monthYear = iso => new Date(`${iso}T00:00`).toLocaleDateString(loc("en-GB"), { month: "short", year: "numeric" });
const roleArt = role => CLASS_ART[role] || classIcon(role);
// A reign lasts until the next frame of the same class line. With no newer one, it is still running
function timelineLanes(view, group) {
  const today = dayNumber(calcToday()), all = tlFrames(view), frames = all.filter(c => c[view.field] === group);
  return TL_ROLES.map(role => ({ role, reigns: frames.filter(c => c.role === role).map(c => {
    // Two frames of a class line that reach Global the same day (an integration patch): the one released later in China counts as the newer
    // In practical meta a Breaker does not push out the Tank before it: teams kept using them (Epitaph, Solacetune, Lucid Dreamer)
    // A Vanguard ends at the next Attacker or Vanguard of its group, and replaces no one (Uniframes stopped after Noan: Arca)
    const later = other => (other.date > c.date || other.date === c.date && other.cn > c.cn) && (roleLine(role).includes(other.role) || role === "Vanguard" && other.role === "Attacker");
    const kept = other => timelinePractical && (role === "Tank" && other.role === "Breaker");
    const real = frames.find(later);
    let next = frames.find(other => later(other) && !kept(other)), practical = false;
    const by = timelinePractical && all.find(other => other.name === TL_PRACTICAL[c.name]?.[view.field]);
    // Same frame as the official replacement: nothing practical about it, so no tag
    if (by && (!next || by.date < next.date)) { next = by; practical = by !== real; }
    const start = dayNumber(c.date), end = next ? dayNumber(next.date) : Math.max(today, start);
    // `special`: the reign differs from the official one because of the practical meta, and the page marks it
    // days only counts up to today: a frame not out yet has none, and one whose replacement is announced is still in place
    return { ...c, start, end, days: Math.max(0, Math.min(end, today) - start), next, practical, special: practical || Boolean(real && real !== next) };
  }) })).filter(lane => lane.reigns.length);
}
// Days from a frame's release to its Leap (tools/update-timeline.mjs, LEAPS), on the server shown. None while the Leap is not out
const leapDays = c => c.leap && c.leap <= calcToday() ? dayNumber(c.leap) - dayNumber(c.date) : null;
const leapNote = c => c.leap ? (c.leap > calcToday() ? t("Leap on {date}", { date: longDate(c.leap) }) : t("Leap {date}, {n} days after release", { date: monthYear(c.leap), n: amount(leapDays(c)) })) : "";
const reignInfo = r => r.start > dayNumber(calcToday()) ? `${t("Releases {date} in {patch}", { date: longDate(r.date), patch: r.patch })}` : `${t("Released in {patch}", r)} · ${t("{from} to {to}", { from: monthYear(r.date), to: r.next ? monthYear(r.next.date) : t("today") })} · ${t("{n} days", { n: amount(r.days) })}${r.next ? ` · ${t(r.next.date > calcToday() ? "to be replaced by {name}" : r.practical ? "replaced in practice by {name}" : r.days ? "replaced by {name}" : "arrived the same day as {name}", r.next)}${r.next.role === r.role ? "" : ` (${r.next.role})`}` : ` · ${t("still in place")}`}${r.leap ? ` · ${leapNote(r)}` : ""}${r.collab ? " · collab" : ""}${TL_FREE[r.name] ? ` · ${t("free from {where}", { where: t(TL_FREE[r.name]) })}` : ""}`;
// The tag of a reign that the practical meta changed, in the colour of "Overdue"
const practicalTag = (tag = "em") => `<${tag} class="tl-free tl-prac" title="${esc(t("Differs from the official count because of the practical meta"))}">${t("Practical")}</${tag}>`;
// Expected replacement of whoever holds a class now, by "group|class", filled by timelineBody (see the forecast there)
let tlForecast = new Map();
function forecastNote(group, role) {
  const r = tlForecast.get(group + "|" + role);
  if (!r) return "";
  const today = dayNumber(calcToday()), left = r.expected - today;
  if (r.confirmed) return `<small class="tl-next ok" title="${esc(t("Confirmed: {name} comes out {date}, in {n} days", { name: r.next.name, date: longDate(r.next.date), n: amount(left) }))}">${t("Next: {date}", { date: monthYear(r.next.date) })}</small>`;
  const text = left > 0 ? t("Next ≈ {date}", { date: monthYear(new Date(r.expected * 864e5).toISOString().slice(0, 10)) }) : t("Replacement overdue");
  const tip = left > 0 ? t("in about {n} days", { n: amount(left) }) : t("{n} days past the class average", { n: amount(-left) });
  return `<small class="tl-next${left > 0 ? "" : " late"}" title="${esc(t("Estimate: {name} released + average {role} line life ({n} days), {tip}", { name: r.name, role: t(role), n: amount(Math.round(r.average)), tip }))}">${text}</small>`;
}
const reignHref = name => CONSTRUCTS[name] ? ` href="${characterHref(name)}"` : "";
// What the page shows after the filters. The numbers at the top always use every character
function timelineShown(view) {
  return view.groups().filter(group => !timelineGroup || group === timelineGroup).map(group => ({
    group,
    lanes: timelineLanes(view, group).filter(lane => !timelineRole || lane.role === timelineRole).map(lane => ({ ...lane, reigns: lane.reigns.filter(r => !timelineNow || !r.next || r.end > dayNumber(calcToday())) })).filter(lane => lane.reigns.length)
  })).filter(({ lanes }) => lanes.length);
}
// The day each class first appeared, and the day the Global server caught up with this one
// Game systems that changed how teams were built, on both calendars: [China date, Global date, label, tab field (all tabs when empty)].
// Source: the CN update notices (docs/patch-notes-cn.md); Global dates from GLOBAL_DATES in tools/update-timeline.mjs. Effects debut
// in the patch the community sheet names (版本顺序统计), which is not the release of the first frame the site files under them
const TL_EVENTS = [
  ["2021-12-16", "2023-04-07", "Leap system", ""],
  // Only with "Vanguards" on: from this patch Uniframes could join Omniframe teams, with a penalty lifted on 2024-05-30
  ["2021-12-16", "2023-04-07", "Uniframes join Omniframe teams", "vanguards"],
  ["2023-12-21", "2025-01-10", "Effects debut", "effect"],
  ["2024-02-01", "2025-01-10", "{effect} debut|Disruption", "effect"],
  ["2024-03-14", "2025-01-10", "{effect} debut|Ignition", "effect"],
  ["2024-04-18", "2025-02-20", "{effect} debut|Ultima Slash, Plasma Beam", "effect"],
  ["2024-05-30", "2025-02-20", "{effect} debut|Glaciation", "effect"],
  ["2024-09-26", "2025-04-02", "{effect} debut|Darkflow", "effect"],
  ["2025-07-03", "2025-09-19", "{effect} debut|Raydiance", "effect"]
];
function timelineMarks(view) {
  const frames = tlFrames(view);
  const debuts = TL_ROLES.filter(role => frames.some(c => c.role === role)).map(role => ({ date: frames.find(c => c.role === role).date, text: t("{role} debut", { role: t(role) }) })).filter(mark => mark.date > frames[0].date);
  const events = TL_EVENTS.filter(([, , , field]) => field === "vanguards" ? timelineVanguards : !field || field === view.field).map(([cn, gl, label]) => {
    const [text, effect] = label.split("|");
    return { date: timelineServer === "global" ? gl : cn, text: t(text, { effect }) };
  }).filter(mark => mark.date > frames[0].date);
  return [...debuts, ...events, { date: TL_SYNC, text: t("Global/CN sync") }].sort((x, y) => x.date.localeCompare(y.date));
}
function timelineChart(view) {
  const start = tlFrames(view)[0].date, first = dayNumber(start), marks = timelineMarks(view);
  // An announced frame ahead of today stretches the chart, with a little room after it for its card
  const ahead = Math.max(...tlFrames(view).map(c => dayNumber(c.date))), last = Math.max(dayNumber(calcToday()), ahead > dayNumber(calcToday()) ? ahead + 14 : 0);
  const at = day => ((day - first) / (last - first) * 100).toFixed(2);
  const years = Array.from({ length: Number(calcToday().slice(0, 4)) - Number(start.slice(0, 4)) }, (_, i) => Number(start.slice(0, 4)) + i + 1);
  // Zoomed in far enough, every month gets its own line and name
  const months = timelineZoom < 4 ? [] : Array.from({ length: (Number(calcToday().slice(0, 4)) - Number(start.slice(0, 4)) + 1) * 12 }, (_, i) => {
    const month = i % 12, date = `${Number(start.slice(0, 4)) + Math.floor(i / 12)}-${String(month + 1).padStart(2, "0")}-01`;
    return { month, day: dayNumber(date) };
  }).filter(m => m.day > first && m.day < last && m.month);
  const lines = months.map(m => `<i class="mo" style="left:${at(m.day)}%"></i>`).join("") + years.map(year => `<i style="left:${at(dayNumber(`${year}-01-01`))}%"></i>`).join("") + marks.map(mark => `<i class="mark" style="left:${at(dayNumber(mark.date))}%"></i>`).join("");
  // A short reign is stretched to 40px and the next one would cover most of it: short ones go on top, so both stay easy to click
  const reign = r => `<a class="tl-reign${r.next ? "" : " now"}${at(first + r.end - r.start) < 5 ? " short" : ""}" data-line="${roleLine(r.role)[0]}"${reignHref(r.name)} style="left:${at(r.start)}%;width:${at(first + r.end - r.start)}%"${tipAttr(r.name, reignInfo(r))}>${pic(r.head, `alt="${esc(r.name)}"`)}${r.collab ? `<em class="tl-free tl-collab">Collab</em>` : TL_FREE[r.name] ? `<em class="tl-free">${t("Free")}</em>` : ""}${r.special ? practicalTag() : ""}<span>${amount(r.days)}<small>${esc(r.patch)}</small></span></a>`;
  // A line from a character down to whoever replaced them from the next class of the line
  const link = (r, row, lanes) => {
    const rows = lanes.findIndex(lane => lane.role === r.next?.role) - row;
    return r.next && r.next.role !== r.role && rows > 0 ? `<b class="tl-link" style="left:${at(dayNumber(r.next.date))}%;height:${rows * TL_ROW - 36}px"></b>` : "";
  };
  const leap = r => r.leap ? `<i class="tl-leap${r.leap > calcToday() ? " soon" : ""}" style="left:${at(dayNumber(r.leap))}%"${tipAttr(`${r.name} · Leap`, leapNote(r))}></i>` : "";
  const lane = ({ role, reigns }, row, lanes, group) => `<div class="tl-row"><span class="tl-role">${row && roleLine(role).includes(lanes[row - 1].role) ? "<em>↳</em>" : ""}<span>${pic(roleArt(role))}</span><span class="tl-rname">${esc(t(role))}${forecastNote(group, role)}</span></span><div class="tl-track">${lines}${reigns.map(r => link(r, row, lanes)).join("")}${reigns.map(reign).join("")}${reigns.map(leap).join("")}</div></div>`;
  return `<div class="tl-scroll${timelineZoom > 1 ? " zoomed" : ""}"><div class="tl-chart" style="--z:${timelineZoom}">
    <div class="tl-row tl-years"><span></span><div class="tl-track">${months.map(m => `<b class="mo" style="left:${at(m.day)}%">${TL_MONTHS[m.month]}</b>`).join("")}${years.map(year => `<b style="left:${at(dayNumber(`${year}-01-01`))}%">${year}</b>`).join("")}</div></div>
    <div class="tl-row tl-marks"><span></span><div class="tl-track">${marks.map((mark, i) => `<b class="${i % 2 ? "low" : ""}" style="left:${at(dayNumber(mark.date))}%"${tipAttr(mark.text, monthYear(mark.date))}>${esc(mark.text)}</b>`).join("")}</div></div>
    ${timelineShown(view).map(({ group, lanes }) => `<section class="tl-group" style="--c:${tlColor(group)}"><h2>${menuIcon(view.dir, group)}${esc(t(group))}</h2>${lanes.map((l, i, all) => lane(l, i, all, group)).join("")}</section>`).join("")}
  </div></div>`;
}
function timelineList(view) {
  const item = r => `<a class="tl-item${r.next ? "" : " now"}"${reignHref(r.name)}>${pic(r.head, 'alt=""')}<span><b>${esc(r.name)}${r.collab ? `<em class="tl-free tl-collab">Collab</em>` : TL_FREE[r.name] ? `<em class="tl-free">${t("Free")}</em>` : ""}${r.special ? practicalTag() : ""}</b><small>${esc(r.patch)}</small><small>${t("{from} to {to}", { from: monthYear(r.date), to: r.next ? monthYear(r.next.date) : t("today") })}</small>${r.next && r.next.role !== r.role ? `<small class="tl-by">↳ ${esc(r.next.name)} (${esc(r.next.role)})</small>` : ""}${r.leap ? `<small class="tl-by tl-leapby">◆ ${leapNote(r)}</small>` : ""}</span><em>${t("{n} days", { n: amount(r.days) })}</em></a>`;
  return `<div class="tl-list"><p class="tl-chips">${timelineMarks(view).map(mark => `<span>${monthYear(mark.date)} · ${esc(mark.text)}</span>`).join("")}</p>
    ${timelineShown(view).map(({ group, lanes }, i) => `<details class="tl-fold" style="--c:${tlColor(group)}"${i ? "" : " open"}><summary>${menuIcon(view.dir, group)}${esc(t(group))}</summary>
      ${lanes.map(({ role, reigns }) => `<p class="tl-lane">${pic(roleArt(role))}${esc(role)}${forecastNote(group, role)}</p>${[...reigns].reverse().map(item).join("")}`).join("")}</details>`).join("")}</div>`;
}
function timelineBody() {
  const view = TL_VIEWS[timelineView];
  const reigns = view.groups().flatMap(group => timelineLanes(view, group).flatMap(lane => lane.reigns.map(r => ({ ...r, group }))));
  // Only replaced characters have a final number, and the launch-window gap between Lee and Alpha says nothing about the meta
  // Frames that reached Global on the same day as the next one of their line (integration patches) held nothing, so they are left out too
  // A reign whose replacement is announced (release date ahead) is still in place, but its length is known: the numbers count it
  // as replaced, with its full length up to that release day
  const today = dayNumber(calcToday()), replaced = r => r.next && r.end <= today;
  const done = reigns.filter(r => r.next && r.start <= today && r.name !== TL_SKIP).map(r => ({ ...r, days: r.end - r.start, confirmed: r.end > today })).filter(r => r.days > 0);
  const mean = list => list.reduce((total, r) => total + r.days, 0) / list.length;
  const days = n => t("{n} days", { n: amount(Math.round(n)) });
  // Time from release to Leap: every frame of the tab (rank, collabs, server) that the chart shows and that has its Leap out
  // A Leap already announced (date ahead) counts like one out, as an announced replacement does
  const leaps = tlFrames(view).filter(c => c.leap && view.groups().includes(c[view.field])).map(c => ({ ...c, days: dayNumber(c.leap) - dayNumber(c.date), confirmed: c.leap > calcToday() })).sort((x, y) => y.days - x.days);
  const byLength = [...done].sort((x, y) => y.days - x.days);
  const groups = view.groups().map(group => [group, done.filter(r => r.group === group)]).filter(([, list]) => list.length)
    .map(([group, list]) => ({ group, days: mean(list) })).sort((x, y) => y.days - x.days);
  // The elements or Effects with frames but nobody replaced yet: no average, so they come last (past the first six, under "Show all")
  const unranked = view.groups().filter(group => !groups.some(g => g.group === group) && reigns.some(r => r.group === group && r.start <= today));
  // Frames not out yet have held nothing, so they stay out of the ranking and the forecast
  const inPlace = reigns.filter(r => !replaced(r) && r.start <= today).sort((x, y) => y.days - x.days);
  // One row per class, oldest class first, to show how the roster of classes changed over time
  // On S-Rank, once a class has its next step (the first Breaker, Amplifier, Overlinker or Originator, announced ones too), Kuro stops
  // releasing frames of the older one: it is retired, greyed out and listed last. The class that took over is the same line, so its
  // average counts the classes before it too (Breakers: Tanks and Breakers)
  const firstOf = name => reigns.filter(r => r.role === name).map(r => r.date).sort()[0];
  const averages = TL_ROLES.map(name => {
    const line = roleLine(name), step = line.indexOf(name);
    const after = view.rank === "S" ? line.slice(step + 1).map(role => ({ role, first: firstOf(role) })).filter(next => next.first).sort((x, y) => x.first.localeCompare(y.first))[0] : null;
    // A retired class keeps its own average; the one in use takes the whole line before it
    const pooled = view.rank === "S" && step > 0 && !after ? line.slice(0, step + 1) : [name];
    const list = done.filter(r => pooled.includes(r.role));
    return { name, first: firstOf(name), replaced: done.filter(r => r.role === name).length, days: list.length ? mean(list) : 0, pooled: pooled.length > 1 ? pooled.slice(0, -1) : null, retired: after || null };
  }).filter(row => row.first).sort((x, y) => Boolean(x.retired) - Boolean(y.retired) || x.first.localeCompare(y.first));
  const top = Math.max(...averages.map(row => row.days), 1);
  // Who is closest to the usual lifespan of their class line. Classes nobody has been replaced in have nothing to compare with
  const watch = inPlace.map(r => {
    const line = done.filter(other => roleLine(r.role).includes(other.role));
    return { ...r, average: line.length ? mean(line) : 0 };
  }).filter(r => r.average || r.next).sort((x, y) => y.days / y.average - x.days / x.average);
  // Forecast: a character is expected to be replaced after the average life of their class line, counted from their release.
  // It is an estimate from past patches, not an announcement, so a character past the average shows as overdue
  const dayDate = day => new Date(day * 864e5).toISOString().slice(0, 10);
  // A-Rank frames get no forecast: the replacement watch is about the S-Rank frames still ahead
  // A replacement already announced (its frame comes out after today) is no estimate: it takes the frame's release day
  const forecast = (view.rank === "S" ? watch : []).map(r => r.next ? { ...r, confirmed: true, expected: dayNumber(r.next.date) } : { ...r, expected: r.start + Math.round(r.average) }).sort((x, y) => x.expected - y.expected);
  tlForecast = new Map(forecast.map(r => [r.group + "|" + r.role, r]));
  const nextOf = role => forecast.filter(r => r.role === role)[0];
  const when = r => r.confirmed ? t("{date}, in {n} days: {name}, confirmed", { date: longDate(r.next.date), n: amount(r.expected - today), name: r.next.name }) : r.expected > today ? t("about {date}, in {n} days", { date: monthYear(dayDate(r.expected)), n: amount(r.expected - today) }) : t("overdue by {n} days", { n: amount(today - r.expected) });
  // The average gap from one Leap to the next, over the days Leaps came out (two Leaps of the same patch count once)
  const leapDates = [...new Set(leaps.map(c => c.leap))].sort().map(dayNumber);
  const gap = leapDates.length > 1 ? (leapDates.at(-1) - leapDates[0]) / (leapDates.length - 1) : 0;
  // How long a frame stayed in place after its Leap, among the replaced ones. A frame replaced before its Leap came out is left out
  const afterLeap = done.filter(r => leapDays(r) !== null && dayNumber(r.leap) < r.end).map(r => ({ ...r, days: r.end - dayNumber(r.leap) }));
  // One ranking panel with a switch, so the page is not four boxes tall on a phone. Each list comes longest first, and the order switch flips it
  const people = list => list.map(r => [pic(r.head), r.name, days(r.days), r.sub]);
  // Days since the Leap before it, for each frame but those of the first Leap day
  // Each one names the frame(s) of the Leap before it, so the gap reads from whom to whom
  const leapGaps = leapDates.length > 1 ? leaps.map(c => {
    const before = leapDates.filter(day => day < dayNumber(c.leap)).at(-1);
    if (before === undefined) return null;
    const from = leaps.filter(o => dayNumber(o.leap) === before).map(o => o.name).join(", ");
    return { ...c, days: dayNumber(c.leap) - before, sub: t("from {name} ({from}) to {to}", { name: from, from: monthYear(dayDate(before)), to: monthYear(c.leap) }) };
  }).filter(Boolean).sort((x, y) => y.days - x.days) : [];
  const LEAP_BY = {
    until: [t("Until Leap"), t("Longest wait from release to Leap"), t("Shortest wait from release to Leap"), leaps],
    between: [t("Between Leaps"), t("Longest gap since the Leap before"), t("Shortest gap since the Leap before"), leapGaps],
    after: [t("After Leap"), t("Lasted the longest after Leap"), t("Lasted the shortest after Leap"), [...afterLeap].sort((x, y) => y.days - x.days)]
  };
  const leapBy = LEAP_BY[timelineLeapBy] || LEAP_BY.until;
  const RANKINGS = {
    lasted: [t("Lasted"), t("Lasted the longest"), t("Lasted the shortest"), () => people(byLength)],
    place: [t("In place"), t("Longest in place, not replaced yet"), t("Shortest in place, not replaced yet"), () => people(inPlace)],
    group: [t(`By ${view.by || view.field}`), t(`Longest-lasting ${view.plural}, on average`), t(`Shortest-lasting ${view.plural}, on average`), () => groups.map(g => [menuIcon(view.dir, g.group), g.group, days(g.days)]), unranked.map(group => [menuIcon(view.dir, group), group, t("None yet")])],
    ...leaps.length ? { leap: ["Leap", leapBy[1], leapBy[2], () => people(leapBy[3])] } : {}
  };
  const rankKey = RANKINGS[timelineRank] ? timelineRank : "lasted", [, longTitle, shortTitle, rankRows, extra = []] = RANKINGS[rankKey];
  const asc = timelineOrder === "asc", rankTitle = asc ? shortTitle : longTitle;
  // The top few by default; the whole list scrolls inside the box, so the page below stays where it is
  const rows = [...asc ? rankRows().reverse() : rankRows(), ...extra], more = rows.length > TL_RANKED;
  const shown = timelineRankAll ? rows : rows.slice(0, TL_RANKED);
  const rankMore = more ? `<button class="tl-more" type="button" data-tl-rank-all aria-expanded="${timelineRankAll}">${timelineRankAll ? t("Show top {n}", { n: TL_RANKED }) : t("Show all ({n})", { n: rows.length })}</button>` : "";
  const seg = (label, attr, list, on) => `<div class="tl-seg" role="group" aria-label="${esc(label)}">${list.map(([key, text]) => `<button class="tool${on === key ? " on" : ""}" type="button" ${attr}="${key}" aria-pressed="${on === key}">${esc(text)}</button>`).join("")}</div>`;
  const rankOpts = `<div class="tl-rank-opts">${rankKey === "leap" ? seg(t("Leap"), "data-tl-leapby", Object.entries(LEAP_BY).map(([key, [text]]) => [key, text]), timelineLeapBy) : "<span></span>"}${seg(t("Sort by"), "data-tl-order", [["desc", t("Longest")], ["asc", t("Shortest")]], timelineOrder)}</div>`;
  const ranking = `<div class="tl-rank">${seg(t("Ranking"), "data-tl-rank", Object.entries(RANKINGS).map(([key, [text]]) => [key, text]), rankKey)}${rankOpts}
    <h3>${esc(rankTitle)}</h3><ol${timelineRankAll && more ? ' class="all"' : ""}>${shown.map(([art, name, value, sub]) => `<li>${art}<b>${esc(name)}${sub ? `<small>${esc(sub)}</small>` : ""}</b><em>${value}</em></li>`).join("")}</ol>${rankMore}</div>`;
  // The next replacements the estimate expects, narrowed by the same filters as the chart.
  const soon = forecast.filter(r => (!timelineGroup || r.group === timelineGroup) && (!timelineRole || r.role === timelineRole)).slice(0, 4);
  const soonCard = r => {
    const left = r.expected - today;
    return `<div class="tl-soon${r.confirmed ? " ok" : left > 0 ? "" : " late"}" title="${esc(r.name)}: ${when(r)}">${pic(r.head, `alt="${esc(r.name)}"`)}<span><b>${esc(r.name)}</b><small>${pic(roleArt(r.role), `alt="${esc(r.role)}" title="${esc(r.role)}"`)}${menuIcon(view.dir, r.group)}${r.special ? practicalTag("i") : ""}${r.confirmed ? `<i class="tl-free tl-ok">${t("Confirmed")}</i>` : ""}</small></span><em>${r.confirmed ? monthYear(r.next.date) : left > 0 ? "≈ " + monthYear(dayDate(r.expected)) : t("Overdue")}<small>${left > 0 ? t("{n} days", { n: amount(left) }) : t("{n} days past", { n: amount(-left) })}</small></em></div>`;
  };
  // Always four slots, so the boxes below do not move when a filter leaves fewer cards
  const slots = Array.from({ length: 4 }, (_, i) => soon[i] ? soonCard(soon[i]) : `<div class="tl-soon empty">${i || soon.length ? "" : t("No replacement expected for this filter")}</div>`);
  const forecastPanel = view.rank === "S" ? `<div class="tl-soonbox"><h3>${t("Next replacements, estimated")}</h3><div class="tl-soonlist">${slots.join("")}</div></div>` : "";
  const stat = (label, value, tip, note = "", cls = "") => `<div class="tl-stat${cls}"${tip ? ` title="${esc(tip)}"` : ""}><small>${label}</small><b>${value}</b>${note ? `<small>${note}</small>` : ""}</div>`;
  // Next Leap, estimated: the last Leap out plus the average gap between Leaps. Past that day the estimate is overdue, so a Leap is near.
  // An announced Leap (release day ahead) is named under it
  const announced = leaps.filter(c => c.confirmed).sort((x, y) => y.leap.localeCompare(x.leap))[0];
  const nextLeap = gap ? leapDates.at(-1) + Math.round(gap) : 0, leapLeft = nextLeap - today;
  const nextLeapStat = !nextLeap ? "" : stat(t("Next Leap"), leapLeft > 0 ? t("in {n} days", { n: amount(leapLeft) }) : t("{n} days late", { n: amount(-leapLeft) }),
    t(announced ? "Estimate: last confirmed Leap ({date}) + average time between Leaps ({n} days)" : "Estimate: last Leap ({date}) + average time between Leaps ({n} days)", { date: longDate(dayDate(leapDates.at(-1))), n: amount(Math.round(gap)) }),
    [leapLeft > 0 ? "≈ " + monthYear(dayDate(nextLeap)) : t("Past the estimate: a Leap should come soon"), announced ? t("after {name}, confirmed for {date}", { name: announced.name, date: longDate(announced.leap) }) : ""].filter(Boolean).join(" · "),
    leapLeft > 0 ? " tl-next-leap" : " tl-next-leap tl-late");
  const leapPanel = leaps.length ? `<div class="tl-leapbox"><h3><i class="tl-leap-ico" aria-hidden="true"></i>${t("Time until Leap")}</h3><div class="tl-stats">${nextLeapStat}${stat(t("Average"), days(mean(leaps)))}${gap ? stat(t("Between Leaps"), days(gap), t("Average time from one Leap to the next")) : ""}${afterLeap.length ? stat(t("Lasted after Leap"), days(mean(afterLeap)), t("Average time from the Leap until replaced, over {n} replaced frames: {names}", { n: afterLeap.length, names: afterLeap.map(r => r.name).join(", ") })) : ""}</div></div>` : "";
  // Next frame of each class, estimated like the next Leap: the latest release of the class (an announced frame counts) plus the
  // average time between its releases. A class that took over counts the releases of the line before it; a retired class gets none
  const releaseRows = averages.filter(row => row.name !== "Vanguard").map(row => {
    if (row.retired) return { ...row };
    const line = roleLine(row.name), pooled = line.slice(0, line.indexOf(row.name) + 1);
    const out = [...new Set(reigns.filter(r => pooled.includes(r.role)).map(r => r.date))].sort().map(dayNumber);
    const every = out.length > 1 ? (out.at(-1) - out[0]) / (out.length - 1) : 0;
    const latest = reigns.filter(r => r.role === row.name || pooled.includes(r.role)).sort((x, y) => y.date.localeCompare(x.date))[0];
    const expected = every ? out.at(-1) + Math.round(every) : 0;
    return { ...row, every, latest, expected, confirmed: latest && latest.start > today ? latest : null };
  });
  const releaseRow = row => {
    if (row.retired) return `<div class="tl-average retired" title="${esc(t("Retired: no new {role} since the first {next} ({date})", { role: t(row.name), next: t(row.retired.role), date: monthYear(row.retired.first) }))}">${pic(roleArt(row.name))}<span>${esc(t(row.name))}<small>${t("replaced by {role}", { role: t(row.retired.role) })}</small></span><b>${t("No new frames")}</b><i style="width:0"></i></div>`;
    if (!row.expected) return `<div class="tl-average">${pic(roleArt(row.name))}<span>${esc(t(row.name))}<small>${t("Last: {name} ({date})", { name: row.latest.name, date: monthYear(row.latest.date) })}</small></span><b>${t("Not enough data")}</b><i style="width:0"></i></div>`;
    const left = row.expected - today, since = Math.min(1, Math.max(0, 1 - left / row.every));
    const note = [row.confirmed ? t("after {name}, confirmed for {date}", { name: row.confirmed.name, date: longDate(row.confirmed.date) }) : t("Last: {name} ({date})", { name: row.latest.name, date: monthYear(row.latest.date) }), t("every ≈ {n} days", { n: amount(Math.round(row.every)) })];
    return `<div class="tl-average${timelineRole && row.name !== timelineRole ? " dim" : ""}${left > 0 ? "" : " late"}" title="${esc(t("Estimate: latest {role} release + average time between releases ({n} days)", { role: t(row.name), n: amount(Math.round(row.every)) }))}">${pic(roleArt(row.name))}<span>${esc(t(row.name))}<small>${left > 0 ? "≈ " + monthYear(dayDate(row.expected)) + " · " : t("Past the estimate: a new frame should come soon") + " · "}${note.join(" · ")}</small></span><b>${left > 0 ? t("in {n} days", { n: amount(left) }) : t("{n} days late", { n: amount(-left) })}</b><i style="width:${(since * 100).toFixed(1)}%"></i></div>`;
  };
  const classTabs = `<div class="tl-seg tl-classtabs" role="group" aria-label="${t("Class")}">${[["replaced", t("Until replaced")], ["release", t("Next frame")]].map(([key, text]) => `<button class="tool${timelineClassTab === key ? " on" : ""}" type="button" data-tl-classtab="${key}" aria-pressed="${timelineClassTab === key}">${esc(text)}</button>`).join("")}</div>`;
  // Filters are icons, with the name on hover. Clicking the one that is on turns it off
  const iconButton = (attr, on, art, label) => `<button class="tool ico${on ? " on" : ""}" type="button" ${attr} title="${esc(label)}" aria-label="${esc(label)}" aria-pressed="${on}">${art}</button>`;
  const groupFilters = `<button class="tool${timelineGroup ? "" : " on"}" type="button" data-tl-group="" aria-pressed="${!timelineGroup}">${t("All")}</button>${view.groups().filter(group => reigns.some(r => r.group === group)).map(group => iconButton(`data-tl-group="${esc(group)}"`, timelineGroup === group, menuIcon(view.dir, group), t(group))).join("")}`;
  const roleFilters = TL_ROLES.filter(role => reigns.some(r => r.role === role)).map(role => iconButton(`data-tl-role="${esc(role)}"`, timelineRole === role, pic(roleArt(role), 'alt=""'), t(role))).join("");
  return `<div class="tl-summary">
    <div class="tl-records">${forecastPanel}${leapPanel}${ranking}</div>
    <details class="tl-averages"${calcPhone.matches ? "" : " open"}><summary>${t(timelineClassTab === "release" ? "Next frame of each class, estimated" : "Average time until replaced, by class")}</summary>${classTabs}
      ${timelineClassTab === "release" ? releaseRows.map(releaseRow).join("") : `${averages.map(row => `<div class="tl-average${timelineRole && row.name !== timelineRole ? " dim" : ""}${row.retired ? " retired" : ""}"${row.retired ? ` title="${esc(t("Retired: no new {role} since the first {next} ({date})", { role: t(row.name), next: t(row.retired.role), date: monthYear(row.retired.first) }))}"` : nextOf(row.name) ? ` title="${esc(t("Next: {when}", { when: when(nextOf(row.name)) }))}"` : ""}>${pic(roleArt(row.name))}<span>${esc(t(row.name))}<small>${t("Since {date} · {n} replaced", { date: monthYear(row.first), n: row.replaced })}${row.retired ? ` · ${t("replaced by {role}", { role: t(row.retired.role) })}` : ""}${row.pooled ? ` · ${t("average with {roles}", { roles: row.pooled.map(t).join(", ") })}` : ""}${nextOf(row.name) ? ` · ${t("next")} ${nextOf(row.name).expected > today ? (nextOf(row.name).confirmed ? "" : "≈ ") + monthYear(dayDate(nextOf(row.name).expected)) : t("overdue")}` : ""}</small></span><b>${row.days ? days(row.days) : t("None yet")}</b><i style="width:${(row.days / top * 100).toFixed(1)}%"></i></div>`).join("")}`}
    </details>
  </div>
  ${calcMore("How replacement works", timelineNotes(view))}
  <div class="tl-tools"><div class="tl-filters" role="group" aria-label="${esc(t(view.field === "effect" ? "Effect" : "Energy"))}">${groupFilters}</div><div class="tl-filters" role="group" aria-label="${t("Class")}">${roleFilters}</div>
    <span class="tl-zoom"><button class="tool" type="button" data-tl-zoom="-1" aria-label="${t("Zoom out")}"${timelineZoom === TL_ZOOMS[0] ? " disabled" : ""}>−</button><b>${timelineZoom}×</b><button class="tool" type="button" data-tl-zoom="1" aria-label="${t("Zoom in")}"${timelineZoom === TL_ZOOMS.at(-1) ? " disabled" : ""}>+</button></span></div>
  ${timelineChart(view)}${timelineList(view)}`;
}
// The sources and rules of the page, kept under "How replacement works" so the top of the page goes straight to the data.
// Four blocks: the rule (with the class lines drawn as icons), what the numbers count, how to read the chart, and where the dates come from
function timelineNotes(view) {
  const link = (href, label) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  const list = lines => `<ul class="tl-notes">${lines.filter(Boolean).map(line => `<li>${line}</li>`).join("")}</ul>`;
  const block = (title, body, size) => `<section class="tl-help-block${size ? ` ${size}` : ""}"><h3>${t(title)}</h3>${body}</section>`;
  const role = name => `<span class="tl-help-role">${pic(roleArt(name), 'alt=""')}${esc(t(name))}</span>`;
  const lines = `<div class="tl-help-lines">${TL_LINES.map(([from, ...to]) => `<div>${role(from)}<span class="tl-help-arrow" aria-hidden="true">→</span>${to.map(role).join("")}</div>`).join("")}</div>`;
  const rule = t(`A character counts as replaced when a new {rank}-Rank frame with the same ${view.rule} comes out. Breakers are the next step of Tanks, Amplifiers and Overlinkers of Supports, and Originators of Annihilators, so they replace them too.`, { rank: view.rank });
  return `<div class="tl-help">
    ${block("The rule", `<p class="tl-rule">${rule}</p>${lines}`, "wide")}
    ${block("What counts", list([
      t("Uniframes count only when you turn on \"Vanguards\", and collabs only when you turn on \"Collabs\"."),
      timelineVanguards && t("A Vanguard is replaced by the next Attacker or Vanguard of its Energy, and replaces no one."),
      view.field === "effect" && t("Frames with no Effect are left out."),
      timelineCollabs && t("Collabs are counted like any other frame."),
      view.rank === "S" && t("The numbers above leave out the {gap}. The watch is a guide, not a release date.", { gap: t(TL_SKIP_NOTE()) }),
      view.rank === "S" && t("A replacement already announced counts in the averages, up to the release day of the new frame."),
      timelineServer === "global" && t("On Global, frames of a class that arrive on the same day count as one release, and the one released later in China replaces the other."),
      timelinePractical && t("Practical meta also counts as replaced the frames the community stopped using."),
      t("Practical meta ends the reign of Bianca: Stigmata, the Tanks Epitaph, Solacetune, Lucid Dreamer and Scire, and, with \"Vanguards\" on, Karenina: Ember when the frame that replaced them in teams came out. Other Breakers do not replace the Tanks before them, which teams kept using. It is a judgment of what teams use today, not a rule of the game.")
    ]), "tall")}
    ${block("Reading the chart", list([
      t("\"Free\" marks frames you can get without pulling."),
      t("◆ marks the day a frame got its Leap. Leap dates come from the {roadmap} of the Gray Raven wiki, and the time until Leap counts from the frame's release on the server shown.", { roadmap: link("https://grayravens.com/wiki/PGR_Roadmap/Past_Content", t("roadmap")) }),
      strong(t("**Click a filter icon again** to clear it."))
    ]))}
    ${block("Sources", list([
      t("Dates come from the {sheet} and the {wiki}. The Global view uses the Global release dates of the Gray Raven wiki and of the Global Tickets Income sheet.", { sheet: link(CALC_SHEET, t("Tickets Income spreadsheet")), wiki: link(TL_CN_HISTORY, t("Chinese wiki")) }),
      view.rank !== "S" && t("The dates of A-Rank frames and collabs come from the Fandom wiki.")
    ]))}
  </div>`;
}
const timelineSub = () => t(timelineServer === "global" ? "How long each character held their place in the meta on the Global server, where several patches of the Chinese server arrive at once." : "How long each character held their place in the meta on the Chinese server, the first to get each frame.");
// Collabs, In place and Practical meta sit above the tabs, outside the body that is redrawn, so a click refreshes them by hand
const timelineOpts = () => `<button class="tool tog collab${timelineCollabs ? " on" : ""}" type="button" data-tl-collab aria-pressed="${timelineCollabs}" title="${t("Count collab frames too")}">Collabs</button><button class="tool tog vanguard${timelineVanguards ? " on" : ""}" type="button" data-tl-vanguard aria-pressed="${timelineVanguards}" title="${t("Count Uniframes (Vanguard class) too")}">${t("Vanguards")}</button><button class="tool tog place${timelineNow ? " on" : ""}" type="button" data-tl-now aria-pressed="${timelineNow}" title="${t("Only characters not replaced yet")}">${t("In place")}</button><button class="tool tog practical${timelinePractical ? " on" : ""}" type="button" data-tl-practical aria-pressed="${timelinePractical}" title="${esc(t("Count as replaced the frames the community stopped using, even with nothing newer of their kind"))}">${t("Practical meta")}</button>`;
function timelinePage() {
  const tab = key => `<button class="tool${timelineView === key ? " on" : ""}" type="button" data-tl-view="${key}">${t(TL_VIEWS[key].name)}</button>`;
  return `<h1>${t("Meta Timeline")}</h1><p class="sub" id="timelineSub">${timelineSub()}</p>
  <div id="timeline"><div class="tl-filters tl-opts" id="timelineOpts">${timelineOpts()}</div><div class="calc-tabs">${tab("element")}${tab("effect")}${tab("elementA")}<span class="tl-server" role="group" aria-label="${t("Server")}">${["cn", "global"].map(key => `<button class="tool${timelineServer === key ? " on" : ""}" type="button" data-tl-server="${key}" aria-pressed="${timelineServer === key}" title="${esc(t(key === "cn" ? "Release dates on the Chinese server" : "Release dates on the Global server, with integration patches"))}">${key === "cn" ? "CN" : "Global"}</button>`).join("")}</span></div><div id="timelineBody">${timelineBody()}</div></div>`;
}
$("#main").addEventListener("click", e => {
  const view = e.target.closest("[data-tl-view]"), group = e.target.closest("[data-tl-group]"), now = e.target.closest("[data-tl-now]");
  const collab = e.target.closest("[data-tl-collab]"), vanguard = e.target.closest("[data-tl-vanguard]"), zoom = e.target.closest("[data-tl-zoom]");
  const role = e.target.closest("[data-tl-role]"), rank = e.target.closest("[data-tl-rank]");
  const classTab = e.target.closest("[data-tl-classtab]"), order = e.target.closest("[data-tl-order]"), leapBy = e.target.closest("[data-tl-leapby]");
  const rankAll = e.target.closest("[data-tl-rank-all]"), practical = e.target.closest("[data-tl-practical]"), server = e.target.closest("[data-tl-server]");
  if (!view && !group && !now && !collab && !vanguard && !zoom && !role && !rank && !classTab && !order && !leapBy && !rankAll && !practical && !server) return;
  if (rankAll) timelineRankAll = !timelineRankAll;
  if (practical) timelinePractical = !timelinePractical;
  if (server) {
    timelineServer = server.dataset.tlServer;
    $("#timelineSub").innerHTML = timelineSub();
    document.querySelectorAll("[data-tl-server]").forEach(button => { button.classList.toggle("on", button === server); button.setAttribute("aria-pressed", button === server); });
  }
  if (view) {
    timelineView = view.dataset.tlView;
    timelineGroup = timelineRole = "";
    document.querySelectorAll("[data-tl-view]").forEach(button => button.classList.toggle("on", button === view));
  }
  if (group) timelineGroup = timelineGroup === group.dataset.tlGroup ? "" : group.dataset.tlGroup;
  if (role) timelineRole = timelineRole === role.dataset.tlRole ? "" : role.dataset.tlRole;
  if (rank) timelineRank = rank.dataset.tlRank;
  if (order) timelineOrder = order.dataset.tlOrder;
  if (classTab) timelineClassTab = classTab.dataset.tlClasstab;
  if (leapBy) timelineLeapBy = leapBy.dataset.tlLeapby;
  if (now) timelineNow = !timelineNow;
  if (collab) timelineCollabs = !timelineCollabs;
  if (vanguard) { timelineVanguards = !timelineVanguards; if (timelineRole === "Vanguard") timelineRole = ""; }
  if (zoom) timelineZoom = TL_ZOOMS[Math.max(0, Math.min(TL_ZOOMS.length - 1, TL_ZOOMS.indexOf(timelineZoom) + Number(zoom.dataset.tlZoom)))];
  $("#timelineOpts").innerHTML = timelineOpts();
  $("#timelineBody").innerHTML = timelineBody();
  // Zooming in lands on the newest end, where the frames too short to see at 1× are
  if (zoom) { const box = $(".tl-scroll", $("#timelineBody")); if (box) box.scrollLeft = box.scrollWidth; }
});
// Countdowns (next Leap, replacements) count from the day the page was drawn: a tab left open redraws when the day turns,
// checked every minute and when the tab comes back into view, keeping the chart's scroll
{
  let drawnDay = calcToday();
  const redrawOnNewDay = () => {
    const day = calcToday(), body = $("#timelineBody");
    if (day === drawnDay || document.hidden) return;
    drawnDay = day;
    if (!body) return;
    const box = $(".tl-scroll", body), left = box?.scrollLeft;
    body.innerHTML = timelineBody();
    const again = $(".tl-scroll", body);
    if (again && left) again.scrollLeft = left;
  };
  setInterval(redrawOnNewDay, 60e3);
  document.addEventListener("visibilitychange", redrawOnNewDay);
}
// Drag the zoomed chart with the mouse. Touch already scrolls it; a drag must not open the character under the pointer
{
  let drag = null, moved = false;
  $("#main").addEventListener("pointerdown", e => {
    moved = false;
    const box = e.pointerType === "mouse" && e.button === 0 && e.target.closest(".tl-scroll.zoomed");
    if (box) { drag = { box, x: e.clientX, left: box.scrollLeft }; moved = false; }
  });
  addEventListener("pointermove", e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!moved && Math.abs(dx) < 4) return;
    if (!moved) { moved = true; drag.box.classList.add("dragging"); }
    drag.box.scrollLeft = drag.left - dx;
  });
  const stop = () => { if (drag) drag.box.classList.remove("dragging"); drag = null; };
  addEventListener("pointerup", stop);
  addEventListener("pointercancel", stop);
  $("#main").addEventListener("click", e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  // The browser would start dragging the links and pictures instead of the chart
  $("#main").addEventListener("dragstart", e => { if (e.target.closest?.(".tl-scroll.zoomed")) e.preventDefault(); });
}
// The skills of a construct on its page, grouped like the game does. Damage values scale with the skill level
const SKILL_GROUPS = [
  ["Basic", ["Red Orb", "Yellow Orb", "Blue Orb", "Basic Attack"]],
  ["Special", ["Core", "Signature", "QTE"]],
  ["Common", ["Leader", "Class", "Awakening"]],
  ["Evolution", ["SS-Rank", "SSS-Rank", "SSS+ Rank"]],
  ["Leap", ["Leap Skill"]],
  ["Uniframe", ["Uniframe Skill"]]
];
const SKILL_SCALES = new Set(["Red Orb", "Yellow Orb", "Blue Orb", "Basic Attack", "Core", "Signature", "QTE", "Class"]);
// The Class skill has 35 levels too, and on Huaxu every % value in it is a level variable (only durations stay), so all of them scale.
// A beta frame can list the % values of its Class that the game shows fixed (BETA_PREVIEW fixed.Class)
const scaleRule = (ch, type) => type === "Class" ? { all: true, fixed: BETA_PREVIEW[ch.name]?.fixed?.Class || [] } : true;
// The texts come at level 18 (the Huaxu default). Checked against the game: +1 level on Veil Pierce gives 164.71% from 160%
// and +3 on Heavenly Flash gives 2938.24% from 2700%, so each level adds 1/34 of the level-18 value, from level 1 to 35
const SKILL_BASE = 18, SKILL_MAX = 35;
let skillTab = "Basic", skillChar = null;
const skillLevels = new Map();
const scaledValue = (n, level) => level === SKILL_BASE ? n : String(parseFloat((n * (1 + (level - SKILL_BASE) / 34)).toFixed(2)));
// Color marks copied from the game's own text by tools/fetch-colors.mjs: [r]...[/r] red, [b]...[/b] blue (see docs/cores-texto.md).
// Before esc() they become private-use characters, which esc() leaves alone, and after it they become the site's colors
const PH = [0xE000, 0xE001, 0xE002, 0xE003].map(c => String.fromCharCode(c)); // red open, red close, blue open, blue close
// Beta changes highlighted in a skill (betaInline): a "new" or a "changed" highlight opens, and one closes; then the box with
// the number of its note opens, holds "kind-number" (changed-2, fixed-1), and closes
const PH_BETA = [0xE004, 0xE005, 0xE006, 0xE007, 0xE008, 0xE009].map(c => String.fromCharCode(c));
const MARK = /\[(\/?)([rb])\]/g;
const hasMarks = text => /\[[rb]\]/.test(text);
const unmark = text => String(text).replace(MARK, "");
const toPlaceholders = text => text.replace(MARK, (_, close, color) => PH[(color === "b" ? 2 : 0) + (close ? 1 : 0)]);
const PH_ANY = new RegExp(`[${PH.join("")}${PH_BETA.join("")}]`, "g");
// A change's number becomes a button that shows its note under the skill (the data-beta-go handler below)
const PH_BETA_NUM = new RegExp(`${PH_BETA[3]}([a-z]+)-(\\d+)${PH_BETA[5]}`, "g");
const fromPlaceholders = safe => safe.replace(PH_BETA_NUM, (_, kind, n) => {
  return `<button type="button" class="beta-n ${kind}" data-beta-go="${kind}-${n}" aria-label="${esc(t("Go to note {n}", { n }))}">${n}</button>`;
}).replace(PH_ANY, c => [`<b class="hl">`, "</b>", `<b class="hlb">`, "</b>",
  `<mark class="beta-mark new">`, `<mark class="beta-mark changed">`, "</mark>", `<sup class="beta-n new">`, `<sup class="beta-n changed">`, "</sup>"][[...PH, ...PH_BETA].indexOf(c)]);
// Only the damage a skill deals scales. Reductions, energy, stacks and the Darkflow table stay as they are.
// A value can sit inside a red mark, so the marks around each number are allowed.
// The Portuguese texts say "causa 200%" for "deals 200%", and write decimals with a comma
const PH_RED = `[${PH[0]}${PH[1]}${PH_BETA.slice(0, 3).join("")}]{0,2}`;
const SCALE_DEALS = new RegExp(String.raw`(\b(?:[Dd]eal(?:s|ing)|[Cc]ausa(?:ndo)?)(?: a total of| an additional| additional| um total de| mais)? )(${PH_RED}\d+(?:[.,]\d+)?%${PH_RED}(?:\s*\/\s*${PH_RED}\d+(?:[.,]\d+)?%${PH_RED})*)`, "g");
function scaleLine(safe, level, rule = true) {
  const shown = value => LANG === "pt" ? String(value).replace(".", ",") : value;
  if (rule.all) return safe.replace(/\d+(?:[.,]\d+)?(?=%)/g, n => rule.fixed.includes(n) ? n : `<b class="sv">${shown(scaledValue(+n.replace(",", "."), level))}</b>`);
  if (/stacks?:/i.test(safe)) return safe;
  return safe.replace(SCALE_DEALS, (_, lead, list) => lead + list.replace(/\d+(?:[.,]\d+)?(?=%)/g, n => `<b class="sv">${shown(scaledValue(+n.replace(",", "."), level))}</b>`));
}
// Texts with no marks yet (a frame Huaxu doesn't have): close to the game, values and game terms (forms, modes, orbs, stacks) in red.
// The game leaves how often something happens ("every 0.5s", "once every 0.1s") without color
const SK_LEAD = "In|The|When|While|During|Upon|After|Before|If|On|At|Each|Every|Tap|Press|Hold|Then|And|Or|Gains?|Deals?|Switch(?:es|ing)?|Casting|Tapping|Pressing|Entering|Exiting|Triggers?|Consumes?|Grants?|Enters?|Exits?|Uses?|Leaving";
const SK_TERM = new RegExp(String.raw`(?:\d+\s)?(?:(?!(?:${SK_LEAD})\b)[A-Z][\w'’-]*\s){0,2}(?:Form|Mode|Orbs?|Stacks?)\b`, "g");
const SK_VALUE = /(?<!\bevery )\d+(?:\.\d+)?(?:\s?\/\s?\d+(?:\.\d+)?)*(?:%|s\b)/g;
function highlight(safe) {
  if (safe.match(PH_ANY)) return fromPlaceholders(safe);
  // Values already scaled (<b class="sv">) stay as they are, and the tags of the rest are never touched
  return safe.split(/(<b class="sv">.*?<\/b>%?)/).map((part, i) => i % 2 ? part
    : part.replace(SK_VALUE, m => `<b class="hl">${m}</b>`).split(/(<[^>]+>)/).map((chunk, j) => j % 2 ? chunk : chunk.replace(SK_TERM, m => `<b class="hl">${m}</b>`)).join("")).join("");
}
// A heading is a short line with no full stop: "Move: Tap Basic Attack", "Move — Tap Basic Attack", "Move - Form + Tap" or a bare name.
// Returns [name, condition] for a heading (line without color marks), else null
function skillHeading(line) {
  const split = line.match(/^(.+?)(?::\s+|\s?[—–]\s+)(.+)$/) || line.match(/^(.+?)\s-\s((?:Tap|Press|During|In|Upon|Not|Successful)\b.*|.*\s\+\s.*)$/);
  if (line.length <= 110 && !/[.!:,)]$/.test(line) && !/\.\s/.test(line.replace(/^Lv\.\s*\d+/, "")) && !/^[a-z]/.test(line) && (split || line.split(" ").length <= 6)) {
    return split ? [split[1], split[2]] : [line, ""];
  }
  return null;
}
// What reaching a rank of the rank skills ("SS3") costs, from docs/mecanicas-pgr.md (Evolution): each rank has 10 nodes, at
// 3 Frame Shards each from S, 9 from SS and 18 from SSS, the same for every frame. A duplicate gives
// 30 Inver-Shards for an S-rank frame, 18 for an A-rank one. The tip shows the copies, or the Inver-Shards
const RANK_SHARDS = { S: [0, 3], SS: [30, 9], SSS: [120, 18], "SSS+": [300, 0] };
function rankCostInfo(frame, label) {
  const [, rank, phase = 0] = label.match(/^(S+\+?)(\d*)$/) || [];
  const start = CONSTRUCTS[frame]?.[3];
  if (!RANK_SHARDS[rank] || (start !== "S" && start !== "A")) return "";
  const shards = RANK_SHARDS[rank][0] + phase * RANK_SHARDS[rank][1];
  const each = start === "S" ? 30 : 18;
  // Copies are the duplicates past the one owned. The Phantom Pain Cage shop sells 30 limited Inver-Shards of an S-rank frame,
  // which count first: the levels up to SS (S5, SS) need no copy, so the tip leaves the copies out. Not of Uniframes (modes-data.js).
  // A-rank frames are in that shop too, but Phantom Pain Scars are not worth spending on them, so their copies count every shard
  const uniframe = (CHARACTER_SKILLS[frame] || []).some(([type]) => type === "Uniframe Skill");
  const free = start === "S" && !uniframe ? 30 : 0;
  if (free && shards <= free) {
    return `${t("{s} Inver-Shards", { s: shards })}\n\n${t("The Phantom Pain Cage shop gives 30 limited Inver-Shards, enough for SS.")}`;
  }
  const copies = Math.ceil((shards - free) / each);
  return t(copies === 1 ? "1 copy, or {s} Inver-Shards" : "{n} copies, or {s} Inver-Shards", { n: copies, s: shards });
}
// The skills and moves of a frame that its red text names: "Core Passive - Reflective Nebula", "Reflective Nebula", or a move
// heading inside a skill ("Astral Edge"). Keyed by the escaped text, as it sits inside the rendered mark
const skillRefCache = new Map();
const SKILL_REF_CHARS = 700;
function skillRefs(frame) {
  if (skillRefCache.has(frame)) return skillRefCache.get(frame);
  const refs = new Map(), skills = CHARACTER_SKILLS[frame] || [];
  const clip = s => s.length > SKILL_REF_CHARS ? `${s.slice(0, SKILL_REF_CHARS).replace(/\s+\S*$/, "")} …` : s;
  const add = (key, ref) => { if (!refs.has(esc(key))) refs.set(esc(key), { ...ref, text: clip(ref.text) }); };
  for (const [type, name, text] of skills) {
    const ref = { type, name, title: `${type} - ${name}`, text: unmark(t(text)), whole: true };
    add(`${type} - ${name}`, ref);
    add(name, ref);
  }
  // Moves come after the skill names, so a skill keeps its name when a move of another skill shares it
  for (const [type, name, text] of skills) {
    const lines = unmark(t(text)).split("\n").map(line => line.trim()).filter(Boolean);
    const heads = lines.map(line => /^[-•]/.test(line) ? null : skillHeading(line));
    heads.forEach((head, i) => {
      if (!head || /^Lv\.?\s*\d/.test(head[0])) return;
      let end = i + 1;
      while (end < lines.length && !heads[end]) end++;
      add(head[0], { type, name, title: head[0], text: lines.slice(i, end).join("\n") });
    });
  }
  skillRefCache.set(frame, refs);
  return refs;
}
// Red text naming a skill or move of the same frame shows it on hover (a tap opens it on touch screens), and a click goes to that skill.
// A skill naming itself stays plain
function linkSkillRefs(html, ctx) {
  const refs = skillRefs(ctx.frame), hint = matchMedia("(hover:hover)").matches ? `\n\n${t("Click to go to the skill.")}` : "";
  return html.replace(/<b class="hl">([^<]+)<\/b>/g, (whole, safe) => {
    // The game's type names differ from the site's ("Core Passive" for Core), so "Type - Name" also tries the name alone
    const ref = refs.get(safe) || (safe.includes(" - ") ? refs.get(safe.slice(safe.indexOf(" - ") + 3)) : null);
    if (!ref || (ref.whole && ref.type === ctx.type && ref.name === ctx.name)) return whole;
    return `<b class="hl sk-ref" tabindex="0" role="button" data-sk-ref="${esc(ref.type)}" data-sk-ref-name="${esc(ref.name)}"${tipAttr(ref.title, ref.text + hint)}>${safe}</b>`;
  });
}
// "Move: how to cast it" lines become a heading with the condition beside it, "- " lines a list, the rest paragraphs.
// ref ({ frame, type, name }, the skill shown) turns on the tips: rank costs and the skills its red text names
function skillBody(text, scale, level, ref) {
  const out = [];
  let list = [];
  const flush = () => { if (list.length) out.push(`<ul>${list.join("")}</ul>`); list = []; };
  // A text with the game's marks shows only those colors: a line the game leaves plain stays plain
  const marked = hasMarks(text);
  // Icons of the moves inside the skill (BETA_PREVIEW textIcons, only where a source shows them): before a heading with that
  // name, or else once, before the first mention of the name in a text node
  const icons = Object.entries((ref && BETA_PREVIEW[ref.frame]?.textIcons?.[ref.name]) || {}), placed = new Set();
  const iconsOf = files => `<span class="sk-icons">${files.map(f => pic(f)).join("")}</span>`;
  const headings = new Set(!icons.length ? [] : text.split("\n").map(l => skillHeading(unmark(l.trim()))?.[0]).filter(Boolean));
  const withIcons = html => icons.reduce((out, [name, files]) => {
    if (headings.has(name) || placed.has(name)) return out;
    const re = new RegExp(`(^|>)([^<]*?)\\b${name.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&")}\\b`);
    if (!re.test(out)) return out;
    placed.add(name);
    return out.replace(re, (m, a, b) => `${a}${b}${iconsOf(files)}${m.slice(a.length + b.length)}`);
  }, html);
  const fmt = line => {
    const safe = scale ? scaleLine(esc(toPlaceholders(line)), level, scale) : esc(toPlaceholders(line));
    const html = marked ? fromPlaceholders(safe) : highlight(safe);
    return withIcons(ref ? linkSkillRefs(html, ref) : html);
  };
  for (const raw of text.split("\n")) {
    const kept = raw.trim(), line = unmark(kept);
    if (!line) continue;
    if (/^[-•]\s*/.test(line)) { list.push(`<li>${fmt(kept.replace(/^[-•]\s*/, ""))}</li>`); continue; }
    flush();
    const head = skillHeading(line);
    if (head) {
      const [name, cond] = head;
      // "Lv. 1: Unlocked at SS3 Rank": the shards and copies that rank takes
      const rank = ref && cond.match(/^Unlocked at (\S+) Rank$/)?.[1], cost = rank && rankCostInfo(ref.frame, rank);
      const tip = cost ? ` tabindex="0"${tipAttr(t("{rank} Rank", { rank }), cost)}` : "";
      const own = icons.find(([n]) => n === name);
      const title = `${esc(name)}${cond ? `<span class="sep">: </span><span class="cond"${tip}>${esc(cond)}</span>` : ""}`;
      out.push(own ? `<h4 class="sk-icon-head">${iconsOf(own[1])}<span>${title}</span></h4>` : `<h4>${title}</h4>`);
    } else out.push(`<p>${fmt(kept)}</p>`);
  }
  flush();
  return out.join("");
}
// Plain effect texts: several sentences become a bulleted list. The colors follow the game (docs/cores-texto.md):
// "plain" (memories, weapon effects, Harmony) has none, but memory and weapon pages pass a text with marks (CN beta items, as the
// community doc colors them) on as the default kind; "resonance" colors only a status the text defines ("Corrosion: ...");
// the rest (C.U.B.s) uses the game's marks, or the automatic colors while it has none
function describe(text, kind = "") {
  const items = [];
  for (const raw of String(text).split("\n")) {
    const line = raw.trim().replace(/^[-•]\s*/, "");
    if (line) items.push(...line.split(/(?<=[.!?])\s+(?=(?:\[[rb]\])?[A-Z])/));
  }
  const status = kind === "resonance" ? [...new Set([...unmark(text).matchAll(/\b([A-Z][a-z]+)(?=:)/g)].map(m => m[1]))] : [];
  const paint = item => {
    if (kind === "plain") return esc(unmark(item));
    if (kind === "resonance") return status.reduce((safe, word) => safe.replace(new RegExp(`\\b${word}\\b`, "g"), `<b class="hl">${word}</b>`), esc(unmark(item)));
    return hasMarks(text) ? fromPlaceholders(esc(toPlaceholders(item))) : highlight(esc(item));
  };
  const html = items.map(paint);
  return `<div class="effect">${html.length > 1 ? `<ul>${html.map(item => `<li>${item}</li>`).join("")}</ul>` : `<p>${html[0] || ""}</p>`}</div>`;
}
function skillGroups(ch) {
  const skills = CHARACTER_SKILLS[ch.name] || [];
  const known = new Set(SKILL_GROUPS.flatMap(([, types]) => types));
  return SKILL_GROUPS.map(([name, types]) => [name, skills.filter(s => types.includes(s[0]) || (name === "Common" && !known.has(s[0])))]).filter(([, list]) => list.length);
}
// Each skill that scales has its own level, kept while browsing
const skillKey = (ch, type) => `${ch.name}|${type}`;
const skillLevelOf = (ch, type) => skillLevels.get(skillKey(ch, type)) ?? SKILL_BASE;
function skillCard(ch, [type, name, effect], i) {
  const scales = SKILL_SCALES.has(type), level = skillLevelOf(ch, type);
  const slider = scales ? `<label class="cx-level">Lv <b>${level}</b><input type="range" min="1" max="${SKILL_MAX}" value="${level}" data-sk-level="${esc(type)}" aria-label="${esc(t("{name} level", { name }))}"></label>` : "";
  const cn = BETA_PREVIEW[ch.name]?.cn?.[name], heads = BETA_PREVIEW[ch.name]?.headIcons?.[name];
  return `<section class="cx-skill" id="cxSk-${i}" data-sk-type="${esc(type)}" data-sk-name="${esc(name)}"><div class="cx-sk-top">${heads ? `<div class="cx-sk-icons">${heads.map(f => thumb(f)).join("")}</div>` : thumb(skillIcon(ch.name, type, name))}<div><p class="kind">${esc(t(type))}</p><h3>${esc(name)}${cn ? ` <small class="cn" lang="zh">${esc(cn)}</small>` : ""}</h3></div>${slider}</div><div class="cx-sk-body">${skillBody(betaInline(ch, name, t(effect)), scales && scaleRule(ch, type), level, { frame: ch.name, type, name })}</div>${betaChanges(ch, name)}</section>`;
}
// What each beta version changed in a skill (BETA_PREVIEW changes, newest version first): [note, marks, kind].
// The text stays as the source writes it: each mark (the exact part that changed or was added; "context {part} context"
// highlights only the part) gets a highlight of its kind,
// and the notes are listed under the skill by version. A mark must appear once in the text, or it is skipped
const BETA_KINDS = { changed: "Changed", new: "New", removed: "Removed", fixed: "Fixed" };
// Each kind has its own numbers (Changed 1, 2, 3 and New 1, 2), counted across the versions; within a version the notes go
// by kind, in the order of BETA_KINDS. Each highlight ends with the number of its note: [version, [[note, marks, kind, n]]]
function betaVersions(ch, name) {
  const count = {}, order = Object.keys(BETA_KINDS);
  return Object.entries(BETA_PREVIEW[ch.name]?.changes || {}).map(([v, skills]) => [v, (skills[name] || [])
    .slice().sort((a, b) => order.indexOf(a[2]) - order.indexOf(b[2]))
    .map(([note, marks, kind]) => [note, marks, kind, count[kind] = (count[kind] || 0) + 1])]).filter(([, list]) => list.length);
}
function betaInline(ch, name, text) {
  for (const [, list] of betaVersions(ch, name)) for (const [, marks, kind, n] of list) {
    for (const mark of [marks || []].flat()) {
      // "context {part} context": only the part in braces is highlighted, the rest makes it unique in the text
      const plain = mark.replace(/[{}]/g, ""), at = text.indexOf(plain);
      if (at < 0 || text.indexOf(plain, at + 1) >= 0) continue;
      const from = at + (mark.includes("{") ? mark.indexOf("{") : 0), part = mark.match(/\{(.*)\}/)?.[1] ?? plain;
      const num = PH_BETA[3] + (BETA_KINDS[kind] ? kind : "changed") + "-" + n + PH_BETA[5];
      text = text.slice(0, from) + PH_BETA[kind === "new" ? 0 : 1] + part + PH_BETA[2] + num + text.slice(from + part.length);
    }
  }
  return text;
}
const betaHead = beta => t("Beta {v} (CN test server): everything is subject to change.", { v: beta.version || "V1" });
function betaChanges(ch, name) {
  const versions = betaVersions(ch, name);
  if (!versions.length) return "";
  return `<aside class="beta-changes" role="note">${versions.map(([v, list]) => `<p><b>${t("Changed in Beta {v}", { v })}</b></p><ul>${list.map(([note, , kind, n]) =>
    `<li data-beta-note="${esc(kind)}-${n}"><span class="beta-n ${esc(kind)}">${n}</span><span class="beta-kind ${esc(kind)}">${t(BETA_KINDS[kind] || "Changed")}</span><span>${esc(t(note))}</span></li>`).join("")}</ul>`).join("")}</aside>`;
}
// Skills from a CN test server (BETA_PREVIEW): a warning that they may change and that the translation is unofficial
function betaNote(ch) {
  const beta = BETA_PREVIEW[ch.name];
  if (!beta) return "";
  const source = beta.source.map(([text, href]) => href ? `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>` : esc(text)).join(" · ");
  return `<aside class="beta-note" role="note"><p><b>${betaHead(beta)}</b></p>
    <p>${t("Unofficial ad-hoc translation from the Chinese (CN) test-server text. Skill names are NOT official.")}</p>
    ${beta.note ? `<p>${esc(t(beta.note))}</p>` : ""}<p class="beta-src">${t("Source:")} ${source}</p></aside>`;
}
// The weapon, memory and C.U.B. pages of a beta kit (BETA_PREVIEW items): the same warning, with the Chinese name and what is not confirmed
// A kind holds one item ([name, cn, note]) or a list of them
const betaRows = rows => Array.isArray(rows?.[0]) ? rows : rows ? [rows] : [];
function betaItem(kind, name) {
  const frame = Object.keys(BETA_PREVIEW).find(f => betaRows(BETA_PREVIEW[f].items?.[kind]).some(row => row[0] === name));
  if (!frame) return "";
  const beta = BETA_PREVIEW[frame], [, cn, note] = betaRows(beta.items[kind]).find(row => row[0] === name);
  const source = beta.source.map(([text, href]) => href ? `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>` : esc(text)).join(" · ");
  return `<aside class="beta-note" role="note"><p><b>${betaHead(beta)}</b></p>
    <p>${t("Unofficial ad-hoc translation from the Chinese (CN) test-server text. Names are NOT official.")} <span class="cn" lang="zh">${esc(cn)}</span></p>
    ${note ? `<p>${esc(t(note))}</p>` : ""}<p class="beta-src">${t("Source:")} ${source}</p></aside>`;
}
// A beta limited to some tabs shows its warning inside them, so it also comes back when the tab is picked again
const betaTab = ch => Array.isArray(BETA_PREVIEW[ch.name]?.groups) && BETA_PREVIEW[ch.name].groups.includes(skillTab) ? betaNote(ch) : "";
// Like the game's skill screen: the icons of the tab in a column on the left, every skill of the tab open on the right.
// An icon scrolls to its skill (the data-jump handler below), and the one on screen is marked
function skillCards(ch) {
  const skills = (skillGroups(ch).find(([name]) => name === skillTab) || ["", []])[1];
  const rail = skills.map(([type, name], i) => `<button type="button" class="${i ? "" : "on"}" data-jump="cxSk-${i}" aria-label="${esc(name)}"><span class="ic">${pic(skillIcon(ch.name, type, name))}</span><small>${esc(t(type))}</small></button>`).join("");
  return `<nav class="cx-sk-rail" aria-label="${t("Skills in this tab")}">${rail}</nav><div class="cx-sk-list">${betaTab(ch)}${skills.map((skill, i) => skillCard(ch, skill, i)).join("")}</div>`;
}
// The marked icon follows the scroll: the last skill whose top has passed a line a little below the top of the window
let railFrame = 0;
function markSkillRail() {
  railFrame = 0;
  const cards = document.querySelectorAll("#cxSkillBody .cx-skill");
  if (!cards.length) return;
  const line = innerHeight * 0.3;
  let on = cards[0].id;
  for (const card of cards) if (card.getBoundingClientRect().top <= line) on = card.id;
  // At the bottom of the page the last skills can never reach the line
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2 && cards[cards.length - 1].getBoundingClientRect().top < innerHeight) on = cards[cards.length - 1].id;
  document.querySelectorAll(".cx-sk-rail [data-jump]").forEach(b => b.classList.toggle("on", b.dataset.jump === on));
}
addEventListener("scroll", () => { if (!railFrame) railFrame = requestAnimationFrame(markSkillRail); }, { passive: true });
function skillsPanel(ch) {
  if (skillsState !== "ready") return skillList(ch);
  const groups = skillGroups(ch);
  if (!groups.length) return `<p class="empty">${t("No skill text for this character yet.")}</p>`;
  const calc = dmgHasKit(ch.name);
  if (!groups.some(([name]) => name === skillTab) && !(skillTab === DMG_TAB && calc) ) skillTab = groups[0][0];
  return `<div class="cx-tabs">${groups.map(([name]) => `<button class="tool${name === skillTab ? " on" : ""}" type="button" data-sk-tab="${name}">${t(name)}</button>`).join("")}${calc ? dmgTabButton() : ""}</div>
    <div class="cx-skills" id="cxSkillBody"${skillTab === DMG_TAB ? " hidden" : ""}>${skillTab === DMG_TAB ? "" : skillCards(ch)}</div>`;
}
$("#main").addEventListener("click", e => {
  const tab = e.target.closest("[data-sk-tab]");
  if (!tab || !skillChar) return;
  skillTab = tab.dataset.skTab;
  document.querySelectorAll("[data-sk-tab]").forEach(b => b.classList.toggle("on", b === tab));
  const calc = skillTab === DMG_TAB;
  $("#cxSkillBody").hidden = calc;
  $("#cxSkillBody").innerHTML = calc ? "" : skillCards(skillChar);
  if ($("#cxDamage")) $("#cxDamage").hidden = !calc;
});
// Only the card that moved is redrawn, so the slider keeps the focus while it is dragged
$("#main").addEventListener("input", e => {
  if (!e.target.matches("[data-sk-level]") || !skillChar) return;
  const type = e.target.dataset.skLevel, level = +e.target.value, card = e.target.closest(".cx-skill");
  skillLevels.set(skillKey(skillChar, type), level);
  $("b", e.target.parentNode).textContent = level;
  const skill = CHARACTER_SKILLS[skillChar.name].find(s => s[0] === type);
  $(".cx-sk-body", card).innerHTML = skillBody(t(skill[2]), scaleRule(skillChar, type), level, { frame: skillChar.name, type, name: skill[1] });
});
// A skill named in red text (linkSkillRefs): open its tab and scroll to it, with a short flash so the eye finds it
function jumpToSkill(type, name) {
  if (!skillChar) return;
  const tab = skillGroups(skillChar).find(([, list]) => list.some(s => s[0] === type && s[1] === name))?.[0];
  if (tab && tab !== skillTab) document.querySelector(`[data-sk-tab="${CSS.escape(tab)}"]`)?.click();
  const card = [...document.querySelectorAll("#cxSkillBody .cx-skill")].find(c => c.dataset.skType === type && c.dataset.skName === name);
  if (!card) return;
  card.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" });
  card.classList.remove("flash");
  void card.offsetWidth;
  card.classList.add("flash");
}
$("#main").addEventListener("click", e => {
  const el = e.target.closest("[data-sk-ref]");
  if (el) jumpToSkill(el.dataset.skRef, el.dataset.skRefName);
});
$("#main").addEventListener("keydown", e => {
  const el = (e.key === "Enter" || e.key === " ") && e.target.closest?.("[data-sk-ref]");
  if (!el) return;
  e.preventDefault();
  jumpToSkill(el.dataset.skRef, el.dataset.skRefName);
});
// The skill rail of a construct page. A #link would follow <base href="/"> to the home page, so it scrolls instead
$("#main").addEventListener("click", e => {
  const to = e.target.closest("[data-jump]")?.dataset.jump;
  if (to && e.target.closest(".cx-sk-rail")) document.querySelectorAll(".cx-sk-rail [data-jump]").forEach(b => b.classList.toggle("on", b.dataset.jump === to));
  if (to) document.getElementById(to)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" });
});
// A beta change's number in a skill text: scrolls to its note under the same skill, which blinks lightly
$("#main").addEventListener("click", e => {
  const go = e.target.closest("[data-beta-go]");
  const note = go && go.closest(".cx-skill")?.querySelector(`[data-beta-note="${go.dataset.betaGo}"]`);
  if (!note) return;
  note.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "center" });
  note.classList.remove("flash");
  void note.offsetWidth; // restarts the animation on a second click
  note.classList.add("flash");
});
// Every character at the bottom of a construct page, one portrait each (its newest frame), with the current one marked.
// The other frames of the same character come first, in their own centred section (relatedFrames)
const charOf = name => name.split(":")[0].trim();
const PICKER_KEY = "dominik-cpk";
let pickerClosed = (() => { try { return localStorage.getItem(PICKER_KEY) === "1"; } catch { return false; } })();
function charPicker(ch) {
  const newest = new Map();
  for (const c of constructRoster()) {
    const who = charOf(c.name), had = newest.get(who);
    if (!had || CONSTRUCTS[c.name][0] > CONSTRUCTS[had.name][0]) newest.set(who, c);
  }
  const here = charOf(ch.name);
  const items = [...newest].sort(([a], [b]) => a.localeCompare(b)).map(([who, c]) => {
    const on = who === here;
    return `<a class="cpk-item${on ? " on" : ""}" href="${characterHref(c.name)}"${on ? ` aria-current="page"` : ""}${tipAttr(c.name)}><span class="slot">${pic(c.portrait, 'alt=""')}</span><span class="cpk-name">${esc(who).replace(/★/g, "★<wbr>")}</span></a>`;
  }).join("");
  return `${relatedFrames(ch)}<div role="navigation" class="cpk${pickerClosed ? " closed" : ""}" aria-label="${t("Constructs")}"><button type="button" class="cpk-toggle" data-cpk aria-expanded="${!pickerClosed}" aria-label="${t(pickerClosed ? "Show constructs" : "Hide constructs")}"><span aria-hidden="true">▲</span></button><div class="cpk-grid">${items}</div></div>`;
}
$("#main").addEventListener("click", e => {
  const toggle = e.target.closest("[data-cpk]");
  if (!toggle) return;
  pickerClosed = !pickerClosed;
  try { localStorage.setItem(PICKER_KEY, pickerClosed ? "1" : ""); } catch { /* storage unavailable */ }
  toggle.closest(".cpk").classList.toggle("closed", pickerClosed);
  toggle.setAttribute("aria-expanded", !pickerClosed);
  toggle.setAttribute("aria-label", t(pickerClosed ? "Show constructs" : "Hide constructs"));
});
// The basic combo of the frame (COMBOS in assets-data.js), above its skills. A step's icon is a shared one (COMBO_ICONS),
// a file of the frame's combo folder ("~file") or one of its skill icons
const COMBO_JOIN = /^(→|\+|=|or|\/|←|⇒|×\d+)(?: (.+))?$/;
const comboIcon = (ch, icon) => COMBO_ICONS[icon] || (icon.startsWith("~") ? `${CHARS}/${charId(ch.name)}/combo/${icon.slice(1)}.png` : skillIcon(ch.name, icon));
// A combo text that means something else elsewhere on the site ("Release" is also a table column) has its own "combo: " key
const comboT = text => LANG === "pt" && I18N_PT[`combo: ${text}`] || t(text);
function comboItem(ch, item) {
  const join = item.match(COMBO_JOIN);
  if (join) return `<span class="cb-join">${join[2] ? `<small>${esc(comboT(join[2]))}</small>` : ""}<b>${esc(t(join[1]))}</b></span>`;
  const [, icon, count, caption] = item.match(/^([^*|]+)(?:\*(\d+))?(?:\|(.+))?$/);
  const name = comboT(icon.startsWith("~") ? caption || "" : icon);
  // Energy bars (huaxu uifightenergy, "*progress*") are long and flat, so they get a wide rectangle instead of the circle
  const wide = /progress/.test(icon) ? " wide" : "";
  return `<figure class="cb-step"${tipAttr(name)}><span class="cb-icon${wide}">${pic(comboIcon(ch, icon), `alt="${esc(name)}"`)}${count ? `<b class="cb-n">×${count}</b>` : ""}</span>${caption ? `<figcaption>${esc(comboT(caption))}</figcaption>` : ""}</figure>`;
}
function comboSection(ch) {
  const rows = COMBOS[ch.name];
  if (!rows) return "";
  return `<details class="cx-combo-fold"><summary>${t("Basic Combo")}</summary><div class="cx-combo">${rows.map(row => {
    const note = row.find(item => item.startsWith("::"));
    return `<div class="cb-row">${row.filter(item => !item.startsWith("::")).map(item => comboItem(ch, item)).join("")}</div>${note ? `<p class="cb-note">${esc(comboT(note.slice(2)))}</p>` : ""}`;
  }).join("")}</div></details>`;
}
// The other frames of the same character ("Lucia: Lotus" and "Lucia: Dawn"), oldest first, as portrait links
function relatedFrames(ch) {
  const who = name => name.split(":")[0].trim();
  const roster = new Map(constructRoster().map(c => [c.name, c]));
  const links = Object.keys(CONSTRUCTS).filter(name => name !== ch.name && who(name) === who(ch.name) && roster.has(name))
    .sort((a, b) => CONSTRUCTS[a][0] - CONSTRUCTS[b][0])
    .map(name => `<a class="slot" href="${characterHref(name)}"${tipAttr(name)} aria-label="${esc(name)}">${pic(roster.get(name).portrait)}</a>`).join("");
  return links ? `<div role="navigation" class="cx-related" aria-label="${t("Related Frames")}"><small>${t("Related Frames")}</small><div>${links}</div></div>` : "";
}
// A frame's memory: its signature one, else the element's own set (the "<Element> Boost" set that is no frame's signature)
function frameMemory(frame) {
  if (SIGNATURE_MEMORY[frame] && MEM_INDEX.has(SIGNATURE_MEMORY[frame])) return { name: SIGNATURE_MEMORY[frame], signature: true };
  const element = CONSTRUCTS[frame]?.[1];
  const set = (MEMORY_TABS[element] || []).find(([name, boost]) => boost === `${element} Boost` && !SIGNATURE_OWNER[name]);
  return set ? { name: set[0], signature: false } : null;
}
// The art box of a construct page, like a wiki's: story sprites, renders, profile icons and coatings, in tabs. What each frame has
// comes from data/art-data.js; with nothing but its portrait, the box is just the portrait
const ART_TABS = [["sprite", "Sprite"], ["portrait", "Portrait"], ["coating", "Coatings"], ["render", "Full-body"]];
// The art a frame has, by tab; the box and the close-up viewer read the same list
function artTabs(ch) {
  const art = typeof ART !== "undefined" && ART[ch.name] || {};
  return ART_TABS.map(([kind, label]) => ({ kind, label, files: kind === "portrait" ? [ch.portrait, ...art.portrait || []] : Object.values(art[kind] || {}) }))
    .filter(tab => tab.files.length);
}
// What each picture is called in the viewer: the version of a render, the name of a coating
function artName(kind, file, i, count) {
  const stem = file.split("/").pop().replace(/\.\w+$/, "");
  if (kind === "render") {
    const suffix = stem.replace(/^render-?/, "");
    return suffix === "basic" ? "Basic" : suffix === "modified" ? "Modified" : suffix ? t("Other form") : "Final";
  }
  if (kind === "coating") return stem.replace(/^coating-/, "").split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  return count > 1 ? String(i + 1) : "";
}
// The tab and picture each frame shows, kept while browsing
const artPick = new Map();
function artBox(ch) {
  const art = typeof ART !== "undefined" && ART[ch.name] || {};
  const tabs = artTabs(ch);
  const alt = `alt="${esc(ch.name)}"`;
  // Renders open on the Modified version, with the Basic to its left and the Final and other forms to its right;
  // without a Modified one, on the Final ("render")
  const first = x => x.kind === "render" ? Math.max(0, ...["render-modified", "render"].map(name => x.files.findIndex(f => f.includes(`/${name}.`))).filter(i => i >= 0).slice(0, 1)) : 0;
  const pick = artPick.get(ch.name), tab = tabs.find(x => x.kind === pick?.kind) || tabs[0];
  const at = pick && tab.kind === pick.kind ? Math.min(pick.i, tab.files.length - 1) : first(tab);
  const button = (kind, i, on, cls, inside, label = "") => `<button type="button" class="${cls}${on ? " on" : ""}" data-art="${kind}" data-art-i="${i}" aria-pressed="${on}"${label && ` aria-label="${esc(label)}"`}>${inside}</button>`;
  // Every tab uses the same upright frame, so what is below the box stays put when the tab changes. Sprites and renders are
  // placed so that every frame shows them with the same zoom and with the character in the middle (art.crop, from make-art)
  let place = art.crop?.[tab.kind]?.[at];
  // The sprite places were measured in a square: 4/3 wider around the middle, they fill the upright frame the same way
  if (place && tab.kind === "sprite") place = [place[0] * 4 / 3, 50 - (50 - place[1]) * 4 / 3, place[2]];
  // Renders have no thumbnails, only arrows on the picture to slide through them (coatings have both)
  const slides = ["render", "coating"].includes(tab.kind) && tab.files.length > 1;
  const focus = place ? ` style="width:${place[0]}%;left:${place[1]}%;top:${place[2]}%"` : "";
  const view = `<button type="button" class="slot cx-art-view art-${tab.kind}${place ? " framed" : ""}" data-art-zoom data-kind="${tab.kind}" data-at="${at}" aria-label="${t("Enlarge image")}">${pic(tab.files[at], `${alt}${focus} loading="eager"`)}</button>`;
  // No arrow past either end: the first picture only goes right, the last one only back
  const arrow = (cls, i, sign, label) => i >= 0 && i < tab.files.length ? `<button type="button" class="cx-art-arrow ${cls}" data-art="${tab.kind}" data-art-i="${i}" aria-label="${label}">${sign}</button>` : "";
  return `<div class="cx-art" data-art-frame="${esc(ch.name)}">
    ${tabs.length > 1 ? `<div class="cx-art-tabs">${tabs.map(x => button(x.kind, first(x), x === tab, "", t(x.label))).join("")}</div>` : ""}
    <div class="cx-art-stage">${slides ? `<div class="cx-art-slide">${view}${arrow("cx-art-prev", at - 1, "‹", t("Previous image"))}${arrow("cx-art-next", at + 1, "›", t("Next image"))}</div>` : view}
    ${tabs.some(x => x.kind !== "render" && x.files.length > 1) ? `<div class="cx-art-picks">${tabs.map(x => `<div class="cx-art-pick${x === tab && x.files.length > 1 ? "" : " off"}">${x.kind === "render" ? "" : x.files.map((file, i) => button(x.kind, i, x === tab && i === at, "slot", pic(file), `${t(x.label)} ${i + 1}`)).join("")}</div>`).join("")}</div>` : ""}</div>
  </div>`;
}
$("#main").addEventListener("click", e => {
  const view = e.target.closest("[data-art-zoom]");
  if (view) {
    // All the art of the frame, opened on the picture on screen
    const name = view.closest("[data-art-frame]").dataset.artFrame;
    const tabs = artTabs(constructRoster().find(x => x.name === name));
    const arts = tabs.flatMap(x => x.files.map((src, i) => ({ src, alt: name, title: name, group: t(x.label), name: artName(x.kind, src, i, x.files.length), kind: x.kind, i })));
    zoomArt(arts, arts.findIndex(a => a.kind === view.dataset.kind && a.i === Number(view.dataset.at)), t("Art, close up"));
    return;
  }
  const button = e.target.closest("[data-art]"), box = button?.closest("[data-art-frame]");
  if (!box) return;
  const name = box.dataset.artFrame, { art, artI } = button.dataset;
  // The arrows point somewhere else after each press, so focus goes back to them by class
  const same = ["cx-art-prev", "cx-art-next"].find(cls => button.classList.contains(cls));
  const slid = button.classList.contains("cx-art-next") ? "slid" : button.classList.contains("cx-art-prev") ? "slid-back" : "";
  artPick.set(name, { kind: art, i: Number(artI) });
  const ch = constructRoster().find(x => x.name === name);
  box.outerHTML = artBox(ch);
  if (slid) $(".cx-art-view img")?.classList.add(slid);
  // At either end the arrow just used is gone, and the other one takes the focus
  $(same ? `.cx-art .${same}, .cx-art .cx-art-arrow` : `.cx-art [data-art="${art}"][data-art-i="${artI}"].on`)?.focus({ preventScroll: true });
});
// Swiping the picture of the art box does what its arrows do; tabs without arrows go through their thumbnails
onSwipe($("#main"), ".cx-art-view", (step, view) => {
  const box = view.closest("[data-art-frame]"), to = Number(view.dataset.at) + step;
  (box.querySelector(step > 0 ? ".cx-art-next" : ".cx-art-prev") || box.querySelector(`.cx-art-pick:not(.off) [data-art-i="${to}"]`))?.click();
});
function characterPage(ch) {
  skillChar = ch;
  const [, element, type, rank, effect] = CONSTRUCTS[ch.name];
  const weaponType = weaponTypeOf(ch.name), cub = cubList().find(c => c.owner === ch.name);
  // The class card leads to the Classes page, at that class; the Energy and Effect cards to the Teams page of each
  const attrHref = (group, value) => group === "Class" ? classHref(value) : group === "Element" ? `/energy/${slug(value)}`
    : group === "Effect" ? `/${SPECIAL_EFFECT.includes(value) ? "special" : "effect"}/${slug(value)}` : "";
  const attr = (group, value) => {
    if (!value) return "";
    const href = attrHref(group, value);
    const [open, close] = href ? [`<a class="cx-attr" href="${href}">`, "</a>"] : ['<div class="cx-attr">', "</div>"];
    // The data calls it Element; the game and the Teams menu call it Energy
    return `${open}<span class="chip-icon">${filterIcon(group, value)}</span><div><small>${t(groupLabel(group))}</small><span>${esc(group === "Rank" ? t("Rank {n}", { n: value }) : t(value))}</span></div>${close}`;
  };
  // The frame's own weapon, else its 6-star signature, else the 5-star one the site recommends. With none, the card shows only the type
  const weapon = frameWeapon(ch.name);
  const memory = frameMemory(ch.name), memorySet = memory && MEMORY_TABS[MEM_INDEX.get(memory.name).tab].find(([name]) => name === memory.name);
  const gear = [
    weapon ? `<a class="acard wpn" href="${weaponHref(weapon[1])}">${thumb(weaponFile(weapon[3]))}<div><h3>${esc(weapon[1])}</h3><p class="cx-wtype">${weaponType ? `${typeIcon(weaponType)}${esc(weaponType)}` : t("Weapon")}</p></div></a>`
      : weaponType && `<div class="acard wpn wtype-card"><div class="slot">${typeIcon(weaponType)}</div><div><h3>${esc(weaponType)}</h3><p>${t("Weapon type")}</p></div></div>`,
    cub && `<a class="acard wpn" href="${cubHref(cub.name)}">${thumb(cub.art)}<div><h3>${esc(cub.name)}</h3><p>CUB</p></div></a>`,
    // The memory goes last: below the CUB, or below the weapon when the frame has no CUB
    memorySet && `<a class="acard wpn cx-mem" href="${memoryHref(memory.name)}">${thumb(memorySet[2] && memFile(memory.name, "1-4"))}<div><h3>${esc(memory.name)}</h3><p>${t(memory.signature ? "Signature Memory" : "Recommended Memory")}</p></div></a>`
  ].filter(Boolean).join("");
  // The builds sit above the skills and each comes in its own script: drawn as they arrive, one would push the other down
  // (layout shift), so the column waits for both
  const builds = buildsSection(ch);
  loadSkills();
  const beta = BETA_PREVIEW[ch.name]?.groups === "all" ? betaNote(ch) : "";
  const main = buildsState === "loading" || skillsState === "loading" ? `<p class="empty cx-wait">${t("Loading skills...")}</p>`
    : `${builds}<h2 class="grp">${t("Skills")}</h2>${comboSection(ch)}${skillsPanel(ch)}${damageSection(ch)}`;
  // Like a wiki's infobox: wide screens keep the name, the portrait and the details on the right while the skills use the rest
  // of the width. The box comes first in the page, so on narrow screens it opens it
  return`${pageTrail([[t("Constructs"), "/constructs"], [ch.name]])}
    <div class="cx-wrap"><div class="cx-page">${PHYLOTREE.includes(ch.name) ? '<img class="cx-phylo" src="assets/factions/Phylotree.svg" alt="" decoding="async">' : ""}
      <aside class="cx-side"><h1 class="cx-name">${esc(ch.name)}</h1>${artBox(ch)}
        <div class="cx-info"><div class="cx-attrs">${attr("Rank", rank)}${attr("Class", type)}${attr("Element", element)}${attr("Effect", effect)}</div>
        <div class="cx-gear">${gear}</div></div></aside>
      <div class="cx-main">${beta}${main}</div>
    </div></div>${charPicker(ch)}`;
}

/* ---------- builds: the recommended builds of a construct ---------- */
// data/builds-data.js loads on the first construct page, like the damage calculator. The "Recommended Builds" section above the skills
// only shows for frames with an entry in BUILDS. A failed load just leaves it out, and the next page change tries again
let buildsState = "";
addEventListener("pagechange", () => { if (buildsState === "failed") buildsState = ""; });
function loadBuilds() {
  if (buildsState) return;
  buildsState = "loading";
  const script = document.createElement("script");
  script.src = "data/builds-data.js";
  script.onload = () => { buildsState = "ready"; route(); toClass(); };
  script.onerror = () => { script.remove(); buildsState = "failed"; route(); };
  document.head.append(script);
}
const buildsHas = name => buildsState === "ready" && Boolean(BUILDS[name]);
// The build each frame shows, kept while browsing
const buildsPick = new Map();
// "ATK priority": memories placed by the ATK rule alone, not kept in the slots of the frame's main build. Saved in the browser
let buildsAtk = localStorage.getItem("dominik-build-atk") === "1";
// Resonance of the top slot of a memory, with the icon the game gives it; the bottom slot raises the level of a skill
const BUILD_TOP = { ATK: ["ATK +15", "Ressonancia - ALL ATK.png"], "Yellow Orb": ["Yellow Orb Level +1", "Ressonancia - Yellow Orb.png"],
  "Red Orb": ["Red Orb Level +1", "Ressonancia - Red Orb.png"], "Blue Orb": ["Blue Orb Level +1", "Ressonancia - Blue Orb.png"] };
// A skill level shows the icon of the frame's own skill. Either slot takes either kind: the top slot may raise Basic Attack, the bottom
// slot may be a plain ATK +15
const BUILD_BOTTOM = { "Class Skill": "Class", "Signature Move": "Signature", "Core Passive": "Core", "QTE Skill": "QTE", "Basic Attack": "Basic Attack" };
const buildChip = (frame, key) => BUILD_TOP[key]
  ? `<span class="bd-chip"><span class="bd-ico">${pic(`${RES}/${BUILD_TOP[key][1]}`)}</span>${esc(t(BUILD_TOP[key][0]))}</span>`
  : `<span class="bd-chip"><span class="bd-ico">${pic(skillIcon(frame, BUILD_BOTTOM[key]))}</span>${esc(t(key))} ${t("Level +1")}</span>`;
// The six memory slots of a build, as in the game (01-03 above 04-06). What does not fit in six slots comes from Weapon Harmony. Slots 1 and 4
// share an art, as 2 and 5, 3 and 6. BUILD_SLOT_ORDER is the order for any other mix of sets:
// the biggest set in slots 01, 02, 03 and 05, the next in 04 and 06
const BUILD_SLOT_ORDER = [1, 2, 3, 5, 4, 6], BUILD_ART = ["1-4", "2-5", "3-6"];
// A set with a 6-piece effect (Da Vinci) never takes the six slots of an Omniframe: Weapon Harmony gives its last two pieces.
// The set that completes the 4-piece one (2 pieces) always goes in slots 2 and 5, the middle column; the 4 pieces in 1, 3, 4 and 6.
// Three sets of 2 take one column each (1 and 4, 2 and 5, 3 and 6)
function buildPlacement(sets, ref = null) {
  const slots = Array(7).fill(null), legend = [];
  const ordered = [...sets].sort((a, b) => b[1] - a[1]);
  // Three sets of 2: the column of slots 1 and 4 goes to the memory with the most ATK, the one that counts on the lower row. Where a build lists a
  // set for Weapon Harmony (4 + 2 + 2), the order of the build stays
  const atkOf = ([names]) => MEMORY_STATS[[].concat(names)[0]]?.[0] || 0;
  if (ordered.every(set => set[1] === 2)) ordered.sort((a, b) => atkOf(b) - atkOf(a));
  const extra = Math.max(0, ordered.reduce((n, [, pieces]) => n + pieces, 0) - 6);
  const sixSet = extra && ordered[0][1] > 4 && MEMORY_EFFECTS[[].concat(ordered[0][0])[0]]?.length > 2 ? ordered[0] : null;
  let free = 0;
  const placed = ordered.map(set => {
    const [names, pieces] = set, here = Math.min(set === sixSet ? pieces - extra : pieces, 6 - free);
    free += here;
    legend.push({ names: [].concat(names), pieces, harmony: pieces - here });
    return { names: [].concat(names), here };
  });
  const sizes = placed.map(p => p.here).filter(Boolean).join();
  let spots = sizes === "2,2,2" ? [[1, 4], [2, 5], [3, 6]] : null, shared = false;
  // Slots kept from the reference build: a memory that stays in the same slot in every build is not upgraded again. A layout that keeps
  // more of them wins; on a tie the ATK rule decides. With no reference (or "ATK order only" on) the ATK rule decides alone
  const kept = layout => ref ? placed.reduce((n, p, k) => n + (layout[k] || []).filter(slot => (ref.get(p.names[0]) || []).includes(slot)).length, 0) : 0;

  if (sizes === "4,2") {
    // The 4-piece set puts three memories in one row and the fourth in the middle of the other (slot 2 or 5); the set of 2 takes the two slots
    // left in that other row. The memory with the most ATK goes to the lower row, where ATK counts: its set is the one with three
    // there (slots 4, 5, 6 and 2) or, if the set of 2 has more ATK, the set of 2 takes the lower row (4 and 6) and the 4-piece set has 1, 2, 3 and 5.
    // Equal ATK: the build that is not the main one follows the main build where it can, else the 4-piece set goes below
    const [a, b] = placed, atkA = atkOf([a.names]), atkB = atkOf([b.names]), below = [[4, 5, 6, 2], [1, 3]], above = [[1, 2, 3, 5], [4, 6]];
    const byAtk = atkA > atkB ? below : atkA < atkB ? above : kept(above) > kept(below) ? above : below;
    spots = kept(above) > kept(below) ? above : kept(below) > kept(above) ? below : byAtk;
  }
  let fill = 0;
  if (!spots) { spots = placed.map(p => Array.from({ length: p.here }, () => BUILD_SLOT_ORDER[fill++])); }
  // Any slots at all may be chosen if that keeps more memories where the reference has them; the layouts above only break ties
  if (ref && placed.some(p => ref.has(p.names[0]))) {
    const base = spots, score = layout => 100 * kept(layout) + layout.reduce((n, l, k) => n + l.filter(slot => (base[k] || []).includes(slot)).length, 0);
    let best = base, top = score(base);
    const walk = (k, free, layout) => {
      if (k === placed.length) { const v = score(layout); if (v > top) { top = v; best = layout; } return; }
      const choose = (from, need, picked) => {
        if (!need) return walk(k + 1, free.filter(x => !picked.includes(x)), [...layout, picked]);
        for (let i = from; i <= free.length - need; i++) choose(i + 1, need - 1, [...picked, free[i]]);
      };
      choose(0, placed[k].here, []);
    };
    walk(0, [1, 2, 3, 4, 5, 6], []);
    spots = best;
  }
  placed.forEach((p, i) => (spots[i] || []).forEach(slot => { slots[slot] = p.names; }));
  // The note about sharing shows (and the line stays reserved, hidden, in the other builds so the memories never move) when a memory of this build sits where the main build has it
  if (ref) shared = placed.some(p => p.here && (ref.get(p.names[0]) || []).join() === slots.map((s, k) => s === p.names ? k : 0).filter(Boolean).join());
  return { slots: slots.slice(1), legend, shared };
}
// Where each memory sits is decided once for the whole frame, build by build in the order the page shows them (the Energy builds first):
// the first build follows the ATK rule, each next one keeps every memory it shares with the builds before in the slots they gave it,
// so a memory is not upgraded again for each build. With "ATK priority" every build follows the ATK rule alone
const buildPlans = new Map();
function buildPlan(frame, build, atk = buildsAtk) {
  const key = frame + (atk ? "|atk" : "");
  if (!buildPlans.has(key)) {
    const plan = new Map(), seen = new Map(), { builds } = BUILDS[frame];
    for (const sc of buildScopes(frame).scopes) for (const { i } of sc.list) {
      const placement = buildPlacement(builds[i].sets, atk || !seen.size ? null : seen);
      plan.set(builds[i], placement);
      const known = new Set(seen.keys());
      placement.slots.forEach((names, k) => { if (names && !known.has(names[0])) seen.set(names[0], [...(seen.get(names[0]) || []), k + 1]); });
    }
    buildPlans.set(key, plan);
  }
  return buildPlans.get(key).get(build);
}
// Whether "ATK priority" moves any memory of the build: where it doesn't, the button has nothing to offer
const buildAtkMoves = (frame, build) => {
  const slots = atk => buildPlan(frame, build, atk).slots.map(names => names?.[0]).join();
  return slots(false) !== slots(true);
};
function buildGrid({ slots, legend, shared }, moves) {
  const tile = (names, i) => {
    const name = names?.[0], art = name && MEM_INDEX.get(name)?.ext && memFile(name, BUILD_ART[i % 3]);
    return `<${name ? `a href="${memoryHref(name)}"` : "div"} class="bd-tile"${name ? tipAttr(names.join(" / ")) : ""}><i>${i + 1}</i>${art ? pic(art) : ""}</${name ? "a" : "div"}>`;
  };
  // One chip per set, like the game's Set Skill tags ("Cottie | 4"); a set that Weapon Harmony helps to fill is red. Only the first of
  // a set's alternatives is named: the others go in buildAlternatives
  const chip = ({ names, pieces, harmony }) => `<span class="bd-pill${harmony ? " hm" : ""}"${harmony ? tipAttr(t("Weapon Harmony"), t("{n} pieces come from Weapon Harmony", { n: harmony })) : ""}><a href="${memoryHref(names[0])}">${esc(names[0])}</a><b>${pieces}</b></span>`;
  const atk = `<button class="bd-opt bd-atk${buildsAtk ? " on" : ""}${moves ? "" : " off"}" type="button" data-bd-atk aria-pressed="${buildsAtk}"${moves ? "" : ' aria-hidden="true"'}${tipAttr(t("ATK priority"), t("Place the memories by the ATK rule alone. Off: they keep the slots of the main build, so a memory is not upgraded again for each build"))}>${t("ATK priority")}</button>`;
  return `<div class="bd-place"><div class="bd-grid">${slots.map(tile).join("")}</div><p class="bd-legend">${[...legend.filter(l => !l.harmony), ...legend.filter(l => l.harmony)].map(chip).join("")}</p>${atk}<p class="bd-place-note${shared ? "" : " off"}"${shared ? "" : " aria-hidden=\"true\""}>${t("Slots arranged to save upgrade resources.")}</p></div>`;
}
// "Guinevere ×2 can also be Einsteina": the other memories a set may use
const buildAlternatives = sets => sets.filter(([names]) => Array.isArray(names)).map(([names, pieces]) =>
  t("{name} ×{n} can also be {list}", { name: names[0], n: pieces, list: names.slice(1).join(` ${t("or")} `) })).join(" ");
// A team line starts with the Energy or Effect it is about ("Plasma Beam team: ..."). An Effect line belongs to the builds of that Effect, an Energy line
// to the builds with no Effect and to those of its Effects; a line with no such start belongs to every build
const BUILD_FX_ENERGY = { Ignition: "Fire", Glaciation: "Ice", "Plasma Beam": "Lightning", Darkflow: "Dark", "Ultima Slash": "Physical" };
function buildTeamNotes(b, team) {
  return team.filter(line => {
    const about = (line.match(/^(.{1,30}?) teams?:/) || [])[1];
    if (!about) return true;
    if (about === b.fx) return true;
    return Object.values(BUILD_FX_ENERGY).includes(about) && (b.fx ? BUILD_FX_ENERGY[b.fx] === about : true);
  });
}
function buildCard(frame, b, weapon, on, team = [], frameNotes = []) {
  const alts = buildAlternatives(b.sets);
  // The right column: Details is only what belongs to this build (the team lines of the frame show on the builds they are about,
  // buildTeamNotes); Notes is what holds for the character in every build, its weapon resonances included
  const details = [...buildTeamNotes(b, team).map(n => t(n)), ...(b.note ? [t(b.note)] : []), ...(alts ? [alts] : [])];
  const notes = [...frameNotes, ...(weapon?.notes || [])].map(n => t(n));
  const noteList = (title, list) => list.length ? `<h3 class="bd-h">${title}</h3><ul class="bd-notes">${list.map(n => `<li>${esc(n)}</li>`).join("")}</ul>` : "";
  const side = noteList(t("Details"), details) + noteList(t("Notes"), notes);
  const top = b.top.map(key => buildChip(frame, key)).join("<i>/</i>");
  const bottom = b.bottom.map(key => buildChip(frame, key)).join("<i>/</i>");
  return `<article class="bd-build${on ? "" : " bd-off"}"${on ? "" : " aria-hidden=\"true\""}>${buildGrid(buildPlan(frame, b), buildAtkMoves(frame, b))}<div class="bd-info">
    ${top || bottom ? `<dl class="bd-res"><div><dt>${t("Top resonance")}</dt><dd>${top}</dd></div><div><dt>${t("Bottom resonance")}</dt><dd>${bottom}</dd></div></dl>` : ""}
    ${weapon ? buildWeapon(weapon) : ""}</div>${side ? `<aside class="bd-notebox">${side}</aside>` : "<div></div>"}</article>`;
}
function buildWeapon({ min, list }) {
  const row = ([name, , role]) => `<li><a class="slot" href="${resonanceHref(name)}">${pic(WEAPON_RES(name))}</a>
    <div><h4>${esc(name)}${role ? `<span class="bd-tag bd-role">${esc(t(role))}</span>` : ""}</h4></div></li>`;
  return `<div class="bd-wcol"><h3 class="bd-h">${t("Weapon Resonance")}</h3><p class="bd-intro">${t("In order of priority. Minimum recommended amount: {n}", { n: min })}</p>
    <ol class="bd-wr">${list.map(row).join("")}</ol></div>`;
}
// Every build is drawn in the same place and only the open one shows, so the box keeps the height of the tallest and nothing below moves.
// The build buttons of every scope share one place the same way, and wrap into more lines: nothing scrolls sideways.
// Row 1 is the scope: Energy (builds with no Effect), then one button per Effect or Special Effect the frame has builds for.
// Row 2 is the builds of that scope, by the rank they ask for: the signature build (main: true) first, then the ones for any
// rank, then from the lowest rank up (SS and "or lower", SS3, SSS, SSS+), and last the ones for one use only (PPC, Uniframe).
// Ties keep the order of the data
const BUILD_RANKS = ["SS", "SS3", "SSS", "SSS+"];
// What a build button says: the rank the name asks for ("SS3", "SSS0 or higher"), in the color of its icon, and the goal of the build
function buildTitle(n) {
  const m = n.match(/\b(SSS\+|SSS|SS3|SS)0?(?![\w+])( or (higher|lower))?/);
  const goal = n.split(" · ").filter(p => !m || !p.includes(m[0])).join(" · ");
  if (!m) return { goal, rankName: "", mark: "", rank: -1 };
  return { goal, rankName: m[1], mark: m[3] === "higher" ? "≥" : m[3] === "lower" ? "≤" : "", rank: BUILD_RANKS.indexOf(m[1]) };
}
function buildScopes(name) {
  const { builds } = BUILDS[name];
  const info = builds.map((b, i) => ({ i, ...buildTitle(b.n), order: 0 }));
  // "SS3 or lower" is good from SS on
  info.forEach(x => { x.order = builds[x.i].main ? -2 : x.rank >= 0 ? (x.mark === "≤" ? 0 : x.rank) : /^(PPC|Uniframe)/.test(x.goal) ? BUILD_RANKS.length : -1; });
  // One scope per Energy or Effect; the builds of a scope in display order (stable: the data's order breaks ties)
  const scopes = [];
  builds.forEach((b, i) => {
    const fx = b.fx && !ENERGY.includes(b.fx) ? b.fx : "";
    if (!scopes.some(sc => sc.fx === fx)) scopes.push({ fx, list: [] });
    scopes.find(sc => sc.fx === fx).list.push(info[i]);
  });
  scopes.sort((x, y) => !y.fx - !x.fx);
  scopes.forEach(sc => sc.list.sort((x, y) => x.order - y.order || x.i - y.i));
  return { scopes };
}
function buildsPanel(name) {
  const { builds, weapon, notes = [], team = [], updated } = BUILDS[name];
  const element = CONSTRUCTS[name]?.[1], { scopes } = buildScopes(name);
  const signature = builds.findIndex(b => b.main);
  const open = buildsPick.has(name) ? Math.min(buildsPick.get(name), builds.length - 1) : signature >= 0 ? signature : scopes[0].list[0].i;
  const scope = scopes.find(sc => sc.list.some(x => x.i === open));
  const scopeButton = sc => {
    const kind = !sc.fx ? "Energy" : SPECIAL_EFFECT.includes(sc.fx) ? "Special Effect" : "Effect", value = sc.fx || element;
    const icon = value && `<span class="chip-icon">${filterIcon(!sc.fx ? "Element" : "Effect", value)}</span>`;
    return `<button class="bd-opt bd-scope${sc === scope ? " on" : ""}" type="button" data-bd-pick="${sc.list[0].i}">${icon || ""}<span class="bd-sc"><small>${esc(t(kind))}</small><b>${esc(t(value || "General"))}</b></span></button>`;
  };
  const setNames = i => builds[i].sets.map(([names, pieces]) => `${[].concat(names)[0]} ×${pieces}`).join(", ");
  const tabs = sc => sc.list.map(x => {
    const { goal, rankName, mark } = x;
    // A build says its rank: the one in its name, or "All ranks" where a source says so (ranks: "all"). With neither, nothing shows
    const any = !rankName && builds[x.i].ranks === "all" ? t("All ranks") : "";
    const text = goal ? esc(t(goal)) : "";
    const full = [rankName ? mark + rankName : any, goal && t(goal)].filter(Boolean).join(" · ");
    const rank = rankName ? `<span class="bd-rank ${rankName.startsWith("SSS") ? "bd-gold" : "bd-red"}">${mark}${rankName.replace("+", "<i>+</i>")}</span>` : any && `<span class="bd-rank bd-any">${esc(any)}</span>`;
    // Two builds with the same rank, goal and sets (they differ in resonance): the later ones are numbered
    const same = sc.list.filter(y => y.goal === goal && y.rankName === rankName && y.mark === mark && builds[y.i].ranks === builds[x.i].ranks && setNames(y.i) === setNames(x.i)), nth = same.indexOf(x) + 1;
    const arts = builds[x.i].sets.map(([names]) => { const memory = [].concat(names)[0]; return MEM_INDEX.get(memory)?.ext ? pic(memFile(memory, BUILD_ART[0]), 'alt=""') : ""; }).join("");
    return `<button class="bd-opt bd-tab${x.i === open ? " on" : ""}" type="button" data-bd-pick="${x.i}" aria-pressed="${x.i === open}"${tipAttr(full || setNames(x.i), setNames(x.i))}><span class="bd-name">${rank}${text}${nth > 1 ? " " + nth : ""}</span><span class="bd-arts">${arts}</span></button>`;
  }).join("");
  const showScopes = scopes.length > 1;
  // A frame with a single build keeps its button when there is a rank to show on it
  const showTabs = scopes.some(sc => sc.list.length > 1 || sc.list.some(x => x.rankName || builds[x.i].ranks === "all"));
  return `<h2 class="grp">${t("Recommended Builds")}</h2>
    ${showScopes || showTabs ? `<div class="bd-bar">${showScopes ? `<div class="bd-scopes">${scopes.map(scopeButton).join("")}</div>` : ""}${showTabs ? `<div class="bd-tabsets">${scopes.map(sc => `<div class="bd-tabs${sc === scope ? "" : " bd-off"}">${tabs(sc)}</div>`).join("")}</div>` : ""}</div>` : ""}
    <div class="bd-stack">${builds.map((b, i) => buildCard(name, b, weapon, i === open, team, notes)).join("")}</div>
    ${updated ? `<p class="bd-updated">${t("Last updated in {patch}", { patch: esc(updated) })}</p>` : ""}`;
}
function buildsSection(ch) {
  loadBuilds();
  return `<div id="cxBuilds" class="cx-builds" data-bd-char="${esc(ch.name)}">${buildsHas(ch.name) ? buildsPanel(ch.name) : ""}</div>`;
}
function buildsFill() {
  const box = $("#cxBuilds");
  if (box) box.innerHTML = buildsHas(box.dataset.bdChar) ? buildsPanel(box.dataset.bdChar) : "";
}
$("#main").addEventListener("click", e => {
  const atk = e.target.closest("[data-bd-atk]");
  if (atk?.closest("#cxBuilds")) {
    buildsAtk = !buildsAtk;
    try { localStorage.setItem("dominik-build-atk", buildsAtk ? "1" : "0"); } catch { /* storage blocked: the choice lasts until the page closes */ }
    buildsFill();
    return;
  }
  const button = e.target.closest("[data-bd-pick]"), box = button?.closest("#cxBuilds");
  if (!box) return;
  buildsPick.set(box.dataset.bdChar, +button.dataset.bdPick);
  buildsFill();
});

/* ---------- damage: the calculator on a construct page ---------- */
// The engine (damage-formulas.js) and its data (damage-data.js) load on the first construct page. Only the frames in
// DAMAGE_KITS get the section; the others keep an empty placeholder
// A failed load shows an error, and the next construct page tries again (only the scripts that didn't load)
// Still being built: tools/deploy.mjs publishes this switched off and leaves damage-formulas.js and damage-data.js out,
// so the published construct pages have no DMG Calculator tab. The local site keeps it on
const DAMAGE_ENABLED = true;
let damageState = "";
const damageLoaded = new Set();
function loadDamage() {
  if (!DAMAGE_ENABLED || (damageState && damageState !== "failed")) return;
  damageState = "loading";
  const add = (src, next) => {
    if (damageLoaded.has(src)) return next();
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => { damageLoaded.add(src); next(); };
    script.onerror = () => { script.remove(); damageState = "failed"; dmgFill(); };
    document.head.append(script);
  };
  add("data/damage-formulas.js", () => add("data/damage-data.js", () => { damageState = "ready"; dmgFill(); }));
}
const DMG_LEVELS = [["red", "Red Orb"], ["yellow", "Yellow Orb"], ["blue", "Blue Orb"], ["basic", "Basic Attack"], ["core", "Core Passive"],
  ["signature", "Signature"], ["qte", "QTE"], ["class", "Class"]];
// The result list, one box per skill: its level, its conditions and its hits. "fixed" holds the hits no skill level moves
const DMG_SKILLS = [...DMG_LEVELS.filter(([key]) => key !== "class"), ["fixed", "Other hits"]];
const DMG_CRIT = [["average", "Average"], ["crit", "Always CRIT"], ["normal", "Never CRIT"]];
// Every skill starts at level 18; resonances and Harmony levels are the player's to add
const DMG_BASE_LEVEL = 18;
// Every frame starts at SS0, whatever rank its reference build has
const DMG_START_RANK = "SS";
// Choices per frame, kept while browsing
const dmgChoices = new Map();
// ATK and CRIT of the kit's reference build. A frame without FRAME_STATS has none: the player types the in-game ATK
// A stat the player typed (s.typed) is kept
function dmgStats(name, s) {
  if (!FRAME_STATS[name]) return {};
  const { atk, crit } = buildStats(FRAME_STATS[name], DAMAGE_KITS[name].build, s, WEAPON_STATS, MEMORY_STATS);
  const stats = { atk: Math.round(atk), critStat: Math.round(crit) };
  for (const key of Object.keys(s.typed ?? {})) if (s.typed[key]) delete stats[key];
  return stats;
}
// Physical frames crit and take DEF; elemental and Effect hits never do
const dmgCrits = name => (DAMAGE_KITS[name].element ?? "Physical") === "Physical";
// Rank and Phase the way players write them: "SS", "SS3", "SSS+"
const dmgRankValue = (rank, phase) => rank === "SSS+" || !phase ? rank : `${rank}${phase}`;
function dmgChoicesOf(name) {
  if (!dmgChoices.has(name)) {
    const kit = DAMAGE_KITS[name];
    // Rank bonuses have no switch: they follow the rank, so they are always in the set
    const s = { rank: DMG_START_RANK, phase: 0, mode: "energy", crit: "average", target: "gardener", more: false, atk: 0, critStat: 0, typed: {},
      levels: Object.fromEntries(DMG_LEVELS.map(([key]) => [key, DMG_BASE_LEVEL])),
      on: new Set(kit.options.filter(o => o.on || o.group === "rank").map(o => o.id)) };
    dmgChoices.set(name, Object.assign(s, dmgStats(name, s)));
  }
  return dmgChoices.get(name);
}
const dmgNumber = n => Math.round(n).toLocaleString("en-US");
// The calculator is a tab beside the skill tabs (Basic, Special...): a red "DMG Calculator" button that shows the panel
// in place of the skill cards. The button only appears once the data says the frame has a kit
const DMG_TAB = "DMG";
const dmgHasKit = name => damageState === "ready" && Boolean(DAMAGE_KITS[name]);
const dmgTabButton = () => `<button class="tool dmg-tab${skillTab === DMG_TAB ? " on" : ""}" type="button" data-sk-tab="${DMG_TAB}">${t("DMG Calculator")}</button>`;
function damageSection(ch) {
  if (damageState !== "ready") loadDamage();
  return `<div id="cxDamage" data-dmg-char="${esc(ch.name)}"${skillTab === DMG_TAB && dmgHasKit(ch.name) ? "" : " hidden"}>${dmgHasKit(ch.name) ? dmgPanel(ch.name) : ""}</div>`;
}
function dmgFill() {
  const box = $("#cxDamage");
  if (!box) return;
  const name = box.dataset.dmgChar;
  if (damageState === "failed") box.innerHTML = skillTab === DMG_TAB ? `<p class="empty">${t("Could not load the damage calculator. Reload the page to try again.")}</p>` : "";
  else box.innerHTML = dmgHasKit(name) ? dmgPanel(name) : "";
  // The skill tabs were drawn before the data arrived: add the button now, or leave a tab this frame doesn't have
  const tabs = $(".cx-tabs");
  if (tabs && dmgHasKit(name) && !$("[data-sk-tab=DMG]", tabs)) tabs.insertAdjacentHTML("beforeend", dmgTabButton());
  if (skillTab === DMG_TAB && damageState !== "failed" && !dmgHasKit(name)) $(".cx-tabs [data-sk-tab]")?.click();
}
// Two columns on a wide screen: the settings stay beside the results while the list scrolls
function dmgPanel(name) {
  const kit = DAMAGE_KITS[name], s = dmgChoicesOf(name), [, element] = CONSTRUCTS[name];
  const ranks = RANKS.slice(RANKS.indexOf(FRAME_STATS[name]?.start ?? CONSTRUCTS[name][3]));
  const crits = dmgCrits(name), hasStats = Boolean(FRAME_STATS[name]);
  const options = (list, value) => list.map(([v, label]) => `<option value="${esc(v)}"${String(v) === String(value) ? " selected" : ""}>${esc(label)}</option>`).join("");
  const field = (label, control, wide = false) => `<label class="dmg-field${wide ? " wide" : ""}"><span>${label}</span>${control}</label>`;
  const { build } = kit;
  const memories = Object.entries(build.memories.reduce((n, m) => ({ ...n, [m]: (n[m] ?? 0) + 1 }), {})).map(([m, n]) => `${n} ${m}`).join(" + ");
  return `<section class="dmg">
      <p class="dmg-note">${strong(t(crits ? "An estimate from the game's skill values. Set **ATK** and **CRIT** to the numbers your construct shows in the game." : "An estimate from the game's skill values. Set **ATK** to the number your construct shows in the game."))}${kit.verified ? "" : ` ${t("This construct's numbers were not checked in game yet.")}`}</p>
      <div class="dmg-layout">
        <div class="dmg-set">
          <div class="dmg-seg dmg-mode" role="group" aria-label="${t("Damage type")}">
            <button type="button" class="tool${s.mode === "energy" ? " on" : ""}" data-dmg-mode="energy">${esc(element)}</button>
            <button type="button" class="tool${s.mode === "effect" ? " on" : ""}" data-dmg-mode="effect">${esc(`${kit.effect} (${t(kit.effectLabel)})`)}</button>
          </div>
          <div class="dmg-grid">
            ${field(t("Rank"), `<select data-dmg="rank">${options(ranks.map(r => [r, r]), s.rank)}</select>`)}
            ${field(t("Phase"), `<select data-dmg="phase"${s.rank === "SSS+" ? " disabled" : ""}>${options(Array.from({ length: 11 }, (_, i) => [i, i]), s.phase)}</select>`)}
            ${field("ATK", `<input type="number" min="0" step="1" inputmode="numeric" data-dmg="atk" value="${s.atk || ""}" placeholder="${t("In-game ATK")}">`)}
            ${crits ? field("CRIT", `<input type="number" min="0" step="1" inputmode="numeric" data-dmg="critStat" value="${s.critStat}">`) : ""}
            ${crits ? field(t("CRIT hits"), `<select data-dmg="crit">${options(DMG_CRIT.map(([v, l]) => [v, t(l)]), s.crit)}</select>`) : ""}
            ${field(t("Target"), `<select data-dmg="target">${options(ENEMY_PRESETS.map(p => [p.id, p.label]), s.target)}</select>`, true)}
          </div>
          ${dmgRanks(name)}
          ${dmgTuning(name)}
          <p class="dmg-ref">${hasStats
            ? `${t(crits ? "ATK and CRIT start from this build: {weapon}, {memories}, every memory with 2 hypertunes and {resonances}." : "ATK starts from this build: {weapon}, {memories}, every memory with 2 hypertunes and {resonances}.", { weapon: build.weapon, memories, resonances: t(build.resonanceText) })}`
            : t("The site doesn't have this construct's in-game stats yet: type the ATK it shows in the game. The buffs assume this build: {weapon}, {memories}.", { weapon: build.weapon, memories })}${crits ? "" : ` ${t("{element} DMG never crits and ignores DEF.", { element })}`}</p>
          <div class="dmg-tune-foot"><button type="button" class="tool" data-dmg-reset>${t("Reset to this build")}</button></div>
        </div>
        <div class="dmg-out">
          <div class="dmg-head">
            <div class="dmg-stats" id="dmgSummary">${dmgSummary(name)}</div>
            <div class="dmg-seg dmg-sort" role="group" aria-label="${t("Order")}">
              <button type="button" class="tool${s.sort !== "damage" ? " on" : ""}" data-dmg-sort="kit">${t("Kit order")}</button>
              <button type="button" class="tool${s.sort === "damage" ? " on" : ""}" data-dmg-sort="damage">${t("Highest first")}</button>
            </div>
          </div>
          <p class="empty" id="dmgEmpty"${s.atk ? " hidden" : ""}>${strong(t("**Type the ATK** your construct shows in the game to see the damage."))}</p>
          <div class="dmg-skills" id="dmgRows">${dmgSkills(name)}</div>
          <div id="dmgNotes">${dmgResults(name).notes}</div>
        </div>
      </div>
    </section>`;
}
const dmgOptOn = (s, o) => (o.group === "rank" || s.on.has(o.id)) && rankReached(s.rank, s.phase, o.rank);
// A skill's level, as a stepper
function dmgStepper(name, key, label) {
  const s = dmgChoicesOf(name), changed = s.levels[key] !== DMG_BASE_LEVEL;
  const skill = t(DMG_LEVELS.find(([k]) => k === key)[1]);
  return `<div class="dmg-lv${changed ? " changed" : ""}" data-dmg-lv="${key}"><span class="dmg-lv-name">${esc(label)}</span>
    <div class="dmg-step"><button type="button" class="tool" data-dmg-step="${key}" data-d="-1" aria-label="${esc(t("{name} level down", { name: skill }))}">−</button>
      <input type="number" min="1" max="35" step="1" inputmode="numeric" data-dmg-level="${key}" value="${s.levels[key]}" aria-label="${esc(t("{name} level", { name: skill }))}">
      <button type="button" class="tool" data-dmg-step="${key}" data-d="1" aria-label="${esc(t("{name} level up", { name: skill }))}">+</button></div></div>`;
}
// A buff's switch. A label "Name: what it does" shows the name in bold and the rest below it
function dmgToggle(s, o) {
  const open = rankReached(s.rank, s.phase, o.rank), on = dmgOptOn(s, o);
  const cut = o.label.indexOf(": ");
  const title = cut > 0 ? o.label.slice(0, cut) : o.label, detail = cut > 0 ? o.label.slice(cut + 2) : "";
  const badge = o.rank ? `<span class="dmg-badge${open ? "" : " locked"}">${open ? "" : `<span aria-hidden="true">🔒</span> `}${esc(o.rank)}</span>` : "";
  return `<label class="dmg-tog${on ? " on" : ""}${open ? "" : " locked"}"${open ? "" : ` title="${esc(t("Needs rank {rank}", { rank: o.rank }))}"`}>
    <input type="checkbox" role="switch" data-dmg-opt="${o.id}"${on ? " checked" : ""}${open ? "" : " disabled"}><span class="dmg-sw" aria-hidden="true"></span>
    <span class="dmg-tog-text"><b>${esc(title)}</b>${detail ? `<small>${esc(detail)}</small>` : ""}</span>${badge}</label>`;
}
// The levels of the three rank skills, from the game text (skills-data.js): "Lv. 1: [b]Unlocked at S5 Rank[/b]" starts
// each one. Empty while skills-data.js hasn't loaded
function dmgRankLevels(name) {
  if (typeof CHARACTER_SKILLS === "undefined" || !CHARACTER_SKILLS[name]) return [];
  const head = /Lv\.?\s*(\d+)\s*[:—–-]\s*\[b\]Unlocked at (\S+) Rank\[\/b\]\s*/g;
  return CHARACTER_SKILLS[name].filter(([type]) => /Rank/.test(type)).flatMap(([, skill, text]) => {
    const heads = [...text.matchAll(head)];
    return heads.map((m, i) => ({ skill, level: m[1], rank: m[2], text: text.slice(m.index + m[0].length, heads[i + 1]?.index ?? text.length).trim() }));
  });
}
// What the chosen rank unlocks, right under the Rank field: every level of the rank skills, lit once reached and
// locked above it, each one closed until clicked (s.rankOpen keeps which are open). "DMG" marks a level whose damage
// bonuses the kit counts. Rank bonuses have no switch: the rank decides them. Without the game text, the kit's own
// rank bonuses stand in
function dmgRanks(name) {
  const kit = DAMAGE_KITS[name], s = dmgChoicesOf(name);
  const reached = rank => rankReached(s.rank, s.phase, rank);
  const badge = rank => `<span class="dmg-badge${reached(rank) ? "" : " locked"}">${reached(rank) ? "" : `<span aria-hidden="true">🔒</span> `}${esc(rank)}</span>`;
  // A rank also counts when one buff of any option waits for it (Vera's Absolute Pyre carries her SS to SSS3 bonuses)
  const counted = rank => kit.options.some(o => (o.group === "rank" && o.rank === rank) || o.buffs.some(b => b.rank === rank))
    || kit.moves.some(m => m.rank === rank);
  const levels = dmgRankLevels(name);
  const items = levels.length
    ? levels.map(l => `<li class="${reached(l.rank) ? "on" : "locked"}"><details data-dmg-rank-lv="${esc(`${l.skill} ${l.level}`)}"${s.rankOpen?.has(`${l.skill} ${l.level}`) ? " open" : ""}><summary>${badge(l.rank)}
        <b>${esc(l.skill)} <small>Lv. ${l.level}</small></b>${counted(l.rank) ? `<span class="dmg-in" title="${esc(t("The calculator counts this level's damage bonuses"))}">DMG</span>` : ""}</summary>
        <div class="cx-sk-body dmg-rank-text">${skillBody(l.text, false, undefined, { frame: name, type: null, name: l.skill })}</div></details></li>`)
    : kit.options.filter(o => o.group === "rank").map(o => `<li class="${reached(o.rank) ? "on" : "locked"}"><div class="dmg-rank-plain">${badge(o.rank)}<span>${esc(o.label.slice(o.label.indexOf(": ") + 2))}</span></div></li>`);
  if (!items.length) return "";
  const ranks = levels.length ? levels.map(l => l.rank) : kit.options.filter(o => o.group === "rank").map(o => o.rank);
  return `<section class="dmg-box dmg-rank-box" id="dmgRanks"><h4>${t("Rank effects at {rank}", { rank: dmgRankValue(s.rank, s.phase) })}<small>${ranks.filter(reached).length}/${ranks.length}</small></h4>
    <ul class="dmg-ranks">${items.join("")}</ul></section>`;
}
// Buffs that don't belong to one skill: class (with the class level), weapon, memories and team
const DMG_GROUPS = [["class", "Class"], ["weapon", "Weapon"], ["memories", "Memories"], ["cub", "CUB"], ["team", "Team"]];
const dmgShared = o => DMG_GROUPS.some(([id]) => id === o.group);
function dmgTuning(name) {
  const kit = DAMAGE_KITS[name], s = dmgChoicesOf(name);
  const groups = DMG_GROUPS.map(([id, label]) => {
    const list = kit.options.filter(o => o.group === id);
    if (!list.length) return "";
    const count = list.filter(o => dmgOptOn(s, o)).length;
    return `<section class="dmg-box" data-dmg-group="${id}"><h4>${esc(t(label))}<small data-dmg-count>${count}/${list.length}</small></h4>
      ${id === "class" ? dmgStepper(name, "class", t("Class level")) : ""}
      <div class="dmg-togs">${list.map(o => dmgToggle(s, o)).join("")}</div></section>`;
  }).join("");
  const total = kit.options.filter(o => dmgShared(o) && dmgOptOn(s, o)).length;
  return `<details class="dmg-more" id="dmgTuning"${s.more ? " open" : ""}>
    <summary><span>${t(kit.options.some(o => o.group === "cub") ? "Class, weapon, memories, CUB and team" : "Class, weapon, memories and team")}</span><small id="dmgOnCount">${t("{n} buffs on", { n: total })}</small></summary>
    <div class="dmg-tune">${groups}</div></details>`;
}
// The skill box a skill condition sits in: "at" in the kit, or the first move its buffs name
function dmgOptAt(kit, o) {
  if (o.at) return o.at;
  const names = o.buffs.flatMap(b => [b.skill ?? []].flat());
  return kit.moves.find(m => names.includes(m.name))?.level ?? "fixed";
}
// After a switch or a level changes: the counters and the highlights, without redrawing (keeps the focus)
function dmgTuningMarks(name) {
  const kit = DAMAGE_KITS[name], s = dmgChoicesOf(name);
  document.querySelectorAll("#cxDamage [data-dmg-opt]").forEach(input => input.closest(".dmg-tog").classList.toggle("on", input.checked));
  document.querySelectorAll("#cxDamage [data-dmg-group]").forEach(box => {
    const list = kit.options.filter(o => o.group === box.dataset.dmgGroup);
    $("[data-dmg-count]", box).textContent = `${list.filter(o => dmgOptOn(s, o)).length}/${list.length}`;
  });
  $("#dmgOnCount").textContent = t("{n} buffs on", { n: kit.options.filter(o => dmgShared(o) && dmgOptOn(s, o)).length });
  document.querySelectorAll("#cxDamage [data-dmg-lv]").forEach(box => box.classList.toggle("changed", s.levels[box.dataset.dmgLv] !== DMG_BASE_LEVEL));
}
// The skill type whose icon a move shows (skills/<type>.png in the character's folder); Effect hits show the Effect icon
const DMG_ICON = { red: "Red Orb", yellow: "Yellow Orb", blue: "Blue Orb", basic: "Basic Attack", core: "Core", signature: "Signature", qte: "QTE" };
const dmgPercent = value => `${(value * 100).toFixed(2).replace(/\.?0+$/, "")}%`;
// The hits of each skill box as HTML, the box order and the assumptions behind the numbers.
// Without ATK the boxes stay (levels and conditions can still change) but list no hits
function dmgResults(name) {
  const kit = DAMAGE_KITS[name], s = dmgChoicesOf(name);
  const preset = ENEMY_PRESETS.find(p => p.id === s.target) ?? ENEMY_PRESETS[0];
  const rows = kitDamage(kit, { ...s, atk: s.atk || 1, target: presetTarget(preset) });
  const top = Math.max(...rows.map(r => r.damage), 1);
  const notes = [...new Set(rows.flatMap(r => r.assumed))];
  const icon = (move, r) => {
    const type = move.icon ?? DMG_ICON[move.level];
    if (type) return thumb(skillIcon(name, type, ""));
    return `<div class="slot dmg-fx-icon">${r.kind === "energy" ? "" : filterIcon("Effect", kit.effect)}</div>`;
  };
  const factor = ([label, value]) => `<li><span>${esc(t(label))}</span><b>${label === "ATK" ? dmgNumber(value) : label === "Skill multiplier" ? dmgPercent(value) : `× ${value.toFixed(3)}`}</b></li>`;
  const row = (r, move, withIcon) => {
    const share = r.damage / top;
    return `<details class="dmg-row${r.kind === "energy" ? "" : " fx-hit"}" style="--w:${(share * 100).toFixed(1)}%"><summary>
      ${withIcon ? icon(move, r) : ""}
      <span class="dmg-name">${esc(r.name)}<small>${dmgPercent(r.scale)} ${esc(r.kind === "energy" ? r.element : kit.effect)}</small></span>
      <b class="dmg-val">${dmgNumber(r.damage)}</b>
      <span class="dmg-bar" role="img" aria-label="${esc(t("{n}% of the highest", { n: Math.round(share * 100) }))}" title="${esc(t("{n}% of the highest", { n: Math.round(share * 100) }))}"></span></summary>
      <ul class="dmg-factors">${r.factors.map(factor).join("")}<li class="dmg-total"><span>${t("Damage")}</span><b>${dmgNumber(r.damage)}</b></li></ul></details>`;
  };
  const groups = Object.fromEntries(DMG_SKILLS.map(([key]) => [key, []]));
  for (const r of rows) {
    const move = kit.moves.find(m => m.name === r.name);
    (groups[move.level] ?? groups.fixed).push({ r, move });
  }
  const html = {}, best = {}, count = {};
  for (const [key, list] of Object.entries(groups)) {
    if (s.sort === "damage") list.sort((a, b) => b.r.damage - a.r.damage);
    html[key] = s.atk ? list.map(({ r, move }) => row(r, move, key === "fixed")).join("") : "";
    best[key] = Math.max(0, ...list.map(({ r }) => r.damage));
    count[key] = list.length;
  }
  // "Highest first" puts the box with the strongest hit on top, and sorts the hits inside each box
  const order = Object.fromEntries((s.sort === "damage" ? [...DMG_SKILLS].sort((a, b) => best[b[0]] - best[a[0]]) : DMG_SKILLS).map(([key], i) => [key, i]));
  return { html, count, order, notes: s.atk && notes.length ? `<ul class="dmg-assumed">${notes.map(n => `<li>${esc(n)}</li>`).join("")}</ul>` : "" };
}
// One box per skill: icon, name and level, its hits, then the conditions of that skill below them. A box with no hit in the
// chosen mode hides
function dmgSkills(name) {
  const kit = DAMAGE_KITS[name], s = dmgChoicesOf(name), res = dmgResults(name);
  return DMG_SKILLS.map(([key, label]) => {
    const conds = kit.options.filter(o => o.group === "skills" && dmgOptAt(kit, o) === key);
    const head = key === "fixed" ? `<b>${esc(t(label))}</b>`
      : `${thumb(skillIcon(name, DMG_ICON[key], ""))}<b>${esc(t(label))}</b>${dmgStepper(name, key, "Lv")}`;
    return `<section class="dmg-sk${key === "fixed" ? " fixed" : ""}" data-dmg-sk="${key}" style="order:${res.order[key]}"${res.count[key] ? "" : " hidden"}>
      <div class="dmg-sk-head">${head}</div>
      <div class="dmg-rows${key === "fixed" ? " with-icon" : ""}" data-dmg-rows="${key}">${res.html[key]}</div>
      ${conds.length ? `<div class="dmg-togs">${conds.map(o => dmgToggle(s, o)).join("")}</div>` : ""}</section>`;
  }).join("");
}
// ATK, CRIT Rate and target in use, above the results
function dmgSummary(name) {
  const s = dmgChoicesOf(name), preset = ENEMY_PRESETS.find(p => p.id === s.target) ?? ENEMY_PRESETS[0];
  const kit = DAMAGE_KITS[name];
  const rate = Math.min(100, s.critStat * CRIT_PER_STAT * 100);
  // The tiles follow the hits listed: a mode can show hits of another kind or element (energy-only moves in Effect
  // mode, "always" Effect hits in Energy mode). Only Physical Energy hits crit and take DEF; one Resistance per element
  const rows = kitDamage(kit, { ...s, atk: s.atk || 1, target: presetTarget(preset) });
  const physical = rows.some(r => r.kind === "energy" && r.element === "Physical");
  const elements = [...new Set(rows.map(r => r.element))];
  if (!elements.length) elements.push(s.mode === "energy" ? kit.element ?? "Physical" : kit.effectElement);
  const tile = (label, value) => `<div class="dmg-stat"><small>${label}</small><b>${value}</b></div>`;
  const pct = n => `${(n * 100).toFixed(1)}%`;
  return tile("ATK", s.atk ? dmgNumber(s.atk) : "—") + tile(t("CRIT Rate"), physical ? pct(rate / 100) : t("No CRIT"))
    + tile(t("Target DEF"), physical ? pct(preset.def) : t("Ignored"))
    + elements.map(el => tile(t("{name} Resistance", { name: el }),
      pct(el === "Physical" ? preset.physRes : preset.res?.[el] ?? preset.elemRes))).join("");
}
// Rank changes the stats and the locks, so it redraws the whole panel; the other fields only refresh the results,
// box by box, so a level being typed keeps the focus
function dmgRefresh(name) {
  const s = dmgChoicesOf(name), res = dmgResults(name);
  document.querySelectorAll("#cxDamage [data-dmg-sk]").forEach(box => {
    const key = box.dataset.dmgSk;
    $("[data-dmg-rows]", box).innerHTML = res.html[key];
    box.hidden = !res.count[key];
    box.style.order = res.order[key];
  });
  $("#dmgNotes").innerHTML = res.notes;
  $("#dmgEmpty").hidden = Boolean(s.atk);
  $("#dmgSummary").innerHTML = dmgSummary(name);
}
$("#main").addEventListener("click", e => {
  const button = e.target.closest("[data-dmg-mode],[data-dmg-sort]");
  const box = button && $("#cxDamage");
  if (!box) return;
  const name = box.dataset.dmgChar, s = dmgChoicesOf(name), key = button.dataset.dmgMode ? "dmgMode" : "dmgSort";
  if (key === "dmgMode") s.mode = button.dataset.dmgMode;
  else s.sort = button.dataset.dmgSort;
  document.querySelectorAll(`[data-${key === "dmgMode" ? "dmg-mode" : "dmg-sort"}]`).forEach(b => b.classList.toggle("on", b === button));
  dmgRefresh(name);
});
// Level steppers and the reset button
$("#main").addEventListener("click", e => {
  const step = e.target.closest("[data-dmg-step]"), reset = e.target.closest("[data-dmg-reset]");
  const box = (step || reset) && $("#cxDamage");
  if (!box) return;
  const name = box.dataset.dmgChar;
  if (reset) {
    // Without FRAME_STATS the ATK and CRIT can only come from the player, so they stay
    const { mode, sort, more, atk, critStat, typed } = dmgChoicesOf(name);
    dmgChoices.delete(name);
    Object.assign(dmgChoicesOf(name), { mode, sort, more }, FRAME_STATS[name] ? {} : { atk, critStat, typed });
    box.innerHTML = dmgPanel(name);
    return;
  }
  const s = dmgChoicesOf(name), key = step.dataset.dmgStep;
  s.levels[key] = Math.min(35, Math.max(1, s.levels[key] + Number(step.dataset.d)));
  $(`[data-dmg-level="${key}"]`, box).value = s.levels[key];
  dmgTuningMarks(name);
  dmgRefresh(name);
});
$("#main").addEventListener("toggle", e => {
  if (e.target.matches?.(".dmg-more")) dmgChoicesOf($("#cxDamage").dataset.dmgChar).more = e.target.open;
  const level = e.target.dataset?.dmgRankLv;
  if (level) {
    const s = dmgChoicesOf($("#cxDamage").dataset.dmgChar);
    s.rankOpen ??= new Set();
    s.rankOpen[e.target.open ? "add" : "delete"](level);
  }
}, true);
function dmgInput(e) {
  const el = e.target, box = el.closest("#cxDamage");
  if (!box || !el.matches("[data-dmg],[data-dmg-level],[data-dmg-opt]")) return;
  const name = box.dataset.dmgChar, s = dmgChoicesOf(name);
  if (el.dataset.dmgOpt) {
    s.on[el.checked ? "add" : "delete"](el.dataset.dmgOpt);
    const others = el.checked ? [DAMAGE_KITS[name].options.find(o => o.id === el.dataset.dmgOpt)?.excludes ?? []].flat() : [];
    for (const other of others) {
      s.on.delete(other);
      const input = $(`[data-dmg-opt="${other}"]`, box);
      if (input) input.checked = false;
    }
  }
  else if (el.dataset.dmgLevel) {
    const level = Math.round(Number(el.value));
    if (el.value === "" || !Number.isFinite(level)) return;
    s.levels[el.dataset.dmgLevel] = Math.min(35, Math.max(1, level));
  }
  else {
    const key = el.dataset.dmg;
    s[key] = ["atk", "critStat", "phase"].includes(key) ? Math.max(0, +el.value || 0) : el.value;
    // A rank counts all the Phases of the ranks below it (phaseBonus in damage-formulas.js)
    if (key === "rank" || key === "phase") {
      if (s.rank === "SSS+") s.phase = 0;
      Object.assign(s, dmgStats(name, s));
      box.innerHTML = dmgPanel(name);
      $(`[data-dmg="${key}"]`, box).focus();
      return;
    }
    if (key === "atk" || key === "critStat") s.typed[key] = el.value !== "";
  }
  if (el.dataset.dmgOpt || el.dataset.dmgLevel) dmgTuningMarks(name);
  dmgRefresh(name);
}
$("#main").addEventListener("input", e => { if (e.target.matches("input[type=number]")) dmgInput(e); });
$("#main").addEventListener("change", e => {
  if (!e.target.matches("input[type=number]")) return dmgInput(e);
  const box = e.target.closest("#cxDamage"), key = e.target.dataset.dmgLevel;
  if (box && key) e.target.value = dmgChoicesOf(box.dataset.dmgChar).levels[key];
});

/* ---------- export a build as an image ---------- */
// Drawn on a canvas from the same art as the card, so it needs no library and passes the CSP in _headers.
// The long description stays out: the image is the build itself, to post in a chat
const EXPORT_W = 460, EXPORT_H = 552, EXPORT_PAD = 36, EXPORT_HEAD = 76, EXPORT_FOOT = 34, EXPORT_SCALE = 1.5;
// Fill and edge of each bar, from its ends to its center
const BAR_COLORS = { blue: ["#08367a", "#19c4ff", "#1368ff", "#45e6ff"], red: ["#7d0e0e", "#ff5a5a", "#ff2020", "#ffb0a8"], gold: ["#7a4a08", "#ffc400", "#ff9d00", "#fff06a"] };
const TAG_COLORS = { captain: ["#0d7433", "#24dc64", "#dcffe7"], starter: ["#3a3a3f", "#b4b4b9", "#fff"] };
const exportFont = (size, weight = 700) => `${weight} ${size}px Quantico, sans-serif`;
const loadImage = src => new Promise(done => {
  const img = new Image();
  img.onload = () => done(img);
  img.onerror = () => {
    if (img.src.endsWith(encodeURI(src))) return done(null);
    img.src = src;
  };
  img.src = web(src);
});
const cardArt = c => [c.symbol, c.portrait, rankArt(c), c.weapon, c.resonance, c.core, c.construct, c.wh && memFile(c.wh, "WH", "png"),
  ...(c.memories || []), ...(c.matrix || []), ...cardSkills(c)].filter(src => src?.startsWith("assets/"));
function drawArt(g, img, x, y, w, h, { fit = "cover", zoom = 1, ox = 50, oy = 50 } = {}) {
  if (!img) return;
  const r = (fit === "cover" ? Math.max : Math.min)(w / img.width, h / img.height), dw = img.width * r, dh = img.height * r;
  const px = x + w * ox / 100, py = y + h * oy / 100;
  g.save();
  g.beginPath();
  g.rect(x, y, w, h);
  g.clip();
  g.translate(px, py);
  g.scale(zoom, zoom);
  g.translate(-px, -py);
  g.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  g.restore();
}
function drawSlot(g, x, y, w, h) {
  g.fillStyle = "#0000004b";
  g.fillRect(x, y, w, h);
  g.strokeStyle = "#ffffff30";
  g.strokeRect(x + .5, y + .5, w - 1, h - 1);
}
function drawText(g, text, x, y, font, color = "#ececee", align = "center") {
  g.font = font;
  g.fillStyle = color;
  g.textAlign = align;
  g.fillText(text, x, y);
}
// A shape with an inner edge: the stroke is twice as wide and the clip keeps only its inner half
function drawFramed(g, points, fill, edge) {
  g.beginPath();
  points.forEach(([px, py], i) => i ? g.lineTo(px, py) : g.moveTo(px, py));
  g.closePath();
  g.fillStyle = fill;
  g.fill();
  g.save();
  g.clip();
  g.strokeStyle = edge;
  g.lineWidth = 4;
  g.stroke();
  g.restore();
}
function drawCard(g, c, art, cardColor, x, y, flare) {
  const w = EXPORT_W, h = EXPORT_H, inner = w - 32, left = x + 16;
  g.fillStyle = cardColor;
  g.fillRect(x, y, w, h);
  if (!flare || c.bar !== "red") {
    g.strokeStyle = "#ffffff14";
    g.strokeRect(x + .5, y + .5, w - 1, h - 1);
  }
  const [dark, bright, edgeDark, edgeBright] = BAR_COLORS[c.bar];
  const gradient = (ends, center) => {
    const bar = g.createLinearGradient(x, 0, x + w, 0);
    bar.addColorStop(0, ends); bar.addColorStop(.5, center); bar.addColorStop(1, ends);
    return bar;
  };
  // Like the page, only the outer ends of a team's bars flare out
  const outL = flare && c.bar === "blue" ? 10 : 0, outR = flare && c.bar === "gold" ? 10 : 0;
  [[y - 10, y], [y + h + 10, y + h]].forEach(([outer, inner]) =>
    drawFramed(g, [[x - outL, outer], [x + w + outR, outer], [x + w, inner], [x, inner]], gradient(dark, bright), gradient(edgeDark, edgeBright)));
  drawText(g, c.name, x + w / 2, y + 38, exportFont(22));
  // Class, portrait and rank
  const top = y + 54, size = 130, px = x + (w - size) / 2;
  drawArt(g, art.get(c.symbol), x + 40, top + 20, 90, 90, { fit: "contain" });
  drawSlot(g, px, top, size, size);
  drawArt(g, art.get(c.portrait), px, top, size, size);
  if (c.leap) {
    const chip = g.createLinearGradient(0, top + size - 18, 0, top + size);
    chip.addColorStop(0, "#ffc93c"); chip.addColorStop(1, "#f29a12");
    g.fillStyle = chip;
    g.fillRect(px + size / 2 - 30, top + size - 18, 60, 18);
    drawText(g, "LEAP", px + size / 2, top + size - 4, exportFont(12), "#2a1400");
  }
  const rankX = x + w - 130;
  drawArt(g, art.get(rankArt(c)), rankX, top + 30, 90, 70, { fit: "contain" });
  // Memories, weapon, Weapon Harmony, resonances
  const boxY = top + size + 14, boxH = 212, pad = 8;
  g.fillStyle = "#ffffff0d";
  g.fillRect(left, boxY, inner, boxH);
  const memW = 196, gap = 4, cellW = (memW - gap * 2) / 3, cellH = (boxH - pad * 2 - gap) / 2;
  (c.memories || []).forEach((piece, i) => {
    const mx = left + pad + (i % 3) * (cellW + gap), my = boxY + pad + Math.floor(i / 3) * (cellH + gap), isArt = piece.startsWith("assets/");
    drawSlot(g, mx, my, cellW, cellH);
    if (isArt) drawArt(g, art.get(piece), mx, my, cellW, cellH, { zoom: piece.endsWith(".webp") ? 1.34 : 1.07 });
    else drawText(g, piece, mx + cellW / 2, my + cellH / 2, exportFont(10, 400), "#dcdaf0");
    g.fillStyle = "#000000b3";
    g.fillRect(mx + cellW - 15, my + cellH - 15, 15, 15);
    drawText(g, i + 1, mx + cellW - 7.5, my + cellH - 3.5, exportFont(11));
  });
  const wpX = left + pad + memW + 8, wpW = 92, weaponH = 96;
  drawSlot(g, wpX, boxY + pad, wpW, weaponH);
  drawArt(g, art.get(c.weapon), wpX, boxY + pad, wpW, weaponH, { fit: "contain" });
  const barH = wpW * BAR_RATIO;
  const weaponBar = c.wh ? art.get(WH_STARS_BAR) : art.get(STAR_BARS[weaponRank(WEAPONS.find(w => w[0] === c.name)?.[1], c.weapon, c.weaponRank)]);
  if (weaponBar) drawArt(g, weaponBar, wpX, boxY + pad + weaponH - barH, wpW, barH, { fit: "contain" });
  if (c.weapon && resonanceCount(c)) {
    const w = 13, h = w * RESONANCE_ARROW_RATIO, ax = wpX + wpW - w - 5, ay = boxY + pad + 5;
    g.save();
    g.shadowColor = "#000000b3";
    g.shadowBlur = 3;
    for (let i = 0; i < resonanceCount(c); i++) drawArt(g, art.get(RESONANCE_ARROW), ax, ay + i * w * RESONANCE_ARROW_STEP, w, h, { fit: "contain" });
    g.restore();
  }
  const whY = boxY + pad + weaponH + gap, whH = boxH - pad * 2 - weaponH - gap;
  drawSlot(g, wpX, whY, wpW, whH);
  if (c.wh) {
    const [ox, oy, zoom] = WH_FRAME[c.wh] || [50, 50, 1];
    drawArt(g, art.get(memFile(c.wh, "WH", "png")), wpX, whY, wpW, whH, { fit: "contain", ox, oy, zoom });
    drawArt(g, art.get(WH_BAR), wpX, whY, wpW, barH, { fit: "contain" });
    drawText(g, "WEAPON HARMONY", wpX + wpW * .6, whY + barH - 2.6, exportFont(7));
  }
  const mxX = wpX + wpW + 8, mxW = left + inner - pad - mxX, mxCell = (mxW - gap * 2) / 3;
  for (let i = 0; i < 3; i++) {
    const cx = mxX + i * (mxCell + gap);
    drawSlot(g, cx, boxY + pad, mxCell, mxCell);
    drawArt(g, art.get((c.matrix || [])[i]), cx, boxY + pad, mxCell, mxCell);
    drawText(g, i + 1, cx + mxCell / 2, boxY + pad + mxCell + 13, exportFont(11));
  }
  const resY = boxY + pad + mxCell + 22, resH = boxH - pad * 2 - mxCell - 22, resW = (mxW - gap) / 2, icon = Math.min(resW, resH - 18);
  g.fillStyle = "#0000002b";
  g.fillRect(mxX, resY, mxW, resH);
  [c.resonance, c.core].forEach((src, i) => {
    const cx = mxX + i * (resW + gap);
    const textY = resY + (resH - icon - 18) / 2 + 12;
    drawText(g, "6×", cx + resW / 2, textY, exportFont(12));
    drawArt(g, art.get(src), cx + (resW - icon) / 2, textY + 6, icon, icon, { fit: "contain" });
  });
  // CUB and its skills
  const kitY = boxY + boxH + 10, kitH = 92;
  g.fillStyle = "#ffffff0d";
  g.fillRect(left, kitY, inner, kitH);
  const unit = (inner - pad * 2 - gap * 6) / 7.2, cubW = unit * 1.2;
  drawSlot(g, left + pad, kitY + pad, cubW, kitH - pad * 2);
  drawArt(g, art.get(c.construct), left + pad, kitY + pad, cubW, kitH - pad * 2);
  for (let i = 0; i < 6; i++) {
    const cx = left + pad + cubW + gap + i * (unit + gap);
    drawSlot(g, cx, kitY + pad, unit, unit);
    drawArt(g, art.get(cardSkills(c)[i]), cx, kitY + pad, unit, unit);
    if ((c.skillsOff || [])[i]) {
      g.fillStyle = "#000000b8";
      g.fillRect(cx, kitY + pad, unit, unit);
    }
    drawText(g, i + 1, cx + unit / 2, kitY + pad + unit + 14, exportFont(11));
  }
  // Role tags
  const tags = c.role.split(" ").filter(Boolean), tagW = 110, tagX = x + (w - tags.length * (tagW + 4) + 4) / 2;
  tags.forEach((tag, i) => {
    const [fill, edge, text] = TAG_COLORS[tag], left = tagX + i * (tagW + 4), slope = 11;
    drawFramed(g, [[left + slope, y + h - 24], [left + tagW - slope, y + h - 24], [left + tagW, y + h], [left, y + h]], fill, edge);
    drawText(g, TAG_LABEL[tag] || tag.toUpperCase(), left + tagW / 2, y + h - 8, exportFont(12, 800), text);
  });
}
async function renderBuild(cards, { id, title, theme = COMPS[id] }) {
  await Promise.all([document.fonts.load(exportFont(16)), document.fonts.load(exportFont(13, 400))]);
  const sources = [...new Set([...cards.flatMap(cardArt), ...Object.values(STAR_BARS), WH_BAR, WH_STARS_BAR, RESONANCE_ARROW])];
  const art = new Map(await Promise.all(sources.map(async src => [src, await loadImage(src)])));
  const width = EXPORT_PAD * 2 + cards.length * EXPORT_W;
  const height = EXPORT_HEAD + EXPORT_H + EXPORT_FOOT + 16;
  const canvas = document.createElement("canvas");
  canvas.width = width * EXPORT_SCALE;
  canvas.height = height * EXPORT_SCALE;
  const g = canvas.getContext("2d");
  g.scale(EXPORT_SCALE, EXPORT_SCALE);
  const background = g.createLinearGradient(0, 0, 0, height);
  background.addColorStop(0, `${theme.c1}38`);
  background.addColorStop(1, `${theme.c2}`);
  g.fillStyle = "#0b0b0c";
  g.fillRect(0, 0, width, height);
  g.fillStyle = background;
  g.fillRect(0, 0, width, height);
  drawText(g, cards.length > 1 ? title : `${cards[0].name} · ${title}`, EXPORT_PAD, 44, exportFont(cards.length > 1 ? 26 : 16), "#fff", "left");
  cards.forEach((c, i) => drawCard(g, c, art, theme.cp, EXPORT_PAD + i * EXPORT_W, EXPORT_HEAD, cards.length > 1));
  drawText(g, "dominiko.app", width - EXPORT_PAD, height - 14, exportFont(13, 400), "#c4c4ca", "right");
  return canvas;
}
// The image opens in a preview first. Nothing is downloaded until the visitor chooses Save: the browser's file dialog then lets them
// pick the folder and the name, and the image can be copied instead of saved
// "options" adds controls over the image: "html" is their markup, and "change" redraws after one changes, returning the new { canvas, blob }
function exportPreview(canvas, blob, fileName, opener, options) {
  $("#exportPreview")?.remove();
  const box = document.createElement("div");
  box.id = "exportPreview";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", t("Image preview"));
  box.innerHTML = `<div class="xp-panel"><h2>${t("Image preview")}</h2>${options ? `<div class="xp-options">${options.html}</div>` : ""}<div class="xp-frame"></div>
    <p class="xp-meta"></p><p class="xp-status" role="status"></p>
    <div class="xp-actions"><button type="button" class="tool ed-primary" data-xp="save">${t("Save as…")}</button>
      <button type="button" class="tool" data-xp="copy">${t("Copy image")}</button><button type="button" class="tool" data-xp="close">${t("Close")}</button></div></div>`;
  const show = () => {
    const size = blob.size > 1048576 ? `${(blob.size / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(blob.size / 1024))} KB`;
    $(".xp-frame", box).replaceChildren(canvas);
    $(".xp-meta", box).textContent = `${fileName} · PNG · ${canvas.width}×${canvas.height} px · ${size}`;
  };
  show();
  const status = text => { $(".xp-status", box).textContent = t(text); };
  if (options) box.addEventListener("change", async e => {
    status("");
    try {
      ({ canvas, blob } = await options.change(e));
      show();
    } catch {
      status("Export failed");
    }
  });
  const close = () => {
    box.remove();
    removeEventListener("keydown", onKey, true);
    opener?.focus({ preventScroll: true });
  };
  const onKey = e => { if (e.key === "Escape") { e.stopPropagation(); close(); } };
  const download = () => {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
    status("Download started.");
  };
  box.addEventListener("click", async e => {
    if (e.target === box) return close();
    const action = e.target.closest("[data-xp]")?.dataset.xp;
    if (action === "close") return close();
    if (action === "save") {
      if (!window.showSaveFilePicker) return download(); // browsers without the file dialog fall back to a plain download
      try {
        const handle = await window.showSaveFilePicker({ suggestedName: fileName, types: [{ description: t("PNG image"), accept: { "image/png": [".png"] } }] });
        const file = await handle.createWritable();
        await file.write(blob);
        await file.close();
        status("Saved.");
      } catch (error) {
        status(error?.name === "AbortError" ? "Save cancelled. Nothing was downloaded." : "The file could not be saved.");
      }
    }
    if (action === "copy") {
      try {
        await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
        status("Image copied. Paste it where you want it.");
      } catch {
        status("This browser cannot copy images. Use Save as instead.");
      }
    }
  });
  addEventListener("keydown", onKey, true);
  document.body.append(box);
  $("[data-xp=save]", box).focus({ preventScroll: true });
}
async function exportBuild(button, cards) {
  // innerHTML, not textContent, so an icon in the button comes back too
  const label = button.innerHTML, team = shownTeam;
  button.disabled = true;
  button.textContent = t("Exporting...");
  try {
    const canvas = await renderBuild(cards, team);
    const blob = await new Promise(done => canvas.toBlob(done, "image/png"));
    const name = cards.length > 1 ? team.title : `${cards[0].name} ${team.title}`;
    exportPreview(canvas, blob, `${linkId(name.replace(/ · /g, " ").replace(":", ""))}.png`, button);
    button.innerHTML = label;
  } catch {
    button.textContent = t("Export failed");
    setTimeout(() => { button.innerHTML = label; }, 3000);
  }
  button.disabled = false;
}

/* ---------- export the planner as an image ---------- */
// One panel per patch, read left to right: what it buys, the balance it starts with, plus what it earns, minus what it spends,
// and under it the balance it leaves, next to the one the patch before left. Same canvas route as the builds
const CALC_RED = "#ff6b6b", CALC_GREEN = "#5fd68a", CALC_DIM = "#a4a4aa";
// Sizes in px. Column x positions count from the panel's left edge; "line" is the height of one currency in a column
const CALC_IMG = { w: 1180, pad: 32, head: 100, gap: 16, name: 220, list: 232, listW: 186, buys: 432, buysW: 172, cols: [622, 792, 962], colW: 122, top: 58, line: 30, pass: 34, foot: 84 };
// Cuts text with an ellipsis until it fits "max" pixels, in the font already set on g
function fitText(g, text, max) {
  if (g.measureText(text).width <= max) return text;
  let cut = text.length;
  while (cut > 1 && g.measureText(`${text.slice(0, cut)}…`).width > max) cut--;
  return `${text.slice(0, cut)}…`;
}
// Splits text into lines that fit "max" pixels, in the font already set on g
function wrapText(g, text, max) {
  const lines = [];
  for (const word of text.split(" ")) {
    const last = lines.at(-1);
    if (last !== undefined && g.measureText(`${last} ${word}`).width <= max) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}
// "17th December", or "17 de dezembro" in Portuguese
function longDate(iso) {
  const date = new Date(`${iso}T00:00`), day = date.getDate(), month = date.toLocaleDateString(loc("en-GB"), { month: "long" });
  if (LANG === "pt") return `${day} de ${month}`;
  const teen = day % 100 > 10 && day % 100 < 14;
  return `${day}${teen ? "th" : ["th", "st", "nd", "rd"][day % 10] || "th"} ${month}`;
}
// What one patch's panel lists: what was bought ("items"), the passes paid in RC ("passes") and plain "notes"
function patchUsed({ patch, plan }, now, today) {
  const count = key => plan[key] || 0, items = [], notes = [];
  const passes = CALC_PASSES.filter(({ key }) => count(key)).map(({ key, rc, art }) => ({ art, n: count(key), rc: count(key) * rc }));
  if (count("themed")) items.push(`×${count("themed")} ${patch.collab ? t("Frame copies") : t("Themed Construct")}`);
  if (count("arrival")) items.push(`×${count("arrival")} ${t("Arrival Construct")}`);
  if (count("member")) items.push(`×${count("member")} Member Target`);
  if (count("uniframes")) items.push(`×${count("uniframes")} Target Uniframe`);
  if (count("basicWeapons")) items.push(`×${count("basicWeapons")} Weapon Research`);
  if (count("weapons")) items.push(`×${count("weapons")} ${t("Weapon Target")}${calc.calibration ? t(" (calibration)") : ""}`);
  if (count("cubs")) items.push(`×${count("cubs")} ${t("CUB Target")}`);
  if (count("resonance")) items.push(`×${count("resonance")} ${t("6★ Resonance")}`);
  if (count("shards")) items.push(`×${count("shards")} ${t("Frame shards")}`);
  if (count("custom")) items.push(t("Other BC spend"));
  const note = text => notes.push(text);
  if (!patch.collab && levelOf(patch)) note(t("Tactical Assessment level {n}", { n: levelOf(patch) }));
  const marks = patch.collab ? [] : patchEvents(patch).map(event => calc.doneEvents[event.id]).filter(Boolean), skipped = marks.filter(mark => mark === "skip").length;
  if (marks.length) note(t("Events: {done} done, {skipped} skipped (rewards left out)", { done: marks.length - skipped, skipped }));
  // Only the patch running now can hold what was bought or done before today
  if (patch === now) {
    const isoDate = date => /^\d{4}-\d{2}-\d{2}$/.test(date || "");
    const bought = DAILY_PASSES.filter(({ key }) => isoDate(calc.owned[key])).map(({ key, name: label }) => `${label} (${shortDate(calc.owned[key])})`);
    if (bought.length) note(t("Already bought: {list}", { list: bought.join(", ") }));
    const rounds = ROUND_MODES.filter(({ key }) => calc.owned.done?.[key] && calc.owned.done[key] === roundDay(key, dayNumber(today))).map(({ name: label }) => label);
    if (rounds.length) note(t("Rounds done: {list}", { list: rounds.join(", ") }));
  }
  return { items, passes, notes };
}
// "until" is the id of the last patch drawn; an id the plan no longer has draws them all
async function renderCalc(until) {
  await Promise.all([document.fonts.load(exportFont(16)), document.fonts.load(exportFont(13, 400))]);
  const all = calcRun(), stop = all.findIndex(({ patch }) => calcId(patch) === until), run = stop < 0 ? all : all.slice(0, stop + 1), today = calcToday(), now = runningPatch(run.map(entry => entry.patch), today);
  // Every icon the panels can show, loaded once
  const arts = [...new Set([RC_ART, ...CALC_PASSES.map(pass => pass.art), ...CURRENCIES.map(c => c.art)])];
  const pics = Object.fromEntries(await Promise.all(arts.map(async src => [src, await loadImage(src)])));
  const { w, pad, head, gap, name, list, listW, buys, buysW, cols, colW, top, line, pass, foot } = CALC_IMG, panelW = w - pad * 2;
  const canvas = document.createElement("canvas"), g = canvas.getContext("2d");
  // Each panel is as tall as its longest column. What a patch spent is what it started with and earned, less what it left
  let before = CURRENCIES.map(({ key }) => calc.balance[key] || 0);
  const panels = run.map(entry => {
    const { items, passes, notes } = patchUsed(entry, now, today);
    g.font = exportFont(12, 400);
    const noteLines = notes.flatMap(text => wrapText(g, text, listW - 10));
    const left = CURRENCIES.map(({ key }) => entry.left[key]);
    const earned = CURRENCIES.map(({ key }) => entry.patch.collab ? 0 : (entry.patch.gains[key] || 0) + (entry.bonus[key] || 0));
    const spent = left.map((value, i) => before[i] + earned[i] - value);
    const listH = items.length * 28 + (noteLines.length ? 6 + noteLines.length * 17 : 0);
    const body = Math.max(top + CURRENCIES.length * line, top + 8 + listH, top + passes.length * pass) + 16;
    const panel = { patch: entry.patch, items, passes, noteLines, begin: before, earned, spent, left, body };
    before = left;
    return panel;
  });
  const tableEnd = head + panels.reduce((total, { body }) => total + body + foot + gap, 0), height = tableEnd + 60;
  canvas.width = w * EXPORT_SCALE;
  canvas.height = height * EXPORT_SCALE;
  g.scale(EXPORT_SCALE, EXPORT_SCALE);
  g.fillStyle = "#0b0b0c";
  g.fillRect(0, 0, w, height);
  drawText(g, "BC Planner", pad, 46, exportFont(26), "#fff", "left");
  const totalRc = run.reduce((total, { plan }) => total + passCost(plan), 0), lastBc = run.at(-1).left.bc;
  drawText(g, `${t("{n} RC on passes", { n: amount(totalRc) })} · ${t("{n} BC left after the last patch", { n: amount(lastBc) })}`, pad, 72, exportFont(13, 400), "#c4c4ca", "left");
  const icon = (src, x, y, size) => drawArt(g, pics[src], x, y, size, size, { fit: "contain" });
  // The three balance columns share one box. Each is as wide as the widest value in any panel, so they line up from panel to panel,
  // and what is left is split evenly between them, where the + and − go
  const showStart = value => [amount(value), value < 0 ? CALC_RED : "#ececee"], showEarned = value => [amount(value), "#ececee"];
  const showSpent = value => value > 0 ? [`-${amount(value)}`, CALC_RED] : value < 0 ? [`+${amount(-value)}`, CALC_GREEN] : ["0", "#ececee"];
  g.font = exportFont(15);
  const widest = Math.max(...panels.flatMap(p => [...p.begin.map(showStart), ...p.earned.map(showEarned), ...p.spent.map(showSpent)]).map(([text]) => g.measureText(text).width));
  const boxX = cols[0] - 8, boxW = cols[2] + colW + 8 - boxX, boxPad = 22, block = 32 + widest;
  const space = Math.max(24, (boxW - boxPad * 2 - block * 3) / 2), blockX = i => boxX + boxPad + i * (block + space);
  const draw =({ patch, items, passes, noteLines, begin, earned, spent, left, body }, x, y) => {
    g.fillStyle = "#1b1b1d";
    g.fillRect(x, y, panelW, body + foot);
    g.strokeStyle = "#ffffff12";
    g.strokeRect(x + .5, y + .5, panelW - 1, body + foot - 1);
    // Name and dates, centered on the left
    const title = patch.collab ? patch.frame || "Collab" : patch.patch;
    const dates = patch.collab ? (patch.frame ? ["Collab"] : []) : [longDate(patch.start), "|", longDate(patch.end)];
    // A long name takes two lines, and only a longer one is cut
    g.font = exportFont(26);
    const names = wrapText(g, title, name - 24), shown = names.length > 2 ? [names[0], fitText(g, names.slice(1).join(" "), name - 24)] : names;
    const nameY = y + body / 2 - dates.length * 9 - (shown.length - 1) * 15 + 6;
    shown.forEach((text, i) => drawText(g, text, x + name / 2, nameY + i * 30, g.font, "#fff"));
    dates.forEach((text, i) => drawText(g, text, x + name / 2, nameY + (shown.length - 1) * 30 + 28 + i * 18, exportFont(14), "#c4c4ca"));
    // A darker box under the three balance columns, with the same margin above the first line and below the last
    g.fillStyle = "#0e0e10";
    g.beginPath();
    g.roundRect(x + boxX, y + top - 10, boxW, CURRENCIES.length * line + 20, 12);
    g.fill();
    g.strokeStyle = "#ffffff0d";
    g.stroke();
    // What the patch buys, then the notes on how it was counted
    g.font = exportFont(16, 400);
    items.forEach((text, i) => drawText(g, fitText(g, text, listW - 10), x + list, y + top + 20 + i * 28, exportFont(16, 400), "#c8c8ce", "left"));
    noteLines.forEach((text, i) => drawText(g, text, x + list, y + top + 20 + items.length * 28 + (items.length ? 2 : -6) + i * 17, exportFont(12, 400), CALC_DIM, "left"));
    // Column titles
    const label = (text, cx) => drawText(g, text, cx, y + 34, exportFont(15), "#9a9aa0");
    label(t("Currency Purchases"), x + buys + buysW / 2);
    label(t("Patch Start"), x + blockX(0) + block / 2);
    label(t("Patch Earnings"), x + blockX(1) + block / 2);
    label(t("Expenses"), x + blockX(2) + block / 2);
    // Passes: the pass and how many, then what they cost in RC
    passes.forEach(({ art, n, rc }, i) => {
      const cy = y + top + i * pass + pass / 2;
      let px = x + buys + 4;
      icon(art, px, cy - 14, 28);
      px += 34;
      drawText(g, `×${n}`, px, cy + 5, exportFont(15), "#ececee", "left");
      px += 32;
      icon(RC_ART, px, cy - 13, 26);
      px += 32;
      drawText(g, `-${amount(rc)} RC`, px, cy + 5, exportFont(15), CALC_RED, "left");
    });
    // Start + earnings - expenses, one currency per line
    const column = (values, at, show) => CURRENCIES.forEach((c, i) => {
      const cy = y + top + i * line + line / 2, [text, color] = show(values[i]);
      icon(c.art, x + at, cy - 12, 24);
      drawText(g, text, x + at + 32, cy + 5, exportFont(15), color, "left");
    });
    column(begin, blockX(0), showStart);
    column(earned, blockX(1), showEarned);
    column(spent, blockX(2), showSpent);
    // The signs sit in the middle of the space between two columns, level with the middle line
    const signY = y + top + CURRENCIES.length * line / 2 + 8;
    drawText(g, "+", x + blockX(0) + block + space / 2, signY, exportFont(22), "#ececee");
    drawText(g, "−", x + blockX(1) + block + space / 2, signY, exportFont(22), "#ececee");
    // Under a line, the balance the patch leaves, and how far it moved from the one the patch before left
    g.fillStyle = "#ffffff1c";
    g.fillRect(x + 16, y + body, panelW - 32, 1);
    const fy = y + body + foot / 2;
    drawText(g, t("Final balance").toUpperCase(), x + name / 2, fy - 6, exportFont(15), "#77777d");
    g.font = exportFont(9, 400);
    wrapText(g, t("( Compared to final balance of previous patch )"), name - 70).forEach((text, i) => drawText(g, text, x + name / 2, fy + 8 + i * 11, g.font, "#77777d"));
    const cell = (panelW - name) / CURRENCIES.length;
    left.forEach((value, i) => {
      const cx = x + name + cell * (i + .5), change = value - begin[i];
      drawText(g, amount(value), cx, fy + 2, exportFont(20), value < 0 ? CALC_RED : CURRENCIES[i].color);
      if (change) drawText(g, `${change > 0 ? "+" : "-"}${amount(Math.abs(change))}`, cx, fy + 22, exportFont(13), change > 0 ? CALC_GREEN : CALC_RED);
    });
  };
  let y = head;
  for (const panel of panels) {
    draw(panel, pad, y);
    y += panel.body + foot + gap;
  }
  // How the plan was counted, which the panels can't say
  drawText(g, t(`Calibration mode ${calc.calibration ? "on" : "off"} · Missing Shards bought with Vouchers ${calc.useVouchers ? "yes" : "no"} · Tickets are spent first and BC covers any shortfall`), pad, tableEnd + 8, exportFont(11, 400), CALC_DIM, "left");
  drawText(g, t("Plan made on {date}", { date: shortDate(today) }), pad, tableEnd + 26, exportFont(11, 400), CALC_DIM, "left");
  drawText(g, "dominiko.app/calculator", w - pad, height - 18, exportFont(13, 400), "#c4c4ca", "right");
  return canvas;
}
async function exportCalc(button) {
  const label = button.textContent;
  button.disabled = true;
  button.textContent = t("Exporting...");
  try {
    // The last patch in the image, picked in the preview and kept for the next export
    const ids = calcRun().map(({ patch }) => calcId(patch));
    if (!ids.includes(calc.exportUntil)) calc.exportUntil = ids.at(-1);
    const draw = async () => {
      const canvas = await renderCalc(calc.exportUntil);
      return { canvas, blob: await new Promise(done => canvas.toBlob(done, "image/png")) };
    };
    const { canvas, blob } = await draw();
    const html = `<label class="xp-field"><span>${t("Export up to")}</span><select data-xp-until>${ids.map(id => `<option value="${esc(id)}"${id === calc.exportUntil ? " selected" : ""}>${esc(id)}</option>`).join("")}</select></label>`;
    exportPreview(canvas, blob, "bc-planner.png", button, { html, change: e => {
      calc.exportUntil = e.target.value;
      saveCalc();
      return draw();
    } });
    button.textContent = label;
  } catch {
    button.textContent = t("Export failed");
    setTimeout(() => { button.textContent = label; }, 3000);
  }
  button.disabled = false;
}

function theme(id) {
  const m = $("#main"), c = id && COMPS[id];
  m.style.background = c ? `linear-gradient(180deg, ${c.c1}38 0%, ${c.c2}1f 100%), var(--bg)` : "";
}
// Page and composition swaps run through the View Transitions API (styled in style.css);
// browsers without it, or with reduced motion on, just swap instantly.
function swap(update) {
  if (document.startViewTransition && !matchMedia("(prefers-reduced-motion:reduce)").matches) holdRail(document.startViewTransition(update).finished);
  else update();
}
// Written here because each address has its own title in the HTML, from tools/make-embeds.mjs
const SITE_TITLE = "Dominik - Punishing: Gray Raven Builds & Plans";
// Turns what is on screen into new markup, changing only what differs: images and animations that stay the same keep running.
// A child that matches an old one exactly is kept; one of the same tag and address (href) is updated in place; the rest are new
function morph(from, to) {
  const pool = [...from.childNodes];
  const take = test => { const i = pool.findIndex(test); return i < 0 ? null : pool.splice(i, 1)[0]; };
  let at = from.firstChild;
  for (const node of [...to.childNodes]) {
    let keep = take(old => old.isEqualNode(node));
    if (!keep && node.nodeType === 1) {
      keep = take(old => old.nodeName === node.nodeName && old.getAttribute("href") === node.getAttribute("href") && old.id === node.id);
      if (keep) {
        for (const { name } of [...keep.attributes]) if (!node.hasAttribute(name)) keep.removeAttribute(name);
        for (const { name, value } of [...node.attributes]) if (keep.getAttribute(name) !== value) keep.setAttribute(name, value);
        morph(keep, node);
      }
    }
    if (!keep && node.nodeType === 3) keep = take(old => old.nodeType === 3);
    if (keep?.nodeType === 3) keep.nodeValue = node.nodeValue;
    keep ||= node;
    if (keep !== at) from.insertBefore(keep, at);
    else at = at.nextSibling;
  }
  pool.forEach(old => old.remove());
}
// patch: change only what differs on the page instead of drawing it again (the community teams arriving after the first draw)
function route(patch = false) {
  // Older addresses of the Constructs page
  if (/^\/(characters|assets\/skills)\/?$/.test(location.pathname)) {
    history.replaceState(null, "", `/constructs${location.search}`);
    pageUrl = location.href;
  }
  // The Contact page is now Credits
  if (/^\/contact\/?$/.test(location.pathname)) {
    history.replaceState(null, "", `/credits${location.search}`);
    pageUrl = location.href;
  }
  // Keep old character detail links working with their new Constructs address
  const legacyCharacter = location.pathname.match(/^\/character\/([^/]+)\/?$/);
  if (legacyCharacter) {
    const id = decodeURIComponent(legacyCharacter[1]);
    const character = constructRoster().find(c => charId(c.name) === id || constructId(c.name) === id);
    history.replaceState(null, "", `${character ? characterHref(character.name) : `/constructs/${id}`}${location.search}`);
    pageUrl = location.href;
  }
  // A community team is named by its number: /energy/dark/12/its-name (older links: /energy/dark?team=c-12)
  // A malformed address (/energy/%E0) can't be decoded: it shows as a page that does not exist
  const decode = s => { try { return decodeURIComponent(s); } catch { return "\u0000"; } };
  const [kind, key, part] = location.pathname.split("/").filter(Boolean).map(decode);
  const pick = (key && TEAM_LISTS[kind] ? teamPick(kind, part) : part) || undefined;
  const path = key ? `${kind}/${key}` : kind;
  const ids = (key && PAGES[path]) || [];
  const owner = ids.find(id => (COMPS[id].variants || []).some(v => v.id === pick));
  shown = owner || (ids.includes(pick) ? pick : "");
  chosen = owner ? pick : COMPS[shown]?.variants?.[0].id || "";
  // An older ?team= link, or a team renamed since the link was made: the address bar shows the team's address of today
  if (owner && /^c-\d+$/.test(chosen)) {
    const query = new URLSearchParams(location.search);
    query.delete("team");
    const href = buildHref(path, chosen), search = query.size ? `?${query}` : "";
    if (location.pathname + location.search !== href + search) {
      history.replaceState(history.state, "", href + search + location.hash);
      pageUrl = location.href;
    }
  }
  const main = $("#main");
  const character = kind === "constructs" && key && !part && constructRoster().find(c => constructId(c.name) === key || charId(c.name) === key);
  if (character && key !== constructId(character.name)) {
    history.replaceState(null, "", `${characterHref(character.name)}${location.search}`);
    pageUrl = location.href;
  }
  splashKeep = patch;
  const html = kind === "assets" ? assetsPage(key, pick) : kind === "constructs" ? (key || part ? (character ? characterPage(character) : `${lostPage()}`) : charactersPage()) : kind === "credits" ? creditsPage() : kind === "account" ? accountPage() : kind === "admin" ? adminPage() : kind === "privacy" ? privacyPage() : kind === "news" ? updatesPage() : kind === "update-notes" ? patchHistoryPage(key) : kind === "calculator" ? calculatorPage() : kind === "timeline" ? timelinePage() : kind === "editor" ? editorPage()
    : kind === "teams" ? (key ? `${lostPage()}` : teamsPage()) : kind === "modes" ? modesPage(key, part) : kind === "one-time" ? oneTimePage(key) : kind === "user" ? userPage(key || "") : path ? team(path, pick) : home();
  // One box around the page, centered on wide screens; each kind of page sets its width in style.css (.page[data-page])
  const page = `${siteNotice()}<div class="page" data-page="${esc(TEAM_LISTS[kind] && key ? "team" : kind || "home")}">${html}</div>${siteFooter()}`;
  if (patch) {
    const next = document.createElement("template");
    next.innerHTML = page;
    morph(main, next.content);
  } else main.innerHTML = page;
  theme(shown || null);
  if (kind === "editor" && editorState === "ready") edPaint();
  if (kind === "calculator") { showCalc(); centerStop(false); syncRail(); }
  const heading = kind && $("h1", main)?.textContent;
  document.title = heading ? `${heading} | Dominik PGR` : SITE_TITLE;
  markNav();
  if (syncWaiting.has(kind) && SYNC[kind]) {
    syncWaiting.delete(kind);
    syncKey(kind).then(changed => changed && route(true));
  }
  const picker = $(".picker");
  if (!picker) return;
  // The search and the filters only hide and reorder rows
  const box = $(".bsearch input", picker), rows = [...picker.querySelectorAll(".brow")], sort = $("[data-list-sort]", picker), since = $("[data-list-since]", picker);
  const apply = () => applyListFilters(picker, rows);
  box.oninput = apply;
  if (sort) sort.onchange = () => { listFilter.sort = sort.value; apply(); };
  if (since) since.onchange = () => { listFilter.since = since.value; apply(); };
  picker.querySelectorAll("[data-list-tab]").forEach(btn => btn.onclick = () => {
    listFilter.tab = btn.dataset.listTab;
    picker.querySelectorAll("[data-list-tab]").forEach(b => { b.classList.toggle("on", b === btn); b.setAttribute("aria-pressed", b === btn); });
    apply();
  });
  fitListTabs();
  // Also when a search was typed before the page was patched, so it still filters the new rows
  apply();
}
// Tooltip text, one block per paragraph. A paragraph that starts with a check mark is an active set bonus and is drawn highlighted
const setTipInfo = (node, text) => node.replaceChildren(...text.split("\n\n").map(part => {
  const block = document.createElement("span"), active = part.startsWith("✓ ");
  block.textContent = active ? part.slice(2) : part;
  if (active) block.className = "on";
  return block;
}));
// Icon names on hover: one shared box on <body>, because .slot and .comp clip anything inside them
if (matchMedia("(hover:hover)").matches) {
  const tip = document.createElement("div");
  tip.id = "tip";
  tip.hidden = true;
  const title = document.createElement("b"), info = document.createElement("p");
  tip.append(title, info);
  document.body.append(tip);
  addEventListener("mouseover", e => {
    const el = e.target.closest?.("[data-tip]");
    tip.hidden = !el;
    if (!el) return;
    title.textContent = el.dataset.tip;
    setTipInfo(info, el.dataset.info || "");
    info.hidden = !el.dataset.info;
    const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = `${Math.max(6, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 6))}px`;
    tip.style.top = `${Math.max(6, Math.min(r.top - h - 6 < 6 ? r.bottom + 6 : r.top - h - 6, innerHeight - h - 6))}px`;
  });
  for (const type of ["pointerdown", "scroll", "pagechange"]) addEventListener(type, () => { tip.hidden = true; }, true);
} else {
  // Touch screens have no hover: tapping an icon opens a sheet with the same text, and a link when it has a page; buttons and form choices just act, and a link with only a name just opens its page
  const sheet = document.createElement("div");
  sheet.id = "sheet";
  sheet.hidden = true;
  sheet.setAttribute("role", "dialog");
  sheet.setAttribute("aria-modal", "true");
  sheet.setAttribute("aria-label", t("Details"));
  sheet.innerHTML = `<div class="sheet-panel"><button class="sheet-close" aria-label="${t("Close")}">×</button><h2></h2><p></p><a class="sheet-link">${t("View page")}</a></div>`;
  document.body.append(sheet);
  const title = $("h2", sheet), info = $("p", sheet), link = $(".sheet-link", sheet), close = $(".sheet-close", sheet);
  let opener = null;
  const closeSheet = () => {
    if (sheet.hidden) return;
    sheet.hidden = true;
    setBackground(!!view);
    opener?.focus({ preventScroll: true });
  };
  addEventListener("click", e => {
    const el = e.target.closest("[data-tip]");
    if (!el || el.matches(".portrait") ||el.closest(".fcard.side, #edPicker") || el.matches(".ed-live [data-ed-drop], [data-ed-page], [data-ed-order-add], [data-ed-order-remove]")) return;
    const href = el.getAttribute("href");
    // A control (button, a choice in a form) does what it says on a tap, as on a computer; a link whose tip is only its name has nothing more to show: follow it
    if (el.closest("button, label, input, select, textarea, summary") || href && !el.dataset.info) return;
    e.preventDefault();
    e.stopPropagation();
    title.textContent = el.dataset.tip;
    setTipInfo(info, el.dataset.info || "");
    info.hidden = !el.dataset.info;
    link.hidden = !href;
    if (href) link.href = href;
    opener = el;
    sheet.hidden = false;
    setBackground(true);
    close.focus({ preventScroll: true });
  }, true);
  sheet.onclick = e => { if (e.target === sheet || e.target.closest(".sheet-close, .sheet-link")) closeSheet(); };
  addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(); });
  addEventListener("pagechange", closeSheet);
}
// A missing thumbnail or light copy falls back to the full art. Handled here because the CSP in _headers blocks inline onerror
addEventListener("error", e => {
  const img = e.target, full = img.dataset?.full;
  if (full && img.getAttribute("src") !== full) img.src = full;
}, true);
// Every page opens at the top, except when coming back from a detail page to where you were.
// A new detail page only needs to be listed here and to use pageTrail
const DETAIL_PAGE = /\/(assets\/(memory|weapon|skill|resonance|cub)|constructs)\//;
const scrollSaved = new Map();
history.scrollRestoration = "manual";
// The address of the page on screen: when the browser goes back, location already shows the next one
let pageUrl = "";
// Links shared before the addresses lost the # (dominiko.netlify.app/#/energy/dark) still open the right page
function dropOldHash() {
  if (location.hash.startsWith("#/")) history.replaceState(null, "", location.hash.slice(1));
}
// Lights the side menu entry of the page in the address bar
function markNav() {
  const [kind, key] = location.pathname.split("/").filter(Boolean);
  const path = key ? `${kind}/${key}` : kind || "";
  const navPath = { "assets/memory": "assets/memories", "assets/weapon": "assets/weapons", "assets/resonance": "assets/resonances", "assets/cub": "assets/cubs", "assets/skill": "constructs", "update-notes/summary": "update-notes" }[path] || path;
  document.querySelectorAll("#side a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "/" + navPath));
  showGroups();
}
// Each page change gets a number, so a change still waiting for its frame is dropped when a newer one comes
let pageTicket = 0;
function pageChanged() {
  dropOldHash();
  const oldUrl = pageUrl;
  pageUrl = location.href;
  if (oldUrl === pageUrl) return;
  dispatchEvent(new Event("pagechange"));
  // Read again on the next visit
  profiles.clear();
  account.notes = null;
  editingProfile = false;
  anchoredAt = "";
  closeFocus(true);
  setNav(false);
  scrollSaved.set(oldUrl, scrollY);
  const fromDetail = DETAIL_PAGE.test(oldUrl), fromTeam = /\/(energy|effect|special)\//.test(oldUrl);
  if (fromTeam && DETAIL_PAGE.test(pageUrl)) buildReturn = new URL(oldUrl).pathname;
  else if (!fromDetail || !DETAIL_PAGE.test(pageUrl)) buildReturn = "";
  // Coming back from a detail page, or from a build to its list, returns to the same place on the page
  const fromBuild = /\/(energy|effect|special)\/[^/]+(\/[^/]+|\?team=)/.test(oldUrl);
  // The click answers at once (menu entry lit, mobile menu closed); the new page is drawn only after that frame is painted,
  // since the view transition holds the screen until the whole page is ready, and the browser counts that wait against the click (INP)
  markNav();
  const ticket = ++pageTicket, url = pageUrl;
  const teamList = href => /^\/(teams|(energy|effect|special)\/[^/]+)\/?$/.test(new URL(href).pathname), switching = teamList(oldUrl) && teamList(url);
  requestAnimationFrame(() => setTimeout(() => {
    if (ticket !== pageTicket) return;
    // Switching between the team lists (the switcher at the top of each) is instant and stays where it is: no fade, no jump to the top
    if (switching) { route(); return; }
    swap(() => { route(); scrollTo(0, fromDetail || fromBuild ? scrollSaved.get(url) || 0 : 0); toClass(); });
  }));
}
// A class link (/assets/classes#tank) opens the Classes page at that class
function toClass() {
  const id = decodeURIComponent(location.hash.slice(1));
  // The bell of the side menu opens /account#notifications
  if (id) document.querySelector(id === "notifications" ? "#notifications" : `.cls[id="${CSS.escape(id)}"]`)?.scrollIntoView({ block: "start" });
}
// Links inside the site change the page without reloading it. Ctrl+click and the like stay with the browser,
// and so do links to the API (the Discord login, the data download), downloads and links to a new tab (the "Full size" of
// a picture is a file, not a page)
addEventListener("click", e => {
  const mark = e.target.closest?.(".hero-mark[data-splash]");
  if (mark) {
    const phrase = splashNow = nextSplash();
    mark.dataset.splash = phrase;
    mark.classList.remove("pop");
    void mark.offsetWidth; // restart the animation on rapid clicks
    mark.classList.add("pop");
    mark.nextElementSibling.innerHTML = splashMarkup(phrase);
    return;
  }
  // The author's name inside a build row opens their page instead of the build (byLine)
  const author = e.target.closest?.(".by-user[data-href]");
  if (author && !e.defaultPrevented && !e.button) {
    e.preventDefault();
    if (e.ctrlKey || e.metaKey || e.shiftKey) { open(author.dataset.href, "_blank", "noopener"); return; }
    history.pushState(null, "", author.dataset.href);
    pageChanged();
    return;
  }
  const link = e.target.closest?.('a[href^="/"]:not([href^="/api/"]):not([download]):not([target])');
  if (!link || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  if (link.pathname === location.pathname && link.search === location.search) {
    if (link.hash && link.hash !== location.hash) { history.replaceState(history.state, "", link.href); pageUrl = location.href; toClass(); }
    return;
  }
  history.pushState(null, "", link.href);
  pageChanged();
});
addEventListener("popstate", pageChanged);

/* ---------- search: the box at the top of the side menu ---------- */
const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
// How close a name is to a search (q already passed through plain): 0 the whole name, 1 its start,
// 2 the start of one of its words, 3 any part of it, -1 no match. Every search box ranks by it
function nameCloseness(name, q) {
  const n = plain(String(name));
  return n === q ? 0 : n.startsWith(q) ? 1 : n.split(/[^a-z0-9]+/).some(word => word.startsWith(q)) ? 2 : n.includes(q) ? 3 : -1;
}
let searchItems = null;
function searchData() {
  if (searchItems) return searchItems;
  // In Portuguese an effect text is searched in both languages, and a page by its English name too
  const both = text => LANG === "pt" && text ? `${t(text)} ${text}` : text;
  const items = [
    ...constructRoster().map(c => ({ label: c.name, kind: t("Construct"), href: characterHref(c.name), art: c.portrait })),
    // desc: the effect text, searched after the names ("Glaciation DMG", "Extra DMG Reduction")
    ...Object.values(MEMORY_TABS).flat().map(([name, boost, ext]) => ({ label: name, kind: `${t("Memory")} · ${boost}`, href: memoryHref(name), art: ext && memFile(name, "1-4"), desc: unmark((MEMORY_EFFECTS[name] || []).map(both).join(" ")) })),
    ...WEAPONS.map(([owner, name, , file, effect, rank]) => ({ label: name, kind: owner ? `${t("Weapon")} · ${owner}` : t("{n}-star weapon", { n: rank || weaponRank(name, file) }), href: weaponHref(name), art: file && weaponFile(file), desc: unmark(both(effect || "")) })),
    ...cubList().map(c => ({ label: c.name, kind: `C.U.B. · ${c.owner || t("Rank {n}", { n: c.rank })}`, href: cubHref(c.name), art: c.art, desc: (CUB_SKILLS[c.art.split("/").at(-2)] || []).map(([, text]) => unmark(both(text))).join(" ") })),
    ...Object.entries(RESONANCE_EFFECTS).map(([name, effect]) => ({ label: name, kind: t("Weapon Resonance"), href: resonanceHref(name), art: WEAPON_RES(name), desc: both(effect) })),
    ...ENERGY.map(e => ({ label: t(e), desc: e, kind: t("Energy teams"), href: `/energy/${slug(e)}`, art: `assets/energy-type/${e}.png` })),
    ...EFFECT.map(e => ({ label: t(e), desc: e, kind: t("Effect teams"), href: `/effect/${slug(e)}`, art: `assets/effects/${e}.png` })),
    ...SPECIAL_EFFECT.map(e => ({ label: t(e), desc: e, kind: t("Special Effect teams"), href: `/special/${slug(e)}`, art: `assets/effects/${e}.png` })),
    ...Object.keys(MEMORY_TABS).map(tab => ({ label: t("{tab} memories", { tab: t(tab) }), kind: t("Memories"), href: `/assets/memories/${slug(tab)}`, art: "", desc: both(`${tab} memories`) })),
    ...[["Constructs", "/constructs"], ["Teams", "/teams"], ["Assets", "/assets"], ["Memories", "/assets/memories"], ["Weapons", "/assets/weapons"], ["Weapon Resonance", "/assets/resonances"], ["C.U.B.s", "/assets/cubs"], ["Classes", "/assets/classes"], ["News", "/news"], ["Credits", "/credits"]]
      .map(([label, href]) => ({ label: t(label), kind: t("Page"), href, art: "", desc: both(label) })),
    { label: t("Planner"), kind: t("Tool"), href: "/calculator", art: `${CALC_ART}/black-card.png`, desc: both("Planner") },
    { label: t("Meta Timeline"), kind: t("Tool"), href: "/timeline", art: classIcon("Attacker"), desc: both("Meta Timeline") },
    { label: t("Team Builder"), kind: t("Tool"), href: "/editor", art: "", desc: both("Team Builder") },
    // Built from ROUND_MODES, not from data/modes-data.js: the list is kept from the first search, which can come before that file loads
    ...ROUND_MODES.filter(mode => modeLive(mode.key)).map(mode => ({ label: t(mode.name), kind: t("Game mode"), href: modeHref(mode.key), art: mode.art, desc: both(mode.name) })),
    { label: t("Game Modes"), kind: t("Page"), href: "/modes", art: "", desc: both("Game Modes") },
    ...MODES_DRAFT ? [{ label: t("One-Time Rewards"), kind: t("Page"), href: "/one-time", art: "assets/icons/one-time.png", desc: both("One-Time Rewards Black Cards checklist") }] : [],
    ...Object.entries(PAGES).flatMap(([path, ids]) => ids.flatMap(id => (COMPS[id].variants || [{ id, name: COMPS[id].name }]).map(v =>
      ({ label: v.name, kind: t("Team · {name}", { name: COMPS[id].name }), href: buildHref(path, v.id), art: "", team: true }))))
  ];
  return searchItems = items.map(item => ({ ...item, text: plain(item.label), more: plain(item.kind).replace(/\./g, ""), desc: plain(item.desc || "") }));
}
function searchFor(query) {
  const q = plain(query.trim());
  // The closer the name is to what was typed, the higher it goes: the whole name, its start, the start of a word, any part of it, then the description
  // A match only in the effect text (3+ letters typed) comes last, after any name
  const closeness = item => {
    const close = nameCloseness(item.text, q);
    return close >= 0 ? close : item.more.includes(q) ? 4 : q.length > 2 && item.desc.includes(q) ? 8 : 9;
  };
  // Teams come after the rest: most have a character's name, and would push out that character's weapon and C.U.B.
  const score = item => {
    const close = closeness(item);
    return close && close < 8 && item.team ? close + 3 : close;
  };
  return searchData().map(item => [score(item), item]).filter(([s]) => s < 9).sort((a, b) => a[0] - b[0] || a[1].text.length - b[1].text.length).slice(0, 8)
    .map(([s, item]) => s === 8 ? { ...item, kind: `${item.kind} · ${t("in effect")}` } : item);
}
const searchBox = $("#searchBox"), searchResults = $("#searchResults");
function showSearch() {
  const query = searchBox.value.trim();
  searchResults.hidden = !query;
  if (!query) return;
  const found = searchFor(query);
  searchResults.innerHTML = found.map(item => `<a class="sr" href="${esc(item.href)}">${item.art ? pic(item.art) : `<i class="sr-art"></i>`}<span><b>${esc(item.label)}</b><small>${esc(item.kind)}</small></span></a>`).join("")
    || `<p class="sr-none">${t("No results.")}</p>`;
}
function clearSearch() {
  searchBox.value = "";
  showSearch();
}
searchBox.addEventListener("input", showSearch);
searchBox.addEventListener("keydown", e => {
  if (e.key === "Escape") clearSearch();
  if (e.key === "Enter") $("a", searchResults)?.click();
  if (e.key === "ArrowDown") { e.preventDefault(); $("a", searchResults)?.focus(); }
});
searchResults.addEventListener("keydown", e => {
  const link = e.target.closest("a");
  if (e.key === "Escape") { clearSearch(); searchBox.focus(); }
  if (e.key === "ArrowDown") { e.preventDefault(); link.nextElementSibling?.focus(); }
  if (e.key === "ArrowUp") { e.preventDefault(); (link.previousElementSibling || searchBox).focus(); }
});
addEventListener("pagechange", clearSearch);
addEventListener("click", e => {
  if (!e.target.closest("[data-notice-close]")) return;
  try { localStorage.setItem(NOTICE_KEY, SITE_NOTICE.version); } catch { /* storage blocked: it comes back on the next page */ }
  $("#noticeBox")?.remove();
});
dropOldHash();
pageUrl = location.href;
route();
toClass();
loadCommunity();
loadAccount();
