/** Súly különböző égitesteken: G = m · g oszlopdiagramon. */
import { hu } from "./_helpers.js";

export default function suly(el) {
  const B = [["Föld", 9.8, "#2f6be0"], ["Hold", 1.6, "#9aa5b1"], ["Mars", 3.7, "#d9534f"], ["Vénusz", 8.9, "#e0b84a"], ["Jupiter", 24.8, "#c8a165"]];
  el.innerHTML = `<h3>Mennyi a súlyod a Holdon?</h3><p class="small">A tömeg mindenhol ugyanannyi. A súly attól függ, mennyire vonzza a testet az égitest: <b>G = m · g</b>.</p>
   <div class="row"><label>Tömeg <input id="gM" type="range" min="1" max="80" value="40"> <span class="readout" id="gMo"></span></label></div>
   <svg viewBox="0 0 440 225" width="440" height="225" id="gS"></svg><div class="readout" id="gOut"></div>`;
  const S = el.querySelector("#gS");
  function draw(){
    const m = +el.querySelector("#gM").value; el.querySelector("#gMo").textContent = m + " kg";
    const maxG = 80 * 24.8; let s = "";
    B.forEach(([nm, g, col], i) => { const G = m * g, h = Math.max(2, G / maxG * 140), x = 20 + i * 84;
      s += `<circle cx="${x + 30}" cy="188" r="10" fill="${col}"/><text x="${x + 30}" y="206" font-size="12" font-weight="600" text-anchor="middle" fill="var(--ink)">${nm}</text><text x="${x + 30}" y="220" font-size="10" text-anchor="middle" fill="var(--ink-soft)">g = ${hu(g, 1)} N/kg</text>
        <rect x="${x + 12}" y="${172 - h}" width="36" height="${h}" fill="${col}" opacity=".85" rx="3"/><text x="${x + 30}" y="${166 - h}" font-size="12" text-anchor="middle" fill="var(--ink)" font-weight="600">${Math.round(G)} N</text>`; });
    S.innerHTML = s;
    el.querySelector("#gOut").innerHTML = `Tömeg: <b>${m} kg</b> mindenhol. Súly a Földön: ${m} kg · 9,8 N/kg ≈ <b>${Math.round(m * 9.8)} N</b>, a Holdon csak ${m} kg · 1,6 N/kg ≈ <b>${Math.round(m * 1.6)} N</b> – kb. hatodannyi.`;
  }
  el.querySelector("#gM").oninput = draw; draw();
}
