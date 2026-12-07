// Full notes tab of the Update Notes page (/update-notes): the full update notes of each patch, drawn like the embeds of the Discord channel.
// Only loads on this page, together with data/roadmap-data.js (the list of patches) and data/patch-notes-index.js. The notes
// themselves are one file per patch in data/notes/, written by tools/make-patch-notes.mjs and loaded when the reader opens that patch.
const PATCH_NOTES = {};
let patchServer = "global", patchLang = "en";
const patchLoads = {};

// The notes write every moment as "2026-11-05 05:00 UTC". The text stays as the game wrote it, and a line under it gives the same
// moments in the reader's own time zone. Only the Global notes have this form (the China notice uses UTC+8)
const PATCH_MOMENT = /(\d{4})-(\d\d)-(\d\d) (\d\d):(\d\d) UTC(?![+-]\d)/g;
const PATCH_CLOCK = { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" };
function patchLocal(html) {
  const moments = [...html.matchAll(PATCH_MOMENT)].map(([all, y, mo, d, h, mi]) => ({ all, at: new Date(Date.UTC(y, mo - 1, d, h, mi)) })).filter(m => !isNaN(m.at));
  return !moments.length ? html : `${html}<br><span class="ph-utc">${t("In your timezone")}: ${moments.map(m => `<time datetime="${m.at.toISOString()}" title="${m.all}">${m.at.toLocaleString(loc("en-US"), PATCH_CLOCK)}</time>`).join(" – ")}</span>`;
}
// Marks Discord left in the text: "<t:2026-02-03 05:00 UTC:d>" (a timestamp whose time the export had already written out) and
// a closing "***" glued to the next list item, "* " bullets, "*600" written for "x600" (it broke the bold around it), and the
// attributes of a Discord emoji image that the export left as text
const patchTidy = text => text.replace(/<t:([^<>]*?):[a-zA-Z]>/g, "$1").replace(/\*\*\*(?=- )/g, "**\n").replace(/^\* /gm, "- ")
  .replace(/^\**==\s*(.+?)\s*==\**$/gm, "### $1")
  .replace(/ \*(?=\d)/g, " x")
  .replace(/(^>)?\s*loading="lazy"(?:\s*>?\s*(?:class|alt|title)="[^"]*")*\s*>?\s*src="[^"]*">/gm, "");
// Constructs, weapons, memories, C.U.B.s and weapon resonances that have a page on the site: a name in the notes (usually inside
// brackets, "[Vulpecula]") becomes a link to it. The first list that has a name keeps it. Coatings and the like have no page
let patchNameLinks = null;
function patchNames() {
  if (patchNameLinks) return patchNameLinks;
  const map = new Map(), plain = new Set(), add = (name, href, anywhere) => {
    if (!name || name.length < 4 || map.has(esc(name))) return;
    map.set(esc(name), href);
    if (anywhere || /[ :]/.test(name)) plain.add(esc(name));
  };
  constructRoster().forEach(c => add(c.name, characterHref(c.name), true));
  WEAPONS.forEach(w => add(w[1], weaponHref(w[1])));
  Object.values(MEMORY_TABS).flat().forEach(m => add(m[0], memoryHref(m[0]), true));
  cubList().forEach(c => add(c.name, cubHref(c.name)));
  Object.keys(RESONANCE_EFFECTS).forEach(name => add(name, resonanceHref(name)));
  const list = keys => keys.sort((x, y) => y.length - x.length).map(n => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  // A weapon or C.U.B. of one plain word ("Darkness", "Noise") is a link only inside brackets, as the notes write the items. Constructs
  // and memories, and every longer name, also anywhere in the text
  const keys = [...map.keys()];
  return patchNameLinks = { map, find: new RegExp(`(?<=\\[)(?:${list(keys)})(?=\\])|(?<!\\w)(?:${list(keys.filter(k => plain.has(k)))})(?!\\w)`, "g") };
}
// Only the text between tags, and never inside a link that is already there (the notes link some names to the wiki: those that
// the site has go to the site instead)
function patchLinkNames(html) {
  const { map, find } = patchNames();
  return html.split(/(<a\b[^>]*>[\s\S]*?<\/a>|<[^>]+>)/).map((part, i) => {
    if (i % 2) {
      const wiki = part.match(/^<a\b[^>]*href="https:\/\/grayravens\.com[^"]*"[^>]*>([\s\S]*?)<\/a>$/);
      const own = wiki && map.get(wiki[1]);
      return own ? `<a class="ph-link" href="${own}">${wiki[1]}</a>` : part;
    }
    return part.replace(find, name => `<a class="ph-link" href="${map.get(name)}">${name}</a>`);
  }).join("");
}
const patchInline = s => patchLocal(patchLinkNames(mdInline(s)));
const patchTitle = s => s.replace(/^#{1,4} +/, "");

// A quote can hold a list ("> - item"): its lines go in a list, the rest stay lines
function patchQuote(lines) {
  let html = "", items = [];
  const close = () => { if (items.length) html += `<ul>${items.map(i => `<li>${patchInline(i)}</li>`).join("")}</ul>`; items = []; };
  for (const line of lines) {
    const item = line.match(/^- (.*)$/);
    if (item) items.push(item[1]);
    else { close(); html += `<span class="ph-line">${patchInline(line)}</span>`; }
  }
  close();
  return html;
}
// The small Markdown of the notes: "# " to "#### " titles, "-# " small print, "- " lists, "> " quotes; a blank line ends a paragraph, and the
// other line breaks stay, as in Discord
function patchBlocks(src) {
  let html = "", para = [], list = [], quote = [];
  const flush = () => {
    if (para.length) html += `<p${/^\W*(Duration|Maintenance Time)\b/i.test(para[0]) ? ' class="ph-when"' : ""}>${para.map(patchInline).join("<br>")}</p>`;
    if (list.length) html += `<ul>${list.map(item => `<li>${patchInline(item)}</li>`).join("")}</ul>`;
    if (quote.length) html += `<blockquote>${patchQuote(quote)}</blockquote>`;
    para = []; list = []; quote = [];
  };
  for (const raw of patchTidy(src).split("\n")) {
    let line = raw.trim();
    // A "**" left without its pair in the original text would bold the rest of the line: it goes
    if ((line.match(/\*\*/g) || []).length % 2) line = line.replace(/\*\*(?!.*\*\*)/, "");
    const title = line.match(/^#{1,4} (.*)$/), small = line.match(/^-# (.*)$/), item = line.match(/^- (.*)$/), quoted = line.match(/^> ?(.*)$/);
    if (!line) flush();
    else if (title) { flush(); html += `<h4>${patchInline(title[1])}</h4>`; }
    else if (small) { flush(); html += `<p class="ph-small">${patchInline(small[1])}</p>`; }
    else if (item) { if (para.length || quote.length) flush(); list.push(item[1]); }
    else if (quoted) { if (para.length || list.length) flush(); quote.push(quoted[1]); }
    else { if (list.length || quote.length) flush(); para.push(line); }
  }
  flush();
  return html;
}
// Discord capped an embed, so a section came in several: one with no title, or with a "#### " one, goes on the section before it
const patchFields = fields => `<div class="ph-fields">${fields.map(([name, value]) => `<div class="ph-field"><h4>${patchInline(patchTitle(name))}</h4>${patchBlocks(value)}</div>`).join("")}</div>`;
function patchEmbeds(blocks) {
  const groups = [];
  for (const block of blocks) {
    const sub = block.title.startsWith("#");
    if (!groups.length || (block.title && !sub)) groups.push({ title: block.title, parts: [] });
    const parts = groups[groups.length - 1].parts;
    if (sub) parts.push({ html: `<h4 class="ph-sub">${patchInline(patchTitle(block.title))}</h4>` });
    if (block.text) parts.push({ html: `<div class="ph-text">${patchBlocks(block.text)}</div>` });
    if (block.fields.length) {
      const last = parts[parts.length - 1];
      if (last?.fields) last.fields.push(...block.fields);
      else parts.push({ fields: [...block.fields] });
    }
  }
  return groups.map(g => `<div class="ph-embed">
  ${g.title ? `<h3>${patchInline(patchTitle(g.title))}</h3>` : ""}
  ${g.parts.map(x => x.fields ? patchFields(x.fields) : x.html).join("")}
</div>`).join("");
}

// Which note a patch shows in the current language: on the CN tab, English is the Global note of the same version
function patchSource(id) {
  const global = id.startsWith("gl-");
  if (global || patchLang === "zh") return PATCH_NOTES_INDEX[id] ? id : null;
  return PATCH_NOTES_ENGLISH[id] || (PATCH_NOTES_INDEX[id] ? id : null);
}
function patchNotice(id, source) {
  if (id.startsWith("gl-") || !source) return "";
  if (source.startsWith("cn-")) return patchLang === "zh"
    ? t("The original notice of the China server. Times are China Standard Time (UTC+8).")
    : t("No official English note for this version: showing the original Chinese notice. Times are China Standard Time (UTC+8).");
  const gl = HISTORY_GLOBAL.find(p => `gl-${p.date}` === source);
  return gl.versions
    ? t("Official English text from the Global note of {name} ({date}), which brought the versions {list} together.", { name: gl.name, date: updateDate(gl.date), list: gl.versions.join(", ") })
    : t("Official English text from the Global note of this version ({date}). Dates and times there are the Global ones.", { date: updateDate(gl.date) });
}
// The banner of the patch itself (on the CN tab, the China one, in either language), as large as the notes allow
const patchBanner = (id, name) => PATCH_BANNERS[id] ? `<a class="ph-banner" href="${esc(PATCH_BANNERS[id])}" target="_blank" rel="noopener">${pic(PATCH_BANNERS[id], `alt="${esc(name)}"`)}</a>` : "";
function patchNotesHtml(id) {
  const source = patchSource(id), name = $(`#${id} h2`)?.textContent || "";
  if (!source) return `${patchBanner(id, name)}<p class="ph-none">${t("The full notes of this patch are not here yet. Its summary is in the {summary} tab.", { summary: `<a href="/update-notes/summary${id.startsWith("cn-") ? "#cn" : ""}">${t("Summary")}</a>` })}</p>`;
  if (!PATCH_NOTES[source]) {
    if (!patchLoads[source]) patchLoads[source] = loadScript(`data/notes/${source}.js`).then(() => patchRefresh(), () => { patchLoads[source] = "failed"; patchRefresh(); });
    return `<p class="ph-none">${t(patchLoads[source] === "failed" ? "Could not load this page. Reload the page to try again." : "Loading...")}</p>`;
  }
  const notice = patchNotice(id, source);
  return `${patchBanner(id, name)}${notice ? `<p class="ph-notice">${esc(notice)}</p>` : ""}<div class="ph-embeds"${source.startsWith("cn-") ? ' lang="zh-CN"' : ""}>${patchEmbeds(PATCH_NOTES[source])}</div>`;
}
// Redraws the open patches once their file arrives (or the language changes)
function patchRefresh() {
  document.querySelectorAll(".ph-patch[open]").forEach(el => { el.querySelector(".ph-body").innerHTML = patchNotesHtml(el.id); });
}

function patchEntry(p, global) {
  const id = `${global ? "gl" : "cn"}-${p.date}`;
  const has = global ? PATCH_NOTES_INDEX[id] : PATCH_NOTES_INDEX[id] || PATCH_NOTES_ENGLISH[id];
  const open = location.hash.slice(1) === id;
  // Under the title, so they never squeeze it; only the version sits at the far right of the box
  const tags = `${p.versions ? `<span class="hist-tag">${t("Integrated")}</span>` : ""}${historyEvent(p, global)}${has ? "" : `<span class="ph-missing">${t("Summary only")}</span>`}`;
  return `<details class="ph-patch${has ? "" : " ph-empty"}" id="${esc(id)}"${open ? " open" : ""}>
    <summary>${PATCH_BANNERS[id] ? `<span class="ph-thumb">${pic(PATCH_BANNERS[id])}</span>` : ""}<time datetime="${esc(p.date)}">${updateDate(p.date)}</time><div class="ph-title"><h2>${esc(p.name)}</h2>${tags ? `<div class="ph-tags">${tags}</div>` : ""}</div>${historyVersion(p) ? `<span class="hist-ver" title="${t("Game version")}">${historyVersion(p)}</span>` : ""}</summary>
    <div class="ph-body">${open ? patchNotesHtml(id) : ""}</div>
  </details>`;
}
function patchBody() {
  const global = patchServer === "global", list = global ? HISTORY_GLOBAL : HISTORY_CN;
  const intro = global
    ? t("The update notes of each Global patch, as the game published them. Since 2025-11-13 both servers get each patch on the same day, so these are also the China notes.")
    : t("The update notes of each China server patch up to the sync of 2025-11-13. English shows the official Global note of the same version where there is one.");
  const lang = key => `<button class="tool${patchLang === key ? " on" : ""}" type="button" data-patch-lang="${key}" aria-pressed="${patchLang === key}">${key === "zh" ? "中文" : "English"}</button>`;
  return `<p class="hist-intro">${esc(intro)}</p>
    ${global ? "" : `<div class="calc-tabs ph-langs" role="group" aria-label="${t("Language")}">${lang("en")}${lang("zh")}</div>`}
    <div class="ph-list">${[...list].reverse().map(p => patchEntry(p, global)).join("")}</div>`;
}
function patchView() {
  const tab = key => `<button class="tool${patchServer === key ? " on" : ""}" type="button" data-patch-server="${key}" aria-pressed="${patchServer === key}">${key === "cn" ? "CN" : "Global"}</button>`;
  return `<div class="calc-tabs hist-tabs" role="group" aria-label="${t("Server")}">${tab("global")}${tab("cn")}</div><div id="patchBody">${patchBody()}</div>`;
}
document.addEventListener("click", e => {
  const server = e.target.closest("[data-patch-server]"), lang = e.target.closest("[data-patch-lang]");
  if (server) {
    patchServer = server.dataset.patchServer;
    history.replaceState(history.state, "", `${location.pathname}${location.search}${patchServer === "cn" ? "#cn" : ""}`);
    document.querySelectorAll("[data-patch-server]").forEach(b => { const on = b === server; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    $("#patchBody").innerHTML = patchBody();
  } else if (lang) {
    patchLang = lang.dataset.patchLang;
    document.querySelectorAll("[data-patch-lang]").forEach(b => { const on = b === lang; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    patchRefresh();
  }
});
// A patch draws its notes the first time it opens
document.addEventListener("toggle", e => {
  const el = e.target;
  if (!el.classList?.contains("ph-patch") || !el.open) return;
  el.querySelector(".ph-body").innerHTML = patchNotesHtml(el.id);
  history.replaceState(history.state, "", `${location.pathname}${location.search}#${el.id}`);
}, true);
