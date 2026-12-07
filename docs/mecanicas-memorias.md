# Memórias × habilidades: o que cada build realmente aproveita

Piloto: **Liv: Limpidity**. Escrito em 2026-12-07. Fica fora do deploy.

## Como ler

| Marca | Significa |
|---|---|
| **[TEXTO]** | Comprovada pelo texto do jogo que está no site (`data/`). Prova que a sinergia existe, **não** quanto dano dá. |
| **[FONTE: x]** | Sustentada por uma fonte externa ou por uma tela do jogo já registrada em `docs/`. |
| **[HIPÓTESE]** | Dedução ou conta minha. Pode estar errada. |
| *Relato* | O que o dono do site viu jogando. Não conta como prova. |

Premissas do piloto (respostas do dono do site): rank **SS3 / SSS0**, arma de assinatura **com Harmony Awakening**. Nos textos de skill, o nível 1 de "SSS-Rank" abre em SS3 e o nível 2 em SSS. Os textos sobre "SSS0" abaixo consideram os dois níveis.

### Fontes externas usadas

| Sigla | Fonte | Data | Observação |
|---|---|---|---|
| GR | grayravens.com/wiki/Liv:_Limpidity | sem data | Não fala da Harmony Awakening |
| EDEN | TapTap, 伊甸作战室, "丽芙·霁梦谐振觉醒攻略" (taptap.cn/moment/853034120354205365) | 2026-09-26 | **A única que já considera a Awakening** |
| TAP25 | TapTap, 太甲真人, análise completa (taptap.cn/moment/747625825225934836) | 2025-12-09 | Antes da Awakening |
| BW | Wiki da Bilibili, página 丽芙·霁梦, builds de ZeroYin | 2025-11-13 | Antes da Awakening |
| RP | ravenpedia.pages.dev | lida em 2026-12-07 | Assume SS0 com arma e CUB de assinatura |
| HX | api.huaxu.app, arma 2606001 | lida em 2026-12-07 | Texto do próprio jogo (NA) |

O post do Reddit "It might be time to change your Liv's build" (4 Natasha × 4 Heisen) **não foi lido**: o Reddit bloqueou o acesso.

---

## 1. Regras gerais das memórias usadas

| Memória | Peças | Gatilho | Bônus | Duração / recarga | Acúmulo | O que exige de quem usa |
|---|---|---|---|---|---|---|
| **Cottie** | 2 | sempre; ao pingar orbe | +20% de energia por orbe pingado; Signature Move pede 20% menos energia | permanente | não | usar Signature Move |
| | 4 | ao usar Signature Move | +15% Extra DMG Bonus por 10 s; Super Armor com +20% Extra DMG Reduction por 5 s | renova | não | usar Signature com frequência |
| **Natasha** | 2 | sempre | +5% ATK, +5% Lightning DMG e Darkflow DMG | permanente | não | dano de Lightning ou Darkflow |
| | 4 | ao consumir Delicate Heart | "Enhanced Base DMG effect of Delicate Heart doubles." | só na Mirrored Renewal que consome | não | juntar muitos stacks antes da Mirrored Renewal |
| **Heisen** | 2 | sempre | +3% ATK, +7% Lightning DMG | permanente | não | dano de Lightning |
| | 4 | ao atacar | +10% Extra DMG Bonus; Electrocute (−15% Lightning Resistance); Thunderstorm de 600% em alvo com Electrocute | Electrocute 8 s, recarga 10 s por alvo; Thunderstorm a cada 6 s | a redução só renova | atacar; vale mais se ninguém mais aplica Electrocute |
| **Poincare** | 2 | sempre | +5% Dark DMG, +10% Darkflow DMG | permanente | não | dano de Darkflow |
| | 4 | ao usar Signature Move | +5% ATK, +10% Darkflow DMG por 10 s | renova | não | usar Signature |
| **Bathlon** | 2 | sempre | +3% ATK, +7% Dark DMG | permanente | não | dano Dark (ou Darkflow, ver abaixo) |
| | 4 | ao atacar | +10% Extra DMG Bonus; Corruption (−15% Dark Resistance); Explosion de 600% Dark | igual à Heisen | a redução só renova | igual à Heisen |
| **Frederick** | 2 | ao esquivar | +15% velocidade, +5% Extra DMG Bonus por 5 s | renova | até 3 | esquivar com frequência |
| | 4 | ao disparar Matrix | inimigos −20% de velocidade e −15% Extra DMG Reduction durante Matrix/Hypermatrix Deduction/Overlink Ascension, por 4 s | recarga 8 s | não | disparar Matrix |

Efeitos: **[TEXTO]** (`MEMORY_EFFECTS`).

**Premissa de time (*relato*, 2026-12-07):** é conhecimento comum que alguém do time precisa estar com a memória principal do elemento (no Lightning, a Heisen), porque quaisquer ataques de quem a equipa causam o efeito de 4 peças como está descrito. No time do dono do site, alguém usa a Heisen. Limite que vem do próprio texto: Electrocute dura 8 s e tem recarga de 10 s no mesmo alvo **[TEXTO]**, e só é reaplicado enquanto quem a usa ataca.

Três regras que decidem vários vereditos:

1. **Redução de resistência de mesmo nome não soma**, só renova (vale a mais forte). Se um companheiro já mantém Electrocute ou Corruption no alvo, a Heisen ou a Bathlon da Liv perde essa parte. **[FONTE: `docs/reducoes-de-resistencia.md`]**
2. **Dano de efeito (Darkflow) também sofre Energy Resistance e Energy DMG Boost**: "Effect DMG is also affected by Energy Resistance and DMG Boost, but not by Energy Weakness". Por isso o Dark DMG e a Corruption da Bathlon alcançam o Darkflow. **[FONTE: tela "DMG Boost Description", em `DMG_RULES`]** Que o elemento do Darkflow seja Dark nessa conta é **[HIPÓTESE]** (a mesma relação foi medida no jogo para Glaciation/Ice).
3. **Bônus do mesmo fator somam entre si; fatores diferentes multiplicam.** Todo "Base DMG +X%" de uma skill cai no mesmo grupo. **[FONTE: wiki Gray Ravens e Bilibili, em `docs/calculo-de-dano.md`]**

---

## 2. Perfil da Liv: Limpidity

### De onde vem o dano

- Elemento Lightning, efeito Darkflow, classe Attacker (+20% Extra DMG Bonus). **[TEXTO]**
- **Core Passive** (Light of Awakening): Heavenly Flash (2700%), Mirror Flight / Mirror Blade Orb (8800%), Dawn Dream (2200% + 2600%), Stacked Light e Thousand Rays (400% + 2000%). **[TEXTO]**
- **Signature** (Cosmic Rebirth): Dream Dive (2100%) e Mirrored Renewal (3300%). **[TEXTO]**
- Fora de campo: Harmonic Dance (rank SS) e a QTE. **[TEXTO]**
- Orbs vermelhos, amarelos e azuis dão pouco dano direto (160/320/480%); servem para gerar Flying Blades e White Orbs. **[TEXTO]**

### Energia, orbes e gatilhos

| Recurso | Como ganha | Para quê |
|---|---|---|
| Flying Blades (máx. 4) | Ping de vermelho ou amarelo (1/1/2) | 4 + segurar Dodge = Heavenly Flash (+45 de energia, dispara Matrix) |
| Signature Energy | Heavenly Flash +45 (+24 na primeira, rank SS); Mirror Flight +6/6/9/9; Dawn Dream +8 e +40 | Dream Dive pede 80, Mirrored Renewal 100 (**64 e 80 com Cottie**) |
| White Orbs | Ping de azul em Dream Dive (1/1/2); +2 ao abrir Dream Dive (SS3) | Mirror Flight (+25 Flow Points cada) |
| Delicate Heart (máx. 12) | Mirror Flight (1/1/2/2), Startled Dream +2, Light Seeker +4; no Stacked Light, +1 por 3-Ping consumido | Cada stack: +7,5% de Base DMG na Mirrored Renewal; com 12, mais 10% (total 100%) |
| Darkflow | Telescopic Strike +600 de reserva; Mirrored Renewal em Darkcross com 12 stacks +1200 | Dream Dive com 10 stacks entra em Darkcross Form |

Tudo **[TEXTO]**. Gatilhos que ela dispara: Signature Move (Cottie, Poincare), ataque (Heisen, Bathlon), esquiva e Matrix (Frederick; Heavenly Flash e, com a Awakening, Dream Dive disparam Matrix), consumo de Delicate Heart (Natasha). Nenhuma das seis memórias pede algo que o kit não faça. **[TEXTO]**

**Cottie e a primeira Dream Dive:** Heavenly Flash dá 45 + 24 = 69 de energia. Com Cottie a Dream Dive pede 64 e abre na hora; sem Cottie pede 80 e faltam 11, que precisam vir de um Ping. **[TEXTO]** para os números; que a energia de um 3-Ping (12, regra geral) cubra a falta é **[FONTE: BW-入门, em `docs/mecanicas-pgr.md`]**.

### O que muda com o rank

| Rank | Mudança que pesa nas memórias |
|---|---|
| SS | 4 Flying Blades ao entrar; +24 de energia na primeira Heavenly Flash; Heavenly Flash e Mirror Blade Orb +40% de Base DMG; Harmonic Dance |
| SS3 | Dream Dive dá +2 White Orbs e +12 de energia (um Ping azul basta); Thousand Rays e Dawn Dream +80% de Base DMG; QTE +1000% de Base DMG depois da primeira Mirrored Renewal; +2 Flying Blades após Mirrored Renewal cheia |
| SSS | **Cosmic Rebirth causa 90% mais dano**; Light Seeker dá Time Lag e 50 Sonance; Harmonic Dance +100% de Extra DMG |
| SSS3 a SSS+ | Extra DMG: Thousand Rays e Dawn Dream +50%, depois Heavenly Flash e Mirror Blade +50%, depois Cosmic Rebirth +40% |

**[TEXTO]**

### Arma, Harmony, ressonâncias e CUB

- **Ripples of the Aloft Sea:** +10% ATK; Thousand Rays e Dawn Dream +50%; Mirrored Renewal dá 2 orbes (3 com 12 stacks). **[TEXTO]**
- **Entwined Dreams (Awakening):** Dream Dive vira as Flying Blades em orbes azuis, dispara Matrix e ativa a QTE; Mirrored Renewal dá +15 de energia. Fora de Darkcross: Mirrored Renewal **+135% de Base DMG**, Dawn Dream +200% de dano. Em Darkcross: +45% e +60%. **[TEXTO]**, igual no jogo **[FONTE: HX]**.
  - O texto da arma diz "Dark Avatar" e "Lightstack"; as skills dizem "Darkcross Form" e "Stacked Light". A divergência é do próprio jogo **[FONTE: HX]**. Que sejam a mesma coisa é **[HIPÓTESE]**, muito provável.
- **Levvi:** Base DMG da Cosmic Rebirth +75%, e mais 75% com Delicate Heart cheio; ataque conjunto (3 × 1000%) na Thousand Rays e no 4º golpe do Mirror Blade Orb. **[TEXTO]**
- **Ressonância de arma:** Glorious Afterglow (3-Ping) e Matrix Lightning (Matrix) são disparadas pelo kit. **[TEXTO]** Prioridade igual em GR e no site. TAP25 põe Incandescence em 3º. O texto de Matrix Lightning no site diz só "in Matrix"; o do jogo diz "during Matrix/Hypermatrix Deduction/Overlink Ascension" **[FONTE: HX]**.
- **Ressonância de memória, slot de cima:** ATK em todas as fontes. **Slot de baixo:** Core Passive abaixo de SSS, Signature Move de SSS em diante **[FONTE: GR, BW, TAP25]**. EDEN diz que em SS/SS3 o Core é "um pouco melhor" e de SSS em diante é a Signature.

### Companheiros

- Lightning: o time atual é com Helentine: Lacrimosa e Nanami: Starfarer **[FONTE: EDEN]**. As builds da Helentine no site usam **Heisen 4**. Nenhuma skill da Helentine nem da Starfarer reduz Lightning Resistance em `team-effects-data.js` **[TEXTO]**, então só a memória aplica Electrocute.
- Darkflow: Vera: Geiravor e Watanabe: Epitaph **[FONTE: GR]**. A Epitaph reduz Darkflow Resistance (fator separado do Dark Resistance) **[TEXTO]**. Há builds das duas no site com **Bathlon 4**, o que repetiria a Corruption.

---

## 3. Rotação e contas

### Rotação relatada (*relato*), conferida com os textos

| # | Ação | O que o texto permite conferir |
|---|---|---|
| 1 | Entra, segura Dodge | Heavenly Flash: +45 +24 = 69 de energia |
| 2 | Signature | Dream Dive (64 com Cottie): +2 White Orbs, +12 de energia |
| 3 | 3-Ping azul | +2 White Orbs, total 4 |
| 4 | Mirror Blade Orb até gastar os 4 | 100 Flow Points, 6 Delicate Heart, +30 de energia |
| 5 | Segura Basic | Dawn Dream: +6 stacks (**total 12**), +48 de energia |
| 6 | Signature | Mirrored Renewal: com 12 + 30 + 48 = 90 de energia, passa dos 80 pedidos com Cottie; consome os 12 stacks |
| 7 | 3-Ping, Signature | Segunda Dream Dive |
| 8 | 3-Ping, segura Dodge | Stacked Light: até 4 pings automáticos, depois Thousand Rays; **no máximo 4 stacks** |
| 9 | Signature | Segunda Mirrored Renewal, com **no máximo 4 stacks** pelo texto |

A rotação fecha. EDEN descreve quase os mesmos passos para SS3/SSS. A energia do passo 8 não dá para somar exatamente, porque o texto não diz quanto cada Ping dá.

**Consequência importante:** a Natasha 4 só dobra o Delicate Heart. Na primeira Mirrored Renewal ela soma +100% de Base DMG; na segunda, com 4 stacks, só +30%. **[TEXTO]** para os valores; os 4 stacks dependem de a segunda Signature ser mesmo assim no jogo.

### Quanto a Natasha 4 aumenta a Mirrored Renewal

Fora de Darkcross, com Awakening e Levvi. Base DMG somado num grupo só (regra 3).

| Mirrored Renewal | Sem Natasha | Com Natasha | Ganho |
|---|---|---|---|
| 12 stacks | 1 + 1,00 + 1,50 (Levvi) + 1,35 (arma) = 4,85 | 5,85 | **+20,6%** |
| 4 stacks | 1 + 0,30 + 0,75 + 1,35 = 3,40 | 3,70 | **+8,8%** |
| 12 stacks, Darkcross | 1 + 1,00 + 1,50 + 0,45 = 3,95 | 4,95 | +25,3% |

**[HIPÓTESE]** apoiada em FONTE: depende de a regra 3 valer aqui e de o +10% dos 12 stacks também dobrar (se não dobrar, +18,6% na primeira linha).

Isso confirma o que TAP25 diz: o bônus da Natasha "se dilui" (增伤易稀释).

### Estimativa na rotação inteira (Lightning)

**[HIPÓTESE]. É uma estimativa de proporções, não DPS.**

Premissas: os multiplicadores escritos, todas as skills no mesmo nível; Awakening, Levvi e Cottie 4 ativo; a rotação acima; 4 stacks na segunda Mirrored Renewal; Harmonic Dance com 4 ataques; ataque conjunto da Levvi 2 vezes; outros Extra DMG Bonus = 35% (classe + Cottie). **Ficam de fora:** QTE, ataques básicos, habilidade ativa do CUB, Darkflow, ressonâncias, nível por skill, duração dos buffs e tempo de animação.

Fatia do dano total, sem Natasha:

| Rank | Mirrored Renewal (as duas) | Toda a Signature | Core Passive |
|---|---|---|---|
| SS3 | 23% | 30% | 57% |
| SSS | 34% | 43% | 43% |
| SSS+ | 34% | 43% | 46% |

**Natasha 4 × Heisen 4** (as duas com Cottie 4). O ganho da Natasha no total é +3,7% (SS3) e +5,3% (SSS e SSS+). A Heisen ganha em tudo (+10% Extra DMG, Thunderstorm e, quando só a Liv aplica, −15% de resistência). Quanto a **Heisen fica à frente**:

| Rank | Companheiro já mantém Electrocute | Só a Liv aplica Electrocute |
|---|---|---|
| SS3 | 3% a 5% | 19% a 21% |
| SSS | 1% a 3% | 16% a 19% |
| SSS+ | 1% a 3% | 16% a 18% |

A faixa vem de variar os outros Extra DMG Bonus entre 35% e 80% e supõe alvo sem resistência. Com 24% de resistência, a coluna da direita sobe cerca de 5 pontos. Variações em SSS, para o ganho da Natasha (base 5,3%): segunda Mirrored Renewal com 12 stacks → 7,7%; sem Awakening → 7,3%.

Quanto confiar: a margem de erro é maior que 3 pontos. Leia a coluna do meio como **empate técnico** e a da direita como **Heisen claramente à frente**.

### Core Passive ou Signature Move no slot de baixo

Seis ressonâncias = +6 níveis. Pela escala `(nível + 16) / 34` **[FONTE: `docs/calculo-de-dano.md`]**, +6 níveis sobre o 18 valem cerca de +17,6% nas skills afetadas.

| Rank (com Levvi) | Core Passive | Signature (Heisen) | Signature (Natasha) |
|---|---|---|---|
| SS3 | ≈ +10% | ≈ +5% | ≈ +6% |
| SSS | ≈ +7,5% | ≈ +7,5% | ≈ +8% |
| SSS+ | ≈ +8% | ≈ +7,5% | ≈ +8% |

**[HIPÓTESE]**. Em SS3 o Core ganha com folga, o que bate com as fontes. De SSS em diante a conta dá empate; as fontes escolhem Signature e a conta não as contradiz. Sem Levvi, o Core fica à frente mesmo em SSS.

---

## 4. Veredito das 8 builds

| # | Build | Aba | Veredito |
|---|---|---|---|
| 1 | SSS0 or higher: Natasha 4 + Cottie 4 (assinatura) | Energy | **Faz sentido, com outro membro usando a Heisen** |
| 2 | SS3 or lower: Heisen 4 + Cottie 4, Core | Energy | **Faz sentido** |
| 3 | SS3 or lower: Poincare 4 + Cottie 4, Core | Darkflow | **Faz sentido** |
| 4 | SSS0 or higher: Heisen 4 + Cottie 4, Signature | Energy | **Faz sentido** |
| 5 | SSS0 or higher: Natasha 4 + Cottie 2 + Poincare 2 | Darkflow | **Duvidosa abaixo de SSS+** |
| 6 | SSS0 or higher: Poincare 4 + Cottie 4 | Darkflow | **Faz sentido** |
| 7 | PPC: Heisen 4 + Frederick 4 | Energy | **Faz sentido (nicho)** |
| 8 | DPS: Bathlon 4 + Cottie 2 + Poincare 2 | Darkflow | **Faz sentido, com condição** |

### 1. Natasha 4 + Cottie 4 (a build de assinatura)

**A sinergia existe.** "Enhanced Base DMG effect of Delicate Heart doubles." + "Each stack consumed increases this Signature - Mirrored Renewal's Base DMG by 7.5%." Os efeitos funcionam em qualquer rank. **[TEXTO]**

**"Um pouco menos de dano, quase imperceptível": sustentado pela estimativa no time normal.**

- Com **outro membro usando a Heisen**, que é o padrão do time (*relato*), a estimativa dá 1% a 5% de diferença para a Heisen na Liv. **[HIPÓTESE]**
- Se a Liv for a única que aplica Electrocute (solo, ou time sem Heisen), a diferença estimada sobe para 16% a 21%. Nesse caso a frase não vale. **[HIPÓTESE]**
- Ressalva: se quem usa a Heisen não atacar durante o turno da Liv, Electrocute cai depois de 8 s. **[TEXTO]** para a duração; quanto isso acontece na prática é desconhecido.

**As fontes discordam entre si sobre o rank:**

| Fonte | O que diz |
|---|---|
| GR | Natasha dá menos dano que Heisen abaixo de SSS+ e **passa** a Heisen em SSS+ |
| EDEN | Heisen em todos os ranks, inclusive SSS+; Natasha em SSS+ só "se no futuro o tanque de Lightning levar a Heisen" |
| TAP25 | Não usar a Natasha; o bônus se dilui |
| BW, RP | Só listam Heisen no Lightning |

A conta daqui concorda com EDEN. Não reproduz a vantagem em SSS+ que GR afirma, embora fique perto do empate quando outro aplica Electrocute.

**"Works at every rank":** funciona, mas abaixo de SSS a Natasha perde mais, e a ressonância indicada muda.

**Ressonâncias (ATK + Signature Move):** corretas para SSS e SSS+. **[FONTE: GR usa essas na build de Natasha; EDEN e BW usam Signature de SSS em diante]** Abaixo de SSS, as fontes e a conta indicam **Core Passive**. Como a nota diz que a build serve em todo rank, falta essa troca.

**Ajuste possível no texto da build** (não feito): dizer que ela supõe outro membro com a Heisen, e que abaixo de SSS se usa Core Passive.

### 2. Heisen 4 + Cottie 4, SS3 or lower, ATK + Core Passive

- "Attacking a target will inflict them with Electrocute, reducing their Lightning Resistance by 15%" e o dano dela é Lightning; "Signature Move requires 20% less Signature Energy" abre a Dream Dive já com a Heavenly Flash. **[TEXTO]**
- Mesma build em GR, EDEN, TAP25, BW e RP. **[FONTE]**
- Falta: nada relevante. A nota "Used in Lightning Warzone / Light PPC" não foi conferida.

### 3. Poincare 4 + Cottie 4, SS3 or lower, Darkflow, ATK + Core Passive

- "When casting a Signature Move, ATK increases by 5% and Darkflow DMG increases by 10% for 10s"; em Darkcross, Mirror Flight, Dawn Dream, Stacked Light e a Signature causam Darkflow DMG. **[TEXTO]**
- EDEN e BW usam essa; TAP25 também. **[FONTE]**
- Falta: Darkcross pede 10 stacks na Dream Dive; depende do time montar o Darkflow.

### 4. Heisen 4 + Cottie 4, SSS0 or higher, ATK + Signature Move

- Mesmos trechos da build 2, mais "Signature - Cosmic Rebirth deals 90% more DMG" (SSS). **[TEXTO]**
- É a principal em EDEN, BW e TAP25. **[FONTE]**
- Falta: nada relevante. Pelo que se leu, ela tem mais apoio para ser a principal do Lightning do que a build 1.

### 5. Natasha 4 + Cottie 2 + Poincare 2, Darkflow, ATK + Signature Move

- Em Darkcross a Mirrored Renewal ganha menos da arma (+45% em vez de +135%), então o dobro do Delicate Heart pesa mais (+25% na skill), e a 2 peças da Natasha também dá Darkflow DMG. **[TEXTO]** para os valores, **[HIPÓTESE]** para o peso.
- **A fonte atual a recomenda só em SSS+** (EDEN: SSS usa Poincare 4 + Cottie 4). BW usa Poincare 4 + Cottie 4 em SSS. **[FONTE]**
- Falta: conta de Darkflow com o dano do efeito, que não tem fórmula com fonte. O nome "SSS0 or higher" fica mais amplo que a fonte.

### 6. Poincare 4 + Cottie 4, SSS0 or higher, Darkflow, ATK + Signature Move

- Mesmos trechos da build 3, com Signature Move. **[TEXTO]**
- EDEN (SSS) e BW. **[FONTE]**
- A nota diz "An alternative to the Natasha build". Segundo EDEN é o contrário abaixo de SSS+: esta é a principal.

### 7. Heisen 4 + Frederick 4, PPC, ATK + Core Passive ou Signature Move

- "Triggering Matrix reduces ... Extra DMG Reduction during Matrix/Hypermatrix Deduction/Overlink Ascension by 15% for 4s" e "triggers Matrix if it is not on cooldown" (Heavenly Flash; Dream Dive com a Awakening). **[TEXTO]**
- Só GR a lista. **[FONTE: GR]**
- A nota diz que ela junta energia para a Signature segurando Dodge. **Sem Cottie isso não fecha sozinho:** Heavenly Flash dá no máximo 69 e a Dream Dive pede 80. Precisa de um Ping, que os orbes de entrada cobrem. **[TEXTO]**
- A troca de ressonância da nota (Core abaixo de SSS) está certa. **[FONTE: GR]**
- Falta: Matrix tem recarga e a janela é de 4 s. Não dá para saber se a rajada cabe nela.

### 8. Bathlon 4 + Cottie 2 + Poincare 2, Darkflow

- "reducing their Dark Resistance by 15%": pela regra 2, alcança o Darkflow. As partes que continuam Lightning (Heavenly Flash, orbes) não ganham nada da Bathlon além do Extra DMG. **[TEXTO]** + **[FONTE: DMG_RULES]**
- GR a lista como principal de Darkflow "with Geiravor as Support and Epitaph as Tank"; TAP25 cita Bathlon como alternativa à Poincare; EDEN e BW usam Poincare. **[FONTE]**
- **Condição:** nenhum companheiro mantendo Corruption. Se mantiver, a vantagem da Bathlon quase some. **[HIPÓTESE]**
- Ressonância "Core Passive abaixo de SSS, Signature de SSS em diante": certa. **[FONTE: GR]**

---

## 5. O que falta para ter certeza

Perguntas para quem joga:

1. O ícone de Electrocute fica no chefe durante todo o turno da Liv, ou cai quando quem usa a Heisen está fora de campo?
2. Na segunda Mirrored Renewal, quantos stacks de Delicate Heart aparecem? A conta supõe no máximo 4.
3. Você usa a Levvi?

Um teste que decide a principal premissa (regra 3): no mesmo alvo e com o mesmo time, anote o dano da **primeira Mirrored Renewal** e o de **um golpe fixo do Mirror Blade Orb**, com Natasha 4 e depois com Heisen 4. Divida Mirrored Renewal por Mirror Blade em cada set. Com Levvi, Awakening e 12 stacks, a razão com Natasha deve ser **cerca de 1,21 vez** a razão com Heisen. A divisão cancela ATK, resistência e Extra DMG.

Sem resposta hoje:

- Fórmula do dano de efeito (Darkflow).
- Uptime de Cottie, Electrocute, Corruption e Matrix.
- Tempo de cada rotação: tudo acima é dano por ciclo, não por segundo.
- Níveis reais de cada skill.
