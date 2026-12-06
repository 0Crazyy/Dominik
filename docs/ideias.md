# Ideias para o site

Só anotações, sem tempo previsto. Nada aqui está em andamento. Cada ideia começa com uma caixa: `[ ]` ainda não feita, `[x]` feita (e o texto fica riscado, `~~texto~~`).

- [ ] **Avaliador de histórias:** página para avaliar as histórias do jogo.
- [ ] **Site em chinês:** opção de idioma chinês (a tradução pt-BR, hoje desligada, mostra o caminho: `i18n.js` e `data/pt/`).
- [ ] **Cargo de moderadores:** hoje só existem dono e admin (`needAdmin`, 2FA do Discord); falta um cargo intermediário.
- [ ] **Resumo no perfil de cada usuário** (`/user/<id>/<nome>`): dados da conta e os personagens que a pessoa tem. Talvez ligar ao Huaxu quando o usuário informar o ID (ver a API de perfil, memória `huaxu-player-api`).
- [ ] **Páginas personalizadas para Constructs específicos**, os favoritos.
- [ ] **Easter eggs da Nanami**, ligados à língua da Babilônia.
- [ ] **Página com tradutor da língua da Babilônia.** Material já pronto, fora do repositório, em `C:\Users\fabio\Pictures\PGR\01 Assets do Jogo\`:
  - `alfabeto-babilonia.zip`: projeto gerado pelo app do Claude, com `index.html` (o site completo: glifos e JS do tradutor) e um `CLAUDE.md` com as convenções do projeto.
  - `PV language.ttf`: fonte da língua. Se for usada no site, vai para `assets/fonts/` e é declarada no topo do `style.css` (o CSP não aceita fontes de fora).

## Segunda leva

- [ ] **Builds gerais na página de cada construct:** a aba "Builds" já existe (memórias, ressonâncias, ressonâncias de arma, Weapon Harmony) para 23 frames; faltam os outros frames e os times da comunidade que usam aquele frame.
- [ ] **Sprites e outros ícones dos constructs.**
- [ ] **Modelo (3D) do construct.**
- [ ] **Informações sobre o construct.**
- [ ] **Página explicando classes, elementos e mecânicas do jogo.** Parte já existe: `/assets/classes`, `ENERGY_INFO`, `DMG_RULES`.
- [ ] **Resumo de cada patch no estilo do Gray Raven** (Summary do Patch History): acrescentar skins, Leaps etc. A aba já mostra frames novos e Leaps.
- [x] **Versão ao lado de cada patch no Patch History.** Feito: `PATCH_VERSIONS` cobre de 1.8 a 4.9, mostrado pelo `historyVersion` do `roadmap-data.js`.
- [ ] **Trocar o menu lateral por outro tipo de menu**, porque as ideias novas não vão caber nele.
- [ ] **Calculadora de Phantom Pain Scar.**
- [ ] **Outras formas de login** (Google, Facebook, GitHub) ou terceirizar (Fluxer?).
- [ ] **Todos os afixos e chefes do Phantom Pain Cage Intensive.**
- [ ] **Todas as rotações do Norman Revival Plan**, ou ao menos o que pode vir em cada mina (Pioneer e regular).
- [ ] **Histórico de todos os modos limitados do jogo.**
- [x] ~~**Página Teams com lista compacta de todos os times**, trocando de elemento rápido e dispensando os itens no menu lateral. Hoje `/teams` mostra a mesma grade da home.~~
