/** Kötélhúzás: egy egyenes mentén ható erők eredője. */
import { animateWhileVisible } from "../core/lifecycle.js";

export default function erok(el) {
  el.innerHTML = `<h3>Kötélhúzás: az eredő erő</h3><p class="small">Állítsd be a két csapat erejét! Ha ellentétes irányba húznak, az eredő a <b>különbség</b>, és a nagyobbik irányába mutat. Ha egy irányba húznak, az eredő az <b>összeg</b>.</p>
   <div class="row"><label><input type="radio" name="eM" value="ell" checked> ellentétes irányban</label><label><input type="radio" name="eM" value="az"> azonos irányban</label></div>
   <div class="row"><label>Kék <input id="e1" type="range" min="0" max="600" step="50" value="400"> <span class="readout" id="e1o"></span></label>
   <label>Piros <input id="e2" type="range" min="0" max="600" step="50" value="300"> <span class="readout" id="e2o"></span></label></div>
   <svg viewBox="0 0 440 190" width="440" height="190" id="eS"></svg><div class="readout" id="eOut"></div>`;
  const S = el.querySelector("#eS"); let pos = 0;
  el.querySelectorAll('input[name="eM"]').forEach(r => r.name = "eM" + Math.random().toString(36).slice(2, 7));
  const st = () => { const F1 = +el.querySelector("#e1").value, F2 = +el.querySelector("#e2").value, same = el.querySelector('input[value="az"]').checked; return { F1, F2, same, R: same ? F1 + F2 : F1 - F2 }; };
  const arrow = (x, y, len, col) => Math.abs(len) < 1 ? "" : `<line x1="${x}" y1="${y}" x2="${x + len}" y2="${y}" stroke="${col}" stroke-width="5"/><path d="M${x + len} ${y - 7}L${x + len + Math.sign(len) * 11} ${y}L${x + len} ${y + 7}z" fill="${col}"/>`;
  const person = (x, col) => `<g transform="translate(${x} 0)"><circle cx="0" cy="52" r="8" fill="${col}"/><line x1="0" y1="60" x2="0" y2="84" stroke="${col}" stroke-width="5"/><line x1="0" y1="84" x2="-8" y2="104" stroke="${col}" stroke-width="4"/><line x1="0" y1="84" x2="8" y2="104" stroke="${col}" stroke-width="4"/></g>`;
  function draw(){
    const s = st(), k = .25, c = 220 + pos; el.querySelector("#e1o").textContent = s.F1 + " N"; el.querySelector("#e2o").textContent = s.F2 + " N";
    let g = `<line x1="0" y1="106" x2="440" y2="106" stroke="var(--line)" stroke-width="2"/><line x1="220" y1="40" x2="220" y2="110" stroke="var(--ink-soft)" stroke-dasharray="4 3"/>`;
    if (!s.same){
      g += `<line x1="${c - 150}" y1="70" x2="${c + 150}" y2="70" stroke="#a0784f" stroke-width="3"/><circle cx="${c}" cy="70" r="5" fill="var(--margin)"/>`;
      g += person(c - 120, "#2f6be0") + person(c - 95, "#2f6be0") + person(c + 95, "#d9534f") + person(c + 120, "#d9534f");
      g += arrow(c, 130, -s.F1 * k, "#2f6be0") + arrow(c, 148, s.F2 * k, "#d9534f") + arrow(c, 172, -s.R * k, "var(--ok)");
    } else {
      g += `<rect x="${c + 10}" y="66" width="60" height="30" rx="4" fill="#a0784f"/><circle cx="${c + 24}" cy="100" r="7" fill="#444"/><circle cx="${c + 56}" cy="100" r="7" fill="#444"/>`;
      g += `<line x1="${c + 10}" y1="78" x2="${c - 110}" y2="78" stroke="#a0784f" stroke-width="3"/>` + person(c - 70, "#2f6be0") + person(c - 110, "#d9534f");
      g += arrow(c, 130, -s.F1 * k, "#2f6be0") + arrow(c, 148, -s.F2 * k, "#d9534f") + arrow(c, 172, -s.R * k, "var(--ok)");
    }
    g += `<text x="6" y="176" font-size="11" fill="var(--ok)">eredő</text>`;
    S.innerHTML = g;
    const R = Math.abs(s.R);
    el.querySelector("#eOut").innerHTML = s.same ? `R = F₁ + F₂ = ${s.F1} N + ${s.F2} N = <b>${R} N</b>, balra – a kocsi balra mozdul.`
      : R === 0 ? `R = ${s.F1} N − ${s.F2} N = <b>0 N</b> – az erők kiegyenlítik egymást, a kötél nem mozdul (egyensúly).`
      : `R = ${Math.max(s.F1, s.F2)} N − ${Math.min(s.F1, s.F2)} N = <b>${R} N</b>, ${s.R > 0 ? "balra (a kék csapat felé)" : "jobbra (a piros csapat felé)"}.`;
  }
  animateWhileVisible(el, dt => { const s = st(); pos = Math.max(-90, Math.min(90, pos - Math.sign(s.R) * Math.min(60, Math.abs(s.R) / 5) * dt)); draw(); });
  el.querySelectorAll("input").forEach(i => i.oninput = () => { pos = 0; draw(); });
  draw();
}
