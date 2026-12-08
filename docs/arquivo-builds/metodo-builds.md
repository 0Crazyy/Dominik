# Uso no War Zone como base para as builds

Coleta pelo Huaxu para decidir quais builds recomendar. Nada disso aparece no site: é interno até decidirmos o contrário.

## Como rodar

```
node tools/usage-meta.mjs times --divisoes 15,16
node tools/usage-meta.mjs builds                    (só diz quantos pedidos seriam)
node tools/usage-meta.mjs builds --rodar
```

Saída em `drafts/usage-meta/` (fora do git): `times.md`, `builds.md` e os dados em `raw/`. A coleta retoma de onde parou. Cada arquivo de `raw/equip/` é o retrato de um jogador para uma rotação e não é pedido de novo: na semana seguinte só se pedem as runs novas. **Rode logo depois de cada reset** (e não apague `raw/`, que é o histórico).

## De onde vem cada coisa

| Dado | Endereço (`api.huaxu.app/servers/...`) |
|---|---|
| Ranking, times, zona, clima, pontuação, rank e CUB de cada construct | `<servidor>/warzone/<rotação>/<divisão>` (divisão 15 Hero, 16 Legend; `current` no lugar do número dá a atual) |
| Memórias, ressonâncias, Harmony, arma, CUB | `<servidor>/players/<UID>/characters/<id do construct>` |

Rank do construct: `quality` 3 = S, 4 = SS, 5 = SSS, 6 = SSS+; `stars` é o passo (4 e 3 = SS3). Zona mista tem dois climas; `environment` diz qual foi o da run. CN e NA têm numeração de rotação diferente e se casam pela data de término. Nomes do CN são traduzidos pelos do NA (mesmos ids e ícones); o que não apareceu no NA fica em chinês.

## Regras

- A base são as 4 rotações encerradas mais recentes (cada semana traz elementos diferentes). A em andamento só serve para excluir quem já usou o construct em outra zona nela.
- O ranking entrega só os **100 primeiros** de cada divisão (não achei paginação). No Hero isso é o topo do Hero, não a média dele.
- CN e NA nunca são somados.
- O equipamento é o **atual**, atribuído à run mais recente do jogador com o construct, e só de quem continua no mesmo rank. Quanto mais antiga a run, menos confiável. Teto de 30 jogadores por construct, servidor e zona (`--teto`), espalhados pelo ranking.
- Perfis fechados ficam de fora.
- A pontuação é do time na zona. Não prova que uma build é melhor que outra.
- Os pedidos passam pelo Jina. Direto ao Huaxu só com `--direto` e a VPN ligada (o script confere e para sem ela). Chave opcional em `drafts/usage-meta/.jina-key` (fora do git) para ir mais rápido.
- Nomes e guildas de jogadores não são gravados; o UID fica só em `raw/`, para abrir o equipamento, e não entra nos relatórios.
- A API não tem termos publicados. Para uso pontual e interno não pedimos autorização; pedir ao autor do Huaxu se virar rotina semanal, crescer muito ou for publicado no site.

## Lista de personagens

Os 9 mais novos, em `FRAMES` no topo do script. Personagem novo: acrescente o id do jogo.
