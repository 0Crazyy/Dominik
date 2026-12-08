// Coleta de uso no War Zone pelo Huaxu, para decidir builds. Nada daqui vai para o site; o método está em docs/arquivo-builds/metodo-builds.md.
//
//   node tools/usage-meta.mjs times             times, ranks e CUBs das rotações encerradas (poucos pedidos)
//   node tools/usage-meta.mjs builds            diz quantos pedidos o equipamento custaria
//   node tools/usage-meta.mjs builds --rodar    coleta o equipamento (retoma de onde parou)
//
// Opções: --rank SS (só constructs desse rank, relatório builds-ss.md)  --rotacoes 4  --divisoes 15,16 (14 Leader, 15 Hero, 16 Legend)  --servidores na,cn  --teto 30 (jogadores por construct, servidor e zona)
// Chave do Jina (opcional, acelera): variável JINA_API_KEY ou o arquivo drafts/usage-meta/.jina-key. Nunca no git.
// Os pedidos passam pelo Jina (r.jina.ai): o Huaxu não vê o IP de quem roda. Saída em drafts/usage-meta/ (fora do git).
// --direto: vai direto à API do Huaxu, sem cota, SÓ COM A VPN LIGADA (o script confere a rota do Windows e para sem ela).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "drafts", "usage-meta"), RAW = join(OUT, "raw");
const API = "https://api.huaxu.app/servers";
// Os 9 constructs mais novos, pelo id do jogo
const FRAMES = {
  1431003: "Leia: Fortunaster", 1421003: "Adelyde: Anabasis", 1411003: "Kurumi Tokisaki", 1071005: "Karenina: Effulgence",
  1401003: "Helentine: Lacrimosa", 1021007: "Lucia: Inverse Crown", 1061004: "Kamui: Aeternion", 1391003: "Nirvatia: Dirge",
  1141004: "Rosetta: Arete"
};
const RANKS = { 1: "B", 2: "A", 3: "S", 4: "SS", 5: "SSS", 6: "SSS+" };
const DIVISIONS = { 14: "Leader", 15: "Hero", 16: "Legend" };
const KEY_FILE = join(OUT, ".jina-key");
let KEY = process.env.JINA_API_KEY || (existsSync(KEY_FILE) ? readFileSync(KEY_FILE, "utf8").trim() : "");
const DIRECT = process.argv.includes("--direto");
// Intervalo entre pedidos: o Jina sem chave aceita cerca de 20 por minuto; com chave ou direto o limite que vale é o do Huaxu (60),
// e ficamos abaixo
let PAUSE = DIRECT || KEY ? 1300 : 3500;
const WORKERS = DIRECT ? 2 : KEY ? 4 : 1;

const args = process.argv.slice(2);
const option = (name, fallback) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : fallback; };
const mode = args[0];
const ROTATIONS = Number(option("rotacoes", 4));
const SERVERS = option("servidores", "na,cn").split(",");
const DIVS = option("divisoes", "15").split(",").map(Number);
const CAP = Number(option("teto", 30));
const RANK = option("rank", "").toUpperCase();
const RANK_ID = Number(Object.keys(RANKS).find(k => RANKS[k] === RANK) || 0);
if (RANK && !RANK_ID) { console.error(`Rank desconhecido: ${RANK}. Use ${Object.values(RANKS).join(", ")}.`); process.exit(1); }
const REPORT = RANK ? `builds-${RANK.toLowerCase().replace("+", "-mais")}.md` : "builds.md";

const sleep = ms => new Promise(r => setTimeout(r, ms));
const readJson = path => JSON.parse(readFileSync(path, "utf8"));
const save = (path, data) => { mkdirSync(dirname(path), { recursive: true }); writeFileSync(path, typeof data === "string" ? data : JSON.stringify(data)); };

// A VPN, como em tools/capture-huaxu.mjs: as duas metades da internet saindo por um túnel, e nenhuma rota IPv6 fora dele
function vpnOn() {
  const run = command => execFileSync("powershell", ["-NoProfile", "-Command", command], { encoding: "utf8" }).trim();
  const tunnels = run("Get-NetAdapter | Where-Object { $_.Status -eq 'Up' -and $_.InterfaceDescription -match 'WireGuard|TAP|OpenVPN|Wintun' } | ForEach-Object Name").split(/\r?\n/).filter(Boolean);
  const routes = prefix => run(`Get-NetRoute | Where-Object DestinationPrefix -eq '${prefix}' | ForEach-Object InterfaceAlias`).split(/\r?\n/).filter(Boolean);
  const through = prefix => routes(prefix).some(alias => tunnels.includes(alias));
  return through("0.0.0.0/1") && through("128.0.0.0/1") && routes("::/0").every(alias => tunnels.includes(alias));
}
let checked = 0;
// Conferida antes do primeiro pedido e de novo a cada 15 segundos
function needVpn() {
  if (Date.now() - checked < 15000) return;
  if (!vpnOn()) {
    console.error("PAREI  a VPN não está ligada (ou há rota fora dela). Ligue e rode de novo, ou rode sem --direto.");
    process.exit(1);
  }
  checked = Date.now();
}

let last = 0;
async function get(path) {
  for (let attempt = 1; attempt <= 4; attempt++) {
    // Cada pedido reserva a sua vez antes de esperar, para os paralelos não saírem juntos
    last = Math.max(Date.now(), last + PAUSE);
    await sleep(last - Date.now());
    if (DIRECT) needVpn();
    try {
      const res = DIRECT
        ? await fetch(`${API}/${path}`, { signal: AbortSignal.timeout(90000) })
        : await fetch(`https://r.jina.ai/${API}/${path}`, { headers: { "x-respond-with": "text", ...(KEY && { authorization: `Bearer ${KEY}` }) }, signal: AbortSignal.timeout(90000) });
      // Saldo da chave acabou: segue sem ela, no ritmo do Jina gratuito
      if (!DIRECT && res.status === 402 && KEY) {
        console.log("  O saldo da chave do Jina acabou: continuo sem chave, mais devagar.");
        KEY = ""; PAUSE = 3500; attempt--;
        continue;
      }
      const body = JSON.parse(await res.text());
      if (body.status === "success") return body.data;
      // Resposta do próprio Huaxu ou do Jina dizendo que não há o que mostrar (perfil fechado): não adianta insistir
      if (res.status === 404 || res.status === 403 || body.status === "fail" || /not found|private|hidden/i.test(body.message || "")) return null;
    } catch { /* limite ou resposta que não é JSON: espera e tenta de novo */ }
    await sleep(attempt * 15000);
  }
  throw new Error(`Sem resposta para ${path}. Rode de novo para continuar de onde parou.`);
}

/* ---------- ranking ---------- */
// Nome, assinatura, retrato e guilda dos jogadores não são gravados; o id só serve para abrir o equipamento depois
const slim = data => ({
  warzone: { activity: data.warzone.activity, start: data.warzone.start, end: data.warzone.end, members: data.warzone.members,
    zones: data.warzone.area.zones.map(z => ({ id: z.id, name: z.name, weathers: (z.weathers || []).map(w => w.name) })) },
  rankings: data.rankings.map(r => ({ rank: r.rank, id: r.player.id, score: r.score,
    zones: r.zones.map(z => ({ id: z.id, env: z.environment || 0, score: z.score, team: z.characters.map(c => ({ id: c.id, name: c.characterName, frame: c.frameName, rank: c.rank, cub: c.cubIcon, cubName: c.cubName })) })) }))
});
// As rotações encerradas de um servidor e divisão, da mais nova para a mais velha (a atual fica de fora)
async function rotations(server, division) {
  const info = join(RAW, `atual-${server}-${division}.json`);
  // O número da rotação atual muda toda semana: o guardado vale por 12 horas
  let current = existsSync(info) ? readJson(info) : null;
  if (!current || Date.now() - current.at > 12 * 3600e3) {
    const data = await get(`${server}/warzone/current/${division}`);
    current = { at: Date.now(), activity: data.warzone.activity };
    save(info, current);
  }
  const list = [];
  for (let n = current.activity - 1; n >= current.activity - ROTATIONS; n--) {
    const path = join(RAW, `ranking-${server}-${division}-${n}.json`);
    if (!existsSync(path)) {
      const data = await get(`${server}/warzone/${n}/${division}`);
      if (!data) continue;
      save(path, slim(data));
      console.log(`  ${server.toUpperCase()} ${DIVISIONS[division]} rotação ${n}: ${data.rankings.length} jogadores`);
    }
    list.push(readJson(path));
  }
  return list;
}
async function collectRankings() {
  const all = [];
  for (const server of SERVERS) for (const division of DIVS) for (const r of await rotations(server, division)) all.push({ server, division, ...r });
  return all;
}
const zoneKey = (r, id, env) => `${r.warzone.end.slice(0, 10)}|${r.division}|${id}|${env}`;
// Nomes em inglês de constructs, zonas e CUBs: os do NA valem para o CN (os ids são os mesmos)
function names(all) {
  const frames = new Map(), zones = new Map(), cubs = new Map();
  for (const r of [...all].sort((a, b) => (b.server === "na") - (a.server === "na"))) {
    // Uma zona mista tem dois climas, e a run diz qual (env). CN e NA se casam pela data de término e pelo id da zona
    for (const z of r.warzone.zones) z.weathers.forEach((weather, env) => {
      const key = zoneKey(r, z.id, env);
      if (!zones.has(key)) zones.set(key, `${z.name} (${weather})`);
    });
    for (const p of r.rankings) for (const z of p.zones) for (const c of z.team) {
      if (!frames.has(c.id)) frames.set(c.id, c.frame && c.frame !== c.name ? `${c.name}: ${c.frame}` : c.name);
      if (c.cub && !cubs.has(c.cub)) cubs.set(c.cub, c.cubName);
    }
  }
  return { frames: id => FRAMES[id] || frames.get(id) || String(id), zones: key => zones.get(key) || key, cubs: key => cubs.get(key) || "—" };
}

const count = (list, key) => {
  const map = new Map();
  for (const item of list) { const k = key(item); if (!map.has(k)) map.set(k, []); map.get(k).push(item); }
  return [...map.entries()].sort((a, b) => b[1].length - a[1].length);
};
const share = (n, total) => `${Math.round(100 * n / total)}% (${n})`;
const median = values => { const v = [...values].sort((a, b) => a - b), m = v.length >> 1; return v.length % 2 ? v[m] : Math.round((v[m - 1] + v[m]) / 2); };
const points = n => `${(n / 1e6).toFixed(1)} mi`;
const table = (head, rows) => [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.map(r => `| ${r.join(" | ")} |`), ""].join("\n");

// Uma run = um dos 9 constructs em um time de uma zona
function runsOf(all) {
  const runs = [];
  for (const r of all) for (const p of r.rankings) for (const z of p.zones) for (const c of z.team) {
    if (!FRAMES[c.id]) continue;
    runs.push({ position: p.rank, server: r.server, division: r.division, rotation: r.warzone.activity, player: p.id, zone: zoneKey(r, z.id, z.env), score: z.score,
      frame: c.id, rank: c.rank, cub: c.cub, partners: z.team.filter(o => o !== c).map(o => o.id).sort() });
  }
  return runs;
}

function teamsReport(all) {
  const name = names(all), runs = runsOf(all), out = ["# War Zone: times e ranks dos 9 constructs mais novos", "",
    "Só rotações encerradas, os 100 primeiros de cada uma. Uma run é o construct em um time de uma zona. A pontuação é do time na zona. CN e NA nunca somados.", ""];
  out.push(table(["Servidor", "Divisão", "Rotação", "De", "Até", "Participantes", "Lidos"],
    all.map(r => [r.server.toUpperCase(), DIVISIONS[r.division], r.warzone.activity, r.warzone.start.slice(0, 10), r.warzone.end.slice(0, 10), r.warzone.members, r.rankings.length])));
  for (const [id, frame] of Object.entries(FRAMES)) {
    out.push(`## ${frame}`, "");
    const mine = runs.filter(x => x.frame === Number(id));
    if (!mine.length) { out.push("Nenhuma run nos dados coletados.", ""); continue; }
    for (const [group, list] of count(mine, x => `${x.server.toUpperCase()} ${DIVISIONS[x.division]}`).sort()) {
      out.push(`### ${group}: ${list.length} runs, ${new Set(list.map(x => x.player)).size} jogadores`, "");
      out.push(`**Rank:** ${count(list, x => x.rank).map(([k, l]) => `${RANKS[k] || k} ${share(l.length, list.length)}`).join(" · ")}`, "");
      out.push(`**CUB:** ${count(list, x => x.cub).slice(0, 3).map(([k, l]) => `${name.cubs(k)} ${share(l.length, list.length)}`).join(" · ")}`, "");
      out.push(table(["Zona", "Parceiros", "Runs", "Mediana da zona"], count(list, x => `${name.zones(x.zone)}|${x.partners.join()}`).slice(0, 8).map(([, l]) =>
        [name.zones(l[0].zone), l[0].partners.map(name.frames).join(" + "), share(l.length, list.length), points(median(l.map(x => x.score)))])));
    }
  }
  return out.join("\n");
}

/* ---------- equipamento ---------- */
// A rotação em andamento não entra na base: só diz quem já trocou o equipamento para outra zona
async function currentRuns() {
  const list = [];
  for (const server of SERVERS) for (const division of DIVS) {
    const path = join(RAW, `andamento-${server}-${division}.json`);
    let saved = existsSync(path) ? readJson(path) : null;
    if (!saved || Date.now() - saved.at > 6 * 3600e3) {
      saved = { at: Date.now(), data: slim(await get(`${server}/warzone/current/${division}`)) };
      save(path, saved);
    }
    list.push({ server, division, ...saved.data });
  }
  return list;
}
// Até `size` itens espalhados pela lista inteira, não só os primeiros
const spread = (list, size) => list.length <= size ? list : Array.from({ length: size }, (_, i) => list[Math.floor(i * list.length / size)]);
// Um pedido por jogador e construct. O equipamento vale para a run mais recente dele nas rotações encerradas (cada semana traz
// elementos diferentes), até o teto de jogadores por construct, servidor e zona
function targets(all, current) {
  const name = names([...all, ...current]);
  const newest = new Map();
  for (const x of runsOf(all).sort((a, b) => b.rotation - a.rotation)) {
    const k = `${x.server}-${x.player}-${x.frame}`;
    if (!newest.has(k)) newest.set(k, x);
  }
  const moved = new Set();
  for (const x of runsOf(current)) {
    const k = `${x.server}-${x.player}-${x.frame}`, past = newest.get(k);
    // O que já foi guardado perto da run continua valendo, mesmo que o jogador tenha trocado depois
    if (past && !existsSync(gearPath(past)) && name.zones(past.zone) !== name.zones(x.zone)) moved.add(k);
  }
  const kept = [...newest].filter(([k, x]) => !moved.has(k) && (!RANK_ID || x.rank === RANK_ID)).map(([, x]) => x);
  const list = count(kept, x => `${x.server}|${x.division}|${x.frame}|${name.zones(x.zone)}`).flatMap(([, l]) => spread(l.sort((a, b) => a.position - b.position), CAP));
  return { list, moved: moved.size };
}
const gearPath = x => join(RAW, "equip", `${x.server}-${x.rotation}-${x.player}-${x.frame}.json`);
// Só o que a build precisa; textos ficam pelo ícone, que é igual nos dois servidores
const slimGear = d => d && ({
  rank: d.character.quality, stars: d.character.stars,
  memories: d.memories.filter(Boolean).map(m => ({ suit: m.suit, name: m.name, res: (m.resonances || []).filter(Boolean).map(r => ({ slot: r.slot, key: r.icon, name: r.name, text: r.description })) })),
  weapon: d.weapon && { id: d.weapon.id, name: d.weapon.name, res: (d.weapon.resonances || []).filter(Boolean).map(r => ({ key: r.icon, name: r.name })),
    harmony: d.weapon.harmonization && { suit: d.weapon.harmonization.suit, name: d.weapon.harmonization.name } },
  cub: d.cub && { id: d.cub.id, name: d.cub.name, icon: d.cub.icon },
  updatedAt: d.updatedAt
});

function siteBuilds() {
  const source = readFileSync(join(ROOT, "docs", "arquivo-builds", "builds-data.js"), "utf8");
  return new Function(`${source}; return BUILDS;`)();
}
// O rank SS vira dois grupos: "SS" (SS0 a SS2) e "SS3" (SS3 a SS9; o SS3 muda a rotação de vários kits)
const rankOf = x => x.rank === 4 ? (x.gear.stars >= 3 ? "SS3" : "SS") : RANKS[x.rank] || x.rank;
function gearReport(all, list, moved) {
  const name = names(all), rows = [];
  for (const run of list) {
    if (!existsSync(gearPath(run))) continue;
    const gear = readJson(gearPath(run));
    if (gear) rows.push({ ...run, gear, same: gear.rank === run.rank });
  }
  const suits = new Map(), res = new Map(), slotText = new Map(), weapons = new Map();
  for (const x of [...rows].sort((a, b) => (b.server === "na") - (a.server === "na"))) {
    const learn = (map, key, value) => { if (key && value && !map.has(key)) map.set(key, value); };
    for (const m of x.gear.memories) { learn(suits, m.suit, m.name); for (const r of m.res) learn(slotText, r.key, r.slot === 1 ? r.name : r.text); }
    learn(suits, x.gear.weapon?.harmony?.suit, x.gear.weapon?.harmony?.name);
    learn(weapons, x.gear.weapon?.id, x.gear.weapon?.name);
    for (const r of x.gear.weapon?.res || []) learn(res, r.key, r.name);
  }
  // A Weapon Harmony soma 2 peças ao conjunto dela: é o efeito final que se compara, não onde cada peça está
  const buildOf = g => {
    const pieces = new Map();
    for (const m of g.memories) pieces.set(m.suit, (pieces.get(m.suit) || 0) + 1);
    const harmony = g.weapon?.harmony?.suit;
    if (harmony) pieces.set(harmony, (pieces.get(harmony) || 0) + 2);
    return [...pieces].map(([suit, n]) => [suits.get(suit), n]).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([suit, n]) => `${suit} ${n}`).join(" + ") || "sem memórias";
  };
  // Nos slots a conta é por memória, não por jogador
  const slotLine = (list, slot) => {
    const found = list.flatMap(x => x.gear.memories.flatMap(m => m.res.filter(r => r.slot === slot)));
    return count(found, r => slotText.get(r.key)).slice(0, 3).map(([k, l]) => `${k} ${Math.round(100 * l.length / found.length)}%`).join(" · ") || "—";
  };
  const site = siteBuilds();
  const out = [`# War Zone: equipamento dos 9 constructs mais novos${RANK ? ` (só rank ${RANK})` : ""}`, "",
    "Equipamento **guardado quando foi coletado**, atribuído à run mais recente de cada jogador com o construct nas rotações encerradas: é aproximação do que foi usado. Entram só os que continuam no mesmo rank da run. Amostra pequena não decide nada.", "",
    `Fora por já terem usado o construct em outra zona na rotação em andamento: ${moved}.`, "",
    `Pedidos feitos: ${list.filter(x => existsSync(gearPath(x))).length} de ${list.length}. Com perfil visível: ${rows.length}. Fora por mudança de rank: ${rows.filter(x => !x.same).length}.`, ""];
  for (const [id, frame] of Object.entries(FRAMES)) {
    out.push(`## ${frame}`, "");
    out.push(`**Builds arquivadas do site:** ${(site[frame]?.builds || []).map(b => `${b.n}${b.fx ? ` [${b.fx}]` : ""}: ${b.sets.map(([n, p]) => `${[].concat(n)[0]} ${p}`).join(" + ")}`).join("; ") || "sem builds"}`, "");
    const mine = rows.filter(x => x.frame === Number(id) && x.same);
    if (!mine.length) { out.push("Sem dados.", ""); continue; }
    for (const [group, list2] of count(mine, x => `${name.zones(x.zone)} · ${x.server.toUpperCase()} ${DIVISIONS[x.division]} · ${rankOf(x)}`).sort()) {
      out.push(`### ${group}: ${list2.length} jogadores`, "");
      out.push(table(["Conjuntos (com a Harmony)", "Usam", "Parceiros mais comuns", "Mediana"], count(list2, x => buildOf(x.gear)).slice(0, 6).map(([build, l]) => {
        const partners = count(l, x => x.partners.join())[0][1][0].partners.map(name.frames).join(" + ");
        return [build, share(l.length, list2.length), partners, points(median(l.map(x => x.score)))];
      })));
      const top = (label, key) => out.push(`**${label}:** ${count(list2, key).slice(0, 3).map(([k, l]) => `${k} ${share(l.length, list2.length)}`).join(" · ")}`, "");
      out.push(`**Slot de cima (% das memórias):** ${slotLine(list2, 1)}`, "");
      out.push(`**Slot de baixo (% das memórias):** ${slotLine(list2, 2)}`, "");
      top("Ressonâncias de arma", x => (x.gear.weapon?.res || []).map(r => res.get(r.key)).sort().join(", ") || "—");
      top("Arma", x => weapons.get(x.gear.weapon?.id) || "—");
    }
  }
  return out.join("\n");
}

/* ---------- comandos ---------- */
if (mode !== "times" && mode !== "builds") {
  console.log("Uso: node tools/usage-meta.mjs times | builds [--rodar]  (opções no topo do arquivo)");
  process.exit(1);
}
mkdirSync(RAW, { recursive: true });
const all = await collectRankings();
if (mode === "times") {
  save(join(OUT, "times.md"), teamsReport(all));
  console.log(`Relatório: drafts/usage-meta/times.md (${all.length} rankings, ${runsOf(all).length} runs)`);
} else {
  const current = await currentRuns();
  const { list, moved } = targets(all, current), missing = list.filter(x => !existsSync(gearPath(x)));
  console.log(`${list.length} equipamentos na amostra; faltam ${missing.length} (cerca de ${Math.ceil(missing.length * PAUSE / 60000)} minutos${DIRECT ? ", direto pela VPN" : KEY ? ", com a chave do Jina" : ""}).`);
  if (args.includes("--rodar")) {
    let done = 0, next = 0;
    await Promise.all(Array.from({ length: WORKERS }, async () => {
      while (next < missing.length) {
        const x = missing[next++];
        save(gearPath(x), slimGear(await get(`${x.server}/players/${x.player}/characters/${x.frame}`)));
        if (++done % 50 === 0) console.log(`  ${done}/${missing.length}`);
      }
    }));
  }
  if (list.some(x => existsSync(gearPath(x)))) {
    save(join(OUT, REPORT), gearReport([...all, ...current], list, moved));
    console.log(`Relatório: drafts/usage-meta/${REPORT}`);
  } else console.log("Nada coletado ainda. Para coletar: node tools/usage-meta.mjs builds --rodar");
}
