-- Accounts can pick their own display name (POST /api/me/name), once an hour.
-- name_changed is when they last did (milliseconds), 0 for never. Once it is set, a Discord login no longer overwrites the name.
ALTER TABLE users ADD COLUMN name_changed INTEGER NOT NULL DEFAULT 0;
