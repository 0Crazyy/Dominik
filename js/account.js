// The /account page (sign in, profile editing, notifications list, rename, download and erase the data), and the profile editing that
// /user/<id> shares (the admin's button to remove a description). Loads when one of those pages opens (accountPage in app.js).
// What every page needs stays in app.js: avatar, the notification menu and the account state.

// Only a path of this site, never another site (//example.com) or the Sign in page itself
const backPath = () => {
  const back = new URLSearchParams(location.search).get("back") || "";
  return /^\/(?![/\\])/.test(back) && !/^\/account(?:[/?#]|$)/.test(back) ? back : "/account";
};
async function logOut() {
  await postJson("/api/auth/logout");
  location.href = "/";
}
const BIO_MAX = 300; // keep in step with server/profile.js
function notesSection() {
  const list = Array.isArray(account.notes) ? account.notes.filter(n => NOTE_TEXT[n.type]) : null;
  return `<section class="account-card" id="notifications"><h2>${t("Notifications")}</h2>
    ${!list ? `<p class="sub">${t("Loading...")}</p>` : !list.length ? `<p class="sub">${t("Nothing yet. Comments on your teams and replies to your comments show up here.")}</p>`
      : `<ul class="note-list">${list.map(noteRow).join("")}</ul>${list.some(n => !n.read) ? `<div class="account-buttons"><button type="button" class="tool" data-notes-read>${t("Mark all as read")}</button></div>` : ""}`}</section>`;
}
// The Profile card of /account shows what is saved; the fields come out with Edit, and close again on the next visit
function profileSection() {
  const own = account.profile, head = `<section class="account-card" id="profile"><h2>${t("Profile")}</h2>`;
  if (!own || own.then) return `${head}<p class="sub">${t("Loading...")}</p></section>`;
  const count = Object.keys(own.frames).length;
  const intro = `<p class="sub">${t("Anyone can see it on your profile page. Your icon also shows beside your comments.")}</p>`;
  if (!editingProfile) return `${head}${intro}
    <div class="profile-icon">${avatar(own.avatar, " large")}<p class="profile-text${own.bio ? "" : " sub"}">${own.bio ? esc(own.bio) : t("No description yet.")}</p></div>
    <p class="sub">${count ? tn(count, "{n} construct marked.", "{n} constructs marked.") : t("No constructs marked.")}${own.hideFrames ? ` ${t("Hidden from your profile.")}` : ""}</p>
    <div class="account-buttons"><button type="button" class="tool" data-profile-edit>${t("Edit")}</button></div></section>`;
  return `${head}${intro}
    <div class="profile-icon">${avatar(own.avatar, " large")}<div class="account-buttons"><button type="button" class="tool" data-pick-avatar>${t("Choose icon")}</button>${own.avatar ? `<button type="button" class="tool" data-avatar-none>${t("Remove icon")}</button>` : ""}</div></div>
    <form class="profile-bio" data-bio><label class="ed-field"><span>${t("Description · optional")}</span><textarea name="bio" rows="3" maxlength="${BIO_MAX}">${esc(own.bio)}</textarea></label>
      <div class="cm-bar"><span class="cm-status" role="status" aria-live="polite"></span><button class="tool">${t("Save description")}</button></div></form>
    <h3>${t("Your constructs")}</h3>
    <p class="sub">${count ? tn(count, "{n} construct marked.", "{n} constructs marked.") : t("Mark the constructs you own and their ranks.")}</p>
    <div class="account-buttons"><button type="button" class="tool" data-edit-frames>${t("Edit constructs")}</button></div>
    <label class="profile-hide"><input type="checkbox" data-hide-frames${own.hideFrames ? " checked" : ""}> ${t("Hide my constructs from my profile")}</label>
    <div class="account-buttons profile-done"><button type="button" class="tool" data-profile-done>${t("Done")}</button></div></section>`;
}
// The card is replaced whole, not patched (route(true)): patching would turn the button just clicked into another one
// while its click is still being handled
function openProfile(editing) {
  editingProfile = editing;
  $("#profile").outerHTML = profileSection();
}
const PROFILE_ERRORS = {
  links: "Links are not allowed in the description.",
  long: "That description is too long.",
  wait: "Wait a minute before writing the description again.",
  daily: "You wrote too many descriptions today. Try again tomorrow.",
  saves: "Too many profile changes in the last hour. Try again later."
};
// Sends only what changed. Returns the answer, with ok when it was saved
async function saveProfile(change) {
  const result = await postJson("/api/profile", change, "PUT");
  if (result.error === "login") location.href = signInHref();
  if (result.ok) {
    account.profile = result.profile;
    account.user.avatar = result.profile.avatar;
    profiles.delete(account.user.id);
    commentsCache.clear();
  }
  return result;
}
const profileError = result => t(PROFILE_ERRORS[result.error] || "That didn't work. Reload the page and try again.");
const profileFailed = (result = {}) => alert(profileError(result));
// A box over the page with a search that hides the entries ([data-name]) that don't match. The text typed has to start
// a word of the name: "liv" finds Liv, not Oblivion
function profileBox(title, body, buttons = "") {
  const box = document.createElement("dialog");
  box.className = "report-box profile-box";
  box.innerHTML = `<h2>${title}</h2><input type="search" placeholder="${t("Search a construct")}" aria-label="${t("Search a construct")}">
    <div class="profile-grid">${body}</div><p class="report-status" role="status"></p>
    <div class="report-buttons"><button type="button" class="tool" data-box-close>${t("Cancel")}</button>${buttons}</div>`;
  document.body.append(box);
  box.addEventListener("close", () => box.remove());
  box.addEventListener("click", e => { if (e.target === box || e.target.closest("[data-box-close]")) box.close(); });
  $("input[type=search]", box).addEventListener("input", e => {
    const typed = e.target.value, items = [...box.querySelectorAll("[data-name]")];
    const found = searchQueries(typed).length ? searchRank(items, typed, item => item.dataset.name) : null;
    items.forEach(item => { item.hidden = Boolean(found && !found.has(item)); });
  });
  box.showModal();
  return box;
}
// The icons and the ranks come from the catalog, which loads with the Team Builder's code
async function pickAvatar() {
  try { await loadEditor(); } catch { return profileFailed(); }
  // One grid of icons, with no captions: the name is in the hover hint and is what the search looks at
  const kinds = { default: t("Default"), awakened: "Awakening", coating: "Coating" };
  const box = profileBox(t("Choose icon"), CATALOG.avatars.map(a => {
    const label = esc(`${a.name} · ${kinds[a.kind]}`);
    return `<button type="button" class="pick-icon${a.key === account.profile?.avatar ? " on" : ""}" data-avatar="${a.key}" data-name="${esc(a.name.toLowerCase())}" title="${label}" aria-label="${label}">${pic(`assets/profile/${a.key}.webp`)}</button>`;
  }).join(""));
  box.addEventListener("click", async e => {
    const choice = e.target.closest("[data-avatar]");
    if (!choice) return;
    const result = await saveProfile({ avatar: choice.dataset.avatar });
    if (!result.ok) return profileFailed(result);
    box.close();
    drawAccount();
    route(true);
  });
}
async function editFrames() {
  try { await loadEditor(); } catch { return profileFailed(); }
  const own = account.profile?.frames || {};
  const box = profileBox(t("Your constructs"), Object.keys(CONSTRUCTS).filter(name => CATALOG.frameRanks[name]).map(name =>
    `<label class="own-frame${own[name] ? " on" : ""}" data-name="${esc(name.toLowerCase())}"><span class="frame-art">${pic(constructPortrait(name))}</span><span class="frame-name">${esc(name)}</span>
      <select data-frame="${esc(name)}" aria-label="${esc(t("Rank of {name}", { name }))}"><option value="">—</option>${CATALOG.frameRanks[name].map(rank => `<option${own[name] === rank ? " selected" : ""}>${rank}</option>`).join("")}</select></label>`).join(""),
    `<button type="button" class="tool ed-primary" data-frames-save>${t("Save")}</button>`);
  box.addEventListener("change", e => e.target.closest(".own-frame")?.classList.toggle("on", Boolean(e.target.value)));
  box.addEventListener("click", async e => {
    const save = e.target.closest("[data-frames-save]");
    if (!save) return;
    save.disabled = true;
    const frames = Object.fromEntries([...box.querySelectorAll("[data-frame]")].filter(s => s.value).map(s => [s.dataset.frame, s.value]));
    const result = await saveProfile({ frames });
    save.disabled = false;
    if (!result.ok) { $(".report-status", box).textContent = profileError(result); return; }
    box.close();
    route(true);
  });
}
$("#main").addEventListener("submit", async e => {
  const form = e.target.closest("[data-bio]");
  if (!form) return;
  e.preventDefault();
  const status = $(".cm-status", form), button = $("button", form);
  button.disabled = true;
  const result = await saveProfile({ bio: form.elements.bio.value });
  button.disabled = false;
  if (result.ok) form.elements.bio.value = result.profile.bio;
  status.textContent = result.ok ? t("Saved.") : profileError(result);
});
$("#main").addEventListener("change", async e => {
  const hide = e.target.closest("[data-hide-frames]");
  if (!hide) return;
  const result = await saveProfile({ hideFrames: hide.checked });
  if (!result.ok) { hide.checked = !hide.checked; profileFailed(result); }
});
$("#main").addEventListener("click", async e => {
  if (e.target.closest("[data-profile-edit]")) return openProfile(true);
  if (e.target.closest("[data-profile-done]")) {
    const typed = $("[data-bio] textarea")?.value.trim();
    if (typed !== undefined && typed !== account.profile.bio && !confirm(t("Discard the description you have not saved?"))) return;
    return openProfile(false);
  }
  if (e.target.closest("[data-pick-avatar]")) pickAvatar();
  if (e.target.closest("[data-edit-frames]")) editFrames();
  if (e.target.closest("[data-avatar-none]")) {
    const result = await saveProfile({ avatar: "" });
    if (!result.ok) return profileFailed(result);
    drawAccount();
    route(true);
  }
  if (e.target.closest("[data-notes-read]")) { await readNotes({ all: true }); route(true); }
  // data-notice, not data-note: the cards' Notes tabs use that one
  const notice = e.target.closest("[data-notice]");
  if (notice) {
    const id = Number(notice.dataset.notice), found = Array.isArray(account.notes) && account.notes.find(n => n.id === id);
    if (found) guideTabs.set(found.team, "comments");
    readNotes({ id });
  }
  const remove = e.target.closest("[data-bio-remove]");
  if (remove && confirm(t("Erase this person's description? This can't be undone."))) {
    const id = remove.dataset.bioRemove, result = await postJson("/api/profile", { id }, "DELETE");
    if (!result.ok) return profileFailed();
    profiles.delete(id);
    route(true);
  }
});

// /account: the visitor's account, their teams, and their data (download or erase)
const LOGIN_NOTES = {
  expired: "The login took too long. Try again.",
  failed: "Discord did not confirm the login. Try again.",
  banned: "This account is banned from the site."
};
function accountView() {
  const head = `<h1>${t("Account")}</h1>`, note = LOGIN_NOTES[new URLSearchParams(location.search).get("login")];
  const notice = note ? `<p class="notice" role="alert">${t(note)}</p>` : "";
  if (!account.ready) return `${head}${notice}<p class="empty">${t("Loading...")}</p>`;
  const user = account.user;
  // Sent here to sign in while already logged in (a page that still thought otherwise): straight back to that page
  if (user && !note && backPath() !== "/account") {
    location.replace(backPath());
    return `${head}<p class="empty">${t("Loading...")}</p>`;
  }
  // Logged out, this is the Sign in page: one button per way to log in (only Discord for now)
  if (!user) return `<h1>${t("Sign in")}</h1>${notice}<section class="account-card signin-card">
    <p>${t("Sign in to publish teams from the Team Builder, like teams and report the ones that break the rules.")}</p>
    <div class="signin-options"><a class="signin-option" href="${esc(loginHref(backPath()))}">${pic("assets/credits/discord.png")}<span>${t("Continue with Discord")}</span></a></div>
    <p class="sub">${t("The site only reads your Discord id and name.")} <a href="/privacy">${t("How the site handles your data")}</a></p></section>`;
  if (!account.teams) {
    account.teams = fetch("/api/me?teams=1").then(r => r.json()).then(me => me.teams || []).catch(() => []);
    account.teams.then(list => { account.teams = list; if (location.pathname === "/account") route(true); });
  }
  if (!account.drafts) {
    account.drafts = fetch("/api/drafts").then(r => r.json()).then(out => out.drafts || []).catch(() => []);
    account.drafts.then(list => { account.drafts = list; if (location.pathname === "/account") route(true); });
  }
  const drafts = Array.isArray(account.drafts) ? account.drafts : null;
  const teams = Array.isArray(account.teams) ? account.teams : null;
  const row = team => `<li><a href="${esc(buildHref(team.page, `c-${team.id}`, team.name))}">${esc(team.name)}</a> <small>${esc(team.page)} · ${postedOn(localDay(team.created))} · ${gameIcon("like")}${team.likes}${team.status === "approved" ? "" : ` · ${t("taken down by an admin")}`}</small></li>`;
  if (!account.profile) {
    account.profile = fetch("/api/me?profile=1").then(r => r.json()).then(me => me.profile || null).catch(() => null);
    account.profile.then(own => { account.profile = own; if (location.pathname === "/account") route(true); });
  }
  if (!account.notes) loadNotes();
  return `${head}${notice}<section class="account-card">
      <div class="account-who">${avatar(user.avatar, " large")}<div><strong>${esc(user.name)}</strong>
        <small>Discord ${esc(user.id)}</small></div></div>
      <div class="account-buttons"><a class="tool" href="${esc(userHref(user.id, user.name))}">${t("My profile")}</a>${user.admin || user.no2fa ? `<a class="tool" href="/admin">${t("Admin panel")}</a>` : ""}<button class="tool" data-logout>${t("Log out")}</button></div>
    </section>
    ${notesSection()}
    ${profileSection()}
    <section class="account-card"><h2>${t("Username")}</h2>
      <p class="sub">${t("The name shown as the author of your teams and comments. You can change it once an hour.")}</p>
      <form class="account-buttons" data-rename><input type="text" name="name" maxlength="32" minlength="2" required value="${esc(user.name)}" aria-label="${t("Username")}" autocomplete="off">
        <button class="tool" type="submit">${t("Save name")}</button></form>
      <p class="sub" data-rename-note role="status">${user.nameNext > Date.now() ? t("You can change it again in {n} min.", { n: Math.ceil((user.nameNext - Date.now()) / 60e3) }) : ""}</p>
    </section>
    <section class="account-card"><h2>${t("Your teams")}</h2>
      ${!teams ? `<p class="sub">${t("Loading...")}</p>` : teams.length ? `<ul class="account-teams">${teams.map(row).join("")}</ul>` : `<p class="sub">${t("You have not published a team yet. Make one in the {link}.", { link: `<a href="/editor">${t("Team Builder")}</a>` })}</p>`}</section>
    <section class="account-card"><h2>${t("Your drafts")}</h2>
      <p class="sub">${t("Teams saved from the Team Builder without publishing. Only you can see them, on any device.")}</p>
      ${!drafts ? `<p class="sub">${t("Loading...")}</p>` : drafts.length ? `<ul class="account-teams">${drafts.map(d => `<li><a href="/editor?draft=${d.id}">${esc(d.name)}</a> <small>${esc([d.page, d.char].filter(Boolean).join(" · "))} · ${postedOn(localDay(d.updated))}</small></li>`).join("")}</ul>` : `<p class="sub">${t("No drafts yet. Use Save draft in the {link}.", { link: `<a href="/editor">${t("Team Builder")}</a>` })}</p>`}</section>
    <section class="account-card"><h2>${t("Your data")}</h2>
      <p class="sub">${t("Download everything the site keeps about your account, or erase the account with your profile, teams, drafts, likes, dislikes, comments and reports. Erasing can't be undone.")} <a href="/privacy">${t("Privacy")}</a></p>
      <div class="account-buttons"><a class="tool" href="/api/me/export" download>${gameIcon("download")}${t("Download my data")}</a>${user.owner ? "" : `<button class="tool ed-danger" data-erase>${t("Delete my account")}</button>`}</div>
    </section>`;
}
async function eraseAccount() {
  if (!confirm(t("Delete your account? Your profile, teams, likes, dislikes, comments and reports are erased too, and this can't be undone."))) return;
  const result = await postJson("/api/me", null, "DELETE");
  if (!result.ok) { alert(t("The account could not be deleted. Try again.")); return; }
  markFresh();
  location.href = "/";
}
$("#main").addEventListener("submit", async e => {
  const form = e.target.closest("[data-rename]");
  if (!form) return;
  e.preventDefault();
  const note = $("[data-rename-note]", form.parentNode), result = await postJson("/api/me/name", { name: form.elements.name.value });
  if (result.ok) {
    account.user.name = result.name; account.user.nameNext = result.next;
    markFresh(); drawAccount(); route(true);
    return;
  }
  if (result.error === "cooldown") { account.user.nameNext = result.next; note.textContent = t("You can change it again in {n} min.", { n: Math.ceil((result.next - Date.now()) / 60e3) }); }
  else note.textContent = {
    name: t("Pick a name with 2 to 32 characters."),
    links: t("The name cannot contain a link."),
    taken: t("Another account already uses this name.")
  }[result.error] || t("The name could not be changed. Try again.");
});
$("#main").addEventListener("click", e => {
  if (e.target.closest("[data-logout]")) logOut();
  if (e.target.closest("[data-erase]")) eraseAccount();
});
