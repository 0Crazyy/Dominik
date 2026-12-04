# Erros de grafia nos textos das skills

Os textos das skills (`data/skills-data.js`) vieram da wiki Gray Ravens; o Huaxu (`api.huaxu.app`) dá o texto do próprio jogo, com as cores. Quando o site tem um erro de grafia, a regra é corrigir. Se o erro também está no jogo, a correção fica anotada aqui, para ninguém "consertar" o site de volta ao comparar com o Huaxu ou com o jogo.

Conferido no Huaxu (servidor NA) em 2026-12-04.

## Erros que estão no jogo

| Personagem | Skill | No jogo | No site | Situação |
|---|---|---|---|---|
| Luna: Oblivion | Sanguine Verdict | "Crushes spacial dimensions" | "Crushes spatial dimensions" | Corrigido no site |
| Pulao: Dragontoll | Passive (rank SS) | "Pula: Dragontoll gains 30 Signature Energy" | "Pulao: Dragontoll gains..." | O site já estava certo |
| Discord: Secator | Pattern Cut | "Swift Snipping" | "Swift Snipping" | Mantido: "snip" é cortar com tesoura, como os outros golpes dela (Pattern Cut, Inverse Threadcut), e deve ser trocadilho |
| Yata: Fulgor | Esotericism: Slash | "Enhanced Esoteric Orb+ Tap Esoteric Orb" | "Enhanced Esoteric Orb + Tap Esoteric Orb" | Corrigido no site |
| Watanabe: Epitaph | Leap 3 | "[Raven's Contract]" | "[Corvus Covenant]" | Unificado no site com o nome da Leap 1, que cria o estado. No CN é o mesmo termo (渡鸦之契) nas três Leaps; só a tradução do Global usa dois nomes |
| Watanabe: Epitaph | Leap 2 | "[Dark Transformation]" | "[Dark Morph]" | Unificado no site com o nome da Leap 1. No CN é o mesmo termo (冥刻焕形) |
| Alisa: Echo | Signature — Celestial Edge | "- Deal 2660% Physical DMG" | "- Deals 2660% Physical DMG" | Corrigido no site |
| Alisa: Echo | SSS+ Rank (Lv. 3) | "Soulbreaking Co-Strike increase by 30%" | "... increases by 30%" | Corrigido no site |
| Lilith: Daemonissa | Blue Orb — Chassé | "Dark DMG and 1 / 2 / 3 Yellow Orb(s)" (falta o verbo) | "Dark DMG and gains 1 / 2 / 3 Yellow Orb(s)" | Corrigido no site |
| Teddy: Spectre | Core — Tuned Filter | "Inside Data Domain+Press and hold" | "Inside Data Domain + Press and hold" | Corrigido no site |
| Karenina: Scire | Leaps (2ª e 3ª) | "[Signature Move - Stardust Horizon]" | "[Signature Move - Starshatter Horizon]" | Unificado no site com o nome das skills dela (Signature, Core Passive e rank SS3/SSS+). No Huaxu, "Stardust Horizon" só aparece nas Leaps |
| Teddy: Spectre | Red Orb — Feedback Collapse; Core — Hacked Mark | "Inside Digital Space"; "Signature - Digital Space: Flash Retention" | "Inside Data Domain"; "Signature - Data Domain: Flash Retention" | Unificado com "Data Domain", o nome que o resto das skills usa. A mesma troca vale para a Harmony da arma Joanna ("Digital Space: Flash Retention / Barrier Rift"), em `assets-data.js`, `data/pt/assets.js` e `team-effects-data.js` |
| Vergil | Basic Attack — Trigger Heart (Upper Slash) | "If carrying Mirage Edge, dealing [r]160%[/r]..." | "If carrying Mirage Edge, deals [r]160%[/r]..." | Corrigido no site |
| Lucia: Pyroath | Core — Night Flare (Lightchaser) | "The Aura Value are capped" | "The Aura Value is capped" | Corrigido no site |
| Bianca: Crepuscule | Blue Orb — Severed Sea (Sword Dance) | "which, when fully cast, dealing 3030% Raydiance DMG and gaining" | "which, when fully cast, deals 3030% Raydiance DMG and grants" | Corrigido no site |
| Bianca: Crepuscule | SSS-Rank — Ceremonial Readiness | "Shattering Sky - Collapsing Radiance" | "Shattering Sky: Collapse of Radiance" | Unificado com o primeiro nome citado (Blue Orb — Severed Sea). No Huaxu aparecem os dois |
| Bianca: Crepuscule | SS-Rank — Divine Purification; SSS+ Rank — Devout Harkener | "Abyssal Expansion - Twilight Fall" | "Abyssal - Twilight Fall" | Unificado com o primeiro nome citado (Core — Abyssal Rebirth). No Huaxu aparecem os dois |
| Teddy: Decryptor | Combo básico (cartão de dica de batalha) | "Phrase 1 Signature", "Phrase 2 Signature" | "Phase 1 Signature", "Phase 2 Signature" | Corrigido no site (`COMBOS` em `data/assets-data.js`) |

Frases estranhas do jogo que ficaram como estão, por não serem erro de grafia: "when he is switched off battle" (Roland: Flambeau), "when parries for the first time" (Leap de Watanabe: Epitaph), "Based on the number of Signature Points cast" (Liv: Limpidity). O texto do Effect: Raydiance no Core da Teddy: Spectre diz "Bianca can enter Radiant Baptism Form": não é erro, a forma é da Bianca: Crepuscule, e o texto do efeito é o mesmo nas duas.

## Erros que eram só do site (vindos da wiki)

Corrigidos em 2026-12-04; o jogo tem a grafia certa. Se os textos forem importados da wiki de novo, eles voltam. A coluna Skill traz o tipo e o nome da skill, como em `data/skills-data.js`.

| Personagem | Skill | Antes (wiki) | Agora |
|---|---|---|---|
| Ayla: Kaleido | SS-Rank — Endless Creativity | `battlefied` | `battlefield` |
| Bianca: Veritas | Leader — Blood and Thunder | `Lighting DMG` | `Lightning DMG` |
| Bianca: Veritas | SSS-Rank — Executioner | `increses` | `increases` |
| Bridget: Ardeo | Blue Orb — Steadfast Foundation | `Fire DMG..` | `Fire DMG.` |
| Camu: Crocotta | Yellow Orb — Destruction | `a primeira frase repetida no meio do texto` | `frase uma vez só` |
| Dante | Core — Devil Hunter Skill | `Dr. Fause; TTriggers` | `Dr. Faust; Triggers` |
| Discord: Secator | Signature — Severing Finale | `extra Ultima Slash DMG when based on` | `extra Ultima Slash DMG based on` |
| Discord: Secator | SSS-Rank — Inverse Threadcut | `Converding Edge` | `Converging Edge` |
| Jetavie: Daybreak | Red Orb — Vorpal Hellblade | `unleashes a sword upon release` | `unleashes a sword strike upon release` |
| Jetavie: Daybreak | Blue Orb — Ferrous Scarring | `Each burst of shots 30% Dark DMG` | `Each burst of shots deals 30% Dark DMG` |
| Karenina: Scire | Blue Orb — Meteor Track | `Blash Hammer` | `Blast Hammer` |
| Karenina: Scire | Core — Space Walk | `Kinetic Energv` | `Kinetic Energy` |
| Lee: Entropy | Yellow Orb — Backstep Firing | `willl fires` | `will fire` |
| Lee: Entropy | Blue Orb — Electric Induction | `Phyiscal DMG` | `Physical DMG` |
| Lee: Hyperreal | Basic Attack — Armament Barrage | `Fire DMG,pull` | `Fire DMG, pull` |
| Lee: Hyperreal | Signature — Hyper Burst | `taping Signature` | `tapping Signature` |
| Lee: Hyperreal | Basic Attack — Armament Barrage | `[r]Hypermatrix[/r]+ Possess Sight Points+ Hold` | `[r]Hypermatrix[/r] + Possess Sight Points + Hold` |
| Lee: Hyperreal | SSS+ Rank — Knock on the Door | `Extra Bonus DMG` | `Extra DMG Bonus` |
| Liv: Empyrea | Signature — Sea of Sangharama | `Fire MG` | `Fire DMG` |
| Liv: Limpidity | Yellow Orb — Scattered Delusion | `forward,dealing` | `forward, dealing` |
| Liv: Limpidity | Blue Orb — Mirror of Impermanence | `Deals 160% / 320% / 480% and gains` | `Deals 160% / 320% / 480% Lightning DMG and gains` |
| Liv: Limpidity | Core — Light of Awakening | `Deals 2700% Lightning DMG (sem ponto)` | `Deals 2700% Lightning DMG.` |
| Liv: Limpidity | Core — Light of Awakening | `6 / 6/ 9 / 9` | `6 / 6 / 9 / 9` |
| Liv: Limpidity | Core — Light of Awakening (Effect: Darkflow) | `[r]100[/r]% / 200% / 400% / 800% / 1600% (cor só no primeiro valor)` | `[r]100% / 200% / 400% / 800% / 1600%[/r]` |
| Liv: Limpidity | Signature — Cosmic Rebirth | `[r]Delicate Heart[/r]s` | `[r]Delicate Heart[/r]` |
| Liv: Limpidity | SSS-Rank — Mirrored Sorrow | `Mirorred Renewal` | `Mirrored Renewal` |
| Lucia: Crimson Abyss | Core — Crimson Abyss - Blade Will | `Blade Will Orbs, In` | `Blade Will Orbs. In` |
| Lucia: Crimson Weave | Blue Orb — Whirling Thrash | `Lighting DMG` | `Lightning DMG` |
| Luna: Oblivion | Core — Moonlit Coronation | `Incipient Retritbution` | `Incipient Retribution` |
| Nanami: Starfarer | Red Orb — Scorching Whirlwind | `to the target. dealing` | `to the target, dealing` |
| Nanami: Starfarer | Blue Orb — Flame Bombing | `Fires 4 / 8 / 16 with each dealing` | `Fires 4 / 8 / 16 missiles, each dealing` |
| Nanami: Starfarer | Basic Attack — Mega Sawblade Slash | `lronsoul Slice I, Ironsoul Slice II, and Ironsoul Slice III (com as marcas de cor fora do lugar)` | `Ironsoul Slice I, Ironsoul Slice II, and Ironsoul Slice III` |
| Nanami: Starfarer | Core — Soul of Molten Steel | `hits an enemy press and hold` | `hits an enemy, press and hold` |
| Nanami: Starfarer | Core — Soul of Molten Steel | `Ironsoul Slice l, II, Ill (2x)` | `Ironsoul Slice I, II, III` |
| Nanami: Starfarer | Core — Soul of Molten Steel | `"Nanami: Starfarer is able ... cast "[r]Oops! Missed it!"[/r] (aspas soltas)` | `Nanami: Starfarer is able ... cast [r]"Oops! Missed it!"[/r]` |
| Nanami: Starfarer | Core — Soul of Molten Steel | `[r]200[/r]% Fire DMG` | `[r]200%[/r] Fire DMG` |
| Nanami: Starfarer | Core — Soul of Molten Steel | `Gygabyte` | `Gigabyte` |
| Nanami: Starfarer | SSS-Rank — Flame Roaring for Victory | `Nanani: Starfarer` | `Nanami: Starfarer` |
| Nanami: Starfarer | SSS-Rank — Flame Roaring for Victory | `Bonuses Of` | `Bonuses of` |
| Nanami: Starfarer | SSS-Rank — Flame Roaring for Victory | `increases by 25%, (vírgula no fim da linha)` | `increases by 25%.` |
| Nirvatia: Dirge | Core — Weary Wayfarer | `convereted` | `converted` |
| No.21: XXI | Red Orb — Nightfall Realm | `deaing (2x)` | `dealing` |
| No.21: XXI | Blue Orb — Cluster Recursion | `deals bv` | `deals by` |
| No.21: XXI | Core — Shadow Prism Agglomerate | `targets location` | `target's location` |
| No.21: XXI | Red Orb — Nightfall Realm | `Twiight` | `Twilight` |
| Noctis: Indomitus | Core — Powered Roar | `Single Orb:Signal` | `Single Orb: Signal` |
| Pulao: Dragontoll | Yellow Orb — Dragon Impact | `Yellow Orb — Ping Red Orb` | `Yellow Orb — Ping Yellow Orb` |
| Pulao: Dragontoll | Core — Snow Dragon | `Ping Yellow Orb + Pina Red Orb` | `Ping Any Orb + Catch Dragon Axe + Spend Dragon Force + Tap Basic Attack` |
| Qu: Shukra | Signature — Stance of Serpent and Songbird | `Basic Attack deals deals` | `Basic Attack deals` |
| Rosetta: Arete | SSS-Rank — Radiant Surge | `increaes` | `increases` |
| Selena: Tempest | Core — Tertian | `the targets Extra DMG Bonus` | `the target's Extra DMG Bonus` |
| Vera: Garnet | Basic Attack — Spear Dance | `YeIIow / BIue (I maiúsculo no lugar do l)` | `Yellow / Blue` |
| Watanabe: Epitaph | Red Orb — Blazing Burst | `Deals 240 / (sem % nem cor)` | `Deals [r]240%[/r] /` |
| Watanabe: Epitaph | Basic Attack — Scalding Blade | `under[r]Assault Mode` | `under [r]Assault Mode` |
| Wanshi: Lucid Dreamer | Yellow Orb — Strigine Assault | `poibt-blank` | `point-blank` |
| Wanshi: Lucid Dreamer | Blue Orb — Frosty Fusillade | `Icile Burst` | `Icicle Burst` |
| Teddy: Decryptor | Basic Attack | `Dark DMG.The 3rd hit` | `Dark DMG. The 3rd hit` |
| Teddy: Decryptor | Basic Attack (Coupling) | `300% Dark DMG restoring HP` | `300% Dark DMG and restoring HP` |
| Teddy: Decryptor | Core — Stress Integration | `Stress Integration —[b]` | `Stress Integration — [b]` |
| Teddy: Decryptor | Signature — Thorough Analysis | `-In Analysis Mode` | `- In Analysis Mode` |
| Teddy: Decryptor | S5/SS-Rank (Nível 1) | `increases by 150% (sem ponto)` | `increases by 150%.` |
| Lamia: Lost Lullaby | Basic Attack — Abyssal Currents | `Deals[r]1000%` | `Deals [r]1000%` |
| Lamia: Lost Lullaby | Core — Dark Flux | `Riptide Orb.At full; Tidal Form.Lamia gains` | `Riptide Orb. At full; Tidal Form. Lamia gains` |
| Lamia: Lost Lullaby | Core — Drowned Conformation | `a small amount DMG to herself` | `a small amount of DMG to herself` |
| Lamia: Lost Lullaby | Signature — Raging Prelude | `Downpour and Tempest will cease` | `Downpour and Storm will cease` |
| Lamia: Lost Lullaby | Signature — Sunken Finale | `Tap Signature[/b] Move` | `Tap Signature[/b]` |
| Bianca: Stigmata | Basic Attack | `Sword Form+Tap Basic Attack; "is invincible, her position can be adjusted"` | `Sword Form + Tap Basic Attack; "is invincible, and her position can be adjusted"` |
| Bianca: Stigmata | Yellow Orb | `upon a 3-ping` | `upon a 3-Ping` |
| Bianca: Stigmata | Signature — Bright Candle | `Afterglow Enhancement .` | `Afterglow Enhancement.` |
| Lilith: Daemonissa | Blue Orb — Chassé | `280% / 560% / 840% (sem cor no 560%)` | `[r]560%[/r]` |
| Lilith: Daemonissa | SS-Rank — Encaged Fairy Tale | `QTES` | `QTEs` |
| Lilith: Daemonissa | Signature — Dreamfall Showdown | `to Blue Orb(s) (sem ponto)` | `to Blue Orb(s).` |
| Teddy: Spectre | Yellow Orb — Deafening Blast | `end laq` | `end lag` |
| Teddy: Spectre | Leader | `10%.Increases` | `10%. Increases` |
| Alisa: Echo | Core | `In Judgement Zone (2x)` | `In Judgment Zone` |
| Selena: Pianissimo | Core — Classical Romanticism | `C[r]once[/r]rto Orb (a marca de cor partia a palavra)` | `Concerto Orb` |
| Selena: Pianissimo | Basic Attack — Echoing Melody | `Musical Notes, over time` | `Musical Notes over time` |
| Selena: Pianissimo, Helentine: Lacrimosa, Wanshi: Lucid Dreamer | Core (Effect: Glaciation) | `Arctice Ice (2x em cada)` | `Arctic Ice` |
| Selena: Pianissimo, Helentine: Lacrimosa | Core (Effect: Glaciation) | `[r]100[/r]% Glaciation DMG` | `[r]100%[/r] Glaciation DMG` |
| Karenina: Scire | Core — Space Walk | `Anti-gravity Energy, Once; "21 Kinetic Energy" sem ponto; "only)," no fim da linha` | `Anti-gravity Energy. Once; ponto final; "only)."` |
| Lucia: Crimson Weave | Basic Attack | `techniques .; "—[r]When Alpha"` | `techniques.; "— [r]When Alpha"` |
| Lucia: Crimson Weave | Signature | `Splashing Thunder— 20` | `Splashing Thunder — 20` |
| Lucia: Crimson Weave | SS-Rank — Drifting Vain | `QTES` | `QTEs` |
| Lucia: Crimson Weave | Leap Skill (1ª) | `"Option 1Option 2" + a versão antiga da Leap colada antes da atual` | `só a versão atual (a de nível 18 no Huaxu)` |
| Vera: Geiravor | SS-Rank — Burning On | `QTES` | `QTEs` |
| Ishmael: Parhelion | Core — Mirage Phantom | `/ 420% Nihil DMG (sem cor)` | `/ [r]420%[/r] Nihil DMG` |
| Vergil | Basic Attack — Trigger Heart (Yamato Combo) | `Tap basic Attack afterward` | `Tap Basic Attack afterward` |
| Vergil | Basic Attack — Trigger Heart (Million Stab) | `Automatically follows-up with` | `Automatically follows up with` |
| Vergil | Core — Devil Hunter Skill (Blistering / Heavy Rain Blades) | `other than mirage Blades` | `other than Mirage Blades` |
| Vera: Geiravor | Core — Cremating Judgment (Dawnbreaker's Rush) | `is below but no less than 50% (faltava o valor)` | `is below 75% but no less than 50%` |
| Veronica: Aegis | Blue Orb — Twisted Prominence (Bone Lock) | `continously` | `continuously` |
| Veronica: Aegis | Yellow Orb — Blazing Pierce (Piercing Judgment) | `Grounded +Tap Yellow Orb` | `Grounded + Tap Yellow Orb` |
| Veronica: Aegis | Red Orb — Raging Thornfire (Flamefall) | `/ 2400% Physical DMG (sem cor)` | `/ [r]2400%[/r] Physical DMG` |
| Nanami: Startrail | Blue Orb — Comet Burst | `Glaring Flashmark deals 100% Lightning DMG when it explodes; Starshine Points (2 vezes); In Blue Orb combo` | `The Thunderflare Mark explosion deals 100% Lightning DMG; Starlight Points; In Blue Orb Combo` |
| Lucia: Pyroath | Core — Night Flare (Lightchaser) | `-The (sem espaço)` | `- The` |
| Lucia: Pyroath | Signature — Dazzling Flare | `Eclipse Daybreak— ` | `Eclipse Daybreak — ` |
| Bianca: Crepuscule | Yellow Orb — Radiant Retribution (Lightwalker) | `1 / 2 /3` | `1 / 2 / 3` |
| Bianca: Crepuscule | Blue Orb — Severed Sea; Core — Abyssal Rebirth; QTE — Chiaroscuro Concordance | `-At, -If, -Red, -In (sem espaço depois do hífen)` | `- At, - If, - Red, - In` |
| Wanshi: Lucid Dreamer | Core — Moment of Clarity (Cavity Tear); Team Effects | `Condensation Projeciles` | `Condensation Projectiles` |
| Wanshi: Lucid Dreamer | Core — Moment of Clarity (Effect: Glaciation) | `While Ice Spike persist` | `While Ice Spikes persist` |
| Wanshi: Lucid Dreamer | Blue Orb — Frosty Fusillade | `/ 210% Ice DMG (sem cor)` | `/ [r]210%[/r] Ice DMG` |
| Wanshi: Lucid Dreamer | Yellow Orb — Strigine Assault; Blue Orb — Frosty Fusillade | `-Upon a 3-Ping (4 vezes); Calibration, and Glaciation` | `- Upon a 3-Ping; Calibration and Glaciation` |
| Wanshi: Lucid Dreamer | Basic Attack — Biting Wind (Frosty Barrage) | `When Condensation Rounds runs out` | `When Condensation Projectiles run out` |
| Wanshi: Lucid Dreamer | Signature — Bleak Oblivion | `Repeated Mode; Field Hyperlimit (3 vezes); 3-Pings sets; Boosted by the drone Lucid Dreamer leaps` | `Repeater Mode; Field Ultralimit; 3-Ping sets; Boosted by the drone, Lucid Dreamer leaps` |
| Wanshi: Lucid Dreamer | SS-Rank — Yesterday's Doubts | `Ruinous Blizzard` | `Destructive Wave` |
| Dante | Yellow Orb — Dr. Faust | `Set Het; deals [r]90[/r]% Fire DMG and gains 60 DT; base on the number` | `Set Hat; deals [r]90%[/r] Fire DMG and gains [r]60[/r] DT; based on the number` |
| Dante | Blue Orb — Balrog (Heavy Jolt) | `130% Fire DMG (sem cor)` | `[r]130%[/r] Fire DMG` |
| Dante | Basic Attack — Trigger Heart; Core — Devil Hunter Skill; Signature; SSS-Rank | `Dante possess (4 vezes); "Judgement Points after casting" e "an Ignition Mark" sem ponto` | `Dante possesses; ponto final` |
| Dante | Core — Devil Hunter Skill | `Gain 3 Signal Orbs; this cast of Dr. Faust: Red Hot Night - Burst cast; midair in in` | `Gains 3 Signal Orbs; this cast of Dr. Faust: Red Hot Night - Burst; midair in` |
| Dante | Signature — Sin Devil Trigger | `Press and Hold Signature Move; Leaps into the air slams; all S DT; by (80%` | `Press and Hold Signature; Leaps into the air and slams; all SDT; by 80%` |
