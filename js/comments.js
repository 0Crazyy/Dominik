// Comments under a community team (one level of replies, /api/comments) and the report form of a team or a comment.
// Loads when a team page shows its comments or a report button is pressed (commentsSection and openReport in app.js).
// commentsCache, commentCount and anchoredAt stay in app.js: the team page and the router use them before this file loads.

// Keep in step with REASONS in functions/api/report.js
const REPORT_REASONS = ["Offensive or hateful", "Spam or advertising", "Wrong or misleading build", "Copied from someone else", "Other"];
// Keep in step with COMMENT_REASONS in functions/api/report.js
const COMMENT_REASONS = ["Offensive or hateful", "Spam or advertising", "Other"];
const COMMENT_MAX = 500;
const replyingTo = new Map(); // team id -> the comment whose reply box is open
const COMMENT_ERRORS = {
  links: "Links are not allowed in comments.",
  long: "That comment is too long.",
  limit: "You are commenting too fast. Wait a little and try again.",
  duplicate: "You already wrote that.",
  gone: "This team is no longer on the site.",
  nocomment: "The comment you were answering is gone.",
  login: "Log in with Discord to comment.",
  network: "The comment could not be sent. Check your connection and try again."
};
function commentRow(c, list) {
  const target = location.hash === `#comment-${c.id}` ? " cm-target" : "";
  if (c.deleted) return `<div class="cm cm-deleted${target}" id="comment-${c.id}"><p>${t("Comment deleted")}</p></div>`;
  const mine = account.user?.id === c.user, canDelete = mine || account.user?.admin;
  const del = canDelete ? `<button type="button" class="cm-del" data-comment-delete="${c.id}">${mine ? t("Delete") : t("Remove (admin)")}</button>` : "";
  // The name and the icon open the person's page; a deleted account has none
  const known = /^[\w-]{1,32}$/.test(c.user || "") && c.author !== "Deleted account";
  const face = known ? `<a class="cm-face" href="${esc(userHref(c.user, c.author))}" tabindex="-1" aria-hidden="true">${avatar(c.avatar)}</a>` : `<span class="cm-face">${avatar("")}</span>`;
  const name = known ? `<a href="${esc(userHref(c.user, c.author))}">${esc(c.author)}</a>` : esc(c.author);
  // Under the top comment of its group, who is being answered goes without saying
  const answered = c.replyTo && c.replyTo !== c.parent && list.find(o => o.id === c.replyTo && !o.deleted);
  const to = answered ? `<small class="cm-to">${t("Replying to {name}", { name: esc(answered.author) })}</small>` : "";
  const actions = account.user ? `<div class="cm-actions"><button type="button" data-comment-reply="${c.id}">${t("Reply")}</button>${mine ? "" : `<button type="button" data-comment-report="${c.id}">${t("Report")}</button>`}</div>` : "";
  return `<div class="cm${target}" id="comment-${c.id}">${face}<div class="cm-main"><div class="cm-head"><b>${name}</b><time datetime="${new Date(c.created).toISOString()}">${esc(localDateTime(c.created))}</time>${del}</div>${to}<p>${esc(c.body)}</p>${actions}</div></div>`;
}
// The form for a new comment, or, with the comment answered, for a reply
function commentForm(teamId, answered) {
  const label = answered ? t("Write a reply...") : t("Write a comment...");
  const cancel = answered ? `<button type="button" class="tool" data-reply-cancel>${t("Cancel")}</button>` : "";
  return `<form class="cm-form" data-comment-form="${teamId}"${answered ? ` data-reply-to="${answered.id}"` : ""}><textarea name="body" rows="${answered ? 2 : 3}" maxlength="${COMMENT_MAX}" required placeholder="${label}" aria-label="${label}"></textarea>
    <div class="cm-bar"><span class="cm-status" role="status" aria-live="polite"></span>${cancel}<button class="tool ed-primary">${answered ? t("Post reply") : t("Post comment")}</button></div></form>`;
}
// Each top comment with its replies under it, and the open reply box at the end of its group
function commentThreads(teamId, list) {
  const open = account.user && list.find(c => c.id === replyingTo.get(teamId) && !c.deleted);
  return list.filter(c => !c.parent).map(top => {
    const replies = list.filter(c => c.parent === top.id).map(c => `<li>${commentRow(c, list)}</li>`).join("");
    const form = open && (open.parent || open.id) === top.id ? commentForm(teamId, open) : "";
    return `<li>${commentRow(top, list)}${replies || form ? `<div class="cm-replies">${replies ? `<ul>${replies}</ul>` : ""}${form}</div>` : ""}</li>`;
  }).join("");
}
function commentsHtml(teamId, load = true) {
  if (!teamId) return "";
  const list = commentsCache.get(teamId);
  if (load) queueMicrotask(() => loadComments(teamId));
  const form = account.user ? commentForm(teamId)
    : account.ready ? `<p class="cm-login"><a href="${esc(signInHref())}" rel="nofollow" data-signin>${t("Log in with Discord to comment")}</a></p>` : "";
  return `<section class="comments" id="comments" data-comments="${teamId}"><h2>${gameIcon("chat")}${t("Comments")}${list ? ` (${commentCount(list)})` : ""}</h2>${form}
    ${list ? (list.length ? `<ul class="cm-list">${commentThreads(teamId, list)}</ul>` : `<p class="empty">${t("No comments yet.")}</p>`) : `<p class="empty">${t("Loading...")}</p>`}</section>`;
}
async function loadComments(teamId) {
  const result = await fetch(`/api/comments?team=${teamId}`).then(r => r.ok ? r.json() : null).catch(() => null);
  if (!result?.comments) return;
  commentsCache.set(teamId, result.comments);
  paintComments(teamId);
  toComment();
}
// A link to one comment scrolls to it once, when the comments arrive
function toComment() {
  const row = /^#comment-\d+$/.test(location.hash) && anchoredAt !== location.href && $(location.hash);
  if (!row || row.closest("[hidden]")) return;
  anchoredAt = location.href;
  row.scrollIntoView({ block: "center" });
}
// Draws the section again keeping what is typed in the comment box and in the reply box, and where the cursor was
function paintComments(teamId) {
  const count = $(`[data-guide-count="${teamId}"]`);
  if (count) count.textContent = commentsLabel(teamId);
  const box = $(`[data-comments="${teamId}"]`);
  if (!box) return;
  const find = reply => $(reply ? "[data-reply-to] textarea" : "[data-comment-form]:not([data-reply-to]) textarea", box);
  const typed = [false, true].map(reply => {
    const area = find(reply);
    return area && { reply, text: area.value, at: area === document.activeElement ? [area.selectionStart, area.selectionEnd] : null };
  }).filter(Boolean);
  const next = document.createElement("template");
  next.innerHTML = commentsSection(teamId, false);
  box.innerHTML = $("section", next.content).innerHTML;
  for (const { reply, text, at } of typed) {
    const area = find(reply);
    if (!area) continue;
    area.value = text;
    if (at) { area.focus({ preventScroll: true }); area.setSelectionRange(...at); }
  }
}
async function postComment(form) {
  const teamId = Number(form.dataset.commentForm), replyTo = Number(form.dataset.replyTo) || null;
  const area = form.elements.body, status = $(".cm-status", form), button = $("button:not([type=button])", form);
  const text = area.value.trim();
  if (!text) return;
  button.disabled = true;
  status.textContent = "";
  const result = await postJson("/api/comments", { team: teamId, body: text, replyTo });
  button.disabled = false;
  if (result.error === "login") { location.href = signInHref(); return; }
  if (!result.ok) { status.textContent = t(COMMENT_ERRORS[result.error] || COMMENT_ERRORS.network); return; }
  area.value = "";
  if (replyTo) replyingTo.delete(teamId);
  commentsCache.set(teamId, [...(commentsCache.get(teamId) || []), result.comment]);
  paintComments(teamId);
}
async function deleteComment(button) {
  const id = Number(button.dataset.commentDelete), box = button.closest("[data-comments]"), teamId = Number(box.dataset.comments);
  const mine = commentsCache.get(teamId)?.find(c => c.id === id)?.user === account.user?.id;
  if (!confirm(mine ? t("Delete this comment for good?") : t("Hide this comment? It stays in the database, out of sight."))) return;
  const result = await postJson("/api/comments", { id }, "DELETE");
  if (!result.ok) { alert(t("The comment could not be deleted. Reload the page and try again.")); return; }
  // Read again: with replies the comment stays as "deleted", and an empty one may have gone with its last reply
  loadComments(teamId);
}
// Opens the reply box under a comment's group, or closes it (id null)
function replyBox(teamId, id) {
  const open = $(`[data-comments="${teamId}"] [data-reply-to] textarea`);
  // A reply box open under another comment is closed first, so its text isn't carried to someone else
  if (open) open.value = "";
  if (id) replyingTo.set(teamId, id);
  else replyingTo.delete(teamId);
  paintComments(teamId);
  if (id) $(`[data-comments="${teamId}"] [data-reply-to] textarea`)?.focus();
}
addEventListener("submit", e => {
  if (!e.target.matches?.("[data-comment-form]")) return;
  e.preventDefault();
  postComment(e.target);
});
addEventListener("click", e => {
  const box = e.target.closest?.("[data-comments]");
  if (!box) return;
  const teamId = Number(box.dataset.comments);
  const del = e.target.closest("[data-comment-delete]"), reply = e.target.closest("[data-comment-reply]"), report = e.target.closest("[data-comment-report]");
  if (del) deleteComment(del);
  if (reply) replyBox(teamId, Number(reply.dataset.commentReply));
  if (e.target.closest("[data-reply-cancel]")) replyBox(teamId, null);
  if (report) reportBox(Number(report.dataset.commentReport), true);
});
// The report form: a reason from the list and an optional note
function reportBox(id, onComment = false) {
  const box = document.createElement("dialog");
  box.className = "report-box";
  box.innerHTML = `<h2>${onComment ? t("Report this comment") : t("Report this team")}</h2><p class="sub">${t("Tell the admins what is wrong with it. They review every report.")}</p>
    <div class="report-reasons">${(onComment ? COMMENT_REASONS : REPORT_REASONS).map((r, i) => `<label><input type="radio" name="reportReason" value="${esc(r)}"${i ? "" : " checked"}> ${t(r)}</label>`).join("")}</div>
    <label class="ed-field"><span>${t("Details · optional")}</span><textarea maxlength="300" rows="3"></textarea></label>
    <p class="report-status" role="status"></p>
    <div class="report-buttons"><button class="tool" data-report-cancel>${t("Cancel")}</button><button class="tool ed-primary" data-report-send>${t("Send report")}</button></div>`;
  document.body.append(box);
  box.addEventListener("close", () => box.remove());
  box.addEventListener("click", async e => {
    if (e.target === box || e.target.closest("[data-report-cancel]")) return box.close();
    const send = e.target.closest("[data-report-send]");
    if (!send) return;
    send.disabled = true;
    const result = await postJson("/api/report", { [onComment ? "comment" : "id"]: id, reason: $("input[name=reportReason]:checked", box).value, note: $("textarea", box).value });
    const status = $(".report-status", box);
    if (result.ok) {
      const again = onComment ? t("You already reported this comment.") : t("You already reported this team.");
      status.textContent = result.already ? again : t("Thanks. The admins will take a look.");
      send.hidden = true;
      $("[data-report-cancel]", box).textContent = t("Close");
      return;
    }
    send.disabled = false;
    status.textContent = { limit: t("You sent many reports today. Try again tomorrow."), login: t("Log in with Discord to report.") }[result.error]
      || t("The report could not be sent. Try again.");
  });
  box.showModal();
}
