# Combos básicos (cartões de dica de combate do jogo)

Fonte: `https://assets.huaxu.app/glb/image/uifighttips/` (arquivos `uifighttipsjiaoxue<código><n>.png`). Os cartões servem só de referência. No site, cada passo usa um ícone do próprio construct (`assets/characters/<slug>/skills/`). O texto vem de screenshots do jogo enviados pelo usuário.

Ícones de batalha que ainda não estão no site: `https://assets.huaxu.app/cn/image/uifight/` (`fightskillicon<código><n>.png` = `fsi.`, `fighticon<código>.png` = `fi.`). Genéricos na pasta local `Downloads/huaxu-assets/iconskill/`: `dlcfightxiaoqiu.png` (orbe branca "Any Ping"), `hongse.png` e `huangse.png` (orbe vermelha e amarela genéricas).

Código interno → frame: pela API `api.huaxu.app/servers/na/characters` (campos `icons` e `weaponGroup.icon`). `r<N>` = enésimo frame do personagem.

Outras pastas do huaxu conferidas sem achar os ícones marcados como FALTA: `uifightbufficon`, `uifightenergy`, `uifightqte`, `uifightdlc`, `uiteach`, `uicharacter`, `uienhanceskillactivation`, o resto do `uifight`, o `iconskill` (CN e global são iguais) e os atlas `cn/atlas/uifight` (raiz, `interact`, `uifighteffect`, `accumulator`), `cn/atlas/uifightenergy/energy<código>` (só barras de energia), `cn/atlas/uifighttips` e `cn/atlas/uiguidefight`. A pasta `cn/image/iconguide/` (`guider<código>.png`) tem as versões chinesas dos mesmos cartões, às vezes com mais passos (Bridget, Jetavie), mas como uma imagem só, sem os ícones separados.

## Legenda

- **Site:** `Basic`, `Signature`, `Core`, `Red`, `Blue`, `Yellow`, `QTE`, `Dodge` (`assets/icons/rotation/dodge.png`).
- **Ping:** orbe branca genérica (`dlcfightxiaoqiu`, ainda fora do site).
- **uifight `fsi.x`:** existe no huaxu e falta copiar.
- **FALTA:** não está em nenhuma das fontes.

## Tabela

| Construct (slug) | Cartões | Passos (ícones) | Texto |
|---|---|---|---|
| 2b | r32b01 | Yellow ×3 + Ping ×3 | |
| 9s | r39s01 | Ping ×3 = Core ("Overclock Indicator") | |
| a2 | r3a201 | Ping ×3 = Core | |
| adelyde-anabasis | r3adelaide | Ping → Red → Ping → `fsi.r3adelaide12` → Signature | |
| alisa-echo | r3yalisha | Basic → **FALTA** ("Ping Cipher Orbs") → Ping → Core ("Judgment Co-Strike") | |
| ayla-brilliance | r2aila01 | Ping ×3 + Blue | |
| ayla-kaleido | r3aila01 | Ping + Basic → Signature → `fsi.r3aila51b` (2-Phase Signature) | |
| bambinata-vitrum | r2bangbinata | Ping → Basic → Core → Ping | |
| bianca-crepuscule | r5bianka | Ping → orbe azul com anel (provável `fsi.r5bianka23`, confirmar) → Signature → `fsi.r5bianka52` | |
| bianca-stigmata | r4bianka | Dodge → Ping → Signature → `fi.r4biankab` | |
| bianca-veritas | r3bianka01 | Red ×3 + Blue | |
| bianca-zero | r2bianka01-03 | Yellow = **FALTA** (anel com setas para cima) · Ping ×3 → Signature · Blue ×3 → Basic | |
| blackrock-shooter | r2blackrock | Signature → Ping → `fsi.r2blackrock53` | |
| bridget-ardeo | r2bulijite02 | Core → Red → Signature | |
| camu-crocotta | r2kamu01 | Ping ×3 | |
| changyu-qilin | r2changyu01 | Ping ×3 + `fsi.r2changyu41` (Follow-Up Orb) | |
| chaos | (beta CN, print do usuário) | Ping ("消球") → Core ("长按普攻") → Blue ("大招") → Basic ("大招") → Signature ("大招") | Legendas traduzidas do chinês; os ícones do cartão são os das skills da Chaos (o primeiro tem a forma da Red Orb, em branco) |
| chrome-arclight | r2kuluomu01 | Ping ×3 + Blue | |
| chrome-glory | r3kuluomu01 | Ping ×3 ou Core + Basic | |
| dante | r3dante | Ping → `fsi.r3dante51a` → Ping | |
| discord-secator | r2xiezou | Dodge → Signature → Red → `fsi.r2xiezou52` | |
| haicma-starveil | r2hakama | Dodge → Core → Signature → Signature | |
| hanying-solacetune | r3hanying | Ping → `fsi.r3hanying42` (Lunartone Field) → Signature → `fsi.r3hanying52` | |
| hanying-zitherwoe | r2hanying | Ping → Dodge → Core (Silk Dance) → provável `fsi.r2hanying22` (Enhanced Skills, confirmar) | |
| helentine-lacrimosa | r3helentine | Dodge → `fsi.r3helentine41` → `fsi.r3helentine42` → Signature → `fsi.r3helentine52` | |
| ishmael-parhelion | r3cibeizhe | Ping → Signature → Dodge | |
| jetavie-daybreak | r2jetavie | Ping → Signature → Red → `fi.r2jetavieg` | |
| kamui-aeternion | r4shenwei | Yellow → Ping → Dodge → `fsi.r4shenweipg02` → Signature | |
| kamui-bastion | r2shenwei02-03 | Yellow = Core · Red ×3 | |
| kamui-tenebrion | r3shenwei01-02 | Ping ×3 = **FALTA** ("Signature Move Rage", anel com setas) · **FALTA** (garrafa com asas) → Ping ×3 | |
| karenina-blast | r2kalie01-04 | Ping ×3 ×3 = Core · Signature = Core · Blue → Signature → Core · Yellow ×3 → Core | |
| karenina-effulgence | r5kalienina | Ping → Dodge → Basic | |
| karenina-ember | r3kalie01 | Ping ×3 | |
| karenina-scire | r4kalienina1 | Basic → Core → `fi.r4kalieninab` → Core | |
| kurumi-tokisaki | r3kurumi | Ping → Dodge → Signature → Basic → `fsi.r3kurumi52` | |
| lamia-lost-lullaby | r3lamiya | Ping → `fsi.r3lamiya0` (Special Orbs) → `fi.r3lamiyab` | |
| lee-entropy | r3li01 | Ping ×3 → Red | |
| lee-hyperreal | r4liang | Basic → Ping → Core → `fsi.r4liang51b` | |
| lee-palefire | r2li01 | Yellow → Red | |
| leia-fortunaster | r3laiya | Ping → `fsi.r3laiya43` → `fsi.r3laiya41` → Signature | |
| lilith-daemonissa | r3lilith | Blue → Signature · Yellow ×3 → Red | |
| liv-eclipse | r1lifu01-02 | Ping ×3 → Red · Yellow ×3 → Red | |
| liv-empyrea | r4lifu01 | Dodge → Core → Ping ×2 | |
| liv-limpidity | r5lifu | provável `fsi.r5lifu42` (Ping Orbs, confirmar) → Basic → Signature | |
| liv-luminance | r3lifu01-03 | Yellow = Basic · Blue → Yellow ou Basic · Ping ×3 | |
| liv-lux | r2lifu01-03 | Blue = **FALTA** (Lightning Mark) · Red ×3 · Yellow → Blue → Basic | |
| lucia-crimson-abyss | r3luxiyaaerfa01-02 | Blue ×3 + Ping ×3 | |
| lucia-crimson-weave | r5luxiya | Dodge → barra de core (`uifightenergy/energyprogressr1luxiya`, cheia, na horizontal, em moldura retangular: `.cb-icon.wide`; o cartão Global usa por engano o Basic Attack da Bambinata) → Basic | |
| lucia-dawn | r2luxiya01-02 | Blue ou Yellow = **FALTA** (Lightning Mark) · Yellow → Red ×3 | |
| lucia-inverse-crown | r7luxiya | Ping amarelo (`huangse`) → Blue/Red → `fsi.r7luxiya32`/Yellow → Signature | |
| lucia-lotus | r1luxiya01-03 | Ping ×3 → Red · Blue ×3 → Red · Yellow ×3 → Red | |
| lucia-plume | r4luxiya01 | Ping ×3 = Signature | |
| lucia-pyroath | r6luxiya | Signature → Basic → `fsi.r6luxiya52` | |
| luna-laurel | r3luna01 | Core → Basic → Basic + `fsi.r3luna42` (Annihilation Orb) | |
| luna-oblivion | r4luna | Basic → Core → Basic | |
| nanami-pulse | r3qishi01 | Signature = Core | |
| nanami-starfarer | r4r4yongyechao | Signature → `fi.r4yongyechaob` → `fi.r4yongyechaob` → Core | |
| nanami-startrail | r5yongyechao | Ping → Yellow → `fi.r5yongyechao2` | |
| nanami-storm | r1qishi01-03 | Ping ×3 → Yellow · Red ×3 → Yellow · Blue ×3 → Yellow | |
| nirvatia-dirge | r3nietiya | Ping → Yellow → Signature | |
| no21-feral | r3twentyone | Ping → Basic → Basic → Signature | |
| no21-xxi | r2twentyone01 | Basic ou Dodge = Core ← Basic | |
| noan-arca | r2nuoan01 | Ping ×3 + Basic → Core | |
| noctis-indomitus | r2nuoketi | Basic → Signature → Basic → `fsi.r2nuoketi51b` | |
| pulao-dragontoll | r2pulao01 | Ping + Signature → Core → Basic | |
| qu-pavo | r2qu01 | Ping ou Signature = Core → Ping | |
| qu-shukra | r3qu | Ping → Basic → Signature → `fsi.r3qu52` | |
| roland-flambeau | r2luolan01 | Basic → Core → Ping vermelho (`hongse`) → Signature | |
| rosetta-arete | r4luosaita | Ping → Basic → `fsi.r4luosaita41` → `fsi.r4luosaita42` | |
| rosetta-rigor | r3luosaita01 | Basic → Core | |
| selena-capriccio | r4sailinna01 | Ping ×3 ou `fsi.r4sailinna41` + `fightbtninteractive` (joystick, `uifight`) | |
| selena-pianissimo | r5sailinna | Ping → Basic → Blue → Signature | |
| selena-tempest | r3sailinna01 | Ping ×3 + Ping | |
| sophia-silverfang | r2sufeiya01 | **FALTA** (retrato do QTE) ou Basic ou Signature ou Ping ×3 = **FALTA** ("Energy Ball", anel com setas) | |
| teddy-decryptor | r2buouxiong | Ping → Basic → Signature → `fsi.r2buouxiong52` | |
| teddy-spectre | r3buouxiong | Ping / Basic → `fsi.r3buouxiong43` → `fsi.r3buouxiong52` | |
| vera-garnet | r3weila01 | Ping + Basic = Core → Basic | |
| vera-geiravor | r4weila | Ping / Basic → Signature (texto do cartão em chinês) | |
| vera-rozen | r2weila01 | Basic → Core → Basic → Core | |
| vergil | r3vergil1-4 | Ping + Basic → `fsi.r3vergil51b` · `fsi.r3vergil51b` → Basic → Signature · `fsi.r3vergil51b` → `fsi.r3vergil21a` → Signature · `fsi.r3vergil51b` → `fsi.r3vergil61` → Signature | |
| veronica-aegis | r3weiluonika | `fsi.r3weiluonika31` → Signature → Yellow → `fsi.r3weiluonika52` | |
| wanshi-hypnos | r2wanshi01 | Ping + Basic → Basic → Core | |
| wanshi-lucid-dreamer | r3wanshi | Ping → `fsi.r3wanshi13` → `fsi.r3wanshi12` | |
| watanabe-astral | r3dubian01 | Ping ×3 + Red | |
| watanabe-epitaph | r4dubian | Ping → Signature → `fsi.r4dubian12` (Blaze Orb) → `fsi.r4dubian52` | |
| watanabe-nightblade | r2dubian01-03 | Ping ×3 ×2 · Yellow = **FALTA** (triângulo em anel) · Yellow → Blue | |
| yata-fulgor | r2bazhi | Ping → Blue → Basic → Signature | |

Tutoriais gerais (`jiaoxue02a`, `03a`, `03b`, `04a`, `04b`, `05`): Matrix na esquiva perfeita, QTE por cor, "4 orbs: tap the leftmost to ping only 1". Ficam fora das páginas de construct.
