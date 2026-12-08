// Posts of the News page, newest first. Written by hand, and only when the site owner asks for a post.
// Fields: id (unique, also the link anchor), date (YYYY-MM-DD), type (the badge), title, summary (always visible)
// and body (Markdown). The body supports: ## section titles, ### subtitles, - lists (indent two spaces for a sub-item),
// **bold**, *italic*, `code`, [text](https://link) and --- . Posts and sections all start collapsed,
// so make each title say what changed.
const UPDATES = [
  {
    id: "builds-art-profiles",
    date: "2026-12-07",
    type: "Update",
    title: "Builds and art on construct pages, profiles, Update Notes, new mode guides and Portuguese",
    summary: "Construct pages get recommended builds and an art box with full body renders, accounts get profiles and notifications, Phantom Pain Cage and Norman Revival Plan have their own guides, patch notes have their own page, and the site now speaks Portuguese. It also moved to dominiko.app.",
    body: `## Construct pages: art
- The portrait became an **art box** with tabs: **Sprite** (story art), **Portrait** (profile icons) and **Render** (full body).
- Every frame but Chaos has a sprite and a render, framed the same way. Click a picture to see it up close.
- The renders are screenshots of the 3D viewer on [Huaxu](https://huaxu.app), so most of them show no weapon.
- Frames with another form or transformation have it as a second render. Arrows on the picture slide between them.
- The close-up view shows every art of the frame, with thumbnails by tab. On phones, swipe to change the picture.

## Construct pages: recommended builds
- A new **Builds** tab beside the skills: memory sets, Weapon Harmony, memory resonances and the weapon resonances in order of priority, with their minimum amounts.
- Each build is named by its goal, its rank or both, and the signature build opens first.
- Each build button shows its rank, or **All ranks** when a source says it works at every rank.
- **ATK priority** reorders the memories to show their ATK order.

## Profiles and notifications
- Every account has a **public profile**: an icon from the game, a short description and your constructs with their ranks. You can hide the constructs.
- A **notification** tells you when someone comments on one of your teams.
- The bottom of the side menu was reorganized around your account.

## Game modes
- New guides for **Phantom Pain Cage** (bosses, score and rewards) and **Norman Revival Plan**.

## Update Notes
- A new **Update Notes** page, for Global and CN: **Full notes** has the complete notes of the patches, and **Summary** sums up each patch with its new frames, Leaps and coatings, and a timeline of milestones.
- The old Updates page is now called **News**.

## Teams
- **Team Effects**: the Team Builder and team pages add up the buffs of the whole team under the cards.
- Team lists show the patch of each team, the Black Cards it takes in the worst case and its weapon resonances. Frames sold for Trade Vouchers get a note with their voucher cost.
- Team tags: up to **3**, from 2 to 12 characters. Older teams keep theirs until the next edit. The authors' tags are listed in alphabetical order.
- You can now **dislike** a team. The number of dislikes is not shown on the site.
- **Disruption** moved to Special Effects. Old links still work.
- On phones, the Team Builder shows each card's notes and rotation right below the cards.
- **Copy** on a team page opens its setup in the Team Builder as a new team: characters and equipment, without the author's name, notes and rotations.
- Team pages have a new header: the element icon, the author, the time since the last update with its patch, and the investment, with the buttons at the top.
- The Team Builder buttons were tidied up: **Link**, **Export** and **Clear all**, next to the drafts and **Publish**.

## Planner and home
- The home page has a **patch card**: the current and next patch, the resets, what they pay and the new frames.
- Pick your **Warzone rank** to count its Trade Vouchers.
- **Daily Log-in** follows the game's 28-day calendar: type the last day you claimed.
- **Basic Weapon R&D Tickets** are counted.
- One-time permanent content (such as Story) no longer inflates the income of a patch.
- Collab banners follow their own rules, and the Final balance is easier to read.

## Portuguese
- The **EN | PT** button in the menu switches the site to Portuguese (Brazil). Game terms such as classes, Energy and Orbs stay in English.

## CN Beta
- Chaos and Ishmael: Parhelion's Leap Skills follow beta **V3.0**, with what changed marked in the text and noted under each skill.

## Also
- The site moved to **[dominiko.app](https://dominiko.app)**. The old address sends you there with the data saved in your browser.
- Spelling fixes in several skill texts.
- On touch screens, buttons act on the first tap.
- Layout fixes on medium and small screens: Team Builder, Meta Timeline, game mode pages and Classes.`
  },
  {
    id: "team-pages-and-modes",
    date: "2026-11-30",
    type: "Update",
    title: "Team pages, author pages, Warzone, the Classes page and a better Team Builder",
    summary: "Every community team gets its own page and every author a profile, the Warzone guide and the Classes page are out, the Team Builder gets guides, tags and a focus character, and construct pages link straight to their Teams.",
    body: `## Team pages and author pages
- Every community team has its **own address**, like \`/energy/fire/12/team-name\`, and its link preview on Discord or WhatsApp shows the team's name and its main character.
- Old build links still open, and lead to their page.
- Each author has a **profile page** with all of their teams and likes.
- **Teams** and **Assets** have their own index pages.
- Team lists can be sorted, filtered by when they were posted and by Energy.
- The like button sits beside the team's title, and team, list and asset pages show where you are (Teams › Energy › Fire › ...).

## Team Builder
- Pick the **character the team is shown by**, or leave it on Automatic and the site picks the most invested one.
- Write a **team guide** in Markdown: headings, lists, quotes, YouTube videos and images (Imgur or other direct image links).
- Add up to 5 **tags**. Typing suggests the tags other teams already use.
- Each card has a **Leap** switch.
- Vanguard frames pick their own weapon resonances: Matrix Outburst, Overload Signal and Limit Break, plus Shock Saturation, Nsec Transmission and Shock Echo.
- Annihilators can pick Glorious Afterglow.
- The **Weapon Harmony** list puts first the Harmonies that published teams of that character use most, and its "In N builds" badge now counts only use as Weapon Harmony.
- The **Memory Resonances** menu shows all six slots together with the options, with larger icons. "Apply to all 6" is a proper toggle, and the rows are named Slot 1 to Slot 6.

## Game modes: Warzone
- A new **Modes** section, starting with **Warzone**: its rules, every zone with its Energy, and the supports that help there, with a filter by Energy.
- Reset times show in your own time zone. The UTC time stays in the tooltip.

## Classes, Energy and Effect
- New **Classes** page: what each class does, in the game's own words, the frame whose Class Skill shows the mechanic, and every frame of the class.
- Under the title of each Teams page: the game's text for that Energy or Effect, and which values change its damage.
- The site now says **Energy** where it said Element, as the game does: construct pages, filters, the C.U.B. table, the Meta Timeline and the Team Builder.

## Construct pages
- The **Energy** and **Effect** cards open their Teams pages. The separate "Teams" boxes are gone.
- Every character is at the bottom of the page, one portrait each, with the current one marked.
- Phylotree frames show the Phylotree emblem in the background, as the game's character screen does.
- On phones, tapping a portrait or an icon that only has a name opens its page at once, instead of a popup with a "View page" button.

## Assets
- Memories can be filtered by rank, weapons show the name of their effect, lists can be sorted by release order, and search puts the closest name first.

## Meta Timeline
- **How replacement works** is split into four blocks: the rule (with the class lines drawn as icons), what counts, reading the chart, and sources.
- Leap markers and numbers use the same gold as the Leap tag on Teams pages.

## CN Beta
- Ishmael: Parhelion's skills and Chaos's weapon follow the updated translation. The weapon's old address leads to the new one.
- Chaos has its basic combo, from the CN beta tip card.

## Accounts and moderation
- A display name that reads like another account's (accents, spacing or look-alike letters aside) is refused.
- Publishing has a limit per team page.

## Search and link previews
- Pages are easier for search engines to read.
- Link previews have a dark background, so white icons no longer vanish on WhatsApp.
- New art shows up in previews after the next deploy, even under the same file name.`
  },
  {
    id: "cn-beta-chaos",
    date: "2026-11-26",
    type: "Hotfix",
    title: "CN Beta preview: Chaos and Ishmael: Parhelion's Leap Skills, plus every fix since the last update",
    summary: "Chaos and Ishmael: Parhelion's Leap Skills from the CN test server, with an unofficial translation, plus basic combos on construct pages, team comments and editing, Leaps on the Meta Timeline, and Planner improvements.",
    body: `## CN Beta: Chaos
- **Chaos** (Nihil Originator) has a page with skills from the CN test server. A warning on the page says that everything can still change, and the skill names are an unofficial translation, with the Chinese names beside them.
- The weapon **Judgement of Atropos**, the **Chaos** memory and the C.U.B. **Tiamat** have their own pages, with the same warning.
- The recommended build seen on the test server is listed under the skills.
- The max-level stats of the weapon and the memory were not shown yet, so they use the usual values of the newest signature items. A stat that is still unknown shows as "?".
- Chaos is on the Meta Timeline with its own art and a new **Originator** class icon.

## CN Beta: Ishmael: Parhelion's Leap Skills
- Ishmael: Parhelion's Leap Skills from the CN beta, with their icons, at total level 18. Only the Leap tab has the beta warning.

## Basic combos on construct pages
- Construct pages show the frame's **basic combo** above the skills, taken from the game's in-battle tip cards.
- Class skills now scale with the level slider too.

## Teams: comments and editing
- Logged-in accounts can **comment** on community teams. Authors can delete their comments, and comments are part of the data download and are erased with the account.
- Authors can **edit** a team they already published.
- Comments of a team that was taken down are hidden with it.

## Accounts
- You can change your display name once per hour. Names with links, or names another account already uses, are refused.
- A contact email is on the Credits and Privacy pages, and the Privacy page has cleaner cards.

## Planner
- Per-banner spending rows with ticket icons, Fate pools, Researched pulls and Omniframe banners.
- Daily, Warzone, Phantom Pain Cage, Norman Revival Plan and Clash Reflection have icons in the income list.
- The patch forecast was updated: Chrome is back in the January 2027 slot, Jetavie moved to the second future patch, and forecast patches are named by version.
- Collab patches count frame copies instead of Themed Constructs.

## Meta Timeline: Leaps and next releases
- A ◆ on the chart marks the day each frame got its **Leap**, with dates from the Gray Raven wiki roadmap. An announced Leap shows as a hollow ◆.
- A new **Time until Leap** panel shows the estimated next Leap, the average wait from release to Leap and the average gap between Leaps.
- The ranking has a **Leap** tab (until Leap, between Leaps, after Leap) and a switch to sort longest or shortest first.
- The class list has a **Next frame** tab that estimates the next frame of each class from the average time between its releases.
- A replacement that is already announced shows its real date, marked as confirmed, instead of an estimate.
- On S-Rank, a class that was taken over by the next step of its line (like Tanks by Breakers) is greyed out and listed last, and the class that took over counts the averages of the line before it.
- Elements or Effects with nobody replaced yet now show at the end of the ranking.

## Other fixes
- Meta Timeline: a frame whose replacement is only announced still counts as in place, and frames not out yet stay out of the ranking.
- Construct pages show the 6-star signature weapon first, when the frame has one.
- Lucia: Crimson Weave's basic combo uses the right Blade Aura icon (the Global tip card shows the wrong one).
- A notice bar says the site is still being built, and you can close it.
- The menu pin uses a switch, and the home belt no longer shows a light line at the tile edges.
- New skill art for Nanami.`
  },
  {
    id: "accounts-and-more",
    date: "2026-11-23",
    type: "Update",
    title: "Accounts with Discord login, teams published straight to the site, and everything else since the Welcome post",
    summary: "Log in with Discord to publish, like and report teams, manage or delete your data, plus the game's text colors, Event memories, new weapons, C.U.B. icons by element, better search and a new Planner export.",
    body: `## Accounts: log in with Discord
- You can now log in with your Discord account. The login is optional: browsing, the Planner and the Meta Timeline work the same without it.
- The site only stores what it needs to run the account, and the session lives in a protected cookie.
- The **Account** page shows your data and lets you **download** everything the site has about you or **delete** your account for good.
- A **Privacy** page explains what is stored and why (LGPD and GDPR).

## Teams: publish, like and report
- Teams from the Team Builder are now published straight to the site by logged-in accounts. There is no review queue anymore: the author's name shows on the team, and there are limits per account and per IP to keep spam out.
- Teams on the site are the community's teams. The old official builds were removed, and their old addresses now take you to the matching page.
- Teams can be **liked**, and you can **report** one that is wrong or abusive.
- Authors can delete their own team whenever they want.
- Short share links (\`/editor?s=...\`) keep working.
- An **admin panel** handles reports, teams, accounts and a log of every moderation action. Only admins can open it.

## Skills and C.U.B.s now use the game's own text colors
- Skill and C.U.B. descriptions show the same highlights the game uses, so you can spot the key effects at a glance. The words are unchanged, only the colors were copied.
- Memories, weapon effects and Harmony stay plain, and resonances only color their status.
- Fixed doubled "Leader - " prefixes and a few typos in the skill texts.

## Memories, weapons and Harmony
- Event memories were added, and memory pages now show the full art.
- New 6-star weapons: **Hestia** (Liv: Empyrea) and **Darkness** (Kamui: Tenebrion).
- Weapon Harmony has a bar and stars, so the level is easier to read.
- Fixed Ayla: Brilliance's release order (Fallen Star) and marked Camu: Crocotta as Grand Blue.
- Fixed the Skill 1 element on Boreas, Cavaliere, Zafkiel, Scaled Rampart and Yuan Ye.

## C.U.B.s: icons and skills follow the carrier's element
- The Active skill icon, name and text change with the element of the character carrying the C.U.B., on its page and on the cards.
- C.U.B.s that had no passive icon now have one, and the ATK skills share a single icon.

## Finding things faster
- Tables have a search box, and search now also looks inside effect texts.
- Constructs filters sit behind a button, and Assets controls are more compact on phones.
- Build rows show the teammates, team pages show their characters, and construct pages have a shortcut to their builds.
- The Team Builder help can be collapsed, and the build list has a maximum width on big screens.
- New Special Effects icon, and the site title is now "Builds & Plans".

## Planner: a better export and more accurate passes
- Tactical Assessment passes in the running patch now add their RC cost.
- The starting balance boxes fit six digits and step by 250.
- The exported image has one panel per patch, drawn as start + earnings - expenses, with the passes and the final balance compared to the patch before.
- Patch Start, Patch Earnings and Expenses share one evenly spaced box.
- The preview has an **Export up to** list to pick the last patch. It redraws the image and remembers your choice.
- The patch forecast was updated, with the next patches and their expected income.

## Other changes
- The Meta Timeline data was refreshed with the latest frames.
- New home page quotes, a Weapons icon, and the fonts are now served from the site itself.
- Awaken art for Helentine, Kamui and Vera was renamed with their full names.`
  },
  {
    id: "welcome",
    date: "2026-11-15",
    type: "Welcome",
    title: "Welcome to Dominik: what the site is and everything that is already here",
    summary: "The idea behind the site, who made it and how, how it started, and a look at everything added since.",
    body: `## Made by hand, with Claude's help
Dominik was built with Claude, an AI, as a coding assistant. Every design (the layout, the look, the rank badges, the art direction) was made by hand, by me and Sidewayz. Claude brought in and organised data that already existed, like builds, skills and the patch history, and wrote code around my and Sidewayz's designs.

I started playing at the Global launch and I have played Punishing: Gray Raven every day since. Despite its flaws, I love this game, and I always enjoy making content that is useful to the community, like the Tickets Income spreadsheet that the Planner is based on.

## Inspiration and the name
I took a lot of inspiration from the Huaxu site by blacknovatech, and the name follows a similar idea: in the story, Huaxu and the digital Dominik are both artificial minds. Dominik was a legendary scientist and leader of the Golden Age, and his digital copy reaches the Commandant through an invitation. I liked the name as a nod to someone who left something useful for others.

## Why Dominik exists
Information about Punishing: Gray Raven is spread across guides, videos and spreadsheets. Dominik puts the common answers in one place:
- Which team should I run for this energy type or effect?
- Which memories, weapon and resonances does each character need?
- How many Black Cards will I have by a future patch, and can I afford the next banner?
- How long do characters usually stay in the meta, and who may be replaced next?

It is a fan-made site: no account, nothing to install, and it works on desktop and phones.

## How it started
The first version, in January 2026, was a couple of plain pages with a team composition. Weapon and Harmony were added to it on January 10. On November 5 that old site was replaced by the Dominik build site you are on now, still plain HTML, CSS and JavaScript with nothing to install.

## Teams and Constructs: builds, rotations and character pages
- Teams are grouped by energy type, effect and special effect, and every team has its own address you can share.
- Each character card shows memories, weapon harmony and resonances, with the build notes split into bullet points.
- **Export image** saves a build as a picture.
- Teams got rotations and captain tooltips, and the captain is shown as LEADER.
- Constructs lists every character with a build, with filters for element, class, rank and effect, and each one has a page with its skills.
- Rank badges: every rank level has its own badge, redrawn for the SS tiers, and every card shows its rank.

## Assets: memories, weapons, resonances and C.U.B.s
- Memories, Weapons, Weapon Resonance and C.U.B.s are sortable tables.
- Memory cards show their stats, and memories show the patch they were released in.

## Planner: Black Cards and pull odds
The Planner started as the BC Calculator and was renamed in November.
- Enter your starting balance and see your Black Cards across upcoming patches.
- Pick passes (including the other monthly passes) and see their cost, with estimated real-money prices.
- The Events List lets you mark events you have already done.
- The Pull chance tab shows your odds for a banner and a number of pulls, including how often pity triggers.
- It uses the same math as my Tickets Income spreadsheet, which I made with Sidewayz.

## Meta Timeline: how long each frame stays in the meta
- Shows how long each S-Rank frame held its place before a newer one replaced it.
- Rankings of who lasted longest and shortest, and the average time until replacement for each class.
- A replacement watch compares each current frame with the average of its class. It is a guide, not a release date.
- Dates follow the Chinese server, which gets each frame first.

## Team Builder and community teams
- Put a team together from the site's characters, memories and resonances, and share it as a link or an image.
- You can also send your team to be reviewed. Approved teams show up on the site next to the official builds.
- The team box has an icon page picker, rotation chips and tags, and sharing shows a short message when it is done.
- The "Others" menus hold the rest of the options.

## Around the site
- Search from the menu finds constructs, teams, memories, weapons, resonances and C.U.B.s, with the closest match first.
- The side menu has icons and can be kept open. On desktop it is a slim rail of icons.
- Pages open with clean addresses and a link preview for each page.
- Images load as light copies, so pages open fast on a phone.

## Should the site have a login? I want your feedback
I am not sure whether Dominik should have accounts. Today there is no login at all, and that keeps the site simple and fast to use. A login could make things like saving your own teams or your Planner settings across devices possible, but it would also mean an account to create and more to look after.

I would like to know what you think: would you use a login, and what would you want it for? Tell me on the [Credits page](/credits).

## A Portuguese version is planned for when the site is more complete
For now Dominik is only in English. A Portuguese (Brazil) version is planned, and I will add it once the site has more of what it needs, so it is translated once instead of redone every time something new appears.
- Descriptions, notes and the rest of the text will be translated. Names that come from the game, such as skills, effects and mechanics, will stay as they are in the game.
- Browsers set to Portuguese will open the site in Portuguese by themselves.
- The **EN | PT** button at the bottom of the side menu will switch the language by hand. It is already there, but turned off until the translation is ready.

## What comes next
This page will list the changes made to the site as they happen. Found a wrong build, or have another suggestion? Use the [Credits page](/credits).`
  }
];
