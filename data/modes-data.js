// Game modes pages (/modes, /modes/<mode>) and the One-Time Rewards checklist (/one-time). Loaded only on those pages (loadModes() in app.js).
// Nothing here is invented: every value comes from the sources named in each block. A value that no source confirms is null,
// and the page shows "?". Names follow the GRAY RAVENS wiki when a spreadsheet spells them differently.
// Mode names, art, resets and addresses are not repeated here: they come from ROUND_MODES and MODE_PAGES in app.js (keys warzone, ppc, nrp, clash).

// Text of each mode page. body is Markdown, the same subset as the Updates posts (mdBlocks in app.js): ### subtitles,
// "- " lists, **bold**, *italic* and [links](https://...). Sources: the GRAY RAVENS wiki pages linked in "source"
const MODES_INFO = {
  warzone: {
    unlock: "Clear Normal Stage 3-12 of the Main Story",
    schedule: "Weekly, from Monday 5:00 UTC to Sunday 18:00 UTC",
    summary: "Endless waves against the clock in two zones a week, each with its own Environment Affix and Full-Realm Support. Players compete for the highest total score.",
    source: "https://grayravens.com/wiki/War_Zone",
    sections: [
      { title: "How it works", body: `- Players under level 80 play the **Intermediate** War Zone, which starts at the Scout grade. Level 80 and above play the **Advanced** War Zone, which starts at the Elite grade.
- Each week opens **two zones**. Each zone is a single challenge of endless waves with no score cap and an in-game limit of **2 minutes**, which Time Lag Calculation does not stop.
- Players in the Hero and Legend grades also unlock **Entropic Distortion**. Only the higher of its two scores counts towards the total.
- Every week also has a single **fluctuation level** for all zones, which sets how strong the enemies are. Higher grades face a higher fluctuation on average.` },
      { title: "Grades, Merit and Reputation", body: `- At the end of each week players are **promoted**, **kept** or **demoted** by their place in their group. Higher grades give more War Zone Influence and Trade Vouchers, and the top grades give cosmetics that last one week (Proof of a Hero, Legend Badge).
- **Merit** is used to reach Legend: it comes from the weekly ranking and grade, up to 100. With 100 Merit, placing No. 1 or No. 2 in Hero promotes to Legend.
- **Reputation** protects from demotion: 1 point for completing every challenge of the week, up to 2. Outside Legend, 2 points are spent by themselves to cancel a demotion.` },
      { title: "Weekly Black Cards", body: `Four weekly missions, reset on Monday, give Black Cards for taking part and for score. They do not depend on the ranking.
- Clear War Zone for the first time: **180** Black Cards
- Clear 2 War Zone for the first time: **120** Black Cards
- Collect 100,000 Personal Points: **180** Black Cards
- Collect 200,000 Personal Points: **120** Black Cards

The wiki lists base rewards. While the Global server catches up with CN, the game pays two or three times as much.` },
      { title: "War Shop", body: `War Zone Influence, from the weekly ranking and grade, buys:
- 6★ Memory Resonance Material Pick: one for 800, one for 1,200, then 2,000 each. The discounted prices reset every month.
- Leap Wafer Chip: 4 each
- Uniframe Single Crystal: 4 each
- One piece of every memory set (except event sets) a day, in a random slot: 500 for a 6★ piece, 160 for a 5★ piece` }
    ]
  },
  ppc: {
    unlock: "Commandant level 35 and Normal Story Mission 5-7",
    schedule: "Weekly, reset on Monday. 3 attempts a day from Monday to Friday, 9 a day on Saturday and Sunday",
    summary: "Boss fights scored on clear time and remaining HP. Three bosses a week, each with an affix that favors one team.",
    source: "https://grayravens.com/wiki/Phantom_Pain_Cage",
    // Read in the game on "date"; "wiki" names what came from the wiki instead (the source line at the end of the page)
    game: { date: "2026-12-03", wiki: "item names, boss Traits, Outlier, unlock and zones, daily attempts, score split, first shop prices, Intensive Battle, Black Card missions" },
    sections: [
      { title: "How it works", body: `- Four zones: **Basic** (below level 54), **Intermediate** (below level 80), **Advanced** (level 80 and above) and **Ultimate**, for players who scored at least 1,000,000 cumulative points in a single Advanced week.
- Below level 54 there are two bosses a week (6 challenges); every other zone has three (9 challenges).
- The week's bosses are drawn at random from the pool, with no boss twice in the same week.
- A team needs only one Construct ("Min unit: 1"); up to three can go in.
- Every Construct has **3 AP** a week. Saving a score costs 1 AP of each Construct used; discarding it costs nothing, so a fight can be repeated until the score is worth keeping.
- Each stage has a **5 minute** limit. Running out of time scores only the damage dealt and the remaining HP.
- **Auto Clear** works on Knight and Chaos, never on Hell, for a boss already cleared on that difficulty: it gives the best score ever made there and spends 1 AP of each Construct of that team.` },
      { title: "Difficulties and scoring", body: `Each boss has three difficulties, and each one doubles the maximum score of the one before. The score is split between damage dealt, remaining time and remaining HP; damage and HP make up about half of it.
- **Knight**: 62,500 (Ultimate: 93,000)
- **Chaos**: 112,500 (Ultimate: 186,000)
- **Hell**: 212,500 (Ultimate: 372,000)

A boss's **Progress** is the sum of its three difficulties: up to 387,500 a boss (1,162,500 for the week's three bosses), or **651,000** in Ultimate (**1,953,000** a week). Test and Elite were removed in Stars Ensnared.` },
      { title: "Ultimate zone and Intensive Battle", body: `- In Ultimate, "1 minute into combat, the team's Extra DMG Bonus begins to scale up": **50% after one minute**, and another 50% every 30 seconds after that, up to 300%.
- **Outlier**: bosses taken out of the weekly rotation. They can be fought at any time in the Ultimate Zone and cost no AP, so their achievements stay open. A boss that moves to Outlier starts over from no score.
- **Intensive Battle** opens after 1,800,000 cumulative points in an Ultimate week. One boss, three teams, each attempt with a different element boosted; the two best attempts count. It gives Phantom Pain Scars and ranking rewards, but no Black Cards.
- Advanced players who reach 1,000,000 points in a week get the permanent **Medal of Millions** badge.` },
      { title: "Weekly Black Cards", body: `Eight weekly missions, reset on Monday, give **400** Black Cards in all.
- Clear 1, 2 and 3 stages for the first time: **40** each
- Clear 4, 5 and 6 stages for the first time: **50** each
- Reach 200,000 and 400,000 Progress: **65** each

The wiki lists base rewards; while the Global server catches up with CN, the game pays two or three times as much. The weekly Progress rewards above add 20 Black Cards at 900,000 and 30 at 1,550,000 in Ultimate.` }
    ]
  },
  clash: {
    unlock: "Commandant level 80",
    schedule: "Every 14 days, taking turns with the Norman Revival Plan",
    summary: "Fifteen fights in a row with one fixed team: the characters carry what is left of them from one stage to the next.",
    source: "https://grayravens.com/wiki/Clash_Reflection",
    sections: [
      { title: "How it works", body: `- Each season lasts **14 days** and brings a new zone of **15 stages** (14 until Steering By Light), with its own enemies and up to 3 affixes per battle. Some affixes are only flavor text.
- One team, chosen at the start, cannot be changed. Equipment cannot be swapped between the battles of a series either, so having several memory sets and weapons leveled helps.
- **Low Power Zone** is for levels 80 to 89, **High Power Zone** for level 90 and above. The High zone has harder bosses and more rewards.
- Some past zones move to the **Spill Point** when their season ends.` },
      { title: "Rewards", body: `The stages give **Creation Operators**, which unlock rewards every 100:
- Every 100 Operators: 95 Special Support Tokens, except at 300, 800 and 1,300 (1 Harmony Accelerator each) and at 500, 1,000 and 1,500 (70 Event Construct R&D Tickets each)

Missions:
- **Basic Addition**, **Deep Addition** and **Superb Addition**: reach the time limit goal in one round once, twice and 3 times. Each gives 60 Trade Vouchers, 1 Harmony Accelerator and 15,000 Cogs.
- **Eternal Observation**: a 14-win streak gives the **Clash of Illusions** medal.` }
    ]
  },
  nrp: {
    unlock: "Commandant level 60",
    schedule: "Every 14 days, taking turns with Clash Reflection",
    summary: "Mines of three stages that need one to four built teams. The only source of Tantalum Ore, which buys C.U.B. parts.",
    source: "https://grayravens.com/wiki/Norman_Revival_Plan",
    sections: [
      { title: "How it works", body: `### Battle
- **Regular Battle**: players under level 85.
- **Pioneer Battle**: level 85 and above. Harder, with better rewards.
- The game picks it at the start of each cycle.

### Mines
- The goal is to clear a series of **Mines**, one after the other. Each Mine has:
  - 2 **Link Stages**: each gives an enemy buff to itself and to the Deep Hive until it is cleared.
  - 1 **Deep Hive**: clearing it clears the whole Mine and opens the next one.

### Stages
- A stage uses 1 to 4 teams.
- Leaving a stage keeps its progress; starting another stage erases it.

### Auto-clear
- Opens once all the Challenge Missions of a Mine are done:
  - Regular: the first three Mines.
  - Pioneer: the first four Mines.
- In Pioneer, Bollie Mine must first be cleared by hand with at most 50 Electricity.` },
      { title: "Buffs", body: `### Site Bonus
- Each team slot is a **Site** that gives **+30%** to one element.
- The elements without a Site in that cycle, and Nihil, get **+20%** in every slot.
- The Sites change each cycle.

### Energy Field and Energy Module
- Each team picks one of the six **Fields** (a base buff) and one of its three **Modules**.

### Add-ons (Electricity)
- **+50 ATK** per 10 points to a team, up to **2,500 ATK** for 500 Electricity.
- Each Mine has a **Battery Limit**.
- The Challenge Missions only pay when the **Deep Hive** is cleared with less than their limit.

### Perfect Tactics
- A buff for every team when:
  - all the teams deployed are full, and
  - the mean Battle Power of the members reaches the Mine's threshold.
- Each Add-on point adds 50 BP.

### Uniframes
- They get 30% less ATK for every Omniframe in their team, so they are not recommended here.` },
      { title: "Rewards", body: `### Tantalum Ore
- **1,000** for the first clear of each Link Stage.
- **3,000** for each Deep Hive.
- Clearing Mines gives most of it: up to **550,000** in all (600,000 with Cloud Island Mine).

### Challenge Missions
- Clear a Deep Hive with little Electricity. They give Black Cards and Hypertune Crystals:
  - Pioneer: up to **280** Black Cards, and the Elimination missions of Bollie, Cloud Island and Abyssal Mountain add 220 more.
  - Regular: up to **220** Black Cards.

### Elimination missions
- Clear each Deep Hive. They give C.U.B. R&D Tickets, 6★ Weapon Resonance Shards and Tantalum Ore.

### Support Character
- Earns Cogs when others borrow it, up to 24,000 a day.

The wiki lists base rewards; while the Global server catches up with CN, the game pays two or three times as much.` }
    ]
  }
};

// Norman Revival Plan in detail. Source: the game itself (Global, Pioneer Battle), read from screenshots on "checked": mines,
// stages and teams per stage, Battery Limits, Perfect Tactics, affixes, Energy Fields, Pioneer rewards and the Ore Shop.
// Texts are the game's, word for word (its typos too). Where a module text runs past the end of its box in the game, the
// end comes from the wiki, whose visible part matches. Regular Battle (not seen in game) comes from the wiki's tables.
// The reward items of the mode pages (Norman Revival Plan, Phantom Pain Cage), used as [key, amount] in their reward lists.
// Icons are the game's supply icons without the SUPPLY bar (rank draws the site's star bar over them). Black Cards, C.U.B.
// tickets and Shards reuse the Planner's art. Tantalum Ore is icontools/iconstronghold003 on Huaxu. Names follow the wiki.
// An item without art shows only its name
const MODE_ITEMS = {
  bc: { name: "Black Card", art: "assets/calculator/black-card.png" },
  cub: { name: "C.U.B. R&D Ticket", art: "assets/calculator/cub-ticket.png" },
  shard: { name: "6★ Weapon Resonance Shard", art: "assets/calculator/shard.png" },
  ore: { name: "Tantalum Ore", art: "assets/modes/norman-revival-plan/Tantalum.png" },
  htA: { name: "Hypertune Crystal α", art: "assets/modes/norman-revival-plan/items/Hypertune Crystal Alpha.png", rank: 3 },
  htB: { name: "Hypertune Crystal β", art: "assets/modes/norman-revival-plan/items/Hypertune Crystal Beta.png", rank: 4 },
  ocS: { name: "Support Overclock Bundle (S)", art: "assets/modes/norman-revival-plan/items/Support Overclock Bundle S.png", rank: 3 },
  ocL: { name: "Support Overclock Bundle (L)", art: "assets/modes/norman-revival-plan/items/Support Overclock Bundle L.png", rank: 4 },
  ssc: { name: "Support Skill Component", art: "assets/modes/norman-revival-plan/items/Support Skill Component.png", rank: 4 },
  star: { name: "Star of Revival", art: "assets/modes/norman-revival-plan/items/Star of Revival.png", rank: 5 },
  scar: { name: "Phantom Pain Scar", art: "assets/modes/phantom-pain-cage/items/Phantom Pain Scar.png", rank: 3 },
  sp: { name: "Skill Point", art: "assets/modes/phantom-pain-cage/items/Skill Point.png", rank: 3 },
  cogs: { name: "Cogs", art: "assets/modes/phantom-pain-cage/items/Cogs.png", rank: 3 },
  expM: { name: "EXP Pod (M)", art: "assets/modes/phantom-pain-cage/items/EXP Pod M.png", rank: 3 },
  expL: { name: "EXP Pod (L)", art: "assets/modes/phantom-pain-cage/items/EXP Pod L.png", rank: 4 },
  alloy: { name: "Major Overclock Alloy", art: "assets/modes/phantom-pain-cage/items/Major Overclock Alloy.png", rank: 4 },
  circuit: { name: "Memory Overclock Circuit II", art: "assets/modes/phantom-pain-cage/items/Memory Overclock Circuit II.png", rank: 4 },
  core: { name: "Weapon Overclock Core II", art: "assets/modes/phantom-pain-cage/items/Weapon Overclock Core II.png", rank: 4 },
  harmony: { name: "Harmony Accelerator", art: "assets/modes/phantom-pain-cage/items/Harmony Accelerator.png", rank: 6 },
  storm: { name: "Inver-Shard - Storm" },
  cageFighter: { name: "Cage Fighter" },
  cagedBeast: { name: "Caged Beast" },
  chief: { name: "Chief's Measure" }
};

// items: [key of MODE_ITEMS, amount]. Icons in assets/modes/norman-revival-plan/: Electricity is icontools/iconstronghold004
// on Huaxu, fields/ comes from atlas/uistronghold, items/ from the game's supply icons
const NRP_DATA = {
  patch: "A Comet's Afterglow",
  checked: "2026-12-03",
  source: "https://grayravens.com/wiki/Norman_Revival_Plan",
  // Perfect Tactics needs both: "The mean Battle Power of the members on the battlefield reaches <bp>" and "All teams deployed are full"
  perfectTactics: {
    orbs: "Gain 9 bonus Signal Orbs each time when a new character is switched into battle.",
    abyssal: "Every after character switch:\nCharacter on the field has permanent 20% Extra DMG Bonus (up to 200%)\nCharacter on the field gains Super Armor and a shield equal to 30% max HP within 15s."
  },
  // Affixes change every cycle: these are the ones of the cycle that opened on "affixCycle", seen in game on "checked" and not
  // yet confirmed by another source. Update them (and affixCycle) each cycle, or drop them if they can't be kept current.
  affixCycle: "2026-11-26",
  // stages: the two Link Stages, then the Deep Hive, each with its teams and affixes. A Link Stage's affix also buffs the
  // Deep Hive until that stage is cleared ("Neutralize Requirement" in the game). battery: Recommended Battery (all rewards)
  // and Battery Limit of the Electricity screen; Cloud Island and Abyssal Mountain have no recommended value.
  // elimination: reward for clearing the Deep Hive; challenges: Deep Hive cleared with no more than "max" System Electricity
  mines: [
    { name: "Southern Mine", bp: 3500, pt: "orbs", battery: [250, 500],
      stages: [
        { name: "Southern Cave", teams: 1, affixes: [["Assault 2", "Enemies gain 20% more Attack."]] },
        { name: "Southern Passage", teams: 1, affixes: [["Barrier 2", "Enemies have shields that absorb up to 25% of max HP before shattering."]] },
        { name: "Southern Deep Hive", teams: 1, affixes: [["Berserk 1", "The enemy's attacking desire increases by 33%. When dealing DMG, there is a 20% chance to deal 33% Extra DMG."]] }
      ],
      elimination: { pioneer: [["cub", 80], ["shard", 4], ["ore", 180000]], regular: [["cub", 60], ["shard", 2], ["ore", 140000]] },
      challenges: {
        pioneer: [{ max: 400, items: [["bc", 20], ["htA", 96], ["htB", 18]] }, { max: 250, items: [["bc", 30], ["htA", 96], ["htB", 18]] }],
        regular: [{ max: 400, items: [["bc", 30], ["htA", 96], ["htB", 18]] }, { max: 300, items: [["bc", 30], ["htA", 96], ["htB", 18]] }]
      } },
    { name: "Groening Mine", bp: 3500, pt: "orbs", battery: [250, 1000],
      stages: [
        { name: "Groening Passage", teams: 2, affixes: [["Radiation 2", "The enemy will deal Physical DMG equal to 2% of its ATK to nearby targets per second."]] },
        { name: "Groening Cliff", teams: 2, affixes: [["Flash 1", "The enemy will teleport toward the target every 10s."]] },
        { name: "Groening Deep Hive", teams: 2, affixes: [["Dynamic Calibration 1", "Th enemy recovers 1% of max HP per second. This effect is reduced from 1% to 0.4% for 2s after taking DMG."]] }
      ],
      elimination: { pioneer: [["cub", 80], ["shard", 5], ["ore", 150000]], regular: [["cub", 60], ["shard", 3], ["ore", 100000]] },
      challenges: {
        pioneer: [{ max: 400, items: [["bc", 50], ["htA", 192], ["htB", 30]] }, { max: 250, items: [["bc", 50], ["htA", 192], ["htB", 30]] }],
        regular: [{ max: 800, items: [["bc", 30], ["htA", 192], ["htB", 30]] }, { max: 600, items: [["bc", 50], ["htA", 192], ["htB", 30]] }]
      } },
    { name: "Stratum Mine", bp: 4000, pt: "orbs", battery: [50, 1000],
      stages: [
        { name: "Stratum Passage", teams: 2, affixes: [["High-Energy Rig", "Main Laser increases DMG by 30%."]] },
        { name: "Stratum Cliff", teams: 2, affixes: [["Fire Net", "2 beams of Secondary Lasers are generated on the field. They move closer to your units every 1s and has a fixed speed and DMG."]] },
        { name: "Stratum Deep Hive", teams: 2, affixes: [
          ["Berserk 2", "The enemy's attacking desire increases by 66%. When dealing DMG, there is a 40% chance to deal 33% Extra DMG."],
          ["Penetration", "Each time the enemy hits the player, player loses 3% DEF for 10s, stacking up to 10 times."],
          ["Light Punishment", "1 beam of Main Laser is generated on the field which tracks your units, and is enhanced every 30s. Enter Overload state 180s later, the enhancement interval reduces to 5s."]] }
      ],
      elimination: { pioneer: [["cub", 90], ["shard", 4], ["ore", 120000]], regular: [["cub", 50], ["shard", 3], ["ore", 70000]] },
      challenges: {
        pioneer: [{ max: 400, items: [["bc", 50], ["ocS", 6], ["ssc", 4]] }, { max: 50, items: [["bc", 50], ["ocL", 3], ["ssc", 5]] }],
        regular: [{ max: 800, items: [["bc", 30], ["ocS", 5], ["ssc", 4]] }, { max: 50, items: [["bc", 30], ["ocL", 3], ["ssc", 4]] }]
      } },
    { name: "Bollie Mine", bp: 5000, pt: "orbs", battery: [50, 1500],
      stages: [
        { name: "Bollie Passage", teams: 3, affixes: [["Hysteria", "Adds 10% of Extra DMG Bonus to all enemy units in field after each Dark Explosion (excluding itself)."]] },
        { name: "Bollie Cliff", teams: 3, affixes: [["Catalytic Unit", "After clearing this stage, the time for the first Dark Explosion unleashed from the Deep Hive's field unit delays to 28s."]] },
        { name: "Bollie Deep Hive", teams: 3, affixes: [
          ["Berserk 3", "The enemy's attacking desire increases by 100%. When dealing DMG, there is a 60% chance to deal 33% Extra DMG."],
          ["Agile", "The enemy's Movement Speed is increased."],
          ["Singularity", "26s after the start of the Battle, the field unit unleashes one Dark Explosion, shortening the next unleash interval by 2s, increasing DMG by 10%."]] }
      ],
      elimination: { pioneer: [["bc", 20], ["shard", 4], ["ore", 100000]], regular: [["cub", 30], ["shard", 2], ["ore", 20000]] },
      challenges: {
        pioneer: [{ max: 400, items: [["bc", 15], ["ocS", 6], ["ssc", 4]] }, { max: 50, items: [["bc", 15], ["ocL", 3], ["ssc", 5]] }],
        regular: [{ max: 1200, items: [["bc", 10], ["ocS", 5], ["ssc", 4]] }, { max: 900, items: [["bc", 10], ["ocL", 3], ["ssc", 4]] }]
      } },
    { name: "Cloud Island Mine", bp: 6000, pt: "orbs", battery: [null, 600], pioneerOnly: true,
      stages: [
        { name: "Cloud Island East Shore", teams: 4, affixes: [["War Drum α", "The assistant Primes provide the enemies with 2 buffs when on the field: Assult 3 and DMG Immunity 3"]] },
        { name: "Cloud Island North Shore", teams: 4, affixes: [["Undying", "The assistant Primes will revive 20s after death"]] },
        { name: "Cloud Island Deep Hive", teams: 4, affixes: [["Ruler", "There will be two more Primes on the field to assist the enemies in battle."]] }
      ],
      elimination: { pioneer: [["bc", 100], ["shard", 4], ["ore", 50000]] } },
    { name: "Abyssal Mountain Mine", bp: 8000, pt: "abyssal", battery: [null, 800], pioneerOnly: true,
      stages: [
        { name: "Abyssal Mountain Cave", teams: 4, affixes: [["Energy Resonance", "The energy accumulation efficiency of enemies is increased by 50%, and they will also gain 50% more energy from dealing DMG."]] },
        { name: "Abyssal Mountain Passage", teams: 4, affixes: [["Rippling Quake", "Enemies will deal higher Radiation DMG in the Overclocking State."]] },
        { name: "Abyssal Mountain Deep Hive", teams: 4, affixes: [
          ["Overloading Frequencies", "Enemies will accumulate energy over time. Once energy is full, they will enter the Overclocking State and gain the Rift Tunnel Effect. Enemies will gain bonus energy when they deal DMG and lose energy when they take DMG."],
          ["Rift Tunnel", "Enemies will gain Dominance and Radiation in the Overclocking State, ignore Matrix and deal continuous DMG to targets around them."]] }
      ],
      elimination: { pioneer: [["star", 1], ["bc", 100], ["shard", 4]] } }
  ],
  // Site Bonus (the user, in game, 2026-12-03): each team slot is a Site that gives +30% to one element. Physical, Fire,
  // Ice, Lightning and Dark each have a Site; the cycles pick some of them, and the elements left out get +20% in every
  // slot. Nihil has no Site and gets +20% in every slot. Not tied to a stage; the Sites change each cycle. The page shows
  // the icon of the element (assets/energy-type/). Text as in game, with a space after the comma; a name or text not known
  // yet is null ("?" on the page)
  sites: [
    { name: "Frail Site", element: "Physical", bonus: 30, effect: "Increases Physical DMG by 30%, Dark and Nihil DMG increases by 20%." },
    { name: "Combustible Site", element: "Fire", bonus: 30, effect: "Increases Fire DMG by 30%, Dark and Nihil DMG increases by 20%." },
    { name: "Frozen Site", element: "Ice", bonus: 30, effect: "Increases Ice DMG by 30%, Dark and Nihil DMG increases by 20%." },
    { name: "Conductible Site", element: "Lightning", bonus: 30, effect: "Lightning DMG increases by 30%, Dark and Nihil DMG increases by 20%." },
    { name: "Corroded Site", element: "Dark", bonus: 30, effect: null }
  ],
  // Elements with no Site, boosted in every slot: [element, %]
  everySite: [["Nihil", 20]],
  // The six Energy Fields (Team Preset › Energy Field); each team picks one Field and one of its three Modules.
  // Icons: assets/modes/norman-revival-plan/fields/<name>.png
  fields: [
    { name: "Constrict", effect: "30% chance to deal 125% DMG and stun the target for 3s after a 3-Ping. 10s cooldown. Cooldown is determined separately for each character.",
      modules: ["Deals 20% more DMG against stunned enemies.",
        "Every 20s, sets an enemy's left/right/back side as a weak point. DMG dealt to that weak point will increase by 50% for 10s.",
        "Extends Stun duration inflicted by Constrict to 5s, during which 25% of the DMG dealt to the stunned enemy will be accumulated. After you switch the member and land an attack (except for QTE), the accumulated DMG will be dealt to the target and reset."] },
    { name: "Recovery", effect: "Enters a \"Recovery\" state for 8s after a 3-Ping. Recover 1% HP every second. Cooldown is 15s and is determined separately for each character.",
      modules: ["When receiving lethal DMG, removes a \"Persist\" mark to negate the lethal DMG. When the mark exists, gains a DMG bonus based on current HP (18% up at 100% HP).",
        "Deployed members gain an Extra DMG bonus based on current HP (26% up at 100% HP).",
        "Deployed members gain a 30% Extra DMG bonus and lose HP per second. The longer they are on the field, the more HP they will lose per second. Switching members will reset this effect."] },
    { name: "Gravity", effect: "Enters an \"Overload\" state for 6s after a 3-Ping. Obtain 1 random Signal Orb and increase Movement Speed by 30%. Cooldown is 15s and is determined separately for each character.",
      modules: ["Gains an 8%/18%/25% Extra DMG bonus for 8s when moving more than 10/15/20m. Cannot be stacked. Switching members will reset the effect.",
        "Deployed members gain a 2% Extra DMG and DMG Reduction bonus for every 0.2s they stand still. Stacks up to 15 times. Moving will reset all stacks.",
        "When a member is on the battlefield, use an electromagnetic line to link with them and a random enemy. When at mid-range, our members take reduced DMG and the enemy takes increased DMG. At long-range, our members take increased DMG and the enemy takes reduced DMG. Vulnerability effect will fluctuate between +25% and -20%."] },
    { name: "Matrix", effect: "After a 3-Ping, inflict the target with \"Freeze\" (triggers once per second). Each stack decreases Movement Speed by 10%. After 5 stacks, trigger Matrix and remove stacks. Cooldown is 5s.",
      modules: ["35% of DMG dealt in Matrix will be inflicted on the target when Matrix ends. (Damage Reduction available)",
        "Pinging Signal Orbs in Matrix grants (number of Signal Orbs x 2)% (up to 24%) Extra DMG bonus to the whole team for 5s.",
        "Swapping members will explode all \"Freeze\" effects on enemies. Based on the number of stacks, deal 700%/850%/1100%/1400%/1800% Stat DMG equal to the entering member's ATK."] },
    { name: "Camouflage", effect: "Recovers Dodge Gauge by 200 after a 3-Ping.",
      modules: ["Each dodge grants an 18% Extra DMG bonus for 5s. Cannot be stacked. Duration will reset every time it is triggered.",
        "Each successful dodge grants a permanent 8% Extra DMG bonus. Stacks up to 3 times. All stacks reset when being hit.",
        "Switching members will fully restore the Dodge Gauge and grant an Extra DMG bonus of up to 25% based on the Dodge Gauge percentage for 10s."] },
    { name: "Turbulence", effect: "Generate a random number every 15s and gain the according effect: [0-24] DMG from spending Signal Orbs +30%; [25-49] Signature DMG +30%; [50-74] Basic Attack DMG +30%; [75-89] Trigger the above effect; [90-98] Character DMG -50%; [99] Deduct 100% HP from the current character.",
      modules: ["When dealing DMG, the DMG will fluctuate between 80% and 130%.",
        "Upon entering battle, the first three Turbulence effects will provide buffs and increase the effect to the original 150%.",
        "During battle, use a special form a buff calculation for switching members. Upon switching members, randomly receive 1-6 and increase the incoming member's DMG accordingly by up to 40%, resetting once it hits 21. The total number increases by 1 every 10s (switching members resets the timer)."] }
  ],
  modules: ["Stimulation", "Convergent", "Diversion"],
  // Ore Shop (Shop › Daily › Ore Shop): a "Booster Structural Part - <C.U.B.>" for every C.U.B., bought with Tantalum Ore.
  // S-rank: the first 60 of each part at 50% off, then 90 at 35% off, then full price (the user, in game, 2026-12-03)
  shop: {
    a: 50000,
    s: { full: 200000, tiers: [[60, 100000, 50], [90, 130000, 35], [null, 200000, 0]] },
    // Parts of one S-rank C.U.B. for each Evolution step from S, and the discounts above count per C.U.B. (the user, in game,
    // 2026-12-03). SS → SSS and SSS → SSS+: the Evolve Value of the Evolution screen (30/90 at SS, 120/180 at SSS; the user,
    // in game, 2026-12-03), one point per part. A step not known would be null, "?" on the page
    evolve: [["SS", 60], ["SSS", 90], ["SSS+", 180]]
  }
};

// How the enemies come in a War Zone zone: each zone of the week has one of these, in any pairing (two zones can share one).
// The game's own text, from Huaxu's record of every rotation since 2023-11-16. Since 2025-03-10 the game also words
// Crowd Battle as "Number Advantage" (same waves). The wiki's "Elite Challenge" is the game's Desperate Fight
const WARZONE_WAVES = [
  { name: "Desperate Fight", effect: "Only 1 enemy spawns per wave." },
  { name: "Duo Challenge", effect: "Only 2 Elite enemies spawn per wave." },
  { name: "Joint Operation", effect: "Refresh multiple Normal and Elite enemies." },
  { name: "Crowd Battle", also: "Number Advantage", effect: "3 or 6 normal enemies spawn in every wave." }
];

// Every War Zone area on the Global server: its effect as the game words it today, and the week it first came (Legend
// bracket of the NA server on Huaxu, https://huaxu.app/na/warzone/<rotation>/16, which records every rotation since 2023-11-16).
// patch: the Global patch running that week, confirmed by its update note (https://pgr.kurogame.net/news/<id>) when "note" is
// given. The five first areas were already in the game when Huaxu's records start: no week, no patch.
// entropicOnly: the area only comes in the third zone, Entropic Distortion (the others come in zones 1 and 2, and the five
// first ones also in Entropic Distortion). Nihil Floating Platform never comes in Entropic Distortion; Diffraction Void is its Nihil area there
const WARZONE_ZONES = {
  records: "2023-11-16",
  entropic: { patch: "Soaring Beyond", week: "2025-02-17", rotation: 377, note: 2169 },
  list: [
    { area: "Machine Factory", element: "Physical", effect: "Physical DMG greatly increases, Ultima Slash DMG slightly increases." },
    { area: "Cycle of Fire", element: "Fire", effect: "Fire DMG greatly increases, Ignition DMG slightly increases." },
    { area: "Laser Alloy", element: "Lightning", effect: "Lightning DMG greatly increases, Plasma Beam and Raydiance DMG slightly increases." },
    { area: "Shadow Forest", element: "Dark", effect: "Dark DMG greatly increases, Darkflow DMG slightly increases." },
    { area: "Crimson Frostland", element: "Ice", effect: "Ice DMG greatly increases, Glaciation DMG slightly increases." },
    { area: "Nihil Floating Platform", element: "Nihil", effect: "Nihil DMG increases.", patch: "Stars Ensnared", week: "2025-01-16", rotation: 368 },
    { area: "Diffraction Void", element: "Nihil", entropicOnly: true, effect: "Every 3 waves, enemies gain Equilibrium Field.", patch: "Soaring Beyond", week: "2025-02-24", rotation: 378, note: 2169 },
    { area: "Shattered Peak", element: "Physical", entropicOnly: true, effect: "Physical DMG slightly increases, Ultima Slash DMG greatly increases.", patch: "Shaper's Ripples", week: "2025-04-07", rotation: 384, note: 2393 },
    { area: "Vortex Barrier", element: "Lightning", entropicOnly: true, effect: "Lightning and Raydiance Effect DMG slightly increase, Plasma Beam DMG greatly increases.", patch: "Shaper's Ripples", week: "2025-04-14", rotation: 385, note: 2393 },
    { area: "Gelid Tower", element: "Ice", entropicOnly: true, effect: "Ice DMG slightly increases, Glaciation DMG greatly increases.", patch: "Dream Till the Timeless End", week: "2025-06-30", rotation: 396, note: 2835 },
    { area: "Molten Chasm", element: "Fire", entropicOnly: true, effect: "Fire DMG slightly increases, Ignition DMG greatly increases.", patch: "Lamento di Phantasma", week: "2025-08-11", rotation: 402, note: 2999 },
    { area: "Shadowed Rift", element: "Dark", entropicOnly: true, effect: "Dark DMG slightly increases, Darkflow DMG greatly increases.", patch: "Where Nightmares Dwell", week: "2025-11-17", rotation: 416, note: 3565 },
    // No update note names it: the patch is the one running on its first week
    { area: "Loop of Fire", element: "Fire", entropicOnly: true, effect: "Fire DMG greatly increases, Ignition DMG slightly increases.", patch: "Sightline Breach", week: "2026-01-05", rotation: 423 }
  ]
};

// Every Full-Realm Support (War Zone weather) the Global server has had, newest first. Source: Huaxu's record of each
// rotation (Legend bracket of the NA server, https://huaxu.app/na/warzone/<rotation>/16), from 2023-11-16: the game's text as
// last seen, the normal areas it came in, whether it came in Entropic Distortion (where it isn't tied to either area),
// its first and last week. element: by the game's icon for it. art: assets/modes/warzone/support/<art>.webp, the game's picture
// for it (several supports share one). frame and total: from the "PGR INFO" spreadsheet (tab "Warzone area and effects"):
// the Construct it came with and the most it adds up to; the supports the sheet doesn't have stay without them
const WARZONE_SUPPORTS = {
  patch: "A Comet's Afterglow",
  checked: "2026-11-29",
  records: "2023-11-16",
  source: "https://huaxu.app/na/warzone/current/16",
  sheet: "https://docs.google.com/spreadsheets/d/1bJnnC_xOSPB132GX17VS2KeKWhZz3cVBj36yY39OJ94",
  list: [
    { name: "Rending Edge", frame: "Karenina: Effulgence", element: "Physical", art: "Support 24", areas: ["Machine Factory"], entropic: true, first: "2026-08-24", rotation: 456, last: "2026-11-16", effect: "The character deals 80% more CRIT DMG for 15s after being switched in. Duration resets every time it is triggered.", total: "80% CRIT DMG" },
    { name: "Thunderous Dawn", frame: "Helentine: Lacrimosa", element: "Lightning", art: "Support 12", areas: ["Laser Alloy"], entropic: true, first: "2026-07-20", rotation: 451, last: "2026-11-16", effect: "Character gains a 30% Lightning DMG Bonus for 12s after entering the battlefield. Each 3-Ping additionally increases Lightning DMG by 10% for 8s, stacking up to 3 times.", total: "60% Lightning DMG" },
    { name: "Flame Resurged", frame: "Lucia: Inverse Crown", element: "Fire", art: "Support 12", areas: [], entropic: true, first: "2026-06-15", rotation: 446, last: "2026-11-23", effect: "Characters carrying Ignition Effect deal 30% more Fire DMG and 40% more Ignition DMG.", total: "30% Fire DMG, 40% Ignition DMG" },
    { name: "Rimed Adieu", frame: "Lucia: Inverse Crown", element: "Ice", art: "Support 23", areas: ["Crimson Frostland"], entropic: true, first: "2026-06-08", rotation: 445, last: "2026-11-23", effect: "Character gains a 60% Ice DMG Bonus for 15s after entering the battlefield. Duration resets every time it is triggered.", total: "60% Ice DMG" },
    { name: "Scorching Valor", frame: "Kamui: Aeternion", element: "Fire", art: "Support 12", areas: ["Cycle of Fire"], entropic: true, first: "2026-04-27", rotation: 439, last: "2026-11-09", effect: "The character deals 10% more Fire DMG for each Signal Orb pinged, stacking up to 6 times and lasting for 8s. Duration resets every time the effect is triggered.", total: "60% Fire DMG" },
    { name: "Raven's Dirge", frame: "Nirvatia: Dirge", element: "Nihil", art: "Support 24", areas: ["Nihil Floating Platform"], entropic: true, first: "2026-03-23", rotation: 434, last: "2026-07-20", effect: "Character deals 30% more Nihil DMG for 12s after entering the battlefield. After casting Signature Move, Nihil DMG increases by 30% for 12s.", total: "60% Nihil DMG" },
    { name: "Ruinous Trample", frame: "Rosetta: Arete", element: "Physical", art: "Support 25", areas: [], entropic: true, first: "2026-02-23", rotation: 430, last: "2026-03-09", effect: "Character deals 30% more Physical DMG for 12s after entering the battlefield. After casting orb skills, Ultima Slash DMG increases by 30% for 12s.", total: "30% Physical DMG, 30% Ultima Slash DMG" },
    { name: "Nightbound Engraving", frame: "Rosetta: Arete", element: "Dark", art: "Support 21", areas: ["Shadow Forest"], entropic: true, first: "2026-02-09", rotation: 428, last: "2026-11-23", effect: "Character gains a 60% Dark DMG Bonus for 12s after entering the battlefield.", total: "60% Dark DMG" },
    { name: "Riven Glacier", frame: "Wanshi: Lucid Dreamer", element: "Ice", art: "Support 23", areas: ["Crimson Frostland"], entropic: true, first: "2025-12-29", rotation: 422, last: "2026-05-18", effect: "Ice DMG increases by 30% for 8s after the character casts Signature. Each ping made increases Ice DMG by 10% for 8s. Max 3 stacks.", total: "60% Ice DMG" },
    { name: "Thunderstrike", frame: "Liv: Limpidity", element: "Lightning", art: "Support 19", areas: ["Laser Alloy"], entropic: true, first: "2025-11-17", rotation: 416, last: "2026-11-02", effect: "Lightning DMG increases by 30% for 8s after the character casts Signature. Each ping made increases Lightning DMG by 10% for 8s. Max 3 stacks.", total: "60% Lightning DMG" },
    { name: "Twilight Chasm", frame: "Liv: Limpidity", element: "Dark", art: "Support 21", areas: [], entropic: true, first: "2025-11-17", rotation: 416, last: "2026-10-19", effect: "The character deals 30% more Dark DMG and 40% more Darkflow DMG.", total: "30% Dark DMG, 40% Darkflow DMG" },
    { name: "Dragon's Bane", frame: "Veronica: Aegis", element: "Physical", art: "Support 25", areas: ["Machine Factory"], entropic: true, first: "2025-10-13", rotation: 411, last: "2026-04-06", effect: "Each time the character casts a Signal Orb Skill, CRIT DMG increases by 20% for 8s. Can be stacked up to 4 times.", total: "80% CRIT DMG" },
    { name: "Stellar Blaze", element: "Fire", art: "Support 12", areas: [], entropic: true, first: "2025-10-13", rotation: 411, last: "2025-11-03", effect: "Each time the character casts a Signal Orb Skill, Fire DMG increases by 15% and Ignition DMG increases by 20% for 8s. Can be stacked up to twice." },
    { name: "Shadows of Dusk", frame: "Bianca: Crepuscule", element: "Dark", art: "Support 21", areas: ["Shadow Forest"], entropic: true, first: "2025-09-22", rotation: 408, last: "2026-09-07", effect: "The character has 30% higher Dark DMG dealt for 12s after entering the battlefield. Each 3-Ping will increase the Dark DMG dealt by another 10%. The effect lasts 8s. Max 3 stacks.", total: "90% Dark DMG" },
    { name: "Purgatorial Fire", frame: "Dante", element: "Fire", art: "Support 12", areas: [], entropic: true, first: "2025-08-11", rotation: 402, last: "2026-06-01", effect: "The character deals 30% more Fire DMG and 40% more Ignition DMG.", total: "30% Fire DMG, 40% Ignition DMG" },
    { name: "Rapid Unsheathe", element: "Physical", art: "Support 25", areas: [], entropic: true, first: "2025-08-11", rotation: 402, last: "2025-09-29", effect: "The character deals 20% more Physical DMG. Upon entering the battlefield, the character deals 30% more Ultima Slash DMG, dropping to 15% after 12s." },
    { name: "Flame Dance", frame: "Vera: Geiravor", element: "Fire", art: "Support 12", areas: ["Cycle of Fire"], entropic: true, first: "2025-07-07", rotation: 397, last: "2026-03-16", effect: "All members' Fire DMG +50% for 23s when HP is below 40%.", total: "50% Fire DMG" },
    { name: "Harrowing Freeze", frame: "Alisa: Echo", element: "Ice", art: "Support 24", areas: [], entropic: true, first: "2025-06-30", rotation: 396, last: "2026-11-16", effect: "Character gains a 60% Glaciation DMG Bonus for 12s after entering the battlefield.", total: "60% Glaciation DMG" },
    { name: "Lucky Show Hand", element: "Dark", art: "Support 24", areas: ["Shadow Forest"], entropic: true, first: "2025-06-30", rotation: 396, last: "2025-12-29", effect: "Character gains a 10% Dark DMG Bonus for each 1 Signal Orb pinged, up to 60%, for 8s. Duration resets every time the effect is triggered." },
    { name: "Shattering Soprano", frame: "Selena: Pianissimo", element: "Physical", art: "Support 24", areas: ["Machine Factory"], entropic: true, first: "2025-06-30", rotation: 396, last: "2026-08-17", effect: "Character deals 80% more CRIT DMG for 12s after being switched in.", total: "80% CRIT DMG" },
    { name: "Paradox Annihilation", frame: "Luna: Oblivion", element: "Nihil", art: "Support 24", areas: ["Nihil Floating Platform"], entropic: true, first: "2025-05-26", rotation: 391, last: "2026-11-23", effect: "Character gains a 60% Nihil DMG Bonus for 18s after entering the battlefield.", total: "60% Nihil DMG" },
    { name: "Electro Overflow", element: "Lightning", art: "Support 18", areas: ["Laser Alloy"], entropic: true, first: "2025-04-21", rotation: 386, last: "2026-02-02", effect: "After casting a Signal Orb skill, Lightning DMG of the character increases by 20% for 8s, stacking up to 3 times. Duration resets every time it is triggered." },
    { name: "Hyper Charge", frame: "Lucia: Pyroath", element: "Lightning", art: "Support 12", areas: [], entropic: true, first: "2025-04-14", rotation: 385, last: "2026-11-09", effect: "The character deals 30% more Lightning DMG and 40% more Plasma Beam DMG. Meanwhile, gains 1 Red Orb every time when activating the Plasma Beam.", total: "30% Lightning DMG, 40% Plasma Beam DMG" },
    { name: "Blade Will", frame: "Hanying: Solacetune", element: "Physical", art: "Support 25", areas: [], entropic: true, first: "2025-04-07", rotation: 384, last: "2026-11-09", effect: "The character deals 5% more Physical DMG for each Signal Orb pinged, stacking up to 8 times and lasting for 8s. Duration resets every time the effect is triggered. The character Ultima deals 40% more damage through Ultima Slash.", total: "40% Physical DMG, 40% Ultima Slash DMG" },
    { name: "Thunderclap", frame: "Lucia: Pyroath", element: "Fire", art: "Support 12", areas: ["Cycle of Fire"], entropic: true, first: "2025-04-07", rotation: 384, last: "2026-09-21", effect: "The character deals 20% more Fire DMG for 8s every after a 3-Ping. This effect can stack up to 3 times. Duration resets every time the effect is triggered.", total: "60% Fire DMG" },
    { name: "Abrupt Blizzard", element: "Ice", art: "Support 23", areas: ["Crimson Frostland"], entropic: true, first: "2025-02-24", rotation: 378, last: "2025-12-22", effect: "Character gains a 60% Ice DMG bonus upon entering the battlefield. The bonus decreases to 20% in 12s." },
    { name: "Nightflyer's Tap", element: "Physical", art: "Support 25", areas: ["Machine Factory"], entropic: true, first: "2025-02-17", rotation: 377, last: "2025-06-16", effect: "After pinging a Signal Orb, the character's CRIT DMG increases by 80% for 6s." },
    { name: "Primary Stack", frame: "Ishmael: Parhelion", element: "Nihil", art: "Support 24", areas: ["Machine Factory","Nihil Floating Platform"], entropic: true, first: "2025-01-16", rotation: 368, last: "2026-11-02", effect: "Nihil DMG increases by 60% for 8s after the character casting Signature. Duration resets every time the effect is triggered.", total: "60% Nihil DMG" },
    { name: "Abyss of Tabula Akasha", element: "Ice", art: "Support 23", areas: ["Crimson Frostland","Machine Factory"], entropic: true, first: "2024-12-05", rotation: 356, last: "2025-11-03", effect: "Ice DMG increases by 30% after a 3-Ping. Lasts 8s. Can be stacked up to 2 times. Duration resets every time the effect is triggered." },
    { name: "Fiery Blossom", element: "Fire", art: "Support 22", areas: ["Crimson Frostland","Cycle of Fire","Shadow Forest"], entropic: true, first: "2024-11-04", rotation: 347, last: "2025-05-12", effect: "The character's Fire DMG increases by 60% for 8s after every 3-Ping. Duration resets every time it is triggered." },
    { name: "Depths of the Sea", element: "Dark", art: "Support 21", areas: ["Cycle of Fire","Shadow Forest"], entropic: true, first: "2024-08-22", rotation: 326, last: "2025-05-05", effect: "Every ping of the character will make them deal 25% more Dark DMG for 8s. Can be stacked up to 4 times." },
    { name: "Valley Echos", element: "Physical", art: "Support 20", areas: ["Crimson Frostland","Laser Alloy","Machine Factory"], entropic: true, first: "2024-07-18", rotation: 316, last: "2025-09-08", effect: "The character gains 80% CRIT DMG dealt for 8s every time when healed. Duration resets every time it is triggered." },
    { name: "Electro Rage", element: "Lightning", art: "Support 19", areas: ["Crimson Frostland","Cycle of Fire","Laser Alloy"], entropic: true, first: "2024-05-13", rotation: 297, last: "2025-03-31", effect: "Character gains an 80% Lightning DMG bonus for 8s every upon entering the battlefield." },
    { name: "Extreme Strike", element: "Physical", art: "Support 09", areas: ["Crimson Frostland","Machine Factory"], entropic: false, first: "2024-03-11", rotation: 279, last: "2024-05-02", effect: "Physical DMG by the Signature Move is guaranteed to be critical. Meanwhile, CRIT DMG Bonus increases by 200%." },
    { name: "Thunder Unbounded", element: "Lightning", art: "Support 18", areas: ["Cycle of Fire","Laser Alloy","Shadow Forest"], entropic: true, first: "2024-02-26", rotation: 275, last: "2025-09-29", effect: "When the character pings a Signal Orb of the same color as their last ping, they will deal 60% more Lightning DMG for 8s. Triggering this effect again will renew its duration." },
    { name: "Dark Regeneration", element: "Dark", art: "Support 13", areas: ["Crimson Frostland","Laser Alloy","Machine Factory","Shadow Forest"], entropic: false, first: "2024-02-01", rotation: 268, last: "2025-04-07", effect: "After healing, Dark DMG of Signature Moves is increased by 30% for both the healer and the healed unit." },
    { name: "Blazing Furnace", element: "Fire", art: "Support 08", areas: ["Cycle of Fire","Machine Factory"], entropic: false, first: "2024-01-29", rotation: 267, last: "2024-02-15", effect: "Every time upon dealing damage via Basic Attack, gains 5% Signature Move Extra DMG Bonus for 3s. Can be stacked up to 15 times. The duration will refresh whenever it is triggered." },
    { name: "Astral Atlas", element: "Ice", art: "Support 17", areas: ["Crimson Frostland","Cycle of Fire","Laser Alloy","Machine Factory","Shadow Forest"], entropic: false, first: "2024-01-22", rotation: 265, last: "2025-02-17", effect: "The character deals 15% more Ice DMG after a 3-Ping. Stacks up to 4 times. Lasts 8s. Duration resets every time the effect is triggered." },
    { name: "Azure Star", element: "Lightning", art: "Support 02", areas: ["Laser Alloy","Shadow Forest"], entropic: false, first: "2023-12-28", rotation: 258, last: "2024-01-15", effect: "After a blue orb ping, your character's Basic Attack gains 80% DMG for 6s. Additional triggers will refresh the duration." },
    { name: "Frost Lag Calculation", element: "Ice", art: "Support 03", areas: ["Crimson Frostland","Machine Factory"], entropic: false, first: "2023-12-25", rotation: 257, last: "2024-01-11", effect: "Upon entering the Matrix, 3-Pings will give your character 60% Extra DMG for 8s. Additional triggers will refresh the duration." },
    { name: "Surging Shadow", element: "Dark", art: "Support 01", areas: ["Cycle of Fire","Laser Alloy","Shadow Forest"], entropic: false, first: "2023-12-21", rotation: 256, last: "2024-07-15", effect: "3-Pings will give your character 15% Dark DMG for 8s (max 4 stacks). Additional triggers will refresh the duration." },
    { name: "Folding Blade", element: "Physical", art: "Support 05", areas: ["Laser Alloy","Machine Factory"], entropic: false, first: "2023-12-18", rotation: 255, last: "2024-01-04", effect: "Each ping increases your character gains 10% CRIT Rate and 20% CRIT DMG for 3s (max 10 stacks). Additional triggers will refresh the duration." },
    { name: "Fire of Enlightenment", element: "Fire", art: "Support 16", areas: ["Crimson Frostland","Cycle of Fire","Machine Factory","Shadow Forest"], entropic: false, first: "2023-12-14", rotation: 254, last: "2025-01-06", effect: "3-Pings performed within 8s after the character enters the battlefield deal 50% more Fire DMG." },
    { name: "Cold Frost", element: "Ice", art: "Support 06", areas: ["Crimson Frostland","Cycle of Fire","Laser Alloy","Shadow Forest"], entropic: false, first: "2023-11-30", rotation: 250, last: "2024-12-02", effect: "Upon entering the field, the character gains 60% Basic Attack Ice DMG Bonus and 20% 3-Ping Ice DMG Bonus for 8s." },
    { name: "Blazing Radiance", element: "Dark", art: "Support 14", areas: ["Crimson Frostland","Laser Alloy","Machine Factory","Shadow Forest"], entropic: true, first: "2023-11-27", rotation: 249, last: "2025-06-09", effect: "Basic Attack DMG increases by 15% for 8s upon a 3-Ping, stacking up to 4 times." },
    { name: "Thunderous Lightning", element: "Lightning", art: "Support 07", areas: ["Cycle of Fire","Laser Alloy","Machine Factory","Shadow Forest"], entropic: false, first: "2023-11-23", rotation: 248, last: "2025-04-14", effect: "Upon entering the field, the character gains 50% Lightning DMG Bonus for 3s and 30% Lightning DMG Bonus for 5s after casting the Signature Move." },
    { name: "Scarred Notion", element: "Physical", art: "Support 15", areas: ["Crimson Frostland","Laser Alloy","Machine Factory","Nihil Floating Platform"], entropic: true, first: "2023-11-20", rotation: 247, last: "2025-04-07", effect: "CRIT Rate and CRIT DMG increase by 30% and 100% for 10s after triggering Matrix." },
    { name: "Scorching Flame", element: "Fire", art: "Support 04", areas: ["Crimson Frostland","Cycle of Fire","Machine Factory","Shadow Forest"], entropic: true, first: "2023-11-16", rotation: 246, last: "2025-06-09", effect: "Each time you heal a target, your character gains 40% Fire DMG. Additional triggers will refresh the duration." }
  ]
};

// Ultimate Phantom Pain Cage bosses. The pool (list, the "Current" tab) and the Outlier bosses (archive) are the game's Boss
// Codex (Global, screenshots on "pool"). Sources of each field:
// - weakness: a name of ENERGY or EFFECT (icon from assets/energy-type or assets/effects), another word ("3-Ping"), or null.
// - affix and trait: the boss's Traits, word for word (typos too), from the wiki's affix table
//   (https://grayravens.com/wiki/Phantom_Pain_Cage/Bosses), minus the wiki's own notes in brackets. Falling Star: Powered's comes
//   from the game. Rosetta and Unknown Construct α have none on the wiki.
// - effect: what the affix does in numbers, from the "Ultimate Phantom Pain Cage" spreadsheet (credits: Fel, AhegaoCat, Acaxi,
//   Naively, Norman; tabs "Boss Data" and "Boss Stats").
// - stats, from the spreadsheet's "Boss Stats" tab (Ultimate): hp [Knight, Chaos, Hell]; def (flat DEF), res (Elemental
//   Resistance, %), sa (Super Armor) and edr (Extra DMG Reduction), each one number or [Knight, Chaos, Hell]; start: the
//   sheet's "Start Time" in seconds. null: the sheet doesn't have the boss. The Pseudo-Unwinged and Melinoe, which the sheet
//   doesn't have yet, come from Ravenpedia (https://ravenpedia.pages.dev/#/bosses; its Res 2,000 is 20%), without a Start
//   Time ("5.XX" there). Melinoe's Knight and Chaos HP there equal Overseer's, likely copied, so they are estimates instead
//   (hpEstimate, "~" on the page): her Hell HP times the share the recent bosses keep (Madam Monzano to The Pseudo-Unwinged:
//   Knight 13.79M and Chaos 20.69M of a 30M Hell, 45.97% and 68.97%), asked by the site's owner on 2026-12-04.
// The spreadsheet's groups (α, β, γ) are left out: the game no longer has them.
// art: file name in assets/modes/phantom-pain-cage/bosses/ (the Codex portraits, glb/image/uifubenbosssingle/bosssingletab<n> on Huaxu)
// note: a line under the card, for a boss not yet in the game (Margaret: unofficial translation of the CN test server
//   text, from Intelligence Center #47; portrait cropped from a screenshot of her menu banner, above the Knight box, until
//   the Codex art is on Huaxu).
// Order, newest first. list: by the patch that put the boss in the Ultimate Zone (CN dates, from the patch notes and the
// Bilibili wiki's 战双大事记): Margaret (next patch), The Pseudo-Unwinged 2026-06-02, Melinoe 2026-02-03, Overseer
// 2025-11-13, Chiko 2025-09-25, Ephialtes 2025-07-03, Falling Star: Powered 2025-05-22, Gwynplaine 2025-04-10, Veronica
// 2025-03-06, Madam Monzano 2025-01-23, Cradle 2024-09-26, Shorthalt 2024-07-11, Skych 2024-04-18, The Emperor 2024-02-01,
// Trailblazer before that (no notice names it). archive: the same, by debut, the CN date the boss entered the Ultimate
// Zone (same sources; ties keep the order they left in). debut null: no notice or wiki page found names it (Fu Shen,
// Lilith, Siren, Machiavelli, Pterygota Queen, Qu, Huaxu, Unknown Construct α, Gabriel, Musashi IX, Rosetta, Camu): those
// go last, in the order they left, last to leave first. Patches that
// moved each boss to the Outlier: docs/patch-notes-cn.md.
const PPC_BOSSES = {
  patch: "A Comet's Afterglow",
  checked: "2026-12-03",
  pool: "2026-12-03",
  source: "https://docs.google.com/spreadsheets/d/16z8o9xw3NUhSAymJIRtsWyQsxqEndpgYS4OCb1GYyAQ",
  wiki: "https://grayravens.com/wiki/Phantom_Pain_Cage/Bosses",  list: [
    { name: "Margaret", art: "Margaret", weakness: "Nihil", affix: "Steady-State Dissociation", trait: "Margaret enters the battle in a steady state she has constructed. Based on this trait, Nihil DMG received is increased significantly.", effect: null, stats: null, note: "Coming in the next patch. Unofficial translation of the CN test server text; the English name and trait may change." },
    { name: "The Pseudo-Unwinged", art: "The Pseudo-Unwinged", weakness: "Ice", affix: "Frost", trait: "The phenomenon of freezing expansion will occur at low temperatures. Ice DMG received is increased significantly.", effect: null, stats: { hp: [19200000, 28900000, 42000000], def: 1500, res: 20, sa: 0, edr: 0, start: null } },
    { name: "Melinoe", art: "Melinoe", weakness: "Dark", affix: "Corrosion", trait: "The internal structure has been corroded by excessively stored radiant energy. Dark DMG received is increased significantly.", effect: null, stats: { hp: [17467000, 26207000, 38000000], hpEstimate: [true, true, false], def: 1500, res: 20, sa: 0, edr: 0, start: null } },
    { name: "Overseer", art: "Overseer", weakness: "Lightning", affix: "Electrode", trait: "Electric shocks will overload the circuits and thus cause paralysis. Lightning DMG received is increased significantly.", effect: "Final Lightning DMG is doubled.", stats: { hp: [15230080, 23500000, 34363001], def: 1500, res: 20, sa: 0, edr: 0, start: 5.25 } },
    { name: "Chiko", art: "Chiko", weakness: "Physical", affix: "Frail", trait: "Cannot resist physical impacts after the structure is weakened. Physical DMG received is increased significantly.", effect: "Final Physical DMG is doubled.", stats: { hp: [13790000, 20690000, 30000000], def: 1500, res: 20, sa: 0, edr: 0, start: 5.15 } },
    { name: "Ephialtes", art: "Ephialtes", weakness: "Dark", affix: "Corrosion", trait: "The internal structure has been corroded by excessively stored radiant energy. Dark DMG received is increased significantly.", effect: "Final Dark DMG is doubled.", stats: { hp: [16092000, 24138000, 35000000], def: 1500, res: 20, sa: 0, edr: 0, start: 5.19 } },
    { name: "Falling Star: Powered", art: "Falling Star Powered", weakness: "Ultima Slash", affix: "Fragile Carapace", trait: "Powered's shell cannot resist physical impacts. Ultima Slash Effect DMG received is increased significantly.", effect: "Final Ultima Slash DMG is doubled.", stats: { hp: [13790000, 20690000, 30000000], def: 1500, res: 20, sa: 0, edr: 0, start: 5.19 } },
    { name: "Gwynplaine", art: "Gwynplaine", weakness: "Fire", affix: "Combustible", trait: "Easily ignited by high temperatures and causes huge explosions. Fire DMG received is increased significantly.", effect: "Final Fire DMG is doubled.", stats: { hp: [13790000, 20690000, 30000000], def: 1500, res: 20, sa: 0, edr: 0, start: 5.17 } },
    { name: "Veronica", art: "Veronica", weakness: "Plasma Beam", affix: "Plasmatic Corruption", trait: "Plasma Beam attacks can break through the defenses of Veronica's frame. Based on this, damage taken from Plasma Beam Effect will greatly increase.", effect: "Final Plasma Beam DMG is doubled.", stats: { hp: [13790000, 20690000, 30000000], def: 1500, res: 20, sa: 0, edr: 0, start: 5.17 } },
    { name: "Madam Monzano", art: "Madam Monzano", weakness: "Glaciation", affix: "Icy Erosion", trait: "The ice crystals generated will deeply erode the target. Based on this, DMG taken from Glaciation Effect will greatly increase.", effect: "Final Glaciation DMG is doubled.", stats: { hp: [13790000, 20690000, 30000000], def: 1500, res: 20, sa: 0, edr: 0, start: 5.17 } },
    { name: "Cradle", art: "Cradle", weakness: "Lightning", affix: "Electrode", trait: "Electric shocks will overload the circuits and thus cause paralysis. Lightning DMG received is increased significantly.", effect: "Final Lightning DMG is doubled.", stats: { hp: [10110000, 15170000, 22000000], def: 1500, res: 20, sa: 0, edr: 0, start: 5.13 } },
    { name: "Shorthalt", art: "Shorthalt", weakness: "Fire", affix: "Combustible", trait: "Easily ignited by high temperatures and causes huge explosions. Fire DMG received is increased significantly.", effect: "Final Fire DMG is doubled.", stats: { hp: [10110000, 15170000, 22000000], def: 1500, res: 20, sa: 0, edr: 0, start: 5.30 } },
    { name: "Skych", art: "Skych", weakness: "Physical", affix: "Frail", trait: "Cannot resist physical impacts after the structure is weakened. Physical DMG received is increased significantly.", effect: "Final Physical DMG is doubled.", stats: { hp: [8280000, 12410000, 18000000], def: 1500, res: 20, sa: 0, edr: 0, start: 5.50 } },
    { name: "The Emperor", art: "The Emperor", weakness: "Ice", affix: "Frost", trait: "The phenomenon of freezing expansion will occur at low temperatures. Ice DMG received is increased significantly.", effect: "Final Ice DMG is doubled.", stats: { hp: [8280000, 12410000, 19000000], def: 1500, res: 20, sa: [39100, 53650, 73300], edr: 0, start: 5.25 } },
    { name: "Trailblazer", art: "Trailblazer", weakness: null, affix: "Steel-willed", trait: "Fight with all your might and passion is the greatest respect for your enemy.", effect: "No weakness: the affix is flavor text.", stats: { hp: [3150001, 4730001, 7000001], def: 1500, res: 20, sa: 0, edr: 0, start: 5.25 } }
  ],
  // The Codex's Outlier tab, newest debut first: bosses taken out of the weekly rotation, open at any time and with no AP cost
  archive: [
    { name: "Primal Projection", art: "Primal Projection", debut: "2024-12-19", weakness: "Dark", affix: "Corrosion", trait: "The internal structure has been corroded by excessively stored radiant energy. Dark DMG received is increased significantly.", effect: "Final Dark DMG is doubled.", stats: { hp: [12000000, 18000000, 27000000], def: 1500, res: 20, sa: 0, edr: 0, start: 5.17 } },
    { name: "Ballard", art: "Ballard", debut: "2024-02-01", weakness: "Fire", affix: "Combustible", trait: "Easily ignited by high temperatures and causes huge explosions. Fire DMG received is increased significantly.", effect: "Final Fire DMG is doubled.", stats: { hp: [7360000, 11030000, 17000000], def: 1500, res: 20, sa: [1188750, 1275250, 1392750], edr: 0, start: 5.50 } },
    { name: "Mutated Mechanoid: Madorea", art: "Mutated Mechanoid Madorea", debut: "2022-12-29", weakness: "Ice", affix: "Frost", trait: "The phenomenon of freezing expansion will occur at low temperatures. Ice DMG received is increased significantly.", effect: "Final Ice DMG is doubled.", stats: { hp: [3435010, 5265001, 7500001], def: 1500, res: 20, sa: [11450, 17550, 25000], edr: 0, start: 4.64 } },
    { name: "Iron Maiden: Phantom", art: "Iron Maiden Phantom", debut: "2022-12-29", weakness: "Lightning", affix: "Electrode", trait: "Electric shocks will overload the circuits and thus cause paralysis. Lightning DMG received is increased significantly.", effect: "Final Lightning DMG is doubled.", stats: { hp: [3750001, 5745001, 8190001], def: 1500, res: 20, sa: [12500, 19150, 27300], edr: 0, start: 5.17 } },
    { name: "Shark-speare [Dark]", art: "Shark-speare Dark", debut: "2022-09-29", weakness: null, affix: "Super Cute", trait: "Shark-speare is SUPER cute!", effect: "A special attack pattern after 25s, then -30% Extra DMG Reduction for 5s.", stats: { hp: [2295001, 3525001, 5010001], def: 1500, res: 20, sa: 0, edr: 0, start: 5.60 } },
    { name: "Hamlet", art: "Hamlet", debut: "2022-09-29", weakness: "3-Ping", affix: "Silence", trait: "3-Ping Basic Skill Attacks can impact Hamlet's internal program and based on this feature, increase all DMG taken by 15% every after Hamlet receives a 3-Pin Basic Skill Attack. Stacks up to 8 times.", effect: "All DMG taken increases by 15% every time Hamlet receives a 3-Ping (switch-ins too). Stacks up to 8 times.", stats: { hp: [2745001, 4215001, 6000001], def: 1500, res: 20, sa: [9150, 14050, 20000], edr: 0, start: 3.41 } },
    { name: "Moon Eater", art: "Moon Eater", debut: "2022-09-29", weakness: "Fire", affix: "Combustible", trait: "Easily ignited by high temperatures and causes huge explosions. Fire DMG received is increased significantly.", effect: "Final Fire DMG is doubled. At 20s its arm starts glowing: attacking it from behind during Matrix severs the limb and deals 3 HP bars (10% HP).", stats: { hp: [4347001, 6673501, 9499501], def: 1500, res: 20, sa: [48300, 74150, 105550], edr: 0, start: 3.30 } },
    { name: "Unknown Data Cluster", art: "Unknown Data Cluster", debut: "2022-07-08", weakness: "Physical", affix: "Frail", trait: "Cannot resist physical impacts after the structure is weakened. Physical DMG received is increased significantly.", effect: "Final Physical DMG is doubled. Takes more DMG below a certain HP.", stats: { hp: [2934001, 5154001, 8094001], def: 1500, res: 20, sa: 0, edr: 0, start: 4.98 } },
    { name: "Lamia", art: "Lamia", debut: "2022-03-10", weakness: "Basic Attack & Signature", affix: "Injured", trait: "Due to past experience and the demand for camouflage, Lamia's defense ability is also her fatal flaw. While camouflaged, Lamia will take increased DMG from Basic Attacks and Signature Moves.", effect: "Final Basic Attack and Signature Move DMG is 1.5 times.", stats: { hp: [2096501, 2796501, 3496501], def: 1500, res: 20, sa: [29950, 39950, 49950], edr: 0, start: 5.0 } },
    { name: "Voodoo", art: "Voodoo", debut: "2022-03-10", weakness: "Dark", affix: "Corrosion", trait: "The internal structure has been corroded by excessively stored radiant energy. Dark DMG received is increased significantly.", effect: "Final Dark DMG is doubled.", stats: { hp: [3775801, 5035801, 6295801], def: 1500, res: 20, sa: [44950, 59950, 74950], edr: 0, start: 5.37 } },
    { name: "Luna", art: "Luna", debut: "2021-09-30", weakness: "Fire", affix: "Combustible", trait: "Easily ignited by high temperatures and causes huge explosions. Fire DMG received is increased significantly.", effect: "Final Fire DMG is doubled.", stats: { hp: [2808751, 3746251, 4796251], def: 1500, res: 20, sa: [56175, 74925, 95925], edr: [749, 999, 1279], start: 8.22 } },
    { name: "Shark-speare", art: "Shark-speare", debut: "2020-11-26", weakness: null, affix: "Play Cute", trait: "Shark-speare thinks she is too strong for you. All she needs to do is play cute and go easy on you.", effect: "No weakness: the affix is flavor text.", stats: { hp: [1064071, 1536571, 1986391], def: 1500, res: 20, sa: [28150, 40650, 52550], edr: [563, 813, 1051], start: 3.20 } },
    { name: "Amberia", art: "Amberia", debut: "2020-11-26", weakness: "Lightning", affix: "Electrode", trait: "Electric shocks will overload the circuits and thus cause paralysis. Lightning DMG received is increased significantly.", effect: "Final Lightning DMG is doubled.", stats: { hp: [844501, 1219501, 1576501], def: 1500, res: 20, sa: [28150, 40650, 52550], edr: [563, 813, 1051], start: 4.72 } },
    { name: "Fu Shen", art: "Fu Shen", debut: null, weakness: "Physical", affix: "Frail", trait: "Cannot resist physical impacts after the structure is weakened. Physical DMG received is increased significantly.", effect: "Final Physical DMG is doubled.", stats: { hp: [4500001, 6750001, 10000001], def: 1500, res: 20, sa: 0, edr: 0, start: 5.26 } },
    { name: "Lilith", art: "Lilith", debut: null, weakness: "Dark", affix: "Corrosion", trait: "The internal structure has been corroded by excessively stored radiant energy. Dark DMG received is increased significantly.", effect: "Final Dark DMG is doubled.", stats: { hp: [5850001, 8780001, 13000001], def: 1500, res: 20, sa: 0, edr: 0, start: 5.24 } },
    { name: "Siren", art: "Siren", debut: null, weakness: "Lightning", affix: "Electrode", trait: "Electric shocks will overload the circuits and thus cause paralysis. Lightning DMG received is increased significantly.", effect: "Final Lightning DMG is doubled.", stats: { hp: [1923813, 2779263, 3592891], def: 1500, res: 20, sa: [25300, 36550, 47250], edr: [506, 731, 945], start: 5.40 } },
    { name: "Machiavelli", art: "Machiavelli", debut: null, weakness: "Ice", affix: "Frost", trait: "The phenomenon of freezing expansion will occur at low temperatures. Ice DMG received is increased significantly.", effect: "Final Ice DMG is doubled.", stats: { hp: [2140527, 3091027, 3995903], def: 1500, res: 20, sa: [28150, 40650, 52550], edr: [563, 813, 1051], start: 8.16 } },
    { name: "Pterygota Queen", art: "Pterygota Queen", debut: null, weakness: "Dark", affix: "Corrosion", trait: "The internal structure has been corroded by excessively stored radiant energy. Dark DMG received is increased significantly.", effect: "Final Dark DMG is doubled. With wings open: +15% Extra DMG Reduction, but -15% against attacks from behind. Breaking the wings ends it and weakens her: -30% Extra DMG Reduction.", stats: { hp: [1605677, 2318677, 2997453], def: 1500, res: 20, sa: [42225, 60975, 78825], edr: [563, 813, 1051], start: 3.22 } },
    { name: "Qu", art: "Qu", debut: null, weakness: "Physical", affix: "Frail", trait: "Cannot resist physical impacts after the structure is weakened. Physical DMG received is increased significantly.", effect: "Final Physical DMG is doubled.", stats: { hp: [1494187, 2159537, 2794471], def: 1500, res: 20, sa: 0, edr: [393, 568, 735], start: 6.15 } },
    { name: "Huaxu", art: "Huaxu", debut: null, weakness: "Ice", affix: "PRes+ · IRes-", trait: "Physical Resistance increased. Ice Resistance decreased.", effect: "+20% Physical Resistance, -40% Ice Resistance. Below 60% HP it enters Brilliance (+30% Extra DMG Reduction and a special attack), then Bleak: -500% Extra DMG Reduction for the next hit.", stats: { hp: [459901, 665101, 826201], def: [2556, 3696, 4591], res: [45.6, 57, 65.9], sa: [25550, 36950, 45900], edr: [2555, 3695, 4590], start: 3.83 } },
    { name: "Unknown Construct α", art: "Unknown Construct Alpha", debut: null, weakness: null, affix: null, trait: null, effect: "-90% Extra DMG Reduction against attacks from Rosetta, +90% in parry stance.", stats: { hp: [459901, 665101, 826201], def: [2556, 3696, 4591], res: [45.6, 57, 65.9], sa: 0, edr: [2555, 3695, 4590], start: 3.67 } },
    { name: "Gabriel", art: "Gabriel", debut: null, weakness: "Fire", affix: "Combustible", trait: "Easily ignited by high temperatures and causes huge explosions. Fire DMG received is increased significantly.", effect: "Final Fire DMG is doubled.", stats: { hp: [844501, 1219501, 1576501], def: 1500, res: 20, sa: [28150, 40650, 52550], edr: [563, 813, 1051], start: 5.80 } },
    { name: "Musashi IX", art: "Musashi IX", debut: null, weakness: null, affix: "FArmor", trait: "Only high Crit frames can break through its armor.", effect: "-50% Extra DMG Reduction against attacks from Tanks.", stats: { hp: [459901, 665101, 826201], def: [1023, 1479, 1837], res: [45.6, 57, 65.9], sa: [153300, 221700, 275400], edr: [2555, 3695, 4590], start: 3.90 } },
    { name: "Rosetta", art: "Rosetta", debut: null, weakness: null, affix: null, trait: null, effect: "-40% Extra DMG Reduction against attacks from within 3m.", stats: { hp: [459901, 665101, 826201], def: [2556, 3696, 4591], res: [45.6, 57, 65.9], sa: 0, edr: [2555, 3695, 4590], start: 7.03 } },
    { name: "Camu", art: "Camu", debut: null, weakness: "Dark", affix: "DRes-", trait: "Dark Resistance decreased.", effect: "-40% Dark Resistance. -30% Extra DMG Reduction against attacks from Kamui.", stats: { hp: [551881, 798121, 991441], def: [2556, 3696, 4591], res: [45.6, 57, 65.9], sa: 10000, edr: [2555, 3695, 4590], start: 5.33 } }
  ]
};

// Score of one Ultimate PPC fight by the second the boss falls (0 to 60). Source: the same spreadsheet, tab "Scoring 2".
// max: the sheet's MAX row. removed: difficulties taken out in Stars Ensnared (the wiki), kept because the sheet has them
const PPC_SCORE = {
  diffs: [
    { name: "Test", max: 21000, removed: true },
    { name: "Elite", max: 42000, removed: true },
    { name: "Knight", max: 93000 },
    { name: "Chaos", max: 186000 },
    { name: "Hell", max: 372000 }
  ],
  // perSecond[s] = [Test, Elite, Knight, Chaos, Hell] for a kill at s seconds
  perSecond: [
    [20925, 41850, 92700, 185401, 370802], [20850, 41701, 92402, 184804, 369608], [20776, 41552, 92104, 184209, 368418], [20702, 41404, 91808, 183616, 367232],
    [20628, 41256, 91512, 183025, 366050], [20554, 41109, 91218, 182436, 364872], [20481, 40962, 90924, 181849, 363698], [20408, 40816, 90632, 181264, 362528],
    [20335, 40670, 90340, 180681, 361362], [20262, 40525, 90050, 180100, 360200], [20190, 40380, 89760, 179521, 359042], [20118, 40236, 89472, 178944, 357888],
    [20046, 40092, 89184, 178369, 356738], [19974, 39949, 88898, 177796, 355592], [19903, 39806, 88612, 177225, 354450], [19832, 39664, 88328, 176656, 353312],
    [19761, 39522, 88044, 176089, 352178], [19690, 39381, 87762, 175524, 351048], [19620, 39240, 87480, 174961, 349922], [19550, 39100, 87200, 174400, 348800],
    [19480, 38960, 86920, 173841, 347682], [19410, 38821, 86642, 173284, 346568], [19341, 38682, 86364, 172729, 345458], [19272, 38544, 86088, 172176, 344352],
    [19203, 38406, 85812, 171625, 343250], [19134, 38269, 85538, 171076, 342152], [19066, 38132, 85264, 170529, 341058], [18998, 37996, 84992, 169984, 339968],
    [18930, 37860, 84720, 169441, 338882], [18862, 37725, 84450, 168900, 337800], [18795, 37590, 84180, 168361, 336722], [18728, 37456, 83912, 167824, 335648],
    [18661, 37322, 83644, 167289, 334578], [18594, 37189, 83378, 166756, 333512], [18528, 37056, 83112, 166225, 332450], [18462, 36924, 82848, 165696, 331392],
    [18396, 36792, 82584, 165169, 330338], [18330, 36661, 82322, 164644, 329288], [18265, 36530, 82060, 164121, 328242], [18200, 36400, 81800, 163600, 327200],
    [18135, 36270, 81540, 163081, 326162], [18070, 36141, 81282, 162564, 325128], [18006, 36012, 81024, 162049, 324098], [17942, 35884, 80768, 161536, 323072],
    [17878, 35756, 80512, 161025, 322050], [17814, 35629, 80258, 160516, 321032], [17751, 35502, 80004, 160009, 320018], [17688, 35376, 79752, 159504, 319008],
    [17625, 35250, 79500, 159001, 318002], [17562, 35125, 79250, 158500, 317000], [17500, 35000, 79000, 158001, 316002], [17438, 34876, 78752, 157504, 315008],
    [17376, 34752, 78504, 157009, 314018], [17314, 34629, 78258, 156516, 313032], [17253, 34506, 78012, 156025, 312050], [17192, 34384, 77768, 155536, 311072],
    [17131, 34262, 77524, 155049, 310098], [17070, 34141, 77282, 154564, 309128], [17010, 34020, 77040, 154081, 308162], [16950, 33900, 76800, 153600, 307200],
    [16890, 33780, 76560, 153121, 306242]
  ]
};

// Ultimate Phantom Pain Cage rewards, read from the game (Global) on "checked". Items: [key of MODE_ITEMS, amount], in the
// game's order. The amounts are what the game pays now, already two or three times the wiki's base values.
// weekly: the "Weekly Reward" window, cumulative Progress of the week (all ten milestones).
// achievements: "Ultimate - <boss> Challenge I" to "V", the same for every boss of the Codex's Ultimate Zone tab (the
// screenshots show Musashi IX; the site owner confirmed the rest). Progress is that boss's best Ultimate Progress.
// shop: the Phantom Pain Shop. Prices from the wiki (base 30; the first ten purchases cost less) match the game's discounts
const PPC_REWARDS = {
  checked: "2026-12-03",
  source: "https://grayravens.com/wiki/Phantom_Pain_Cage",
  weekly: [
    [50000, [["scar", 8], ["sp", 3], ["expM", 2], ["cogs", 3000], ["htA", 40]]],
    [150000, [["scar", 8], ["alloy", 1], ["cogs", 5000], ["htA", 48], ["htB", 10]]],
    [350000, [["scar", 10], ["circuit", 1], ["expM", 2], ["cogs", 10000], ["htA", 48]]],
    [650000, [["scar", 16], ["core", 1], ["cogs", 20000], ["htA", 60], ["htB", 10]]],
    [900000, [["scar", 6], ["bc", 20], ["ssc", 20], ["htA", 12], ["htB", 5]]],
    [1250000, [["scar", 8], ["storm", 1], ["expL", 1], ["cogs", 30000], ["htA", 56]]],
    [1550000, [["scar", 8], ["bc", 30], ["htA", 16], ["htB", 5]]],
    [1750000, [["scar", 8], ["sp", 6], ["htA", 24], ["htB", 5], ["cageFighter", 1]]],
    [1800000, [["scar", 8], ["htA", 32], ["htB", 5], ["cagedBeast", 1]]],
    [1850000, [["chief", 1]]]
  ],
  // Cumulative Progress that opens Intensive Battle
  intensive: 1800000,
  achievements: [
    ["I", 48000, [["cogs", 3000], ["scar", 5]]],
    ["II", 128000, [["cogs", 5000], ["scar", 10]]],
    ["III", 240000, [["cogs", 7500], ["scar", 15]]],
    ["IV", 480000, [["cogs", 10000], ["scar", 20]]],
    ["V", 580000, [["cogs", 15000], ["scar", 25]]]
  ],
  // tiers: [purchases, Scars each]; null purchases = no limit. full: the price the game shows struck through.
  // Icon: rank (assets/rank/<rank>.png) or art (a key of MODE_ITEMS)
  shop: [
    { name: "S-Rank Omniframe", rank: "S", item: "Inver-Shards of an S-Rank Omniframe you own", full: 30, tiers: [[10, 10], [20, 20]] },
    { name: "A-Rank Omniframe", rank: "A", item: "Inver-Shards of an A- or B-Rank Omniframe you own", full: 30, tiers: [[10, 5], [null, 10]] },
    { name: "Weapon Harmony", item: "Harmony Accelerator", art: "harmony", tiers: [[null, 25]], note: "A Weapon Harmony takes 25: 625 Scars." }
  ]
};

// Intensive Battle (the Onslaught of the CN notices), from screenshots of the game (Global) on "checked".
// The boss and the affixes change every week: these are the ones of the week that opened on "week". Update them (and week)
// each week, or drop them if they can't be kept current.
// - affixes: name and text word for word; weakness as in PPC_BOSSES; modules: [icon in intensive/, text, Progress bonus %].
//   Icons cropped from the screenshots: assets/modes/phantom-pain-cage/intensive/<icon>.png
// - pool: the Intensive Battle Boss Overview, in its order (names of PPC_BOSSES, or with their own art in bosses/).
//   The screenshots may not show the end of the list.
// - ranking: the Weekly Reward by ranking bracket; the brackets above 10% weren't in the screenshots.
const PPC_INTENSIVE = {
  checked: "2026-12-03",
  week: "2026-11-30",
  boss: "Frenzied Huaxu",
  affixes: [
    { name: "Frostbound Chasm V", icon: "frostbound-chasm", weakness: "Ice", text: "For each orb pinged, significantly increases Ice DMG taken by the Boss for 10s, stacking up to 3 times. Duration resets every time it is triggered.",
      modules: [["module-except-ice", "Boss takes reduced DMG from all sources except Ice.", 15.5], ["module-boss-hp", "Boss HP increases by 50%.", 9.5]] },
    { name: "Thunderstrike Tempest IV", icon: "thunderstrike-tempest", weakness: "Lightning", text: "Dealing Lightning DMG grants a Lightning Shield. When the shield stacks to its maximum, it will automatically detonate, significantly increasing Lightning DMG dealt to the boss for 10s. The shield can stack up to 4 times. Duration resets every time the effect is triggered.",
      modules: [["module-except-lightning", "Boss takes reduced DMG from all sources except Lightning.", 15.5], ["module-boss-hp", "Boss HP increases by 50%.", 9.5]] },
    { name: "Voltaic Discharge I", icon: "voltaic-discharge", weakness: "Plasma Beam", text: "For every 3 instances of Plasma Beam DMG dealt, significantly increases the Plasma Beam Effect DMG taken by the Boss for 10s, stacking up to 3 times. Duration resets every time the effect is triggered.",
      modules: [["module-except-plasma-beam", "Boss takes reduced DMG from all sources except Plasma Beam Effect.", 15.5], ["module-boss-hp", "Boss HP increases by 50%.", 9.5]] }
  ],
  pool: ["Lamia", "Trailblazer", "Cradle", "Iron Maiden: Phantom", "Frenzied Huaxu", "Moon Eater", "Falling Star: Powered"],
  // art of a pool boss that isn't in PPC_BOSSES
  art: { "Frenzied Huaxu": "Frenzied Huaxu" },
  ranking: [
    ["10%–30%", [["scar", 13], ["htB", 15], ["htA", 35]]],
    ["30%–50%", [["scar", 12], ["htB", 12], ["htA", 28]]],
    ["50%–70%", [["scar", 12], ["htB", 10], ["htA", 24]]],
    ["70%–100%", [["scar", 12], ["htB", 8], ["htA", 20]]]
  ]
};

// One-time rewards, for the checklist of /one-time. One item per chapter or stage that pays. Item ids are made from the content
// and never reused, because the checklist saves them in the browser. Reward fields use the keys of CURRENCIES in app.js:
// bc (Black Cards), limited (Event Construct R&D Tickets), cub (C.U.B. R&D Tickets), voucher (Trade Vouchers). null = not confirmed ("?").
// Sources: "PGR INFO" spreadsheet (tabs Main and Special Challenge), the wiki's Beginner's Guide (Novice Missions),
// and the "PGR-Global BC Planner" spreadsheet (its One-time BC table) for the other missions and the notes
const ONE_TIME = [
  {
    id: "novice", group: "Getting started", title: "Novice Missions",
    note: "Unlocked by clearing Normal 1-8, in seven days of missions that stay available. The wiki gives 2,500 Black Cards as the total, but its list of missions adds up to 2,600.",
    items: [
      { id: "novice-normal-1-5", name: "Normal Story 1-5", sub: "Day 1", bc: 50 },
      { id: "novice-bind-account", name: "Bind the account with Facebook, Google or Apple ID", sub: "Day 1", bc: 100 },
      { id: "novice-equip-lv20", name: "Any equipment (weapons or memories) reaches Lv.20", sub: "Day 1", bc: 50 },
      { id: "novice-3-members-lv15", name: "3 members reach Lv.15", sub: "Day 1", bc: 50 },
      { id: "novice-2-overclocked-lv30", name: "2 overclocked 5★ weapons or memories reach Lv.30", sub: "Day 1", bc: 50 },
      { id: "novice-5-dailies", name: "Clear 5 Daily quests", sub: "Day 1", bc: 50 },
      { id: "novice-recycle-4star", name: "Recycle 1 piece of 4★ equipment", sub: "Day 1", bc: 50 },
      { id: "novice-fos-c1", name: "Complete F.O.S. Rating Center Elementary Subject C1", sub: "Day 1", bc: 50 },
      { id: "novice-normal-ch3", name: "Normal Story Chapter 3", sub: "Day 2", bc: 50 },
      { id: "novice-6-overclocked-lv30", name: "6 overclocked 5★ weapons or memories reach Lv.30", sub: "Day 2", bc: 50 },
      { id: "novice-3-members-lv30", name: "3 members reach Lv.30", sub: "Day 2", bc: 50 },
      { id: "novice-interlude-lucia-6", name: "Complete Interlude - Lucia Stage 6", sub: "Day 2", bc: 50 },
      { id: "novice-memory-rescue-2", name: "Clear Stage 2 of Memory Rescue", sub: "Day 2", bc: 50 },
      { id: "novice-10-basic-research", name: "Complete 10 Basic Research", sub: "Day 2", bc: 50 },
      { id: "novice-hidden-ch2", name: "Complete Hidden Story Chapter 2", sub: "Day 3", bc: 50 },
      { id: "novice-6-interlude-battles", name: "Complete 6 Interlude Battle Missions", sub: "Day 3", bc: 50 },
      { id: "novice-3-war-zone", name: "Complete 3 War Zone Stages", sub: "Day 3", bc: 50 },
      { id: "novice-affection-2", name: "Reach Affection Lv.2 with any Construct", sub: "Day 3", bc: 50 },
      { id: "novice-operation-guardians", name: "Open 1 Supply Crate in Operation Guardians", sub: "Day 3", bc: 50 },
      { id: "novice-military-hardware", name: "Clear 3 Military Hardware-AB-2", sub: "Day 3", bc: 50 },
      { id: "novice-ppc-chaos", name: "Clear Phantom Pain Cage (Chaos)", sub: "Day 4", bc: 50 },
      { id: "novice-level-40", name: "Reach Commandant Level 40", sub: "Day 4", bc: 100 },
      { id: "novice-special-training-2", name: "Complete Special Training on Difficulty 2", sub: "Day 4", bc: 50 },
      { id: "novice-4-elite-3", name: "4 members reach Elite III", sub: "Day 4", bc: 100 },
      { id: "novice-dorm-decor", name: "Modify Dormitory Decor once", sub: "Day 4", bc: 50 },
      { id: "novice-memory-rescue-4", name: "Clear Stage 4 of Memory Rescue", sub: "Day 5", bc: 100 },
      { id: "novice-equip-lv40", name: "Any equipment (weapons or memories) reaches Lv.40", sub: "Day 5", bc: 100 },
      { id: "novice-level-45", name: "Reach Commandant Level 45", sub: "Day 5", bc: 100 },
      { id: "novice-3-members-lv45", name: "Any 3 members reach Lv.45", sub: "Day 5", bc: 100 },
      { id: "novice-normal-ch5", name: "Normal Story Chapter 5", sub: "Day 6", bc: 100 },
      { id: "novice-memory-rescue-6", name: "Complete Stage 6 of Memory Rescue", sub: "Day 6", bc: 100 },
      { id: "novice-interlude-lee-5", name: "Complete Interlude - Lee Stage 5", sub: "Day 6", bc: 100 },
      { id: "novice-2500-bp", name: "Any member reaches 2,500 BP", sub: "Day 6", bc: 100 },
      { id: "novice-login-7", name: "Log in for a total of 7 days", sub: "Day 7", bc: 100 },
      { id: "novice-level-50", name: "Reach Commandant Level 50", sub: "Day 7", bc: 100 },
      { id: "novice-4-task-force-2", name: "Have 4 members reach Task Force II", sub: "Day 7", bc: 200 }
    ]
  },
  {
    id: "misc", group: "Getting started", title: "Other one-time missions",
    note: "Totals from the BC Planner's one-time table, which does not list them one by one.",
    items: [
      { id: "misc-story-missions", name: "Story missions", sub: "Missions tab", bc: 400 },
      { id: "misc-thunderbolt-tutorial", name: "Thunderbolt Tutorial", bc: 40 },
      { id: "misc-celica-class", name: "Celica's Class", sub: "80 less if collab lessons were missed", bc: 1570 }
    ]
  },
  {
    id: "main", group: "Story", title: "Main Story",
    note: "Black Cards from clearing every Normal and Hidden stage of each chapter. Chapters 43 and 44 are not in the source yet: the BC Planner counts 450 Black Cards for Gyre (42-44).",
    items: [
      { id: "main-ch01", name: "1. Graffiti Art", sub: "Ascension · 11 Normal, 6 Hidden", bc: 830 },
      { id: "main-ch02", name: "2. Journey of Torture", sub: "Ascension · 12 Normal, 6 Hidden", bc: 660 },
      { id: "main-ch03", name: "3. Final Exhibition", sub: "Ascension · 12 Normal, 6 Hidden", bc: 660 },
      { id: "main-ch04", name: "4. Forgotten Sand", sub: "Corruption · 12 Normal, 6 Hidden", bc: 660 },
      { id: "main-ch05", name: "5. Shattered Illusion", sub: "Corruption · 12 Normal, 6 Hidden", bc: 660 },
      { id: "main-ch06", name: "6. Alloy Contamination", sub: "Corruption · 12 Normal, 6 Hidden", bc: 660 },
      { id: "main-ch07", name: "7. Inver-Collapse", sub: "Corruption · 12 Normal, 6 Hidden", bc: 660 },
      { id: "main-ch08", name: "8. Consumed by Darkness", sub: "Corruption · 12 Normal, 6 Hidden", bc: 660 },
      { id: "main-ch09", name: "9. Fallen Star", sub: "Vortex · 12 Normal, 3 Hidden", bc: 610 },
      { id: "main-ch10", name: "10. Eternal Engine", sub: "Vortex · 10 Normal, 6 Hidden", bc: 700 },
      { id: "main-ch11", name: "11. Nona Ouroboros", sub: "Vortex · 9 Normal, 5 Hidden", bc: 520 },
      { id: "main-ch12", name: "12. Kowloong Metropolis", sub: "Vortex · 12 Normal, 4 Hidden", bc: 560 },
      { id: "main-ch13", name: "13. Fake Ascension", sub: "Vortex · 4 Normal, 11 Hidden", bc: 670 },
      { id: "main-ch14", name: "14. Imprisoned Sight", sub: "Disaster · 8 Normal, 2 Hidden", bc: 340 },
      { id: "main-ch15", name: "15. The Last Spark", sub: "Disaster · 9 Normal, 3 Hidden", bc: 420 },
      { id: "main-ch16", name: "16. Evernight Beat", sub: "Disaster · 7 Normal, 3 Hidden", bc: 360 },
      { id: "main-ch17", name: "17. The Surviving Lucem", sub: "Disaster · 11 Normal", bc: 330 },
      { id: "main-ch18", name: "18. Her Last Bow", sub: "Fate · 9 Normal", bc: 270 },
      { id: "main-ch19", name: "19. A New Divide", sub: "Fate · 9 Normal", bc: 270 },
      { id: "main-ch20", name: "20. Across the Ruined Sea", sub: "Fate · 10 Normal", bc: 300 },
      { id: "main-ch21", name: "21. Spiral of Chronos", sub: "Fate · 8 Normal, 4 Hidden", bc: 360 },
      { id: "main-ch22", name: "22. Renaissance du Fantastique", sub: "Renewal · 18 Normal", bc: 540 },
      { id: "main-ch23", name: "23. Wintry Shackles", sub: "Renewal · 8 Normal", bc: 240 },
      { id: "main-ch24", name: "24. Chaos Unsnarled", sub: "Renewal · 8 Normal", bc: 240 },
      { id: "main-ch25", name: "25. Everglowing Justice", sub: "Renewal · 10 Normal", bc: 300 },
      { id: "main-ch26", name: "26. Cradle Parade", sub: "Renewal · 12 Normal", bc: 360 },
      { id: "main-ch27", name: "27. Aeon Reforged", sub: "Renewal · 11 Normal", bc: 330 },
      { id: "main-ch28", name: "28. Polaris Bond", sub: "Renewal · 12 Normal", bc: 360 },
      { id: "main-ch29", name: "29. Source Beacon", sub: "Infinite Loop · 7 Normal", bc: 210 },
      { id: "main-ch30", name: "30. Stars Ensnared", sub: "Infinite Loop · 10 Normal", bc: 300 },
      { id: "main-ch31", name: "31. Shaper's Ripples", sub: "Infinite Loop · 10 Normal", bc: 300 },
      { id: "main-ch32", name: "32. To the Galaxies", sub: "Infinite Loop · 4 Normal", bc: 300 },
      { id: "main-ch33", name: "33. Wither to Shine", sub: "Infinite Loop · 4 Normal", bc: 270 },
      { id: "main-ch34", name: "34. Dream till the Timeless End", sub: "Pilgrimage · 4 Normal", bc: 120 },
      { id: "main-ch35", name: "35. Echoes Adrift", sub: "Pilgrimage · 4 Normal", bc: 120 },
      { id: "main-ch36", name: "36. Dreams Rewound", sub: "Pilgrimage · 4 Normal", bc: 120 },
      { id: "main-ch37", name: "37. Where Nightmares Dwell", sub: "Homeward · 4 Normal", bc: 180 },
      { id: "main-ch38", name: "38. Sightline Breach", sub: "Homeward · 4 Normal", bc: 180 },
      { id: "main-ch39", name: "39. Withering Crown", sub: "Homeward · 4 Normal", bc: 150 },
      { id: "main-ch40", name: "40. A Better Tomorrow", sub: "Homeward · 4 Normal", bc: 150 },
      { id: "main-ch41", name: "41. Homecoming Voyage", sub: "Homeward · 4 Normal", bc: 150 },
      { id: "main-ch42", name: "42. Steering Light", sub: "Gyre · 4 Normal", bc: 150 }
    ]
  },
  {
    id: "extra", group: "Story", title: "Extra Story",
    note: "The BC Planner counts 2,230 Black Cards for the Extra Story, 30 more than these chapters add up to.",
    items: [
      { id: "extra-ex0", name: "EX0. Frozen Darkness", sub: "Corruption · 8 Normal", bc: 240 },
      { id: "extra-ex1", name: "EX1. Grand Blue", sub: "Vortex · 10 Normal, 3 Hidden", bc: 450 },
      { id: "extra-ex2", name: "EX2. Firn Night", sub: "Vortex · 11 Normal, 4 Hidden", bc: 530 },
      { id: "extra-ex3", name: "EX3. Lost Chapter", sub: "Vortex · 9 Normal, 1 Hidden", bc: 320 },
      { id: "extra-ex4", name: "EX4. Echo Aria", sub: "Vortex · 6 Normal, 2 Hidden", bc: 280 },
      { id: "extra-ex5", name: "EX5. Inscription of Labyrinth", sub: "Disaster · 6 Normal, 4 Hidden", bc: 380 }
    ]
  },
  {
    id: "floating", group: "Story", title: "Floating Record",
    items: [
      { id: "floating-er0", name: "ER0. Reveries with a Whale", sub: "Disaster · 8 Normal", bc: 240 },
      { id: "floating-er1", name: "ER1. The Ark Beyond", sub: "Fate · 7 Normal", bc: 210 },
      { id: "floating-er2", name: "ER2. Cinder Burns", sub: "Fate · 8 Normal", bc: 240 },
      { id: "floating-er3", name: "ER3. Left Unsaid", sub: "Fate · 6 Normal", bc: 180 },
      { id: "floating-er4", name: "ER4. The Floating Reverie", sub: "Renewal · 8 Normal", bc: 240 },
      { id: "floating-er5", name: "ER5. Sands of Wrath", sub: "Renewal · 7 Normal", bc: 210 },
      { id: "floating-er6", name: "ER6. When Day Breaks", sub: "Infinite Loop · 4 Normal", bc: 180 },
      { id: "floating-er7", name: "ER7. Soaring Beyond", sub: "Infinite Loop · 4 Normal", bc: 180 },
      { id: "floating-er8", name: "ER8. The Long Goodbye", sub: "Infinite Loop · 4 Normal", bc: 210 },
      { id: "floating-er9", name: "ER9. Crescent Sun", sub: "Infinite Loop · 4 Normal", bc: 180 },
      { id: "floating-er10", name: "ER10. Deceiver's Rapture", sub: "Infinite Loop · 4 Normal", bc: 180 },
      { id: "floating-er11", name: "ER11. Begin Anew", sub: "Pilgrimage · 4 Normal", bc: 150 },
      { id: "floating-er12", name: "ER12. Spark to Wildfire", sub: "Pilgrimage · 4 Normal", bc: 150 },
      { id: "floating-er13", name: "ER13. Woven Prologue", sub: "Pilgrimage · 4 Normal", bc: 210 },
      { id: "floating-er14", name: "ER14. Ideal Cage", sub: "Pilgrimage · 4 Normal", bc: 150 },
      { id: "floating-er15", name: "ER15. The Dying Sun", sub: "Homeward · 4 Normal", bc: 120 },
      { id: "floating-er16", name: "ER16. Of Solitude and Stillness", sub: "Gyre · 4 Normal", bc: 120 }
    ]
  },
  {
    id: "interlude", group: "Story", title: "Interludes",
    items: [
      ["lotus", "Lucia: Lotus", "Escape to Somewhere"], ["crimson-abyss", "Lucia: Crimson Abyss", "Metamorphosis"], ["palefire", "Lee: Palefire", "421"],
      ["eclipse", "Liv: Eclipse", "Under a Pale Moon"], ["storm", "Nanami: Storm", "Devour"], ["pulse", "Nanami: Pulse", "Friendship"],
      ["blast", "Karenina: Blast", "Frozen Heart"], ["nightblade", "Watanabe: Nightblade", "Fostered by Blade"], ["zero", "Bianca: Zero", "Snow Prayer"],
      ["bastion", "Kamui: Bastion", "Crimson Sunset"], ["brilliance", "Ayla: Brilliance", "Curtains and Canvases"], ["astral", "Watanabe: Astral", "The Land of the Fallen Star"],
      ["veritas", "Bianca: Veritas", "Lost Verity"], ["silverfang", "Sophia: Silverfang", "Front Sight Focus"], ["arclight", "Chrome: Arclight", "Flawless"],
      ["plume", "Lucia: Plume", "Treasure"], ["rozen", "Vera: Rozen", "Valkyrie"], ["crocotta", "Camu: Crocotta", "Like a Shadow"],
      ["rigor", "Rosetta: Rigor", "Untainted Prayer"], ["tempest", "Selena: Tempest", "Starry Tales"], ["qilin", "Changyu: Qilin", "Dream of the Past"],
      ["pavo", "Qu: Pavo", "Dijiang"], ["laurel", "Luna: Laurel", "False Hope"], ["hypnos", "Wanshi: Hypnos", "Silent Night"],
      ["glory", "Chrome: Glory", "The Chess Player"], ["xxi", "No.21: XXI", "Albus Spectrum"], ["garnet", "Vera: Garnet", "In the Name of a Hero"],
      ["flambeau", "Roland: Flambeau", "A Great Show"], ["empyrea", "Liv: Empyrea", "Blue Bird"], ["capriccio", "Selena: Capriccio", "Song of Flowers"],
      ["dragontoll", "Pulao: Dragontoll", "Night Mayfly"]
    ].map(([id, frame, name]) => ({ id: `interlude-${id}`, name, sub: frame, bc: 180 }))
  },
  {
    id: "journal", group: "Story", title: "Journal of Promise",
    note: "The BC Planner counts 1,600 Black Cards here: two journals are not in the source list yet.",
    items: [
      ["parhelion", "Ishmael: Parhelion", "Observer's Gaze"], ["daemonissa", "Lilith: Daemonissa", "Fugitive's Scheme"], ["pianissimo", "Selena: Pianissimo", "Songtress' Dance"],
      ["geiravor", "Vera: Geiravor", "Pilgrim's Remains"], ["crepuscule", "Bianca: Crepuscule", "Ode to Pilgrims"], ["aegis", "Veronica: Aegis", "Echo in Solitude"],
      ["limpidity", "Liv: Limpidity", "All-Loving Compassion"], ["spectre", "Teddy: Spectre", "Solver's Paradox"], ["arete", "Rosetta: Arete", "Farewell from the Departed"],
      ["dirge", "Nirvatia: Dirge", "The Homecoming Seeker"], ["aeternion", "Kamui: Aeternion", "Sunstrider's Return"], ["inverse-crown", "Lucia: Inverse Crown", "Long Live the Crowned"],
      ["lacrimosa", "Helentine: Lacrimosa", "The Knower's Dilemma"], ["effulgence", "Karenina: Effulgence", "Breakers Resurfaced"]
    ].map(([id, frame, name]) => ({ id: `journal-${id}`, name, sub: frame, bc: 100 }))
  },
  {
    id: "event-record", group: "Story", title: "Event Record",
    note: "The BC Planner counts 180 Black Cards and 100 C.U.B. R&D Tickets here.",
    items: [
      { id: "event-record-dreams-inscribed", name: "Dreams Inscribed", bc: 40 },
      { id: "event-record-night-train", name: "The Night Train on Reunion", bc: 100 },
      { id: "event-record-blue-moon", name: "Once in a Blue Moon", bc: 100 },
      { id: "event-record-dumplings", name: "Dumplings and Dragons", bc: 0, cub: 100 },
      { id: "event-record-white-wishes", name: "White Wishes", bc: 0 },
      { id: "event-record-fortune-of-spring", name: "Fortune of Spring", bc: 0 }
    ]
  },
  {
    id: "arcade", group: "Story", title: "Arcade Anima",
    items: [
      ["nightblade", "Watanabe: Nightblade", "Path to Remembrance"], ["crimson-abyss", "Lucia: Crimson Abyss", "On the Brink of Abyss"], ["starfarer", "Nanami: Starfarer", "Come Play!"],
      ["scire", "Karenina: Scire", "Heart Compass"], ["arca", "Noan: Arca", "Candle Light Torment"], ["garnet", "Vera: Garnet", "Land of Bliss"]
    ].map(([id, frame, name]) => ({ id: `arcade-${id}`, name, sub: frame, bc: 0, limited: 250 }))
  },
  {
    id: "memory-rescue", group: "Challenges", title: "Memory Rescue",
    note: "The BC Planner counts 500 Black Cards here, 50 more than this list.",
    items: [
      ["cottie", "Cottie", "Mission A"], ["einstenia", "Einstenia", "Mission A"], ["becky", "Becky", "Mission A"], ["athmail", "Athmail", "Mission A"],
      ["guinevere", "Guinevere", "Mission B"], ["heisen", "Heisen", "Mission B"], ["shakespeare", "Shakespeare", "Mission B"], ["catherine", "Catherine", "Mission B"],
      ["aife", "Aife", "Mission B"]
    ].map(([id, name, sub]) => ({ id: `memory-rescue-${id}`, name, sub, bc: 50 }))
  },
  {
    id: "golden-vortex", group: "Challenges", title: "Golden Vortex",
    note: "The source names two regions Weaved Destiny.",
    items: [
      { id: "golden-vortex-m10", name: "M-10: Awakening", sub: "Golden Core", bc: 150 },
      { id: "golden-vortex-golden-core-explore", name: "100% Exploration Rate", sub: "Golden Core", bc: 300 },
      { id: "golden-vortex-m2-9", name: "M II-9: Fatal Combo", sub: "Dreams of Sands", bc: 150 },
      { id: "golden-vortex-dreams-explore", name: "100% Exploration Rate", sub: "Dreams of Sands", bc: 300 },
      { id: "golden-vortex-m1-12", name: "M I-12: Hidden Entrance", sub: "Weaved Destiny", bc: 150 },
      { id: "golden-vortex-weaved-explore", name: "100% Exploration Rate", sub: "Weaved Destiny", bc: 300 },
      { id: "golden-vortex-m13", name: "M-13: Golden Pinnacle", sub: "Weaved Destiny", bc: 150 },
      { id: "golden-vortex-pinnacle-explore", name: "100% Exploration Rate", sub: "Weaved Destiny", bc: 300 }
    ]
  },
  {
    id: "stronghold", group: "Challenges", title: "Stronghold",
    items: [
      [1, "City 015 Outer", 200, 0], [2, "City 015 Center", 150, 50], [3, "Estate Museum", 200, 50], [4, "North African Desert", 200, 100],
      [5, "M.I.N.D. Test Area", 200, 0], [6, "Mediterranean Factory", 150, 50], [7, "Underground Ruins", 200, 50], [8, "Sicilian Energy Station", 200, 100],
      [9, "International Space Station", 200, 0], [10, "Asslam", 150, 50], [11, "The Nighter", 200, 50], [12, "Kowloong Metropolis", 200, 100],
      [13, "City 075", 200, 0], [14, "Underground Waterway", 150, 50], [15, "Atlantis", 200, 50], [16, "Church Square", 200, 100],
      [17, "WGAA Stage", 200, 0], [18, "\"Gray Tower\" Core", 150, 50], [19, "Lunar Base", 200, 50], [20, "Aquarium", 200, 100],
      [21, "Spiral Tower", 200, 0], [22, "Constellia", 150, 50], [23, "Fort Winter", 200, 50], [24, "Hetero Forest", 200, 100],
      [25, "Utopia", 200, 0], [26, "Cradle of Deep Blue", 150, 50]
    ].map(([n, name, bc, voucher]) => ({ id: `stronghold-${n}`, name: `${n}. ${name}`, bc, ...(voucher ? { voucher } : {}) }))
  },
  {
    id: "circuit-connect", group: "Challenges", title: "Circuit Connect",
    items: ["Cradle", "Primal Projection", "Fenrir", "Moon Eater", "Shark-speare", "MC Solar", "Lilith"]
      .map(boss => ({ id: `circuit-connect-${boss.toLowerCase().replace(/\s+/g, "-")}`, name: boss, bc: 0, limited: 50 }))
  },
  {
    id: "lightning-and-thunder", group: "Challenges", title: "Lightning and Thunder",
    note: "The BC Planner counts 750 tickets here, against 270 tickets and 630 vouchers in this list.",
    items: [
      ["vw-02", "STAGE-2 (CER II - 02)", "Virtual World"], ["vw-03", "STAGE-3 (CER II - 03)", "Virtual World"], ["vw-04", "STAGE-4 (CER II - 04)", "Virtual World"],
      ["vw-05", "STAGE-5 (CER II - 05)", "Virtual World"], ["vw-07", "STAGE-7 (CER II - 07)", "Virtual World"], ["rw-12", "STAGE-2 (CER II - 12)", "Real World"],
      ["rw-14", "STAGE-4 (CER II - 14)", "Real World"], ["rw-16", "STAGE-6 (CER II - 16)", "Real World"], ["rw-17", "STAGE-7 (CER II - 17)", "Real World"]
    ].map(([id, name, sub]) => ({ id: `lightning-and-thunder-${id}`, name, sub, bc: 0, limited: 30, voucher: 70 }))
  }
];
