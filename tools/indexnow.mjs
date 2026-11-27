#!/usr/bin/env node
// Tells Bing (and the other IndexNow engines: Yandex, Seznam, Naver) which pages changed, so they read them again within hours
// instead of waiting for their next visit. tools/deploy.mjs runs it after publishing.
// Only pages whose HTML in .deploy/ changed since the last run are sent: tools/.indexnow-sent.json (outside git) keeps a hash of each
// page as it was sent. On a computer without that file, the first run sends every page in the sitemap.
// The key is the file <key>.txt at the site root: IndexNow reads it there to check the request comes from the site's owner.
// Run by hand: node tools/indexnow.mjs        (--dry lists what it would send, without sending)
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const STAGE = join(ROOT, ".deploy");
const STATE = join(ROOT, "tools", ".indexnow-sent.json");
const SITE = "https://dominiko.pages.dev";
const dry = process.argv.includes("--dry");

const keys = readdirSync(ROOT).filter(name => /^[0-9a-f]{32}\.txt$/.test(name));
if (keys.length !== 1) { console.error(`ERRO   esperava um arquivo de chave <32 hex>.txt na raiz do site, achei ${keys.length}.`); process.exit(1); }
const key = keys[0].slice(0, -4);
if (!existsSync(join(STAGE, "sitemap.xml"))) { console.error("ERRO   .deploy/sitemap.xml não existe: rode node tools/deploy.mjs antes."); process.exit(1); }

// The sitemap lists the pages worth searching for; each one is .deploy/<path>.html, and the home page is index.html
const urls = [...readFileSync(join(STAGE, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const fileOf = url => join(STAGE, `${decodeURI(url.slice(SITE.length + 1)) || "index"}.html`);
const hashOf = url => existsSync(fileOf(url)) ? createHash("sha1").update(readFileSync(fileOf(url))).digest("hex") : "";
const sent = existsSync(STATE) ? JSON.parse(readFileSync(STATE, "utf8")) : {};
const now = Object.fromEntries(urls.map(url => [url, hashOf(url)]));
const changed = urls.filter(url => now[url] && now[url] !== sent[url]);

if (!changed.length) { console.log("IndexNow: nenhuma página mudou desde o último aviso."); process.exit(0); }
if (dry) { console.log(`IndexNow (--dry): ${changed.length} página(s) seriam enviadas:\n${changed.join("\n")}`); process.exit(0); }

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key, keyLocation: `${SITE}/${key}.txt`, urlList: changed })
}).catch(error => ({ ok: false, status: 0, statusText: error.message }));
// 200 and 202 both mean received (202: the key is still being checked)
if (!response.ok) { console.warn(`AVISO  IndexNow recusou o aviso (${response.status} ${response.statusText}). As páginas ficam para o próximo deploy.`); process.exit(1); }
writeFileSync(STATE, JSON.stringify({ ...sent, ...Object.fromEntries(changed.map(url => [url, now[url]])) }, null, 1));
console.log(`IndexNow: ${changed.length} página(s) avisadas ao Bing.`);
