// GET /api/admin/log?action=<action>&offset=<n>: what the admins did, newest first, 100 at a time. Admins only
import { json, needAdmin } from "../../../server/session.js";

const LIMIT = 100;
// The actions the admin routes record (remove also covers teams and comments taken down from their page; edit, a team changed by an admin;
// purge, archived reports deleted)
const ACTIONS = ["remove", "restore", "approve", "reject", "dismiss", "edit", "ban", "unban", "promote", "demote", "purge"];

export async function onRequestGet({ request, env }) {
  const { error } = await needAdmin(request, env, { write: false });
  if (error) return error;
  const url = new URL(request.url), offset = Math.max(0, Math.floor(Number(url.searchParams.get("offset"))) || 0);
  const action = url.searchParams.get("action"), only = ACTIONS.includes(action);
  const { results } = await env.DB.prepare(`SELECT a.id, a.action, a.target, a.detail, a.created, a.admin_id, COALESCE(u.name, a.admin_id) AS admin
      FROM admin_log a LEFT JOIN users u ON u.id = a.admin_id ${only ? "WHERE a.action = ?1" : ""} ORDER BY a.created DESC LIMIT ${LIMIT + 1} OFFSET ${offset}`)
    .bind(...(only ? [action] : [])).all();
  return json({ log: results.slice(0, LIMIT), more: results.length > LIMIT });
}
