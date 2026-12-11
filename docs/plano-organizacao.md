# Plano de organização do projeto (2026-12-10)

**Prioridade: máxima.** Ainda não implementado. Nenhuma das etapas abaixo muda o comportamento do site; cada uma tem que passar nas verificações antes da próxima.

Diagnóstico de origem: a estrutura está coerente, mas três pontos pesam: o `app.js` (7.318 linhas, 560 KB, um arquivo só), o `CLAUDE.md` (42 KB, manual e índice ao mesmo tempo) e a quantidade de documentação e de regras que precisam ser mantidas iguais em dois lugares.

## Princípios

1. **Nada de mudança de comportamento junto com reorganização.** Cada etapa é só mover ou separar código; qualquer correção encontrada no caminho vai para uma etapa própria ou para `docs/revisao-codigo.md`.
2. **Um commit por etapa**, para poder desfazer uma sem mexer nas outras. (Commit só quando o usuário pedir.)
3. **Antes de cada etapa**, rodar a bateria completa (`node tools/check-assets.mjs`, `npm run check:api`, `npm run lint`, `npm run smoke`), e depois de cada etapa, de novo. Diferença de saída do smoke antes e depois = regressão.
4. **Comparar o site gerado.** Rodar `node tools/deploy.mjs --stage-only` antes e depois e comparar `.deploy/` (exceto os hashes e o `sitemap.xml`). Se só mudar a ordem de arquivos concatenados, isso já é um sinal.

## Etapa 1: documentação do agente (CLAUDE.md)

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

**Objetivo:** tirar da raiz o que não precisa estar lá, sem quebrar o deploy.

- Mover para `tools/` ou `config/` o que é configuração e script, sem mudar o que o `SITE_FILES` publica.
- **Não mover** sem antes checar: `_headers`, `_redirects`, `404.html`, `robots.txt`, `favicon.ico`, `sitemap.xml`, os arquivos de verificação (`google634861644d6eea1e.html`, `BingSiteAuth.xml`, `bea319c537daaed1f3742f0f0812552f.txt`) e `move.js`. Esses são lidos pelo Cloudflare, pelo Google/Bing ou pelo script de deploy na raiz.
- Mover `move.js` só junto com a regra de `dominiko.pages.dev` (ele redireciona com dados do navegador): conferir com o usuário antes.
- `package.json` e `wrangler.toml` ficam na raiz (as ferramentas procuram ali).

**Verificação:** `node tools/deploy.mjs --stage-only` e comparação da pasta `.deploy/` antes e depois; `npx wrangler pages dev .deploy` com as páginas-chave (home, um construct, `/editor`, `/account`).

**Risco:** médio. Um caminho errado aqui só aparece depois do deploy; por isso a comparação de `.deploy/` é obrigatória.

## Etapa 4: dividir o `app.js`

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
