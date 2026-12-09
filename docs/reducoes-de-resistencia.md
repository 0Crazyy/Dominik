# Reduções de resistência: nomes dos efeitos

Orientação para quem escreve ou revisa skills, `data/team-effects-data.js` e o extrator `tools/team-effects-draft.mjs`.

## Regra

O efeito que reduz a resistência do inimigo tem **sempre o mesmo nome em todos os frames do mesmo elemento ou do mesmo afixo (Effect)**. O nome identifica a resistência reduzida, então o valor que um frame aplica só renova o de outro (vale a mais forte). Isso vale para skills de frames, com ou sem nome no texto. Memórias, armas e ressonâncias são efeitos próprios e **somam** por cima, mesmo quando usam o mesmo nome (Unimate e Implosion, "Scorching Invasion").

| Resistência reduzida | Nome do efeito | Onde aparece (conferido nos textos do site) |
|---|---|---|
| Fire | Scorching Invasion | Kamui: Aeternion, Nanami: Startrail, Nanami: Pulse, Nanami: Starfarer, Watanabe: Epitaph, Bridget: Ardeo |
| Ice | Frost Corrosion | Leia: Fortunaster, Wanshi: Lucid Dreamer, Changyu: Qilin, Chrome: Glory |
| Lightning | Turbulence Interference | Nanami: Startrail, Vera: Garnet |
| Dark | Chain Fusion | Rosetta: Arete, Kamui: Tenebrion, Karenina: Scire |
| Physical | Penetrating Pivot | Karenina: Effulgence, Hanying: Solacetune, Rosetta: Rigor |
| Plasma Beam | Coiled Tempest | Kamui: Aeternion |
| Glaciation | Coldstar Effect | Leia: Fortunaster |
| Darkflow | Infernal Finality | Karenina: Effulgence, Watanabe: Epitaph |
| Ultima Slash | Dimensional Rend | Hanying: Solacetune (só na Leap) |
| Physical DEF | Piercing Blow | Karenina: Effulgence |

Sem nome conhecido ainda (nenhum frame do site reduz): Nihil, Ignition, Disruption e Raydiance. Não invente: vale o nome da wiki (CLAUDE.md, "Combinados"), e este quadro ganha uma linha quando o primeiro frame aparecer.

## Exceções por Leap

Uma Leap pode **trocar** o efeito por outro, com texto "is changed to", "becomes" ou "instead of". O nome muda junto com a resistência, e a troca não soma ao valor antigo:

- Hanying: Solacetune: Penetrating Pivot (Physical) vira **Dimensional Rend** (Ultima Slash), 15%.
- Nanami: Startrail: Scorching Invasion (Fire) vira **Meltdown** (Ignition Resistance), 30%.

Esses nomes só valem com a Leap no cartão (`leap: true` nos dados).

## Como usar

- **Frame novo:** confira no texto do jogo se o nome do efeito bate com a tabela. Se um frame do mesmo elemento ou afixo usa um nome diferente, não é um efeito novo: é erro de cópia ou de tradução (confira na wiki antes de mudar o texto, e nunca reescreva a frase do jogo).
- **Extrator:** `EFFECT_REDUCES` acha o nome pela frase "`<Nome>` effect that reduces ... `<X>` Resistance" e `EFFECT_GROWS` o reconhece nos acréscimos de rank ("increases by 10%"). Se um acréscimo não entrar como `adds`, o primeiro lugar a olhar é se o nome na frase de rank é o mesmo da tabela. Os acréscimos de rank do Leia, do Kamui: Aeternion e do Wanshi ficaram de fora justamente por frases fora dos padrões antigos.
- **Erro de digitação já corrigido:** o texto de Chrome: Arclight escrevia "Turbulent Interference" (Lightning). Vale "Turbulence Interference", a grafia dos frames mais recentes (Nanami: Startrail, Vera: Garnet); o texto em `data/skills-data.js` e `data/team-effects-data.js` foi corrigido. Por isso, se um nome de efeito parecer escrito de outro jeito num frame antigo, vale a grafia do mais recente. Não corrigido, por ser texto oficial de nota de patch: `data/notes/gl-2025-01-10.js` (gerado) e os rascunhos de tradução em `drafts/traducao-pt/`.

## Acréscimos por rank (observado, não é regra)

Nos frames mais novos, as skills de rank somam ao valor do próprio efeito: base 25% no SS, +10% no SS3 (35%) e +10% no SSS (45%). Os dados já guardam isso frame a frame (`adds: true`, com o `rank` de cada nível), porque o texto de cada frame é a fonte. Frames anteriores ao patch A New Divide podem fugir desse padrão (Changyu: Qilin diz "increases to 10%", em vez de somar), então confira cada um antes de supor os +10%.

Frames com redução e sem nenhum acréscimo de rank nos dados hoje: Watanabe: Nightblade, Karenina: Ember, Nanami: Pulse, Sophia: Silverfang, Chrome: Arclight, Rosetta: Rigor, Changyu: Qilin, No.21: XXI. Ainda sem conferir se o texto do jogo de cada um tem acréscimo.

## Onde isso aparece no site

- Caixa "Team Effects" (`teamBuffs` no `editor.js`): na página Energy, só a resistência do elemento (Ice: Ice Resistance); na página Effect, a do Effect e a do elemento (Glaciation: Glaciation e Ice). Ver `DMG_RULES` em `data/assets-data.js`.
- O valor mostrado é o do frame mais forte (outros frames aparecem apagados) mais cada set de memória, arma e ressonância.
