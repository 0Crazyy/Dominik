# Mecânicas do Punishing: Gray Raven (referência para o site)

Pesquisa de 2026-11-18. Cada item cita a fonte e a data da página. O que não tem fonte fica marcado **sem fonte**. Datas antigas importam: o jogo mudou muito desde 2021 (efeitos derivados, classes novas, remoção da variação de dano em 2026-08-17).

Fórmula de dano e números de alvo ficam em [calculo-de-dano.md](calculo-de-dano.md); aqui fica o funcionamento do combate e dos sistemas.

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

**QTE (BW-入门).** Recarga de 8 s; acionado pelo retrato do aliado.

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

## Cores do texto no jogo (HX)

Ver [cores-texto.md](cores-texto.md). Resumo: vermelho `#D91414` para valores e termos de mecânica; azul `#0F70BC` para a condição de um golpe ("Ping Yellow Orb") e passivas por nível; cinza `#645F5D` para texto de nível ainda não alcançado; CUB usa `#FF6347` nos valores.

## Lacunas (sem fonte)

- Fórmula do dano de efeito (Ignition etc.) e como Effect Resistance se compara com a resistência elemental.
- Regras atuais de geração de orbes para frames novos (as fontes são de 2020–21).
- Valores de DEF/resistência dos chefes atuais (só há medições de 2021).
- Custo e efeito de cada nó do Harmony Awakening para armas além da primeira.
