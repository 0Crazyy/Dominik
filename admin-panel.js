/* Admin panel (/admin): loads only on that page, and only for an admin account (adminPage() in app.js).
   It reads and changes data through /api/admin/*, which checks the account again on every request: hiding this file
   from someone protects nothing, the server does. Tabs: Reports (comments, then teams), Teams, Users and Log, under a row of counts (/api/admin/stats). */
const ADM_TABS = [["reported", "Reports"], ["teams", "Teams"], ["users", "Users"], ["log", "Log"]];
const ADM_STATUSES = [["approved", "On the site"], ["removed", "Taken down"], ["pending", "Waiting (old queue)"], ["rejected", "Rejected (old queue)"]];
// What can be done to a team in each status, as [action, label]
const ADM_TEAM_ACTIONS = {
  approved: [["remove", "Take down"]],
  removed: [["restore", "Restore"]],
  pending: [["approve", "Approve"], ["reject", "Reject"]],
  rejected: [["restore", "Put on the site"]]
};
// The choices of each filter. The server takes only these values (functions/api/admin/*)
const ADM_TEAM_SORTS = [["new", "Newest"], ["old", "Oldest"], ["likes", "Most liked"], ["dislikes", "Most disliked"], ["reports", "Most reported"]];
const ADM_USER_FILTERS = [["all", "All accounts"], ["admins", "Admins"], ["banned", "Banned"], ["reported", "With reports"]];
const ADM_USER_SORTS = [["seen", "Last login"], ["new", "Newest"], ["teams", "Most teams"], ["reports", "Most reports"]];
// The actions the Log records, with their label and color (bad: takes something away, good: gives it back)
const ADM_LOG_ACTIONS = { remove: ["Take down", "bad"], restore: ["Restore", "good"], approve: ["Approve", "good"], reject: ["Reject", "bad"],
  dismiss: ["Reports closed", ""], edit: ["Edit", ""], ban: ["Ban", "bad"], unban: ["Unban", "good"], promote: ["Make admin", "good"], demote: ["Remove admin", "bad"],
  purge: ["Delete archived reports", "bad"] };
// The counts at the top: [stats key, label, tab it opens, filter it sets there, color]
const ADM_TILES = [["reported", "Open reports", "reported", {}, "bad"], ["approved", "Teams on the site", "teams", { status: "approved" }, ""],
  ["removed", "Taken down", "teams", { status: "removed" }, ""], ["users", "Accounts", "users", { filter: "all" }, ""], ["banned", "Banned", "users", { filter: "banned" }, ""]];

/* exported adminPanel */
// Each tab keeps its own filters while the others are open. toggled: the rows opened (or, in Reports, closed) by hand
const adm = {
  tab: "reported",
  views: { reported: { q: "", page: "", sort: "reports" }, teams: { q: "", status: "approved", page: "", sort: "new" }, users: { q: "", filter: "all", sort: "seen" }, log: { action: "" } },
  rows: null, more: false, error: "", loading: false, asked: 0, message: "", stats: null, statsAsked: false, toggled: new Set(),
  // The reported comments, shown above the teams in Reports (/api/admin/comment-reports); null: could not be read
  comments: [],
  // The reports of each account opened in Users (/api/admin/reports), by Discord id: { received, sent } or { loading } or { error }
  reports: {}
};

function adminPanel() {
  if (!adm.rows && !adm.loading) admLoad();
  if (!adm.statsAsked) admStats();
  const s = adm.stats, badge = { reported: s?.reported, teams: s && s.approved + s.removed + s.pending + s.rejected, users: s?.users };
  const tabs = ADM_TABS.map(([key, label]) => `<button class="tool${adm.tab === key ? " on" : ""}" data-adm-tab="${key}" aria-pressed="${adm.tab === key}">${t(label)}${badge[key] !== undefined
    ? ` <span class="adm-badge${key === "reported" && badge[key] ? " bad" : ""}">${badge[key]}</span>` : ""}</button>`).join("");
  return `<h1>${t("Admin panel")}</h1><p class="sub">${t("Every action here is recorded in the Log tab.")}</p>
    ${admTiles()}
    <div class="adm-tabs" role="group">${tabs}</div>
    <div class="adm-filters">${admFilters()}</div>
    <p class="adm-message" role="status">${esc(adm.message)}</p>
    <div class="adm-body">${adm.rows ? admBody() : `<p class="empty">${t("Loading...")}</p>`}</div>`;
}
const admDraw = () => { if (location.pathname === "/admin") route(true); };

function admTiles() {
  if (!adm.stats) return `<div class="adm-tiles" aria-hidden="true"></div>`;
  return `<div class="adm-tiles">${ADM_TILES.map(([key, label, , , tone], i) =>
    `<button class="adm-tile${tone && adm.stats[key] ? ` ${tone}` : ""}" data-adm-tile="${i}"><b>${adm.stats[key]}</b><small>${t(label)}</small></button>`).join("")}</div>`;
}

// The filters of the open tab. A select's data-adm-set names the setting it changes
function admFilters() {
  const view = adm.views[adm.tab];
  const select = (key, label, options) => `<label class="adm-field"><span>${t(label)}</span><select data-adm-set="${key}">${options}</select></label>`;
  const choose = (key, list) => list.map(([value, label]) => `<option value="${esc(value)}"${value === view[key] ? " selected" : ""}>${t(label)}</option>`).join("");
  const search = placeholder => `<label class="adm-field adm-search"><span>${t("Search")}</span><input type="search" data-adm-q value="${esc(view.q)}" placeholder="${esc(t(placeholder))}"></label>`;
  if (adm.tab === "log") return select("action", "Action", choose("action", [["", "All actions"], ...Object.entries(ADM_LOG_ACTIONS).map(([key, [label]]) => [key, label])]));
  if (adm.tab === "users") return search("Name or Discord id") + select("filter", "Show", choose("filter", ADM_USER_FILTERS)) + select("sort", "Sort by", choose("sort", ADM_USER_SORTS));
  // The team pages, grouped as in the side menu
  const pages = `<option value="">${t("All pages")}</option>` + Object.entries(TEAM_LISTS).map(([kind, { label, items }]) => `<optgroup label="${esc(t(label))}">${items.map(e => {
    const path = `${kind}/${slug(e)}`;
    return `<option value="${esc(path)}"${path === view.page ? " selected" : ""}>${esc(t(e))}</option>`;
  }).join("")}</optgroup>`).join("");
  return search("Team, page, author or number") + (adm.tab === "teams" ? select("status", "Status", choose("status", ADM_STATUSES)) : "")
    + select("page", "Page", pages) + select("sort", "Sort by", choose("sort", ADM_TEAM_SORTS));
}

function admUrl(offset) {
  const view = adm.views[adm.tab], query = new URLSearchParams();
  if (adm.tab === "log") { if (view.action) query.set("action", view.action); }
  else if (adm.tab === "users") Object.entries({ q: view.q, filter: view.filter, sort: view.sort }).forEach(([k, v]) => v && query.set(k, v));
  else Object.entries({ status: adm.tab === "reported" ? "reported" : view.status, q: view.q, page: view.page, sort: view.sort }).forEach(([k, v]) => v && query.set(k, v));
  if (offset) query.set("offset", offset);
  return `/api/admin/${adm.tab === "reported" ? "teams" : adm.tab}?${query}`;
}
// more: the next page, added under the rows already shown. An answer to an older request (the search changed since) is dropped
async function admLoad(more = false) {
  const asked = ++adm.asked;
  adm.loading = true;
  const read = url => fetch(url).then(r => r.json()).catch(() => ({ error: "network" }));
  const [answer, reported] = await Promise.all([read(admUrl(more ? adm.rows.length : 0)),
    adm.tab === "reported" && !more ? read("/api/admin/comment-reports") : null]);
  if (asked !== adm.asked) return;
  if (reported) adm.comments = reported.comments || null;
  adm.loading = false;
  if (answer.error) {
    adm.error = answer.error;
    if (!more) adm.rows = [];
  } else {
    const rows = answer.teams || answer.users || answer.log || [];
    adm.error = "";
    adm.rows = more ? [...adm.rows, ...rows] : rows;
    adm.more = Boolean(answer.more);
  }
  admDraw();
}
async function admStats() {
  adm.statsAsked = true;
  const answer = await fetch("/api/admin/stats").then(r => r.json()).catch(() => null);
  if (answer && !answer.error) { adm.stats = answer; admDraw(); }
}
// Opens a tab with some filters set (the tiles, "Their teams" and the links of the Log)
function admOpen(tab, settings = {}) {
  adm.tab = tab;
  Object.assign(adm.views[tab], settings);
  adm.rows = null;
  adm.more = false;
  adm.message = "";
  adm.toggled.clear();
  admLoad();
  admDraw();
}

const admDate = ms => ms ? new Date(ms).toLocaleString(loc("en-US"), { dateStyle: "medium", timeStyle: "short" }) : "";
const admDay = ms => ms ? new Date(ms).toLocaleDateString(loc("en-US"), { dateStyle: "medium" }) : "";
const admUserLink = (id, name) => id ? `<a href="${esc(userHref(id, name || ""))}" target="_blank" rel="noopener">${esc(name || "?")}</a>` : esc(name || "?");
// "energy/fire" as the menu names it
function admPageName(path) {
  const [kind, key] = String(path).split("/"), entry = TEAM_LISTS[kind]?.items.find(e => slug(e) === key);
  return entry ? `${t(TEAM_LISTS[kind].label)} › ${t(entry)}` : path;
}

// In Reports, the reported comments come first, then the reported teams
function admBody() {
  if (adm.tab !== "reported") return admList();
  const comments = adm.comments;
  if (comments && !comments.length) return admList();
  const block = comments ? `<ul class="adm-rlist">${comments.map(admComment).join("")}</ul>` : `<p class="adm-none">${t("The list could not be loaded. Reload the page to try again.")}</p>`;
  return `<h3 class="adm-rh">${t("Comments")}${comments ? ` <span class="adm-badge">${comments.length}</span>` : ""}</h3>${block}
    ${adm.rows.length || adm.error ? `<h3 class="adm-rh">${t("Teams")}</h3>${admList()}` : ""}`;
}
function admComment(c) {
  const href = `${buildHref(c.page, `c-${c.team_id}`, c.name)}#comment-${c.id}`;
  const counted = c.reports.reduce((m, r) => m.set(r, (m.get(r) || 0) + 1), new Map());
  const button = (verdict, label, cls = "") => `<button class="tool${cls}" data-adm-comment="${c.id}" data-adm-verdict="${verdict}">${t(label)}</button>`;
  return `<li class="adm-rrow adm-comment"><div><strong><a href="${esc(href)}" target="_blank" rel="noopener">${esc(c.name)}</a></strong>
      <small>${t("by {name}", { name: admUserLink(c.user_id, c.author) })} · ${admDate(c.created)}</small>
      <p class="adm-quote">${esc(c.body)}</p>
      <ul class="adm-reports">${[...counted].map(([r, n]) => `<li>${esc(t(r))}${n > 1 ? ` <b>×${n}</b>` : ""}</li>`).join("")}</ul></div>
    <div class="adm-actions">${button("remove", "Take down", " ed-danger")}${button("dismiss", "Keep it, close the reports")}</div></li>`;
}
// Takes a reported comment down (the same request as on its page) or keeps it and closes its reports
async function admJudge(id, verdict) {
  if (verdict === "remove" && !confirm(t("Hide this comment? It stays in the database, out of sight."))) return;
  const result = verdict === "remove" ? await postJson("/api/comments", { id }, "DELETE") : await postJson("/api/admin/comment-reports", { id });
  if (["state", "gone"].includes(result.error)) {
    adm.message = t("Someone changed this first. The list was loaded again.");
    return admLoad();
  }
  adm.message = result.ok ? t("Done.") : t("That did not work. Try again.");
  if (result.ok) {
    adm.comments = adm.comments.filter(c => c.id !== id);
    commentsCache.clear();
    admStats();
  }
  admDraw();
}

function admList() {
  if (adm.error && !adm.rows.length) return `<p class="empty">${adm.error === "admin" ? t("Admins only.") : t("The list could not be loaded. Reload the page to try again.")}</p>`;
  const [row, none, cls] = { users: [admUser, "No accounts found.", " adm-users"], log: [admLogRow, "Nothing recorded yet.", " adm-log"] }[adm.tab]
    || [admTeam, adm.tab === "reported" ? "No open reports." : "No teams found.", ""];
  if (!adm.rows.length) return `<p class="empty">${t(none)}</p>`;
  const foot = `<div class="adm-foot"><span>${t("Showing {n}", { n: adm.rows.length })}</span>${adm.more
    ? `<button class="tool" data-adm-more${adm.loading ? " disabled" : ""}>${t(adm.loading ? "Loading..." : "Load more")}</button>` : ""}</div>`;
  return `<ul class="adm-list${cls}">${adm.rows.map(row).join("")}</ul>${foot}`;
}

// A team in one line: its characters, name, page, author, date, likes and reports, with its main action at the right.
// Opening the row shows what the admin needs to judge it: the reports, its tags and texts (the only free text in a team) and the rest of the actions
function admTeam(row) {
  const team = row.team, open = adm.tab === "reported" ? !adm.toggled.has(row.id) : adm.toggled.has(row.id);
  const name = row.status === "approved" ? `<a href="${esc(buildHref(row.page, `c-${row.id}`, team.name))}" target="_blank" rel="noopener">${esc(team.name)}</a>` : esc(team.name);
  const faces = team.cards.map(c => {
    const art = c.char && edChar(c.char)?.portrait;
    return art ? pic(art, `alt="${esc(c.char)}" title="${esc(c.char)}"`) : `<span class="adm-face-blank" aria-hidden="true"></span>`;
  }).join("");
  const status = row.status !== "approved" || adm.tab === "reported" ? ` <i class="adm-tag${row.status === "approved" ? " good" : " bad"}">${t(ADM_STATUSES.find(([s]) => s === row.status)?.[1] || row.status)}</i>` : "";
  const reports = row.report_count ? `<span class="adm-count bad">${tn(row.report_count, "{n} report")}</span>` : "";
  const button = ([action, label]) => `<button class="tool${["remove", "reject", "ban"].includes(action) ? " ed-danger" : ""}" data-adm-team="${row.id}" data-adm-action="${action}">${t(label)}</button>`;
  const main = (ADM_TEAM_ACTIONS[row.status] || []).map(button).join("");
  const more = [...(row.reports.length ? [["dismiss", "Keep it, close the reports"]] : [])].map(button);
  // An admin author can be banned by the owner alone, and never by themselves (functions/api/admin/users.js)
  const adminAuthor = row.author_role === "admin";
  if (row.user_id && !row.banned && row.user_id !== account.user?.id && (!adminAuthor || account.user?.owner)) more.push(`<button class="tool ed-danger" data-adm-user="${esc(row.user_id)}" data-adm-action="ban">${t("Ban the author")}</button>`);
  if (row.user_id) more.push(`<button class="tool" data-adm-find="${esc(row.author || "")}">${t("Their teams")}</button>`);
  let details = "";
  if (open) {
    // The same reason sent by several accounts shows once, with how many sent it
    const counted = row.reports.reduce((m, r) => m.set(r, (m.get(r) || 0) + 1), new Map());
    const texts = [team.tags?.length && `<p><b>${t("Tags")}</b> ${team.tags.map(esc).join(" · ")}</p>`, team.desc && `<p><b>${t("Notes")}</b> ${esc(team.desc)}</p>`, ...team.cards.flatMap(c => [c.desc && `<p><b>${esc(c.char)} · ${t("Notes")}</b> ${esc(c.desc)}</p>`,
      c.rotation && `<p><b>${esc(c.char)} · ${t("Rotation")}</b> ${esc(c.rotation)}</p>`])].filter(Boolean);
    details = `<div class="adm-more">
      ${counted.size ? `<ul class="adm-reports">${[...counted].map(([r, n]) => `<li>${esc(t(r))}${n > 1 ? ` <b>×${n}</b>` : ""}</li>`).join("")}</ul>` : ""}
      <p class="adm-chars">${team.cards.map(c => esc(c.char || "?")).join(" · ")}${team.order ? ` · ${esc(team.order)}` : ""}</p>
      ${texts.length ? `<div class="adm-texts">${texts.join("")}</div>` : `<p class="adm-none">${t("This team has no texts.")}</p>`}
      ${row.reason && row.status !== "approved" ? `<p class="adm-none">${esc(row.reason)}</p>` : ""}
      ${more.length ? `<div class="adm-actions">${more.join("")}</div>` : ""}</div>`;
  }
  return `<li class="adm-row${open ? " open" : ""}"><div class="adm-line" data-adm-line="${row.id}">
      <button class="adm-toggle" data-adm-open="${row.id}" aria-expanded="${open}" aria-label="${t("Details")}">▸</button>
      <span class="adm-faces">${faces}</span>
      <div class="adm-main"><strong><span class="adm-id">#${row.id}</span> ${name}${status}</strong>
        <small><span class="adm-m adm-m-page">${esc(admPageName(row.page))} · </span><span class="adm-m adm-m-by">${t("by {name}", { name: admUserLink(row.user_id, row.author) })}${row.banned ? ` <i class="adm-tag bad">${t("banned")}</i>` : ""} · </span><span class="adm-m adm-m-date">${admDate(row.created)} · </span><span class="adm-m adm-m-n">${gameIcon("like")}${row.likes}</span> <span class="adm-m adm-m-n adm-dislikes" title="${t("Dislikes (only admins see them)")}">${gameIcon("like")}${row.dislikes || 0}</span></small></div>
      ${reports}<div class="adm-actions">${main}</div></div>${details}</li>`;
}

function admUser(user) {
  const self = user.id === account.user?.id, actions = [];
  // Another admin can be banned or demoted by the owner alone (functions/api/admin/users.js)
  const owner = Boolean(account.user?.owner);
  if (!user.owner && !self && (!user.admin || owner)) actions.push(user.banned ? ["unban", "Unban"] : ["ban", "Ban"]);
  if (!user.banned) {
    if (!user.admin) { if (owner) actions.push(["promote", "Make admin"]); }
    else if (!user.owner && !self && owner) actions.push(["demote", "Remove admin"]);
  }
  const tags = [user.owner && [t("owner"), "good"], user.admin && [t("admin"), "good"], user.banned && [t("banned"), "bad"], user.mfa && [t("2FA"), ""], self && [t("you"), ""]]
    .filter(Boolean).map(([tag, tone]) => `<i class="adm-tag${tone ? ` ${tone}` : ""}">${tag}</i>`).join(" ");
  const cell = (label, value, tone = "") => `<span class="adm-cell"><small>${t(label)}</small><b${tone ? ` class="${tone}"` : ""}>${value}</b></span>`;
  const open = adm.toggled.has(`u:${user.id}`);
  const reports = user.reported || user.sent ? `<button class="tool adm-s2" data-adm-reports="${esc(user.id)}" aria-expanded="${open}">${t("Reports")}</button>` : "";
  return `<li class="adm-row${open ? " open" : ""}"><div class="adm-line adm-ugrid">
      <div class="adm-main"><strong>${admUserLink(user.id, user.name)}</strong> ${tags}<small>Discord ${esc(user.id)}</small></div>
      ${cell("Teams", user.teams)}${cell("Reports", user.reported, user.reported ? "bad" : "")}${cell("Joined", admDay(user.created))}${cell("Last login", admDay(user.seen))}
      <div class="adm-actions adm-uacts">${user.teams ? `<button class="tool adm-s1" data-adm-find="${esc(user.name)}">${t("Their teams")}</button>` : ""}${reports}${actions.map(([action, label]) =>
        `<button class="tool ${["ban", "unban"].includes(action) ? "adm-s3" : "adm-s4"}${["ban", "demote"].includes(action) ? " ed-danger" : ""}" data-adm-user="${esc(user.id)}" data-adm-action="${action}">${t(label)}</button>`).join("")}</div></div>${open ? admUserReports(user) : ""}</li>`;
}

// Under an account: the reports on its teams and the ones it sent, open and archived. Archived ones can be deleted, one or all
function admUserReports(user) {
  const got = adm.reports[user.id];
  if (!got || got.loading) return `<div class="adm-more"><p class="adm-none">${t("Loading...")}</p></div>`;
  if (got.error) return `<div class="adm-more"><p class="adm-none">${t("The list could not be loaded. Reload the page to try again.")}</p></div>`;
  const archived = [...got.received, ...got.sent].filter(r => r.resolved).length;
  const list = (title, rows, other) => `<h3 class="adm-rh">${t(title)} <span class="adm-badge">${rows.length}</span></h3>${rows.length
    ? `<ul class="adm-rlist">${rows.map(r => admReportRow(user, r, other)).join("")}</ul>` : `<p class="adm-none">${t("None.")}</p>`}`;
  return `<div class="adm-more">${list("On their teams", got.received, "sent by {name}")}${list("Sent by them", got.sent, "team by {name}")}
    ${archived ? `<div class="adm-actions"><button class="tool ed-danger" data-adm-purge="${esc(user.id)}">${t("Delete all archived ({n})", { n: archived })}</button></div>` : ""}</div>`;
}
function admReportRow(user, r, other) {
  const team = r.status === "approved" ? `<a href="${esc(buildHref(r.page, `c-${r.team_id}`, r.team || ""))}" target="_blank" rel="noopener">${esc(r.team || "?")}</a>` : esc(r.team || "?");
  const state = r.resolved ? `<i class="adm-tag">${t("Archived")}</i>` : `<i class="adm-tag bad">${t("Open")}</i>`;
  return `<li class="adm-rrow"><div><strong><span class="adm-id">#${r.team_id}</span> ${team} ${state}</strong>
      <p>${esc(t(r.reason))}</p>
      <small>${t(other, { name: admUserLink(r.other_id, r.other) })} · ${admDate(r.created)}${r.resolved ? ` · ${t("closed {date}", { date: admDate(r.resolved) })}` : ""}</small></div>
    ${r.resolved ? `<button class="tool ed-danger" data-adm-purge="${esc(user.id)}" data-adm-report="${r.id}">${t("Delete")}</button>` : ""}</li>`;
}
async function admLoadReports(id) {
  adm.reports[id] = { loading: true };
  const answer = await fetch(`/api/admin/reports?user=${encodeURIComponent(id)}`).then(r => r.json()).catch(() => ({ error: "network" }));
  adm.reports[id] = answer.error ? { error: answer.error } : answer;
  admDraw();
}
// One archived report (report: its id) or all of the account's archived ones
async function admPurge(id, report) {
  const got = adm.reports[id];
  if (!got?.received) return;
  const ids = report ? [Number(report)] : [...got.received, ...got.sent].filter(r => r.resolved).map(r => r.id);
  if (!ids.length || !confirm(report ? t("Delete this archived report for good?") : t("Delete all {n} archived reports of this account for good?", { n: ids.length }))) return;
  const result = await postJson("/api/admin/reports", { user: id, ids });
  adm.message = result.ok ? tn(result.deleted, "{n} report deleted.", "{n} reports deleted.") : { "no-2fa": t("Admin actions need two-factor login on your Discord account. Turn it on, then log out and back in here.") }[result.error] || t("That did not work. Try again.");
  if (result.ok) {
    const gone = new Set(ids), row = adm.rows.find(u => u.id === id);
    if (row) {
      row.reported -= got.received.filter(r => gone.has(r.id)).length;
      row.sent -= got.sent.filter(r => gone.has(r.id)).length;
    }
    got.received = got.received.filter(r => !gone.has(r.id));
    got.sent = got.sent.filter(r => !gone.has(r.id));
  }
  admDraw();
}

// "team 12" opens that team in the Teams tab, "user 1234" that account in Users
function admTarget(target) {
  const [, kind, id] = /^(team|user) (\S+)$/.exec(target) || [];
  return kind ? `<button class="adm-link" data-adm-goto="${kind === "team" ? "teams" : "users"}" data-adm-id="${esc(id)}">${esc(target)}</button>` : esc(target);
}
function admLogRow(row) {
  const [label, tone] = ADM_LOG_ACTIONS[row.action] || [row.action, ""];
  return `<li class="adm-row"><div class="adm-line adm-lgrid"><small>${admDate(row.created)}</small><span>${admUserLink(row.admin_id, row.admin)}</span>
    <span class="adm-act${tone ? ` ${tone}` : ""}">${esc(t(label))}</span><span>${admTarget(row.target)}${row.detail ? ` <small>(${esc(row.detail)})</small>` : ""}</span></div></li>`;
}

async function admAct(kind, id, action) {
  let body = { id: kind === "team" ? Number(id) : id, action };
  if (action === "ban") {
    if (!confirm(t("Ban this account? It is logged out everywhere and can't log in again until unbanned."))) return;
    body = { ...body, removeTeams: confirm(t("Also take all of this account's teams off the site?")) };
  } else if (action === "promote") {
    // Handing out admin needs the name typed back, and the account must have two-factor login on Discord
    const name = adm.rows.find(u => u.id === id)?.name || "";
    const typed = prompt(t("Make this account an admin? Admins can ban accounts and take teams down. Type its name to confirm: {name}", { name }));
    if (typed === null) return;
    body = { ...body, confirm: typed.trim() };
  } else if (["remove", "demote", "reject"].includes(action) && !confirm(t("Are you sure?"))) return;
  const result = await postJson(`/api/admin/${kind === "team" ? "teams" : "users"}`, body);
  adm.message = result.ok ? t("Done.") : { state: t("Someone changed this first. The list was loaded again."), owner: t("The owner's account can't be changed."), self: t("You can't do that to your own account."),
    mfa: t("This account needs two-factor login on Discord, and must log in to the site again so it shows. Then try again."), confirm: t("The name did not match, so nothing changed."), "owner-only": t("Only the owner can make someone an admin, or ban or demote an admin."),
    "no-2fa": t("Admin actions need two-factor login on your Discord account. Turn it on, then log out and back in here.") }[result.error] || t("That did not work. Try again.");
  if (result.error === "state") return admLoad();
  if (result.ok) {
    markFresh();
    admApply(kind, id, action, result, body.removeTeams === true);
    admStats();
  }
  admDraw();
}
// Changes the rows on screen as the server just did, so the list and the scroll stay where they are
function admApply(kind, id, action, result, removeTeams) {
  if (kind === "team") {
    const row = adm.rows.find(r => r.id === Number(id));
    if (!row) return;
    row.status = result.status;
    if (["remove", "dismiss"].includes(action)) { row.reports = []; row.report_count = 0; }
    // A team whose reports are closed leaves the Reports tab
    if (adm.tab === "reported" && !row.report_count) adm.rows = adm.rows.filter(r => r !== row);
    return;
  }
  for (const row of adm.rows) {
    if (adm.tab === "users" && row.id === id) {
      if (action === "ban") Object.assign(row, { banned: true, admin: row.owner, teams: removeTeams ? 0 : row.teams });
      if (action === "unban") row.banned = false;
      if (action === "promote") row.admin = true;
      if (action === "demote") row.admin = false;
    }
    // Banned from a team row: every team of that account shows it
    if (adm.tab !== "users" && row.user_id === id && action === "ban") {
      row.banned = true;
      if (removeTeams && row.status === "approved") row.status = "removed";
    }
  }
}

$("#main").addEventListener("click", e => {
  if (location.pathname !== "/admin") return;
  const el = e.target.closest("[data-adm-tab], [data-adm-tile], [data-adm-open], [data-adm-more], [data-adm-find], [data-adm-goto], [data-adm-action], [data-adm-reports], [data-adm-purge], [data-adm-comment]");
  if (!el) {
    // A click anywhere on a team's line, outside its links and buttons, opens it too
    const line = !e.target.closest("a, button, select, input") && e.target.closest("[data-adm-line]");
    if (line) admToggle(Number(line.dataset.admLine));
    return;
  }
  const d = el.dataset;
  if (d.admTab) admOpen(d.admTab);
  else if (d.admTile) { const [, , tab, settings] = ADM_TILES[d.admTile]; admOpen(tab, settings); }
  else if (d.admOpen) admToggle(Number(d.admOpen));
  else if ("admMore" in d) { admLoad(true); admDraw(); }
  else if ("admFind" in d) admOpen("teams", { q: d.admFind, status: "approved", page: "" });
  else if (d.admGoto) admOpen(d.admGoto, d.admGoto === "users" ? { q: d.admId, filter: "all" } : { q: d.admId, page: "" });
  else if (d.admReports) {
    const key = `u:${d.admReports}`;
    if (!adm.toggled.delete(key)) {
      adm.toggled.add(key);
      // Opened again: read again, an admin elsewhere may have closed or deleted some
      admLoadReports(d.admReports);
    }
    admDraw();
  }
  else if (d.admPurge) admPurge(d.admPurge, d.admReport);
  else if (d.admComment) admJudge(Number(d.admComment), d.admVerdict);
  else if (d.admAction) admAct(d.admTeam ? "team" : "user", d.admTeam || d.admUser, d.admAction);
});
function admToggle(id) {
  if (!adm.toggled.delete(id)) adm.toggled.add(id);
  admDraw();
}
$("#main").addEventListener("change", e => {
  const key = e.target.dataset?.admSet;
  if (!key || location.pathname !== "/admin") return;
  adm.views[adm.tab][key] = e.target.value;
  adm.rows = null;
  adm.toggled.clear();
  admLoad();
  admDraw();
});
// The search runs when typing stops
let admTimer;
$("#main").addEventListener("input", e => {
  if (!e.target.matches("[data-adm-q]")) return;
  clearTimeout(admTimer);
  const view = adm.views[adm.tab];
  admTimer = setTimeout(() => { view.q = e.target.value.trim(); admLoad(); }, 350);
});
