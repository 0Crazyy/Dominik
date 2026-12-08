#!/usr/bin/env node
// Captura os renders dos constructs no visualizador 3D do Huaxu (huaxu.app/eu/wiki/constructs/<nome>/model): a versão
// final padrão, modo Menu, animação StandAct parada no tempo 0, com fundo transparente, pelo botão Screenshot do próprio site.
//
// Exceções em PARTS: peças do modelo desligadas no painel de peças (a Nanami: Starfarer sai sem o mecha). E em SERIES: o
// corpo dela segue um relógio próprio, que o controle de tempo não para, então saem várias capturas com a animação tocando
// (<frame>--s01.png em diante) e a quieta é escolhida olhando: de frente, braços para baixo, renomeada para <frame>.png.
//
// SÓ COM A VPN LIGADA: é a única exceção à regra de não acessar sites de fora pelo IP do usuário, combinada para esta
// captura. O script confere a rota do Windows antes de cada modelo e para sem VPN. Ele não disfarça que é automação,
// usa uma janela visível do Edge, vai um modelo por vez com pausas e para se o site recusar.
//
// Uso:  node tools/capture-huaxu.mjs [quantos]        os próximos que faltam, dos mais novos para os mais antigos (padrão 5)
//       node tools/capture-huaxu.mjs lotus dawn        só esses (o nome no endereço do Huaxu)
//       node tools/capture-huaxu.mjs --faltam          só lista o que falta
//       node tools/capture-huaxu.mjs starfarer --animacoes        só lista as animações do modo Menu
//       node tools/capture-huaxu.mjs starfarer --animacao=Nome    captura nessa animação (grava <frame>--Nome.png, para comparar)
//       node tools/capture-huaxu.mjs starfarer --tempo=18.5       para a animação nesse segundo (grava <frame>--18.5.png)
//       node tools/capture-huaxu.mjs geiravor --versao="Generic"  outra versão do modelo, pelo nome do botão (grava <frame>--Generic.png)
//       node tools/capture-huaxu.mjs --formas                     as transformações e modelos alternativos (FORMS)
//       node tools/capture-huaxu.mjs --formas dante vergil        só essas
//       node tools/capture-huaxu.mjs --formas startrail --preparar   deixa tudo pronto e para antes da foto: a janela fica
//                                          aberta para ajustar e clicar em Screenshot (grava <frame>--manual1.png em diante)
// Saída em drafts/huaxu-renders/<pasta do frame>.png (fora do git); as formas vão para drafts/huaxu-formas/. Pula o que
// já está lá.
// Depois: python tools/import-art.py huaxu drafts/huaxu-renders,
// node tools/make-art.mjs e node tools/optimize-images.mjs.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, renameSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const FORMAS = process.argv.includes("--formas");
const OUT = join(ROOT, FORMAS ? "drafts/huaxu-formas" : "drafts/huaxu-renders");
// Pasta do frame -> nome no endereço do Huaxu (campo "slug" de api.huaxu.app/servers/na/characters), do mais novo ao mais
// antigo. Frame novo: acrescente no começo
const SLUGS = {
  "leia-fortunaster": "fortunaster", "adelyde-anabasis": "anabasis", "kurumi-tokisaki": "kurumi-tokisaki", "karenina-effulgence": "effulgence",
  "helentine-lacrimosa": "lacrimosa", "lucia-inverse-crown": "inverse-crown", "kamui-aeternion": "aeternion", "nirvatia-dirge": "dirge",
  "rosetta-arete": "arete", "teddy-spectre": "spectre", "liv-limpidity": "limpidity", "veronica-aegis": "aegis",
  "discord-secator": "secator", "bianca-crepuscule": "crepuscule", "dante": "dante", "vergil": "vergil",
  "vera-geiravor": "geiravor", "jetavie-daybreak": "daybreak", "selena-pianissimo": "pianissimo", "lilith-daemonissa": "daemonissa",
  "ishmael-parhelion": "parhelion", "nanami-startrail": "startrail", "yata-fulgor": "fulgor", "lucia-pyroath": "pyroath",
  "wanshi-lucid-dreamer": "lucid-dreamer", "hanying-solacetune": "solacetune", "bridget-ardeo": "ardeo", "luna-oblivion": "oblivion",
  "teddy-decryptor": "decryptor", "qu-shukra": "shukra", "watanabe-epitaph": "epitaph", "blackrock-shooter": "blackrock-shooter",
  "lamia-lost-lullaby": "lost-lullaby", "alisa-echo": "echo", "noctis-indomitus": "indomitus", "no21-feral": "feral",
  "hanying-zitherwoe": "zitherwoe", "lucia-crimson-weave": "crimson-weave", "ayla-kaleido": "kaleido", "lee-hyperreal": "hyperreal",
  "bambinata-vitrum": "vitrum", "bianca-stigmata": "stigmata", "noan-arca": "arca", "karenina-scire": "scire",
  "haicma-starveil": "starveil", "nanami-starfarer": "starfarer", "pulao-dragontoll": "dragontoll", "selena-capriccio": "capriccio",
  "liv-empyrea": "empyrea", "roland-flambeau": "flambeau", "vera-garnet": "garnet", "no21-xxi": "xxi",
  "chrome-glory": "glory", "selena-tempest": "tempest", "wanshi-hypnos": "hypnos", "a2": "a2",
  "9s": "9s", "2b": "2b", "luna-laurel": "laurel", "changyu-qilin": "qilin",
  "qu-pavo": "pavo", "rosetta-rigor": "rigor", "camu-crocotta": "crocotta", "vera-rozen": "rozen",
  "lucia-plume": "plume", "chrome-arclight": "arclight", "sophia-silverfang": "silverfang", "bianca-veritas": "veritas",
  "watanabe-astral": "astral", "lucia-crimson-abyss": "crimson-abyss", "nanami-pulse": "pulse", "karenina-ember": "ember",
  "kamui-tenebrion": "tenebrion", "liv-luminance": "luminance", "lee-entropy": "entropy", "ayla-brilliance": "brilliance",
  "lucia-dawn": "dawn", "liv-lux": "lux", "watanabe-nightblade": "nightblade", "karenina-blast": "blast",
  "bianca-zero": "zero", "nanami-storm": "storm", "kamui-bastion": "bastion", "lee-palefire": "palefire",
  "liv-eclipse": "eclipse", "lucia-lotus": "lotus"
};

// Peças a desligar por frame (as outras ficam como o visualizador abre)
const PARTS = { "nanami-starfarer": ["body", "hand", "leg"] };
// Quanto descer a imagem (arrastando a câmera com o botão direito) quando a câmera inicial corta o personagem
const PAN = { "nanami-starfarer": 400 };
// Quantas capturas seguidas, com a animação tocando, uma a cada 2 s (o ciclo dela dura uns 26 s)
const SERIES = { "nanami-starfarer": 14 };
// Transformações e modelos alternativos (--formas), indicados pelo usuário. Todos usam a versão "Generic - Modified" quando
// o frame tem uma (Dante e Vergil só têm a própria). Sem "mode", é o Menu com a StandAct no tempo 0, como nos renders.
// on/off: caixas do painel Parts, pelo nome exato. "page" e "version": quando o modelo está em outro lugar (a forma da
// Alisa: Echo é a Echo II, na página de inimigos). "version: null": a versão padrão da página, não a Modified
const FORMS = {
  "discord-secator": { on: ["Mask"] },
  "dante": { off: ["Human"], on: ["SDT"] },
  "vergil": { off: ["Human"], on: ["SDT"] },
  "lamia-lost-lullaby": { mode: "Fight", animation: "Stand1" },
  "ishmael-parhelion": { off: ["BianshenOff"], on: ["BianshenOn"] },
  "hanying-solacetune": { off: ["FazanCase1", "FazanCase2", "Hair02"], on: ["Hair03"] },
  "rosetta-arete": { animation: "UiStand1", time: "20", on: ["Tail"] },
  "nanami-starfarer": { off: ["Rider"] },
  "selena-pianissimo": { off: ["Hair1"], on: ["Hair2"] },
  "alisa-echo": { page: "https://huaxu.app/na/wiki/enemies/echo", version: "Echo II", mode: "Fight", animation: "Stand2" },
  "nanami-startrail": { off: ["Moon", "Body02"], on: ["All of 010011", "All of 010021"] }
};
const timeArg = process.argv.find(a => a.startsWith("--tempo="))?.slice(8);
const animationArg = process.argv.find(a => a.startsWith("--animacao="))?.slice(11);
const versionArg = process.argv.find(a => a.startsWith("--versao="))?.slice(9);
const LIST = process.argv.includes("--animacoes");
const PREPARE = process.argv.includes("--preparar");
// --animacao, --tempo e --versao marcam o nome do arquivo, para comparar; os de FORMS não
const file = frame => join(OUT, `${frame}${animationArg ? `--${animationArg}` : ""}${timeArg ? `--${timeArg}` : ""}${versionArg ? `--${versionArg.replace(/[<>:"/|?*]/g, "_")}` : ""}.png`);
const missing = Object.keys(FORMAS ? FORMS : SLUGS).filter(frame => !existsSync(file(frame)));

const args = process.argv.slice(2);
if (args.includes("--faltam")) {
  console.log(missing.join("\n"));
  console.log(`${missing.length} frames sem captura.`);
  process.exit(0);
}
const named = args.filter(a => !/^\d+$/.test(a) && !a.startsWith("--"));
const unknown = named.filter(slug => !Object.values(SLUGS).includes(slug));
if (unknown.length) {
  console.error(`ERRO  não conheço: ${unknown.join(", ")}`);
  process.exit(1);
}
const queue = named.length ? named.map(slug => Object.keys(SLUGS).find(f => SLUGS[f] === slug))
  : missing.slice(0, Number(args.find(a => /^\d+$/.test(a)) || (FORMAS ? missing.length : 5)));
if (FORMAS && queue.some(frame => !FORMS[frame])) {
  console.error(`ERRO  sem forma em FORMS: ${queue.filter(frame => !FORMS[frame]).join(", ")}`);
  process.exit(1);
}

// A VPN: as duas metades da internet (0.0.0.0/1 e 128.0.0.0/1) saindo por um túnel, e nenhuma rota IPv6 fora dele
function vpnOn() {
  const run = command => execFileSync("powershell", ["-NoProfile", "-Command", command], { encoding: "utf8" }).trim();
  const tunnels = run("Get-NetAdapter | Where-Object { $_.Status -eq 'Up' -and $_.InterfaceDescription -match 'WireGuard|TAP|OpenVPN|Wintun' } | ForEach-Object Name").split(/\r?\n/).filter(Boolean);
  const routes = prefix => run(`Get-NetRoute | Where-Object DestinationPrefix -eq '${prefix}' | ForEach-Object InterfaceAlias`).split(/\r?\n/).filter(Boolean);
  const through = prefix => routes(prefix).some(alias => tunnels.includes(alias));
  return through("0.0.0.0/1") && through("128.0.0.0/1") && routes("::/0").every(alias => tunnels.includes(alias));
}

const pause = ms => new Promise(done => setTimeout(done, ms));
class Refused extends Error {}

async function capture(page, frame) {
  const form = FORMAS ? FORMS[frame] : null;
  const wanted = animationArg || form?.animation;
  const at = timeArg || form?.time;
  const off = form ? form.off || [] : PARTS[frame] || [];
  const on = form?.on || [];
  const pan = form ? 0 : PAN[frame];
  const series = form ? 0 : SERIES[frame];
  // Pedidos em andamento: o modelo só está pronto quando a página fica um tempo sem baixar nada
  let pending = 0, last = Date.now(), refused = 0;
  const start = () => { pending++; last = Date.now(); };
  const end = () => { pending = Math.max(0, pending - 1); last = Date.now(); };
  const answer = r => { if ([403, 429, 503].includes(r.status()) && /huaxu\.app/.test(r.url())) refused = r.status(); };
  page.on("request", start).on("requestfinished", end).on("requestfailed", end).on("response", answer);
  const settled = async (quiet = 4000, limit = 90000) => {
    const stop = Date.now() + limit;
    while (Date.now() < stop && (pending > 0 || Date.now() - last < quiet)) await pause(500);
    if (refused) throw new Refused(`o site respondeu ${refused}`);
    if (Date.now() >= stop) throw new Error("o carregamento não terminou");
  };
  try {
    const res = await page.goto(form?.page || `https://huaxu.app/eu/wiki/constructs/${SLUGS[frame]}/model`, { waitUntil: "load", timeout: 90000 });
    if (res.status() >= 400) throw new Refused(`o site respondeu ${res.status()}`);
    if (/just a moment|attention required|access denied/i.test(await page.title())) throw new Refused("o site pediu verificação");
    await settled(2000);
    await page.getByRole("button", { name: "Load 3D model" }).click({ timeout: 20000 });
    const slider = page.getByRole("slider", { name: "Animation time" });
    await slider.waitFor({ timeout: 90000 });
    await settled();
    const hint = page.getByRole("button", { name: "Dismiss controls hint" });
    if (await hint.count()) await hint.click();
    // A versão é um botão na página do construct e uma opção de marcar na do inimigo
    // "version: null" fica na versão que a página abre (a final)
    const version = versionArg ? page.getByRole("button", { name: versionArg, exact: true }) : form && form.version !== null && (form.version ? page.locator("label").getByText(form.version, { exact: true }) : page.getByRole("button", { name: "Generic - Modified", exact: true }));
    const picked = Boolean(version) && await version.count() > 0;
    if ((versionArg || form?.version) && !picked) throw new Error(`não achei a versão ${versionArg || form.version}`);
    if (picked) {
      await version.click();
      await pause(3000);
      await settled();
    }
    const model = picked ? versionArg || form.version || "Generic - Modified" : (await page.locator("body").innerText()).match(/^(.*?)\s*\n?\s*DEFAULT\b/m)?.[1].trim() || "?";

    const menu = page.getByText("Menu", { exact: true }).first();
    const hasMenu = form?.mode !== "Fight" && await menu.count() > 0;
    if (hasMenu) {
      await menu.click();
      await pause(1500);
      await settled();
    }
    // Cenário limpo e a melhor qualidade que o visualizador oferece
    const panel = async name => {
      await page.getByRole("button", { name, exact: true }).click();
      await pause(500);
    };
    await panel("Scene");
    const toggle = label => page.locator("label", { hasText: label }).locator("input[type=checkbox]");
    const labels = ["Game backdrop", "Ground shadow", "Grid"];
    for (const label of labels) {
      if (await toggle(label).isChecked()) await page.getByText(label, { exact: true }).click();
    }
    // Um clique perdido deixaria a grade ou o cenário na imagem
    await pause(1500);
    for (const label of labels) {
      if (await toggle(label).isChecked()) throw new Error(`não consegui desligar "${label}"`);
    }
    await panel("Scene");
    await panel("Graphics");
    for (const value of ["high", "msaa4", "1"]) {
      for (const select of await page.locator("select:visible:not([aria-label=Animation])").all()) {
        if (await select.locator(`option[value="${value}"]`).count()) {
          await select.selectOption(value);
          break;
        }
      }
    }
    await panel("Graphics");
    await page.getByRole("button", { name: "Expand" }).click();
    await pause(1500);
    await settled();

    // A pose: a primeira animação StandAct do Menu. Sem ela, fica a que o visualizador abriu, e o aviso diz qual
    const animations = page.getByRole("combobox", { name: "Animation" });
    const names = await animations.evaluate(s => [...s.options].map(o => o.text.trim()));
    if (LIST) {
      console.log(`${frame}: ${names.join(", ")}`);
      return;
    }
    if (wanted && !LIST && !names.includes(wanted)) throw new Error(`não tem a animação ${wanted}`);
    const act = await animations.evaluate((s, name) => [...s.options].find(o => name ? o.text.trim() === name : /^StandAct/i.test(o.text.trim()))?.value, wanted);
    if (act !== undefined) {
      await animations.selectOption(act);
      await pause(1500);
      await settled();
    }

    // Depois de qualquer escolha que recarrega o modelo, a animação volta a tocar. Parada quer dizer que o tempo não anda
    const time = () => slider.inputValue().then(Number);
    const moving = async () => {
      const a = await time();
      await pause(700);
      return a !== await time();
    };
    const freeze = async () => {
      if (series) return;
      if (await moving()) await page.getByRole("button", { name: "Pause", exact: true }).click();
      await slider.fill(at || "0");
      await pause(2500);
      if (await moving() || Math.abs(await time() - Number(at || 0)) > .05) throw new Error("a animação não ficou parada no tempo certo");
    };
    const setParts = async () => {
      if (!off.length && !on.length) return;
      const opener = page.getByRole("button", { name: /^(model )?parts$|meshes/i }).first();
      if (!await opener.count()) {
        const names = await page.getByRole("button").evaluateAll(list => list.map(b => b.getAttribute("aria-label") || b.title || b.textContent.trim()));
        throw new Error(`não achei o painel de peças; botões: ${names.join(" | ")}`);
      }
      await opener.click();
      await pause(800);
      for (const [part, wantedState] of [...off.map(p => [p, false]), ...on.map(p => [p, true])]) {
        const label = page.locator("label", { hasText: new RegExp(`^\\s*${part}\\s*$`) }).first();
        const box = label.locator("input[type=checkbox]");
        // As malhas soltas ficam em grupos fechados de "All meshes" (010011, 010021...): abre os grupos para clicar nelas
        if (!await label.isVisible()) {
          for (let left = await page.locator("button[aria-expanded=false][aria-controls*=group]").count(); left; left--) {
            // Cada clique tira o botão da lista, então vale o primeiro que ainda estiver fechado
            await page.locator("button[aria-expanded=false][aria-controls*=group]").first().click();
            await pause(400);
          }
        }
        if (await box.isChecked() !== wantedState) await label.click();
        await pause(1500);
        await settled(2000);
        if (await box.isChecked() !== wantedState) throw new Error(`não consegui ${wantedState ? "ligar" : "desligar"} a peça ${part}`);
      }
      await opener.click();
      await pause(500);
    };
    await setParts();
    await freeze();
    await page.getByRole("button", { name: "Reset view" }).click();
    await pause(2500);
    await freeze();
    if (pan) {
      await page.mouse.move(1050, 1100);
      await page.mouse.down({ button: "right" });
      await page.mouse.move(1050, 1100 + pan, { steps: 20 });
      await page.mouse.up({ button: "right" });
      await pause(1500);
      await freeze();
    }
    // De novo logo antes da foto: só clica no que tiver voltado atrás
    if (off.length || on.length) {
      await setParts();
      await freeze();
    }
    const animation = await animations.evaluate(s => s.options[s.selectedIndex].text.trim());
    if (PREPARE) {
      // Cada clique em Screenshot do usuário vira um arquivo; termina quando a janela é fechada
      let shots = 0;
      page.on("download", async download => {
        let n = ++shots, target;
        while (existsSync(target = join(OUT, `${frame}--manual${n}.png`))) n++;
        await download.saveAs(target);
        console.log(`ok     gravado ${target}`);
      });
      // Só agora a página (1400x1800, densidade 2) é exibida pela metade, para caber na tela: antes, os cliques do
      // script erram o alvo. A imagem sai com 2800x3600, menor que as automáticas
      const cdp = await page.context().newCDPSession(page);
      await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1400, height: 1800, deviceScaleFactor: 2, mobile: false, scale: .5 });
      const { windowId } = await cdp.send("Browser.getWindowForTarget");
      await cdp.send("Browser.setWindowBounds", { windowId, bounds: { left: 0, top: 0, width: 716, height: 1030 } });
      console.log(`PRONTO ${frame}: "${model}", ${animation}. Ajuste, clique em Screenshot e feche a janela quando terminar.`);
      await page.waitForEvent("close", { timeout: 0 });
      return;
    }
    if (series) {
      const play = page.getByRole("button", { name: "Play", exact: true });
      if (await play.count()) await play.click();
      for (let i = 1; i <= series; i++) {
        const next = page.waitForEvent("download", { timeout: 60000 });
        await page.getByRole("button", { name: "Screenshot" }).click();
        await (await next).saveAs(join(OUT, `${frame}--s${String(i).padStart(2, "0")}.png`));
        await pause(2000);
      }
      console.log(`AVISO  ${frame}: ${series} capturas em série; escolha a quieta e renomeie para ${frame}.png`);
      return;
    }
    const download = page.waitForEvent("download", { timeout: 60000 });
    await page.getByRole("button", { name: "Screenshot" }).click();
    const part = `${file(frame)}.part`;
    await (await download).saveAs(part);
    if (Math.abs(await time() - Number(at || 0)) > .05) throw new Error("a animação andou durante a captura");
    if (statSync(part).size < (off.length ? 40000 : 100000)) throw new Error("a imagem saiu quase vazia");
    renameSync(part, file(frame));
    console.log(`${act === undefined ? "AVISO " : "ok    "} ${frame}: "${model}", ${hasMenu ? "Menu" : form?.mode || "sem modo Menu, ficou o Fight"}, ${animation}${act === undefined ? " (não tem StandAct)" : ""}`);
  } finally {
    page.off("request", start).off("requestfinished", end).off("requestfailed", end).off("response", answer);
  }
}

if (PREPARE && queue.length !== 1) {
  console.error("ERRO  com --preparar, diga um frame só");
  process.exit(1);
}
if (!queue.length) {
  console.log("Nada para capturar.");
  process.exit(0);
}
if (!vpnOn()) {
  console.error("PAREI  a VPN não está ligada (ou há rota fora dela). Ligue e rode de novo.");
  process.exit(1);
}
mkdirSync(OUT, { recursive: true });
console.log(`${queue.length} para capturar: ${queue.join(", ")}`);
const browser = await chromium.launch({ channel: "msedge", headless: false });
// Uma tela virtual de 4200x5400 pixels (o visualizador limita a densidade em 2), para guardar detalhe; não depende do monitor
const context = await browser.newContext({ viewport: PREPARE ? { width: 1400, height: 1800 } : { width: 2100, height: 2700 }, deviceScaleFactor: 2, acceptDownloads: true });
let done = 0, failures = 0;
for (const [i, frame] of queue.entries()) {
  if (!vpnOn()) {
    console.error("PAREI  a VPN caiu.");
    break;
  }
  const page = await context.newPage();
  try {
    await capture(page, frame);
    done++;
    failures = 0;
  } catch (err) {
    console.error(`ERRO   ${frame}: ${err.message.split("\n")[0]}`);
    if (err instanceof Refused || ++failures >= 2) {
      console.error("PAREI  o site recusou ou houve dois erros seguidos.");
      break;
    }
  } finally {
    await page.close();
  }
  if (i < queue.length - 1) await pause(20000);
}
await browser.close();
console.log(`${done} de ${queue.length} capturados em drafts/${FORMAS ? "huaxu-formas" : "huaxu-renders"}/.`);
process.exit(done === queue.length ? 0 : 1);
