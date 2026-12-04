/** Rugó megnyúlása: nehezékek, mérési táblázat és grafikon (egyenes arányosság). */
import { css, hu, sharpCanvas } from "./_helpers.js";

export default function rugo(el) {
  el.innerHTML = `<h3>A rugó megnyúlása</h3><p class="small">Akassz a rugóra 50 g-os nehezékeket (mindegyik súlya 0,5 N). Olvasd le a megnyúlást a vonalzón, és rögzítsd a mérést! A pontok egy egyenesre esnek: <b>a megnyúlás egyenesen arányos a ráakasztott tömeggel</b>, az m / Δl hányados állandó.</p>
   <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start">
   <svg viewBox="0 0 170 330" width="170" height="330" id="rS"></svg>
   <div style="flex:1;min-width:250px"><canvas width="420" height="300" style="width:100%;border-radius:8px" id="rC"></canvas></div></div>
   <div class="row"><button class="btn btn--sm" id="rAdd">+ nehezék</button><button class="btn btn--sm btn--ghost" id="rRem">− nehezék</button><button class="btn btn--sm btn--ok" id="rRec">Mérés rögzítése</button>
   <label class="small">Rugó <select id="rK"><option value="2">puha</option><option value="1">kemény</option></select></label><button class="btn btn--sm btn--ghost" id="rClr">Táblázat törlése</button></div>
   <div class="readout" id="rOut"></div><div class="tbl"><table id="rT"></table></div>`;
  const S = el.querySelector("#rS"), C = el.querySelector("#rC"), ctx = sharpCanvas(C, 420, 300); let n = 0, pts = [];
  const k = () => +el.querySelector("#rK").value; // cm / N
  function draw(){
    const F = n * 0.5, dl = F * k(), top = 30, L0 = 60, px = 12, L = L0 + dl * px;
    let coil = `M85 ${top}`; const turns = 12; for (let i = 1; i <= turns; i++) coil += ` L${i % 2 ? 105 : 65} ${top + L * i / (turns + 1)}`; coil += ` L85 ${top + L}`;
    let ruler = `<rect x="125" y="${top + L0 - 6}" width="34" height="${12 * px + 12}" fill="#f5e6b8" stroke="#b89a4a"/>`;
    for (let c = 0; c <= 12; c++){ const yy = top + L0 + c * px; ruler += `<line x1="125" y1="${yy}" x2="${c % 5 ? 135 : 141}" y2="${yy}" stroke="#6b5a2a"/>${c % 2 ? "" : `<text x="145" y="${yy + 4}" font-size="9" fill="#6b5a2a">${c}</text>`}`; }
    let w = ""; for (let i = 0; i < n; i++) w += `<rect x="72" y="${top + L + 8 + i * 13}" width="26" height="12" rx="2" fill="#8e98a8" stroke="#555"/>`;
    S.innerHTML = `<rect x="20" y="${top - 12}" width="140" height="10" fill="var(--ink-soft)"/>${ruler}<path d="${coil}" fill="none" stroke="var(--blue)" stroke-width="2.5"/>
      <line x1="85" y1="${top + L}" x2="85" y2="${top + L + 8}" stroke="var(--ink)" stroke-width="2"/><line x1="100" y1="${top + L}" x2="125" y2="${top + L}" stroke="var(--margin)" stroke-dasharray="3 2"/>${w}
      <text x="125" y="${top + L0 - 10}" font-size="10" fill="var(--ink-soft)">cm</text>`;
    el.querySelector("#rOut").textContent = `Ráakasztott tömeg: m = ${n * 50} g (súlya ${hu(F)} N) · megnyúlás: Δl = ${hu(dl)} cm`;
    const ink = css("--ink"), soft = css("--ink-soft"), line = css("--line"), x0 = 46, y0 = 266, gw = 350, gh = 240, Fm = 4, Lm = 8;
    ctx.clearRect(0, 0, 420, 300); ctx.font = "11px sans-serif"; ctx.lineWidth = 1;
    for (let f = 0; f <= Fm; f += 0.5){ const X = x0 + f / Fm * gw; ctx.strokeStyle = line; ctx.beginPath(); ctx.moveTo(X, y0); ctx.lineTo(X, y0 - gh); ctx.stroke(); if (f % 1 === 0){ ctx.fillStyle = soft; ctx.fillText(f * 100, X - 8, y0 + 14); } }
    for (let l = 0; l <= Lm; l++){ const Y = y0 - l / Lm * gh; ctx.strokeStyle = line; ctx.beginPath(); ctx.moveTo(x0, Y); ctx.lineTo(x0 + gw, Y); ctx.stroke(); if (l % 2 === 0){ ctx.fillStyle = soft; ctx.fillText(l, x0 - 16, Y + 4); } }
    ctx.fillStyle = ink; ctx.fillText("m (g)", x0 + gw - 26, y0 + 28); ctx.fillText("Δl (cm)", 4, y0 - gh - 8);
    const byK = {}; pts.forEach(p => (byK[p.k] = byK[p.k] || []).push(p));
    Object.entries(byK).forEach(([kk, ps]) => { const col = kk === "2" ? "#2f6be0" : "#d9534f";
      if (ps.length > 1){ ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(x0, y0); const fM = Math.min(Fm, Lm / kk); ctx.lineTo(x0 + fM / Fm * gw, y0 - fM * kk / Lm * gh); ctx.stroke(); ctx.setLineDash([]); }
      ps.forEach(p => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x0 + p.F / Fm * gw, y0 - p.dl / Lm * gh, 5, 0, 7); ctx.fill(); }); });
    el.querySelector("#rT").innerHTML = pts.length ? `<tr><th>Mérés</th><th>Rugó</th><th>m (g)</th><th>G (N)</th><th>Δl (cm)</th><th>m : Δl (g/cm)</th></tr>` + pts.map((p, i) => `<tr><td>${i + 1}.</td><td>${p.k === "2" ? "puha" : "kemény"}</td><td>${hu(p.F * 100, 0)}</td><td>${hu(p.F)}</td><td>${hu(p.dl)}</td><td>${p.dl ? hu(p.F * 100 / p.dl, 1) : "–"}</td></tr>`).join("") : "";
  }
  el.querySelector("#rAdd").onclick = () => { if ((n + 1) * 0.5 * k() <= 8){ n++; draw(); } };
  el.querySelector("#rRem").onclick = () => { if (n > 0){ n--; draw(); } };
  el.querySelector("#rRec").onclick = () => { const F = n * .5, kk = el.querySelector("#rK").value; if (!pts.some(p => p.F === F && p.k === kk)){ pts.push({ F, dl: F * k(), k: kk }); pts.sort((a, b) => a.k.localeCompare(b.k) || a.F - b.F); } draw(); };
  el.querySelector("#rK").onchange = () => { n = Math.min(n, Math.floor(8 / (0.5 * k()))); draw(); };
  el.querySelector("#rClr").onclick = () => { pts = []; draw(); };
  draw();
}
