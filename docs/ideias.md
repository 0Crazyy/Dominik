# Ideias para o site

Só anotações, sem tempo previsto. Nada aqui está em andamento. Cada ideia começa com uma caixa: `[ ]` ainda não feita, `[x]` feita (e o texto fica riscado, `~~texto~~`). As ideias ficam agrupadas pelo dia em que foram adicionadas; ideia nova entra no título do dia.

## 05/12/2026

- [ ] **Avaliador de histórias:** página para avaliar as histórias do jogo.
- [ ] **Site em chinês:** opção de idioma chinês (a tradução pt-BR, ligada pelo botão "EN | PT", mostra o caminho: `i18n.js` e `data/pt/`).
- [ ] **Cargo de moderadores:** hoje só existem dono e admin (`needAdmin`, 2FA do Discord); falta um cargo intermediário.
- [x] ~~**Resumo no perfil de cada usuário** (`/user/<id>/<nome>`): dados da conta e os personagens que a pessoa tem.~~ Feito, com os personagens marcados à mão, ícone de perfil e descrição. Para depois: ligar ao Huaxu quando o usuário informar o ID (ver a API de perfil, memória `huaxu-player-api`).
- [ ] **Páginas personalizadas para Constructs específicos**, os favoritos.
- [ ] **Easter eggs da Nanami**, ligados à língua da Babilônia.
- [ ] **Página com tradutor da língua da Babilônia.** Material já pronto, fora do repositório, em `C:\Users\fabio\Pictures\PGR\01 Assets do Jogo\`:
  - `alfabeto-babilonia.zip`: projeto gerado pelo app do Claude, com `index.html` (o site completo: glifos e JS do tradutor) e um `CLAUDE.md` com as convenções do projeto.
  - `PV language.ttf`: fonte da língua. Se for usada no site, vai para `assets/fonts/` e é declarada no topo do `style.css` (o CSP não aceita fontes de fora).
- [x] ~~**Builds gerais na página de cada construct.**~~ Feito: aba "Builds" (memórias, ressonâncias, ressonâncias de arma, Weapon Harmony) em 87 frames. Mostrar os times da comunidade que usam o frame não é necessário. **Removida em dezembro de 2026** (inconsistências e variações demais; build só por time). Ver [arquivo-builds](arquivo-builds/README.md).
- [x] ~~**Sprites e outros ícones dos constructs**, com opção de ver o Sprite ou o Render 3D.~~ Feito: caixa de artes com as abas Sprite, Portrait, Coatings e Render. Só o Chaos está sem render.
- [ ] **Modelo (3D) do construct.**
- [ ] **Informações sobre o construct:** um texto de descrição, uma pequena sinopse sobre cada um.
- [ ] **Páginas explicando classes, elementos e mecânicas do jogo**, uma página específica para cada. Parte do conteúdo já existe: `/assets/classes`, `ENERGY_INFO`, `DMG_RULES`.
- [x] ~~**Resumo de cada patch no estilo do Gray Raven** (Summary do Update Notes): acrescentar skins, Leaps etc.~~ Feito: a aba mostra frames novos, Leaps e coatings (estes só no Global).
- [x] ~~**Versão ao lado de cada patch no Update Notes.**~~ Feito: `PATCH_VERSIONS` cobre de 1.8 a 4.9, mostrado pelo `historyVersion` do `roadmap-data.js`.
- [ ] **Trocar o menu lateral por outro tipo de menu**, porque as ideias novas não vão caber nele.
- [ ] **Calculadora de Phantom Pain Scar.**
- [ ] **Outras formas de login** (Google, Facebook, GitHub) ou terceirizar (Fluxer?).
- [ ] **Todos os afixos e chefes do Phantom Pain Cage Intensive.**
- [ ] **Todas as rotações do Norman Revival Plan**, ou ao menos o que pode vir em cada mina (Pioneer e regular).
- [ ] **Histórico de todos os modos limitados do jogo.**
- [x] ~~**Página Teams com lista compacta de todos os times**, trocando de elemento rápido e dispensando os itens no menu lateral. Hoje `/teams` mostra a mesma grade da home.~~

## 06/12/2026

- [ ] **Loja do Simulation Score (Simulation score shop) com calculadora** de aprimoramentos de constructs.
- [x] ~~**Builds populares por rank na página de cada personagem:** uma opção que mostra as builds mais usadas, separadas por rank. A aba "Builds" de hoje (`docs/arquivo-builds/builds-data.js`) traz as recomendadas, não as populares.~~ Descartada: a aba Builds foi removida.
- [ ] **Comentários do Dominik sobre cada construct:** um espaço em cada página de construct com Dominik comentando sobre aquele construct.
- [x] ~~**Responder aos comentários:** hoje os comentários dos times (`comments.js`) não têm resposta.~~ Feito: um nível de respostas, aviso no sino e denúncia de comentário.
- [x] ~~**Notificação de comentários:** avisar o autor quando uma build (time) dele receber um comentário.~~ Feito: sino no menu e lista em `/account`.
- [ ] **Stories recap:** resumos das histórias do jogo.

## 07/12/2026

- [x] ~~**Atribuir rank às builds que ficaram sem:** 131 builds não têm rank em nenhuma fonte e aparecem sem selo no site. A lista está em [builds-sem-rank.md](arquivo-builds/builds-sem-rank.md).~~ Descartada: a aba Builds foi removida.
- [ ] **Renders Basic e Modified de todos os constructs.** Ordem na aba Render: Basic ← Modified (a que abre) → Final → formas → skins. Hoje só a Nanami: Startrail tem a Modified (`render-modified`) e nenhum tem a Basic (`render-basic`). Capturar aos poucos com o `capture-huaxu` (só com a VPN ligada) e importar com `import-art.py basic` ou `modified`; o script de captura ainda não tem uma opção para essas duas versões.
- [ ] **Renders das coatings (skins) e dos modelos generic**, depois das formas. A aba já tem setas para percorrer quantas imagens houver.
- [x] ~~**Deslizar com o dedo no celular** para trocar a imagem, na caixa de artes e no visualizador ampliado.~~ Feito.

## 08/12/2026

- [ ] **Total de buffs no fim da "M.I.N.D workshop"** (o Team Builder avançado), pedido no feedback do Discord.
- [ ] **Borda das memórias conforme a função** (por exemplo, cantos destacados para cura e borda pontilhada para redução de defesa). O fundo colorido pelo bônus já existe nos menus.
