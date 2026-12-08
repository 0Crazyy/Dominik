// Posts of the News page, newest first. Written by hand, and only when the site owner asks for a post.
// Fields: id (unique, also the address of the post: /news/<id>), date (YYYY-MM-DD), type (the badge), title, summary and body.
// The list shows badge, date, title and summary, and each post has its own page, so make each title say what changed.
//
// Layout of a body, after the way Warframe writes its update notes:
// - "## Topic" for each subject (shown in capitals, a line between them) and "### Subtopic" inside it.
// - Explain in short paragraphs. No lists inside the topics, no sub-items, and bold only for the name of something new.
// - The small things go at the end, in "## Changes" and "## Fixes": one "- " line each, a fix starting with "Fixed".
// - A hotfix of small things only may be just those two lists.
// Markdown also supports *italic*, `code`, [text](https://link) and ---.
const UPDATES = [
  {
    id: "builds-removed",
    date: "2026-12-08",
    type: "Hotfix",
    title: "Why construct pages no longer have builds",
    summary: "The right build depends on the team and on what you want from it. That is why, on Dominik, builds stay with their teams.",
    body: `## One build per construct was misleading

It is easy to look at a build, copy it, and only then find out it does not work, because your team is different from the one it was made for.

There are too many variables. The same set can be the strongest choice in one team and the wrong one in another, and constructs keep gaining builds over time. Showing the most used or highest scoring one would push everyone to copy each other and forget the other options the game offers.

## Builds belong to a team

This was the idea behind Dominik from the start: to give you the options. Go full meta if you want, or play just for fun.

Each team has its own job and goal, whether that is chasing score, playing your favorite constructs or making do with lower ranks. A strong build on one member does not make the whole team a meta team, and a build is worth more than its score.

## Where to look now

The **Teams** pages show every build with its team, and you can put your own together in the **Team Builder** and publish it. The construct pages keep the art, the skills, the combos and the gear cards.`
  },
  {
    id: "builds-art-profiles",
    date: "2026-12-07",
    type: "Update",
    title: "Builds and art on construct pages, profiles, Update Notes, new mode guides and Portuguese",
    summary: "Construct pages get recommended builds and an art box with full body renders, accounts get profiles and notifications, Phantom Pain Cage and Norman Revival Plan have their own guides, patch notes have their own page, and the site now speaks Portuguese. It also moved to dominiko.app.",
    body: `## Construct pages

### Art box

The portrait became an art box with three tabs: **Sprite** (story art), **Portrait** (profile icons) and **Render** (full body). Every frame but Chaos has a sprite and a render, framed the same way. The renders are screenshots of the 3D viewer on [Huaxu](https://huaxu.app), so most of them show no weapon.

Frames with another form or transformation have it as a second render, and arrows on the picture slide between them. Click a picture to see it up close, with every art of the frame in thumbnails by tab. On phones, swipe to change the picture.

### Recommended builds

A new **Builds** tab beside the skills shows memory sets, Weapon Harmony, memory resonances and the weapon resonances in order of priority, with their minimum amounts. Each build is named by its goal, its rank or both, and the signature build opens first. Each build button shows its rank, or **All ranks** when a source says it works at every rank, and **ATK priority** reorders the memories to show their ATK order.

## Profiles and notifications

Every account now has a public profile with an icon from the game, a short description and your constructs with their ranks, which you can hide. A notification tells you when someone comments on one of your teams, and the bottom of the side menu was reorganized around your account.

## Game modes and Update Notes

There are new guides for **Phantom Pain Cage** (bosses, score and rewards) and **Norman Revival Plan**.

The new **Update Notes** page covers Global and CN. **Full notes** has the complete notes of the patches, and **Summary** sums up each patch with its new frames, Leaps and coatings, and a timeline of milestones. The old Updates page is now called **News**.

## Teams

### Team Effects

The Team Builder and team pages now add up the buffs of the whole team under the cards.

### Team lists and pages

Team lists show the patch of each team, the Black Cards it takes in the worst case and its weapon resonances. Frames sold for Trade Vouchers get a note with their voucher cost.

Team pages have a new header with the element icon, the author, the time since the last update with its patch, and the investment, with the buttons at the top. **Copy** opens the team's setup in the Team Builder as a new team: characters and equipment, without the author's name, notes and rotations.

## Planner and home

The home page has a patch card with the current and next patch, the resets, what they pay and the new frames. In the Planner, you can pick your Warzone rank to count its Trade Vouchers, and Daily Log-in follows the game's 28-day calendar from the last day you claimed.

## Portuguese

The **EN | PT** button in the menu switches the site to Portuguese (Brazil). Game terms such as classes, Energy and Orbs stay in English.

## CN Beta

Chaos and Ishmael: Parhelion's Leap Skills follow beta V3.0, with what changed marked in the text and noted under each skill.

## Changes

- The site moved to [dominiko.app](https://dominiko.app). The old address sends you there with the data saved in your browser.
- Teams take up to 3 tags, from 2 to 12 characters. Older teams keep theirs until the next edit.
- The authors' tags are listed in alphabetical order.
- You can now dislike a team. The number of dislikes is not shown on the site.
- Disruption moved to Special Effects. Old links still work.
- On phones, the Team Builder shows each card's notes and rotation right below the cards.
- The Team Builder buttons (Link, Export and Clear all) now sit next to the drafts and Publish.
- Basic Weapon R&D Tickets are counted in the Planner.
- Collab banners follow their own rules, and the Final balance is easier to read.

## Fixes

- Fixed one-time permanent content (such as Story) inflating the income of a patch.
- Fixed spelling in several skill texts.
- Fixed buttons on touch screens not acting on the first tap.
- Fixed layouts on medium and small screens: Team Builder, Meta Timeline, game mode pages and Classes.`
  },
  {
    id: "team-pages-and-modes",
    date: "2026-11-30",
    type: "Update",
    title: "Team pages, author pages, Warzone, the Classes page and a better Team Builder",
    summary: "Every community team gets its own page and every author a profile, the Warzone guide and the Classes page are out, the Team Builder gets guides, tags and a focus character, and construct pages link straight to their Teams.",
    body: `## Team pages and author pages

Every community team has its own address, like \`/energy/fire/12/team-name\`, and its link preview on Discord or WhatsApp shows the team's name and its main character. Old build links still open, and lead to their page.

Each author has a profile page with all of their teams and likes. **Teams** and **Assets** have their own index pages, and team lists can be sorted and filtered by when they were posted and by Energy. The like button sits beside the team's title, and team, list and asset pages show where you are (Teams › Energy › Fire › ...).

## Team Builder

Pick the character the team is shown by, or leave it on Automatic and the site picks the most invested one. You can also write a team guide in Markdown, with headings, lists, quotes, YouTube videos and images (Imgur or other direct image links), and add up to 5 tags. Typing suggests the tags other teams already use.

Each card has a Leap switch. Vanguard frames pick their own weapon resonances (Matrix Outburst, Overload Signal and Limit Break, plus Shock Saturation, Nsec Transmission and Shock Echo), and Annihilators can pick Glorious Afterglow.

## Game modes: Warzone

A new **Modes** section starts with Warzone: its rules, every zone with its Energy, and the supports that help there, with a filter by Energy. Reset times show in your own time zone, and the UTC time stays in the tooltip.

## Classes, Energy and Effect

The new **Classes** page says what each class does, in the game's own words, shows the frame whose Class Skill explains the mechanic and lists every frame of the class. Under the title of each Teams page you find the game's text for that Energy or Effect, and which values change its damage.

The site now says **Energy** where it said Element, as the game does.

## CN Beta

Ishmael: Parhelion's skills and Chaos's weapon follow the updated translation, and the weapon's old address leads to the new one. Chaos has its basic combo, from the CN beta tip card.

## Changes

- The Weapon Harmony list puts first the Harmonies that published teams of that character use most.
- The Memory Resonances menu shows all six slots together with the options, with larger icons and a proper "Apply to all 6" toggle.
- On construct pages, the Energy and Effect cards open their Teams pages. The separate "Teams" boxes are gone.
- Every character is at the bottom of the construct page, one portrait each, with the current one marked.
- Phylotree frames show the Phylotree emblem in the background, as the game's character screen does.
- On phones, tapping a portrait or an icon that only has a name opens its page at once.
- Memories can be filtered by rank, weapons show the name of their effect and lists can be sorted by release order.
- Search puts the closest name first.
- How replacement works, on the Meta Timeline, is split into four blocks.
- Leap markers and numbers use the same gold as the Leap tag on Teams pages.
- The "In N builds" badge of a Harmony now counts only its use as Weapon Harmony.
- A display name that reads like another account's is refused.
- Publishing has a limit per team page.
- Pages are easier for search engines to read.
- Link previews have a dark background.
- New art shows up in previews after the next deploy, even under the same file name.

## Fixes

- Fixed white icons vanishing in WhatsApp link previews.`
  },
  {
    id: "cn-beta-chaos",
    date: "2026-11-26",
    type: "Hotfix",
    title: "CN Beta preview: Chaos and Ishmael: Parhelion's Leap Skills, plus every fix since the last update",
    summary: "Chaos and Ishmael: Parhelion's Leap Skills from the CN test server, with an unofficial translation, plus basic combos on construct pages, team comments and editing, Leaps on the Meta Timeline, and Planner improvements.",
    body: `## CN Beta: Chaos

**Chaos** (Nihil Originator) has a page with skills from the CN test server. A warning on the page says that everything can still change, and the skill names are an unofficial translation, with the Chinese names beside them.

The weapon **Judgement of Atropos**, the **Chaos** memory and the C.U.B. **Tiamat** have their own pages, with the same warning. The recommended build seen on the test server is listed under the skills.

The max-level stats of the weapon and the memory were not shown yet, so they use the usual values of the newest signature items. A stat that is still unknown shows as "?". Chaos is also on the Meta Timeline, with its own art and a new Originator class icon.

## CN Beta: Ishmael: Parhelion's Leap Skills

Ishmael: Parhelion's Leap Skills from the CN beta are on the site, with their icons, at total level 18. Only the Leap tab has the beta warning.

## Teams: comments and editing

Logged-in accounts can now comment on community teams, and authors can edit a team they already published. You can delete your own comments, which are part of the data download and are erased with the account. Comments of a team that was taken down are hidden with it.

## Meta Timeline: Leaps and next releases

A ◆ on the chart marks the day each frame got its Leap, with dates from the Gray Raven wiki roadmap. An announced Leap shows as a hollow ◆. A new **Time until Leap** panel shows the estimated next Leap, the average wait from release to Leap and the average gap between Leaps.

The ranking has a **Leap** tab (until Leap, between Leaps, after Leap), and the class list has a **Next frame** tab that estimates the next frame of each class from the average time between its releases.

## Changes

- Construct pages show the frame's basic combo above the skills, taken from the game's in-battle tip cards.
- Class skills now scale with the level slider too.
- Construct pages show the 6-star signature weapon first, when the frame has one.
- You can change your display name once per hour. Names with links, or already in use, are refused.
- A contact email is on the Credits and Privacy pages, and the Privacy page has cleaner cards.
- The Planner has per-banner spending rows with ticket icons, Fate pools, Researched pulls and Omniframe banners.
- Daily, Warzone, Phantom Pain Cage, Norman Revival Plan and Clash Reflection have icons in the income list.
- The patch forecast was updated: Chrome is back in the January 2027 slot and Jetavie moved to the second future patch.
- Forecast patches are named by version, and collab patches count frame copies.
- The Meta Timeline ranking can be sorted longest or shortest first.
- An announced replacement shows its real date, marked as confirmed, instead of an estimate.
- On S-Rank, a class taken over by the next step of its line is greyed out and listed last.
- Elements or Effects with nobody replaced yet show at the end of the ranking.
- A notice bar says the site is still being built, and you can close it.
- The menu pin uses a switch.
- New skill art for Nanami.

## Fixes

- Fixed frames whose replacement is only announced not counting as in place on the Meta Timeline.
- Fixed frames that are not out yet showing in the ranking.
- Fixed Lucia: Crimson Weave's basic combo showing the wrong Blade Aura icon.
- Fixed a light line at the tile edges of the home belt.`
  },
  {
    id: "accounts-and-more",
    date: "2026-11-23",
    type: "Update",
    title: "Accounts with Discord login, teams published straight to the site, and everything else since the Welcome post",
    summary: "Log in with Discord to publish, like and report teams, manage or delete your data, plus the game's text colors, Event memories, new weapons, C.U.B. icons by element, better search and a new Planner export.",
    body: `## Accounts: log in with Discord

You can now log in with your Discord account. The login is optional: browsing, the Planner and the Meta Timeline work the same without it. The site only stores what it needs to run the account, and the session lives in a protected cookie.

The **Account** page shows your data and lets you download everything the site has about you or delete your account for good. A **Privacy** page explains what is stored and why (LGPD and GDPR).

## Teams: publish, like and report

Logged-in accounts now publish teams from the Team Builder straight to the site. There is no review queue anymore: the author's name shows on the team, and there are limits per account and per IP to keep spam out.

Teams on the site are the community's teams. The old official builds were removed, and their old addresses now take you to the matching page. You can like a team, report one that is wrong or abusive, and delete your own whenever you want. An admin panel, open only to admins, handles reports, teams, accounts and a log of every moderation action.

## The game's own text colors

Skill and C.U.B. descriptions show the same highlights the game uses, so you can spot the key effects at a glance. The words are unchanged, only the colors were copied. Memories, weapon effects and Harmony stay plain, and resonances only color their status.

## C.U.B.s follow the carrier's element

The Active skill icon, name and text change with the element of the character carrying the C.U.B., on its page and on the cards.

## Planner export

The exported image has one panel per patch, drawn as start + earnings - expenses, with the passes and the final balance compared to the patch before. The preview has an **Export up to** list to pick the last patch, redraws the image and remembers your choice.

## Changes

- Event memories were added, and memory pages now show the full art.
- New 6-star weapons: Hestia (Liv: Empyrea) and Darkness (Kamui: Tenebrion).
- Weapon Harmony has a bar and stars, so the level is easier to read.
- C.U.B.s that had no passive icon now have one, and the ATK skills share a single icon.
- Short share links (\`/editor?s=...\`) keep working.
- Tables have a search box, and search now also looks inside effect texts.
- Constructs filters sit behind a button, and Assets controls are more compact on phones.
- Build rows show the teammates, team pages show their characters and construct pages have a shortcut to their builds.
- The Team Builder help can be collapsed, and the build list has a maximum width on big screens.
- Tactical Assessment passes in the running patch now add their RC cost.
- The starting balance boxes fit six digits and step by 250.
- Patch Start, Patch Earnings and Expenses share one evenly spaced box.
- The patch forecast and the Meta Timeline data were refreshed.
- New home page quotes, a new Weapons icon and a new Special Effects icon.
- The fonts are now served from the site itself, and the site title is now "Builds & Plans".
- Awaken art for Helentine, Kamui and Vera was renamed with their full names.

## Fixes

- Fixed doubled "Leader - " prefixes and a few typos in the skill texts.
- Fixed Ayla: Brilliance's release order (Fallen Star) and marked Camu: Crocotta as Grand Blue.
- Fixed the Skill 1 element on Boreas, Cavaliere, Zafkiel, Scaled Rampart and Yuan Ye.`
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

Information about Punishing: Gray Raven is spread across guides, videos and spreadsheets. Dominik puts the common answers in one place: which team to run for an energy type or effect, which memories, weapon and resonances each character needs, how many Black Cards you will have by a future patch, and how long characters usually stay in the meta.

It is a fan-made site: no account, nothing to install, and it works on desktop and phones.

## How it started

The first version, in January 2026, was a couple of plain pages with a team composition. Weapon and Harmony were added to it on January 10. On November 5 that old site was replaced by the Dominik build site you are on now, still plain HTML, CSS and JavaScript with nothing to install.

## What is already here

### Teams and Constructs

Teams are grouped by energy type, effect and special effect, and every team has its own address you can share. Each character card shows memories, weapon harmony, resonances and build notes, teams have rotations, and **Export image** saves a build as a picture. Constructs lists every character with a build, with filters for element, class, rank and effect, and each one has a page with its skills. Every rank level has its own badge, redrawn for the SS tiers.

### Assets

Memories, Weapons, Weapon Resonance and C.U.B.s are sortable tables. Memory cards show their stats and the patch they were released in.

### Planner

The Planner started as the BC Calculator and was renamed in November. Enter your starting balance to see your Black Cards across upcoming patches, pick passes with their estimated real-money prices and mark the events you have already done. The Pull chance tab shows your odds for a banner and a number of pulls. It uses the same math as my Tickets Income spreadsheet, which I made with Sidewayz.

### Meta Timeline

It shows how long each S-Rank frame held its place before a newer one replaced it, with rankings and the average for each class. A replacement watch compares each current frame with that average. It is a guide, not a release date, and dates follow the Chinese server, which gets each frame first.

### Team Builder and community teams

Put a team together from the site's characters, memories and resonances, and share it as a link or an image. You can also send your team to be reviewed, and approved teams show up on the site next to the official builds.

### Around the site

Search from the menu finds constructs, teams, memories, weapons, resonances and C.U.B.s. The side menu can be kept open, every page has a clean address and a link preview, and images load as light copies, so pages open fast on a phone.

## Should the site have a login? I want your feedback

I am not sure whether Dominik should have accounts. Today there is no login at all, and that keeps the site simple and fast to use. A login could make things like saving your own teams or your Planner settings across devices possible, but it would also mean an account to create and more to look after.

I would like to know what you think: would you use a login, and what would you want it for? Tell me on the [Credits page](/credits).

## A Portuguese version is planned for when the site is more complete

For now Dominik is only in English. A Portuguese (Brazil) version is planned, and I will add it once the site has more of what it needs, so it is translated once instead of redone every time something new appears.

Descriptions, notes and the rest of the text will be translated, while names that come from the game, such as skills, effects and mechanics, will stay as they are. Browsers set to Portuguese will open the site in Portuguese by themselves, and the **EN | PT** button at the bottom of the side menu will switch the language by hand. It is already there, but turned off until the translation is ready.

## What comes next

This page will list the changes made to the site as they happen. Found a wrong build, or have another suggestion? Use the [Credits page](/credits).`
  }
];
