/* Text shown on the Assets pages, kept out of app.js because it is long.
   Memory bonuses: https://huaxu.app/na/wiki/memories
   Weapons: https://grayravens.com/wiki/Weapons/5%E2%98%85_Weapons and https://grayravens.com/wiki/Weapons/6%E2%98%85_Weapons and https://huaxu.app/na/wiki/weapons */

// Memory set name: [2-piece bonus, 4-piece bonus, 6-piece bonus if it has one]
const MEMORY_EFFECTS = {
  "Aline": ["Extra DMG Bonus increases by 5% and Ice DMG increases by 5%.", "Base DMG of Pure Color: Theme Emphasis and Color Mix: Clash of Concepts increases by 50%. Base DMG of Vibrant Brushstroke increases by 80%."],
  "Alphonse": ["Fire DMG increases by 10%.", "The Base DMG of Flame Eruption and Thermal Erosion increases by 100%. Firepower Bulwark will inflict Scorching Invasion on the target hit, which will reduce their Fire Resistance for 8s. Duration resets every time it is triggered."],
  "Barcelo": ["ATK increases by 7% and Dark DMG and Plasma Beam DMG increase by 3%.", "Base DMG of Invitation to a Radiant Dream doubles."],
  "Bathlon": ["ATK increases by 3% and Dark DMG increases by 7%", "Extra DMG Bonus increases by 10%. Attacking a target will inflict them with Corruption, reducing their Dark Resistance by 15% for 8s (10s cooldown on the same target). Attacking targets affected by Corruption will trigger an Explosion that deals 600% Dark DMG (6s cooldown on the same target)."],
  "Boone": ["Dark DMG increases by 10%.", "Doubles the Base DMG increase effect of Karenina: Scire's Kinetic Energy for Starshatter Horizon and the Base DMG multiplier of Leap Attack and Radiant Whirlwind."],
  "Bulgakov": ["Nihil DMG increases by 10%", "Upon entering battle, additionally gains 3 Red Orbs after using Fatal Kiss for the first time. Extra DMG of Fatal Kiss and Death's Promise increases by 50%."],
  "Bunsen": ["Physical DMG increases by 5% and Ultima Slash DMG increases by 10%.", "When Truewill is 5 or greater, ATK increases by 5%, and Ultima Slash DMG increases by 10%."],
  "Burana": ["ATK increases by 5%. Physical DMG and Glaciation DMG increase by 5%. SS Rank Up bonus: After casting Rhythmic Piercing, when switched out, automatically casts Signature Move - Majestic Interlude (cannot reduce Noise stacks).", "Gains 2 Signal Orbs upon casting Rhythmic Piercing. Damage of Echoing Melody, Rhythmic Piercing, Signature - Majestic Interlude, and Signature - Note of Termination doubles."],
  "Catherine": ["QTE and 3-Ping skills reduce the target's Physical DEF by 20% for 8s. 10s cooldown.", "When taking damage, gains a shield that absorbs 1000 DMG, as well as increasing the Physical DMG dealt by 15% for 5s. 8s cooldown."],
  "Chang Wuzi": ["Physical DMG increases by 10%", "Harmonic Orbs' Base DMG increases by 100%. The effect of Piercing Blow launched by Hanying: Solacetune increases by 20%. Upon quitting the Lunartone Field, the field will still exist for 12s and deal 50% Physical DMG to enemies within it once every second."],
  "Charlotte": ["Basic Attacks deal 5% more DMG. ATK increases by 7%.", "Glowing Lanternlight deals 50% more Base DMG. Afterglow Shadow deals 100% more Base DMG. Every time upon entering Luminous Realm, rearranges the Signal Orbs when casting Glowing Lanternlight."],
  "Chen Jiyuan": ["ATK increases by 3% and Ice DMG increases by 7%", "Extra DMG Bonus increases by 10%. Attacking a target will inflict them with Frost, reducing their Ice Resistance by 15% for 8s (10s cooldown on the same target). Attacking targets affected by Frost will trigger an Icy Blast that deals 600% Ice DMG (6s cooldown on the same target)."],
  "Chaos": ["ATK increases by [r]5%[/r]. Nihil DMG increases by [r]5%[/r].", "Consuming Signal Orbs increases the amount of [r]Prayer[/r] and [r]Glory[/r] gained by [r]50%[/r]. Base DMG of the Follow-Up Attack from [r]I Among All Things[/r] increases by [r]36%[/r]."], // CN beta, see BETA_PREVIEW
  "Cleopatra": ["Nihil DMG increases by 10%", "Gains Eclipse Points 100% faster. Luna: Oblivion gains 30% Extra DMG Bonus when in Main Sequence/Finality."],
  "Clusius": ["Fire DMG increases by 5% and Ignition DMG increases by 10%.", "When casting a Signature Move, ATK increases by 5% and Ignition DMG increases by 10% for 10s. Duration resets every time it is triggered."],
  "Cogito": ["ATK increases by 5% and Lightning DMG and Glaciation DMG increase by 5%.", "Extra DMG of Delve, Manifest, Deflect, Infuse, and Recede increases by 100%."],
  "Condelina": ["Basic Attack's Extra DMG Bonus increases by 15%.", "Basic Attacks have a 50% chance to go berserk, increasing the Extra Damage Bonus of Basic Attack by 20% for 5s. 8s cooldown."],
  "Cottie": ["Gains 20% more Energy when pinging an orb. Signature Move requires 20% less Signature Energy.", "Extra DMG Bonus increases by 15% for 10s when performing a Signature Move. Gains Super Armor that increases Extra DMG Reduction by 20% for 5s after the Signature Move. Triggering these effects again will renew their duration."],
  "Da Vinci": ["When QTE is triggered, the controlling character gains 10% ATK and 20% DEF for 8s. Duration resets every time it is triggered.", "When QTE is triggered, increases another character's QTE charge count by 1 and activates it. CD: 8s. If there are 3 characters on the field, all characters' ATK is increased by 20% for 2s. Duration resets every time it is triggered.", "Da Vinci 4-piece set effect removes cooldown restrictions. Cannot stack with effects of the same type."],
  "Darwin": ["For each orb pinged, Extra DMG Bonus increases by 3% for 4s. Can be stacked up to 5 times. Duration resets every time it is triggered.", "Records the color of Signal Orbs pinged. When all 3 colors are recorded, unleashes a 12m shockwave that deals 600% Physical DMG and resets the record."],
  "Derketo": ["Dark DMG increases by 10%.", "Base DMG of Torrent Orbs, Tidal Orbs, and Signature - Sunken Finale increases by 100%. After casting Signature - Sunken Finale, if Lamia is switched out of battle, she will still cast co-attacks when any teammate actively casts their Signature. Co-attacks deal 3000% Dark DMG each time, and can be triggered up to 3 times after every Signature - Sunken Finale."],
  "Diesel": ["Lightning DMG increases by 10%.", "The efficiency of acquiring Blade Aura increases by 50%. The Base DMG of Unquenchable Flare's Leaping Thrust increases by 50%, and the Base DMG of Signature - Weave: Karmic Inferno increases by 80%."],
  "Einsteina": ["QTE and 3-Ping skills reduce the target's all Elemental Resistance by 15% for 8s. 10s cooldown.", "When taking damage, releases an elemental aura, gaining 20% Elemental Resistance for 5s. All Elemental DMG dealt increases by 15% when the aura is present. 8s cooldown."],
  "Elizabeth": ["ATK increases by 5% and Fire DMG increases by 5%.", "Extra DMG Bonus of Oaths will increase by 50%. When equipped by Liv: Empyrea, upon a 3-Ping by any team member, Liv: Empyrea's drones will appear and cast White Oracle against the target, dealing damage equal to 3% Liv: Empyrea's ATK every second for 20s. This effect can be stacked up to 5 times. Meanwhile, Liv: Empyrea will restore HP equal to 15% of her ATK every second for team members within the range for 4s."],
  "Feynman": ["ATK increases by 5% and Fire DMG and Plasma Beam DMG increase by 5%.", "The effect of Flare Points on Ignited Radiance's Base DMG is doubled."],
  "Flamel": ["Dark DMG increases by 5% and ATK increases by 5%", "After entering annihilation state, the aphotic DMG increases by 30%. DMG of End is Nigh increases by 30%. Gain extra 10 Energy after the annihilation orb is eliminated."],
  "Fran": ["Lightning DMG increases by 5% and Extra DMG Bonus increases by 5%.", "Dusk Fluorescence and Forest Predator's Base DMG increases by 100%. Wolfspirit Release's Base DMG increases by 70%."],
  "Frederick": ["Each dodge increases Movement Speed by 15% and Extra DMG Bonus by 5% for 5s. Can be stacked up to 3 times. Duration resets every time it is triggered.", "Triggering Matrix reduces all enemies' Speed by 20% and Extra DMG Reduction during Matrix/Hypermatrix Deduction/Overlink Ascension by 15% for 4s. 8s cooldown."],
  "Gloria": ["Attacks reduce the target's all Elemental Resistance by 6% for 5s. 12s cooldown.", "When taking damage, reduces all Elemental Resistance of enemies within 5m by 6% for 7s. Duration resets every time it is triggered."],
  "Guinevere": ["Healing effect increases by 10%. Next healing effect increases the target's all Elemental DMG and Resistance by 10% for 5s. 8s cooldown.", "Each healing cast will charge up the drone. When the drone is fully charged, the next healing effect will consume all charged energy to summon an elemental drone. The drone automatically follows the ally with the lowest HP percentage, healing allies in a 5m radius for 2% maximum HP per second and increasing their all Elemental DMG by 15% for 5s. 12s cooldown."],
  "Hanna": ["Extra DMG Bonus of 3-Ping skills increases by 25%.", "For every 30s, enters Matrix upon a 3-Ping and gains a random Signal Orb."],
  "Heisen": ["All ATK increases by 3% and Lightning DMG increases by 7%.", "Extra DMG Bonus increases by 10%. Attacking a target will inflict them with Electrocute, reducing their Lightning Resistance by 15% for 8s (10s cooldown on the same target). Attacking targets affected by Electrocute will trigger a Thunderstorm that deals 600% Lightning DMG (6s cooldown on the same target)."],
  "Heraclitus": ["ATK increases by 5% and Fire DMG and Plasma Beam DMG increase by 5%.", "Increase Aura Value accumulation efficiency by 100% and double the multipliers of Signature - Crowd Slash and Signature - Eclipse Daybreak."],
  "Herschell": ["ATK increases by 5% and Lightning DMG and Ignition DMG increase by 5%.", "Thunderfire Domain and Blazing Astral Domain inflict Resistance Reduction while dealing damage for 8s. QTE continuous damage also applies Resistance Reduction for 2s. Base DMG of Cosmic Starstrike and Starshard Slash is doubled, and casting them grants two Signal Orbs, prioritizing 3-Ping Orb combinations."],
  "Hervor": ["ATK increases by 5%. Fire DMG and Darkflow DMG increase by 5%.", "Gains 3 bonus Blue Orbs after casting Scorched in Void. Doubles the bonus Absolute Pyre duration granted by pinging a set of Red Orbs."],
  "Isabel": ["ATK increases by 5% and Ice DMG increases by 7%.", "Frost-Treated Blade: Quench deals 15% more Base DMG."],
  "Jack": ["ATK increases by 5% and Fire DMG increases by 7%.", "Basic Attack combo has 10% more Extra DMG Bonus and returns 10 bonus Deception Points."],
  "Jeanne": ["ATK increases by 5%. Dark DMG and Raydiance DMG increase by 5%.", "Severed Sea DMG is doubled. When casting Corrosive Chain, gains 10 Prayer stacks per Commandment point consumed. Consuming 9 Commandment points grants an additional 45 Prayer stacks and triggers Matrix if it is not on cooldown."],
  "Ji Bo'an": ["ATK increases by 5% and Ice DMG increases by 5%.", "The Base DMG multiplier of Will Bearer, Snow Drifter, and Mountain Caller increases by 100%. Sovereign's Presence's DMG multiplier is doubled."],
  "Joanna": ["ATK increases by 5%. Ice DMG and Raydiance DMG increase by 5%.", "Data Domain: Flash Retention DMG increases by 125%. Data Domain: Barrier Rift DMG doubles."],
  "Keats": ["Physical DMG and Ignition DMG increase by 5%. Extra DMG Bonus increases by 5%. When Veronica restores HP to allies, allies gain the Deep Penetration effect that increases CRIT DMG by 20%, as well as 75% CRIT Rate, lasting 8s. Duration resets every time it is triggered.", "Clearing Red Orbs with Heavy Edge grants Signature Energy. Each Red Orb cleared grants 5 Purge Value. When 9 or more Red Orbs are cleared in a single instance, each Red Orb beyond the 9th grants an additional 5 Purge Value. Base DMG of Raging Thornfire and Severing Domain increases by 50%. During Execution, each Purge Value consumed increases Ruinous Ember's Base DMG by 0.5%, up to a maximum of 50%. This enhancement resets when exiting the battlefield or casting Ruinous Ember."],
  "Klenova": ["Ice DMG increases by 5% and Glaciation DMG increases by 10%.", "When there are Ice Spikes, ATK increases by 5% and Glaciation DMG increases by 10%."],
  "Koya": ["Extra DMG increases by 10%.", "Gains 20% energy when switched in. Signal Orb Skill DMG increases by 10% while a shield exists."],
  "Leeuwenhoek": ["ATK increases by 3% and Physical DMG increases by 7%", "The effect of Piercing Blow launched by Rosetta: Rigor increases by 20%. Attacks at targets hit by Piercing Blow will deal 5% more damage."],
  "Liliana": ["ATK increases by 5% and Extra DMG increases by 5%.", "Extra DMG increases by 10% in Matrix."],
  "Liston": ["Ice DMG increases by 10%. Casting [QTE - Point Blank] triggers [Frozen Zone] for 8s. Duration resets every time it is triggered.", "When [QTE - Frozen Zone]/[Signature - Frozen Zone] deals DMG, triggers Frost Corrosion and reduces the target's Ice Resistance for 2s/8s. Duration resets every time it is triggered. In Repeater Mode, each shot adds an extra stack of Maim, with a stacking limit of 24. When casting Destructive Wave, the Base DMG increase effect of each Correction Projectile increases to 10%."],
  "Lucrezia": ["Lightning DMG increases by 10%.", "Upon triggering Chord, gain bonus 15 energy and 10% Extra DMG Bonus for 5s."],
  "Marco": ["Deals 7% more Physical DMG and 5% more Basic Attack DMG.", "When Pulao: Dragontoll catches Dragon Axe while being hit, removes her own Hit status and throws it again. Meanwhile, removes the red penalty on the Dodge Gauge and restores 250 Dodge Gauge value."],
  "Mousme": ["Ice DMG increases by 10%.", "Doubles the DMG dealt by Red Dwarf's Gaze, Brown Dwarf's Monologue, Blue Dwarf's Tears, and Ribbon Circuit. Light-Catching Energy gained from Dust Convergence and Astral Oath is doubled."],
  "Natasha": ["ATK increases by 5%. Lightning DMG and Darkflow DMG increase by 5%.", "Enhanced Base DMG effect of Delicate Heart doubles."],
  "Nimue": ["ATK increases by 5%. Dark DMG and Ultima Slash DMG increase by 5%.", "In Nessos Mimic, Signature Energy gained is doubled; the Signature Base DMG boost from consuming Overridden Blessing is doubled (up to 90% increase)."],
  "Patton": ["ATK increases by 3% and Physical DMG increases by 7%.", "Extra DMG Bonus increases by 10%. Attacking a target will inflict them with Impale, reducing their Physical Resistance by 7% for 8s (10s cooldown on the same target). Attacking targets affected by Impale will trigger an Explosion that deals 600% Physical DMG (6s cooldown on the same target)."],
  "Pavlichenko": ["ATK increases by 5%. Ice DMG and Ignition DMG increase by 5%.", "Multiplier of Signature - Silenced Abysslight doubles."],
  "Pesanteur": ["ATK increases by 5%. Dark DMG and Ultima Slash DMG increase by 5%.", "Abyssal Tactics and Abyssal Tactics: Combo deal 50% more Extra DMG. The Base DMG bonus granted by each stack of Abyssal Beacon increases to 35%. Each time Anabasis enters the battlefield, casting Kindler's Light for the first time restores 2 Kindler's Orbs."],
  "Philip II": ["Increase Heal by 10%. Healing allies increases their Physical DMG and DEF by 10% for 5s (CD: 8s).", "A healing drone will be charged when healing is performed. When fully charged, the next time you performing healing will consume all charged energy to summon the healing drone. It will follow an ally with the lowest HP percentage, healing allies in a 5m radius for 2% maximum HP per second and increasing their Physical DMG by 15% for 5s. 12s cooldown."],
  "Poincare": ["Dark DMG increases by 5% and Darkflow DMG increases by 10%.", "When casting a Signature Move, ATK increases by 5% and Darkflow DMG increases by 10% for 10s. Duration resets every time it is triggered."],
  "Santiago": ["ATK increases by 5%. Physical DMG and Darkflow DMG increase by 5%.", "The Piercing Strike effect applied by Karenina: Effulgence is increased by 20%. Base DMG of Boundless Deluge is increased by 100%."],
  "Seraphine": ["ATK increases by 5% and Dark DMG increases by 5%.", "A random Reprise deals 100% more damage. Allies healed by Selena: Capriccio gain a Dark Radiation effect of dealing 10% more Dark DMG for 8s. The duration will be reset every time the effect is triggered."],
  "Shakespeare": ["All ATK increases by 3% and Fire DMG increases by 7%.", "Extra DMG Bonus increases by 10%. Attacking a target will inflict them with Burn, reducing their Fire Resistance by 15% for 8s (10s cooldown on the same target). Attacking targets affected by Burn will trigger an Explosion that deals 600% Fire DMG (6s cooldown on the same target)."],
  "Shelley": ["Lightning DMG increases by 10%.", "Gains Super Armor when casting a 3-Ping and Combo Strike. Whenever taking DMG during a 3-Ping, Gear-Break Combo, or Assault-Rising Combo, loses Dodge Gauge instead of HP until the DMG taken exceeds the available Dodge Gauge."],
  "Signa": ["Physical DMG increases by 5% and Extra DMG Bonus increases by 5%.", "The Base DMG of Imprisoning Co-Strike and Soulbreaking Co-Strike increases by 100%. Allies healed by Echo gain an extra 20% CRIT DMG and 75% CRIT Rate for 8s. Triggering this effect again will renew its duration."],
  "Sothoth": ["Nihil DMG increases by 10%.", "Casting Phantom Annihilation grants 18/36/36/36/54 Collapse Points based on the hit count. Casting Ethereal Mirage grants 150 Phantom Points immediately. Casting Dimensional Collapse increases the Base DMG of the next Signature - Silent Punishment by 100%. When hitting enemies with Hyperspace Realm as a Tank/Breaker, reduces enemy Elemental Resistance based on Observation Notes. When Hyperspace Realm is active, as an Amplifier/Overlinker, heals allies for 8% of ATK per second and increases their Elemental DMG based on Observation Notes."],
  "Tifa": ["ATK increases by 5% and Lightning DMG increases by 5%", "DMG from Spear Lunge increases by 50%. Victorious War Flag causes Turbulence Interference on the target for 2s. Refreshes every time it is triggered. Basic DMG from Lightning Fall increases by 100%."],
  "Turing": ["Fire DMG increases by 10%.", "Hypermatrix Strike and Signature - Collapsing Realm's Base DMG increases by 100%. Casting Hypermatrix Strike in Hypermatrix increases the duration of Hypermatrix by 1s."],
  "Unimate": ["Increases Fire DMG by 10%.", "Oops! Missed it!/\"Perfect!\"/Burning Blow deals 100% more Base DMG. Nanami: Starfarer's QTE Skill will inflict Scorching Invasion that reduces the target's Fire Resistance by 15% upon hitting it for 8s."],
  "Wilde": ["Lightning DMG increases by 5% and Plasma Beam DMG increases by 10%.", "ATK +5% and Plasma Beam DMG +10% during Electric Storm Flash."],
  "Wu'an": ["Basic Attack's Extra DMG Bonus increases by 5%, Physical DMG increases by 7%.", "The Super Armor of Sweeping Tempest lasts 2s longer. Physical DMG increases by 15% while Super Armor is active."],
  "Carrielynn": ["Basic Attack's Extra DMG Bonus increases by 10%.", "Basic Attack's Extra DMG Bonus increases by 15% when not attacked. This effect enters a 12s cooldown upon being attacked."],
  "Aife": ["For each orb pinged, Extra DMG Bonus increases by 2% for 3s. Can be stacked up to 5 times. Duration resets every time it is triggered.", "Enters Matrix upon a 3-Ping. 60s cooldown."],
  "Mozart": ["Extra DMG Bonus increases by 15% when in Matrix.", "Deals 200% damage to all enemies on screen when you enter Matrix."],
  "Ike": ["Extra DMG Bonus increases by 2% and Elemental DMG increases by 4%.", "When dealing Elemental DMG, you have a 15% chance to inflict Burn, Electrocute, Frost, and Corruption depending on the element. Lasts 5 seconds and has 8 second cooldown on the same unit."],
  "Voltaire": ["Attacks reduce the target's DEF by 10% for 5s. 12s cooldown.", "When taking damage, reduces the attacker's Physical DEF by 15% for 7s. Can be stacked up to 2 times. Duration resets every time it is triggered."],
  "Samantha": ["Healing effect increases by 5%. Next healing effect increases the target's Elemental DMG by 8% for 4s. 5s cooldown.", "The next healing effect adds an elemental aura that increases the Elemental DMG and Elemental Resistance of the allies in the area by 8% and 5% respectively. 10s cooldown."],
  "Richelieu": ["Healing effect increases by 5%. Next healing effect increases the target's Physical DMG by 8% for 4s. 5s cooldown.", "Gains a random Signal Orb for every 8 orbs pinged. 5s cooldown."],
  "Lucia - Summer Daze": ["Basic Attack DMG increases by 10%.", "After any 3-Ping, randomly gain one of the below effects for 3s. 4s cooldown. Wild Rocker: All DMG increases by 7%. Soothing Chord: Receives a shield equal to 15% of your Defense. The shield refreshes when this effect is triggered again."],
  "Lee - Celebration under the Moon": ["Total resistance increases by 10% during dodge for 3s.", "The own max. HP restores 10% when entering Matrix, and is triggered every 30s."],
  "Liv - United": ["Movement speed increases by 10%.", "After 3-Ping, heals for 10% more and gains a 10% shield for 5 seconds."],
  "Chrome - Banquet": ["DEF increases by 10%.", "After a 3-Ping, gain a shield of 15% max HP for 8s. Can be triggered once per 8s."],
  "Luna - Fullmoon Laurel": ["Every 20s, receives a healing effect equal to 10% of max HP.", "Every 30s, when taking DMG, gains a shield equal to 25% of max HP, lasting for 5s."],
  "Bianca - Tipsy Night": ["Movement speed increases by 10%.", "After a 3-Ping, DEF increases by 10% for 5s."],
  "Cerberus - Rave Party": ["DEF increases by 10%.", "After a 3-Ping, recover HP equal to 50% of ATK of self. Can be triggered once every 5s."],
  "Liv - Reindeer": ["Signal Orb skills' Extra DMG Bonus and healing affect increases by 5%.", "Attacks have a 20% chance to drop Christmas gifts next to the enemy. Picking up a gift restores 5 Energy and increases Extra DMG Bonus by 5%. 10s cooldown."],
  "Vera - Scarlet Summers": ["Upon a 3-Ping, gains 5% ATK for 5s. Cooldown: 10s.", "While in Matrix, restores HP equal to 200% of the current ATK next time when dealing DMG. Cooldown: 25s."],
  "New Year Fireworks": ["ATK increases by 5%.", "For every 3 Red Orbs pinged, summons 4 red packets that deal 10% Fire DMG when they touch the enemy. Lasts 10s. Cooldown: 30s."],
  "Lantern Festival - Reunion": ["After performing a 3-Ping or QTE skill, releases a lantern to follow the character on field, increasing the ATK and Movement Speed of nearby allies by 7% for 15s. Cooldown: 30s."],
  "Liv - Ceremony": ["Gains a healing effect equal to 15% of own max HP every 20s.", "When taking DMG, gains a shield equal to 20% of own max HP for 5s. Cooldown: 30s."],
  "Kuriko - Eternal": ["When attacking, has a 20% chance to call an artillery strike, each shell dealing 40% Physical DMG to the target. Cooldown: 15s."],
  "Boudica": ["Basic Attack's Extra DMG Bonus increases by 7%.", "All DMG dealt and Movement Speed are increased by 5% and 10% when in Matrix. Extra DMG Bonus increases by 3% upon dealing DMG. It can only be triggered once per 2s. Stacks up to 5 times until taking DMG."]
};

// [owner, weapon name, weapon type, image path, effect, optional rank]
// Standalone 5-star weapons have no frame owner in the row. FIVE_STAR_WEAPON_OWNERS below gives most of them one (their element tab);
// the rest show in the tab of every element whose frames use their type.
const FIVE_STAR_WEAPONS = [
  ["", "Abyss Forgefire", "Cross Cannon", "assets/weapons/5stars/e2heavycrossmd020011.png", "Grants +10% Dark DMG.", 5],
  ["", "Animus", "Co-Bot", "assets/weapons/5stars/e2ballrobotmd020011.png", "When No. 21: XXI uses a Shadow Prism attack or interrupts an enemy, the Co-Bot releases a Force Wave for 50% AoE Dark DMG (1s cooldown). Twilight Matrix and Resonance Pulse gain 10% Extra DMG Bonus.", 5],
  ["", "Base Fog", "Folding Buzzsaw", "assets/weapons/5stars/e2chainsawmd020011.png", "Grants +10% Lightning DMG.", 5],
  ["", "Bipolar Star Rift", "Scepter", "assets/weapons/5stars/e2wandmd020011.png", "After making a Prayer, gain 15% Extra DMG Bonus for 10s.", 5],
  ["", "Blooming Rose", "Uniframe: Chain Blade", "assets/weapons/5stars/e2luolanmd020011.png", "Using a valid combo twice within 6s grants +10% All DMG for 5s; triggering it again refreshes the duration.", 5],
  ["", "BX-02M Fellfrost", "Cylinder Katana", "assets/weapons/5stars/e2ssalphamd020011.png", "Grants +10% Ice DMG.", 5],
  ["", "Celestial Reflection", "Keystaff", "assets/weapons/5stars/e2keywandmd020011.png", "Grants +10% Nihil DMG.", 5],
  ["", "Clock Hands", "Zafkiel - Dual Guns", "assets/weapons/5stars/e2kurumimd020011.png", "Grants +10% Dark DMG.", 5],
  ["", "Comet's Edge", "Mantis Blades", "assets/weapons/5stars/e2bangbinatamd020011.png", "Grants +10% Ice DMG.", 5],
  ["", "Crowned Laurel", "Bowstring Rapier", "assets/weapons/5stars/e2lyreswordmd020011.png", "Grants +10% Physical DMG.", 5],
  ["", "Cruel Oath", "Katana (NieR)", "assets/weapons/5stars/e39smd010011.webp", "Overclock Indicator DMG increases by 10%.", 5],
  ["", "Cyan Blossom", "Lotus Wheel", "assets/weapons/5stars/e2lotusblademd020011.png", "Grants +10% Lightning DMG.", 5],
  ["", "Dark Moon", "Chakram", "assets/weapons/5stars/e2circlemd020011.png", "Grants +10% Nihil DMG.", 5],
  ["", "Death's Plume", "Judgment Scythe", "assets/weapons/5stars/e2sicklemd020011.png", "Grants +10% Nihil DMG.", 5],
  ["", "Despair Breaker", "Blast Hammer", "assets/weapons/5stars/e2hammermd020011.png", "Grants +10% Dark DMG.", 5],
  ["", "Devil Hunter Sword", "Devil Sword", "assets/weapons/5stars/e2ddevilsworddantemd020011.png", "Grants +10% Fire DMG.", 5],
  ["", "Dual Rainbows", "Beam Gunlance", "assets/weapons/5stars/e2beamlancemd020011.png", "Grants +10% Ice DMG.", 5],
  ["", "Dynamo Greatsword", "Greatsword", "assets/weapons/5stars/e2claymoremd050011.png", "Attacks have a 10% chance to send out a shockwave that deals 100% Physical DMG to nearby enemies.", 5],
  ["", "Eternal Peace", "Revolver", "assets/weapons/5stars/e2revolvermd020011.png", "Grants +10% Ice DMG.", 5],
  ["", "FA2D-AP", "Gun Set", "assets/weapons/5stars/e2riflemd020011.png", "Grants +10% Ice DMG.", 5],
  ["", "Falcon E-3320", "Bow", "assets/weapons/5stars/e2bowmd050011.png", "When no enemies are within 2m, gain 10% CRIT Rate and 10% CRIT DMG.", 5],
  ["", "Fiery Twilight", "Dual-Bladed Lance", "assets/weapons/5stars/e2bladespearmd020011.png", "Grants +10% Fire DMG.", 5],
  ["", "Firecrackers", "Cannon", "assets/weapons/5stars/e2sleevemd110011.png", "While Artillery Tactics or Thermal Armament is active, dealing DMG triggers an explosion at the target for 250% total Physical DMG (10s cooldown).", 5],
  ["", "FPT-II - Mod", "Robotic Arm", "assets/weapons/5stars/e2armmd020011.png", "Grants +10% Lightning DMG.", 5],
  ["", "Glazed Enigma", "Moon Umbrella", "assets/weapons/5stars/e2brollymd020011.png", "Grants +10% Dark DMG.", 5],
  ["", "Glimpse", "Uniframe: Greatsword", "assets/weapons/5stars/e2kamumd020011.png", "After a 3-Ping, gain 12% Extra DMG Bonus for 4s.", 5],
  ["", "Glorious Knight", "Banner Spear", "assets/weapons/5stars/e2lancemd020011.png", "Grants +10% Lightning DMG.", 5],
  ["", "Guardian Mount", "Levi-Gun", "assets/weapons/5stars/e2floatmd050011.png", "Gain 1 random Signal Orb for every 30 combos (8s cooldown).", 5],
  ["", "Guiyun", "Uniframe: Glaive", "assets/weapons/5stars/e2qumd020011.png", "After using a Blue Orb skill, gain 10% Physical DMG for 5s; further triggers refresh the duration.", 5],
  ["", "Kara Type I Gunblade", "Gunblade", "assets/weapons/5stars/e2gunblademd020011.png", "After a 3-Ping, gain 5% All DMG for 5s.", 5],
  ["", "Kuji no Sada", "Katana", "assets/weapons/5stars/e2swordmd050011.png", "Attacks have a 20% chance to call down a lightning strike for 50% Physical DMG (3s cooldown).", 5],
  ["", "Lethal Shadow", "Fusion Gunsword", "assets/weapons/5stars/e2pistolmd020011.png", "Grants +10% Dark DMG.", 5],
  ["", "Lightning Spark", "Saw", "assets/weapons/5stars/e2sawmd050011.png", "Attacks have a 30% chance to inflict Broken Armor, lowering the target's DEF by 5% for 3s. It stacks up to 5 times, and further triggers refresh the duration.", 5],
  ["", "Magma Pillar", "Cannon", "assets/weapons/5stars/e2sleevemd050011.png", "After a 3-Ping, gain 12% ATK for 4s; further triggers refresh the duration.", 5],
  ["", "Marrow's Glimmer", "Rhythmic Ray", "assets/weapons/5stars/e2gymnasticmd020011.png", "Grants +10% Ice DMG.", 5],
  ["", "Mirage Halberd", "Radiant Halberd", "assets/weapons/5stars/e2halberdmd020011.png", "Grants +10% Dark DMG.", 5],
  ["", "Mist Netherlight", "Pyro Katana", "assets/weapons/5stars/e2tachiamd020011.png", "Grants +10% Fire DMG.", 5],
  ["", "Moonside Petal", "Pipa", "assets/weapons/5stars/e2pipamd020011.png", "Grants +10% Physical DMG.", 5],
  ["", "Neapolitan Solo", "Flute Sword", "assets/weapons/5stars/e2fluntmd020011.png", "Grants +10% Dark DMG.", 5],
  ["", "Night Sunderer", "Lashblade", "assets/weapons/5stars/e2chainswordmd020011.png", "Grants +10% Dark DMG.", 5],
  ["", "Nuclear Meltdown δ", "Composite Armaments", "assets/weapons/5stars/e2superlimd020011.png", "Grants +10% Fire DMG.", 5],
  ["", "Odette", "Uniframe: Cello Blade", "assets/weapons/5stars/e2cellomd020011.png", "A 3-Ping grants 3% ATK for 5s, stacking up to 5 times; new triggers refresh the duration.", 5],
  ["", "Pale Plume", "Trailblade", "assets/weapons/5stars/e2sabremd020011.png", "Grants +10% Fire DMG.", 5],
  ["", "Phoenix Edge", "Longsword", "assets/weapons/5stars/e2jianmd020011.png", "Grants +10% Ice DMG.", 5],
  ["", "Polar Night", "Swordstaff", "assets/weapons/5stars/e2bigswordmd020011.png", "Grants +5% ATK and +10% CRIT DMG.", 5],
  ["", "Progressive Knife", "Uniframe: Rev Blade", "assets/weapons/5stars/e2nuoanmd020011.png", "Signal Orb ping DMG increases by 20%.", 5],
  ["", "Raijin", "Powered Arms", "assets/weapons/5stars/e2packmd020011.png", "Grants +10% Lightning DMG.", 5],
  ["", "Ray Slasher", "Kinetic Greatsword", "assets/weapons/5stars/e2greatswordmd020011.png", "Grants +10% Fire DMG.", 5],
  ["", "Red Shift", "Mega Saw", "assets/weapons/5stars/e2cuttingmd020011.png", "Grants +10% Fire DMG.", 5],
  ["", "Red Sprite", "Daisho", "assets/weapons/5stars/e2alphamd020011.png", "Grants +10% Lightning DMG.", 5],
  ["", "Returning Wind", "Folding Fan", "assets/weapons/5stars/e2fanmd020011.png", "Grants +10% Physical DMG.", 5],
  ["", "Reversal Node", "Halberd Blade", "assets/weapons/5stars/e2lamiyamd020011.png", "Grants +10% Dark DMG.", 5],
  ["", "RL-03C Black Spike", "Spear Shield", "assets/weapons/5stars/e2spearmd020011.png", "After casting a small-, medium-, or wide-area electromagnetic beam, gain 10% ATK for 3s; further triggers refresh the duration.", 5],
  ["", "Rock Cannon", "Bladed Cannon", "assets/weapons/5stars/e3rockcannon5md010011.png", "Grants +10% Fire DMG.", 5],
  ["", "Scarlet Star", "Chrono Spindle", "assets/weapons/5stars/Scarlet Star.webp", "Nihil DMG increases by [r]10%[/r].", 5], // CN beta (BETA_PREVIEW)
  ["", "Skybound Beats", "Digital Warboots", "assets/weapons/5stars/e2shoesmd020011.png", "Grants +10% Ice DMG.", 5],
  ["", "Skyradiance", "Lance", "assets/weapons/5stars/e2dragonlancemd020011.png", "Grants +10% Physical DMG.", 5],
  ["", "Solar Ring", "Amplifier", "assets/weapons/5stars/e2ringmd020011.png", "Pinging three Signal Orbs of different colors within 6s grants 15% All DMG for 8s.", 5],
  ["", "Sparkle ZL-09 - Mod", "Shield Axe", "assets/weapons/5stars/e2swordaxemd020011.png", "Grants +10% Lightning DMG.", 5],
  ["", "Spindrift Shimmer", "Drift Anchor", "assets/weapons/5stars/e2anchormd020011.png", "Grants +10% Physical DMG.", 5],
  ["", "Star of Bethlehem", "Greatsword", "assets/weapons/5stars/e2claymoremd110011.png", "3-Pings create an aura that grants 8% ATK and Movement Speed for 15s (30s cooldown).", 5],
  ["", "Stone Heart", "Dagger", "assets/weapons/5stars/e2daggermd050011.png", "Performing consecutive 3-Pings grants 15% Extra DMG Bonus for 5s; further triggers refresh the duration.", 5],
  ["", "Trio-Claws", "Claw Blades", "assets/weapons/5stars/e2clawmd020011.png", "Grants +10% Lightning DMG.", 5],
  ["", "Type-4O Lance", "Tactical Lance", "assets/weapons/5stars/e3a2md010011.png", "Deploying POD: Shield grants A2 10% Physical DMG; sliding for 1s raises the bonus by another 5%.", 5],
  ["", "Virtuous Contract", "Katana & Greatsword", "assets/weapons/5stars/e22bmd010011.webp", "Grants +10% Physical DMG while in Battle Stance.", 5],
  ["", "White Night's Noise", "Tactical Headphones", "assets/weapons/5stars/e2headsetmd020011.png", "Grants +10% Dark DMG.", 5],
  ["", "White Qilin", "Gauntlets", "assets/weapons/5stars/e2glovemd020011.png", "After dodging, gain 8% Extra DMG Bonus for 4s.", 5],
  ["", "Whitefrost Ruler", "Uniframe: Dragon Axe", "assets/weapons/5stars/e2boomerangmd020011.png", "Signature - Spirit Blade Dance gains 20% Base DMG.", 5],
  ["", "Yamato - Kageuchi", "Yamato", "assets/weapons/5stars/e2vyamatomd020011.png", "Grants +5% ATK and +10% CRIT DMG.", 5],
  ["", "Yuan Night", "Dagger", "assets/weapons/5stars/e2daggermd090011.png", "Dealing DMG has a 20% chance to release a Yuanxiao for 15% Physical DMG (1s cooldown).", 5],
];

// 6-star weapons that no frame in the Assets pages owns, and every weapon of 4 stars or fewer. With no owner, each shows in the tab of
// every element whose frames use its type (weaponRows in app.js).
// Source: https://huaxu.app/na/wiki/weapons. 3 and 2-star weapons have no weapon skill, so their effect is empty.
const OTHER_WEAPONS = [
  ["", "Baji", "Gauntlets", "assets/weapons/6stars/e3glovemd010011.png", "Ice DMG increases by 15%. Creates Mirror Crystals for 8s after casting Flowing Whirlpool or QTE skill.", 6],
  ["", "Benediction", "Levi-Gun", "assets/weapons/6stars/e3floatmd080011.png", "For every 12 orbs pinged, increases Extra DMG Bonus of the allies within 5m by 10% for 5s. Duration resets every time it is triggered. When attacking Imprisoned enemies, Extra DMG Bonus increases by 10%.", 6],
  ["", "Berserk Fusion", "Cannon", "assets/weapons/6stars/e3sleevemd070011.png", "Physical DMG increases by 10%. After a 3-Ping, Basic Attack's Extra DMG Bonus increases by 30% for 5s. Duration resets every time it is triggered.", 6],
  ["", "Big Kamui", "Greatsword", "assets/weapons/6stars/e3claymoremd070011.png", "Physical DMG increases by 15%. Upon a successful parry, Extra DMG Bonus of the next skill increases by 30%.", 6],
  ["", "Cestus", "Tactical Tonfas", "assets/weapons/6stars/e3tonfamd010011.png", "ATK increases by 10%. Base DMG of Steel Charge increases by 60%. When Red Orbs are depleted, casting Steel Charge or performing a precise block immediately restores 1 Red Orb. The Combustible Charges produced by Prairie Fire increase by 40%.", 6],
  ["", "Crimson Birch", "Katana", "assets/weapons/6stars/e3swordmd130111p01.png", "Ice DMG increases by 15%. All DMG increases by 10% for 5s after a 3-Ping.", 6],
  ["", "Crimson Howl", "Robotic Arm", "assets/weapons/6stars/e3armmd010011.png", "ATK increases by 10%. Noctis: Indomitus gains 120 Energy each time upon entering battle. Immediately gains a Blast Orb after casting Signature - Magnetic Blast.", 6],
  ["", "Cruel Oath - Mod", "Katana (NieR)", "assets/weapons/6stars/e39smd010011p02.webp", "Increases Physical DMG and Healing effects by 15%, also doubles the effects of Leader Skill. After triggering Overclock Indicator, swapping cooldown for 2B and A2 decreases by 1s and they gain 1 random Signal Orb.", 6],
  ["", "Darkness", "Greatsword", "assets/weapons/6stars/Darkness.png", "After a 3-Ping, Physical DMG and Dark DMG dealt increase by 20% for 5s. Duration resets every time it is triggered.", 6],
  ["", "Dragon Wind", "Levi-Gun", "assets/weapons/6stars/e3floatmd090011.png", "Basic Attacks have a 10% chance to inflict Frail, reducing the target's ATK by 10% for 5s. Duration resets every time it is triggered. Attacking a Frail enemy has a 10% chance to restore 1 Signal Orb. 6s cooldown.", 6],
  ["", "Durendal", "Uniframe: Chain Blade", "assets/weapons/6stars/e3luolanmd010011.png", "Fire DMG increases by 10%. The cooldown between consecutive dodging is removed. After dodging a damage, accumulates 1 Combo 2 - Dazzling Blade, which can be cast directly toward the direction of the joystick by tapping the White Orb. Also increases Extra DMG Bonus by 10% for 8s. During Apex of Trickery, the Deception Points generated from this combo are converted into 10 Trickery Points instead.", 6],
  ["", "Final Arbiter", "Fusion Gunsword", "assets/weapons/6stars/e3pistolmd010011.png", "ATK increases by 10%. Returns 1 Cluster Orb for every 3 Cluster Orbs consumed. Extra DMG Bonus of Reflection Chain and Flaming Gush increases by 20%.", 6],
  ["", "Fudo Myo-o", "Powered Arms", "assets/weapons/6stars/e3packmd010011.png", "ATK increases by 10%. While in Void and Sanctuary Realm, casting Night Raid - Halt grants 30 Heartflow. In Epiphany Realm, Base DMG of Thunder Outflux - Night Raid and Thunder Outflux - Mirror Return increases by 50%.", 6],
  ["", "Fusion Dragon", "Cannon", "assets/weapons/6stars/e3sleevemd080011.png", "Fire DMG increases by 10%. Pinging Red Orbs increases Fire DMG by 10% for 5s. Duration resets every time it is triggered.", 6],
  ["", "Galatea", "Scythe", "assets/weapons/6stars/e3sickmd100011.png", "Bitter Frost deals 20% more Base DMG. Bitterfrost Level's Energy acquisition speed increases by 100%.", 6],
  ["", "Gungnir", "Spear Shield", "assets/weapons/6stars/e3spearmd010011p01.png", "Damaging a target will reduce their Physical DEF by 20% for 8s. The duration is refreshed each time this effect is triggered. Dealing damage with small/medium/wide-area electromagnetic beam also applies a damage over time effect for 8s, dealing Physical DMG equal to 25%/50%/100% of ATK every second.", 6],
  ["", "Hacker's Tune", "Tactical Headphones", "assets/weapons/6stars/e3headsetmd010011.png", "ATK increases by 10%. Base DMG of Signal Orbs and Stress Orbs increases by 30%. When Teddy: Decryptor enters the battlefield while she is not in Analysis Mode, she will enter Analysis Mode automatically and gain 40 Analysis Points if she has full Signature Energy. Otherwise, she gains 100 Signature Energy.", 6],
  ["", "Hecate", "Swordstaff", "assets/weapons/6stars/e3bigswordmd010011.png", "CRIT DMG increases by 30%. Upon entering the Sword Form, immediately gains 20 stacks of Stigmata Will and activates the Resolution status.", 6],
  ["", "Hestia", "Scepter", "assets/weapons/6stars/Hestia.png", "Liv: Empyrea gains 10% more ATK. Every time she enters the battlefield, she gains 50% Prayer. Fire DMG Bonus of Purity Oath against enemies affected by White Oracle increases by 20% (up to 100%).", 6],
  ["", "Hydro Heat", "Saw", "assets/weapons/6stars/e3sawmd080011.png", "Attacks have a 10% chance to reduce the target's Fire Resistance by 5% for 5s. 8s cooldown against the same target. A Signature Move increases Fire DMG by 20% and doubles the chance of reducing the target's Resistance.", 6],
  ["", "Illuminare", "Blast Hammer", "assets/weapons/6stars/e2hammermd030011.png", "The Chain Fusion effect applied by Karenina: Scire increases by 10%. Each time Karenina casts Radiant Whirlwind, she recovers 1 Energy. The Extra DMG Bonus of Leap Attack increases by 20%.", 6],
  ["", "Implosion", "Mega Saw", "assets/weapons/6stars/e3cuttingmd010011.png", "Fire DMG increases by 15%. When Nanami: Starfarer is on standby, her teammates' every 3-Ping will restore 12 Signature Energy for her. Missiles will inflict Scorching Invasion upon hitting the target: reduces 15% Fire Resistance for 8s. When Nanami: Starfarer triggers the QTE, if there is Missile Support on the field, the duration of Missile Support will be refreshed.", 6],
  ["", "Infinity", "Uniframe: Dragon Axe", "assets/weapons/6stars/e3boomerangmd010011.png", "Increases Physical DMG dealt by 15% and Base DMG of Signature - Spirit Blade Dance by 25%. CRIT Rate of Spirit Blade: Falling Stars increases by 30% for every Dragon Force Combo cast. (Can be stacked up to 2 times)", 6],
  ["", "Inverse - Chimera", "Saw", "assets/weapons/6stars/e3sawmd070011.png", "Attacks have a 20% chance to inflict Breach, dealing 2% Physical DMG per second for 3s. The chance is doubled if the enemy's DEF has been reduced. Can be stacked up to 10 times. Duration resets every time it is triggered. Physical DMG increases by 10% when attacking a Breached enemy.", 6],
  ["", "Inverse - Shadow", "Katana", "assets/weapons/6stars/e3swordmd080011.png", "Lightning DMG Bonus increases by 5% for 4s when dealing Lightning DMG. Can be stacked up to 4 times. Signature Move increases own Extra DMG Bonus by 10% for 10s. Both duration will reset every time it is triggered.", 6],
  ["", "Lotus Berserker", "Katana", "assets/weapons/6stars/e3swordmd070011.png", "Basic Attack's Extra DMG Bonus increases by 10%. Physical DMG increases by 5% for 2s after each Basic Attack. Can be stacked up to 5 times. Duration resets every time it is triggered.", 6],
  ["", "Metis", "Halberd Blade", "assets/weapons/6stars/e3lamiyamd010011.png", "ATK increases by 10%. The amount of Abyssal Points earned increases by 100%. Pinging a Tidal Orb will trigger Matrix if it is not in cooldown.", 6],
  ["", "Nightblaze", "Daisho", "assets/weapons/6stars/e3alphamd010011.png", "Increases ATK by 10%. When Lucia: Crimson Weave holds the odachi, her Extra DMG Bonus increases by 15%. The efficiency of acquiring Aphotic Points increases by 40%.", 6],
  ["", "Osseous Guillotine", "Scissors", "assets/weapons/6stars/e3shearsmd010011.png", "ATK +10%. Reduces additional Signature Energy consumption by 50% during Rampant Disaster.", 6],
  ["", "Ozma", "Amplifier", "assets/weapons/6stars/e3ringmd010011.png", "The dark DMG increases by 15%, and the 4th spine of annihilation orb will produce additional 100% of ranged dark DMG.", 6],
  ["", "Peacemaker", "Dagger", "assets/weapons/6stars/e3daggermd110011.png", "Extra DMG Bonus increases by 10%. Dark DMG increases by 10% while under Cosmic Wave state.", 6],
  ["", "Phoenix", "Banner Spear", "assets/weapons/6stars/e3lancemd010011.png", "Lightning DMG increases by 15%. Victorious War Flag and Signature Move Shining Piercer can create another stack of Electric Charge. When Victorious War Flag is on the field, deploying Vera: Garnet will consume all of Electric Charge to cast Lightning Fall. Create another stack of Electric Charge afterward.", 6],
  ["", "Prometheus", "Uniframe: Rev Blade", "assets/weapons/6stars/e3nuoanmd010011.png", "ATK increases by 10%. Triggering Gear-Break Combo or Assault-Rising Combo restores 10 Signature Energy. Dodge Gauge restores 100% faster.", 6],
  ["", "Purple Peony", "Scythe", "assets/weapons/6stars/e3sickmd070011.png", "Extra DMG Bonus increases by 2% for 5s when dealing DMG to enemies with Super Armor. Can be stacked up to 3 times. Duration resets every time it is triggered. Stuns an enemy for 2s when breaking its Super Armor. 10s cooldown for the same target. Physical DMG increases by 15% for 7s when releasing Vector Cube. Duration resets every time it is triggered.", 6],
  ["", "Qinghe", "Uniframe: Glaive", "assets/weapons/6stars/Qinghe.png", "Increases Physical DMG by 20% and Huiyu's attack frequency by 50%. Huiyu gains a new skill: Curse Incarnate. Curse Incarnate: Huiyu becomes a curse attached to the target, dealing up to 420% Physical DMG. It explodes after a short while to deal 480% Physical DMG. The DMG varies based on Qu's Signature Move level.", 6],
  ["", "Ramiel", "Bow", "assets/weapons/6stars/e3bowmd070011.png", "Signature Move's Extra DMG Bonus increases by 15%. Signature Move reduces its target's Physical Resistance by 2% for 5s per hit. Can be stacked up to 8 times. Duration resets every time it is triggered.", 6],
  ["", "★Rock Cannon", "Bladed Cannon", "assets/weapons/6stars/Star Rock Cannon.png", "ATK increases by 10%. Base DMG of Flare Strike, Starry Bayonet, Basic Attack - Skycrushing Blade, and Core Passive - Limit Released increases by 100%.", 6],
  ["", "Sakura", "Katana", "assets/weapons/6stars/e3swordmd090011.png", "Each Ping increases Physical DMG by 2% for 5s, stacking up to a max of 10 times and repeated trigger refreshes duration. One Sword Orb can be additionally obtained when entering Sword State. 10s cooldown.", 6],
  ["", "Sarastro", "Flute Sword", "assets/weapons/6stars/e3fluntmd010011.png", "Each phantom unleashed by Selena: Capriccio on the field will make Selena: Capriccio deal 5% more Extra DMG. This effect can be stacked up to 6 times. Upon casting a Reprise: Echo, Selena: Capriccio gains 12 additional Signature Energy.", 6],
  ["", "Sariel", "Katana", "assets/weapons/6stars/e3swordmd150111p01.png", "Dark DMG increases by 15%. Attacks have a 15% chance to unleash a shadow wave, dealing 75% Dark DMG. 0.5s cooldown.", 6],
  ["", "Scale", "Gun Set", "assets/weapons/6stars/e3riflemd010011p01.png", "Ice DMG increases by 15%. Gain Frost Crystal for 8s when the backstep of Blooming Shot successfully dodges an attack.", 6],
  ["", "Scion", "Dual Guns", "assets/weapons/6stars/e3gunmd090011.png", "When picking up an Energy Ball, increases Extra DMG Bonus by 3% for 5s. Can be stacked up to 5 times. For every 5 Energy Balls picked up, gains an additional random Signal Orb and 10 Energy. 10s cooldown.", 6],
  ["", "Sirius", "Katana", "assets/weapons/6stars/e2swordmd120111.png", "Extra DMG Bonus increases by 5%. Pinging orbs will accumulate energy based on the number of orbs pinged. Consumes 50 energy to summon Sirius for 45s. 60s cooldown.", 6],
  ["", "Snore", "Co-Bot", "assets/weapons/6stars/e3ballrobotmd010011.png", "When equipped by No. 21: XXI, she gains Wide-Energy Pressure Core: Whenever No. 21: XXI performs Shadow Prism attacks, a QTE, or recovers from hit, the Co-Bot unleashes a Force Wave that deals 50% AOE Dark DMG to enemies within (this effect can only be triggered once per second). Energy Suppression Unit: Hitting allies with Force Wave will grant them Energy Suppression for 3s. Energy Suppression: Dealing Dark DMG reduces the enemy's healing received by 100% for 3s. Impulse Fort Module: When the Force Wave detonates 6 Twilight Matrices at once, the Co-Bot enters Fortification mode, unleashing a hyper-pulse that deals Dark DMG equal to * of No. 21: XXI's ATK (DMG scales with Core Passive level). Inver-Resonance Unit 2.0: Increases the Extra DMG Bonus of No. 21: XXI's Twilight Matrix and Resonance Pulse by 15%.", 6],
  ["", "Soul Ripper", "Dagger", "assets/weapons/6stars/e3daggermd070011.png", "Dealing a Critical Hit from behind inflicts Breach, dealing 50% Physical DMG per second for 3s. Duration resets every time it is triggered. Physical DMG increases by 20% when attacking a Breached enemy.", 6],
  ["", "Sound of Silence", "Mantis Blades", "assets/weapons/6stars/e3bangbinatamd010011.png", "ATK increases by 10%. Bambinata: Vitrum's Pas De Chat deals 15% more Ice DMG. Every time Bambinata: Vitrum is deployed, she will forget a random color of Signal Orbs for 1 Pact of Memory.", 6],
  ["", "St. Elmo", "Scythe", "assets/weapons/6stars/e3sickmd090011.png", "Lightning DMG increases by 10%. No. of Lightning Strikes required to trigger Core Passive reduced to 3 under \"Signature - Lightning Charge\".", 6],
  ["", "Star Voyager", "Beam Gunlance", "assets/weapons/6stars/e3beamlancemd010011.png", "ATK increases by 10%. Doubles the Base DMG increase effect of Ayla: Kaleido's Vibrant Brushstroke for Signature - Finishing Touch. The Ice DMG Bonus of Frost Crystal increases to 20%.", 6],
  ["", "Thanatos", "Uniframe: Greatsword", "assets/weapons/6stars/e3kamumd010011.png", "Extra DMG Bonus increases by 15%. When Camu: Crocotta enters Berserk, Thanatos will continuously increase Dark DMG for characters on the battlefield by 10%.", 6],
  ["", "Tonitrus", "Bow", "assets/weapons/6stars/e3bowmd080011.png", "Lightning DMG is increased by 15%. When dealing Lightning DMG caused by skills to the same target 5 times, calls down a lightning strike that deals 150% Lightning DMG. 2s cooldown.", 6],
  ["", "Type Zero", "Levi-Gun", "assets/weapons/6stars/e2floatmd060011.png", "Laser Shot's Extra DMG Bonus increases by 50%. Gains 15% ATK after a 3-Ping for 5s. Duration resets every time it is triggered.", 6],
  ["", "Type-4O Lance - Mod", "Tactical Lance", "assets/weapons/6stars/e3a2md010011p02.png", "While A2 is in Berserk Mode, she gains 10% Extra DMG Bonus. Within 2 s after entering Matrix or dodging, hold the Attack button to launch an enhanced attack dealing * Physical DMG. If this attack hits the enemy, press the Attack button again to launch a follow-up attack, dealing * Physical DMG (DMG varies depending on the Basic Attack level). Press charge to consume all Yellow Orbs to charge up Type-4O Lance, with each Yellow Orb consumed providing 3% POD: Shield. Additionally, whenever Yellow Orbs of any number are consumed, A2 gains 10% Extra Physical DMG Bonus for 15s.", 6],
  ["", "Virtuous Contract - Mod", "Katana & Greatsword", "assets/weapons/6stars/e32bmd010011.png", "Increases Physical DMG by 15% and doubles the effects of Leader Skill. Upon entering combat, gains 160 Stability and switching to Battle Stance gives 2 stacks of Data Correction.", 6],
  ["", "Waldmeister", "Uniframe: Cello Blade", "assets/weapons/6stars/e3cellomd010011.png", "Lightning DMG increases by 20%. Roaring Thunder and Sonic Vortex can now be cast during the action of other Signal Orb skills, but cannot be cast consecutively. Leaving Chaotic M.I.N.D. will return Orbs based on the number of Orbs before entering Chaotic M.I.N.D. and rearrange them for 3-Ping.", 6],
  ["", "Wolf Fang", "Dual Guns", "assets/weapons/6stars/e3gunmd070011.png", "Extra DMG Bonus increases by 20% when attacking enemies in a burning area.", 6],
  ["", "Zero Scale", "Dual Guns", "assets/weapons/6stars/e3gunmd080011.png", "Increases Skill - Space Lord's Extra DMG Bonus by 10%. Physical DMG is increased by 15% for 5s after a 3-Ping. Duration resets every time it is triggered.", 6],
  ["", "Aftershock Halberd", "Radiant Halberd", "assets/weapons/4stars/e2halberdmd010011.png", "ATK increases by 5%.", 4],
  ["", "Apocalypse", "Scepter", "assets/weapons/4stars/e2wandmd010011.png", "Extra DMG Bonus of pings increases by 10%.", 4],
  ["", "Armor Break Type IX", "Gauntlets", "assets/weapons/4stars/e2glovemd010011.png", "After an Entrance Skill, Extra DMG Bonus increases by 5% for 8s.", 4],
  ["", "Astray Explorer", "Spear Shield", "assets/weapons/4stars/e2spearmd010011.png", "Basic Attack's Extra DMG Bonus increases by 10%.", 4],
  ["", "Atoll", "Halberd Blade", "assets/weapons/4stars/e2lamiyamd010011.png", "ATK increases by 5%.", 4],
  ["", "Black Raven", "Trailblade", "assets/weapons/4stars/e2sabremd010011.png", "ATK increases by 5%.", 4],
  ["", "Blast Hammer Prototype", "Blast Hammer", "assets/weapons/4stars/e2hammermd010011.png", "Extra DMG Bonus of Radiant Whirlwind Increases by 10%.", 4],
  ["", "Bleak Scythe", "Scythe", "assets/weapons/4stars/e2sickmd040011.png", "Extra DMG Bonus increases by 7% when attacking enemies with Super Armor.", 4],
  ["", "Bullet Ant", "Gun Set", "assets/weapons/4stars/e2riflemd010011.png", "Extra DMG Bonus of Frost Spin increases by 10%.", 4],
  ["", "Celestial Ivory", "Chrono Spindle", "assets/weapons/4stars/Celestial Ivory.webp", "ATK increases by [r]5%[/r].", 4], // CN beta (BETA_PREVIEW)
  ["", "Collaborator", "Co-Bot", "assets/weapons/4stars/e2ballrobotmd010011.png", "Temporary Core: Whenever No. 21: XXI performs Shadow Prism attacks, the Co-Bot unleashes a Force Wave that deals 50% AOE Dark DMG to enemies (only triggers once per second).", 4],
  ["", "Composite Armaments Prototype", "Composite Armaments", "assets/weapons/4stars/e2superlimd010011.png", "Fire DMG increases by 5%.", 4],
  ["", "Dusk Mirage", "Swordstaff", "assets/weapons/4stars/e2bigswordmd010011.png", "Increases CRIT DMG by 10%.", 4],
  ["", "Emerald Quill", "Longsword", "assets/weapons/4stars/e2jianmd010011.png", "ATK increases by 5%.", 4],
  ["", "Firecrash", "Dual-Bladed Lance", "assets/weapons/4stars/e2bladespearmd010011.png", "ATK increases by 5%.", 4],
  ["", "Fish Mount", "Levi-Gun", "assets/weapons/4stars/e2floatmd040011.png", "Basic Attack's Extra DMG Bonus increases by 10%.", 4],
  ["", "Flamethorn", "Lance", "assets/weapons/4stars/e2dragonlancemd010011.png", "ATK increases by 5%.", 4],
  ["", "Flange", "Folding Buzzsaw", "assets/weapons/4stars/e2chainsawmd010011.png", "ATK increases by 5%.", 4],
  ["", "Folded Edge", "Kinetic Greatsword", "assets/weapons/4stars/e2greatswordmd010011.png", "ATK increases by 5%.", 4],
  ["", "Frontier Foliage", "Pipa", "assets/weapons/4stars/e2pipamd010011.png", "ATK increases by 5%.", 4],
  ["", "Genesis", "Amplifier", "assets/weapons/4stars/e2ringmd010011.png", "Impending Pain's Extra DMG Bonus increases by 10%.", 4],
  ["", "Golden Heart", "Robotic Arm", "assets/weapons/4stars/e2armmd010011.png", "ATK increases by 5%.", 4],
  ["", "Gray Iron", "Uniframe: Dragon Axe", "assets/weapons/4stars/e2boomerangmd010011.png", "DMG Bonus increases by 10% upon the activation of Dragon Axe.", 4],
  ["", "Grief's End", "Judgment Scythe", "assets/weapons/4stars/e2sicklemd010011.png", "ATK increases by 5%.", 4],
  ["", "Heartless Blades", "Mantis Blades", "assets/weapons/4stars/e2bangbinatamd010011.png", "ATK increases by 5%.", 4],
  ["", "Hope of the Village", "Uniframe: Rev Blade", "assets/weapons/4stars/e2nuoanmd010011.png", "DMG Bonus of Basic Attack increases by 15%.", 4],
  ["", "Hunter Knife", "Dagger", "assets/weapons/4stars/e2daggermd040011.png", "Movement Speed is increases by 30% and ATK is increases by 10% for 3s after a 3-Ping. Duration resets every time it is triggered.", 4],
  ["", "Iron Star Type VI", "Uniframe: Glaive", "assets/weapons/4stars/e2qumd010011.png", "Physical DMG increases by 10% for 5s upon entering Matrix.", 4],
  ["", "Iron Vow", "Cross Cannon", "assets/weapons/4stars/e2heavycrossmd010011.png", "ATK increases by 5%.", 4],
  ["", "Laceration", "Scissors", "assets/weapons/4stars/e2shearsmd010011.png", "ATK increases by 5%.", 4],
  ["", "LB - Flash Prototype", "Pyro Katana", "assets/weapons/4stars/e2tachiamd010011.png", "ATK increases by 5%.", 4],
  ["", "Lightning Devourer", "Claw Blades", "assets/weapons/4stars/e2clawmd010011.png", "ATK increases by 5%.", 4],
  ["", "Load & Rest", "Revolver", "assets/weapons/4stars/e2revolvermd010011.png", "ATK increases by 5%.", 4],
  ["", "Lotus Wheel MW-03 Prototype", "Lotus Wheel", "assets/weapons/4stars/e2lotusblademd010011.png", "ATK increases by 5%.", 4],
  ["", "Lunar Stride", "Digital Warboots", "assets/weapons/4stars/e2shoesmd010011.png", "ATK increases by 5%.", 4],
  ["", "Noise", "Saw", "assets/weapons/4stars/e2sawmd100011.png", "Physical DMG increases by 10% for 3s when switching targets.", 4],
  ["", "Oriflamme", "Banner Spear", "assets/weapons/4stars/e2lancemd010011.png", "DMG from Red Orbs Reaper Sweep increases by 10%.", 4],
  ["", "Overture", "Uniframe: Cello Blade", "assets/weapons/4stars/e2cellomd010011.png", "Attack increases by 8%. After dodging an attack, movement speed increases by 8% for 4s.", 4],
  ["", "Paintbrush Prototype", "Beam Gunlance", "assets/weapons/4stars/e2beamlancemd010011.png", "ATK increases by 5%.", 4],
  ["", "PESW-II - Mod", "Tactical Headphones", "assets/weapons/4stars/e2headsetmd010011.png", "ATK increases by 5%.", 4],
  ["", "Photophage", "Uniframe: Greatsword", "assets/weapons/4stars/e2kamumd010011.png", "Basic Attack's Extra DMG Bonus increases by 10%.", 4],
  ["", "Pioneer", "Uniframe: Chain Blade", "assets/weapons/4stars/e2luolanmd010011.png", "Basic Attack's Extra DMG Bonus increases by 10%.", 4],
  ["", "Pulley Bow", "Bow", "assets/weapons/4stars/e2bowmd040011.png", "Physical DMG increases by 15% if you attack the same target for 5s.", 4],
  ["", "Rage", "Mega Saw", "assets/weapons/4stars/e2cuttingmd010011.png", "Fire DMG increases by 5%. \"Perfect!\" deals 10% more damage.", 4],
  ["", "Rasetsu", "Powered Arms", "assets/weapons/4stars/e2packmd010011.png", "ATK increases by 5%.", 4],
  ["", "Ratchet Blade AX-01 Prototype", "Cylinder Katana", "assets/weapons/4stars/e2ssalphamd010011.png", "ATK increases by 5%.", 4],
  ["", "Reappearance", "Chakram", "assets/weapons/4stars/e2circlemd010011.png", "ATK increases by 5%.", 4],
  ["", "Rifled Gun", "Cannon", "assets/weapons/4stars/e2sleevemd040011.png", "Basic Attack's Extra DMG Bonus increases by 10%.", 4],
  ["", "Rosy Silhouette", "Moon Umbrella", "assets/weapons/4stars/e2brollymd010011.png", "ATK increases by 5%.", 4],
  ["", "Severed Rain", "Folding Fan", "assets/weapons/4stars/e2fanmd010011.png", "ATK increases by 5%.", 4],
  ["", "Shield Axe ZL-07 Prototype", "Shield Axe", "assets/weapons/4stars/e2swordaxemd010011.png", "ATK increases by 5%.", 4],
  ["", "Smiter", "Lashblade", "assets/weapons/4stars/e2chainswordmd010011.png", "ATK increases by 5%.", 4],
  ["", "Standard Gunblade", "Gunblade", "assets/weapons/4stars/e2gunblademd010011.png", "Extra DMG Bonus of Glacial Slash increases by 15%.", 4],
  ["", "Standard MK II", "Fusion Gunsword", "assets/weapons/4stars/e2pistolmd010011.png", "ATK increases by 5%", 4],
  ["", "Standard Mode", "Flute Sword", "assets/weapons/4stars/e2fluntmd010011.png", "Red Orbs deal 15% more damage.", 4],
  ["", "Standard Tactical Tonfas", "Tactical Tonfas", "assets/weapons/4stars/e2tonfamd010011.png", "ATK increases by 5%.", 4],
  ["", "Suppressor", "Greatsword", "assets/weapons/4stars/e2claymoremd040011.png", "The first Basic Attack hit on a target is guaranteed to be a Critical Hit. 15s cooldown against the same target.", 4],
  ["", "Swiftplume", "Daisho", "assets/weapons/4stars/e2alphamd010011.png", "ATK increases by 5%.", 4],
  ["", "The Last Answer", "Keystaff", "assets/weapons/4stars/e2keywandmd010011.png", "ATK increases by 5%.", 4],
  ["", "Tokarev", "Dual Guns", "assets/weapons/4stars/e2gunmd040011.png", "Physical DMG increases by 15% when combo is greater than 50.", 4],
  ["", "Unbranded Blade", "Katana", "assets/weapons/4stars/e2swordmd040011.png", "Extra DMG Bonus of Red Orb skills increases by 15%.", 4],
  ["", "Verse Abiding", "Bowstring Rapier", "assets/weapons/4stars/e2lyreswordmd010011.png", "ATK increases by 5%.", 4],
  ["", "White Crest", "Drift Anchor", "assets/weapons/4stars/e2anchormd010011.png", "ATK increases by 5%.", 4],
  ["", "Wind, Sand and Stars", "Rhythmic Ray", "assets/weapons/4stars/e2gymnasticmd010011.png", "ATK increases by 5%.", 4],
  ["", "Bazooka", "Cannon", "assets/weapons/3stars/e1sleevemd030011.png", "", 3],
  ["", "Chainsaw", "Saw", "assets/weapons/3stars/e1sawmd030011.png", "", 3],
  ["", "Combat Knife", "Katana", "assets/weapons/3stars/e1swordmd030011.png", "", 3],
  ["", "Greatsword", "Greatsword", "assets/weapons/3stars/e1claymoremd030011.png", "", 3],
  ["", "Machete", "Dagger", "assets/weapons/3stars/e1daggermd030011.png", "", 3],
  ["", "Practice Bow", "Bow", "assets/weapons/3stars/e1bowmd030011.png", "", 3],
  ["", "Semi-Auto Turret", "Levi-Gun", "assets/weapons/3stars/e1floatmd030011.png", "", 3],
  ["", "Standard Pistol", "Dual Guns", "assets/weapons/3stars/e1gunmd030011.png", "", 3],
  ["", "Standard Scythe", "Scythe", "assets/weapons/3stars/e1sickmd030011.png", "", 3],
  ["", "Levitator", "Levi-Gun", "assets/weapons/2stars/e1floatmd020011.png", "", 2],
  ["", "Standard Knife", "Katana", "assets/weapons/2stars/e1swordmd020011.png", "", 2],
];

// Recommended owners stay separate from the standalone weapon rows: they put a weapon in its owner's element tab, and make-catalog gives it to that frame.
const FIVE_STAR_WEAPON_OWNERS = {
  "Abyss Forgefire": "Adelyde: Anabasis",
  "Animus": "No.21: XXI",
  "Base Fog": "Helentine: Lacrimosa",
  "Bipolar Star Rift": "Liv: Empyrea",
  "Blooming Rose": "Roland: Flambeau",
  "BX-02M Fellfrost": "Lucia: Inverse Crown",
  "Celestial Reflection": "Ishmael: Parhelion",
  "Clock Hands": "Kurumi Tokisaki",
  "Comet's Edge": "Bambinata: Vitrum",
  "Crowned Laurel": "Selena: Pianissimo",
  "Cyan Blossom": "Liv: Limpidity",
  "Dark Moon": "Luna: Oblivion",
  "Death's Plume": "Nirvatia: Dirge",
  "Despair Breaker": "Karenina: Scire",
  "Devil Hunter Sword": "Dante",
  "Dual Rainbows": "Ayla: Kaleido",
  "Eternal Peace": "Wanshi: Lucid Dreamer",
  "FA2D-AP": "Wanshi: Hypnos",
  "Fiery Twilight": "Vera: Geiravor",
  "FPT-II - Mod": "Noctis: Indomitus",
  "Glazed Enigma": "Lilith: Daemonissa",
  "Glimpse": "Camu: Crocotta",
  "Glorious Knight": "Vera: Garnet",
  "Guiyun": "Qu: Pavo",
  "Kara Type I Gunblade": "Chrome: Glory",
  "Lethal Shadow": "Jetavie: Daybreak",
  "Marrow's Glimmer": "Leia: Fortunaster",
  "Mirage Halberd": "Rosetta: Arete",
  "Mist Netherlight": "Lucia: Pyroath",
  "Moonside Petal": "Hanying: Solacetune",
  "Neapolitan Solo": "Selena: Capriccio",
  "Night Sunderer": "Bianca: Crepuscule",
  "Nuclear Meltdown δ": "Lee: Hyperreal",
  "Odette": "Selena: Tempest",
  "Pale Plume": "Watanabe: Epitaph",
  "Phoenix Edge": "Qu: Shukra",
  "Polar Night": "Bianca: Stigmata",
  "Progressive Knife": "Noan: Arca",
  "Raijin": "Yata: Fulgor",
  "Ray Slasher": "Kamui: Aeternion",
  "Red Shift": "Nanami: Starfarer",
  "Red Sprite": "Lucia: Crimson Weave",
  "Returning Wind": "Hanying: Zitherwoe",
  "Reversal Node": "Lamia: Lost Lullaby",
  "RL-03C Black Spike": "Rosetta: Rigor",
  "Rock Cannon": "BLACK★ROCK SHOOTER",
  "Scarlet Star": "Chaos",
  "Skybound Beats": "Teddy: Spectre",
  "Skyradiance": "Veronica: Aegis",
  "Solar Ring": "Luna: Laurel",
  "Sparkle ZL-09 - Mod": "Nanami: Startrail",
  "Spindrift Shimmer": "Karenina: Effulgence",
  "Trio-Claws": "No.21: Feral",
  "Type-4O Lance": "A2",
  "Virtuous Contract": "2B",
  "White Night's Noise": "Teddy: Decryptor",
  "White Qilin": "Changyu: Qilin",
  "Whitefrost Ruler": "Pulao: Dragontoll",
  "Yamato - Kageuchi": "Vergil",
  // 6-star signature weapons, from the "Signature weapon for" line of huaxu.app/na/wiki/weapons
  "Apollo": "Chrome: Glory",
  "Baji": "Changyu: Qilin",
  "Benediction": "Liv: Lux",
  "Berserk Fusion": "Karenina: Blast",
  "Big Kamui": "Kamui: Bastion",
  "Cestus": "Bridget: Ardeo",
  "Crimson Birch": "Lucia: Plume",
  "Crimson Howl": "Noctis: Indomitus",
  "Cruel Oath - Mod": "9S",
  "Darkness": "Kamui: Tenebrion",
  "Devil Sword Dante": "Dante",
  "Dragon Wind": "Liv: Luminance",
  "Lotus Berserker": "Lucia: Lotus",
  "Qinghe": "Qu: Pavo",
  "★Rock Cannon": "BLACK★ROCK SHOOTER",
  "Durendal": "Roland: Flambeau",
  "Final Arbiter": "Jetavie: Daybreak",
  "Fudo Myo-o": "Yata: Fulgor",
  "Fusion Dragon": "Karenina: Ember",
  "Galatea": "Haicma: Starveil",
  "Gungnir": "Rosetta: Rigor",
  "Hacker's Tune": "Teddy: Decryptor",
  "Hecate": "Bianca: Stigmata",
  "Hestia": "Liv: Empyrea",
  "Hydro Heat": "Nanami: Pulse",
  "Illuminare": "Karenina: Scire",
  "Implosion": "Nanami: Starfarer",
  "Infinity": "Pulao: Dragontoll",
  "Inverse - Chimera": "Nanami: Storm",
  "Inverse - Shadow": "Lucia: Dawn",
  "Metis": "Lamia: Lost Lullaby",
  "Nightblaze": "Lucia: Crimson Weave",
  "Osseous Guillotine": "Discord: Secator",
  "Ozma": "Luna: Laurel",
  "Peacemaker": "Watanabe: Astral",
  "Phoenix": "Vera: Garnet",
  "Prometheus": "Noan: Arca",
  "Purple Peony": "Ayla: Brilliance",
  "Ramiel": "Bianca: Zero",
  "Sakura": "Lucia: Crimson Abyss",
  "Sarastro": "Selena: Capriccio",
  "Sariel": "Vera: Rozen",
  "Scale": "Wanshi: Hypnos",
  "Scion": "Sophia: Silverfang",
  "Snore": "No.21: XXI",
  "Soul Ripper": "Watanabe: Nightblade",
  "Sound of Silence": "Bambinata: Vitrum",
  "St. Elmo": "Chrome: Arclight",
  "Star Voyager": "Ayla: Kaleido",
  "Thanatos": "Camu: Crocotta",
  "Tonitrus": "Bianca: Veritas",
  "Type Zero": "Liv: Eclipse",
  "Type-4O Lance - Mod": "A2",
  "Virtuous Contract - Mod": "2B",
  "Waldmeister": "Selena: Tempest",
  "Wolf Fang": "Lee: Palefire",
  "Zero Scale": "Lee: Entropy",
};

// Weapon type of the frames that have no weapon row (from the GRAY RAVENS wiki)
// Weapons with no frame of their own that came out with one (its 4-star and 5-star weapons, sent with the frame): their release
// (patch and order) is that frame's. A weapon in FIVE_STAR_WEAPON_OWNERS already follows its owner
const WEAPON_RELEASE_FRAME = { "Celestial Ivory": "Chaos", "Cruel Oath": "9S" };
// Patch of the weapons with no frame to follow, from the user's notes. "Base Game": CN 2019-12-05, Global 2021-07-16
const WEAPON_PATCH = Object.fromEntries(["Inverse - Chimera", "Lotus Berserker", "Sirius", "Type Zero", "Guardian Mount", "Kuji no Sada",
  "Lightning Spark", "Fish Mount", "Noise", "Unbranded Blade", "Chainsaw", "Combat Knife", "Semi-Auto Turret", "Levitator", "Standard Knife"]
  .map(name => [name, "Base Game"]));
const WEAPON_TYPE_EXTRA = { "Lucia: Lotus": "Katana", "Liv: Luminance": "Levi-Gun" };
const WEAPON_USERS = {
  "Katana (NieR)": ["9S"],
  "Katana": ["Lucia: Lotus", "Lucia: Dawn", "Lucia: Crimson Abyss", "Lucia: Plume", "Vera: Rozen"],
  "Levi-Gun": ["Liv: Eclipse", "Liv: Lux", "Liv: Luminance"],
  "Dual Guns": ["Lee: Palefire", "Lee: Entropy", "Sophia: Silverfang"],
  "Bow": ["Bianca: Veritas", "Alisa: Echo", "Bianca: Zero"],
  "Cannon": ["Karenina: Blast", "Karenina: Ember"],
  "Dagger": ["Watanabe: Astral", "Watanabe: Nightblade"],
  "Greatsword": ["Kamui: Tenebrion", "Kamui: Bastion"],
  "Scythe": ["Chrome: Arclight", "Ayla: Brilliance", "Haicma: Starveil"],
  "Saw": ["Nanami: Storm", "Nanami: Pulse"],
  "Radiant Halberd": ["Rosetta: Arete"],
  "Scepter": ["Liv: Empyrea"],
  "Gauntlets": ["Changyu: Qilin"],
  "Spear Shield": ["Rosetta: Rigor"],
  "Halberd Blade": ["Lamia: Lost Lullaby"],
  "Trailblade": ["Watanabe: Epitaph"],
  "Blast Hammer": ["Karenina: Scire"],
  "Gun Set": ["Wanshi: Hypnos"],
  "Co-Bot": ["No.21: XXI"],
  "Composite Armaments": ["Lee: Hyperreal"],
  "Swordstaff": ["Bianca: Stigmata"],
  "Longsword": ["Qu: Shukra"],
  "Dual-Bladed Lance": ["Vera: Geiravor"],
  "Folding Buzzsaw": ["Helentine: Lacrimosa"],
  "Kinetic Greatsword": ["Kamui: Aeternion"],
  "Pipa": ["Hanying: Solacetune"],
  "Amplifier": ["Luna: Laurel"],
  "Robotic Arm": ["Noctis: Indomitus"],
  "Uniframe: Dragon Axe": ["Pulao: Dragontoll"],
  "Judgment Scythe": ["Nirvatia: Dirge"],
  "Mantis Blades": ["Bambinata: Vitrum"],
  "Uniframe: Rev Blade": ["Noan: Arca"],
  "Cross Cannon": ["Adelyde: Anabasis"],
  "Scissors": ["Discord: Secator"],
  "Claw Blades": ["No.21: Feral"],
  "Revolver": ["Wanshi: Lucid Dreamer"],
  "Lotus Wheel": ["Liv: Limpidity"],
  "Digital Warboots": ["Teddy: Spectre"],
  "Banner Spear": ["Vera: Garnet"],
  "Uniframe: Cello Blade": ["Selena: Tempest"],
  "Beam Gunlance": ["Ayla: Kaleido"],
  "Tactical Headphones": ["Teddy: Decryptor"],
  "Uniframe: Greatsword": ["Camu: Crocotta"],
  "Uniframe: Chain Blade": ["Roland: Flambeau"],
  "Mega Saw": ["Nanami: Starfarer"],
  "Powered Arms": ["Yata: Fulgor"],
  "Cylinder Katana": ["Lucia: Inverse Crown"],
  "Chakram": ["Luna: Oblivion"],
  "Moon Umbrella": ["Lilith: Daemonissa"],
  "Folding Fan": ["Hanying: Zitherwoe"],
  "Shield Axe": ["Nanami: Startrail"],
  "Lashblade": ["Bianca: Crepuscule"],
  "Gunblade": ["Chrome: Glory"],
  "Fusion Gunsword": ["Jetavie: Daybreak"],
  "Flute Sword": ["Selena: Capriccio"],
  "Tactical Tonfas": ["Bridget: Ardeo"],
  "Daisho": ["Lucia: Crimson Weave"],
  "Keystaff": ["Ishmael: Parhelion"],
  "Bowstring Rapier": ["Selena: Pianissimo"],
  "Drift Anchor": ["Karenina: Effulgence"],
  "Rhythmic Ray": ["Leia: Fortunaster"],
};

const WEAPONS = [
  ["Adelyde: Anabasis", "Unforsaken Beacon", "Cross Cannon", "adelyde-anabasis/Arma - Adelyde Anabasis.webp", "ATK increases by 10%. Consuming Echo Points doubles the Base DMG bonus for Burst Mode, Suppression Mode, Lightpierce Form, and Pressure Form."],
  ["Alisa: Echo", "Astraea", "Bow", "alisa-echo/Arma - Alisa Echo.png", "Increases ATK by 10%. Base DMG of Signature - Celestial Edge increases by 15%. Each time Splendor Points are full, one random Signal Orb and one Cipher Orb of the same color will be generated. Ultralimit Torque now increases Physical DMG by 20%."],
  ["Ayla: Brilliance", "Faded Color", "Scythe", "ayla-brilliance/Arma - Ayla Brilliance (5).png", "QTEs and 3-Pings grant 10% Extra DMG Bonus for 4s; further triggers refresh the duration."],
  ["Bianca: Crepuscule", "Aurora", "Lashblade", "bianca-crepuscule/Arma - Bianca Crepuscule.png", "ATK increases by 10%. Gains 1 Signal Orb for every 3 Commandment consumed, up to 12 per entry."],
  ["Bridget: Ardeo", "Everburning Ray", "Tactical Tonfas", "bridget-ardeo/Arma - Bridget (5).png", "Grants +10% Fire DMG."],
  ["Chaos", "Judgment of Atropos", "Chrono Spindle", "chaos/Arma - Chaos.webp", "ATK increases by [r]10%[/r]. Casting [r]Butterfly Effect[/r] or [r]Absolute Annihilation[/r] additionally grants [r]12[/r] Signature Energy. DMG dealt by [r]Arrival of Fate[/r] and [r]I Among All Things[/r] increases by [r]30%[/r]. Casting [r]I Among All Things[/r] for the first time in each entry grants [r]3[/r] Signal Orbs of the same color."], // CN beta, see BETA_PREVIEW
  ["Chrome: Glory", "Apollo", "Gunblade", "chrome-glory/Arma - Chrome Glory.png", "Ice DMG increases by 15%, QTE and any 3-Ping skill can trigger Frost Corrosion."],
  ["Dante", "Devil Sword Dante", "Devil Sword", "dante/Arma - Dante.png", "ATK increases by 10%. After casting SDT - Sin Inferno or SDT - Final Judgement, gains a Signal Orb and converts the remaining SDT into DT. For every 30 SDT converted, additionally gains a Signal Orb. When more than 60 SDT is converted, gains 6 Devil Arm Energy."],
  ["Discord: Secator", "Spinebreaker", "Scissors", "discord-secator/Arma - Discord (5).png", "Grants +10% Physical DMG."],
  ["Hanying: Solacetune", "Dream Roamer", "Pipa", "hanying-solacetune/Arma - Hanying Solacetune.png", "ATK increases by 10%. The effect of Piercing Blow launched by Hanying: Solacetune increases by 20%. Casting Jade Bloom continuously will stack damage up to 3 times instead. Triggering Ethereal Symphony grants additional 50 Sharp Reserve."],
  ["Hanying: Zitherwoe", "Perpetuity", "Folding Fan", "hanying-zitherwoe/Arma - Hanying Zitherwoe.png", "ATK increases by 10%. During the action of pinging any orb, Hanying: Zitherwoe is able to immediately cast another ping for once only. The Base DMG Increase effect of each stack of Emerald Flow increases to 40%."],
  ["Helentine: Lacrimosa", "Hear the Bell", "Folding Buzzsaw", "helentine-lacrimosa/Arma - Helentine Lacrimosa.webp", "ATK increases by 10%. The first two casts of Scrutiny and Manifest upon each switch-in grant 3 orbs. Extra DMG of Metaphor Surge increases by 50%, and Extra DMG of Scrutiny, Cathexis, and Regression increases by 100%. Each stack of Metaphor increases the Base DMG boost effect of Illusory Vision to 30%."],
  ["Ishmael: Parhelion", "Alpha-Omega", "Keystaff", "ishmael-parhelion/Arma - Ishmael Parhelion.png", "ATK increases by 10%. Signature - Prime Entity immediately grants 3 Signal Orbs. Entering the field grants up to 6 Signal Orbs each time. Observation notes increases Elemental Resistance Reduction/DMG Bonus by an additional 10%."],
  ["Kamui: Aeternion", "Solar Flare", "Kinetic Greatsword", "kamui-aeternion/Arma - Kamui Aeternion.png", "ATK increases by 10%. Base DMG of Signature - Molten Heart doubles. Casting Signature - Molten Heart grants 3 Signal Orbs. This effect can trigger at most twice each time Aeternion enters the battlefield."],
  ["Karenina: Effulgence", "Star of Niflheim", "Drift Anchor", "karenina-effulgence/Arma - Karenina Effulgence.webp", "ATK increases by 10%, and the Piercing Strike effect applied by Karenina: Effulgence is increased by 20%. After entering the battlefield, the first Surge Breach that consumes 300 or more Tidal Force grants 6 Signal Orbs. The effect of consuming Tidal Force to boost Surge Breach's Base DMG is doubled."],
  ["Kurumi Tokisaki", "Hour & Minute", "Zafkiel - Dual Guns", "kurumi-tokisaki/Arma - Kurumi Tokisaki.webp", "ATK increases by 10%. Phantom and Signature - Angel of Time: Zafkiel deal 50% more DMG. When Bullet Brand is active, Aleph, Dalet, and Het deal 50% more DMG. Gains 1 stack of Imprint upon first deployment. After casting Phantom, gains 2 Signal Orbs, up to 4 per deployment."],
  ["Lee: Hyperreal", "Key of Tempus Gate - Stokes", "Composite Armaments", "lee-hyperreal/Arma - Lee Hyperreal.png", "ATK increases by 10%. Casting Realm Travel will trigger Matrix if it is not on cooldown. The first Hypermatrix Strike launched upon entering battle will generate 1 extra Sight Point."],
  ["Lee: Palefire", "Gloomlight", "Dual Guns", "lee-palefire/Arma - Lee Palefire (5).png", "Pinging all three Signal Orb colors within 5s grants 15% Extra DMG Bonus for 5s; repeat triggers refresh the duration."],
  ["Leia: Fortunaster", "Edges of the Twisted Ribbon", "Rhythmic Ray", "leia-fortunaster/Arma - Leia Fortunaster.png", "ATK increases by 10%, and the damage dealt by Ring Theorem is doubled. While holding a Photonic Mark, the damage dealt by Signature - Stardust of the Luminous Waltz is doubled."],
  ["Lilith: Daemonissa", "Sorrow of Fata Morgana", "Moon Umbrella", "lilith-daemonissa/Arma - Lilith Daemonissa.png", "Gains 10% ATK. When casting Dreamfall Showdown at Card Rank B, gains 12 Signature Energy."],
  ["Liv: Limpidity", "Ripples of the Aloft Sea", "Lotus Wheel", "liv-limpidity/Arma - Liv Limpidity.png", "ATK increases by 10%. Thousand Rays and Dawn Dream deal 50% more damage. When casting Signature - Mirrored Renewal, gains 2 Signal Orbs; if having 12 stacks of Delicate Heart when casting, gains 1 additional Signal Orb."],
  ["Lucia: Inverse Crown", "Lightless Dusk", "Cylinder Katana", "lucia-inverse-crown/Arma - Lucia Inverse Crown.webp", "ATK increases by 10%. Gain 360 Blade Intent upon deployment. Gains Blade Mark upon deployment or after casting Relinquish. Gains a set of Signal Orbs when casting fully charged Sonance or Outro while Blade Mark is active. (Can obtain up to 6 Signal Orbs this way per deployment.) In each battle, the finishing hit of the first Myriad Calamity cast deals 100% more Base DMG."],
  ["Lucia: Pyroath", "Flamewing of Dawn", "Pyro Katana", "lucia-pyroath/Arma - Lucia Pyroath.webp", "ATK +10%. Recover 3 Signal Orbs after casting Signature - Crowd Slash. Entering Fire Thunder Form will trigger Matrix if it is not on cooldown."],
  ["Luna: Oblivion", "Reconstruction of Law", "Chakram", "luna-oblivion/Arma - Luna Oblivion.png", "ATK increases by 10%. After a 3-Ping or casting Shattering Moon with maximum Crescent Points, the next ping is regarded as a 3-Ping. Gains Crescent Points 50% faster."],
  ["Nanami: Startrail", "Starlight Glare", "Shield Axe", "nanami-startrail/Arma - Nanami Startrail.png", "Increases ATK by 10%. Overload doubles Base DMG effect of Meteoric Doom. Base DMG of Blazing Rift doubles."],
  ["Nirvatia: Dirge", "Obituary for Yesterday", "Judgment Scythe", "nirvatia-dirge/Arma - Obituary for Yesterday..webp", "ATK increases by 10%. Flock effect doubled. Hanging Phantom Extra DMG increases by 100%."],
  ["No.21: Feral", "Managarm", "Claw Blades", "no21-feral/Arma No.21 Feral.png", "ATK increases by 10%. Restores 1 set of random 3-Ping Orbs each time No. 21: Feral enters the battle. The Lightning DMG Bonus from Lightning Surge increases to 20%."],
  ["Qu: Shukra", "Akasha Keyblade", "Longsword", "qu-shukra/Arma - Qu Shukra.png", "ATK increases by 10%. Upon activating Into the Fray, triggers Matrix if it is not in cooldown and grants a bonus Inscription. When casting Mountain Caller, each attack grants 3 extra Signature Energy."],
  ["Rosetta: Arete", "Mirage Halberd: Amalga", "Radiant Halberd", "rosetta-arete/Arma - Mirage Alberd.webp", "ATK increases by 10%. Base DMG of Twin Rotation increases by 100%. Sin Engraving's DMG boost increases by 50%."],
  ["Selena: Pianissimo", "Orpheus' Lullaby", "Bowstring Rapier", "selena-pianissimo/Arma - Selena Pianissimo.png", "Increases ATK by 10%. If Echoing Melody's Base DMG has been enhanced at the cost of Musical Notes, the next Rhythmic Piercing cast will enjoy the same amount of Base DMG Bonus. Casting Signature - Rainy Prelude will grant 3 Signal Orbs. Selena: Pianissimo gains up to 6 Signal Orbs every time upon entering the battlefield."],
  ["Teddy: Spectre", "Neon Wayfarer", "Digital Warboots", "teddy-spectre/Arma - Teddy Spectre.png", "ATK increases by 10%. While in Data Domain, Extra DMG Bonus increases by 35%. When Teddy: Spectre casts Signature - Data Domain: Barrier Rift without carrying an Exposure Mark, she gains 1/2/3 background Signature charges based on the number of Neon Orb colors recorded. Each time allies cast their Signature Move, she gains 75 Signature Energy, up to three times. When switched in, if there is sufficient Signature Energy, she automatically casts Data Domain: New Dimension Expansion. If Teddy: Spectre enters battle carrying an Exposure Mark, Extra DMG Bonus of Pulse Noise Penetration increases by 100%."],
  ["Vera: Geiravor", "Deathless Flame", "Dual-Bladed Lance", "vera-geiravor/Arma - Vera Geiravor.png", "ATK increases by 10%. Base DMG of Scorched in Void doubles."],
  ["Vergil", "Yamato", "Yamato", "vergil/Arma - Vergil.png", "Deals 30% more CRIT DMG. Triggers Matrix if it is not on cooldown when casting Sin Devil Trigger. Doubles the JCE Points acquisition efficiency."],
  ["Veronica: Aegis", "Empyrean Wrath", "Lance", "veronica-aegis/Arma - Veronica Aegis.png", "ATK increases by 10%. Heavy Edge and Piercing Judgement grant double Rekindle stacks. The first Heavy Edge cast upon entering the field grants additional 25 Purge Value."],
  ["Wanshi: Lucid Dreamer", "Renewed Dawn", "Revolver", "wanshi-lucid-dreamer/Arma - Wanshi Lucid Dreamer.png", "ATK increases by 10%. Doubles the Base DMG of Flurry Blitz, Frosty Barrage, and Snow Storm."],
  ["Watanabe: Epitaph", "Dark Falcon", "Trailblade", "watanabe-epitaph/Arma - Watanabe Epitaph.png", "ATK increases by 10%. Upon entering the Assault Mode, gains 3 Red Orbs, up to 6 orbs each time when entering the battlefield. Can quickly cast Scorching Torrent after pinging Red Orbs."],
  ...FIVE_STAR_WEAPONS,
  ...OTHER_WEAPONS,
];

// Memory stats: [ATK, DEF, CRIT, HP]. Source: https://grayravens.com/wiki/Memories/Omniframe_Memories and .../Uniframe_Memories
const MEMORY_STATS = {
  "Frederick": [136, 223, 64, 1446], "Cottie": [135, 223, 66, 1453], "Hanna": [129, 223, 67, 1453], "Darwin": [129, 218, 67, 1491],
  "Condelina": [132, 223, 67, 1461], "Guinevere": [132, 223, 64, 1528], "Philip II": [132, 223, 66, 1491], "Einsteina": [132, 219, 66, 1521],
  "Catherine": [135, 228, 66, 1491], "Gloria": [107, 177, 53, 1232], "Da Vinci": [135, 218, 66, 1491], "Clusius": [132, 223, 66, 1491], "Bunsen": [132, 223, 66, 1491],
  "Poincare": [132, 223, 66, 1491], "Klenova": [132, 223, 66, 1491], "Wilde": [132, 223, 66, 1491], "Santiago": [132, 223, 66, 1491],
  "Keats": [132, 223, 66, 1491], "Burana": [132, 223, 66, 1491], "Chang Wuzi": [132, 223, 66, 1491], "Signa": [132, 223, 66, 1491],
  "Charlotte": [132, 223, 66, 1491], "Leeuwenhoek": [133, 223, 64, 1506], "Patton": [132, 223, 67, 1453], "Feynman": [132, 223, 66, 1491],
  "Hervor": [132, 223, 66, 1491], "Heraclitus": [132, 223, 66, 1491], "Alphonse": [132, 223, 66, 1491], "Turing": [132, 223, 66, 1491],
  "Unimate": [133, 226, 64, 1506], "Elizabeth": [132, 223, 66, 1491], "Shakespeare": [134, 223, 64, 1491], "Pavlichenko": [132, 223, 66, 1491],
  "Joanna": [132, 223, 66, 1491], "Liston": [132, 223, 66, 1491], "Ji Bo'an": [132, 223, 66, 1491], "Aline": [132, 223, 66, 1491],
  "Chen Jiyuan": [134, 223, 64, 1491], "Mousme": [132, 223, 66, 1491], "Cogito": [132, 223, 66, 1491], "Natasha": [132, 223, 66, 1491],
  "Herschell": [132, 223, 66, 1491], "Fran": [132, 223, 66, 1491], "Diesel": [132, 223, 66, 1491], "Tifa": [137, 221, 65, 1506],
  "Heisen": [134, 219, 66, 1491], "Pesanteur": [132, 223, 66, 1491], "Nimue": [132, 223, 66, 1491], "Jeanne": [132, 223, 66, 1491],
  "Barcelo": [132, 223, 66, 1491], "Derketo": [132, 223, 66, 1491], "Boone": [134, 228, 62, 1506], "Seraphine": [133, 221, 66, 1521],
  "Flamel": [132, 223, 66, 1536], "Bathlon": [134, 223, 64, 1453], "Bulgakov": [132, 223, 66, 1491], "Sothoth": [132, 223, 66, 1491],
  "Chaos": [132, 223, 66, 1491], // not shown in the CN beta (Lv.1 only): the usual values of the newest Nihil sets, see BETA_PREVIEW
  "Cleopatra": [132, 223, 66, 1491], "Liliana": [132, 223, 66, 1491], "Shelley": [132, 223, 66, 1491], "Isabel": [136, 223, 62, 1521],
  "Marco": [132, 223, 66, 1491], "Jack": [132, 223, 66, 1491], "Lucrezia": [134, 217, 66, 1506], "Wu'an": [134, 219, 66, 1476],
  "Koya": [134, 223, 66, 1491],
  "Carrielynn": [107, 181, 54, 1184],
  "Aife": [109, 181, 53, 1184],
  "Mozart": [109, 177, 53, 1208],
  "Ike": [109, 181, 51, 1208],
  "Voltaire": [107, 181, 51, 1232],
  "Samantha": [107, 181, 51, 1208],
  "Richelieu": [107, 181, 53, 1208],
  "Lucia - Summer Daze": [109, 177, 53, 1208],
  "Lee - Celebration under the Moon": [107, 181, 53, 1208],
  "Liv - United": [107, 181, 53, 1208],
  "Chrome - Banquet": [107, 181, 53, 1208],
  "Luna - Fullmoon Laurel": [107, 181, 53, 1208],
  "Bianca - Tipsy Night": [107, 181, 53, 1208],
  "Cerberus - Rave Party": [107, 181, 53, 1208],
  "Liv - Reindeer": [109, 177, 53, 1208],
  "Vera - Scarlet Summers": [109, 177, 53, 1208],
  "New Year Fireworks": [109, 177, 53, 1208],
  "Lantern Festival - Reunion": [109, 177, 53, 1208],
  "Liv - Ceremony": [107, 181, 53, 1208],
  "Kuriko - Eternal": [97, 158, 49, 1059],
  "Boudica": [109, 177, 53, 1208]
};

// Weapon Harmony, shown on the weapon page: "Weapon": [skill name, effect, icon in assets/characters, the 7 Harmonization levels as [name, effect]].
// Level 2 unlocks the skill. Source: the Harmonization section of the signature weapon page on https://huaxu.app/eu/wiki, at level 18
const WEAPON_HARMONY = {
  "Ripples of the Aloft Sea": ["Entwined Dreams", "When casting Signature - Dream Dive, clears all flying blades and converts them into an equal number of Blue Orbs; triggers Matrix if it is not on cooldown, and activates QTE if it is not on cooldown. Each time the character enters battle, the first cast of Lightstack grants 7 Signature Energy. Casting Signature - Mirrored Renewal grants 15 Signature Energy. While not in Dark Avatar, Signature - Mirrored Renewal's Base DMG increases by 135%, and DMG dealt by Dawn Dream increases by 200%; if Dream Dive is active, the Base DMG bonus each Signal Orb grants to Thousand Rays increases to 40%. While in Dark Avatar, Signature - Mirrored Renewal's Base DMG increases by 45%, and Dawn Dream's Darkflow DMG increases by 60%; if Dream Dive is active, the Base DMG bonus each Signal Orb grants to Thousand Rays increases to 30%.", "liv-limpidity/Harmony Skill.png", [
    ["Harmony Absorption", "Piece count for Memory Set effects +2"],
    ["Harmony Awakening", "Obtain Harmony Skill — Entwined Dreams"],
    ["Core Harmony — 1", "Core Passive - Light of Awakening +1"],
    ["Core Harmony — 2", "Core Passive - Light of Awakening +1"],
    ["Signature Harmony — 1", "Signature Move: Cosmic Rebirth +1"],
    ["Signature Harmony — 2", "Signature Move: Cosmic Rebirth +1"],
    ["Signature Harmony — 3", "Signature Move: Cosmic Rebirth +1"]
  ]],
  "Orpheus' Lullaby": ["Frostbound Finale", "While casting Melodic Outburst, the cast timing of Concerto Orb and Rhythmic Piercing can be moved up. When not carrying the Glaciation Effect, the first use of Melodic Outburst upon each switch-in triggers Time Lag Calculation. After using Rhythmic Piercing, the next use of Signature - Majestic Interlude deals 100% increased Base DMG. This effect cannot stack and is retained when switched out. After using Signature - Note of Termination, the next Basic Attack - Echoing Melody gains an additional 15 Signature Energy. When carrying the Glaciation Effect, while Ice Spikes persist, the Glaciation DMG of Melodic Outburst and Signature - Note of Termination increases by 50%, and the Glaciation DMG of Signature - Majestic Interlude increases by 100%.", "selena-pianissimo/Harmony Skill.png", [
    ["Harmony Absorption", "Piece count for Memory Set effects +2"],
    ["Harmony Awakening", "Obtain Harmony Skill — Frostbound Finale"],
    ["Core Harmony — 1", "Core Passive: Classical Romanticism +1"],
    ["Core Harmony — 2", "Core Passive: Classical Romanticism +1"],
    ["Core Harmony — 3", "Core Passive: Classical Romanticism +1"],
    ["Signature Harmony — 1", "Signature: Fugal Sonata +1"],
    ["Signature Harmony — 2", "Signature: Fugal Sonata +1"]
  ]],
  "Empyrean Wrath": ["Scarlet Visage", "When Veronica restores HP for allies, their Physical CRIT DMG is increased by 20% for 8s. Duration resets every time it is triggered. Each time Heavy Edge clears 1 Red Orb, Piercing Judgment deals an additional 67.5% Physical DMG. Piercing Judgment with Sin Mark deals an additional 135% Physical DMG. While Searing Sight is active, these instead deal 90% and 180% Ignition DMG respectively. During the charge of Torrential Blast, each hit deals an additional 225% Physical DMG, up to 4050% Physical DMG. While Searing Sight is active, each hit instead deals an additional 300% Ignition DMG, up to 5400% Ignition DMG. Casting Blazing Desolation activates all available QTEs. Each time she enters the field, after the first cast of Ruinous Ember, the target's Ignition stack increase cap is raised to 12, and Aegis's next 3-Ping Blue Orb grants an additional 12 Signature Energy. If Aegis leaves the battlefield before a 3-Ping Blue Orb, this bonus Signature Energy effect is lost. While Aegis is off-field, each time an ally casts 1 Signature, Aegis gains 1 Wrath Mark, up to 3. The first time Aegis casts Piercing Judgment, Torrential Blast, Blazing Desolation, or Ruinous Ember each time she enters the battlefield, 1 Wrath Mark is consumed to increase the corresponding skill's DMG to 1.5/1.5/1.4/1.6x respectively.", "veronica-aegis/Harmony Skill.png", [
    ["Harmony Absorption", "Piece count for Memory Set effects +2"],
    ["Harmony Awakening", "Obtain Harmony Skill — Scarlet Visage"],
    ["Yellow Orb Harmony — 1", "Yellow Orb Skill [Blazing Pierce] Level +1"],
    ["Yellow Orb Harmony — 2", "Yellow Orb Skill [Blazing Pierce] Level +1"],
    ["Signature Harmony — 1", "Signature [Ember Renewal] Level +1"],
    ["Signature Harmony — 2", "Signature [Ember Renewal] Level +1"],
    ["Signature Harmony — 3", "Signature [Ember Renewal] Level +1"]
  ]]
};

// Weapon stats: [ATK, CRIT]. Source: https://grayravens.com/wiki/Weapons/6%E2%98%85_Weapons
const WEAPON_STATS = {
  "Unforsaken Beacon": [436, 249], "Astraea": [436, 249], "Purple Peony": [425, 249], "Aurora": [436, 249],
  "Cestus": [436, 244], "Osseous Guillotine": [436, 249], "Dream Roamer": [436, 249], "Perpetuity": [415, 249],
  "Hear the Bell": [436, 249], "Alpha-Omega": [436, 249], "Solar Flare": [436, 249], "Star of Niflheim": [436, 249],
  "Hour & Minute": [436, 249], "Key of Tempus Gate - Stokes": [484, 241], "Wolf Fang": [458, 249], "Edges of the Twisted Ribbon": [436, 249],
  "Sorrow of Fata Morgana": [436, 249], "Ripples of the Aloft Sea": [436, 249], "Lightless Dusk": [436, 249], "Flamewing of Dawn": [436, 249],
  "Reconstruction of Law": [436, 249], "Starlight Glare": [436, 249], "Obituary for Yesterday": [436, 249], "Managarm": [458, 249],
  "Akasha Keyblade": [467, 241], "Mirage Halberd: Amalga": [436, 249], "Orpheus' Lullaby": [436, 249], "Neon Wayfarer": [436, 249],
  "Deathless Flame": [436, 249], "Yamato": [436, 249], "Empyrean Wrath": [436, 249], "Renewed Dawn": [436, 249],
  "Dark Falcon": [436, 249],
  "Judgment of Atropos": [436, 249], // not shown in the CN beta (Lv.1: ATK 50, CRIT 25): the usual values of a 6-star signature weapon, see BETA_PREVIEW
// 5-star weapon stats: [ATK, CRIT]. Source: https://grayravens.com/wiki/Weapons/5%E2%98%85_Weapons
  "Abyss Forgefire": [354, 201], "Animus": [368, 203], "Base Fog": [354, 201], "Bipolar Star Rift": [386, 201],
  "Blooming Rose": [379, 201], "BX-02M Fellfrost": [354, 201], "Celestial Reflection": [354, 201], "Clock Hands": [365, 203],
  "Comet's Edge": [368, 201], "Crowned Laurel": [354, 201], "Cruel Oath": [361, 205], "Cyan Blossom": [354, 201],
  "Dark Moon": [354, 201], "Death's Plume": [354, 201], "Despair Breaker": [372, 201], "Devil Hunter Sword": [365, 203],
  "Dual Rainbows": [390, 201], "Dynamo Greatsword": [354, 186], "Eternal Peace": [354, 201], "Everburning Ray": [354, 197],
  "FA2D-AP": [368, 201], "Faded Color": [345, 201], "Falcon E-3320": [382, 206], "Fiery Twilight": [354, 201],
  "Firecrackers": [365, 205], "FPT-II - Mod": [354, 201], "Glazed Enigma": [354, 201], "Glimpse": [400, 201],
  "Gloomlight": [372, 201], "Glorious Knight": [365, 205], "Guardian Mount": [336, 201], "Guiyun": [411, 211],
  "Kara Type I Gunblade": [361, 206], "Kuji no Sada": [354, 186], "Lethal Shadow": [354, 197], "Lightning Spark": [345, 190],
  "Magma Pillar": [372, 201], "Marrow's Glimmer": [354, 201], "Mirage Halberd": [354, 201], "Mist Netherlight": [354, 201],
  "Moonside Petal": [354, 201], "Neapolitan Solo": [375, 205], "Night Sunderer": [354, 201], "Nuclear Meltdown δ": [393, 195],
  "Odette": [382, 211], "Pale Plume": [354, 201], "Phoenix Edge": [379, 195], "Polar Night": [382, 201],
  "Progressive Knife": [390, 191], "Raijin": [354, 197], "Ray Slasher": [354, 201], "Red Shift": [379, 191],
  "Red Sprite": [393, 195], "Returning Wind": [336, 201], "Reversal Node": [372, 201], "RL-03C Black Spike": [372, 186],
  "Rock Cannon": [365, 203], "Scarlet Star": [354, 201], "Skybound Beats": [354, 201], "Skyradiance": [354, 201], "Solar Ring": [390, 211],
  "Sparkle ZL-09 - Mod": [354, 201], "Spindrift Shimmer": [354, 201], "Spinebreaker": [354, 201], "Star of Bethlehem": [363, 183],
  "Stone Heart": [372, 209], "Trio-Claws": [372, 201], "Type-4O Lance": [372, 201], "Virtuous Contract": [379, 211],
  "White Night's Noise": [354, 195], "White Qilin": [379, 191], "Whitefrost Ruler": [375, 217], "Yamato - Kageuchi": [365, 203],
  "Yuan Night": [368, 213],
// Stats of OTHER_WEAPONS: [ATK, CRIT]. Source: https://huaxu.app/na/wiki/weapons
  "Apollo": [445, 254], "Baji": [467, 236], "Benediction": [423, 245],
  "Berserk Fusion": [458, 249], "Big Kamui": [436, 230], "Crimson Birch": [463, 234],
  "Crimson Howl": [436, 249], "Cruel Oath - Mod": [445, 254], "Darkness": [445, 226], "Devil Sword Dante": [436, 249],
  "Dragon Wind": [406, 253], "Qinghe": [506, 261], "Lotus Berserker": [428, 234], "★Rock Cannon": [450, 251], "Durendal": [467, 249], "Final Arbiter": [436, 244],
  "Fudo Myo-o": [436, 244], "Fusion Dragon": [450, 253], "Galatea": [480, 236],
  "Gungnir": [458, 230], "Hacker's Tune": [436, 241], "Hecate": [471, 249], "Hestia": [476, 249],
  "Hydro Heat": [436, 230], "Illuminare": [458, 249], "Implosion": [467, 236],
  "Infinity": [463, 269], "Inverse - Chimera": [425, 235], "Inverse - Shadow": [445, 226],
  "Metis": [458, 249], "Nightblaze": [484, 241], "Ozma": [480, 261],
  "Peacemaker": [463, 249], "Phoenix": [450, 254], "Prometheus": [480, 236],
  "Ramiel": [471, 254], "Sakura": [447, 239], "Sarastro": [463, 254],
  "Sariel": [441, 241], "Scale": [454, 249], "Scion": [436, 244],
  "Sirius": [458, 221], "Snore": [454, 251], "Soul Ripper": [458, 261],
  "Sound of Silence": [454, 249], "St. Elmo": [436, 236], "Star Voyager": [480, 249],
  "Thanatos": [493, 249], "Tonitrus": [476, 249], "Type Zero": [415, 249],
  "Type-4O Lance - Mod": [458, 249], "Virtuous Contract - Mod": [467, 261], "Waldmeister": [471, 261],
  "Zero Scale": [445, 254], "Aftershock Halberd": [224, 131], "Flamethorn": [224, 131], "Iron Star Type VI": [260, 137], "LB - Flash Prototype": [224, 131], "Noise": [218, 124], "Unbranded Blade": [224, 121], "Apocalypse": [244, 131],
  "Armor Break Type IX": [240, 124], "Astray Explorer": [235, 121], "Atoll": [235, 131],
  "Black Raven": [224, 131], "Blast Hammer Prototype": [235, 131], "Bleak Scythe": [218, 131],
  "Bullet Ant": [233, 131], "Celestial Ivory": [224, 131], "Collaborator": [233, 132], "Composite Armaments Prototype": [249, 128],
  "Dusk Mirage": [242, 131], "Emerald Quill": [240, 128], "Firecrash": [224, 131],
  "Fish Mount": [213, 131], "Flange": [224, 131], "Folded Edge": [224, 131],
  "Frontier Foliage": [224, 131], "Genesis": [247, 135], "Golden Heart": [224, 131],
  "Gray Iron": [238, 141], "Grief's End": [224, 131], "Heartless Blades": [233, 131],
  "Hope of the Village": [247, 126], "Hunter Knife": [235, 135], "Iron Vow": [224, 131],
  "Laceration": [224, 131], "Lightning Devourer": [235, 131], "Load & Rest": [224, 131],
  "Lotus Wheel MW-03 Prototype": [224, 131], "Lunar Stride": [224, 131], "Oriflamme": [231, 133],
  "Overture": [242, 137], "Paintbrush Prototype": [247, 131], "PESW-II - Mod": [224, 128],
  "Photophage": [253, 131], "Pioneer": [240, 131], "Pulley Bow": [242, 135],
  "Rage": [240, 126], "Rasetsu": [224, 129], "Ratchet Blade AX-01 Prototype": [224, 131],
  "Reappearance": [224, 131], "Rifled Gun": [235, 131], "Rosy Silhouette": [224, 131],
  "Severed Rain": [213, 131], "Shield Axe ZL-07 Prototype": [224, 131], "Smiter": [224, 131],
  "Standard Gunblade": [229, 133], "Standard MK II": [224, 129], "Standard Mode": [238, 133],
  "Standard Tactical Tonfas": [224, 129], "Suppressor": [224, 121], "Swiftplume": [249, 128],
  "The Last Answer": [224, 131], "Tokarev": [235, 131], "Verse Abiding": [224, 131],
  "White Crest": [224, 131], "Wind, Sand and Stars": [224, 131], "Bazooka": [109, 61],
  "Chainsaw": [101, 55], "Combat Knife": [104, 55], "Greatsword": [104, 55],
  "Machete": [109, 64], "Practice Bow": [112, 64], "Semi-Auto Turret": [99, 61],
  "Standard Pistol": [109, 61], "Standard Scythe": [101, 61], "Levitator": [35, 21],
  "Standard Knife": [37, 19],
};

// Name of each weapon's effect, shown as the heading of its Effect section. Source: weaponSkill.name on
// https://api.huaxu.app/servers/na/weapons/<slug> (matched by name, or by icon when the site uses the wiki's name). 3 and 2-star
// weapons have none
const WEAPON_SKILL_NAMES = {
  "★Rock Cannon": "Leaping Stars", "Abyss Forgefire": "Kindled Clarity", "Aftershock Halberd": "Aftershock System",
  "Akasha Keyblade": "Grand Wonder", "Alpha-Omega": "All Is One", "Animus": "Memories Resonance", "Apocalypse": "Mediation Melody",
  "Apollo": "Apollo's Glory", "Armor Break Type IX": "Star-Piercing Punch", "Astraea": "Paradise Regained",
  "Astray Explorer": "Split Road", "Atoll": "Ebbing Tide", "Aurora": "Dawn Prevails", "Baji": "Eight Pinnacles",
  "Base Fog": "Noise Density", "Benediction": "Ring of Praise", "Berserk Fusion": "Chaos Particle", "Big Kamui": "Unified Will",
  "Bipolar Star Rift": "Faithful Oath", "Black Raven": "Resonance Heating", "Blast Hammer Prototype": "Test Circuit",
  "Bleak Scythe": "Color of Bleakness", "Blooming Rose": "Opening Fireworks", "Bullet Ant": "Heavy Barrel", "BX-02M Fellfrost": "Reverb",
  "Celestial Reflection": "Prayer for Reunion", "Cestus": "Radiant Barrier", "Clock Hands": "Inverse Order",
  "Collaborator": "Magnetic Wave Field", "Comet's Edge": "Chilling Evisceration", "Composite Armaments Prototype": "Kinetic Bonus",
  "Crimson Birch": "Crimson Snow", "Crimson Howl": "Baryon Combustion", "Crowned Laurel": "Returning Melody", "Cruel Oath": "Oath",
  "Cruel Oath - Mod": "Oath - Mod", "Cyan Blossom": "Floating Pool", "Dark Falcon": "Polymorphic Awakening", "Dark Moon": "Deconstruction",
  "Darkness": "Shadow Burst", "Death's Plume": "Corrupted Dreamweave", "Deathless Flame": "Undying Flame",
  "Despair Breaker": "Darkstar Convergence", "Devil Hunter Sword": "Burn All Demons",
  "Devil Sword Dante": "The Sword That Unites Man and Devil", "Dragon Wind": "Storm Hunt", "Dream Roamer": "Dream Verse",
  "Dual Rainbows": "Parhelion Halo", "Durendal": "Immortality", "Dusk Mirage": "Sharp Blade", "Dynamo Greatsword": "Variable Arms",
  "Edges of the Twisted Ribbon": "Tide Lock", "Emerald Quill": "Night Surge", "Empyrean Wrath": "Celestial Shattering",
  "Eternal Peace": "Eye of Horus", "Everburning Ray": "Defying Obstacles", "FA2D-AP": "Second Explosion", "Faded Color": "Line Drawing",
  "Falcon E-3320": "Sharpshooter", "Fiery Twilight": "Scorching Sky", "Final Arbiter": "Resurrection Beyond",
  "Firecrackers": "Light Firecrackers", "Firecrash": "Falling Star", "Fish Mount": "Deep Pursuit", "Flamethorn": "Piercing Blaze",
  "Flamewing of Dawn": "The Vow of Eternal Flame", "Flange": "Boundary Correction", "Folded Edge": "Void Cleave",
  "FPT-II - Mod": "Turbocharged", "Frontier Foliage": "Viridiscent Melody", "Fudo Myo-o": "Thunderbow's Return",
  "Fusion Dragon": "Raging Red", "Galatea": "White Sculpture", "Genesis": "Eternal Starting", "Glazed Enigma": "Dawn Shadow",
  "Glimpse": "Rageful Abyss", "Gloomlight": "Saturated Loading", "Glorious Knight": "Forged with Lightning",
  "Golden Heart": "Infinite Impossibility", "Gray Iron": "Change of Stars", "Grief's End": "Critical Harvest",
  "Guardian Mount": "Chain Combo", "Guiyun": "Cleansing", "Gungnir": "Everlasting Brilliance", "Hacker's Tune": "Soundwave Penetration",
  "Hear the Bell": "Dazzling Zoom", "Heartless Blades": "Overlaid Bladedge", "Hecate": "Deep Scar", "Hestia": "Sacred Flame Ripples",
  "Hope of the Village": "\"Reinforcement Level +15\"", "Hour & Minute": "Time Mark", "Hunter Knife": "Silent Hunter",
  "Hydro Heat": "Fire Chain", "Illuminare": "Big Bang", "Implosion": "Helium Flash", "Infinity": "Dragon Boost",
  "Inverse - Chimera": "Fusion Shadow", "Inverse - Shadow": "Inverse Shadow", "Iron Star Type VI": "Transcendence",
  "Iron Vow": "True Accord", "Kara Type I Gunblade": "Efficient Conversion", "Key of Tempus Gate - Stokes": "Reverse Dimension",
  "Kuji no Sada": "Phantom Sword", "Laceration": "True Tone", "LB - Flash Prototype": "Shattering the Chains",
  "Lethal Shadow": "Dark Erosion", "Lightless Dusk": "Lone Voyage", "Lightning Devourer": "Scorching Lightning",
  "Lightning Spark": "Echo Halls", "Load & Rest": "Bite the Dust", "Lotus Berserker": "Blade of Fury",
  "Lotus Wheel MW-03 Prototype": "Soaring Plume", "Lunar Stride": "Swift Planet", "Magma Pillar": "Unquenchable",
  "Managarm": "Night Hound", "Marrow's Glimmer": "Vacuum Halo", "Metis": "Hidden Current", "Mirage Halberd": "Mirage Amplifier",
  "Mirage Halberd: Amalga": "Type-3 Amalgamation", "Mist Netherlight": "Haunting Abyss Spirit", "Moonside Petal": "Prismatic Stretch",
  "Neapolitan Solo": "Dark Spring Solo", "Neon Wayfarer": "Neo-Dimensional Punk", "Night Sunderer": "Final Judgment",
  "Nightblaze": "Shadebloom", "Noise": "Shed Excess", "Nuclear Meltdown δ": "Critical Fusion",
  "Obituary for Yesterday": "Nocturnal Crossing", "Odette": "Swan Lake", "Oriflamme": "Sharp Cut", "Orpheus' Lullaby": "Eternal Resonance",
  "Osseous Guillotine": "Asunder Deep", "Overture": "Prologue", "Ozma": "Eridani Perturbation",
  "Paintbrush Prototype": "Heart of Kaleidoscope", "Pale Plume": "Blade Surge", "Peacemaker": "Soul Strike", "Perpetuity": "Full Moon",
  "PESW-II - Mod": "Forced Encapsulation", "Phoenix": "Eternal Hymn", "Phoenix Edge": "Light Ranger", "Photophage": "Photophage Phantom",
  "Pioneer": "Pioneer Blade", "Polar Night": "Candlelight", "Progressive Knife": "Energy Berserk", "Prometheus": "The Liberated Avalon",
  "Pulley Bow": "Concentrated Neutralization", "Purple Peony": "Color Splash", "Qinghe": "Marvel", "Rage": "Overload Muzzle",
  "Raijin": "Thunderous Purge", "Ramiel": "Now, I Am the Master", "Rasetsu": "Rapid Radiance",
  "Ratchet Blade AX-01 Prototype": "Tribulation", "Ray Slasher": "Blazing Drive", "Reappearance": "Crimson Tide",
  "Reconstruction of Law": "Obliteration", "Red Shift": "Star Burst", "Red Sprite": "Thundict", "Renewed Dawn": "Twilight Dreams",
  "Returning Wind": "Greening Zephyr", "Reversal Node": "Raging Tide", "Rifled Gun": "Broken Helix",
  "Ripples of the Aloft Sea": "Soul Adrift", "RL-03C Black Spike": "Collapsing Edge", "Rock Cannon": "Leaping Stars",
  "Rosy Silhouette": "Bloodshed", "Sakura": "Falling Blossoms", "Sarastro": "Mirage Light Concerto", "Sariel": "Bramble Heart",
  "Scale": "Judgement", "Scion": "Measurement Theory", "Severed Rain": "Lone Light", "Shield Axe ZL-07 Prototype": "Night Wandering",
  "Sirius": "Energy Incarnate", "Skybound Beats": "Particle Rhythm Game", "Skyradiance": "Draconic Impalement", "Smiter": "Condemnation",
  "Snore": "Wide Energy Pressure", "Solar Flare": "Conflagration", "Solar Ring": "Lunar Eclipse",
  "Sorrow of Fata Morgana": "End and Start", "Soul Ripper": "Zero Pierce", "Sound of Silence": "Stark Perseverance",
  "Sparkle ZL-09 - Mod": "Guiding Light", "Spindrift Shimmer": "Feedback Oscillation", "Spinebreaker": "Silent Metamorphosis",
  "St. Elmo": "St. Elmo's Fire", "Standard Gunblade": "Ice Modification", "Standard MK II": "Star Cluster",
  "Standard Mode": "Minuet Variation", "Standard Tactical Tonfas": "Gravity Surge", "Star of Bethlehem": "Merry Christmas!",
  "Star of Niflheim": "Ember Adrift", "Star Voyager": "All of Nature", "Starlight Glare": "Transcendent Omni Slash",
  "Stone Heart": "Heart of Gravel", "Suppressor": "Precision Suppression", "Swiftplume": "Bladevore", "Thanatos": "Solar Cleave",
  "The Last Answer": "Realm of Nothingness", "Tokarev": "Resonance Vibration", "Tonitrus": "Raging Tempest",
  "Trio-Claws": "Hunting Instinct", "Type Zero": "Original Number", "Type-4O Lance": "Rebel", "Type-4O Lance - Mod": "Rebel - Mod",
  "Unbranded Blade": "Unbranded Slash", "Unforsaken Beacon": "All Flames as One", "Verse Abiding": "Crystal Dream",
  "Virtuous Contract": "Contract", "Virtuous Contract - Mod": "Contract - Mod", "Waldmeister": "Serenade",
  "White Crest": "Aberration Angle", "White Night's Noise": "Mimic Interference", "White Qilin": "Formless Palm",
  "Whitefrost Ruler": "Falling Moon", "Wind, Sand and Stars": "Retrograde Mire", "Wolf Fang": "Predator's Maxim",
  "Yamato": "The Sword That Separates Light from Darkness", "Yamato - Kageuchi": "Dimension Shatter", "Yuan Night": "Fallen Yuanxiao",
  "Zero Scale": "Cycle of Stars",
  // CN beta, from the community CN Beta Translation doc (see BETA_PREVIEW)
  "Judgment of Atropos": "Final Descent", "Scarlet Star": "Blazing Orbit", "Celestial Ivory": "Oracle Remnant"
};

// CUB skills by character folder, as [name, effect at level 5], in the order of the files "CUB - Skill 1" to "CUB - Skill 6".
// Source: https://huaxu.app/na/wiki/cubs, matched by icon. Both active skills share one icon, so they share one entry.
const CUB_SKILLS = {
  "leia-fortunaster": [
    ["Ice-Adorned Heart: Ice / Snowbound Pursuit: Ice", "Ice-Adorned Heart: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Vulpecula will appear to the right of the target and fire magic missiles, dealing [r]2000%[/r] Ice DMG once.\n\nSnowbound Pursuit: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Vulpecula will appear to the left of the target, charge forward, leap up, and continuously lash the target with its tail while pulling in enemies, dealing [r]325%[/r] Ice DMG 6 times."],
    ["Astral Duet", "When Fortunaster casts [r]the 4th hit of Ribbon Circuit[/r] with Vulpecula equipped, she will summon Vulpecula to launch a joint attack, dealing [b]3000%[/b] Ice DMG once. When casting [r]Ring Theorem[/r], increases ATK by [b]25%[/b] for 8s. Duration resets every time it is triggered."],
    ["Riverfrost", "Increases the carrier's Ice DMG by 10%."],
    ["Frostbound Edge", "Each time Vulpecula casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Duration resets every time the effect is triggered."],
    ["Ceaseless Snowfall", "Increases the carrier's ATK by 100."],
    ["Vulpecula Pact", "Vulpecula's Active Skills deal [b]70%[/b] more damage."]
  ],
  "wanshi-lucid-dreamer": [
    ["Frost Walker: Ice / Scattered Snow: Ice", "Frost Walker: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Snowveil will fly toward the target then crash into the ground, dealing [r]1800%[/r] Ice DMG 1 time.\n\nScattered Snow: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Snowveil will flick its tail to fire crystal shards forward, inflicting nearby enemy units with Rigidity while dealing [r]200%[/r] Ice DMG 7 times. Rigidity: Immobilizes the enemy for 2s."],
    ["Dream Ward", "When Wanshi: Lucid Dreamer enters [b]Calibration Mode[/b] with Snowveil equipped, Snowveil will be summoned to assist in attacks, dealing [b]250%[/b] Ice DMG 10 times. Base DMG of [b]Superlink Flight[/b] increases by [b]65%[/b]; if [b]Maim[/b] has maximum stacks when [b]Superlink Flight[/b] is cast, its Base DMG increases by a further [b]100%[/b]. Base DMG of [b]Destructive Wave[/b] increases by [b]75%[/b]; if [b]30[/b] [b]Correction Projectiles[/b] are consumed when [b]Destructive Wave[/b] is cast, its Base DMG increases by a further [b]100%[/b]."],
    ["Lucent Heart", "Increases the carrier's Ice DMG by 10%."],
    ["Frosty Favor", "Each time Snowveil casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Triggering this effect again will renew its duration."],
    ["Snowdust Blessing", "Increases the carrier's ATK by 100."],
    ["Bright Destiny", "Snowveil's Active Skills deal [b]70%[/b] more DMG."]
  ],
  "selena-pianissimo": [
    ["Valiant March: Physical / Glorious Rondo: Physical", "Valiant March: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Snow Waltz will slash the target, dealing [r]2050%[/r] Physical DMG once.\n\nGlorious Rondo: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Snow Waltz will shoot blades to the surroundings and retrieve them, pulling in nearby enemy units and dealing [r]1000%[/r] Physical DMG twice."],
    ["Resounding Toll", "After Selena: Pianissimo casts [b]Melodic Outburst[/b] with Snow Waltz equipped, she will summon Snow Waltz to launch a joint attack, dealing [b]1000%[/b] Physical DMG 3 times. When casting [b]Basic Attack - Echoing Melody[/b], increases ATK by [b]40%[/b] for 8s. Duration resets every time it is triggered."],
    ["Light and Shade", "The carrier deals [b]10%[/b] more Physical DMG. When there are [b]Ice Spikes[/b], the carrier deals [b]10%[/b] more Glaciation DMG."],
    ["Resonant Cheersong", "Each time Snow Waltz casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Duration resets every time it is triggered."],
    ["Victory Anthem", "Increases the carrier's ATK by 100."],
    ["Pre-Battle Bugle", "Snow Waltz's Active Skills deal [b]70%[/b] more DMG."]
  ],
  "helentine-lacrimosa": [
    ["Hermann Grid / Scintillating Grid", "Hermann Grid: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Grand Duke will turn its base toward the target, concentrate energy from the three lamps, and fire a beam at the target, dealing [r]650%[/r] Lightning DMG 3 times.\n\nScintillating Grid: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Grand Duke will fly into the air and extend itself, then spin and fire lasers from each of its three small lamps, strafing targets below and dealing [r]400%[/r] Lightning DMG 5 times."],
    ["Fresnel Lens", "When Lacrimosa casts [r]Deflection[/r], [r]Cathexis[/r], or [r]Regression[/r] with Grand Duke equipped, she will summon Grand Duke to launch a joint attack and pull in enemies. Grand Duke flies into the air and launches three sonic attacks in a pendular motion, dealing [b]1000%[/b] Lightning DMG 3 times. Base DMG of [b]Cathexis[/b], [b]Regression[/b], and [b]Metaphor Surge[/b] increases by [b]50%[/b]."],
    ["Fluorite Dispersion", "Increases the carrier's Lightning DMG by [b]10%[/b]. If the carrier has the Glaciation effect, Ice DMG increases by [b]10%[/b]."],
    ["Coma Aberration", "Each time Grand Duke casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Duration resets every time it is triggered."],
    ["Iridescence", "Increases the carrier's ATK by 100."],
    ["False Color", "Grand Duke's Active Skills deal [b]70%[/b] more damage."]
  ],
  "lucia-inverse-crown": [
    ["Mistbreak: Ice / Abyssal Dive: Ice", "Mistbreak: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Allos will whip its tail and dash forward to attack enemies while pulling them in, dealing [r]1000%[/r] Ice DMG twice.\n\nAbyssal Dive: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Allos will spin and dive down from the air to attack enemies, dealing [r]1000%[/r] Ice DMG twice."],
    ["Dusky Voyage", "When Inverse Crown casts a fully-charged [r]Sonance[/r] or [r]Outro[/r] with Allos equipped, she will summon Allos for a joint attack, dealing [b]1500%[/b] Ice DMG 2 times while wielding Odachi, or [b]1000%[/b] Ice DMG 3 times while wielding Kodachi. When performing the final hit of [r]Raze[/r], she summons Allos for a joint attack, dealing [b]1000%[/b] Ice DMG 3 times. While in [r]Abyssborn Form[/r], Base DMG Bonus increases by [b]20%[/b], or by [b]30%[/b] when carrying Ignition Effect."],
    ["Glacial Embers", "Increases the carrier's Ice DMG by [b]10%[/b]. Ignition DMG increases by [b]10%[/b]."],
    ["Ultimate Will", "Each time Allos casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Duration resets every time it is triggered."],
    ["Hoarfrost", "Increases the carrier's ATK by 100."],
    ["Unified Intent", "Allos's Active Skills deal [b]70%[/b] more damage."]
  ],
  "teddy-spectre": [
    ["Drive Impact Corner Push: Ice / Headbutt Meaty Attack: Ice", "Drive Impact Corner Push: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Beep-Boop will dash a short distance toward the target and unleash continuous claw strikes, pushing and repelling the target while dealing [r]175%[/r] Ice DMG 6 times along the path. Then performs a slight jump and slams down with both palms, dealing AOE DMG and knocking enemies away, dealing [r]1000%[/r] Ice DMG once.\n\nHeadbutt Meaty Attack: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Beep-Boop will curl up and spin toward the target to perform a headbutt charge, dealing [r]150%[/r] Ice DMG 9 times. After hitting the first target, Beep-Boop will bounce up, sit down, and fall to the ground, creating a wide-area ground slam that knocks down enemies and deals [r]650%[/r] Ice DMG once."],
    ["Visual Horizon No-Fly Zone", "When Teddy: Spectre casts [r]Data Domain: Barrier Rift[/r] with Beep-Boop equipped, she will summon Beep-Boop to launch a joint attack. Beep-Boop charges upward and pierces through the ground, dealing [b]3000%[/b] Ice DMG once. Base DMG of [r]Data Domain: Barrier Rift[/r] increases by [b]100%[/b]. Base DMG of [r]Pulse Shockwave[/r] increases by [b]75%[/b]."],
    ["Photon-Cooling Cycle", "Increases the carrier's Ice DMG by [b]10%[/b]. Raydiance DMG increases by [b]10%[/b]."],
    ["Negative-Frame Overclocking", "Each time Beep-Boop casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Duration resets every time it is triggered."],
    ["Composite Calculation", "Increases the carrier's ATK by 100."],
    ["Differential Correction", "Beep-Boop's Active Skills deal [b]70%[/b] more damage."]
  ],
  "lucia-pyroath": [
    ["Falling Meteorite: Fire / Soaring Flame: Fire", "Falling Meteorite: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Corvus will circle around the target, dive, and pull in nearby enemies, dealing [r]1800%[/r] Fire DMG once.\n\nSoaring Flame: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Corvus will spit fire at the target from above, dealing [r]500%[/r] Fire DMG 4 times."],
    ["Bright Star", "When Lucia: Pyroath casts [b]Basic Attack - Aura Blast[/b] with Corvus equipped, she will summon Corvus to launch a joint attack, dealing [b]2500%[/b] Fire DMG once. [b]Aura Marks[/b] will further amplify the Base DMG Boost of [b]Signature - Crowd Slash[/b] and [b]Signature - Eclipse Daybreak[/b] by [b]20%[/b]."],
    ["Burning Torchlight", "Increases the carrier's Fire DMG by [b]10%[/b]; Lightning DMG during Electric Storm Flash status increases by [b]10%[/b]."],
    ["Wing Blaze", "Each time Corvus casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Duration resets every time the effect is triggered."],
    ["Brilliant Light", "Increases the carrier's ATK by 100."],
    ["Platinum Spark", "Corvus's Active Skills deal [b]70%[/b] more damage."]
  ],
  "vera-geiravor": [
    ["Phantom Pursuit: Fire / Eclipse Bite: Fire", "Phantom Pursuit: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Wrathfang will fire a laser beam, dealing [r]550%[/r] Fire DMG 4 times.\n\nEclipse Bite: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Wrathfang will attack the target with a light blade in its mouth and pull in nearby enemies, dealing [r]1000%[/r] Fire DMG twice."],
    ["Frenzied Hunt", "After Vera: Geiravor casts [b]Hellfire Crucible[/b] with Wrathfang equipped, she will summon Wrathfang to launch a joint attack, pulling in nearby enemies and dealing [b]1500%[/b] Fire DMG twice. When she casts [b]Tempered in Midnight[/b], increases Base DMG of [b]Tempered in Midnight[/b] by [b]10%/20%/30%/40%/50%/60%[/b] based on the [b]1/2/3/4/5/6[/b] Yellow Orbs cleared."],
    ["Jagged Assault", "The carrier deals [b]10%[/b] more Fire DMG. If there is [b]at least 1 Darkflow stack[/b], the carrier deals [b]10%[/b] more Dark DMG."],
    ["Nightfall Predation", "Each time Wrathfang casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Duration resets every time it is triggered."],
    ["Blazing Fangs", "Increases the carrier's ATK by 100."],
    ["Blink Mark", "Wrathfang's Active Skills deal [b]70%[/b] more damage."]
  ],
  "watanabe-epitaph": [
    ["Wide-Area Sound Waves: Fire / Proximity Interference: Fire", "Wide-Area Sound Waves: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Shadow Wing will release sound waves to deal damage and pull in nearby enemies, dealing [r]1650%[/r] Fire DMG.\n\nProximity Interference: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Shadow Wing will start to circle, granting the equipped character Shield equal to [b]200%[/b] of its ATK. At the end of the flight, Shadow Wing will spread its wings and deal [b]750%[/b] Fire DMG twice to the area around the target."],
    ["Blazing Chain", "When Watanabe: Epitaph casts [b]Flame Eruption[/b], he will use his grappling hook to link with Shadow Wing and launch a joint attack together in mid-air, during which time Shadow Wing will attack and deal [b]2500%[/b] Fire DMG in total. [b]Thermal Erosion's[/b] Base DMG increases by [b]75%[/b]."],
    ["Propelled Incineration", "Increases the carrier's Fire DMG by 10%."],
    ["Output Synchronization", "Each time Shadow Wing casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Triggering this effect again will renew its duration."],
    ["Phantom Guard", "Increases the carrier's ATK by 100."],
    ["Overwatcher", "Shadow Wing's Active Skills deal [b]70%[/b] more damage."]
  ],
  "liv-limpidity": [
    ["Lightning Breath: Lightning / Thunder Pounce: Lightning", "Lightning Breath: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Levvi will release a lightning orb that opens up into an electric sphere when it hits the target, dealing [r]425%[/r] Lightning DMG 5 times.\n\nThunder Pounce: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Levvi will dive toward the target location and explode on impact, dealing [r]650%[/r] Lightning DMG 3 times."],
    ["Radiant Alliance", "When Liv: Limpidity casts [r]Thousand Rays[/r] and the [r]4th hit of Mirror Blade Orb[/r] with Levvi equipped, she will summon Levvi to launch a joint attack, dealing [b]1000%[/b] Lightning DMG 3 times. Base DMG of [r]Signature - Cosmic Rebirth[/r] increases by [b]75%[/b]; when casting at max Delicate Heart stacks, it increases by a further [b]75%[/b]."],
    ["Azure Blessing", "The carrier deals [b]10%[/b] more Lightning DMG. If with [b]Darkflow[/b] stacks, the carrier deals [b]10%[/b] more Dark DMG."],
    ["Feather Harmony", "Each time Levvi casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Duration resets every time it is triggered."],
    ["Dawn Halo", "Increases the carrier's ATK by 100."],
    ["Prismatic Charge", "Levvi's Active Skills deal [b]70%[/b] more damage."]
  ],
  "nanami-startrail": [
    ["Glowbait Hunt: Lightning / Fin Barrage: Lightning", "Glowbait Hunt: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Bramble Angler will charge toward the target and pull in nearby enemies, dealing [r]1800%[/r] Lightning DMG once.\n\nFin Barrage: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Bramble Angler will leap in the air, unleash laser, deal [r]500%[/r] Lightning DMG once, and fire missiles, dealing [r]250%[/r] Lightning DMG for 6 times."],
    ["Luminous Tornado", "When Startrail casts Meteoric Doom or an enhanced version of [b]Blazing Rift[/b] with Bramble Angler equipped, she will summon Bramble Angler to launch a joint attack, dealing [b]1250%[/b] Lightning DMG twice. Base DMG of [b]Flowing Light[/b], [b]Cosmic Starstrike[/b], and [b]Starshard Slash[/b] increases by [b]60%[/b]."],
    ["Cosmic Flame Rift", "Increases the carrier's Lightning DMG by [b]10%[/b]. If the carrier has the [b]Blazing Mark[/b] or the [b]Ember Mark[/b], their Fire DMG increases by [b]10%[/b]."],
    ["Fangpierce", "Each time Bramble Angler casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Duration resets every time the effect is triggered."],
    ["Luminase Unravel", "Increases the carrier's ATK by 100."],
    ["Shield Bash Ambush", "Bramble Angler's Active Skills deal [b]70%[/b] more damage."]
  ],
  "bianca-crepuscule": [
    ["Piercing Stings: Dark / Bell's Bane: Dark", "Piercing Stings: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Noctiluca will fling needles at the enemy, dealing [r]190%[/r] Dark DMG 11 times.\n\nBell's Bane: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Noctiluca will perform a ramming attack, hitting enemies along the path and dealing [r]1950%[/r] Dark DMG."],
    ["Crystal Aria", "When Bianca: Crepuscule casts [b]Devouring Sky[/b] or [b]Shattering Sky[/b] with Noctiluca equipped, she will summon Noctiluca to launch a joint attack. When casting [b]Devouring Sky[/b], Noctiluca deals [b]1500%[/b] Dark DMG twice. When casting [b]Shattering Sky[/b], Noctiluca deals [b]3000%[/b] Raydiance DMG. Base DMG of [b]Shadow Strangle[/b]/[b]Ember Extinction[/b] increases by 50%/50%. If [b]Prayer[/b] stacks are full when cast, increases to 130%/150% instead."],
    ["Luminous Stinger", "Increases the carrier's Dark DMG by [b]10%[/b]. Raydiance DMG increases by [b]10%[/b]."],
    ["Permafrost Hymn", "Each time Noctiluca casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Duration resets every time the effect is triggered."],
    ["Edict's Inscription", "Increases the carrier's ATK by 100."],
    ["Tidal Grace", "Noctiluca's Active Skills deal [b]70%[/b] more damage."]
  ],
  "adelyde-anabasis": [
    ["Crimson Barrage: Dark / Scarlet Pursuit: Dark", "Crimson Barrage: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Kelpie will open fire in rapid succession, dealing [r]500%[/r] Dark DMG 4 times.\n\nScarlet Pursuit: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Kelpie will circle around and gather enemies before leaping out of the water to attack, dealing [r]175%[/r] Dark DMG 12 times."],
    ["Abyssal Hunt Summons", "When Anabasis casts [r]Abyssal Tactics[/r] or [r]Abyssal Tactics: Combo[/r] with Kelpie equipped, she will summon Kelpie to launch a joint attack, dealing [b]3000%[/b] Dark DMG once. Each time Anabasis enters the battlefield, the first time she switches forms using the Guardian Orb or casts [r]Burst Mode[/r], [r]Suppression Mode[/r], [r]Lightpierce Form[/r], or [r]Pressure Form[/r], increases ATK by [b]25%[/b] for 8s."],
    ["Abyssal Corrosion", "Increases the carrier's Dark DMG by [b]10%[/b]. If the carrier has the Ultima Slash effect, Physical DMG increases by [b]10%[/b]."],
    ["Tidal Aftermath", "Each time Kelpie casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Duration resets every time it is triggered."],
    ["Bloodfin Echo", "Increases the carrier's ATK by 100."],
    ["Core of the Hunt", "Kelpie's Active Skills deal [b]70%[/b] more DMG."]
  ],
  "rosetta-arete": [
    ["Phantom Storm: Dark / Spirit Blast: Dark", "Phantom Storm: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Buzzling will leap above the target and unleash electrical currents, dealing [r]500%[/r] Dark DMG 4 times.\n\nSpirit Blast: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Buzzling will fire a laser forward and pull in enemies, dealing [r]500%[/r] Dark DMG 4 times."],
    ["Overcharged Sync", "When Rosetta: Arete, with Buzzling equipped, casts [r]Decisive Rend[/r], [r]Horizontal Slash[/r] or [r]Crescent Cut[/r] that consume [r]Light Link[/r], or casts [r]Roaming Hunt[/r], [r]Dominion Sight[/r] or [r]Core Vibration[/r] that consume [r]Overridden Blessing[/r], she will summon Buzzling to launch a joint attack, dealing [b]750%[/b] Dark DMG 4 times. When casting [b]Twin Rotation[/b], ATK increases by [b]20%[/b] for 5s. Duration resets every time it is triggered."],
    ["Wave Drift", "The carrier deals [b]10%[/b] more Dark DMG. If there is [b]at least 1 Truewill[/b], the carrier deals [b]10%[/b] more Physical DMG."],
    ["Echo Aftershock", "Each time Buzzling casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Duration resets every time the effect is triggered."],
    ["Magnetic Resonance", "Increases the carrier's ATK by 100."],
    ["Signal Amplifier", "Buzzling's Active Skills deal [b]70%[/b] more damage."]
  ],
  "lilith-daemonissa": [
    ["Old Dance: Dark / Joker's Wheel: Dark", "Old Dance: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Billie will leap up and fire at the target, dealing [r]225%[/r] Dark DMG 9 times.\n\nJoker's Wheel: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Billie will dive from midair and summon a wheel to pull in nearby enemies, dealing [r]150%[/r] Dark DMG 9 times. The wheel will then get overloaded and explode, dealing [r]650%[/r] Dark DMG once."],
    ["Good Night, Las Prados", "After starting a [b]Crazy Gamble[/b] carrying Billie, Lilith: Daemonissa will summon Billie to launch a joint attack upon casting [b]Night Embrace[/b] or [b]Shadow's Guile[/b] for the first time, dealing [b]3000%[/b] Dark DMG once. Base DMG of [b]Dreamfall Showdown[/b] increases by [b]75%[/b]. When the Card Rank is at [b]C/B/A/S/SS[/b], the Base DMG further increases by [b]10%/20%/30%/40%/50%[/b]."],
    ["Jackpot Winner", "The carrier deals [b]10%[/b] more Dark DMG. If with the [b]Tricker's Mark[/b], the carrier deals [b]10%[/b] more Lightning DMG."],
    ["Generous Gift", "Each time Billie casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Duration resets every time it is triggered."],
    ["Intoxicating Blues", "Increases the carrier's ATK by 100."],
    ["Dazzling Spotlight", "Billie's Active Skills deal [b]70%[/b] more damage."]
  ],
  "kurumi-tokisaki": [
    ["Resplendent Chime: Dark / Bullet Barrage: Dark", "Resplendent Chime: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Zafkiel will gather energy and release a shockwave, dealing [r]325%[/r] Dark DMG 6 times.\n\nBullet Barrage: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Zafkiel will summon a gun array and open fire, dealing [r]325%[/r] Dark DMG 6 times."],
    ["Declaration of Ruin", "When Kurumi Tokisaki casts [r]Aleph, Dalet, or Het[/r] with Zafkiel equipped, she will summon Zafkiel to launch a joint attack, dealing [b]3000%[/b] Dark DMG once. When casting [r]Phantom[/r], increases ATK by [b]25%[/b] for 8s. Duration resets every time it is triggered."],
    ["Twin Paradox", "Increases the carrier's Dark DMG by 10%."],
    ["Ember Scorch", "Each time Zafkiel casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Duration resets every time it is triggered."],
    ["Shadow Dance", "Increases the carrier's ATK by 100."],
    ["Reversed Funeral", "Zafkiel's Active Skills deal [b]70%[/b] more DMG."]
  ],
  "hanying-solacetune": [
    ["Moon Stroll: Physical / Solitary Crane: Physical", "Moon Stroll: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Dreamwing will attack with an energy wave, applying Rigidity to nearby enemies, dealing [r]250%[/r] Physical DMG 6 times. Rigidity: Immobilizes the enemy for 2s.\n\nSolitary Crane: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Dreamwing will fly toward the target then crash into the ground, dealing [r]450%[/r] Physical DMG 4 times."],
    ["Moonlight Follows", "When Hanying: Solacetune deploys [b]Lunartone Field[/b] or triggers [b]Ethereal Symphony[/b] with Dreamwing equipped, summons Dreamwing to launch a joint attack, dealing [b]1250%[/b] Physical DMG 2 times. The CRIT DMG of [b]Jade Bloom[/b] and [b]Ringing[/b] increases by [b]75%[/b]."],
    ["River Immortal", "The carrier's Physical DMG increases by [b]10%[/b]."],
    ["Tipsy Flowers", "Each time Dreamwing casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Triggering this effect again will renew its duration."],
    ["Grass Crossing", "Increases the carrier's ATK by 100."],
    ["Spring Excursion", "Dreamwing's Active Skill deals [b]70%[/b] more DMG."]
  ],
  "veronica-aegis": [
    ["Searing Ember", "Increases the carrier's Physical DMG by [b]10%[/b]. If the carrier has [b]Searing Sight[/b] or [b]Ember Mark[/b], their Fire DMG increases by [b]10%[/b]."],
    ["Synergetic Enhancement", "When Veronica: Aegis, with Scaled Rampart equipped, casts [b]Piercing Judgment[/b] with [b]Sin Mark[/b] or casts [b]Torrential Blast[/b] for the first time after entering [b]Execution[/b], she will summon Scaled Rampart to launch a joint two-hit attack, dealing [b]1000%[/b] and [b]2000%[/b] Physical DMG respectively. Base DMG of [b]Blazing Desolation[/b] and [b]Ruinous Ember[/b] increases by [b]20%[/b]."],
    ["Bone Resonance: Physical / Scale Shock: Physical", "Bone Resonance: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Scaled Rampart will split into two pieces and perform consecutive slashes, dealing [r]550%[/r] Physical DMG 4 times.\n\nScale Shock: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Scaled Rampart will immediately transform into a shield, dealing [r]2000%[/r] Physical DMG and pulling in enemies. This can block one attack within a short period of time. A successful block triggers a fan-shaped counterattack, dealing equivalent Physical DMG."],
    ["Inferno Overlock", "Each time Scaled Rampart casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Duration resets every time it is triggered."],
    ["Paradox Shackles", "Increases the carrier's ATK by 100."],
    ["Forged Edge", "Scaled Rampart's Active Skills deal [b]70%[/b] more damage."]
  ],
  "kamui-aeternion": [
    ["Lionheart Rally: Fire / Blazing Shroud: Fire", "Lionheart Rally: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Ignis will conjure a fireball and pull in enemies, dealing [r]650%[/r] Fire DMG 3 times.\n\nBlazing Shroud: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Ignis will slash forward with its claws, dealing [r]425%[/r] Fire DMG 5 times."],
    ["Lumina Predator", "When Aeternion casts [r]Ignited Radiance[/r] with Ignis equipped, he will summon Ignis to launch a joint attack, dealing 3 hits of [b]1000%[/b] Fire DMG each. When casting [b]Flare Burst[/b] or [b]Solar Poise[/b], increases ATK by [b]25%[/b] for 8s. Duration resets every time it is triggered."],
    ["Solar Rupture", "Increases the carrier's Fire DMG by [b]10%[/b]. If the carrier has the Plasma Beam effect, Plasma Beam DMG increases by [b]10%[/b]."],
    ["Blazing Cyclone", "Each time Ignis casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Duration resets every time it is triggered."],
    ["Silent Rebirth", "Increases the carrier's ATK by 100."],
    ["Ignis' Call", "Ignis' Active Skills deal [b]70%[/b] more DMG."]
  ],
  "karenina-effulgence": [
    ["Stellar Pulse: Physical / Sunder Dash: Physical", "Stellar Pulse: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Patrick will fire a barrage of beams and pull in enemies, dealing [r]650%[/r] Physical DMG 3 times.\n\nSunder Dash: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Patrick will charge at enemies, dealing [r]1000%[/r] Physical DMG twice."],
    ["Radiant Voyage", "When Karenina: Effulgence casts [r]Surge Breach[/r] with Patrick equipped, she will summon Patrick to launch a joint attack, dealing [b]937.5%[/b] Physical DMG 8 times. While Karenina: Effulgence is in [b]Ride the Rapids[/b] state, her ATK increases by [b]20%[/b] for 8s. Duration resets every time it is triggered."],
    ["Hunter's Halo", "Increases the carrier's Physical DMG by [b]10%[/b]. Darkflow DMG increases by [b]10%[/b]."],
    ["Chained Charge", "Each time Patrick casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Duration resets every time it is triggered."],
    ["Convergent Field", "Increases the carrier's ATK by 100."],
    ["Polar Calibration", "Patrick's Active Skills deal [b]70%[/b] more damage."]
  ],
  "luna-oblivion": [
    ["Abyssal Breath: Nihil / Furious Annihilation: Nihil", "Abyssal Breath: Nihil: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Guardrake will unleash Dragon Breath from above the target, dealing [r]750%[/r] Nihil DMG and slowing the enemy unit for 3s. During this, the target hit will take [r]250%[/r] Nihil DMG every second.\n\nFurious Annihilation: Nihil: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Guardrake will take off and dive toward the target, dealing [r]1800%[/r] Nihil DMG."],
    ["Retribution of Eclipse", "When Luna: Oblivion casts [b]Incipient Retribution[/b] or [b]Final Retribution[/b] with Guardrake equipped, she will summon Guardrake to launch a joint attack, dealing [b]2500%[/b] Nihil DMG. The overall amplification effect of [b]Eclipse Points[/b] increases by [b]25%[/b]."],
    ["Dark Nihility", "Increases the carrier's Nihil DMG by 10%."],
    ["Crimson Ember", "Each time Guardrake casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Triggering this effect again will renew its duration."],
    ["Dominating Calamity", "Increases the carrier's ATK by 100."],
    ["Menacing Form", "Guardrake's Active Skills deal [b]70%[/b] more damage."]
  ],
  "nirvatia-dirge": [
    ["Raven Mandate: Nihil / Winged Fragrance: Nihil", "Raven Mandate: Nihil: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Morigan will unleash feathers to attack, dealing [r]250%[/r] Nihil DMG 8 times.\n\nWinged Fragrance: Nihil: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Morigan will unleash a wind strike that pulls in enemies, dealing [r]250%[/r] Nihil DMG 8 times."],
    ["Untrod Path", "When Nirvatia casts [r]Hanging Phantom[/r] with Morigan equipped, she will summon Morigan to launch a joint attack, dealing 5 hits of [b]625%[/b] Nihil DMG each. When casting [b]Fatal Kiss[/b], increases ATK by [b]40%[/b] for 8s. Duration resets every time it is triggered."],
    ["Soultether", "Increases the carrier's Nihil DMG by 10%."],
    ["Bill Echo", "Each time Morigan casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Duration resets every time it is triggered."],
    ["Shadow Roost", "Increases the carrier's ATK by 100."],
    ["Harbinger", "Morigan's Active Skills deal [b]70%[/b] more damage."]
  ],
  "yuan-ye": [
    ["Loaded Charge - Fire / Feint Attack: Fire", "Loaded Charge - Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. Tapping it will make Yuan Ye charge toward the target, dealing [b]500%[/b] Fire DMG. If Yuan Ye hits the enemy, it will knock the enemy again to deal [b]1000%[/b] Fire DMG and stun the enemy for [b]2s[/b]. Also causes Data Attack.\n\nFeint Attack: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. Tapping it will make Yuan Ye charge toward the target, dealing [b]250%[/b] Fire DMG. If Yuan Ye hits the enemy, it will knock the enemy again to deal [b]500%[/b] Fire DMG and stun the enemy for [b]5s[/b]. Also causes Data Attack."],
    ["Combustion", "Yuan Ye's carrier's Fire DMG increases by [b]10%[/b]"],
    ["Cunning", "Enemies stunned by Yuan Ye take [b]10%[/b] Extra DMG"],
    ["Relentless", "After Yuan Ye casts a skill, its carrier's ATK increases by 25. Stacks up to 3 times"],
    ["Stacked Calculation", "Increases the carrier's ATK by 60."],
    ["Preparation", "Yuan Ye's Active Skills deal [b]60%[/b] more damage."]
  ],
  "noctua": [
    ["Radiative Shock - Barrier: Dark / Radiative Shock - Field: Dark", "Radiative Shock - Barrier: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. Tapping it will make Noctua fly one circle around the equipped character, dealing [b]800%[/b] Dark DMG to the enemies nearby while leaving a mark on them that deals 200% Dark DMG upon detonation. While this skill is being cast, Noctua grants the character Super Armor for [b]3s[/b] and a shield with capacity equal to [b]200%[/b] of the CUB's Attack for 10s. Also causes Data Attack.\n\nRadiative Shock - Field: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. Tapping it will make Noctua fly one circle around the equipped character, dealing [b]1000%[/b] Dark DMG to the enemies nearby while leaving a mark on them that deals 200% Dark DMG upon detonation. While this skill is being cast, Noctua grants the character Super Armor for [b]5s[/b]. Also causes Data Attack."],
    ["Paramagnetic Resonance", "Increases the carrier's Dark DMG by 10%."],
    ["Radiative Jump", "Each time the carrier hits the enemy with a Basic Attack, their ATK increases by [b]20[/b] for 5s, stacking up to [b]4[/b] times. Once this effect reaches max stack, triggering it again will renew its duration."],
    ["Collisional Jump", "Each time the carrier casts a 3-Ping skill, their Extra DMG Bonus increases by [b]3%[/b] for 5s. Triggering this effect again will renew its duration."],
    ["Resonance", "Increases the carrier's ATK by 60."],
    ["Resonating Cavity", "Noctua's Active Skills deal [b]60%[/b] more damage."]
  ],
  "seeshell": [
    ["Grenade Carnival: Ice / Rapid Quartet: Ice", "Grenade Carnival: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. Tapping it will make Seeshell expand its shells to launch [b]1[/b] grenade from the turret. Each time Seeshell fires a grenade, there is a [b]78%[/b] chance to fire [b]1[/b] additional grenade, up to a total of [b]9[/b] grenades. Each grenade deals [b]250%[/b] AOE Ice DMG and slows the enemies it hits. Hitting an enemy again will renew the slow duration. The grenades also cause Data Attack.\n\nRapid Quartet: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. Tapping it will make Seeshell expand its shells to launch [b]4[/b] grenades from the turret, dealing [b]1000%[/b] AOE Ice DMG in total and slowing the enemies hit for 5s. Also causes Data Attack."],
    ["LN2 Dispersion", "Increases the carrier's Ice DMG by 10%."],
    ["Seamless Reload", "After the carrier obtains [b]8[/b] basic Signal Orbs, they will gain one extra basic Orb the next time they gain a basic Orb. 1.4s cooldown."],
    ["Saturation Bombing", "Each time the carrier makes a 3-Ping, their Extra DMG Bonus increases by [b]4%[/b] for 5s, stacking up to [b]3[/b] times."],
    ["Fire Support", "Increases the carrier's ATK by 60."],
    ["Modified Barrel", "Seeshell's Active Skills deal [b]60%[/b] more damage."]
  ],
  "lingya": [
    ["Precise Volt Charge: Lightning / Wild Volt Charge: Lightning", "Precise Volt Charge: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Lingya will shoot an electric ball that flies in a straight line at medium speed, dealing [b]800%[/b] Lightning DMG to hit enemies and applying Charge to them. Lingya will accumulate 10% of the Lightning DMG its carrier has dealt to them. Once the accumulated DMG reaches 12000 or has lasted 5s, Lingya inflicts the accumulated DMG on the enemy.\n\nWild Volt Charge: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Lingya will shoot an electric ball that flies at high speed and explodes when hitting the enemy, dealing [b]1200%[/b] Lightning DMG and applying Charge to them. Lingya will accumulate 10% of the Lightning DMG its carrier has dealt to them. Once the accumulated DMG reaches 12000 or has lasted 5s, Lingya inflicts the accumulated DMG on the enemy."],
    ["Magnetic Sensor", "Increases the carrier's Lightning DMG by 10%."],
    ["Voltage Transformer", "The carrier's ATK increases by [b]30[/b] for 5s after pinging basic Signal Orbs 3 times. It can be stacked up to 2 times. After it reaches max stacks, the duration will refresh whenever it is triggered. The next switched-in member will gain an extra Blue Orb."],
    ["High-voltage Relay", "After performing Lingya's Active Skills, the next switched-in member's Extra DMG Bonus will increase by [b]8%[/b] for 8s."],
    ["Magnet Impulse", "Increases the carrier's ATK by 60."],
    ["Generator Retrofit", "Lingya's Active Skills deal [b]60%[/b] more damage."]
  ],
  "thorny": [
    ["Needle Gyro Orb: Physical / Piercing Field: Physical", "Needle Gyro Orb: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. Upon casting, Thorny will dash toward the enemy. On hit, Thorny will spin attack [b]10[/b] times with each time dealing [b]100%[/b] Physical DMG to the enemy.\n\nPiercing Field: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. Upon casting, Thorny will dash toward the enemy and shoot needles at other enemies around, dealing [b]500%[/b] Physical DMG and gaining a shield equal to [b]10%[/b] of the carrier's max HP for 2s. Each time a needle hits an enemy, Thorny's next attack will gain [b]15%[/b] Extra DMG (up to 75%)."],
    ["Thorn Mark", "Thorny will mark an enemy upon dealing DMG to the enemy via an Active Skill. When the marked enemy receives DMG, the mark will be removed and the enemy will take Physical DMG equal to [b]200%[/b] of the carrier's ATK. The effect can only be triggered once every 2s."],
    ["Thorn: Physical", "Increases the carrier's Physical DMG by 10%."],
    ["Thorn: Stack", "Each time Thorny casts an Active Skill, the carrier's ATK increases by [b]5%[/b] for 5s. Triggering this effect again will renew its duration."],
    ["Thorn: Sharpen", "Increases the carrier's ATK by 60."],
    ["Needle Polishing", "Thorny's Active Skills deal [b]60%[/b] more damage."]
  ],
  "toniris": [
    ["Awakening Flash: Lightning / Surging Thunderbolt: Lightning", "Awakening Flash: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. Tapping it will make Toniris charge forward, dealing [b]1500%[/b] Lightning DMG and pulling the enemies toward its charging path, while inflicting them with [b]Explosion[/b] for 8s. Lightning attacks can detonate the [b]Explosion[/b] and cause [b]600%[/b] AOE Lightning DMG. Also causes Advanced Data Attack.\n\nSurging Thunderbolt: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After tapping it, Toniris and the character in control will charge forward together, dealing [b]1500%[/b] Lightning DMG and pulling the enemies toward its charging path, while inflicting them with [b]Explosion[/b] for 8s. Lightning attacks can detonate the [b]Explosion[/b] and cause [b]600%[/b] AOE Lightning DMG. The equipped character is invincible while charging with Toniris. Also causes Advanced Data Attack."],
    ["Thunder Apocalypse", "The skill damage of Bianca: Veritas' [b]Critical Moment[/b] increases by [b]12.5%[/b]."],
    ["Voltage Overload", "Each time the carrier deals Lightning DMG, their Lightning DMG increases by [b]5%[/b] for 8s, stacking up to [b]2[/b] times. Triggering this effect again will renew its duration."],
    ["Bi-magnetic Stimulation", "After Toniris casts a skill, its carrier gains [b]40[/b] Attack, up to 3 stacks."],
    ["Matching Electrode", "Increases the carrier's ATK by 100."],
    ["Particle Relay", "Toniris' Active Skills deal [b]70%[/b] more damage."]
  ],
  "frost-oath": [
    ["Landing Stomp: Physical / Empowered Strike: Physical", "Landing Stomp: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. Upon casting, Frost Oath will stomp from above, dealing [b]750%[/b] Physical DMG and applying Rigidity to the target and generate a Snowthorn Forest field, dealing [b]125%[/b] Physical DMG for [b]8s[/b]. Adds Advanced Data ATK. Rigidity: Immobilizes the enemy for 2s.\n\nEmpowered Strike: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. Upon casting, Frost Oath will defend the active character, blocking attacks for 0.3s and stomping the enemy, dealing [b]500%[/b] Physical DMG and [b]1000%[/b] Physical DMG upon a successful block. Applies Rigidity to the target and generate a Snowthorn Forest field, dealing [b]125%[/b] Physical DMG for [b]8s[/b]. Adds Advanced Data ATK. Rigidity: Immobilizes the enemy for 2s."],
    ["Forest Guard Volley", "Rosetta: Rigor summons the Forest Guard to perform a clustered attack when she charges the [b]Low/Mid-power Electromagnetic Cannon[/b], dealing [b]100%[/b]/[b]100%[/b] Physical DMG to enemies in front, and slow down the enemies. Unleashing the [b]Wide-area Electromagnetic Cannon[/b] will summon the Forest Guard to fire a volley on the target's location in a large area, dealing [b]2000%[/b] Physical DMG."],
    ["Snow Forest Ambush", "Physical DMG dealt by characters in the Snowthorn Forest field increases by [b]7.5%[/b]."],
    ["Passage Aid", "After Forst Oath casts a skill, its carrier gains [b]110[/b] ATK for 8s."],
    ["Order - Leading Rein", "Increases the carrier's ATK by 100."],
    ["Order - Aid", "Frost Oath's Active Skills deal [b]70%[/b] more damage."]
  ],
  "nitor": [
    ["Blazing Blitz: Fire / Flare Spark: Fire", "Blazing Blitz: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Nitor will rush toward the enemy, attack with continuous swiping and trigger one explosion, dealing [b]1500%[/b] Fire DMG.\n\nFlare Spark: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, the character will retreat, while commanding Nitor to attack nearby enemies with continuous swiping and trigger one explosion, dealing [b]1500%[/b] Fire DMG."],
    ["Pyro Resonance", "When Karenina: Ember is in Heat Enhanced State, Extra DMG increases by [b]30%[/b]. When the [b]Drone Support's[/b] laser-shooting drone is on the field, Flare Spark/Blazing Blitz will trigger extra laser shots, dealing [b]1500%[/b] Fire DMG."],
    ["Rising Inferno", "Each time the carrier deals Fire DMG, their Fire DMG increases by [b]5%[/b] for 8s, stacking up to 2 times. Triggering this effect again will renew its duration."],
    ["Heatwave", "After Nitor casts a skill, its carrier gains [b]40[/b] ATK, up to 3 stacks."],
    ["Fighting Spirit", "Increases the carrier's ATK by 100."],
    ["Blast Booster", "Nitor's Active Skills deal [b]70%[/b] more damage."]
  ],
  "chrome-glory": [
    ["Azure Blast: Ice / Frigid Wings: Ice", "Azure Blast: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Boreas will fly toward the enemy to deal 750% Ice DMG and apply a Weakness Mark on the target that increases the Extra DMG Bonus by 3% for 8s upon taking Ice DMG. Triggering this effect again will renew its duration.\n\nFrigid Wings: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Boreas will fly toward the enemy along with the carrier to deal 750% Ice DMG and apply a Weakness Mark on the target that increases the Extra DMG Bonus by 3% for 8s upon taking Ice DMG. Triggering this effect again will renew its duration."],
    ["Glorious Hawk", "Upon activating Frost Spirit, Chrome: Glory receives Boreas's enhancement, gaining [b]30%[/b] more Basic Attack DMG. Boreas will also continuously create frost hawks that fly toward the enemy for 8s, dealing Ice DMG equal to [b]500%[/b] of Chrome: Glory's ATK. When [b]Condensed Frost[/b] is triggered, Boreas will also cast Azure Blast. Cooldown: 2.5s."],
    ["Frost Emblem", "Increases the carrier's Ice DMG by 10%."],
    ["Hypercharge Cooling", "Each time Boreas casts an active skill, the carrier's ATK increases by [b]5%[/b] for 8s. Triggering this effect again will renew its duration."],
    ["Arctic Knowledge", "Increases the carrier's ATK by 100."],
    ["Frosty Howl", "Boreas's Active Skills deal [b]70%[/b] more damage."]
  ],
  "jet-jaeger": [
    ["Earthshattering Driller: Fire / Flaming Slash: Fire", "Earthshattering Driller: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. Upon casting, Jet Jaeger will charge toward the target, pulling in surrounding enemies and performing a spinning slash that deals [b]1500%[/b] Fire DMG. If Nanami: Starfarer triggers branch attacks during its spinning slash, it will launch a claw attack to deal 250% Fire DMG.\n\nFlaming Slash: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. Upon casting, Jet Jaeger charges toward the target and performs a spinning slash, dealing [b]1000%[/b] Fire DMG and causing a Gaping Wound that deals Fire DMG equal to [b]100%[/b] of Jet Jaeger's ATK every second for 8s. (Triggering this effect again will renew its duration.) If Nanami: Starfarer performs any Branch Attacks during the Spinning Slash, Jet Jaeger will launch an extra Claw Attack, dealing 600% Fire DMG. Successful Claw Attacks will end the Gaping Wound effect immediately, dealing DMG depending on the remaining duration."],
    ["Firestar's Shadowguard", "Jet Jaeger fires homing lasers alongside Nanami: Starfarer when she enters Slide Mode, dealing [b]50%[/b] Fire DMG. Fire DMG Bonus will increase by [b]5%[/b] during [b]\"Thunderer\" Mode[/b]. Jet Jaeger will cast Earthshattering Driller/Flaming Slash during [b]\"Bzzz\" Mode[/b], dealing [b]500%[/b] Fire DMG."],
    ["Breaching Blaster", "Increases the carrier's Fire DMG by 10%."],
    ["Blazing Wildfire", "Each time Jet Jaeger casts an Active Skill, the carrier's ATK increases by [b]5%[/b] for 8s. Triggering this effect again will renew its duration."],
    ["Molten Fangs", "Increases the carrier's ATK by 100."],
    ["Champion's Battlecry", "Jet Jaeger's Active Skills deal [b]70%[/b] more damage."]
  ],
  "moonhopper": [
    ["Supergravity Eclipse: Dark / Super Moonfall Field: Dark", "Supergravity Eclipse: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. Upon casting, Moonhopper will teleport into the air and smash to the ground, interrupting enemy skills, dealing [b]1000%[/b] Dark DMG, and creating an Anti-gravity Field that deals [b]100%[/b] Dark DMG to all enemies inside every 0.5s for 4s. Enemies inside the Anti-gravity field will be slowed down and unable to use their skills.\n\nSuper Moonfall Field: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. Upon casting, Moonhopper will teleport into the air and smash to the ground, interrupting enemy skills, dealing [b]1000%[/b] Dark DMG, and creating an Anti-gravity Field that deals [b]500%[/b] Dark DMG upon its creation. The Anti-gravity Field lasts 2s, in which enemies will be slowed down and unable to use their skills."],
    ["\"Bye-bye Home Run\"", "When Karenina: Scire performs her Signature Move while carrying Moonhopper, Moonhopper will be swung to the enemy, increasing the Signature Move's Base DMG Bonus by [b]100%[/b]. While Karenina: Scire is charging up by holding the Basic Attack button, Moonhopper will pull in surrounding enemies and unleash Super Moonfall Field."],
    ["\"Paw-licking\"", "Increases the carrier's Dark DMG by 10%."],
    ["\"Smashing\"", "Each time Moonhopper casts an Active Skill, the Extra DMG Bonus of the carrier's Signature Move increases by [b]5%[/b]. Can be stacked up to 3 times."],
    ["\"Foot-stamping\"", "Increases the carrier's ATK by 100."],
    ["\"High Jumping\"", "Moonhopper's Active Skills deal [b]70%[/b] more damage."]
  ],
  "shimmer": [
    ["Swirl Blast: Physical / Gliding Barrage: Physical", "Swirl Blast: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Shimmer will dash toward the target for [b]1000%[/b] Physical DMG and pull in the enemies with a beam to inflict [b]500%[/b] Physical DMG on enemies within range using its laser cannon.\n\nGliding Barrage: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Shimmer will dash toward the target, deal [b]1000%[/b] Physical DMG, and shoot 3 laser beams, with each laser beam dealing [b]500%[/b] Physical DMG to enemies within range."],
    ["Voidrays Convergence", "When Bianca: Stigmata is carrying Shimmer and Luminous Realm is activated, CRIT DMG increases by [b]50%[/b]; Base DMG of Sword Dance in Sword Form increases by [b]30%[/b]; Bianca: Stigmata's upward thrust attack will summon Shimmer to cast its basic Active Skill for a combination strike."],
    ["Empowered Cyclone", "Increases the carrier's Physical DMG by 10%."],
    ["Luster Splitter", "Each time Shimmer casts an Active Skill, the carrier's ATK increases by 75. Can be stacked up to 2 times."],
    ["Guardian's Patrol", "Increases the carrier's ATK by 100."],
    ["Photons Surge", "Shimmer's Active Skills deal [b]70%[/b] more damage."]
  ],
  "lee-hyperreal": [
    ["Downward Punch: Fire / Upward Punch: Fire", "Downward Punch: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Punchy will open a portal and then quickly throw an Ultralimit Punch downward, dealing [b]1750%[/b] Fire DMG to all enemies across the screen.\n\nUpward Punch: Fire: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Punchy will open a portal and then quickly throw an Ultralimit Punch upward, dealing [b]500%[/b] Fire DMG 5 times to enemies in a small area."],
    ["Mark of Overlapping Void Matrix", "When Lee: Hyperreal is equipped with Punchy, the Base DMG of [b]Hypermatrix Strike[/b] and [b]Collapsing Realm[/b] increases by [b]25%[/b]. Casting [b]Realm Travel[/b] or [b]Retribution[/b] will summon Punchy to throw a [b]Downward Punch[/b] to assist Lee, dealing damage based on the Skill Level of Punchy's Active Skill [b]Downward Punch[/b]."],
    ["Flame Blast", "Increases the carrier's Fire DMG by 10%."],
    ["Potential Synchronization", "Each time Punchy casts an Active Skill, the carrier's ATK increases by [b]120[/b] for [b]8[/b]s."],
    ["Guided Conversion", "Increases the carrier's ATK by 100."],
    ["Thermal Galvanization", "Punchy's Active Skills deal [b]70%[/b] more damage."]
  ],
  "rainbow": [
    ["Refraction Siphon: Ice / Ripple Dash: Ice", "Refraction Siphon: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Rainbow will swim to the target, pull enemies within range, and deal [b]500%[/b] Ice DMG. Then, Rainbow will unleash a dazzling energy explosion, dealing [b]1000%[/b] Ice DMG to enemies within range.\n\nRipple Dash: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Rainbow will swiftly swim forward and deal [b]325%[/b] Ice DMG to the enemies ahead 3 times. Then, Rainbow will immediately return and deal [b]450%[/b] Ice DMG to the enemies on the path 3 times."],
    ["Inner Storm", "When Ayla: Kaleido casts [b]Pure Color: Theme Emphasis[/b] or [b]Color Mix: Clash of Concepts[/b] with Rainbow equipped, Base DMG will increase by [b]30%[/b], and Rainbow will pull nearby enemies and deal [b]100%[/b] Ice DMG 3 times. Casting [b]Vibrant Brushstroke[/b] will increase her Base DMG by [b]30%[/b] and summon Rainbow to assist with its basic Active Skill. Cooldown: 2s."],
    ["Diamond Star", "Increases the carrier's Ice DMG by 10%."],
    ["Over the Rainbow", "Each time Rainbow casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]4%[/b]. Can be stacked up to 3 times."],
    ["Chain of Dreams", "Increases the carrier's ATK by 100."],
    ["Colorful Touch", "Rainbow's Active Skills deal [b]70%[/b] more damage."]
  ],
  "motorbolt": [
    ["Thunder Surge: Lightning / Wheel Drift: Lightning", "Thunder Surge: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Motorbolt will rush to the enemy and bump the target, dealing [b]450%[/b] Lightning DMG and leaving behind a Pulling Current that keeps pulling enemies within range and deals [b]350%[/b] Lightning DMG 3 times.\n\nWheel Drift: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Motorbolt will rush to the enemy and drift, knocking enemies within range airborne and dealing [b]2000%[/b] Lightning DMG. When Motorbolt is equipped by Lucia: Crimson Weave, it will enter Standby Mode upon casting the Active Skill. Afterward, Lucia: Crimson Weave will ride Motorbolt upon casting Resolute Blow with the kodachi, sprinting to the target before pulling enemies within range and knocking them airborne. Motorbolt deals 500% Lightning DMG to the enemies within range during so."],
    ["Undying Flow", "When Lucia: Crimson Weave casts [b]Unquenchable Flare[/b] with Motorbolt equipped, Base DMG increases by [b]100%[/b]. Casting [b]Weave: Splashing Thunder[/b] will summon Motorbolt to assist with its basic Active Skill. Cooldown: 8s."],
    ["Thunder Flash", "Increases the carrier's Lightning DMG by 10%."],
    ["Fire Spark", "Each time Motorbolt casts an Active Skill, the carrier's ATK increases by [b]5%[/b] for 8s. Triggering this effect again will renew its duration."],
    ["Viral Sensation", "Increases the carrier's ATK by 100."],
    ["Blast Dash", "Motorbolt's Active Skills deal [b]70%[/b] more damage."]
  ],
  "no21-feral": [
    ["Fangs Crash: Lightning / Ion Realm: Lightning", "Fangs Crash: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Hades Fangs will dash forward and leap up, penetrating and knocking away the enemies on the path while dealing [b]850%[/b] Lightning DMG 3 times.\n\nIon Realm: Lightning: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Hades Fangs will spin in mid-air and slam the enemy, dealing [b]500%[/b] Lightning DMG and applying [b]Rigidity[/b] to the enemy. Generates a purple lightning area on hit that lasts for 2.4s and deals [b]75%[/b] Lightning DMG to the enemies in it once every 0.2s. [b]Rigidity[/b]: Immobilizes the enemy for 2s."],
    ["Kerberos", "When No. 21: Feral casts [b]Dusk Fluorescence[/b] and [b]Sky-ripping Arcflash[/b] with Hades Fangs, the Base DMG will increase by [b]30%[/b]. Casting [b]Dusk Fluorescence[/b] will summon Hades Fangs to assist, dealing [b]2000%[/b] Lightning DMG. Cooldown: 6s."],
    ["Electro Mark", "Increases the carrier's Lightning DMG by 10%."],
    ["Moon Howl", "Each time Hades Fangs casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Triggering this effect again will renew its duration."],
    ["Wild Order", "Increases the carrier's ATK by 100."],
    ["Thunder Claws", "Hades Fangs' Active Skills deal [b]70%[/b] more damage."]
  ],
  "dawn-chorus": [
    ["Night Laser: Physical / Flash Assault: Physical", "Night Laser: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Dawn Chorus will fire a laser at the enemy, dealing [r]1500%[/r] Physical DMG.\n\nFlash Assault: Physical: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Dawn Chorus will charge toward the enemy from a distance in mid-air, dealing [r]1250%[/r] Physical DMG while granting the equipped character Super Armor for [b]3[/b]s and Shield equal to [b]200%[/b] of the CUB's ATK for 10s."],
    ["Twilight Hour", "When Alisa: Echo casts [b]Signature - Celestial Edge[/b] with Dawn Chorus equipped, CRIT DMG will increase by [b]75%[/b]. Casting [b]Imprisoning Co-Strike[/b] and [b]Soulbreaking Co-Strike[/b] will summon Dawn Chorus to launch a joint attack, dealing [b]2500%[/b] Physical DMG."],
    ["Free Soaring", "Increases the carrier's Physical DMG by 10%."],
    ["Fogbow Wings", "Each time Dawn Chorus casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Triggering this effect again will renew its duration."],
    ["Powerful Escort", "Increases the carrier's ATK by 100."],
    ["Blade Wings", "Dawn Chorus' Active Skills deal [b]70%[/b] more damage."]
  ],
  "cetus": [
    ["Terrifying Vortex: Dark / Raging Waves: Dark", "Terrifying Vortex: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Cetus will leap up, dive to the target location, and generate a vortex, dealing [r]1600%[/r] Dark DMG and applying Rigidity. Rigidity: Immobilizes the enemy for 2s.\n\nRaging Waves: Dark: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Cetus will swim toward the enemy, swing its tail, and backflip, generating waves behind the target, dealing [r]1750%[/r] Dark DMG, and pushing the enemy to the character."],
    ["Old Illusions", "When Lamia: Lost Lullaby casts [b]Signature - Sunken Finale[/b] with Cetus equipped, Base DMG will increase by [b]80%[/b]. Casting [b]Blue Orb Skill - Ocean Break[/b] and [b]Basic Attack - Abyssal Currents[/b] will summon Cetus to launch a joint attack, dealing [b]2500%[/b] Dark DMG."],
    ["Submerged Rock", "Increases the carrier's Dark DMG by 10%."],
    ["Dolphin Tactic: Raid", "Each time Cetus casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Triggering this effect again will renew its duration."],
    ["Dolphin Tactic: Escort", "Increases the carrier's ATK by 100."],
    ["Dolphin Tactic: Patrol", "Cetus' Active Skills deal [b]70%[/b] more damage."]
  ],
  "ishmael-parhelion": [
    ["Shooting Comet: Nihil / Eclipse Crash: Nihil", "Shooting Comet: Nihil: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Diamaton will crash into the target, dealing [r]2000%[/r] Nihil DMG once.\n\nEclipse Crash: Nihil: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Diamaton will pull in nearby enemies and smash from above, dealing [r]1800%[/r] Nihil DMG once."],
    ["Rhomb Annihilation", "When Ishmael: Parhelion casts the 4th hit of [b]Phantom Annihilation[/b] with Diamaton equipped, she will summon Diamaton to launch a joint attack, dealing [b]500%[/b] Nihil DMG 6 times. When gaining the [b]Collapse Mark[/b], increases ATK by [b]40%[/b] for 5s. Duration resets every time it is triggered."],
    ["Union of Life", "Increases the carrier's Nihil DMG by 10%."],
    ["Darkfall Decay", "Each time Diamaton casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Duration resets every time it is triggered."],
    ["Quenching Array", "Increases the carrier's ATK by 100."],
    ["Patrol Shuttle", "Diamaton's Active Skills deal [b]70%[/b] more damage."]
  ],
  // CN beta: texts and colors from the community CN Beta Translation doc (see BETA_PREVIEW)
  "chaos": [
    ["Thousandfold Dimension / Radiant Descent", "Thousandfold Dimension: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Tiamat appears near the target and circles around it, summoning powerful winds to gather enemies together and dealing [r]3[/r] instances of [r]600%[/r] Nihil DMG.\n\nRadiant Descent: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Tiamat dives down to the side of the target, spreads her wings, and fires light projectiles, dealing [r]6[/r] instances of [r]310%[/r] Nihil DMG."],
    ["Harmonious Realms", "After Chaos casts [r]Enlighten All Ages[/r] or [r]Blissful Liberation[/r] with Tiamat equipped, Tiamat will fly alongside her to launch a joint attack, dealing [r]1[/r] instance of [r]3000%[/r] Nihil DMG. Meanwhile, Base DMG of [r]I Among All Things[/r] increases by [r]10%[/r]. If [r]Sealed Words[/r] was cast, Base DMG of Follow-up Attacks additionally increases by [r]17%[/r]. If [r]Arrival of Fate[/r] was cast, Base DMG of Follow-up Attacks additionally increases by [r]20%[/r]."],
    ["Law of Void", "Increases the carrier's Nihil DMG by [r]10%[/r]."],
    ["Resonant Echoes", "Each time Tiamat casts an Active Skill, the carrier's Extra DMG Bonus increases by [r]5%[/r] for [r]8s[/r]. Repeated triggers refresh the duration."],
    ["Harbinger of Chaos", "Increases the carrier's ATK by [r]100[/r]."],
    ["Wings of Void", "Tiamat's Active Skills deal [r]70%[/r] more DMG."]
  ],
  "qu-shukra": [
    ["Emerald Wings: Ice / Chilling Plumes: Ice", "Emerald Wings: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Huiyu will quickly dive to the target and hover around them, dealing [r]1500%[/r] Ice DMG and pulling in nearby enemies.\n\nChilling Plumes: Ice: After pinging a total of 6 basic Signal Orbs, the CUB button will become available. After casting, Huiyu will teleport above the target, spreading its wings and summoning ice spikes before the target. Then, Huiyu will flap its wings to launch ice spikes, dealing [r]600%[/r] Ice DMG 3 times."],
    ["Battle Song of Dragon Children", "When Qu: Shukra casts [b]Will Bearer[/b] or [b]Mountain Caller[/b] with Huiyu equipped, her ATK will increase by [b]30%[/b] for 5s. When [b]Enthronement[/b] begins, she will summon Huiyu to launch a joint attack, dealing [b]2500%[/b] Ice DMG."],
    ["Freezing Soul", "Increases the carrier's Ice DMG by 10%."],
    ["Frost Beak", "Each time Huiyu casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Triggering this effect again will renew its duration."],
    ["Neon Plumes", "Increases the carrier's ATK by 100."],
    ["Wing Storm", "Huiyu's Active Skills deal [b]70%[/b] more damage."]
  ],
  "vergil": [
    ["Blistering: Physical / Heavy Rain: Physical", "Blistering: Physical: After pinging a total of 6 basic Signal Orbs, the Netherworld Arm button will become available. If the carrier is not Vergil, after casting, the Netherworld Arm will deal [r]250%[/r] Physical DMG 8 times with Blistering Blades. If the carrier is Vergil, the Netherworld Arm will enhance [b]Devil Hunter Skill - Blistering/Heavy Rain Blades[/b] and [b]Devil Hunter Skill - Storm/Spiral Blades[/b].\n\nHeavy Rain: Physical: After pinging a total of 6 basic Signal Orbs, the Netherworld Arm button will become available. If the carrier is not Vergil, after casting, the Netherworld Arm will deal [r]360%[/r] Physical DMG 5 times and slow the enemy down with Heavy Rain Blades. If the carrier is Vergil, the Netherworld Arm will enhance [b]Devil Hunter Skill - Blistering/Heavy Rain Blades[/b] and [b]Devil Hunter Skill - Storm/Spiral Blades[/b]."],
    ["Dance of Swords", "[b]Judgment Cut End's[/b] Base DMG increases by [b]50%[/b]. Upon entering the battlefield for the first time or casting [b]Judgment Cut End[/b], Mirage Blades can get ready for a joint attack through [b]Sin Devil Trigger[/b]. Upon casting [b]Million Stab/Yamato Combo's[/b] triple slash, Mirage Blades will cast [b]Blistering[/b], dealing [b]375%[/b] Physical DMG 8 times. Upon casting [b]Judgment Cut/Uppercut/Beowulf Combo's[/b] 5th hit, Mirage Blades will cast [b]Heavy Rain[/b], dealing [b]600%[/b] Physical DMG 5 times."],
    ["Soul Slayer", "Increases the carrier's Physical DMG by 10%."],
    ["Demon of Death", "After casting Mirage Blades' Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. Duration resets every time it is triggered. Vergil will also trigger this effect when casting [b]Devil Hunter Skill - Blistering/Heavy Rain Blades[/b] and [b]Devil Hunter Skill - Storm/Spiral Blades[/b]."],
    ["Photophage Storm", "Increases the carrier's ATK by 100."],
    ["Spectral Barrage", "If the carrier is not Vergil, Mirage Blades' Active Skills deal [b]70%[/b] more damage. If the carrier is Vergil, Base DMG of [b]Devil Hunter Skill - Blistering/Heavy Rain Blades[/b] and [b]Devil Hunter Skill - Storm/Spiral Blades[/b] increases by [b]70%[/b]."]
  ],
  "dante": [
    ["Cavaliere - Full Throttle - Fire / Cavaliere - Air Spin - Fire", "Cavaliere - Full Throttle - Fire: After pinging a total of 6 basic Signal Orbs, the Netherworld Arm button will become available. After casting, Cavaliere will charge the enemy, dealing [r]1050%[/r] Fire DMG twice.\n\nCavaliere - Air Spin - Fire: After pinging a total of 6 basic Signal Orbs, the Netherworld Arm button will become available. After casting, Cavaliere will pull in nearby enemies, dealing [r]650%[/r] Fire DMG 3 times."],
    ["Road Rash", "When Dante carries Cavaliere, tap the Netherworld Arm button that is [b]not charged[/b] to release [b]Cavaliere[/b] while summoning [b]Conjured Swords[/b] to attack the enemy. The first tap will cast [b]Cavaliere - Redline[/b], which will be regarded as [b]Stinger[/b] and deal [b]100%[/b] of the skill's Fire DMG. Tapping the button during Cavaliere - Redline will cast [b]Cavaliere - Aerial Slash[/b], which will be regarded as [b]Million Stab[/b] and deal [b]160%[/b] of the skill's Fire DMG. Tapping Basic Attack during [b]Aerial Slash[/b] will cast [b]Cavaliere - Aerial Combo[/b], which will be regarded as [b]DSD Combo[/b] and deal [b]65%[/b] of the skill's Fire DMG. Base DMG of [b]SDT - Sin Inferno[/b] and [b]SDT - Final Judgement[/b] increases by 125%."],
    ["Overtop Gear", "Increases the carrier's Fire DMG by [b]10%[/b]. If the carrier has the Ignition Mark, Ignition DMG increases by [b]10%[/b]."],
    ["Top Gear", "Each time Cavaliere casts an Active Skill, the carrier's Extra DMG Bonus increases by [b]5%[/b] for 8s. The duration resets every time it is triggered."],
    ["Low Gear", "Increases the carrier's ATK by 100."],
    ["Spinning Wheels", "Cavaliere's Active Skills deal [b]70%[/b] more damage."]
  ]
};

// Every CUB on the site, as [name, owner, rank, element, folder of the art, skill icons, file type].
// The art is "CUB - <name>.<type>" in the folder (type "png" when left out), the skill icons "CUB - Skill 1.<type>" to "CUB - Skill 6.<type>".
// Skill icons: true for that order, a list of numbers for another order, false for none. Rank A CUBs have no owner.
// Their skills are in CUB_SKILLS above, by the last part of the folder. Source: https://huaxu.app/na/wiki/cubs
const EXTRA_CUBS = [
  ["Yuan Ye", "", "A", "Fire", "assets/cubs/yuan-ye", true],
  ["Noctua", "", "A", "Dark", "assets/cubs/noctua", true],
  ["Seeshell", "", "A", "Ice", "assets/cubs/seeshell", true],
  ["Lingya", "", "A", "Lightning", "assets/cubs/lingya", true],
  ["Thorny", "", "A", "Physical", "assets/cubs/thorny", true],
  ["Toniris", "Bianca: Veritas", "S", "Lightning", "assets/cubs/toniris", true],
  ["Frost Oath", "Rosetta: Rigor", "S", "Physical", "assets/cubs/frost-oath", true],
  ["Nitor", "Karenina: Ember", "S", "Fire", "assets/cubs/nitor", true],
  ["Boreas", "Chrome: Glory", "S", "Ice", "assets/characters/chrome-glory", true],
  ["Jet Jaeger", "Nanami: Starfarer", "S", "Fire", "assets/cubs/jet-jaeger", true],
  ["Moonhopper", "Karenina: Scire", "S", "Dark", "assets/cubs/moonhopper", true],
  ["Shimmer", "Bianca: Stigmata", "S", "Physical", "assets/cubs/shimmer", true],
  ["Punchy", "Lee: Hyperreal", "S", "Fire", "assets/characters/lee-hyperreal", true],
  ["Rainbow", "Ayla: Kaleido", "S", "Ice", "assets/cubs/rainbow", true],
  ["Motorbolt", "Lucia: Crimson Weave", "S", "Lightning", "assets/cubs/motorbolt", true],
  ["Hades Fangs", "No.21: Feral", "S", "Lightning", "assets/characters/no21-feral", true],
  ["Dawn Chorus", "Alisa: Echo", "S", "Physical", "assets/cubs/dawn-chorus", true],
  ["Cetus", "Lamia: Lost Lullaby", "S", "Dark", "assets/cubs/cetus", true],
  ["Diamaton", "Ishmael: Parhelion", "S", "Nihil", "assets/characters/ishmael-parhelion", true],
  ["Huiyu", "Qu: Shukra", "S", "Ice", "assets/characters/qu-shukra", true],
  ["Mirage Blades", "Vergil", "S", "Physical", "assets/characters/vergil", true],
  ["Cavaliere", "Dante", "S", "Fire", "assets/characters/dante", true],
  ["Tiamat", "Chaos", "S", "Nihil", "assets/characters/chaos", true], // CN beta, from the community CN Beta Translation doc
  ["Shadow Wing", "Watanabe: Epitaph", "S", "Fire", "assets/characters/watanabe-epitaph", true],
  ["Wrathfang", "Vera: Geiravor", "S", "Fire", "assets/characters/vera-geiravor", true],
  ["Ignis", "Kamui: Aeternion", "S", "Fire", "assets/characters/kamui-aeternion", true],
  ["Corvus", "Lucia: Pyroath", "S", "Fire", "assets/characters/lucia-pyroath", true, "webp"],
  ["Grand Duke", "Helentine: Lacrimosa", "S", "Lightning", "assets/characters/helentine-lacrimosa", true, "webp"],
  ["Levvi", "Liv: Limpidity", "S", "Lightning", "assets/characters/liv-limpidity", true],
  ["Bramble Angler", "Nanami: Startrail", "S", "Lightning", "assets/characters/nanami-startrail", true],
  ["Vulpecula", "Leia: Fortunaster", "S", "Ice", "assets/characters/leia-fortunaster", true],
  ["Allos", "Lucia: Inverse Crown", "S", "Ice", "assets/characters/lucia-inverse-crown", true, "webp"],
  ["Beep-Boop", "Teddy: Spectre", "S", "Ice", "assets/characters/teddy-spectre", true],
  ["Snowveil", "Wanshi: Lucid Dreamer", "S", "Ice", "assets/characters/wanshi-lucid-dreamer", true],
  ["Snow Waltz", "Selena: Pianissimo", "S", "Physical", "assets/characters/selena-pianissimo", true],
  ["Scaled Rampart", "Veronica: Aegis", "S", "Physical", "assets/characters/veronica-aegis", [3, 2, 1, 4, 5, 6]],
  ["Patrick", "Karenina: Effulgence", "S", "Physical", "assets/characters/karenina-effulgence", true, "webp"],
  ["Dreamwing", "Hanying: Solacetune", "S", "Physical", "assets/characters/hanying-solacetune", true],
  ["Noctiluca", "Bianca: Crepuscule", "S", "Dark", "assets/characters/bianca-crepuscule", true],
  ["Kelpie", "Adelyde: Anabasis", "S", "Dark", "assets/characters/adelyde-anabasis", true, "webp"],
  ["Buzzling", "Rosetta: Arete", "S", "Dark", "assets/characters/rosetta-arete", true, "webp"],
  ["Billie", "Lilith: Daemonissa", "S", "Dark", "assets/characters/lilith-daemonissa", true],
  ["Zafkiel", "Kurumi Tokisaki", "S", "Dark", "assets/characters/kurumi-tokisaki", true, "webp"],
  ["Guardrake", "Luna: Oblivion", "S", "Nihil", "assets/characters/luna-oblivion", true],
  ["Morigan", "Nirvatia: Dirge", "S", "Nihil", "assets/characters/nirvatia-dirge", true, "webp"]
];

// C.U.B.s with the Active skill icon in every element: "CUB - Active <element>.<ext>" next to "CUB - Skill 1". In the game the Active skill
// takes the element of the character carrying the C.U.B., and so does its name and text (see cubActiveFor in app.js)
const CUB_ELEMENTS = ["Fire", "Ice", "Lightning", "Dark", "Physical", "Nihil"];
const CUB_ACTIVE = ["adelyde-anabasis", "bianca-crepuscule", "cetus", "chrome-glory", "dante", "dawn-chorus", "frost-oath", "hanying-solacetune", "helentine-lacrimosa", "ishmael-parhelion", "jet-jaeger", "kamui-aeternion", "karenina-effulgence", "kurumi-tokisaki", "lee-hyperreal", "leia-fortunaster", "lilith-daemonissa", "lingya", "liv-limpidity", "lucia-inverse-crown", "lucia-pyroath", "luna-oblivion", "moonhopper", "motorbolt", "nanami-startrail", "nirvatia-dirge", "nitor", "no21-feral", "noctua", "qu-shukra", "rainbow", "rosetta-arete", "seeshell", "selena-pianissimo", "shimmer", "teddy-spectre", "thorny", "toniris", "vera-geiravor", "vergil", "veronica-aegis", "wanshi-lucid-dreamer", "watanabe-epitaph", "yuan-ye"];

// The Global patch each early CUB launched in, from the user's notes. It can differ from its owner's frame. A CUB not listed here
// (every S-Rank CUB after Reveries With a Whale) came out with its owner, so the owner's patch is used
const CUB_PATCH = {
  "Yuan Ye": "Echo Aria", "Toniris": "Imprisoned Sight", "Noctua": "Imprisoned Sight", "Frost Oath": "Inscription of Labyrinth",
  "Seeshell": "The Last Spark", "Nitor": "Evernight Beat", "Lingya": "The Surviving Lucem", "Boreas": "Recitativo di Fantasia",
  "Thorny": "Reveries With A Whale"
};

// Weapon resonance effects. Source: https://grayravens.com/wiki/Weapons/Weapon_Resonance
const RESONANCE_EFFECTS = {
  "Absolute Defense": "Becomes Invincible for 2s upon deployment.",
  "Boundary's Annihilation": "On QTE, shields the Construct in control for 10% of the skill user's max HP for 5s.",
  "Dead Line Timing": "Gains 2 extra random Signal Orbs when deployed, and 3 Signal Orbs of the same color every 45s (also gains Signal Orbs on standby).",
  "Domain Deconstruction": "Inflicts Corrosion effect upon dealing damage. Corrosion: reduces the target's All Resistances by 8% for 8s. Triggering this effect again will renew its duration.",
  "Glorious Afterglow": "Final ATK of the weapon increases by 30% for 8s upon a 3-ping. Duration resets upon a repeated trigger.",
  "Glorious Spear": "When using a healing skill or effect, increases Full ATK of the healed target by 10% for 8s, CD for 10s.",
  "Gravity Barrier": "Gains a shield equal to 20% of own max HP upon deployment.",
  "Honed Gel": "Increases the healing amount of the next healing effect by 50%, CD for 8s.",
  "Incandescence": "Weapon's final ATK increases by 15% at the start of battle. No duration limit.",
  "Limit Break": "Full ATK increases by 10%.", // Vanguard only, like Matrix Outburst and Overload Signal (in-game menu of Camu: Crocotta)
  "Matrix Lightning": "Movement Speed greatly increases and all enemies' Extra DMG Reduction decreases by 10% in Matrix.",
  "Matrix Outburst": "Extra DMG Bonus increases by 15% in Matrix.",
  "Nsec Transmission": "Max dodge increases by 400.",
  "Overload Signal": "An Entrance Skill grants 1 additional Signal Orb. Extra DMG Bonus of Signal Orb Skills increases by 10% for 8s.",
  "Peaceful Radiant": "When using a healing skill or effect, increases the healing effect by 30% for 5s, CD for 8s.",
  "Resonant Echo": "The duration of effect inflicted by Tank class skill increases to 8s. Repeated triggering refreshes the duration.",
  "Shock Echo": "When taking damage, releases a shockwave that deals damage equal to 50% of own ATK, pushing enemies away and reducing enemies' Movement Speed by 35% for 5s, CD for 8s.",
  "Shock Saturation": "Gain 2s of Invincible time when attacked, CD for 15s.",
  "Stellar Magnetic Rail": "On QTE, restores dodge gauge by 400 for the Construct in control.",
  "Superconducting Axial Ray": "Increases Full ATK of all characters of the team by 8%. This effect does not stack."
};

// Memory resonance bonuses. Source: https://grayravens.com/wiki/Memories/Memory_Resonance. The orbs add 1 level and have no bonus here
const MEMORY_RESONANCE_EFFECTS = {
  "Ex- Enhanced Power": "ATK +15, DEF +23",
  "Ex- Precision Action": "HP +75, CRIT +15",
  "Ex- Precision Attack": "ATK +15, CRIT +15",
  "Ex- Tactical Adjustment": "HP +75, ATK +15"
};

// Leader skills shown on the LEADER tag. skills-data.js only loads on the Skills pages, so they are copied here;
// tools/check-assets.mjs fails if a copy stops matching it
const LEADER_SKILLS = {
  "Adelyde: Anabasis": ["Leader - Torch Guardian", "Increases all team members' ATK by 10% and Overlinkers' Drk DMG and Ultima Slash DMG by 5%."],
  "Bianca: Crepuscule": ["Leader - Twilight's Decree", "Increases Dark DMG and Raydiance DMG of all members by 10%. Increases ATK of all Attackers in the team by 10%."],
  "Chaos": ["Leader - Harmony of All", "Nihil DMG of all members increases by 10%. ATK of all Originator members in the team increases by 20%."],
  "Hanying: Solacetune": ["Leader - Awakened Strings", "Increases Physical DMG of all members by 10%. Increases DMG of all Tank Omniframes in the team by 5%."],
  "Helentine: Lacrimosa": ["Leader - Fading Fern", "All members' ATK increases by 10%. All Amplifiers' Lightning DMG and Glaciation DMG increase by 5%."],
  "Kamui: Aeternion": ["Leader - Solar Wind", "Increases Fire DMG and Plasma Beam DMG of all members by 10%. Increases DMG of all Breaker Omniframes in the team by 5%."],
  "Karenina: Effulgence": ["Leader - Eye of the Storm", "Increases Physical DMG and Darkflow DMG of all members by 10%. Increases DMG of all Breaker Omniframes in the team by 5%."],
  "Kurumi Tokisaki": ["Leader - Spirit of Time: Zafkiel", "Increases Dark DMG of all members by 10%. Increases ATK of all Attackers in the team by 10%."],
  "Leia: Fortunaster": ["Leader - Supercooled Freezing", "Increases Ice DMG of all members by 10%. Increases DMG of all Breaker Omniframes in the team by 5%."],
  "Lilith: Daemonissa": ["Leader - House of Cards", "All members gain 10% ATK. Amplifiers deal 5% more Dark DMG and Plasma Beam DMG."],
  "Liv: Limpidity": ["Leader - Radiant as I", "Increases Lightning DMG and Darkflow DMG of all members by 10%. Increases ATK of all Attackers in the team by 10%."],
  "Lucia: Inverse Crown": ["Leader - Crowned Grace", "Increases Ice DMG and Ignition DMG of all members by 10%. Increases ATK of all Attackers in the team by 10%."],
  "Lucia: Pyroath": ["Leader - Fire of Oath", "Increases Fire DMG and Plasma Beam DMG of all members by 10%. Increases ATK of all Attacker Omniframes in the team by 10%."],
  "Luna: Oblivion": ["Leader - Blood Moon", "Increases Nihil DMG of all members by 10%. Increases ATK of all Annihilators by 20%."],
  "Nanami: Startrail": ["Leader - Astral Beacon", "Increases Lightning DMG and Ignition DMG of all members by 10%. Increases DMG of all Tank Omniframes in the team by 5%."],
  "Nirvatia: Dirge": ["Leader - Enchanting Strike", "Increases Nihil DMG of all members by 10%. Increases Nihil DMG of all Amplifiers in the team by 5%."],
  "Rosetta: Arete": ["Leader - Amalgamation Burst", "Increases Dark and Ultima Slash damage of all members by 10%. Increases DMG of all Breaker Omniframes in the team by 5%."],
  "Selena: Pianissimo": ["Leader - Freezing Intro", "Increases Physical DMG and Glaciation DMG of all members by 10%. Increases ATK of all Attackers in the team by 10%."],
  "Teddy: Spectre": ["Leader - \"Classified Domain\"", "Increases ATK of all members by 10%. Increases Ice DMG and Raydiance DMG of all Amplifiers in the team by 5%."],
  "Vera: Geiravor": ["Leader - Abyssal Condemnation", "Increases ATK of all members by 10%. Increases Fire DMG and Darkflow DMG of all Amplifiers in the team by 5%."],
  "Veronica: Aegis": ["Leader - Cleansing Eunoe", "Increases ATK of all members by 10%. Increases Physical DMG and Ignition DMG of all Amplifiers in the team by 5%."],
  "Wanshi: Lucid Dreamer": ["Leader - Lucidity of Mind", "Increases Ice DMG of all members by 10%. Increases DMG of all Tank Omniframes in the team by 5%."],
  "Watanabe: Epitaph": ["Leader - Guardian's Aegis", "Increases Fire DMG of all members by 10%. Increases DMG of all Tank Omniframes in the team by 5%."]
};

// From https://huaxu.app/na/wiki/constructs. Name: [release, element, class, rank, effect]. "release" is the wiki's
// priority field: a higher number came out later, and it follows the order of the frames' debuts
const CONSTRUCTS = {
  "Lucia: Lotus": [80, "Fire", "Attacker", "B", ""],
  "Liv: Eclipse": [90, "Physical", "Support", "B", ""],
  "Lee: Palefire": [100, "Fire", "Attacker", "A", ""],
  "Kamui: Bastion": [200, "Physical", "Tank", "A", ""],
  "Nanami: Storm": [300, "Physical", "Tank", "B", ""],
  "Bianca: Zero": [400, "Physical", "Attacker", "A", ""],
  "Karenina: Blast": [500, "Fire", "Attacker", "A", ""],
  "Watanabe: Nightblade": [600, "Physical", "Attacker", "A", ""],
  "Liv: Lux": [700, "Lightning", "Support", "A", ""],
  "Lucia: Dawn": [800, "Lightning", "Attacker", "A", ""],
  "Lee: Entropy": [900, "Physical", "Attacker", "S", ""],
  "Liv: Luminance": [1000, "Physical", "Support", "S", ""],
  "Kamui: Tenebrion": [1100, "Dark", "Tank", "S", ""],
  "Karenina: Ember": [1200, "Fire", "Attacker", "S", ""],
  "Nanami: Pulse": [1300, "Fire", "Tank", "S", ""],
  "Lucia: Crimson Abyss": [1400, "Physical", "Attacker", "S", ""],
  "Ayla: Brilliance": [1450, "Physical", "Tank", "A", ""], // Fallen Star: after the base game frames and Frozen Darkness
  "Watanabe: Astral": [1500, "Dark", "Attacker", "A", ""],
  "Bianca: Veritas": [1600, "Lightning", "Attacker", "S", ""],
  "Sophia: Silverfang": [1700, "Fire", "Support", "A", ""],
  "Chrome: Arclight": [1800, "Lightning", "Tank", "A", ""],
  "Lucia: Plume": [1900, "Ice", "Attacker", "S", ""],
  "Vera: Rozen": [2000, "Dark", "Support", "A", ""],
  "Camu: Crocotta": [2010, "Dark", "Vanguard", "S", ""],
  "Rosetta: Rigor": [2020, "Physical", "Tank", "S", ""],
  "Qu: Pavo": [2030, "Physical", "Vanguard", "S", ""],
  "Changyu: Qilin": [2040, "Ice", "Tank", "A", ""],
  "Luna: Laurel": [2050, "Dark", "Attacker", "S", ""],
  "2B": [2060, "Physical", "Attacker", "S", ""],
  "9S": [2070, "Physical", "Support", "S", ""],
  "A2": [2080, "Physical", "Tank", "S", ""],
  "Wanshi: Hypnos": [2090, "Ice", "Support", "A", ""],
  "Selena: Tempest": [2100, "Lightning", "Vanguard", "S", ""],
  "Chrome: Glory": [2110, "Ice", "Tank", "S", ""],
  "No.21: XXI": [2120, "Dark", "Tank", "A", ""],
  "Vera: Garnet": [2130, "Lightning", "Tank", "S", ""],
  "Roland: Flambeau": [2140, "Fire", "Vanguard", "S", ""],
  "Liv: Empyrea": [2150, "Fire", "Amplifier", "S", ""],
  "Selena: Capriccio": [2160, "Dark", "Amplifier", "S", ""],
  "Pulao: Dragontoll": [2170, "Physical", "Vanguard", "S", ""],
  "Nanami: Starfarer": [2180, "Fire", "Tank", "S", ""],
  "Haicma: Starveil": [2190, "Ice", "Vanguard", "S", ""],
  "Karenina: Scire": [2200, "Dark", "Tank", "S", "Plasma Beam"],
  "Noan: Arca": [2210, "Lightning", "Vanguard", "S", ""],
  "Bianca: Stigmata": [2220, "Physical", "Attacker", "S", "Ultima Slash"],
  "Bambinata: Vitrum": [2230, "Ice", "Attacker", "A", ""],
  "Lee: Hyperreal": [2240, "Fire", "Attacker", "S", ""],
  "Ayla: Kaleido": [2250, "Ice", "Amplifier", "S", ""],
  "Lucia: Crimson Weave": [2260, "Lightning", "Attacker", "S", "Darkflow"],
  "Hanying: Zitherwoe": [2270, "Physical", "Support", "A", ""],
  "No.21: Feral": [2280, "Lightning", "Amplifier", "S", ""],
  "Noctis: Indomitus": [2290, "Lightning", "Attacker", "A", ""],
  "Alisa: Echo": [2300, "Physical", "Amplifier", "S", "Glaciation"],
  "Lamia: Lost Lullaby": [2310, "Dark", "Attacker", "S", ""],
  "BLACK★ROCK SHOOTER": [2320, "Fire", "Attacker", "A", ""],
  "Watanabe: Epitaph": [2330, "Fire", "Tank", "S", "Darkflow"],
  "Qu: Shukra": [2340, "Ice", "Attacker", "S", ""],
  "Teddy: Decryptor": [2350, "Dark", "Support", "A", "Disruption"],
  "Luna: Oblivion": [2360, "Nihil", "Annihilator", "S", "Disruption"],
  "Bridget: Ardeo": [2370, "Fire", "Tank", "A", "Ignition"],
  "Hanying: Solacetune": [2380, "Physical", "Tank", "S", "Ultima Slash"],
  "Wanshi: Lucid Dreamer": [2390, "Ice", "Tank", "S", "Glaciation"],
  "Lucia: Pyroath": [2400, "Fire", "Attacker", "S", "Plasma Beam"],
  "Yata: Fulgor": [2410, "Lightning", "Attacker", "A", "Glaciation"],
  "Nanami: Startrail": [2420, "Lightning", "Tank", "S", "Ignition"],
  "Ishmael: Parhelion": [2430, "Nihil", "Observer", "S", "Disruption"],
  "Lilith: Daemonissa": [2440, "Dark", "Amplifier", "S", "Plasma Beam"],
  "Selena: Pianissimo": [2450, "Physical", "Attacker", "S", "Glaciation"],
  "Jetavie: Daybreak": [2460, "Dark", "Attacker", "A", "Ignition"],
  "Vera: Geiravor": [2470, "Fire", "Amplifier", "S", "Darkflow"],
  "Vergil": [2480, "Physical", "Attacker", "S", "Ultima Slash"],
  "Dante": [2490, "Fire", "Attacker", "S", "Ignition"],
  "Bianca: Crepuscule": [2500, "Dark", "Attacker", "S", "Raydiance"],
  "Discord: Secator": [2510, "Physical", "Attacker", "A", "Ultima Slash"],
  "Veronica: Aegis": [2520, "Physical", "Amplifier", "S", "Ignition"],
  "Liv: Limpidity": [2530, "Lightning", "Attacker", "S", "Darkflow"],
  "Teddy: Spectre": [2540, "Ice", "Amplifier", "S", "Raydiance"],
  "Rosetta: Arete": [2550, "Dark", "Breaker", "S", "Ultima Slash"],
  "Nirvatia: Dirge": [2560, "Nihil", "Amplifier", "S", "Disruption"],
  "Kamui: Aeternion": [2570, "Fire", "Breaker", "S", "Plasma Beam"],
  "Lucia: Inverse Crown": [2580, "Ice", "Attacker", "S", "Ignition"],
  "Helentine: Lacrimosa": [2590, "Lightning", "Amplifier", "S", "Glaciation"],
  "Karenina: Effulgence": [2600, "Physical", "Breaker", "S", "Darkflow"],
  "Kurumi Tokisaki": [2610, "Dark", "Attacker", "S", ""],
  "Adelyde: Anabasis": [2620, "Dark", "Overlinker", "S", "Ultima Slash"],
  "Leia: Fortunaster": [2630, "Ice", "Breaker", "S", "Glaciation"],
  "Chaos": [2640, "Nihil", "Originator", "S", "Disruption"] // Let There Be Tomorrow: CN beta data, see BETA_PREVIEW
};

// Frames that deal two kinds of damage, with the share of each, as the game shows them
// (api.huaxu.app/servers/na/characters, field "elements"; read 2026-12-08). The others deal only their own element
const ELEMENT_SPLIT = {
  "Lucia: Lotus": [["Physical", 80], ["Fire", 20]],
  "Lee: Palefire": [["Physical", 60], ["Fire", 40]],
  "Karenina: Blast": [["Physical", 80], ["Fire", 20]],
  "Liv: Lux": [["Physical", 20], ["Lightning", 80]],
  "Lucia: Dawn": [["Physical", 40], ["Lightning", 60]],
  "Kamui: Tenebrion": [["Physical", 50], ["Dark", 50]],
  "Karenina: Ember": [["Physical", 30], ["Fire", 70]],
  "Nanami: Pulse": [["Physical", 50], ["Fire", 50]],
  "Watanabe: Astral": [["Physical", 50], ["Dark", 50]],
  "Bianca: Veritas": [["Physical", 20], ["Lightning", 80]],
  "Sophia: Silverfang": [["Physical", 20], ["Fire", 80]],
  "Chrome: Arclight": [["Physical", 30], ["Lightning", 70]],
  "Lucia: Plume": [["Physical", 20], ["Ice", 80]],
  "Vera: Rozen": [["Physical", 20], ["Dark", 80]],
  "Camu: Crocotta": [["Physical", 20], ["Dark", 80]],
  "Changyu: Qilin": [["Physical", 20], ["Ice", 80]],
  "Luna: Laurel": [["Physical", 10], ["Dark", 90]],
  "Wanshi: Hypnos": [["Physical", 20], ["Ice", 80]],
  "Selena: Tempest": [["Physical", 10], ["Lightning", 90]],
  "Chrome: Glory": [["Physical", 20], ["Ice", 80]],
  "No.21: XXI": [["Physical", 20], ["Dark", 80]],
  "Vera: Garnet": [["Physical", 15], ["Lightning", 85]],
  "Roland: Flambeau": [["Physical", 20], ["Fire", 80]],
  "Liv: Empyrea": [["Physical", 10], ["Fire", 90]],
  "Selena: Capriccio": [["Physical", 10], ["Dark", 90]],
  "Haicma: Starveil": [["Physical", 10], ["Ice", 90]],
  "Noan: Arca": [["Physical", 10], ["Lightning", 90]],
  "Bambinata: Vitrum": [["Physical", 20], ["Ice", 80]],
  "Watanabe: Epitaph": [["Fire", 90], ["Physical", 10]],
  "Teddy: Decryptor": [["Dark", 90], ["Nihil", 10]]
};

// Phylotree frames: their construct page shows the Phylotree emblem faded in the background, as the game's character screen does.
// Emblem: assets/factions/Phylotree.svg, a vector redraw of the Phylotree icon (an SVG is served as is, not through web())
const PHYLOTREE = ["Liv: Limpidity", "Lucia: Inverse Crown", "Chaos"];

// Skills from a CN test server, before Global has them. The construct page shows a warning above them: on every tab ("all")
// or only on the listed skill tabs. cn: the Chinese name beside each unofficial English name.
// version: the beta version the texts follow. changes: what that version changed, by skill name, shown under the skill
const BETA_PREVIEW = {
  "Chaos": {
    groups: "all",
    version: "V3.0",
    // Icons of each form's move, as the CN Beta Translation doc shows them, by skill and then by the move's heading in the
    // text (skillBody in app.js draws them before the heading). A name that is no heading goes before its first mention instead
    // Skills whose card shows several icons in place of the usual one (skillCard in app.js)
    headIcons: { "Judgment Fall": ["assets/characters/chaos/skills/Red Orb.png", "assets/characters/chaos/skills/forms/Judgment Fall 2.png"] },
    textIcons: {
      "Resonant Revelation": { "Recitation": ["assets/characters/chaos/skills/forms/Recitation 1.png", "assets/characters/chaos/skills/forms/Recitation 2.png"] },
      "Divine Rite": { "Bestowed Blessing": ["assets/characters/chaos/skills/forms/Bestowed Blessing.png"] },
      "Origin of All Things": {
        "Omen Orb": ["assets/characters/chaos/skills/forms/Omen Orb.png"],
        "Divine Execution": ["assets/characters/chaos/skills/forms/Divine Execution.png"]
      },
      "All Things Return to Void": {
        "Arrival of Fate": ["assets/characters/chaos/skills/forms/Arrival of Fate.png"],
        "I Among All Things": ["assets/characters/chaos/skills/forms/I Among All Things.png"]
      }
    },
    // What each beta version changed, newest version first, by skill (betaInline and betaChanges in app.js):
    // [note, marks, kind]. Kind: "new", "changed", "removed" or "fixed". Marks: the exact part of the skill text that changed or
    // was added (a string or a list of them, written as in skills-data.js), highlighted in the text; each must appear once in the
    // skill, or it is skipped. "context {part} context" highlights only the part in braces. A change the text no longer shows (removed, or changed again later) has no marks
    changes: {
      "V3.0": {
        "Origin of All Things": [
          ["Absolute Annihilation: Execution DMG 680% → 760% every 0.5 seconds.", "[r]760%[/r]", "changed"]
        ],
        "All Things Return to Void": [
          ["All Wishes Return to Void: DMG 3000% → 3400%.", "[r]3400%[/r]", "changed"],
          ["Arrival of Fate: DMG 3600% → 4000%.", "[r]4000%[/r]", "changed"],
          ["I Among All Things: the Arrival of Fate follow-ups deal 920% → 1020% each, up to 11040% → 12240% in total.", ["[r]1020%[/r]", "[r]12240%[/r]"], "changed"]
        ],
        "Originator": [
          ["Nihil's Blessing: DMG dealt reduction of Fading Wish 40% → 50%, and of Dimming Mercy 60% → 70%.", ["[r]Fading Wish[/r] State, reducing their DMG dealt by {[r]50%[/r]}", "[r]Dimming Mercy[/r] State, reducing their DMG dealt by {[r]70%[/r]}"], "changed"]
        ],
        "Chaos of All Dreams": [
          ["Lv. 2: Base DMG of Butterfly Effect and Absolute Annihilation +115% → +150%.", ["[r]Butterfly Effect[/r] increases by {[r]150%[/r]}", "[r]Absolute Annihilation[/r] increases by {[r]150%[/r]}"], "changed"]
        ]
      },
      "V2.0": {
        "Origin of All Things": [
          ["Butterfly Effect: DMG 3920% → 4400%.", "[r]4400%[/r]", "changed"],
          ["Butterfly Effect: DMG passed from the projection to the original target 20% → 24%.", "[r]24%[/r]", "changed"],
          ["Absolute Annihilation: DMG 3720% → 4200%.", "[r]4200%[/r]", "changed"],
          ["Absolute Annihilation: Execution DMG 360% → 680% every 0.5 seconds. Changed again in V3.0.", null, "changed"],
          ["Divine Execution: total DMG 5900% → 6200%.", "[r]6200%[/r]", "changed"],
          ["Enlighten All Ages: DMG 5070% → 5330%.", "[r]5330%[/r]", "changed"],
          ["Unstable Beacon (new effect): while a projection extracted by Butterfly Effect exists, Base DMG Efficiency against the Equilibrium Field increases by another 30%.", "When a projection extracted by [r]Butterfly Effect[/r] exists, Base DMG Efficiency against Equilibrium Field additionally increases by [r]30%[/r].", "new"]
        ],
        "All Things Return to Void": [
          ["All Wishes Return to Void: DMG 2600% → 3000%. Changed again in V3.0.", null, "changed"],
          ["Arrival of Fate: DMG 3000% → 3600%. Changed again in V3.0.", null, "changed"],
          ["Arrival of Fate (new effect): holding the Omen Orb plays the Glorious Arrival animation without triggering Time Lag Calculation.", "Holding the [r]Omen Orb[/r] plays the [r]Glorious Arrival[/r] animation without triggering [r]Time Lag Calculation[/r].", "new"],
          ["I Among All Things: DMG 1950% → 2250%.", "[r]2250%[/r]", "changed"],
          ["I Among All Things: the Arrival of Fate follow-ups deal 720% → 920% each. Changed again in V3.0.", null, "changed"],
          ["I Among All Things (new text): the total DMG of the follow-ups, up to 1200% after Sealed Words and 11040% after Arrival of Fate (12240% since V3.0).", "dealing up to [r]1200%[/r] Nihil DMG in total", "new"]
        ],
        "Chaos of All Dreams": [
          ["Lv. 2 (new effect): each of the first cast of Eternal Void and Enlighten All Ages in each entry resets the Matrix cooldown and immediately triggers it.", "Each of the first cast of [r]Eternal Void[/r] and [r]Enlighten All Ages[/r] in each entry resets the Matrix cooldown and immediately triggers it.", "new"]
        ],
        "Primordial Creation": [
          ["Lv. 1: the decrease of the Fading Wish and Dimming Mercy DMG reduction 20% → 10%.", "[r]Nihil’s Blessing[/r] by {[r]10%[/r]}", "changed"],
          ["Lv. 2: Execution DMG 720% → 880%.", "[r]880%[/r]", "changed"],
          ["Lv. 2 (new effect): the extra Base DMG Efficiency against the Equilibrium Field while a Butterfly Effect projection exists 30% → 50%.", "When a projection extracted by [r]Butterfly Effect[/r] exists, Base DMG Efficiency against Equilibrium Field additionally increases by [r]30%[/r] → [r]50%[/r].", "new"]
        ]
      },
      "V1.1": {
        "The I Once was in Sea": [
          ["Fixed a description error in the SSS3 Rank Passive.", null, "fixed"]
        ]
      }
    },
    // The video shows its Class at Lv.19: only the Extra DMG bonus scales (20.59%); these stay as they are
    fixed: { Class: ["200", "50", "70"] },
    source: [["CN Beta Translation (community doc)", "https://docs.google.com/document/d/1l1KkKgN0LrVBU5uCPYtHtom4N0QBc6n7i7wBlRZoSDo/edit?tab=t.an6j4hd3uftp#heading=h.l6kcznu1n792"], ["CN test-server showcase by -阿呆蛙之神-", "https://b23.tv/yhSSgof"], ["Official info: @PGR_GLOBAL", "https://x.com/PGR_GLOBAL"]],
    note: "Names and skill values (Lv.18) follow the community CN Beta Translation doc. The changes of each beta version are listed under the skills they touch.",
    cn: {
      "Judgment Fall": "命数裁落", "Resonant Revelation": "齐响默示", "Woven Judgment": "织罗裁相", "Divine Rite": "圣秘行仪",
      "Origin of All Things": "万数真源", "All Things Return to Void": "万象终归空无", "Fate Severance": "定命圣别",
      "Leader - Harmony of All": "诸声同律", "Originator": "源质", "Ultima Awaken": "终阶解放",
      "Chaos of All Dreams": "混沌万梦", "Primordial Creation": "太初有为", "The I Once was in Sea": "海中故我"
    },
    // The kit seen on the test server: each item has its own page (WEAPONS, MEMORY_TABS, EXTRA_CUBS), with the warning above it.
    // A kind can list several items: [[name, Chinese name, note], ...]
    items: {
      weapon: [["Judgment of Atropos", "阿特洛波斯之裁"], ["Scarlet Star", "绯迹星梭"], ["Celestial Ivory", ""]],
      memory: ["Chaos", "卡俄斯"],
      cub: ["Tiamat", "提安马特", "Tags: Pull, Damage. Recommended element: Nihil. Transformable."]
    }
  },
  "Ishmael: Parhelion": {
    groups: ["Leap"],
    source: [["CN Beta Translation (community doc)", "https://docs.google.com/document/d/1l1KkKgN0LrVBU5uCPYtHtom4N0QBc6n7i7wBlRZoSDo/edit?tab=t.an6j4hd3uftp#heading=h.l6kcznu1n792"], ["CN beta screenshots"]],
    note: "Leap Skills shown at total level 18. Names and texts follow the community CN Beta Translation doc.",
    version: "V3.0",
    // Same format as Chaos's changes
    changes: {
      "V3.0": {
        "Voyage Across the Void": [
          ["Level 18: Base DMG bonus of the next Silent Punishment after consuming Red Signal Orbs during Dimensional Collapse 40% → 50%.", "[r]Silent Punishment[/r] increases by {[r]50%[/r]}", "changed"]
        ],
        "Death of Dark Star": [
          ["Level 9: the additional Nihil DMG attack triggered after consuming all Collapse Marks can now benefit from multiple DMG bonus effects (the same ones that apply to Dimensional Collapse).", null, "changed"]
        ]
      },
      "V2.0": {
        "Stellar Reversal": [
          ["Level 1: Time Lag Calculation triggers on a Dimensional Collapse that consumed 360 Collapse Points, once per entry (before: during the first two Dimensional Collapse casts of each entry that consumed 360 Collapse Points).", "If [r]360[/r] [r]Collapse Points[/r] were consumed when casting [r]Dimensional Collapse[/r], [r]Time Lag Calculation[/r] is triggered during that cast. This effect can only trigger once per entry.", "changed"]
        ],
        "Voyage Across the Void": [
          ["Level 18 (new effect): if both teammates have Nihil as their original element, DMG of all of Ishmael's skills increases by 50% (moved from Death of Dark Star).", "If both teammates have Nihil as their original element, increases the DMG of all Ishmael's skills by [r]50%[/r].", "new"]
        ],
        "Death of Dark Star": [
          ["Galactic Blessing extending Hyperspace Realm by 3 seconds now needs both teammates to have Nihil as their original element.", "{If both teammates have Nihil as their original element,} ", "new"],
          ["Level 18: Extra DMG of Prime Entity and Silent Punishment 50% → 35%.", "[r]35%[/r]", "changed"],
          ["Removed from Level 18: the 50% DMG bonus to all of Ishmael's skills, now in Voyage Across the Void.", null, "removed"]
        ]
      },
      "V1.1": {
        "Stellar Reversal": [
          ["Level 1: Time Lag Calculation triggers only during the first two Dimensional Collapse casts of each entry that consumed 360 Collapse Points (before: during every Dimensional Collapse). Changed again in V2.0.", null, "changed"]
        ]
      }
    },
    cn: { "Stellar Reversal": "星影洄光", "Voyage Across the Void": "虚界巡行", "Death of Dark Star": "死星黯灭" }
  }
};

// Memory ids from https://huaxu.app/na/wiki/memories: a higher id came out later
// Patch of the frames the Meta Timeline does not list. Their CUBs and weapons follow. Written by hand
const FRAME_PATCH = {
  "No.21: Feral": "Chaos Unsnarled", "Dante": "Lamento di Phantasma", "Vergil": "Lamento di Phantasma",
  "Camu: Crocotta": "Grand Blue", // collab frame that launched with Thanatos in Grand Blue
  "Kurumi Tokisaki": "Anchored in Faith", // the same patch as Adelyde: Anabasis
  // Frames before Firn Night's successors that the Meta Timeline skips. Dates: https://punishing-gray-raven.fandom.com/wiki/Characters
  "Qu: Pavo": "Lost Chapter", "Selena: Tempest": "Echo Aria", "Roland: Flambeau": "Evernight Beat",
  "Pulao: Dragontoll": "Reveries With A Whale", "Haicma: Starveil": "The Ark Beyond", "Noan: Arca": "Cinder Burns"
};
// Patch of the memories with no signature frame, from the "New memory set" lines on the patch pages of the Fandom wiki
const MEMORY_PATCH = {
  ...Object.fromEntries(["Gloria", "Condelina", "Shakespeare", "Heisen", "Darwin", "Hanna", "Cottie", "Da Vinci", "Catherine", "Einsteina",
    "Philip II", "Guinevere", "Frederick", "Bathlon", "Patton", "Chen Jiyuan", "Koya", "Carrielynn", "Aife", "Mozart", "Ike",
    // Kuriko Eternal was a pre-registration reward
    "Kuriko - Eternal"].map(name => [name, "Base Game"])),
  // From the patch notes on each grayravens.com patch page (and its "Events" page): the Global patch that brought the set.
  // Vera's is not in them: it comes from the Global "Across the Ruined Sea" event list
  "Boudica": "Grand Blue",
  "Lucia - Summer Daze": "Nona Ouroboros", "Liv - Reindeer": "Kowloong Metropolis", "New Year Fireworks": "Grand Blue",
  "Lantern Festival - Reunion": "Grand Blue", "Liv - Ceremony": "Grand Blue", "Lee - Celebration under the Moon": "Untold Naraka",
  "Liv - United": "The Surviving Lucem", "Chrome - Banquet": "A New Divide", "Vera - Scarlet Summers": "Across the Ruined Sea",
  "Luna - Fullmoon Laurel": "Wintry Shackles", "Bianca - Tipsy Night": "Everglowing Justice", "Cerberus - Rave Party": "Lamento di Phantasma",
  "Liliana": "Polaris Bond", "Wilde": "Shaper's Ripples", "Klenova": "Dream Till the Timeless End",
  "Poincare": "Where Nightmares Dwell", "Bunsen": "Withering Crown", "Clusius": "Homecoming Voyage"
};
const MEMORY_RELEASE = {
  "Gloria": 1505, "Condelina": 1601, "Shakespeare": 1602, "Heisen": 1603, "Darwin": 1604, "Hanna": 1605,
  "Cottie": 1606, "Da Vinci": 1607, "Catherine": 1608, "Einsteina": 1609, "Philip II": 1610, "Guinevere": 1611,
  "Frederick": 1612, "Bathlon": 1613, "Patton": 1614, "Chen Jiyuan": 1615, "Koya": 1616, "Leeuwenhoek": 1617,
  "Wu'an": 1618, "Flamel": 1619, "Lucrezia": 1620, "Tifa": 1622, "Jack": 1623, "Elizabeth": 1624,
  "Seraphine": 1625, "Marco": 1626, "Unimate": 1627, "Isabel": 1628, "Boone": 1629, "Shelley": 1630,
  "Charlotte": 1631, "Turing": 1632, "Aline": 1633, "Diesel": 1634, "Fran": 1635, "Signa": 1636,
  "Derketo": 1637, "Alphonse": 1638, "Liliana": 1639, "Ji Bo'an": 1640, "Cleopatra": 1641, "Chang Wuzi": 1642,
  "Liston": 1643, "Heraclitus": 1644, "Wilde": 1645, "Herschell": 1646, "Sothoth": 1647, "Barcelo": 1648,
  "Burana": 1649, "Klenova": 1650, "Hervor": 1651, "Jeanne": 1652, "Keats": 1653, "Natasha": 1654,
  "Poincare": 1655, "Joanna": 1656, "Nimue": 1657, "Bunsen": 1658, "Bulgakov": 1659, "Feynman": 1660,
  "Pavlichenko": 1661, "Clusius": 1662, "Cogito": 1663, "Santiago": 1664, "Pesanteur": 1665, "Mousme": 1666, "Chaos": 1667, // Chaos: CN beta. Not the game's id: only a sort position that keeps it newest until the real one is known
  "Carrielynn": 1506, "Aife": 1507, "Mozart": 1508, "Ike": 1509, "Voltaire": 1510, "Samantha": 1511, "Richelieu": 1512, "Lucia - Summer Daze": 1513, "Lee - Celebration under the Moon": 1514, "Liv - United": 1515, "Chrome - Banquet": 1516, "Luna - Fullmoon Laurel": 1517, "Bianca - Tipsy Night": 1518, "Cerberus - Rave Party": 1519, "Liv - Reindeer": 1520, "Vera - Scarlet Summers": 1521, "New Year Fireworks": 1512.1, "Lantern Festival - Reunion": 1512.2, "Kuriko - Eternal": 1512.3, "Boudica": 1512.4, "Liv - Ceremony": 1512.5
};

// The signature memory of each frame, from the user's notes (patches memories.txt) and the wiki. Only frames named in CONSTRUCTS are listed;
// frames without a known memory are left out on purpose
const SIGNATURE_MEMORY = {
  "Vera: Garnet": "Tifa", "Liv: Empyrea": "Elizabeth", "Selena: Capriccio": "Seraphine", "Nanami: Starfarer": "Unimate",
  "Karenina: Scire": "Boone", "Noan: Arca": "Shelley", "No.21: Feral": "Fran", "Alisa: Echo": "Signa",
  "Lamia: Lost Lullaby": "Derketo", "Watanabe: Epitaph": "Alphonse", "Qu: Shukra": "Ji Bo'an", "Luna: Oblivion": "Cleopatra",
  "Wanshi: Lucid Dreamer": "Liston", "Hanying: Solacetune": "Chang Wuzi", "Lucia: Pyroath": "Heraclitus",
  "Nanami: Startrail": "Herschell", "Lilith: Daemonissa": "Barcelo", "Ishmael: Parhelion": "Sothoth", "Vera: Geiravor": "Hervor",
  "Bianca: Crepuscule": "Jeanne", "Veronica: Aegis": "Keats", "Liv: Limpidity": "Natasha", "Teddy: Spectre": "Joanna",
  "Rosetta: Arete": "Nimue", "Nirvatia: Dirge": "Bulgakov", "Kamui: Aeternion": "Feynman", "Lucia: Inverse Crown": "Pavlichenko",
  "Helentine: Lacrimosa": "Cogito", "Karenina: Effulgence": "Santiago", "Adelyde: Anabasis": "Pesanteur",
  "Lee: Hyperreal": "Turing", "Selena: Pianissimo": "Burana", "Leia: Fortunaster": "Mousme", "Chaos": "Chaos",
  // Signature memories began in Firn Night, with Rosetta: Rigor. The ones below say "designed specifically for use by" on their grayravens.com page
  "Rosetta: Rigor": "Leeuwenhoek", "Luna: Laurel": "Flamel", "Qu: Pavo": "Wu'an", "Selena: Tempest": "Lucrezia", "Roland: Flambeau": "Jack",
  "Pulao: Dragontoll": "Marco", "Haicma: Starveil": "Isabel", "Bianca: Stigmata": "Charlotte", "Ayla: Kaleido": "Aline",
  "Lucia: Crimson Weave": "Diesel"
};

// Basic combo of each frame, from the game's in-battle tip cards (huaxu: glb/image/uifighttips; docs/combos-pgr.md).
// A row is a list of steps and connectors. Step: "Icon*count|caption". Icon: a skill type of the frame (its icon in skills/),
// a shared icon of COMBO_ICONS, or "~file" for assets/characters/<frame>/combo/file.png. Connector: → + = or / ← ⇒ ×N,
// with an optional label after a space ("→ Gain Shotshell"). "::text" is a note under the row. Captions are the cards' own text
const COMBO_ICONS = {
  "Ping": "assets/icons/combo/ping.png", "Ping Red": "assets/icons/combo/ping-red.png", "Ping Yellow": "assets/icons/combo/ping-yellow.png",
  "Dodge": "assets/icons/rotation/dodge.png", "Joystick": "assets/icons/combo/joystick.png",
  "Ring Arrows": "assets/icons/combo/ring-arrows.png", "Lightning Mark": "assets/icons/combo/lightning-mark.png"
};
const COMBOS = {
  "2B": [["Yellow Orb*3|3-Ping Yellow Orbs", "+", "Ping*3|3-Ping Yellow Orbs"]],
  "9S": [["Ping*3|Any 3-Ping", "=", "Core|Overclock Indicator"]],
  "A2": [["Ping*3|Any 3-Ping", "=", "Core"]],
  "Adelyde: Anabasis": [["Ping", "→", "Red Orb", "→", "Ping", "→", "~fightskilliconr3adelaide12", "→", "Signature"]],
  "Alisa: Echo": [["Basic Attack|Press and hold", "→ Hold the joystick", "~card-r3yalisha|Ping Cipher Orbs", "→", "Ping|Ping Orbs to accumulate Splendor Points", "→ Ping Orbs of the same color at max Splendor Points", "Core|Judgment Co-Strike"]],
  "Ayla: Brilliance": [["Ping*3|Start with any 3-Ping", "+", "Blue Orb|Then Blue Orb"]],
  "Ayla: Kaleido": [["Ping|3-Ping", "+", "Basic Attack|Press and hold Basic Attack", "→ Restore Signature Energy", "Signature|1-Phase Signature", "→ 3-Ping Restores Energy", "~fightskilliconr3aila51b|2-Phase Signature"]],
  "Bambinata: Vitrum": [["Ping|Ping Orbs", "→ Accumulate Jete Points", "Basic Attack|Press and Hold", "→ Enter", "Core|Take hit or release Basic Attack", "→ Dodge", "Ping|Ping Orbs"]],
  "Bianca: Crepuscule": [["Ping", "→", "~card-r5bianka", "→", "Signature", "→", "~fightskilliconr5bianka52"]],
  "Bianca: Stigmata": [["Dodge|Press and hold", "→ To activate Luminous Realm", "Ping|Ping Orbs", "→ 60 Energy", "Signature|Phase I Signature", "→ Resolution active", "~fighticonr4biankab|Continue to press and hold"]],
  "Bianca: Veritas": [["Red Orb*3|Red 3-Ping", "+", "Blue Orb|Blue Orb"]],
  "Bianca: Zero": [["Yellow Orb", "=", "Ring Arrows"], ["Ping*3", "→", "Signature", "::Any 3-Ping to increase Signature Move Damage"], ["Blue Orb*3", "→", "Basic Attack"]],
  "BLACK★ROCK SHOOTER": [["Signature|Tap Signature", "→ Enters Azure Awakening", "Ping|Flare Strike/Starry Bayonet", "→ Gains Blue Orbs", "~fightskilliconr2blackrock53|Tap/Tap & Hold Signature"]],
  "Bridget: Ardeo": [["Core|Block Attack", "→ Recover Fortification Points", "Red Orb|Block Counter", "→ Charge Up", "Signature|Signature"]],
  "Camu: Crocotta": [["Ping*3|Any 3-Ping"]],
  "Changyu: Qilin": [["Ping*3|Any 3-Ping", "+", "~fightskilliconr2changyu41|Follow-Up Orb"]],
  // CN beta card, captions translated from Chinese: 消球, 积蓄核心值, 长按普攻, 大招, 大招追伤 (持续按住或者短按)
  "Chaos": [["Ping|Ping Orbs", "→ Accumulate Core Points", "Core|Press and hold Basic Attack", "→", "Blue Orb|Signature", "→", "Basic Attack|Signature", "→ Signature follow-up: hold or tap", "Signature|Signature"]],
  "Chrome: Arclight": [["Ping*3|Any 3-Ping", "+", "Blue Orb|Blue Orb"]],
  "Chrome: Glory": [["Ping*3|Any 3-Ping +50% Shield", "or", "Core|Core Passive", "+", "Basic Attack|Basic Attack"]],
  "Dante": [["Ping", "→ Press and hold Basic Attack", "~fightskilliconr3dante51a", "→", "Ping|Press and hold"]],
  "Discord: Secator": [["Dodge", "→", "Signature", "→", "Red Orb", "→", "~fightskilliconr2xiezou52"]],
  "Haicma: Starveil": [["Dodge|Press and hold", "→ Energy bar full charge", "Core|Trigger", "→", "Signature|1st Hit", "→ Signature bar full charge", "Signature|2nd Hit"]],
  "Hanying: Solacetune": [["Ping|Ping Orbs", "→ Gain Core Stats", "~fightskilliconr3hanying42|Lunartone Field", "→", "Signature|Continuously Tap Signature", "→", "~fightskilliconr3hanying52|Press and Hold Signature"]],
  "Hanying: Zitherwoe": [["Ping|3-Ping", "→ Accumulate Spring of Emerald Flow", "Dodge|Tap Dodge", "→ Trigger", "Core|Silk Dance", "→ Gain", "~card-r2hanying|Enhanced Skills"]],
  "Helentine: Lacrimosa": [["Dodge", "→", "~fightskilliconr3helentine41", "→", "~fightskilliconr3helentine42", "→", "Signature", "→", "~fightskilliconr3helentine52"]],
  "Ishmael: Parhelion": [["Ping|3-Ping", "→ Press and Hold Dodge", "Signature", "→ Tap Repeatedly and Hold", "Dodge|Dodge"]],
  "Jetavie: Daybreak": [["Ping|Ping Orbs", "→ Fully Charge Energy", "Signature|Tap", "→", "Red Orb|Hold and Release", "→ During Red Orb", "~fighticonr2jetavieg|Tap"]],
  "Kamui: Aeternion": [["Yellow Orb", "→", "Ping", "→", "Dodge", "→", "~fightskilliconr4shenweipg02", "→", "Signature"]],
  "Kamui: Bastion": [["Yellow Orb", "=", "Core", "::Tap Yellow Orb to block and counter"], ["Red Orb*3"]],
  "Kamui: Tenebrion": [["Ping*3|Any 3-Ping to increase", "=", "Ring Arrows|Signature Move Rage"], ["~card-r3shenwei02", "→", "Ping*3"]],
  "Karenina: Blast": [["Ping*3|Any 3-Ping 3 times continuously", "×3", "=", "Core"], ["Signature", "=", "Core"], ["Blue Orb", "→", "Signature", "→", "Core"], ["Yellow Orb*3", "→", "Core"]],
  "Karenina: Effulgence": [["Ping", "→", "Dodge", "→", "Basic Attack"]],
  "Karenina: Ember": [["Ping*3|Any 3-Ping to increase"]],
  "Karenina: Scire": [["Basic Attack|Press and hold", "→ to trigger an auto 3-Ping", "Core|Leap Attack", "→", "~fighticonr4kalieninab|Keep tapping", "→ while falling to consume energy", "Core|and free fall"]],
  "Kurumi Tokisaki": [["Ping", "→", "Dodge", "→", "Signature", "→", "Basic Attack", "→", "~fightskilliconr3kurumi52"]],
  "Lamia: Lost Lullaby": [["Ping|Ping Orbs", "→ Accumulate Fathomless Points", "~fightskilliconr3lamiya0|Special Orbs", "→ Activate Ocean's Scar", "~fighticonr3lamiyab|Press and hold Basic Attack during Dark Tide Form"]],
  "Lee: Entropy": [["Ping*3|Any 3-Ping", "→", "Red Orb|Then tap Red Orb"]],
  "Lee: Hyperreal": [["Basic Attack|Press and hold Basic Attack", "→ Activate Hypermatrix", "Ping|3-Ping", "→ Restore", "Core|Finishing Points", "→ Signature", "~fightskilliconr4liang51b|Cast"]],
  "Lee: Palefire": [["Yellow Orb", "→", "Red Orb", "::Yellow Orb + Red Orb"]],
  "Leia: Fortunaster": [["Ping", "→", "~fightskilliconr3laiya43", "→", "~fightskilliconr3laiya41", "→", "Signature"]],
  "Lilith: Daemonissa": [["Blue Orb|Ping Orbs twice", "→", "Signature"], ["Yellow Orb|3-Ping ×3", "→", "Red Orb|Tap"]],
  "Liv: Eclipse": [["Ping*3|Any 3-Ping", "→", "Red Orb|Then tap Red Orb"], ["Yellow Orb*3", "→", "Red Orb"]],
  "Liv: Empyrea": [["Dodge|Double tap", "→ To enter", "Core|Core Passive", "→ During this time", "Ping*2|Ping Signal Orbs 1/2 times"]],
  "Liv: Limpidity": [["~card-r5lifu|Ping Orbs", "→ Accumulate", "Basic Attack|Press and Hold", "→ Signature Energy / Signature DMG Increase", "Signature|Signature Move"]],
  "Liv: Luminance": [["Yellow Orb", "=", "Basic Attack"], ["Blue Orb", "→", "Yellow Orb", "or", "Basic Attack", "::Blue Orb + Yellow Orb/Basic ATK for additional ATK"], ["Ping*3"]],
  "Liv: Lux": [["Blue Orb", "=", "Lightning Mark", "::Blue Orb to trigger Lightning Mark"], ["Red Orb*3"], ["Yellow Orb", "→", "Blue Orb", "→", "Basic Attack"]],
  "Lucia: Crimson Abyss": [["Blue Orb*3|Blue 3-Ping", "+", "Ping*3|Any 3-Ping"]],
  "Lucia: Crimson Weave": [["Dodge|Press and Hold", "→ Accumulate Blade Aura", "~energyprogressr1luxiya|Release Dodge when Blade Aura is full", "→ Gain Selfless Stance", "Basic Attack|Press and hold Basic Attack while wielding the odachi"]],
  "Lucia: Dawn": [["Blue Orb", "or", "Yellow Orb", "=", "Lightning Mark", "::Blue Orb or Yellow Orb to trigger Lightning Mark"], ["Yellow Orb", "→", "Red Orb*3"]],
  "Lucia: Inverse Crown": [["Ping Yellow", "→", "Blue Orb", "/", "Red Orb", "→", "~fightskilliconr7luxiya32", "/", "Yellow Orb", "→", "Signature"]],
  "Lucia: Lotus": [["Ping*3|Any 3-Ping", "→", "Red Orb|Then tap Red Orb"], ["Blue Orb*3|Blue 3-Ping", "→", "Red Orb|Then tap Red Orb"], ["Yellow Orb*3|Yellow 3-Ping", "→", "Red Orb|Then tap Red Orb"]],
  "Lucia: Plume": [["Ping*3|Any 3-Ping", "=", "Signature|Enhanced Signature"]],
  "Lucia: Pyroath": [["Signature|Press and Hold", "→ Accumulate Aura Points", "Basic Attack|Press and Hold", "→ Tap at Full Energy", "~fightskilliconr6luxiya52|Enter Floating Mode"]],
  "Luna: Laurel": [["Core|Accumulate Annihilation Pts", "→", "Basic Attack|Annihilation Form", "→", "Basic Attack|Annihilation Basic Attack", "+", "~fightskilliconr3luna42|Annihilation Orb"]],
  "Luna: Oblivion": [["Basic Attack|Press and Hold", "→ Accumulate Crescent Points", "Core|Release at max Crescent Points", "→ Gain Eclipse Stance", "Basic Attack|Press and Hold in Main Sequence"]],
  "Nanami: Pulse": [["Signature|Signature Move", "=", "Core|Enhance Effects"]],
  "Nanami: Starfarer": [["Signature|Signature", "→", "~fighticonr4yongyechaob|\"Rumbling\" Basic Attack", "→ Hit", "~fighticonr4yongyechaob|Press and hold Basic Attack", "→ Release", "Core|Launch Branch Attack"]],
  "Nanami: Startrail": [["Ping|Ping Orbs", "→ Obtain Starlight Points", "Yellow Orb|Tap", "→ Tap Basic Attack Repeatedly", "~fighticonr5yongyechao2|Basic Attack"]],
  "Nanami: Storm": [["Ping*3|Any 3-Ping", "→", "Yellow Orb|Then tap Yellow Orb"], ["Red Orb*3", "→", "Yellow Orb"], ["Blue Orb*3", "→", "Yellow Orb"]],
  "Nirvatia: Dirge": [["Ping", "→", "Yellow Orb", "→", "Signature"]],
  "No.21: Feral": [["Ping|3-Ping", "→ Enter Predator Stance", "Basic Attack|Tap", "→ Accumulate Wolfspirit Points", "Basic Attack|Hold & Tap Consecutively", "→", "Signature|Enhanced Signature"]],
  "No.21: XXI": [["Basic Attack|Basic Attack 4 times", "or", "Dodge|Dodge during Haywire", "=", "Core|Twilight Matrix", "← Detonate", "Basic Attack|Co-Bot"]],
  "Noan: Arca": [["Ping*3|Any 3-Ping", "+", "Basic Attack|Basic Attack", "→ Charge DMG Increase", "Core|Combo Strike"]],
  "Noctis: Indomitus": [["Basic Attack|Press and hold", "→ Accumulate Energy", "Signature|Phase I Signature", "→ During Core Passive Ping Overload Orb", "Basic Attack|Hold at the same time", "→ Gain Engine Point", "~fightskilliconr2nuoketi51b|Enhance Signature Move"]],
  "Pulao: Dragontoll": [["Ping|Ping Orbs", "+", "Signature|Catch Dragon Axe", "→ Trigger", "Core|Core Attack", "→ Trigger", "Basic Attack|Tap multiple times"]],
  "Qu: Pavo": [["Ping|Ping", "or", "Signature|Main", "=", "Core|Sync Rate", "→ Consumed", "Ping|Enhancement"]],
  "Qu: Shukra": [["Ping|3-Ping", "→ Into the Fray with full Inscription", "Basic Attack|Press and hold Basic Attack", "→", "Signature|Phase 1 Signature Move", "→ Enhances with 3-Pings", "~fightskilliconr3qu52|Phase 2 Signature Move"]],
  "Roland: Flambeau": [["Basic Attack|Combo Attack", "→", "Core|Accumulate Deception Points", "→", "Ping Red|Signal Orb Skills", "→", "Signature|Signature Move"]],
  "Rosetta: Arete": [["Ping", "⇒", "Basic Attack", "→", "~fightskilliconr4luosaita41", "→", "~fightskilliconr4luosaita42"]],
  "Rosetta: Rigor": [["Basic Attack|Press and Hold", "→ Trigger", "Core|Core Attack"]],
  "Selena: Capriccio": [["Ping*3", "or", "~fightskilliconr4sailinna41", "+", "Joystick|drag the joystick", "::3-Ping or Signature Move Special Orb"]],
  "Selena: Pianissimo": [["Ping|Ping Orbs", "→ Obtain Musical Notes", "Basic Attack|Press and Hold Basic Attack", "→", "Blue Orb", "→", "Signature"]],
  "Selena: Tempest": [["Ping*3|Any 3-Ping", "+", "Ping|Any Ping"]],
  "Sophia: Silverfang": [["~roleheadsufeiya|QTE", "or", "Basic Attack|Basic Attack", "or", "Signature|Signature Move", "or", "Ping|Any 3-Ping", "×3", "=", "Ring Arrows|Energy Ball"]],
  "Teddy: Decryptor": [["Ping|Ping Orbs", "→ Instant Computing", "Basic Attack|Press and hold Basic Attack", "→", "Signature|Phase 1 Signature", "→", "~fightskilliconr2buouxiong52|Phase 2 Signature"]],
  "Teddy: Spectre": [["Ping", "/", "Basic Attack", "→", "~fightskilliconr3buouxiong43", "→", "~fightskilliconr3buouxiong52"]],
  "Vera: Garnet": [["Ping|Any 3-Ping", "+", "Basic Attack|Basic Attack", "=", "Core|Electric Charge", "→", "Basic Attack|Press and Hold - Lightning Fall"]],
  "Vera: Geiravor": [["Ping", "/", "Basic Attack", "→", "Signature"]],
  "Vera: Rozen": [["Basic Attack|Press and hold basic attack", "→ to trigger", "Core|Core Attack", "→", "Basic Attack|Then keep using Basic Attack", "→ to trigger", "Core|subsequent Core Attacks"]],
  "Vergil": [
    ["Ping", "+", "Basic Attack", "→", "~fightskilliconr3vergil51b", "::Branch Basic Attack"],
    ["~fightskilliconr3vergil51b", "→", "Basic Attack", "→ JCE Points", "Signature", "::Quickly tap or press and hold"],
    ["~fightskilliconr3vergil51b", "→", "~fightskilliconr3vergil21a", "→ JCE Points", "Signature", "::Quickly tap"],
    ["~fightskilliconr3vergil51b", "→", "~fightskilliconr3vergil61", "→ JCE Points", "Signature", "::Press and hold Jump"]
  ],
  "Veronica: Aegis": [["~fightskilliconr3weiluonika31", "→", "Signature", "→", "Yellow Orb", "→", "~fightskilliconr3weiluonika52"]],
  "Wanshi: Hypnos": [["Ping|Any 3-Ping", "+", "Basic Attack|Hold Attack", "→", "Basic Attack|Release Attack", "→", "Core|Dodge & Enhanced Shot"]],
  "Wanshi: Lucid Dreamer": [["Ping|Ping", "→ To Fill the Calibration Gauge", "~fightskilliconr3wanshi13|Hold Down", "→ To Enter Quiet Calibration Mode", "~fightskilliconr3wanshi12|Tap Repeatedly"]],
  "Watanabe: Astral": [["Ping*3|Start with any 3-Ping", "+", "Red Orb|Then Red Orb"]],
  "Watanabe: Epitaph": [["Ping|3-Ping", "→ Gain Shotshell", "Signature|Enter Assault Mode", "→ Tap Basic Attack", "~fightskilliconr4dubian12|Blaze Orb", "→", "~fightskilliconr4dubian52|Explosive Purge"]],
  "Watanabe: Nightblade": [["Ping*3|Any 3-Ping 2 times continuously", "×2"], ["Yellow Orb", "=", "~card-r2dubian02"], ["Yellow Orb", "→", "Blue Orb"]],
  "Yata: Fulgor": [["Ping|Ping Orbs", "→ Obtain Blue Orbs", "Blue Orb|Ping Blue Orbs", "→ Signature DMG Increase", "Basic Attack|Press and Hold Basic Attack", "→ Obtain Signature Energy", "Signature|Signature Move"]]
};

// The classes page (/assets/classes). text: the game's "Class Details" screen (print of the user, 2026-11-30); Originator
// (Chaos, CN beta) is not on that screen yet, so it has none. mechanic: the frame whose Class skill text (skills-data.js) shows
// what the class does. The text differs a little between frames of a class (Amplifiers of rank A give 10%, some S-rank
// Amplifiers swap their element), so the page names the frame it comes from. The order is CLASS_ORDER in app.js
const CLASS_INFO = {
  "Attacker": { text: "Focused on attacking, with various attack and support skills.", mechanic: "Bianca: Crepuscule" },
  "Tank": { text: "Focused on survival, can draw in enemies and soak up damage.", mechanic: "Hanying: Solacetune" },
  "Support": { text: "Focused on support, can repair and strengthen allies.", mechanic: "Liv: Lux" },
  "Amplifier": { text: "Focused on amplification, can enhance allies' combat efficiency.", mechanic: "Nirvatia: Dirge" },
  "Breaker": { text: "Focused on penetration, can weaken enemies while boosting allies' overall combat performance.", mechanic: "Leia: Fortunaster" },
  "Overlinker": { text: "Specializes in pushing the limits of Battle Power and helping teammates achieve Hypertuned output.", mechanic: "Adelyde: Anabasis" },
  "Annihilator": { text: "Focused on integration, can convert allies' damage to all Elemental types.", mechanic: "Luna: Oblivion" },
  "Observer": { text: "Focused on balancing, can adapt to be Tank, Breaker, Amplifier or Overlinker.", mechanic: "Ishmael: Parhelion" },
  "Originator": { text: null, mechanic: "Chaos" },
  "Vanguard": { text: "Focused on burst, has attack skills that deal severe burst damage.", mechanic: "Camu: Crocotta" }
};
// Under the title of each Teams page: the game's "Energy and Effect" screen (prints of the user, 2026-11-30).
// A null text shows nothing
const ENERGY_INFO = {
  "Physical": "Direct attacks that deal Physical DMG.",
  "Fire": "Decomposes the compressed nitrogen stored in the frame through electrically heated coils and latches the flame onto the weapons via gas propulsion. Attacks deal Fire DMG and inflict Burn on your targets.",
  "Ice": "Absorbs the thermal energy in the area through high-purity liquid gas to freeze everything instantly. Attacks deal Ice DMG.",
  "Lightning": "A high-voltage ion beam generated by an internal energy module separates the electrons and protons in an area to cause lightning. From the high temperature, nearby gases expand rapidly, thus generating a thunderclap. Attacks deal Lightning DMG.",
  "Dark": "The radiation generated by the radioactive elements stored in the frame can deal piercing DMG to enemy's components.",
  "Nihil": "Triggers the immediate collapse of matters in the target area based on the interference on essential information of them to deal fundamental damage to the enemy.",
  "Ultima Slash": "Adjusts the frame's operation process in battle for an instant output of computing power and launches an extremely powerful attack, dealing damage to the target.",
  "Ignition": "The frame's condensed nitrogen has been replaced with a newly created chemical material with an optimized ignition process, making it easier to set the target on fire and deal damage to it over time through attacks.",
  "Glaciation": "The cryogenic technology added after multiple iterations of battle modules allows frames to create a small low-temperature area during battle. Further attacks can be unlocked when the parameters in the area reach the preset values over time.",
  "Plasma Beam": "Unleashes powerful energy in a short period to disturb the electrical field of the surroundings. Spreads electric particles to deal damage periodically to the target.",
  "Darkflow": "Using a new type of accelerator technology, it generates and collects dark particles under high pressure, releasing a radiation wave upon reaching critical mass that creates a nullification effect on surrounding targets.",
  "Raydiance": "When plasma is focused by the crystal cluster, the micromitter matrix unleashes it if the electric arc is constrained, producing the \"Raydiance\" effect, which deals massive damage to targets in a short time.",
  "Disruption": "Triggers the disruption of the target's information field and temporarily reduces the shield of enemies with the Equilibrium Field."
};
// The game's "DMG Boost Description" screen (prints of the user): which values change each kind of damage.
// rules: the numbered lines of the screen; factors: [name, applies] of its tables
const DMG_RULES = {
  energy: {
    rules: ["Energy/Effect DMG is affected by Energy/Effect Resistance, DMG Boost, and Weakness."],
    factors: [["Energy Resistance", true], ["Energy DMG Boost", true], ["Energy Weakness", true], ["Effect Resistance", false], ["Effect DMG Boost", false], ["Effect Weakness", false]]
  },
  effect: {
    rules: ["Energy/Effect DMG is affected by Energy/Effect Resistance, DMG Boost, and Weakness.", "Effect DMG is also affected by Energy Resistance and DMG Boost, but not by Energy Weakness (except for Raydiance Effect)."],
    factors: [["Energy Resistance", true], ["Energy DMG Boost", true], ["Energy Weakness", false], ["Effect Resistance", true], ["Effect DMG Boost", true], ["Effect Weakness", true]]
  },
  raydiance: {
    rules: ["Raydiance Effect is special. Its DMG is affected by the Resistance, DMG Boost, and Weakness values of Lightning, Plasma Beam, and Raydiance."],
    factors: [["Lightning", true], ["Plasma Beam", true], ["Raydiance", true]]
  }
};
