#!/usr/bin/env node
// Publishes the site. The repository root also holds tools/ and .claude/, so only the files below go up:
// they are copied to .deploy/ and that folder is what Cloudflare Pages receives.
// The API is staged separately in .deploy-functions/ without auth/dev.js; Wrangler builds Functions from that directory.
// Run it with: node tools/deploy.mjs     (--stage-only copies the files and stops before publishing; --sem-smoke publishes without the browser smoke)
// Once per computer: npx wrangler login. Once ever: npx wrangler pages project create dominiko --production-branch main
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const STAGE = join(ROOT, ".deploy");
const FUNCTION_STAGE = join(ROOT, ".deploy-functions");
const DEV_ROUTE = join(ROOT, "functions", "api", "auth", "dev.js");
const SITE_FILES = ["_headers", "_redirects", "404.html", "robots.txt", ".well-known", "favicon.ico", "sitemap.xml", "google634861644d6eea1e.html", "BingSiteAuth.xml", "bea319c537daaed1f3742f0f0812552f.txt", "index.html", "move.js", "style.css", "css", "app.js", "i18n.js", "editor.js", "admin-panel.js", "js", "data", "assets", "assets-web"];

const run = (command, args, cwd = ROOT) => {
  const { status } = spawnSync(command, args, { cwd, stdio: "inherit", shell: true });
  if (status) process.exit(status);
};

function findNamedFile(directory, name) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.name === name) return path;
    if (entry.isDirectory()) {
      const found = findNamedFile(path, name);
      if (found) return found;
    }
  }
  return "";
}

if (/^\s*["']?DEV_LOGIN["']?\s*=/m.test(readFileSync(join(ROOT, "wrangler.toml"), "utf8"))) {
  console.error("ERRO   wrangler.toml define DEV_LOGIN; mantenha essa variável somente em .dev.vars.");
  process.exit(1);
}

// Refreshed only when publishing: --stage-only has to work offline. A store or sheet problem warns, and the current data goes up
const refresh = script => {
  const { status } = spawnSync("node", [script], { cwd: ROOT, stdio: "inherit", shell: true });
  if (status) console.warn(`AVISO  ${script} falhou: seguindo com os dados atuais.`);
};
const stageOnly = process.argv.includes("--stage-only");
if (!stageOnly) ["tools/update-prices.mjs", "tools/update-calculator.mjs", "tools/update-timeline.mjs", "tools/make-sitemap.mjs"].forEach(refresh);
run("node", ["tools/make-catalog.mjs"]);
run("node", ["tools/make-art.mjs"]);
run("node", ["tools/make-skills.mjs"]);
run("node", ["tools/check-assets.mjs"]);
// The same checks as npm run verify, so an error that only shows when a page runs doesn't go up. The smoke (about a minute)
// runs only when publishing, and --sem-smoke skips it. --stage-only skips it too: it only prepares the folder
run("node", ["tools/check-wiring.mjs"]);
run("node", ["tools/check-api-auth.mjs"]);
run("npx", ["eslint", "."]);
if (!stageOnly && !process.argv.includes("--sem-smoke")) run("node", ["tools/smoke.mjs"]);
// Black copies of the white preview icons for WhatsApp, which paints transparency white (assets/whatsapp/, committed).
// Before the copy, so new ones go up now. Without Python, the copies already there are used
if (spawnSync("python", ["tools/whatsapp-icons.py"], { cwd: ROOT, stdio: "inherit" }).status) console.warn("AVISO  tools/whatsapp-icons.py falhou: ícones brancos novos aparecem como um quadrado branco no WhatsApp.");
rmSync(STAGE, { recursive: true, force: true });
rmSync(FUNCTION_STAGE, { recursive: true, force: true });
// The damage calculator is not ready: its two data files and js/damage.js stay out and the published app.js has it switched off
const DRAFT_PATHS = [join(ROOT, "data", "damage-formulas.js"), join(ROOT, "data", "damage-data.js"), join(ROOT, "js", "damage.js"), join(ROOT, "css", "damage.css"),
  // The skills are published as one file per frame (data/skills/, data/pt/skills/); these two are their source
  join(ROOT, "data", "skills-data.js"), join(ROOT, "data", "pt", "skills.js")];
for (const file of SITE_FILES) cpSync(join(ROOT, file), join(STAGE, file), { recursive: true, filter: src => !DRAFT_PATHS.some(path => src === path || src.startsWith(path + sep)) });
// Wrangler resolves Functions from its working directory, separate from the static asset directory.
cpSync(join(ROOT, "functions"), join(FUNCTION_STAGE, "functions"), { recursive: true, filter: src => src !== DEV_ROUTE });
cpSync(join(ROOT, "server"), join(FUNCTION_STAGE, "server"), { recursive: true });
if (existsSync(join(FUNCTION_STAGE, "functions", "api", "auth", "dev.js"))) {
  console.error("ERRO   auth/dev.js entrou na árvore de Functions de publicação; o deploy foi cancelado.");
  process.exit(1);
}
const wranglerConfig = readFileSync(join(ROOT, "wrangler.toml"), "utf8");
const stagedConfig = wranglerConfig.replace(/^pages_build_output_dir = "\.deploy"$/m, 'pages_build_output_dir = "../.deploy"');
if (stagedConfig === wranglerConfig) {
  console.error("ERRO   não encontrei pages_build_output_dir em wrangler.toml para preparar a configuração temporária.");
  process.exit(1);
}
writeFileSync(join(FUNCTION_STAGE, "wrangler.toml"), stagedConfig);
// The language button is on: the published i18n.js has to say so
if (!readFileSync(join(STAGE, "i18n.js"), "utf8").includes("const I18N_ENABLED = true;")) { console.error("ERRO   i18n.js sem a linha \"const I18N_ENABLED = true;\": o deploy parou com o botão de idioma desligado."); process.exit(1); }
const appJs = readFileSync(join(STAGE, "app.js"), "utf8").replace("const DAMAGE_ENABLED = true;", "const DAMAGE_ENABLED = false;");
if (appJs.split("const DAMAGE_ENABLED = false;").length !== 2) { console.error("ERRO   app.js sem a linha \"const DAMAGE_ENABLED = false;\": o deploy parou para não publicar a calculadora de dano."); process.exit(1); }
// Of the game modes, Clash Reflection is not ready: the published app.js hides it and /one-time (MODES_DRAFT)
const liveJs = appJs.replace("const MODES_DRAFT = true;", "const MODES_DRAFT = false;");
if (liveJs.split("const MODES_DRAFT = false;").length !== 2) { console.error("ERRO   app.js sem a linha \"const MODES_DRAFT = false;\": o deploy parou para não publicar as páginas de modos em construção."); process.exit(1); }
writeFileSync(join(STAGE, "app.js"), liveJs);
run("node", ["tools/make-embeds.mjs"]);
const devVarsPath = findNamedFile(STAGE, ".dev.vars");
if (devVarsPath) {
  console.error(`ERRO   ${devVarsPath.slice(STAGE.length + 1)} apareceu na pasta publicada; o deploy foi cancelado.`);
  process.exit(1);
}
if (stageOnly) process.exit(0);
run("npx", ["wrangler", "pages", "deploy", "../.deploy", "--project-name", "dominiko", "--branch", "main", "--commit-dirty=true"], FUNCTION_STAGE);
rmSync(FUNCTION_STAGE, { recursive: true, force: true });
// Tells Bing which pages changed. Only a warning when it fails: the site is already up
refresh("tools/indexnow.mjs");
