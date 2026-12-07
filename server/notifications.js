// Which notifications still show, shared by /api/notifications and the unread count of /api/me.
// Decided at read time: a comment deleted or hidden, a team off the site or an actor banned (or erased) leaves nothing to see,
// and it comes back if an admin restores the team or lifts the ban
export const VISIBLE_NOTIFICATIONS = `FROM notifications n
  JOIN comments c ON c.id = n.comment_id AND c.status = 'visible'
  JOIN teams t ON t.id = n.team_id AND t.status = 'approved'
  JOIN users u ON u.id = n.actor_id AND u.banned = 0`;

export const unreadCount = (env, userId) => env.DB.prepare(`SELECT COUNT(*) AS n ${VISIBLE_NOTIFICATIONS} WHERE n.user_id = ? AND n.read IS NULL`)
  .bind(userId).first().then(row => row?.n || 0);
