#!/usr/bin/env node
// Writes a draft of data/team-effects-data.js: the effects of every Leader Skill, memory set, weapon, Weapon Harmony skill,
// weapon resonance and C.U.B. skill, one entry per sentence of the game's text, with a guessed kind and target.
// Run it with: node tools/team-effects-draft.mjs          (--all lists every guess, not only the new ones)
// Only sources missing from the file are added, marked draft: true. Reviewed entries (no draft) are never touched:
// fix kind/to by hand, then delete the draft mark. Comments inside TEAM_EFFECTS are lost when the file is written again,
// so notes go in the header at the top of the file.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const SITE = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(SITE, "data", "team-effects-data.js");
const read = file => readFileSync(join(SITE, file), "utf8");
const d = vm.runInNewContext(`${read("data/assets-data.js")}\n${read("data/skills-data.js")}\n;({ MEMORY_EFFECTS, WEAPONS, WEAPON_HARMONY, RESONANCE_EFFECTS, CUB_SKILLS, CUB_ACTIVE, LEADER_SKILLS, CHARACTER_SKILLS })`);

const HEADER = `/* Effects of a team's equipment, shown in the "Team Effects" box under the cards (Team Builder and team pages).
   Loaded with the Team Builder (loadEditor() in app.js); teamEffects() in editor.js reads it.
   text: a sentence of the game's text as it is in data/assets-data.js, without color marks. Never rewritten.
   kind: "passive" (always on) or "active" (not always on: set off by a skill, QTE, 3-Ping, entering battle, or only in a
     state such as Matrix or a target with an effect).
   to: "team" (the whole team, or the character in control), "self" (who wears it) or "enemy" (a debuff).
   buffs: the general buffs the sentence gives, summed in the box: { stat, value } plus flat: true (a number, not a %),
     class (only teammates of that class get it) and max (stacks up to that many times: the box counts all of them).
     A negative value is a debuff on the enemy. Left out: anything tied to one skill, damage dealt, healing, shields.
     Each value has to be written in the sentence (check-assets).
   draft: true = guessed by tools/team-effects-draft.mjs, not reviewed yet. Review it and delete the mark.
   Sources: leader by frame, memory by name and pieces (2, 4), weapon by weapon name, harmony by the signature weapon's
   name, resonance by name, cub by folder and skill index (as in CUB_SKILLS), class by frame (its "Class" skill in
   data/skills-data.js). A class buff's value may be written in another sentence of the same Class text ("regarded as
   Dark" uses the 20% of the sentence before it).
   "Element DMG" is the element of the frame that has the effect (the Amplifier's element), resolved on the page.
   The same buff of two frames of one class does not add up: the page keeps the highest (two Amplifiers give ATK +20%).
   Reductions on the enemy only renew, whatever applies them: the page keeps the strongest of each stat (in game, a Tank
     swapping to a Breaker leaves one "Extra DMG Reduction decreases").
   skill: the frame's other skills (data/skills-data.js), by frame, each entry with skill (its type) and, for rank skills,
     rank (the rank its level unlocks at: the card needs that rank) or leap: true (only with the Leap on the card). Rank
     skills keep their general buffs; the other skills only their reductions on the enemy.
   Notes: Limit Break, Matrix Outburst and Overload Signal only work on Vanguards (in-game menu of Camu: Crocotta); the Team
     Builder only offers them to Vanguards, so that is no condition here.
   Every Leader entry is passive: its class part is checked against each teammate. Adelyde's "Drk DMG" is Dark DMG. */
`;

const unmark = s => String(s).replace(/\[\/?[rb]\]/g, "");
// Short follow-ups ("Duration resets...", "CD for 8s.") belong to the sentence before them
const TAIL = /^(Duration|Triggering this|Repeated trigger|This effect|Can be stacked|Stacks? up|CD |Cooldown|No duration|Up to|Lasts|Effect(?:s)? (?:can|cannot))/i;
function sentences(text) {
  const out = [];
  for (const block of unmark(text).split(/\n+/)) {
    // A sentence ends after a word, a number or a bracket: "No. 21" and initials ("S.D.") stay whole, "10%.Increases" and
    // "ATK. Amplifiers" split
    for (const part of block.split(/(?<=(?:[a-z0-9%)]|[A-Z]{2})[.!?])\s*(?=[A-Z])/)) {
      const s = part.trim();
      if (!s) continue;
      if (out.length && (TAIL.test(s) || s.length < 25)) out[out.length - 1] += ` ${s}`;
      else out.push(s);
    }
  }
  return out;
}

const ACTIVE = /\b(upon|when|whenever|after|each time|every time|on QTE|casting|casts?|cast|3-pings?|pinging|pinged|pings?|deploy(?:ed|ment)?|entering|enters?|switched in|attacked|taking damage|being hit|parry|dodg(?:e|ing)|consum(?:e|es|ing)|attack(?:s|ing)|hit(?:s|ting)?|damaging|heal(?:s|ing|ed)?|restores?)\b/i;
const CLASSES = "Attacker|Tank|Amplifier|Support|Vanguard|Annihilator|Breaker|Originator|Overlinker";
// A condition wins over an action: "Attacking targets affected by Corruption" needs the Corruption
const CONDITION = new RegExp(String.raw`\bin Matrix\b|\bcarrying\b|\baffected by\b|\bif\b|\bHP (?:is )?(?:below|above|lower|higher)|\bwhile\b|\bduring\b|\bagainst\b|\bas an? (?:${CLASSES})|\b(?:${CLASSES})s\b|\ball (?:${CLASSES})`, "i");
const TEAM = new RegExp(String.raw`\ball (?:team )?members\b|\ball characters\b|\bthe team\b|\bteammates?\b|\ballies\b|\bConstruct in control\b|\bhealed target\b|\bof all\b|\bin the team\b|^All (?:${CLASSES})s'|^(?:${CLASSES})s\b`, "i");
const ENEMY = /\b(?:enem(?:y|ies)|target'?s?)\b[^.]*\b(?:Resistance|Rigidity|Immobiliz|Slow|reduc|Corrosion|Corruption|Vulnerab|Movement Speed)|\binflicts?\b|\bapplying\b/i;

function guess(text) {
  const kind = CONDITION.test(text) || ACTIVE.test(text) ? "active" : "passive";
  const to = TEAM.test(text) ? "team" : ENEMY.test(text) && !/\bdeal(?:s|ing)\b/i.test(text.split(/[,;]/)[0]) ? "enemy" : "self";
  return { kind, to, text, draft: true };
}
const draft = text => sentences(text).map(guess);

/* The general buffs of a sentence, as { stat, value, flat?, class?, max? }: a stat named in the text and the number the text
   gives it. Each value is a number written in the sentence (check-assets checks it). Left out: anything tied to one skill
   (Base DMG, a skill's Extra DMG, Active Skills), damage dealt, healing, shields, Energy and chances */
const STATS = [
  [/\b(?:all )?Elemental DMG\b/gi, () => "All Elemental DMG"],
  [/\bAll Resistances?\b|\ball Elemental Resistances?\b|\bElemental Resistances?\b/gi, () => "All Resistance"],
  [/\b(Physical|Fire|Ice|Lightning|Dark|Nihil) (?:DMG )?Resistance\b/g, (_, e) => `${e} Resistance`],
  // An Effect's own resistance ("Darkflow Resistance", Watanabe's Infernal Finality)
  [/\b(Ignition|Plasma Beam|Glaciation|Darkflow|Ultima Slash|Disruption|Raydiance) Resistance\b/g, (_, e) => `${e} Resistance`],
  [/\bExtra DMG Reduction\b/g, () => "Extra DMG Reduction"],
  [/\bExtra DMG(?: Bonus)?\b/g, () => "Extra DMG Bonus"],
  [/\b(?:Physical )?CRIT DMG\b/g, () => "CRIT DMG"],
  [/\bCRIT Rate\b/g, () => "CRIT Rate"],
  [/\b(Physical|Fire|Ice|Lightning|Dark|Nihil) (?:DMG|damage)(?: Bonus)?\b/g, (_, e) => `${e} DMG`],
  // "Dark and Ultima Slash damage": the element shares the word DMG with the effect after it
  [/\b(Physical|Fire|Ice|Lightning|Dark|Nihil) and (?=(?:Ignition|Plasma Beam|Glaciation|Darkflow|Ultima Slash|Disruption|Raydiance) (?:DMG|damage))/g, (_, e) => `${e} DMG`],
  [/\b(Ignition|Plasma Beam|Glaciation|Darkflow|Ultima Slash|Disruption|Raydiance) (?:DMG|damage)\b/g, (_, e) => `${e} DMG`],
  [/\b(?:Full |All )?ATK\b/g, () => "ATK"],
  [/\b(?:Physical )?DEF\b/g, () => "DEF"],
  [/\bDMG(?= of all\b)/g, () => "DMG"]
];
const NOT_GENERAL = /Base DMG|Active Skills?|% (?:of |max|maximum)|\bdeal(?:s|ing)?\s+(?:an additional\s+|up to\s+)?\d+%(?! more)|\b(?:for|inflict)\s+\d+%|skills?' |(?:DMG|Bonus) of (?!all\b|the team\b|allies\b)|'s (?:Extra|Base|final|Basic)|weapon|Energy|healing (?:amount|effect)|\bheals? (?:allies|for)|shield|Skill DMG|Speed|DMG taken|\bReduction of\b|DEF Reduction/i;
// A skill as the subject ("Ribbon Circuit deals 30% more Extra DMG", "Signature - Sunken Finale gains"): a bonus to that skill only.
// A frame ("Nanami: Starfarer gains") or a plain word ("The character", "Allies") is not
const SKILL_SUBJECT = /^(?:- )?((?:[A-Z][\w'’&]*)(?: (?:-|of|the|[A-Z][\w'’&]*))*) (?:deals?|gains?|grants?)\b/;
const GENERIC_SUBJECT = /:|^(?:The|This|That|Each|Every|All|Allies|Characters?|Members?|She|He|They|It|Her|His|Gains?|Grants?|Deals?|Increases?|When|After|Upon|While|During|If)\b/;
const ONE_CLASS = new RegExp(String.raw`\b(${CLASSES})s?\b`);
function buffsOf(e) {
  const out = [], max = Number(e.text.match(/stack(?:ed|ing|s)? up to (\d+) times/i)?.[1]) || 0;
  // Clauses: a part without a number joins the next one ("Fire DMG and Plasma Beam DMG ... by 10%")
  const parts = e.text.replace(/\.$/, "").split(/[;,]\s*|\s+and\s+|\s+as well as\s+/), clauses = [];
  let carry = "";
  for (const part of parts) {
    const joined = carry ? `${carry} and ${part}` : part;
    if (/\d/.test(part)) { clauses.push(joined); carry = ""; } else carry = joined;
  }
  // ...and one left at the end belongs to the clause before it ("5% more Dark DMG and Plasma Beam DMG")
  if (carry && clauses.length) clauses[clauses.length - 1] += ` and ${carry}`;
  // A clause with no verb of its own keeps the direction of the one before it ("is additionally reduced by 15% and Glaciation
  // Resistance by 15%")
  let lastSign = 1;
  for (const full of clauses) {
    // "...Darkflow Resistance by 40% instead of Scorching Invasion that reduces the target's Fire Resistance": what comes after
    // "instead of" is what was replaced; in "X that reduces Fire Resistance is changed to / becomes Y that reduces Ignition
    // Resistance by 30%" only what comes after the change counts
    const clause = full.replace(/\s+instead of\b.*$/i, "").replace(/^.*\b(?:is changed to|becomes)\b/i, "");
    if (NOT_GENERAL.test(clause)) continue;
    const subject = clause.match(SKILL_SUBJECT)?.[1];
    if (subject && !GENERIC_SUBJECT.test(subject)) continue;
    const percent = clause.match(/(\d+(?:\.\d+)?)%(?! chance)/), flat = !percent && clause.match(/\bby (\d+)(?![\d%.]|\s*(?:s\b|times|seconds))/);
    // 100% and more is a skill's damage ("up to 4050% Physical DMG", "cause 600% AOE Lightning DMG"), never a general buff
    if ((!percent && !flat) || Number(percent?.[1]) >= 100) continue;
    let rest = clause;
    const stats = [];
    for (const [re, name] of STATS) rest = rest.replace(re, (...m) => { stats.push(name(...m)); return " "; });
    if (!stats.length || (flat && !stats.every(s => ["ATK", "DEF"].includes(s)))) continue;
    // A verb that lowers: "reduces", "lowering", "decreases". Not the noun in "Extra DMG Reduction increases" (a defense of one's own)
    const sign = /\b(?:reduc(?:e|es|ed|ing)|lower(?:s|ed|ing)?|decreas(?:e|es|ed|ing))\b/i.test(clause) ? -1
      : /\b(?:increas|gain|grant|boost|raise|more)\w*/i.test(clause) ? 1 : lastSign;
    lastSign = sign;
    const cls = e.to === "team" && clause.match(ONE_CLASS)?.[1];
    for (const stat of [...new Set(stats)]) out.push({ stat, value: sign * Number((percent || flat)[1]), ...(flat ? { flat: true } : {}), ...(cls ? { class: cls } : {}), ...(max > 1 ? { max } : {}) });
  }
  return out;
}

/* The Class skills, reviewed by hand: few texts, shared by many frames. A sentence listed here is written as it is, without the
   draft mark; a new frame with one of these texts needs no review. [kind, to, buffs] */
const B = (stat, value, more = {}) => ({ stat, value, ...more });
const CLASS_REVIEWED = {
  // Attacker, Annihilator, Originator
  "Extra DMG Bonus increases by 20%.": ["passive", "self", [B("Extra DMG Bonus", 20)]],
  // Tank and Breaker (two spellings in the game)
  "Attacks reduce the target's Extra DMG Reduction by 20% for 5s.": ["active", "enemy", [B("Extra DMG Reduction", -20)]],
  "Attacks reduce targets' Extra DMG Reduction by 20% for 5s.": ["active", "enemy", [B("Extra DMG Reduction", -20)]],
  "- When any team member triggers Matrix, gains Hypermatrix Deduction for 4s.": ["active", "enemy", []],
  "During Hypermatrix Deduction, this effect is enhanced to 30% when caused by Breaker Omniframes.": ["active", "enemy", [B("Extra DMG Reduction", -30)]],
  // Support
  "Healing amount increases by 20%.": ["passive", "self", []],
  // Amplifier: the bonus goes to whoever switches in, so the whole team
  "All switched-in members gain an extra 20% ATK and 20% Elemental DMG Bonus of the Amplifier's element for 10s.": ["active", "team", [B("ATK", 20), B("Element DMG", 20)]],
  "All switched-in members gain an extra 10% ATK and 10% Elemental DMG Bonus of the Amplifier's element for 10s.": ["active", "team", [B("ATK", 10), B("Element DMG", 10)]],
  "All switched-in members gain an extra 20% ATK and 20% Elemental DMG Bonus of the Amplifier's element for 10s, as well as an extra 20% Raydiance DMG for 10s.": ["active", "team", [B("ATK", 20), B("Element DMG", 20), B("Raydiance DMG", 20)]],
  "If the team has the Glaciation effect, Helentine: Lacrimosa's corresponding element will be regarded as Ice.": ["active", "team", [B("Ice DMG", 20)]],
  "When there is the Joker's Mark, Lilith: Daemonissa's corresponding element will be regarded as Lightning.": ["active", "team", [B("Lightning DMG", 20)]],
  "If there is at least 1 Darkflow stack, Vera: Geiravor’s corresponding element will be regarded as Dark.": ["active", "team", [B("Dark DMG", 20)]],
  "If the team has the Ignition effect, Veronica: Aegis' corresponding element will be regarded as Fire.": ["active", "team", [B("Fire DMG", 20)]],
  // Overlinker (Adelyde)
  "All switched-in members gain 20% ATK and a 20% DMG Bonus matching the Overlinker's damage type for 10s.": ["active", "team", [B("ATK", 20), B("Element DMG", 20)]],
  "If the team carries the Ultima Slash effect, Adelyde's damage type is treated as Physical for this bonus.": ["active", "team", [B("Physical DMG", 20)]],
  "If the team has only one character across the Support, Amplifier, and Overlinker classes, triggering Matrix with any team members grants Overlink Ascension for 4s.": ["active", "team", []],
  "While Overlink Ascension is active, the team's Dark DMG Boost (All Sources) increases by 25%.": ["active", "team", [B("Dark DMG", 25)]],
  "If the team carries the Ultima Slash effect, the team's Physical DMG Boost (All Sources) increases by 25% instead.": ["active", "team", [B("Physical DMG", 25)]],
  // Annihilator and Originator: conversions, no number of their own
  "Elemental Resistance Reduction and DMG Increase applied by any member will become universally effective for all elements.": ["passive", "team", []],
  "Elemental Resistance Reduction and Elemental DMG Bonus effects applied by team members are converted into All Elemental Resistance Reduction and All Elemental DMG Bonus effects, respectively.": ["passive", "team", []],
  // Chaos: Nihil's Blessing lowers the damage of the member it picks; no buff
  "- When Chaos is in the team, if exactly one of the other members is a non-Nihil-type character, and is not an Attacker, Annihilator, or Vanguard, that character gains the Nihil's Blessing effect: They are treated as a Nihil-type character, and all Elemental DMG they deal is converted into Nihil DMG.": ["active", "team", []],
  "Their Base DMG efficiency against Equilibrium Field increases to 200%. 6 seconds after entry, that character enters Fading Wish State, reducing their DMG dealt by 40%. 10 seconds after entry, that character transitions into Dimming Mercy State, reducing their DMG dealt by 60%.": ["active", "team", []],
  "Leaving the field clears these States.": ["active", "team", []],
  // Vanguard
  "Gains 20% Extra DMG Bonus and a shield that absorbs DMG up to 20% of max HP for 10s when the character is deployed.": ["active", "self", [B("Extra DMG Bonus", 20)]],
  // Observer (Ishmael): each part needs the class the Observation Notes give
  "Gains different abilities based on Observation Notes:": ["active", "self", []],
  "- When Ishmael is Tank: Attacks reduce the target’s Extra DMG Reduction by 20% for 5s.": ["active", "enemy", [B("Extra DMG Reduction", -20)]],
  "- When Ishmael is Breaker: Attacks reduce targets' Extra DMG Reduction by 20% for 5s.": ["active", "enemy", [B("Extra DMG Reduction", -20)]],
  "When any team member triggers Matrix, gains Hypermatrix Deduction for 4s.": ["active", "enemy", []],
  "While Hypermatrix Deduction is active, this effect increases to 30% if it's triggered by the Observer.": ["active", "enemy", [B("Extra DMG Reduction", -30)]],
  "- When Ishmael is Amplifier: All switched-in members gain an extra 20% ATK.": ["active", "team", [B("ATK", 20)]],
  "Ishmael: Parhelion's DMG Bonus of the corresponding element increases by 20% for 10s.": ["active", "self", [B("Element DMG", 20)]],
  "- When Ishmael is Dark Overlinker: All switched-in members gain 20% extra ATK.": ["active", "team", [B("ATK", 20)]],
  "When there's only one Support/Amplifier/Overlinker on the team, all members gain Overlink Ascension for 4s upon triggering Matrix.": ["active", "team", []],
  "While Overlink Ascension is active, all team members gain 25% Nihil DMG Bonus from all sources.": ["active", "team", [B("Nihil DMG", 25)]]
};
const classEntry = text => CLASS_REVIEWED[text] ? (([kind, to, buffs]) => ({ kind, to, text, buffs }))(CLASS_REVIEWED[text]) : guess(text);

// What the game texts give, by source
const fresh = { leader: {}, memory: {}, weapon: {}, harmony: {}, resonance: {}, cub: {}, class: {} };
for (const [frame, skills] of Object.entries(d.CHARACTER_SKILLS)) {
  const skill = skills.find(([type]) => type === "Class");
  if (skill) fresh.class[frame] = sentences(skill[2]).map(classEntry);
}
/* The other skills of each frame (data/skills-data.js), in group "skill": from the rank skills (SS, SSS, SSS+) every sentence
   with a general buff, marked with the rank its level unlocks at ("Lv. 2: Unlocked at SS Rank"); from every other skill
   only the reductions on the enemy (Resistance, DEF, Extra DMG Reduction...). Leap skills are marked leap: true (only with the Leap on the card) */
const RANK_TYPES = { "SS-Rank": "SS", "SSS-Rank": "SSS", "SSS+ Rank": "SSS+" };
// Written many ways: "Lv. 1: Unlocked at S5 Rank", "Lv.2:", "Lv 3 —", "Level 1 – Unlocked at SSS3"
const RANK_LEVEL = /^(?:Lv\.? ?|Level )\d+\s*[:—–-]\s*Unlocked at (S{1,3}\d?\+?)(?: Rank)?\s*$/;
// The reductions a frame applies, by the name of their effect ("Scorching Invasion" → "Fire Resistance"), from every sentence
// of its skills that says "<Effect> (effect) that reduces ... <X> Resistance"
const RESIST = String.raw`(?:(?:Physical|Fire|Ice|Lightning|Dark|Nihil|Ignition|Plasma Beam|Glaciation|Darkflow|Ultima Slash|Disruption|Raydiance) Resistance|All Resistances?|(?:all )?Elemental Resistances?)`;
// Also "Turbulence Interference: Reduces enemies' Lightning Resistance". The stat is looked for only up to the next "reduc", so
// "Piercing Blow effect, reducing Physical DEF by 20%, and the Penetrating Pivot effect, reducing Physical Resistance" gives the
// Resistance to Penetrating Pivot, not to Piercing Blow
const EFFECT_REDUCES = new RegExp(String.raw`([A-Z][\w'’]*(?: [A-Z][\w'’]*)*)(?: effect)?(?:,|:)? (?:that |which )?(?:reduces|reducing|Reduces)\b(?:(?!reduc)[^.])*?\b(${RESIST})`, "g");
// "...Scorching Invasion increases by 10%" in its many spellings: "The effect of Watanabe: Epitaph's Scorching Invasion increases",
// "Infernal Finality's effect increases", "Penetrating Pivot effect increases", "The resistance reduction effect of Chain Fusion
// increases", "The Turbulence Interference effect inflicted by Vera: Garnet increases"
const EFFECT_GROWS = [
  /effect of (?:[A-Z][\w'’ ]*: [A-Z][\w'’ ]*['’]s )?([A-Z][\w'’]*(?: [A-Z][\w'’]*)*) increases by (\d+)%/g,
  /([A-Z][\w'’]*(?: [A-Z][\w'’]*)*?)(?:['’]s)? effect increases by (\d+)%/g,
  /The ([A-Z][\w'’]*(?: [A-Z][\w'’]*)*) effect inflicted by [^,.]+? increases by (\d+)%/g,
  // "The effects of Frost Corrosion and Coldstar Effect applied by Fortunaster increase by 10%" (Leia: Fortunaster)
  /effects? of ((?:[A-Z][\w'’]*(?: [A-Z][\w'’]*)*)(?: and [A-Z][\w'’]*(?: [A-Z][\w'’]*)*)*) (?:applied|inflicted|caused) by [^,.]+? increases? by (\d+)%/g,
  // "Scorching Invasion and Coiled Tempest effects increase by 10%" (Kamui: Aeternion)
  /((?:[A-Z][\w'’]*(?: [A-Z][\w'’]*)*)(?: and [A-Z][\w'’]*(?: [A-Z][\w'’]*)*)*) effects increase by (\d+)%/g,
  // "Effectiveness of Frost Corrosion inflicted by Lucid Dreamer increases by 10%" (Wanshi: Lucid Dreamer)
  /Effectiveness of ((?:[A-Z][\w'’]*(?: [A-Z][\w'’]*)*)(?: and [A-Z][\w'’]*(?: [A-Z][\w'’]*)*)*) (?:inflicted|applied|caused) by [^,.]+? increases? by (\d+)%/g,
  // "Resistance Reduction of Turbulence Interference and Scorching Invasion increases by 10%": every effect named
  /Resistance Reduction of ((?:[A-Z][\w'’]*(?: [A-Z][\w'’]*)*)(?: and [A-Z][\w'’]*(?: [A-Z][\w'’]*)*)*) increases by (\d+)%/g
];
const statOf = text => buffsOf({ text, to: "enemy" }).find(b => /Resistance$/.test(b.stat))?.stat
  || (text.match(new RegExp(RESIST))?.[0] || "").replace(/^(?:all )?Elemental Resistances?$|^All Resistances$/i, "All Resistance");
function skillEntries(skills) {
  const out = [], seen = new Set(), reduces = {}, levels = {};
  // First pass: what each effect reduces, and the rank of each level of the rank skills (for "[Passive - Siege Break Lv.1]")
  for (const [type, name, text] of skills) {
    let rank = RANK_TYPES[type] || "";
    for (const line of unmark(text).split("\n")) {
      const level = line.trim().match(RANK_LEVEL);
      if (level && RANK_TYPES[type]) (levels[name] ||= []).push(level[1]);
      for (const m of line.matchAll(EFFECT_REDUCES)) reduces[m[1]] ||= statOf(m[0]);
    }
    if (RANK_TYPES[type] && !levels[name]) levels[name] = [rank];
  }
  for (const [type, , text] of skills) {
    if (type === "Leader" || type === "Class") continue;
    // A rank skill in levels: each "Lv. n: Unlocked at X Rank" line starts a level. Levels add up, so the same sentence on two
    // levels counts twice (Watanabe's Scorching Invasion +10% at SS3 and again at SSS)
    let rank = RANK_TYPES[type] || "";
    for (const line of unmark(text).split("\n")) {
      const level = line.trim().match(RANK_LEVEL);
      if (level) { rank = level[1]; continue; }
      for (const s of sentences(line)) {
        const e = guess(s.replace(/^- /, "")), key = `${type}|${rank}|${e.text}`;
        if (seen.has(key)) continue;
        seen.add(key);
        // A Leap line tied to a level of a rank skill: "New Effect of [Passive - Siege Break Lv.1]" needs that level's rank
        // ("[Passive - Unyielding Breacher]" without a level: its first level)
        const tied = e.text.match(/\[Passive - ([^\]]+?)(?: Lv\.? ?(\d))?\]/), tiedRank = tied && levels[tied[1]]?.[Number(tied[2] || 1) - 1];
        e.buffs = buffsOf(e);
        if (!RANK_TYPES[type]) e.buffs = e.buffs.filter(b => b.value < 0);
        // "can further reduce ... by 5%", "by a further 10%": on top of the frame's own reduction. Not "is additionally reduced by
        // 15%" (Leia: Fortunaster's QTE) nor "additionally applies the Coldstar Effect": another skill applying the same effect,
        // which only renews it
        if (/\bfurther reduc|\bby a further\b/i.test(e.text)) e.buffs = e.buffs.map(b => b.value < 0 && /Resistance$/.test(b.stat) ? { ...b, adds: true } : b);
        // The frame's own reduction made stronger: adds to it ("adds"), whatever skill it is in
        for (const re of EFFECT_GROWS) for (const m of e.text.matchAll(re)) {
          for (const name of m[1].split(" and ")) {
            // The patterns have no left anchor and may start at a sentence word ("The Scorching Invasion"): drop leading words until a known effect name is left
            const words = name.replace(/['’]s$/, "").split(" ");
            let stat;
            for (let i = 0; i < words.length && !stat; i++) stat = reduces[words.slice(i).join(" ")];
            if (stat && !e.buffs.some(b => b.adds && b.stat === stat)) e.buffs.push({ stat, value: -Number(m[2]), adds: true });
          }
        }
        if (!e.buffs.length) continue;
        // Reductions are applied by using skills: active
        if (!RANK_TYPES[type] && e.kind === "passive") e.kind = "active";
        // "...and there is only one Tank/Breaker member in the team": the page counts them (solo: true)
        const SOLO = /\b(?:and |if )?(?:there is |has )?only (?:one|1) (?:Tank|Armor)\/Breaker member(?: in the team)?/gi;
        if (SOLO.test(e.text)) e.solo = true;
        const at = RANK_TYPES[type] ? rank : tiedRank || "";
        // The Resistance reductions follow the rules checked with the user in game (Watanabe: Epitaph: −25%, +10% at SS3 and at
        // SSS, the Leap's "instead of"; only the strongest prevails): written as reviewed. The rest stays a draft
        if (e.buffs.every(b => b.value < 0 && /Resistance$/.test(b.stat))) delete e.draft;
        out.push({ ...e, skill: type, ...(at ? { rank: at } : {}), ...(type === "Leap Skill" ? { leap: true } : {}) });
      }
    }
  }
  return out;
}
fresh.skill = {};
for (const [frame, skills] of Object.entries(d.CHARACTER_SKILLS)) {
  const list = skillEntries(skills);
  if (list.length) fresh.skill[frame] = list;
}
for (const [frame, [, text]] of Object.entries(d.LEADER_SKILLS)) fresh.leader[frame] = draft(text);
for (const [name, sets] of Object.entries(d.MEMORY_EFFECTS)) fresh.memory[name] = Object.fromEntries(sets.map((text, i) => [String((i + 1) * 2), draft(text)]));
for (const [, name, , , text] of d.WEAPONS) if (text && !fresh.weapon[name]) fresh.weapon[name] = draft(text);
for (const [weapon, [, text]] of Object.entries(d.WEAPON_HARMONY)) fresh.harmony[weapon] = draft(text);
for (const [name, text] of Object.entries(d.RESONANCE_EFFECTS)) fresh.resonance[name] = draft(text);
for (const [folder, skills] of Object.entries(d.CUB_SKILLS)) fresh.cub[folder] = skills.map(([, text], i) =>
  // The first skill of an Active C.U.B. is pressed by the player: active, on the enemy, whatever its words say
  i === 0 && d.CUB_ACTIVE.includes(folder) ? draft(text).map(e => ({ ...e, kind: "active" })) : draft(text));

const old = existsSync(OUT) ? vm.runInNewContext(`${readFileSync(OUT, "utf8")}\n;TEAM_EFFECTS`) : {};
// --redo-skills: write the skill group again from the texts (its entries are all drafts, guessed from skills-data.js)
if (process.argv.includes("--redo-skills")) delete old.skill;
const merged = {}, added = [];
for (const [group, sources] of Object.entries(fresh)) {
  merged[group] = { ...(old[group] || {}) };
  for (const [key, value] of Object.entries(sources)) {
    if (key in merged[group]) continue;
    merged[group][key] = value;
    added.push(`${group}/${key}`);
  }
}
// Every entry gets its buffs once; after that they are kept as they are, so a fix by hand stays
const allEntries = groups => Object.values(groups).flatMap(sources => Object.values(sources)).flatMap(v => Array.isArray(v) ? v.flat() : Object.values(v).flat());
// --refresh-drafts: work out the buffs of the entries still in draft again (after a fix to buffsOf); reviewed ones stay
const refresh = process.argv.includes("--refresh-drafts");
// (not the skill group: its reductions made stronger, "adds", come from the frame's other sentences; drop the group to redo it)
for (const e of allEntries(merged)) if (!e.buffs || (refresh && e.draft && !e.skill)) {
  e.buffs = buffsOf(e);
  // A skill that is not a rank skill only gives its reductions on the enemy (skillEntries)
  if (e.skill && !e.rank) e.buffs = e.buffs.filter(b => b.value < 0);
}
const gone = Object.entries(old).flatMap(([group, sources]) => Object.keys(sources).filter(key => !(key in fresh[group] || {})).map(key => `${group}/${key}`));

// One entry per line, so the file reads and diffs well
const entry = e => `{ kind: ${JSON.stringify(e.kind)}, to: ${JSON.stringify(e.to)}, text: ${JSON.stringify(e.text)}, buffs: ${buffList(e.buffs)}${["skill", "rank", "leap", "solo"].filter(k => e[k] !== undefined).map(k => `, ${k}: ${JSON.stringify(e[k])}`).join("")}${e.draft ? ", draft: true" : ""} }`;
const buffList = buffs => `[${buffs.map(b => `{ ${Object.entries(b).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join(", ")} }`).join(", ")}]`;
const list = (items, pad) => items.length ? `[\n${items.map(e => `${pad}  ${entry(e)}`).join(",\n")}\n${pad}]` : "[]";
const body = Object.entries(merged).map(([group, sources]) => `  ${group}: {\n${Object.entries(sources).map(([key, value]) => {
  const name = `    ${JSON.stringify(key)}: `;
  if (group === "memory") return `${name}{\n${Object.entries(value).map(([pcs, items]) => `      ${pcs}: ${list(items, "      ")}`).join(",\n")}\n    }`;
  if (group === "cub") return `${name}[\n${value.map(items => `      ${list(items, "      ")}`).join(",\n")}\n    ]`;
  return `${name}${list(value, "    ")}`;
}).join(",\n")}\n  }`).join(",\n");
writeFileSync(OUT, `${HEADER}const TEAM_EFFECTS = {\n${body}\n};\n`);

const count = allEntries(merged);
const drafts = count.filter(e => e.draft).length;
console.log(`OK  data/team-effects-data.js: ${added.length} fontes novas, ${count.length} efeitos, ${drafts} ainda em rascunho (draft: true).`);
if (gone.length) console.warn(`AVISO  fontes que não existem mais nos dados (apague à mão): ${gone.join(", ")}`);
const shown = b => `${b.stat} ${b.value > 0 ? "+" : ""}${b.value}${b.flat ? "" : "%"}${b.class ? ` (${b.class})` : ""}${b.max ? ` ×${b.max}` : ""}`;
if (process.argv.includes("--all")) for (const e of count.filter(e => e.draft)) console.log(`${e.kind.padEnd(11)} ${e.to.padEnd(5)} ${e.text}  =>  ${e.buffs.map(shown).join("; ") || "-"}`);
if (process.argv.includes("--buffs")) for (const e of count.filter(e => e.buffs.length)) console.log(`${e.kind.padEnd(11)} ${e.to.padEnd(5)} ${e.buffs.map(shown).join("; ").padEnd(40)} | ${e.text}`);
