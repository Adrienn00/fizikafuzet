/** Melegítési görbe: −20 °C-os jég melegítése gőzig; olvadás 0 °C-on, forrás 100 °C-on (vízszintes szakaszok). Tanterv: halmazállapot-változások; kompetencia: a hőmérséklet forralás közben, grafikon. */
import { css, hu, sharpCanvas } from "./_helpers.js";
import { animateWhileVisible } from "../core/lifecycle.js";

// a hőmérséklet az idő függvényében (percben): jég melegszik → olvad → víz melegszik → forr
const SEG = [[0, 2, -20, 0, "jég melegszik", "szilárd"], [2, 8, 0, 0, "olvadás: a hőmérséklet nem változik!", "szilárd + folyékony"], [8, 18, 0, 100, "a víz melegszik", "folyékony"], [18, 26, 100, 100, "forrás: a hőmérséklet nem változik!", "folyékony + légnemű"]];
const at = t => { for (const [a, b, T1, T2, txt, st] of SEG) if (t <= b) return { T: T1 + (T2 - T1) * (t - a) / (b - a), txt, st }; const l = SEG[SEG.length - 1]; return { T: 100, txt: l[4], st: l[5] }; };

export default function melegitesigorbe(el) {
  el.innerHTML = `<h3>Melegítsük a jeget gőzzé!</h3><p class="small">−20 °C-os jeget egyenletesen melegítünk, és percenként leolvassuk a hőmérőt. Figyeld a grafikon <b>vízszintes szakaszait</b>: olvadás és forrás közben a hőmérséklet nem változik, pedig közben is melegítünk!</p>
   <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start"><svg viewBox="0 0 150 230" width="150" height="230" data-s></svg>
   <div style="flex:1;min-width:260px"><canvas width="440" height="250" style="width:100%" data-g></canvas></div></div>
   <div class="row"><button class="btn btn--sm" data-go>Melegítés</button><button class="btn btn--sm btn--ghost" data-re>Újra</button><span class="readout" data-out></span></div>`;
  const $ = s => el.querySelector(s), S = $("[data-s]"), ctx = sharpCanvas($("[data-g]"), 440, 250), TM = 26;
  let t = 0, run = false;
  function draw() {
    const { T, txt, st } = at(t), ink = css("--ink");
    const ice = t < 8 ? 1 - Math.max(0, (t - 2) / 6) : 0, water = t < 18 ? Math.min(1, Math.max(0, (t - 2) / 6)) : 1 - (t - 18) / 8 * .6;
    let bubbles = ""; if (t > 18) for (let i = 0; i < 6; i++) bubbles += `<circle cx="${40 + ((i * 37 + t * 40) % 70)}" cy="${190 - ((i * 23 + t * 60) % 60)}" r="3" fill="#fff" stroke="#5aa0ff"/>`;
    S.innerHTML = `<path d="M25 110 v90 q0 10 10 10 h80 q10 0 10 -10 v-90" fill="none" stroke="${ink}" stroke-width="3"/>
      <rect x="27" y="${208 - water * 70}" width="96" height="${water * 70}" fill="#5aa0ff" opacity=".55"/>
      ${ice > 0 ? `<rect x="${55 - ice * 15}" y="${195 - ice * 40}" width="${30 + ice * 30}" height="${ice * 40 + 10}" rx="4" fill="#e3f3ff" stroke="#7fb2ff" stroke-width="2"/>` : ""}${bubbles}
      ${t > 18 ? `<path d="M50 100 q10 -20 0 -40 M75 100 q10 -20 0 -40 M100 100 q10 -20 0 -40" stroke="${css("--ink-3")}" stroke-width="3" fill="none" opacity=".6"/>` : ""}
      <path d="M60 222 q8 -16 0 -26 q14 8 10 26z" fill="#ff7a1f"/><rect x="100" y="20" width="10" height="90" rx="5" fill="none" stroke="${ink}"/><rect x="102" y="${80 - T * 0.55}" width="6" height="${30 + T * 0.55}" fill="#d92d20"/>`;
    const W = 440, H = 250, x0 = 46, y0 = 220, gw = 380, gh = 190, Y = v => y0 - (v + 20) / 130 * gh, X = s => x0 + s / TM * gw;
    ctx.clearRect(0, 0, W, H); ctx.font = "11px sans-serif";
    for (let v = -20; v <= 110; v += 20) { ctx.strokeStyle = v === 0 || v === 100 ? css("--ink-3") : css("--hair"); ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x0 + gw, Y(v)); ctx.stroke(); ctx.fillStyle = css("--ink-2"); ctx.fillText(v, 12, Y(v) + 4); }
    for (let s = 0; s <= TM; s += 2) { ctx.fillStyle = css("--ink-2"); ctx.fillText(s, X(s) - 4, y0 + 15); }
    ctx.fillStyle = css("--ink"); ctx.fillText("t (°C)", 4, 14); ctx.fillText("idő (perc)", x0 + gw - 56, y0 + 30);
    ctx.strokeStyle = "#d92d20"; ctx.lineWidth = 3; ctx.beginPath(); for (let s = 0; s <= t + 1e-9; s += .1) { const v = at(s).T; s ? ctx.lineTo(X(s), Y(v)) : ctx.moveTo(X(s), Y(v)); } ctx.stroke(); ctx.lineWidth = 1;
    if (t > 2.5) { ctx.fillStyle = css("--electric"); ctx.fillText("olvadás (0 °C)", X(3), Y(0) - 6); }
    if (t > 18.5) { ctx.fillStyle = css("--electric"); ctx.fillText("forrás (100 °C)", X(19), Y(100) - 6); }
    $("[data-out]").innerHTML = `${hu(t, 1)}. perc · <b>${hu(T, 0)} °C</b> · ${txt} · halmazállapot: ${st}`;
  }
  animateWhileVisible(el, dt => { if (!run) return; t = Math.min(TM, t + dt * 2); if (t >= TM) run = false; draw(); });
  $("[data-go]").onclick = () => { if (t >= TM) t = 0; run = !run; $("[data-go]").textContent = run ? "Szünet" : "Melegítés"; };
  $("[data-re]").onclick = () => { run = false; t = 0; $("[data-go]").textContent = "Melegítés"; draw(); };
  draw();
}
