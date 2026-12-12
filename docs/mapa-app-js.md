# Mapa do app.js (gerado)

Gerado por `node tools/map-app-js.mjs` em 2026-12-12; não edite à mão. Análise de texto: um nome conta como "usado" se aparece como palavra na seção, mesmo que só dentro de uma função chamada depois do carregamento. Serve para escolher o que separar primeiro, não como prova.

- Total: 5054 linhas, 25 blocos.
- **Código solto** = linhas de nível superior que não são declarações (executam ao carregar o arquivo, então a ordem importa).

| Bloco | Linhas | Tam. | Declara | Código solto | Usa de (nº de nomes) | Usado por (nº de blocos) | Usado fora do app.js |
|---|---|---|---|---|---|---|---|
| (dados e cabeçalho) | 1–179 | 179 | 39 | 0 | (base, antes da primeira seção) (1); pages (1); Meta timeline: who held each class of an element or Effect, from timeline-data.js (the page is in js/timeline.js) (1) | 12 | editor.js (15); data/patch-history.js (1); js/export-image.js (4); js/timeline.js (3); js/modes.js (4); admin-panel.js (1) |
| (base, antes da primeira seção) | 180–280 | 101 | 42 | 0 | (dados e cabeçalho) (2) | 19 | admin-panel.js (5); editor.js (12); js/account.js (4); js/damage.js (3); js/modes.js (6); js/timeline.js (4); data/home-splashes.js (1); data/modes-data.js (2); data/updates-data.js (2); js/comments.js (2); js/export-image.js (10); js/news.js (1); data/patch-history.js (7); data/roadmap-data.js (4); data/damage-data.js (1); data/damage-formulas.js (1); data/skills-data.js (1) |
| sidebar | 281–386 | 106 | 14 | 11 | (dados e cabeçalho) (1); (base, antes da primeira seção) (1); search: the box at the top of the side menu (2) | 8 | editor.js (3); js/modes.js (3); js/timeline.js (1); admin-panel.js (1); js/damage.js (1); data/patch-history.js (1); data/updates-data.js (2); i18n.js (1); data/assets-data.js (1); data/home-splashes.js (1); data/modes-data.js (1); data/skills-data.js (1); data/team-effects-data.js (1) |
| cards | 387–490 | 104 | 15 | 0 | (dados e cabeçalho) (4); (base, antes da primeira seção) (21); pages (1); assets pages (3) | 9 | editor.js (6); js/account.js (1); js/modes.js (1); js/news.js (1); data/assets-data.js (1); data/home-splashes.js (1); data/modes-data.js (1); data/roadmap-data.js (1); data/team-effects-data.js (1); data/updates-data.js (1) |
| focus view: enlarged card in the center, the others behind it | 491–693 | 203 | 13 | 5 | (dados e cabeçalho) (1); (base, antes da primeira seção) (1); sidebar (3); cards (3); sliding cards: narrow windows and phones (2); pages (1); assets pages (13); export as an image: js/export-image.js loads when an export button is pressed (1) | 8 | admin-panel.js (1); js/timeline.js (2); data/home-splashes.js (1); data/modes-data.js (1); data/privacy-data.js (1); data/skills-data.js (1); data/updates-data.js (2); editor.js (2); js/damage.js (1) |
| sliding cards: narrow windows and phones | 694–724 | 31 | 4 | 2 | cards (1); focus view: enlarged card in the center, the others behind it (2) | 1 | editor.js (1) |
| pages | 725–1411 | 687 | 92 | 5 | (dados e cabeçalho) (11); (base, antes da primeira seção) (11); sidebar (1); cards (2); focus view: enlarged card in the center, the others behind it (1); assets pages (1); BC calculator: the BC Planner tab of the spreadsheet, with patch income from calculator-data.js (6); patch card: the patch running now on the home, with its dates, resets and income, and the next one, from calculator-data.js (1); modes: pages of the recurring game modes (/modes) and the One-Time Rewards checklist (/one-time), from data/modes-data.js (3); community teams: approved teams sent from the Team Builder, read from /api/teams (1); accounts: log in with Discord, like, report and delete teams (functions/api/) (5); comments under a community team, with one level of replies: /api/comments (6); export as an image: js/export-image.js loads when an export button is pressed (1); search: the box at the top of the side menu (2) | 17 | editor.js (10); admin-panel.js (3); js/account.js (10); i18n.js (1); js/timeline.js (2); data/art-data.js (1); data/assets-data.js (3); data/catalog-data.js (1); data/modes-data.js (2); data/privacy-data.js (3); data/roadmap-data.js (3); data/skills-data.js (2); data/team-effects-data.js (3); data/updates-data.js (5); js/modes.js (5); data/patch-history.js (2); data/home-splashes.js (2); js/export-image.js (3); data/damage-data.js (2); data/damage-formulas.js (1); js/comments.js (4); js/damage.js (1) |
| assets pages | 1412–1920 | 509 | 92 | 4 | (dados e cabeçalho) (10); (base, antes da primeira seção) (17); sidebar (2); pages (8); character pages (1); Team Builder: its code (editor.js) and catalog load only when the page opens (1); comments under a community team, with one level of replies: /api/comments (1); Meta timeline: who held each class of an element or Effect, from timeline-data.js (the page is in js/timeline.js) (4); export as an image: js/export-image.js loads when an export button is pressed (3); search: the box at the top of the side menu (3) | 10 | js/damage.js (3); data/patch-history.js (1); editor.js (2); js/export-image.js (1); js/timeline.js (1); js/news.js (1) |
| character pages | 1921–1979 | 59 | 11 | 0 | (base, antes da primeira seção) (5); cards (1); focus view: enlarged card in the center, the others behind it (1); pages (1); assets pages (2) | 2 | — |
| News: posts written in Markdown (data/updates-data.js), which only loads when the page opens | 1980–2082 | 103 | 15 | 1 | (base, antes da primeira seção) (1); focus view: enlarged card in the center, the others behind it (1); pages (1); Team Builder: its code (editor.js) and catalog load only when the page opens (1); export as an image: js/export-image.js loads when an export button is pressed (1) | 1 | js/news.js (3); data/patch-history.js (2); data/roadmap-data.js (2); js/modes.js (1) |
| BC calculator: the BC Planner tab of the spreadsheet, with patch income from calculator-data.js | 2083–3102 | 1020 | 123 | 26 | (base, antes da primeira seção) (5); sidebar (2); cards (1); focus view: enlarged card in the center, the others behind it (1); pages (1); assets pages (1); patch card: the patch running now on the home, with its dates, resets and income, and the next one, from calculator-data.js (1); modes: pages of the recurring game modes (/modes) and the One-Time Rewards checklist (/one-time), from data/modes-data.js (1); accounts: log in with Discord, like, report and delete teams (functions/api/) (1); export as an image: js/export-image.js loads when an export button is pressed (2) | 7 | js/timeline.js (7); js/export-image.js (18); js/modes.js (4); editor.js (5); data/patch-history.js (1); data/roadmap-data.js (2); data/damage-formulas.js (1); data/modes-data.js (1); data/skills-data.js (2); data/team-effects-data.js (2); data/updates-data.js (1); data/assets-data.js (1) |
| patch card: the patch running now on the home, with its dates, resets and income, and the next one, from calculator-data.js | 3103–3279 | 177 | 24 | 1 | (dados e cabeçalho) (1); (base, antes da primeira seção) (3); sidebar (1); cards (1); pages (2); assets pages (1); BC calculator: the BC Planner tab of the spreadsheet, with patch income from calculator-data.js (19); modes: pages of the recurring game modes (/modes) and the One-Time Rewards checklist (/one-time), from data/modes-data.js (4) | 2 | data/skills-data.js (1) |
| modes: pages of the recurring game modes (/modes) and the One-Time Rewards checklist (/one-time), from data/modes-data.js | 3280–3336 | 57 | 18 | 0 | (base, antes da primeira seção) (1); BC calculator: the BC Planner tab of the spreadsheet, with patch income from calculator-data.js (4); Team Builder: its code (editor.js) and catalog load only when the page opens (1); comments under a community team, with one level of replies: /api/comments (1); export as an image: js/export-image.js loads when an export button is pressed (1) | 6 | js/modes.js (10) |
| Art close up: memory art, and the pictures of a construct's art box | 3337–3430 | 94 | 2 | 1 | (base, antes da primeira seção) (3); assets pages (1) | 1 | — |
| New tags: gone once the tile or build is clicked | 3431–3438 | 8 | 0 | 1 | pages (1) | 0 | — |
| Hero belt: scrolls by itself, and a mouse or a finger can drag it | 3439–3492 | 54 | 4 | 7 | — | 0 | — |
| Team Builder: its code (editor.js) and catalog load only when the page opens | 3493–3518 | 26 | 5 | 0 | pages (1); export as an image: js/export-image.js loads when an export button is pressed (1) | 8 | editor.js (1); data/patch-history.js (1); js/account.js (1); data/team-effects-data.js (1) |
| community teams: approved teams sent from the Team Builder, read from /api/teams | 3519–3594 | 76 | 6 | 0 | (dados e cabeçalho) (3); (base, antes da primeira seção) (1); cards (1); pages (7); Team Builder: its code (editor.js) and catalog load only when the page opens (1); accounts: log in with Discord, like, report and delete teams (functions/api/) (1); export as an image: js/export-image.js loads when an export button is pressed (2); search: the box at the top of the side menu (1) | 2 | — |
| accounts: log in with Discord, like, report and delete teams (functions/api/) | 3595–3861 | 267 | 29 | 4 | (dados e cabeçalho) (1); (base, antes da primeira seção) (2); sidebar (2); pages (3); BC calculator: the BC Planner tab of the spreadsheet, with patch income from calculator-data.js (4); modes: pages of the recurring game modes (/modes) and the One-Time Rewards checklist (/one-time), from data/modes-data.js (3); comments under a community team, with one level of replies: /api/comments (7); export as an image: js/export-image.js loads when an export button is pressed (1) | 7 | editor.js (9); admin-panel.js (3); js/account.js (6); js/comments.js (3); data/modes-data.js (1); data/privacy-data.js (1); data/updates-data.js (1); js/modes.js (1) |
| comments under a community team, with one level of replies: /api/comments | 3862–3951 | 90 | 20 | 0 | (base, antes da primeira seção) (3); focus view: enlarged card in the center, the others behind it (1); pages (4); Team Builder: its code (editor.js) and catalog load only when the page opens (2); accounts: log in with Discord, like, report and delete teams (functions/api/) (3); export as an image: js/export-image.js loads when an export button is pressed (1) | 5 | admin-panel.js (2); js/account.js (7); js/comments.js (5); data/privacy-data.js (1); js/news.js (1) |
| Privacy: how the site handles personal data (LGPD, GDPR, CCPA) | 3952–3968 | 17 | 3 | 0 | pages (1); Team Builder: its code (editor.js) and catalog load only when the page opens (1); accounts: log in with Discord, like, report and delete teams (functions/api/) (1); export as an image: js/export-image.js loads when an export button is pressed (1) | 1 | — |
| Meta timeline: who held each class of an element or Effect, from timeline-data.js (the page is in js/timeline.js) | 3969–4567 | 599 | 73 | 10 | (dados e cabeçalho) (5); (base, antes da primeira seção) (10); sidebar (2); cards (1); focus view: enlarged card in the center, the others behind it (2); pages (3); assets pages (14); BC calculator: the BC Planner tab of the spreadsheet, with patch income from calculator-data.js (2); Art close up: memory art, and the pictures of a construct's art box (2); Team Builder: its code (editor.js) and catalog load only when the page opens (1); damage: the calculator on a construct page (4); export as an image: js/export-image.js loads when an export button is pressed (1); search: the box at the top of the side menu (1) | 5 | editor.js (1); js/timeline.js (3); data/roadmap-data.js (2); js/export-image.js (1); js/damage.js (1); data/privacy-data.js (1) |
| damage: the calculator on a construct page | 4568–4611 | 44 | 9 | 0 | (base, antes da primeira seção) (1); Meta timeline: who held each class of an element or Effect, from timeline-data.js (the page is in js/timeline.js) (1) | 1 | — |
| export as an image: js/export-image.js loads when an export button is pressed | 4612–4904 | 293 | 16 | 5 | (dados e cabeçalho) (4); (base, antes da primeira seção) (4); sidebar (3); focus view: enlarged card in the center, the others behind it (3); pages (15); assets pages (2); character pages (3); News: posts written in Markdown (data/updates-data.js), which only loads when the page opens (2); BC calculator: the BC Planner tab of the spreadsheet, with patch income from calculator-data.js (4); modes: pages of the recurring game modes (/modes) and the One-Time Rewards checklist (/one-time), from data/modes-data.js (2); Team Builder: its code (editor.js) and catalog load only when the page opens (3); accounts: log in with Discord, like, report and delete teams (functions/api/) (5); comments under a community team, with one level of replies: /api/comments (5); Privacy: how the site handles personal data (LGPD, GDPR, CCPA) (1); Meta timeline: who held each class of an element or Effect, from timeline-data.js (the page is in js/timeline.js) (2) | 13 | editor.js (3); js/export-image.js (1); admin-panel.js (1); js/account.js (1); js/modes.js (1); js/news.js (1) |
| search: the box at the top of the side menu | 4905–5054 | 150 | 18 | 15 | (dados e cabeçalho) (8); (base, antes da primeira seção) (8); cards (1); pages (3); assets pages (5); BC calculator: the BC Planner tab of the spreadsheet, with patch income from calculator-data.js (1); modes: pages of the recurring game modes (/modes) and the One-Time Rewards checklist (/one-time), from data/modes-data.js (2); community teams: approved teams sent from the Team Builder, read from /api/teams (1); accounts: log in with Discord, like, report and delete teams (functions/api/) (1); Meta timeline: who held each class of an element or Effect, from timeline-data.js (the page is in js/timeline.js) (1); export as an image: js/export-image.js loads when an export button is pressed (4) | 5 | editor.js (3); js/damage.js (1); data/patch-history.js (1); data/updates-data.js (1); js/account.js (2) |

## Nomes usados de outros blocos

### (dados e cabeçalho)

- de **(base, antes da primeira seção)**: `esc`
- de **pages**: `characters`
- de **Meta timeline: who held each class of an element or Effect, from timeline-data.js (the page is in js/timeline.js)**: `TL_FREE`

### (base, antes da primeira seção)

- de **(dados e cabeçalho)**: `FIVE_STAR_RESONANCE`, `FIVE_STAR_RESONANCE_EFFECT`

### sidebar

- de **(dados e cabeçalho)**: `TEAM_LISTS`
- de **(base, antes da primeira seção)**: `pic`
- de **search: the box at the top of the side menu**: `searchBox`, `clearSearch`

### cards

- de **(dados e cabeçalho)**: `memFile`, `WH_FRAME`, `rankArt`, `COMPS`
- de **(base, antes da primeira seção)**: `esc`, `pic`, `iconName`, `cardSkills`, `memoryInfo`, `tipAttr`, `TAG_LABEL`, `memoryHref`, `weaponHref`, `resonanceHref`, `cubHref`, `skillHref`, `characterHref`, `slot`, `WH_BAR`, `starOverlay`, `whOverlay`, `cubStars`, `harmonyArrows`, `resonanceCount`, `numbered`
- de **pages**: `guideHtml`
- de **assets pages**: `weaponRank`, `classHref`, `skillIcon`

### focus view: enlarged card in the center, the others behind it

- de **(dados e cabeçalho)**: `MEMORY_TABS`
- de **(base, antes da primeira seção)**: `slug`
- de **sidebar**: `toggle`, `setNav`, `side`
- de **cards**: `showNote`, `card`, `comp`
- de **sliding cards: narrow windows and phones**: `activeSlide`, `slideTo`
- de **pages**: `shownTeam`
- de **assets pages**: `tableSort`, `sortQuery`, `tableStars`, `weaponRows`, `memoryRows`, `starBar`, `nextSort`, `setQuery`, `sortTable`, `CONSTRUCT_FILTERS`, `constructFilter`, `filtersOpen`, `showFilters`
- de **export as an image: js/export-image.js loads when an export button is pressed**: `runExport`

### sliding cards: narrow windows and phones

- de **cards**: `card`
- de **focus view: enlarged card in the center, the others behind it**: `isSliding`, `closeFocus`

### pages

- de **(dados e cabeçalho)**: `CHARS`, `MEMORY_TABS`, `cubSkills`, `COMPS`, `ENERGY`, `TEAM_LISTS`, `ENERGY_EFFECT`, `ENERGY_SPECIAL`, `TILE_COLOR`, `HOME_BELT`, `PAGES`
- de **(base, antes da primeira seção)**: `slug`, `strong`, `esc`, `web`, `gameIcon`, `pic`, `iconName`, `tipAttr`, `charId`, `characterHref`, `slot`
- de **sidebar**: `menuIcon`
- de **cards**: `card`, `comp`
- de **focus view: enlarged card in the center, the others behind it**: `place`
- de **assets pages**: `thumb`
- de **BC calculator: the BC Planner tab of the spreadsheet, with patch income from calculator-data.js**: `CALC_ART`, `COST`, `calcToday`, `patchTime`, `whole`, `amount`
- de **patch card: the patch running now on the home, with its dates, resets and income, and the next one, from calculator-data.js**: `homePatch`
- de **modes: pages of the recurring game modes (/modes) and the One-Time Rewards checklist (/one-time), from data/modes-data.js**: `modeHref`, `MODES_DRAFT`, `modeLive`
- de **community teams: approved teams sent from the Team Builder, read from /api/teams**: `communityReady`
- de **accounts: log in with Discord, like, report and delete teams (functions/api/)**: `account`, `likeButton`, `dislikeButton`, `copyButton`, `teamActions`
- de **comments under a community team, with one level of replies: /api/comments**: `commentsCache`, `commentCount`, `commentsSection`, `avatar`, `loadAccountCode`, `lostPage`
- de **export as an image: js/export-image.js loads when an export button is pressed**: `route`
- de **search: the box at the top of the side menu**: `searchQueries`, `searchRank`

### assets pages

- de **(dados e cabeçalho)**: `CHARS`, `WEAPON_RES`, `MEMORY_TABS`, `MEM_INDEX`, `memFile`, `memSet`, `memArts`, `classIcon`, `ENERGY`, `TILE_COLOR`
- de **(base, antes da primeira seção)**: `slug`, `esc`, `web`, `pic`, `iconName`, `swapElement`, `tipAttr`, `linkId`, `memoryHref`, `weaponHref`, `resonanceHref`, `cubHref`, `charId`, `characterHref`, `slot`, `starOverlay`, `STARS`
- de **sidebar**: `menuIcon`, `toggle`
- de **pages**: `characters`, `constructRoster`, `cubList`, `homeLink`, `dataLinks`, `home`, `crumbs`, `team`
- de **character pages**: `upcomingSection`
- de **Team Builder: its code (editor.js) and catalog load only when the page opens**: `loadScript`
- de **comments under a community team, with one level of replies: /api/comments**: `lostPage`
- de **Meta timeline: who held each class of an element or Effect, from timeline-data.js (the page is in js/timeline.js)**: `hasMarks`, `unmark`, `describe`, `betaItem`
- de **export as an image: js/export-image.js loads when an export button is pressed**: `route`, `pageUrl`, `toClass`
- de **search: the box at the top of the side menu**: `plain`, `searchQueries`, `searchRank`

### character pages

- de **(base, antes da primeira seção)**: `strong`, `esc`, `pic`, `tipAttr`, `slot`
- de **cards**: `card`
- de **focus view: enlarged card in the center, the others behind it**: `layout`
- de **pages**: `characters`
- de **assets pages**: `readFilters`, `constructsView`

### News: posts written in Markdown (data/updates-data.js), which only loads when the page opens

- de **(base, antes da primeira seção)**: `esc`
- de **focus view: enlarged card in the center, the others behind it**: `view`
- de **pages**: `characters`
- de **Team Builder: its code (editor.js) and catalog load only when the page opens**: `loadScript`
- de **export as an image: js/export-image.js loads when an export button is pressed**: `route`

### BC calculator: the BC Planner tab of the spreadsheet, with patch income from calculator-data.js

- de **(base, antes da primeira seção)**: `strong`, `esc`, `gameIcon`, `pic`, `characterHref`
- de **sidebar**: `toggle`, `side`
- de **cards**: `card`
- de **focus view: enlarged card in the center, the others behind it**: `place`
- de **pages**: `localTimes`
- de **assets pages**: `thumb`
- de **patch card: the patch running now on the home, with its dates, resets and income, and the next one, from calculator-data.js**: `WARZONE_HOURS`
- de **modes: pages of the recurring game modes (/modes) and the One-Time Rewards checklist (/one-time), from data/modes-data.js**: `resetHourText`
- de **accounts: log in with Discord, like, report and delete teams (functions/api/)**: `syncChanged`
- de **export as an image: js/export-image.js loads when an export button is pressed**: `runExport`, `route`

### patch card: the patch running now on the home, with its dates, resets and income, and the next one, from calculator-data.js

- de **(dados e cabeçalho)**: `TILE_COLOR`
- de **(base, antes da primeira seção)**: `esc`, `pic`, `characterHref`
- de **sidebar**: `side`
- de **cards**: `card`
- de **pages**: `characters`, `constructPortrait`
- de **assets pages**: `filterIcon`
- de **BC calculator: the BC Planner tab of the spreadsheet, with patch income from calculator-data.js**: `CALC_ART`, `CURRENCIES`, `coinTip`, `calc`, `calcToday`, `dayNumber`, `FORTNIGHTLY`, `patchTime`, `ROUND_MODES`, `WARZONE_GRADES`, `warzonePay`, `withWarzone`, `roundDay`, `roundPay`, `incomeLeft`, `levelOf`, `basicIntel`, `amount`, `patchCard`
- de **modes: pages of the recurring game modes (/modes) and the One-Time Rewards checklist (/one-time), from data/modes-data.js**: `modeHref`, `modeLive`, `modeRound`, `resetHour`

### modes: pages of the recurring game modes (/modes) and the One-Time Rewards checklist (/one-time), from data/modes-data.js

- de **(base, antes da primeira seção)**: `strong`
- de **BC calculator: the BC Planner tab of the spreadsheet, with patch income from calculator-data.js**: `calcToday`, `dayNumber`, `ROUND_MODES`, `roundDay`
- de **Team Builder: its code (editor.js) and catalog load only when the page opens**: `loadScript`
- de **comments under a community team, with one level of replies: /api/comments**: `lostPage`
- de **export as an image: js/export-image.js loads when an export button is pressed**: `route`

### Art close up: memory art, and the pictures of a construct's art box

- de **(base, antes da primeira seção)**: `esc`, `pic`, `slot`
- de **assets pages**: `thumb`

### New tags: gone once the tile or build is clicked

- de **pages**: `markSeen`

### Team Builder: its code (editor.js) and catalog load only when the page opens

- de **pages**: `team`
- de **export as an image: js/export-image.js loads when an export button is pressed**: `route`

### community teams: approved teams sent from the Team Builder, read from /api/teams

- de **(dados e cabeçalho)**: `COMPS`, `TEAM_LISTS`, `PAGES`
- de **(base, antes da primeira seção)**: `slug`
- de **cards**: `comp`
- de **pages**: `characterList`, `teamSlug`, `teamPick`, `homeGrid`, `shown`, `localDay`, `team`
- de **Team Builder: its code (editor.js) and catalog load only when the page opens**: `loadEditor`
- de **accounts: log in with Discord, like, report and delete teams (functions/api/)**: `freshQuery`
- de **export as an image: js/export-image.js loads when an export button is pressed**: `morph`, `route`
- de **search: the box at the top of the side menu**: `searchItems`

### accounts: log in with Discord, like, report and delete teams (functions/api/)

- de **(dados e cabeçalho)**: `COMPS`
- de **(base, antes da primeira seção)**: `esc`, `gameIcon`
- de **sidebar**: `menuBtn`, `setWide`
- de **pages**: `shown`, `team`, `guideTabs`
- de **BC calculator: the BC Planner tab of the spreadsheet, with patch income from calculator-data.js**: `PULL_ODDS`, `CALC_KEY`, `newCalc`, `calc`
- de **modes: pages of the recurring game modes (/modes) and the One-Time Rewards checklist (/one-time), from data/modes-data.js**: `ONE_TIME_KEY`, `readOneTime`, `oneTimeDone`
- de **comments under a community team, with one level of replies: /api/comments**: `openReport`, `AVATAR_KEY`, `avatar`, `loadNotes`, `NOTE_TEXT`, `noteRow`, `readNotes`
- de **export as an image: js/export-image.js loads when an export button is pressed**: `route`

### comments under a community team, with one level of replies: /api/comments

- de **(base, antes da primeira seção)**: `esc`, `gameIcon`, `pic`
- de **focus view: enlarged card in the center, the others behind it**: `view`
- de **pages**: `buildHref`, `home`, `localDateTime`, `team`
- de **Team Builder: its code (editor.js) and catalog load only when the page opens**: `loadScript`, `loadEditor`
- de **accounts: log in with Discord, like, report and delete teams (functions/api/)**: `account`, `postJson`, `drawAccount`
- de **export as an image: js/export-image.js loads when an export button is pressed**: `route`

### Privacy: how the site handles personal data (LGPD, GDPR, CCPA)

- de **pages**: `postedOn`
- de **Team Builder: its code (editor.js) and catalog load only when the page opens**: `loadScript`
- de **accounts: log in with Discord, like, report and delete teams (functions/api/)**: `account`
- de **export as an image: js/export-image.js loads when an export button is pressed**: `route`

### Meta timeline: who held each class of an element or Effect, from timeline-data.js (the page is in js/timeline.js)

- de **(dados e cabeçalho)**: `CHARS`, `MEMORY_TABS`, `MEM_INDEX`, `memFile`, `SPECIAL_EFFECT`
- de **(base, antes da primeira seção)**: `slug`, `esc`, `pic`, `tipAttr`, `memoryHref`, `weaponHref`, `cubHref`, `charId`, `characterHref`, `slot`
- de **sidebar**: `toggle`, `side`
- de **cards**: `card`
- de **focus view: enlarged card in the center, the others behind it**: `view`, `place`
- de **pages**: `constructRoster`, `cubList`, `shown`
- de **assets pages**: `thumb`, `frameWeapon`, `weaponTypeOf`, `typeIcon`, `weaponFile`, `SIGNATURE_OWNER`, `groupLabel`, `filterIcon`, `pageTrail`, `classHref`, `skillsState`, `loadSkills`, `skillIcon`, `skillList`
- de **BC calculator: the BC Planner tab of the spreadsheet, with patch income from calculator-data.js**: `calc`, `whole`
- de **Art close up: memory art, and the pictures of a construct's art box**: `onSwipe`, `zoomArt`
- de **Team Builder: its code (editor.js) and catalog load only when the page opens**: `loadScript`
- de **damage: the calculator on a construct page**: `DMG_TAB`, `dmgHasKit`, `dmgTabButton`, `damageSection`
- de **export as an image: js/export-image.js loads when an export button is pressed**: `route`
- de **search: the box at the top of the side menu**: `plain`

### damage: the calculator on a construct page

- de **(base, antes da primeira seção)**: `esc`
- de **Meta timeline: who held each class of an element or Effect, from timeline-data.js (the page is in js/timeline.js)**: `skillTab`

### export as an image: js/export-image.js loads when an export button is pressed

- de **(dados e cabeçalho)**: `siteNotice`, `COMPS`, `TEAM_LISTS`, `PAGES`
- de **(base, antes da primeira seção)**: `esc`, `charId`, `constructId`, `characterHref`
- de **sidebar**: `setNav`, `side`, `showGroups`
- de **focus view: enlarged card in the center, the others behind it**: `view`, `setBackground`, `closeFocus`
- de **pages**: `teamPick`, `buildHref`, `characters`, `constructRoster`, `nextSplash`, `splashMarkup`, `teamsPage`, `home`, `shown`, `listFilter`, `fitListTabs`, `applyListFilters`, `profiles`, `userPage`, `team`
- de **assets pages**: `buildReturn`, `assetsPage`
- de **character pages**: `charactersPage`, `creditsPage`, `siteFooter`
- de **News: posts written in Markdown (data/updates-data.js), which only loads when the page opens**: `updatesPage`, `patchHistoryPage`
- de **BC calculator: the BC Planner tab of the spreadsheet, with patch income from calculator-data.js**: `centerStop`, `showCalc`, `syncRail`, `calculatorPage`
- de **modes: pages of the recurring game modes (/modes) and the One-Time Rewards checklist (/one-time), from data/modes-data.js**: `modesPage`, `oneTimePage`
- de **Team Builder: its code (editor.js) and catalog load only when the page opens**: `editorState`, `loadScript`, `editorPage`
- de **accounts: log in with Discord, like, report and delete teams (functions/api/)**: `account`, `SYNC`, `syncWaiting`, `syncKey`, `closeNotesMenu`
- de **comments under a community team, with one level of replies: /api/comments**: `anchoredAt`, `editingProfile`, `accountPage`, `lostPage`, `adminPage`
- de **Privacy: how the site handles personal data (LGPD, GDPR, CCPA)**: `privacyPage`
- de **Meta timeline: who held each class of an element or Effect, from timeline-data.js (the page is in js/timeline.js)**: `timelinePage`, `characterPage`

### search: the box at the top of the side menu

- de **(dados e cabeçalho)**: `WEAPON_RES`, `MEMORY_TABS`, `memFile`, `classIcon`, `SITE_NOTICE`, `NOTICE_KEY`, `COMPS`, `PAGES`
- de **(base, antes da primeira seção)**: `slug`, `esc`, `pic`, `memoryHref`, `weaponHref`, `resonanceHref`, `cubHref`, `characterHref`
- de **cards**: `card`
- de **pages**: `buildHref`, `lastActive`, `team`
- de **assets pages**: `weaponRank`, `weaponFrame`, `weaponFile`, `patchIndex`, `memoryPatch`
- de **BC calculator: the BC Planner tab of the spreadsheet, with patch income from calculator-data.js**: `CALC_ART`
- de **modes: pages of the recurring game modes (/modes) and the One-Time Rewards checklist (/one-time), from data/modes-data.js**: `modeHref`, `modeLive`
- de **community teams: approved teams sent from the Team Builder, read from /api/teams**: `loadCommunity`
- de **accounts: log in with Discord, like, report and delete teams (functions/api/)**: `loadAccount`
- de **Meta timeline: who held each class of an element or Effect, from timeline-data.js (the page is in js/timeline.js)**: `unmark`
- de **export as an image: js/export-image.js loads when an export button is pressed**: `route`, `pageUrl`, `dropOldHash`, `toClass`

