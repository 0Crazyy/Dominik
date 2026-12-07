-- Replies to comments and reports of comments (functions/api/comments.js, report.js, admin/comment-reports.js). Apply with:
--   npx wrangler d1 migrations apply dominik --remote      (--local for wrangler pages dev)

-- One level: parent_id is the top comment of the group (NULL on a top comment), reply_to the comment actually answered.
-- A top comment erased while it has replies stays as an empty row (status 'deleted', no text, no account)
ALTER TABLE comments ADD COLUMN parent_id INTEGER;
ALTER TABLE comments ADD COLUMN reply_to INTEGER;
CREATE INDEX IF NOT EXISTS comments_parent ON comments (parent_id);

-- One report per account per comment, until an admin resolves it
CREATE TABLE IF NOT EXISTS comment_reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  comment_id INTEGER NOT NULL,
  team_id INTEGER NOT NULL,
  user_id TEXT NOT NULL,                    -- who reported
  reason TEXT NOT NULL,
  created INTEGER NOT NULL,
  resolved INTEGER                          -- when an admin decided
);
CREATE UNIQUE INDEX IF NOT EXISTS comment_reports_once ON comment_reports (comment_id, user_id);
CREATE INDEX IF NOT EXISTS comment_reports_open ON comment_reports (resolved, comment_id);
CREATE INDEX IF NOT EXISTS comment_reports_user ON comment_reports (user_id, created);
CREATE INDEX IF NOT EXISTS comment_reports_team ON comment_reports (team_id);
