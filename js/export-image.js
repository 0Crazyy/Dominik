// Exports of the Team Builder cards and of the BC Planner as PNG, drawn on a canvas. Loads only when a button asks (loadExportImage in app.js).
// Two sections, kept in order: first the builds, then the planner, which reuses the drawing helpers of the first.

/* ---------- export a build as an image ---------- */
// Drawn on a canvas from the same art as the card, so it needs no library and passes the CSP in _headers.
// The long description stays out: the image is the build itself, to post in a chat
// Weapon Harmony bar (height / width of the file) and the arrows of the weapon resonance, as drawn in the image
const BAR_RATIO = 230 / 2048;
const RESONANCE_ARROW_RATIO = 26 / 33, RESONANCE_ARROW_STEP = .49;
const EXPORT_W = 460, EXPORT_H = 552, EXPORT_PAD = 36, EXPORT_HEAD = 76, EXPORT_FOOT = 34, EXPORT_SCALE = 1.5;
// Fill and edge of each bar, from its ends to its center
const BAR_COLORS = { blue: ["#08367a", "#19c4ff", "#1368ff", "#45e6ff"], red: ["#7d0e0e", "#ff5a5a", "#ff2020", "#ffb0a8"], gold: ["#7a4a08", "#ffc400", "#ff9d00", "#fff06a"] };
const TAG_COLORS = { captain: ["#0d7433", "#24dc64", "#dcffe7"], starter: ["#3a3a3f", "#b4b4b9", "#fff"] };
const exportFont = (size, weight = 700) => `${weight} ${size}px Quantico, sans-serif`;
const loadImage = src => new Promise(done => {
  const img = new Image();
  img.onload = () => done(img);
  img.onerror = () => {
    if (img.src.endsWith(encodeURI(src))) return done(null);
    img.src = src;
  };
  img.src = web(src);
});
const cardArt = c => [c.symbol, c.portrait, rankArt(c), c.weapon, c.resonance, c.core, c.construct, c.wh && memFile(c.wh, "WH", "png"),
  ...(c.memories || []), ...(c.matrix || []), ...cardSkills(c)].filter(src => src?.startsWith("assets/"));
function drawArt(g, img, x, y, w, h, { fit = "cover", zoom = 1, ox = 50, oy = 50 } = {}) {
  if (!img) return;
  const r = (fit === "cover" ? Math.max : Math.min)(w / img.width, h / img.height), dw = img.width * r, dh = img.height * r;
  const px = x + w * ox / 100, py = y + h * oy / 100;
  g.save();
  g.beginPath();
  g.rect(x, y, w, h);
  g.clip();
  g.translate(px, py);
  g.scale(zoom, zoom);
  g.translate(-px, -py);
  g.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  g.restore();
}
function drawSlot(g, x, y, w, h) {
  g.fillStyle = "#0000004b";
  g.fillRect(x, y, w, h);
  g.strokeStyle = "#ffffff30";
  g.strokeRect(x + .5, y + .5, w - 1, h - 1);
}
function drawText(g, text, x, y, font, color = "#ececee", align = "center") {
  g.font = font;
  g.fillStyle = color;
  g.textAlign = align;
  g.fillText(text, x, y);
}
// A shape with an inner edge: the stroke is twice as wide and the clip keeps only its inner half
function drawFramed(g, points, fill, edge) {
  g.beginPath();
  points.forEach(([px, py], i) => i ? g.lineTo(px, py) : g.moveTo(px, py));
  g.closePath();
  g.fillStyle = fill;
  g.fill();
  g.save();
  g.clip();
  g.strokeStyle = edge;
  g.lineWidth = 4;
  g.stroke();
  g.restore();
}
function drawCard(g, c, art, cardColor, x, y, flare) {
  const w = EXPORT_W, h = EXPORT_H, inner = w - 32, left = x + 16;
  g.fillStyle = cardColor;
  g.fillRect(x, y, w, h);
  if (!flare || c.bar !== "red") {
    g.strokeStyle = "#ffffff14";
    g.strokeRect(x + .5, y + .5, w - 1, h - 1);
  }
  const [dark, bright, edgeDark, edgeBright] = BAR_COLORS[c.bar];
  const gradient = (ends, center) => {
    const bar = g.createLinearGradient(x, 0, x + w, 0);
    bar.addColorStop(0, ends); bar.addColorStop(.5, center); bar.addColorStop(1, ends);
    return bar;
  };
  // Like the page, only the outer ends of a team's bars flare out
  const outL = flare && c.bar === "blue" ? 10 : 0, outR = flare && c.bar === "gold" ? 10 : 0;
  [[y - 10, y], [y + h + 10, y + h]].forEach(([outer, inner]) =>
    drawFramed(g, [[x - outL, outer], [x + w + outR, outer], [x + w, inner], [x, inner]], gradient(dark, bright), gradient(edgeDark, edgeBright)));
  drawText(g, c.name, x + w / 2, y + 38, exportFont(22));
  // Class, portrait and rank
  const top = y + 54, size = 130, px = x + (w - size) / 2;
  drawArt(g, art.get(c.symbol), x + 40, top + 20, 90, 90, { fit: "contain" });
  drawSlot(g, px, top, size, size);
  drawArt(g, art.get(c.portrait), px, top, size, size);
  if (c.leap) {
    const chip = g.createLinearGradient(0, top + size - 18, 0, top + size);
    chip.addColorStop(0, "#ffc93c"); chip.addColorStop(1, "#f29a12");
    g.fillStyle = chip;
    g.fillRect(px + size / 2 - 30, top + size - 18, 60, 18);
    drawText(g, "LEAP", px + size / 2, top + size - 4, exportFont(12), "#2a1400");
  }
  const rankX = x + w - 130;
  drawArt(g, art.get(rankArt(c)), rankX, top + 30, 90, 70, { fit: "contain" });
  // Memories, weapon, Weapon Harmony, resonances
  const boxY = top + size + 14, boxH = 212, pad = 8;
  g.fillStyle = "#ffffff0d";
  g.fillRect(left, boxY, inner, boxH);
  const memW = 196, gap = 4, cellW = (memW - gap * 2) / 3, cellH = (boxH - pad * 2 - gap) / 2;
  (c.memories || []).forEach((piece, i) => {
    const mx = left + pad + (i % 3) * (cellW + gap), my = boxY + pad + Math.floor(i / 3) * (cellH + gap), isArt = piece.startsWith("assets/");
    drawSlot(g, mx, my, cellW, cellH);
    if (isArt) drawArt(g, art.get(piece), mx, my, cellW, cellH, { zoom: piece.endsWith(".webp") ? 1.34 : 1.07 });
    else drawText(g, piece, mx + cellW / 2, my + cellH / 2, exportFont(10, 400), "#dcdaf0");
    g.fillStyle = "#000000b3";
    g.fillRect(mx + cellW - 15, my + cellH - 15, 15, 15);
    drawText(g, i + 1, mx + cellW - 7.5, my + cellH - 3.5, exportFont(11));
  });
  const wpX = left + pad + memW + 8, wpW = 92, weaponH = 96;
  drawSlot(g, wpX, boxY + pad, wpW, weaponH);
  drawArt(g, art.get(c.weapon), wpX, boxY + pad, wpW, weaponH, { fit: "contain" });
  const barH = wpW * BAR_RATIO;
  const weaponBar = c.wh ? art.get(WH_STARS_BAR) : art.get(STAR_BARS[weaponRank(WEAPONS.find(w => w[0] === c.name)?.[1], c.weapon, c.weaponRank)]);
  if (weaponBar) drawArt(g, weaponBar, wpX, boxY + pad + weaponH - barH, wpW, barH, { fit: "contain" });
  if (c.weapon && resonanceCount(c)) {
    const w = 13, h = w * RESONANCE_ARROW_RATIO, ax = wpX + wpW - w - 5, ay = boxY + pad + 5;
    g.save();
    g.shadowColor = "#000000b3";
    g.shadowBlur = 3;
    for (let i = 0; i < resonanceCount(c); i++) drawArt(g, art.get(RESONANCE_ARROW), ax, ay + i * w * RESONANCE_ARROW_STEP, w, h, { fit: "contain" });
    g.restore();
  }
  const whY = boxY + pad + weaponH + gap, whH = boxH - pad * 2 - weaponH - gap;
  drawSlot(g, wpX, whY, wpW, whH);
  if (c.wh) {
    const [ox, oy, zoom] = WH_FRAME[c.wh] || [50, 50, 1];
    drawArt(g, art.get(memFile(c.wh, "WH", "png")), wpX, whY, wpW, whH, { fit: "contain", ox, oy, zoom });
    drawArt(g, art.get(WH_BAR), wpX, whY, wpW, barH, { fit: "contain" });
    drawText(g, "WEAPON HARMONY", wpX + wpW * .6, whY + barH - 2.6, exportFont(7));
  }
  const mxX = wpX + wpW + 8, mxW = left + inner - pad - mxX, mxCell = (mxW - gap * 2) / 3;
  for (let i = 0; i < 3; i++) {
    const cx = mxX + i * (mxCell + gap);
    drawSlot(g, cx, boxY + pad, mxCell, mxCell);
    drawArt(g, art.get((c.matrix || [])[i]), cx, boxY + pad, mxCell, mxCell);
    drawText(g, i + 1, cx + mxCell / 2, boxY + pad + mxCell + 13, exportFont(11));
  }
  const resY = boxY + pad + mxCell + 22, resH = boxH - pad * 2 - mxCell - 22, resW = (mxW - gap) / 2, icon = Math.min(resW, resH - 18);
  g.fillStyle = "#0000002b";
  g.fillRect(mxX, resY, mxW, resH);
  [c.resonance, c.core].forEach((src, i) => {
    const cx = mxX + i * (resW + gap);
    const textY = resY + (resH - icon - 18) / 2 + 12;
    drawText(g, "6×", cx + resW / 2, textY, exportFont(12));
    drawArt(g, art.get(src), cx + (resW - icon) / 2, textY + 6, icon, icon, { fit: "contain" });
  });
  // CUB and its skills
  const kitY = boxY + boxH + 10, kitH = 92;
  g.fillStyle = "#ffffff0d";
  g.fillRect(left, kitY, inner, kitH);
  const unit = (inner - pad * 2 - gap * 6) / 7.2, cubW = unit * 1.2;
  drawSlot(g, left + pad, kitY + pad, cubW, kitH - pad * 2);
  drawArt(g, art.get(c.construct), left + pad, kitY + pad, cubW, kitH - pad * 2);
  for (let i = 0; i < 6; i++) {
    const cx = left + pad + cubW + gap + i * (unit + gap);
    drawSlot(g, cx, kitY + pad, unit, unit);
    drawArt(g, art.get(cardSkills(c)[i]), cx, kitY + pad, unit, unit);
    if ((c.skillsOff || [])[i]) {
      g.fillStyle = "#000000b8";
      g.fillRect(cx, kitY + pad, unit, unit);
    }
    drawText(g, i + 1, cx + unit / 2, kitY + pad + unit + 14, exportFont(11));
  }
  // Role tags
  const tags = c.role.split(" ").filter(Boolean), tagW = 110, tagX = x + (w - tags.length * (tagW + 4) + 4) / 2;
  tags.forEach((tag, i) => {
    const [fill, edge, text] = TAG_COLORS[tag], left = tagX + i * (tagW + 4), slope = 11;
    drawFramed(g, [[left + slope, y + h - 24], [left + tagW - slope, y + h - 24], [left + tagW, y + h], [left, y + h]], fill, edge);
    drawText(g, TAG_LABEL[tag] || tag.toUpperCase(), left + tagW / 2, y + h - 8, exportFont(12, 800), text);
  });
}
async function renderBuild(cards, { id, title, theme = COMPS[id] }) {
  await Promise.all([document.fonts.load(exportFont(16)), document.fonts.load(exportFont(13, 400))]);
  const sources = [...new Set([...cards.flatMap(cardArt), ...Object.values(STAR_BARS), WH_BAR, WH_STARS_BAR, RESONANCE_ARROW])];
  const art = new Map(await Promise.all(sources.map(async src => [src, await loadImage(src)])));
  const width = EXPORT_PAD * 2 + cards.length * EXPORT_W;
  const height = EXPORT_HEAD + EXPORT_H + EXPORT_FOOT + 16;
  const canvas = document.createElement("canvas");
  canvas.width = width * EXPORT_SCALE;
  canvas.height = height * EXPORT_SCALE;
  const g = canvas.getContext("2d");
  g.scale(EXPORT_SCALE, EXPORT_SCALE);
  const background = g.createLinearGradient(0, 0, 0, height);
  background.addColorStop(0, `${theme.c1}38`);
  background.addColorStop(1, `${theme.c2}`);
  g.fillStyle = "#0b0b0c";
  g.fillRect(0, 0, width, height);
  g.fillStyle = background;
  g.fillRect(0, 0, width, height);
  drawText(g, cards.length > 1 ? title : `${cards[0].name} · ${title}`, EXPORT_PAD, 44, exportFont(cards.length > 1 ? 26 : 16), "#fff", "left");
  cards.forEach((c, i) => drawCard(g, c, art, theme.cp, EXPORT_PAD + i * EXPORT_W, EXPORT_HEAD, cards.length > 1));
  drawText(g, "dominiko.app", width - EXPORT_PAD, height - 14, exportFont(13, 400), "#c4c4ca", "right");
  return canvas;
}
// The image opens in a preview first. Nothing is downloaded until the visitor chooses Save: the browser's file dialog then lets them
// pick the folder and the name, and the image can be copied instead of saved
// "options" adds controls over the image: "html" is their markup, and "change" redraws after one changes, returning the new { canvas, blob }
function exportPreview(canvas, blob, fileName, opener, options) {
  $("#exportPreview")?.remove();
  const box = document.createElement("div");
  box.id = "exportPreview";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", t("Image preview"));
  box.innerHTML = `<div class="xp-panel"><h2>${t("Image preview")}</h2>${options ? `<div class="xp-options">${options.html}</div>` : ""}<div class="xp-frame"></div>
    <p class="xp-meta"></p><p class="xp-status" role="status"></p>
    <div class="xp-actions"><button type="button" class="tool ed-primary" data-xp="save">${t("Save as…")}</button>
      <button type="button" class="tool" data-xp="copy">${t("Copy image")}</button><button type="button" class="tool" data-xp="close">${t("Close")}</button></div></div>`;
  const show = () => {
    const size = blob.size > 1048576 ? `${(blob.size / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(blob.size / 1024))} KB`;
    $(".xp-frame", box).replaceChildren(canvas);
    $(".xp-meta", box).textContent = `${fileName} · PNG · ${canvas.width}×${canvas.height} px · ${size}`;
  };
  show();
  const status = text => { $(".xp-status", box).textContent = t(text); };
  if (options) box.addEventListener("change", async e => {
    status("");
    try {
      ({ canvas, blob } = await options.change(e));
      show();
    } catch {
      status("Export failed");
    }
  });
  const close = () => {
    box.remove();
    removeEventListener("keydown", onKey, true);
    opener?.focus({ preventScroll: true });
  };
  const onKey = e => { if (e.key === "Escape") { e.stopPropagation(); close(); } };
  const download = () => {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
    status("Download started.");
  };
  box.addEventListener("click", async e => {
    if (e.target === box) return close();
    const action = e.target.closest("[data-xp]")?.dataset.xp;
    if (action === "close") return close();
    if (action === "save") {
      if (!window.showSaveFilePicker) return download(); // browsers without the file dialog fall back to a plain download
      try {
        const handle = await window.showSaveFilePicker({ suggestedName: fileName, types: [{ description: t("PNG image"), accept: { "image/png": [".png"] } }] });
        const file = await handle.createWritable();
        await file.write(blob);
        await file.close();
        status("Saved.");
      } catch (error) {
        status(error?.name === "AbortError" ? "Save cancelled. Nothing was downloaded." : "The file could not be saved.");
      }
    }
    if (action === "copy") {
      try {
        await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
        status("Image copied. Paste it where you want it.");
      } catch {
        status("This browser cannot copy images. Use Save as instead.");
      }
    }
  });
  addEventListener("keydown", onKey, true);
  document.body.append(box);
  $("[data-xp=save]", box).focus({ preventScroll: true });
}
async function exportBuild(button, cards) {
  // innerHTML, not textContent, so an icon in the button comes back too
  const label = button.innerHTML, team = shownTeam;
  button.disabled = true;
  button.textContent = t("Exporting...");
  try {
    const canvas = await renderBuild(cards, team);
    const blob = await new Promise(done => canvas.toBlob(done, "image/png"));
    const name = cards.length > 1 ? team.title : `${cards[0].name} ${team.title}`;
    exportPreview(canvas, blob, `${linkId(name.replace(/ · /g, " ").replace(":", ""))}.png`, button);
    button.innerHTML = label;
  } catch {
    button.textContent = t("Export failed");
    setTimeout(() => { button.innerHTML = label; }, 3000);
  }
  button.disabled = false;
}

/* ---------- export the planner as an image ---------- */
// One panel per patch, read left to right: what it buys, the balance it starts with, plus what it earns, minus what it spends,
// and under it the balance it leaves, next to the one the patch before left. Same canvas route as the builds
const CALC_RED = "#ff6b6b", CALC_GREEN = "#5fd68a", CALC_DIM = "#a4a4aa";
// Sizes in px. Column x positions count from the panel's left edge; "line" is the height of one currency in a column
const CALC_IMG = { w: 1180, pad: 32, head: 100, gap: 16, name: 220, list: 232, listW: 186, buys: 432, buysW: 172, cols: [622, 792, 962], colW: 122, top: 58, line: 30, pass: 34, foot: 84 };
// Cuts text with an ellipsis until it fits "max" pixels, in the font already set on g
function fitText(g, text, max) {
  if (g.measureText(text).width <= max) return text;
  let cut = text.length;
  while (cut > 1 && g.measureText(`${text.slice(0, cut)}…`).width > max) cut--;
  return `${text.slice(0, cut)}…`;
}
// Splits text into lines that fit "max" pixels, in the font already set on g
function wrapText(g, text, max) {
  const lines = [];
  for (const word of text.split(" ")) {
    const last = lines.at(-1);
    if (last !== undefined && g.measureText(`${last} ${word}`).width <= max) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}
// "17th December", or "17 de dezembro" in Portuguese
// What one patch's panel lists: what was bought ("items"), the passes paid in RC ("passes") and plain "notes"
function patchUsed({ patch, plan }, now, today) {
  const count = key => plan[key] || 0, items = [], notes = [];
  const passes = CALC_PASSES.filter(({ key }) => count(key)).map(({ key, rc, art }) => ({ art, n: count(key), rc: count(key) * rc }));
  if (count("themed")) items.push(`×${count("themed")} ${patch.collab ? t("Frame copies") : t("Themed Construct")}`);
  if (count("arrival")) items.push(`×${count("arrival")} ${t("Arrival Construct")}`);
  if (count("member")) items.push(`×${count("member")} Member Target`);
  if (count("uniframes")) items.push(`×${count("uniframes")} Target Uniframe`);
  if (count("basicWeapons")) items.push(`×${count("basicWeapons")} Weapon Research`);
  if (count("weapons")) items.push(`×${count("weapons")} ${t("Weapon Target")}${calc.calibration ? t(" (calibration)") : ""}`);
  if (count("cubs")) items.push(`×${count("cubs")} ${t("CUB Target")}`);
  if (count("resonance")) items.push(`×${count("resonance")} ${t("6★ Resonance")}`);
  if (count("shards")) items.push(`×${count("shards")} ${t("Frame shards")}`);
  if (count("custom")) items.push(t("Other BC spend"));
  const note = text => notes.push(text);
  if (!patch.collab && levelOf(patch)) note(t("Tactical Assessment level {n}", { n: levelOf(patch) }));
  const marks = patch.collab ? [] : patchEvents(patch).map(event => calc.doneEvents[event.id]).filter(Boolean), skipped = marks.filter(mark => mark === "skip").length;
  if (marks.length) note(t("Events: {done} done, {skipped} skipped (rewards left out)", { done: marks.length - skipped, skipped }));
  // Only the patch running now can hold what was bought or done before today
  if (patch === now) {
    const isoDate = date => /^\d{4}-\d{2}-\d{2}$/.test(date || "");
    const bought = DAILY_PASSES.filter(({ key }) => isoDate(calc.owned[key])).map(({ key, name: label }) => `${label} (${shortDate(calc.owned[key])})`);
    if (bought.length) note(t("Already bought: {list}", { list: bought.join(", ") }));
    const rounds = ROUND_MODES.filter(({ key }) => calc.owned.done?.[key] && calc.owned.done[key] === roundDay(key, dayNumber(today))).map(({ name: label }) => label);
    if (rounds.length) note(t("Rounds done: {list}", { list: rounds.join(", ") }));
  }
  return { items, passes, notes };
}
// "until" is the id of the last patch drawn; an id the plan no longer has draws them all
async function renderCalc(until) {
  await Promise.all([document.fonts.load(exportFont(16)), document.fonts.load(exportFont(13, 400))]);
  const all = calcRun(), stop = all.findIndex(({ patch }) => calcId(patch) === until), run = stop < 0 ? all : all.slice(0, stop + 1), today = calcToday(), now = runningPatch(run.map(entry => entry.patch), today);
  // Every icon the panels can show, loaded once
  const arts = [...new Set([RC_ART, ...CALC_PASSES.map(pass => pass.art), ...CURRENCIES.map(c => c.art)])];
  const pics = Object.fromEntries(await Promise.all(arts.map(async src => [src, await loadImage(src)])));
  const { w, pad, head, gap, name, list, listW, buys, buysW, cols, colW, top, line, pass, foot } = CALC_IMG, panelW = w - pad * 2;
  const canvas = document.createElement("canvas"), g = canvas.getContext("2d");
  // Each panel is as tall as its longest column. What a patch spent is what it started with and earned, less what it left
  let before = CURRENCIES.map(({ key }) => calc.balance[key] || 0);
  const panels = run.map(entry => {
    const { items, passes, notes } = patchUsed(entry, now, today);
    g.font = exportFont(12, 400);
    const noteLines = notes.flatMap(text => wrapText(g, text, listW - 10));
    const left = CURRENCIES.map(({ key }) => entry.left[key]);
    const earned = CURRENCIES.map(({ key }) => entry.patch.collab ? 0 : (entry.patch.gains[key] || 0) + (entry.bonus[key] || 0));
    const spent = left.map((value, i) => before[i] + earned[i] - value);
    const listH = items.length * 28 + (noteLines.length ? 6 + noteLines.length * 17 : 0);
    const body = Math.max(top + CURRENCIES.length * line, top + 8 + listH, top + passes.length * pass) + 16;
    const panel = { patch: entry.patch, items, passes, noteLines, begin: before, earned, spent, left, body };
    before = left;
    return panel;
  });
  const tableEnd = head + panels.reduce((total, { body }) => total + body + foot + gap, 0), height = tableEnd + 60;
  canvas.width = w * EXPORT_SCALE;
  canvas.height = height * EXPORT_SCALE;
  g.scale(EXPORT_SCALE, EXPORT_SCALE);
  g.fillStyle = "#0b0b0c";
  g.fillRect(0, 0, w, height);
  drawText(g, "BC Planner", pad, 46, exportFont(26), "#fff", "left");
  const totalRc = run.reduce((total, { plan }) => total + passCost(plan), 0), lastBc = run.at(-1).left.bc;
  drawText(g, `${t("{n} RC on passes", { n: amount(totalRc) })} · ${t("{n} BC left after the last patch", { n: amount(lastBc) })}`, pad, 72, exportFont(13, 400), "#c4c4ca", "left");
  const icon = (src, x, y, size) => drawArt(g, pics[src], x, y, size, size, { fit: "contain" });
  // The three balance columns share one box. Each is as wide as the widest value in any panel, so they line up from panel to panel,
  // and what is left is split evenly between them, where the + and − go
  const showStart = value => [amount(value), value < 0 ? CALC_RED : "#ececee"], showEarned = value => [amount(value), "#ececee"];
  const showSpent = value => value > 0 ? [`-${amount(value)}`, CALC_RED] : value < 0 ? [`+${amount(-value)}`, CALC_GREEN] : ["0", "#ececee"];
  g.font = exportFont(15);
  const widest = Math.max(...panels.flatMap(p => [...p.begin.map(showStart), ...p.earned.map(showEarned), ...p.spent.map(showSpent)]).map(([text]) => g.measureText(text).width));
  const boxX = cols[0] - 8, boxW = cols[2] + colW + 8 - boxX, boxPad = 22, block = 32 + widest;
  const space = Math.max(24, (boxW - boxPad * 2 - block * 3) / 2), blockX = i => boxX + boxPad + i * (block + space);
  const draw =({ patch, items, passes, noteLines, begin, earned, spent, left, body }, x, y) => {
    g.fillStyle = "#1b1b1d";
    g.fillRect(x, y, panelW, body + foot);
    g.strokeStyle = "#ffffff12";
    g.strokeRect(x + .5, y + .5, panelW - 1, body + foot - 1);
    // Name and dates, centered on the left
    const title = patch.collab ? patch.frame || "Collab" : patch.patch;
    const dates = patch.collab ? (patch.frame ? ["Collab"] : []) : [longDate(patch.start), "|", longDate(patch.end)];
    // A long name takes two lines, and only a longer one is cut
    g.font = exportFont(26);
    const names = wrapText(g, title, name - 24), shown = names.length > 2 ? [names[0], fitText(g, names.slice(1).join(" "), name - 24)] : names;
    const nameY = y + body / 2 - dates.length * 9 - (shown.length - 1) * 15 + 6;
    shown.forEach((text, i) => drawText(g, text, x + name / 2, nameY + i * 30, g.font, "#fff"));
    dates.forEach((text, i) => drawText(g, text, x + name / 2, nameY + (shown.length - 1) * 30 + 28 + i * 18, exportFont(14), "#c4c4ca"));
    // A darker box under the three balance columns, with the same margin above the first line and below the last
    g.fillStyle = "#0e0e10";
    g.beginPath();
    g.roundRect(x + boxX, y + top - 10, boxW, CURRENCIES.length * line + 20, 12);
    g.fill();
    g.strokeStyle = "#ffffff0d";
    g.stroke();
    // What the patch buys, then the notes on how it was counted
    g.font = exportFont(16, 400);
    items.forEach((text, i) => drawText(g, fitText(g, text, listW - 10), x + list, y + top + 20 + i * 28, exportFont(16, 400), "#c8c8ce", "left"));
    noteLines.forEach((text, i) => drawText(g, text, x + list, y + top + 20 + items.length * 28 + (items.length ? 2 : -6) + i * 17, exportFont(12, 400), CALC_DIM, "left"));
    // Column titles
    const label = (text, cx) => drawText(g, text, cx, y + 34, exportFont(15), "#9a9aa0");
    label(t("Currency Purchases"), x + buys + buysW / 2);
    label(t("Patch Start"), x + blockX(0) + block / 2);
    label(t("Patch Earnings"), x + blockX(1) + block / 2);
    label(t("Expenses"), x + blockX(2) + block / 2);
    // Passes: the pass and how many, then what they cost in RC
    passes.forEach(({ art, n, rc }, i) => {
      const cy = y + top + i * pass + pass / 2;
      let px = x + buys + 4;
      icon(art, px, cy - 14, 28);
      px += 34;
      drawText(g, `×${n}`, px, cy + 5, exportFont(15), "#ececee", "left");
      px += 32;
      icon(RC_ART, px, cy - 13, 26);
      px += 32;
      drawText(g, `-${amount(rc)} RC`, px, cy + 5, exportFont(15), CALC_RED, "left");
    });
    // Start + earnings - expenses, one currency per line
    const column = (values, at, show) => CURRENCIES.forEach((c, i) => {
      const cy = y + top + i * line + line / 2, [text, color] = show(values[i]);
      icon(c.art, x + at, cy - 12, 24);
      drawText(g, text, x + at + 32, cy + 5, exportFont(15), color, "left");
    });
    column(begin, blockX(0), showStart);
    column(earned, blockX(1), showEarned);
    column(spent, blockX(2), showSpent);
    // The signs sit in the middle of the space between two columns, level with the middle line
    const signY = y + top + CURRENCIES.length * line / 2 + 8;
    drawText(g, "+", x + blockX(0) + block + space / 2, signY, exportFont(22), "#ececee");
    drawText(g, "−", x + blockX(1) + block + space / 2, signY, exportFont(22), "#ececee");
    // Under a line, the balance the patch leaves, and how far it moved from the one the patch before left
    g.fillStyle = "#ffffff1c";
    g.fillRect(x + 16, y + body, panelW - 32, 1);
    const fy = y + body + foot / 2;
    drawText(g, t("Final balance").toUpperCase(), x + name / 2, fy - 6, exportFont(15), "#77777d");
    g.font = exportFont(9, 400);
    wrapText(g, t("( Compared to final balance of previous patch )"), name - 70).forEach((text, i) => drawText(g, text, x + name / 2, fy + 8 + i * 11, g.font, "#77777d"));
    const cell = (panelW - name) / CURRENCIES.length;
    left.forEach((value, i) => {
      const cx = x + name + cell * (i + .5), change = value - begin[i];
      drawText(g, amount(value), cx, fy + 2, exportFont(20), value < 0 ? CALC_RED : CURRENCIES[i].color);
      if (change) drawText(g, `${change > 0 ? "+" : "-"}${amount(Math.abs(change))}`, cx, fy + 22, exportFont(13), change > 0 ? CALC_GREEN : CALC_RED);
    });
  };
  let y = head;
  for (const panel of panels) {
    draw(panel, pad, y);
    y += panel.body + foot + gap;
  }
  // How the plan was counted, which the panels can't say
  drawText(g, t(`Calibration mode ${calc.calibration ? "on" : "off"} · Missing Shards bought with Vouchers ${calc.useVouchers ? "yes" : "no"} · Tickets are spent first and BC covers any shortfall`), pad, tableEnd + 8, exportFont(11, 400), CALC_DIM, "left");
  drawText(g, t("Plan made on {date}", { date: shortDate(today) }), pad, tableEnd + 26, exportFont(11, 400), CALC_DIM, "left");
  drawText(g, "dominiko.app/calculator", w - pad, height - 18, exportFont(13, 400), "#c4c4ca", "right");
  return canvas;
}
async function exportCalc(button) {
  const label = button.textContent;
  button.disabled = true;
  button.textContent = t("Exporting...");
  try {
    // The last patch in the image, picked in the preview and kept for the next export
    const ids = calcRun().map(({ patch }) => calcId(patch));
    if (!ids.includes(calc.exportUntil)) calc.exportUntil = ids.at(-1);
    const draw = async () => {
      const canvas = await renderCalc(calc.exportUntil);
      return { canvas, blob: await new Promise(done => canvas.toBlob(done, "image/png")) };
    };
    const { canvas, blob } = await draw();
    const html = `<label class="xp-field"><span>${t("Export up to")}</span><select data-xp-until>${ids.map(id => `<option value="${esc(id)}"${id === calc.exportUntil ? " selected" : ""}>${esc(id)}</option>`).join("")}</select></label>`;
    exportPreview(canvas, blob, "bc-planner.png", button, { html, change: e => {
      calc.exportUntil = e.target.value;
      saveCalc();
      return draw();
    } });
    button.textContent = label;
  } catch {
    button.textContent = t("Export failed");
    setTimeout(() => { button.textContent = label; }, 3000);
  }
  button.disabled = false;
}
