// Recommended builds of each frame, shown in the "Builds" tab of its page (buildsSection in app.js). Only loads on a construct page.
// Sources: the first 23 frames come from the #build-info forum of the official Discord (Gin², Engineering Force). On 2026-12-06 every
// frame was crossed with the "Memory Builds" and "Weapon Resonance" sections of the GRAY RAVENS wiki (grayravens.com), the main source
// of the frames added then and of every weapon resonance priority, and with Ravenpedia (ravenpedia.pages.dev): a build the entry did not
// have was added, and a note that was new was added to the build it belongs to. On 2026-12-06 the character pages of the Bilibili wiki
// were also crossed for text-visible Memory Builds and Memory Resonance alternatives. The central "意识组合推荐" page is a query form,
// so it was not used as a source. Nothing here is the site's own opinion: when the sources change, update the entry.
// Three signature builds (main: true) have no such source: Kamui: Aeternion's is the setup of the owner's own account,
// Liv: Limpidity's Natasha + Cottie one was written by the owner, and Helentine: Lacrimosa's is a deduction, said so in its note.
//
// BUILDS[frame] = {
//   updated: patch of the source's last update,
//   team: [text, ...]                        the teams of the Discord "Team Usage & Notes" page that use the frame (optional),
//   notes: [text, ...]                       general notes of the frame (optional),
//   builds: [{ n: name ("DPS", "Support", "SS3 or higher", "Sub-DPS · SS0": the goal, the rank or both; no "Main" or "Alternate"), ranks: "all" (only with no rank in the name: a source says it works at every rank), sets: [[memory, pieces], ...], top: [...], bottom: [...], fx: Energy or Effect it applies to, note }],
//   weapon: { min: least resonances worth having, list: [[resonance, "high"|"medium"|"low", role], ...] in priority order, notes: [...] }
// }
// A memory may be a list of alternatives ([["Guinevere", "Einsteina"], 2]). Sets add up to 8 pieces: 6 memories and the 2 pieces
// Weapon Harmony gives (WEAPON_HARMONY, "Harmony Absorption"); 6 pieces would be a build without Harmony.
// A build button shows the rank in the name or "All ranks" (ranks: "all"); with neither it shows none, and the build is listed in
// docs/builds-sem-rank.md until a rank is found. Never write
// ranks: "all" without a source that says it for that build; a rank a source gives to a teammate does not count.
// top and bottom: "ATK" is any resonance with ATK +15, "Red Orb", "Yellow Orb" and "Blue Orb" the orb level, "Basic Attack", "Class Skill",
// "Signature Move", "Core Passive" and "QTE Skill" the skill whose level goes +1. A slot may list more than one (the first is the best).
const BUILDS = {
  "Leia: Fortunaster": {
    updated: "A Comet's Afterglow",
    team: ["Ice team: Inverse Crown (DPS), Fortunaster (Sub-DPS) or Lucid Dreamer (Support), Spectre. With Fortunaster, Spectre is the Support; with Lucid Dreamer, Spectre is the Sub-DPS.","Glaciation team: Fortunaster (DPS), Helentine (DPS), Pianissimo (Support). Lucid Dreamer or Spectre can replace Pianissimo."],
    builds: [
      { n: "Sub-DPS · SS0", sets: [["Mousme",4], ["Chen Jiyuan",2], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Used in Ice Warzone. Assumes Alpha: Inverse Crown is NOT in the team. Used in Ice PPC." },
      { n: "Sub-DPS · SS3 or higher", sets: [["Mousme",4], ["Cottie",2], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "From SS3 Fortunaster can use Cottie for a 3 Ult rotation. Used in Ice Warzone. Assumes Alpha: Inverse Crown is in the team." },
      { n: "DPS · SS0", main: true, sets: [["Mousme",4], ["Chen Jiyuan",4]], top: ["ATK"], bottom: ["Core Passive"] },
      { n: "DPS · SS0", fx: "Glaciation", sets: [["Mousme",4], ["Chen Jiyuan",4]], top: ["ATK"], bottom: ["Core Passive"] },
      { n: "Support", ranks: "all", sets: [["Da Vinci",4], ["Chen Jiyuan",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Without Weapon Harmony use 2-set Einsteina. Unlikely to see usage as SS-Rank Fortunaster deals more damage than SSS-Rank Teddy: Spectre, but this build primarily exists for players who do not have the Signature Weapon which results in Teddy: Spectre dealing more damage. Used in: Niche Ice/Glaciation support build, Usable at all Ranks." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Glorious Afterglow",
          "high"
        ],
        [
          "Incandescence",
          "medium"
        ],
        [
          "Matrix Lightning",
          "medium"
        ]
      ],
      "notes": [
        "Dead Line Timing is not used: there are no Signal Orb issues.",
        "If another team member uses Domain Deconstruction, do not use it here."
      ]
    }
  },
  "Teddy: Spectre": {
    updated: "A Comet's Afterglow",
    team: ["Ice team: Inverse Crown (DPS), Fortunaster (Sub-DPS) or Lucid Dreamer (Support), Spectre. With Fortunaster, Spectre is the Support; with Lucid Dreamer, Spectre is the Sub-DPS.","Glaciation team: Fortunaster (DPS), Helentine (DPS), Pianissimo (Support). Lucid Dreamer or Spectre can replace Pianissimo."],
    builds: [
      { n: "Support", sets: [["Guinevere",2], ["Joanna",4]], top: ["ATK"], bottom: ["Signature Move"], note: "No Weapon Harmony. The 2-piece Guinevere can be Darwin." },
      { n: "Support", ranks: "all", sets: [["Da Vinci",4], ["Guinevere",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Used in Raydiance Warzone." },
      { n: "Sub-DPS", sets: [["Joanna",4], ["Guinevere",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Used in Ice Warzone." },
      { n: "Sub-DPS", ranks: "all", sets: [["Joanna",4], ["Chen Jiyuan",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Used in Ice Warzone." },
      { n: "Support", fx: "Raydiance", sets: [["Da Vinci",4], ["Guinevere",4]], top: ["ATK"], bottom: ["Class Skill"] }
    ],
    weapon: {
      "min": "1 (2 as Support)",
      "list": [
        [
          "Incandescence",
          "high",
          "DPS"
        ],
        [
          "Matrix Lightning",
          "high",
          "DPS"
        ],
        [
          "Superconducting Axial Ray",
          "high",
          "Support"
        ],
        [
          "Glorious Spear",
          "high",
          "Support"
        ]
      ],
      "notes": [
        "Spectre makes enough Orbs for a double Signature Move cycle, so Dead Line Timing has no use.",
        "As a Support, shift the resonances to the Support ones."
      ]
    }
  },
  "Lilith: Daemonissa": {
    updated: "Steering By Light",
    team: ["Plasma Beam team: Aeternion (DPS), Daemonissa (Support), Startrail or Pyroath (Sub-DPS). Pyroath is only better than Startrail if both Pyroath and Aeternion are SSS0 or above."],
    builds: [
      { n: "Sub-DPS", sets: [["Barcelo",4], ["Cottie",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Without Weapon Harmony keep 2-set Cottie. Hypertune set. General-purpose sub-DPS build. Used in: Sub-DPS build for use with Lamia: Lost Lullaby as main DPS. Recommended when Bianca is not SSS0 or higher. Has Rosetta: Arete in the team. Needs signature 6* weapon." },
      { n: "Support", sets: [["Guinevere",4], ["Da Vinci",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Weapon Harmony: Guinevere or Einsteina." },
      { n: "Support", sets: [["Da Vinci",4], ["Guinevere",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Team with Pyroath as Sub-DPS. Pyroath is only used over Startrail with everyone at SSS0 or higher. Recommended when Bianca is SSS0 or higher. Has Rosetta: Arete in the team. Needs signature 6* weapon." },
      { n: "Support", sets: [["Guinevere",4], ["Samantha",2], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Samantha is a 5★ memory. Team with Startrail holding Da Vinci." },
      { n: "DPS", ranks: "all", fx: "Plasma Beam", sets:[["Guinevere",4], ["Cottie",2], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Used in: PPC, Intensive Battle, Warzone." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Superconducting Axial Ray",
          "high"
        ],
        [
          "Glorious Spear",
          "high"
        ],
        [
          "Dead Line Timing",
          "high"
        ]
      ],
      "notes": [
        "Dead Line Timing rises in priority when Daemonissa is used in War Zone."
      ]
    }
  },
  "Helentine: Lacrimosa": {
    updated: "Steering By Light",
    team: ["Glaciation team: Fortunaster (DPS), Helentine (DPS), Pianissimo (Support). Lucid Dreamer or Spectre can replace Pianissimo."],
    notes: ["Dead Line Timing and SS3 are needed for a 6 Ult rotation."],
    builds: [
      { n: "DPS", main: true, sets: [["Heisen",4], ["Cogito",2], ["Cottie",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Not from the sources: a way to use her Signature Memory. It keeps the 4-piece effect of Heisen and takes the 2-piece bonus of Cogito (ATK, Lightning and Glaciation DMG)." },
      { n: "DPS", sets: [["Heisen",4], ["Cottie",2], ["Darwin",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Use if Limpidity is below SSS0, or in a team with Spectre and Startrail. Used in Warzone. Assumes Liv: Limpidity is SS3 or higher. Assumes the team uses Teddy and Nanami." },
      { n: "DPS", ranks: "all", sets: [["Heisen",4], ["Cottie",2], ["Guinevere",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Use if Limpidity is SSS0 or higher. Another source puts it at Limpidity SS3 or higher." },
      { n: "DPS", fx: "Glaciation", sets: [["Guinevere",4], ["Cottie",2], ["Einsteina",2]], top: ["ATK"], bottom: ["Signature Move"], note: "With Pianissimo in the team. Used in Glaciation Warzone." },
      { n: "DPS", fx: "Glaciation", sets: [["Klenova",4], ["Cottie",2], ["Darwin",2]], top: ["ATK"], bottom: ["Signature Move"], note: "With Lucid Dreamer or Spectre instead of Pianissimo. Used in Warzone." },
      { n: "DPS", ranks: "all", fx: "Glaciation", sets: [["Chen Jiyuan",4], ["Cottie",2], ["Darwin",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Without Weapon Harmony keep 2-set Cottie. Hypertune set. Lacrimosa's Signature Memory Cogito does not increase Signature Move damage which gives it far lesser damage output than 4-set Chen Jiyuan. Cottie enables more Signature Move casts each damage cycle making it preferable over other Memories. 2-set Guinevere gives Lacrimosa increased team support, but in current Glaciation content she is a strong DPS and gains more mileage with 2-set Darwin. Used in: Glaciation DPS build, Usable at all Ranks." },
      { n: "Support", ranks: "all", sets: [["Da Vinci",4], ["Guinevere",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Without Weapon Harmony keep 2-set Guinevere. This build sacrifices Lacrimosa's damage output in exchange for significantly increasing her team support. Used in: General support build, Usable at all Ranks." },
      { n: "Support", fx: "Glaciation", sets: [["Chen Jiyuan",4], ["Guinevere",2], ["Cottie",2]],top: ["ATK"], bottom: ["Signature Move"] }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Superconducting Axial Ray",
          "high"
        ],
        [
          "Glorious Spear",
          "high"
        ],
        [
          "Incandescence",
          "medium"
        ]
      ],
      "notes": [
        "Dead Line Timing gives Lacrimosa much longer damage cycles, so it comes first in longer content.",
        "With another Amplifier that has a supportive weapon resonance, run the damage ones (Incandescence, Matrix Lightning)."
      ]
    }
  },
  "Ishmael: Parhelion": {
    updated: "Steering By Light",
    notes: ["Needs Dead Line Timing to work well."],
    builds: [
      { n: "DPS", ranks: "all", sets: [["Sothoth",4], ["Cottie",4]], top: ["ATK"], bottom: ["Class Skill", "Signature Move"], note: "Use Class Skill if Parhelion's rank is not above Oblivion's. Can be used for both her Nihil Tank and Amplifier forms." },
      { n: "Support", ranks: "all", sets: [["Da Vinci",4], ["Guinevere",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Without Weapon Harmony keep 2-set Guinevere. There must be a Tank on the team so Parhelion functions as an Amplifier due to how her Class Skill works. Used in: Support build when serving as an Amplifier outside of the Nihil team. Amplifier Form. Ishmael will not be able to be on-fielded with this set unless its Light. Only used as an alternative filler for elemental teams should there be no better options." },
      { n: "Support", sets: [["Da Vinci",4], ["Gloria",2], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Without Weapon Harmony use 2-set Einsteina. There must be an Amplifier on the team so Parhelion functions as a Tank due to how her Class Skill works. Since Einsteina reduces all Elemental Resistance, Parhelion can utilize it to great effect. Top resonance: ATK: ATK +15 x4, ATK +10 x2. Bottom resonance: Observer, ATK: Class Skill Level +1 x4, ATK +10 x2. Used in: Support build when serving as a Tank outside of the Nihil team." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Domain Deconstruction",
          "high",
          "Tank"
        ],
        [
          "Superconducting Axial Ray",
          "high",
          "Amplifier"
        ],
        [
          "Glorious Spear",
          "high",
          "Amplifier"
        ],
        [
          "Matrix Lightning",
          "medium",
          "Tank"
        ]
      ],
      "notes": [
        "Parhelion has both Tank and Amplifier resonances, depending on the role she fills. Swap them if you do not have three slots unlocked.",
        "As a strictly off-field support, Dead Line Timing has no priority. Outside Nihil teams she is mostly off-field."
      ]
    }
  },
  "Selena: Pianissimo": {
    updated: "A Comet's Afterglow",
    team: ["Glaciation team: Fortunaster (DPS), Helentine (DPS), Pianissimo (Support). Lucid Dreamer or Spectre can replace Pianissimo."],
    notes: ["Needs Dead Line Timing."],
    builds: [
      { n: "DPS", ranks: "all", sets: [["Burana",4], ["Cottie",4]], top: ["ATK"], bottom: ["Core Passive"] },
      { n: "DPS", ranks: "all", sets: [["Cottie",4], ["Burana",4]], top: ["ATK"], bottom: ["Core Passive"], note: "Weapon Harmony: Cottie or Darwin; Klenova for Effect teams." },
      { n: "PPC", ranks: "all", sets: [["Burana",4], ["Patton",4]], top: ["Blue Orb"], bottom: ["Core Passive"], note: "Not recommended without Weapon Harmony. Hypertune set. 4-set Patton provides greater single-cycle DPS than Cottie and frees up slots on Solacetune for running 4-set Da Vinci and 2-set Catherine. Blue Orb has substantial burst damage and provides better returns when used as Memory Resonance in Phantom Pain Cage instead of boosting ATK and CRIT. Used in: Quick Phantom Pain Cage clears, Usable at all Ranks. Harmony Set (Requires Harmony on Signature 6* Weapon) Used in: Pain Cage." },
      { n: "Support", ranks: "all", fx: "Glaciation", sets: [["Burana",4], ["Da Vinci",4]], top: ["ATK"], bottom: ["Core Passive"] }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Glorious Afterglow",
          "high"
        ],
        [
          "Matrix Lightning",
          "medium"
        ],
        [
          "Incandescence",
          "medium"
        ]
      ],
      "notes": [
        "In the Phantom Pain Cage, Glorious Afterglow sometimes replaces Dead Line Timing."
      ]
    }
  },
  "Rosetta: Arete": {
    updated: "Steering By Light",
    notes: ["At SS0, Arete needs a third member holding the Lingya CUB with its passive, or she will not have enough orbs to finish her rotation."],
    builds: [
      { n: "SS3 or lower", fx: "Ultima Slash", sets: [["Nimue",4], ["Cottie",2], ["Bunsen",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Low investment can use the next build too; which is better depends." },
      { n: "SSS0 or higher", fx: "Ultima Slash", sets: [["Nimue",4], ["Darwin",2], ["Bunsen",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Used in Trueslash Warzone." },
      { n: "DPS · SS3 or higher", main: true, sets: [["Nimue",4], ["Bathlon",4]], top: ["ATK"], bottom: ["Signature Move", "Class Skill"], note: "Class Skill only if Crepuscule is SSS0 or higher. Used in Dark Warzone." },
      { n: "DPS · SS3 or lower", sets: [["Nimue",4], ["Cottie",4]], top: ["ATK"], bottom: ["Signature Move"], note: "When a consistent Bathlon applicator is in the team (a double tank team, for example). Only for Arete at SS3 or lower." },
      { n: "Support", ranks: "all", sets: [["Da Vinci",4], ["Bathlon",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Without Weapon Harmony use 2-set Einsteina. Used in Pain Cage for quickly clearing bosses if other teammates have significantly higher investment. Used in: Dark Support build, Usable at all Ranks." },
      { n: "DPS", ranks: "all", fx: "Ultima Slash", sets: [["Nimue",4], ["Patton",4]],top: ["ATK"], bottom: ["Signature Move"], note: "Without Weapon Harmony use 2-set Cottie. Hypertune set. Used in Ultima Slash content with Solacetune as Tank since Arete cannot reduce the Physical Resistance of enemies. Used in: Main Ultima Slash DPS build, Usable at all Ranks." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Glorious Afterglow",
          "medium"
        ],
        [
          "Incandescence",
          "medium"
        ]
      ],
      "notes": [
        "Dead Line Timing and Domain Deconstruction swap priority when using Cottie."
      ]
    }
  },
  "Adelyde: Anabasis": {
    updated: "Anchored in Faith",
    builds: [
      { n: "DPS", fx: "Ultima Slash", sets: [["Pesanteur",4], ["Philip II",2], ["Bunsen",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Dead Line Timing is good, but not necessary (only at R3)." },
      { n: "DPS", ranks: "all", sets: [["Pesanteur",4], ["Bathlon",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Only in a double Amplifier team." },
      { n: "Sub-DPS", sets: [["Pesanteur",4], ["Guinevere",2], [["Guinevere","Einsteina"],2]], top: ["ATK"], bottom: ["Signature Move"], note: "Used in Warzone. Assumes the team uses any other tank at SSS. Assumes the team is using Rosetta: Arete at any given rank." },
      { n: "Support", ranks: "all", sets: [["Da Vinci",4], ["Guinevere",2], [["Guinevere","Einsteina"],2]], top: ["ATK"], bottom: ["Class Skill"], note: "When Kurumi or Crepuscule is the DPS, with Arete at SS3 or lower, or Arete at SSS0 or higher in a double tank team or with an SS0 Attacker. Used in Warzone. Assumes you're using Bianca: Crepuscule as main DPS. Assumes Rosetta: Arete is SSS. If Rosetta: Arete is SS3, 4 Da Vinci 4 Guinevere is better." },
      { n: "Support", sets: [["Da Vinci",6], ["Guinevere",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Arete at SSS0 or higher and the Attacker at SS3 or higher." },
      { n: "Support", fx: "Ultima Slash", sets: [["Da Vinci",4], ["Philip II",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Used in Trueslash Warzone." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Superconducting Axial Ray",
          "high"
        ],
        [
          "Glorious Spear",
          "high"
        ],
        [
          "Incandescence",
          "medium"
        ]
      ]
    }
  },
  "Kurumi Tokisaki": {
    updated: "Anchored in Faith",
    builds: [
      { n: "DPS · SS3 or higher", sets: [["Bathlon",4], ["Cottie",4]], top: ["ATK"], bottom: ["Signature Move"], note: "With Arete at SS3 or lower and Kurumi at SS3 or higher." },
      { n: "DPS", sets: [["Bathlon",4], ["Darwin",2], [["Cottie","Einsteina"],2]], top: ["ATK"], bottom: ["Signature Move"], note: "Only for a heavily invested Kurumi that far outdamages Arete and Anabasis. Untested: the source calls it an educated guess. Used in Warzone. Assumes Kurumi is hyperinvested. Assumes extremely outinvests Rosetta: Arete and Adelyde: Anabasis." },
      { n: "Support", sets: [["Bathlon",4], ["Da Vinci",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Without Weapon Harmony use 2-set Einsteina. Hypertune set. As an Attacker, Kurumi's damage output is far lower than Bianca: Crepuscule at SSS-Rank, and as such is better served taking on a support role when used in lieu of her for a high investment Dark team. 4-set Bathlon still gives her some personal damage for when she needs to rotate in, but it may be more beneficial to use 2-set Einsteina and 2-set Gloria on her. Used in: Dark support build, Usable with Bianca: Crepuscule not at SSS-Rank and both Rosetta: Arete and Adelyde: Anabasis at high investment levels." },
      { n: "Support", sets: [["Da Vinci",4], ["Einsteina",2], [["Darwin","Bathlon","Gloria"],2]], top: ["ATK"], bottom: ["QTE Skill"], note: "QTE Skill from SS3. Gloria is a 5★ memory: more support in exchange for her own damage, for when her damage is negligible (an unbuilt Kurumi, for example). Used in Warzone. Assumes you're using Rosetta: Arete and Adelyde: Anabasis, Assumes Adelyde: Anabasis is SSS. Can use Gloria instead of Darwin but that would require harmonising Einsteina and using Gloria in normal memory slots." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Glorious Afterglow",
          "high"
        ],
        [
          "Matrix Lightning",
          "high"
        ],
        [
          "Incandescence",
          "medium"
        ]
      ],
      "notes": [
        "Her damage is low compared to teammates, so resonating her signature weapon is not recommended."
      ]
    }
  },
  "Bianca: Crepuscule": {
    updated: "Anchored in Faith",
    builds: [
      { n: "SS0", fx: "Raydiance", sets: [["Jeanne",4], ["Cottie",2], ["Darwin",2]], top: ["ATK"], bottom: ["Signature Move"] },
      { n: "SS3 or higher", fx: "Raydiance", sets: [["Jeanne",4], ["Darwin",2], ["Wilde",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Used in Raydiance Warzone and Phantom Pain Cage." },
      { n: "DPS · SSS0 or higher", sets: [["Jeanne",4], ["Cottie",4]], top: ["ATK"], bottom: ["Signature Move"], note: "A 4 to 5 Ult rotation. For Crepuscule at SSS0 or higher, or Arete at SS3 or lower with an SS3 Crepuscule. 5 Ults need Dead Line Timing; with Anabasis and Arete you only use 4. Recommended for high ranks only." },
      { n: "DPS · SS3 or lower", main: true, sets: [["Jeanne",4], ["Bathlon",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Without Weapon Harmony keep 2-set Bathlon. Hypertune set. Crepuscule deals far less damage with her Signature Move when below SSS-Rank, so Cottie is unnecessary since there is not a need to cast it as quickly as possible. 4-set Bathlon provides greater sustained damage than 2-set Cottie and 2-set Darwin. Used in: Main Dark DPS build, Usable at SS3-Rank and below." },
      { n: "PPC", sets: [["Bathlon",4], ["Cottie",2], ["Darwin",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Recommended for Pain Cage usage only. Used in: Pain Cage." },
      { n: "DPS", sets: [["Bathlon",4], ["Cottie",4]], top: ["ATK"], bottom: ["Signature Move"] },
      { n: "Support · SS3 or lower", sets: [["Da Vinci",4], ["Cottie",2], ["Einsteina",2]], top: ["ATK"], bottom: ["QTE Skill", "Signature Move"], note: "For Crepuscule at SS0, or Arete at SSS0 or higher with Crepuscule at SS3 or lower. QTE Skill from SS3, Signature Move at SS0." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Glorious Afterglow",
          "high"
        ],
        [
          "Incandescence",
          "medium"
        ],
        [
          "Matrix Lightning",
          "medium"
        ]
      ],
      "notes": [
        "At SS3 and lower in Dark content, Glorious Afterglow has higher priority than Dead Line Timing.",
        "Matrix Lightning sometimes replaces Dead Line Timing in the Phantom Pain Cage."
      ]
    }
  },
  "Nirvatia: Dirge": {
    updated: "Steering By Light",
    notes: ["Oblivion, Parhelion and Dirge: with Oblivion at SS3 or lower Dirge uses the third build, with Oblivion at SSS0 or higher the fourth.","Oblivion, Dirge and a Tank or Breaker: Dirge uses the second build at SS3 or lower, or with a Breaker (Arete, Aeternion). At SSS0 or higher with a Tank she uses the first. The Breaker holds 4 Elemental and 4 Da Vinci, the Tank 4 of its signature set and 4 Da Vinci."],
    builds: [
      { n: "DPS · SSS0 or higher", sets: [[["Bathlon","Heisen","Chen Jiyuan","Shakespeare"],4], ["Cottie",4]], top: ["Yellow Orb", "ATK"], bottom: ["Signature Move"], note: "The Yellow Orb resonance is optional: use ATK when saving resources." },
      { n: "DPS · SS3 or lower", sets: [["Bulgakov",4], ["Cottie",4]], top: ["Yellow Orb", "ATK"], bottom: ["Signature Move"], note: "For Dirge at SS3 or lower, or with another consistent 4-piece Element applicator (a Breaker instead of Parhelion, for example)." },
      { n: "Support", sets: [["Guinevere",2], ["Bulgakov",4], ["Cottie",2]], top: ["ATK"], bottom: ["Signature Move"] },
      { n: "DPS", ranks: "all", sets: [["Da Vinci",4], ["Shakespeare",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Not recommended without Weapon Harmony. Hypertune set. This build provides a significant damage improvement compared to 4-set Guinevere as Oblivion converts the Fire Resistance Reduction from Shakespeare to all elements due to her Annihilator Class. Dirge\") deals more damage while she has field time as a result and still provides useful off-field support to her teammates via QTE, leading to improved War Zone and Phantom Pain Cage scores. Chen Jiyuan, Heisen, and Bathlon are also viable 4-set Memories, though Bathlon provides lower health than the other two so bear that in mind. Used in: Nihil hybrid support/DPS build, Usable at all Ranks with Luna: Oblivion on the team." },
      { n: "Support", sets: [["Da Vinci",4], [["Bathlon","Heisen","Chen Jiyuan","Shakespeare"],4]], top: ["Yellow Orb", "ATK"], bottom: ["Class Skill"] },
      { n: "Support", sets: [["Da Vinci",4], ["Guinevere",2], [["Einsteina","Guinevere"],2]], top: ["Yellow Orb", "ATK"], bottom: ["Class Skill"], note: "Used in Nihil Warzone when Luna and Ishmael are SSS or beyond." },
      { n: "Support", sets: [["Da Vinci",4], ["Guinevere",4]], top: ["Yellow Orb", "ATK"], bottom: ["Class Skill"], note: "For Nihil content when Luna and Ishmael are SSS0 or higher." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Superconducting Axial Ray",
          "high"
        ],
        [
          "Glorious Spear",
          "high"
        ],
        [
          "Dead Line Timing",
          "medium"
        ],
        [
          "Incandescence",
          "medium"
        ]
      ],
      "notes": [
        "Dead Line Timing rises in priority if Dirge is the DPS instead of the Support."
      ]
    }
  },
  "Nanami: Startrail": {
    updated: "Steering By Light",
    team: ["Plasma Beam team: Aeternion (DPS), Daemonissa (Support), Startrail or Pyroath (Sub-DPS). Pyroath is only better than Startrail if both Pyroath and Aeternion are SSS0 or above."],
    builds: [
      { n: "Tank", ranks: "all", sets: [["Cottie",4], ["Herschell",4]], top: ["ATK"], bottom: ["Signature Move"] },
      { n: "Support", ranks: "all", sets: [["Da Vinci",4], ["Heisen",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Without Weapon Harmony use 2-set Einsteina. Used when the Amplifier is not holding 4-set Da Vinci. Niche build since Nanami: Startrail functions as a sub-DPS character for Lightning content. Used in: Lightning support build, Usable at all Ranks." },
      { n: "Sub-DPS", ranks: "all", sets: [["Herschell",4], ["Heisen",4]], top: ["ATK"], bottom: ["Class Skill"], note: "General DPS." },
      { n: "Support", fx: "Plasma Beam", sets: [["Herschell",4], ["Da Vinci",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Only used for Plasma Warzone." },
      { n: "Sub-DPS", ranks: "all", fx: "Ignition", sets: [["Herschell",4], ["Cottie",2], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "With Inverse Crown or Aeternion as the Main DPS. If doing Startrail solo Burn/Ignition, bottom resonance slot can be Signature." },
      { n: "Sub-DPS · SSS0 or higher", fx: "Plasma Beam", sets: [["Herschell",4], ["Cottie",2], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "For Startrail at SSS0 or higher: alternates a 1 and a 3 Ult rotation." },
      { n: "Sub-DPS · SS3 or lower", sets: [["Herschell",4], ["Da Vinci",4]], top: ["ATK"], bottom: ["Class Skill"], note: "For Startrail at SS3 or lower." },
      { n: "Support", fx: "Raydiance", sets: [["Herschell",4], ["Heisen",4]], top: ["ATK"], bottom: ["Class Skill"] }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Matrix Lightning",
          "low"
        ],
        [
          "Incandescence",
          "low"
        ]
      ],
      "notes": [
        "Dead Line Timing is not used at SSS rank, since she saves several 3-Pings each cycle, unless she plays solo: then she will not have enough Orbs."
      ]
    }
  },
  "Kamui: Aeternion": {
    updated: "Steering By Light",
    team: ["Plasma Beam team: Aeternion (DPS), Daemonissa (Support), Startrail or Pyroath (Sub-DPS). Pyroath is only better than Startrail if both Pyroath and Aeternion are SSS0 or above."],
    builds: [
      { n: "DPS", main: true, sets: [["Feynman",4], ["Cottie",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Needs Weapon Harmony bound to Cottie." },
      { n: "DPS", ranks: "all", sets: [["Shakespeare",4], ["Cottie",2], ["Darwin",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Used in Fire Warzone." },
      { n: "DPS", fx: "Plasma Beam", sets: [["Heisen",4], ["Cottie",2], ["Darwin",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Dead Line Timing is preferred, but at R0 he can work without it. Used in Electroconvergence Warzone." },
      { n: "Support", ranks: "all", sets: [["Da Vinci",6], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Without Weapon Harmony keep 2-set Einsteina. As Aeternion is the main DPS of both the Fire and Plasma Beam teams with strong performance at low investment, this build is niche. Used in: Niche general Support build, Usable at all Ranks, At SSS-Rank Aeternion gets far more mileage out of 6-set Da Vinci due to Breakers adding multiple QTE charges at this Rank." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Glorious Afterglow",
          "medium"
        ],
        [
          "Incandescence",
          "medium"
        ]
      ],
      "notes": [
        "Dead Line Timing drops in priority at SS3 or higher, because of the bonus 3-Ping on each rotation.",
        "If another team member uses Domain Deconstruction, do not use it here."
      ]
    }
  },
  "Lucia: Inverse Crown": {
    updated: "Steering By Light",
    team: ["Ice team: Inverse Crown (DPS), Fortunaster (Sub-DPS) or Lucid Dreamer (Support), Spectre. With Fortunaster, Spectre is the Support; with Lucid Dreamer, Spectre is the Sub-DPS."],
    builds: [
      { n: "DPS", ranks: "all", sets: [["Pavlichenko",4], ["Chen Jiyuan",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Used in Ice Warzone." },
      { n: "DPS", fx: "Ignition", sets: [["Pavlichenko",4], ["Shakespeare",4]], top: ["ATK"], bottom: ["Signature Move"], note: "At SS0 Dead Line Timing is necessary. Used in Combustion Warzone." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Glorious Afterglow",
          "high"
        ],
        [
          "Matrix Lightning",
          "high"
        ],
        [
          "Incandescence",
          "medium"
        ]
      ],
      "notes": [
        "Dead Line Timing is not strictly necessary, but below SS3 it allows three Signature Move casts instead of two. If that matters, it becomes the first priority."
      ]
    }
  },
  "Liv: Limpidity": {
    updated: "Steering By Light",
    builds: [
      { n: "SSS0 or higher", main: true, sets: [["Natasha",4], ["Cottie",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Mostly used at SSS-Rank or higher, but it works at every rank too. It deals a little less damage, a difference you will hardly notice if you don't focus on the meta. This is Limpidity's signature build, for those who like to use her signature memories." },
      { n: "SS3 or lower", sets: [["Heisen",4], ["Cottie",4]], top: ["ATK"], bottom: ["Core Passive"], note: "Used in Lightning Warzone. For Liv when she is not SSS or SSS+. Used in Light PPC." },
      { n: "SS3 or lower", fx: "Darkflow", sets: [["Poincare",4], ["Cottie",4]], top: ["ATK"], bottom: ["Core Passive"], note: "Used in Darkflow Warzone." },
      { n: "SSS0 or higher", sets: [["Heisen",4], ["Cottie",4]], top: ["ATK"], bottom: ["Signature Move"] },
      { n: "SSS0 or higher", fx: "Darkflow", sets: [["Natasha",4], ["Cottie",2], ["Poincare",2]], top: ["ATK"], bottom: ["Signature Move"] },
      { n: "SSS0 or higher", fx: "Darkflow", sets: [["Poincare",4], ["Cottie",4]], top: ["ATK"], bottom: ["Signature Move"], note: "An alternative to the Natasha build." },
      { n: "PPC", ranks: "all", sets: [["Heisen",4], ["Frederick",4]], top: ["ATK"], bottom: ["Core Passive", "Signature Move"], note: "Switch Core Passive Resonance to Signature Move if Limpidity is SSS-Rank or higher. Without Weapon Harmony use 2-set Cottie. Hypertune set. 4-set Frederick enables large single cycle burst damage which synergizes with Limpidity's moveset as she both triggers Matrix and gains enough Signature Energy for her Signature Move by holding Dodge. If a single Signature Move cycle does not do enough damage, use 4-set Cottie instead of Frederick, assuming you have the Signal Orbs. Bottom resonance: Light of Awakening / Cosmic Rebirth: Core Passive +1 / Signature Move Level +1. Used in: Quick Phantom Pain Cage clears, Usable at all Ranks." },
      { n: "DPS", ranks: "all", fx: "Darkflow", sets: [["Bathlon",4], ["Cottie",2], ["Poincare",2]],top: ["ATK"], bottom: ["Core Passive", "Signature Move"], note: "Switch Core Passive Resonance to Signature Move if Limpidity is SSS-Rank or higher. Without Weapon Harmony keep 2-set Cottie. Hypertune set. 2-set Cottie enables multiple Signature Move cycles each rotation. 4-set Poincare provides greater single cycle damage output, making it useful for Phantom Pain Cage. Bottom resonance: Light of Awakening / Cosmic Rebirth: Core Passive +1 / Signature Move Level +1. Used in: Main Darkflow DPS build, Usable at all Ranks with Geiravor as Support and Epitaph as Tank." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Glorious Afterglow",
          "high"
        ],
        [
          "Matrix Lightning",
          "high"
        ],
        [
          "Incandescence",
          "medium"
        ],
        [
          "Dead Line Timing",
          "medium"
        ]
      ],
      "notes": [
        "Dead Line Timing is not needed below SS3 or in Darkflow content. With the triple Signature Move cycle at SS3 or higher, or to greatly extend her field time, it becomes the first priority."
      ]
    }
  },
  "Karenina: Effulgence": {
    updated: "Steering By Light",
    notes: ["SS0 Effulgence and the Cottie builds need Dead Line Timing."],
    builds: [
      { n: "DPS", ranks: "all", sets: [["Santiago",4], ["Patton",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Used in Warzone. Assumes you're using Selena: Pianissimo." },
      { n: "DPS", fx: "Darkflow", sets: [["Santiago",4], ["Bathlon",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Normal Darkflow, with Limpidity. Used in Darkflow Warzone." },
      { n: "DPS", sets: [["Santiago",4], ["Cottie",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Used in Warzone. Assumes the team uses Hanying: Solacetune in the team. Assumes Hanying: Solacetune is atleast SSS." },
      { n: "DPS", fx: "Darkflow", sets: [["Santiago",4], ["Cottie",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Solo, or a team without Limpidity." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Glorious Afterglow",
          "medium"
        ],
        [
          "Incandescence",
          "medium"
        ],
        [
          "Matrix Lightning",
          "medium"
        ]
      ],
      "notes": [
        "Dead Line Timing is unnecessary: Effulgence does not rely on the extra Signal Orbs to finish her damage cycle.",
        "If another team member uses Domain Deconstruction, use Glorious Afterglow instead."
      ]
    }
  },
  "Lucia: Pyroath": {
    updated: "Steering By Light",
    team: ["Plasma Beam team: Aeternion (DPS), Daemonissa (Support), Startrail or Pyroath (Sub-DPS). Pyroath is only better than Startrail if both Pyroath and Aeternion are SSS0 or above."],
    builds: [
      { n: "DPS", ranks: "all", fx: "Plasma Beam", sets: [["Heraclitus",4], ["Cottie",2], ["Einsteina",2]], top: ["ATK"], bottom: ["Signature Move"], note: "This set will only be used for affix content with the plasma affix enabled." },
      { n: "DPS", ranks: "all", sets: [["Cottie",4], ["Heraclitus",4]], top: ["ATK"], bottom: ["Signature Move"] },
      { n: "DPS", sets: [["Heraclitus",4], ["Shakespeare",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Not recommended without Weapon Harmony. Hypertune set. Used for fast clears by sacrificing Signature Move loops in favor of higher single-cycle DPS output. Can see use as a low-investment War Zone build at SS0-Rank, paired with Watanabe: Epitaph holding 4-set Cottie. Used in: Phantom Pain Cage, War Zone." },
      { n: "DPS", fx: "Plasma Beam", sets: [["Wilde",4], ["Heraclitus",4]],top: ["ATK"], bottom: ["Signature Move"] }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Glorious Afterglow",
          "high"
        ],
        [
          "Matrix Lightning",
          "medium"
        ],
        [
          "Incandescence",
          "medium"
        ]
      ],
      "notes": [
        "Dead Line Timing is not strictly required, since the signature weapon gives Signal Orbs, but the first damage cycle has to be cut short without the two extra starting Orbs.",
        "In Plasma Beam content Dead Line Timing is highly recommended."
      ]
    }
  },
  "Luna: Oblivion": {
    updated: "Steering By Light",
    builds: [
      { n: "DPS", ranks: "all", sets: [["Cleopatra",4], ["Cottie",2], [["Cottie","Einsteina"],2]], top: ["ATK"], bottom: ["Signature Move"], note: "Use Einsteina if Oblivion is at SS3 or lower, or in a team without Parhelion. Requires Leap." },
      { n: "DPS", ranks: "all", sets: [["Cleopatra",4], ["Cottie",4]], top: ["ATK"], bottom: ["Signature Move"] }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Glorious Afterglow",
          "medium"
        ],
        [
          "Matrix Lightning",
          "medium"
        ]
      ],
      "notes": [
        "With her Character Leap Dead Line Timing is unnecessary: she has enough Signal Orb generation for each rotation.",
        "The priority depends on the playstyle: Matrix Lightning for a burst, single fast clear (hard to use fully); Glorious Afterglow if the Matrix does not line up with the peak damage; Dead Line Timing for a sustained output with several cycles in one rotation.",
        "If in doubt: Glorious Afterglow for the Phantom Pain Cage and Dead Line Timing everywhere else."
      ]
    }
  },
  "Watanabe: Epitaph": {
    updated: "Steering By Light",
    builds: [
      { n: "Support · SSS0 or higher", fx: "Darkflow", sets:[["Bathlon",4], ["Da Vinci",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Use when running Anabasis as the Sub-DPS." },
      { n: "Sub-DPS", ranks: "all", main: true, sets: [["Alphonse",4], ["Shakespeare",4]], top: ["Red Orb"], bottom: ["Class Skill"], note: "Without Weapon Harmony use 2-set Einsteina. Hypertune Set. Epitaph only performs a single Signature Move cycle, putting the emphasis on high DPS output. 4-set Alphonse lets Firepower Bulwark reduce Fire Resistance Reduction, making it crucial. With Character Leap this becomes even more important due to maximal uptime of Firepower Bulwark off of Epitaph's QTE. Used in: Fire War Zone sub-DPS build with Lucia: Pyroath as main DPS, Usable at all Ranks, If Epitaph is at SSS-Rank prioritize this build." },
      { n: "DPS", ranks: "all", sets: [["Alphonse",4], ["Cottie",4]], top: ["Red Orb"], bottom: ["Signature Move"], note: "Without Weapon Harmony keep 2-set Cottie. Hypertune Set. 2-set Cottie helps save Orbs since Explosive Purge now requires 3 Blaze Orbs. With Character Leap this is further improved due to bonus Blaze Orb generation. Used in: Main DPS build with another teammate holding 4-set Shakespeare, Niche build, Usable at all Ranks." },
      { n: "Support", ranks: "all", sets: [["Shakespeare",4], ["Da Vinci",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Without Weapon Harmony use 2-set Einsteina. This build sacrifices damage output in favor of providing greater team support. Epitaph does not have field time with this build, so 4-set Alphonse is unnecessary. Used in: Support-oriented Phantom Pain Cage build for use with Pyroath as main DPS, Usable at all Ranks." },
      { n: "Support · SSS0 or higher", sets: [["Da Vinci",4], ["Gloria",2], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Recommended as support build for fast PPC Clears using Kamui: Aeternion. Recommended as a filler support in the team for SSS Tank passive (-3 second cooldown reduction) Requires leap, SSS rank and Signature Weapon. Used in: Phantom Pain Cage, Warzone." },
      { n: "Support · SSS0 or higher", sets: [["Alphonse",4], ["Da Vinci",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Recommended for fire teams that don't have SSS Kamui: Aeternion but have SSS Watanabe: Epitaph. Requires Leaped and SSS Watanabe. Harmony Set (Requires Harmony on Signature 6* Weapon) Used in: High Rank and Warzone." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Dead Line Timing",
          "medium"
        ],
        [
          "Incandescence",
          "medium"
        ],
        [
          "Resonant Echo",
          "low"
        ]
      ],
      "notes": [
        "Dead Line Timing rises in priority when the team wants Epitaph to finish several Signature Move cycles per rotation without Cottie.",
        "With his Character Leap, Resonant Echo becomes unnecessary."
      ]
    }
  },
  "Hanying: Solacetune": {
    updated: "Steering By Light",
    builds: [
      { n: "PPC Tank", ranks: "all", sets: [["Chang Wuzi",4], ["Catherine",2], ["Cottie",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Without Weapon Harmony keep 2-set Catherine. Hypertune set. 2-set Cottie enables a quick Signature Move activation after the main DPS runs through their damage cycle. Used in: Quick Phantom Pain Cage clears with the Support using 4-set Da Vinci." },
      { n: "Sub-DPS", ranks: "all", sets: [["Chang Wuzi",4], ["Cottie",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Used if you lack Solacetune's signature weapon. Preferred build for Solacetune solo. Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." },
      { n: "Tank", sets: [["Catherine",2], ["Chang Wuzi",4], ["Darwin",2]], top: ["ATK"], bottom: ["Core Passive"] },
      { n: "Sub-DPS", ranks: "all", sets: [["Chang Wuzi",4], ["Patton",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Harmony Set (Requires Harmony on Signature 6* Weapon) Requires Leap." },
      { n: "Sub-DPS", ranks: "all", fx: "Ultima Slash", sets: [["Chang Wuzi",4], ["Patton",4]], top: ["ATK"], bottom: ["Class Skill"] },
      { n: "Support", ranks: "all", sets: [["Chang Wuzi",4], ["Da Vinci",4]], top: ["ATK"], bottom: ["Class Skill"] }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Dead Line Timing",
          "medium"
        ],
        [
          "Incandescence",
          "low"
        ],
        [
          "Matrix Lightning",
          "low"
        ]
      ],
      "notes": [
        "Swap the resonances depending on the situation."
      ]
    }
  },
  "Wanshi: Lucid Dreamer": {
    updated: "Steering By Light",
    team: ["Ice team: Inverse Crown (DPS), Fortunaster (Sub-DPS) or Lucid Dreamer (Support), Spectre. With Fortunaster, Spectre is the Support; with Lucid Dreamer, Spectre is the Sub-DPS.","Glaciation team: Fortunaster (DPS), Helentine (DPS), Pianissimo (Support). Lucid Dreamer or Spectre can replace Pianissimo."],
    builds: [
      { n: "Tank", ranks: "all", sets: [["Liston",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "General Tank. Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." },
      { n: "PPC Support", ranks: "all", sets: [["Da Vinci",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "QTE support set for solo Qu:Shukra DPS in Pain Cage without swapping. Used in: Pain Cage." },
      { n: "Tank", ranks: "all", sets: [["Einsteina",2], ["Liston",4]], top: ["ATK"], bottom: ["Class Skill"], note: "No Weapon Harmony, usable at every stage. Darwin can be added as Harmony." },
      { n: "PPC Support", ranks: "all", sets: [["Da Vinci",4], ["Chen Jiyuan",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Harmony QTE tank support set (Requires Harmony on Signature 6* Weapon) Used only if Da Vinci is not already on another team member. Used in: Pain Cage." },
      { n: "Support", ranks: "all", sets: [["Gloria",2], ["Da Vinci",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"] },
      { n: "Tank", sets: [["Cottie",4], ["Liston",4]], top: ["ATK"], bottom: ["Signature Move"] },
      { n: "Tank", ranks: "all", sets: [["Chen Jiyuan",4], ["Liston",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Liston can be swapped for 4 Cottie, but it is better not to." },
      { n: "Support", ranks: "all", sets: [["Liston",4], ["Da Vinci",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Harmony Set (Requires Harmony on Signature 6* Weapon) Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." },
      { n: "Sub-DPS", ranks: "all", sets: [["Liston",4], ["Chen Jiyuan",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Harmony Set (Requires Harmony on Signature 6* Weapon) Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." },
      { n: "Support", fx: "Glaciation", sets: [["Liston",4], ["Da Vinci",4]], top: ["ATK"], bottom: ["Class Skill"] }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Incandescence",
          "low"
        ],
        [
          "Matrix Lightning",
          "low"
        ]
      ],
      "notes": [
        "If Lucid Dreamer takes up more field time, swap the priority of Incandescence and Matrix Lightning."
      ]
    }
  },
  "Vera: Geiravor": {
    updated: "Steering By Light",
    builds: [
      { n: "Support · SS3 or lower", sets: [["Da Vinci",4], ["Cottie",2], ["Guinevere",2]], top: ["ATK"], bottom: ["Class Skill"] },
      { n: "Support · SS3 or lower", fx: "Darkflow", sets: [["Da Vinci",4], ["Cottie",2], ["Guinevere",2]], top: ["ATK"], bottom: ["Class Skill"] },
      { n: "Support · SSS0 or higher", sets: [["Da Vinci",4], ["Guinevere",2], [["Guinevere","Einsteina"],2]], top: ["ATK"], bottom: ["Class Skill"], note: "Use Guinevere if Pyroath is carrying Einsteina. Recommended when the meta team for fire is SSS rank. Can swap Harmony between Guinevere and Einsteina depending on situation." },
      { n: "Support · SSS0 or higher", fx: "Darkflow", sets: [["Da Vinci",4], ["Guinevere",2], [["Guinevere","Einsteina"],2]], top: ["ATK"], bottom: ["Class Skill"] },
      { n: "DPS", ranks: "all", main: true, sets: [["Hervor",4], ["Cottie",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Without Weapon Harmony keep 2-set Cottie. Hypertune set. 4-set Hervor enables additional field time through its bonus Orb generation which lets Geiravor increase her damage output. Other teammates will use Support-oriented Memories. Used in: Main Fire DPS build when using Geiravor as a solo damage dealer, Usable at all Ranks, Niche build." },
      { n: "Sub-DPS", ranks: "all", sets: [["Shakespeare",4], ["Cottie",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Without Weapon Harmony keep 2-set Cottie. Hypertune set. Geiravor requires Dead Line Timing due to the lack of Orb generation from 4-set Hervor. In exchange, this build provides her with far greater damage output and ease of use with multiple Signature Move cycles. Used in: Alternative sub-DPS build for War Zone with Epitaph below SSS-Rank, Epitaph uses 4-set Alphonse, 4-set Da Vinci, and Lingya as his CUB, Requires Dead Line Timing Weapon Resonance, Usable at all Ranks." },
      { n: "Sub-DPS", ranks: "all", fx: "Darkflow", sets: [["Bathlon",4], ["Cottie",2], ["Einsteina",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Without Weapon Harmony keep 2-set Cottie. Hypertune set. Geiravor requires Dead Line Timing due to the lack of Orb generation from 4-set Hervor. In exchange, this build provides her with far greater damage output and ease of use with multiple Signature Move cycles. The Dark DMG Bonus from Bathlon also applies to Darkflow DMG. Used in: Darkflow sub-DPS build, Requires Dead Line Timing Weapon Resonance, Without Dead Line Timing use 4-set Hervor and 4-set Bathlon, Usable at all Ranks." },
      { n: "Sub-DPS", ranks: "all", sets: [["Guinevere",4], ["Cottie",2], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Dead Line Timing is needed for the double rotation. Recommended for all ranks when the fire team is NOT SSS. Used as an alternative set when using SS0-SS3 Kamui and SSS0 or higher Watanabe. Einsteina usage varies from zone to zone, you can shift between Einsteina and Cottie on Harmony." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Superconducting Axial Ray",
          "high"
        ],
        [
          "Glorious Spear",
          "high"
        ],
        [
          "Incandescence",
          "medium"
        ]
      ],
      "notes": [
        "Dead Line Timing is used for a double Signature Move cycle without the 4-piece Hervor. As a strict Support it is unnecessary."
      ]
    }
  },
  "Veronica: Aegis": {
    updated: "Steering By Light",
    builds: [
      { n: "PPC", ranks: "all", fx: "Ignition", sets: [["Shakespeare",4], ["Cottie",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Without Weapon Harmony keep 2-set Cottie. Hypertune set. Aegis performs multiple Signature Move cycles in each rotation if she is the main Ignition DPS, rendering Keats unnecessary in the majority of scenarios. 4-set Keats improves single cycle Ignition damage output more than 4-set Cottie, making it preferable for quick Phantom Pain Cage clears. Used in: Ignition DPS build when using Aegis alongside a Fire Amplifier, Usable at all Ranks." },
      { n: "Support", ranks: "all", sets: [["Philip II",4], ["Keats",2], ["Catherine",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Without Weapon Harmony keep 2-set Keats. Aegis can trigger the effects of 4-set Philip II in a single QTE, giving it higher priority than some other supportive Memory sets. Used in: Physical Support build for Phantom Pain Cage, Hanying: Solacetune runs 4-set Da Vinci, Usable at all Ranks." },
      { n: "Support", fx: "Ignition", sets: [["Keats",4], ["Shakespeare",4]],top: ["ATK"], bottom: ["Signature Move"] },
      { n: "Support", sets: [["Keats",2], ["Da Vinci",4]], top: ["ATK"], bottom: ["Class Skill"], note: "No Weapon Harmony." },
      { n: "Support", sets: [["Keats",4], ["Patton",4]], top: ["ATK"], bottom: ["Signature Move"] },
      { n: "Support", ranks: "all", sets: [["Keats",2], ["Da Vinci",4], ["Philip II",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Used in Physical Warzone." },
      { n: "Support", fx: "Ignition", sets: [["Da Vinci",4], ["Guinevere",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Used in Ignition Warzone." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Superconducting Axial Ray",
          "high"
        ],
        [
          "Glorious Spear",
          "high"
        ],
        [
          "Incandescence",
          "medium"
        ],
        [
          "Matrix Lightning",
          "medium"
        ]
      ],
      "notes": [
        "With another Amplifier that has a weapon resonance, swap the priority."
      ]
    }
  },
  "Lucia: Lotus": {
    builds: [
      { n: "DPS", sets: [["Patton",4], ["Frederick",2]], top: ["ATK"], bottom: ["Core Passive"], note: "General DPS Set. Used in high difficulty content where survival is more important than clearing speed. Condelina can be used as an affordable alternative to Frederick. Condelina boosts Lotus' Core Passive attacks. Used in: High difficulty content." },
      { n: "DPS", ranks: "all", sets: [["Patton",4], ["Condelina",2], ["Charlotte",2]], top: ["ATK"], bottom: ["Core Passive"], note: "Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." },
      { n: "DPS", ranks: "all", sets: [["Condelina",2], ["Patton",4]], top: ["ATK"], bottom: ["Core Passive"] }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Matrix Lightning",
          "high"
        ],
        [
          "Glorious Afterglow",
          "medium"
        ]
      ],
      "notes": [
        "Glorious Afterglow sometimes replaces Deadline Timing in Phantom Pain Cage.",
        "Leave Glorious Afterglow for last.",
        "Focus on Tank and Support/Amplifier resonances first before unlocking the third Attacker resonance."
      ]
    }
  },
  "Liv: Eclipse": {
    builds: [
      { n: "Support", ranks: "all", sets: [["Da Vinci",4], ["Philip II",2]], top: ["ATK"], bottom: ["ATK"], note: "QTE support set. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "DPS", sets: [["Darwin",4], ["Leeuwenhoek",2]], top: ["ATK"], bottom: ["Core Passive"], note: "DPS set. Used in high difficulty content where survival is more important than clearing speed. Used in: High difficulty content." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Glorious Spear",
          "high"
        ],
        [
          "Superconducting Axial Ray",
          "high"
        ],
        [
          "Dead Line Timing",
          "low"
        ]
      ],
      "notes": [
        "We don't recommend resonating Eclipse's Weapon unless you are a high spender.",
        "She has been replaced by Liv: Empyrea / Selena: Capriccio in the majority of competitive content."
      ]
    }
  },
  "Lee: Palefire": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Shakespeare",4], ["Darwin",2]], top: ["ATK"], bottom: ["ATK"], note: "General DPS set (Leap). You can keep any Red Orb/Core Passive Resonances as they perform better in certain situations where you don't use the Signature Move. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "Support", sets: [["Da Vinci",4], ["Darwin",2]], top: ["ATK"], bottom: ["ATK"], note: "Can just be borrowed from other characters. Leap aet for Liv: Empyrea / Nanami: Starfarer / Lee: Palefire team compositions. Offers QTE support and fills the gap during Empyrea's / Remote Star's downtime. This set uses Darwin because Palefire cannot trigger Einsteina on QTE. Used in: War Zone, Norman Revival Plan, High difficulty content." },
      { n: "PPC", sets: [["Hanna",4], ["Darwin",2]], top: ["Blue Orb"], bottom: ["ATK"], note: "Used to quckly defeat Phantom Pain Cage: Advanced Zone bosses on lower levels. Used in: Phantom Pain Cage." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Matrix Lightning",
          "high"
        ],
        [
          "Glorious Afterglow",
          "medium"
        ]
      ],
      "notes": [
        "Glorious Afterglow sometimes replaces Deadline Timing in Phantom Pain Cage.",
        "Leave Glorious Afterglow for last.",
        "Focus on Tank and Support/Amplifier resonances first before unlocking the third Attacker resonance."
      ]
    }
  },
  "Kamui: Bastion": {
    builds: [
      { n: "DPS", sets: [["Hanna",4], ["Cottie",2]], top: ["ATK"], bottom: ["Class Skill"], note: "DPS set. Mainly used in Babel Tower. Bastion is typically not used as a Da Vinci QTE support. Ayla: Brilliance is a more effective physical QTE support in most cases. Used in: High difficulty content." },
      { n: "Tank", ranks: "all", sets: [["Patton",4], ["Catherine",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Main Tank build. Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." },
      { n: "DPS", ranks: "all", sets: [["Hanna",4], ["Patton",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." },
      { n: "Support", sets: [["Da Vinci",4], ["Catherine",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Physical QTE debuff set. Use Voltaire / Lantern Festival: Reunion if someone else is already carrying Catherine. Used in: Phantom Pain Cage, Norman Revival Plan, High difficulty content." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Dead Line Timing",
          "medium"
        ],
        [
          "Resonant Echo",
          "medium"
        ],
        [
          "Boundary's Annihilation",
          "low"
        ]
      ],
      "notes": [
        "Boundary's Annihilation is mainly equipped in Phantom Pain Cage to keep 100% HP for the highest possible score."
      ]
    }
  },
  "Nanami: Storm": {
    builds: [
      { n: "Support", sets: [["Da Vinci",4], ["Catherine",2]], top: ["Blue Orb"], bottom: ["Class Skill"], note: "QTE support set. Outclassed completely by Rosetta: Rigor. Only worth investing in if you do not have Rosetta: Rigor or need extra characters for content like Babel Tower. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "Tank", ranks: "all", sets: [["Patton",4], ["Catherine",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Dead Line Timing",
          "medium"
        ],
        [
          "Resonant Echo",
          "medium"
        ],
        [
          "Boundary's Annihilation",
          "low"
        ]
      ],
      "notes": [
        "Boundary's Annihilation is mainly equipped in Phantom Pain Cage to keep 100% HP for the highest possible score."
      ]
    }
  },
  "Bianca: Zero": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Patton",4], ["Cottie",2]], top: ["ATK"], bottom: ["Signature Move"], note: "General DPS set. Used in: Phantom Pain Cage, Norman Revival Plan, High difficulty content." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Matrix Lightning",
          "high"
        ],
        [
          "Glorious Afterglow",
          "medium"
        ]
      ],
      "notes": [
        "Glorious Afterglow sometimes replaces Deadline Timing in Phantom Pain Cage.",
        "Leave Glorious Afterglow for last.",
        "Focus on Tank and Support/Amplifier resonances first before unlocking the third Attacker resonance."
      ]
    }
  },
  "Karenina: Blast": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Hanna",4], ["Darwin",2]], top: ["ATK"], bottom: ["Core Passive"], note: "General DPS set. Allows frequent Core Passive activation and boosts her solid 3-Ping damage. Used in: War Zone, High difficulty content." },
      { n: "Support", sets: [["Da Vinci",4], ["Voltaire",2]], top: ["ATK"], bottom: ["ATK"], note: "Can just be borrowed from other characters. QTE support for the Lee: Entropy / Rosetta: Rigor team in War Zone. QTE support for the Lucia: Crimson Abyss / Rosetta: Rigor team in War Zone. Lantern Festival: Reunion is a viable alternative to Voltaire as well. If you are clearing waves fast, replace Voltaire with Catherine to have better debuff coverage. Catherine does not stack, but Catherine on Rosetta has a cooldown. Using a Double QTE Trigger on Rosetta's Catherine will not apply the effect on the next wave; having another set on Karenina bypasses this problem. Double QTE Trigger: activate the QTE of the character who is not holding Da Vinci, wait until they finish their QTE animation and disappear from the field, activate the Da Vinci user's QTE and trigger the first character's QTE again (via Da Vinci's effect). Used in: War Zone." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Matrix Lightning",
          "high"
        ],
        [
          "Glorious Afterglow",
          "medium"
        ]
      ],
      "notes": [
        "Glorious Afterglow sometimes replaces Deadline Timing in Phantom Pain Cage.",
        "Leave Glorious Afterglow for last.",
        "Focus on Tank and Support/Amplifier resonances first before unlocking the third Attacker resonance."
      ]
    }
  },
  "Watanabe: Nightblade": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Patton",4], ["Darwin",2]], top: ["ATK"], bottom: ["Core Passive"], note: "General DPS set. Used in high difficulty content where survival is more important than clearing speed. Used in: High difficulty content." },
      { n: "PPC Support", sets: [["Voltaire",2], ["Patton",2], ["Leeuwenhoek",2]], top: ["ATK"], bottom: ["QTE Skill"], note: "QTE support set. Used to quickly defeat Phantom Pain Cage: Advanced Zone bosses on lower floors. Used in: Phantom Pain Cage." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Matrix Lightning",
          "high"
        ],
        [
          "Glorious Afterglow",
          "medium"
        ]
      ],
      "notes": [
        "Glorious Afterglow sometimes replaces Deadline Timing in Phantom Pain Cage.",
        "Leave Glorious Afterglow for last.",
        "Focus on Tank and Support/Amplifier resonances first before unlocking the third Attacker resonance."
      ]
    }
  },
  "Liv: Lux": {
    builds: [
      { n: "Support", ranks: "all", sets: [["Da Vinci",4], ["Guinevere",2]], top: ["ATK"], bottom: ["ATK"], note: "QTE support set. Used whenever there is a main DPS and sub-DPS. A typical team composition would be Bianca: Veritas / Vera: Garnet / Liv: Lux. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content. Used when there is a DPS and sub DPS i.e. Lux / Veritas / Garnet Lux." },
      { n: "Support", sets: [["Guinevere",4], ["Lantern Festival - Reunion",2]], top: ["ATK"], bottom: ["ATK"], note: "QTE Support. Used for supporting a solo DPS. Better heals and stronger buffs. Paired with Chrome: Arclight using Da Vinci \\+ Einsteina. Lux can activate Guinevere's Drone in a single QTE. Use Samantha if you don't own Lantern Festival: Reunion. Used in: Phantom Pain Cage, Norman Revival Plan, High difficulty content." },
      { n: "Support", sets: [["Guinevere",4], ["Gloria",2]], top: ["ATK"], bottom: ["ATK"], note: "QTE Support, used for supporting a solo DPS. Better heals and higher buffs, paired with a lightning tank holding 4x Da Vinci. Lux can activate Guinevere Drone in a single QTE. Use 2x Lantern over 2x Gloria if you have it. Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Glorious Spear",
          "high"
        ],
        [
          "Superconducting Axial Ray",
          "high"
        ],
        [
          "Dead Line Timing",
          "low"
        ]
      ]
    }
  },
  "Lucia: Dawn": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Heisen",4], ["Darwin",2]], top: ["ATK"], bottom: ["Core Passive"], note: "Used after her Leap becomes available. It is recommended to directly build this set. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "DPS", sets: [["Heisen",4], ["Tifa",2]], top: ["ATK"], bottom: ["Core Passive"] },
      { n: "PPC Support", sets: [["Heisen",4], ["Gloria",2]], top: ["ATK"], bottom: ["QTE Skill"], note: "QTE support for quick Lightning team clears. Paired with Bianca: Veritas using Hanna \\+ Darwin. Or Vera: Garnet solo DPS. Used in: Phantom Pain Cage." },
      { n: "DPS", sets: [["Heisen",4], ["Cottie",2]], top: ["ATK"], bottom: ["Core Passive"], note: "Used in high difficulty content where survival is more important than clearing speed. Current Global set for Dawn, gives frequent i-frames from her Signature Move. If you're confident in your gameplay, you can opt for 2-Piece Frederick instead of Cottie for more damage. Used in: High difficulty content." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Matrix Lightning",
          "high"
        ],
        [
          "Glorious Afterglow",
          "medium"
        ]
      ],
      "notes": [
        "Glorious Afterglow sometimes replaces Deadline Timing in Phantom Pain Cage.",
        "Leave Glorious Afterglow for last.",
        "Focus on Tank and Support/Amplifier resonances first before unlocking the third Attacker resonance."
      ]
    }
  },
  "Lee: Entropy": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Patton",4], ["Darwin",2]], top: ["ATK"], bottom: ["Core Passive"], note: "General DPS set. Offers good performance in all modes at all Ranks. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "DPS", sets: [["Darwin",4], ["Leeuwenhoek",2]], top: ["ATK"], bottom: ["ATK"], note: "Alternative DPS set. Offers slightly higher damage, but needs good Signal Orb management (and thus is forced to contend with Orb RNG) The 2-piece set could be Patton or Frederick, up to personal prefernce. Feel free to experiment and use your favorite. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "DPS · SSS0 or higher", sets: [["Hanna",4], ["Darwin",2]], top: ["Yellow Orb"], bottom: ["ATK"], note: "Recommended at SSS-Rank or higher. Used to burst down bosses on lower floors of Phantom Pain Cage: Ultimate Zone with Yellow Orbs. Used to burst down bosses on higher floors of Phantom Pain Cage: Advanced Zone with Yellow Orbs. Physical War Zone is heavily reliant on Double QTE Triggers in the future and Hanna makes this a lot more consistent. Used in: Phantom Pain Cage, War Zone." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Matrix Lightning",
          "high"
        ],
        [
          "Glorious Afterglow",
          "medium"
        ]
      ],
      "notes": [
        "Glorious Afterglow sometimes replaces Deadline Timing in Phantom Pain Cage.",
        "Leave Glorious Afterglow for last.",
        "Make sure you have the Tank and Support resonances done before doing this one, as it's weaker than the other resonances."
      ]
    }
  },
  "Liv: Luminance": {
    builds: [
      { n: "Support", sets: [["Da Vinci",4], ["Philip II",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Leap set. Best QTE Support for Physical teams. Requires Leap. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content. Best physical support build option for Luminance." },
      { n: "DPS", sets: [["Patton",4], ["Darwin",2]], top: ["ATK"], bottom: ["Signature Move"], note: "DPS set. Requires Leap. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "Support", sets: [["Hanna",4], ["Cottie",2]], top: ["ATK"], bottom: ["ATK"], note: "Additional Matrixes triggered by Hanna paired with Cottie for frequent Signature Moves give Luminance very high survivability. Used in: High difficulty content." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Glorious Spear",
          "high"
        ],
        [
          "Superconducting Axial Ray",
          "high"
        ],
        [
          "Dead Line Timing",
          "low"
        ]
      ],
      "notes": [
        "We only recommend resonating her weapon after her rework in A New Divide.",
        "We recommend resonating Type Zero instead of Dragon Wind as it suits her play style better."
      ]
    }
  },
  "Kamui: Tenebrion": {
    builds: [
      { n: "Tank", ranks: "all", sets: [["Bathlon",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "General-purpose set if paired with Luna: Laurel. Bathlon provides debuffs for Luna: Laurel on QTE and still allows Tenebrion to deal damage on-field. Maintaining Tenebrion's Signature Move buff is not a concern since Bathlon provides Signal Orbs for Tenebrion and Luna's on-field time is very long. Double QTE Triggers are extremely important for Luna, so Tenebrion should not be using Da Vinci. Double QTE Trigger: activate the QTE of the character who is not holding Da Vinci, wait until they finish their QTE animation and disappear from the field, activate the Da Vinci user's QTE and trigger the first character's QTE again (via Da Vinci's effect). Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "Sub-DPS", sets: [["Hanna",4], ["Einsteina",2]], top: ["Red Orb"], bottom: ["Class Skill"], note: "Sub-DPS set for general content when paired with Watanabe: Astral. Hanna Matrixes help with survivability on hard stages. Not recommended to invest much in if you're planning to get Luna: Laurel. Einsteina offers higher ATK than Hanna but placing Einsteina in Grid 1-3 allows for easy swapping between all three sets. Used in: War Zone, High difficulty content." },
      { n: "Support", sets: [["Da Vinci",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "QTE support set. Phantom Pain Cage only set for now. Starts seeing more usage after Selena: Capriccio's release. Usage becomes high after Capriccio's buff. Typically paired with Vera: Rozen's Buff Set. Selena: Capriccio buff-orientated set. Karenina: Scire solo DPS support set. Used in: Phantom Pain Cage, Norman Revival Plan, High difficulty content." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Dead Line Timing",
          "medium"
        ],
        [
          "Resonant Echo",
          "medium"
        ],
        [
          "Boundary's Annihilation",
          "low"
        ]
      ],
      "notes": [
        "Boundary's Annihilation is mainly equipped in Phantom Pain Cage to keep 100% HP for the highest possible score."
      ]
    }
  },
  "Karenina: Ember": {
    builds: [
      { n: "DPS", sets: [["Shakespeare",4], ["Darwin",2]], top: ["Red Orb", "Yellow Orb"], bottom: ["ATK"], note: "Set suited for Embers with a large amount of field time, as it provides consistent damage. Current Global set for most situations, since swapping to Nanami: Pulse or Sophia: Silverfang means a loss in damage output. CN set for low investment Embers. Top resonance: Lightblade Strike x3 + Covering Barrage x3: Red/Yellow Orb Level +1. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "DPS", ranks: "all", sets: [["Hanna",4], ["Darwin",2]], top: ["Yellow Orb"], bottom: ["ATK"], note: "Primarily a Phantom Pain Cage burst set for now on Global. Sees a lot more use in CN, provided your Ember is well invested, since a large amount of field time is taken up by Liv: Empyrea. You can keep any Red Orb Resonaces if Phantom Pain Cage is not a priority for you. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "Support", sets: [["Da Vinci",4], ["Einsteina",2]], top: ["Yellow Orb"], bottom: ["ATK"], note: "Can just be borrowed from other characters. Set for Liv: Empyrea / Nanami: Starfarer / Karenina: Ember team compositions. Offers QTE support and fills the gap during Empyrea's / Remote Star's downtime. Used in: War Zone, Norman Revival Plan, High difficulty content." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Matrix Lightning",
          "high"
        ],
        [
          "Glorious Afterglow",
          "medium"
        ]
      ],
      "notes": [
        "Glorious Afterglow sometimes replaces Deadline Timing in Phantom Pain Cage.",
        "Leave Glorious Afterglow for last.",
        "Make sure you have the Tank and Support resonances done before doing this one, as it's weaker than the other resonances."
      ]
    }
  },
  "Nanami: Pulse": {
    builds: [
      { n: "Support", sets: [["Da Vinci",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "General-purpose QTE support set. Used in: War Zone, Norman Revival Plan, High difficulty content." },
      { n: "PPC Support", sets: [["Shakespeare",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Primarily used in Phantom Pain Cage as a QTE debuffer for Karenina: Ember using Hanna. Starting with The Surviving Lucem used for solo Liv: Empyrea Phantom Pain Cage strategies as well. Used in: Phantom Pain Cage. Alternate build. Used if another team member is already holding 4x Da Vinci." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Resonant Echo",
          "medium"
        ],
        [
          "Boundary's Annihilation",
          "low"
        ]
      ],
      "notes": [
        "Boundary's Annihilation is mainly equipped in Phantom Pain Cage to keep 100% HP for the highest possible score."
      ]
    }
  },
  "Lucia: Crimson Abyss": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Frederick",4], ["Darwin",2]], top: ["ATK"], bottom: ["Core Passive"], note: "Strong performance across all content. This set allows the highest burst damage possible, which perfectly suits her Sword Wave kit. There is a widespread misconception to \"only use this set if you're a skilled player with good dodge management and debuff timing\". In practice you just need to know how to time/manage Matrix and enter Blade Will mode. Dodge an attack to activate Matrix, use a 3-Ping Blue Signal Orb followed by another 3-Ping and an additional dodge to maximize Frederick's damage buff. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "DPS", sets: [["Patton",4], ["Darwin",2]], top: ["ATK"], bottom: ["Core Passive"], note: "Offers consistent but lower damage than Frederick. Performance in War Zone is on par with or even slightly better than the Frederick set. Can be used for quick Phantom Pain Cage: Advanced Zone clears that don't require Matrix-dodging (high investment necessary). In CN this set is basically never used, thus we don't recommend building it. Used in: Phantom Pain Cage, War Zone." },
      { n: "DPS", sets: [["Hanna",4], ["Darwin",2]], top: ["ATK"], bottom: ["Core Passive"], note: "Damage is very low, but this set offers quick Core Passive activation which is useful for quickly clearing a few lower level Phantom Pain Cage: Advanced Zone bosses. Not recommended to resonate unless your Crimson Abyss is at SSS+ Rank. Useable War Zone set on Global if your Crimson Abyss is very highly invested in. Lower score ceiling but higher skill floor. Used in: Phantom Pain Cage, War Zone." },
      { n: "DPS", ranks: "all", sets: [["Patton",4], ["Frederick",4]], top: ["ATK"], bottom: ["Core Passive"], note: "Harmony Set (Requires Harmony on Signature 6* Weapon) Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Matrix Lightning",
          "high"
        ],
        [
          "Glorious Afterglow",
          "medium"
        ]
      ],
      "notes": [
        "Glorious Afterglow sometimes replaces Deadline Timing in Phantom Pain Cage.",
        "Leave Glorious Afterglow for last.",
        "Focus on Tank and Support/Amplifier resonances first before unlocking the third Attacker resonance."
      ]
    }
  },
  "Ayla: Brilliance": {
    builds: [
      { n: "Support", ranks: "all", sets: [["Da Vinci",4], ["Catherine",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Physical QTE debuff set. Use Voltaire / Lantern Festival: Reunion if someone else is already carrying Catherine. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "DPS", sets: [["Patton",4], ["Darwin",2]], top: ["ATK"], bottom: ["Class Skill"], note: "General DPS set. Used in high difficulty content where survival is more important than clearing speed. Used in: High difficulty content." },
      { n: "Support", sets: [["Chen Jiyuan",4], ["Gloria",2]], top: ["ATK"], bottom: ["Class Skill"], note: "QTE support set when paired with Lucia: Plume. Changyu: Qilin outperforms Ayla if he's at SSS-Rank and owns his Signature Weapon. Chrome: Glory outperforms both even at S-Rank. Used in: Phantom Pain Cage, Norman Revival Plan." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Dead Line Timing",
          "medium"
        ],
        [
          "Resonant Echo",
          "medium"
        ],
        [
          "Boundary's Annihilation",
          "low"
        ]
      ],
      "notes": [
        "Boundary's Annihilation is mainly equipped in Phantom Pain Cage to keep 100% HP for the highest possible score."
      ]
    }
  },
  "Watanabe: Astral": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Bathlon",4], ["Cottie",2]], top: ["ATK"], bottom: ["Signature Move"], note: "DPS set with more frequent Signature Moves. Recommended if you're planning to get Luna: Laurel, as Astral won't have much use in competitive content in that case. Any mix of Signature Move/Core Passive Memory Resonance works. Leap set. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "DPS", sets: [["Bathlon",4], ["Darwin",2]], top: ["ATK"], bottom: ["Core Passive"], note: "DPS set. Darwin offers slightly higher damage compared to Cottie. Leap set. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Matrix Lightning",
          "high"
        ],
        [
          "Glorious Afterglow",
          "medium"
        ]
      ],
      "notes": [
        "Glorious Afterglow sometimes replaces Deadline Timing in Phantom Pain Cage.",
        "Leave Glorious Afterglow for last.",
        "Focus on Tank and Support/Amplifier resonances first before unlocking the third Attacker resonance."
      ]
    }
  },
  "Bianca: Veritas": {
    builds: [
      { n: "DPS", sets: [["Heisen",4], ["Frederick",2]], top: ["ATK"], bottom: ["Core Passive"], note: "All-purpose DPS set. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "DPS", ranks: "all", sets: [["Heisen",4], ["Condelina",2]], top: ["ATK"], bottom: ["Core Passive"], note: "Alternative DPS set. Condelina boosts Bianca's Core Passive shots. Overall damage is worse than using Frederick. Managing dodges is not necessary, which is an advantage of this set. It can be better in rare Phantom Pain Cage situations where you don't have enough time to maximize Frederick's damage boost. Heisen offers higher ATK than Condelina but placing Condelina in Grid 4-6 allows for easy switching between this set and the Main Build. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "PPC", sets: [["Hanna",4], ["Darwin",2]], top: ["Red Orb"], bottom: ["ATK"], note: "Set for quick Phantom Pain Cage clears against low difficulty bosses. Used in: Niche." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Glorious Afterglow",
          "medium"
        ],
        [
          "Matrix Lightning",
          "medium"
        ]
      ],
      "notes": [
        "Veritas can't utilize Matrix Lightning too well since she doesn't burst."
      ]
    }
  },
  "Sophia: Silverfang": {
    builds: [
      { n: "Support", ranks: "all", sets: [["Da Vinci",4], ["Guinevere",2]], top: ["ATK"], bottom: ["Core Passive"], note: "QTE support set. Typically used when Nanami: Pulse is holding Shakespeare and Karenina: Ember is using Hanna. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "Support", sets: [["Guinevere",4], ["Gloria",2]], top: ["ATK"], bottom: ["Core Passive"], note: "QTE support set. Boosts her low heals and offers more buffs. Sophia's Energy Balls dropped via her Core Passive allow easy Guinevere drone activation (4-Piece Set effect) Used when Karenina: Ember is holding Shakespeare. Gloria can be swapped with Lantern Festival: Reunion. Used in: Phantom Pain Cage, Norman Revival Plan, High difficulty content." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Glorious Spear",
          "high"
        ],
        [
          "Superconducting Axial Ray",
          "high"
        ]
      ],
      "notes": [
        "We don't recommend resonating Silverfang's weapon unless you are a high spender.",
        "She will be completely replaced by Liv: Empyrea, and the Fire team doesn't perform as well as other teams until Empyrea arrives."
      ]
    }
  },
  "Chrome: Arclight": {
    builds: [
      { n: "Support", sets: [["Da Vinci",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "QTE support for Bianca: Veritas. Used whenever Veritas is the only DPS in the team. Used in: Phantom Pain Cage, Norman Revival Plan, High difficulty content." },
      { n: "Sub-DPS · SSS0 or higher", sets: [["Heisen",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Sub-DPS set. Recommend at SSS-Rank and above. Used in: Phantom Pain Cage, War Zone, High difficulty content." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Dead Line Timing",
          "medium"
        ],
        [
          "Resonant Echo",
          "medium"
        ],
        [
          "Boundary's Annihilation",
          "low"
        ]
      ],
      "notes": [
        "Boundary's Annihilation is mainly equipped in Phantom Pain Cage to keep 100% HP for the highest possible score."
      ]
    }
  },
  "Lucia: Plume": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Hanna",4], ["Darwin",2]], top: ["Red Orb"], bottom: ["Signature Move"], note: "Works in all content. Hanna helps with Plume's heavy Signal Orb usage and boosts her already high Signal Orb damage. Signature Move Resonance scales well across modes. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "PPC", sets: [["Frederick",4], ["Darwin",2]], top: ["Red Orb"], bottom: ["Signature Move"], note: "Frederick offers extremely high burst damage, allowing Pain Cage clears that aren't possible with Hanna. Useable in both Phantom Pain Cage: Advanced and Ultimate Zones. After the addition of Wanshi: Hypnos it's primarily a Phantom Pain Cage: Ultimate Zone set, as Hanna's damage will suffice for all Advanced Zone bosses. Requires high mechanical skill to utilize properly. Used in: Phantom Pain Cage." },
      { n: "DPS", ranks: "all", sets: [["Hanna",4], ["Frederick",4]], top: ["Red Orb"], bottom: ["Signature Move"], note: "Harmony Set (Requires Harmony on Signature 6* Weapon) Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Matrix Lightning",
          "high"
        ],
        [
          "Glorious Afterglow",
          "medium"
        ]
      ],
      "notes": [
        "Glorious Afterglow sometimes replaces Deadline Timing in Phantom Pain Cage.",
        "Leave Glorious Afterglow for last.",
        "Make sure you have the Tank and Support resonances done before doing this one, as it's weaker than the other resonances."
      ]
    }
  },
  "Vera: Rozen": {
    builds: [
      { n: "Support", ranks: "all", sets: [["Da Vinci",4], ["Guinevere",2]], top: ["ATK"], bottom: ["ATK"], note: "QTE support set. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "DPS", ranks: "all", sets: [["Bathlon",4], ["Cottie",2]], top: ["ATK"], bottom: ["Core Passive"], note: "DPS set. Used in high difficulty content where survival is more important than clearing speed. Leap set. Used in: High difficulty content." },
      { n: "PPC Support", sets: [["Gloria",2], ["Lantern Festival - Reunion",2], ["Guinevere",2]], top: ["ATK"], bottom: ["ATK"], note: "QTE Support for elemental teams. Paired with a Da Vinci Tank. Used in: Phantom Pain Cage." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Glorious Spear",
          "high"
        ],
        [
          "Superconducting Axial Ray",
          "high"
        ]
      ],
      "notes": [
        "Overall, Vera is the best healer to use in off-element teams before Amplifiers are added, as she has the best Support QTE."
      ]
    }
  },
  "Camu: Crocotta": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Koya",6]], top: ["Red Orb", "Yellow Orb", "Blue Orb"], bottom: ["ATK"], note: "2x Orb resonance of each color paired with 6x ATK resonance provides higher Signal Orb damage than 12x ATK resonance. Signal Orbs are Crocotta's main source of damage. Using the suggested resonance yields 1% higher Signal Orb damage. Using 12x ATK resonance yields 4.5% higher Basic Attack damage. Top resonance: Rampage x2 + Destruction x2 + Rapid Claw x2: Red/Yellow/Blue Orb Level +1. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "Uniframe", ranks: "all", sets: [["Koya",6], ["Liliana",2]], top: ["Red Orb", "Yellow Orb", "Blue Orb"], bottom: ["ATK"], note: "Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Limit Break",
          "high"
        ],
        [
          "Overload Signal",
          "medium"
        ],
        [
          "Matrix Outburst",
          "low"
        ]
      ]
    }
  },
  "Rosetta: Rigor": {
    builds: [
      { n: "Tank", ranks: "all", main: true, sets: [["Leeuwenhoek",4], ["Catherine",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Set used for general debuffing. Can also be used as a Sub-DPS on War Zone. Great performance in all content. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content. Requires Leap." },
      { n: "PPC Support · SSS0 or higher", sets: [["Da Vinci",4], ["Catherine",2]], top: ["ATK"], bottom: ["Class Skill"], note: "To be paired with 4 Signa and 4 Phillip on Alisa: Echo harmony build. Set used after Alisa: Echo's release. Provides a higher boost in damage than Leeuwenhoek due to the low defenses on bosses. Used in: Phantom Pain Cage. Only used in Pain Cage. Requires SSS Rigor or higher. Requires Leap." },
      { n: "PPC Support", sets: [["Da Vinci",4], ["Voltaire",2], ["Catherine",2]], top: ["ATK"], bottom: ["Class Skill"], note: "To be paired with 4 Signa and 4 Phillip on Alisa: Echo harmony build. Harmony build. Set used after Alisa: Echo's release. Provides a higher boost in damage than Leeuwenhoek due to the low defenses on bosses. If a Catherine 2-piece set but no Da Vinci sets have already been built for Rigor prior to using this build, it would be more resource efficient to retain Catherine in the memory placements and use harmony to activate Da Vinci instead. Top resonance: ATK: ATK +15 x4. Bottom resonance: Class Passive: Class Skill Level +1 x4. Used in: Phantom Pain Cage." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Dead Line Timing",
          "medium"
        ],
        [
          "Resonant Echo",
          "medium"
        ],
        [
          "Boundary's Annihilation",
          "low"
        ]
      ],
      "notes": [
        "Boundary's Annihilation is mainly equipped in Phantom Pain Cage to keep 100% HP for the highest possible score."
      ]
    }
  },
  "Qu: Pavo": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Wu'an",6]], top: ["ATK"], bottom: ["Signature Move"], note: "General DPS set. Used in: Norman Revival Plan, High difficulty content." },
      { n: "Uniframe", ranks: "all", sets: [["Wu'an",6], ["Liliana",2]], top: ["ATK"], bottom: ["Core Passive"], note: "Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Limit Break",
          "high"
        ],
        [
          "Overload Signal",
          "medium"
        ],
        [
          "Matrix Outburst",
          "low"
        ]
      ]
    }
  },
  "Changyu: Qilin": {
    builds: [
      { n: "Support", ranks: "all", sets: [["Da Vinci",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "QTE Support for Ice teams. General-use set. Used in: Phantom Pain Cage, Norman Revival Plan, High difficulty content." },
      { n: "Sub-DPS", sets: [["Chen Jiyuan",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Sub-DPS set. Qilin's QTE hits come out very slowly, so this is not recommended as a QTE support set. Used in: High difficulty content." },
      { n: "Support", sets: [["Gloria",2], ["Lantern Festival - Reunion",2], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "QTE support set. The other character uses Da Vinci to allow Double QTE Triggers as well. Double QTE Trigger: activate the QTE of the character who is not holding Da Vinci, wait until they finish their QTE animation and disappear from the field, activate the Da Vinci user's QTE and trigger the first character's QTE again (via Da Vinci's effect). Used in: War Zone." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Resonant Echo",
          "medium"
        ],
        [
          "Dead Line Timing",
          "medium"
        ],
        [
          "Boundary's Annihilation",
          "low"
        ]
      ],
      "notes": [
        "Boundary's Annihilation is mainly equipped in Phantom Pain Cage to keep 100% HP for the highest possible score."
      ]
    }
  },
  "Luna: Laurel": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Flamel",4], ["Darwin",2]], top: ["ATK"], bottom: ["Core Passive"], note: "General DPS set for all content. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "PPC", sets: [["Hanna",4], ["Darwin",2]], top: ["Yellow Orb"], bottom: ["ATK"], note: "Used to quickly defeat low difficulty bosses. Used in: Phantom Pain Cage." },
      { n: "PPC", sets: [["Flamel",4], ["Cottie",2]], top: ["ATK"], bottom: ["Core Passive"], note: "Survival set. Used in high difficulty content where survival is more important than clearing speed. Can be used to enable more Signature Moves on stages with high survival pressure. Used in some select few Phantom Pain Cage strategies for faster Signature Move clears. Cottie offers higher ATK than Flamel but placing Cottie in Grid 1-3 allows for easy switching between Luna's main build and this set. Used in: Phantom Pain Cage, High difficulty content." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Matrix Lightning",
          "high"
        ],
        [
          "Glorious Afterglow",
          "medium"
        ]
      ],
      "notes": [
        "Glorious Afterglow sometimes replaces Deadline Timing in Phantom Pain Cage.",
        "Leave Glorious Afterglow for last.",
        "Make sure you have the Tank and Support resonances done before doing this one, as it's weaker than the other resonances."
      ]
    }
  },
  "2B": {
    builds: [
      { n: "DPS · SSS0 or higher", sets: [["Cottie",4], ["Darwin",2]], top: ["ATK"], bottom: ["Signature Move"], note: "General DPS set. Recommended at SSS-Rank. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content. Recommended for SSS." },
      { n: "DPS · SS3 or lower", sets: [["Patton",4], ["Cottie",2]], top: ["ATK"], bottom: ["Signature Move"], note: "DPS set. Recommended at SS-Rank or lower. Used in: War Zone, Norman Revival Plan, High difficulty content. Recommended for SS and below." },
      { n: "Support · SS3 or lower", sets: [["Da Vinci",4], ["Catherine",2]], top: ["ATK"], bottom: ["ATK"], note: "QTE support set for solo A2 DPS teams. QTE support set for A2 \\+ 9S DPS teams. Recommended at S/SS-Rank with A2 as main DPS. Used in: War Zone, Norman Revival Plan, High difficulty content." },
      { n: "PPC · SSS0 or higher", sets: [["Frederick",4], ["Darwin",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Burst set for tankier Phantom Pain Cage: Ultimate Zone bosses. Recommended at SSS-Rank. Used in: Phantom Pain Cage." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Glorious Afterglow",
          "medium"
        ],
        [
          "Dead Line Timing",
          "medium"
        ],
        [
          "Matrix Lightning",
          "low"
        ]
      ],
      "notes": [
        "Deadline Timing is not important if you own 9S' Signature Weapon.",
        "She can't utilize Matrix Lightning well due to her kit."
      ]
    }
  },
  "9S": {
    builds: [
      { n: "Support", sets: [["Da Vinci",4], ["Philip II",2]], top: ["ATK"], bottom: ["Signature Move"], note: "General QTE support set. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content. 9S deals good damage even with Da Vinci on him when invested." },
      { n: "DPS · SSS0 or higher", sets: [["Frederick",4], ["Darwin",2]], top: ["ATK"], bottom: ["Signature Move"], note: "DPS set. Recommended at SSS-Rank. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "Support", sets: [["Philip II",4], ["Lantern Festival - Reunion",2]], top: ["ATK"], bottom: ["ATK"], note: "Buff set used in teams with A2 as solo DPS. 2B uses Da Vinci \\+ Catherine. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Glorious Spear",
          "high"
        ],
        [
          "Superconducting Axial Ray",
          "high"
        ],
        [
          "Matrix Lightning",
          "low"
        ]
      ],
      "notes": [
        "Matrix Lightning has a higher priority if you want to use 9s as a DPS (high Rank)"
      ]
    }
  },
  "A2": {
    builds: [
      { n: "DPS", sets: [["Patton",4], ["Catherine",2]], top: ["ATK"], bottom: ["Class Skill"], note: "General DPS set. Allows A2 to debuff for the other DPS on the team and deal damage at the same time. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content. General set that allows her to debuff for the other DPS on the team and dish out damage at the same time." },
      { n: "DPS · SSS0 or higher", sets: [["Patton",4], ["Frederick",2]], top: ["ATK"], bottom: ["Class Skill"], note: "DPS set if you don't plan to switch-out A2 at all (solo DPS). Recommended for the budget NieR team. A2 at SSS-Rank and both 2B / 9S at SS-Rank or lower. Used in: War Zone, Norman Revival Plan, High difficulty content." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Matrix Lightning",
          "medium"
        ]
      ]
    }
  },
  "Wanshi: Hypnos": {
    builds: [
      { n: "Support", ranks: "all", sets: [["Da Vinci",4], ["Guinevere",2]], top: ["ATK"], bottom: ["ATK", "Signature Move"], note: "General-purpose set. Works across all content. QTE support for Ice teams. Gloria replaces Guinevere in some Phantom Pain Cage strategies. Resonate the bottom slot with ATK for stronger heals. Resonate the bottom slot with Signature Move for higher damage on each rotation. Bottom resonance: Tactical Adjustment / Zero Point Bloom: HP +75, ATK +15 / Signature Move Level +1. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "DPS", ranks: "all", sets: [["Chen Jiyuan",4], ["Darwin",2]], top: ["ATK"], bottom: ["Core Passive"], note: "Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." },
      { n: "Support", sets: [["Da Vinci",4], ["Einsteina",2]], top: ["ATK"], bottom: ["ATK"], note: "QTE support set for Lucia: Plume if you don't own Changyu: Qilin's Signature Weapon or Chrome: Glory. Used in: Phantom Pain Cage, Norman Revival Plan." },
      { n: "DPS", sets: [["Chen Jiyuan",4], ["Cottie",2]], top: ["ATK"], bottom: ["Signature Move"], note: "DPS set. Used in: High difficulty content." },
      { n: "PPC Support", sets: [["Guinevere",2], ["Lantern Festival - Reunion",2], ["Gloria",2]], top: ["ATK"], bottom: ["ATK"], note: "Specialized set to provide maximized buffs to Lucia: Plume in Phantom Pain Cage. Paired with Changyu: Qilin / Chrome: Glory using Da Vinci \\+ Einsteina. This set-up provides the highest possible damage for Plume's burst cycle. Use Samantha if you don't own Lantern Festival: Reunion. Used in: Phantom Pain Cage." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Glorious Spear",
          "high"
        ],
        [
          "Superconducting Axial Ray",
          "high"
        ],
        [
          "Dead Line Timing",
          "low"
        ]
      ]
    }
  },
  "Selena: Tempest": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Lucrezia",6]], top: ["ATK"], bottom: ["Signature Move"], note: "General-purpose build. Works at all Ranks. We don't recommend resonating her Core Passive in this build. Core Passive's overall damage is lower and it's triggered less often than Tempest's Signature Move. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "Uniframe", ranks: "all", sets: [["Lucrezia",6], ["Liliana",2]], top: ["ATK"], bottom: ["ATK"], note: "Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Limit Break",
          "high"
        ],
        [
          "Overload Signal",
          "medium"
        ],
        [
          "Matrix Outburst",
          "low"
        ]
      ]
    }
  },
  "Chrome: Glory": {
    builds: [
      { n: "Support", sets: [["Da Vinci",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "General-purpose set. Primarily used as a QTE Support set for Phantom Pain Cage. Also used as a Sub-DPS/Support set when in a team with Ayla: Kaleido and another Sub-DPS, like Lucia: Plume. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "DPS", ranks: "all", sets: [["Chen Jiyuan",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "General-purpose DPS set. This set is used when Glory's DPS holds more importance to the team due to weaker team members; notably, when missing Ayla: Kaleido. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Resonant Echo",
          "medium"
        ],
        [
          "Dead Line Timing",
          "medium"
        ]
      ],
      "notes": [
        "Resonant Echo takes priority over Dead Line Timing in Phantom Pain Cage to extend the window of time where maximum damage is dealt."
      ]
    }
  },
  "No.21: XXI": {
    builds: [
      { n: "Support", ranks: "all", sets: [["Bathlon",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "General-purpose QTE support set. Allows XXI to debuff on QTE. Can also be used for DPS on high difficulty stages. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "Support", sets: [["Da Vinci",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "QTE support set. Only use this set if there is already someone carrying Bathlon on the team, such as Watanabe: Astral or Kamui: Tenebrion and you don't plan to field her often. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Dead Line Timing",
          "medium"
        ],
        [
          "Resonant Echo",
          "medium"
        ],
        [
          "Boundary's Annihilation",
          "low"
        ]
      ],
      "notes": [
        "Boundary's Annihilation is mainly equipped in Phantom Pain Cage to keep 100% HP for the highest possible score."
      ]
    }
  },
  "Vera: Garnet": {
    builds: [
      { n: "Tank", ranks: "all", sets: [["Tifa",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Core Passive"], note: "All-purpose set. Lets Vera deal high damage while still providing debuff support. Used when there is a sub-DPS on the team, like Selena: Tempest / Lucia: Dawn / Bianca: Veritas. As Lucia: Crimson Weave is the Lightning team's main damage dealer, optimal Bottom Resonances become Class Passive instead of Core Passive if the player can afford to change them. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "Support", sets: [["Da Vinci",4], ["Tifa",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Weapon Harmony: Da Vinci. The Einsteina Harmony is carried by a teammate." },
      { n: "Support", sets: [["Tifa",4], ["Heisen",2]], top: ["ATK"], bottom: ["Core Passive"], note: "Ideal when Vera is the only DPS on the team. The other two characters are just providing QTE support. Equip one character with Einsteina in this case. Phantom Pain Cagestrategies where Vera is the only DPS utilize this set. It can be used in general content if you don't have an invested Lightning sub-DPS. As Lucia: Crimson Weave is the Lightning team's main damage, dealer optimal Bottom Resonances become Class Passive instead of Core Passive if the player can afford to change them. Used in: Phantom Pain Cage, Norman Revival Plan, High difficulty content. Harmony Set (Requires Harmony on Signature 6* Weapon) Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." },
      { n: "PPC Tank · SSS0 or higher", sets: [["Tifa",4], ["Cottie",2]], top: ["ATK"], bottom: ["Core Passive"], note: "Used in high difficulty content where survival is more important than clearing speed. Can be used for more Signature Moves on stages with high survival pressure. Used in a select few Phantom Pain Cage strategies if Vera is at SSS-Rank or above. As Lucia: Crimson Weave is the Lightning team's main damage dealer, optimal Bottom Resonances become Class Passive instead of Core Passive if the player can afford to change them. Used in: Phantom Pain Cage, High difficulty content." },
      { n: "Support", sets: [["Da Vinci",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Used in some single-rotation strategies with Lucia: Crimson Weave. Vera needs to use Lightning Fall to apply her Lightning resistance debuff. Used in: Phantom Pain Cage, Norman Revival Plan, High difficulty content." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Resonant Echo",
          "low"
        ],
        [
          "Incandescence",
          "low"
        ]
      ],
      "notes": [
        "1st priority: Domain Deconstruction.",
        "2nd priority: Dead Line Timing.",
        "Pick between Resonant Echo and Incandescence depending on the situation."
      ]
    }
  },
  "Roland: Flambeau": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Jack",6]], top: ["Yellow Orb"], bottom: ["Signature Move"], note: "General-purpose set. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "Uniframe", ranks: "all", sets: [["Jack",6], ["Liliana",2]], top: ["Yellow Orb"], bottom: ["Signature Move"], note: "Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Limit Break",
          "high"
        ],
        [
          "Overload Signal",
          "medium"
        ],
        [
          "Matrix Outburst",
          "low"
        ]
      ]
    }
  },
  "Liv: Empyrea": {
    builds: [
      { n: "Support", sets: [["Shakespeare",4], ["Elizabeth",4]], top: ["ATK"], bottom: ["Signature Move"] },
      { n: "Support", ranks: "all", sets: [["Da Vinci",4], ["Guinevere",2], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "This build will only see use starting from Aeon Reforged if Watanabe: Epitaph is acquired. Without Weapon Harmony keep 2-set Guinevere. Hypertune set. General-purpose support build. Used in: Sub-DPS build for use with Epitaph as main DPS, Support-oriented build for use with Luna: Oblivion or Lucia: Pyroath as main DPS, It is recommended to use this build with Oblivion only if Empyrea is SSS0-Rank or higher and Ayla: Kaleido is lower than SSS0-Rank. Fire Support set for both on-field and off-field roles. Alternative support set; Used for solo DPS setup when Einsteina set is already used by another character." },
      { n: "Sub-DPS · SSS0 or lower", sets: [["Elizabeth",4], ["Cottie",4]], top: ["ATK"], bottom: ["Core Passive", "Signature Move"], note: "Retired during Aeon Reforged if Watanabe: Epitaph is acquired. May still see use if the player does not have Lucia: Pyroath or Lee: Hyperreal. Without Weapon Harmony keep 2-set Cottie. Level 22 Core Passive grants Empyrea one Signal Orb upon executing Ode for Everlight, while Cottie enables smoother cycles. Bottom resonance: Ode for Everlight, Signature - Sea of Sangharama: Core Passive +1 x3, Signature Move Level + 1 x3. Used in: General-purpose Sub-DPS build. SSS or lower." },
      { n: "Support", ranks: "all", sets: [["Guinevere",4], ["Gloria",2], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Without Weapon Harmony keep 2-set Einsteina. Empyrea is able to trigger the effects of 4-set Guinevere in a single QTE, giving it higher priority than some other supportive memory sets. Top resonance: ATK: ATK +15 x4, ATK +10 x2. Bottom resonance: Amplifier, ATK: Class Skill Level +1 x4, ATK +10 x2. Used in: Support-oriented Phantom Pain Cage build, Used when the other support is holding 4-set Da Vinci and 4-set Shakespeare. Used if fire tank is already holding 4x Da Vinci. QTE support set for single DPS. Empyrea can proc Guinevere's drone in a single QTE. Lantern sometimes substitutes Gloria." },
      { n: "Support", sets: [["Elizabeth",4], ["Cottie",2], ["Darwin",2]], top: ["ATK"], bottom: ["Core Passive", "Signature Move"] }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Glorious Spear",
          "high"
        ],
        [
          "Superconducting Axial Ray",
          "high"
        ],
        [
          "Dead Line Timing",
          "high"
        ]
      ],
      "notes": [
        "Swap Resonances depending on the situation if you don't have three slots unlocked.",
        "Dead Line Timing does not have high priority if both Epitaph and Pyroath are acquired and Epitaph is SSS0-Rank or higher."
      ]
    }
  },
  "Selena: Capriccio": {
    builds: [
      { n: "Support · SSS0 or higher", main: true, sets: [["Seraphine",4], ["Cottie",2], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Used in: High Difficulty, Warzone, Clash Reflection, Norman." },
      { n: "Support", sets: [["Guinevere",2], ["Da Vinci",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"] },
      { n: "Sub-DPS · SSS0 or higher", sets: [["Seraphine",4], ["Einsteina",2], ["Da Vinci",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Without Weapon Harmony keep 2-set Einsteina. Hypertune Set. SSS0-Rank is recommended as Capriccio's DPS is unimpressive without proper investment. Allows other party members to carry memory sets that may provide more benefit. This build requires Dead Line Timing to be played effectively if lower than SSS+ Rank. The additional orbs from Dead Line Timing enable the necessary energy generation that would otherwise be granted by SSS+ Rank. Top resonance: ATK: ATK +15 x6. Bottom resonance: Amplifier: Class Skill Level +1 x6. Used in: Sub DPS build for use with Lamia: Lost Lullaby as main DPS, Recommended at SSS0-Rank or higher, Dead Line Timing Weapon Resonance required if lower than SSS+ rank." },
      { n: "Sub-DPS", sets: [["Seraphine",4], ["Guinevere",2], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Can be utilized in Warzone with the Deadline Timing Weapon Resonance;. Used in PPC. Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." },
      { n: "Support", sets: [["Guinevere",2], ["Seraphine",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "For Warzone swap rotation and PPC burst, when Karenina: Scire carries 4 Da Vinci." },
      { n: "Support", ranks: "all", sets: [["Seraphine",4], ["Cottie",2]], top: ["ATK"], bottom: ["Class Skill"] }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Superconducting Axial Ray",
          "high"
        ],
        [
          "Glorious Spear",
          "high"
        ],
        [
          "Dead Line Timing",
          "medium"
        ]
      ],
      "notes": [
        "Dead Line Timing priority increases if using Capriccio's Warzone I. Build."
      ]
    }
  },
  "Pulao: Dragontoll": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Marco",6]], top: ["ATK"], bottom: ["Signature Move"], note: "General-purpose set. Used in: Norman Revival Plan, High difficulty content." },
      { n: "Uniframe", ranks: "all", sets: [["Marco",6], ["Liliana",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Limit Break",
          "high"
        ],
        [
          "Overload Signal",
          "medium"
        ],
        [
          "Matrix Outburst",
          "low"
        ]
      ]
    }
  },
  "Nanami: Starfarer": {
    builds: [
      { n: "Sub-DPS", ranks: "all", sets: [["Unimate",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "General sub-DPS set. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "DPS", sets: [["Unimate",4], ["Condelina",2]], top: ["ATK"], bottom: ["Core Passive"], note: "Solo DPS set. Only recommended if you don't have Liv: Empyrea / any fire DPS. Used in: War Zone, Norman Revival Plan, High difficulty content." },
      { n: "PPC Support", sets: [["Da Vinci",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Niche build (prior Hyperreal) High usage build (post Hyperreal) Prior to Lee: Hyperreal's release: only for Pain Cage single rotation clears (niche usage), high usage afterwards. QTE Support set. General Phantom Pain Cage set if you have a complete Fire team (Empyrea and Hyperreal). Requires good team rotation execution. Can also be used in other content offering similar performance to Unimate. Use Blue Orbs to lower Fire resistance, then swap to DPS. Signature Weapon is required to use this build. Used in: Phantom Pain Cage." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Resonant Echo",
          "medium"
        ],
        [
          "Dead Line Timing",
          "low"
        ]
      ]
    }
  },
  "Haicma: Starveil": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Isabel",6]], top: ["ATK"], bottom: ["Signature Move"], note: "General-purpose set. Used in: Phantom Pain Cage, Norman Revival Plan, High difficulty content." },
      { n: "Uniframe", ranks: "all", sets: [["Isabel",6], ["Liliana",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." },
      { n: "DPS", sets: [["Aife",6]], top: ["ATK"], bottom: ["Signature Move"] }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Limit Break",
          "high"
        ],
        [
          "Overload Signal",
          "medium"
        ],
        [
          "Matrix Outburst",
          "low"
        ]
      ]
    }
  },
  "Karenina: Scire": {
    builds: [
      { n: "Tank", ranks: "all", sets: [["Bathlon",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." },
      { n: "Tank", sets: [["Bathlon",4], ["Boone",4]], top: ["ATK"], bottom: ["Core Passive"], note: "For Warzone swap rotation: needs Selena: Capriccio to bring Einsteina." },
      { n: "DPS · SS3 or higher", main: true, sets: [["Boone",4], ["Bathlon",4]], top: ["ATK"], bottom: ["Core Passive", "Class Skill"], note: "This build fully replaces the Condelina and Einsteina build starting from Polaris Bond. Can be used before Polaris Bond if Selena: Capriccio is able to carry Einsteina. Not recommended without Weapon Harmony. Hypertune Set. Before Polaris Bond, Bathlon's effect is chance-based and therefore unreliable. Provides a significant DPS boost as long as Capriccio carries 2-set Einsteina. Top resonance: ATK: ATK +15 x6. Bottom resonance: Space Walk/Tank: Core Passive/Class Passive Level +1 x6. Used in: General-purpose DPS build, Usable at SS3-Rank or higher. Harmony Set (Requires Harmony on Signature 6* Weapon) Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." },
      { n: "DPS · SS3 or higher", sets: [["Boone",4], ["Condelina",2], ["Einsteina",2]], top: ["ATK"], bottom: ["Core Passive", "Class Skill"], note: "Without Weapon Harmony keep 2-set Einsteina. Hypertune Set. Transitional build used until the Bathlon rework in Polaris Bond or until Capriccio is able to carry Einsteina. Top resonance: ATK: ATK +15 x6. Bottom resonance: Space Walk/Tank: Core Passive/Class Passive Level +1 x6. Used in: General-purpose DPS build, Usable at SS3-Rank or higher." },
      { n: "Support · SS0", sets: [["Bathlon",4], ["Gloria",2], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Without Weapon Harmony keep 2-set Einsteina. Niche build to maximize debuffs with low investment. Before Polaris Bond, Bathlon's effect is chance-based and therefore unreliable. Top resonance: ATK: ATK +15 x4, ATK +10 x2. Bottom resonance: Tank, ATK: Class Skill Level +1 x4, ATK +10 x2. Used in: Support-oriented build, Only used at SS0-Rank or lower." },
      { n: "Support", sets: [["Da Vinci",4], ["Bathlon",4]], top: ["ATK"], bottom: ["Class Skill"], note: "This build will only see use starting from Polaris Bond. Not recommended without Weapon Harmony. Scire holding 4-set Da Vinci allows Selena: Capriccio to hold both 2-set Einsteina and 2-set Guinevere without dropping 4-set Seraphine. Capriccio is reliant on 4-set Seraphine to provide her Dark Radiation buff. Before Polaris Bond, Bathlon's effect is chance-based and therefore unreliable. Top resonance: ATK: ATK +15 x6. Bottom resonance: Tank: Class Skill Level +1 x6. Used in: Support-oriented Phantom Pain Cage build for use with Lamia: Lost Lullaby as main DPS, Used alongside Lamia's 4-set Cottie build." },
      { n: "PPC Support", sets: [["Da Vinci",4], ["Gloria",2], ["Lantern Festival - Reunion",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Without Weapon Harmony keep 4-set Da Vinci and 2-set Gloria. Scire holding 4-set Da Vinci allows Selena: Capriccio to hold both 2-set Einsteina and 2-set Guinevere in addition to 4-set Seraphine. Capriccio is reliant on 4-set Seraphine to provide her Dark Radiation buff. Top resonance: ATK: ATK +15 x2, ATK +10 x4. Bottom resonance: Tank, ATK: Class Skill Level +1 x2, ATK +10 x4. Used in: Support-oriented Phantom Pain Cage build for use with Lamia: Lost Lullaby as main DPS, Starting from Polaris Bond, only used alongside Lamia's 4-set Bathlon build." },
      { n: "Support · SSS0 or higher", sets: [["Da Vinci",4], ["Shakespeare",4]], top: ["ATK"], bottom: ["Class Skill"], note: "This build will only see use starting from Polaris Bond. This build will be retired in Shaper's Ripples if Lucia: Pyroath is acquired. Not recommended without Weapon Harmony. Takes advantage of Scire's SSS-rank passive providing an additional 5% Extra DMG Reduction to further boost Epitaph's damage. Top resonance: ATK: ATK +15 x6. Bottom resonance: Tank: Class Skill Level +1 x6. Used in: Support-oriented Phantom Pain Cage build for use with Watanabe: Epitaph, Usable at SSS0-Rank or higher, Used with Epitaph's 4-set Cottie build in the absence of Nanami: Pulse carrying Hydro Heat." },
      { n: "Support", fx: "Plasma Beam", sets:[["Da Vinci",4], ["Heisen",4]], top: ["ATK"], bottom: ["Class Skill"], note: "This build will only see use starting from Shaper's Ripples if Lucia: Pyroath is acquired. Not recommended without Weapon Harmony. Hypertune Set. Allows Scire to act as the enabler for Pyroath in Plasma Beam content. Top resonance: ATK: ATK +15 x6. Bottom resonance: Tank: Class Skill Level +1 x6. Used in: Support-oriented Plasma Beam build for use with Pyroath as main DPS, Requires Character Leap, Highly recommended to run the Dead Line Timing weapon resonance, as her Plasma Beam rotation demands more orbs than can be reliably generated without it." },
      { n: "Tank", fx: "Plasma Beam", sets:[["Heisen",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Leaped Scire set for Plasma damage enablement; Highly recommended to have 1 weapon resonance for a more consistent Plasma stack gain. Requires Leap. Used in: Pain Cage, Warzone, Intensive Battle." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Resonant Echo",
          "medium"
        ],
        [
          "Incandescence",
          "low"
        ]
      ],
      "notes": [
        "Dead Line Timing and Resonant Echo are only recommended at SS3-Rank and above, as Karenina won't be a DPS at lower Ranks.",
        "Dead Line Timing has higher priority than Domain Deconstruction if Karenina is at least SS3-Rank or above.",
        "Resonant Echo is a strong quality of life upgrade in War Zone if Karenina is at least SS3-Rank or above."
      ]
    }
  },
  "Noan: Arca": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Shelley",6]], top: ["ATK"], bottom: ["Core Passive"], note: "General-purpose set. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "Uniframe", ranks: "all", sets: [["Shelley",6], ["Liliana",2]], top: ["ATK"], bottom: ["Core Passive"], note: "Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Limit Break",
          "high"
        ],
        [
          "Overload Signal",
          "medium"
        ],
        [
          "Matrix Outburst",
          "low"
        ]
      ]
    }
  },
  "Bianca: Stigmata": {
    builds: [
      { n: "DPS · SS0", sets: [["Charlotte",4], ["Leeuwenhoek",2]], top: ["ATK"], bottom: ["Signature Move"], note: "General DPS set. Recommended at SS0-Rank and lower. Still serviceable at SS3-Rank and above as an easier to use set, but suboptimal for competitive scenarios. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "DPS · SS3 or higher", sets: [["Charlotte",4], ["Cottie",2]], top: ["ATK"], bottom: ["Signature Move"], note: "SS0-Rank: Just for some Phantom Pain Cage stages. SS3-Rank or higher: Main set for War Zone and general content, as well as some Phantom Pain Cage stages. Phantom Pain Cage set for quicker Signature Move clears. Can be used as a War Zone set for solo DPS / multiple Signature Move Stigmata runs. SS3-Rank will suffice but SSS0-Rank is significantly more effective. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "DPS", ranks: "all", sets: [["Charlotte",4], ["Patton",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." },
      { n: "PPC · SSS0 or higher", sets: [["Charlotte",4], ["Darwin",2]], top: ["ATK"], bottom: ["Core Passive"], note: "Phantom Pain Cage set for quick boss clears on the first Signature Move phase. More damage than Cottie but requires one more 3-Ping to trigger the fist Signature Move. Can be used to clear on either the 1st or the 2nd Signature Move activation. 2nd Signature Move activation prefers Signature Move resonances. Recommended at SSS0-Rank or higher. Used in: Phantom Pain Cage." },
      { n: "PPC", sets: [["Charlotte",4], ["Frederick",4]], top: ["ATK"], bottom: ["Core Passive"], note: "Frederick. Phantom Pain Cage Harmony build. Uses Frederick as the third Memory set. Used in: Phantom Pain Cage." },
      { n: "DPS", sets: [["Patton",4], ["Darwin",2], ["Catherine",2]], top: ["ATK"], bottom: ["Signature Move"] },
      { n: "DPS", ranks: "all", sets: [["Charlotte",4], ["Darwin",2], ["Catherine",2]], top: ["ATK"], bottom: ["Signature Move"] },
      { n: "Sub-DPS", ranks: "all", sets: [["Charlotte",4], ["Catherine",2], ["Signa",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Sub-DPS set all ranks, used in Solacetune team as secondary dps after Solacetune. Side Note: For SSS rank and higher Stigmata, the recommended Harmony set for the Sub-DPS build is Darwin. Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." },
      { n: "Sub-DPS", sets: [["Patton",4], ["Catherine",2]], top: ["ATK"], bottom: ["ATK"], note: "Requires Leap. Slash Team Sub-DPS. Used in: Warzone, Intensive Battle." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Glorious Afterglow",
          "high"
        ],
        [
          "Matrix Lightning",
          "high"
        ],
        [
          "Dead Line Timing",
          "medium"
        ]
      ],
      "notes": [
        "Stigmata is not reliant on weapon resonances at low ranks, where she's too slow to effectively use most of the damage bonuses.",
        "Priority gets higher if her Rank is at least SSS, as she becomes fast enough to burst during the buff window."
      ]
    }
  },
  "Bambinata: Vitrum": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Hanna",4], ["Darwin",2]], top: ["Red Orb"], bottom: ["ATK"], note: "All-purpose DPS set. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "DPS", sets: [["Chen Jiyuan",4], ["Hanna",2]], top: ["Red Orb"], bottom: ["ATK"], note: "Set for extremely fast lower stage clears. Used in: Phantom Pain Cage. Harmony Set (Requires Harmony on Signature 6* Weapon) Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." },
      { n: "DPS", sets: [["Hanna",4], ["Frederick",2]], top: ["Red Orb"], bottom: ["Signature Move"], note: "Bambinata: Vitrum's Harmony build. This build is intended for a future version of the game, and as such will not be optimal in the Global version for some time. Uses Frederick as the third Memory set. Harmony build. Alternative set used after Harmony is available . Build this set if you want to future proof Bambinata and enjoy using her a lot. You can either build Red Orb Resonances or +15 ATK in the Top Resonance slots. +15 ATK is more universal, Red Orb is more useful in content with rapid Oeb generation, like Guild Battles. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Glorious Afterglow",
          "high"
        ],
        [
          "Matrix Lightning",
          "medium"
        ]
      ]
    }
  },
  "Lee: Hyperreal": {
    builds: [
      { n: "Sub-DPS · SS0", sets: [["Turing",4], ["Cottie",2], ["Darwin",2]], top: ["ATK"], bottom: ["Signature Move"], note: "This build will be retired in Polaris Bond. Without Weapon Harmony keep 2-set Cottie. Hypertune set. Cottie is required for smooth cycles below SS3-Rank. Top resonance: ATK: ATK +15 x6. Bottom resonance: Hyper Burst: Signature Move Level +1 x6. Used in: Sub DPS build for use with Watanabe: Epitaph as main DPS, Requires Weapon Harmony on Liv: Empyrea so she can hold Einsteina. Used at SS0 or below. Used at SS3 or above." },
      { n: "Sub-DPS · SS3 or higher", sets: [["Turing",4], ["Darwin",2], ["Elizabeth",2]], top: ["ATK"], bottom: ["Signature Move"], note: "This build will be retired in Polaris Bond. Without Weapon Harmony keep 2-set Darwin. Hypertune set. Cottie is not required for smooth cycles at SS3-Rank and above. Top resonance: ATK: ATK +15 x6. Bottom resonance: Hyper Burst: Signature Move Level +1 x6. Used in: Sub DPS build for use with Watanabe: Epitaph as main DPS, Requires Weapon Harmony on Liv: Empyrea so she can hold Einsteina." },
      { n: "DPS · SS3 or higher", sets: [["Turing",4], ["Shakespeare",4]], top: ["ATK"], bottom: ["Signature Move"], note: "This build will only see use starting from Polaris Bond. Not recommended without Weapon Harmony. Hypertune set. Shakespeare provides a significant DPS boost to Hyperreal's cycle and allows him to better support Watanabe: Epitaph as a sub DPS. Hyperreal's SS0-Rank passive allows for reapplication of 4-set Shakespeare's effect, resulting in high-uptime fire shred for the entire team. Top resonance: ATK: ATK +15 x6. Bottom resonance: Hyper Burst: Signature Move Level +1 x6. Used in: General-purpose DPS build, Usable at SS3-Rank or higher. Used at SS3 or above. Used as sub-DPS for Epitaph. Harmony Set (Requires Harmony on Signature 6* Weapon) Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Glorious Afterglow",
          "high"
        ],
        [
          "Matrix Lightning",
          "medium"
        ],
        [
          "Incandescence",
          "medium"
        ]
      ]
    }
  },
  "Ayla: Kaleido": {
    builds: [
      { n: "Support", sets: [["Samantha",2], ["Lantern Festival - Reunion",2], ["Guinevere",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Weapon Harmony: Guinevere recommended. Without Lantern Festival - Reunion, use Gloria." },
      { n: "Support", ranks: "all", sets: [["Da Vinci",4], ["Guinevere",2], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Without Weapon Harmony keep 2-set Guinevere. Kaleido cannot activate 4-set Guinevere in a single QTE, so 2-set Einsteina is preferred. Used in: QTE Ice Support, Usable at all Ranks. Used for solo DPS when Einsteina is already on other character." },
      { n: "Sub-DPS", ranks: "all", main: true, sets: [["Aline",4], ["Cottie",2], ["Darwin",2]], top: ["ATK"], bottom: ["Core Passive"], note: "Without Weapon Harmony keep 2-set Cottie. 2-set Cottie enables a double Signature Move rotation. Kaleido wants to use her Signature ASAP. Niche Sub-DPS set. Used in: Niche Ice sub-DPS build if Qu: Shukra or Wanshi: Lucid Dreamer are not acquired, Usable at all Ranks." },
      { n: "Support", sets: [["Da Vinci",4], ["Samantha",2], ["Guinevere",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Without Weapon Harmony use 2-set Guinevere. If another Amplifier holds Guinevere, swap Samantha for Gloria and Guinevere for Einstenia\") Used in: QTE support in Phantom Pain Cage." },
      { n: "Support", sets: [["Aline",4], ["Cottie",2]], top: ["ATK"], bottom: ["Core Passive"] },
      { n: "Support", ranks: "all", sets: [["Darwin",2], ["Aline",4]], top: ["ATK"], bottom: ["Core Passive"] }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Superconducting Axial Ray",
          "high"
        ],
        [
          "Glorious Spear",
          "high"
        ],
        [
          "Dead Line Timing",
          "high"
        ]
      ],
      "notes": [
        "Swap Resonances depending on the situation if you don't have three slots unlocked."
      ]
    }
  },
  "Lucia: Crimson Weave": {
    builds: [
      { n: "DPS", sets: [["Diesel",4], ["Cottie",4]], top: ["Basic Attack"], bottom: ["ATK"], note: "General-purpose DPS set. Bottom Resonance Slot (2) can be substituted for 6 Signature Move if Crimson Weave is above SSS-Rank, or in War Zone to optimize damage distribution. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content. Used for S0-SS3. General DPS set for high rank Tsubricki. SSS0 rank or higher only." },
      { n: "PPC · SSS0 or higher", sets: [["Diesel",4], ["Frederick",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Secondary build for Phantom Pain Cage after Harmony. This set sacrifices the additional signature energy generation provided by Cottie to prioritize higher single-cycle damage output by using Frederick as the secondary memory set after Frederick's revamp in the Everglowing Justice patch. Recommended at SSS-Rank and above, as SSS-Rank allows Crimson Weave's Signature Move to output enough damage to justify skipping use of Unquenchable Flare when unnecessary to clear. After Heisen's revamp in the Polaris Bond, a similar set utilizing Heisen instead of Frederick should be utilized instead for higher damage output. Used in: Phantom Pain Cage." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Glorious Afterglow",
          "low"
        ],
        [
          "Matrix Lightning",
          "low"
        ]
      ]
    }
  },
  "Hanying: Zitherwoe": {
    builds: [
      { n: "Support", sets: [["Da Vinci",4], ["Philip II",2]], top: ["ATK"], bottom: ["ATK"], note: "General QTE Support set. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content. Use Catherine instead of Philip if using on Kowloong Team." },
      { n: "DPS", sets: [["Patton",4], ["Darwin",2], ["Catherine",2]], top: ["ATK"], bottom: ["Core Passive"], note: "Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." },
      { n: "DPS", sets: [["Hanna",4], ["Darwin",2]], top: ["ATK"], bottom: ["Core Passive"], note: "DPS set. Used in: High difficulty content." },
      { n: "Support", sets: [["Da Vinci",4], ["Catherine",2]], top: ["ATK"], bottom: ["Core Passive"] }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Glorious Spear",
          "high"
        ],
        [
          "Superconducting Axial Ray",
          "high"
        ],
        [
          "Dead Line Timing",
          "low"
        ]
      ]
    }
  },
  "No.21: Feral": {
    builds: [
      { n: "Sub-DPS · SS0 or higher", main: true, sets: [["Fran",4], ["Guinevere",4]], top: ["ATK"], bottom: ["Core Passive"], note: "General Sub-DPS set. Recommended at SS0-Rank and higher. Used in: War Zone, Norman Revival Plan, High difficulty content." },
      { n: "Sub-DPS · SS3 or higher", sets: [["Fran",4], ["Cottie",2], ["Guinevere",2]], top: ["ATK"], bottom: ["Core Passive"], note: "General Sub-DPS set at SS3-Rank or higher. 2-set Cottie allows Feral to perform multiple Signature Moves every other switch-in, greatly increasing her DPS output. Used in: War Zone, Norman Revival Plan, High difficulty content. Sub-DPS set for SS3 rank and higher in a Crimson Weave main DPS team. Allows for double rotations; SS3+ & DLT needed to pull off effectively." },
      { n: "Support · SS0 or higher", sets: [["Fran",4], ["Einsteina",2], [["Guinevere","Cottie"],2]], top: ["ATK"], bottom: ["Core Passive"], note: "Only viable from Polaris Bond onward. Intended to be used alongside Vera: Garnet's 4-set Heisen Harmony set. Recommended at SS0-Rank or higher. 2-set Cottie is only recommended at SS3-Rank or higher as SS0-Rank cannot perform 1.5 Signature Move cycles in a short enough timeframe. Used in: War Zone, Norman Revival Plan, High difficulty content." },
      { n: "PPC Support", sets: [["Da Vinci",4], ["Guinevere",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Main set for Phantom Pain Cage after Harmony. QTE Support Set. Can also be used as a Support set for Lucia: Crimson Weave solo DPS. Used in: Phantom Pain Cage." },
      { n: "Support", ranks: "all", sets: [["Da Vinci",4], ["Einsteina",2], ["Guinevere",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." },
      { n: "PPC Support", sets: [["Guinevere",4], [["Da Vinci","Gloria"],2]], top: ["ATK"], bottom: ["Class Skill"], note: "QTE Support set. Replace Da Vinci with Gloria if the other QTE Support is using Da Vinci. Used in: Phantom Pain Cage." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Superconducting Axial Ray",
          "high"
        ],
        [
          "Glorious Spear",
          "high"
        ],
        [
          "Dead Line Timing",
          "medium"
        ]
      ]
    }
  },
  "Noctis: Indomitus": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Heisen",4], ["Tifa",2]], top: ["ATK"], bottom: ["Signature Move"], note: "General DPS set. Used in most content. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Glorious Afterglow",
          "low"
        ],
        [
          "Matrix Lightning",
          "low"
        ]
      ]
    }
  },
  "Alisa: Echo": {
    builds: [
      { n: "Support", ranks: "all", sets: [["Signa",4], ["Da Vinci",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Without Weapon Harmony keep 2-set Da Vinci. Hypertune set. Can resonate 6 Signature Move if prioritizing Echo's damage output. This should only be considered if the player does not own a Physical Construct that outputs higher DPS than Echo. Class Skill provides more versatility. Used in: Main Physical Support build, Usable at all Ranks." },
      { n: "Support", ranks: "all", sets: [["Signa",4], ["Philip II",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Not recommended without Weapon Harmony. Supports the DPS with the other Support using 4-set Da Vinci. Used in: Support-oriented build for Phantom Pain Cage, Usable at all Ranks. Harmony Set (Requires Harmony on Signature 6* Weapon) Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." },
      { n: "Support", ranks: "all", fx: "Glaciation", sets: [["Guinevere",4], ["Da Vinci",4]], top: ["ATK"], bottom: ["Class Skill"], note: "Without Weapon Harmony keep 2-set Da Vinci. Hypertune set. Glaciation damage counts as Elemental damage, so it gets boosts from Guinevere. Used in: Support-oriented build for Glaciation content, Requires Character Leap, Usable at all Ranks." },
      { n: "Support", sets: [["Cottie",2], ["Signa",4]], top: ["ATK"], bottom: ["Signature Move"] }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Superconducting Axial Ray",
          "high"
        ],
        [
          "Glorious Spear",
          "high"
        ],
        [
          "Dead Line Timing",
          "medium"
        ]
      ]
    }
  },
  "Lamia: Lost Lullaby": {
    builds: [
      { n: "DPS", sets: [["Cottie",4], ["Klenova",4]], top: ["ATK"], bottom: ["Signature Move"] },
      { n: "DPS", ranks: "all", main: true, sets: [["Derketo",4], ["Cottie",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Without Weapon Harmony keep 2-set Cottie. Hypertune Set. Cottie allows for smoother cycles, reducing the total number of 3-pings required per use of her Signature Move. Top resonance: ATK: ATK +15 x6. Bottom resonance: Elegy of Atlantis: Signature Move Level +1 x6. Used in: General-purpose DPS build." },
      { n: "PPC · SS3 or higher", sets: [["Derketo",4], ["Bathlon",4]], top: ["ATK"], bottom: ["Signature Move"], note: "This build will only see use starting from Polaris Bond. Not recommended without Weapon Harmony. This build sacrifices the ability to quickly complete multiple Signature Moves in favor of higher single-cycle DPS output. Top resonance: ATK: ATK +15 x6. Bottom resonance: Elegy of Atlantis: Signature Move Level +1 x6. Used in: Speed clear Phantom Pain Cage build, Usable at SS3-Rank or higher." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Glorious Afterglow",
          "medium"
        ],
        [
          "Matrix Lightning",
          "medium"
        ]
      ],
      "notes": [
        "Priority varies greatly based on intended playstyle.",
        "For a burst playstyle intended for a single, fast clear, Matrix Lightning is generally most favorable, but difficult to completely utilize well.",
        "If the duration where Matrix is active does not coincide with the maximum DMG output period, Glorious Afterglow is a better alternative.",
        "For a sustained output playstyle that requires multiple cycles within one rotation, Dead Line Timing is the most important resonance in the entire team.",
        "Players should adjust and decide which weapon resonance(s) are best based on their ever-changing needs across different game modes.",
        "If in doubt, picking Glorious Afterglow for PPC and Dead Line Timing for all other modes is always a safe option."
      ]
    }
  },
  "BLACK★ROCK SHOOTER": {
    builds: [
      { n: "DPS", sets: [["Hanna",4], ["Elizabeth",2]], top: ["Blue Orb"], bottom: ["Core Passive"], note: "General-purpose build used in most content. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." },
      { n: "PPC", ranks: "all", sets: [["Hanna",4], ["Darwin",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Used to quickly defeat Phantom Pain Cage: Advanced Zone bosses on lower levels. Used in: Phantom Pain Cage." },
      { n: "DPS", sets: [["Shakespeare",4], ["Darwin",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Used in high difficulty content or drawn-out battles. Used in: High difficulty content." },
      { n: "DPS", ranks: "all", sets: [["Hanna",4], ["Shakespeare",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Harmony Set (Requires Harmony on Signature 6* Weapon) Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Matrix Lightning",
          "high"
        ],
        [
          "Glorious Afterglow",
          "medium"
        ]
      ],
      "notes": [
        "Glorious Afterglow sometimes replaces Deadline Timing in Phantom Pain Cage.",
        "Leave Glorious Afterglow for last.",
        "Focus on Tank and Support/Amplifier resonances first before unlocking the third Attacker resonance."
      ]
    }
  },
  "Qu: Shukra": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Ji Bo'an",4], ["Chen Jiyuan",4]], top: ["ATK"], bottom: ["Signature Move"], note: "General DPS set. This build utilizes the revamped 4-set effect of Chen Jiyuan implemented in Polaris Bond to provide further resistance reduction and greatly increase Shukra's DPS output. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content. Harmony Set (Requires Harmony on Signature 6* Weapon) Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." },
      { n: "DPS", ranks: "all", sets: [["Ji Bo'an",4], ["Darwin",2]], top: ["ATK"], bottom: ["Signature Move"], note: "This is the non-Harmony build. If you're planning to eventually get Harmony for Shukra, it is recommended to just get 2pc Chen Jiyuan instead of Darwin right away. Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." },
      { n: "PPC", ranks: "all", sets: [["Ji Bo'an",4], ["Cottie",2], ["Darwin",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Niche set for fast clears in lower levels of Phantom Pain Cage with Harmony. This set sacrifices overall damage output for faster energy generation. However, Shukra does not have inherent energy generation issues without use of Cottie. At SS3-Rank and below, this set is primarily used in lower PPC stages to maximize clear speed. However, at higher stages this set sacrifices too much damage to be used effectively. At SSS0-Rank and above, this set can be utilized in most PPC stages to optimize clear times. Used in: Phantom Pain Cage. PPC Set for quick boss kills." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Glorious Afterglow",
          "medium"
        ],
        [
          "Matrix Lightning",
          "medium"
        ]
      ],
      "notes": [
        "Priority varies greatly based on intended playstyle.",
        "For a burst playstyle intended for a single, fast clear, Matrix Lightning is generally most favorable, but difficult to completely utilize well.",
        "If the duration where Matrix is active does not coincide with the maximum DMG output period, Glorious Afterglow is a better alternative.",
        "For a sustained output playstyle that requires multiple cycles within one rotation, Dead Line Timing is the most important resonance in the entire team.",
        "Players should adjust and decide which weapon resonance(s) are best based on their ever-changing needs across different game modes.",
        "If in doubt, picking Glorious Afterglow for PPC and Dead Line Timing for all other modes is always a safe option."
      ]
    }
  },
  "Teddy: Decryptor": {
    builds: [
      { n: "Support", sets: [["Da Vinci",4], ["Guinevere",2]], top: ["ATK"], bottom: ["ATK"], note: "General-purpose build for most content. Used in: Phantom Pain Cage, War Zone, High difficulty content." },
      { n: "Support", sets: [["Darwin",2], ["Bathlon",4]], top: ["ATK"], bottom: ["Signature Move"], note: "No Weapon Harmony in casual content; Guinevere if you want one." },
      { n: "DPS · SSS0 or higher", sets: [["Bathlon",4], ["Darwin",2]], top: ["ATK"], bottom: ["Signature Move"], note: "DPS build when Decryptor is SSS-Rank or higher and the Tank holds 4-set Da Vinci and 2-set Einsteina. This build is helpful in Nihil War Zone if Luna: Oblivion is not acquired as Decryptor can deal with Equilibrium Fields while Overflow is active. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan." }
    ],
    weapon: {
      "min": 2,
      "list": [
        [
          "Glorious Spear",
          "high"
        ],
        [
          "Superconducting Axial Ray",
          "high"
        ],
        [
          "Dead Line Timing",
          "low"
        ]
      ]
    }
  },
  "Bridget: Ardeo": {
    builds: [
      { n: "Tank", ranks: "all", sets: [["Shakespeare",4], ["Darwin",2], ["Einsteina",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Used in: High Difficulty, Pain Cage, Warzone, Clash Reflection, Norman." },
      { n: "Sub-DPS · SSS0 or higher", sets: [["Shakespeare",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Sub-DPS build when Ardeo is SSS-Rank or higher. Can use Tank resonance instead instead to capitalize on Ardeo's Fire Resistance reduction and compliment the main DPS for the team. Used in: Phantom Pain Cage, Norman Revival Plan, High difficulty content." },
      { n: "Support", sets: [["Da Vinci",4], ["Einsteina",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Support-oriented build with another team member using 4-set Shakespeare. General-purpose build for most content. Used in: Phantom Pain Cage, War Zone, High difficulty content." },
      { n: "Tank", ranks: "all", sets: [["Einsteina",2], ["Shakespeare",4], ["Alphonse",2]], top: ["ATK"], bottom: ["Signature Move"] },
      { n: "Support", sets: [["Einsteina",2], ["Da Vinci",4], ["Gloria",2]], top: ["ATK"], bottom: ["Class Skill"], note: "Weapon Harmony: Gloria, Lantern Festival - Reunion or 2 Einsteina." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Domain Deconstruction",
          "high"
        ],
        [
          "Dead Line Timing",
          "medium"
        ],
        [
          "Resonant Echo",
          "medium"
        ],
        [
          "Boundary's Annihilation",
          "low"
        ]
      ],
      "notes": [
        "Boundary's Annihilation is mainly equipped in Phantom Pain Cage to keep 100% HP for the highest possible score."
      ]
    }
  },
  "Yata: Fulgor": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Heisen",4], ["Darwin",2]], top: ["ATK"], bottom: ["Signature Move"], note: "General DPS set. Used in most content. Used in: Phantom Pain Cage, War Zone, Norman Revival Plan, High difficulty content." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Glorious Afterglow",
          "low"
        ],
        [
          "Matrix Lightning",
          "low"
        ]
      ]
    }
  },
  "Jetavie: Daybreak": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Cottie",2], ["Bathlon",4]], top: ["Red Orb"], bottom: ["Core Passive"], note: "No Weapon Harmony; Cottie or Darwin if you want one." },
      { n: "DPS", ranks: "all", sets: [["Bathlon",4], ["Darwin",2]], top: ["Red Orb"], bottom: ["Core Passive"], note: "If going for Weapon Harmonization add 2-set Cottie. Signature Weapon is not a recommended investment for Weapon Harmonization due to Daybreak being an A-Rank. Used in: Dark DPS build, Usable at all Ranks." },
      { n: "DPS", ranks: "all", sets: [["Bathlon",4], ["Cottie",2]], top: ["Red Orb"], bottom: ["Core Passive"], note: "Cottie offers reduced damage output compared to Darwin, but lets Daybreak use her Signature Move more often which adds increased survivability. This can be helpful in modes like Norman Revival Plan if struggling to stay alive. Used in: Alternative DPS build with an emphasis on survivability, Usable at all Ranks." },
      { n: "DPS", ranks: "all", fx: "Ignition", sets:[["Shakespeare",4], ["Darwin",2]], top: ["Red Orb"], bottom: ["Core Passive"], note: "Used in: High Difficulty, Pain Cage, Warzone." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Glorious Afterglow",
          "high"
        ],
        [
          "Matrix Lightning",
          "medium"
        ]
      ],
      "notes": [
        "Glorious Afterglow sometimes replaces Dead Line Timing in Phantom Pain Cage.",
        "Focus on Tank and Support/Amplifier Resonances first before unlocking the third Attacker Resonance."
      ]
    }
  },
  "Vergil": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Patton",4], ["Cottie",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Without Weapon Harmony keep 2-set Cottie. Hypertune set. Focuses on using Judgment Cut End as soon as possible in a double Signature Move cycle. If using Vergil in place of Pianissimo for Physical content, swap 4-set Cottie for Condelina and change the Top Resonance to Basic Attack. Used in: Main Ultima Slash DPS build, Usable at all Ranks." },
      { n: "PPC", ranks: "all", sets: [["Patton",4], ["Frederick",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Without Weapon Harmony use 2-set Condelina. Hypertune set. Sacrifices multiple Signature Move casts in exchange for higher single-cycle DPS output. 4-set Frederick provides greater burst damage output than Condelina. Used in: Quick Phantom Pain Cage clears, Usable at all Ranks." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Glorious Afterglow",
          "high"
        ],
        [
          "Incandescence",
          "medium"
        ],
        [
          "Matrix Lightning",
          "medium"
        ]
      ]
    }
  },
  "Dante": {
    builds: [
      { n: "DPS", ranks: "all", sets: [["Shakespeare",4], ["Cottie",4]], top: ["ATK"], bottom: ["Signature Move"], note: "Without Weapon Harmony keep 2-set Cottie. Hypertune set. Focuses on entering Sin Devil Trigger as soon as possible with Cottie enabling a double Signature Move cycle. Also functions as a Fire DPS build if Pyroath is not acquired or at a significantly lower Rank than Dante. Used in: Main Ignition DPS build, Usable at all Ranks." },
      { n: "PPC", ranks: "all", sets: [["Shakespeare",4], ["Herschell",2], ["Elizabeth",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Without Weapon Harmony keep 2-set Herschell. Hypertune set. Sacrifices multiple Signature Move casts in exchange for higher single-cycle DPS output. Against Fire bosses where Dante is the main DPS, use another Memory which boosts Fire damage instead of Herschell. Used in: Quick Phantom Pain Cage clears against bosses weak to Ignition damage, Usable at all Ranks." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Glorious Afterglow",
          "high"
        ],
        [
          "Matrix Lightning",
          "medium"
        ],
        [
          "Incandescence",
          "medium"
        ]
      ],
      "notes": [
        "Dead Line Timing is not necessary when only using a single Signature Move in each rotation."
      ]
    }
  },
  "Discord: Secator": {
    builds: [
      { n: "DPS", sets: [["Darwin",2], ["Patton",4]], top: ["ATK"], bottom: ["Signature Move"] },
      { n: "DPS", ranks: "all", sets: [["Patton",4], ["Cottie",2]], top: ["ATK"], bottom: ["Signature Move"], note: "If going for Weapon Harmony add 2-set Darwin. Signature Weapon is not a recommended investment for Weapon Harmony due to Secator being an A-Rank. Secator has Time Lag Calculation on her Signature Move, so 2-set Cottie is preferred over 2-set Darwin. Used in: Physical and Ultima Slash DPS, Usable at all Ranks." }
    ],
    weapon: {
      "min": 1,
      "list": [
        [
          "Dead Line Timing",
          "high"
        ],
        [
          "Glorious Afterglow",
          "high"
        ],
        [
          "Matrix Lightning",
          "medium"
        ]
      ]
    }
  },
  // The CN beta doc calls the second memory Kuriko (库莉珂): it is the CN version of Cottie, same effects (the CN name in English is Adolf).
  // The site uses Cottie.
  // CN beta (test server): memories from the recommended build screen in the CN beta doc (see the note above). The doc gives no resonances, so
  // these follow the general pattern of the Attacker frames (ATK on top, Signature Move at the bottom, the usual weapon resonance priority).
  // When the Global release brings the official build, replace this entry.
  "Chaos": {
    updated: "CN beta",
    notes: ["Beta build from the CN test server (unofficial translation). It may change after release."],
    builds: [
      { n: "SS3", sets: [["Chaos",4], ["Cottie",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Weapon: Scarlet Star. C.U.B.: Tiamat." },
      { n: "SSS", sets: [["Chaos",4], ["Cottie",2]], top: ["ATK"], bottom: ["Signature Move"], note: "Weapon: Judgment of Atropos. C.U.B.: Tiamat." }
    ],
    weapon: { min: 1, list: [["Dead Line Timing", "high"], ["Glorious Afterglow", "high"], ["Matrix Lightning", "medium"], ["Incandescence", "medium"]] }
  }
};
