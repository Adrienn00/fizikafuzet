/** Hullámkád: transzverzális / longitudinális hullám, amplitúdó, frekvencia, hullámhossz (v = λ · ν). */
import { hu } from "./_helpers.js";

export default function hullam(el) {
  el.innerHTML = `<h3>Hullám a kötélen</h3><p class="small">Állítsd be a rezgés <b>amplitúdóját</b> és <b>frekvenciáját</b>! A hullám sebessége a kötélen állandó (2 m/s), ezért nagyobb frekvenciánál <b>rövidebb</b> a hullámhossz: λ = v / ν. A piros pont csak fel-le mozog – a hullám energiát szállít, anyagot nem.</p>
   <svg viewBox="0 0 640 220" style="width:100%;max-width:640px" id="hS"></svg>
   <div class="row" style="flex-wrap:wrap;gap:10px"><label class="small">Amplitúdó <input type="range" id="hA" min="10" max="70" value="40"></label>
   <label class="small">Frekvencia <input type="range" id="hN" min="1" max="8" value="2"> </label>
   <label class="small">Fajta <select id="hT"><option value="t">transzverzális</option><option value="l">longitudinális</option></select></label>
   <button class="btn btn--sm btn--ghost" id="hP">Szünet</button></div><div class="readout" id="hO"></div>`;
  const S = el.querySelector("#hS"); let t0 = performance.now(), run = true, tp = 0;
  const px = 100; // 1 m = 100 px, a kötél 6 m
  function frame(now) {
    if (!el.isConnected) return;
    if (run) tp = (now - t0) / 1000;
    const A = +el.querySelector("#hA").value, nu = +el.querySelector("#hN").value / 2, v = 2, lam = v / nu, tr = el.querySelector("#hT").value === "t";
    let s = `<line x1="20" y1="110" x2="620" y2="110" stroke="var(--hair)" stroke-dasharray="4 4"/><rect x="8" y="${tr ? 110 - A * Math.sin(-2 * Math.PI * nu * tp) - 10 : 100}" width="12" height="20" fill="var(--ink)"/>`;
    if (tr) { let d = ""; for (let x = 20; x <= 620; x += 3) { const xm = (x - 20) / px, y = xm > v * tp ? 0 : A * Math.sin(2 * Math.PI * (nu * tp - xm / lam)); d += (x === 20 ? "M" : "L") + x + " " + (110 - y).toFixed(1); } s += `<path d="${d}" fill="none" stroke="var(--electric)" stroke-width="3"/>`;
      const xr = 320, xm = 3, yr = xm > v * tp ? 0 : A * Math.sin(2 * Math.PI * (nu * tp - xm / lam)); s += `<circle cx="${xr}" cy="${110 - yr}" r="7" fill="#d9472b"/>`;
      s += `<line x1="20" y1="200" x2="${20 + lam * px}" y2="200" stroke="#2fa36b" stroke-width="3"/><text x="${24 + lam * px}" y="204" font-size="12" fill="#2fa36b">λ = ${hu(lam)} m</text>`;
    } else { for (let i = 0; i < 60; i++) { const x0 = 20 + i * 10, xm = (x0 - 20) / px, dx = xm > v * tp ? 0 : A * .25 * Math.sin(2 * Math.PI * (nu * tp - xm / lam)); s += `<line x1="${x0 + dx}" y1="80" x2="${x0 + dx}" y2="140" stroke="${i === 30 ? "#d9472b" : "var(--electric)"}" stroke-width="${i === 30 ? 4 : 2}"/>`; } }
    S.innerHTML = s;
    el.querySelector("#hO").innerHTML = `ν = ${hu(nu)} Hz · T = ${hu(1 / nu)} s · λ = v / ν = 2 : ${hu(nu)} = <b>${hu(lam)} m</b> · amplitúdó: ${hu(A / px, 2)} m`;
    requestAnimationFrame(frame);
  }
  el.querySelector("#hP").onclick = e => { run = !run; if (run) t0 = performance.now() - tp * 1000; e.target.textContent = run ? "Szünet" : "Tovább"; };
  ["hN", "hT"].forEach(id => el.querySelector("#" + id).oninput = () => { t0 = performance.now(); tp = 0; });
  requestAnimationFrame(frame);
}
