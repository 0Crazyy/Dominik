#!/usr/bin/env node
// Builds the full update notes of the Patch History page (/patch-history): one file per patch in data/notes/, loaded only when the
// reader opens that patch, and data/patch-notes-index.js, which says which patches have notes and in which language.
//
//   node tools/make-patch-notes.mjs --discord "<export .html or its folder>" --cn "<folder of CN notices>" [--kuro "<folder of .md>"]
//
// --discord  HTML of the "pgr-update-notes" channel exported with DiscordChatExporter (Global notes since Spiral of Chronos).
//            Times there are in the exporter's time zone (Brasília, UTC-3, see --offset) and become UTC here.
// --cn       Plain text of the CN notices (《X》版本更新公告), one .txt per notice, as the Bilibili wiki gives them with ?action=raw.
// --kuro     Markdown of Global notes from pgr.kurogame.net (one .md per notice, named after the version), for the ones before the
//            Discord channel.
// --plain    One text file with several Global notes (pgr.kurogame.net, copied as plain text), each starting with a line
//            '## VERSION "Name" UPDATE NOTE' and optionally '- Capa: <banner address>' (used by --banners). For the notes before
//            the Discord channel that --kuro cannot fetch.
// --banners Also downloads the banner of each patch that has none yet in assets/patches/notes/ (Global: the image Kuro
//            posts with each note, found in the Discord export; CN: the first image of the wiki notice, listed in
//            banners.json of the --cn folder). Without it, only says that some are missing.
// Patches are matched by name to HISTORY_GLOBAL and HISTORY_CN (data/roadmap-data.js); CN names come from docs/patch-notes-cn.md.
// Only the notes of the sources given are rewritten; to remove one, delete its file in data/notes/ and run again.
// Each note is a list of blocks { title, text, fields: [[name, text]] }, text in a small Markdown (**bold**, - lists, > quotes, ### titles).
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "data/notes");
const args = Object.fromEntries(process.argv.slice(2).reduce((list, a, i, all) => a.startsWith("--") ? [...list, [a.slice(2), all[i + 1]?.startsWith("--") ? "" : all[i + 1] ?? ""]] : list, []));
const OFFSET = Number(args.offset ?? -3);

const roadmap = vm.runInNewContext(`${readFileSync(join(ROOT, "data/roadmap-data.js"), "utf8").split("/* ---------- page")[0]}\n;({ HISTORY_CN, HISTORY_GLOBAL })`);
const key = name => name.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim();
const globalByName = new Map(roadmap.HISTORY_GLOBAL.map(p => [key(p.name), p]));
// Chinese name → CN date, from the headings of docs/patch-notes-cn.md ("## 2024-02-01 · 镜像星尘 · Stars Ensnared")
const cnByChinese = new Map([...readFileSync(join(ROOT, "docs/patch-notes-cn.md"), "utf8").matchAll(/^## (\d{4}-\d{2}-\d{2}) · ([^·\n]+?) · /gm)].map(m => [m[2].trim(), m[1]]));

const decode = s => s.replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n)).replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
// "terça-feira, 12 de dezembro de 2023 11:59:PM" (the exporter's own clock) → "2023-12-13 02:59 UTC"
function utc(text) {
  const m = decode(text).match(/(\d{1,2}) de (\S+) de (\d{4})(?: (\d{1,2}):(\d{2})(?::\d{2})?:?(AM|PM))?/i);
  if (!m) return decode(text);
  const [, d, mon, y, h, min, ampm] = m, month = MONTHS.indexOf(mon.toLowerCase());
  if (month < 0) return decode(text);
  if (!h) return `${y}-${String(month + 1).padStart(2, "0")}-${d.padStart(2, "0")}`;
  const hour = (Number(h) % 12) + (ampm.toUpperCase() === "PM" ? 12 : 0);
  const date = new Date(Date.UTC(Number(y), month, Number(d), hour - OFFSET, Number(min)));
  return `${date.toISOString().slice(0, 16).replace("T", " ")} UTC`;
}
// Discord's rendered Markdown back to the small Markdown of the site
function md(html) {
  return decode(html
    .replace(/<span class="?chatlog__markdown-timestamp"? title="([^"]*)"[^>]*>[\s\S]*?<\/span>/g, (_, title) => utc(title))
    .replace(/<img[^>]*class="?chatlog__emoji[^>]*>/g, "")
    .replace(/<div class="?chatlog__markdown-quote-border"?><\/div>/g, "")
    .replace(/<div class="?chatlog__markdown-quote-content"?>([\s\S]*?)<\/div>/g, (_, inner) => `\n${inner.split(/<br\s*\/?>|\n/).map(line => `> ${line}`).join("\n")}\n`)
    .replace(/<br\s*\/?>/g, "\n")
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/g, "\n### $1\n").replace(/<h2[^>]*>([\s\S]*?)<\/h2>/g, "\n### $1\n").replace(/<h3[^>]*>([\s\S]*?)<\/h3>/g, "\n### $1\n")
    .replace(/<(strong|b)>([\s\S]*?)<\/\1>/g, (_, __, inner) => inner.split("\n").map(line => line.trim() ? `**${line.trim()}**` : "").join("\n"))
    .replace(/<(em|i)>([\s\S]*?)<\/\1>/g, "*$2*")
    .replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/g, (_, inner) => inner.split("\n").map(line => `> ${line}`).join("\n"))
    .replace(/<li>([\s\S]*?)<\/li>/g, (_, inner) => `\n- ${inner.trim()}`)
    .replace(/<a [^>]*href="?(https:[^" >]+)"?[^>]*>([\s\S]*?)<\/a>/g, "[$2]($1)")
    .replace(/<[^>]+>/g, ""))
    .replace(/\*\*\*\*/g, "")
    .replace(/^=+\s*(.*?)\s*=+$/gm, "#### $1")
    // Discord Markdown that the exporter left as text inside bold: "**### x800 Black Cards**" → "### **x800 Black Cards**"
    .replace(/^\*\*(#{1,3} |> |-# )(.*?)\*\*$/gm, "$1**$2**")
    // A message that is only a link to the official notice
    .replace(/^\[[\d\- :]+\]\((https:\/\/pgr\.kurogame\.net\/news\/\d+)\)$/, "[Official notice]($1)")
    .replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}

// The inside of the element whose opening tag carries this class, counting the nested <div>s (quotes are divs too)
function inner(html, cls, from = 0) {
  const start = html.indexOf(`class=${cls}>`, from);
  if (start < 0) return null;
  let i = start + cls.length + 7, depth = 1;
  const open = /<div\b|<\/div>/g;
  open.lastIndex = i;
  for (let m; (m = open.exec(html));) {
    depth += m[0] === "</div>" ? -1 : 1;
    if (!depth) return { text: html.slice(i, m.index), end: open.lastIndex };
  }
  return null;
}
function discordNotes(file) {
  const html = readFileSync(file, "utf8"), notes = new Map();
  let current = null;
  // Banners: the images Kuro uploads with each notice ("<18 letters>-<upload time in ms>.png"), whatever message carries them
  for (const m of html.matchAll(/media-cdn-zspms\.kurogame\.net\/pnswebsite\/website2\.0\/images\/(\d+)\/([a-z0-9]{18})-(\d{13})\.(png|jpe?g)|attachments\/\d+\/\d+\/([a-z0-9]{18})-(\d{13})\.(png|jpe?g)/g)) {
    const [name, ms, ext] = m[2] ? [m[2], Number(m[3]), m[4]] : [m[5], Number(m[6]), m[7]];
    // The folder is the upload day in China time (UTC+8); an attachment re-uploaded to Discord lost it, so it is rebuilt
    const folder = m[1] || String(Math.floor((ms + 8 * 3600e3) / 86400e3) * 86400e3 - 8 * 3600e3);
    const day = new Date(ms).toISOString().slice(0, 10);
    const patch = roadmap.HISTORY_GLOBAL.find(p => p.date >= day);
    const id = patch && `gl-${patch.date}`;
    if (id && !banners.has(id)) banners.set(id, `https://media-cdn-zspms.kurogame.net/pnswebsite/website2.0/images/${folder}/${name}-${ms}.${ext}`);
  }
  for (const message of html.split(/id=chatlog__message-container-/).slice(1)) {
    for (const embed of message.split(/<div class=chatlog__embed>/).slice(1)) {
      const titleText = md(inner(embed, "chatlog__embed-title")?.text || "");
      const version = titleText.match(/VERSION "([^"]+)" UPDATE NOTE/i);
      if (version) {
        const patch = globalByName.get(key(version[1]));
        if (!patch) { console.log(`AVISO  versão sem entrada em HISTORY_GLOBAL: ${version[1]}`); current = null; continue; }
        current = { id: `gl-${patch.date}`, blocks: [] };
        notes.set(current.id, current);
      }
      if (!current) continue;
      const description = inner(embed, "chatlog__embed-description")?.text;
      const fields = [];
      for (let at = 0, name; (name = inner(embed, "chatlog__embed-field-name", at));) {
        const value = inner(embed, "chatlog__embed-field-value", name.end);
        fields.push([md(name.text), md(value?.text || "")]);
        at = value?.end || name.end;
      }
      const block = { title: version ? "" : titleText, text: description ? md(description) : "", fields };
      if (/^[\d\- :]+$/.test(block.text) && !block.title && !fields.length) continue; // a bare timestamp, without the link it had
      if (block.title || block.text || fields.length) current.blocks.push(block);
    }
  }
  return notes;
}

// The CN wikitext, already plain (the Bilibili copy): === headings ===, {{红色|text}} highlights, * lists
function cnNotes(dir) {
  const notes = new Map();
  for (const file of readdirSync(dir).filter(f => f.endsWith(".txt"))) {
    const text = readFileSync(join(dir, file), "utf8");
    if (!text.includes("{{公告")) continue; // pages the wiki answered with an error
    const name = file.replace(/版本更新(补充)?(公告|内容)\.txt$/, "");
    if (/补充|内容/.test(file) && existsSync(join(dir, `${name}版本更新公告.txt`))) continue;
    const date = cnByChinese.get(name);
    if (!date) { console.log(`AVISO  aviso do CN sem data em patch-notes-cn.md: ${name}`); continue; }
    const body = text
      .replace(/\{\{公告[\s\S]*?\}\}/, "")
      .replace(/\{\{(?:红色|橙色|蓝色|黑幕)\|([^}]*)\}\}/g, "**$1**")
      .replace(/\{\{[^}]*\}\}/g, "")
      .replace(/(?<![*\s])\s*\*(?!\*)\s*(\d)/g, " ×$1") // "黑卡 * 600": a quantity, not Markdown
      .replace(/__TOC__/g, "")
      .split("\n").map(line => line.trim())
      .filter(line => line && !/^center\||^\[\[(File|文件)|^<|class=img/.test(line))
      .map(line => line.replace(/^=+\s*(.*?)\s*=+$/, "### $1").replace(/^\*+\s*/, "- ").replace(/\[https?:\S+ ([^\]]+)\]/g, "$1"))
      .join("\n");
    notes.set(`cn-${date}`, { id: `cn-${date}`, lang: "zh", blocks: [{ title: "", text: body, fields: [] }] });
  }
  return notes;
}

// Markdown of pgr.kurogame.net notes, as Firecrawl gives them: one .md per notice, named after the version
function kuroNotes(dir) {
  const notes = new Map();
  for (const file of readdirSync(dir).filter(f => f.endsWith(".md"))) {
    const patch = globalByName.get(key(file.replace(/\.md$/, "")));
    if (!patch) { console.log(`AVISO  arquivo sem entrada em HISTORY_GLOBAL: ${file}`); continue; }
    const text = readFileSync(join(dir, file), "utf8").replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\\\*/g, "*").replace(/\n{3,}/g, "\n\n").trim();
    notes.set(`gl-${patch.date}`, { id: `gl-${patch.date}`, blocks: [{ title: "", text, fields: [] }] });
  }
  return notes;
}

// Plain text of a Global note: "I. SECTION" headings, "=== Subsection ===" fields, "> Name" items, one paragraph per line
function plainNotes(file, banners) {
  const notes = new Map();
  for (const part of readFileSync(file, "utf8").split(/^## VERSION "/m).slice(1)) {
    const name = part.match(/^([^"]+)" UPDATE NOTE/)?.[1];
    const patch = name && globalByName.get(key(name));
    if (!patch) { console.log(`AVISO  versão sem entrada em HISTORY_GLOBAL: ${name}`); continue; }
    const cover = part.match(/^- Capa: (\S+)/m)?.[1];
    if (cover) banners.set(`gl-${patch.date}`, cover);
    const lines = part.split("\n").slice(1).filter(l => !/^- (Data de publicação no site|Capa):/.test(l)).join("\n").replace(/\n---\s*$/, "").split("\n").map(l => l.trim());
    const fix = l => l.replace(/\s*\*(?=\d)/g, " ×").replace(/^[➢>]\s+(.*)$/, "**$1**").replace(/^(MAINTENANCE [A-Z]+|SPECIAL NOTICE[A-Z ]*)$/, "**$1**");
    const body = list => list.filter(Boolean).map((l, i, all) => (i && /^- /.test(l) && /^- /.test(all[i - 1]) ? "\n" : i ? "\n\n" : "") + fix(l)).join("");
    const blocks = [];
    let block = { title: "", text: [], fields: [] }, field = null;
    const push = () => { if (block.title || block.text.length || block.fields.length) blocks.push({ title: block.title, text: body(block.text), fields: block.fields.map(([n, l]) => [n, body(l)]) }); };
    for (const line of lines) {
      const section = line.match(/^(?:I|II|III|IV|V|VI|VII)\.\s*(.*)$/);
      const sub = line.match(/^===\s*(.*?)\s*===$/);
      const target = () => field ? field[1] : block.text;
      if (section && section[1] === section[1].toUpperCase()) { push(); block = { title: line, text: [], fields: [] }; field = null; }
      else if (sub) { field = [sub[1], []]; block.fields.push(field); }
      else if (line === "PGR Team") { push(); block = { title: "", text: [line], fields: [] }; field = null; }
      else if (/^\d\.\s*\S/.test(line) && !field && block.title.startsWith("V.")) block.text.push(`### ${line.replace(/^\d\.\s*/, "")}`);
      else if (/^= .* =$/.test(line)) target().push(`### ${line.slice(2, -2)}`);
      else target().push(line);
    }
    push();
    notes.set(`gl-${patch.date}`, { id: `gl-${patch.date}`, blocks });
  }
  return notes;
}

const all = new Map(), banners = new Map();
if (args.plain) for (const [id, note] of plainNotes(args.plain, banners)) all.set(id, { ...note, lang: "en" });
if (args.kuro) for (const [id, note] of kuroNotes(args.kuro)) all.set(id, { ...note, lang: "en" });
// --discord may be the export itself or the folder that holds it (names with emojis are awkward to type)
const discordFiles = !args.discord ? [] : statSync(args.discord).isDirectory() ? readdirSync(args.discord).filter(f => f.endsWith(".html")).map(f => join(args.discord, f)) : [args.discord];
for (const file of discordFiles) for (const [id, note] of discordNotes(file)) all.set(id, { ...note, lang: "en" });
// The CN tab ends at the sync: from then on both servers share each patch, and the Global tab has it
const cnDates = new Set(roadmap.HISTORY_CN.map(p => p.date));
if (args.cn) for (const [id, note] of cnNotes(args.cn)) if (cnDates.has(id.slice(3))) all.set(id, note);
// CN banners: banners.json in the --cn folder maps each version (Chinese name) to the address of the first image of its wiki
// notice (from the wiki API: prop=imageinfo&iiprop=url; the image host, patchwiki.biligame.com, does not limit like the wiki)
const cnBanners = args.cn && existsSync(join(args.cn, "banners.json")) ? JSON.parse(readFileSync(join(args.cn, "banners.json"), "utf8")) : {};
for (const [name, file] of Object.entries(cnBanners)) {
  const date = cnByChinese.get(name);
  if (date && cnDates.has(date)) banners.set(`cn-${date}`, file);
}
if (!all.size) { console.error("ERRO   nada lido: passe --discord, --cn, --kuro ou --plain"); process.exit(1); }

// Only the notes of the sources passed now are rewritten: the others stay, so each source can be run alone
mkdirSync(OUT, { recursive: true });
for (const [id, note] of all) writeFileSync(join(OUT, `${id}.js`), `// Generated by tools/make-patch-notes.mjs: do not edit by hand
PATCH_NOTES[${JSON.stringify(id)}] = ${JSON.stringify(note.blocks)};
`);
// Banners go to assets/patches/notes/<id>.<ext>; --banners downloads the ones still missing, one at a time
const BANNERS = join(ROOT, "assets/patches/notes");
mkdirSync(BANNERS, { recursive: true });
const haveBanner = id => readdirSync(BANNERS).some(f => f.startsWith(`${id}.`));
if (args.banners !== undefined) {
  for (const [id, url] of banners) {
    if (haveBanner(id)) continue;
    const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
    if (!res.ok) { console.log(`AVISO  banner de ${id} não baixou (${res.status}): ${url}`); continue; }
    const ext = (res.headers.get("content-type") || "").match(/png|jpe?g|webp/)?.[0].replace("jpeg", "jpg") || url.split(".").pop();
    writeFileSync(join(BANNERS, `${id}.${ext}`), Buffer.from(await res.arrayBuffer()));
    console.log(`banner ${id}`);
    await new Promise(done => setTimeout(done, url.includes("biligame") ? 4000 : 1500)); // the wiki refuses fast clients
  }
} else if ([...banners.keys()].some(id => !haveBanner(id))) console.log("Há banners novos: rode de novo com --banners para baixá-los (depois, node tools/optimize-images.mjs)");
const bannerFiles = Object.fromEntries(readdirSync(BANNERS).filter(f => /\.(png|jpe?g|webp)$/.test(f)).sort().map(f => [f.replace(/\.\w+$/, ""), `assets/patches/notes/${f}`]));
const index = {};
for (const file of readdirSync(OUT).filter(f => f.endsWith(".js")).sort()) index[file.slice(0, -3)] = file.startsWith("cn-") ? "zh" : "en";
// A CN version also has official English text in the Global note of the same version, or of the integrated patch that brought it
const english = {};
for (const p of roadmap.HISTORY_CN) {
  const gl = globalByName.get(key(p.name)) || roadmap.HISTORY_GLOBAL.find(g => g.versions?.some(v => key(v) === key(p.name)));
  if (gl && index[`gl-${gl.date}`]) english[`cn-${p.date}`] = `gl-${gl.date}`;
}
writeFileSync(join(ROOT, "data/patch-notes-index.js"), `// Generated by tools/make-patch-notes.mjs: do not edit by hand. Which patches have full notes (data/notes/<id>.js) and in which
// language, and, for a CN version, the Global note with its official English text
const PATCH_NOTES_INDEX = ${JSON.stringify(index)};\nconst PATCH_NOTES_ENGLISH = ${JSON.stringify(english)};\n// Banner of each patch (assets/patches/notes/)\nconst PATCH_BANNERS = ${JSON.stringify(bannerFiles)};\n`);
console.log(`${all.size} notas salvas agora; data/notes tem ${Object.keys(index).length} (${Object.values(index).filter(l => l === "en").length} em inglês, ${Object.values(index).filter(l => l === "zh").length} em chinês); ${Object.keys(english).length} versões do CN com o texto em inglês do Global`);
