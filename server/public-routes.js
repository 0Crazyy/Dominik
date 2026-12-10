// API routes that intentionally work without a signed-in account.
export const PUBLIC_API_ROUTES = [
  // Starts Discord OAuth; no existing session is needed.
  "auth/login.js",
  // Completes OAuth after validating the state cookie.
  "auth/callback.js",
  // Clears the session cookie and separately enforces same-origin POST.
  "auth/logout.js",
  // Local-only test login, additionally guarded by DEV_LOGIN and local request checks.
  "auth/dev.js",
  // Public team listings; a session only adds the viewer's likes.
  "teams.js",
  // Public thumbnails for published team IDs.
  "yt-thumb.js",
  // Public short-link sharing with request size/rate limits and same-origin POST.
  "share.js"
];
