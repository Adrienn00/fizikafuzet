/** Hőmérsékleti egyensúly: meleg és hideg víz érintkezik, a hőmérsékletek kiegyenlítődnek (grafikonnal). Tanterv: hőállapot, hőmérsékleti egyensúly, termikus érintkezés. */
import { css, hu, sharpCanvas } from "./_helpers.js";
import { animateWhileVisible } from "../core/lifecycle.js";

export default function hoegyensuly(el) {
  el.innerHTML = `<h3>Mikor lesz egyforma a hőmérséklet?</h3><p class="small">Egy pohár meleg vizet beleállítunk egy tál hideg vízbe. Állítsd be a kezdő hőmérsékleteket, és indítsd el! Figyeld a grafikont: a meleg víz hűl, a hideg melegszik – amíg egyforma nem lesz a hőmérsékletük. Ez a <b>hőmérsékleti egyensúly</b>.</p>
   <div class="row"><label>Meleg víz <input type="range" min="40" max="90" step="5" value="80" data-h> <span class="readout" data-ho></span></label>
   <label>Hideg víz <input type="range" min="0" max="35" step="5" value="10" data-c> <span class="readout" data-co></span></label></div>
   <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start"><svg viewBox="0 0 200 220" width="200" height="220" data-s></svg>
   <div style="flex:1;min-width:250px"><canvas width="420" height="240" style="width:100%" data-g></canvas></div></div>
   <div class="row"><button class="btn btn--sm" data-go>Indítás</button><button class="btn btn--sm btn--ghost" data-re>Vissza</button><span class="readout" data-out></span></div>`;
  const $ = s => el.querySelector(s), S = $("[data-s]"), ctx = sharpCanvas($("[data-g]"), 420, 240);
  let t = 0, run = false, hist = [];
  const T0 = () => [+$("[data-h]").value, +$("[data-c]").value];
  // egyszerű modell: a pohárban kevesebb víz van (1 rész), a tálban több (2 rész) → közös hőmérséklet súlyozott átlag
  const temps = tt => { const [h, c] = T0(), eq = (h + 2 * c) / 3, k = Math.exp(-tt / 6); return [eq + (h - eq) * k, eq + (c - eq) * k, eq]; };
  const col = T => { const k = Math.max(0, Math.min(1, T / 90)); return `rgb(${Math.round(80 + 150 * k)},${Math.round(150 - 90 * k)},${Math.round(255 - 215 * k)})`; }; // hideg: kék → meleg: piros
  function draw() {
    const [h, c, eq] = temps(t);
    $("[data-ho]").textContent = T0()[0] + " °C"; $("[data-co]").textContent = T0()[1] + " °C";
    S.innerHTML = `<rect x="15" y="80" width="170" height="120" rx="6" fill="${col(c)}" opacity=".55" stroke="${css("--ink")}" stroke-width="2.5"/>
      <rect x="70" y="40" width="60" height="140" rx="4" fill="${col(h)}" opacity=".75" stroke="${css("--ink")}" stroke-width="2.5"/>
      <text x="100" y="30" font-size="13" text-anchor="middle" fill="${css("--ink")}" font-weight="600">${hu(h, 1)} °C</text>
      <text x="40" y="215" font-size="13" text-anchor="middle" fill="${css("--ink")}" font-weight="600">${hu(c, 1)} °C</text>
      ${Math.abs(h - c) > 1 ? `<path d="M135 120 h22" stroke="#d92d20" stroke-width="3" marker-end="url(#ha)"/><defs><marker id="ha" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#d92d20"/></marker></defs><text x="146" y="112" font-size="10" text-anchor="middle" fill="#d92d20">hő</text>` : ""}`;
    const W = 420, H = 240, x0 = 40, y0 = 210, gw = 360, gh = 180, tm = 30;
    ctx.clearRect(0, 0, W, H); ctx.font = "11px sans-serif"; ctx.strokeStyle = css("--hair"); ctx.fillStyle = css("--ink-2");
    for (let T = 0; T <= 100; T += 20) { const y = y0 - T / 100 * gh; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + gw, y); ctx.stroke(); ctx.fillText(T, 12, y + 4); }
    for (let s = 0; s <= tm; s += 5) { const x = x0 + s / tm * gw; ctx.fillText(s, x - 4, y0 + 14); }
    ctx.fillStyle = css("--ink"); ctx.fillText("t (°C)", 4, 16); ctx.fillText("idő (perc)", x0 + gw - 50, y0 + 28);
    const plot = (i, color) => { ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.beginPath(); hist.forEach(([s, vals], j) => { const x = x0 + s / tm * gw, y = y0 - vals[i] / 100 * gh; j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); };
    plot(0, "#d92d20"); plot(1, "#2747ff");
    $("[data-out]").textContent = t >= tm - .01 || Math.abs(h - c) < .5 ? `Egyensúly: mindkettő kb. ${hu(eq, 0)} °C. A meleg víz hőt adott át a hidegnek.` : `${hu(t, 0)}. perc: a meleg víz ${hu(h, 1)} °C, a hideg ${hu(c, 1)} °C`;
  }
  const reset = () => { run = false; t = 0; hist = [[0, temps(0)]]; draw(); };
  animateWhileVisible(el, dt => { if (!run) return; t = Math.min(30, t + dt * 4); hist.push([t, temps(t)]); if (t >= 30) run = false; draw(); });
  $("[data-go]").onclick = () => { if (t >= 30) reset(); run = true; };
  $("[data-re]").onclick = reset;
  el.querySelectorAll("input").forEach(i => (i.oninput = reset));
  reset();
}
