# Mecânicas do Punishing: Gray Raven (referência para o site)

Pesquisa de 2026-11-18. Cada item cita a fonte e a data da página. O que não tem fonte fica marcado **sem fonte**. Datas antigas importam: o jogo mudou muito desde 2021 (efeitos derivados, classes novas, remoção da variação de dano em 2026-08-19).

Fórmula de dano e números de alvo ficam em [calculo-de-dano.md](calculo-de-dano.md); aqui fica o funcionamento do combate e dos sistemas.

**Quando cada regra mudou:** [patch-notes-cn.md](patch-notes-cn.md) traz os avisos oficiais de cada patch do CN (desde 2019-12), e [patch-notes-global.md](patch-notes-global.md) as notas do Global (desde 2022-03, com as datas de cada mudança no Global, as versões juntadas nos patches de integração e o que só o Global teve, como os horários do Warzone e do reset). As mudanças de regra vêm no texto original. Ele tem uma tabela "Marcos de sistema" para achar o patch, e cada seção traz a regra no texto do jogo. Exemplos: o que o Annihilator converte, Tanks fora de campo, o Warzone semanal, o "超频" dos bosses do Cage e o pity de arma. Quando uma regra daqui divergir de lá, vale o aviso mais recente; para o que o site mostra hoje, vale o Global.

## Fontes

| Sigla | Fonte | Data |
|---|---|---|
| BW-入门 | wiki.biligame.com/zspms, "战双基础入门" (Introdução) | 2021-09-21 |
| BW-回球 | wiki.biligame.com/zspms, "〔基础知识〕战双回球机制与延伸技巧" (geração de orbes) | 2020-12-07 |
| BW-防御 | wiki.biligame.com/zspms, "【基础必看】从意识讲解防御、抗性、减免是什么？" (DEF, resistência, redução) | 2020-11-28 |
| TT-伤害 | taptap.cn/moment/641553019611123212, "战双伤害机制讲解" | 2025-02-19 |
| ALI-谐振 | m.ali213.net/news/gl2606/1786843.html, "战双帕弥什谐振觉醒系统介绍" (agregador de notícias) | 2026-06-29 |
| HX | api.huaxu.app (dados do jogo servidos pelo Huaxu, servidor NA) | consultado 2026-11-18 |
| SITE | textos de classe e skills em `data/skills-data.js` (vindos da wiki Gray Ravens / Huaxu) | atual |
| NOTAS | notas de patch do Discord, resumidas em `calculo-de-dano.md` | 2023-12 → 2026-11 |
| UIH | imagens de ajuda do jogo global ("Image Guide"), assets.huaxu.app/browse/glb/image/uihelp/ (prefixo do arquivo entre parênteses) | consultado 2026-11-26 |
| GR-G | grayravens.com/wiki/Guides e subpáginas (data de cada uma na seção "Guias da Gray Ravens") | lido 2026-11-28 |

## Glossário CN ↔ EN

| Chinês | Inglês (jogo global) | Nota |
|---|---|---|
| 信号球 / 消球 | Signal Orb / Ping | 单消/双消/三消 = 1/2/3-Ping |
| 必杀技 | Signature Move | |
| 核心被动 | Core Passive | |
| 换人 / 入场技 | Switch / QTE de entrada | |
| 闪避值 | Dodge gauge | |
| 极限闪避 / 超算空间 | Perfect dodge / Matrix | |
| 意识 | Memory | 共鸣 = Resonance; 超频 = Overclock |
| 武器共鸣 | Weapon Resonance | |
| 谐振 / 谐振觉醒 | Weapon Harmony / Harmony Awakening | |
| 跃升 | Leap | |
| 辅助机 | C.U.B. | |
| 属性 / 物理 | Elemental / Physical | |
| 引燃 · 等离子 · 冰晶(覆冰) · 极限斩 · 暗流(黯衍) | Ignition · Plasma Beam · Glaciation · Ultima Slash · Darkflow | Efeitos derivados; termos CN variam por fonte |
| 防御 · 抗性 · 减免 | DEF · Resistance · DMG Reduction | |
| 易伤 | Vulnerability ("DMG Taken ↑") | |
| 黄条 | Barra amarela (armadura) | |
| 装甲型 | Tank | |

## Combate

**Orbes (BW-入门, BW-回球).**
- Ataque básico gera orbes aleatórios: 1 a cada 1,5 s de ataque contínuo; quase todo personagem gera 2 por combo completo de básico (exceção citada: Veritas). Guarda até 16, mostra 8.
- Orbes da mesma cor lado a lado somem juntos: 1/2/3-Ping. 3-Ping costuma dar o maior efeito e alimenta o Core Passive da maioria.
- Com 4 iguais seguidas, tocar a da **esquerda** consome só 1 e guarda 3.
- Outras fontes de orbes: troca de personagem (4 orbes na entrada; 7 com o personagem no máximo), ressonância do slot 2 de arma 6★, 4 peças de Bathlon, 4 peças de Hanna, Ultima Awaken (lista de 2020).

**Signature (BW-入门).** Barra de energia, em geral 120. Cada golpe de básico dá 1; Ping de 1/2/3 orbes dá 3/7/12. Os textos do site confirmam a mesma escala em vários kits ("gains 0 / 3 / 7 / 12 Signature Energy", Leia: Fortunaster).

**Esquiva e Matrix (BW-入门).**
- Barra de esquiva: recupera 80/s, +500 ao entrar em campo, cada esquiva gasta 250. Abaixo de 250, a barra fica vermelha e trava 2,5 s. Teto 1000 (corpo a corpo) ou 800 (à distância). Depois de 2 esquivas seguidas há 0,5 s sem esquiva.
- Esquiva é invencível e interrompe tudo, menos a Signature.
- Esquiva no último instante abre o Matrix (desacelera inimigos). Dentro dele, um Ping de 1 orbe piscando conta como 3-Ping. Recarga de 12 s **por personagem** (trocar permite abrir de novo). 4 peças de Hanna/Aife abrem Matrix com recarga própria.

**Troca (BW-入门).** Quem sai fica 15 s sem poder voltar; quem entra usa o golpe de entrada se houver inimigo ao alcance. Quem sai tem 2 s de super armadura.

**QTE (BW-入门, GR-G).** Recarga de 8 s; acionado pelo retrato do aliado. Fica disponível quando quem está em campo faz um 3-Ping da cor escolhida para aquele aliado na tela de time (o retrato pisca). Durante o QTE o aliado é imune a dano e pode receber cura. Detalhes de Da Vinci e "Double QTE" na seção "Guias da Gray Ravens".

**Recarga do Matrix: 12 s** (padrão). Testado no jogo pelo usuário em 2026-11-28, igual ao BW-入门. O glossário da Gray Ravens (2024-01) diz 15 s e está errado.

## Energia e efeitos derivados

- Seis energias: Physical, Fire, Ice, Lightning, Dark, Nihil (grayravens.com/wiki/Energy, 2024-12-16).
- Cada energia tem um efeito derivado: Ultima Slash (Physical), Ignition (Fire), Glaciation (Ice), Plasma Beam (Lightning), Darkflow (Dark), Disruption (Nihil). Efeitos especiais: Raydiance (Lightning) e Disruption (Nihil). Fonte: tela "DMG Boost Description" do jogo (prints do usuário, ver `calculo-de-dano.md`).
- O efeito de um frame nem sempre é o "natural" do elemento (Selena: Physical + Glaciation; Vera: Fire + Darkflow; Helentine: Lightning + Glaciation). Fonte: NOTAS.
- Com mais de um efeito no time, o jogador escolhe qual ativa (NOTAS, 2025-02-18).
- Dano de efeito usa Effect Resistance / Effect DMG Boost e **não** sofre Energy Weakness; dano de energia sofre Energy Resistance, Energy DMG Boost e Energy Weakness. Raydiance sofre os três conjuntos (Lightning, Plasma Beam, Raydiance). Fonte: tela oficial (prints do usuário).
- **Sem fonte:** a fórmula numérica do dano de efeito. Nenhuma página (EN, CN ou JP) que achei a publica.

## Classes (texto do jogo, SITE)

| Classe | Passiva |
|---|---|
| Attacker | Extra DMG Bonus +20%. |
| Tank | Ataques reduzem o Extra DMG Reduction do alvo em 20% por 5 s. |
| Breaker | Igual ao Tank (−20% por 5 s); quando qualquer membro aciona Matrix, ganha Hypermatrix Deduction por 4 s e o efeito sobe para 30% se vier de um Breaker Omniframe. |
| Support | Cura +20%. |
| Amplifier | Quem entra em campo ganha +10% ATK e +10% de dano do elemento do Amplifier por 10 s. |
| Overlinker | Quem entra ganha +20% ATK e +20% de dano do tipo do Overlinker por 10 s. Se o time tem só um entre Support/Amplifier/Overlinker, acionar Matrix dá Overlink Ascension por 4 s (+25% de dano do elemento para o time). Texto de Adelyde: Anabasis. |
| Vanguard | Ao entrar: +20% Extra DMG Bonus e escudo de 20% do HP máximo por 10 s. |
| Annihilator | Extra DMG Bonus +20%; reduções de resistência e aumentos de dano de qualquer membro valem para todos os elementos. |
| Observer | Copia a classe conforme as Observation Notes (Tank, Breaker, Amplifier, Overlinker). Texto de Ishmael: Parhelion. |

Datas de entrada (NOTAS): Breaker 2026-01-30, Overlinker 2026-09-22.

## Dano em uma linha

Fatores multiplicam entre si; bônus do mesmo fator somam; o mesmo efeito (mesmo nome) não acumula, só renova a duração (BW-防御, TT-伤害). Detalhes e números em `calculo-de-dano.md`. Pontos que valem lembrar fora do cálculo:
- Dano elemental ignora os 20% de redução da barra amarela; o físico não (TT-伤害).
- Resistência elemental pode ficar negativa com reduções suficientes, o que vira aumento de dano (TT-伤害).
- "Vulnerabilidade" (易伤) entra no mesmo fator da redução de dano do alvo: `(1 − redução + vulnerabilidade)` (TT-伤害).
- Variação física de ±5% foi removida em 2026-08-17 (NOTAS); fontes anteriores ainda a citam.

## Sistemas de equipamento

- **Memórias:** conjunto de 2 e 4 peças (6 slots: 4 de um set + 2 de outro é o padrão do site). Ressonância de memória (Upper e Bottom) e Overclock (超频, sistema de 2020; ver artigo "超频共振" na BW). Os textos de memória **não têm cor** no jogo (HX).
- **Armas:** 6★ com ressonância de arma (3 slots; listas por classe em `editor.js`/`server/team.js`). Ressonâncias pintam só o nome do status (ex.: "Corrosion", Domain Deconstruction) (HX).
- **Weapon Harmony / Harmony Awakening (谐振 / 谐振觉醒):** Harmony é o nível base da arma exclusiva; o Awakening (desde o patch "孑念空行", 2026-06/07) abre 6 nós extras com passiva nova e, completo, **+1 em todas as skills**. Primeira arma: Orpheus' Lullaby (Selena: Pianissimo); custa 50 "Harmony Amplifiers", obtidos de graça em um modo bissemanal. Independente do Leap (ALI-谐振; NOTAS confirma a lista de armas cobertas).
- **Leap (跃升):** reforço do próprio frame (novas skills e reformulação), liberado por frame em ondas por ano de lançamento (ALI-谐振). No site: 60 frames com "Leap Skill" em `skills-data.js`.
- **C.U.B.:** ataque próprio com escala por nível; valores aparecem em vermelho próprio no jogo (`#FF6347`, HX).

## Detalhes das telas de ajuda (UIH)

Só o que acrescenta ao que está acima. Exemplos de valores nas imagens são de tela de teste e não valem como dado.

**Construct (`uihelpcharacter`, `uicharactersystemv2p`).**
- Ranks B / A / S / SS / SSS / SSS+. Cada rank menos o SSS+ tem 10 fases (nós de chip); a fase custa shards do próprio frame. Nó normal dá status; nó especial dá status e destrava melhoria de skill. Todo frame chega a SSS+.
- Skills na tela: Basic Skill (básico e orbes), Special Skill (Core Passive, Signature, QTE), Common Effect (Leader Skill, Class Skill, Ultima Awaken), Evolution Effect (efeitos de rank) e a aba Leap/Uniframe.
- Awaken (coloração, Novice → Elementary...): 4 vezes por frame, com nível e BP mínimos; dá aparência, não poder.
- **Leap (Omniframe):** cada Leap Skill sobe de nível com itens e Cogs (exige o frame no nível 80) e ganha efeitos extras no **Lv.9 e no Lv.18**.
- **Uniframe Skill:** o análogo do Leap para Uniframes. Destrava **Speed Attacks** (segurar esquiva gasta Dodge Value; esquivar de um All-out Attack solta um contra-ataque) e **Finishing Moves**, ligados a uma **Finisher Gauge**; também melhoram em certos níveis (ex.: Lv.9 enche a gauge 10% mais rápido). Exige Commandant Lv.52.

**Arma (`uihelparmsnew`).**
- Overclock ao chegar no nível máximo: volta ao Lv.1 com teto e crescimento maiores, mantendo os status atuais. Não muda as estrelas.
- Ressonância 5★: 2 conjuntos de status base, vale para qualquer personagem. Ressonância 6★: uma skill de arma específica, **presa ao personagem escolhido** (só ativa nele). Custa uma arma da mesma raridade. Ressonar em slot ocupado substitui a skill.
- **Harmony** (6★, Commandant Lv.80). Lv.1 "Harmony Absorption": escolhe e prende 1 set de memória que ganha **+2 peças** quando o personagem usa essa arma (ex.: 2+2+2 vira 4+2+2). Trocar o set depois não custa de novo.

**Memória (`uihelpwafernew`).**
- Overclock igual ao da arma. Ressonância 5★: +2 status aleatórios. Ressonância 6★: 1 skill aleatória do pool, **presa ao personagem**; o nível da skill acumula; custa 1 peça do mesmo set.
- **Hypertune** (6★, nível máximo e ressonância destravada): bônus fixo de status, só para o personagem preso (exemplo da tela: HP +17,5%, CRIT +12,5% da memória). Num personagem não preso, nem a ressonância nem o Hypertune funcionam.

**C.U.B. (`uihelppartner`).**
- Cada membro leva 1 CUB. **O elemento da skill ativa é sempre o do portador** e não pode ser trocado (Shimmer em Lucia: Plume vira Ice). Todas as ativas dividem o mesmo nível.
- Ativa: usada à mão em batalha, em geral depois de pingar N orbes (ex.: 6). Passivas: slots dependem da qualidade (S → SS passa de 2 para 3); todas vêm destravadas e são trocáveis antes da luta.
- Evolve: consumir CUBs iguais soma Evolve Value; cheio, sobe a qualidade. Overclock no nível máximo, como armas.

**Modos fixos.**
- **Phantom Pain Cage (`uihelpbosssingle`):** chefes trocam toda semana, 3 tentativas por dia. Zonas Advanced (Lv 80–120) e Ultimate (1.000.000 de Progress na Advanced; a escolha vale pela semana inteira). Cada chefe tem 3 dificuldades e um teto de Progress; Progress vem do dano, do tempo restante e do HP restante. **Cada frame tem 3 de Stamina por temporada**, e salvar o resultado gasta Stamina. Auto-clear dá 80% do recorde. Intensive Battle abre com 1.800.000 de Progress total: afixos semanais, conta a soma das 2 melhores fases. Na Ultimate, cada chefe tem um "battle period" próprio.
- **War Zone (`uiarenanewhelp`):** semanal (luta a partir de segunda 07:00 UTC, apuração domingo 20:00 UTC). Grupos de força parecida; graus Elite → Leader → Hero → Legend, com zonas de promoção e rebaixamento. Cada área tem um Environment Affix e uma **Full-Realm Support** para frames específicos (ex.: Nihil DMG +60% por 8 s depois da Signature). Hero ou mais destrava a Entropic Distortion, onde se escolhe o afixo.
- **Clash Reflection (Transfinite, `uihelptransfinite`):** lutas seguidas com HP e energia do time **levados de uma luta para a próxima**; o time não muda depois de começar. High Power Zone (Lv 90–120) e Low Power Zone; Spill Point (zonas que não resetam, só conquistas).
- **Babel Tower (`uihelpbabeltower`):** 3 fases, até 3 times por fase, e os personagens ficam presos ao time que venceu. 5 dificuldades com coeficiente (1,3 / 1,6 / 1,9 / 2,2...). Afixos aumentam a pontuação (1 por tipo). Support Points compram buffs como "Dark Mark" (Dark Resistance dos inimigos −20%).
- **Norman Revival Plan (`uistronghold`):** rodadas de 14 dias, minas com vários times lutando ao mesmo tempo (Team Preset); Connect Stage remove afixos do Deep Hive.
- **Extremis Collaboration (`uihelpmultidim`):** co-op por classe (Attacker/Uniframe, Tank, Support/Amplifier), com skills ativas de classe e efeitos de FEVER diferentes por classe.
- **Arcade Anima (`uihelpcharactertower`):** Heart-Lock Trial por frame; Origins Contract (6 objetivos) dá bônus maiores no Heart-Lock Challenge.

Não lidos ou fora do escopo: eventos que vêm e vão (Special Dispatch, Deep Blue Warzone, Stellar Witching Hour, Infinity Algorithm), guilda, dormitório, mentor, e os grupos com texto cifrado ou só em CN/KR/JP (`uinewweaponoverrun`, `uihelpreform`, `uihelpuisoloreform`, `uiscoretowerhelp`, `uihelpguildwar`).

## Guias da Gray Ravens (GR-G)

Lido em 2026-11-28 a partir de grayravens.com/wiki/Guides. A maioria das páginas é antiga; a data de cada uma vai entre parênteses. Fórmula de dano ("Damage Details") já está em `calculo-de-dano.md`. Não li: dormitório, Interludes, Operation Guardians e merch.

**Memórias, do Beginner's Guide (2024-10).**
- **Posição importa:** slots 1/2/3 (linha de cima) dão HP e CRIT; 4/5/6 (linha de baixo) dão ATK e DEF. Na mesma linha, os slots são iguais entre si. Como cada memória tem status próprios, a escolha da linha muda uns 10 de ATK; o padrão é a 6★ embaixo e a 5★ em cima.
- Conjuntos: 2, 4 e 6 peças (6 peças é quase sempre de Uniframe). Omniframe usa 4+2; Uniframe, 6.
- 5★ que valem guardar porque somam com a versão 6★: 2 peças de Richelieu, Samantha, Gloria, Voltaire e Lantern Festival: Reunion.
- **Hypertune:** sobe HP/CRIT (linha de cima) ou ATK/DEF (linha de baixo), exige ressonância e usa Hypertune Crystal α/β. Vale só para o personagem da ressonância, mas **continua na memória se ela for ressonada para outro personagem**, sem gastar o material de novo.
- **Infinitas** (desde o patch da Ayla: Kaleido): exige os 12 Hypertunes. Deixa escolher a cor do 3-Ping inicial do Ultima Awakening. No Sequence Pact, cada Hypertune dá +1% de Extra DMG Bonus (até 12%) ao personagem colocado em um nó.
- "Memory USB" (6★ Memory Resonance Material Pick): escolhe a ressonância em vez de sortear. Vem da loja da War Zone (2 por mês, 800 + 1.200 de influência).
- Einsteina não age em QTE que não causa dano. Shakespeare e Chen Jiyuan 4 peças reduzem resistência com qualquer tipo de dano; até "Polaris Bond" era chance por acerto, depois passou a ser sempre.
- **Da Vinci 4 peças (texto global):** "When QTE is triggered, triggers another character's QTE. 8s cooldown. If there are 3 characters on the field, ATK is increased by 20%." O de 2 peças dá ATK +10% (War Zone Guide). Antes de "Polaris Bond" o +20% durava só enquanto os três estavam em campo; depois virou um buff de 2 s que a Time Lag Calculation (parada de tempo) congela.
- **Guinevere e Philip II 4 peças:** o drone de cura carrega depois de curar 5 entidades, somadas entre curas. Clones e invocações contam (clones do Lee: Hyperreal, Twilight Matrices e Co-Bot do No.21: XXI). O drone cura 2%/s e dá +15% de ATK físico/elemental por 5 s, com recarga de 12 s. A parada de tempo não congela o drone, mas o buff dura até ela acabar.

**Times e investimento (Beginner's Guide).**
- Time padrão: um elemento só, com 1 Attacker (DPS principal), 1 Tank (sub-DPS e redução de resistência) e 1 Support/Amplifier.
- Leader Skill vale para o time todo. O "Starter" (quem entra primeiro) é quem aplica um buff/debuff logo de cara ou tem avanço até o inimigo; costuma sair cedo.
- Investimento mínimo: Tank leva a Class Skill ao máximo (age dentro e fora de campo); Support só QTE e Class Skill.
- "SS3" = rank SS + 3 nós para o SSS (10 nós entre ranks). SS de graça custa 500 Phantom Pain Scars (S Omniframe) ou 3.360 United Achievement Points (Uniframe).
- Custo para maximizar: personagem 4.595.500 Cogs e 355 Skill Points; Leap 5.175.000 Cogs, 2.025 Leap Wafer Chips e 180 Skill Points; técnicas de Uniframe 3.740.000 Cogs e 280 Skill Points; CUB 605.000 Cogs e 1.440 Support Skill Components (240 por skill).
- Banners: Themed (estreia) 60 de garantia com 100% no alvo; versões "Fate" têm taxa base maior e garantia flutuante de 80 a 100; Arrival tem 70% no alvo; Wishing e Anniversary deixam escolher frames antigos. A Omniframe: garantia de 10 (100% na estreia). Uniframe: 10. Arma alvo: 30, 80% no alvo, **sem** garantia do alvo. CUB: 20. A garantia passa para o próximo banner do mesmo tipo.
- Renda (2024-10): 1.210 Black Cards por semana, 500 por manutenção de patch, ~300 por capítulo de história e 150/180/400 por Norman. Pode servir para conferir `data/calculator-data.js`.

**War Zone (War Zone Guide, 2025-02).**
- Desde "The Long Goodbye": um ciclo por semana com 2 zonas; Hero e Legend têm uma 3ª zona com 2 ambientes (vale a maior nota). Cada zona tem sua Full-Realm Support ("Weather"). Desde "Sands of Wrath", time de elemento diferente do ambiente perde muito dano.
- Trocar de personagem dá 4 orbes e renova o buff do Amplifier (10 s, sem outra forma de renovar). Redução de resistência **não passa de uma onda para a outra**.
- Parte dos efeitos de redução contínua fora de campo não age durante a parada de tempo: War Flag da Vera: Garnet, Missile Support da Nanami: Starfarer e Thermal Field da Karenina: Scire. QTE feito durante a parada de tempo age. Searing Bulwark (Watanabe: Epitaph + Alphonse 4), Moonsong Realm (Hanying: Solacetune + Chang Wuzi 4) e Frostbound Zone (Wanshi: Lucid Dreamer + Liston 4) não têm essa ressalva.
- Uso principal de Da Vinci 4 na War Zone: repetir o QTE do Tank para aplicar a redução de novo em cada onda.
- Técnicas: "Basic Weaving" (o jogo confere o básico a cada ~1 s para gerar orbe, então dá para intercalar outras ações) e "SP Delay" (bug: 3-Ping junto com a Signature faz sobrar energia).

**Norman Revival Plan (guia, 2024-12).** Cada mina dá +30% de dano a um elemento ("Site Bonus"). Antes da luta escolhe-se um Energy Field e um Energy Module (buffs; o guia recomenda um par por elemento). Electricity compra Add-ons; só a Electricity gasta no Deep Hive conta para as missões de desafio. Dá para pegar um Support Character emprestado da guilda. Desafiando um time por vez, dá para trocar memórias, CUB e arma entre as fases, então o mesmo Da Vinci serve a vários times.

**Cursed Waves (2026-07).** Roguelite permanente; recebeu conteúdo novo até "Sands of Wrath" (5º final). Recruta qualquer personagem que não seja de colaboração, até a Lamia: Lost Lullaby (nada a partir do Watanabe: Epitaph). Personagem que o jogador não tem entra como teste: Lv.80, Ultima Awakening, memórias e arma de assinatura 6★, **sem Leap**. Personagem que o jogador tem usa o equipamento da conta. Os "Bonds" (buffs por elemento ou grupo de personagens) são exclusivos do modo.

**Ressonância de memória (Memory Resonance, 2023-12).**
- Alimento: qualquer memória com o **mesmo nome**, de qualquer slot (1 a 6). Cada memória tem 2 slots de ressonância; o resultado é aleatório.
- 6★: cada slot tem 4 opções comuns aos dois e 4 exclusivas.
  - Comuns: Tactical Adjustment (HP +75, ATK +15), Precision Action (HP +75, CRIT +15), Enhanced Power (ATK +15, DEF +23), Precision Attack (ATK +15, CRIT +15).
  - Slot de cima: nível +1 de Red Orb, Yellow Orb, Blue Orb ou Basic Attack.
  - Slot de baixo: nível +1 de Signature Move, QTE, Core Passive ou Class Skill.
- 5★: os dois slots tiram 1 de 4 pares de status, versões "Basic" das comuns (HP +50/ATK +10, HP +50/CRIT +10, ATK +10/DEF +15, ATK +10/CRIT +10).

**Ultima Awakening (2024-03).** Exige o membro no Lv.65, 5.000 BP e **12 ressonâncias 6★ equipadas** (as de arma 6★ contam). Dá 3 orbes no início da batalha, retrato novo e um anel cosmético. Fica em Train → Level up → Awaken.

**Evolução e shards (Evolution, 2025-06).**
- Shards por nó: **3** de S a SS, **9** de SS a SSS, **18** de SSS a SSS+. Do S ao SSS+: 30 + 90 + 180 = 300 shards.
- Cópia repetida: 30 Inver-Shards para frame Rank S, 18 para Rank A (confirmado pelo usuário, 2026-12). Os Inver-Shards até o SSS+ são os mesmos para todo frame; só muda quanto cada cópia dá. Frames Rank A também estão na loja do Pain Cage, mas não compensa gastar Phantom Pain Scars neles (usuário, 2026-12).
- Lojas: 30 shards de S Omniframe com Phantom Pain Scars (loja da Pain Cage) e 30 de Uniframe na loja da guilda, ou seja, SS de graça. O A Omniframe estreante tem 30 shards na loja do evento.
- **Passivas intermediárias** (todo frame depois de "A New Divide", primeiro Karenina: Scire): rank + nós, como S5 (rank S com 5 nós = 15 shards), SS3, SSS3 e SSS6. A tabela da página para S Omniframe usa S5 → SS → SS3 → SSS → SSS3 → SSS6 → SSS+.
- Custo em Black Cards com a garantia máxima (tabela da wiki): S Omniframe 15.000 por cópia, 11 cópias até SSS+ (165.000; 150.000 com os shards da Pain Cage). S Uniframe 2.500 por cópia, 18 cópias até SSS+. A Omniframe 2.500 por cópia.

**QTE, Da Vinci e redução de resistência (Combat Guide, 2022-06; Glossary, 2024-01).**
- Da Vinci 4 peças: vai em um personagem que fica fora de campo; ativa com o QTE dele, e esse QTE libera de novo o QTE do outro aliado. O ganho vem de ter os dois aliados em campo ao mesmo tempo.
- "Double QTE": QTE de quem **não** tem Da Vinci, esperar sair de campo, QTE de quem tem Da Vinci, e então o primeiro QTE de novo.
- Catherine e Voltaire reduzem DEF física; Einsteina e Gloria reduzem resistência elemental. Gloria reduz todas. Einsteina reduz só a do elemento do dano de QTE/3-Ping do portador e não age se o QTE for físico (exemplo: Karenina: Blast). **Antigo:** os efeitos de conjunto mudaram no patch "Polaris Bond" (ver abaixo); confira o texto atual em `data/assets-data.js` antes de usar.

**Weapon Harmony (Weapon Harmony Guide, 2025-03).** Página de prioridades do meta por patch ("Everglowing Justice" a "Shaper's Ripples"), não de regras. Coisas que valem fora do meta:
- O Harmony base gasta **Harmony Accelerator**, de obtenção limitada por tempo. (O Awakening de 2026 usa outro item, ver "Sistemas de equipamento".)
- Exemplos reais de 4+2+2: Rigor com Da Vinci 4 + Voltaire 2 + Catherine 2; Stigmata com Patton 4 + Darwin 2 + Catherine 2; Solacetune e Pyroath com dois conjuntos de 4. O Team Builder já cobre isso com o campo "Weapon Harmony" (`wh` no `editor.js`), que escolhe o conjunto que ganha +2 peças.
- Os efeitos de conjunto de memória foram reformulados no patch "Polaris Bond" (Qu: Shukra); Patton 4 ficou bem mais forte.

**Lista de buffs e debuffs (Buff List, 2022-06).** Afixos de inimigos e de modos, quase todos em 3 níveis. Fraqueza a um elemento: +30/45/60% de dano daquele tipo. "Fear": −40% de resistência a um elemento; "Proof": +20%. Fused Armor: −50% de Extra DMG Reduction contra dano de Tank. Penetration: −3/4/5% de todas as resistências por acerto, até 10 pilhas. Serve para entender afixos da Pain Cage e da War Zone; os nomes atuais podem ter mudado.

## Cores do texto no jogo (HX)

Ver [cores-texto.md](cores-texto.md). Resumo: vermelho `#D91414` para valores e termos de mecânica; azul `#0F70BC` para a condição de um golpe ("Ping Yellow Orb") e passivas por nível; cinza `#645F5D` para texto de nível ainda não alcançado; CUB usa `#FF6347` nos valores.

## Lacunas (sem fonte)

- Fórmula do dano de efeito (Ignition etc.) e como Effect Resistance se compara com a resistência elemental.
- Regras atuais de geração de orbes para frames novos (as fontes são de 2020–21).
- Valores de DEF/resistência dos chefes atuais (só há medições de 2021).
- Custo e efeito de cada nó do Harmony Awakening para armas além da primeira.

## Modos recorrentes e recompensas únicas (páginas /modes e /one-time)

Dados em `data/modes-data.js` (conferidos em 2026-11-28, patch A Comet's Afterglow). Nada inventado: o que nenhuma fonte confirma fica fora ou como `null` ("?" no site).

Fontes:
- Regras de cada modo: wiki GRAY RAVENS, páginas War_Zone (atualizada em Soaring Beyond), Phantom_Pain_Cage e /Bosses, Clash_Reflection, Norman_Revival_Plan e /Guide (atualizada em Polaris Bond). A wiki lista recompensas base (1x); o Global paga 2x ou 3x enquanto alcança o CN.
- Full-Realm Support do Warzone: planilha "PGR INFO", aba `Warzone area and effects` (23 linhas; texto revisado: "gaoms" → "gain", "Nirvatia:Dirge", "by 10 for 8s" → "by 10% for 8s", asterisco do Wanshi).
- Zonas do Warzone (`WARZONE_ZONES`): histórico de rotações do Huaxu (servidor NA, grupo 16 = Legend, o único com a Entropic Distortion), rotações 246 a 469, de 2023-11-16 a 2026-11-23. A página pública `https://huaxu.app/na/warzone/<rotação>/<grupo>` traz os dados de `https://api.huaxu.app/servers/na/warzone/<rotação>/<grupo>`. Estreias: Nihil Floating Platform 2025-01-16; Entropic Distortion 2025-02-17; Diffraction Void (área Nihil só da Entropic) 2025-02-24; Shattered Peak 04-07 e Vortex Barrier 04-14; Gelid Tower 06-30; Molten Chasm 08-11; Shadowed Rift 11-17; Loop of Fire 2026-01-05 (nenhuma nota oficial a cita). As cinco primeiras áreas já existiam quando o registro começa e também entram na Entropic; Nihil Floating Platform nunca entra. Na Entropic, os dois suportes da semana não seguem o elemento das áreas (ex.: Nightbound Engraving com Machine Factory e Molten Chasm), por isso o site não liga suporte a área só-Entropic. O texto de cada área é o do jogo hoje (o "+30%" da wiki é antigo). Suportes vistos no Huaxu e fora da planilha: Lucky Show Hand, Rapid Unsheathe, Stellar Blaze, Electro Overflow e os genéricos antigos (Fiery Blossom, Nightflyer's Tap, Abrupt Blizzard etc.).
- Chefes e pontos do PPC: planilha "Ultimate Phantom Pain Cage", abas `Boss Data` e `Scoring 2` (0 a 60 s; a aba acaba aí). Nomes pela wiki: "Powered" → Falling Star: Powered, "Mozano" → Madam Monzano, nomes entre aspas ("Shorthalt", "Gwynplaine", "The Emperor"); afixos pela wiki (Plasmatic Corruption, Fragile Carapace, Icy Erosion). Test e Elite saíram em Stars Ensnared (wiki), mas ficam no seletor marcados como "removed".
- One-Time: planilha "PGR INFO", abas `Main` e `Special Challenge`; Novice Missions da wiki (Beginner's Guide); "Story missions", "Thunderbolt Tutorial" e "Celica's Class" da tabela One-time BC do "PGR-Global BC Planner" (.xlsx no Drive). Correções: "Awakenig" → Awakening, "Gerivaor" → Geiravor, "Teste Area" → Test Area, "Scilian" → Sicilian.
- Ícones: banners do Warzone (`uiarena/arenazqpt1`), Clash Reflection (`uitransfinite/uitransfiniteloadingbg`) e NRP (`uistronghold/uistrongholdbgmain`) do assets.huaxu.app; o resto reaproveita `assets/calculator/mode-*.png`, `assets/energy-type/` e `assets/effects/`.

Pendências:
- Main Story: capítulos 43 e 44 não estão na planilha (o BC Planner conta 450 BC para Gyre 42-44).
- Diferenças entre as fontes, citadas nas notas da página: Extra Story (2.200 na PGR INFO, 2.230 no BC Planner), Journal of Promise (1.400 contra 1.600: faltam dois), Memory Rescue (450 contra 500), Event Record (240 contra 180 BC), Lightning and Thunder (270 tickets + 630 vouchers contra 750 tickets), Novice Missions (a wiki diz 2.500, a lista soma 2.600).
- Golden Vortex: a planilha chama duas regiões de "Weaved Destiny"; conferir o nome da quarta.
- "Goal Missions" (2.500 BC no BC Planner) ficou fora: pode ser o mesmo que as Novice Missions.
- Tipo de ticket: Arcade Anima, Circuit Connect e Lightning and Thunder contam como Event Construct R&D Tickets (o BC Planner diz isso); o site os mostra com a arte "Limited" da Planner.
- PPC: o jogo não tem mais grupos de chefes (α/β/γ) desde um patch não registrado aqui (usuário, 2026-12-03); os grupos da planilha ficaram fora do site. Os três chefes da semana são sorteados do pool, sem repetir.
- PPC, prints do jogo (Global, 2026-12-03): o Boss Codex tem 14 chefes em "Current Threats" (o pool) e 25 em "Ultimate Zone" (os que saíram). Primal Projection, Lamia e Hamlet estão entre os que saíram. Retratos: `glb/image/uifubenbosssingle/bosssingletab<n>` do Huaxu (37 a 54 são o pool; 2, 5, 7, 9, 13, 14 e 43 não aparecem no Codex). Cartão do menu: `glb/image/uifubenchallengebanner/uifubenchallengechapter02`.
- PPC, progresso: o Progress de um chefe é a soma das três dificuldades (no Ultimate, até 93.000 + 186.000 + 372.000 = 651.000), e o da semana soma os três chefes. Recompensas semanais do Ultimate (10 marcos, de 50.000 a 1.850.000) e as 5 conquistas por chefe ("Ultimate - <chefe> Challenge I a V", iguais para todos, confirmado pelo usuário) vêm dos prints; os nomes dos itens, da wiki. A wiki ainda tem 1.500.000 onde o jogo tem 1.550.000, e quantidades menores (a base sem o multiplicador da sincronização).
- PPC: Auto Clear funciona no Knight e no Chaos, nunca no Hell, e dá a maior pontuação já feita naquela dificuldade, gastando o AP dos Constructs (usuário, 2026-12-03; a wiki ainda diz só Knight e 80%). "3/6" na tela do chefe: o que é o 6 não foi confirmado. Time com 1 a 3 Constructs ("Min unit: 1").
- PPC, pendências: recompensas semanais das zonas Basic, Intermediate e Advanced; ícones dos títulos (Cage Fighter, Caged Beast, Chief's Measure) e do Inver-Shard - Storm, que aparecem só pelo nome.
- Warzone: os nomes dos graus de cada tabela de corte e o mapa de cada arte de zona (`arenazqpt1-6`) e de suporte (`uiarenabufficon*`) do Huaxu não foram confirmados, então ficaram fora.
- NRP: a wiki dá dois limites de BP diferentes para Stratum e Bollie Mine (tabelas diferentes da mesma página); o site não mostra BP.
- A planilha NRP (aba RESUME) usa ícones como rótulo e não foi usada.

**Norman Revival Plan no jogo (Global, Pioneer, conferido em 2026-12-03 por prints do usuário).** Difere da wiki (Polaris Bond): só 6 Energy Fields (Constrict, Recovery, Gravity, Matrix, Camouflage, Turbulence; Rip e Preparation saíram), Constrict atordoa por 3s, Southern Mine usa 1 time por fase. Battery recomendado/limite: Southern 250/500, Groening 250/1000, Stratum 50/1000, Bollie 50/1500, Cloud Island —/600, Abyssal —/800. Perfect Tactics: 3500/3500/4000/5000/6000/8000 BP. Ore Shop: peça de C.U.B. A custa 50.000; S custa 200.000, as 60 primeiras a 100.000 (−50%), mais 90 a 130.000 (−35%), depois não confirmado. **Os afixos das fases mudam a cada ciclo:** os de `NRP_DATA` são do ciclo aberto em 2026-11-26 e ainda precisam de outra fonte; a página avisa quando o ciclo atual é outro. Regular Battle continua só pela wiki. Ícones: `atlas/uistronghold` (`iconsufu` Constrict, `iconfusu` Recovery, `iconyinli` Gravity, `iconchaosuan` Matrix, `iconmicai` Camouflage, `iconwenliu` Turbulence, `iconjifa`/`iconshoushu`/`icondaoliu` os módulos, `iconmineral` Tantalum Ore); card do menu Challenge: `image/uifubenchallengebanner/uifubenchallengechapter10.png`.

Evolução de C.U.B. S-rank (o usuário, no jogo, 2026-12-03): S → SS custa 60 Booster Structural Parts, e as cotas com desconto da Ore Shop (60 a 50%, depois 90 a 35%, e daí em diante preço cheio, 200.000) valem para cada C.U.B. SS → SSS custa 90 e SSS → SSS+ custa 180: é o "Evolve Value" da tela de Evolução (30/90 no SS, 120/180 no SSS; o usuário, no jogo, 2026-12-03), um ponto por peça (`shop.evolve` em `NRP_DATA`). Total de S a SSS+: 330 peças. Ícone do Star of Revival (moldura 5★): `Item-StarofRevival.png` da GRAY RAVENS.
