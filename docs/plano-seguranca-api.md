# Plano: segurança da API (needUser/needAdmin e auth/dev.js)

**Feito (2026-12-09).** Para quem for executar (Copilot): este arquivo é autossuficiente. Leia também o `CLAUDE.md` da raiz (convenções do projeto). Regras do projeto que valem aqui: textos do site e comentários do código em inglês; mensagens das ferramentas em `tools/` em português; **não faça commit, push nem deploy**; não edite migrações já aplicadas; JS puro, sem dependências novas em produção (só ferramentas de desenvolvimento em `package.json`).

## Contexto

API em `functions/api/` (Cloudflare Pages Functions, D1 em `env.DB`). Helpers em `server/session.js`:

- `needUser(request, env, { write = true })`: confere `env.DB`, o `Origin` quando `write` é verdadeiro (`sameOrigin`, contra CSRF) e a sessão (`currentUser`). Devolve `{ user }` ou `{ error: Response }`.
- `needAdmin(...)`: chama `needUser` e exige `isAdmin` (papel admin **e** `user.mfa`).
- `auth/dev.js`: login de teste. Hoje só responde com `env.DEV_LOGIN` definido, host `127.0.0.1`/`localhost` e `env.DB`; senão devolve 404. `DEV_LOGIN` só deve existir em `.dev.vars` (já no `.gitignore`).

Levantamento feito em 2026-12-09 (confira de novo ao começar). Rotas **sem** `needUser`/`needAdmin`:

| Rota | Observação |
|---|---|
| `auth/login.js`, `auth/callback.js` | públicas por natureza (OAuth do Discord, com `state`) |
| `auth/logout.js` | só `sameOrigin`, sem sessão: aceitável |
| `auth/dev.js` | ver parte 2 |
| `teams.js` | usa `currentUser` (leitura pública com curtidas do usuário) |
| `yt-thumb.js` | leitura pública, só ids de times publicados |
| `share.js` | tem POST (cria link curto) sem login: **verificar** `sameOrigin`, tamanho do corpo e limite por IP |

## Parte 1: garantir que toda rota nova use needUser/needAdmin

Objetivo: uma rota esquecida deve falhar numa verificação automática, não depender de revisão humana.

1. **Lista explícita de rotas públicas.** Criar `server/public-routes.js` exportando um array com os caminhos relativos a `functions/api/` que podem funcionar sem sessão (`auth/login.js`, `auth/callback.js`, `auth/logout.js`, `auth/dev.js`, `teams.js`, `yt-thumb.js`, `share.js`), cada um com um comentário de uma linha dizendo por quê.
2. **Script `tools/check-api-auth.mjs`** (mensagens em português, estilo do `tools/check-assets.mjs`; saída 0/1):
   - percorre `functions/api/**/*.js`;
   - para cada arquivo fora da lista pública, exige a chamada `needUser(` ou `needAdmin(`;
   - para arquivos em `functions/api/admin/`, exige `needAdmin(` (não só `needUser`) e proíbe `needUser(` sozinho;
   - para cada `onRequestPost|Put|Delete|Patch` fora da lista pública, exige que o handler chame `needUser`/`needAdmin` **sem** `{ write: false }`, ou `sameOrigin(`;
   - para arquivos da lista pública com método que escreve (`share.js` POST), exige `sameOrigin(`;
   - para cada arquivo da lista pública que não existe mais, avisa (lista velha).
   - Basta análise de texto (regex); não precisa de AST.
3. **Ligar a verificação:** acrescentar `"check:api": "node tools/check-api-auth.mjs"` em `package.json`, chamá-la em `tools/githooks/pre-commit` (junto do `check-assets`) e documentar a linha em "Verificar" do `CLAUDE.md` (item novo, uma linha).
4. **Rodar uma vez** e corrigir o que aparecer. Em especial, ler `functions/api/share.js` e decidir: se o POST não confere `Origin`, adicionar `sameOrigin(request)`; se não há limite por IP (veja como `submit.js` usa `ipHash` e as tabelas de limite), registrar a pendência no relatório final em vez de inventar tabela nova sem pedir.
5. **Convenção no `CLAUDE.md`**, na linha "Contas" de "Regras obrigatórias": acrescentar que rota nova da API entra em `server/public-routes.js` só se for pública de propósito, e que o `check:api` roda no pre-commit.
6. **Teste do próprio script:** criar um arquivo temporário em `functions/api/` sem `needUser`, ver o script falhar, apagar o arquivo. Não deixar arquivo de teste no repositório.

Critério de pronto: `npm run check:api` passa no estado atual (depois das correções), falha ao adicionar uma rota sem `needUser`, e o pre-commit o executa.

## Parte 2: DEV_LOGIN e auth/dev.js nunca em produção

Defesa em camadas, porque hoje a proteção é só a variável de ambiente.

1. **Tirar `auth/dev.js` do que vai ao ar.** O wrangler lê `functions/` direto da raiz (ver o comentário no topo de `tools/deploy.mjs`), então o arquivo é publicado junto. Verificar em `tools/deploy.mjs` como o deploy roda o wrangler; escolher a opção mais simples que funcione:
   - **A (preferida):** o `deploy.mjs` monta uma pasta `functions/` temporária (por exemplo em `.deploy/`) sem `auth/dev.js` e publica de lá, como já faz com `DRAFT_PATHS`; ou
   - **B:** se A exigir mudar demais o fluxo do wrangler, manter o arquivo e fazer o deploy **parar** com erro se `DEV_LOGIN` existir entre os segredos do projeto (`npx wrangler pages secret list --project-name dominiko`) ou em qualquer arquivo de variáveis que o deploy leia.
   Documentar a escolha em comentário no `deploy.mjs`.
2. **Trava no deploy contra `.dev.vars`:** o `deploy.mjs` deve falhar (mensagem em português) se `.dev.vars` aparecer dentro da pasta publicada (`.deploy/`) ou se `DEV_LOGIN` for encontrado em `wrangler.toml`.
3. **`tools/check-assets.mjs` (ou o novo `check-api-auth.mjs`):** falhar se `wrangler.toml` contiver `DEV_LOGIN`, e se `.dev.vars` não estiver no `.gitignore`.
4. **Endurecer `auth/dev.js` em si**, mantendo o comportamento local:
   - além do host, comparar `request.headers.get("cf-connecting-ip")`: no Cloudflare de produção esse cabeçalho existe; no `wrangler pages dev` local ele não vem. Se estiver presente, devolver 404. Comentar o motivo;
   - não aceitar `as=owner` se `env.OWNER_DISCORD_ID` estiver vazio (hoje cai em `"dev-owner"`; sem dono definido isso cria um admin de teste com id fixo);
   - manter o `safeBack` já usado por `startSession`.
5. **Conferir em produção (manual, usuário):** `curl -i https://dominiko.app/api/auth/dev?as=admin` deve devolver 404; `npx wrangler pages secret list --project-name dominiko` não deve listar `DEV_LOGIN`. Deixar esses dois comandos num comentário no topo de `auth/dev.js` ou em `docs/` para o usuário rodar após cada deploy. Não rodar contra produção sem o usuário pedir.
6. **Teste local:** `node tools/deploy.mjs --stage-only`, `npx wrangler d1 migrations apply dominik --local`, `npx wrangler pages dev .deploy --port 8788 --ip 127.0.0.1`, e verificar: `/api/auth/dev?as=user` ainda entra (se a opção A foi escolhida e o arquivo saiu da cópia, o `pages dev` precisa rodar da raiz, não de `.deploy`: ajustar a instrução do `CLAUDE.md`, item 5 de Verificar, e dizer ao usuário).

Critério de pronto: o deploy não leva `dev.js` (ou aborta se `DEV_LOGIN` existir), `check-assets` falha com `DEV_LOGIN` no `wrangler.toml`, `dev.js` responde 404 quando `cf-connecting-ip` existe, e o fluxo de teste local continua funcionando.

## Ordem sugerida
Parte 2 passos 3 e 4 (pequenos e isolados) → Parte 1 → Parte 2 passos 1 e 2 (mexem no deploy; testar com `--stage-only`).

## Verificação final
`node tools/check-assets.mjs`, `npm run check:api`, `npm run lint`, `npm run smoke`, e o teste local de login do passo 6 da parte 2. Informar ao usuário o resultado real de cada um e o que ficou sem testar. Sem commit.
