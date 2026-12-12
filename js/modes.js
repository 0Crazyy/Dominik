// Pages of the game modes (/modes, /modes/<mode>) and the One-Time Rewards checklist (/one-time): Warzone, Phantom Pain Cage, Norman Revival Plan, Clash Reflection.
// Loads with data/modes-data.js when one of those pages opens (loadModes in app.js). What the rest of the site needs before that
// (addresses, which modes are live, resets, the checklist's storage and sync) stays in the modes section of app.js.

// Wide art behind the title of a mode page, from the game files (assets.huaxu.app). Phantom Pain Cage's is Warzone's globe
// recolored red and black (by luminance: dark background to black, lit lines to red)
const MODE_BANNERS = { warzone: "assets/modes/warzone/Banner.png", ppc: "assets/modes/phantom-pain-cage/Banner.png", clash: "assets/modes/clash-reflection/Banner.png", nrp: "assets/modes/norman-revival-plan/Banner.png" };
function saveOneTime() {
  try { localStorage.setItem(ONE_TIME_KEY, JSON.stringify([...oneTimeDone])); }
  catch { /* Private windows can refuse storage: the checklist still works until the page closes */ }
  syncChanged("one-time");
}
// Filters and fields of these pages live here, so they outlive the redraws of route()
let wzElement = "", ppcDiff = "Hell", ppcCodex = "pool";
const ppcTimes = { Knight: "", Chaos: "", Hell: "" };
const modeDate = day => new Date(day * 864e5).toLocaleDateString(loc("en-US"), { month: "short", day: "numeric", timeZone: "UTC" });
const modeRoundText = key => {
  const round = modeRound(key);
  // The next reset at 05:00 UTC (or the announced hour), shown at the visitor's own date and hour
  const resetDay = (round.end + 1) * 864e5;
  const hour = resetHour(key, new Date(resetDay).toISOString().slice(0, 10));
  const reset = new Date(resetDay + hour * 36e5);
  const when = `<time datetime="${reset.toISOString()}">${esc(reset.toLocaleString(loc("en-US"), { weekday: "short", month: "short", day: "numeric", ...CLOCK }))}</time>`;
  return t("{from} to {to} · next reset {date} (in {n})", { from: modeDate(round.start), to: modeDate(round.end), date: when, n: tn(round.left, "{n} day") });
};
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

const oneTimeOpen = new Set();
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
function oneTimeBody() {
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
