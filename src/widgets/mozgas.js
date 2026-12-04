/** Mozgásszimulátor: két autó egyenletes mozgása és a távolság–idő grafikon. */
import { sharpCanvas } from "./_helpers.js";

export default function mozgas(el) {
  el.innerHTML = `<h3>Mozgásszimulátor: két autó és a grafikon</h3><p class="small">Állítsd be a sebességeket és az előnyt, majd indítsd el! A grafikon a megtett távolságot mutatja az idő függvényében.</p>
   <div class="row"><label>Piros autó: <input id="m1" type="range" min="0" max="10" value="10"> <span class="readout" id="m1o"></span></label>
   <label>Kék autó: <input id="m2" type="range" min="0" max="10" value="5"> <span class="readout" id="m2o"></span></label>
   <label>Kék előnye: <input id="m3" type="range" min="0" max="40" step="5" value="20"> <span class="readout" id="m3o"></span></label></div>
   <canvas id="mc" width="640" height="360" style="width:100%;border-radius:8px"></canvas>
   <div class="row"><button class="btn btn--sm" id="mGo">Indítás</button><button class="btn btn--sm btn--ghost" id="mRe">Vissza az elejére</button><span class="readout" id="mT"></span></div>`;
  const c = el.querySelector("#mc"), ctx = sharpCanvas(c, 640, 360), T = 8, DMAX = 80; let t = 0, raf = 0, run = false;
  const v1 = () => +el.querySelector("#m1").value, v2 = () => +el.querySelector("#m2").value, d0 = () => +el.querySelector("#m3").value;
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || "#333";
  function draw(){
    const ink = css("--ink"), soft = css("--ink-soft"), line = css("--line"), red = "#d9534f", blue = "#2f6be0";
    ["#m1o", "#m2o", "#m3o"].forEach((s, i) => el.querySelector(s).textContent = [v1() + " m/s", v2() + " m/s", d0() + " m"][i]);
    ctx.clearRect(0, 0, 640, 360);
    // road
    const ry = 40, rx0 = 30, rx1 = 610, sx = (rx1 - rx0) / DMAX;
    ctx.fillStyle = line; ctx.fillRect(rx0, ry - 14, rx1 - rx0, 28);
    ctx.fillStyle = soft; ctx.font = "11px sans-serif"; for (let d = 0; d <= DMAX; d += 10) ctx.fillText(d + " m", rx0 + d*sx - 8, ry + 28);
    const car = (x, y, col) => { ctx.fillStyle = col; ctx.fillRect(x - 12, y - 6, 24, 12); ctx.fillStyle = ink; ctx.fillRect(x - 9, y + 5, 5, 3); ctx.fillRect(x + 4, y + 5, 5, 3); };
    const p1 = Math.min(v1()*t, DMAX), p2 = Math.min(d0() + v2()*t, DMAX);
    car(rx0 + p2*sx, ry - 6, blue); car(rx0 + p1*sx, ry + 6, red);
    // graph
    const gx0 = 60, gy0 = 335, gw = 540, gh = 240, gsx = gw / T, gsy = gh / DMAX;
    ctx.strokeStyle = line; ctx.lineWidth = 1; ctx.fillStyle = soft;
    for (let s = 0; s <= T; s++){ ctx.beginPath(); ctx.moveTo(gx0 + s*gsx, gy0); ctx.lineTo(gx0 + s*gsx, gy0 - gh); ctx.stroke(); ctx.fillText(s, gx0 + s*gsx - 3, gy0 + 14); }
    for (let d = 0; d <= DMAX; d += 20){ ctx.beginPath(); ctx.moveTo(gx0, gy0 - d*gsy); ctx.lineTo(gx0 + gw, gy0 - d*gsy); ctx.stroke(); ctx.fillText(d, gx0 - 22, gy0 - d*gsy + 4); }
    ctx.fillStyle = ink; ctx.fillText("t (s)", gx0 + gw - 20, gy0 + 28); ctx.fillText("d (m)", gx0 - 40, gy0 - gh - 8);
    const plot = (f, col) => { ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); for (let s = 0; s <= t + 1e-9; s += 0.05){ const d = Math.min(f(s), DMAX); const X = gx0 + s*gsx, Y = gy0 - d*gsy; s ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke(); };
    plot(s => v1()*s, red); plot(s => d0() + v2()*s, blue);
    let msg = `t = ${t.toFixed(1)} s · piros: ${p1.toFixed(0)} m · kék: ${p2.toFixed(0)} m`;
    if (v1() > v2() && d0() > 0){ const tm = d0() / (v1() - v2()); if (tm <= t) msg += ` · a piros ${tm.toLocaleString("hu-HU", {maximumFractionDigits: 1})} s-nál utolérte a kéket, ${ (v1()*tm).toLocaleString("hu-HU", {maximumFractionDigits: 1}) } m-nél`; }
    el.querySelector("#mT").textContent = msg;
  }
  function step(ts0){ let last = performance.now(); const f = now => { if (!run) return; t = Math.min(T, t + (now - last) / 1000); last = now; draw(); if (t < T) raf = requestAnimationFrame(f); else run = false; }; raf = requestAnimationFrame(f); }
  el.querySelector("#mGo").onclick = () => { if (t >= T) t = 0; run = true; step(); };
  el.querySelector("#mRe").onclick = () => { run = false; cancelAnimationFrame(raf); t = 0; draw(); };
  el.querySelectorAll("input").forEach(i => i.oninput = () => { if (!run) draw(); });
  t = 4; draw();
}
