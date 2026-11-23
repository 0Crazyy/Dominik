-- Whether the account has two-factor login on Discord, as Discord reported it at the last login (identify scope).
-- An account can only be made admin while this is 1. Accounts that logged in before this migration read 0 until they log in again.
ALTER TABLE users ADD COLUMN mfa INTEGER NOT NULL DEFAULT 0;
