-- name_key: the account's name with accents, case, spaces, punctuation and look-alike letters taken out (nameKey() in
-- server/session.js). A rename or a login is refused or changed when another account has the same key, so nobody can show a name
-- that reads like the owner's or an admin's. Empty for accounts until their next login or rename: SQL can't compute it.
ALTER TABLE users ADD COLUMN name_key TEXT;
CREATE INDEX IF NOT EXISTS users_name_key ON users (name_key);
