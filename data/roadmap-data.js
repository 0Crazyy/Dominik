// Summary tab of the Update Notes page (/update-notes/summary, once the Roadmap page): a summary of every patch of the CN server until the Global/CN sync, and every patch of the Global server.
// Loaded only on that page (loadRoadmap in app.js). New frames and Leaps of each patch are not written here: the page reads them from
// TIMELINE (data/timeline-data.js), by its China date (date, leap) or Global date (gl, leapGl).
// Sources: the official update notices, noted in docs/patch-notes-cn.md (pns.kurogames.com, Bilibili wiki copies) and
// docs/patch-notes-global.md (pgr.kurogame.net, the exported Discord channel). Notes are short English summaries; quotes are the game's.
// Entry: { date, name, notes: [...] }, plus `versions` (Global integration patches: the CN versions they bundled).
// Notes take **bold**, `code` and [links](/path), as the News posts.

// Game systems over time: [China date, Global date (null: CN only), text, Global-only date when the change was Global's own]
const HISTORY_MILESTONES = [
  ["2020-06-10", "2021-12-22", "Memory Overclock, and a pity on the Arrival banner: missing the chosen S-Rank makes the next one the chosen"],
  ["2020-07-23", "2022-01-26", "Uniframes arrive with Camu: Crocotta"],
  ["2020-09-03", "2022-03-02", "Phantom Pain Cage Ultimate Zone"],
  ["2020-11-26", "2022-05-18", "Exclusive Resonance skills for 6★ weapons; War Zone Merit protects from demotion"],
  ["2021-11-11", "2023-03-01", "A Tank's class skill and its resistance Resonance work even off the field"],
  ["2021-12-16", "2023-04-07", "Leap system and Uniframe skills; Uniframes and Omniframes in one team"],
  ["2022-03-10", "2023-06-15", "Phantom Pain Cage Outlier, and Supercharge: +50% DMG after one minute, +50% every 30s after, up to 300%"],
  ["2022-07-08", "2023-09-26", "Enemies inside Matrix no longer deal normal damage"],
  ["2022-11-17", "2024-01-18", "Dorm Dispatch: Ayla: Kaleido for free"],
  ["2023-06-08", "2024-07-15", "Weapon Harmony: a bound memory set counts 2 more pieces"],
  ["2023-07-20", "2024-08-21", "Target on the Base Member banner"],
  ["2023-11-09", "2024-12-04", "Serum cap of 240"],
  ["2023-12-21", "2025-01-10", "Effects debut"],
  ["2024-02-01", "2025-01-10", "Annihilator class and Nihil Energy; Phantom Pain Cage Intensive Battle"],
  ["2024-04-18", "2025-02-20", "One Effect per team; Tank weapon Resonance lowers all resistances"],
  ["2024-05-30", "2025-02-20", "Weekly War Zone with Reputation; no penalty for Uniframes with Omniframes"],
  ["2024-07-11", "2025-04-02", "Weapon banner pity: missing the target 6★ makes the next one the target"],
  ["2024-11-07", "2025-05-14", "Observer class; material stages closed except the Simulated Battlefield"],
  ["2025-01-23", "2025-06-25", "Co-op removed"],
  [null, "2025-09-22", "Server reset at 05:00 UTC; War Zone from Monday 5:00 to Sunday 18:00 UTC"],
  ["2025-11-13", "2025-11-13", "Global and CN get each patch on the same day; Tree of Life banner"],
  ["2026-02-03", "2026-02-03", "Breaker class"],
  ["2026-07-17", "2026-07-17", "Harmony Awakening for 6★ weapons"],
  ["2026-08-19", "2026-08-19", "Physical DMG no longer varies; Clash Reflection has 15 stages"],
  ["2026-09-24", "2026-09-24", "Overlinker class"]
];

// China, oldest first, up to the first patch both servers got on the same day
const HISTORY_CN = [
  { date: "2019-12-05", name: "Base Game", notes: ["Launch of the China server."] },
  { date: "2019-12-24", name: "Frozen Darkness", notes: ["Lucia: Crimson Abyss reaches the banner only on 2020-01-01."] },
  { date: "2020-02-06", name: "Fallen Star", notes: ["Phantom Pain Cage: 4 attempts a day."] },
  { date: "2020-03-19", name: "Eternal Engine", notes: ["Bianca: Veritas has a 2-week banner, and the last Themed weapon banner."] },
  { date: "2020-04-29", name: "Nona Ouroboros", notes: ["Commandant level cap raised to 120.", "Phantom Pain Cage and War Zone brackets: 55-79 and 80-120.", "Weapon transformation with Resonance.", "Nanami: Pulse's Signature Move goes from 275% to 450%."] },
  { date: "2020-06-10", name: "Kowloong Metropolis", notes: ["**Memory Overclock** (超频共振).", "The Arrival banner gets a pity: missing the chosen S-Rank makes the next one the chosen.", "Joint Warfare, a permanent mode."] },
  { date: "2020-07-23", name: "Grand Blue", notes: ["**Uniframes**: Camu: Crocotta, free from a level 52 mission. Ten pulls guarantee an S-Rank Uniframe.", "The Autopoiesis Maze and the Guild."] },
  { date: "2020-09-03", name: "Firn Night", notes: ["**Phantom Pain Cage Ultimate Zone**, for 1,000,000 points in Advanced.", "Kamui: Tenebrion: Signature bonus from 20% to 40% Dark DMG; SS lowers Dark Resistance by 15%."] },
  { date: "2020-10-22", name: "Lost Chapter", notes: ["The Uniframe banner becomes permanent.", "Operation Guardians replaces the bounty missions."] },
  { date: "2020-11-26", name: "Fake Ascension", notes: ["**Exclusive Resonance skills for 6★ weapons**, and a 6★ Memory Resonance pick.", "War Zone **Merit**: building it up cancels a demotion."] },
  { date: "2021-01-07", name: "Untold Naraka", notes: ["NieR:Automata collab: A2 and 9S, then 2B from 2021-02-04."] },
  { date: "2021-02-25", name: "Echo Aria", notes: ["**CUBs**: each character carries one.", "Norman Revival Plan stays as a permanent mode."] },
  { date: "2021-04-08", name: "Imprisoned Sight", notes: ["The CUB banner opens."] },
  { date: "2021-05-20", name: "Inscription of Labyrinth", notes: ["The first banner where you pick the S-Rank character.", "CUB active skills store 2 uses."] },
  { date: "2021-07-01", name: "The Last Spark", notes: ["Babel Tower with 3 teams per stage."] },
  { date: "2021-08-12", name: "Evernight Beat", notes: ["The Battle Pass (Tactical Assessment Manual).", "NieR:Automata collab rerun."] },
  { date: "2021-09-30", name: "The Surviving Lucem", notes: ["Amplifier class.", "Shard Shop without a purchase limit; several memories renamed (Cottie, among others)."] },
  { date: "2021-11-11", name: "Recitativo di Fantasia", notes: ["Selena: Capriccio can be earned in the Recitativo di Fantasia mode.", "A Tank's class skill and its resistance Resonance work even off the field.", "War Zone enemies no longer gain resistance, DEF and DMG reduction with each wave."] },
  { date: "2021-12-16", name: "Reveries With A Whale", notes: ["**Leap system** (Lucia: Dawn first) and **Uniframe skills**.", "Uniframes and Omniframes can share a team, with a penalty.", "Characters are Invincible for the whole knockdown."] },
  { date: "2022-01-27", name: "Her Last Bow", notes: ["Time Lag Calculation arrives with Nanami: Starfarer.", "Guild Expedition."] },
  { date: "2022-03-10", name: "The Ark Beyond", notes: ["War Zone: Full-Realm Support, new stage types and the **Legend** squad.", "Phantom Pain Cage: the **Outlier**, and Supercharge (+50% DMG after one minute, +50% every 30s, up to 300%)."] },
  { date: "2022-04-21", name: "A New Divide", notes: ["Supercharge on every Ultimate Zone boss of the Phantom Pain Cage."] },
  { date: "2022-06-02", name: "Cinder Burns", notes: ["The last Uniframe.", "Norman Revival Plan: Auto Clear and two kinds of power."] },
  { date: "2022-07-08", name: "Across the Ruined Sea", notes: ["Enemies inside Matrix no longer deal normal damage.", "Rating Committee and the beginner rewards, with an S-Rank of your choice."] },
  { date: "2022-08-18", name: "Left Unsaid", notes: ["Bianca: Stigmata's SSS keeps the highest multiplier on several targets.", "War Zone: no more Promotion area in the Hero squad."] },
  { date: "2022-09-29", name: "Spiral of Chronos", notes: ["CUB buffs follow Time Lag Calculation.", "Up to 350 Inver-Shards of each character in the Shard Shop."] },
  { date: "2022-11-17", name: "Renaissance du Fantastique", notes: ["**Dorm Dispatch**: Ayla: Kaleido for free.", "Sequence Pact, a mode for fully awakened characters.", "War Zone Area 2 no longer drains HP."] },
  { date: "2022-12-29", name: "Wintry Shackles", notes: ["Free S-Rank Omniframe pick from event missions."] },
  { date: "2023-02-09", name: "The Floating Reverie", notes: ["Story stages no longer cost Serum after the first clear."] },
  { date: "2023-03-23", name: "Chaos Unsnarled", notes: ["Nanami: Starfarer's SSS resistance reduction pauses in Time Lag."] },
  { date: "2023-04-27", name: "Sands of Wrath", notes: ["A mode for the Cerberus squad, permanent from Polaris Bond."] },
  { date: "2023-06-08", name: "Everglowing Justice", notes: ["**Weapon Harmony**: a memory set bound to a 6★ weapon counts 2 more pieces.", "Alisa: Echo can also be bought in the Dispatch Shop.", "Clash Reflection, a permanent mode."] },
  { date: "2023-07-20", name: "Cradle Parade", notes: ["**Target** on the Base Member banner.", "The combo count follows Time Lag Calculation."] },
  { date: "2023-08-24", name: "Blazing Simulacrum", notes: ["BLACK★ROCK SHOOTER collab.", "Clash Reflection: stage 14 lasts 10 minutes and adds Berserk."] },
  { date: "2023-09-28", name: "Aeon Reforged", notes: ["Phantom Pain Cage: 5 attempts a day on weekdays and 15 on weekends."] },
  { date: "2023-11-09", name: "Polaris Bond", notes: ["Serum cap of 240.", "Norman Revival Plan: Abyssal Mountain Mine replaces Redstone.", "Several 4-piece memory effects rewritten (Shakespeare, Da Vinci, Einsteina and more)."] },
  { date: "2023-12-21", name: "Source Beacon", notes: ["**Effects** debut."] },
  { date: "2024-02-01", name: "Stars Ensnared", notes: ["**Annihilator** class and **Nihil** Energy, with the Disruption effect.", "An Annihilator turns the team's elemental DMG bonuses and resistance reductions into all-elemental ones.", "Phantom Pain Cage: **Intensive Battle**; no ranking rewards in Advanced and Ultimate."] },
  { date: "2024-03-14", name: "When Day Breaks", notes: ["Ignition debuts."] },
  { date: "2024-04-18", name: "Soaring Beyond", notes: ["Only **one Effect per team** in battle.", "A Tank's weapon Resonance lowers all resistances.", "Ultima Slash and Plasma Beam debut."] },
  { date: "2024-05-30", name: "The Long Goodbye", notes: ["**Weekly War Zone**, with Reputation against demotion and the Entropic Distortion zone for Hero and Legend.", "No more penalty for Uniframes with Omniframes.", "The Simulated Battlefield. Glaciation debuts."] },
  { date: "2024-07-11", name: "Shaper's Ripples", notes: ["**Weapon banner pity**: missing the target 6★ makes the next one the target.", "The Arrival banner only gives the current rotation."] },
  { date: "2024-08-22", name: "Crescent Sun", notes: ["Glaciation's ice build-up starts working."] },
  { date: "2024-09-26", name: "To The Galaxies", notes: ["Darkflow debuts."] },
  { date: "2024-11-07", name: "Wither to Shine", notes: ["**Observer** class.", "Material stages close, except the Simulated Battlefield.", "Thunderclap: Nanami: Startrail guaranteed in 10 pulls."] },
  { date: "2024-12-19", name: "Deceivers' Rapture", notes: ["Lilith: Daemonissa comes from her own Insatiable Research banner."] },
  { date: "2025-01-23", name: "Dream Till the Timeless End", notes: ["Co-op removed.", "War Zone: a Glaciation stage and a timer per wave."] },
  { date: "2025-03-06", name: "Begin Anew", notes: ["A new style of damage numbers."] },
  { date: "2025-04-10", name: "Spark To Wildfire", notes: ["Unity engine upgrade."] },
  { date: "2025-05-22", name: "Lamento di Phantasma", notes: ["Devil May Cry 5 collab: Dante for free from the story."] },
  { date: "2025-07-03", name: "Through the Tide Home", notes: ["Raydiance debuts.", "A permanent story and PvP mode."] },
  { date: "2025-08-21", name: "Woven Prologue", notes: [] },
  { date: "2025-09-25", name: "Ideal Cage", notes: ["Ignition carried to the next wave keeps its full duration.", "Einsteina 2-piece lowers all elemental resistances."] },
  { date: "2025-11-13", name: "Where Nightmares Dwell", notes: ["**The first patch on the same day as Global.** From here on, see the Global tab."] }
];

// Global, oldest first
const HISTORY_GLOBAL = [
  { date: "2021-07-16", name: "Launch", notes: ["Global launch. No update notes on the official site before Firn Night."] },
  { date: "2021-08-03", name: "Frozen Darkness", notes: [] },
  { date: "2021-09-09", name: "Fallen Star", notes: [] },
  { date: "2021-10-12", name: "Eternal Engine", notes: [] },
  { date: "2021-11-17", name: "Nona Ouroboros", notes: [] },
  { date: "2021-12-22", name: "Kowloong Metropolis", notes: [] },
  { date: "2022-01-26", name: "Grand Blue", notes: ["Uniframes arrive."] },
  { date: "2022-03-02", name: "Firn Night", notes: [] },
  { date: "2022-04-13", name: "Lost Chapter", notes: [] },
  { date: "2022-05-18", name: "Fake Ascension", notes: ["A new Resonance slot and skill choice for 6★ weapons.", "War Zone Influence and Merit can cancel a demotion."] },
  { date: "2022-07-05", name: "Untold Naraka", notes: ["NieR:Automata collab: 9S free from the 14-day login and A2 free from the event shop.", "Simulated Siege resets once a week, on Monday at 7:00 UTC.", "Joint Warfare and the Autopoiesis Maze close."] },
  { date: "2022-08-16", name: "Echo Aria", notes: [] },
  { date: "2022-09-16", name: "Imprisoned Sight", notes: [] },
  { date: "2022-10-18", name: "Inscription of Labyrinth", notes: [] },
  { date: "2022-11-17", name: "The Last Spark", notes: ["Norman Revival Plan, in 14-day sessions."] },
  { date: "2022-12-22", name: "Evernight Beat", notes: [] },
  { date: "2023-01-19", name: "The Surviving Lucem", notes: [] },
  { date: "2023-03-01", name: "Recitativo di Fantasia", notes: ["A Tank's class skill and its Resonant Echo work even off the field."] },
  { date: "2023-04-07", name: "Reveries With A Whale", notes: ["**Leap system** and **Uniframe skills**; Transcendants are renamed Uniframes.", "Characters are Invincible for the whole knockdown."] },
  { date: "2023-05-11", name: "Her Last Bow", notes: ["Omniframes and Uniframes in one team in Border Pact."] },
  { date: "2023-06-15", name: "The Ark Beyond", notes: ["Phantom Pain Cage: the **Outlier**, and Supercharge (+50% DMG after one minute, +50% every 30s, up to 300%)."] },
  { date: "2023-07-13", name: "A New Divide", notes: ["Supercharge on every Ultimate Zone boss of the Phantom Pain Cage."] },
  { date: "2023-08-22", name: "Cinder Burns", notes: [] },
  { date: "2023-09-26", name: "Across the Ruined Sea", notes: ["Enemies inside Matrix no longer deal normal damage.", "Cursed Waves, a permanent mode."] },
  { date: "2023-11-09", name: "Left Unsaid", notes: ["Bianca: Stigmata's SSS keeps the highest multiplier on several targets.", "War Zone: no more Promotion area in the Hero squad."] },
  { date: "2023-12-12", name: "Spiral of Chronos", notes: ["CUB buffs follow Time Lag Calculation."] },
  { date: "2024-01-18", name: "Renaissance du Fantastique", notes: ["Ayla: Kaleido for free from Dorm Dispatch.", "War Zone Area 2 no longer drains HP."] },
  { date: "2024-02-23", name: "Wintry Shackles", notes: ["Free S-Rank Omniframe pick from event missions."] },
  { date: "2024-04-08", name: "The Floating Reverie", notes: [] },
  { date: "2024-05-09", name: "Chaos Unsnarled", notes: [] },
  { date: "2024-06-14", name: "Sands of Wrath", notes: [] },
  { date: "2024-07-15", name: "Everglowing Justice", notes: ["Alisa: Echo can also be bought in the Dispatch Shop."] },
  { date: "2024-08-21", name: "Cradle Parade", notes: ["Target on the Base Member banner."] },
  { date: "2024-09-27", name: "Blazing Simulacrum", notes: ["Clash Reflection: stage 14 lasts 10 minutes and adds Berserk."] },
  { date: "2024-10-31", name: "Aeon Reforged", notes: ["Phantom Pain Cage: 5 attempts a day on weekdays and 15 on weekends."] },
  { date: "2024-12-04", name: "Polaris Bond", notes: ["Serum cap of 240.", "Several 4-piece memory effects rewritten."] },
  { date: "2025-01-10", name: "Stars Ensnared", versions: ["Source Beacon", "Stars Ensnared", "When Day Breaks"], notes: ["The first integrated patch.", "Phantom Pain Cage: **Intensive Battle**; daily attempts and action points changed."] },
  { date: "2025-02-20", name: "Soaring Beyond", versions: ["Soaring Beyond", "The Long Goodbye"], notes: ["Only **one Effect per team** in battle; a Tank's weapon Resonance lowers all resistances.", "**Weekly War Zone** with Reputation; no more penalty for Uniframes with Omniframes."] },
  { date: "2025-04-02", name: "Shaper's Ripples", versions: ["Shaper's Ripples", "Crescent Sun", "To The Galaxies"], notes: ["**Weapon banner pity**: missing the target 6★ makes the next one the target."] },
  { date: "2025-05-14", name: "Wither to Shine", versions: ["Wither to Shine", "Deceivers' Rapture"], notes: ["Material stages close, except the Simulated Battlefield."] },
  { date: "2025-06-25", name: "Dream Till the Timeless End", versions: ["Dream Till the Timeless End", "Begin Anew", "Spark To Wildfire"], notes: ["Co-op removed.", "War Zone: the Gelid Tower stage and a timer per wave."] },
  { date: "2025-08-06", name: "Lamento di Phantasma", notes: ["Devil May Cry 5 collab."] },
  { date: "2025-09-19", name: "Through the Tide Home", versions: ["Through the Tide Home", "Woven Prologue", "Ideal Cage"], notes: ["The server reset moves to **05:00 UTC** (daily from 2025-09-20; weekly, War Zone and Phantom Pain Cage from 2025-09-22): War Zone now runs from Monday 5:00 to Sunday 18:00 UTC."] },
  { date: "2025-11-13", name: "Where Nightmares Dwell", notes: ["**The first patch on the same day as the China server.**", "The Tree of Life banner, whose characters only return in its reruns."] },
  { date: "2025-12-23", name: "Sightline Breach", notes: ["The Service Shop."] },
  { date: "2026-02-03", name: "Withering Crown", notes: ["**Breaker** class, with its own bar for resistance reductions.", "Phantom Pain Cage: choose the Intensive Battle affixes."] },
  { date: "2026-03-17", name: "A Better Tomorrow", notes: ["The Refinement banner, with milestone rewards.", "An Energy and Effect screen in battle modes."] },
  { date: "2026-04-21", name: "The Dying Sun", notes: [] },
  { date: "2026-06-02", name: "Homecoming Voyage", notes: ["More Trade Vouchers from the War Zone, the Phantom Pain Cage, Clash Reflection and the Battle Pass."] },
  { date: "2026-07-17", name: "Of Solitude And Stillness", notes: ["**Harmony Awakening** for 6★ weapons."] },
  { date: "2026-08-19", name: "Steering By Light", notes: ["Physical DMG no longer varies.", "Clash Reflection has 15 stages."] },
  { date: "2026-09-24", name: "Anchored in Faith", notes: ["**Overlinker** class.", "Date A Live collab."] },
  { date: "2026-11-05", name: "A Comet's Afterglow", notes: ["A new download format: a full resource download."] }
];

// Special patches, tagged on both Update Notes tabs, by "cn-" or "gl-" plus the patch date.
// Anniversary and Half Anniversary: the ones docs/patch-notes-cn.md and docs/patch-notes-global.md mark (CN: Dec 5 launch; Global: Jul 16 launch);
// Spring Festival (Chinese New Year): the patch running on the lunar new year's day (2020-01-25, 2021-02-12, 2022-02-01, 2023-01-22, 2024-02-10, 2025-01-29, 2026-02-17).
const HISTORY_EVENTS = {
  "cn-2019-12-24": "cny", "cn-2020-11-26": "1", "cn-2021-01-07": "cny", "cn-2021-11-11": "2",
  "cn-2022-01-27": "cny", "cn-2022-07-08": "2.5", "cn-2022-11-17": "3", "cn-2022-12-29": "cny",
  "cn-2023-07-20": "3.5", "cn-2023-11-09": "4", "cn-2024-02-01": "cny", "cn-2024-07-11": "4.5",
  "cn-2024-11-07": "5", "cn-2025-01-23": "cny", "cn-2025-07-03": "5.5", "cn-2025-11-13": "6",
  "gl-2022-01-26": "cny", "gl-2022-07-05": "1", "gl-2023-01-19": "cny", "gl-2023-07-13": "2",
  "gl-2024-01-18": "cny", "gl-2024-07-15": "3", "gl-2025-01-10": "cny", "gl-2025-08-06": "4",
  "gl-2025-11-13": "6", "gl-2026-02-03": "cny", "gl-2026-06-02": "6.5", "gl-2026-11-05": "7"
};
// "cny": Spring Festival; a number: that anniversary ("7th Anni."), with a decimal for a half one ("6.5 Anni.")
const historyEvent = (p, global) => {
  const tag = HISTORY_EVENTS[`${global ? "gl" : "cn"}-${p.date}`];
  if (!tag) return "";
  const n = Number(tag), ord = n % 1 ? tag : LANG === "pt" ? `${tag}º` : `${tag}${n % 100 > 10 && n % 100 < 14 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th"}`;
  return `<span class="hist-tag hist-event${tag === "cny" ? "" : " hist-anni"}">${tag === "cny" ? t("Spring Festival") : t("{n} Anni.", { n: ord })}</span>`;
};

/* ---------- page ---------- */
let roadmapServer = "global";
// New frames and Leaps of a patch, from TIMELINE: by China date on the CN tab, by Global date on the Global tab
function roadmapFrames(date, global) {
  const frames = TIMELINE.filter(c => (global ? c.gl : c.date) === date);
  const leaps = TIMELINE.filter(c => (global ? c.leapGl : c.leap) === date);
  return { frames, leaps };
}
// The number shown next to a patch in the Update Notes: its own, or the first and last of the China versions an integrated Global patch bundles
const historyVersion = p => {
  const list = (p.versions || [p.name]).map(n => PATCH_VERSIONS[n]).filter(Boolean);
  return list.length > 1 ? `${list[0]}–${list[list.length - 1]}` : list[0] || "";
};
// Coatings by how they are obtained, from the price the source gives. Every patch lists the types in this order, so each one
// keeps its place and color while reading down the page. The first test that passes wins
const COATING_TYPES = [
  ["debut", "Debut"], ["rc", "Rainbow Cards"], ["bc", "RC or Black Cards"], ["pass", "Tactical Assessment Manual"], ["event", "Event only"], ["free", "Free"]
];
function coatingType([frame, , price], debuts) {
  if (/^Free/.test(price)) return "free";
  if (/Tactical Assessment Manual/.test(price)) return "pass";
  if (!/^\d/.test(price) || /^[\d,]+ Fortune/.test(price)) return "event";
  if (/[\d,] BC\b/.test(price)) return "bc";
  return debuts.has(frame) ? "debut" : "rc";
}
function roadmapEntry(p, global) {
  const { frames, leaps } = roadmapFrames(p.date, global);
  const free = name => TL_FREE[name] ? `<em class="tl-free">${t("Free")}</em>` : "";
  const card = c => `<a class="hist-frame"${reignHref(c.name)} title="${esc(c.name)}">${pic(c.head, `alt="${esc(c.name)}"`)}<span>${esc(c.name)}${free(c.name)}<small>${esc(c.rank === "A" ? "A-Rank" : "S-Rank")} · ${esc(t(c.element))} · ${esc(t(c.role))}</small></span></a>`;
  const notes = [
    ...p.versions ? [t("Bundles the China versions {list}.", { list: p.versions.join(", ") })] : [],
    ...leaps.length ? [`${t("Leap")}: ${leaps.map(c => c.name).join(", ")}`] : [],
    ...p.notes
  ];
  // Global only (data/coatings-data.js): the source lists the Global releases
  const coatings = global && typeof COATINGS !== "undefined" && COATINGS[p.date] || [];
  // The picture shows once its file exists (data/art-data.js, tools/make-art.mjs); until then its place stays empty
  const coating = ([frame, name, price], i) => {
    const file = typeof ART !== "undefined" && ART[frame]?.coating?.[coatingKey(name, p.date, i)];
    return `<li><span class="hist-coat-art">${file ? pic(file, `alt="${esc(name || frame)}"`) : ""}</span><div><b>${esc(name || frame)}</b>${name ? `<small>${esc(frame)}</small>` : ""}<em>${esc(price)}</em></div></li>`;
  };
  const debuts = new Set(frames.map(c => c.name));
  const typed = coatings.map((c, i) => [coatingType(c, debuts), coating(c, i)]);
  const coatingGroups = COATING_TYPES.map(([type, label]) => {
    const items = typed.filter(([own]) => own === type);
    return items.length ? `<div class="hist-coat-group" data-coat="${type}"><h4>${t(label)}</h4><ul class="hist-coats">${items.map(([, html]) => html).join("")}</ul></div>` : "";
  }).join("");
  return `<article class="hist-patch" id="${esc(`${global ? "gl" : "cn"}-${p.date}`)}">
    <div class="hist-head"><time datetime="${esc(p.date)}">${updateDate(p.date)}</time><h2>${esc(p.name)}</h2>${p.versions ? `<span class="hist-tag">${t("Integrated")}</span>` : ""}${historyEvent(p, global)}${historyVersion(p) ? `<span class="hist-ver" title="${t("Game version")}">${historyVersion(p)}</span>` : ""}</div>
    ${frames.length ? `<h3 class="hist-sec">${t("New characters")}</h3><div class="hist-frames">${frames.map(card).join("")}</div>` : ""}
    ${coatings.length ? `<h3 class="hist-sec">${t("Coatings")}</h3>${coatingGroups}` : ""}
    ${notes.length ? `<h3 class="hist-sec">${t("Changes")}</h3><ul class="hist-notes">${notes.map(n => `<li>${mdInline(t(n))}</li>`).join("")}</ul>` : ""}
  </article>`;
}
function roadmapBody() {
  const global = roadmapServer === "global", list = global ? HISTORY_GLOBAL : HISTORY_CN;
  // Each milestone goes with the patch that was running on its date (the list is oldest first)
  const miles = new Map();
  for (const [cn, gl, text] of HISTORY_MILESTONES) {
    const date = global ? gl : cn;
    const patch = date && list.findLast(p => p.date <= date);
    if (patch) miles.set(patch, [...(miles.get(patch) || []), [date, text]]);
  }
  // On the timeline, above the patch; the date only when it is not the patch's own
  const entry = p => `<div class="hist-item">${miles.has(p) ? `<ul class="hist-mile" aria-label="${t("Milestones")}">${miles.get(p).map(([date, text]) =>
    `<li>${esc(t(text))}${date === p.date ? "" : ` <time datetime="${esc(date)}">${updateDate(date)}</time>`}</li>`).join("")}</ul>` : ""}${roadmapEntry(p, global)}</div>`;
  const intro = global
    ? t("Global patches, from the launch on 2021-07-16. Until 2025-11-13 Global got the China versions later, bundling two or three into one patch from 2025-01 on; since then both servers get each patch on the same day.")
    : t("China server patches, the first to get each version, up to 2025-11-13, when both servers started getting each patch on the same day.");
  return `<p class="hist-intro">${esc(intro)}</p>
    <div class="hist-list">${[...list].reverse().map(entry).join("")}</div>`;
}
function roadmapView() {
  const tab = key => `<button class="tool${roadmapServer === key ? " on" : ""}" type="button" data-road-server="${key}" aria-pressed="${roadmapServer === key}">${key === "cn" ? "CN" : "Global"}</button>`;
  return `<div class="calc-tabs hist-tabs" role="group" aria-label="${t("Server")}">${tab("global")}${tab("cn")}</div><div id="roadmapBody">${roadmapBody()}</div>`;
}
document.addEventListener("click", e => {
  const button = e.target.closest("[data-road-server]");
  if (!button) return;
  roadmapServer = button.dataset.roadServer;
  history.replaceState(history.state, "", `${location.pathname}${location.search}${roadmapServer === "cn" ? "#cn" : ""}`);
  document.querySelectorAll("[data-road-server]").forEach(b => { const on = b === button; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
  $("#roadmapBody").innerHTML = roadmapBody();
});
