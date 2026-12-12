// The BC Planner page (/calculator): the patch belt, the cards of each patch, the final balance, the events menu and their handlers.
// Loads when the page opens (calculatorPage in app.js). The model (patchResult, calcRun, calc, saveCalc, the income rules) and the helpers
// other pages use (calcPhone, calcMore, shortDate, passCost...) stay in app.js.

// What a pass gives, as small currency icons with amounts: on purchase, once a day, or over the Tactical Assessment levels
const coinIcon = key => { const c = CURRENCIES.find(c => c.key === key), name = esc(coinTip(c)); return `<span class="calc-mini" title="${name}">${pic(c.art, `alt="${name}"`)}</span>`; };
// Moved here from the model: only this page uses them
const whole = value => Math.max(0, Math.floor(Number(value)) || 0);
// "15,000 [BC]/[ticket] each": the cost of a copy and the currencies that pay it, as icons. A frame is paid in Construct Tickets when its rank is A
const frameTicket = patch => patch.rank === "A" ? "construct" : "limited";
const costNote = (n, currencies) => `<span class="calc-cost-note"><span class="calc-cost-amount">${amount(n)}</span><span class="calc-cost-icons">${currencies.join("/")}</span></span>`;
const eachCost = (n, ticket) => t("{n} each", { n: costNote(n, [coinIcon("bc"), coinIcon(ticket)]) });
const resourceEachCost = (n, currency) => t("{n} each", { n: costNote(n, [coinIcon(currency)]) });
const ODDS_METHOD = "https://wiki.warframe.com/w/User_blog:FINNER/Warframe_Expected_%26_Nearly_Guaranteed_Numbers_-_An_Explanation";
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
  { key: "resonance", name: "6★ Resonance", note: () => resourceEachCost(COST.resonance, "shard") },
  { key: "shards", name: "Frame shards", note: () => resourceEachCost(COST.frameShard, "voucher") }
];
// Each banner keeps its own count, and the Fate version of a pool counts apart
const pullKey = kind => fateOn(kind) ? `Fate ${kind}` : kind;
// The store sells packs, not loose cards, so this is the cheapest mix that reaches the amount
function packCost(rc, column) {
  const best = [0];
  for (let n = 1; n <= rc; n++) best[n] = Math.min(...RC_PACKS.map(pack => pack[column] + best[Math.max(0, n - pack[0])]));
  return best[rc];
}
const compactAmount = n => {
  const abs = Math.abs(n), sign = n < 0 ? "-" : "";
  if (abs < 100000) return amount(n);
  if (abs < 1000000) return `${sign}${Math.floor(abs / 1000).toLocaleString(loc("en-US"))}k`;
  return `${sign}${(abs / 1000000).toLocaleString(loc("en-US"), { maximumFractionDigits: 1 })}kk`;
};
const rcPrice = rc => rc ? t("≈ {usd} · {brl} on Codashop", { usd: packCost(rc, 2).toLocaleString(loc("en-US"), { style: "currency", currency: "USD" }), brl: packCost(rc, 1).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) }) : "";
// A patch that hasn't started: the same counts as patchTime, with all of it still ahead
function patchAhead(patch) {
  if (!patch.patch || patch.collab) return null;
  const start = dayNumber(patch.start), end = dayNumber(patch.end), days = end - start + 1, weeks = mondays(start, end);
  return { days, daysLeft: days, weeks, weeksLeft: weeks,
    cycles: FORTNIGHTLY.map(mode => { const total = fortnights(start, end, mode.reset); return { ...mode, total, left: total }; }) };
}
const pullsDone = () => calc.pullsBy[pullKey(calc.pullKind)] || 0;
const calcIcon = art => `<span class="calc-icon">${pic(art)}</span>`;
const numberBox = (attr, value, label, step = 1) => `<input type="number" inputmode="numeric" min="0" step="${step}" placeholder="0" ${attr} value="${whole(value) || ""}" aria-label="${esc(label)}">`;
// Add or subtract from a balance without doing the math elsewhere
const currencyGrid = (values, cell) => `<div class="calc-money">${CURRENCIES.map(c => `<div class="calc-coin">${calcIcon(c.art)}<small title="${esc(coinTip(c))}">${esc(t(c.name))}</small>${cell(c, values[c.key])}</div>`).join("")}</div>`;
const frameLink = name => CONSTRUCTS[name] ? `<a href="${characterHref(name)}">${esc(name)}</a>` : esc(name || t("Frame to be confirmed"));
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
  const income = patch.collab ? "" : `<div class="calc-incleft">${span ? `<p class="calc-label has-icon">${calcIcon(`${CALC_ART}/income-left.png`)}${t("Income left")}</p><ul class="calc-hint calc-left"><li>${calcIcon(`${CALC_ART}/mode-daily.png`)}<span class="calc-n">${t("{left} of {total}", { left: span.daysLeft, total: span.days })}</span><span>${t("days of dailies")}</span></li>${WEEKLY_MODES.map(({ name, art }) => `<li>${calcIcon(art)}<span class="calc-n">${t("{left} of {total}", { left: span.weeksLeft, total: span.weeks })}</span><span>${t("{name} resets", { name })}</span></li>`).join("")}${span.cycles.map(cycle => `<li>${calcIcon(cycle.art)}<span class="calc-n">${t("{left} of {total}", { left: cycle.left, total: cycle.total })}</span><span>${t("{name} resets", { name: cycle.name })}</span></li>`).join("")}</ul>${events.length && !patch.forecast ? `<button class="tool calc-events-open" type="button" data-events-open="${esc(calcId(patch))}">${t("Events List")}<span data-events-count></span></button>` : ""}` : ""}${levels}</div>`;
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
      out.textContent = compactAmount(left[key]);
      out.title = amount(left[key]);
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
// Keeps event completion and skip states in sync between patch cards and the event list
function syncEvents() {
  const counts = {};
  document.querySelectorAll("#calcEvents [data-ev-patch]").forEach(section => {
    const rows = [...section.querySelectorAll(".calc-ev:not(.ended):not(.carried)")], mark = row => calc.doneEvents[row.querySelector("[data-event]").dataset.event];
    const done = rows.filter(row => mark(row) === true).length, skipped = rows.filter(row => mark(row) === "skip").length;
    counts[section.dataset.evPatch] = { done, total: rows.length };
    section.querySelectorAll("[data-ev-set][data-event]").forEach(button => button.setAttribute("aria-pressed", calc.doneEvents[button.dataset.event] === (button.dataset.evSet === "skip" ? "skip" : true)));
    section.querySelector("[data-ev-count]").textContent = ` · ${t("{n} of {total} done", { n: done, total: rows.length })}${skipped ? t(", {n} skipped", { n: skipped }) : ""}`;
  });
  document.querySelectorAll("[data-events-count]").forEach(count => {
    const summary = counts[count.closest("[data-events-open]").dataset.eventsOpen];
    count.textContent = summary ? ` (${summary.done}/${summary.total})` : "";
  });
}
function calculatorHtml() {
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
  if (exportButton) exportPlanner(exportButton);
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
