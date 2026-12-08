# Arquivo das builds por personagem

Guardado em dezembro de 2026. **Nada aqui vai para o site.**

## A decisão

A aba "Builds" da página de cada construct foi removida por causa das inconsistências entre as fontes e das muitas variações: a mesma build muda com o rank, o time e a zona. O site volta à ideia original, **build por time** (Team Builder), onde o objetivo de cada personagem fica claro.

## O que há aqui

| Arquivo | Conteúdo |
|---|---|
| `builds-data.js` | As builds que o site mostrava (330 em 87 frames), com fontes no topo |
| `builds-sem-rank.md`, `builds-assinatura.md` | Pendências daquela aba |
| `metodo-builds.md` | Como funciona a coleta de uso no War Zone (`tools/usage-meta.mjs`) |
| `uso-times.md` | Times, ranks e CUBs dos 9 constructs mais novos, 4 rotações, Hero e Legend, NA e CN |
| `uso-hero.md` | Equipamento por construct, zona e rank, Hero |
| `uso-rank-ss.md` | O mesmo só para SS (grupos SS = SS0 a SS2 e SS3 = SS3 a SS9), Leader e Hero |

Os dados brutos ficam em `drafts/usage-meta/`, fora do git (têm o UID dos jogadores).

## Resumo do que a coleta mostrou

Topo do Leader e do Hero, NA e CN. O equipamento é o do momento da coleta, não necessariamente o da run, e popular não prova que é o melhor.

- **Lucia: Inverse Crown:** Pavlichenko 4 + Chen Jiyuan 4 em quase todos, em qualquer rank.
- **Kamui: Aeternion:** Shakespeare 4 + Cottie 2 + Darwin 2, e não a build com Feynman que o site mostrava primeiro. Só há amostra útil em zona de Fire.
- **Karenina: Effulgence:** Santiago 4 + Patton 4 no SS; em ranks altos divide com Bathlon conforme o time.
- **Leia: Fortunaster:** muda com o rank. SS usa mais Mousme 4 + Chen Jiyuan 4; SS3 usa mais Mousme 4 + Cottie 2 + Einsteina 2.
- **Rosetta: Arete:** Nimue 4 + Bathlon 4 no SS; dividido com Cottie no SS3.
- **Nirvatia: Dirge, Helentine: Lacrimosa, Adelyde: Anabasis:** quase não há jogadores abaixo de SS3; sem consenso claro nas duas últimas.
- **Kurumi Tokisaki:** amostra pequena.

## Para trazer a aba de volta

O código dela (seção "builds" do `app.js`, estilos `.bd-*` do `style.css`, validação no `check-assets` e a menção no `make-embeds`) está no histórico do git, no commit `7ac923a`.
