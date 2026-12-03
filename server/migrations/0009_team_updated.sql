-- When a team was last edited (functions/api/team-edit.js), in milliseconds. NULL until its first edit.
-- The lists show it as "last updated", and the "Posted since" filter counts it like a new post.
ALTER TABLE teams ADD COLUMN updated INTEGER;
