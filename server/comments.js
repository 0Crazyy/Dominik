// What the routes that handle comments share (functions/api/comments.js, me.js and the admin ones).

// The open reports an admin still has to decide: of comments in sight, under a team on the site
export const OPEN_COMMENT_REPORTS = `FROM comment_reports r
  JOIN comments c ON c.id = r.comment_id AND c.status = 'visible'
  JOIN teams t ON t.id = c.team_id AND t.status = 'approved'
  LEFT JOIN users u ON u.id = c.user_id
  WHERE r.resolved IS NULL AND COALESCE(u.banned, 0) = 0`;

// Drops the empty rows (status 'deleted') that no longer hold any reply
export const dropEmptyComments = env => env.DB.prepare(`DELETE FROM comments WHERE status = 'deleted'
  AND NOT EXISTS (SELECT 1 FROM comments r WHERE r.parent_id = comments.id)`);
