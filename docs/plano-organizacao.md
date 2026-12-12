# Plano de organização do projeto (2026-12-10)

**Prioridade: máxima.** Etapas 1, 2 e 5 (em parte) feitas em 2026-12-11; 3 pulada; 4 em andamento.

Diagnóstico de origem: a estrutura está coerente, mas três pontos pesam: o `app.js` (7.318 linhas, 560 KB, um arquivo só), o `CLAUDE.md` (42 KB, manual e índice ao mesmo tempo) e a quantidade de documentação e de regras que precisam ser mantidas iguais em dois lugares.

## Princípios

1. **Nada de mudança de comportamento junto com reorganização.** Cada etapa é só mover ou separar código; qualquer correção encontrada no caminho vai para uma etapa própria ou para `docs/revisao-codigo.md`.
2. **Um commit por etapa**, para poder desfazer uma sem mexer nas outras. (Commit só quando o usuário pedir.)
3. **Antes de cada etapa**, rodar a bateria completa (`node tools/check-assets.mjs`, `npm run check:api`, `npm run lint`, `npm run smoke`), e depois de cada etapa, de novo. Diferença de saída do smoke antes e depois = regressão.
4. **Comparar o site gerado.** Rodar `node tools/deploy.mjs --stage-only` antes e depois e comparar `.deploy/` (exceto os hashes e o `sitemap.xml`). Se só mudar a ordem de arquivos concatenados, isso já é um sinal.

## Etapa 1: documentação do agente (CLAUDE.md)

**Feito em 2026-12-11** (CLAUDE.md de 42 KB para 6 KB; tabela, verificação e pendências em `docs/`).

**Objetivo:** o `CLAUDE.md` vira um índice curto com as regras; o detalhe vai para documentos próprios.

- Separar em `docs/`:
  - `docs/tabela-arquivos.md`: a tabela "Onde está cada coisa" (é a maior parte do arquivo).
  - `docs/verificacao.md`: a seção "Verificar" e "Armadilhas".
  - `docs/pendencias.md`: a seção "Pendências" (tradução, contas, calculadora, beta CN).
- O `CLAUDE.md` fica com: descrição do projeto, computador novo, combinados, e um índice com links para os três documentos acima.
- Manter as regras que são obrigatórias (CSP, `_redirects`, maiúsculas, horários em UTC, `needUser`/`needAdmin`) **no `CLAUDE.md`**, nunca só em `docs/`: é o que o agente lê primeiro.
- Conferir se o `CLAUDE.md` tem referência a arquivo que não existe mais (ex.: `docs/roteiro`) depois da divisão.

**Verificação:** nenhuma; é texto. Conferir que todo caminho citado existe (um `grep` simples de `docs/`, `tools/`, `data/`).

**Risco:** baixo. Cuidado para não tirar uma regra durante a mudança.

## Etapa 2: documentação fora do CLAUDE.md

**Feito em 2026-12-11:** revisões em `docs/revisoes/` (com a data no nome), suspeitas abertas em `docs/pendencias.md`, índice em `docs/README.md`. Não criei issues no GitHub; a fonte única de pendências é `pendencias.md`.

**Objetivo:** cada documento de `docs/` com um papel só, e revisões antigas fechadas.

- Classificar os 14 arquivos de `docs/` em três grupos:
  - **Referência viva** (usada pelos scripts ou pelo site): `reducoes-de-resistencia.md`, `erros-de-grafia.md`, `cores-texto.md`, `calculo-de-dano.md`, `combos-pgr.md`, `mecanicas-pgr.md`, `mecanicas-memorias.md`, `patch-notes-cn.md`, `patch-notes-global.md`, `plano-seguranca-api.md`.
  - **Revisão datada** (já fechada ou parcialmente): `revisao-codigo.md` (suspeitas 7–12 ainda abertas), `revisao-visual.md`.
  - **Sugestões** (nada instalado): `ferramentas.md`; **ideias** (`ideias.md`, com itens riscados quando feitos).
- Mover as revisões datadas para `docs/revisoes/` com a data no nome; manter no índice só o que ainda está aberto.
- Para cada revisão aberta, transformar as suspeitas abertas em issues ou em itens de `docs/pendencias.md` (uma fonte só para pendências).
- Pastas: `drafts/` (fora do git) e `docs/arquivo-builds/` ficam como estão; são decisões já tomadas.

**Verificação:** `check-assets` não lê `docs/`, então conferir os links à mão (`grep -r "docs/"`).

**Risco:** baixo.

## Etapa 3: raiz do projeto

**Pulada por decisão do usuário (2026-12-11).** Quase tudo na raiz é lido pelo Cloudflare, Google/Bing ou pelo deploy, e o ganho é pequeno.

**Objetivo:** tirar da raiz o que não precisa estar lá, sem quebrar o deploy.

- Mover para `tools/` ou `config/` o que é configuração e script, sem mudar o que o `SITE_FILES` publica.
- **Não mover** sem antes checar: `_headers`, `_redirects`, `404.html`, `robots.txt`, `favicon.ico`, `sitemap.xml`, os arquivos de verificação (`google634861644d6eea1e.html`, `BingSiteAuth.xml`, `bea319c537daaed1f3742f0f0812552f.txt`) e `move.js`. Esses são lidos pelo Cloudflare, pelo Google/Bing ou pelo script de deploy na raiz.
- Mover `move.js` só junto com a regra de `dominiko.pages.dev` (ele redireciona com dados do navegador): conferir com o usuário antes.
- `package.json` e `wrangler.toml` ficam na raiz (as ferramentas procuram ali).

**Verificação:** `node tools/deploy.mjs --stage-only` e comparação da pasta `.deploy/` antes e depois; `npx wrangler pages dev .deploy` com as páginas-chave (home, um construct, `/editor`, `/account`).

**Risco:** médio. Um caminho errado aqui só aparece depois do deploy; por isso a comparação de `.deploy/` é obrigatória.

## Etapa 4: dividir o `app.js`

**Em andamento (2026-12-11).** Passo 1 feito: `node tools/map-app-js.mjs` gera [mapa-app-js.md](mapa-app-js.md) (blocos, o que cada um declara, código solto que executa ao carregar, de quem depende e quem o usa). Piloto feito: o texto da página Privacy saiu para `data/privacy-data.js` (carrega em `loadPrivacy()`, no estilo de `loadModes()`; é dado, então fica em `data/`, não em `js/`). Conferido: `npm run verify`, smoke em pt, e a comparação de `.deploy/` (só `app.js` e o arquivo novo mudaram; os HTML mudam só no `?v=` do `app.js`).

Método de comparação usado em cada separação: `node tools/deploy.mjs --stage-only`, `sha1sum` de tudo em `.deploy/` menos `assets/` e `assets-web/` antes e depois; esperado: só o `app.js`, os arquivos novos e o `?v=` dos HTML.

Segunda separação feita (2026-12-11): as duas exportações de imagem (cartas do Team Builder e BC Planner) foram para `js/export-image.js`, 487 linhas, carregado por `loadExportImage()`/`runExport()` quando o botão é clicado (`js` entrou em `SITE_FILES`; o arquivo entra no `check-assets` e no `eslint.config.mjs`). O `app.js` caiu para 6.789 linhas. Observação: a seção "export the planner as an image" do `app.js` na verdade se estendia até o fim do arquivo e continha o roteador (`route`, `morph`, `theme`, `pageChanged`...); só a parte da exportação saiu, e o roteador fica no núcleo. Teste feito: abrir `/calculator`, clicar em Export image e ver o arquivo ser pedido e a prévia aparecer (sem erros de JS). O botão de exportar uma carta não foi clicado (precisa de time da comunidade, que depende da API), mas usa o mesmo caminho.

Terceira separação feita (2026-12-11): o painel da calculadora de dano foi para `js/damage.js` (341 linhas); `loadDamage()` o carrega depois de `damage-formulas.js` e `damage-data.js`. Ficou no `app.js` o que a página do construct precisa antes do carregamento (`DMG_TAB`, `dmgHasKit`, `dmgTabButton`, `damageSection`, `dmgFill` e o carregador). A calculadora **continua fora do deploy**: `js/damage.js` entrou em `DRAFT_PATHS` junto com os dois arquivos de dados, e o `check-wiring` agora exige que todo arquivo de `js/` esteja em `SITE_FILES` ou em `DRAFT_PATHS`. Testado: no site local, `/constructs/vera-geiravor` carrega os três arquivos, a aba DMG Calculator abre e o painel calcula (sem erros de JS); no `--stage-only`, `.deploy/` não tem `js/damage.js` e o `app.js` publicado tem `DAMAGE_ENABLED = false`. O `app.js` caiu para 6.455 linhas.

Quarta separação feita (2026-12-11): a página News (lista e post, `newsPage`, `mdPost`, `updateMeta`) foi para `js/news.js` (33 linhas), carregado por `loadUpdates()` junto com `data/updates-data.js`. Ganho pequeno, mas confirmou a regra do mapa: helper usado por outra página **fica no `app.js`**. `mdInline` e `mdBlocks` (também usados pelos modos) e `updateDate` (usado por `roadmap-data.js` e `patch-history.js`, o que só apareceu no smoke) ficaram. `updateDate` ganhou `/* exported */` porque o lint não vê uso de arquivo de dados. Testado: `/news`, abrir um post, o link antigo `/news#id` e o smoke em pt (sem erros). O `app.js` caiu para 6.430 linhas.

Quinta separação feita (2026-12-11): as páginas dos modos e o checklist One-Time foram para `js/modes.js` (599 linhas), carregado por `loadModes()` com `data/modes-data.js`. Ficaram no `app.js`, por serem usados antes do carregamento ou por outras páginas: `MODE_PAGES`/`modeHref`, `MODES_DRAFT`/`MODES_PUBLISHED`/`modeLive` (menu, home, busca e a troca que o deploy faz), `modeRound`, `resetHour`/`resetHourText` (Planner e card do patch), `modesHead`/`modesWait`, os dois stubs `modesPage` e `oneTimePage`, e o armazenamento do One-Time (`ONE_TIME_KEY`, `readOneTime`, `oneTimeDone`), que o sync da conta usa. `mdBlocks` ganhou `/* exported */`. Os listeners de `#main` dos modos agora são registrados quando o arquivo carrega, o que só acontece depois de a página abrir. Testado no navegador, no site local e no `.deploy/` (publicado: Clash Reflection e /one-time dão "Page not found", como antes): `/modes`, Warzone, PPC (botão de dificuldade), NRP, Clash, One-Time (marcar um item grava no `localStorage` e atualiza os totais), sem erros de JS; smoke normal e em pt passam. O `app.js` caiu para 5.838 linhas.

Sexta separação feita (2026-12-11): comentários e conta.
- `js/comments.js` (176 linhas): os comentários de um time (`commentsHtml`, enviar, apagar, responder) e o formulário de denúncia (`reportBox`, com `REPORT_REASONS`/`COMMENT_REASONS`; `functions/api/report.js` aponta para lá). No `app.js` ficaram `commentsCache`, `commentCount`, `anchoredAt` (a página do time e o roteador usam antes do carregamento) e dois stubs: `commentsSection` (devolve o título com "Loading..." e carrega o arquivo) e `openReport`.
- `js/account.js` (262 linhas): a página `/account` (`accountView`), a edição do perfil, a lista de notificações, trocar o nome, baixar e apagar os dados, e os botões do admin da página `/user`. No `app.js` ficou o que toda página usa: o estado `account`, login, sync, curtir, o menu do sino, `avatar`, `loadNotes`, `readNotes`, `editingProfile` e o stub `accountPage`. `userPage` também carrega o arquivo (por causa do botão de remover descrição).
- Testado no navegador com a API simulada (o smoke não tem API): comentários (aparece "Loading...", depois os 2 comentários, formulário logado, prévia de denúncia com 5 motivos), `/account` logada (7 cartões, notificação, Edit e Done do perfil) e deslogada (tela de login), sem erros de JS; smoke normal e em pt passam. **Não testado com a API real** (`wrangler pages dev`): vale rodar uma vez antes do deploy (item 6 de `docs/verificacao.md`).
- Cuidado que valeu aqui: um carregador que tenta de novo ao falhar e chama `route()` entra em laço; os carregadores novos guardam o estado "failed" até recarregar.

Sétima separação feita (2026-12-11): a página Meta Timeline (`/timeline`) foi para `js/timeline.js` (396 linhas), carregado por um stub `timelinePage` (título "Meta Timeline" e "Loading..." até chegar). Ficaram no `app.js` o que outros usam: `TL_FREE` (Team Builder, `rankArt`, `roadmap-data.js`), `reignHref` (`roadmap-data.js`) e `longDate` (também usado por `js/export-image.js`). A seção "Meta timeline" do `app.js`, como a do planner, escondia outro assunto: depois da timeline vêm as skills, o combo, a caixa de artes e a página do construct, que continuam no `app.js` (`describe`, `unmark` e `betaItem` são usados por muitas páginas). Testado no navegador: `/timeline` (abas Element/Effect, CN/Global, zoom, collabs) e `/update-notes/summary` (cartões e tags Free), sem erros; smoke normal e em pt passam. O `app.js` caiu para 5053 linhas.

**Novo no `check-wiring`:** os arquivos de `js/` carregam cada um por conta própria, então um nome declarado em um e usado em outro quebra só em tempo de execução (o lint não vê, porque todos compartilham o escopo). A checagem pega isso. Foi o que aconteceu com `longDate`: o smoke achou, e agora o `check-wiring` também.

Oitava separação feita (2026-12-11): a interface do BC Planner (`/calculator`) foi para `js/calculator.js` (601 linhas), com um stub `calculatorPage` (título "Planner" e "Loading..."). O **modelo** da calculadora fica no `app.js` (`calc`, `saveCalc`, `patchResult`, `calcRun`, as regras de renda, `RC_PACKS` e `RC_PRICES_DATE`, que o `tools/update-prices.mjs` reescreve no `app.js`) porque a home, o card do patch, os resets e a exportação usam. Foi para o arquivo novo o que só a tela usa: `CURRENCIES` de exibição não (ficou), mas `coinIcon`, `CALC_SPENDING`, `pullsDone`, `rcPrice`, `patchStop`, `patchCard`, `showCalc`, `calculatorHtml` e os listeners da correia (belt) e dos campos. Ficaram também `calcPhone`/`calcMore` (a timeline usa) e `longDate`; os nomes que `js/export-image.js` e `js/timeline.js` pedem do modelo têm `/* exported */` no `app.js`. A exportação do Planner passa por `exportPlanner` no `app.js`, porque um arquivo de `js/` não pode usar outro. O router só chama `showCalc`/`centerStop`/`syncRail` depois de o arquivo carregar. Testado no navegador: `/calculator` (11 paradas, escolher uma, botão "próximo", saldo gravado, as duas abas incl. Pull chance, Export image com prévia) e a home (card do patch), sem erros; smoke normal e em pt passam. O `app.js` caiu para 4,469 linhas.

**Lição para as próximas:** antes de mover, procure o uso dos nomes também em `data/*.js` (o mapa agora tem a coluna "Usado fora do app.js", mas é um indicador ruidoso), senão o erro só aparece no smoke.

Skills por personagem feitas (2026-12-11): `data/skills-data.js` (800 KB) e `data/pt/skills.js` (1,5 MB) continuam como **fonte**, mas não são mais publicados nem carregados. `tools/make-skills.mjs` (o deploy roda) gera `data/skills/<id>.js` e `data/pt/skills/<id>.js`, um por frame (~11 e ~20 KB), e o `app.js` baixa só os frames da página (`loadSkills(...frames)`, `skillsState(frame)`; a página de classes baixa os 10 frames de mecânica, a de construct só o seu). O `check-wiring` para se os arquivos gerados estiverem velhos ou se `charId` do `app.js` diferir do gerador. O ESLint ignora a fonte e os gerados. Medido: a página de um construct baixa ~11 KB de skills em vez de 800 KB (e ~20 KB em pt em vez de 1,5 MB).

CSS por página feito (2026-12-11): `style.css` (300 KB) perdeu 120 KB para `css/*.css`, carregados junto com o `js/` de cada página (`LAZY_CSS` no `app.js`; editor 39 KB, modos 33 KB, calculadora 22 KB, timeline 12 KB e os menores). A divisão foi automática: uma regra só sai do `style.css` se **todas** as classes, ids e atributos dela aparecem em um único arquivo carregado sob demanda (e em nenhum arquivo compartilhado, contando prefixos de classe montados no código). A ordem das regras em cada arquivo é a original. Conferido comparando o estilo computado de cada elemento, antes e depois, em 26 páginas e 2 larguras.

**Estado ao fim das separações (2026-12-11):** o que sobra no `app.js` é o núcleo (dados, cartões, sidebar, busca, roteador, home, páginas Assets e construct, Team Builder central, contas e sync, modelo do Planner). Não há mais bloco grande e independente; as próximas reduções seriam separar a página do construct (skills, combo, caixa de artes) e as páginas Assets, que dependem de `describe`/`unmark`/`betaItem` usados por várias páginas, então exigem um passo de reorganização do texto de skills antes.

**Objetivo:** cada seção em um arquivo, carregado só quando a página precisa, sem mudar a ordem de execução.

Situação atual, do levantamento:

- Dados até `const $ = (s, r = document)`; depois 27 seções marcadas por `/* ---------- ... ---------- */`, da linha 279 (sidebar) até a 7170 (busca).
- O HTML carrega `app.js` como script comum (sem módulo). Todas as funções são globais e se usam entre si (`route`, `$`, `web`, `avatar`, `localDay`...).
- Carregamento sob demanda já existe: `loadSkills`, `loadRoadmap`, `loadPatchHistory`, `loadModes`, `loadDamage`, `loadCommunity`, `loadScript`.
- `deploy.mjs` faz **substituições exatas** no `app.js` publicado (`const DAMAGE_ENABLED = true;`, `const MODES_DRAFT = true;`) e `check-assets`, `make-sitemap` e `make-embeds` usam a linha `const $ =` para achar o fim dos dados. Qualquer divisão precisa manter essas linhas ou atualizar os quatro scripts e o `deploy.mjs` juntos.

Passos:

1. **Mapear dependências** entre as 27 seções: para cada seção, listar as funções e variáveis que usa de outra seção (script simples com `grep` sobre os nomes de função top-level). Gerar `docs/mapa-app-js.md` com essa tabela. Nenhum arquivo muda nesse passo.
2. **Conferir os dados no topo do `app.js`** (linhas antes de `const $`): dado grande que está ali e não precisa ser carregado em toda página (ex.: `HOME_BELT`, listas de constantes) pode ir para `data/`, como os outros. Não criar um arquivo de dados em `js/`.
3. **Separar as seções independentes primeiro**, começando pelas que só carregam em páginas específicas: `news` (`updatesPage`), `modes`, `damage`, `Team Builder` (já é `editor.js`), `Privacy`, `accounts`, `profiles`, `comments`, `export`. Cada uma vira `js/<nome>.js`, carregado com `loadScript` no ponto onde a página usa, como as que já existem.
4. **Manter a ordem.** Arquivos novos são carregados na mesma ordem em que o código estava; se uma seção define algo que outra usa no carregamento (não só ao clicar), ela continua no `app.js`.
5. **Não usar `type="module"`** nesta etapa: mudaria o escopo e exigiria exportar tudo. Só depois de as etapas acima estarem estáveis, avaliar módulos.
6. **Adicionar cada arquivo novo a `SITE_FILES`** no `deploy.mjs`, senão ele não é publicado. (Hoje `SITE_FILES` lista arquivos um a um, por isso é fácil esquecer.)
7. **Atualizar o `CLAUDE.md`** (tabela "Onde está cada coisa") com os arquivos novos, e o `check-assets` para conferir que o `loadScript` aponta para um arquivo que existe.

Verificação por etapa, além da bateria completa:

- `npm run smoke -- --pt` (as páginas que usam a seção nova) e `node tools/smoke.mjs <página>` para cada página que carrega o arquivo novo.
- Teste manual, sem smoke: abrir a página pela primeira vez (sem cache), depois navegar pelo menu e voltar; esse caminho pega problemas de ordem que o smoke não pega.
- O CSP do `_headers` aceita só arquivos do próprio site: os novos arquivos ficam em `/js/` do mesmo domínio, sem inline.
- Conferir `i18n.js`: as traduções em `data/pt/ui.js` são chaves por texto em inglês; mover código não deve mudar texto, mas conferir o smoke com `--pt`.

**Riscos:**

- Cache: `/assets-web/*` fica 7 dias no navegador; arquivos `js/` novos não têm esse problema, mas um `app.js` antigo em cache pode carregar um `loadScript` que não existe mais. Conferir o nome de cada arquivo antes do deploy.
- Funções globais que dependem de ordem: o erro só aparece em um clique específico. Por isso o passo 1 (mapa) vem antes de qualquer arquivo ser movido.
- Os scripts que leem `app.js` (`check-assets`, `make-sitemap`, `make-embeds`, `deploy.mjs`) param de funcionar em silêncio se a linha de referência mudar. Atualizar todos no mesmo commit.

**Critério de conclusão:** `app.js` com menos de ~2.000 linhas (núcleo: roteamento, cartões, páginas de construct), e as seções restantes em arquivos de até ~1.000 linhas cada, todas as verificações passando e nenhum diff de saída em `.deploy/` fora dos arquivos mudados.

## Etapa 5: verificação contínua

**Feito em 2026-12-11, em parte:** `npm run verify` (`tools/verify.mjs`) e `tools/check-wiring.mjs` (loadScript, linhas trocadas pelo deploy, sufixo dos títulos; também no pre-commit). Falta: `edClean` ↔ `cleanTeam`.

**Objetivo:** pegar na hora o que hoje depende de lembrar.

- Juntar as checagens que hoje são manuais num único comando (`npm run verify`): `check-assets`, `check:api`, `lint`, `smoke` e a conferência de que todo `loadScript` aponta para arquivo existente e de que todo arquivo de `js/` e `data/` está em `SITE_FILES` ou em `DRAFT_PATHS`.
- Acrescentar ao `check-assets` as duplicações que precisam ficar iguais e hoje só são lembradas pelo `CLAUDE.md`:
  - `edClean` (`editor.js`) ↔ `cleanTeam` (`server/team.js`);
  - título de página: `make-embeds` (`SUFFIX`), `app.js` (`document.title`), `server/page-meta.js`;
  - `_headers` `/*` ↔ `server/security-headers.js` (o `check-assets` já faz isso; conferir que continua fazendo).
- Adicionar ao pre-commit a conferência de linhas de `app.js` que o deploy substitui (`DAMAGE_ENABLED`, `MODES_DRAFT`, `I18N_ENABLED`), para o deploy não falhar só na hora de publicar.

**Verificação:** rodar `npm run verify` em um estado bom e em um quebrado de propósito (um `loadScript` com nome errado) e confirmar que pega.

**Risco:** baixo; é só checagem.

## Ordem sugerida e estimativa

| Etapa | Muda o site? | Depende de | Esforço |
|---|---|---|---|
| 1. CLAUDE.md enxuto | não | — | pequeno |
| 2. docs/ organizados | não | 1 | pequeno |
| 5. verificação unificada | não | — | pequeno |
| 3. raiz | não (checar com deploy de teste) | 5 | médio |
| 4. app.js dividido | não, se nenhuma função mudar de comportamento | 5 e o mapa do passo 1 | grande |

Pode começar por 5 e 1 em paralelo, porque não mexem em código do site. A etapa 4 é a única grande e deve ser feita em sessões separadas, uma seção por vez.

## Fora deste plano

- Trocar para módulos ES (`type="module"`) e um bundler: o projeto não tem build e isso é uma decisão do usuário, não desta reorganização.
- Mudanças de comportamento, de texto ou de dados do jogo: vão para as próprias pendências.
- Tradução, contas, calculadora e beta CN: continuam como estão em `CLAUDE.md`, seção "Pendências" (vai para `docs/pendencias.md` na etapa 1).

## Pontos a confirmar com o usuário antes de começar

1. Pode separar `CLAUDE.md` em documentos, mantendo só as regras obrigatórias nele? (Recomendado.)
2. Aceita que a etapa 4 leve várias sessões, com um commit por seção?
3. `move.js` pode ser movido, ou deve ficar na raiz por causa do `dominiko.pages.dev`?
