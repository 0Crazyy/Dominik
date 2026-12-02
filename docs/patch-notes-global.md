# Patch notes do servidor Global

Anotações das notas de atualização do Global ("VERSION "X" UPDATE NOTE"). Até a sincronia, o Global recebia as versões do CN atrasado; a partir de **Where Nightmares Dwell (2025-11-13)**, os dois servidores recebem o mesmo patch no mesmo dia, e o conteúdo é o de [patch-notes-cn.md](patch-notes-cn.md).

## Fontes

| Sigla | Fonte | Cobre |
|---|---|---|
| [Kuro] | Site oficial do Global, https://pgr.kurogame.net/news/<id> (lido pelo Firecrawl em 2026-12-02) | Firn Night (2022-03) a A Comet's Afterglow; a leitura de alguns avisos veio incompleta (marcado) |
| [Discord] | Canal `pgr-update-notes` do servidor B★RS, exportado com o DiscordChatExporter (`Documents\DCE`), que repete as notas oficiais | Spiral of Chronos (2023-12) a A Comet's Afterglow |
| CN | [patch-notes-cn.md](patch-notes-cn.md) | O conteúdo de cada versão do CN |

- Os horários do [Discord] vieram no fuso de quem exportou (Brasília, UTC−3) e foram convertidos para UTC; os do [Kuro] já vêm em UTC.
- grayravens.com/wiki **não** é usado como fonte; quando uma informação só existe lá, fica marcada.
- Patches anteriores a Firn Night (2021-07 a 2022-01) não têm aviso no site oficial: datas de `GLOBAL_DATES` em `tools/update-timeline.mjs` (planilha Tickets Income e Gray Raven wiki), conteúdo deduzido do CN.
- Nomes: o Global usa o nome em inglês de cada versão do CN. Os **patches de integração** (2025-01 a 2025-09) juntam 2 ou 3 versões do CN e levam o nome da principal.

## Padrões

- **Manutenção:** 02:00 – 09:00 UTC até a sincronia. Depois dela, em geral 23:00 – 05:00 UTC (começando no dia anterior).
- **Reset do servidor:** 07:00 UTC até Through the Tide Home; desde 2025-09-20 (diárias) e 2025-09-22 (semanais, Warzone e Cage), **05:00 UTC** (aviso: "server reset time will be adjusted from 04:00 to 02:00" no horário de Brasília).
- **Warzone semanal:** desde Soaring Beyond (2025-02-20), luta de segunda 07:00 a domingo 20:00 UTC e fechamento até segunda 07:00; com o reset de Through the Tide Home, segunda **05:00** a domingo **18:00 UTC** (15:00 em Brasília).
- **Banners:** o do frame novo ia até ~07:59 UTC de um dia perto do fim do patch; nos patches de integração e depois da sincronia, o patch inteiro.

## Sincronização com o CN

- **2024-11-21 [Kuro 1690]:** "Announcement on Punishing: Gray Raven Global Version Synchronization Plan": patches de integração de ~6 semanas com 2 ou 3 versões do CN, até alcançar o CN no fim de 2025. Mesmo texto do aviso CN [1703].
- **2024-12-02 [Kuro 1712]:** "Integrated Version Info: Resources and Paid Content" (recursos extras nas versões integradas).
- **Integrações** (conteúdo pelas datas de `GLOBAL_DATES`):

  | Global | Versões do CN que entraram |
  |---|---|
  | 2025-01-10 Stars Ensnared | Source Beacon, Stars Ensnared, When Day Breaks |
  | 2025-02-20 Soaring Beyond | Soaring Beyond, The Long Goodbye |
  | 2025-04-02 Shaper's Ripples | Shaper's Ripples, Crescent Sun, To The Galaxies |
  | 2025-05-14 Wither to Shine | Wither to Shine, Deceivers' Rapture |
  | 2025-06-25 Dream Till the Timeless End | Dream Till the Timeless End, Begin Anew, Spark To Wildfire |
  | 2025-08-06 Lamento di Phantasma | Lamento di Phantasma |
  | 2025-09-19 Through the Tide Home | Through the Tide Home, Woven Prologue, Ideal Cage |

---

## Depois da sincronia (mesmo patch do CN, mesmo dia)

Conteúdo: ver a seção de mesma data em [patch-notes-cn.md](patch-notes-cn.md). Aqui só o que é do Global.

| Data | Patch | Manutenção Global (UTC) | Observação |
|---|---|---|---|
| 2026-11-05 | A Comet's Afterglow | 2026-11-04 23:00 – 2026-11-05 05:00 | Novo formato de download: ~40 GB no celular, ~60 GB no PC |
| 2026-09-24 | Anchored in Faith | 2026-09-23 23:00 – 2026-09-24 05:00 | A nota de manutenção cita "Steering By Light" por engano |
| 2026-08-19 | Steering By Light | 2026-08-18 23:00 – 2026-08-19 17:00 | Fim fora do padrão no texto do Discord; o Clash Reflection passa a ter 15 fases ("Increased the progress cap for rotating zones in [Clash Reflection] to 15") |
| 2026-07-17 | Of Solitude And Stillness | 2026-07-17 01:00 – 05:00 | |
| 2026-06-02 | Homecoming Voyage | 2026-06-02 05:00 – 11:00 | Cage: Knight e Chaos da zona final passam a aceitar batalha automática com 100% da pontuação |
| 2026-04-21 | The Dying Sun | 2026-04-20 23:00 – 2026-04-21 05:00 | |
| 2026-03-17 | A Better Tomorrow | 2026-03-16 23:00 – 2026-03-17 05:00 | |
| 2026-02-03 | Withering Crown | 2026-02-02 23:00 – 2026-02-03 05:00 | No mesmo dia, o FAQ do lançamento do Global na Steam [Kuro 4127] |
| 2025-12-23 | Sightline Breach | 2025-12-22 11:00 – 2025-12-23 05:00 | Início fora do padrão no texto do Discord |
| 2025-11-13 | Where Nightmares Dwell | 2025-11-12 23:00 – 2025-11-13 05:00 | **Primeiro patch no mesmo dia que o CN** |

## Antes da sincronia

### 2025-09-19 · Through the Tide Home [Kuro 3301, Discord] · integração

- **Manutenção:** 2025-09-18 14:00 – 2025-09-19 21:00 UTC (como está no Discord).
- **Frames:** Bianca: Crepuscule (S, Dark Attacker, Raydiance), banner até 2025-11-12 21:00 UTC. Pelas versões integradas, também Discord: Secator e Veronica: Aegis.
- **Leap:** Watanabe: Epitaph.
- **Reset do servidor:** "adjusted from 04:00 to 02:00" (Brasília), ou seja, de 07:00 para **05:00 UTC**: diárias desde 2025-09-20; semanais, **fim do Warzone** e **fim do Phantom Pain Cage** desde 2025-09-22.
- Grátis: "S-Rank Omniframe Choice Pack" (até Qu: Shukra). Warzone: suporte "Shadows of Dusk". Cage: boss "Ephialtes" na zona final, "Lilith" para o Outlier.

### 2025-08-06 · Lamento di Phantasma [Kuro 2999, Discord]

- **Manutenção:** 2025-08-06 02:00 – 09:00 UTC.
- **Frames:** Dante (S, Fire Attacker, Ignition) e Vergil, banners próprios até 2025-09-18 01:59 UTC.
- Clash Reflection: "Omnia Zone"; Warzone: área nova **Molten Chasm**; Cage: boss "Falling Star: Powered" com "Fragile Carapace".

### 2025-06-25 · Dream Till the Timeless End [Kuro 2835, Discord] · integração

- **Manutenção:** 2025-06-25 02:00 – (o fim no Discord está fora do padrão).
- **Frames:** Selena: Pianissimo (S, Physical Attacker, Glaciation), banner até 2025-08-05 13:59 UTC; das versões integradas, Jetavie: Daybreak e Vera: Geiravor.
- Grátis: "S-Rank Omniframe Choice Pack" (até Qu: Shukra).
- **Warzone:** fase **Gelid Tower** (dano de Glaciation muito maior), **cronômetro por onda**, "Claim All" nas missões, suporte "Flame Dance".
- **Co-op removido.** Cage: bosses "Madam Monzano" e "Gwynplaine" na zona final.

### 2025-05-14 · Wither to Shine [Kuro 2600, Discord] · integração

- **Manutenção:** 2025-05-14 01:59 – 09:00 UTC.
- **Frames:** Ishmael: Parhelion (S, Nihil Observer, Disruption), banner até 2025-06-25 01:59 UTC; da versão integrada, Lilith: Daemonissa.
- Grátis: banner de suprimentos com "S-Rank Omniframe Choice Pack" (até Nanami: Startrail).
- **Fecham as fases de material**, menos o Simulated Battlefield; nível do frame sem depender do comandante; Cage: Intensive Battle com bosses e afixos novos; Warzone: suporte "Lucky Show Hand".

### 2025-04-02 · Shaper's Ripples [Kuro 2393, Discord] · integração

- **Manutenção:** 2025-04-02 02:00 – 09:00 UTC.
- **Frames:** Lucia: Pyroath (S, Fire Attacker, Plasma Beam), banner até 2025-05-14 01:59 UTC; das versões integradas, Yata: Fulgor e Nanami: Startrail.
- **Leaps:** Bianca: Stigmata e Lucia: Crimson Weave.
- **Pity de arma (Calibration):** "A 6-star weapon pulled after obtaining a non-targeted 6-star weapon is guaranteed to be the target weapon."
- Warzone: afixos "Vortex Barrier" e "Shattered Peak" na Entropic Distortion; molduras de chat de 14 dias. Cage: "Shorthalt" no grupo α; Iron Maiden: Phantom no Intensive Battle. Correção do acúmulo de gelo da Glaciation.

### 2025-02-20 · Soaring Beyond [Kuro 2169, Discord] · integração

- **Manutenção:** 2025-02-20 02:00 – 09:00 UTC.
- **Frames:** Hanying: Solacetune (S, Physical Tank), banner até 2025-04-02 01:59 UTC; da versão integrada, Wanshi: Lucid Dreamer.
- **Leap:** Karenina: Scire.
- **Efeitos:** tutorial e **escolha de um efeito por time** ("Effects are currently not available in [Co-op], [Stronghold], [Border Pact], [Sequence Pact]...").
- **Ressonância de arma dos Tanks:** "The Corrosion effect now reduces All Resistances instead of one single energy."
- **Fim da penalidade de Uniframe com Omniframe no mesmo time.**
- **Warzone reformulado:** "Adjusted the refresh interval of game sessions to once a week"; luta de segunda 07:00 a domingo 20:00 UTC, fechamento até segunda 07:00 UTC; fim das equipes Backup, Recon e Vanguard; Merit só para subir a Legend; **Reputation** para evitar rebaixamento.
- Norman: bônus de Nihil em todas as fases. Correção do "Gibbous Edge" da Luna: Oblivion.

### 2025-01-10 · Stars Ensnared [Kuro 1961, Discord] · integração

- **Manutenção:** 2025-01-10 02:00 – 09:00 UTC.
- **Frames:** Luna: Oblivion (S, Nihil Annihilator), banner até 2025-02-19 06:59 UTC; das versões integradas, Teddy: Decryptor e Bridget: Ardeo.
- **Leap:** Liv: Empyrea.
- Grátis: "S-Rank Omniframe Choice Pack" (até Ayla: Kaleido).
- **Cage:** "Added new [Intensive Battle], which will be unlocked upon reaching 1.8m Overall Progress"; "Adjusted the upper limit of daily battle attempts and character action points of all Zones"; bosses The Emperor e Ballard, Luna e Machiavelli para o Outlier.
- Warzone: recompensas multiplicadas das versões integradas a partir de 2025-01-13 07:00 UTC.

### 2024-12-04 · Polaris Bond [Kuro 1713, Discord]

- **Manutenção:** 2024-12-04 02:00 – 09:00 UTC. Frame: Qu: Shukra (S, Ice Attacker), banner até 2025-01-02 07:59 UTC. **Leap:** Vera: Garnet.
- Memória de Uniframe **Liliana**; 4 peças reescritas de Shakespeare, Heisen, Bathlon, Chen Jiyuan, Condelina, Da Vinci, Catherine e Einsteina (mesmos textos do CN).
- Norman: mina **Abyssal Mountain** no lugar da Redstone; **Serum máximo 240**; Stronghold sem Serum.

### 2024-10-31 · Aeon Reforged [Kuro 1556, Discord]

- **Manutenção:** 2024-10-31 02:00 – 09:00 UTC. Frame: Watanabe: Epitaph (S, Fire Tank), banner até 2024-11-29 07:59 UTC.
- **Cage:** "Increased daily attempts on weekdays to 5 times and weekends to 15 times" (depois mudado de novo em Stars Ensnared; hoje 3 e 9).
- Lamia: Lost Lullaby: super armor e redução de dano da passiva central.

### 2024-09-27 · Blazing Simulacrum [Kuro 1380, Discord] · collab BLACK★ROCK SHOOTER

- **Manutenção:** 2024-09-27 02:00 – 09:00 UTC. Frame: BLACK★ROCK SHOOTER (A, Fire Attacker), banner de collab até 2024-10-26 07:59 UTC. **Leap:** Bianca: Veritas.
- **Clash Reflection:** "Adjusted the time limit of the 14th stages of all Zones ... to 10 minutes. Also added a new stage affix "Berserk""; troca de líder, primeiro a entrar e CUB depois de começar.

### 2024-08-21 · Cradle Parade [Kuro 1214, Discord]

- **Manutenção:** 2024-08-21 02:00 – 09:00 UTC. Frame: Lamia: Lost Lullaby (S, Dark Attacker), banner até 2024-09-19 07:59 UTC.
- **Target ("Check") no banner padrão de membros.** Combo e o Rigidity do CUB Frost Oath passam a respeitar o Time Lag.

### 2024-07-15 · Everglowing Justice [Kuro 1048, Discord] · 3º aniversário

- **Manutenção:** 2024-07-15 02:00 – 09:00 UTC. Frame: Alisa: Echo (S, Physical Amplifier), banner até 2024-08-13 07:59 UTC; **também na Dispatch Shop do dormitório**.
- Cage: sem ranking nas zonas Basic e Intermediate; mais faixas nas Advanced e Ultimate. Norman: auto clear do Cover Tactic. Memória Frederick: 4 peças reescritas.

### 2024-06-14 · Sands of Wrath [Kuro 880, Discord]

- **Manutenção:** 2024-06-14 02:00 – 09:00 UTC. Frame: Noctis: Indomitus (A, Lightning Attacker), banner até 2024-07-14 06:59 UTC.

### 2024-05-09 · Chaos Unsnarled [Kuro 719, Discord]

- **Manutenção:** 2024-05-09 02:00 – 09:00 UTC. Frame: No. 21: Feral (S, Lightning Amplifier), banner até 2024-06-07 07:59 UTC.
- A redução de resistência do SSS da Nanami: Starfarer passa a respeitar o Time Lag; controles da Selena: Capriccio.

### 2024-04-08 · The Floating Reverie [Kuro 700, Discord]

- **Manutenção:** 2024-04-08 02:00 – 09:00 UTC. Frame: Hanying: Zitherwoe (A, Physical Support), banner até 2024-05-06 07:59 UTC.

### 2024-02-23 · Wintry Shackles [Kuro 664, Discord]

- **Manutenção:** 2024-02-23 02:00 – 09:00 UTC. Frame: Lucia: Crimson Weave (S, Lightning Attacker), banner até 2024-03-23 07:59 UTC.
- Grátis: "Wonderful Spring Gift" dá um "S-Rank Omniframe Choice Pack".
- Cage: Iron Maiden: Phantom e Madorea no grupo β. Correções: 1º golpe da ultimate do Roland com o SSS+; dano base no Leap da Vera: Rozen.

### 2024-01-18 · Renaissance du Fantastique [Kuro 595, Discord]

- **Manutenção:** 2024-01-18 02:00 – 09:00 UTC. Frame: Ayla: Kaleido (S, Ice Amplifier), banner até 2024-02-16 07:59 UTC; "**Also obtainable via the Dormitory Dispatch system for free.**"
- Warzone: "Removed the continuous HP depletion effect in Area 2"; requisitos menores de Awaken.

### 2023-12-13 · Spiral of Chronos [Kuro 571, Discord]

- **Manutenção:** 2023-12-13 02:59 – 09:00 UTC. Frame: Lee: Hyperreal (S, Fire Attacker), banner até 2024-01-10 07:59 UTC.
- "Fixed the issue where the duration of buffs provided by CUBs is not affected by the Time Lag Calculation effect." Limite de 350 fragmentos por frame. Cage: Moon Eater e Shark-speare [Dark] (α), Hamlet (γ).

### 2023-11-09 · Left Unsaid [Kuro 533]

- **Manutenção:** 2023-11-09 02:00 – 09:00 UTC. Frame: Bambinata: Vitrum (A, Ice Attacker).
- Skills de Uniframe da **Selena: Tempest**; níveis 9 e 18 das skills de Uniframe.
- **Bianca: Stigmata, SSS** reescrito (mesmo texto do CN).
- **Warzone:** "Removed the "Promotion" area of [Hero Rank]"; para Legend, 1º ou 2º com 100 de Merit.
- Fecham a Cogs Factory e as lojas 4★.

### 2023-09-26 · Across the Ruined Sea [Kuro 496]

- **Manutenção:** 2023-09-26 02:00 – 09:00 UTC. Frame: Bianca: Stigmata (S, Physical Attacker). **Leap:** Rosetta: Rigor.
- **Matrix:** "Enemies will no longer be able to deal normal damage to your characters when affected by the Matrix effect."
- **Cursed Waves** permanente (a partir de 2023-10-03); F.O.S. Rating Committee e Beginner Tutorial (frame S à escolha para iniciantes); Warzone abre na fase 3-12; Guild Expedition.

### 2023-08-22 · Cinder Burns [Kuro 448]

- **Manutenção:** 2023-08-22 02:00 – 09:00 UTC. Frame: Noan: Arca (S, Lightning, Vanguard). **Leap:** Watanabe: Astral. Skills de Uniframe da **Qu: Pavo**.
- Simulated Siege: "Schools" (Coordinated Attack, Solo Enhancement).

### 2023-07-13 · A New Divide [Kuro 430]

- **Manutenção:** 2023-07-13 02:00 – 09:00 UTC. Frame: Karenina: Scire (S, Dark Tank); CUB S Moonhopper (banner até 2023-08-11 07:59 UTC).
- **Cage:** "Supercharge" generalizado ("grants an extra DMG bonus once the stage timer reaches 1 minute"). Warzone: pontuação de "Duo Challenge" e "Desperate Fight". CUB nos times salvos.

### 2023-06-15 · The Ark Beyond [Kuro 423]

- **Manutenção:** 2023-06-15 02:00 – 09:00 UTC. Frame: Haicma: Starveil (S, Ice, Vanguard), "Target Uniframe" até 2023-07-12 07:59 UTC.
- **Leap:** Lee: Palefire. Skills de Uniframe da **Camu: Crocotta**.
- **Cage:** bosses Lamia e Voodoo; **Outlier** (Camu e Rosetta); "**Supercharge**: When challenging Lamia, Voodoo, or Luna, your team will gain a 50% all DMG Bonus upon reaching a 1-minute timer. An extra 50% ... every 30s ..., up to 300%." Lojas do Cage e do Warzone. Correções de Time Lag no Cage, Norman e Simulated Siege.

### 2023-05-11 · Her Last Bow [Kuro 394]

- **Manutenção:** 2023-05-11 02:00 – 09:00 UTC. Frame: Nanami: Starfarer (S, Fire Tank); CUB S Jet Jaeger (até 2023-06-09 07:59 UTC).
- Border Pact: Omniframe e Uniframe no mesmo time; "Event Record" vira **Floating Record**; Liv: Empyrea e Selena: Capriccio com Time Lag na ultimate e outros ajustes; Guild Expedition.

### 2023-04-07 · Reveries With A Whale [Kuro 185]

- **Manutenção:** 2023-04-07 02:00 – 09:00 UTC. Frame: Pulao: Dragontoll (S, Physical, Vanguard).
- **Leap System** e **Uniframe Skills** (primeiros: Roland: Flambeau e Pulao: Dragontoll). "[Construct] is redesignated as [Omniframe], and [Transcendant] is redesignated as [Uniframe]."
- Invencibilidade durante toda a queda; fim do "ATK increases by 80% in Dead Zone" dos Uniframes e da penalidade fora da zona certa.

### 2023-03-01 · Recitativo di Fantasia [Kuro 163]

- **Manutenção:** 2023-03-01 02:00 – 09:00 UTC. Frame: Selena: Capriccio (S, Dark & Physical, Amplifier); CUB Boreas.
- **Tanks:** "The skill may now trigger even if the Tank Construct is not on the field... only the one with the highest skill level will take effect"; [Resonant Echo] também fora de campo.

### 2023-01-19 · The Surviving Lucem [Kuro 145]

- **Manutenção:** 2023-01-19 02:00 – 09:00 UTC. Frame: Liv: Empyrea (S, Fire & Physical, Amplifier); CUB A Lingya.
- Special Dispatch (modo do servidor todo); Norman Revival Plan; Babel Tower "Nocturnal Path".

### 2022-12-22 · Evernight Beat [Kuro 142]

- **Manutenção:** 2022-12-22 02:00 – 09:00 UTC. A leitura trouxe só o horário; pelo CN, Roland: Flambeau.

### 2022-11-17 · The Last Spark [Kuro 137]

- **Manutenção:** 2022-11-17 02:00 – 09:00 UTC. Frame: Vera: Garnet (S, Lightning & Physical, Tank); CUB A Seeshell.
- **Norman Revival Plan** ("Each session consists of three phases and lasts 14 days"); Babel Tower "Maelstrom"; duas metas novas de Progress no Cage.

### 2022-10-18 · Inscription of Labyrinth [Kuro 133]

- **Manutenção:** 2022-10-18 02:00 – 09:00 UTC. Arma 6★ Snore (No.21: XXI); a leitura veio incompleta (pelo CN: No.21: XXI e o CUB Frost Oath).

### 2022-09-16 · Imprisoned Sight [Kuro 121]

- **Manutenção:** 2022-09-16 02:00 – 09:00 UTC. A leitura trouxe só o horário; pelo CN, Chrome: Glory e os CUBs.

### 2022-08-16 · Echo Aria [Kuro 112]

- **Manutenção:** 2022-08-16 02:00 – 09:00 UTC. Frames: Selena: Tempest (S, Lightning & Physical, Vanguard), Wanshi: Hypnos (A, Ice & Physical, Support).

### 2022-07-05 · Untold Naraka [Kuro 101] · collab NieR:Automata

- **Manutenção:** 2022-07-05 02:00 – 09:00 UTC.
- **Collab:** 2B (S, Physical Attacker, banner de 2022-07-20 08:00 a 2022-08-10 07:59 UTC), 9S (S, Physical Support) e A2 (S, Physical Tank), banners a partir de 2022-07-06 08:00 UTC.
  - **Grátis:** 9S pelo login de 14 dias; A2 pela loja do evento [Secret Exchange].
  - "All collab characters will NOT be added to [Arrival Construct Research] pool after the collab event."
- **Simulated Siege:** "resets only once a week at 7:00 (UTC) every Monday".
- **Joint Warfare** sai em 2022-07-05; **Autopoiesis Maze** fecha em 2022-08-11. Warzone: limite maior de pontos na área 3; proteção contra rebaixamento pelo War Zone Merit. Lucia: Dawn, SSS+ renova.

### 2022-05-18 · Fake Ascension [Kuro 72]

- **Manutenção:** 2022-05-18 02:00 – 09:00 UTC. Frame: Luna: Laurel (S, Dark/Physical Attacker); Liv: Lux no banner especial "Backlight Matrix".
- **Skills de ressonância de arma 6★:** slot novo e escolha de skill. **War Zone Influence/Merit** contra rebaixamento. Cage: Amberia e Shark-speare. Mentorship.

### 2022-04-13 · Lost Chapter [Kuro 64]

- **Manutenção:** 2022-04-13 02:00 – 09:00 UTC. Frames: Qu: Pavo (S, Physical, Vanguard) e Changyu: Qilin (A, Ice, Tank). Armas Qinghe e Baji.

### 2022-03-02 · Firn Night [Kuro 56]

- **Manutenção:** 2022-03-02 02:00 – 09:00 UTC. Frame: Rosetta: Rigor (S, Physical, Tank). Arma Gungnir ("Damaging a target will reduce their Physical DEF by 20% for 8s").

## Sem aviso no site oficial (2021-07 a 2022-01)

Datas de `GLOBAL_DATES`; conteúdo = a versão do CN de mesmo nome em [patch-notes-cn.md](patch-notes-cn.md).

| Global | Versão | Frames (pelo CN) |
|---|---|---|
| 2022-01-26 | Grand Blue | Camu: Crocotta, Vera: Rozen |
| 2021-12-22 | Kowloong Metropolis | Lucia: Plume |
| 2021-11-17 | Nona Ouroboros | Chrome: Arclight |
| 2021-10-12 | Eternal Engine | Bianca: Veritas, Sophia: Silverfang |
| 2021-09-09 | Fallen Star | Watanabe: Astral, Ayla: Brilliance |
| 2021-08-03 | Frozen Darkness | Lucia: Crimson Abyss, Kamui: Bastion |
| 2021-07-16 | Lançamento do Global | Frames do lançamento do CN |
