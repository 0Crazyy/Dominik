// Text of the Privacy page (/privacy). Loads only when the page opens (loadPrivacy in app.js).
// Written for visitors. Change PRIVACY_UPDATED whenever the text changes, and keep it true to what functions/api/ does
const PRIVACY_UPDATED = "2026-12-07";
const PRIVACY = [
  ["Who is responsible", [
    "Dominik is an independent site run by one person, known on Discord as crazy117, who decides how its data is used (the \"controller\" under Brazil's LGPD and the EU's GDPR). Questions and requests go to crazy117 on Discord or to {mail}; the contact is on the {credits} page.",
    "The site is not affiliated with Kuro Games."
  ]],
  ["What the site collects, and why", [
    "Browsing needs no account, and the site itself keeps no record of who visits it.",
    "When you log in with Discord, the site receives your Discord user id and display name, and nothing else: no email, no password, no avatar, no list of servers. The id tells your account apart; the name is shown as the author of your teams.",
    "What you do with an account is kept with it: the teams you publish, the teams you like or dislike, the comments you write, and the reports you send.",
    "Every account has a public profile page with its name, the day it first logged in, its teams and their likes. If you choose to, it also shows an icon from the game, a short description and the constructs you own with their ranks; you can hide the constructs. Your icon also shows beside your comments. To limit abuse, the site counts how many profile changes you made in the last hour and how many descriptions you wrote in the last day.",
    "When someone comments on one of your teams or replies to one of your comments, the site keeps a notification for you, so you can see it when you come back.",
    "When you are logged in, the site also keeps your Planner and One-Time checklist entries, the team open in the Team Builder, and the drafts you save there, so they follow you to other devices. Only you can see them, and they are never published.",
    "When you publish a team or create a short link in the Team Builder, the site keeps your internet address in hashed form (scrambled with a secret, so it can't be turned back into the address) to limit how many each address can send. It is erased after 2 days.",
    "Publishing a team runs Cloudflare Turnstile, a check that tells people from bots without puzzles. Cloudflare Web Analytics counts page views without cookies and without identifying anyone.",
    "A team can show a YouTube video. Nothing loads from YouTube until you press play; then the player comes from youtube-nocookie.com, and YouTube (Google) receives your visit under its own privacy policy.",
    "A team's guide can also show images its author keeps on an image site (Imgur, ImgBB, Postimages, Catbox or Lightshot). Those load from that site when you open the team, so it receives your internet address under its own privacy policy, but not the page you came from."
  ]],
  ["Legal basis", [
    "Your account and what you publish: providing the service you asked for (LGPD art. 7, V; GDPR art. 6(1)(b)).",
    "Hashed addresses, bot checks and moderation records: the site's legitimate interest in keeping spam and abuse out (LGPD art. 7, IX; GDPR art. 6(1)(f)).",
    "The site has no advertising and sells no data."
  ]],
  ["Cookies", [
    "The site sets two cookies, both strictly necessary: one that keeps you logged in (for 30 days, or until you log out), and one that lasts 10 minutes during the Discord login to make sure the login came from you. Neither is used for tracking or advertising.",
    "Strictly necessary cookies don't need consent under the LGPD or the EU ePrivacy rules, so the site shows no cookie banner. The site also keeps a few settings in your browser's own storage (like the open menu or the Team Builder draft); they never leave your device."
  ]],
  ["Who else handles the data", [
    "Cloudflare hosts the site and its database, and runs Turnstile and Web Analytics, as a processor that acts on the site's instructions.",
    "Discord confirms your login. What Discord itself does with your data is covered by Discord's own privacy policy.",
    "Nothing is sold or shared with anyone else."
  ]],
  ["Data stored outside your country", [
    "Cloudflare's servers are spread around the world, so your data may be handled outside Brazil or the European Union. Cloudflare covers these transfers with the standard contractual clauses and its data processing terms (LGPD art. 33; GDPR chapter V)."
  ]],
  ["How long data is kept", [
    "Your account, profile, teams, drafts, saved Planner data, likes, dislikes, comments and reports: until you delete them or your account. If a comment you delete has replies, its place stays, with no name or text, until the replies are gone.",
    "Notifications: about 90 days. Login sessions: 30 days. Hashed addresses: 2 days. The record of admin actions: 1 year.",
    "A team taken down by an admin stays stored, off the site, so the decision can be reviewed or undone."
  ]],
  ["Your rights", [
    "Under the LGPD (art. 18) you can confirm what is kept, see it, correct it, take a copy, have it erased, and be told who it is shared with. The GDPR (arts. 15 to 21) gives the same rights, plus objecting to processing based on legitimate interest. The UK GDPR gives UK residents the same rights. The United States has no single federal privacy law, but state laws such as California's CCPA/CPRA and those of Virginia, Colorado and other states give similar rights (to know, correct and delete your data, and to opt out of its sale or sharing); the site does not sell or share personal information.",
    "On your {account} page you can download everything the site keeps about you, or erase your account with your profile, teams, likes, dislikes, comments and reports. For anything else, message crazy117 on Discord or write to {mail}.",
    "You can also complain to a data protection authority: the ANPD in Brazil, the authority of your country, or your state attorney general in the US."
  ]],
  ["Age", [
    "Accounts need a Discord account, and Discord requires its users to be at least 13 (or older where local law sets a higher age, like 16 in parts of the EU). Children under 13 should not log in, and the site does not knowingly collect data from them (US COPPA). If you think a child's data is here, write to crazy117 and it will be erased."
  ]],
  ["Security", [
    "The site is served only over HTTPS. Login tokens are stored only in hashed form, and the login cookie can't be read by scripts. Every change needs a request from the site itself, admin rights are checked by the server on every action, and admin actions are recorded."
  ]],
  ["Disclaimer", [
    "Dominik is a fan-made, unofficial project. It is not affiliated with, endorsed by or sponsored by Kuro Games or Discord. Punishing: Gray Raven, its characters, names, art and music belong to Kuro Games and their respective owners, and are shown here only to describe the game.",
    "The game data, numbers, skill texts and release dates are collected with care from the game and public sources, but the game changes often. They may be wrong or out of date, so check them in the game before spending resources. Nothing here is official or guaranteed.",
    "Teams, notes and comments come from the community, not from the site. Each author is responsible for what they publish, and the site does not review or endorse it. Tools such as the Planner and the damage calculator are estimates.",
    "The site is provided \"as is\", without warranties of any kind, and may be unavailable or change without notice. To the extent the law allows, its owner is not liable for losses from using it, or from external sites it links to.",
    "To report content that breaks someone's rights, message crazy117 on Discord or write to {mail}."
  ]],
  ["Changes", [
    "If this page changes, the date below changes with it, and important changes are announced on the {updates} page."
  ]]
];
