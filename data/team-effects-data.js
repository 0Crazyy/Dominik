/* Effects of a team's equipment, shown in the "Team Effects" box under the cards (Team Builder and team pages).
   Loaded with the Team Builder (loadEditor() in app.js); teamEffects() in editor.js reads it.
   text: a sentence of the game's text as it is in data/assets-data.js, without color marks. Never rewritten.
   kind: "passive" (always on), "active" (set off by something the player does: a skill, QTE, 3-Ping, entering battle,
     with a duration) or "conditional" (needs a state: in Matrix, a target with an effect, a class of teammate).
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
const TEAM_EFFECTS = {
  leader: {
    "Adelyde: Anabasis": [
      { kind: "passive", to: "team", text: "Increases all team members' ATK by 10% and Overlinkers' Drk DMG and Ultima Slash DMG by 5%.", buffs: [{ stat: "ATK", value: 10 }, { stat: "Dark DMG", value: 5, class: "Overlinker" }, { stat: "Ultima Slash DMG", value: 5, class: "Overlinker" }] }
    ],
    "Bianca: Crepuscule": [
      { kind: "passive", to: "team", text: "Increases Dark DMG and Raydiance DMG of all members by 10%.", buffs: [{ stat: "Dark DMG", value: 10 }, { stat: "Raydiance DMG", value: 10 }] },
      { kind: "passive", to: "team", text: "Increases ATK of all Attackers in the team by 10%.", buffs: [{ stat: "ATK", value: 10, class: "Attacker" }] }
    ],
    "Chaos": [
      { kind: "passive", to: "team", text: "Nihil DMG of all members increases by 10%.", buffs: [{ stat: "Nihil DMG", value: 10 }] },
      { kind: "passive", to: "team", text: "ATK of all Originator members in the team increases by 20%.", buffs: [{ stat: "ATK", value: 20, class: "Originator" }] }
    ],
    "Hanying: Solacetune": [
      { kind: "passive", to: "team", text: "Increases Physical DMG of all members by 10%.", buffs: [{ stat: "Physical DMG", value: 10 }] },
      { kind: "passive", to: "team", text: "Increases DMG of all Tank Omniframes in the team by 5%.", buffs: [{ stat: "DMG", value: 5, class: "Tank" }] }
    ],
    "Helentine: Lacrimosa": [
      { kind: "passive", to: "team", text: "All members' ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }] },
      { kind: "passive", to: "team", text: "All Amplifiers' Lightning DMG and Glaciation DMG increase by 5%.", buffs: [{ stat: "Lightning DMG", value: 5, class: "Amplifier" }, { stat: "Glaciation DMG", value: 5, class: "Amplifier" }] }
    ],
    "Kamui: Aeternion": [
      { kind: "passive", to: "team", text: "Increases Fire DMG and Plasma Beam DMG of all members by 10%.", buffs: [{ stat: "Fire DMG", value: 10 }, { stat: "Plasma Beam DMG", value: 10 }] },
      { kind: "passive", to: "team", text: "Increases DMG of all Breaker Omniframes in the team by 5%.", buffs: [{ stat: "DMG", value: 5, class: "Breaker" }] }
    ],
    "Karenina: Effulgence": [
      { kind: "passive", to: "team", text: "Increases Physical DMG and Darkflow DMG of all members by 10%.", buffs: [{ stat: "Physical DMG", value: 10 }, { stat: "Darkflow DMG", value: 10 }] },
      { kind: "passive", to: "team", text: "Increases DMG of all Breaker Omniframes in the team by 5%.", buffs: [{ stat: "DMG", value: 5, class: "Breaker" }] }
    ],
    "Kurumi Tokisaki": [
      { kind: "passive", to: "team", text: "Increases Dark DMG of all members by 10%.", buffs: [{ stat: "Dark DMG", value: 10 }] },
      { kind: "passive", to: "team", text: "Increases ATK of all Attackers in the team by 10%.", buffs: [{ stat: "ATK", value: 10, class: "Attacker" }] }
    ],
    "Leia: Fortunaster": [
      { kind: "passive", to: "team", text: "Increases Ice DMG of all members by 10%.", buffs: [{ stat: "Ice DMG", value: 10 }] },
      { kind: "passive", to: "team", text: "Increases DMG of all Breaker Omniframes in the team by 5%.", buffs: [{ stat: "DMG", value: 5, class: "Breaker" }] }
    ],
    "Lilith: Daemonissa": [
      { kind: "passive", to: "team", text: "All members gain 10% ATK.", buffs: [{ stat: "ATK", value: 10 }] },
      { kind: "passive", to: "team", text: "Amplifiers deal 5% more Dark DMG and Plasma Beam DMG.", buffs: [{ stat: "Dark DMG", value: 5, class: "Amplifier" }, { stat: "Plasma Beam DMG", value: 5, class: "Amplifier" }] }
    ],
    "Liv: Limpidity": [
      { kind: "passive", to: "team", text: "Increases Lightning DMG and Darkflow DMG of all members by 10%.", buffs: [{ stat: "Lightning DMG", value: 10 }, { stat: "Darkflow DMG", value: 10 }] },
      { kind: "passive", to: "team", text: "Increases ATK of all Attackers in the team by 10%.", buffs: [{ stat: "ATK", value: 10, class: "Attacker" }] }
    ],
    "Lucia: Inverse Crown": [
      { kind: "passive", to: "team", text: "Increases Ice DMG and Ignition DMG of all members by 10%.", buffs: [{ stat: "Ice DMG", value: 10 }, { stat: "Ignition DMG", value: 10 }] },
      { kind: "passive", to: "team", text: "Increases ATK of all Attackers in the team by 10%.", buffs: [{ stat: "ATK", value: 10, class: "Attacker" }] }
    ],
    "Lucia: Pyroath": [
      { kind: "passive", to: "team", text: "Increases Fire DMG and Plasma Beam DMG of all members by 10%.", buffs: [{ stat: "Fire DMG", value: 10 }, { stat: "Plasma Beam DMG", value: 10 }] },
      { kind: "passive", to: "team", text: "Increases ATK of all Attacker Omniframes in the team by 10%.", buffs: [{ stat: "ATK", value: 10, class: "Attacker" }] }
    ],
    "Luna: Oblivion": [
      { kind: "passive", to: "team", text: "Increases Nihil DMG of all members by 10%.", buffs: [{ stat: "Nihil DMG", value: 10 }] },
      { kind: "passive", to: "team", text: "Increases ATK of all Annihilators by 20%.", buffs: [{ stat: "ATK", value: 20, class: "Annihilator" }] }
    ],
    "Nanami: Startrail": [
      { kind: "passive", to: "team", text: "Increases Lightning DMG and Ignition DMG of all members by 10%.", buffs: [{ stat: "Lightning DMG", value: 10 }, { stat: "Ignition DMG", value: 10 }] },
      { kind: "passive", to: "team", text: "Increases DMG of all Tank Omniframes in the team by 5%.", buffs: [{ stat: "DMG", value: 5, class: "Tank" }] }
    ],
    "Nirvatia: Dirge": [
      { kind: "passive", to: "team", text: "Increases Nihil DMG of all members by 10%.", buffs: [{ stat: "Nihil DMG", value: 10 }] },
      { kind: "passive", to: "team", text: "Increases Nihil DMG of all Amplifiers in the team by 5%.", buffs: [{ stat: "Nihil DMG", value: 5, class: "Amplifier" }] }
    ],
    "Rosetta: Arete": [
      { kind: "passive", to: "team", text: "Increases Dark and Ultima Slash damage of all members by 10%.", buffs: [{ stat: "Dark DMG", value: 10 }, { stat: "Ultima Slash DMG", value: 10 }] },
      { kind: "passive", to: "team", text: "Increases DMG of all Breaker Omniframes in the team by 5%.", buffs: [{ stat: "DMG", value: 5, class: "Breaker" }] }
    ],
    "Selena: Pianissimo": [
      { kind: "passive", to: "team", text: "Increases Physical DMG and Glaciation DMG of all members by 10%.", buffs: [{ stat: "Physical DMG", value: 10 }, { stat: "Glaciation DMG", value: 10 }] },
      { kind: "passive", to: "team", text: "Increases ATK of all Attackers in the team by 10%.", buffs: [{ stat: "ATK", value: 10, class: "Attacker" }] }
    ],
    "Teddy: Spectre": [
      { kind: "passive", to: "team", text: "Increases ATK of all members by 10%.", buffs: [{ stat: "ATK", value: 10 }] },
      { kind: "passive", to: "team", text: "Increases Ice DMG and Raydiance DMG of all Amplifiers in the team by 5%.", buffs: [{ stat: "Ice DMG", value: 5, class: "Amplifier" }, { stat: "Raydiance DMG", value: 5, class: "Amplifier" }] }
    ],
    "Vera: Geiravor": [
      { kind: "passive", to: "team", text: "Increases ATK of all members by 10%.", buffs: [{ stat: "ATK", value: 10 }] },
      { kind: "passive", to: "team", text: "Increases Fire DMG and Darkflow DMG of all Amplifiers in the team by 5%.", buffs: [{ stat: "Fire DMG", value: 5, class: "Amplifier" }, { stat: "Darkflow DMG", value: 5, class: "Amplifier" }] }
    ],
    "Veronica: Aegis": [
      { kind: "passive", to: "team", text: "Increases ATK of all members by 10%.", buffs: [{ stat: "ATK", value: 10 }] },
      { kind: "passive", to: "team", text: "Increases Physical DMG and Ignition DMG of all Amplifiers in the team by 5%.", buffs: [{ stat: "Physical DMG", value: 5, class: "Amplifier" }, { stat: "Ignition DMG", value: 5, class: "Amplifier" }] }
    ],
    "Wanshi: Lucid Dreamer": [
      { kind: "passive", to: "team", text: "Increases Ice DMG of all members by 10%.", buffs: [{ stat: "Ice DMG", value: 10 }] },
      { kind: "passive", to: "team", text: "Increases DMG of all Tank Omniframes in the team by 5%.", buffs: [{ stat: "DMG", value: 5, class: "Tank" }] }
    ],
    "Watanabe: Epitaph": [
      { kind: "passive", to: "team", text: "Increases Fire DMG of all members by 10%.", buffs: [{ stat: "Fire DMG", value: 10 }] },
      { kind: "passive", to: "team", text: "Increases DMG of all Tank Omniframes in the team by 5%.", buffs: [{ stat: "DMG", value: 5, class: "Tank" }] }
    ]
  },
  memory: {
    "Aline": {
      2: [
        { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 5% and Ice DMG increases by 5%.", buffs: [{ stat: "Extra DMG Bonus", value: 5 }, { stat: "Ice DMG", value: 5 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Base DMG of Pure Color: Theme Emphasis and Color Mix: Clash of Concepts increases by 50%.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Base DMG of Vibrant Brushstroke increases by 80%.", buffs: [], draft: true }
      ]
    },
    "Alphonse": {
      2: [
        { kind: "passive", to: "self", text: "Fire DMG increases by 10%.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "The Base DMG of Flame Eruption and Thermal Erosion increases by 100%.", buffs: [], draft: true },
        { kind: "active", to: "enemy", text: "Firepower Bulwark will inflict Scorching Invasion on the target hit, which will reduce their Fire Resistance for 8s. Duration resets every time it is triggered.", buffs: [], draft: true }
      ]
    },
    "Barcelo": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 7% and Dark DMG and Plasma Beam DMG increase by 3%.", buffs: [{ stat: "ATK", value: 7 }, { stat: "Dark DMG", value: 3 }, { stat: "Plasma Beam DMG", value: 3 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Base DMG of Invitation to a Radiant Dream doubles.", buffs: [], draft: true }
      ]
    },
    "Bathlon": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 3% and Dark DMG increases by 7%", buffs: [{ stat: "ATK", value: 3 }, { stat: "Dark DMG", value: 7 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 10%.", buffs: [{ stat: "Extra DMG Bonus", value: 10 }], draft: true },
        { kind: "active", to: "enemy", text: "Attacking a target will inflict them with Corruption, reducing their Dark Resistance by 15% for 8s (10s cooldown on the same target).", buffs: [{ stat: "Dark Resistance", value: -15 }], draft: true },
        { kind: "conditional", to: "self", text: "Attacking targets affected by Corruption will trigger an Explosion that deals 600% Dark DMG (6s cooldown on the same target).", buffs: [], draft: true }
      ]
    },
    "Boone": {
      2: [
        { kind: "passive", to: "self", text: "Dark DMG increases by 10%.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Doubles the Base DMG increase effect of Karenina: Scire's Kinetic Energy for Starshatter Horizon and the Base DMG multiplier of Leap Attack and Radiant Whirlwind.", buffs: [], draft: true }
      ]
    },
    "Bulgakov": {
      2: [
        { kind: "passive", to: "self", text: "Nihil DMG increases by 10%", buffs: [{ stat: "Nihil DMG", value: 10 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "Upon entering battle, additionally gains 3 Red Orbs after using Fatal Kiss for the first time.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Extra DMG of Fatal Kiss and Death's Promise increases by 50%.", buffs: [], draft: true }
      ]
    },
    "Bunsen": {
      2: [
        { kind: "passive", to: "self", text: "Physical DMG increases by 5% and Ultima Slash DMG increases by 10%.", buffs: [{ stat: "Physical DMG", value: 5 }, { stat: "Ultima Slash DMG", value: 10 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "When Truewill is 5 or greater, ATK increases by 5%, and Ultima Slash DMG increases by 10%.", buffs: [{ stat: "ATK", value: 5 }, { stat: "Ultima Slash DMG", value: 10 }], draft: true }
      ]
    },
    "Burana": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true },
        { kind: "passive", to: "self", text: "Physical DMG and Glaciation DMG increase by 5%.", buffs: [{ stat: "Physical DMG", value: 5 }, { stat: "Glaciation DMG", value: 5 }], draft: true },
        { kind: "active", to: "self", text: "SS Rank Up bonus: After casting Rhythmic Piercing, when switched out, automatically casts Signature Move - Majestic Interlude (cannot reduce Noise stacks).", buffs: [], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "Gains 2 Signal Orbs upon casting Rhythmic Piercing.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Damage of Echoing Melody, Rhythmic Piercing, Signature - Majestic Interlude, and Signature - Note of Termination doubles.", buffs: [], draft: true }
      ]
    },
    "Catherine": {
      2: [
        { kind: "active", to: "self", text: "QTE and 3-Ping skills reduce the target's Physical DEF by 20% for 8s. 10s cooldown.", buffs: [{ stat: "DEF", value: -20 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "When taking damage, gains a shield that absorbs 1000 DMG, as well as increasing the Physical DMG dealt by 15% for 5s. 8s cooldown.", buffs: [{ stat: "Physical DMG", value: 15 }], draft: true }
      ]
    },
    "Chang Wuzi": {
      2: [
        { kind: "passive", to: "self", text: "Physical DMG increases by 10%", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Harmonic Orbs' Base DMG increases by 100%.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "The effect of Piercing Blow launched by Hanying: Solacetune increases by 20%.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Upon quitting the Lunartone Field, the field will still exist for 12s and deal 50% Physical DMG to enemies within it once every second.", buffs: [], draft: true }
      ]
    },
    "Charlotte": {
      2: [
        { kind: "active", to: "self", text: "Basic Attacks deal 5% more DMG. ATK increases by 7%.", buffs: [], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Glowing Lanternlight deals 50% more Base DMG.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Afterglow Shadow deals 100% more Base DMG.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Every time upon entering Luminous Realm, rearranges the Signal Orbs when casting Glowing Lanternlight.", buffs: [], draft: true }
      ]
    },
    "Chen Jiyuan": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 3% and Ice DMG increases by 7%", buffs: [{ stat: "ATK", value: 3 }, { stat: "Ice DMG", value: 7 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 10%.", buffs: [{ stat: "Extra DMG Bonus", value: 10 }], draft: true },
        { kind: "active", to: "enemy", text: "Attacking a target will inflict them with Frost, reducing their Ice Resistance by 15% for 8s (10s cooldown on the same target).", buffs: [{ stat: "Ice Resistance", value: -15 }], draft: true },
        { kind: "conditional", to: "self", text: "Attacking targets affected by Frost will trigger an Icy Blast that deals 600% Ice DMG (6s cooldown on the same target).", buffs: [], draft: true }
      ]
    },
    "Chaos": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 5%. Nihil DMG increases by 5%.", buffs: [{ stat: "ATK", value: 5 }, { stat: "Nihil DMG", value: 5 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "Consuming Signal Orbs increases the amount of Prayer and Glory gained by 50%.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Base DMG of the Follow-Up Attack from I Among All Things increases by 36%.", buffs: [], draft: true }
      ]
    },
    "Cleopatra": {
      2: [
        { kind: "passive", to: "self", text: "Nihil DMG increases by 10%", buffs: [{ stat: "Nihil DMG", value: 10 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Gains Eclipse Points 100% faster.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Luna: Oblivion gains 30% Extra DMG Bonus when in Main Sequence/Finality.", buffs: [{ stat: "Extra DMG Bonus", value: 30 }], draft: true }
      ]
    },
    "Clusius": {
      2: [
        { kind: "passive", to: "self", text: "Fire DMG increases by 5% and Ignition DMG increases by 10%.", buffs: [{ stat: "Fire DMG", value: 5 }, { stat: "Ignition DMG", value: 10 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "When casting a Signature Move, ATK increases by 5% and Ignition DMG increases by 10% for 10s. Duration resets every time it is triggered.", buffs: [{ stat: "ATK", value: 5 }, { stat: "Ignition DMG", value: 10 }], draft: true }
      ]
    },
    "Cogito": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 5% and Lightning DMG and Glaciation DMG increase by 5%.", buffs: [{ stat: "ATK", value: 5 }, { stat: "Lightning DMG", value: 5 }, { stat: "Glaciation DMG", value: 5 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Extra DMG of Delve, Manifest, Deflect, Infuse, and Recede increases by 100%.", buffs: [], draft: true }
      ]
    },
    "Condelina": {
      2: [
        { kind: "passive", to: "self", text: "Basic Attack's Extra DMG Bonus increases by 15%.", buffs: [], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "Basic Attacks have a 50% chance to go berserk, increasing the Extra Damage Bonus of Basic Attack by 20% for 5s. 8s cooldown.", buffs: [], draft: true }
      ]
    },
    "Cottie": {
      2: [
        { kind: "active", to: "self", text: "Gains 20% more Energy when pinging an orb.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Signature Move requires 20% less Signature Energy.", buffs: [], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "Extra DMG Bonus increases by 15% for 10s when performing a Signature Move.", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], draft: true },
        { kind: "active", to: "self", text: "Gains Super Armor that increases Extra DMG Reduction by 20% for 5s after the Signature Move.", buffs: [{ stat: "Extra DMG Reduction", value: 20 }], draft: true },
        { kind: "passive", to: "self", text: "Triggering these effects again will renew their duration.", buffs: [], draft: true }
      ]
    },
    "Da Vinci": {
      2: [
        { kind: "active", to: "self", text: "When QTE is triggered, the controlling character gains 10% ATK and 20% DEF for 8s. Duration resets every time it is triggered.", buffs: [{ stat: "ATK", value: 10 }, { stat: "DEF", value: 20 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "When QTE is triggered, increases another character's QTE charge count by 1 and activates it. CD: 8s.", buffs: [], draft: true },
        { kind: "conditional", to: "team", text: "If there are 3 characters on the field, all characters' ATK is increased by 20% for 2s. Duration resets every time it is triggered.", buffs: [{ stat: "ATK", value: 20 }], draft: true }
      ],
      6: [
        { kind: "passive", to: "self", text: "Da Vinci 4-piece set effect removes cooldown restrictions.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Cannot stack with effects of the same type.", buffs: [], draft: true }
      ]
    },
    "Darwin": {
      2: [
        { kind: "active", to: "self", text: "For each orb pinged, Extra DMG Bonus increases by 3% for 4s. Can be stacked up to 5 times. Duration resets every time it is triggered.", buffs: [{ stat: "Extra DMG Bonus", value: 3, max: 5 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "Records the color of Signal Orbs pinged.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "When all 3 colors are recorded, unleashes a 12m shockwave that deals 600% Physical DMG and resets the record.", buffs: [], draft: true }
      ]
    },
    "Derketo": {
      2: [
        { kind: "passive", to: "self", text: "Dark DMG increases by 10%.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Base DMG of Torrent Orbs, Tidal Orbs, and Signature - Sunken Finale increases by 100%.", buffs: [], draft: true },
        { kind: "conditional", to: "team", text: "After casting Signature - Sunken Finale, if Lamia is switched out of battle, she will still cast co-attacks when any teammate actively casts their Signature.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Co-attacks deal 3000% Dark DMG each time, and can be triggered up to 3 times after every Signature - Sunken Finale.", buffs: [], draft: true }
      ]
    },
    "Diesel": {
      2: [
        { kind: "passive", to: "self", text: "Lightning DMG increases by 10%.", buffs: [{ stat: "Lightning DMG", value: 10 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "The efficiency of acquiring Blade Aura increases by 50%.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "The Base DMG of Unquenchable Flare's Leaping Thrust increases by 50%, and the Base DMG of Signature - Weave: Karmic Inferno increases by 80%.", buffs: [], draft: true }
      ]
    },
    "Einsteina": {
      2: [
        { kind: "active", to: "enemy", text: "QTE and 3-Ping skills reduce the target's all Elemental Resistance by 15% for 8s. 10s cooldown.", buffs: [{ stat: "All Resistance", value: -15 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "When taking damage, releases an elemental aura, gaining 20% Elemental Resistance for 5s.", buffs: [{ stat: "All Resistance", value: 20 }], draft: true },
        { kind: "active", to: "self", text: "All Elemental DMG dealt increases by 15% when the aura is present. 8s cooldown.", buffs: [{ stat: "All Elemental DMG", value: 15 }], draft: true }
      ]
    },
    "Elizabeth": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 5% and Fire DMG increases by 5%.", buffs: [{ stat: "ATK", value: 5 }, { stat: "Fire DMG", value: 5 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Extra DMG Bonus of Oaths will increase by 50%.", buffs: [], draft: true },
        { kind: "conditional", to: "self", text: "When equipped by Liv: Empyrea, upon a 3-Ping by any team member, Liv: Empyrea's drones will appear and cast White Oracle against the target, dealing damage equal to 3% Liv: Empyrea's ATK every second for 20s. This effect can be stacked up to 5 times.", buffs: [{ stat: "ATK", value: 3, max: 5 }], draft: true },
        { kind: "active", to: "self", text: "Meanwhile, Liv: Empyrea will restore HP equal to 15% of her ATK every second for team members within the range for 4s.", buffs: [], draft: true }
      ]
    },
    "Feynman": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 5% and Fire DMG and Plasma Beam DMG increase by 5%.", buffs: [{ stat: "ATK", value: 5 }, { stat: "Fire DMG", value: 5 }, { stat: "Plasma Beam DMG", value: 5 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "The effect of Flare Points on Ignited Radiance's Base DMG is doubled.", buffs: [], draft: true }
      ]
    },
    "Flamel": {
      2: [
        { kind: "passive", to: "self", text: "Dark DMG increases by 5% and ATK increases by 5%", buffs: [{ stat: "Dark DMG", value: 5 }, { stat: "ATK", value: 5 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "After entering annihilation state, the aphotic DMG increases by 30%.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "DMG of End is Nigh increases by 30%.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Gain extra 10 Energy after the annihilation orb is eliminated.", buffs: [], draft: true }
      ]
    },
    "Fran": {
      2: [
        { kind: "passive", to: "self", text: "Lightning DMG increases by 5% and Extra DMG Bonus increases by 5%.", buffs: [{ stat: "Lightning DMG", value: 5 }, { stat: "Extra DMG Bonus", value: 5 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Dusk Fluorescence and Forest Predator's Base DMG increases by 100%.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Wolfspirit Release's Base DMG increases by 70%.", buffs: [], draft: true }
      ]
    },
    "Frederick": {
      2: [
        { kind: "active", to: "self", text: "Each dodge increases Movement Speed by 15% and Extra DMG Bonus by 5% for 5s. Can be stacked up to 3 times. Duration resets every time it is triggered.", buffs: [{ stat: "Extra DMG Bonus", value: 5, max: 3 }], draft: true }
      ],
      4: [
        { kind: "conditional", to: "enemy", text: "Triggering Matrix reduces all enemies' Speed by 20% and Extra DMG Reduction during Matrix/Hypermatrix Deduction/Overlink Ascension by 15% for 4s. 8s cooldown.", buffs: [{ stat: "Extra DMG Reduction", value: 15 }], draft: true }
      ]
    },
    "Gloria": {
      2: [
        { kind: "active", to: "enemy", text: "Attacks reduce the target's all Elemental Resistance by 6% for 5s. 12s cooldown.", buffs: [{ stat: "All Resistance", value: -6 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "When taking damage, reduces all Elemental Resistance of enemies within 5m by 6% for 7s. Duration resets every time it is triggered.", buffs: [{ stat: "All Resistance", value: -6 }], draft: true }
      ]
    },
    "Guinevere": {
      2: [
        { kind: "active", to: "self", text: "Healing effect increases by 10%.", buffs: [], draft: true },
        { kind: "active", to: "enemy", text: "Next healing effect increases the target's all Elemental DMG and Resistance by 10% for 5s. 8s cooldown.", buffs: [], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "Each healing cast will charge up the drone.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "When the drone is fully charged, the next healing effect will consume all charged energy to summon an elemental drone.", buffs: [], draft: true },
        { kind: "active", to: "team", text: "The drone automatically follows the ally with the lowest HP percentage, healing allies in a 5m radius for 2% maximum HP per second and increasing their all Elemental DMG by 15% for 5s. 12s cooldown.", buffs: [{ stat: "All Elemental DMG", value: 15 }], draft: true }
      ]
    },
    "Hanna": {
      2: [
        { kind: "active", to: "self", text: "Extra DMG Bonus of 3-Ping skills increases by 25%.", buffs: [], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "For every 30s, enters Matrix upon a 3-Ping and gains a random Signal Orb.", buffs: [], draft: true }
      ]
    },
    "Heisen": {
      2: [
        { kind: "passive", to: "self", text: "All ATK increases by 3% and Lightning DMG increases by 7%.", buffs: [{ stat: "ATK", value: 3 }, { stat: "Lightning DMG", value: 7 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 10%.", buffs: [{ stat: "Extra DMG Bonus", value: 10 }], draft: true },
        { kind: "active", to: "enemy", text: "Attacking a target will inflict them with Electrocute, reducing their Lightning Resistance by 15% for 8s (10s cooldown on the same target).", buffs: [{ stat: "Lightning Resistance", value: -15 }], draft: true },
        { kind: "conditional", to: "self", text: "Attacking targets affected by Electrocute will trigger a Thunderstorm that deals 600% Lightning DMG (6s cooldown on the same target).", buffs: [], draft: true }
      ]
    },
    "Heraclitus": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 5% and Fire DMG and Plasma Beam DMG increase by 5%.", buffs: [{ stat: "ATK", value: 5 }, { stat: "Fire DMG", value: 5 }, { stat: "Plasma Beam DMG", value: 5 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Increase Aura Value accumulation efficiency by 100% and double the multipliers of Signature - Crowd Slash and Signature - Eclipse Daybreak.", buffs: [], draft: true }
      ]
    },
    "Herschell": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 5% and Lightning DMG and Ignition DMG increase by 5%.", buffs: [{ stat: "ATK", value: 5 }, { stat: "Lightning DMG", value: 5 }, { stat: "Ignition DMG", value: 5 }], draft: true }
      ],
      4: [
        { kind: "conditional", to: "self", text: "Thunderfire Domain and Blazing Astral Domain inflict Resistance Reduction while dealing damage for 8s.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "QTE continuous damage also applies Resistance Reduction for 2s.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Base DMG of Cosmic Starstrike and Starshard Slash is doubled, and casting them grants two Signal Orbs, prioritizing 3-Ping Orb combinations.", buffs: [], draft: true }
      ]
    },
    "Hervor": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true },
        { kind: "passive", to: "self", text: "Fire DMG and Darkflow DMG increase by 5%.", buffs: [{ stat: "Fire DMG", value: 5 }, { stat: "Darkflow DMG", value: 5 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "Gains 3 bonus Blue Orbs after casting Scorched in Void.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Doubles the bonus Absolute Pyre duration granted by pinging a set of Red Orbs.", buffs: [], draft: true }
      ]
    },
    "Isabel": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 5% and Ice DMG increases by 7%.", buffs: [{ stat: "ATK", value: 5 }, { stat: "Ice DMG", value: 7 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Frost-Treated Blade: Quench deals 15% more Base DMG.", buffs: [], draft: true }
      ]
    },
    "Jack": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 5% and Fire DMG increases by 7%.", buffs: [{ stat: "ATK", value: 5 }, { stat: "Fire DMG", value: 7 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Basic Attack combo has 10% more Extra DMG Bonus and returns 10 bonus Deception Points.", buffs: [{ stat: "Extra DMG Bonus", value: 10 }], draft: true }
      ]
    },
    "Jeanne": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true },
        { kind: "passive", to: "self", text: "Dark DMG and Raydiance DMG increase by 5%.", buffs: [{ stat: "Dark DMG", value: 5 }, { stat: "Raydiance DMG", value: 5 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Severed Sea DMG is doubled.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "When casting Corrosive Chain, gains 10 Prayer stacks per Commandment point consumed.", buffs: [], draft: true },
        { kind: "conditional", to: "self", text: "Consuming 9 Commandment points grants an additional 45 Prayer stacks and triggers Matrix if it is not on cooldown.", buffs: [], draft: true }
      ]
    },
    "Ji Bo'an": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 5% and Ice DMG increases by 5%.", buffs: [{ stat: "ATK", value: 5 }, { stat: "Ice DMG", value: 5 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "The Base DMG multiplier of Will Bearer, Snow Drifter, and Mountain Caller increases by 100%.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Sovereign's Presence's DMG multiplier is doubled.", buffs: [], draft: true }
      ]
    },
    "Joanna": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true },
        { kind: "passive", to: "self", text: "Ice DMG and Raydiance DMG increase by 5%.", buffs: [{ stat: "Ice DMG", value: 5 }, { stat: "Raydiance DMG", value: 5 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Digital Space: Flash Retention DMG increases by 125%.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Digital Space: Barrier Rift DMG doubles.", buffs: [], draft: true }
      ]
    },
    "Keats": {
      2: [
        { kind: "passive", to: "self", text: "Physical DMG and Ignition DMG increase by 5%.", buffs: [{ stat: "Physical DMG", value: 5 }, { stat: "Ignition DMG", value: 5 }], draft: true },
        { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 5%.", buffs: [{ stat: "Extra DMG Bonus", value: 5 }], draft: true },
        { kind: "active", to: "team", text: "When Veronica restores HP to allies, allies gain the Deep Penetration effect that increases CRIT DMG by 20%, as well as 75% CRIT Rate, lasting 8s. Duration resets every time it is triggered.", buffs: [{ stat: "CRIT DMG", value: 20 }, { stat: "CRIT Rate", value: 75 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Clearing Red Orbs with Heavy Edge grants Signature Energy.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Each Red Orb cleared grants 5 Purge Value.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "When 9 or more Red Orbs are cleared in a single instance, each Red Orb beyond the 9th grants an additional 5 Purge Value.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Base DMG of Raging Thornfire and Severing Domain increases by 50%.", buffs: [], draft: true },
        { kind: "conditional", to: "self", text: "During Execution, each Purge Value consumed increases Ruinous Ember's Base DMG by 0.5%, up to a maximum of 50%.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "This enhancement resets when exiting the battlefield or casting Ruinous Ember.", buffs: [], draft: true }
      ]
    },
    "Klenova": {
      2: [
        { kind: "passive", to: "self", text: "Ice DMG increases by 5% and Glaciation DMG increases by 10%.", buffs: [{ stat: "Ice DMG", value: 5 }, { stat: "Glaciation DMG", value: 10 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "When there are Ice Spikes, ATK increases by 5% and Glaciation DMG increases by 10%.", buffs: [{ stat: "ATK", value: 5 }, { stat: "Glaciation DMG", value: 10 }], draft: true }
      ]
    },
    "Koya": {
      2: [
        { kind: "passive", to: "self", text: "Extra DMG increases by 10%.", buffs: [{ stat: "Extra DMG Bonus", value: 10 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "Gains 20% energy when switched in.", buffs: [], draft: true },
        { kind: "conditional", to: "self", text: "Signal Orb Skill DMG increases by 10% while a shield exists.", buffs: [], draft: true }
      ]
    },
    "Leeuwenhoek": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 3% and Physical DMG increases by 7%", buffs: [{ stat: "ATK", value: 3 }, { stat: "Physical DMG", value: 7 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "The effect of Piercing Blow launched by Rosetta: Rigor increases by 20%.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Attacks at targets hit by Piercing Blow will deal 5% more damage.", buffs: [], draft: true }
      ]
    },
    "Liliana": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 5% and Extra DMG increases by 5%.", buffs: [{ stat: "ATK", value: 5 }, { stat: "Extra DMG Bonus", value: 5 }], draft: true }
      ],
      4: [
        { kind: "conditional", to: "self", text: "Extra DMG increases by 10% in Matrix.", buffs: [{ stat: "Extra DMG Bonus", value: 10 }], draft: true }
      ]
    },
    "Liston": {
      2: [
        { kind: "passive", to: "self", text: "Ice DMG increases by 10%.", buffs: [{ stat: "Ice DMG", value: 10 }], draft: true },
        { kind: "active", to: "self", text: "Casting [QTE - Point Blank] triggers [Frozen Zone] for 8s. Duration resets every time it is triggered.", buffs: [], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "When [QTE - Frozen Zone]/[Signature - Frozen Zone] deals DMG, triggers Frost Corrosion and reduces the target's Ice Resistance for 2s/8s. Duration resets every time it is triggered.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "In Repeater Mode, each shot adds an extra stack of Maim, with a stacking limit of 24.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "When casting Destructive Wave, the Base DMG increase effect of each Correction Projectile increases to 10%.", buffs: [], draft: true }
      ]
    },
    "Lucrezia": {
      2: [
        { kind: "passive", to: "self", text: "Lightning DMG increases by 10%.", buffs: [{ stat: "Lightning DMG", value: 10 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "Upon triggering Chord, gain bonus 15 energy and 10% Extra DMG Bonus for 5s.", buffs: [{ stat: "Extra DMG Bonus", value: 10 }], draft: true }
      ]
    },
    "Marco": {
      2: [
        { kind: "passive", to: "self", text: "Deals 7% more Physical DMG and 5% more Basic Attack DMG.", buffs: [{ stat: "Physical DMG", value: 7 }], draft: true }
      ],
      4: [
        { kind: "conditional", to: "self", text: "When Pulao: Dragontoll catches Dragon Axe while being hit, removes her own Hit status and throws it again.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Meanwhile, removes the red penalty on the Dodge Gauge and restores 250 Dodge Gauge value.", buffs: [], draft: true }
      ]
    },
    "Mousme": {
      2: [
        { kind: "passive", to: "self", text: "Ice DMG increases by 10%.", buffs: [{ stat: "Ice DMG", value: 10 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Doubles the DMG dealt by Red Dwarf's Gaze, Brown Dwarf's Monologue, Blue Dwarf's Tears, and Ribbon Circuit.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Light-Catching Energy gained from Dust Convergence and Astral Oath is doubled.", buffs: [], draft: true }
      ]
    },
    "Natasha": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true },
        { kind: "passive", to: "self", text: "Lightning DMG and Darkflow DMG increase by 5%.", buffs: [{ stat: "Lightning DMG", value: 5 }, { stat: "Darkflow DMG", value: 5 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Enhanced Base DMG effect of Delicate Heart doubles.", buffs: [], draft: true }
      ]
    },
    "Nimue": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true },
        { kind: "passive", to: "self", text: "Dark DMG and Ultima Slash DMG increase by 5%.", buffs: [{ stat: "Dark DMG", value: 5 }, { stat: "Ultima Slash DMG", value: 5 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "In Nessos Mimic, Signature Energy gained is doubled; the Signature Base DMG boost from consuming Overridden Blessing is doubled (up to 90% increase).", buffs: [], draft: true }
      ]
    },
    "Patton": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 3% and Physical DMG increases by 7%.", buffs: [{ stat: "ATK", value: 3 }, { stat: "Physical DMG", value: 7 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 10%.", buffs: [{ stat: "Extra DMG Bonus", value: 10 }], draft: true },
        { kind: "active", to: "enemy", text: "Attacking a target will inflict them with Impale, reducing their Physical Resistance by 7% for 8s (10s cooldown on the same target).", buffs: [{ stat: "Physical Resistance", value: -7 }], draft: true },
        { kind: "conditional", to: "self", text: "Attacking targets affected by Impale will trigger an Explosion that deals 600% Physical DMG (6s cooldown on the same target).", buffs: [], draft: true }
      ]
    },
    "Pavlichenko": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true },
        { kind: "passive", to: "self", text: "Ice DMG and Ignition DMG increase by 5%.", buffs: [{ stat: "Ice DMG", value: 5 }, { stat: "Ignition DMG", value: 5 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Multiplier of Signature - Silenced Abysslight doubles.", buffs: [], draft: true }
      ]
    },
    "Pesanteur": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true },
        { kind: "passive", to: "self", text: "Dark DMG and Ultima Slash DMG increase by 5%.", buffs: [{ stat: "Dark DMG", value: 5 }, { stat: "Ultima Slash DMG", value: 5 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Abyssal Tactics and Abyssal Tactics: Combo deal 50% more Extra DMG.", buffs: [{ stat: "Extra DMG Bonus", value: 50 }], draft: true },
        { kind: "passive", to: "self", text: "The Base DMG bonus granted by each stack of Abyssal Beacon increases to 35%.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Each time Anabasis enters the battlefield, casting Kindler's Light for the first time restores 2 Kindler's Orbs.", buffs: [], draft: true }
      ]
    },
    "Philip II": {
      2: [
        { kind: "active", to: "self", text: "Increase Heal by 10%.", buffs: [], draft: true },
        { kind: "active", to: "team", text: "Healing allies increases their Physical DMG and DEF by 10% for 5s (CD: 8s).", buffs: [{ stat: "Physical DMG", value: 10 }, { stat: "DEF", value: 10 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "A healing drone will be charged when healing is performed.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "When fully charged, the next time you performing healing will consume all charged energy to summon the healing drone.", buffs: [], draft: true },
        { kind: "active", to: "team", text: "It will follow an ally with the lowest HP percentage, healing allies in a 5m radius for 2% maximum HP per second and increasing their Physical DMG by 15% for 5s. 12s cooldown.", buffs: [{ stat: "Physical DMG", value: 15 }], draft: true }
      ]
    },
    "Poincare": {
      2: [
        { kind: "passive", to: "self", text: "Dark DMG increases by 5% and Darkflow DMG increases by 10%.", buffs: [{ stat: "Dark DMG", value: 5 }, { stat: "Darkflow DMG", value: 10 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "When casting a Signature Move, ATK increases by 5% and Darkflow DMG increases by 10% for 10s. Duration resets every time it is triggered.", buffs: [{ stat: "ATK", value: 5 }, { stat: "Darkflow DMG", value: 10 }], draft: true }
      ]
    },
    "Santiago": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true },
        { kind: "passive", to: "self", text: "Physical DMG and Darkflow DMG increase by 5%.", buffs: [{ stat: "Physical DMG", value: 5 }, { stat: "Darkflow DMG", value: 5 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "The Piercing Strike effect applied by Karenina: Effulgence is increased by 20%.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Base DMG of Boundless Deluge is increased by 100%.", buffs: [], draft: true }
      ]
    },
    "Seraphine": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 5% and Dark DMG increases by 5%.", buffs: [{ stat: "ATK", value: 5 }, { stat: "Dark DMG", value: 5 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "A random Reprise deals 100% more damage.", buffs: [], draft: true },
        { kind: "active", to: "team", text: "Allies healed by Selena: Capriccio gain a Dark Radiation effect of dealing 10% more Dark DMG for 8s.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true },
        { kind: "active", to: "self", text: "The duration will be reset every time the effect is triggered.", buffs: [], draft: true }
      ]
    },
    "Shakespeare": {
      2: [
        { kind: "passive", to: "self", text: "All ATK increases by 3% and Fire DMG increases by 7%.", buffs: [{ stat: "ATK", value: 3 }, { stat: "Fire DMG", value: 7 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 10%.", buffs: [{ stat: "Extra DMG Bonus", value: 10 }], draft: true },
        { kind: "active", to: "enemy", text: "Attacking a target will inflict them with Burn, reducing their Fire Resistance by 15% for 8s (10s cooldown on the same target).", buffs: [{ stat: "Fire Resistance", value: -15 }], draft: true },
        { kind: "conditional", to: "self", text: "Attacking targets affected by Burn will trigger an Explosion that deals 600% Fire DMG (6s cooldown on the same target).", buffs: [], draft: true }
      ]
    },
    "Shelley": {
      2: [
        { kind: "passive", to: "self", text: "Lightning DMG increases by 10%.", buffs: [{ stat: "Lightning DMG", value: 10 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "Gains Super Armor when casting a 3-Ping and Combo Strike.", buffs: [], draft: true },
        { kind: "conditional", to: "self", text: "Whenever taking DMG during a 3-Ping, Gear-Break Combo, or Assault-Rising Combo, loses Dodge Gauge instead of HP until the DMG taken exceeds the available Dodge Gauge.", buffs: [], draft: true }
      ]
    },
    "Signa": {
      2: [
        { kind: "passive", to: "self", text: "Physical DMG increases by 5% and Extra DMG Bonus increases by 5%.", buffs: [{ stat: "Physical DMG", value: 5 }, { stat: "Extra DMG Bonus", value: 5 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "The Base DMG of Imprisoning Co-Strike and Soulbreaking Co-Strike increases by 100%.", buffs: [], draft: true },
        { kind: "active", to: "team", text: "Allies healed by Echo gain an extra 20% CRIT DMG and 75% CRIT Rate for 8s. Triggering this effect again will renew its duration.", buffs: [{ stat: "CRIT DMG", value: 20 }, { stat: "CRIT Rate", value: 75 }], draft: true }
      ]
    },
    "Sothoth": {
      2: [
        { kind: "passive", to: "self", text: "Nihil DMG increases by 10%.", buffs: [{ stat: "Nihil DMG", value: 10 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "Casting Phantom Annihilation grants 18/36/36/36/54 Collapse Points based on the hit count.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Casting Ethereal Mirage grants 150 Phantom Points immediately.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Casting Dimensional Collapse increases the Base DMG of the next Signature - Silent Punishment by 100%.", buffs: [], draft: true },
        { kind: "conditional", to: "enemy", text: "When hitting enemies with Hyperspace Realm as a Tank/Breaker, reduces enemy Elemental Resistance based on Observation Notes.", buffs: [], draft: true },
        { kind: "conditional", to: "team", text: "When Hyperspace Realm is active, as an Amplifier/Overlinker, heals allies for 8% of ATK per second and increases their Elemental DMG based on Observation Notes.", buffs: [], draft: true }
      ]
    },
    "Tifa": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 5% and Lightning DMG increases by 5%", buffs: [{ stat: "ATK", value: 5 }, { stat: "Lightning DMG", value: 5 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "DMG from Spear Lunge increases by 50%.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Victorious War Flag causes Turbulence Interference on the target for 2s.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Refreshes every time it is triggered.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Basic DMG from Lightning Fall increases by 100%.", buffs: [], draft: true }
      ]
    },
    "Turing": {
      2: [
        { kind: "passive", to: "self", text: "Fire DMG increases by 10%.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Hypermatrix Strike and Signature - Collapsing Realm's Base DMG increases by 100%.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Casting Hypermatrix Strike in Hypermatrix increases the duration of Hypermatrix by 1s.", buffs: [], draft: true }
      ]
    },
    "Unimate": {
      2: [
        { kind: "passive", to: "self", text: "Increases Fire DMG by 10%.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "Oops!", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Missed it!/\"Perfect!\"/Burning Blow deals 100% more Base DMG.", buffs: [], draft: true },
        { kind: "active", to: "enemy", text: "Nanami: Starfarer's QTE Skill will inflict Scorching Invasion that reduces the target's Fire Resistance by 15% upon hitting it for 8s.", buffs: [{ stat: "Fire Resistance", value: -15 }], draft: true }
      ]
    },
    "Wilde": {
      2: [
        { kind: "passive", to: "self", text: "Lightning DMG increases by 5% and Plasma Beam DMG increases by 10%.", buffs: [{ stat: "Lightning DMG", value: 5 }, { stat: "Plasma Beam DMG", value: 10 }], draft: true }
      ],
      4: [
        { kind: "conditional", to: "self", text: "ATK +5% and Plasma Beam DMG +10% during Electric Storm Flash.", buffs: [{ stat: "ATK", value: 5 }, { stat: "Plasma Beam DMG", value: 10 }], draft: true }
      ]
    },
    "Wu'an": {
      2: [
        { kind: "passive", to: "self", text: "Basic Attack's Extra DMG Bonus increases by 5%, Physical DMG increases by 7%.", buffs: [{ stat: "Physical DMG", value: 7 }], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "The Super Armor of Sweeping Tempest lasts 2s longer.", buffs: [], draft: true },
        { kind: "conditional", to: "self", text: "Physical DMG increases by 15% while Super Armor is active.", buffs: [{ stat: "Physical DMG", value: 15 }], draft: true }
      ]
    },
    "Carrielynn": {
      2: [
        { kind: "passive", to: "self", text: "Basic Attack's Extra DMG Bonus increases by 10%.", buffs: [], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "Basic Attack's Extra DMG Bonus increases by 15% when not attacked. This effect enters a 12s cooldown upon being attacked.", buffs: [], draft: true }
      ]
    },
    "Aife": {
      2: [
        { kind: "active", to: "self", text: "For each orb pinged, Extra DMG Bonus increases by 2% for 3s. Can be stacked up to 5 times. Duration resets every time it is triggered.", buffs: [{ stat: "Extra DMG Bonus", value: 2, max: 5 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "Enters Matrix upon a 3-Ping. 60s cooldown.", buffs: [], draft: true }
      ]
    },
    "Mozart": {
      2: [
        { kind: "conditional", to: "self", text: "Extra DMG Bonus increases by 15% when in Matrix.", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "Deals 200% damage to all enemies on screen when you enter Matrix.", buffs: [], draft: true }
      ]
    },
    "Ike": {
      2: [
        { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 2% and Elemental DMG increases by 4%.", buffs: [{ stat: "Extra DMG Bonus", value: 2 }, { stat: "All Elemental DMG", value: 4 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "When dealing Elemental DMG, you have a 15% chance to inflict Burn, Electrocute, Frost, and Corruption depending on the element. Lasts 5 seconds and has 8 second cooldown on the same unit.", buffs: [], draft: true }
      ]
    },
    "Voltaire": {
      2: [
        { kind: "active", to: "self", text: "Attacks reduce the target's DEF by 10% for 5s. 12s cooldown.", buffs: [{ stat: "DEF", value: -10 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "When taking damage, reduces the attacker's Physical DEF by 15% for 7s. Can be stacked up to 2 times. Duration resets every time it is triggered.", buffs: [{ stat: "DEF", value: -15, max: 2 }], draft: true }
      ]
    },
    "Samantha": {
      2: [
        { kind: "active", to: "self", text: "Healing effect increases by 5%.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Next healing effect increases the target's Elemental DMG by 8% for 4s. 5s cooldown.", buffs: [], draft: true }
      ],
      4: [
        { kind: "active", to: "team", text: "The next healing effect adds an elemental aura that increases the Elemental DMG and Elemental Resistance of the allies in the area by 8% and 5% respectively. 10s cooldown.", buffs: [], draft: true }
      ]
    },
    "Richelieu": {
      2: [
        { kind: "active", to: "self", text: "Healing effect increases by 5%.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Next healing effect increases the target's Physical DMG by 8% for 4s. 5s cooldown.", buffs: [], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "Gains a random Signal Orb for every 8 orbs pinged. 5s cooldown.", buffs: [], draft: true }
      ]
    },
    "Lucia - Summer Daze": {
      2: [
        { kind: "passive", to: "self", text: "Basic Attack DMG increases by 10%.", buffs: [], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "After any 3-Ping, randomly gain one of the below effects for 3s. 4s cooldown.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Wild Rocker: All DMG increases by 7%.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Soothing Chord: Receives a shield equal to 15% of your Defense.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "The shield refreshes when this effect is triggered again.", buffs: [], draft: true }
      ]
    },
    "Lee - Celebration under the Moon": {
      2: [
        { kind: "conditional", to: "self", text: "Total resistance increases by 10% during dodge for 3s.", buffs: [], draft: true }
      ],
      4: [
        { kind: "passive", to: "self", text: "The own max.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "HP restores 10% when entering Matrix, and is triggered every 30s.", buffs: [], draft: true }
      ]
    },
    "Liv - United": {
      2: [
        { kind: "passive", to: "self", text: "Movement speed increases by 10%.", buffs: [], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "After 3-Ping, heals for 10% more and gains a 10% shield for 5 seconds.", buffs: [], draft: true }
      ]
    },
    "Chrome - Banquet": {
      2: [
        { kind: "passive", to: "self", text: "DEF increases by 10%.", buffs: [{ stat: "DEF", value: 10 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "After a 3-Ping, gain a shield of 15% max HP for 8s.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Can be triggered once per 8s.", buffs: [], draft: true }
      ]
    },
    "Luna - Fullmoon Laurel": {
      2: [
        { kind: "active", to: "self", text: "Every 20s, receives a healing effect equal to 10% of max HP.", buffs: [], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "Every 30s, when taking DMG, gains a shield equal to 25% of max HP, lasting for 5s.", buffs: [], draft: true }
      ]
    },
    "Bianca - Tipsy Night": {
      2: [
        { kind: "passive", to: "self", text: "Movement speed increases by 10%.", buffs: [], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "After a 3-Ping, DEF increases by 10% for 5s.", buffs: [{ stat: "DEF", value: 10 }], draft: true }
      ]
    },
    "Cerberus - Rave Party": {
      2: [
        { kind: "passive", to: "self", text: "DEF increases by 10%.", buffs: [{ stat: "DEF", value: 10 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "After a 3-Ping, recover HP equal to 50% of ATK of self.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Can be triggered once every 5s.", buffs: [], draft: true }
      ]
    },
    "Liv - Reindeer": {
      2: [
        { kind: "active", to: "self", text: "Signal Orb skills' Extra DMG Bonus and healing affect increases by 5%.", buffs: [], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "Attacks have a 20% chance to drop Christmas gifts next to the enemy.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Picking up a gift restores 5 Energy and increases Extra DMG Bonus by 5%. 10s cooldown.", buffs: [{ stat: "Extra DMG Bonus", value: 5 }], draft: true }
      ]
    },
    "Vera - Scarlet Summers": {
      2: [
        { kind: "active", to: "self", text: "Upon a 3-Ping, gains 5% ATK for 5s. Cooldown: 10s.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
      ],
      4: [
        { kind: "conditional", to: "self", text: "While in Matrix, restores HP equal to 200% of the current ATK next time when dealing DMG. Cooldown: 25s.", buffs: [], draft: true }
      ]
    },
    "New Year Fireworks": {
      2: [
        { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "For every 3 Red Orbs pinged, summons 4 red packets that deal 10% Fire DMG when they touch the enemy. Lasts 10s. Cooldown: 30s.", buffs: [], draft: true }
      ]
    },
    "Lantern Festival - Reunion": {
      2: [
        { kind: "active", to: "team", text: "After performing a 3-Ping or QTE skill, releases a lantern to follow the character on field, increasing the ATK and Movement Speed of nearby allies by 7% for 15s. Cooldown: 30s.", buffs: [], draft: true }
      ]
    },
    "Liv - Ceremony": {
      2: [
        { kind: "active", to: "self", text: "Gains a healing effect equal to 15% of own max HP every 20s.", buffs: [], draft: true }
      ],
      4: [
        { kind: "active", to: "self", text: "When taking DMG, gains a shield equal to 20% of own max HP for 5s. Cooldown: 30s.", buffs: [], draft: true }
      ]
    },
    "Kuriko - Eternal": {
      2: [
        { kind: "active", to: "self", text: "When attacking, has a 20% chance to call an artillery strike, each shell dealing 40% Physical DMG to the target. Cooldown: 15s.", buffs: [], draft: true }
      ]
    },
    "Boudica": {
      2: [
        { kind: "passive", to: "self", text: "Basic Attack's Extra DMG Bonus increases by 7%.", buffs: [], draft: true }
      ],
      4: [
        { kind: "conditional", to: "self", text: "All DMG dealt and Movement Speed are increased by 5% and 10% when in Matrix.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Extra DMG Bonus increases by 3% upon dealing DMG.", buffs: [{ stat: "Extra DMG Bonus", value: 3 }], draft: true },
        { kind: "passive", to: "self", text: "It can only be triggered once per 2s. Stacks up to 5 times until taking DMG.", buffs: [], draft: true }
      ]
    }
  },
  weapon: {
    "Unforsaken Beacon": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "active", to: "self", text: "Consuming Echo Points doubles the Base DMG bonus for Burst Mode, Suppression Mode, Lightpierce Form, and Pressure Form.", buffs: [], draft: true }
    ],
    "Astraea": [
      { kind: "passive", to: "self", text: "Increases ATK by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "passive", to: "self", text: "Base DMG of Signature - Celestial Edge increases by 15%.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Each time Splendor Points are full, one random Signal Orb and one Cipher Orb of the same color will be generated.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "Ultralimit Torque now increases Physical DMG by 20%.", buffs: [{ stat: "Physical DMG", value: 20 }], draft: true }
    ],
    "Faded Color": [
      { kind: "active", to: "self", text: "QTEs and 3-Pings grant 10% Extra DMG Bonus for 4s; further triggers refresh the duration.", buffs: [{ stat: "Extra DMG Bonus", value: 10 }], draft: true }
    ],
    "Aurora": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "passive", to: "self", text: "Gains 1 Signal Orb for every 3 Commandment consumed, up to 12 per entry.", buffs: [], draft: true }
    ],
    "Everburning Ray": [
      { kind: "passive", to: "self", text: "Grants +10% Fire DMG.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true }
    ],
    "Judgment of Atropos": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "active", to: "self", text: "Casting Butterfly Effect or Absolute Annihilation additionally grants 12 Signature Energy.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "DMG dealt by Arrival of Fate and I Among All Things increases by 30%.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "Casting I Among All Things for the first time in each entry grants 3 Signal Orbs of the same color.", buffs: [], draft: true }
    ],
    "Apollo": [
      { kind: "active", to: "self", text: "Ice DMG increases by 15%, QTE and any 3-Ping skill can trigger Frost Corrosion.", buffs: [{ stat: "Ice DMG", value: 15 }], draft: true }
    ],
    "Devil Sword Dante": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "active", to: "self", text: "After casting SDT - Sin Inferno or SDT - Final Judgement, gains a Signal Orb and converts the remaining SDT into DT.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "For every 30 SDT converted, additionally gains a Signal Orb.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "When more than 60 SDT is converted, gains 6 Devil Arm Energy.", buffs: [], draft: true }
    ],
    "Spinebreaker": [
      { kind: "passive", to: "self", text: "Grants +10% Physical DMG.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true }
    ],
    "Dream Roamer": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "passive", to: "self", text: "The effect of Piercing Blow launched by Hanying: Solacetune increases by 20%.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Casting Jade Bloom continuously will stack damage up to 3 times instead.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "Triggering Ethereal Symphony grants additional 50 Sharp Reserve.", buffs: [], draft: true }
    ],
    "Perpetuity": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "conditional", to: "self", text: "During the action of pinging any orb, Hanying: Zitherwoe is able to immediately cast another ping for once only.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "The Base DMG Increase effect of each stack of Emerald Flow increases to 40%.", buffs: [], draft: true }
    ],
    "Hear the Bell": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "active", to: "self", text: "The first two casts of Scrutiny and Manifest upon each switch-in grant 3 orbs.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "Extra DMG of Metaphor Surge increases by 50%, and Extra DMG of Scrutiny, Cathexis, and Regression increases by 100%.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "Each stack of Metaphor increases the Base DMG boost effect of Illusory Vision to 30%.", buffs: [], draft: true }
    ],
    "Alpha-Omega": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "passive", to: "self", text: "Signature - Prime Entity immediately grants 3 Signal Orbs.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Entering the field grants up to 6 Signal Orbs each time.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "Observation notes increases Elemental Resistance Reduction/DMG Bonus by an additional 10%.", buffs: [{ stat: "All Resistance", value: 10 }], draft: true }
    ],
    "Solar Flare": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "passive", to: "self", text: "Base DMG of Signature - Molten Heart doubles.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Casting Signature - Molten Heart grants 3 Signal Orbs. This effect can trigger at most twice each time Aeternion enters the battlefield.", buffs: [], draft: true }
    ],
    "Star of Niflheim": [
      { kind: "passive", to: "self", text: "ATK increases by 10%, and the Piercing Strike effect applied by Karenina: Effulgence is increased by 20%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "active", to: "self", text: "After entering the battlefield, the first Surge Breach that consumes 300 or more Tidal Force grants 6 Signal Orbs.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "The effect of consuming Tidal Force to boost Surge Breach's Base DMG is doubled.", buffs: [], draft: true }
    ],
    "Hour & Minute": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "passive", to: "self", text: "Phantom and Signature - Angel of Time: Zafkiel deal 50% more DMG.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "When Bullet Brand is active, Aleph, Dalet, and Het deal 50% more DMG.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Gains 1 stack of Imprint upon first deployment.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "After casting Phantom, gains 2 Signal Orbs, up to 4 per deployment.", buffs: [], draft: true }
    ],
    "Key of Tempus Gate - Stokes": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "conditional", to: "self", text: "Casting Realm Travel will trigger Matrix if it is not on cooldown.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "The first Hypermatrix Strike launched upon entering battle will generate 1 extra Sight Point.", buffs: [], draft: true }
    ],
    "Gloomlight": [
      { kind: "active", to: "self", text: "Pinging all three Signal Orb colors within 5s grants 15% Extra DMG Bonus for 5s; repeat triggers refresh the duration.", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], draft: true }
    ],
    "Edges of the Twisted Ribbon": [
      { kind: "passive", to: "self", text: "ATK increases by 10%, and the damage dealt by Ring Theorem is doubled.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "conditional", to: "self", text: "While holding a Photonic Mark, the damage dealt by Signature - Stardust of the Luminous Waltz is doubled.", buffs: [], draft: true }
    ],
    "Sorrow of Fata Morgana": [
      { kind: "passive", to: "self", text: "Gains 10% ATK.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "active", to: "self", text: "When casting Dreamfall Showdown at Card Rank B, gains 12 Signature Energy.", buffs: [], draft: true }
    ],
    "Ripples of the Aloft Sea": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "passive", to: "self", text: "Thousand Rays and Dawn Dream deal 50% more damage.", buffs: [], draft: true },
      { kind: "conditional", to: "self", text: "When casting Signature - Mirrored Renewal, gains 2 Signal Orbs; if having 12 stacks of Delicate Heart when casting, gains 1 additional Signal Orb.", buffs: [], draft: true }
    ],
    "Lightless Dusk": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "active", to: "self", text: "Gain 360 Blade Intent upon deployment.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Gains Blade Mark upon deployment or after casting Relinquish.", buffs: [], draft: true },
      { kind: "conditional", to: "self", text: "Gains a set of Signal Orbs when casting fully charged Sonance or Outro while Blade Mark is active. (Can obtain up to 6 Signal Orbs this way per deployment.) In each battle, the finishing hit of the first Myriad Calamity cast deals 100% more Base DMG.", buffs: [], draft: true }
    ],
    "Flamewing of Dawn": [
      { kind: "passive", to: "self", text: "ATK +10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "active", to: "self", text: "Recover 3 Signal Orbs after casting Signature - Crowd Slash.", buffs: [], draft: true },
      { kind: "conditional", to: "self", text: "Entering Fire Thunder Form will trigger Matrix if it is not on cooldown.", buffs: [], draft: true }
    ],
    "Reconstruction of Law": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "active", to: "self", text: "After a 3-Ping or casting Shattering Moon with maximum Crescent Points, the next ping is regarded as a 3-Ping.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "Gains Crescent Points 50% faster.", buffs: [], draft: true }
    ],
    "Starlight Glare": [
      { kind: "passive", to: "self", text: "Increases ATK by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "passive", to: "self", text: "Overload doubles Base DMG effect of Meteoric Doom.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "Base DMG of Blazing Rift doubles.", buffs: [], draft: true }
    ],
    "Obituary for Yesterday": [
      { kind: "passive", to: "self", text: "ATK increases by 10%. Flock effect doubled.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "passive", to: "self", text: "Hanging Phantom Extra DMG increases by 100%.", buffs: [], draft: true }
    ],
    "Managarm": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "active", to: "self", text: "Restores 1 set of random 3-Ping Orbs each time No. 21: Feral enters the battle.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "The Lightning DMG Bonus from Lightning Surge increases to 20%.", buffs: [{ stat: "Lightning DMG", value: 20 }], draft: true }
    ],
    "Akasha Keyblade": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "conditional", to: "self", text: "Upon activating Into the Fray, triggers Matrix if it is not in cooldown and grants a bonus Inscription.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "When casting Mountain Caller, each attack grants 3 extra Signature Energy.", buffs: [], draft: true }
    ],
    "Mirage Halberd: Amalga": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "passive", to: "self", text: "Base DMG of Twin Rotation increases by 100%.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "Sin Engraving's DMG boost increases by 50%.", buffs: [], draft: true }
    ],
    "Orpheus' Lullaby": [
      { kind: "passive", to: "self", text: "Increases ATK by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "conditional", to: "self", text: "If Echoing Melody's Base DMG has been enhanced at the cost of Musical Notes, the next Rhythmic Piercing cast will enjoy the same amount of Base DMG Bonus.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Casting Signature - Rainy Prelude will grant 3 Signal Orbs.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Selena: Pianissimo gains up to 6 Signal Orbs every time upon entering the battlefield.", buffs: [], draft: true }
    ],
    "Neon Wayfarer": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "conditional", to: "self", text: "While in Data Domain, Extra DMG Bonus increases by 35%.", buffs: [{ stat: "Extra DMG Bonus", value: 35 }], draft: true },
      { kind: "conditional", to: "self", text: "When Teddy: Spectre casts Signature - Data Domain: Barrier Rift without carrying an Exposure Mark, she gains 1/2/3 background Signature charges based on the number of Neon Orb colors recorded.", buffs: [], draft: true },
      { kind: "active", to: "team", text: "Each time allies cast their Signature Move, she gains 75 Signature Energy, up to three times.", buffs: [], draft: true },
      { kind: "conditional", to: "self", text: "When switched in, if there is sufficient Signature Energy, she automatically casts Data Domain: New Dimension Expansion.", buffs: [], draft: true },
      { kind: "conditional", to: "self", text: "If Teddy: Spectre enters battle carrying an Exposure Mark, Extra DMG Bonus of Pulse Noise Penetration increases by 100%.", buffs: [], draft: true }
    ],
    "Deathless Flame": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "passive", to: "self", text: "Base DMG of Scorched in Void doubles.", buffs: [], draft: true }
    ],
    "Yamato": [
      { kind: "passive", to: "self", text: "Deals 30% more CRIT DMG.", buffs: [{ stat: "CRIT DMG", value: 30 }], draft: true },
      { kind: "conditional", to: "self", text: "Triggers Matrix if it is not on cooldown when casting Sin Devil Trigger.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "Doubles the JCE Points acquisition efficiency.", buffs: [], draft: true }
    ],
    "Empyrean Wrath": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "passive", to: "self", text: "Heavy Edge and Piercing Judgement grant double Rekindle stacks.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "The first Heavy Edge cast upon entering the field grants additional 25 Purge Value.", buffs: [], draft: true }
    ],
    "Renewed Dawn": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "passive", to: "self", text: "Doubles the Base DMG of Flurry Blitz, Frosty Barrage, and Snow Storm.", buffs: [], draft: true }
    ],
    "Dark Falcon": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "active", to: "self", text: "Upon entering the Assault Mode, gains 3 Red Orbs, up to 6 orbs each time when entering the battlefield.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Can quickly cast Scorching Torrent after pinging Red Orbs.", buffs: [], draft: true }
    ],
    "Abyss Forgefire": [
      { kind: "passive", to: "self", text: "Grants +10% Dark DMG.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true }
    ],
    "Animus": [
      { kind: "active", to: "self", text: "When No. 21: XXI uses a Shadow Prism attack or interrupts an enemy, the Co-Bot releases a Force Wave for 50% AoE Dark DMG (1s cooldown).", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "Twilight Matrix and Resonance Pulse gain 10% Extra DMG Bonus.", buffs: [{ stat: "Extra DMG Bonus", value: 10 }], draft: true }
    ],
    "Base Fog": [
      { kind: "passive", to: "self", text: "Grants +10% Lightning DMG.", buffs: [{ stat: "Lightning DMG", value: 10 }], draft: true }
    ],
    "Bipolar Star Rift": [
      { kind: "active", to: "self", text: "After making a Prayer, gain 15% Extra DMG Bonus for 10s.", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], draft: true }
    ],
    "Blooming Rose": [
      { kind: "passive", to: "self", text: "Using a valid combo twice within 6s grants +10% All DMG for 5s; triggering it again refreshes the duration.", buffs: [], draft: true }
    ],
    "BX-02M Fellfrost": [
      { kind: "passive", to: "self", text: "Grants +10% Ice DMG.", buffs: [{ stat: "Ice DMG", value: 10 }], draft: true }
    ],
    "Celestial Reflection": [
      { kind: "passive", to: "self", text: "Grants +10% Nihil DMG.", buffs: [{ stat: "Nihil DMG", value: 10 }], draft: true }
    ],
    "Clock Hands": [
      { kind: "passive", to: "self", text: "Grants +10% Dark DMG.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true }
    ],
    "Comet's Edge": [
      { kind: "passive", to: "self", text: "Grants +10% Ice DMG.", buffs: [{ stat: "Ice DMG", value: 10 }], draft: true }
    ],
    "Crowned Laurel": [
      { kind: "passive", to: "self", text: "Grants +10% Physical DMG.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true }
    ],
    "Cruel Oath": [
      { kind: "passive", to: "self", text: "Overclock Indicator DMG increases by 10%.", buffs: [], draft: true }
    ],
    "Cyan Blossom": [
      { kind: "passive", to: "self", text: "Grants +10% Lightning DMG.", buffs: [{ stat: "Lightning DMG", value: 10 }], draft: true }
    ],
    "Dark Moon": [
      { kind: "passive", to: "self", text: "Grants +10% Nihil DMG.", buffs: [{ stat: "Nihil DMG", value: 10 }], draft: true }
    ],
    "Death's Plume": [
      { kind: "passive", to: "self", text: "Grants +10% Nihil DMG.", buffs: [{ stat: "Nihil DMG", value: 10 }], draft: true }
    ],
    "Despair Breaker": [
      { kind: "passive", to: "self", text: "Grants +10% Dark DMG.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true }
    ],
    "Devil Hunter Sword": [
      { kind: "passive", to: "self", text: "Grants +10% Fire DMG.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true }
    ],
    "Dual Rainbows": [
      { kind: "passive", to: "self", text: "Grants +10% Ice DMG.", buffs: [{ stat: "Ice DMG", value: 10 }], draft: true }
    ],
    "Dynamo Greatsword": [
      { kind: "active", to: "self", text: "Attacks have a 10% chance to send out a shockwave that deals 100% Physical DMG to nearby enemies.", buffs: [], draft: true }
    ],
    "Eternal Peace": [
      { kind: "passive", to: "self", text: "Grants +10% Ice DMG.", buffs: [{ stat: "Ice DMG", value: 10 }], draft: true }
    ],
    "FA2D-AP": [
      { kind: "passive", to: "self", text: "Grants +10% Ice DMG.", buffs: [{ stat: "Ice DMG", value: 10 }], draft: true }
    ],
    "Falcon E-3320": [
      { kind: "active", to: "self", text: "When no enemies are within 2m, gain 10% CRIT Rate and 10% CRIT DMG.", buffs: [{ stat: "CRIT Rate", value: 10 }, { stat: "CRIT DMG", value: 10 }], draft: true }
    ],
    "Fiery Twilight": [
      { kind: "passive", to: "self", text: "Grants +10% Fire DMG.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true }
    ],
    "Firecrackers": [
      { kind: "conditional", to: "self", text: "While Artillery Tactics or Thermal Armament is active, dealing DMG triggers an explosion at the target for 250% total Physical DMG (10s cooldown).", buffs: [], draft: true }
    ],
    "FPT-II - Mod": [
      { kind: "passive", to: "self", text: "Grants +10% Lightning DMG.", buffs: [{ stat: "Lightning DMG", value: 10 }], draft: true }
    ],
    "Glazed Enigma": [
      { kind: "passive", to: "self", text: "Grants +10% Dark DMG.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true }
    ],
    "Glimpse": [
      { kind: "active", to: "self", text: "After a 3-Ping, gain 12% Extra DMG Bonus for 4s.", buffs: [{ stat: "Extra DMG Bonus", value: 12 }], draft: true }
    ],
    "Glorious Knight": [
      { kind: "passive", to: "self", text: "Grants +10% Lightning DMG.", buffs: [{ stat: "Lightning DMG", value: 10 }], draft: true }
    ],
    "Guardian Mount": [
      { kind: "passive", to: "self", text: "Gain 1 random Signal Orb for every 30 combos (8s cooldown).", buffs: [], draft: true }
    ],
    "Guiyun": [
      { kind: "active", to: "self", text: "After using a Blue Orb skill, gain 10% Physical DMG for 5s; further triggers refresh the duration.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true }
    ],
    "Kara Type 1 Gunblade": [
      { kind: "active", to: "self", text: "After a 3-Ping, gain 5% All DMG for 5s.", buffs: [], draft: true }
    ],
    "Kuji no Sada": [
      { kind: "active", to: "self", text: "Attacks have a 20% chance to call down a lightning strike for 50% Physical DMG (3s cooldown).", buffs: [], draft: true }
    ],
    "Lethal Shadow": [
      { kind: "passive", to: "self", text: "Grants +10% Dark DMG.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true }
    ],
    "Lightning Spark": [
      { kind: "active", to: "enemy", text: "Attacks have a 30% chance to inflict Broken Armor, lowering the target's DEF by 5% for 3s.", buffs: [{ stat: "DEF", value: -5 }], draft: true },
      { kind: "passive", to: "self", text: "It stacks up to 5 times, and further triggers refresh the duration.", buffs: [], draft: true }
    ],
    "Magma Pillar": [
      { kind: "active", to: "self", text: "After a 3-Ping, gain 12% ATK for 4s; further triggers refresh the duration.", buffs: [{ stat: "ATK", value: 12 }], draft: true }
    ],
    "Marrow's Glimmer": [
      { kind: "passive", to: "self", text: "Grants +10% Ice DMG.", buffs: [{ stat: "Ice DMG", value: 10 }], draft: true }
    ],
    "Mirage Halberd": [
      { kind: "passive", to: "self", text: "Grants +10% Dark DMG.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true }
    ],
    "Mist Netherlight": [
      { kind: "passive", to: "self", text: "Grants +10% Fire DMG.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true }
    ],
    "Moonside Petal": [
      { kind: "passive", to: "self", text: "Grants +10% Physical DMG.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true }
    ],
    "Neapolitan Solo": [
      { kind: "passive", to: "self", text: "Grants +10% Dark DMG.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true }
    ],
    "Night Sunderer": [
      { kind: "passive", to: "self", text: "Grants +10% Dark DMG.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true }
    ],
    "Nuclear Meltdown δ": [
      { kind: "passive", to: "self", text: "Grants +10% Fire DMG.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true }
    ],
    "Odette": [
      { kind: "active", to: "self", text: "A 3-Ping grants 3% ATK for 5s, stacking up to 5 times; new triggers refresh the duration.", buffs: [{ stat: "ATK", value: 3, max: 5 }], draft: true }
    ],
    "Pale Plume": [
      { kind: "passive", to: "self", text: "Grants +10% Fire DMG.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true }
    ],
    "Phoenix Edge": [
      { kind: "passive", to: "self", text: "Grants +10% Ice DMG.", buffs: [{ stat: "Ice DMG", value: 10 }], draft: true }
    ],
    "Polar Night": [
      { kind: "passive", to: "self", text: "Grants +5% ATK and +10% CRIT DMG.", buffs: [{ stat: "ATK", value: 5 }, { stat: "CRIT DMG", value: 10 }], draft: true }
    ],
    "Progressive Knife": [
      { kind: "active", to: "self", text: "Signal Orb ping DMG increases by 20%.", buffs: [], draft: true }
    ],
    "Raijin": [
      { kind: "passive", to: "self", text: "Grants +10% Lightning DMG.", buffs: [{ stat: "Lightning DMG", value: 10 }], draft: true }
    ],
    "Ray Slasher": [
      { kind: "passive", to: "self", text: "Grants +10% Fire DMG.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true }
    ],
    "Red Shift": [
      { kind: "passive", to: "self", text: "Grants +10% Fire DMG.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true }
    ],
    "Red Sprite": [
      { kind: "passive", to: "self", text: "Grants +10% Lightning DMG.", buffs: [{ stat: "Lightning DMG", value: 10 }], draft: true }
    ],
    "Returning Wind": [
      { kind: "passive", to: "self", text: "Grants +10% Physical DMG.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true }
    ],
    "Reversal Node": [
      { kind: "passive", to: "self", text: "Grants +10% Dark DMG.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true }
    ],
    "RL-03C Black Spike": [
      { kind: "active", to: "self", text: "After casting a small-, medium-, or wide-area electromagnetic beam, gain 10% ATK for 3s; further triggers refresh the duration.", buffs: [{ stat: "ATK", value: 10 }], draft: true }
    ],
    "Rock Cannon": [
      { kind: "passive", to: "self", text: "Grants +10% Fire DMG.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true }
    ],
    "Scarlet Star": [
      { kind: "passive", to: "self", text: "Nihil DMG increases by 10%.", buffs: [{ stat: "Nihil DMG", value: 10 }], draft: true }
    ],
    "Skybound Beats": [
      { kind: "passive", to: "self", text: "Grants +10% Ice DMG.", buffs: [{ stat: "Ice DMG", value: 10 }], draft: true }
    ],
    "Skyradiance": [
      { kind: "passive", to: "self", text: "Grants +10% Physical DMG.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true }
    ],
    "Solar Ring": [
      { kind: "active", to: "self", text: "Pinging three Signal Orbs of different colors within 6s grants 15% All DMG for 8s.", buffs: [], draft: true }
    ],
    "Sparkle ZL-09 - Mod": [
      { kind: "passive", to: "self", text: "Grants +10% Lightning DMG.", buffs: [{ stat: "Lightning DMG", value: 10 }], draft: true }
    ],
    "Spindrift Shimmer": [
      { kind: "passive", to: "self", text: "Grants +10% Physical DMG.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true }
    ],
    "Star Of Bethlehem": [
      { kind: "active", to: "self", text: "3-Pings create an aura that grants 8% ATK and Movement Speed for 15s (30s cooldown).", buffs: [{ stat: "ATK", value: 8 }], draft: true }
    ],
    "Stone Heart": [
      { kind: "active", to: "self", text: "Performing consecutive 3-Pings grants 15% Extra DMG Bonus for 5s; further triggers refresh the duration.", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], draft: true }
    ],
    "Trio-Claws": [
      { kind: "passive", to: "self", text: "Grants +10% Lightning DMG.", buffs: [{ stat: "Lightning DMG", value: 10 }], draft: true }
    ],
    "Type-4O Lance": [
      { kind: "passive", to: "self", text: "Deploying POD: Shield grants A2 10% Physical DMG; sliding for 1s raises the bonus by another 5%.", buffs: [], draft: true }
    ],
    "Virtuous Contract": [
      { kind: "conditional", to: "self", text: "Grants +10% Physical DMG while in Battle Stance.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true }
    ],
    "White Night's Noise": [
      { kind: "passive", to: "self", text: "Grants +10% Dark DMG.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true }
    ],
    "White Qilin": [
      { kind: "active", to: "self", text: "After dodging, gain 8% Extra DMG Bonus for 4s.", buffs: [{ stat: "Extra DMG Bonus", value: 8 }], draft: true }
    ],
    "Whitefrost Ruler": [
      { kind: "passive", to: "self", text: "Signature - Spirit Blade Dance gains 20% Base DMG.", buffs: [], draft: true }
    ],
    "Yamato - Kageuchi": [
      { kind: "passive", to: "self", text: "Grants +5% ATK and +10% CRIT DMG.", buffs: [{ stat: "ATK", value: 5 }, { stat: "CRIT DMG", value: 10 }], draft: true }
    ],
    "Yuan Night": [
      { kind: "passive", to: "self", text: "Dealing DMG has a 20% chance to release a Yuanxiao for 15% Physical DMG (1s cooldown).", buffs: [], draft: true }
    ],
    "Baji": [
      { kind: "passive", to: "self", text: "Ice DMG increases by 15%.", buffs: [{ stat: "Ice DMG", value: 15 }], draft: true },
      { kind: "active", to: "self", text: "Creates Mirror Crystals for 8s after casting Flowing Whirlpool or QTE skill.", buffs: [], draft: true }
    ],
    "Benediction": [
      { kind: "active", to: "team", text: "For every 12 orbs pinged, increases Extra DMG Bonus of the allies within 5m by 10% for 5s. Duration resets every time it is triggered.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "When attacking Imprisoned enemies, Extra DMG Bonus increases by 10%.", buffs: [{ stat: "Extra DMG Bonus", value: 10 }], draft: true }
    ],
    "Berserk Fusion": [
      { kind: "passive", to: "self", text: "Physical DMG increases by 10%.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true },
      { kind: "active", to: "self", text: "After a 3-Ping, Basic Attack's Extra DMG Bonus increases by 30% for 5s. Duration resets every time it is triggered.", buffs: [], draft: true }
    ],
    "Big Kamui": [
      { kind: "passive", to: "self", text: "Physical DMG increases by 15%.", buffs: [{ stat: "Physical DMG", value: 15 }], draft: true },
      { kind: "active", to: "self", text: "Upon a successful parry, Extra DMG Bonus of the next skill increases by 30%.", buffs: [], draft: true }
    ],
    "Cestus": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "passive", to: "self", text: "Base DMG of Steel Charge increases by 60%.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "When Red Orbs are depleted, casting Steel Charge or performing a precise block immediately restores 1 Red Orb.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "The Combustible Charges produced by Prairie Fire increase by 40%.", buffs: [], draft: true }
    ],
    "Crimson Birch": [
      { kind: "passive", to: "self", text: "Ice DMG increases by 15%.", buffs: [{ stat: "Ice DMG", value: 15 }], draft: true },
      { kind: "active", to: "self", text: "All DMG increases by 10% for 5s after a 3-Ping.", buffs: [], draft: true }
    ],
    "Crimson Howl": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "active", to: "self", text: "Noctis: Indomitus gains 120 Energy each time upon entering battle.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Immediately gains a Blast Orb after casting Signature - Magnetic Blast.", buffs: [], draft: true }
    ],
    "Cruel Oath - Mod": [
      { kind: "active", to: "self", text: "Increases Physical DMG and Healing effects by 15%, also doubles the effects of Leader Skill.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "After triggering Overclock Indicator, swapping cooldown for 2B and A2 decreases by 1s and they gain 1 random Signal Orb.", buffs: [], draft: true }
    ],
    "Darkness": [
      { kind: "active", to: "self", text: "After a 3-Ping, Physical DMG and Dark DMG dealt increase by 20% for 5s. Duration resets every time it is triggered.", buffs: [{ stat: "Physical DMG", value: 20 }, { stat: "Dark DMG", value: 20 }], draft: true }
    ],
    "Dragon Wind": [
      { kind: "active", to: "enemy", text: "Basic Attacks have a 10% chance to inflict Frail, reducing the target's ATK by 10% for 5s. Duration resets every time it is triggered.", buffs: [{ stat: "ATK", value: -10 }], draft: true },
      { kind: "active", to: "self", text: "Attacking a Frail enemy has a 10% chance to restore 1 Signal Orb. 6s cooldown.", buffs: [], draft: true }
    ],
    "Durendal": [
      { kind: "passive", to: "self", text: "Fire DMG increases by 10%.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true },
      { kind: "active", to: "self", text: "The cooldown between consecutive dodging is removed.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "After dodging a damage, accumulates 1 Combo 2 - Dazzling Blade, which can be cast directly toward the direction of the joystick by tapping the White Orb.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "Also increases Extra DMG Bonus by 10% for 8s.", buffs: [{ stat: "Extra DMG Bonus", value: 10 }], draft: true },
      { kind: "conditional", to: "self", text: "During Apex of Trickery, the Deception Points generated from this combo are converted into 10 Trickery Points instead.", buffs: [], draft: true }
    ],
    "Final Arbiter": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "passive", to: "self", text: "Returns 1 Cluster Orb for every 3 Cluster Orbs consumed.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "Extra DMG Bonus of Reflection Chain and Flaming Gush increases by 20%.", buffs: [], draft: true }
    ],
    "Fudo Myo-o": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "conditional", to: "self", text: "While in Void and Sanctuary Realm, casting Night Raid - Halt grants 30 Heartflow.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "In Epiphany Realm, Base DMG of Thunder Outflux - Night Raid and Thunder Outflux - Mirror Return increases by 50%.", buffs: [], draft: true }
    ],
    "Fusion Dragon": [
      { kind: "passive", to: "self", text: "Fire DMG increases by 10%.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true },
      { kind: "active", to: "self", text: "Pinging Red Orbs increases Fire DMG by 10% for 5s. Duration resets every time it is triggered.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true }
    ],
    "Galatea": [
      { kind: "passive", to: "self", text: "Bitter Frost deals 20% more Base DMG.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "Bitterfrost Level's Energy acquisition speed increases by 100%.", buffs: [], draft: true }
    ],
    "Gungnir": [
      { kind: "active", to: "enemy", text: "Damaging a target will reduce their Physical DEF by 20% for 8s.", buffs: [{ stat: "DEF", value: -20 }], draft: true },
      { kind: "active", to: "self", text: "The duration is refreshed each time this effect is triggered.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "Dealing damage with small/medium/wide-area electromagnetic beam also applies a damage over time effect for 8s, dealing Physical DMG equal to 25%/50%/100% of ATK every second.", buffs: [], draft: true }
    ],
    "Hacker's Tune": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "passive", to: "self", text: "Base DMG of Signal Orbs and Stress Orbs increases by 30%.", buffs: [], draft: true },
      { kind: "conditional", to: "self", text: "When Teddy: Decryptor enters the battlefield while she is not in Analysis Mode, she will enter Analysis Mode automatically and gain 40 Analysis Points if she has full Signature Energy.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "Otherwise, she gains 100 Signature Energy.", buffs: [], draft: true }
    ],
    "Hecate": [
      { kind: "passive", to: "self", text: "CRIT DMG increases by 30%.", buffs: [{ stat: "CRIT DMG", value: 30 }], draft: true },
      { kind: "active", to: "self", text: "Upon entering the Sword Form, immediately gains 20 stacks of Stigmata Will and activates the Resolution status.", buffs: [], draft: true }
    ],
    "Hestia": [
      { kind: "passive", to: "self", text: "Liv: Empyrea gains 10% more ATK.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "active", to: "self", text: "Every time she enters the battlefield, she gains 50% Prayer.", buffs: [], draft: true },
      { kind: "conditional", to: "self", text: "Fire DMG Bonus of Purity Oath against enemies affected by White Oracle increases by 20% (up to 100%).", buffs: [], draft: true }
    ],
    "Hydro Heat": [
      { kind: "conditional", to: "enemy", text: "Attacks have a 10% chance to reduce the target's Fire Resistance by 5% for 5s. 8s cooldown against the same target.", buffs: [{ stat: "Fire Resistance", value: -5 }], draft: true },
      { kind: "passive", to: "enemy", text: "A Signature Move increases Fire DMG by 20% and doubles the chance of reducing the target's Resistance.", buffs: [{ stat: "Fire DMG", value: -20 }], draft: true }
    ],
    "Illuminare": [
      { kind: "passive", to: "self", text: "The Chain Fusion effect applied by Karenina: Scire increases by 10%.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Each time Karenina casts Radiant Whirlwind, she recovers 1 Energy.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "The Extra DMG Bonus of Leap Attack increases by 20%.", buffs: [], draft: true }
    ],
    "Implosion": [
      { kind: "passive", to: "self", text: "Fire DMG increases by 15%.", buffs: [{ stat: "Fire DMG", value: 15 }], draft: true },
      { kind: "active", to: "team", text: "When Nanami: Starfarer is on standby, her teammates' every 3-Ping will restore 12 Signature Energy for her.", buffs: [], draft: true },
      { kind: "active", to: "enemy", text: "Missiles will inflict Scorching Invasion upon hitting the target: reduces 15% Fire Resistance for 8s.", buffs: [{ stat: "Fire Resistance", value: -15 }], draft: true },
      { kind: "conditional", to: "self", text: "When Nanami: Starfarer triggers the QTE, if there is Missile Support on the field, the duration of Missile Support will be refreshed.", buffs: [], draft: true }
    ],
    "Infinity": [
      { kind: "passive", to: "self", text: "Increases Physical DMG dealt by 15% and Base DMG of Signature - Spirit Blade Dance by 25%.", buffs: [{ stat: "Physical DMG", value: 15 }], draft: true },
      { kind: "active", to: "self", text: "CRIT Rate of Spirit Blade: Falling Stars increases by 30% for every Dragon Force Combo cast. (Can be stacked up to 2 times)", buffs: [{ stat: "CRIT Rate", value: 30, max: 2 }], draft: true }
    ],
    "Inverse - Chimera": [
      { kind: "active", to: "enemy", text: "Attacks have a 20% chance to inflict Breach, dealing 2% Physical DMG per second for 3s.", buffs: [], draft: true },
      { kind: "conditional", to: "enemy", text: "The chance is doubled if the enemy's DEF has been reduced. Can be stacked up to 10 times. Duration resets every time it is triggered.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Physical DMG increases by 10% when attacking a Breached enemy.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true }
    ],
    "Inverse - Shadow": [
      { kind: "active", to: "self", text: "Lightning DMG Bonus increases by 5% for 4s when dealing Lightning DMG. Can be stacked up to 4 times.", buffs: [{ stat: "Lightning DMG", value: 5, max: 4 }], draft: true },
      { kind: "passive", to: "self", text: "Signature Move increases own Extra DMG Bonus by 10% for 10s.", buffs: [{ stat: "Extra DMG Bonus", value: 10 }], draft: true },
      { kind: "active", to: "self", text: "Both duration will reset every time it is triggered.", buffs: [], draft: true }
    ],
    "Lotus Berserker": [
      { kind: "passive", to: "self", text: "Basic Attack's Extra DMG Bonus increases by 10%.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Physical DMG increases by 5% for 2s after each Basic Attack. Can be stacked up to 5 times. Duration resets every time it is triggered.", buffs: [{ stat: "Physical DMG", value: 5, max: 5 }], draft: true }
    ],
    "Metis": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "passive", to: "self", text: "The amount of Abyssal Points earned increases by 100%.", buffs: [], draft: true },
      { kind: "conditional", to: "self", text: "Pinging a Tidal Orb will trigger Matrix if it is not in cooldown.", buffs: [], draft: true }
    ],
    "Nightblaze": [
      { kind: "passive", to: "self", text: "Increases ATK by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "active", to: "self", text: "When Lucia: Crimson Weave holds the odachi, her Extra DMG Bonus increases by 15%.", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], draft: true },
      { kind: "passive", to: "self", text: "The efficiency of acquiring Aphotic Points increases by 40%.", buffs: [], draft: true }
    ],
    "Osseous Guillotine": [
      { kind: "passive", to: "self", text: "ATK +10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "conditional", to: "self", text: "Reduces additional Signature Energy consumption by 50% during Rampant Disaster.", buffs: [], draft: true }
    ],
    "Ozma": [
      { kind: "passive", to: "self", text: "The dark DMG increases by 15%, and the 4th spine of annihilation orb will produce additional 100% of ranged dark DMG.", buffs: [], draft: true }
    ],
    "Peacemaker": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 10%.", buffs: [{ stat: "Extra DMG Bonus", value: 10 }], draft: true },
      { kind: "conditional", to: "self", text: "Dark DMG increases by 10% while under Cosmic Wave state.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true }
    ],
    "Phoenix": [
      { kind: "passive", to: "self", text: "Lightning DMG increases by 15%.", buffs: [{ stat: "Lightning DMG", value: 15 }], draft: true },
      { kind: "passive", to: "self", text: "Victorious War Flag and Signature Move Shining Piercer can create another stack of Electric Charge.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "When Victorious War Flag is on the field, deploying Vera: Garnet will consume all of Electric Charge to cast Lightning Fall.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "Create another stack of Electric Charge afterward.", buffs: [], draft: true }
    ],
    "Prometheus": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "active", to: "self", text: "Triggering Gear-Break Combo or Assault-Rising Combo restores 10 Signature Energy.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Dodge Gauge restores 100% faster.", buffs: [], draft: true }
    ],
    "Purple Peony": [
      { kind: "active", to: "self", text: "Extra DMG Bonus increases by 2% for 5s when dealing DMG to enemies with Super Armor. Can be stacked up to 3 times. Duration resets every time it is triggered.", buffs: [{ stat: "Extra DMG Bonus", value: 2, max: 3 }], draft: true },
      { kind: "active", to: "self", text: "Stuns an enemy for 2s when breaking its Super Armor. 10s cooldown for the same target.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Physical DMG increases by 15% for 7s when releasing Vector Cube. Duration resets every time it is triggered.", buffs: [{ stat: "Physical DMG", value: 15 }], draft: true }
    ],
    "Qinghe": [
      { kind: "passive", to: "self", text: "Increases Physical DMG by 20% and Huiyu's attack frequency by 50%.", buffs: [{ stat: "Physical DMG", value: 20 }], draft: true },
      { kind: "passive", to: "self", text: "Huiyu gains a new skill: Curse Incarnate.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "Curse Incarnate: Huiyu becomes a curse attached to the target, dealing up to 420% Physical DMG.", buffs: [], draft: true },
      { kind: "conditional", to: "self", text: "It explodes after a short while to deal 480% Physical DMG.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "The DMG varies based on Qu's Signature Move level.", buffs: [], draft: true }
    ],
    "Ramiel": [
      { kind: "passive", to: "self", text: "Signature Move's Extra DMG Bonus increases by 15%.", buffs: [], draft: true },
      { kind: "active", to: "enemy", text: "Signature Move reduces its target's Physical Resistance by 2% for 5s per hit. Can be stacked up to 8 times. Duration resets every time it is triggered.", buffs: [{ stat: "Physical Resistance", value: -2, max: 8 }], draft: true }
    ],
    "★Rock Cannon": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "passive", to: "self", text: "Base DMG of Flare Strike, Starry Bayonet, Basic Attack - Skycrushing Blade, and Core Passive - Limit Released increases by 100%.", buffs: [], draft: true }
    ],
    "Sakura": [
      { kind: "active", to: "self", text: "Each Ping increases Physical DMG by 2% for 5s, stacking up to a max of 10 times and repeated trigger refreshes duration.", buffs: [{ stat: "Physical DMG", value: 2 }], draft: true },
      { kind: "active", to: "self", text: "One Sword Orb can be additionally obtained when entering Sword State. 10s cooldown.", buffs: [], draft: true }
    ],
    "Sarastro": [
      { kind: "passive", to: "self", text: "Each phantom unleashed by Selena: Capriccio on the field will make Selena: Capriccio deal 5% more Extra DMG. This effect can be stacked up to 6 times.", buffs: [{ stat: "Extra DMG Bonus", value: 5, max: 6 }], draft: true },
      { kind: "active", to: "self", text: "Upon casting a Reprise: Echo, Selena: Capriccio gains 12 additional Signature Energy.", buffs: [], draft: true }
    ],
    "Sariel": [
      { kind: "passive", to: "self", text: "Dark DMG increases by 15%.", buffs: [{ stat: "Dark DMG", value: 15 }], draft: true },
      { kind: "active", to: "self", text: "Attacks have a 15% chance to unleash a shadow wave, dealing 75% Dark DMG. 0.5s cooldown.", buffs: [], draft: true }
    ],
    "Scale": [
      { kind: "passive", to: "self", text: "Ice DMG increases by 15%.", buffs: [{ stat: "Ice DMG", value: 15 }], draft: true },
      { kind: "active", to: "self", text: "Gain Frost Crystal for 8s when the backstep of Blooming Shot successfully dodges an attack.", buffs: [], draft: true }
    ],
    "Scion": [
      { kind: "active", to: "self", text: "When picking up an Energy Ball, increases Extra DMG Bonus by 3% for 5s. Can be stacked up to 5 times.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "For every 5 Energy Balls picked up, gains an additional random Signal Orb and 10 Energy. 10s cooldown.", buffs: [], draft: true }
    ],
    "Sirius": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 5%.", buffs: [{ stat: "Extra DMG Bonus", value: 5 }], draft: true },
      { kind: "active", to: "self", text: "Pinging orbs will accumulate energy based on the number of orbs pinged.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Consumes 50 energy to summon Sirius for 45s. 60s cooldown.", buffs: [], draft: true }
    ],
    "Snore": [
      { kind: "active", to: "self", text: "When equipped by No. 21: XXI, she gains Wide-Energy Pressure Core: Whenever No. 21: XXI performs Shadow Prism attacks, a QTE, or recovers from hit, the Co-Bot unleashes a Force Wave that deals 50% AOE Dark DMG to enemies within (this effect can only be triggered once per second).", buffs: [], draft: true },
      { kind: "active", to: "team", text: "Energy Suppression Unit: Hitting allies with Force Wave will grant them Energy Suppression for 3s.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Energy Suppression: Dealing Dark DMG reduces the enemy's healing received by 100% for 3s.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Impulse Fort Module: When the Force Wave detonates 6 Twilight Matrices at once, the Co-Bot enters Fortification mode, unleashing a hyper-pulse that deals Dark DMG equal to * of No. 21: XXI's ATK (DMG scales with Core Passive level).", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "Inver-Resonance Unit 2.0: Increases the Extra DMG Bonus of No. 21: XXI's Twilight Matrix and Resonance Pulse by 15%.", buffs: [], draft: true }
    ],
    "Soul Ripper": [
      { kind: "active", to: "self", text: "Dealing a Critical Hit from behind inflicts Breach, dealing 50% Physical DMG per second for 3s. Duration resets every time it is triggered.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Physical DMG increases by 20% when attacking a Breached enemy.", buffs: [{ stat: "Physical DMG", value: 20 }], draft: true }
    ],
    "Sound of Silence": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "passive", to: "self", text: "Bambinata: Vitrum's Pas De Chat deals 15% more Ice DMG.", buffs: [{ stat: "Ice DMG", value: 15 }], draft: true },
      { kind: "active", to: "self", text: "Every time Bambinata: Vitrum is deployed, she will forget a random color of Signal Orbs for 1 Pact of Memory.", buffs: [], draft: true }
    ],
    "St. Elmo": [
      { kind: "passive", to: "self", text: "Lightning DMG increases by 10%.", buffs: [{ stat: "Lightning DMG", value: 10 }], draft: true },
      { kind: "passive", to: "self", text: "No. of Lightning Strikes required to trigger Core Passive reduced to 3 under \"Signature - Lightning Charge\".", buffs: [], draft: true }
    ],
    "Star Voyager": [
      { kind: "passive", to: "self", text: "ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }], draft: true },
      { kind: "passive", to: "self", text: "Doubles the Base DMG increase effect of Ayla: Kaleido's Vibrant Brushstroke for Signature - Finishing Touch.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "The Ice DMG Bonus of Frost Crystal increases to 20%.", buffs: [], draft: true }
    ],
    "Thanatos": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 15%.", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], draft: true },
      { kind: "active", to: "self", text: "When Camu: Crocotta enters Berserk, Thanatos will continuously increase Dark DMG for characters on the battlefield by 10%.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true }
    ],
    "Tonitrus": [
      { kind: "passive", to: "self", text: "Lightning DMG is increased by 15%.", buffs: [{ stat: "Lightning DMG", value: 15 }], draft: true },
      { kind: "active", to: "self", text: "When dealing Lightning DMG caused by skills to the same target 5 times, calls down a lightning strike that deals 150% Lightning DMG. 2s cooldown.", buffs: [], draft: true }
    ],
    "Type Zero": [
      { kind: "passive", to: "self", text: "Laser Shot's Extra DMG Bonus increases by 50%.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Gains 15% ATK after a 3-Ping for 5s. Duration resets every time it is triggered.", buffs: [{ stat: "ATK", value: 15 }], draft: true }
    ],
    "Type-4O Lance - Mod": [
      { kind: "conditional", to: "self", text: "While A2 is in Berserk Mode, she gains 10% Extra DMG Bonus.", buffs: [{ stat: "Extra DMG Bonus", value: 10 }], draft: true },
      { kind: "active", to: "self", text: "Within 2 s after entering Matrix or dodging, hold the Attack button to launch an enhanced attack dealing * Physical DMG.", buffs: [], draft: true },
      { kind: "conditional", to: "self", text: "If this attack hits the enemy, press the Attack button again to launch a follow-up attack, dealing * Physical DMG (DMG varies depending on the Basic Attack level).", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Press charge to consume all Yellow Orbs to charge up Type-4O Lance, with each Yellow Orb consumed providing 3% POD: Shield.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Additionally, whenever Yellow Orbs of any number are consumed, A2 gains 10% Extra Physical DMG Bonus for 15s.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true }
    ],
    "Virtuous Contract - Mod": [
      { kind: "passive", to: "self", text: "Increases Physical DMG by 15% and doubles the effects of Leader Skill.", buffs: [{ stat: "Physical DMG", value: 15 }], draft: true },
      { kind: "active", to: "self", text: "Upon entering combat, gains 160 Stability and switching to Battle Stance gives 2 stacks of Data Correction.", buffs: [], draft: true }
    ],
    "Wolf Fang": [
      { kind: "active", to: "self", text: "Extra DMG Bonus increases by 20% when attacking enemies in a burning area.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }], draft: true }
    ],
    "Zero Scale": [
      { kind: "passive", to: "self", text: "Increases Skill - Space Lord's Extra DMG Bonus by 10%.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Physical DMG is increased by 15% for 5s after a 3-Ping. Duration resets every time it is triggered.", buffs: [{ stat: "Physical DMG", value: 15 }], draft: true }
    ],
    "Aftershock Halberd": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Apocalypse": [
      { kind: "active", to: "self", text: "Extra DMG Bonus of pings increases by 10%.", buffs: [], draft: true }
    ],
    "Armor Break Type IX": [
      { kind: "active", to: "self", text: "After an Entrance Skill, Extra DMG Bonus increases by 5% for 8s.", buffs: [{ stat: "Extra DMG Bonus", value: 5 }], draft: true }
    ],
    "Astray Explorer": [
      { kind: "passive", to: "self", text: "Basic Attack's Extra DMG Bonus increases by 10%.", buffs: [], draft: true }
    ],
    "Atoll": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Black Raven": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Blast Hammer Prototype": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus of Radiant Whirlwind Increases by 10%.", buffs: [], draft: true }
    ],
    "Bleak Scythe": [
      { kind: "active", to: "self", text: "Extra DMG Bonus increases by 7% when attacking enemies with Super Armor.", buffs: [{ stat: "Extra DMG Bonus", value: 7 }], draft: true }
    ],
    "Bullet Ant": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus of Frost Spin increases by 10%.", buffs: [], draft: true }
    ],
    "Celestial Ivory": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Collaborator": [
      { kind: "active", to: "self", text: "Temporary Core: Whenever No. 21: XXI performs Shadow Prism attacks, the Co-Bot unleashes a Force Wave that deals 50% AOE Dark DMG to enemies (only triggers once per second).", buffs: [], draft: true }
    ],
    "Composite Armaments Prototype": [
      { kind: "passive", to: "self", text: "Fire DMG increases by 5%.", buffs: [{ stat: "Fire DMG", value: 5 }], draft: true }
    ],
    "Dusk Mirage": [
      { kind: "passive", to: "self", text: "Increases CRIT DMG by 10%.", buffs: [{ stat: "CRIT DMG", value: 10 }], draft: true }
    ],
    "Emerald Quill": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Firecrash": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Fish Mount": [
      { kind: "passive", to: "self", text: "Basic Attack's Extra DMG Bonus increases by 10%.", buffs: [], draft: true }
    ],
    "Flamethorn": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Flange": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Folded Edge": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Frontier Foliage": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Genesis": [
      { kind: "passive", to: "self", text: "Impending Pain's Extra DMG Bonus increases by 10%.", buffs: [], draft: true }
    ],
    "Golden Heart": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Gray Iron": [
      { kind: "active", to: "self", text: "DMG Bonus increases by 10% upon the activation of Dragon Axe.", buffs: [], draft: true }
    ],
    "Grief's End": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Heartless Blades": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Hope of the Village": [
      { kind: "passive", to: "self", text: "DMG Bonus of Basic Attack increases by 15%.", buffs: [], draft: true }
    ],
    "Hunter Knife": [
      { kind: "active", to: "self", text: "Movement Speed is increases by 30% and ATK is increases by 10% for 3s after a 3-Ping. Duration resets every time it is triggered.", buffs: [{ stat: "ATK", value: 10 }], draft: true }
    ],
    "Iron Star Type VI": [
      { kind: "active", to: "self", text: "Physical DMG increases by 10% for 5s upon entering Matrix.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true }
    ],
    "Iron Vow": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Laceration": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "LB - Flash Prototype": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Lightning Devourer": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Load & Rest": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Lotus Wheel MW-03 Prototype": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Lunar Stride": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Noise": [
      { kind: "active", to: "self", text: "Physical DMG increases by 10% for 3s when switching targets.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true }
    ],
    "Oriflamme": [
      { kind: "passive", to: "self", text: "DMG from Red Orbs Reaper Sweep increases by 10%.", buffs: [], draft: true }
    ],
    "Overture": [
      { kind: "passive", to: "self", text: "Attack increases by 8%.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "After dodging an attack, movement speed increases by 8% for 4s.", buffs: [], draft: true }
    ],
    "Paintbrush Prototype": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "PESW-II - Mod": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Photophage": [
      { kind: "passive", to: "self", text: "Basic Attack's Extra DMG Bonus increases by 10%.", buffs: [], draft: true }
    ],
    "Pioneer": [
      { kind: "passive", to: "self", text: "Basic Attack's Extra DMG Bonus increases by 10%.", buffs: [], draft: true }
    ],
    "Pulley Bow": [
      { kind: "conditional", to: "self", text: "Physical DMG increases by 15% if you attack the same target for 5s.", buffs: [{ stat: "Physical DMG", value: 15 }], draft: true }
    ],
    "Rage": [
      { kind: "passive", to: "self", text: "Fire DMG increases by 5%. \"Perfect!\" deals 10% more damage.", buffs: [{ stat: "Fire DMG", value: 5 }], draft: true }
    ],
    "Rasetsu": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Ratchet Blade AX-01 Prototype": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Reappearance": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Rifled Gun": [
      { kind: "passive", to: "self", text: "Basic Attack's Extra DMG Bonus increases by 10%.", buffs: [], draft: true }
    ],
    "Rosy Silhouette": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Severed Rain": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Shield Axe ZL-07 Prototype": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Smiter": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Standard Gunblade": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus of Glacial Slash increases by 15%.", buffs: [], draft: true }
    ],
    "Standard MK II": [
      { kind: "passive", to: "self", text: "ATK increases by 5%", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Standard Mode": [
      { kind: "passive", to: "self", text: "Red Orbs deal 15% more damage.", buffs: [], draft: true }
    ],
    "Standard Tactical Tonfas": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Suppressor": [
      { kind: "conditional", to: "self", text: "The first Basic Attack hit on a target is guaranteed to be a Critical Hit. 15s cooldown against the same target.", buffs: [], draft: true }
    ],
    "Swiftplume": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "The Last Answer": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Tokarev": [
      { kind: "active", to: "self", text: "Physical DMG increases by 15% when combo is greater than 50.", buffs: [{ stat: "Physical DMG", value: 15 }], draft: true }
    ],
    "Unbranded Blade": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus of Red Orb skills increases by 15%.", buffs: [], draft: true }
    ],
    "Verse Abiding": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "White Crest": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Wind, Sand and Stars": [
      { kind: "passive", to: "self", text: "ATK increases by 5%.", buffs: [{ stat: "ATK", value: 5 }], draft: true }
    ],
    "Waldmeister": [
      { kind: "passive", to: "self", text: "Lightning DMG increases by 20%.", buffs: [{ stat: "Lightning DMG", value: 20 }], draft: true },
      { kind: "conditional", to: "self", text: "Roaring Thunder and Sonic Vortex can now be cast during the action of other Signal Orb skills, but cannot be cast consecutively.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Leaving Chaotic M.I.N.D. will return Orbs based on the number of Orbs before entering Chaotic M.I.N.D. and rearrange them for 3-Ping.", buffs: [], draft: true }
    ]
  },
  harmony: {
    "Ripples of the Aloft Sea": [
      { kind: "conditional", to: "self", text: "When casting Signature - Dream Dive, clears all flying blades and converts them into an equal number of Blue Orbs; triggers Matrix if it is not on cooldown, and activates QTE if it is not on cooldown.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Each time the character enters battle, the first cast of Lightstack grants 7 Signature Energy.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Casting Signature - Mirrored Renewal grants 15 Signature Energy.", buffs: [], draft: true },
      { kind: "conditional", to: "self", text: "While not in Dark Avatar, Signature - Mirrored Renewal's Base DMG increases by 135%, and DMG dealt by Dawn Dream increases by 200%; if Dream Dive is active, the Base DMG bonus each Signal Orb grants to Thousand Rays increases to 40%.", buffs: [], draft: true },
      { kind: "conditional", to: "self", text: "While in Dark Avatar, Signature - Mirrored Renewal's Base DMG increases by 45%, and Dawn Dream's Darkflow DMG increases by 60%; if Dream Dive is active, the Base DMG bonus each Signal Orb grants to Thousand Rays increases to 30%.", buffs: [{ stat: "Darkflow DMG", value: 60 }], draft: true }
    ],
    "Orpheus' Lullaby": [
      { kind: "conditional", to: "self", text: "While casting Melodic Outburst, the cast timing of Concerto Orb and Rhythmic Piercing can be moved up.", buffs: [], draft: true },
      { kind: "conditional", to: "self", text: "When not carrying the Glaciation Effect, the first use of Melodic Outburst upon each switch-in triggers Time Lag Calculation.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "After using Rhythmic Piercing, the next use of Signature - Majestic Interlude deals 100% increased Base DMG. This effect cannot stack and is retained when switched out.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "After using Signature - Note of Termination, the next Basic Attack - Echoing Melody gains an additional 15 Signature Energy.", buffs: [], draft: true },
      { kind: "conditional", to: "self", text: "When carrying the Glaciation Effect, while Ice Spikes persist, the Glaciation DMG of Melodic Outburst and Signature - Note of Termination increases by 50%, and the Glaciation DMG of Signature - Majestic Interlude increases by 100%.", buffs: [], draft: true }
    ],
    "Empyrean Wrath": [
      { kind: "active", to: "team", text: "When Veronica restores HP for allies, their Physical CRIT DMG is increased by 20% for 8s. Duration resets every time it is triggered.", buffs: [{ stat: "CRIT DMG", value: 20 }], draft: true },
      { kind: "active", to: "self", text: "Each time Heavy Edge clears 1 Red Orb, Piercing Judgment deals an additional 67.5% Physical DMG.", buffs: [], draft: true },
      { kind: "passive", to: "self", text: "Piercing Judgment with Sin Mark deals an additional 135% Physical DMG.", buffs: [], draft: true },
      { kind: "conditional", to: "self", text: "While Searing Sight is active, these instead deal 90% and 180% Ignition DMG respectively.", buffs: [], draft: true },
      { kind: "conditional", to: "self", text: "During the charge of Torrential Blast, each hit deals an additional 225% Physical DMG, up to 4050% Physical DMG.", buffs: [], draft: true },
      { kind: "conditional", to: "self", text: "While Searing Sight is active, each hit instead deals an additional 300% Ignition DMG, up to 5400% Ignition DMG.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Casting Blazing Desolation activates all available QTEs.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "Each time she enters the field, after the first cast of Ruinous Ember, the target's Ignition stack increase cap is raised to 12, and Aegis's next 3-Ping Blue Orb grants an additional 12 Signature Energy.", buffs: [], draft: true },
      { kind: "conditional", to: "self", text: "If Aegis leaves the battlefield before a 3-Ping Blue Orb, this bonus Signature Energy effect is lost.", buffs: [], draft: true },
      { kind: "conditional", to: "self", text: "While Aegis is off-field, each time an ally casts 1 Signature, Aegis gains 1 Wrath Mark, up to 3.", buffs: [], draft: true },
      { kind: "active", to: "self", text: "The first time Aegis casts Piercing Judgment, Torrential Blast, Blazing Desolation, or Ruinous Ember each time she enters the battlefield, 1 Wrath Mark is consumed to increase the corresponding skill's DMG to 1.5/1.5/1.4/1.6x respectively.", buffs: [], draft: true }
    ]
  },
  resonance: {
    "Absolute Defense": [
      { kind: "active", to: "self", text: "Becomes Invincible for 2s upon deployment.", buffs: [] }
    ],
    "Boundary's Annihilation": [
      { kind: "active", to: "team", text: "On QTE, shields the Construct in control for 10% of the skill user's max HP for 5s.", buffs: [] }
    ],
    "Dead Line Timing": [
      { kind: "active", to: "self", text: "Gains 2 extra random Signal Orbs when deployed, and 3 Signal Orbs of the same color every 45s (also gains Signal Orbs on standby).", buffs: [] }
    ],
    "Domain Deconstruction": [
      { kind: "active", to: "enemy", text: "Inflicts Corrosion effect upon dealing damage.", buffs: [] },
      { kind: "active", to: "enemy", text: "Corrosion: reduces the target's All Resistances by 8% for 8s. Triggering this effect again will renew its duration.", buffs: [{ stat: "All Resistance", value: -8 }] }
    ],
    "Glorious Afterglow": [
      { kind: "active", to: "self", text: "Final ATK of the weapon increases by 30% for 8s upon a 3-ping. Duration resets upon a repeated trigger.", buffs: [] }
    ],
    "Glorious Spear": [
      { kind: "active", to: "team", text: "When using a healing skill or effect, increases Full ATK of the healed target by 10% for 8s, CD for 10s.", buffs: [{ stat: "ATK", value: 10 }] }
    ],
    "Gravity Barrier": [
      { kind: "active", to: "self", text: "Gains a shield equal to 20% of own max HP upon deployment.", buffs: [] }
    ],
    "Honed Gel": [
      { kind: "active", to: "self", text: "Increases the healing amount of the next healing effect by 50%, CD for 8s.", buffs: [] }
    ],
    "Incandescence": [
      { kind: "passive", to: "self", text: "Weapon's final ATK increases by 15% at the start of battle. No duration limit.", buffs: [] }
    ],
    "Limit Break": [
      { kind: "passive", to: "self", text: "Full ATK increases by 10%.", buffs: [{ stat: "ATK", value: 10 }] }
    ],
    "Matrix Lightning": [
      { kind: "conditional", to: "enemy", text: "Movement Speed greatly increases and all enemies' Extra DMG Reduction decreases by 10% in Matrix.", buffs: [] }
    ],
    "Matrix Outburst": [
      { kind: "conditional", to: "self", text: "Extra DMG Bonus increases by 15% in Matrix.", buffs: [{ stat: "Extra DMG Bonus", value: 15 }] }
    ],
    "Nsec Transmission": [
      { kind: "passive", to: "self", text: "Max dodge increases by 400.", buffs: [] }
    ],
    "Overload Signal": [
      { kind: "active", to: "self", text: "An Entrance Skill grants 1 additional Signal Orb.", buffs: [] },
      { kind: "active", to: "self", text: "Extra DMG Bonus of Signal Orb Skills increases by 10% for 8s.", buffs: [] }
    ],
    "Peaceful Radiant": [
      { kind: "active", to: "self", text: "When using a healing skill or effect, increases the healing effect by 30% for 5s, CD for 8s.", buffs: [] }
    ],
    "Resonant Echo": [
      { kind: "passive", to: "self", text: "The duration of effect inflicted by Tank class skill increases to 8s. Repeated triggering refreshes the duration.", buffs: [] }
    ],
    "Shock Echo": [
      { kind: "active", to: "enemy", text: "When taking damage, releases a shockwave that deals damage equal to 50% of own ATK, pushing enemies away and reducing enemies' Movement Speed by 35% for 5s, CD for 8s.", buffs: [] }
    ],
    "Shock Saturation": [
      { kind: "active", to: "self", text: "Gain 2s of Invincible time when attacked, CD for 15s.", buffs: [] }
    ],
    "Stellar Magnetic Rail": [
      { kind: "active", to: "team", text: "On QTE, restores dodge gauge by 400 for the Construct in control.", buffs: [] }
    ],
    "Superconducting Axial Ray": [
      { kind: "passive", to: "team", text: "Increases Full ATK of all characters of the team by 8%. This effect does not stack.", buffs: [{ stat: "ATK", value: 8 }] }
    ]
  },
  cub: {
    "leia-fortunaster": [
      [
        { kind: "active", to: "self", text: "Ice-Adorned Heart: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Vulpecula will appear to the right of the target and fire magic missiles, dealing 2000% Ice DMG once.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Snowbound Pursuit: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Vulpecula will appear to the left of the target, charge forward, leap up, and continuously lash the target with its tail while pulling in enemies, dealing 325% Ice DMG 6 times.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Fortunaster casts the 4th hit of Ribbon Circuit with Vulpecula equipped, she will summon Vulpecula to launch a joint attack, dealing 3000% Ice DMG once.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "When casting Ring Theorem, increases ATK by 25% for 8s. Duration resets every time it is triggered.", buffs: [{ stat: "ATK", value: 25 }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Ice DMG by 10%.", buffs: [{ stat: "Ice DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Vulpecula casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Duration resets every time the effect is triggered.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Vulpecula's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "wanshi-lucid-dreamer": [
      [
        { kind: "active", to: "self", text: "Frost Walker: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Snowveil will fly toward the target then crash into the ground, dealing 1800% Ice DMG 1 time.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Scattered Snow: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "enemy", text: "After casting, Snowveil will flick its tail to fire crystal shards forward, inflicting nearby enemy units with Rigidity while dealing 200% Ice DMG 7 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Rigidity: Immobilizes the enemy for 2s.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Wanshi: Lucid Dreamer enters Calibration Mode with Snowveil equipped, Snowveil will be summoned to assist in attacks, dealing 250% Ice DMG 10 times.", buffs: [], draft: true },
        { kind: "conditional", to: "self", text: "Base DMG of Superlink Flight increases by 65%; if Maim has maximum stacks when Superlink Flight is cast, its Base DMG increases by a further 100%.", buffs: [], draft: true },
        { kind: "conditional", to: "self", text: "Base DMG of Destructive Wave increases by 75%; if 30 Correction Projectiles are consumed when Destructive Wave is cast, its Base DMG increases by a further 100%.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Ice DMG by 10%.", buffs: [{ stat: "Ice DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Snowveil casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Triggering this effect again will renew its duration.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Snowveil's Active Skills deal 70% more DMG.", buffs: [], draft: true }
      ]
    ],
    "selena-pianissimo": [
      [
        { kind: "active", to: "self", text: "Valiant March: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Snow Waltz will slash the target, dealing 2050% Physical DMG once.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Glorious Rondo: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Snow Waltz will shoot blades to the surroundings and retrieve them, pulling in nearby enemy units and dealing 1000% Physical DMG twice.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "After Selena: Pianissimo casts Melodic Outburst with Snow Waltz equipped, she will summon Snow Waltz to launch a joint attack, dealing 1000% Physical DMG 3 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "When casting Basic Attack - Echoing Melody, increases ATK by 40% for 8s. Duration resets every time it is triggered.", buffs: [{ stat: "ATK", value: 40 }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "The carrier deals 10% more Physical DMG.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true },
        { kind: "active", to: "self", text: "When there are Ice Spikes, the carrier deals 10% more Glaciation DMG.", buffs: [{ stat: "Glaciation DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Snow Waltz casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Duration resets every time it is triggered.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Snow Waltz's Active Skills deal 70% more DMG.", buffs: [], draft: true }
      ]
    ],
    "helentine-lacrimosa": [
      [
        { kind: "active", to: "self", text: "Hermann Grid: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Grand Duke will turn its base toward the target, concentrate energy from the three lamps, and fire a beam at the target, dealing 650% Lightning DMG 3 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Scintillating Grid: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Grand Duke will fly into the air and extend itself, then spin and fire lasers from each of its three small lamps, strafing targets below and dealing 400% Lightning DMG 5 times.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Lacrimosa casts Deflection, Cathexis, or Regression with Grand Duke equipped, she will summon Grand Duke to launch a joint attack and pull in enemies.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Grand Duke flies into the air and launches three sonic attacks in a pendular motion, dealing 1000% Lightning DMG 3 times.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Base DMG of Cathexis, Regression, and Metaphor Surge increases by 50%.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Lightning DMG by 10%.", buffs: [{ stat: "Lightning DMG", value: 10 }], draft: true },
        { kind: "conditional", to: "self", text: "If the carrier has the Glaciation effect, Ice DMG increases by 10%.", buffs: [{ stat: "Ice DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Grand Duke casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Duration resets every time it is triggered.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Grand Duke's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "lucia-inverse-crown": [
      [
        { kind: "active", to: "self", text: "Mistbreak: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Allos will whip its tail and dash forward to attack enemies while pulling them in, dealing 1000% Ice DMG twice.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Abyssal Dive: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Allos will spin and dive down from the air to attack enemies, dealing 1000% Ice DMG twice.", buffs: [], draft: true }
      ],
      [
        { kind: "conditional", to: "self", text: "When Inverse Crown casts a fully-charged Sonance or Outro with Allos equipped, she will summon Allos for a joint attack, dealing 1500% Ice DMG 2 times while wielding Odachi, or 1000% Ice DMG 3 times while wielding Kodachi.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "When performing the final hit of Raze, she summons Allos for a joint attack, dealing 1000% Ice DMG 3 times.", buffs: [], draft: true },
        { kind: "conditional", to: "self", text: "While in Abyssborn Form, Base DMG Bonus increases by 20%, or by 30% when carrying Ignition Effect.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Ice DMG by 10%.", buffs: [{ stat: "Ice DMG", value: 10 }], draft: true },
        { kind: "passive", to: "self", text: "Ignition DMG increases by 10%.", buffs: [{ stat: "Ignition DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Allos casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Duration resets every time it is triggered.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Allos's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "teddy-spectre": [
      [
        { kind: "active", to: "self", text: "Drive Impact Corner Push: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Beep-Boop will dash a short distance toward the target and unleash continuous claw strikes, pushing and repelling the target while dealing 175% Ice DMG 6 times along the path.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Then performs a slight jump and slams down with both palms, dealing AOE DMG and knocking enemies away, dealing 1000% Ice DMG once.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Headbutt Meaty Attack: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Beep-Boop will curl up and spin toward the target to perform a headbutt charge, dealing 150% Ice DMG 9 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After hitting the first target, Beep-Boop will bounce up, sit down, and fall to the ground, creating a wide-area ground slam that knocks down enemies and deals 650% Ice DMG once.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Teddy: Spectre casts Data Domain: Barrier Rift with Beep-Boop equipped, she will summon Beep-Boop to launch a joint attack.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Beep-Boop charges upward and pierces through the ground, dealing 3000% Ice DMG once.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Base DMG of Data Domain: Barrier Rift increases by 100%.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Base DMG of Pulse Shockwave increases by 75%.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Ice DMG by 10%.", buffs: [{ stat: "Ice DMG", value: 10 }], draft: true },
        { kind: "passive", to: "self", text: "Raydiance DMG increases by 10%.", buffs: [{ stat: "Raydiance DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Beep-Boop casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Duration resets every time it is triggered.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Beep-Boop's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "lucia-pyroath": [
      [
        { kind: "active", to: "self", text: "Falling Meteorite: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Corvus will circle around the target, dive, and pull in nearby enemies, dealing 1800% Fire DMG once.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Soaring Flame: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Corvus will spit fire at the target from above, dealing 500% Fire DMG 4 times.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Lucia: Pyroath casts Basic Attack - Aura Blast with Corvus equipped, she will summon Corvus to launch a joint attack, dealing 2500% Fire DMG once.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Aura Marks will further amplify the Base DMG Boost of Signature - Crowd Slash and Signature - Eclipse Daybreak by 20%.", buffs: [], draft: true }
      ],
      [
        { kind: "conditional", to: "self", text: "Increases the carrier's Fire DMG by 10%; Lightning DMG during Electric Storm Flash status increases by 10%.", buffs: [{ stat: "Fire DMG", value: 10 }, { stat: "Lightning DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Corvus casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Duration resets every time the effect is triggered.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Corvus's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "vera-geiravor": [
      [
        { kind: "active", to: "self", text: "Phantom Pursuit: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Wrathfang will fire a laser beam, dealing 550% Fire DMG 4 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Eclipse Bite: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Wrathfang will attack the target with a light blade in its mouth and pull in nearby enemies, dealing 1000% Fire DMG twice.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "After Vera: Geiravor casts Hellfire Crucible with Wrathfang equipped, she will summon Wrathfang to launch a joint attack, pulling in nearby enemies and dealing 1500% Fire DMG twice.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "When she casts Tempered in Midnight, increases Base DMG of Tempered in Midnight by 10%/20%/30%/40%/50%/60% based on the 1/2/3/4/5/6 Yellow Orbs cleared.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "The carrier deals 10% more Fire DMG.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true },
        { kind: "conditional", to: "self", text: "If there is at least 1 Darkflow stack, the carrier deals 10% more Dark DMG.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Wrathfang casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Duration resets every time it is triggered.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Wrathfang's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "watanabe-epitaph": [
      [
        { kind: "active", to: "self", text: "Wide-Area Sound Waves: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Shadow Wing will release sound waves to deal damage and pull in nearby enemies, dealing 1650% Fire DMG.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Proximity Interference: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Shadow Wing will start to circle, granting the equipped character Shield equal to 200% of its ATK.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "At the end of the flight, Shadow Wing will spread its wings and deal 750% Fire DMG twice to the area around the target.", buffs: [], draft: true }
      ],
      [
        { kind: "conditional", to: "self", text: "When Watanabe: Epitaph casts Flame Eruption, he will use his grappling hook to link with Shadow Wing and launch a joint attack together in mid-air, during which time Shadow Wing will attack and deal 2500% Fire DMG in total.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Thermal Erosion's Base DMG increases by 75%.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Fire DMG by 10%.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Shadow Wing casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Triggering this effect again will renew its duration.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Shadow Wing's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "liv-limpidity": [
      [
        { kind: "active", to: "self", text: "Lightning Breath: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Levvi will release a lightning orb that opens up into an electric sphere when it hits the target, dealing 425% Lightning DMG 5 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Thunder Pounce: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Levvi will dive toward the target location and explode on impact, dealing 650% Lightning DMG 3 times.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Liv: Limpidity casts Thousand Rays and the 4th hit of Mirror Blade Orb with Levvi equipped, she will summon Levvi to launch a joint attack, dealing 1000% Lightning DMG 3 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Base DMG of Signature - Cosmic Rebirth increases by 75%; when casting at max Delicate Heart stacks, it increases by a further 75%.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "The carrier deals 10% more Lightning DMG.", buffs: [{ stat: "Lightning DMG", value: 10 }], draft: true },
        { kind: "conditional", to: "self", text: "If with Darkflow stacks, the carrier deals 10% more Dark DMG.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Levvi casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Duration resets every time it is triggered.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Levvi's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "nanami-startrail": [
      [
        { kind: "active", to: "self", text: "Glowbait Hunt: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Bramble Angler will charge toward the target and pull in nearby enemies, dealing 1800% Lightning DMG once.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Fin Barrage: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Bramble Angler will leap in the air, unleash laser, deal 500% Lightning DMG once, and fire missiles, dealing 250% Lightning DMG for 6 times.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Startrail casts Meteoric Doom or an enhanced version of Blazing Rift with Bramble Angler equipped, she will summon Bramble Angler to launch a joint attack, dealing 1250% Lightning DMG twice.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Base DMG of Flowing Light, Cosmic Starstrike, and Starshard Slash increases by 60%.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Lightning DMG by 10%.", buffs: [{ stat: "Lightning DMG", value: 10 }], draft: true },
        { kind: "conditional", to: "self", text: "If the carrier has the Blazing Mark or the Ember Mark, their Fire DMG increases by 10%.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Bramble Angler casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Duration resets every time the effect is triggered.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Bramble Angler's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "bianca-crepuscule": [
      [
        { kind: "active", to: "self", text: "Piercing Stings: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Noctiluca will fling needles at the enemy, dealing 190% Dark DMG 11 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Bell's Bane: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Noctiluca will perform a ramming attack, hitting enemies along the path and dealing 1950% Dark DMG.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Bianca: Crepuscule casts Devouring Sky or Shattering Sky with Noctiluca equipped, she will summon Noctiluca to launch a joint attack.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "When casting Devouring Sky, Noctiluca deals 1500% Dark DMG twice.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "When casting Shattering Sky, Noctiluca deals 3000% Raydiance DMG.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Base DMG of Shadow Strangle/Ember Extinction increases by 50%/50%.", buffs: [], draft: true },
        { kind: "conditional", to: "self", text: "If Prayer stacks are full when cast, increases to 130%/150% instead.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Dark DMG by 10%.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true },
        { kind: "passive", to: "self", text: "Raydiance DMG increases by 10%.", buffs: [{ stat: "Raydiance DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Noctiluca casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Duration resets every time the effect is triggered.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Noctiluca's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "adelyde-anabasis": [
      [
        { kind: "active", to: "self", text: "Crimson Barrage: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Kelpie will open fire in rapid succession, dealing 500% Dark DMG 4 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Scarlet Pursuit: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Kelpie will circle around and gather enemies before leaping out of the water to attack, dealing 175% Dark DMG 12 times.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Anabasis casts Abyssal Tactics or Abyssal Tactics: Combo with Kelpie equipped, she will summon Kelpie to launch a joint attack, dealing 3000% Dark DMG once.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Each time Anabasis enters the battlefield, the first time she switches forms using the Guardian Orb or casts Burst Mode, Suppression Mode, Lightpierce Form, or Pressure Form, increases ATK by 25% for 8s.", buffs: [{ stat: "ATK", value: 25 }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Dark DMG by 10%.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true },
        { kind: "conditional", to: "self", text: "If the carrier has the Ultima Slash effect, Physical DMG increases by 10%.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Kelpie casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Duration resets every time it is triggered.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Kelpie's Active Skills deal 70% more DMG.", buffs: [], draft: true }
      ]
    ],
    "rosetta-arete": [
      [
        { kind: "active", to: "self", text: "Phantom Storm: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Buzzling will leap above the target and unleash electrical currents, dealing 500% Dark DMG 4 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Spirit Blast: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Buzzling will fire a laser forward and pull in enemies, dealing 500% Dark DMG 4 times.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Rosetta: Arete, with Buzzling equipped, casts Decisive Rend, Horizontal Slash or Crescent Cut that consume Light Link, or casts Roaming Hunt, Dominion Sight or Core Vibration that consume Overridden Blessing, she will summon Buzzling to launch a joint attack, dealing 750% Dark DMG 4 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "When casting Twin Rotation, ATK increases by 20% for 5s. Duration resets every time it is triggered.", buffs: [{ stat: "ATK", value: 20 }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "The carrier deals 10% more Dark DMG.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true },
        { kind: "conditional", to: "self", text: "If there is at least 1 Truewill, the carrier deals 10% more Physical DMG.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Buzzling casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Duration resets every time the effect is triggered.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Buzzling's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "lilith-daemonissa": [
      [
        { kind: "active", to: "self", text: "Old Dance: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Billie will leap up and fire at the target, dealing 225% Dark DMG 9 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Joker's Wheel: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Billie will dive from midair and summon a wheel to pull in nearby enemies, dealing 150% Dark DMG 9 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "The wheel will then get overloaded and explode, dealing 650% Dark DMG once.", buffs: [], draft: true }
      ],
      [
        { kind: "conditional", to: "self", text: "After starting a Crazy Gamble carrying Billie, Lilith: Daemonissa will summon Billie to launch a joint attack upon casting Night Embrace or Shadow's Guile for the first time, dealing 3000% Dark DMG once.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Base DMG of Dreamfall Showdown increases by 75%.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "When the Card Rank is at C/B/A/S/SS, the Base DMG further increases by 10%/20%/30%/40%/50%.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "The carrier deals 10% more Dark DMG.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true },
        { kind: "conditional", to: "self", text: "If with the Tricker's Mark, the carrier deals 10% more Lightning DMG.", buffs: [{ stat: "Lightning DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Billie casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Duration resets every time it is triggered.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Billie's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "kurumi-tokisaki": [
      [
        { kind: "active", to: "self", text: "Resplendent Chime: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Zafkiel will gather energy and release a shockwave, dealing 325% Dark DMG 6 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Bullet Barrage: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Zafkiel will summon a gun array and open fire, dealing 325% Dark DMG 6 times.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Kurumi Tokisaki casts Aleph, Dalet, or Het with Zafkiel equipped, she will summon Zafkiel to launch a joint attack, dealing 3000% Dark DMG once.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "When casting Phantom, increases ATK by 25% for 8s. Duration resets every time it is triggered.", buffs: [{ stat: "ATK", value: 25 }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Dark DMG by 10%.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Zafkiel casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Duration resets every time it is triggered.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Zafkiel's Active Skills deal 70% more DMG.", buffs: [], draft: true }
      ]
    ],
    "hanying-solacetune": [
      [
        { kind: "active", to: "self", text: "Moon Stroll: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "enemy", text: "After casting, Dreamwing will attack with an energy wave, applying Rigidity to nearby enemies, dealing 250% Physical DMG 6 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Rigidity: Immobilizes the enemy for 2s.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Solitary Crane: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Dreamwing will fly toward the target then crash into the ground, dealing 450% Physical DMG 4 times.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Hanying: Solacetune deploys Lunartone Field or triggers Ethereal Symphony with Dreamwing equipped, summons Dreamwing to launch a joint attack, dealing 1250% Physical DMG 2 times.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "The CRIT DMG of Jade Bloom and Ringing increases by 75%.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "The carrier's Physical DMG increases by 10%.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Dreamwing casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Triggering this effect again will renew its duration.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Dreamwing's Active Skill deals 70% more DMG.", buffs: [], draft: true }
      ]
    ],
    "veronica-aegis": [
      [
        { kind: "active", to: "self", text: "Increases the carrier's Physical DMG by 10%.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true },
        { kind: "active", to: "self", text: "If the carrier has Searing Sight or Ember Mark, their Fire DMG increases by 10%.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Veronica: Aegis, with Scaled Rampart equipped, casts Piercing Judgment with Sin Mark or casts Torrential Blast for the first time after entering Execution, she will summon Scaled Rampart to launch a joint two-hit attack, dealing 1000% and 2000% Physical DMG respectively.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Base DMG of Blazing Desolation and Ruinous Ember increases by 20%.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Bone Resonance: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Scaled Rampart will split into two pieces and perform consecutive slashes, dealing 550% Physical DMG 4 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Scale Shock: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Scaled Rampart will immediately transform into a shield, dealing 2000% Physical DMG and pulling in enemies.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "This can block one attack within a short period of time.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "A successful block triggers a fan-shaped counterattack, dealing equivalent Physical DMG.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Scaled Rampart casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Duration resets every time it is triggered.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Scaled Rampart's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "kamui-aeternion": [
      [
        { kind: "active", to: "self", text: "Lionheart Rally: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Ignis will conjure a fireball and pull in enemies, dealing 650% Fire DMG 3 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Blazing Shroud: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Ignis will slash forward with its claws, dealing 425% Fire DMG 5 times.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Aeternion casts Ignited Radiance with Ignis equipped, he will summon Ignis to launch a joint attack, dealing 3 hits of 1000% Fire DMG each.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "When casting Flare Burst or Solar Poise, increases ATK by 25% for 8s. Duration resets every time it is triggered.", buffs: [{ stat: "ATK", value: 25 }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Fire DMG by 10%.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true },
        { kind: "conditional", to: "self", text: "If the carrier has the Plasma Beam effect, Plasma Beam DMG increases by 10%.", buffs: [{ stat: "Plasma Beam DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Ignis casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Duration resets every time it is triggered.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Ignis' Active Skills deal 70% more DMG.", buffs: [], draft: true }
      ]
    ],
    "karenina-effulgence": [
      [
        { kind: "active", to: "self", text: "Stellar Pulse: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Patrick will fire a barrage of beams and pull in enemies, dealing 650% Physical DMG 3 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Sunder Dash: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Patrick will charge at enemies, dealing 1000% Physical DMG twice.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Karenina: Effulgence casts Surge Breach with Patrick equipped, she will summon Patrick to launch a joint attack, dealing 937.5% Physical DMG 8 times.", buffs: [], draft: true },
        { kind: "conditional", to: "self", text: "While Karenina: Effulgence is in Ride the Rapids state, her ATK increases by 20% for 8s. Duration resets every time it is triggered.", buffs: [{ stat: "ATK", value: 20 }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Physical DMG by 10%.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true },
        { kind: "passive", to: "self", text: "Darkflow DMG increases by 10%.", buffs: [{ stat: "Darkflow DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Patrick casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Duration resets every time it is triggered.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Patrick's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "luna-oblivion": [
      [
        { kind: "active", to: "self", text: "Abyssal Breath: Nihil: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "enemy", text: "After casting, Guardrake will unleash Dragon Breath from above the target, dealing 750% Nihil DMG and slowing the enemy unit for 3s.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "During this, the target hit will take 250% Nihil DMG every second.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Furious Annihilation: Nihil: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Guardrake will take off and dive toward the target, dealing 1800% Nihil DMG.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Luna: Oblivion casts Incipient Retribution or Final Retribution with Guardrake equipped, she will summon Guardrake to launch a joint attack, dealing 2500% Nihil DMG.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "The overall amplification effect of Eclipse Points increases by 25%.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Nihil DMG by 10%.", buffs: [{ stat: "Nihil DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Guardrake casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Triggering this effect again will renew its duration.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Guardrake's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "nirvatia-dirge": [
      [
        { kind: "active", to: "self", text: "Raven Mandate: Nihil: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Morigan will unleash feathers to attack, dealing 250% Nihil DMG 8 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Winged Fragrance: Nihil: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Morigan will unleash a wind strike that pulls in enemies, dealing 250% Nihil DMG 8 times.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Nirvatia casts Hanging Phantom with Morigan equipped, she will summon Morigan to launch a joint attack, dealing 5 hits of 625% Nihil DMG each.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "When casting Fatal Kiss, increases ATK by 40% for 8s. Duration resets every time it is triggered.", buffs: [{ stat: "ATK", value: 40 }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Nihil DMG by 10%.", buffs: [{ stat: "Nihil DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Morigan casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Duration resets every time it is triggered.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Morigan's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "yuan-ye": [
      [
        { kind: "active", to: "self", text: "Loaded Charge - Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Tapping it will make Yuan Ye charge toward the target, dealing 500% Fire DMG.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "If Yuan Ye hits the enemy, it will knock the enemy again to deal 1000% Fire DMG and stun the enemy for 2s. Also causes Data Attack.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Feint Attack: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Tapping it will make Yuan Ye charge toward the target, dealing 250% Fire DMG.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "If Yuan Ye hits the enemy, it will knock the enemy again to deal 500% Fire DMG and stun the enemy for 5s. Also causes Data Attack.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Yuan Ye's carrier's Fire DMG increases by 10%", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Enemies stunned by Yuan Ye take 10% Extra DMG", buffs: [{ stat: "Extra DMG Bonus", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "After Yuan Ye casts a skill, its carrier's ATK increases by 25. Stacks up to 3 times", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 60.", buffs: [{ stat: "ATK", value: 60, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Yuan Ye's Active Skills deal 60% more damage.", buffs: [], draft: true }
      ]
    ],
    "noctua": [
      [
        { kind: "active", to: "self", text: "Radiative Shock - Barrier: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Tapping it will make Noctua fly one circle around the equipped character, dealing 800% Dark DMG to the enemies nearby while leaving a mark on them that deals 200% Dark DMG upon detonation.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "While this skill is being cast, Noctua grants the character Super Armor for 3s and a shield with capacity equal to 200% of the CUB's Attack for 10s. Also causes Data Attack.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Radiative Shock - Field: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Tapping it will make Noctua fly one circle around the equipped character, dealing 1000% Dark DMG to the enemies nearby while leaving a mark on them that deals 200% Dark DMG upon detonation.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "While this skill is being cast, Noctua grants the character Super Armor for 5s. Also causes Data Attack.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Dark DMG by 10%.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time the carrier hits the enemy with a Basic Attack, their ATK increases by 20 for 5s, stacking up to 4 times.", buffs: [{ stat: "ATK", value: 20, flat: true, max: 4 }], draft: true },
        { kind: "passive", to: "self", text: "Once this effect reaches max stack, triggering it again will renew its duration.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time the carrier casts a 3-Ping skill, their Extra DMG Bonus increases by 3% for 5s. Triggering this effect again will renew its duration.", buffs: [{ stat: "Extra DMG Bonus", value: 3 }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 60.", buffs: [{ stat: "ATK", value: 60, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Noctua's Active Skills deal 60% more damage.", buffs: [], draft: true }
      ]
    ],
    "seeshell": [
      [
        { kind: "active", to: "self", text: "Grenade Carnival: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Tapping it will make Seeshell expand its shells to launch 1 grenade from the turret.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Each time Seeshell fires a grenade, there is a 78% chance to fire 1 additional grenade, up to a total of 9 grenades.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Each grenade deals 250% AOE Ice DMG and slows the enemies it hits.", buffs: [], draft: true },
        { kind: "active", to: "enemy", text: "Hitting an enemy again will renew the slow duration.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "The grenades also cause Data Attack.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Rapid Quartet: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Tapping it will make Seeshell expand its shells to launch 4 grenades from the turret, dealing 1000% AOE Ice DMG in total and slowing the enemies hit for 5s. Also causes Data Attack.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Ice DMG by 10%.", buffs: [{ stat: "Ice DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "After the carrier obtains 8 basic Signal Orbs, they will gain one extra basic Orb the next time they gain a basic Orb. 1.4s cooldown.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time the carrier makes a 3-Ping, their Extra DMG Bonus increases by 4% for 5s, stacking up to 3 times.", buffs: [{ stat: "Extra DMG Bonus", value: 4, max: 3 }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 60.", buffs: [{ stat: "ATK", value: 60, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Seeshell's Active Skills deal 60% more damage.", buffs: [], draft: true }
      ]
    ],
    "lingya": [
      [
        { kind: "active", to: "self", text: "Precise Volt Charge: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "enemy", text: "After casting, Lingya will shoot an electric ball that flies in a straight line at medium speed, dealing 800% Lightning DMG to hit enemies and applying Charge to them.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Lingya will accumulate 10% of the Lightning DMG its carrier has dealt to them.", buffs: [], draft: true },
        { kind: "active", to: "enemy", text: "Once the accumulated DMG reaches 12000 or has lasted 5s, Lingya inflicts the accumulated DMG on the enemy.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Wild Volt Charge: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "enemy", text: "After casting, Lingya will shoot an electric ball that flies at high speed and explodes when hitting the enemy, dealing 1200% Lightning DMG and applying Charge to them.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Lingya will accumulate 10% of the Lightning DMG its carrier has dealt to them.", buffs: [], draft: true },
        { kind: "active", to: "enemy", text: "Once the accumulated DMG reaches 12000 or has lasted 5s, Lingya inflicts the accumulated DMG on the enemy.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Lightning DMG by 10%.", buffs: [{ stat: "Lightning DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "The carrier's ATK increases by 30 for 5s after pinging basic Signal Orbs 3 times.", buffs: [{ stat: "ATK", value: 30, flat: true }], draft: true },
        { kind: "passive", to: "self", text: "It can be stacked up to 2 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After it reaches max stacks, the duration will refresh whenever it is triggered.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "The next switched-in member will gain an extra Blue Orb.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "After performing Lingya's Active Skills, the next switched-in member's Extra DMG Bonus will increase by 8% for 8s.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 60.", buffs: [{ stat: "ATK", value: 60, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Lingya's Active Skills deal 60% more damage.", buffs: [], draft: true }
      ]
    ],
    "thorny": [
      [
        { kind: "active", to: "self", text: "Needle Gyro Orb: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Upon casting, Thorny will dash toward the enemy.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "On hit, Thorny will spin attack 10 times with each time dealing 100% Physical DMG to the enemy.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Piercing Field: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Upon casting, Thorny will dash toward the enemy and shoot needles at other enemies around, dealing 500% Physical DMG and gaining a shield equal to 10% of the carrier's max HP for 2s.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Each time a needle hits an enemy, Thorny's next attack will gain 15% Extra DMG (up to 75%).", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Thorny will mark an enemy upon dealing DMG to the enemy via an Active Skill.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "When the marked enemy receives DMG, the mark will be removed and the enemy will take Physical DMG equal to 200% of the carrier's ATK.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "The effect can only be triggered once every 2s.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Physical DMG by 10%.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Thorny casts an Active Skill, the carrier's ATK increases by 5% for 5s. Triggering this effect again will renew its duration.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 60.", buffs: [{ stat: "ATK", value: 60, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Thorny's Active Skills deal 60% more damage.", buffs: [], draft: true }
      ]
    ],
    "toniris": [
      [
        { kind: "active", to: "self", text: "Awakening Flash: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Tapping it will make Toniris charge forward, dealing 1500% Lightning DMG and pulling the enemies toward its charging path, while inflicting them with Explosion for 8s.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Lightning attacks can detonate the Explosion and cause 600% AOE Lightning DMG.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Also causes Advanced Data Attack.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Surging Thunderbolt: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After tapping it, Toniris and the character in control will charge forward together, dealing 1500% Lightning DMG and pulling the enemies toward its charging path, while inflicting them with Explosion for 8s.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Lightning attacks can detonate the Explosion and cause 600% AOE Lightning DMG.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "The equipped character is invincible while charging with Toniris.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Also causes Advanced Data Attack.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "The skill damage of Bianca: Veritas' Critical Moment increases by 12.5%.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time the carrier deals Lightning DMG, their Lightning DMG increases by 5% for 8s, stacking up to 2 times. Triggering this effect again will renew its duration.", buffs: [{ stat: "Lightning DMG", value: 5, max: 2 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "After Toniris casts a skill, its carrier gains 40 Attack, up to 3 stacks.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Toniris' Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "frost-oath": [
      [
        { kind: "active", to: "self", text: "Landing Stomp: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "enemy", text: "Upon casting, Frost Oath will stomp from above, dealing 750% Physical DMG and applying Rigidity to the target and generate a Snowthorn Forest field, dealing 125% Physical DMG for 8s. Adds Advanced Data ATK.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Rigidity: Immobilizes the enemy for 2s.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Empowered Strike: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Upon casting, Frost Oath will defend the active character, blocking attacks for 0.3s and stomping the enemy, dealing 500% Physical DMG and 1000% Physical DMG upon a successful block.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Applies Rigidity to the target and generate a Snowthorn Forest field, dealing 125% Physical DMG for 8s. Adds Advanced Data ATK.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Rigidity: Immobilizes the enemy for 2s.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "enemy", text: "Rosetta: Rigor summons the Forest Guard to perform a clustered attack when she charges the Low/Mid-power Electromagnetic Cannon, dealing 100%/100% Physical DMG to enemies in front, and slow down the enemies.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Unleashing the Wide-area Electromagnetic Cannon will summon the Forest Guard to fire a volley on the target's location in a large area, dealing 2000% Physical DMG.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Physical DMG dealt by characters in the Snowthorn Forest field increases by 7.5%.", buffs: [{ stat: "Physical DMG", value: 7.5 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "After Forst Oath casts a skill, its carrier gains 110 ATK for 8s.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Frost Oath's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "nitor": [
      [
        { kind: "active", to: "self", text: "Blazing Blitz: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Nitor will rush toward the enemy, attack with continuous swiping and trigger one explosion, dealing 1500% Fire DMG.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Flare Spark: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, the character will retreat, while commanding Nitor to attack nearby enemies with continuous swiping and trigger one explosion, dealing 1500% Fire DMG.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Karenina: Ember is in Heat Enhanced State, Extra DMG increases by 30%.", buffs: [{ stat: "Extra DMG Bonus", value: 30 }], draft: true },
        { kind: "active", to: "self", text: "When the Drone Support's laser-shooting drone is on the field, Flare Spark/Blazing Blitz will trigger extra laser shots, dealing 1500% Fire DMG.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time the carrier deals Fire DMG, their Fire DMG increases by 5% for 8s, stacking up to 2 times. Triggering this effect again will renew its duration.", buffs: [{ stat: "Fire DMG", value: 5, max: 2 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "After Nitor casts a skill, its carrier gains 40 ATK, up to 3 stacks.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Nitor's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "chrome-glory": [
      [
        { kind: "active", to: "self", text: "Azure Blast: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Boreas will fly toward the enemy to deal 750% Ice DMG and apply a Weakness Mark on the target that increases the Extra DMG Bonus by 3% for 8s upon taking Ice DMG. Triggering this effect again will renew its duration.", buffs: [{ stat: "Extra DMG Bonus", value: 3 }, { stat: "Ice DMG", value: 3 }], draft: true },
        { kind: "active", to: "self", text: "Frigid Wings: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Boreas will fly toward the enemy along with the carrier to deal 750% Ice DMG and apply a Weakness Mark on the target that increases the Extra DMG Bonus by 3% for 8s upon taking Ice DMG. Triggering this effect again will renew its duration.", buffs: [{ stat: "Extra DMG Bonus", value: 3 }, { stat: "Ice DMG", value: 3 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Upon activating Frost Spirit, Chrome: Glory receives Boreas's enhancement, gaining 30% more Basic Attack DMG.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Boreas will also continuously create frost hawks that fly toward the enemy for 8s, dealing Ice DMG equal to 500% of Chrome: Glory's ATK.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "When Condensed Frost is triggered, Boreas will also cast Azure Blast. Cooldown: 2.5s.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Ice DMG by 10%.", buffs: [{ stat: "Ice DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Boreas casts an active skill, the carrier's ATK increases by 5% for 8s. Triggering this effect again will renew its duration.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Boreas's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "jet-jaeger": [
      [
        { kind: "active", to: "self", text: "Earthshattering Driller: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Upon casting, Jet Jaeger will charge toward the target, pulling in surrounding enemies and performing a spinning slash that deals 1500% Fire DMG.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "If Nanami: Starfarer triggers branch attacks during its spinning slash, it will launch a claw attack to deal 250% Fire DMG.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Flaming Slash: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Upon casting, Jet Jaeger charges toward the target and performs a spinning slash, dealing 1000% Fire DMG and causing a Gaping Wound that deals Fire DMG equal to 100% of Jet Jaeger's ATK every second for 8s. (Triggering this effect again will renew its duration.) If Nanami: Starfarer performs any Branch Attacks during the Spinning Slash, Jet Jaeger will launch an extra Claw Attack, dealing 600% Fire DMG.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Successful Claw Attacks will end the Gaping Wound effect immediately, dealing DMG depending on the remaining duration.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Jet Jaeger fires homing lasers alongside Nanami: Starfarer when she enters Slide Mode, dealing 50% Fire DMG.", buffs: [], draft: true },
        { kind: "conditional", to: "self", text: "Fire DMG Bonus will increase by 5% during \"Thunderer\" Mode.", buffs: [{ stat: "Fire DMG", value: 5 }], draft: true },
        { kind: "conditional", to: "self", text: "Jet Jaeger will cast Earthshattering Driller/Flaming Slash during \"Bzzz\" Mode, dealing 500% Fire DMG.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Fire DMG by 10%.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Jet Jaeger casts an Active Skill, the carrier's ATK increases by 5% for 8s. Triggering this effect again will renew its duration.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Jet Jaeger's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "moonhopper": [
      [
        { kind: "active", to: "self", text: "Supergravity Eclipse: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Upon casting, Moonhopper will teleport into the air and smash to the ground, interrupting enemy skills, dealing 1000% Dark DMG, and creating an Anti-gravity Field that deals 100% Dark DMG to all enemies inside every 0.5s for 4s.", buffs: [], draft: true },
        { kind: "active", to: "enemy", text: "Enemies inside the Anti-gravity field will be slowed down and unable to use their skills.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Super Moonfall Field: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Upon casting, Moonhopper will teleport into the air and smash to the ground, interrupting enemy skills, dealing 1000% Dark DMG, and creating an Anti-gravity Field that deals 500% Dark DMG upon its creation.", buffs: [], draft: true },
        { kind: "active", to: "enemy", text: "The Anti-gravity Field lasts 2s, in which enemies will be slowed down and unable to use their skills.", buffs: [], draft: true }
      ],
      [
        { kind: "conditional", to: "self", text: "When Karenina: Scire performs her Signature Move while carrying Moonhopper, Moonhopper will be swung to the enemy, increasing the Signature Move's Base DMG Bonus by 100%.", buffs: [], draft: true },
        { kind: "conditional", to: "self", text: "While Karenina: Scire is charging up by holding the Basic Attack button, Moonhopper will pull in surrounding enemies and unleash Super Moonfall Field.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Dark DMG by 10%.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Moonhopper casts an Active Skill, the Extra DMG Bonus of the carrier's Signature Move increases by 5%. Can be stacked up to 3 times.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Moonhopper's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "shimmer": [
      [
        { kind: "active", to: "self", text: "Swirl Blast: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "enemy", text: "After casting, Shimmer will dash toward the target for 1000% Physical DMG and pull in the enemies with a beam to inflict 500% Physical DMG on enemies within range using its laser cannon.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Gliding Barrage: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Shimmer will dash toward the target, deal 1000% Physical DMG, and shoot 3 laser beams, with each laser beam dealing 500% Physical DMG to enemies within range.", buffs: [], draft: true }
      ],
      [
        { kind: "conditional", to: "self", text: "When Bianca: Stigmata is carrying Shimmer and Luminous Realm is activated, CRIT DMG increases by 50%; Base DMG of Sword Dance in Sword Form increases by 30%; Bianca: Stigmata's upward thrust attack will summon Shimmer to cast its basic Active Skill for a combination strike.", buffs: [{ stat: "CRIT DMG", value: 50 }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Physical DMG by 10%.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Shimmer casts an Active Skill, the carrier's ATK increases by 75. Can be stacked up to 2 times.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Shimmer's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "lee-hyperreal": [
      [
        { kind: "active", to: "self", text: "Downward Punch: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Punchy will open a portal and then quickly throw an Ultralimit Punch downward, dealing 1750% Fire DMG to all enemies across the screen.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Upward Punch: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Punchy will open a portal and then quickly throw an Ultralimit Punch upward, dealing 500% Fire DMG 5 times to enemies in a small area.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Lee: Hyperreal is equipped with Punchy, the Base DMG of Hypermatrix Strike and Collapsing Realm increases by 25%.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Casting Realm Travel or Retribution will summon Punchy to throw a Downward Punch to assist Lee, dealing damage based on the Skill Level of Punchy's Active Skill Downward Punch.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Fire DMG by 10%.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Punchy casts an Active Skill, the carrier's ATK increases by 120 for 8s.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Punchy's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "rainbow": [
      [
        { kind: "active", to: "self", text: "Refraction Siphon: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Rainbow will swim to the target, pull enemies within range, and deal 500% Ice DMG.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Then, Rainbow will unleash a dazzling energy explosion, dealing 1000% Ice DMG to enemies within range.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Ripple Dash: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Rainbow will swiftly swim forward and deal 325% Ice DMG to the enemies ahead 3 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Then, Rainbow will immediately return and deal 450% Ice DMG to the enemies on the path 3 times.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Ayla: Kaleido casts Pure Color: Theme Emphasis or Color Mix: Clash of Concepts with Rainbow equipped, Base DMG will increase by 30%, and Rainbow will pull nearby enemies and deal 100% Ice DMG 3 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Casting Vibrant Brushstroke will increase her Base DMG by 30% and summon Rainbow to assist with its basic Active Skill. Cooldown: 2s.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Ice DMG by 10%.", buffs: [{ stat: "Ice DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Rainbow casts an Active Skill, the carrier's Extra DMG Bonus increases by 4%. Can be stacked up to 3 times.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Rainbow's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "motorbolt": [
      [
        { kind: "active", to: "self", text: "Thunder Surge: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Motorbolt will rush to the enemy and bump the target, dealing 450% Lightning DMG and leaving behind a Pulling Current that keeps pulling enemies within range and deals 350% Lightning DMG 3 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Wheel Drift: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Motorbolt will rush to the enemy and drift, knocking enemies within range airborne and dealing 2000% Lightning DMG.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "When Motorbolt is equipped by Lucia: Crimson Weave, it will enter Standby Mode upon casting the Active Skill.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Afterward, Lucia: Crimson Weave will ride Motorbolt upon casting Resolute Blow with the kodachi, sprinting to the target before pulling enemies within range and knocking them airborne.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Motorbolt deals 500% Lightning DMG to the enemies within range during so.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Lucia: Crimson Weave casts Unquenchable Flare with Motorbolt equipped, Base DMG increases by 100%.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Casting Weave: Splashing Thunder will summon Motorbolt to assist with its basic Active Skill. Cooldown: 8s.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Lightning DMG by 10%.", buffs: [{ stat: "Lightning DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Motorbolt casts an Active Skill, the carrier's ATK increases by 5% for 8s. Triggering this effect again will renew its duration.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Motorbolt's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "no21-feral": [
      [
        { kind: "active", to: "self", text: "Fangs Crash: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Hades Fangs will dash forward and leap up, penetrating and knocking away the enemies on the path while dealing 850% Lightning DMG 3 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Ion Realm: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "enemy", text: "After casting, Hades Fangs will spin in mid-air and slam the enemy, dealing 500% Lightning DMG and applying Rigidity to the enemy.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Generates a purple lightning area on hit that lasts for 2.4s and deals 75% Lightning DMG to the enemies in it once every 0.2s.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Rigidity: Immobilizes the enemy for 2s.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When No. 21: Feral casts Dusk Fluorescence and Sky-ripping Arcflash with Hades Fangs, the Base DMG will increase by 30%.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Casting Dusk Fluorescence will summon Hades Fangs to assist, dealing 2000% Lightning DMG. Cooldown: 6s.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Lightning DMG by 10%.", buffs: [{ stat: "Lightning DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Hades Fangs casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Triggering this effect again will renew its duration.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Hades Fangs' Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "dawn-chorus": [
      [
        { kind: "active", to: "self", text: "Night Laser: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Dawn Chorus will fire a laser at the enemy, dealing 1500% Physical DMG.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Flash Assault: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Dawn Chorus will charge toward the enemy from a distance in mid-air, dealing 1250% Physical DMG while granting the equipped character Super Armor for 3s and Shield equal to 200% of the CUB's ATK for 10s.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Alisa: Echo casts Signature - Celestial Edge with Dawn Chorus equipped, CRIT DMG will increase by 75%.", buffs: [{ stat: "CRIT DMG", value: 75 }], draft: true },
        { kind: "active", to: "self", text: "Casting Imprisoning Co-Strike and Soulbreaking Co-Strike will summon Dawn Chorus to launch a joint attack, dealing 2500% Physical DMG.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Physical DMG by 10%.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Dawn Chorus casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Triggering this effect again will renew its duration.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Dawn Chorus' Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "cetus": [
      [
        { kind: "active", to: "self", text: "Terrifying Vortex: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "enemy", text: "After casting, Cetus will leap up, dive to the target location, and generate a vortex, dealing 1600% Dark DMG and applying Rigidity.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Rigidity: Immobilizes the enemy for 2s.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Raging Waves: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Cetus will swim toward the enemy, swing its tail, and backflip, generating waves behind the target, dealing 1750% Dark DMG, and pushing the enemy to the character.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Lamia: Lost Lullaby casts Signature - Sunken Finale with Cetus equipped, Base DMG will increase by 80%.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Casting Blue Orb Skill - Ocean Break and Basic Attack - Abyssal Currents will summon Cetus to launch a joint attack, dealing 2500% Dark DMG.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Dark DMG by 10%.", buffs: [{ stat: "Dark DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Cetus casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Triggering this effect again will renew its duration.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Cetus' Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "ishmael-parhelion": [
      [
        { kind: "active", to: "self", text: "Shooting Comet: Nihil: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Diamaton will crash into the target, dealing 2000% Nihil DMG once.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Eclipse Crash: Nihil: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Diamaton will pull in nearby enemies and smash from above, dealing 1800% Nihil DMG once.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Ishmael: Parhelion casts the 4th hit of Phantom Annihilation with Diamaton equipped, she will summon Diamaton to launch a joint attack, dealing 500% Nihil DMG 6 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "When gaining the Collapse Mark, increases ATK by 40% for 5s. Duration resets every time it is triggered.", buffs: [{ stat: "ATK", value: 40 }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Nihil DMG by 10%.", buffs: [{ stat: "Nihil DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Diamaton casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Duration resets every time it is triggered.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Diamaton's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "chaos": [
      [
        { kind: "active", to: "self", text: "Thousandfold Dimension: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Tiamat appears near the target and circles around it, summoning powerful winds to gather enemies together and dealing 3 instances of 600% Nihil DMG.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Radiant Descent: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Tiamat dives down to the side of the target, spreads her wings, and fires light projectiles, dealing 6 instances of 310% Nihil DMG.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "After Chaos casts Enlighten All Ages or Blissful Liberation with Tiamat equipped, Tiamat will fly alongside her to launch a joint attack, dealing 1 instance of 3000% Nihil DMG.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Meanwhile, Base DMG of I Among All Things increases by 10%.", buffs: [], draft: true },
        { kind: "conditional", to: "self", text: "If Sealed Words was cast, Base DMG of Follow-up Attacks additionally increases by 17%.", buffs: [], draft: true },
        { kind: "conditional", to: "self", text: "If Arrival of Fate was cast, Base DMG of Follow-up Attacks additionally increases by 20%.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Nihil DMG by 10%.", buffs: [{ stat: "Nihil DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Tiamat casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Repeated triggers refresh the duration.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Tiamat's Active Skills deal 70% more DMG.", buffs: [], draft: true }
      ]
    ],
    "qu-shukra": [
      [
        { kind: "active", to: "self", text: "Emerald Wings: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Huiyu will quickly dive to the target and hover around them, dealing 1500% Ice DMG and pulling in nearby enemies.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Chilling Plumes: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Huiyu will teleport above the target, spreading its wings and summoning ice spikes before the target.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Then, Huiyu will flap its wings to launch ice spikes, dealing 600% Ice DMG 3 times.", buffs: [], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "When Qu: Shukra casts Will Bearer or Mountain Caller with Huiyu equipped, her ATK will increase by 30% for 5s.", buffs: [{ stat: "ATK", value: 30 }], draft: true },
        { kind: "active", to: "self", text: "When Enthronement begins, she will summon Huiyu to launch a joint attack, dealing 2500% Ice DMG.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Ice DMG by 10%.", buffs: [{ stat: "Ice DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Huiyu casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Triggering this effect again will renew its duration.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Huiyu's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ],
    "vergil": [
      [
        { kind: "active", to: "self", text: "Blistering: Physical: After pinging a total of 6 basic Signal Orbs, the Netherworld Arm button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "If the carrier is not Vergil, after casting, the Netherworld Arm will deal 250% Physical DMG 8 times with Blistering Blades.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "If the carrier is Vergil, the Netherworld Arm will enhance Devil Hunter Skill - Blistering/Heavy Rain Blades and Devil Hunter Skill - Storm/Spiral Blades.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Heavy Rain: Physical: After pinging a total of 6 basic Signal Orbs, the Netherworld Arm button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "If the carrier is not Vergil, after casting, the Netherworld Arm will deal 360% Physical DMG 5 times and slow the enemy down with Heavy Rain Blades.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "If the carrier is Vergil, the Netherworld Arm will enhance Devil Hunter Skill - Blistering/Heavy Rain Blades and Devil Hunter Skill - Storm/Spiral Blades.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Judgment Cut End's Base DMG increases by 50%.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Upon entering the battlefield for the first time or casting Judgment Cut End, Mirage Blades can get ready for a joint attack through Sin Devil Trigger.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Upon casting Million Stab/Yamato Combo's triple slash, Mirage Blades will cast Blistering, dealing 375% Physical DMG 8 times.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Upon casting Judgment Cut/Uppercut/Beowulf Combo's 5th hit, Mirage Blades will cast Heavy Rain, dealing 600% Physical DMG 5 times.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Physical DMG by 10%.", buffs: [{ stat: "Physical DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "After casting Mirage Blades' Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s. Duration resets every time it is triggered.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Vergil will also trigger this effect when casting Devil Hunter Skill - Blistering/Heavy Rain Blades and Devil Hunter Skill - Storm/Spiral Blades.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "conditional", to: "self", text: "If the carrier is not Vergil, Mirage Blades' Active Skills deal 70% more damage.", buffs: [], draft: true },
        { kind: "conditional", to: "self", text: "If the carrier is Vergil, Base DMG of Devil Hunter Skill - Blistering/Heavy Rain Blades and Devil Hunter Skill - Storm/Spiral Blades increases by 70%.", buffs: [], draft: true }
      ]
    ],
    "dante": [
      [
        { kind: "active", to: "self", text: "Cavaliere - Full Throttle - Fire: After pinging a total of 6 basic Signal Orbs, the Netherworld Arm button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Cavaliere will charge the enemy, dealing 1050% Fire DMG twice.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "Cavaliere - Air Spin - Fire: After pinging a total of 6 basic Signal Orbs, the Netherworld Arm button will become available.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "After casting, Cavaliere will pull in nearby enemies, dealing 650% Fire DMG 3 times.", buffs: [], draft: true }
      ],
      [
        { kind: "conditional", to: "self", text: "When Dante carries Cavaliere, tap the Netherworld Arm button that is not charged to release Cavaliere while summoning Conjured Swords to attack the enemy.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "The first tap will cast Cavaliere - Redline, which will be regarded as Stinger and deal 100% of the skill's Fire DMG.", buffs: [], draft: true },
        { kind: "conditional", to: "self", text: "Tapping the button during Cavaliere - Redline will cast Cavaliere - Aerial Slash, which will be regarded as Million Stab and deal 160% of the skill's Fire DMG.", buffs: [], draft: true },
        { kind: "conditional", to: "self", text: "Tapping Basic Attack during Aerial Slash will cast Cavaliere - Aerial Combo, which will be regarded as DSD Combo and deal 65% of the skill's Fire DMG.", buffs: [], draft: true },
        { kind: "passive", to: "self", text: "Base DMG of SDT - Sin Inferno and SDT - Final Judgement increases by 125%.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's Fire DMG by 10%.", buffs: [{ stat: "Fire DMG", value: 10 }], draft: true },
        { kind: "conditional", to: "self", text: "If the carrier has the Ignition Mark, Ignition DMG increases by 10%.", buffs: [{ stat: "Ignition DMG", value: 10 }], draft: true }
      ],
      [
        { kind: "active", to: "self", text: "Each time Cavaliere casts an Active Skill, the carrier's Extra DMG Bonus increases by 5% for 8s.", buffs: [], draft: true },
        { kind: "active", to: "self", text: "The duration resets every time it is triggered.", buffs: [], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Increases the carrier's ATK by 100.", buffs: [{ stat: "ATK", value: 100, flat: true }], draft: true }
      ],
      [
        { kind: "passive", to: "self", text: "Cavaliere's Active Skills deal 70% more damage.", buffs: [], draft: true }
      ]
    ]
  },
  class: {
    "Adelyde: Anabasis": [
      { kind: "active", to: "team", text: "All switched-in members gain 20% ATK and a 20% DMG Bonus matching the Overlinker's damage type for 10s.", buffs: [{ stat: "ATK", value: 20 }, { stat: "Element DMG", value: 20 }] },
      { kind: "conditional", to: "team", text: "If the team carries the Ultima Slash effect, Adelyde's damage type is treated as Physical for this bonus.", buffs: [{ stat: "Physical DMG", value: 20 }] },
      { kind: "conditional", to: "team", text: "If the team has only one character across the Support, Amplifier, and Overlinker classes, triggering Matrix with any team members grants Overlink Ascension for 4s.", buffs: [] },
      { kind: "conditional", to: "team", text: "While Overlink Ascension is active, the team's Dark DMG Boost (All Sources) increases by 25%.", buffs: [{ stat: "Dark DMG", value: 25 }] },
      { kind: "conditional", to: "team", text: "If the team carries the Ultima Slash effect, the team's Physical DMG Boost (All Sources) increases by 25% instead.", buffs: [{ stat: "Physical DMG", value: 25 }] }
    ],
    "Bianca: Crepuscule": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Chaos": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] },
      { kind: "passive", to: "team", text: "Elemental Resistance Reduction and Elemental DMG Bonus effects applied by team members are converted into All Elemental Resistance Reduction and All Elemental DMG Bonus effects, respectively.", buffs: [] },
      { kind: "conditional", to: "team", text: "When Chaos is in the team, if exactly one of the other members is a non-Nihil-type character, and is not an Attacker, Annihilator, or Vanguard, that character gains the Nihil’s Blessing effect: They are treated as a Nihil-type character, and all Elemental DMG they deal is converted into Nihil DMG.", buffs: [] },
      { kind: "conditional", to: "team", text: "Their Base DMG efficiency against Equilibrium Field increases to 200%. 6 seconds after entry, that character enters Fading Wish State, reducing their DMG dealt by 40%. 10 seconds after entry, that character transitions into Dimming Mercy State, reducing their DMG dealt by 60%.", buffs: [] },
      { kind: "conditional", to: "team", text: "Leaving the field clears these States.", buffs: [] }
    ],
    "Hanying: Solacetune": [
      { kind: "active", to: "enemy", text: "Attacks reduce the target's Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] }
    ],
    "Helentine: Lacrimosa": [
      { kind: "active", to: "team", text: "All switched-in members gain an extra 20% ATK and 20% Elemental DMG Bonus of the Amplifier's element for 10s.", buffs: [{ stat: "ATK", value: 20 }, { stat: "Element DMG", value: 20 }] },
      { kind: "conditional", to: "team", text: "If the team has the Glaciation effect, Helentine: Lacrimosa's corresponding element will be regarded as Ice.", buffs: [{ stat: "Ice DMG", value: 20 }] }
    ],
    "Kamui: Aeternion": [
      { kind: "active", to: "enemy", text: "Attacks reduce targets' Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] },
      { kind: "conditional", to: "enemy", text: "- When any team member triggers Matrix, gains Hypermatrix Deduction for 4s.", buffs: [] },
      { kind: "conditional", to: "enemy", text: "During Hypermatrix Deduction, this effect is enhanced to 30% when caused by Breaker Omniframes.", buffs: [{ stat: "Extra DMG Reduction", value: -30 }] }
    ],
    "Karenina: Effulgence": [
      { kind: "active", to: "enemy", text: "Attacks reduce targets' Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] },
      { kind: "conditional", to: "enemy", text: "- When any team member triggers Matrix, gains Hypermatrix Deduction for 4s.", buffs: [] },
      { kind: "conditional", to: "enemy", text: "During Hypermatrix Deduction, this effect is enhanced to 30% when caused by Breaker Omniframes.", buffs: [{ stat: "Extra DMG Reduction", value: -30 }] }
    ],
    "Kurumi Tokisaki": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Leia: Fortunaster": [
      { kind: "active", to: "enemy", text: "Attacks reduce targets' Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] },
      { kind: "conditional", to: "enemy", text: "- When any team member triggers Matrix, gains Hypermatrix Deduction for 4s.", buffs: [] },
      { kind: "conditional", to: "enemy", text: "During Hypermatrix Deduction, this effect is enhanced to 30% when caused by Breaker Omniframes.", buffs: [{ stat: "Extra DMG Reduction", value: -30 }] }
    ],
    "Lilith: Daemonissa": [
      { kind: "active", to: "team", text: "All switched-in members gain an extra 20% ATK and 20% Elemental DMG Bonus of the Amplifier's element for 10s.", buffs: [{ stat: "ATK", value: 20 }, { stat: "Element DMG", value: 20 }] },
      { kind: "conditional", to: "team", text: "When there is the Joker's Mark, Lilith: Daemonissa's corresponding element will be regarded as Lightning.", buffs: [{ stat: "Lightning DMG", value: 20 }] }
    ],
    "Liv: Limpidity": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Lucia: Inverse Crown": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Lucia: Pyroath": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Luna: Oblivion": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] },
      { kind: "passive", to: "team", text: "Elemental Resistance Reduction and DMG Increase applied by any member will become universally effective for all elements.", buffs: [] }
    ],
    "Nanami: Startrail": [
      { kind: "active", to: "enemy", text: "Attacks reduce the target's Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] }
    ],
    "Nirvatia: Dirge": [
      { kind: "active", to: "team", text: "All switched-in members gain an extra 20% ATK and 20% Elemental DMG Bonus of the Amplifier's element for 10s.", buffs: [{ stat: "ATK", value: 20 }, { stat: "Element DMG", value: 20 }] }
    ],
    "Rosetta: Arete": [
      { kind: "active", to: "enemy", text: "Attacks reduce targets' Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] },
      { kind: "conditional", to: "enemy", text: "- When any team member triggers Matrix, gains Hypermatrix Deduction for 4s.", buffs: [] },
      { kind: "conditional", to: "enemy", text: "During Hypermatrix Deduction, this effect is enhanced to 30% when caused by Breaker Omniframes.", buffs: [{ stat: "Extra DMG Reduction", value: -30 }] }
    ],
    "Selena: Pianissimo": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Teddy: Spectre": [
      { kind: "active", to: "team", text: "All switched-in members gain an extra 20% ATK and 20% Elemental DMG Bonus of the Amplifier's element for 10s, as well as an extra 20% Raydiance DMG for 10s.", buffs: [{ stat: "ATK", value: 20 }, { stat: "Element DMG", value: 20 }, { stat: "Raydiance DMG", value: 20 }] }
    ],
    "Vera: Geiravor": [
      { kind: "active", to: "team", text: "All switched-in members gain an extra 20% ATK and 20% Elemental DMG Bonus of the Amplifier's element for 10s.", buffs: [{ stat: "ATK", value: 20 }, { stat: "Element DMG", value: 20 }] },
      { kind: "conditional", to: "team", text: "If there is at least 1 Darkflow stack, Vera: Geiravor’s corresponding element will be regarded as Dark.", buffs: [{ stat: "Dark DMG", value: 20 }] }
    ],
    "Veronica: Aegis": [
      { kind: "active", to: "team", text: "All switched-in members gain an extra 20% ATK and 20% Elemental DMG Bonus of the Amplifier's element for 10s.", buffs: [{ stat: "ATK", value: 20 }, { stat: "Element DMG", value: 20 }] },
      { kind: "conditional", to: "team", text: "If the team has the Ignition effect, Veronica: Aegis' corresponding element will be regarded as Fire.", buffs: [{ stat: "Fire DMG", value: 20 }] }
    ],
    "Wanshi: Lucid Dreamer": [
      { kind: "active", to: "enemy", text: "Attacks reduce the target's Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] }
    ],
    "Watanabe: Epitaph": [
      { kind: "active", to: "enemy", text: "Attacks reduce the target's Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] }
    ],
    "Lucia: Lotus": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Liv: Eclipse": [
      { kind: "passive", to: "self", text: "Healing amount increases by 20%.", buffs: [] }
    ],
    "Lee: Palefire": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Kamui: Bastion": [
      { kind: "active", to: "enemy", text: "Attacks reduce the target's Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] }
    ],
    "Nanami: Storm": [
      { kind: "active", to: "enemy", text: "Attacks reduce the target's Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] }
    ],
    "Bianca: Zero": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Karenina: Blast": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Watanabe: Nightblade": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Liv: Lux": [
      { kind: "passive", to: "self", text: "Healing amount increases by 20%.", buffs: [] }
    ],
    "Lucia: Dawn": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Ayla: Brilliance": [
      { kind: "active", to: "enemy", text: "Attacks reduce the target's Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] }
    ],
    "Lee: Entropy": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Liv: Luminance": [
      { kind: "passive", to: "self", text: "Healing amount increases by 20%.", buffs: [] }
    ],
    "Kamui: Tenebrion": [
      { kind: "active", to: "enemy", text: "Attacks reduce the target's Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] }
    ],
    "Karenina: Ember": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Nanami: Pulse": [
      { kind: "active", to: "enemy", text: "Attacks reduce the target's Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] }
    ],
    "Lucia: Crimson Abyss": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Watanabe: Astral": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Bianca: Veritas": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Sophia: Silverfang": [
      { kind: "passive", to: "self", text: "Healing amount increases by 20%.", buffs: [] }
    ],
    "Chrome: Arclight": [
      { kind: "active", to: "enemy", text: "Attacks reduce the target's Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] }
    ],
    "Lucia: Plume": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Vera: Rozen": [
      { kind: "passive", to: "self", text: "Healing amount increases by 20%.", buffs: [] }
    ],
    "Camu: Crocotta": [
      { kind: "active", to: "self", text: "Gains 20% Extra DMG Bonus and a shield that absorbs DMG up to 20% of max HP for 10s when the character is deployed.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Rosetta: Rigor": [
      { kind: "active", to: "enemy", text: "Attacks reduce the target's Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] }
    ],
    "Qu: Pavo": [
      { kind: "active", to: "self", text: "Gains 20% Extra DMG Bonus and a shield that absorbs DMG up to 20% of max HP for 10s when the character is deployed.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Changyu: Qilin": [
      { kind: "active", to: "enemy", text: "Attacks reduce the target's Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] }
    ],
    "Luna: Laurel": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "2B": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "9S": [
      { kind: "passive", to: "self", text: "Healing amount increases by 20%.", buffs: [] }
    ],
    "A2": [
      { kind: "active", to: "enemy", text: "Attacks reduce the target's Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] }
    ],
    "Wanshi: Hypnos": [
      { kind: "passive", to: "self", text: "Healing amount increases by 20%.", buffs: [] }
    ],
    "Selena: Tempest": [
      { kind: "active", to: "self", text: "Gains 20% Extra DMG Bonus and a shield that absorbs DMG up to 20% of max HP for 10s when the character is deployed.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Chrome: Glory": [
      { kind: "active", to: "enemy", text: "Attacks reduce the target's Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] }
    ],
    "No.21: XXI": [
      { kind: "active", to: "enemy", text: "Attacks reduce the target's Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] }
    ],
    "Vera: Garnet": [
      { kind: "active", to: "enemy", text: "Attacks reduce the target's Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] }
    ],
    "Roland: Flambeau": [
      { kind: "active", to: "self", text: "Gains 20% Extra DMG Bonus and a shield that absorbs DMG up to 20% of max HP for 10s when the character is deployed.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Liv: Empyrea": [
      { kind: "active", to: "team", text: "All switched-in members gain an extra 10% ATK and 10% Elemental DMG Bonus of the Amplifier's element for 10s.", buffs: [{ stat: "ATK", value: 10 }, { stat: "Element DMG", value: 10 }] }
    ],
    "Selena: Capriccio": [
      { kind: "active", to: "team", text: "All switched-in members gain an extra 10% ATK and 10% Elemental DMG Bonus of the Amplifier's element for 10s.", buffs: [{ stat: "ATK", value: 10 }, { stat: "Element DMG", value: 10 }] }
    ],
    "Pulao: Dragontoll": [
      { kind: "active", to: "self", text: "Gains 20% Extra DMG Bonus and a shield that absorbs DMG up to 20% of max HP for 10s when the character is deployed.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Nanami: Starfarer": [
      { kind: "active", to: "enemy", text: "Attacks reduce the target's Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] }
    ],
    "Haicma: Starveil": [
      { kind: "active", to: "self", text: "Gains 20% Extra DMG Bonus and a shield that absorbs DMG up to 20% of max HP for 10s when the character is deployed.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Karenina: Scire": [
      { kind: "active", to: "enemy", text: "Attacks reduce the target's Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] }
    ],
    "Noan: Arca": [
      { kind: "active", to: "self", text: "Gains 20% Extra DMG Bonus and a shield that absorbs DMG up to 20% of max HP for 10s when the character is deployed.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Bianca: Stigmata": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Bambinata: Vitrum": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Lee: Hyperreal": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Ayla: Kaleido": [
      { kind: "active", to: "team", text: "All switched-in members gain an extra 10% ATK and 10% Elemental DMG Bonus of the Amplifier's element for 10s.", buffs: [{ stat: "ATK", value: 10 }, { stat: "Element DMG", value: 10 }] }
    ],
    "Lucia: Crimson Weave": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Hanying: Zitherwoe": [
      { kind: "passive", to: "self", text: "Healing amount increases by 20%.", buffs: [] }
    ],
    "No.21: Feral": [
      { kind: "active", to: "team", text: "All switched-in members gain an extra 10% ATK and 10% Elemental DMG Bonus of the Amplifier's element for 10s.", buffs: [{ stat: "ATK", value: 10 }, { stat: "Element DMG", value: 10 }] }
    ],
    "Noctis: Indomitus": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Alisa: Echo": [
      { kind: "active", to: "team", text: "All switched-in members gain an extra 10% ATK and 10% Elemental DMG Bonus of the Amplifier's element for 10s.", buffs: [{ stat: "ATK", value: 10 }, { stat: "Element DMG", value: 10 }] }
    ],
    "Lamia: Lost Lullaby": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "BLACK★ROCK SHOOTER": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Qu: Shukra": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Teddy: Decryptor": [
      { kind: "passive", to: "self", text: "Healing amount increases by 20%.", buffs: [] }
    ],
    "Bridget: Ardeo": [
      { kind: "active", to: "enemy", text: "Attacks reduce the target's Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] }
    ],
    "Yata: Fulgor": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Ishmael: Parhelion": [
      { kind: "conditional", to: "self", text: "Gains different abilities based on Observation Notes:", buffs: [] },
      { kind: "conditional", to: "enemy", text: "- When Ishmael is Tank: Attacks reduce the target’s Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] },
      { kind: "conditional", to: "enemy", text: "- When Ishmael is Breaker: Attacks reduce targets' Extra DMG Reduction by 20% for 5s.", buffs: [{ stat: "Extra DMG Reduction", value: -20 }] },
      { kind: "conditional", to: "enemy", text: "When any team member triggers Matrix, gains Hypermatrix Deduction for 4s.", buffs: [] },
      { kind: "conditional", to: "enemy", text: "While Hypermatrix Deduction is active, this effect increases to 30% if it's triggered by the Observer.", buffs: [{ stat: "Extra DMG Reduction", value: -30 }] },
      { kind: "conditional", to: "team", text: "- When Ishmael is Amplifier: All switched-in members gain an extra 20% ATK.", buffs: [{ stat: "ATK", value: 20 }] },
      { kind: "conditional", to: "self", text: "Ishmael: Parhelion's DMG Bonus of the corresponding element increases by 20% for 10s.", buffs: [{ stat: "Element DMG", value: 20 }] },
      { kind: "conditional", to: "team", text: "- When Ishmael is Dark Overlinker: All switched-in members gain 20% extra ATK.", buffs: [{ stat: "ATK", value: 20 }] },
      { kind: "conditional", to: "self", text: "Ishmael: Parhelion's DMG Bonus of the corresponding element increases by 20% for 10s.", buffs: [{ stat: "Element DMG", value: 20 }] },
      { kind: "conditional", to: "team", text: "When there's only one Support/Amplifier/Overlinker on the team, all members gain Overlink Ascension for 4s upon triggering Matrix.", buffs: [] },
      { kind: "conditional", to: "team", text: "While Overlink Ascension is active, all team members gain 25% Nihil DMG Bonus from all sources.", buffs: [{ stat: "Nihil DMG", value: 25 }] }
    ],
    "Jetavie: Daybreak": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Vergil": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Dante": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ],
    "Discord: Secator": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }] }
    ]
  },
  skill: {
    "Adelyde: Anabasis": [
      { kind: "active", to: "team", text: "With the Ultima Slash effect, allies healed by Adelyde gain Steadfast Edge, which increases Ultima Slash DMG by 10%.", buffs: [{ stat: "Ultima Slash DMG", value: 10 }], skill: "SSS-Rank", rank: "SS3", draft: true },
      { kind: "active", to: "team", text: "With the Ultima Slash effect, allies healed by Adelyde gain the Steadfast Edge effect, which increases Ultima Slash DMG by 10%.", buffs: [{ stat: "Ultima Slash DMG", value: 10 }], skill: "SSS-Rank", rank: "SSS", draft: true }
    ],
    "Chaos": [
      { kind: "passive", to: "self", text: "Extra DMG Bonus of Butterfly Effect and Absolute Annihilation increases by 80%.", buffs: [{ stat: "Extra DMG Bonus", value: 80 }], skill: "SSS+ Rank", rank: "SSS3", draft: true },
      { kind: "passive", to: "team", text: "Extra DMG Bonus of All Wishes Return to Void increases by 65%.", buffs: [{ stat: "Extra DMG Bonus", value: 65 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "Hanying: Solacetune": [
      { kind: "active", to: "enemy", text: "Inflicts Piercing Blow on enemies within the field every second, reducing their Physical Defense by 20% for 8s; inflicts Penetrating Pivot, reducing their Physical Resistance by 10% for 8s.", buffs: [{ stat: "Physical Resistance", value: -10 }], skill: "Core" },
      { kind: "active", to: "enemy", text: "Penetrating Pivot reduces the target’s Physical Resistance by 10% for 8s.", buffs: [{ stat: "Physical Resistance", value: -10 }], skill: "QTE" },
      { kind: "conditional", to: "self", text: "During Attacker Mode, Extra DMG increases by 15%.", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], skill: "SSS-Rank", rank: "SS3", draft: true },
      { kind: "passive", to: "self", text: "The Lamplight & Moonlight effect granted by Hanying: Solacetune increases by 50%, and the Penetrating Pivot effect increases by 5%.", buffs: [{ stat: "Physical Resistance", value: -5, adds: true }], skill: "SSS-Rank", rank: "SS3" },
      { kind: "active", to: "enemy", text: "Lv.9: When carrying the Ultima Slash effect, Hanying's Penetrating Pivot effect that reduces targets' Physical Resistance becomes Dimensional Rend effect that reduces targets' Ultima Slash Resistance by 15%.", buffs: [{ stat: "Ultima Slash Resistance", value: -15 }], skill: "Leap Skill", leap: true },
      { kind: "active", to: "self", text: "New Effect of [Passive - Magpie Stroll Lv.1] added: Dimensional Rend effect increases by 5%.", buffs: [{ stat: "Ultima Slash Resistance", value: -5, adds: true }], skill: "Leap Skill", rank: "SS3", leap: true },
      { kind: "active", to: "self", text: "New Effect of [Passive - Magpie Stroll Lv.2] added: Dimensional Rend effect increases by 10%.", buffs: [{ stat: "Ultima Slash Resistance", value: -10, adds: true }], skill: "Leap Skill", rank: "SSS", leap: true }
    ],
    "Helentine: Lacrimosa": [
      { kind: "conditional", to: "team", text: "If carrying the Glaciation effect, allies healed by Helentine gain the Imprisoned Star effect, increasing Glaciation DMG by 10%.", buffs: [{ stat: "Glaciation DMG", value: 10 }], skill: "SSS-Rank", rank: "SS3", draft: true },
      { kind: "conditional", to: "team", text: "If carrying the Glaciation effect, allies healed by Helentine gain the Imprisoned Star effect, increasing Glaciation DMG by 10%.", buffs: [{ stat: "Glaciation DMG", value: 10 }], skill: "SSS-Rank", rank: "SSS", draft: true },
      { kind: "passive", to: "self", text: "Metaphor Surge and Illusory Vision Extra DMG increased by 75%.", buffs: [{ stat: "Extra DMG Bonus", value: 75 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "Kamui: Aeternion": [
      { kind: "active", to: "enemy", text: "Applies a Scorching Invasion effect to enemies, reducing their Fire Resistance by 25% for 2s.", buffs: [{ stat: "Fire Resistance", value: -25 }], skill: "Core" },
      { kind: "active", to: "team", text: "When dealing DMG, if the team has the Plasma Beam effect, applies a Coiled Tempest effect to enemies, reducing their Plasma Beam Resistance by 25% for 2s.", buffs: [{ stat: "Plasma Beam Resistance", value: -25 }], skill: "Core" },
      { kind: "active", to: "self", text: "When the field deals damage, applies a Scorching Invasion effect that reduces Fire Resistance by 25% for 8s.", buffs: [{ stat: "Fire Resistance", value: -25 }], skill: "Signature" },
      { kind: "active", to: "team", text: "If the team has the Plasma Beam effect, applies a Coiled Tempest effect that reduces Plasma Beam Resistance by 25% for 8s instead.", buffs: [{ stat: "Plasma Beam Resistance", value: -25 }], skill: "Signature" },
      { kind: "active", to: "self", text: "Initially deals 600% Fire DMG and applies a Scorching Invasion effect that reduces Fire Resistance by 25% for 8s.", buffs: [{ stat: "Fire Resistance", value: -25 }], skill: "QTE" },
      { kind: "active", to: "team", text: "When the team has the Plasma Beam effect, initially deals 600% Plasma Beam DMG and applies a Coiled Tempest effect that reduces Plasma Beam Resistance by 25% for 8s.", buffs: [{ stat: "Plasma Beam Resistance", value: -25 }], skill: "QTE" }
    ],
    "Karenina: Effulgence": [
      { kind: "active", to: "enemy", text: "Inflicts the Piercing Blow effect, reducing Physical DEF by 20%, and the Penetrating Pivot effect, reducing Physical Resistance by 10%, on the target for 2s.", buffs: [{ stat: "DEF", value: -20 }, { stat: "Physical Resistance", value: -10 }], skill: "Core", draft: true },
      { kind: "active", to: "team", text: "If the team carries the Darkflow effect and has only one Tank/Breaker member, this instead inflicts the Infernal Finality effect, reducing Darkflow Resistance by 40%, for 2s.", buffs: [{ stat: "Darkflow Resistance", value: -40, class: "Tank" }], skill: "Core", solo: true },
      { kind: "active", to: "self", text: "Field DMG applies the Piercing Blow effect, reducing Physical DEF by 20%, and the Penetrating Pivot effect, reducing Physical Resistance by 10%, for 8s.", buffs: [{ stat: "DEF", value: -20 }, { stat: "Physical Resistance", value: -10 }], skill: "Signature", draft: true },
      { kind: "active", to: "team", text: "If the team carries the Darkflow effect and there is only one Tank/Breaker member in the team, it instead applies the Infernal Finality effect, reducing Darkflow Resistance by 40%, for 8s.", buffs: [{ stat: "Darkflow Resistance", value: -40, class: "Tank" }], skill: "Signature", solo: true },
      { kind: "active", to: "self", text: "Initially deals 600% Physical DMG and applies the Piercing Blow effect, reducing Physical DEF by 20%, along with the Penetrating Pivot effect, reducing Physical Resistance by 10%, for 8s.", buffs: [{ stat: "DEF", value: -20 }, { stat: "Physical Resistance", value: -10 }], skill: "QTE", draft: true },
      { kind: "active", to: "team", text: "If there is only one Tank/Breaker member in the team, applies the Infernal Finality effect, reducing Darkflow Resistance by 40%, for 8s.", buffs: [{ stat: "Darkflow Resistance", value: -40, class: "Tank" }], skill: "QTE", solo: true },
      { kind: "passive", to: "self", text: "Penetrating Pivot effect increases by 5%, and Infernal Finality effect increases by 10%.", buffs: [{ stat: "Physical Resistance", value: -5, adds: true }, { stat: "Darkflow Resistance", value: -10, adds: true }], skill: "SSS-Rank", rank: "SS3" },
      { kind: "passive", to: "self", text: "Penetrating Pivot effect increases by 10%, and Infernal Finality effect increases by 10%.", buffs: [{ stat: "Physical Resistance", value: -10, adds: true }, { stat: "Darkflow Resistance", value: -10, adds: true }], skill: "SSS-Rank", rank: "SSS" }
    ],
    "Leia: Fortunaster": [
      { kind: "active", to: "enemy", text: "Applies the Frost Corrosion effect to the enemy, reducing Ice Resistance by 25% for 2s.", buffs: [{ stat: "Ice Resistance", value: -25 }], skill: "Core" },
      { kind: "active", to: "team", text: "If the team has the Glaciation effect and there is only one Tank/Breaker member in the team, instead applies the Coldstar Effect, reducing Glaciation Resistance by 25% for 2s.", buffs: [{ stat: "Glaciation Resistance", value: -25, class: "Tank" }], skill: "Core", solo: true },
      { kind: "active", to: "self", text: "When the field deals damage, it applies the Frost Corrosion effect that reduces Ice Resistance by 25% for 8s.", buffs: [{ stat: "Ice Resistance", value: -25 }], skill: "Signature" },
      { kind: "active", to: "team", text: "If the team carries the Glaciation effect and there is only one Tank/Breaker member in the team, it instead applies the Coldstar Effect, reducing Glaciation Resistance by 25% for 8s.", buffs: [{ stat: "Glaciation Resistance", value: -25, class: "Tank" }], skill: "Signature", solo: true },
      { kind: "active", to: "self", text: "Deals 600% Ice DMG upon the first hit and applies the Frost Corrosion effect, reducing Ice Resistance by 25% for 8s.", buffs: [{ stat: "Ice Resistance", value: -25 }], skill: "QTE" },
      { kind: "active", to: "team", text: "If there is only one Tank/Breaker member in the team, additionally applies the Coldstar Effect, reducing Glaciation Resistance by 25% for 8s.", buffs: [{ stat: "Glaciation Resistance", value: -25, class: "Tank" }], skill: "QTE", solo: true },
      { kind: "conditional", to: "self", text: "When Vacuum Freeze deals damage over time, if the Frost Mark is active and the active character is an Attacker, Ice Resistance is additionally reduced by 15%, lasting 2s.", buffs: [{ stat: "Ice Resistance", value: -15 }], skill: "QTE" },
      { kind: "active", to: "team", text: "If carrying the Glaciation effect and there is only one Armor/Breaker member in the team, Ice Resistance is additionally reduced by 15% and Glaciation Resistance by 15%, lasting 2s.", buffs: [{ stat: "Ice Resistance", value: -15, class: "Breaker" }, { stat: "Glaciation Resistance", value: -15 }], skill: "QTE", solo: true }
    ],
    "Lucia: Inverse Crown": [
      { kind: "conditional", to: "self", text: "While in Abyssborn Form, Extra DMG Bonus increases by 20%.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "active", to: "self", text: "When Inverse Crown casts 3-Ping Silent Night or fully charged Sonus or Outro, gains 1 stack of Hellish Trial, each stack increasing ATK by 5%. Max 6 stacks. The effect lasts 9s. Duration resets every time the effect is triggered.", buffs: [{ stat: "ATK", value: 5 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "conditional", to: "self", text: "When carrying Ignition Effect, Wild Inferno's Ignition DMG increase effect doubles, and Myriad Calamity DMG increase changes to 60%.", buffs: [{ stat: "Ignition DMG", value: 60 }], skill: "SSS-Rank", rank: "SSS", draft: true }
    ],
    "Lucia: Pyroath": [
      { kind: "conditional", to: "self", text: "Gains a 25% Extra DMG Bonus during the Fire Thunder Form or when airborne.", buffs: [{ stat: "Extra DMG Bonus", value: 25 }], skill: "SS-Rank", rank: "SS", draft: true }
    ],
    "Nanami: Startrail": [
      { kind: "active", to: "enemy", text: "Applies a Turbulence Interference effect to enemies, reducing their Lightning Resistance by 25% for 2s.", buffs: [{ stat: "Lightning Resistance", value: -25 }], skill: "Core" },
      { kind: "conditional", to: "self", text: "If a Blazing Mark is active when dealing damage, it will instead apply a Scorching Invasion effect to enemies, reducing their Fire Resistance by 25% for 2s.", buffs: [{ stat: "Fire Resistance", value: -25 }], skill: "Core" },
      { kind: "active", to: "self", text: "Deals 300% Lightning DMG upon the first hit and applies a Turbulence Interference effect that reduces Lightning Resistance by 25% for 8s.", buffs: [{ stat: "Lightning Resistance", value: -25 }], skill: "QTE" },
      { kind: "conditional", to: "self", text: "If the Ember Mark is active when casting this skill, it will instead deal 300% Ignition DMG upon the first hit and apply a Scorching Invasion effect that reduces Fire Resistance by 25% for 8s.", buffs: [{ stat: "Fire Resistance", value: -25 }], skill: "QTE" },
      { kind: "passive", to: "self", text: "Resistance Reduction of Turbulence Interference and Scorching Invasion increases by 10%.", buffs: [{ stat: "Lightning Resistance", value: -10, adds: true }, { stat: "Fire Resistance", value: -10, adds: true }], skill: "SSS-Rank", rank: "SS3" },
      { kind: "passive", to: "self", text: "Resistance Reduction of Turbulence Interference and Scorching Invasion increases by 10%.", buffs: [{ stat: "Lightning Resistance", value: -10, adds: true }, { stat: "Fire Resistance", value: -10, adds: true }], skill: "SSS-Rank", rank: "SSS" },
      { kind: "active", to: "team", text: "Lv.9: When [Blazing Mark] or [Ember Mark] is active and there is only 1 Tank/Breaker member in the team, the Scorching Invasion effect applied by Nanami: Startrail that reduces the target's Fire Resistance is changed to a [Meltdown] effect that reduces the target's Ignition Resistance by 30%.", buffs: [{ stat: "Ignition Resistance", value: -30 }], skill: "Leap Skill", leap: true, solo: true }
    ],
    "Rosetta: Arete": [
      { kind: "active", to: "enemy", text: "Applies Chain Fusion that reduces the enemy's Dark Resistance by 25% for 2s.", buffs: [{ stat: "Dark Resistance", value: -25 }], skill: "Core" },
      { kind: "active", to: "self", text: "When the field deals DMG, it applies Chain Fusion effect that reduces Dark Resistance by 25% for 8s.", buffs: [{ stat: "Dark Resistance", value: -25 }], skill: "Signature" },
      { kind: "active", to: "self", text: "Initially deals 300% Dark DMG and applies Chain Fusion that reduces the enemy's Dark Resistance by 25% for 8s.", buffs: [{ stat: "Dark Resistance", value: -25 }], skill: "QTE" },
      { kind: "passive", to: "self", text: "The resistance reduction effect of Chain Fusion increases by 10%.", buffs: [{ stat: "Dark Resistance", value: -10, adds: true }], skill: "SSS-Rank", rank: "SS3" },
      { kind: "passive", to: "self", text: "The resistance reduction effect of Chain Fusion increases by 10%.", buffs: [{ stat: "Dark Resistance", value: -10, adds: true }], skill: "SSS-Rank", rank: "SSS" }
    ],
    "Veronica: Aegis": [
      { kind: "conditional", to: "self", text: "When having Ember Mark or Searing Sight, deals 1 additional instance of Ignition DMG per second equal to Ignition stacks x50% while in Ignition status.", buffs: [{ stat: "Ignition DMG", value: 50 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "conditional", to: "self", text: "When having Ember Mark or Searing Sight, deals 2 additional instances of Ignition DMG per second equal to Ignition stacks x50% while in Ignition status.", buffs: [{ stat: "Ignition DMG", value: 50 }], skill: "SSS-Rank", rank: "SSS", draft: true }
    ],
    "Wanshi: Lucid Dreamer": [
      { kind: "active", to: "enemy", text: "Upon entering Calibration Mode, inflicts Frost Corrosion that reduces Ice Resistance by 25% for 8s.", buffs: [{ stat: "Ice Resistance", value: -25 }], skill: "Core" },
      { kind: "active", to: "self", text: "Dealing damage with Condensation Projeciles will also inflict Frost Corrosion that reduces Ice Resistance by 25% for 8s.", buffs: [{ stat: "Ice Resistance", value: -25 }], skill: "Core" },
      { kind: "active", to: "self", text: "Deals 600% Ice DMG and inflicts Frost Corrosion that reduces Ice Resistance by 25% for 8s.", buffs: [{ stat: "Ice Resistance", value: -25 }], skill: "QTE" },
      { kind: "passive", to: "self", text: "In Calibration Mode, Extra DMG increases by 10%.", buffs: [{ stat: "Extra DMG Bonus", value: 10 }], skill: "SSS+ Rank", rank: "SSS6", draft: true }
    ],
    "Watanabe: Epitaph": [
      { kind: "active", to: "enemy", text: "Scorching Invasion reduces the target's Fire Resistance by 25% for 8s.", buffs: [{ stat: "Fire Resistance", value: -25 }], skill: "Red Orb" },
      { kind: "active", to: "enemy", text: "Scorching Invasion reduces the target’s Fire Resistance by 25% for 8s.", buffs: [{ stat: "Fire Resistance", value: -25 }], skill: "Core" },
      { kind: "active", to: "enemy", text: "Scorching Invasion reduces the target’s Fire Resistance by 25% for 10s.", buffs: [{ stat: "Fire Resistance", value: -25 }], skill: "Signature" },
      { kind: "active", to: "enemy", text: "Scorching Invasion reduces the target’s Fire Resistance by 25% for 8s.", buffs: [{ stat: "Fire Resistance", value: -25 }], skill: "QTE" },
      { kind: "passive", to: "self", text: "Under Assault Mode, Extra DMG increases by 30%.", buffs: [{ stat: "Extra DMG Bonus", value: 30 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "passive", to: "self", text: "The effect of Watanabe: Epitaph's Scorching Invasion increases by 10%.", buffs: [{ stat: "Fire Resistance", value: -10, adds: true }], skill: "SSS-Rank", rank: "SS3" },
      { kind: "passive", to: "self", text: "The effect of Watanabe: Epitaph's Scorching Invasion increases by 10%.", buffs: [{ stat: "Fire Resistance", value: -10, adds: true }], skill: "SSS-Rank", rank: "SSS" },
      { kind: "active", to: "enemy", text: "Lv.9 — When there is [Dark Transformation], Watanabe: Epitaph will inflict Infernal Finality that reduces the target's Darkflow Resistance by 40% instead of Scorching Invasion that reduces the target's Fire Resistance.", buffs: [{ stat: "Darkflow Resistance", value: -40 }], skill: "Leap Skill", leap: true },
      { kind: "active", to: "self", text: "New Effect of [Passive - Siege Break Lv.1]: Infernal Finality's effect increases by 10%.", buffs: [{ stat: "Darkflow Resistance", value: -10, adds: true }], skill: "Leap Skill", rank: "SS3", leap: true },
      { kind: "active", to: "self", text: "New Effect of [Passive - Siege Break Lv.2]: Infernal Finality's effect increases by 10%.", buffs: [{ stat: "Darkflow Resistance", value: -10, adds: true }], skill: "Leap Skill", rank: "SSS", leap: true }
    ],
    "Lucia: Lotus": [
      { kind: "active", to: "self", text: "When attacking airborne targets, deal extra 20% Physical DMG per attack.", buffs: [{ stat: "Physical DMG", value: 20 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "conditional", to: "self", text: "During Burst Form, Extra DMG Bonus increases by 15%.", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], skill: "SSS-Rank", rank: "SSS", draft: true }
    ],
    "Liv: Eclipse": [
      { kind: "active", to: "team", text: "When Liv: Eclipse is not in battle, teammates that are currently in battle gain the Battlefield Analysis effect that increases their Physical DMG by 10%.", buffs: [{ stat: "Physical DMG", value: 10 }], skill: "SSS-Rank", rank: "SSS", draft: true },
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 20% for 8s.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "Lee: Palefire": [
      { kind: "active", to: "self", text: "When hitting enemies in the burning area of Infernal Shot, Extra DMG Bonus increases by 15%.", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 15% before taking any damage.", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], skill: "SSS-Rank", rank: "SSS", draft: true }
    ],
    "Kamui: Bastion": [
      { kind: "active", to: "self", text: "Reduces the target's DEF by 10% for 6s.", buffs: [{ stat: "DEF", value: -10 }], skill: "QTE", draft: true },
      { kind: "active", to: "self", text: "Reduces Physical DMG taken by 10% and deals 8% more Physical DMG when there are over 60 Charge Points.", buffs: [{ stat: "Physical DMG", value: 8 }], skill: "SSS-Rank", rank: "SSS", draft: true }
    ],
    "Nanami: Storm": [
      { kind: "active", to: "enemy", text: "Reduces the targets'DEF by 10% / 20% / 30% and gains 20% / 40% / 60% Physical Resistance for 4 / 4.5 / 5s based on the number of orbs pinged.", buffs: [{ stat: "DEF", value: -10 }], skill: "Blue Orb", draft: true },
      { kind: "conditional", to: "self", text: "Physical Resistance increase by 30% while Core Passive is active.", buffs: [{ stat: "Physical Resistance", value: 30 }], skill: "SSS-Rank", rank: "SSS", draft: true },
      { kind: "active", to: "self", text: "Extra DMG Bonus increase by 20% for 8s after casting Signature - Crystal Barrier.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "Karenina: Blast": [
      { kind: "active", to: "self", text: "When attacking a target Marked by Detonative Projectile, Extra DMG Bonus increases by 15%.", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], skill: "SSS-Rank", rank: "SSS", draft: true }
    ],
    "Watanabe: Nightblade": [
      { kind: "active", to: "self", text: "When attacking a target from behind, Extra DMG Bonus for that attacks increase by 15%.", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "active", to: "self", text: "When a shade is present, Extra DMG Bonus increases by 15%.", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], skill: "SSS-Rank", rank: "SSS", draft: true },
      { kind: "active", to: "self", text: "Reduces Physical Resistance of enemies hit by the Signature Move by 15% for 10s.", buffs: [{ stat: "Physical Resistance", value: -15 }], skill: "SSS+ Rank", rank: "SSS+" }
    ],
    "Liv: Lux": [
      { kind: "passive", to: "team", text: "Lightning Surge increases Lightning DMG of allies by 20%.", buffs: [{ stat: "Lightning DMG", value: 20 }], skill: "SS-Rank", rank: "SS", draft: true }
    ],
    "Lucia: Dawn": [
      { kind: "passive", to: "self", text: "Within the Lightning Field, Lightning DMG increases by 20%.", buffs: [{ stat: "Lightning DMG", value: 20 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "active", to: "self", text: "Extra DMG Bonus increases by 15% for 10 seconds after performing a Signature Move. Triggering this effect again can refresh its duration", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "Ayla: Brilliance": [
      { kind: "active", to: "self", text: "The attacks reduce the target's DEF by 10% for 6s.", buffs: [{ stat: "DEF", value: -10 }], skill: "QTE", draft: true },
      { kind: "active", to: "self", text: "Hitting a target with a Yellow Orb skill increases Brilliance's DEF and Physical DMG by 10% for 5s.", buffs: [{ stat: "Physical DMG", value: 10 }, { stat: "DEF", value: 10 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "active", to: "self", text: "Hitting targets with Brilliance's Core Passive will lower their DEF by 15% for 5s.", buffs: [{ stat: "DEF", value: -15 }], skill: "SSS-Rank", rank: "SSS", draft: true },
      { kind: "active", to: "self", text: "Extra DMG Bonus increases by 20% for 10s after casting a Signature Move.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "Lee: Entropy": [
      { kind: "active", to: "self", text: "Extra DMG Bonus increases by 20% when attacking a target by Backstep Firing.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }], skill: "SSS-Rank", rank: "SSS", draft: true },
      { kind: "active", to: "self", text: "Increases Physical DMG by 10% for 5 seconds after a 3-Ping, can be stacked up to 3 times. Duration refreshes when stacks overlap.", buffs: [{ stat: "Physical DMG", value: 10, max: 3 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "Liv: Luminance": [
      { kind: "conditional", to: "self", text: "Extra DMG Bonus against enemies in Gray Raven Field increases by 15%.", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "active", to: "team", text: "After using a Signature Move, Extra DMG of all party members increases by 15% for 5 seconds.", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "Kamui: Tenebrion": [
      { kind: "active", to: "enemy", text: "Chain Fusion reduces the target's Dark Resistance by 10% for 6s.", buffs: [{ stat: "Dark Resistance", value: -10 }], skill: "QTE" },
      { kind: "passive", to: "self", text: "The Resistance Reduction of Chain Fusion increases by 15%.", buffs: [{ stat: "Dark Resistance", value: -15, adds: true }], skill: "SS-Rank", rank: "SS" },
      { kind: "passive", to: "self", text: "In Dark Form, Dark DMG increases by 20%.", buffs: [{ stat: "Dark DMG", value: 20 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "Karenina: Ember": [
      { kind: "active", to: "self", text: "Extra Fire DMG Bonus increases by 10% after entering Thermal mode.", buffs: [{ stat: "Fire DMG", value: 10 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "passive", to: "self", text: "Reduces Fire DMG Resistance of enemies that took burning damage from a Signature Move by 15% for 5 seconds.", buffs: [{ stat: "Fire Resistance", value: -15 }], skill: "SSS+ Rank", rank: "SSS+" }
    ],
    "Nanami: Pulse": [
      { kind: "active", to: "self", text: "In this state, her Basic Attacks deal Fire DMG instead for 5.4s and reduce the Fire Resistance of the targets hit by 15% for 8s.", buffs: [{ stat: "Fire Resistance", value: -15 }], skill: "Core" },
      { kind: "active", to: "enemy", text: "Scorching Invasion reduces the target's Fire Resistance by 10% for 6s.", buffs: [{ stat: "Fire Resistance", value: -10 }], skill: "QTE" },
      { kind: "passive", to: "self", text: "Extra DMG Reduction increases by 20% and Fire DMG increases by 15% for 8s.", buffs: [{ stat: "Extra DMG Reduction", value: 20 }, { stat: "Fire DMG", value: 15 }], skill: "SSS-Rank", rank: "SSS", draft: true },
      { kind: "active", to: "self", text: "Extra DMG Bonus increases by 15% for 8s after casting a Signature Move.", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "Lucia: Crimson Abyss": [
      { kind: "active", to: "self", text: "Physical DMG increases by 10% upon a Red 3-Ping for 4s.", buffs: [{ stat: "Physical DMG", value: 10 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "passive", to: "self", text: "Extra DMG increases by 5%.", buffs: [{ stat: "Extra DMG Bonus", value: 5 }], skill: "SSS-Rank", rank: "SSS", draft: true }
    ],
    "Watanabe: Astral": [
      { kind: "conditional", to: "self", text: "Dark DMG increases by 20% while Core Passive is active.", buffs: [{ stat: "Dark DMG", value: 20 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "Bianca: Veritas": [
      { kind: "conditional", to: "self", text: "Extra DMG Bonus against targets pierced by the Red Orb skill increases by 10% for 8s.", buffs: [{ stat: "Extra DMG Bonus", value: 10 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "conditional", to: "self", text: "Extra DMG bonus against targets within the Yellow Orb skill's lightning zone increses by 15%.", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], skill: "SSS-Rank", rank: "SSS", draft: true },
      { kind: "conditional", to: "self", text: "Lightning DMG increases by 20% while Core Passive is active.", buffs: [{ stat: "Lightning DMG", value: 20 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "Sophia: Silverfang": [
      { kind: "active", to: "enemy", text: "Hitting a target with Signature Move also reduces their Fire Resistance by 15% for 5s.", buffs: [{ stat: "Fire Resistance", value: -15 }], skill: "SSS+ Rank", rank: "SSS+" }
    ],
    "Chrome: Arclight": [
      { kind: "active", to: "enemy", text: "Turbulent Interference reduces the target's Lightning Resistance by 10% for 6s.", buffs: [{ stat: "Lightning Resistance", value: -10 }], skill: "QTE" },
      { kind: "passive", to: "enemy", text: "Fulgurant Flurry reduces the target's Lightning Resistance by 15% for 8s.", buffs: [{ stat: "Lightning Resistance", value: -15 }], skill: "SSS+ Rank", rank: "SSS+" }
    ],
    "Lucia: Plume": [
      { kind: "conditional", to: "self", text: "Ice DMG increases by 20% while Core Passive is active.", buffs: [{ stat: "Ice DMG", value: 20 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "Vera: Rozen": [
      { kind: "active", to: "self", text: "Increases ATK by 5% for 5s when casting core attacks. This effect stacks up to 3 times.", buffs: [{ stat: "ATK", value: 5, max: 3 }], skill: "SS-Rank", rank: "SS", draft: true }
    ],
    "Camu: Crocotta": [
      { kind: "active", to: "self", text: "Extra DMG Bonus increases by 10% for 10s when pinging Yellow Orbs.", buffs: [{ stat: "Extra DMG Bonus", value: 10 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "active", to: "self", text: "When in Berserk Form, Extra DMG Bonus increases by 15%.", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], skill: "SSS-Rank", rank: "SSS", draft: true }
    ],
    "Rosetta: Rigor": [
      { kind: "active", to: "self", text: "Lance of Perception reduces the target's Physical DEF by 20% for 8s.", buffs: [{ stat: "DEF", value: -20 }], skill: "Blue Orb", draft: true },
      { kind: "conditional", to: "self", text: "After hitting an enemy with a Red Orb skill, Extra DMG Bonus against this enemy increases by 10% for 8s.", buffs: [{ stat: "Extra DMG Bonus", value: 10 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "active", to: "enemy", text: "New effect of [Passive - Lance of Eternity] added: Lance of Perception inflicts Penetrating Pivot that reduces target's Physical Resistance by 5%.", buffs: [{ stat: "Physical Resistance", value: -5 }], skill: "Leap Skill", rank: "SSS", leap: true }
    ],
    "Qu: Pavo": [
      { kind: "active", to: "self", text: "Physical DMG Bonus increases by 10% for 8s after performing Signature Move.", buffs: [{ stat: "Physical DMG", value: 10 }], skill: "SSS-Rank", rank: "SSS", draft: true }
    ],
    "Changyu: Qilin": [
      { kind: "active", to: "enemy", text: "Frost Corrosion reduces the enemy's Ice Resistance by 5% and lasts 8s (the duration will refresh as long as the enemies are inside the Crystal Ice Mirror).", buffs: [{ stat: "Ice Resistance", value: -5 }], skill: "Blue Orb" },
      { kind: "active", to: "self", text: "Ice DMG and DEF increase by 15% when in the Selfless State.", buffs: [{ stat: "Ice DMG", value: 15 }, { stat: "DEF", value: 15 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "active", to: "self", text: "Air-Cracking Palm will increase his Ice DMG by 10% for 4 / 6 / 8s based on the number of orbs pinged.", buffs: [{ stat: "Ice DMG", value: 10 }], skill: "SSS-Rank", rank: "SSS", draft: true },
      { kind: "active", to: "enemy", text: "When enemies are hit by Follow-Up skills or Flowing Whirlpool, their Ice Resistance decreases by 5% for 8s and Changyu: Qilin's Ice DMG increases by 20% for 8s.", buffs: [{ stat: "Ice Resistance", value: -5 }, { stat: "Ice DMG", value: 20 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "Luna: Laurel": [
      { kind: "conditional", to: "self", text: "Dark DMG increases by 5% while in Annihilation State.", buffs: [{ stat: "Dark DMG", value: 5 }], skill: "SSS-Rank", rank: "SSS", draft: true }
    ],
    "2B": [
      { kind: "active", to: "self", text: "Weaken reduces ATK by 60% for 12s.", buffs: [{ stat: "ATK", value: -60 }], skill: "Yellow Orb", draft: true },
      { kind: "conditional", to: "team", text: "If 2B, 9S or A2 in the team casts a Signature Move, CRIT Rate of 9S and A2 increases by 10% while 2B's CRIT Rate increases by 25% for 12s.", buffs: [{ stat: "CRIT Rate", value: 10 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "conditional", to: "self", text: "Gains 30% Extra DMG Reduction while casting skills.", buffs: [{ stat: "Extra DMG Reduction", value: 30 }], skill: "SSS+ Rank", rank: "SSS+", draft: true },
      { kind: "conditional", to: "team", text: "Physical DMG increases by 10% while Battle Stance is active (if 9S and A2 are also in the team, this effect increases to 20%).", buffs: [{ stat: "Physical DMG", value: 10 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "9S": [
      { kind: "passive", to: "self", text: "E-Drug: Increases Physical DMG by 10% for 8s.", buffs: [{ stat: "Physical DMG", value: 10 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "conditional", to: "team", text: "Triggering Overclock Indicator makes 9S invincible for 0.3s and increases Physical DMG by 10% for 5s (if 2B and A2 are also in the team, this effect increases to 20%).", buffs: [{ stat: "Physical DMG", value: 10 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "A2": [
      { kind: "active", to: "enemy", text: "Seeker missiles also Taunt the target, reducing their DEF by 20% for 5s.", buffs: [{ stat: "DEF", value: -20 }], skill: "Core", draft: true },
      { kind: "passive", to: "enemy", text: "Enemies within the range of A140: Gravity have their Extra DMG Bonus reduced by 70%.", buffs: [{ stat: "Extra DMG Bonus", value: -70 }], skill: "SSS-Rank", rank: "SSS", draft: true },
      { kind: "conditional", to: "self", text: "Additionally, while A2 has Berserk Mode activated with POD: Shield, Signature - Berserk's cost is reduced to 2.5% of max HP per second, and its Extra DMG Bonus increases by 10%.", buffs: [{ stat: "Extra DMG Bonus", value: 10 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "Selena: Tempest": [
      { kind: "active", to: "self", text: "Reduces the targets Extra DMG Bonus by 30% for 8s.", buffs: [{ stat: "Extra DMG Bonus", value: -30 }], skill: "Core", draft: true },
      { kind: "passive", to: "self", text: "Lightning DMG increases by 10%.", buffs: [{ stat: "Lightning DMG", value: 10 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "passive", to: "self", text: "Lightning DMG increases by 10%.", buffs: [{ stat: "Lightning DMG", value: 10 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "Chrome: Glory": [
      { kind: "active", to: "self", text: "Frost Corrosion: Deals 150% Ice DMG to enemies every 0.5s and reduces their Ice Resistance by 15% for 8s.", buffs: [{ stat: "Ice Resistance", value: -15 }], skill: "Core" },
      { kind: "passive", to: "self", text: "The effect of Chrome: Glory's Frost Corrosion increases by 10%.", buffs: [{ stat: "Ice Resistance", value: -10, adds: true }], skill: "SSS-Rank", rank: "SSS" },
      { kind: "passive", to: "self", text: "Triggering Condensed Frost also recovers 100% of Glorious Shield and increases self ATK by 10% for 5s.", buffs: [{ stat: "ATK", value: 10 }], skill: "SSS-Rank", rank: "SSS", draft: true },
      { kind: "conditional", to: "self", text: "While in Frost Spirit form, Chrome: Glory's Ice DMG increases by 20%.", buffs: [{ stat: "Ice DMG", value: 20 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "No.21: XXI": [
      { kind: "active", to: "self", text: "When No. 21: XXI has Shield, her Extra DMG Bonus increases by 5%.", buffs: [{ stat: "Extra DMG Bonus", value: 5 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "conditional", to: "self", text: "If not, her Extra DMG Reduction increases by 10%.", buffs: [{ stat: "Extra DMG Reduction", value: 10 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "active", to: "team", text: "When creating a Twilight Matrix, grants allies on the field 20% Extra DMG Reduction and 25% Extra Dodge Gauge Recovery Speed for 2s. This effect can stack up to 3 times.", buffs: [{ stat: "Extra DMG Reduction", value: 20, max: 3 }], skill: "SSS-Rank", rank: "SSS", draft: true },
      { kind: "passive", to: "enemy", text: "Enemies in the Duskglow Realm will be afflicted with Chain Fusion (Dark Resistance decreases by 10%) for 5s.", buffs: [{ stat: "Dark Resistance", value: -10 }], skill: "SSS-Rank", rank: "SSS" }
    ],
    "Vera: Garnet": [
      { kind: "active", to: "enemy", text: "Turbulence Interference: Reduces enemies' Lightning Resistance by 15% for 8s.", buffs: [{ stat: "Lightning Resistance", value: -15 }], skill: "Core" },
      { kind: "passive", to: "self", text: "The effect of Turbulence Interference increases by 10%.", buffs: [{ stat: "Lightning Resistance", value: -10, adds: true }], skill: "SSS-Rank", rank: "SSS" },
      { kind: "active", to: "self", text: "New Effect of [Passive - Unyielding Breacher]: The Turbulence Interference effect inflicted by Vera: Garnet increases by 10%.", buffs: [{ stat: "Lightning Resistance", value: -10, adds: true }], skill: "Leap Skill", rank: "SSS", leap: true }
    ],
    "Roland: Flambeau": [
      { kind: "conditional", to: "self", text: "During Apex of Trickery, Fire DMG increases by 15% and the Extra DMG Bonus of Signal Orb skills increases by 30%.", buffs: [{ stat: "Fire DMG", value: 15 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "Liv: Empyrea": [
      { kind: "passive", to: "self", text: "Fire Tempered: Fire DMG Bonus increases by 10%.", buffs: [{ stat: "Fire DMG", value: 10 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "conditional", to: "team", text: "Amplifiers' Class Skill effect increases by 100%, Core Passive - Ode for Everlight charges 100% faster, and the Fire DMG Bonus granted by Fire Tempered increases to 20%.", buffs: [{ stat: "Fire DMG", value: 20 }], skill: "SSS-Rank", rank: "SSS", draft: true }
    ],
    "Pulao: Dragontoll": [
      { kind: "passive", to: "self", text: "CRIT Rate increases by 20%.", buffs: [{ stat: "CRIT Rate", value: 20 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "passive", to: "self", text: "Physical DMG increases by 10%.", buffs: [{ stat: "Physical DMG", value: 10 }], skill: "SSS-Rank", rank: "SSS", draft: true },
      { kind: "conditional", to: "self", text: "When casting Spirit Blade: Falling Stars, leaves a Dragon Cloudspring for 10s, during which the Kowloong units within the area receive a 20% CRIT DMG Bonus and 10% Physical DMG Bonus.", buffs: [{ stat: "CRIT DMG", value: 20 }, { stat: "Physical DMG", value: 10 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "Nanami: Starfarer": [
      { kind: "passive", to: "enemy", text: "Scorching Invasion reduces the enemy's Fire Resistance by 15% for 8s.", buffs: [{ stat: "Fire Resistance", value: -15 }], skill: "SS-Rank", rank: "SS" },
      { kind: "passive", to: "self", text: "Scorching Invasion's effect increases by 10%.", buffs: [{ stat: "Fire Resistance", value: -10, adds: true }], skill: "SSS-Rank", rank: "SSS" }
    ],
    "Haicma: Starveil": [
      { kind: "passive", to: "self", text: "Ice DMG increases by 10%.", buffs: [{ stat: "Ice DMG", value: 10 }], skill: "SSS-Rank", rank: "SSS", draft: true }
    ],
    "Karenina: Scire": [
      { kind: "active", to: "enemy", text: "Chain Fusion reduces the target's Dark Resistance by 15% for 3s.", buffs: [{ stat: "Dark Resistance", value: -15 }], skill: "Yellow Orb" },
      { kind: "active", to: "enemy", text: "Chain Fusion reduces the target's Dark Resistance by 15% for 12s.", buffs: [{ stat: "Dark Resistance", value: -15 }], skill: "QTE" },
      { kind: "active", to: "self", text: "Upon dealing damage, inflicts a Chain Fusion effect that reduces the target's Dark Resistance by 15% for 3s.", buffs: [{ stat: "Dark Resistance", value: -15 }], skill: "SS-Rank", rank: "SS" },
      { kind: "active", to: "enemy", text: "Upon casting Starshatter Horizon, Karenina: Scire will generate a 15s Thermal Field, dealing 75% Dark DMG once to targets entering the field and inflicting them with Chain Fusion that reduces Dark Resistance by 15% for 10s.", buffs: [{ stat: "Dark Resistance", value: -15 }], skill: "SSS-Rank", rank: "SS3" },
      { kind: "active", to: "self", text: "When in the Anti-gravity status, Karenina: Scire deals 10% more Dark DMG.", buffs: [{ stat: "Dark DMG", value: 10 }], skill: "SSS-Rank", rank: "SSS", draft: true },
      { kind: "active", to: "enemy", text: "New effect of [Passive - Banishing Sunglow Lv.2] added: The Chain Fusion applied by Scire reduces the target's Dark Resistance by a further 10%.", buffs: [{ stat: "Dark Resistance", value: -10, adds: true }], skill: "Leap Skill", rank: "SSS", leap: true },
      { kind: "active", to: "self", text: "Dissociation Electric Field deals 75% Plasma Beam DMG once to targets caught within, and inflicts them with a Turbulence Interference effect every 2s, reducing their Lightning Resistance by 15% for 2s.", buffs: [{ stat: "Lightning Resistance", value: -15 }], skill: "Leap Skill", leap: true }
    ],
    "Noan: Arca": [
      { kind: "active", to: "self", text: "ATK increases by 5% and, every time entering battle, Gear Level goes up by 1.", buffs: [{ stat: "ATK", value: 5 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "passive", to: "self", text: "Lightning DMG increases by 20% with each Gear Level. This effect stacks up to 3 times, and each lasts 8s. Triggering this effect again will refresh its duration.", buffs: [{ stat: "Lightning DMG", value: 20, max: 3 }], skill: "SSS-Rank", rank: "SSS", draft: true }
    ],
    "Bianca: Stigmata": [
      { kind: "passive", to: "self", text: "CRIT Rate increases by 20%.", buffs: [{ stat: "CRIT Rate", value: 20 }], skill: "SS-Rank", rank: "S5", draft: true }
    ],
    "Bambinata: Vitrum": [
      { kind: "passive", to: "self", text: "Ice DMG increases by 20%.", buffs: [{ stat: "Ice DMG", value: 20 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "passive", to: "self", text: "For every 1 stack of Pact of Memory, Extra DMG Bonus increases by 7%", buffs: [{ stat: "Extra DMG Bonus", value: 7 }], skill: "SSS-Rank", rank: "SSS", draft: true }
    ],
    "Lee: Hyperreal": [
      { kind: "passive", to: "self", text: "Lee: Hyperreal gains a 25% Extra DMG Bonus in Hypermatrix.", buffs: [{ stat: "Extra DMG Bonus", value: 25 }], skill: "SS-Rank", rank: "SS", draft: true }
    ],
    "Ayla: Kaleido": [
      { kind: "active", to: "self", text: "Increases Extra DMG Bonus by 20% when the Signature - Painter's Realm is expanded.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }], skill: "SS-Rank", rank: "SS", draft: true }
    ],
    "Lucia: Crimson Weave": [
      { kind: "active", to: "self", text: "When Alpha is holding the odachi, making a 3-Ping will grant her a 15% Extra DMG Bonus.", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], skill: "SSS-Rank", rank: "SSS", draft: true }
    ],
    "Hanying: Zitherwoe": [
      { kind: "passive", to: "self", text: "CRIT Rate increases by 20%.", buffs: [{ stat: "CRIT Rate", value: 20 }], skill: "SS-Rank", rank: "S5", draft: true },
      { kind: "passive", to: "team", text: "ATK of other Kowloong Uniframes in the team increases by 30%.", buffs: [{ stat: "ATK", value: 30 }], skill: "SSS-Rank", rank: "SSS", draft: true }
    ],
    "Noctis: Indomitus": [
      { kind: "passive", to: "self", text: "Lightning DMG increases by 30%.", buffs: [{ stat: "Lightning DMG", value: 30 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "passive", to: "self", text: "Extra DMG Bonus increases by 30% in the Thunder Burst Form.", buffs: [{ stat: "Extra DMG Bonus", value: 30 }], skill: "SSS-Rank", rank: "SSS", draft: true }
    ],
    "Alisa: Echo": [
      { kind: "conditional", to: "self", text: "While Judgment Zone is active, Extra DMG Bonus increases by 30%.", buffs: [{ stat: "Extra DMG Bonus", value: 30 }], skill: "SS-Rank", rank: "SS", draft: true }
    ],
    "Lamia: Lost Lullaby": [
      { kind: "passive", to: "self", text: "Gains 15% Extra DMG Bonus in Dark Tide Form.", buffs: [{ stat: "Extra DMG Bonus", value: 15 }], skill: "SS-Rank", rank: "SS", draft: true }
    ],
    "BLACK★ROCK SHOOTER": [
      { kind: "passive", to: "self", text: "Fire DMG increases by 25%.", buffs: [{ stat: "Fire DMG", value: 25 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "passive", to: "self", text: "ATK increases in Azure Awakening by 15%.", buffs: [{ stat: "ATK", value: 15 }], skill: "SSS+ Rank", rank: "SSS6", draft: true }
    ],
    "Teddy: Decryptor": [
      { kind: "active", to: "self", text: "Decryptor's Dark DMG increases by 20% when in Analysis Mode.", buffs: [{ stat: "Dark DMG", value: 20 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "passive", to: "self", text: "Decryptor's Dark Radiation increases Karenina: Scire's ATK by 10%.", buffs: [{ stat: "ATK", value: 10 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "Bridget: Ardeo": [
      { kind: "active", to: "enemy", text: "Scorching Invasion reduces the target’s Fire Resistance by 10% for 8s.", buffs: [{ stat: "Fire Resistance", value: -10 }], skill: "Red Orb" },
      { kind: "active", to: "enemy", text: "Scorching Invasion reduces the target’s Fire Resistance by 10% for 8s.", buffs: [{ stat: "Fire Resistance", value: -10 }], skill: "QTE" },
      { kind: "passive", to: "self", text: "Ignition DMG from Ardeo increases by 30%.", buffs: [{ stat: "Ignition DMG", value: 30 }], skill: "SSS-Rank", rank: "SSS", draft: true },
      { kind: "passive", to: "enemy", text: "Scorching Invasion inflicted by Ardeo can further reduce the target's Fire DMG Resistance by 5%.", buffs: [{ stat: "Fire Resistance", value: -5, adds: true }], skill: "SSS-Rank", rank: "SSS" },
      { kind: "passive", to: "self", text: "Ignition DMG from Ardeo increases by 30%.", buffs: [{ stat: "Ignition DMG", value: 30 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "Ishmael: Parhelion": [
      { kind: "conditional", to: "self", text: "Deals 30% more Extra DMG during the Dominator Form.", buffs: [{ stat: "Extra DMG Bonus", value: 30 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "passive", to: "self", text: "Signature - Prime Entity and Signature - Silent Punishment deal 30% more Extra DMG.", buffs: [{ stat: "Extra DMG Bonus", value: 30 }], skill: "SSS+ Rank", rank: "SSS3", draft: true },
      { kind: "passive", to: "self", text: "Phantom Annihilation and Signal Orbs deal 30% more Extra DMG.", buffs: [{ stat: "Extra DMG Bonus", value: 30 }], skill: "SSS+ Rank", rank: "SSS6", draft: true }
    ],
    "Jetavie: Daybreak": [
      { kind: "conditional", to: "self", text: "Extra DMG Bonus increases by 30% during the Panoptic Segmentation Mode.", buffs: [{ stat: "Extra DMG Bonus", value: 30 }], skill: "SS-Rank", rank: "SS", draft: true }
    ],
    "Vergil": [
      { kind: "passive", to: "self", text: "Signature Moves and additional damage dealt by Judgment Cut End at the cost of Truewill gain a 30% Extra DMG Bonus.", buffs: [{ stat: "Extra DMG Bonus", value: 30 }], skill: "SSS+ Rank", rank: "SSS3", draft: true },
      { kind: "active", to: "self", text: "Basic Attacks, Judgment Cuts, and follow-up damage dealt by Judgment Cuts at the cost of Truewill gain a 50% Extra DMG Bonus.", buffs: [{ stat: "Extra DMG Bonus", value: 50 }], skill: "SSS+ Rank", rank: "SSS6", draft: true },
      { kind: "passive", to: "self", text: "In SDT Form, Vergil gains a 20% Extra DMG Bonus.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }], skill: "SSS+ Rank", rank: "SSS+", draft: true }
    ],
    "Discord: Secator": [
      { kind: "passive", to: "self", text: "Devouring Etch Stacks provide a 20% higher Extra DMG Bonus.", buffs: [{ stat: "Extra DMG Bonus", value: 20 }], skill: "SS-Rank", rank: "SS", draft: true },
      { kind: "conditional", to: "self", text: "The Extra DMG Bonus granted for Purgatory Shear by performing 3-Pings during Converding Edge now increases by 45% more.", buffs: [{ stat: "Extra DMG Bonus", value: 45 }], skill: "SSS-Rank", rank: "SS3", draft: true }
    ]
  }
};
