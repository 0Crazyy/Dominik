// Full notes tab of the Patch History page (/patch-history): the full update notes of each patch, drawn like the embeds of the Discord channel.
// Only loads on this page, together with data/roadmap-data.js (the list of patches) and data/patch-notes-index.js. The notes
// themselves are one file per patch in data/notes/, written by tools/make-patch-notes.mjs and loaded when the reader opens that patch.
const PATCH_NOTES = {};
let patchServer = "global", patchLang = "en";
const patchLoads = {};

// The small Markdown of the notes: "# " to "#### " titles, "-# " small print, "- " lists, "> " quotes; a blank line ends a paragraph, and the
// other line breaks stay, as in Discord
function patchBlocks(src) {
  let html = "", para = [], list = [], quote = [];
  const flush = () => {
    if (para.length) html += `<p>${para.map(mdInline).join("<br>")}</p>`;
    if (list.length) html += `<ul>${list.map(item => `<li>${mdInline(item)}</li>`).join("")}</ul>`;
    if (quote.length) html += `<blockquote>${quote.map(mdInline).join("<br>")}</blockquote>`;
    para = []; list = []; quote = [];
  };
  for (const raw of src.split("\n")) {
    let line = raw.trim();
    // A "**" left without its pair in the original text would bold the rest of the line: it goes
    if ((line.match(/\*\*/g) || []).length % 2) line = line.replace(/\*\*(?!.*\*\*)/, "");
    const title = line.match(/^#{1,4} (.*)$/), small = line.match(/^-# (.*)$/), item = line.match(/^- (.*)$/), quoted = line.match(/^> ?(.*)$/);
    if (!line) flush();
    else if (title) { flush(); html += `<h4>${mdInline(title[1])}</h4>`; }
    else if (small) { flush(); html += `<p class="ph-small">${mdInline(small[1])}</p>`; }
    else if (item) { if (para.length || quote.length) flush(); list.push(item[1]); }
    else if (quoted) { if (para.length || list.length) flush(); quote.push(quoted[1]); }
    else { if (list.length || quote.length) flush(); para.push(line); }
  }
  flush();
  return html;
}
const patchEmbed = block => `<div class="ph-embed">
  ${block.title ? `<h3>${mdInline(block.title)}</h3>` : ""}
  ${block.text ? `<div class="ph-text">${patchBlocks(block.text)}</div>` : ""}
  ${block.fields.length ? `<div class="ph-fields">${block.fields.map(([name, value]) => `<div class="ph-field"><h4>${mdInline(name.replace(/^#{1,4} /, ""))}</h4>${patchBlocks(value)}</div>`).join("")}</div>` : ""}
</div>`;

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
  if (!source) return `${patchBanner(id, name)}<p class="ph-none">${t("The full notes of this patch are not here yet. Its summary is in the {summary} tab.", { summary: `<a href="/patch-history/summary${id.startsWith("cn-") ? "#cn" : ""}">${t("Summary")}</a>` })}</p>`;
  if (!PATCH_NOTES[source]) {
    if (!patchLoads[source]) patchLoads[source] = loadScript(`data/notes/${source}.js`).then(() => patchRefresh(), () => { patchLoads[source] = "failed"; patchRefresh(); });
    return `<p class="ph-none">${t(patchLoads[source] === "failed" ? "Could not load this page. Reload the page to try again." : "Loading...")}</p>`;
  }
  const notice = patchNotice(id, source);
  return `${patchBanner(id, name)}${notice ? `<p class="ph-notice">${esc(notice)}</p>` : ""}<div class="ph-embeds"${source.startsWith("cn-") ? ' lang="zh-CN"' : ""}>${PATCH_NOTES[source].map(patchEmbed).join("")}</div>`;
}
// Redraws the open patches once their file arrives (or the language changes)
function patchRefresh() {
  document.querySelectorAll(".ph-patch[open]").forEach(el => { el.querySelector(".ph-body").innerHTML = patchNotesHtml(el.id); });
}

function patchEntry(p, global) {
  const id = `${global ? "gl" : "cn"}-${p.date}`;
  const has = global ? PATCH_NOTES_INDEX[id] : PATCH_NOTES_INDEX[id] || PATCH_NOTES_ENGLISH[id];
  const open = location.hash.slice(1) === id;
  return `<details class="ph-patch${has ? "" : " ph-empty"}" id="${esc(id)}"${open ? " open" : ""}>
    <summary>${PATCH_BANNERS[id] ? `<span class="ph-thumb">${pic(PATCH_BANNERS[id])}</span>` : ""}<time datetime="${esc(p.date)}">${updateDate(p.date)}</time><h2>${esc(p.name)}</h2>${p.versions ? `<span class="hist-tag">${t("Integrated")}</span>` : ""}${has ? "" : `<span class="ph-missing">${t("Summary only")}</span>`}</summary>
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
