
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
// Everything on the page (chart, averages, forecast) uses TL_BASE: no collabs, no Uniframes, official replacements. The three options
// (Collabs, Vanguards, Practical meta) only change which reigns the chart and the "Out" and "In place" rankings show: see displayLanes
const TL_BASE = { collabs: false, vanguards: false, practical: false };
const tlOwn = () => ({ collabs: timelineCollabs, vanguards: timelineVanguards, practical: timelinePractical });
const tlFrames = (view, o = TL_BASE) => TIMELINE.filter(c => c.rank === view.rank && (o.collabs || !c.collab) && (o.vanguards || c.role !== "Vanguard")).map(c => ({ ...c, cn: c.date, date: timelineServer === "global" ? c.gl : c.date, leap: timelineServer === "global" ? c.leapGl : c.leap })).sort((x, y) => x.date.localeCompare(y.date) || x.cn.localeCompare(y.cn));
const TL_ZOOMS = [1, 2, 4, 8, 16];
// A magnifying glass with a plus or a minus, for the zoom buttons and their entry in the help
const tlLens = plus => `<svg class="tl-lens" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6M7 10h6${plus ? "M10 7v6" : ""}"/></svg>`;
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
const TL_CN_HISTORY = "https://wiki.biligame.com/zspms/%E6%88%98%E5%8F%8C%E5%A4%A7%E4%BA%8B%E8%AE%B0";
// The first patch both servers got on the same day
const TL_SYNC = "2025-11-13";
let timelineView = "element", timelineGroup = "", timelineRole = "", timelineRank = "lasted", timelineOrder = "desc", timelineLeapBy = "until", timelineClassTab = "replaced", timelineRankAll = false, timelineRetired = false, timelineNow = false, timelineCollabs = false, timelineZoom = 1;
// timelineServer is "global" only while globalLasted() runs; timelineGlobal is the switch of the "Out" ranking
let timelineServer = "cn", timelineGlobal = false, timelinePractical = false, timelineVanguards = false;
const TL_ROW = 46, TL_RANKED = 6;
const monthYear = iso => new Date(`${iso}T00:00`).toLocaleDateString(loc("en-GB"), { month: "short", year: "numeric" });
const roleArt = role => CLASS_ART[role] || classIcon(role);
// A reign lasts until the next frame of the same class line. With no newer one, it is still running
function timelineLanes(view, group, o = TL_BASE) {
  const today = dayNumber(calcToday()), all = tlFrames(view, o), frames = all.filter(c => c[view.field] === group);
  return TL_ROLES.map(role => ({ role, reigns: frames.filter(c => c.role === role).map(c => {
    // Two frames of a class line that reach Global the same day (an integration patch): the one released later in China counts as the newer
    // In practical meta a Breaker does not push out the Tank before it: teams kept using them (Epitaph, Solacetune, Lucid Dreamer)
    // Vanguards (only with the option on) work like Breakers over Tanks: a Vanguard ends the Attacker before it, and is ended by the next Attacker or Vanguard of its group (Uniframes stopped after Noan: Arca)
    const later = other => (other.date > c.date || other.date === c.date && other.cn > c.cn) && (roleLine(role).includes(other.role) || role === "Vanguard" && other.role === "Attacker" || role === "Attacker" && other.role === "Vanguard");
    const kept = other => o.practical && (role === "Tank" && other.role === "Breaker");
    const real = frames.find(later);
    let next = frames.find(other => later(other) && !kept(other)), practical = false;
    const by = o.practical && all.find(other => other.name === TL_PRACTICAL[c.name]?.[view.field]);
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
// What the page shows after the filters. The numbers at the top always use every character
// The lanes the chart and the rankings show. Vanguards and Practical meta change how reigns are drawn; Collabs add the collab frames,
// measured among all frames, while every other frame keeps the length it has without them
function displayLanes(view, group) {
  const own = tlOwn(), lanes = timelineLanes(view, group, own);
  if (!timelineCollabs) return lanes;
  const extra = timelineLanes(view, group, { ...own, collabs: true }).map(lane => ({ ...lane, reigns: lane.reigns.filter(r => r.collab) }));
  return TL_ROLES.map(role => ({ role, reigns: [...lanes, ...extra].filter(l => l.role === role).flatMap(l => l.reigns).sort((x, y) => x.start - y.start) })).filter(lane => lane.reigns.length);
}
function timelineShown(view) {
  return view.groups().filter(group => !timelineGroup || group === timelineGroup).map(group => ({
    group,
    lanes: displayLanes(view, group).filter(lane => !timelineRole || lane.role === timelineRole).map(lane => ({ ...lane, reigns: lane.reigns.filter(r => !timelineNow || !r.next || r.end > dayNumber(calcToday())) })).filter(lane => lane.reigns.length)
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
  const frames = tlFrames(view, tlOwn());
  const debuts = TL_ROLES.filter(role => frames.some(c => c.role === role)).map(role => ({ date: frames.find(c => c.role === role).date, text: t("{role} debut", { role: t(role) }) })).filter(mark => mark.date > frames[0].date);
  const events = TL_EVENTS.filter(([, , , field]) => field === "vanguards" ? timelineVanguards : !field || field === view.field).map(([cn, gl, label]) => {
    const [text, effect] = label.split("|");
    return { date: timelineServer === "global" ? gl : cn, text: t(text, { effect }) };
  }).filter(mark => mark.date > frames[0].date);
  return [...debuts, ...events, { date: TL_SYNC, text: t("Global/CN sync") }].sort((x, y) => x.date.localeCompare(y.date));
}
function timelineChart(view) {
  const start = tlFrames(view, tlOwn())[0].date, first = dayNumber(start), marks = timelineMarks(view);
  // An announced frame ahead of today stretches the chart, with a little room after it for its card
  const ahead = Math.max(...tlFrames(view, tlOwn()).map(c => dayNumber(c.date))), last = Math.max(dayNumber(calcToday()), ahead > dayNumber(calcToday()) ? ahead + 14 : 0);
  const at = day => ((day - first) / (last - first) * 100).toFixed(2);
  const years = Array.from({ length: Number(calcToday().slice(0, 4)) - Number(start.slice(0, 4)) }, (_, i) => Number(start.slice(0, 4)) + i + 1);
  // Zoomed in far enough, every month gets its own line and name
  const months = timelineZoom < 4 ? [] : Array.from({ length: (Number(calcToday().slice(0, 4)) - Number(start.slice(0, 4)) + 1) * 12 }, (_, i) => {
    const month = i % 12, date = `${Number(start.slice(0, 4)) + Math.floor(i / 12)}-${String(month + 1).padStart(2, "0")}-01`;
    return { month, day: dayNumber(date) };
  }).filter(m => m.day > first && m.day < last && m.month);
  const lines = months.map(m => `<i class="mo" style="left:${at(m.day)}%"></i>`).join("") + years.map(year => `<i style="left:${at(dayNumber(`${year}-01-01`))}%"></i>`).join("") + marks.map(mark => `<i class="mark" style="left:${at(dayNumber(mark.date))}%"></i>`).join("");
  // A short reign is stretched to 40px and the next one would cover most of it: short ones go on top, so both stay easy to click.
  // One that starts in the last 40px of the track slides left, so its icon stays inside the line
  const reign = r => `<a class="tl-reign${r.next ? "" : " now"}${at(first + r.end - r.start) < 5 ? " short" : ""}" data-line="${roleLine(r.role)[0]}"${reignHref(r.name)} style="left:min(${at(r.start)}%,calc(100% - 40px));width:${at(first + r.end - r.start)}%"${tipAttr(r.name, reignInfo(r))}>${pic(r.head, `alt="${esc(r.name)}"`)}${r.collab ? `<em class="tl-free tl-collab">Collab</em>` : TL_FREE[r.name] ? `<em class="tl-free">${t("Free")}</em>` : ""}${r.special ? practicalTag() : ""}<span>${amount(r.days)}<small>${esc(r.patch)}</small></span></a>`;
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
// The reigns the chart and the "Out" and "In place" rankings show
const rankReigns = view => view.groups().flatMap(group => displayLanes(view, group).flatMap(lane => lane.reigns.map(r => ({ ...r, group }))));
function timelineBody() {
  const view = TL_VIEWS[timelineView];
  const reigns = view.groups().flatMap(group => timelineLanes(view, group).flatMap(lane => lane.reigns.map(r => ({ ...r, group }))));
  // Only replaced characters have a final number, and the launch-window gap between Lee and Alpha says nothing about the meta
  // Frames that reached Global on the same day as the next one of their line (integration patches) held nothing, so they are left out too
  // A reign whose replacement is announced (release date ahead) is still in place, but its length is known: the numbers count it
  // as replaced, with its full length up to that release day
  const today = dayNumber(calcToday()), replaced = r => r.next && r.end <= today;
  const finished = list => list.filter(r => r.next && r.start <= today && r.name !== TL_SKIP).map(r => ({ ...r, days: r.end - r.start, confirmed: r.end > today })).filter(r => r.days > 0);
  const done = finished(reigns);
  // The same lifespans on the Global calendar (frames take their Global release date). Only the "Out" ranking offers it: everything else
  // on the page follows the Chinese dates, which every server now matches
  const globalLasted = () => {
    timelineServer = "global";
    try { return finished(rankReigns(view)).sort((x, y) => y.days - x.days); }
    finally { timelineServer = "cn"; }
  };
  const mean = list => list.reduce((total, r) => total + r.days, 0) / list.length;
  const days = n => t("{n} days", { n: amount(Math.round(n)) });
  // Long spans read better as years and months, abbreviated (2y 7mo); the exact days sit beside them, muted
  const span = n => {
    if (n < 90) return days(n);
    let y = Math.floor(n / 365.25), m = Math.round((n - y * 365.25) / 30.44);
    if (m === 12) { y++; m = 0; }
    return [y ? t("{n}y", { n: y }) : "", m ? t("{n}mo", { n: m }) : ""].filter(Boolean).join(" ");
  };
  const spanDays = n => n >= 90 ? `${span(n)}<small>${days(n)}</small>` : days(n);
  // Time from release to Leap: every frame of the tab (rank, collabs, server) that the chart shows and that has its Leap out
  // A Leap already announced (date ahead) counts like one out, as an announced replacement does
  const leaps = tlFrames(view).filter(c => c.leap && view.groups().includes(c[view.field])).map(c => ({ ...c, days: dayNumber(c.leap) - dayNumber(c.date), confirmed: c.leap > calcToday() })).sort((x, y) => y.days - x.days);
  const byLength = finished(rankReigns(view)).sort((x, y) => y.days - x.days);
  const groups = view.groups().map(group => [group, done.filter(r => r.group === group)]).filter(([, list]) => list.length)
    .map(([group, list]) => ({ group, days: mean(list) })).sort((x, y) => y.days - x.days);
  // The elements or Effects with frames but nobody replaced yet: no average, so they come last (past the first six, under "Show all")
  const unranked = view.groups().filter(group => !groups.some(g => g.group === group) && reigns.some(r => r.group === group && r.start <= today));
  // Frames not out yet have held nothing, so they stay out of the ranking and the forecast
  const inPlace = reigns.filter(r => !replaced(r) && r.start <= today).sort((x, y) => y.days - x.days);
  const placeListed = rankReigns(view).filter(r => !replaced(r) && r.start <= today).sort((x, y) => y.days - x.days);
  // One row per class, oldest class first (Observer, a class of its own, goes after the others), to show how the roster of classes changed over time
  // On S-Rank, once a class has its next step (the first Breaker, Amplifier, Overlinker or Originator, announced ones too), Kuro stops
  // releasing frames of the older one: it is retired, greyed out and listed last. Every class counts only its own frames
  // (Breakers: only Breakers, not the Tanks before them)
  const firstOf = name => reigns.filter(r => r.role === name).map(r => r.date).sort()[0];
  const averages = TL_ROLES.map(name => {
    const line = roleLine(name), step = line.indexOf(name);
    const after = view.rank === "S" ? line.slice(step + 1).map(role => ({ role, first: firstOf(role) })).filter(next => next.first).sort((x, y) => x.first.localeCompare(y.first))[0] : null;
    // A class with nothing replaced yet has no average of its own. Under it goes a sub-row with the average of the nearest class
    // before it in its line (Breaker: Tank), marked "Based on"
    const list = done.filter(r => r.role === name), basedOn = list.length ? null : line.slice(0, step).reverse().find(role => done.some(r => r.role === role)) || null;
    return { name, first: firstOf(name), replaced: list.length, days: list.length ? mean(list) : 0, basedOn, basedDays: basedOn ? mean(done.filter(r => r.role === basedOn)) : 0, retired: after || null };
  }).filter(row => row.first).sort((x, y) => Boolean(x.retired) - Boolean(y.retired) || (x.name === "Observer") - (y.name === "Observer") || x.first.localeCompare(y.first));
  const top = Math.max(...averages.map(row => Math.max(row.days, row.basedDays)), 1);
  // Who is closest to the usual lifespan of their class line. Classes nobody has been replaced in have nothing to compare with
  const watch = inPlace.map(r => {
    const line = done.filter(other => other.role === r.role);
    return { ...r, average: line.length ? mean(line) : 0 };
  }).filter(r => r.average || r.next).sort((x, y) => y.days / y.average - x.days / x.average);
  // Forecast: a character is expected to be replaced after the average life of their class, counted from their release.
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
    lasted: [t("Out"), t("Lasted the longest"), t("Lasted the shortest"), () => people(timelineGlobal ? globalLasted() : byLength)],
    place: [t("In place"), t("Longest in place, not replaced yet"), t("Shortest in place, not replaced yet"), () => people(placeListed)],
    group: [t(`By ${view.by || view.field}`), t(`Longest-lasting ${view.plural}, on average`), t(`Shortest-lasting ${view.plural}, on average`), () => groups.map(g => [menuIcon(view.dir, g.group), g.group, days(g.days)]), unranked.map(group => [menuIcon(view.dir, group), group, t("None yet")])],
    ...leaps.length ? { leap: ["Leap", leapBy[1], leapBy[2], () => people(leapBy[3])] } : {}
  };
  const rankKey = RANKINGS[timelineRank] ? timelineRank : "lasted", [, longTitle, shortTitle, rankRows, extra = []] = RANKINGS[rankKey];
  const asc = timelineOrder === "asc", rankTitle = (asc ? shortTitle : longTitle) + (rankKey === "lasted" && timelineGlobal ? t(", on Global dates") : "");
  // The top few by default; the whole list scrolls inside the box, so the page below stays where it is
  const rows = [...asc ? rankRows().reverse() : rankRows(), ...extra], more = rows.length > TL_RANKED;
  const shown = timelineRankAll ? rows : rows.slice(0, TL_RANKED);
  const rankMore = more ? `<button class="tl-more" type="button" data-tl-rank-all aria-expanded="${timelineRankAll}">${timelineRankAll ? t("Show top {n}", { n: TL_RANKED }) : t("Show all ({n})", { n: rows.length })}</button>` : "";
  const seg = (label, attr, list, on) => `<div class="tl-seg" role="group" aria-label="${esc(label)}">${list.map(([key, text]) => `<button class="tool${on === key ? " on" : ""}" type="button" ${attr}="${key}" aria-pressed="${on === key}">${esc(text)}</button>`).join("")}</div>`;
  const rankOpts = `<div class="tl-rank-opts">${rankKey === "leap" ? seg(t("Leap"), "data-tl-leapby", Object.entries(LEAP_BY).map(([key, [text]]) => [key, text]), timelineLeapBy) : rankKey === "lasted" ? seg(t("Dates"), "data-tl-dates", [["cn", t("Ongoing")], ["global", t("Global")]], timelineGlobal ? "global" : "cn") : "<span></span>"}${seg(t("Sort by"), "data-tl-order", [["desc", t("Longest")], ["asc", t("Shortest")]], timelineOrder)}</div>`;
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
  const leapPanel = leaps.length ? `<div class="tl-leapbox"><h3><i class="tl-leap-ico" aria-hidden="true"></i>${t("Time until Leap")}</h3><div class="tl-stats">${nextLeapStat}${stat(t("Average"), days(mean(leaps)), t("Average time from a frame's release to its Leap, over {n} frames", { n: leaps.length }), t("From release to Leap"))}${gap ? stat(t("Between Leaps"), days(gap), t("Average time from one Leap to the next"), t("From one Leap to the next")) : ""}${afterLeap.length ? stat(t("Lasted after Leap"), days(mean(afterLeap)), t("Average time from the Leap until replaced, over {n} replaced frames: {names}", { n: afterLeap.length, names: afterLeap.map(r => r.name).join(", ") }), t("From Leap until replaced")) : ""}</div></div>` : "";
  // Next frame of each class, estimated like the next Leap: the latest release of the class (an announced frame counts) plus the
  // average time between its releases. Only the class's own releases count; a retired class gets none
  const releaseRows = averages.filter(row => row.name !== "Vanguard").map(row => {
    if (row.retired) return { ...row };
    const own = reigns.filter(r => r.role === row.name), gaps = role => { const d = [...new Set(reigns.filter(r => r.role === role).map(r => r.date))].sort().map(dayNumber); return d.length > 1 ? (d.at(-1) - d[0]) / (d.length - 1) : 0; };
    const out = [...new Set(own.map(r => r.date))].sort().map(dayNumber);
    const every = out.length > 1 ? (out.at(-1) - out[0]) / (out.length - 1) : 0;
    const latest = own.sort((x, y) => y.date.localeCompare(x.date))[0];
    const expected = every ? out.at(-1) + Math.round(every) : 0;
    // With fewer than two releases there is no gap of its own: a sub-row borrows the gap of the nearest class before it in its line
    const basis = every ? null : roleLine(row.name).slice(0, roleLine(row.name).indexOf(row.name)).reverse().find(role => gaps(role)) || null;
    const basisEvery = basis ? gaps(basis) : 0;
    return { ...row, every, latest, expected, basis, basisEvery, basisExpected: basis ? out.at(-1) + Math.round(basisEvery) : 0, confirmed: latest && latest.start > today ? latest : null };
  });
  // One bar of the Next release tab: the class row, or the sub-row ("↳ Based on Tank") under a class with too few releases of its own
  const releaseBar = (row, { role = row.name, every, expected, sub = false }) => {
    const left = expected - today, since = Math.min(1, Math.max(0, 1 - left / every));
    const gap = `<span class="tl-nw">${t("every ≈ {n} days", { n: amount(Math.round(every)) })}</span>`;
    const note = sub ? [] : [row.confirmed ? t("after {name}, confirmed for {date}", { name: row.confirmed.name, date: longDate(row.confirmed.date) }) : t("Last: {name} ({date})", { name: row.latest.name, date: monthYear(row.latest.date) }), gap];
    const tip = [left > 0 ? "≈ " + monthYear(dayDate(expected)) : t("Past the estimate: a new frame should come soon"), t("Estimate: latest {role} release + average time between releases ({n} days)", { role: t(row.name), n: amount(Math.round(every)) })].join(" · ");
    const dim = timelineRole && row.name !== timelineRole ? " dim" : "";
    return `<div class="tl-average${sub ? " tl-based" : ""}${dim}${left > 0 ? "" : " late"}" title="${esc(tip)}">${sub ? '<em aria-hidden="true">↳</em>' : ""}${pic(roleArt(role))}<span>${sub ? esc(t("Based on {role}", { role: t(role) })) : esc(t(row.name))}<small>${sub ? gap : note.join(" · ")}</small></span><b>${left >= 90 ? t("in {span}", { span: span(left) }) + `<small>${days(left)}</small>` : left > 0 ? t("in {n} days", { n: amount(left) }) : t("{n} days late", { n: amount(-left) })}</b><i style="width:${(since * 100).toFixed(1)}%"></i></div>`;
  };
  const releaseRow = row => {
    if (row.retired) return `<div class="tl-average retired" title="${esc(t("Retired: no new {role} since the first {next} ({date})", { role: t(row.name), next: t(row.retired.role), date: monthYear(row.retired.first) }))}">${pic(roleArt(row.name))}<span>${esc(t(row.name))}<small>${t("replaced by {role}", { role: t(row.retired.role) })}</small></span><b>${t("No new frames")}</b><i style="width:0"></i></div>`;
    if (row.expected) return releaseBar(row, { every: row.every, expected: row.expected });
    const main = `<div class="tl-average${timelineRole && row.name !== timelineRole ? " dim" : ""}">${pic(roleArt(row.name))}<span>${esc(t(row.name))}<small>${t("Last: {name} ({date})", { name: row.latest.name, date: monthYear(row.latest.date) })}</small></span><b>${t("Not enough data")}</b><i style="width:0"></i></div>`;
    return main + (row.basis ? releaseBar(row, { role: row.basis, every: row.basisEvery, expected: row.basisExpected, sub: true }) : "");
  };
  // Class lifespan row: the line keeps only the facts; the pooled classes and the next estimated replacement go in the hover tip
  const lifeRow = row => {
    const next = nextOf(row.name);
    const tip = row.retired ? t("Retired: no new {role} since the first {next} ({date})", { role: t(row.name), next: t(row.retired.role), date: monthYear(row.retired.first) })
      : next ? t("Next: {when}", { when: when(next) }) : "";
    return `<div class="tl-average${timelineRole && row.name !== timelineRole ? " dim" : ""}${row.retired ? " retired" : ""}"${tip ? ` title="${esc(tip)}"` : ""}>${pic(roleArt(row.name))}<span>${esc(t(row.name))}<small>${t("Since {date} · {n} replaced", { date: monthYear(row.first), n: row.replaced })}${row.retired ? ` · ${t("replaced by {role}", { role: t(row.retired.role) })}` : ""}</small></span><b>${row.days ? spanDays(row.days) : t("Not enough data")}</b><i style="width:${(row.days / top * 100).toFixed(1)}%"></i></div>`
      + (row.basedOn ? `<div class="tl-average tl-based${timelineRole && row.name !== timelineRole ? " dim" : ""}"><em aria-hidden="true">↳</em>${pic(roleArt(row.basedOn))}<span>${esc(t("Based on {role}", { role: t(row.basedOn) }))}</span><b>${spanDays(row.basedDays)}</b><i style="width:${(row.basedDays / top * 100).toFixed(1)}%"></i></div>` : "");
  };
  // Classes that already left the meta (replaced by the next step of their line) stay hidden until asked for
  const retiredCount = averages.filter(row => row.retired).length, keep = row => timelineRetired || !row.retired;
  const classTabs = `<div class="tl-seg tl-classtabs" role="group" aria-label="${t("Class")}">${[["replaced", t("Class lifespan")], ["release", t("Next release")]].map(([key, text]) => `<button class="tool${timelineClassTab === key ? " on" : ""}" type="button" data-tl-classtab="${key}" aria-pressed="${timelineClassTab === key}">${esc(text)}</button>`).join("")}</div><p class="tl-classnote">${t(timelineClassTab === "release" ? "When the next frame of each class is expected, from how often they come out." : "How long a frame of each class stays on top before it is replaced.")}</p>`;
  // Filters are icons, with the name on hover. Clicking the one that is on turns it off
  const iconButton = (attr, on, art, label) => `<button class="tool ico${on ? " on" : ""}" type="button" ${attr} title="${esc(label)}" aria-label="${esc(label)}" aria-pressed="${on}">${art}</button>`;
  const groupFilters = `<button class="tool${timelineGroup ? "" : " on"}" type="button" data-tl-group="" aria-pressed="${!timelineGroup}">${t("All")}</button>${view.groups().filter(group => reigns.some(r => r.group === group)).map(group => iconButton(`data-tl-group="${esc(group)}"`, timelineGroup === group, menuIcon(view.dir, group), t(group))).join("")}`;
  const roleFilters = TL_ROLES.filter(role => rankReigns(view).some(r => r.role === role)).map(role => iconButton(`data-tl-role="${esc(role)}"`, timelineRole === role, pic(roleArt(role), 'alt=""'), t(role))).join("");
  return `<div class="tl-summary">
    <div class="tl-records">${forecastPanel}${leapPanel}${ranking}</div>
    <div class="tl-averages"><h3>${t(timelineClassTab === "release" ? "Next release by class" : "Average lifespan by class")}</h3>${classTabs}
      ${timelineClassTab === "release" ? releaseRows.filter(keep).map(releaseRow).join("") : `${averages.filter(keep).map(lifeRow).join("")}`}
    ${retiredCount ? `<button class="tl-more" type="button" data-tl-retired aria-expanded="${timelineRetired}">${timelineRetired ? t("Hide past classes") : t("Show past classes ({n})", { n: retiredCount })}</button>` : ""}
    </div>
  </div>
  <div class="tl-tools"><div class="tl-filters" role="group" aria-label="${esc(t(view.field === "effect" ? "Effect" : "Energy"))}">${groupFilters}</div><div class="tl-filters" role="group" aria-label="${t("Class")}">${roleFilters}</div>

    <div class="tl-optgroup" role="group" aria-label="${t("Show")}"><span class="tl-optlabel">${t("Show")}</span>${timelineTog("collab", "data-tl-collab", timelineCollabs, t("Show collab frames in the chart and in the Out and In place rankings"), "Collabs")}${timelineTog("vanguard", "data-tl-vanguard", timelineVanguards, t("Show Uniframes (Vanguard class) in the chart and in the Out and In place rankings"), t("Vanguards"))}${timelineTog("practical", "data-tl-practical", timelinePractical, t("In the chart and in the Out and In place rankings, count as replaced the frames the community stopped using, even with nothing newer of their kind"), t("Practical meta"))}${timelineTog("place", "data-tl-now", timelineNow, t("Only characters not replaced yet"), t("In place"))}</div></div>
  <div class="tl-zoombar"><span class="tl-zoom"><button class="tl-zoom-btn" type="button" data-tl-zoom="-1" title="${t("Zoom out")} (${timelineZoom}×)" aria-label="${t("Zoom out")}"${timelineZoom === TL_ZOOMS[0] ? " disabled" : ""}>${tlLens(false)}</button><button class="tl-zoom-btn" type="button" data-tl-zoom="1" title="${t("Zoom in")} (${timelineZoom}×)" aria-label="${t("Zoom in")}"${timelineZoom === TL_ZOOMS.at(-1) ? " disabled" : ""}>${tlLens(true)}</button>${timelineZoom > TL_ZOOMS[0] ? `<button class="tl-zoom-reset" type="button" data-tl-zoom="reset" title="${t("Reset zoom")} (${timelineZoom}×)">${t("Reset")}</button>` : ""}</span></div>
  ${timelineChart(view)}${timelineList(view)}${timelineSources(view)}`;
}
// The "Help" menu, so the top of the page goes straight to the data. One column, by priority: what each tab, filter, ranking and panel does,
// how to read the chart, the rule (with the class lines drawn as icons) and what the numbers count. The sources go at the foot of the page
function timelineNotes(view) {
  const link = (href, label) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  const list = lines => `<ul class="tl-notes">${lines.filter(Boolean).map(line => `<li>${line}</li>`).join("")}</ul>`;
  const block = (title, body, size) => `<section class="tl-help-block${size ? ` ${size}` : ""}"><h3>${t(title)}</h3>${body}</section>`;
  const role = name => `<span class="tl-help-role">${pic(roleArt(name), 'alt=""')}${esc(t(name))}</span>`;
  const lines = `<div class="tl-help-lines">${TL_LINES.map(([from, ...to]) => `<div>${role(from)}<span class="tl-help-arrow" aria-hidden="true">→</span>${to.map(role).join("")}</div>`).join("")}</div>`;
  const defs = items => `<dl class="tl-defs">${items.map(([name, text]) => `<div><dt>${name}</dt><dd>${text}</dd></div>`).join("")}</dl>`;
  const dot = color => `<i class="tl-dot" style="background:${color}" aria-hidden="true"></i>`;
  const group = t(view.field === "effect" ? "Effect" : "Energy");
  const rule = t(`A character counts as replaced when a new {rank}-Rank frame with the same ${view.rule} comes out. Breakers are the next step of Tanks, Amplifiers and Overlinkers of Supports, and Originators of Annihilators, so they replace them too.`, { rank: view.rank });
  return `<div class="tl-help">
    ${block("Tabs", defs([
      [esc(t("S-rank Energy")), t("Every S-Rank frame, grouped by Energy.")],
      [esc(t("S-rank Effect")), t("Every S-Rank frame, grouped by Effect. Frames with no Effect are left out.")],
      [esc(t("A-rank Energy")), t("Every A-Rank frame, grouped by Energy. There is no forecast of the next replacement for A-Rank.")]
    ]))}
    ${block("Filters", defs([
      [esc(group), t("Shows only one Energy (or Effect) in the chart. \"All\" clears it. Click the icon again to clear it too.")],
      [esc(t("Class")), t("Shows only one class in the chart. It also narrows the \"Next replacements\" cards.")],
      [`${tlLens(false)}${tlLens(true)}`, t("Zooms the chart up to 16×, to read the short reigns. Zooming in jumps to the newest end. Once zoomed, \"Reset\" appears: click \"Reset\" to go back to 1×.")],
      [`${dot("#7aa8ff")}Collabs`, t("Adds the collab frames to the chart and to the Out and In place rankings.")],
      [`${dot("#c084fc")}${esc(t("Vanguards"))}`, t("Adds the Uniframes (Vanguard class) to the chart and to the Out and In place rankings.")],
      [`${dot("#ff9f43")}${esc(t("Practical meta"))}`, t("Ends a frame's reign when the community stopped using it, not only when a newer one comes out. Those reigns carry a \"Practical\" tag.")],
      [`${dot("#6fcf8e")}${esc(t("In place"))}`, t("Hides the reigns that are over, leaving only the characters not replaced yet.")]
    ]), "tall")}
    ${block("Rankings and panels", defs([
      [esc(t("Next replacements, estimated")), t("Who is expected to be replaced next: the release day plus the average life of their class. It turns into \"Confirmed\" once the new frame is announced. S-Rank only.")],
      [esc(t("Time until Leap")), t("How long frames wait for their Leap, and when the next Leap is expected.")],
      [`${esc(t("Out"))} / ${esc(t("In place"))}`, t("\"Out\" ranks the frames already replaced by how long they lasted. \"In place\" ranks the ones still on top. Collabs, Vanguards and Practical meta change who is listed.")],
      [`${esc(t("Ongoing"))} / Global`, t("Only in \"Out\": counts the lifespans on the Chinese calendar or on the Global one.")],
      [esc(t("By Energy")), t("The average lifespan of each Energy (of each Effect, in the Effect tab).")],
      ["Leap", t("Times around the Leap: the wait from release, the gap between Leaps, or how long a frame lasted after its Leap.")],
      [`${esc(t("Longest"))} / ${esc(t("Shortest"))}`, t("Flips the order of the ranking.")],
      [`${esc(t("Class lifespan"))} / ${esc(t("Next release"))}`, t("Beside the rankings: how long a frame of each class stays on top, or when the next frame of each class is expected.")]
    ]))}
    ${block("Reading the chart", list([
      t("\"Free\" marks frames you can get without pulling."),
      t("◆ marks the day a frame got its Leap. Leap dates come from the {roadmap} of the Gray Raven wiki, and the time until Leap counts from the frame's release on the server shown.", { roadmap: link("https://grayravens.com/wiki/PGR_Roadmap/Past_Content", t("roadmap")) }),
      strong(t("**Click a filter icon again** to clear it."))
    ]))}
    ${block("The rule", `<p class="tl-rule">${rule}</p>${lines}`, "wide")}
    ${block("What counts", list([
      t("The averages and the estimates always count the same frames, with no collabs and no Uniframes. \"Collabs\", \"Vanguards\" and \"Practical meta\" only change who the chart and the \"Out\" and \"In place\" rankings show."),
      t("A Vanguard replaces the Attacker before it, like a Breaker replaces a Tank, and is replaced by the next Attacker or Vanguard of its Energy."),
      view.field === "effect" && t("Frames with no Effect are left out."),
      view.rank === "S" && t("The numbers above leave out the {gap}. The watch is a guide, not a release date.", { gap: t(TL_SKIP_NOTE()) }),
      view.rank === "S" && t("A replacement already announced counts in the averages, up to the release day of the new frame."),
      t("The \"Global\" switch of the \"Out\" ranking counts the same lifespans on the Global calendar. There, frames of a class that arrive on the same day count as one release, and the one released later in China replaces the other."),
      t("Practical meta ends the reign of Bianca: Stigmata, the Tanks Epitaph, Solacetune, Lucid Dreamer and Scire, and, with \"Vanguards\" on, Karenina: Ember when the frame that replaced them in teams came out. Other Breakers do not replace the Tanks before them, which teams kept using. It is a judgment of what teams use today, not a rule of the game.")
    ]))}
  </div>`;
}
// Where the dates come from, at the foot of the page
function timelineSources(view) {
  const link = (href, label) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  const lines = [
    t("Dates come from the {sheet} and the {wiki}, and follow the Chinese server, which every server now matches. The \"Global\" switch of the \"Out\" ranking uses the Global release dates of the Gray Raven wiki and of the Global Tickets Income sheet.", { sheet: link(CALC_SHEET, t("Tickets Income spreadsheet")), wiki: link(TL_CN_HISTORY, t("Chinese wiki")) }),
    view.rank !== "S" && t("The dates of A-Rank frames and collabs come from the Fandom wiki.")
  ];
  return `<section class="tl-sources"><h3>${t("Sources")}</h3><ul class="tl-notes">${lines.filter(Boolean).map(line => `<li>${line}</li>`).join("")}</ul></section>`;
}
const timelineSub = () => t("How long each frame stayed in the meta and how long it waited for its Leap, plus an estimate of the next frame and the next Leap. Dates follow the Chinese server, which every server now matches.");
const timelineTog = (cls, attr, on, tip, label) => `<button class="tool tog ${cls}${on ? " on" : ""}" type="button" ${attr} aria-pressed="${on}" title="${esc(tip)}">${label}</button>`;
function timelineHtml() {
  const tab = key => `<button class="tool${timelineView === key ? " on" : ""}" type="button" data-tl-view="${key}">${t(TL_VIEWS[key].name)}</button>`;
  return `<h1>${t("Meta Timeline")}</h1><p class="sub" id="timelineSub">${timelineSub()}</p>
  <div id="timeline"><div class="tl-top"><div class="calc-tabs">${tab("element")}${tab("effect")}${tab("elementA")}</div><details class="tl-how" id="timelineHow"><summary><span class="tl-how-q" aria-hidden="true">?</span>${t("Help")}</summary><div class="tl-how-body" id="timelineHowBody">${timelineNotes(TL_VIEWS[timelineView])}</div></details></div><div id="timelineBody">${timelineBody()}</div></div>`;
}
// The "How replacement works" menu closes when you click anywhere else
$("#main").addEventListener("click", e => { const how = $("#timelineHow"); if (how?.open && !how.contains(e.target)) how.open = false; });
$("#main").addEventListener("click", e => {
  const view = e.target.closest("[data-tl-view]"), group = e.target.closest("[data-tl-group]"), now = e.target.closest("[data-tl-now]");
  const collab = e.target.closest("[data-tl-collab]"), vanguard = e.target.closest("[data-tl-vanguard]"), zoom = e.target.closest("[data-tl-zoom]");
  const role = e.target.closest("[data-tl-role]"), rank = e.target.closest("[data-tl-rank]");
  const classTab = e.target.closest("[data-tl-classtab]"), order = e.target.closest("[data-tl-order]"), leapBy = e.target.closest("[data-tl-leapby]");
  const rankAll = e.target.closest("[data-tl-rank-all]"), practical = e.target.closest("[data-tl-practical]"), retired = e.target.closest("[data-tl-retired]"), dates = e.target.closest("[data-tl-dates]");
  if (!view && !group && !now && !collab && !vanguard && !zoom && !role && !rank && !classTab && !order && !leapBy && !rankAll && !practical && !retired && !dates) return;
  if (rankAll) timelineRankAll = !timelineRankAll;
  if (retired) timelineRetired = !timelineRetired;
  if (practical) timelinePractical = !timelinePractical;
  if (dates) timelineGlobal = dates.dataset.tlDates === "global";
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
  if (zoom) timelineZoom = zoom.dataset.tlZoom === "reset" ? TL_ZOOMS[0] : TL_ZOOMS[Math.max(0, Math.min(TL_ZOOMS.length - 1, TL_ZOOMS.indexOf(timelineZoom) + Number(zoom.dataset.tlZoom)))];
  $("#timelineBody").innerHTML = timelineBody();
  $("#timelineHowBody").innerHTML = timelineNotes(TL_VIEWS[timelineView]);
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
