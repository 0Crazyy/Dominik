// The security headers of the "/*" rule in _headers. Cloudflare doesn't apply _headers to what a Function answers, so the
// pages served from functions/ (a team's page, a user's page: server/page-meta.js) set them here.
// tools/check-assets.mjs stops when this list and _headers differ: change both together
export const SECURITY_HEADERS = {
  "Content-Security-Policy": "default-src 'none'; script-src 'self' https://static.cloudflareinsights.com https://challenges.cloudflare.com; connect-src 'self' https://cloudflareinsights.com; frame-src https://challenges.cloudflare.com https://www.youtube-nocookie.com; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' https://i.imgur.com https://i.ibb.co https://i.postimg.cc https://files.catbox.moe https://image.prntscr.com; base-uri 'self'; form-action 'none'; frame-ancestors 'none'",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "X-Frame-Options": "DENY",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload"
};
// The headers of a response with the security headers set (whatever it had under those names is replaced)
export function secured(source) {
  const headers = new Headers(source);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) headers.set(name, value);
  return headers;
}
