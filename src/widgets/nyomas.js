/** Dobozos manométer: a hidrosztatikai nyomás a mélységtől és a folyadék sűrűségétől függ, az iránytól nem. */
import { hu } from "./_helpers.js";

export default function nyomas(el) {
  const F = [["csapvíz", 1000], ["sós víz", 1100], ["alkohol", 800], ["olaj", 900]];
  el.innerHTML = `<h3>A dobozos manométer</h3><p class="small">Merítsd a manométer dobozát egyre mélyebbre, fordítsd különböző irányokba, és cseréld ki a folyadékot! Az U alakú csőben a szintkülönbség a hidrosztatikai nyomást mutatja: <b>p = ρ · g · h</b> (g = 10 N/kg).</p>
   <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start"><svg viewBox="0 0 330 320" width="330" height="320" id="nS"></svg>
   <div style="flex:1;min-width:220px"><label class="small">Mélység: <input type="range" id="nH" min="0" max="20" value="5" style="width:160px"></label><br>
   <label class="small">A hártya iránya <select id="nI"><option value="0">felfelé</option><option value="1">oldalra</option><option value="2">lefelé</option></select></label><br>
   <label class="small">Folyadék <select id="nF">${F.map((f, i) => `<option value="${i}">${f[0]} (ρ = ${f[1]} kg/m³)</option>`).join("")}</select></label>
   <div class="readout" id="nOut"></div><button class="btn btn--sm btn--ok" id="nRec">Mérés rögzítése</button> <button class="btn btn--sm btn--ghost" id="nClr">Törlés</button></div></div>
   <div class="tbl"><table id="nT"></table></div>`;
  const S = el.querySelector("#nS"); let pts = [];
  const st = () => { const h = +el.querySelector("#nH").value, [fn, r] = F[+el.querySelector("#nF").value]; return { h, fn, r, ir: +el.querySelector("#nI").value, p: r * 10 * h / 100 }; };
  function draw() {
    const s = st(), wl = 80, px = 10, by = wl + s.h * px, dlev = s.p / 1000 * 25; // szintkülönbség (px) a vízoszlophoz arányosan
    const rot = [0, 90, 180][s.ir];
    S.innerHTML = `<rect x="20" y="${wl}" width="170" height="${300 - wl}" fill="${s.r < 1000 ? "#f2d27a" : "#5aa0ff"}" opacity=".4"/><path d="M20 50 V300 H190 V50" fill="none" stroke="var(--ink)" stroke-width="3"/>
      <text x="196" y="${wl + 4}" font-size="11" fill="var(--ink-2)">0 cm</text><text x="196" y="${by + 4}" font-size="11" fill="var(--ink-2)">${s.h} cm</text>
      <line x1="105" y1="20" x2="105" y2="${by}" stroke="var(--ink)" stroke-width="2"/><path d="M105 20 H240 V40" fill="none" stroke="var(--ink)" stroke-width="2"/>
      <g transform="translate(105 ${by}) rotate(${rot})"><rect x="-16" y="-10" width="32" height="20" rx="3" fill="var(--surface-2)" stroke="var(--ink)" stroke-width="2"/><line x1="-16" y1="-10" x2="16" y2="-10" stroke="#e07a5a" stroke-width="3"/></g>
      <path d="M240 40 V250 Q240 275 265 275 Q290 275 290 250 V60" fill="none" stroke="var(--ink)" stroke-width="12" stroke-linecap="round" opacity=".18"/>
      <path d="M240 ${170 + dlev} V250 Q240 275 265 275 Q290 275 290 250 V${170 - dlev}" fill="none" stroke="#d9472b" stroke-width="8"/>
      <line x1="230" y1="${170 + dlev}" x2="300" y2="${170 + dlev}" stroke="var(--ink-2)" stroke-dasharray="3 3"/><line x1="230" y1="${170 - dlev}" x2="300" y2="${170 - dlev}" stroke="var(--ink-2)" stroke-dasharray="3 3"/>
      <text x="306" y="174" font-size="12" fill="var(--ink)">Δh</text>`;
    el.querySelector("#nOut").innerHTML = `Mélység: h = ${s.h} cm = ${hu(s.h / 100)} m · hidrosztatikai nyomás: p = ${s.r} · 10 · ${hu(s.h / 100)} = <b>${hu(s.p, 0)} Pa</b>`;
    el.querySelector("#nT").innerHTML = pts.length ? `<tr><th>Folyadék</th><th>h (m)</th><th>hártya</th><th>p (Pa)</th></tr>` + pts.map(p => `<tr><td>${p.fn}</td><td>${hu(p.h / 100)}</td><td>${["felfelé", "oldalra", "lefelé"][p.ir]}</td><td>${hu(p.p, 0)}</td></tr>`).join("") : "";
  }
  ["nH", "nI", "nF"].forEach(id => el.querySelector("#" + id).oninput = draw);
  el.querySelector("#nRec").onclick = () => { pts.push(st()); draw(); };
  el.querySelector("#nClr").onclick = () => { pts = []; draw(); };
  draw();
}
