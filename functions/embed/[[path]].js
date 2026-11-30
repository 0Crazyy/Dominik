// /embed/<path inside assets/>: the preview picture of a page whose icon is white (energies, effects, classes, resonances...).
// WhatsApp paints transparency white, so it gets the black copy from assets/whatsapp/ (tools/whatsapp-icons.py);
// every other app (Discord, ...) gets the original. Anything else under /embed/ (characters.json) is the static file.
import { secured } from "../../server/security-headers.js";

export async function onRequestGet({ request, env, next }) {
  const url = new URL(request.url);
  const path = decodeURIComponent(url.pathname).replace(/^\/embed\//, "");
  if (!/^[\w '-]+(\/[\w '-]+)*\.png$/.test(path)) return next();
  const whatsapp = /whatsapp/i.test(request.headers.get("user-agent") || "");
  let file = whatsapp ? await env.ASSETS.fetch(new URL(`/assets/whatsapp/${path}`, url)) : null;
  if (!file?.ok) file = await env.ASSETS.fetch(new URL(`/assets/${path}`, url));
  if (!file.ok) return new Response("Not found", { status: 404, headers: secured() });
  const headers = secured(file.headers);
  // The same address answers two pictures: no shared cache may keep one for everybody
  headers.set("vary", "User-Agent");
  headers.set("cache-control", "private, max-age=3600");
  return new Response(file.body, { status: 200, headers });
}
// Some link-preview robots ask with HEAD first
export const onRequestHead = onRequestGet;
