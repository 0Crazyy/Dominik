# Dominik

Site de builds de Punishing: Gray Raven em HTML, CSS e JS puros, sem build e sem dependências em produção. Publicado em https://dominiko.app (Cloudflare Pages, domínio próprio; o endereço antigo `dominiko.pages.dev` manda os visitantes para lá com os dados do navegador, pelo `move.js`). `package.json` existe só para as ferramentas de desenvolvimento.

Textos do site e comentários do código ficam em inglês. Mensagens das ferramentas em `tools/` ficam em português.

## Computador novo

Na primeira sessão em um computador, confira estes itens antes de qualquer tarefa. Diga ao usuário o que falta e ofereça instalar o que der para instalar pelo terminal (`winget`, `npm`, `pip`, `code --install-extension`). O login do Cloudflare abre o navegador, então quem faz é o usuário.

1. Programas: Git, Node.js (hoje v26), Python 3 e Microsoft Edge (o smoke usa o Edge).
2. `git config core.hooksPath tools/githooks`: liga o pre-commit. Essa configuração não vem no clone.
3. `npm install`: ESLint, Playwright e o wrangler (Cloudflare) das ferramentas. Use sempre `npx wrangler ...`, que roda a versão instalada no projeto, sem baixar de novo.
4. `pip install pillow numpy scipy`: para `tools/style-ranks.py` e `tools/whatsapp-icons.py` (este, o deploy roda; sem Python, ícones brancos novos ficam sem a cópia preta do WhatsApp).
5. `npx wrangler login`: só para o deploy, uma vez por computador.
6. Extensões do VS Code: ficam em `.vscode/extensions.json`, e o VS Code oferece instalar ao abrir a pasta. Para instalar de uma vez: `code --install-extension <id>` para cada uma.
7. Pastas fora do git, que só existem se o usuário tiver guardado uma cópia: `drafts/` e `Dominik - arquivos fonte/`.

## Índice dos documentos

- [docs/tabela-arquivos.md](docs/tabela-arquivos.md): **onde está cada coisa** (arquivo por arquivo). Consulte antes de mexer em dados, `app.js`, `editor.js`, API ou ferramentas.
- [docs/verificacao.md](docs/verificacao.md): como verificar (`npm run verify` roda tudo) e as armadilhas de embed, SEO, times da comunidade, deploy e cache.
- [docs/pendencias.md](docs/pendencias.md): tradução pt-BR, contas, calculadora de dano, beta CN.
- [docs/plano-organizacao.md](docs/plano-organizacao.md): plano de organização do projeto (prioridade máxima).

## Economizar contexto

- Não leia `app.js` nem `data/skills-data.js` inteiros. Busque com `Grep` e leia só o trecho. Para achar a parte da interface, busque `^/\* -{5,}` no `app.js`.
- `data/skills-data.js` é a fonte das skills; o site publica os arquivos gerados `data/skills/` e `data/pt/skills/` (`node tools/make-skills.mjs`, o deploy roda). Mudou a fonte ou `data/pt/skills.js`? Rode o gerador.
- `data/skills-data.js` e `data/assets-data.js` têm linhas muito longas: limite o resultado (`head_limit`, ou `cut -c1-200` no shell).

## Verificar (resumo)

Depois de editar, rode `npm run verify` (check-assets, check-wiring, check:api, lint e smoke; `--sem-smoke` pula o smoke) e diga o resultado. O smoke não julga aparência: para mudança visual, abra os prints de `.smoke/` com `Read`. Páginas e API específicas: ver `docs/verificacao.md`.

## Regras obrigatórias

- **Maiúsculas:** o Windows ignora, o servidor não. Um nome errado só quebra depois de publicado.
- **`_redirects`:** o Cloudflare segue essas regras mesmo quando o arquivo existe. Nunca adicione regra geral como `/assets/*`, que pegaria as imagens.
- **`_headers`:** o CSP não permite scripts inline, nem imagens ou fontes de outros sites (as fontes ficam em `assets/fonts/`, declaradas no topo do `style.css`). Tudo precisa estar no próprio site. O Cloudflare não aplica o `_headers` às respostas das Functions, então as páginas de time e de autor põem os mesmos cabeçalhos de segurança por conta própria (`server/security-headers.js`). Mudou a regra `/*` do `_headers`? Mude esse arquivo igual: o `check-assets` para quando os dois diferem.
- **`const $ = (s, r = document)`:** `check-assets`, `make-sitemap` e `make-embeds` usam essa linha para achar o fim dos dados. Se ela mudar, atualize esses scripts.
- **Horários:** nos dados e textos, escreva sempre em UTC, como `"Monday 7:00 UTC"` ou `"05:00 UTC"`. `localTimes()` no `app.js` mostra no fuso de quem visita (com o dia da semana ajustado) e deixa o UTC na dica. Só converte onde é chamada: ficha dos modos, notas do Planner e dica dos resets. Datas de times e comentários usam `localDay`/`localDateTime`.
- **Contas:** toda rota da API que muda algo passa por `needUser`/`needAdmin` do `server/session.js`, que confere a origem (contra CSRF) e a sessão. Rota nova de admin? Use `needAdmin` e grave com `logAdmin`. Rota nova só entra em `server/public-routes.js` quando for pública de propósito; `npm run check:api` confere isso no pre-commit. Tabela nova? Uma migração nova em `server/migrations/`, nunca editar as que já foram aplicadas. Dado novo ligado a uma conta entra em apagar a conta (`me.js`), em baixar os dados (`me/export.js`) e na página `/privacy`.

## Combinados

- Para adicionar personagem ou arma, use a skill `add-character`. Times e builds não são mais escritos no código: vêm do Team Builder, publicados pelas contas.
- Caixas, chips, abas, tags e botões têm cantos retos (`border-radius:0`; `50%` só para círculos pequenos, como avatares e ícones redondos). Nada de barra colorida em um lado só da caixa (`border-left`/`border-top` de destaque, ou `inset` de um lado): destaque é borda fina de 1px igual nos quatro lados, como `border:1px solid color-mix(in srgb,var(--red) 55%,transparent)`. Sublinhado de aba e linhas de tabela continuam. Pílula só se o usuário pedir; aí a linha leva `/* round: asked */`. O `check-assets` para com raio acima de 6px.
- Nunca invente dados do jogo. Quando o nome da wiki diferir do texto do site, vale o da wiki.
- Erro de grafia no texto de uma skill: confira no Huaxu. Se o jogo também erra, corrija no site mesmo assim e anote em `docs/erros-de-grafia.md`. Mudar o texto em inglês muda a chave da tradução: aplique a mesma troca em `drafts/traducao-pt/skills-pt/` e nos lotes, e em `data/team-effects-data.js` se a frase estiver lá.
- Não faça commit, push ou deploy sem o usuário pedir. O deploy (`node tools/deploy.mjs`) é o usuário quem roda.
