// The News page (/news and /news/<id>): the list of posts and one post, from data/updates-data.js.
// Loads with that data when the page opens (loadUpdates in app.js); the Markdown helpers (mdInline, mdBlocks) stay in app.js, since the game modes use them too.

// Each "## Title" starts a topic, set apart from the one before by a line (.upd-sec in style.css)
function mdPost(body) {
  const [intro, ...sections] = body.split(/^## /m);
  return mdBlocks(intro) + sections.map(section => {
    const [title, ...rest] = section.split("\n");
    return `<section class="upd-sec"><h2>${mdInline(title)}</h2>${mdBlocks(rest.join("\n"))}</section>`;
  }).join("");
}
const updateMeta = post => `<div class="upd-meta"><span class="upd-type" data-type="${esc(post.type)}">${esc(t(post.type))}</span><time datetime="${esc(post.date)}">${updateDate(post.date)}</time></div>`;
// /news lists the posts; /news/<id> shows one of them
function newsPage(id, head) {
  // Links made when every post was on this one page (/news#the-post) open the post's own page
  const old = !id && UPDATES.find(post => post.id === location.hash.slice(1));
  if (old) {
    history.replaceState(history.state, "", `/news/${old.id}`);
    pageUrl = location.href;
    id = old.id;
  }
  if (id) {
    const post = UPDATES.find(p => p.id === id);
    if (!post) return lostPage();
    return `${pageTrail([[t("News"), "/news"], [t(post.title)]])}<h1>${esc(t(post.title))}</h1><p class="sub">${esc(t(post.summary))}</p>
  <article class="upd-page">${updateMeta(post)}<div class="upd-body">${mdPost(t(post.body))}</div></article>`;
  }
  return `${head}<div class="upd-list">${UPDATES.map(post => `<a class="upd upd-card" href="/news/${esc(post.id)}">
    ${updateMeta(post)}
    <h2>${esc(t(post.title))}</h2>
    <p class="upd-sum">${esc(t(post.summary))}</p>
  </a>`).join("")}</div>`;
}
