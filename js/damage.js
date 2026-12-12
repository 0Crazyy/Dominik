// The panel of the damage calculator (DMG Calculator tab of a construct page): choices, results and their events.
// Loaded by loadDamage() in app.js after data/damage-formulas.js and data/damage-data.js, and only when DAMAGE_ENABLED is on.
// Still in development: tools/deploy.mjs leaves this file out of the published site (DRAFT_PATHS).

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
