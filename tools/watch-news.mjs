#!/usr/bin/env node
// Watches the official news of both servers and says what is new since the last run: a patch note, an event or a notice.
//   Global: the list at pgr.kurogame.net/news (read as text)
//   CN: the JSON the pns.kurogames.com news page loads, https://media-cdn-zspms.kurogame.com/pnswebsite/website2.0/json/G144/ArticleMenu.json
//       (found in the page's script: VITE_APP_JSON_PATH; the page itself draws the list with JavaScript, so scraping it shows nothing)
// On this computer the pages are read through Jina Reader (r.jina.ai), so they are never fetched from here and no Firecrawl credit is spent.
// With CI=true (GitHub Actions) they are fetched directly. Jina is sometimes slow on the big CN file: it retries.
// Uso: node tools/watch-news.mjs            lista as notícias novas (a primeira rodada só cria a referência)
//      node tools/watch-news.mjs --salvar   grava a lista atual como referência (tools/.news-seen.json, fora do git)
// Sai com código 1 quando há notícia nova, 2 se uma fonte falhou, para um cron poder avisar.
// Patch note novo: ver docs/patch-notes-global.md, docs/patch-notes-cn.md e `make-patch-notes`.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SEEN = join(ROOT, "tools/.news-seen.json");
const GL_LIST = "https://pgr.kurogame.net/news";
const CN_JSON = "https://media-cdn-zspms.kurogame.com/pnswebsite/website2.0/json/G144/ArticleMenu.json";
const DIRECT = !!process.env.CI;

async function read(url, check) {
  const target = DIRECT ? url : `https://r.jina.ai/${url}`;
  for (let i = 0; i < 4; i++) {
    try {
      const r = await fetch(target, { headers: { "User-Agent": "Mozilla/5.0 (dominik-news)" }, signal: AbortSignal.timeout(90000) });
      const text = await r.text();
      const body = DIRECT ? text : text.slice(text.indexOf("Markdown Content:") + 17).trim();
      if (r.ok && check(body)) return body;
    } catch { /* retry */ }
    await new Promise(ok => setTimeout(ok, 3000));
  }
  throw new Error(`não consegui ler ${url}`);
}

// Each Global article is a markdown link: [TITLE 2026-11-03 17:17:59](https://pgr.kurogame.net/news/5686)
async function global() {
  const text = await read(GL_LIST, t => t.includes("/news/"));
  return [...text.matchAll(/\[([^\]]+?)\s+(\d{4}-\d{2}-\d{2}) [\d:]{8}\]\(https:\/\/pgr\.kurogame\.net\/news\/(\d+)\)/g)]
    .map(([, title, date, id]) => ({ id, date, title: title.replace(/\s+/g, " ").trim(), url: `${GL_LIST}/${id}`, patch: /UPDATE NOTE/i.test(title) }));
}
async function cn() {
  const list = JSON.parse(await read(CN_JSON, t => t.startsWith("[")));
  return list.map(a => ({ id: String(a.articleId), date: a.startTime.slice(0, 10), title: a.articleTitle.replace(/\s+/g, " ").trim(),
    url: `https://pns.kurogames.com/news/${a.articleId}`, patch: /版本一览|新版本|更新公告|维护/.test(a.articleTitle) }));
}

const raw = existsSync(SEEN) ? JSON.parse(readFileSync(SEEN, "utf8")) : null;
const before = raw && (Array.isArray(raw) ? { gl: raw } : raw); // the first version of this file was a plain list of Global ids
const now = {};
let fresh = 0, failed = false;
for (const [key, label, load] of [["gl", "Global", global], ["cn", "CN", cn]]) {
  let items;
  try { items = await load(); if (!items.length) throw new Error("nenhuma notícia achada: a fonte mudou de formato?"); }
  catch (e) { console.error(`${label}: ${e.message}`); failed = true; if (before?.[key]) now[key] = before[key]; continue; }
  now[key] = items.map(i => i.id);
  if (!before?.[key]) { console.log(`${label}: ${items.length} notícias vistas, nada para comparar (use --salvar para criar a referência).`); continue; }
  const novas = items.filter(i => !before[key].includes(i.id)).sort((a, b) => b.date.localeCompare(a.date));
  console.log(novas.length ? `${label}: ${novas.length} nova(s)` : `${label}: nenhuma notícia nova.`);
  for (const n of novas) console.log(`  ${n.date}  ${n.patch ? "[PATCH] " : ""}${n.title}\n             ${n.url}`);
  fresh += novas.length;
}
if (process.argv.includes("--salvar") && !failed) { writeFileSync(SEEN, JSON.stringify(now)); console.log("Referência gravada em tools/.news-seen.json"); }
process.exit(failed ? 2 : fresh ? 1 : 0);
