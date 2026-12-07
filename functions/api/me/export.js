// GET /api/me/export: everything the site keeps about this account, as a JSON file to download
// (LGPD art. 18 II and V, GDPR arts. 15 and 20). Hashed addresses are left out: they can't be tied back to anyone, this account included
import { json, needUser } from "../../../server/session.js";

export async function onRequestGet({ request, env }) {
  const { user, error } = await needUser(request, env, { write: false });
  if (error) return error;
  const all = (sql, ...args) => env.DB.prepare(sql).bind(...args).all().then(r => r.results);
  const [account, teams, likes, dislikes, reports, commentReports, comments, sessions, kept, drafts, profile, notifications] = await Promise.all([
    env.DB.prepare("SELECT id, name, role, created, seen FROM users WHERE id = ?").bind(user.id).first(),
    all("SELECT id, page, status, created, updated, team FROM teams WHERE user_id = ? ORDER BY created", user.id),
    all("SELECT team_id, created FROM likes WHERE user_id = ? ORDER BY created", user.id),
    all("SELECT team_id, created FROM dislikes WHERE user_id = ? ORDER BY created", user.id),
    all("SELECT team_id, reason, created, resolved FROM reports WHERE user_id = ? ORDER BY created", user.id),
    all("SELECT comment_id, team_id, reason, created, resolved FROM comment_reports WHERE user_id = ? ORDER BY created", user.id),
    all("SELECT id, team_id, parent_id, reply_to, body, created, status FROM comments WHERE user_id = ? ORDER BY created", user.id),
    all("SELECT created, expires FROM sessions WHERE user_id = ? ORDER BY created", user.id),
    all("SELECT key, data, updated FROM sync WHERE user_id = ? ORDER BY key", user.id),
    all("SELECT id, name, team, created, updated FROM drafts WHERE user_id = ? ORDER BY created", user.id),
    env.DB.prepare("SELECT avatar, bio, bio_changed, frames, hide_frames, updated, saves, saves_since, bios, bios_since FROM profiles WHERE user_id = ?").bind(user.id).first(),
    // Received, and those the account's own comments left for others (without saying for whom)
    all(`SELECT type, team_id, comment_id, created, CASE WHEN user_id = ?1 THEN read END AS read, actor_id = ?1 AS sent_by_you
        FROM notifications WHERE user_id = ?1 OR actor_id = ?1 ORDER BY created`, user.id)
  ]);
  const data = { exported: new Date().toISOString(), site: new URL(request.url).origin, account,
    teams: teams.map(t => ({ ...t, team: JSON.parse(t.team) })), drafts: drafts.map(d => ({ ...d, team: JSON.parse(d.team) })),
    saved: kept.map(k => ({ ...k, data: JSON.parse(k.data) })), likes, dislikes, reports, commentReports, comments, sessions,
    profile: profile && { ...profile, frames: profile.frames && JSON.parse(profile.frames) }, notifications };
  return json(data, 200, { "content-disposition": 'attachment; filename="dominik-data.json"' });
}
