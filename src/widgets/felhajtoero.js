/** Arkhimédész-labor: dinamométerre akasztott test, bemerítés folyadékba – súly, látszólagos súly, felhajtóerő. */
import { hu } from "./_helpers.js";

export default function felhajtoero(el) {
  const T = [["alumínium henger", 2700, 100], ["vas henger", 7800, 50], ["kődarab", 2500, 120], ["fahasáb", 600, 200], ["gyertya (paraffin)", 900, 150]];
  const F = [["víz", 1000], ["sós víz", 1100], ["olaj", 900], ["alkohol", 800]];
  el.innerHTML = `<h3>Arkhimédész-labor</h3><p class="small">Akaszd a testet a dinamométerre, majd húzd a csúszkával egyre mélyebbre a folyadékban! Figyeld, mennyit mutat a dinamométer. A különbség a <b>felhajtóerő</b>: F<sub>A</sub> = G − G<sub>l</sub> = ρ<sub>f</sub> · V<sub>bemerült</sub> · g (g = 10 N/kg).</p>
   <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start"><svg viewBox="0 0 260 340" width="260" height="340" id="aS"></svg>
   <div style="flex:1;min-width:240px"><label class="small">Test <select id="aT">${T.map((t, i) => `<option value="${i}">${t[0]} (V = ${t[2]} cm³)</option>`).join("")}</select></label><br>
   <label class="small">Folyadék <select id="aF">${F.map((t, i) => `<option value="${i}">${t[0]} (ρ = ${t[1]} kg/m³)</option>`).join("")}</select></label><br>
   <label class="small">Bemerítés: <input type="range" id="aD" min="0" max="100" value="0" style="width:180px"></label>
   <div class="readout" id="aOut"></div><button class="btn btn--sm btn--ok" id="aRec">Mérés rögzítése</button> <button class="btn btn--sm btn--ghost" id="aClr">Törlés</button></div></div>
   <div class="tbl"><table id="aTb"></table></div>`;
  const S = el.querySelector("#aS"); let pts = [];
  const st = () => { const [nev, rt, V] = T[+el.querySelector("#aT").value], [fn, rf] = F[+el.querySelector("#aF").value], d = +el.querySelector("#aD").value / 100;
    const G = rt * V * 1e-6 * 10, maxFrac = rt < rf ? rt / rf : 1, frac = Math.min(d, maxFrac), FA = rf * V * frac * 1e-6 * 10; return { nev, rt, V, fn, rf, d, G, frac, FA, Gl: G - FA, uszik: rt < rf && d >= maxFrac }; };
  function draw() {
    const s = st(), h = 80 * Math.cbrt(s.V / 100), w = h * .8, wl = 190, top = 40;
    const yBody = Math.min(wl - h + s.frac * h, 300 - h), springEnd = yBody - 10;
    let coil = `M130 ${top + 24}`; const n = 10, L = springEnd - (top + 24); for (let i = 1; i <= n; i++) coil += ` L${i % 2 ? 140 : 120} ${top + 24 + L * i / (n + 1)}`; coil += ` L130 ${springEnd}`;
    S.innerHTML = `<rect x="40" y="${wl}" width="180" height="${310 - wl}" fill="#5aa0ff" opacity=".4"/><path d="M40 120 V310 H220 V120" fill="none" stroke="var(--ink)" stroke-width="3"/>
      <rect x="110" y="${top}" width="40" height="24" rx="4" fill="var(--surface-2)" stroke="var(--ink)" stroke-width="2"/><text x="130" y="${top + 16}" font-size="11" text-anchor="middle" fill="var(--ink)">${hu(s.Gl, 2)} N</text>
      <line x1="130" y1="10" x2="130" y2="${top}" stroke="var(--ink)" stroke-width="2"/><path d="${coil}" fill="none" stroke="var(--electric)" stroke-width="2.5"/>
      <rect x="${130 - w / 2}" y="${yBody}" width="${w}" height="${h}" rx="4" fill="${s.rt < 1000 ? "#b98a52" : "#8e98a8"}" stroke="var(--ink)" stroke-width="2"/>
      ${s.FA > 0.001 ? `<line x1="${130 + w / 2 + 14}" y1="${yBody + h}" x2="${130 + w / 2 + 14}" y2="${yBody + h - 12 - s.FA * 18}" stroke="#2fa36b" stroke-width="4"/><text x="${130 + w / 2 + 20}" y="${yBody + h - 6 - s.FA * 9}" font-size="12" fill="#2fa36b">F_A</text>` : ""}`;
    el.querySelector("#aOut").innerHTML = `Súly a levegőben: G = <b>${hu(s.G, 2)} N</b> · a dinamométer most: G<sub>l</sub> = <b>${hu(Math.max(0, s.Gl), 2)} N</b><br>Bemerült térfogat: ${hu(s.V * s.frac, 0)} cm³ · felhajtóerő: F<sub>A</sub> = <b>${hu(s.FA, 2)} N</b>` + (s.uszik ? `<br><b>A test úszik</b> – a dinamométer nullát mutat: F<sub>A</sub> = G.` : "");
    el.querySelector("#aTb").innerHTML = pts.length ? `<tr><th>Test</th><th>Folyadék</th><th>V bemerült (cm³)</th><th>G (N)</th><th>G_l (N)</th><th>F_A = G − G_l (N)</th><th>ρ_f · V · g (N)</th></tr>` + pts.map(p => `<tr><td>${p.nev}</td><td>${p.fn}</td><td>${hu(p.V * p.frac, 0)}</td><td>${hu(p.G, 2)}</td><td>${hu(Math.max(0, p.Gl), 2)}</td><td>${hu(p.FA, 2)}</td><td>${hu(p.rf * p.V * p.frac * 1e-5, 2)}</td></tr>`).join("") : "";
  }
  ["aT", "aF", "aD"].forEach(id => el.querySelector("#" + id).oninput = draw);
  el.querySelector("#aRec").onclick = () => { pts.push(st()); draw(); };
  el.querySelector("#aClr").onclick = () => { pts = []; draw(); };
  draw();
}
