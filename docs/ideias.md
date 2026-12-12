# Ideias para o site

Só anotações, sem tempo previsto. Nada aqui está em andamento. Cada ideia começa com uma caixa: `[ ]` ainda não feita, `[x]` feita (e o texto fica riscado, `~~texto~~`). Em cima ficam as que ainda vão ser feitas, por prioridade; embaixo, as já feitas ou descartadas. Cada linha termina com `(adicionada em DD/MM/AAAA)`; ao fazer, risque o texto, marque `[x]` e mova para "Feitas" acrescentando `feita em DD/MM/AAAA` (a data do commit). Ideia nova entra no grupo de prioridade que couber. Prioridade é a minha sugestão (impacto para quem visita, esforço e o que já está pronto) e o usuário pode mudar.

## Prioridade alta

- [ ] **Renders das coatings (skins)**, depois das formas. A aba já tem setas para percorrer quantas imagens houver. Parcial: as roupas já aparecem na aba Full-body (74 de 186 com imagem na última geração de `art-data.js`); faltam as outras e capturar as coatings de verdade. (Os modelos Generic já estão feitos, ver abaixo.) (adicionada em 07/12/2026)
- [ ] **Páginas explicando classes, elementos e mecânicas do jogo**, uma página específica para cada. Parte do conteúdo já existe: `/assets/classes`, `ENERGY_INFO`, `DMG_RULES`. (adicionada em 05/12/2026)
- [ ] **Informações sobre o construct:** um texto de descrição, uma pequena sinopse sobre cada um. (adicionada em 05/12/2026)
- [ ] **Cargo de moderadores:** hoje só existem dono e admin (`needAdmin`, 2FA do Discord); falta um cargo intermediário. Cresce em importância com o número de times e comentários. (adicionada em 05/12/2026)
- [ ] **Trocar o menu lateral por outro tipo de menu**, porque as ideias novas não vão caber nele. (adicionada em 05/12/2026)

## Prioridade média

- [ ] **Loja do Simulation Score (Simulation score shop) com calculadora** de aprimoramentos de constructs. (adicionada em 06/12/2026)
- [ ] **Calculadora de Phantom Pain Scar.** (adicionada em 05/12/2026)
- [ ] **Todos os afixos e chefes do Phantom Pain Cage Intensive.** (adicionada em 05/12/2026)
- [ ] **Todas as rotações do Norman Revival Plan**, ou ao menos o que pode vir em cada mina (Pioneer e regular). (adicionada em 05/12/2026)
- [ ] **Histórico de todos os modos limitados do jogo.** (adicionada em 05/12/2026)
- [ ] **Borda das memórias conforme a função** (por exemplo, cantos destacados para cura e borda pontilhada para redução de defesa). O fundo colorido pelo bônus já existe nos menus. (adicionada em 08/12/2026)
- [ ] **Comentários do Dominik sobre cada construct:** um espaço em cada página de construct com Dominik comentando sobre aquele construct. (adicionada em 06/12/2026)
- [ ] **Páginas personalizadas para Constructs específicos**, os favoritos. (adicionada em 05/12/2026)
- [ ] **Stories recap:** resumos das histórias do jogo. (adicionada em 06/12/2026)
- [ ] **Avaliador de histórias:** página para avaliar as histórias do jogo. (adicionada em 05/12/2026)

## Prioridade baixa

- [ ] **Site em chinês:** opção de idioma chinês (a tradução pt-BR, ligada pelo botão "EN | PT", mostra o caminho: `i18n.js` e `data/pt/`). (adicionada em 05/12/2026)
- [ ] **Outras formas de login** (Google, Facebook, GitHub) ou terceirizar (Fluxer?). (adicionada em 05/12/2026)
- [ ] **Modelo (3D) do construct.** (adicionada em 05/12/2026)
- [ ] **Easter eggs da Nanami**, ligados à língua da Babilônia. (adicionada em 05/12/2026)
- [ ] **Página com tradutor da língua da Babilônia.** Material já pronto, fora do repositório, em `C:\Users\fabio\Pictures\PGR\01 Assets do Jogo\`: (adicionada em 05/12/2026)
  - `alfabeto-babilonia.zip`: projeto gerado pelo app do Claude, com `index.html` (o site completo: glifos e JS do tradutor) e um `CLAUDE.md` com as convenções do projeto.
  - `PV language.ttf`: fonte da língua. Se for usada no site, vai para `assets/fonts/` e é declarada no topo do `style.css` (o CSP não aceita fontes de fora).

## Feitas ou descartadas

Da mais recente para a mais antiga. A data de "feita" é a do commit que a trouxe; onde a ideia nasceu de algo já existente, é a data aproximada.

- [x] ~~**Renders Basic e Modified de todos os constructs.**~~ Feito: 77 constructs com `render-basic` e 78 com `render-modified` (de 88 pastas; o Chaos segue sem render). (adicionada em 07/12/2026, feita em 08/12/2026)
- [x] ~~**Total de buffs no fim da "M.I.N.D workshop"** (o Team Builder avançado), pedido no feedback do Discord.~~ Feito como a caixa Team Effects, com totais por efeito e o botão Show sources (commit "Team Effects totals"). Confirme se era isso que o pedido queria. (adicionada em 08/12/2026, feita em 08/12/2026)
- [x] ~~**Atribuir rank às builds que ficaram sem.**~~ Descartada: a aba Builds foi removida. (adicionada em 07/12/2026, descartada em 08/12/2026)
- [x] ~~**Builds populares por rank na página de cada personagem.**~~ Descartada: a aba Builds foi removida. (adicionada em 06/12/2026, descartada em 08/12/2026)
- [x] ~~**Builds gerais na página de cada construct.**~~ Feito: aba "Builds" (memórias, ressonâncias, ressonâncias de arma, Weapon Harmony) em 87 frames. **Removida em 08/12/2026** (inconsistências e variações demais; build só por time). Ver [arquivo-builds](arquivo-builds/README.md). (adicionada em 05/12/2026, removida em 08/12/2026)
- [x] ~~**Deslizar com o dedo no celular** para trocar a imagem, na caixa de artes e no visualizador ampliado.~~ (adicionada em 07/12/2026, feita em 07/12/2026)
- [x] ~~**Responder aos comentários:** hoje os comentários dos times (`comments.js`) não têm resposta.~~ Feito: um nível de respostas, aviso no sino e denúncia de comentário. (adicionada em 06/12/2026, feita em 07/12/2026)
- [x] ~~**Notificação de comentários:** avisar o autor quando uma build (time) dele receber um comentário.~~ Feito: sino no menu e lista em `/account`. (adicionada em 06/12/2026, feita em 07/12/2026)
- [x] ~~**Sprites e outros ícones dos constructs**, com opção de ver o Sprite ou o Render 3D.~~ Feito: caixa de artes com as abas Sprite, Portrait, Coatings e Render. Só o Chaos está sem render. (adicionada em 05/12/2026, feita em 07/12/2026)
- [x] ~~**Resumo de cada patch no estilo do Gray Raven** (Summary do Update Notes): acrescentar skins, Leaps etc.~~ Feito: a aba mostra frames novos, Leaps e coatings (estes só no Global). (adicionada em 05/12/2026, feita em 07/12/2026)
- [x] ~~**Resumo no perfil de cada usuário** (`/user/<id>/<nome>`): dados da conta e os personagens que a pessoa tem.~~ Feito, com os personagens marcados à mão, ícone de perfil e descrição. Para depois: ligar ao Huaxu quando o usuário informar o ID (ver a API de perfil, memória `huaxu-player-api`). (adicionada em 05/12/2026, feita em 07/12/2026)
- [x] ~~**Versão ao lado de cada patch no Update Notes.**~~ Feito: `PATCH_VERSIONS` cobre de 1.8 a 4.9, mostrado pelo `historyVersion` do `roadmap-data.js`. (adicionada em 05/12/2026, feita em 03/12/2026)
- [x] ~~**Página Teams com lista compacta de todos os times**, trocando de elemento rápido e dispensando os itens no menu lateral.~~ (adicionada em 05/12/2026, feita em 29/11/2026)
