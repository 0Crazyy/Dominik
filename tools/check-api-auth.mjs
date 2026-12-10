#!/usr/bin/env node
// Checks that API routes have an explicit authentication guard or are intentionally public.
// Run it with: npm run check:api. Exit code 1 means a route needs attention.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { PUBLIC_API_ROUTES } from "../server/public-routes.js";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const API = join(ROOT, "functions", "api");
const publicRoutes = new Set(PUBLIC_API_ROUTES);
const errors = [];

function listRoutes(dir, routes = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) listRoutes(full, routes);
    else if (name.endsWith(".js")) routes.push(relative(API, full).split(sep).join("/"));
  }
  return routes;
}

function sourceWithoutComments(source) {
  return source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
}

function handlers(source) {
  const declarations = [...source.matchAll(/export\s+(?:async\s+)?function\s+(onRequest(?:Get|Post|Put|Delete|Patch))\s*\(|export\s+(?:const|let|var)\s+(onRequest(?:Get|Post|Put|Delete|Patch))\s*=\s*(?:async\s+)?(?:function\s*)?\(/g)];
  return declarations.map((declaration, index) => ({
    name: declaration[1] || declaration[2],
    source: source.slice(declaration.index, declarations[index + 1]?.index ?? source.length)
  }));
}

function hasWriteGuard(source) {
  const guards = [...source.matchAll(/\b(?:needUser|needAdmin)\s*\(([^)]*)\)/gs)];
  return guards.some(([, args]) => !/\bwrite\s*:\s*false\b/.test(args)) || /\bsameOrigin\s*\(\s*request\s*\)/.test(source);
}

const routes = listRoutes(API).sort();
const knownRoutes = new Set(routes);

for (const route of publicRoutes) {
  if (!knownRoutes.has(route)) errors.push(`${route}: está no inventário público, mas o arquivo não existe mais.`);
}

for (const route of routes) {
  const source = sourceWithoutComments(readFileSync(join(API, route), "utf8"));
  const isPublic = publicRoutes.has(route);
  const adminRoute = route.startsWith("admin/");
  const usesNeedUser = /\bneedUser\s*\(/.test(source);
  const usesNeedAdmin = /\bneedAdmin\s*\(/.test(source);

  if (!isPublic && !usesNeedUser && !usesNeedAdmin) {
    errors.push(`${route}: rota privada sem chamada a needUser() ou needAdmin().`);
  }
  if (adminRoute && !usesNeedAdmin) {
    errors.push(`${route}: rota de admin precisa chamar needAdmin(), não apenas needUser().`);
  }

  for (const handler of handlers(source)) {
    if (!["onRequestPost", "onRequestPut", "onRequestDelete", "onRequestPatch"].includes(handler.name)) continue;
    if (isPublic) {
      if (!/\bsameOrigin\s*\(\s*request\s*\)/.test(handler.source)) {
        errors.push(`${route} (${handler.name}): rota pública que escreve precisa chamar sameOrigin(request).`);
      }
    } else if (!hasWriteGuard(handler.source)) {
      errors.push(`${route} (${handler.name}): método que escreve precisa chamar needUser()/needAdmin() sem write:false, ou sameOrigin(request).`);
    }
  }
}

if (errors.length) {
  errors.forEach(error => console.error(`ERRO   ${error}`));
  console.error(`Verificação de autenticação da API: ${errors.length} erro(s) em ${routes.length} rota(s).`);
  process.exit(1);
}

console.log(`Verificação de autenticação da API: ${routes.length} rota(s) conferidas; inventário público atualizado.`);
