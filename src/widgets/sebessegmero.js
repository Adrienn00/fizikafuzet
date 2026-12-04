/**
 * Sebességmérő (a „Műszerfal” látványtervből): csúszkával vagy egy tárgyra kattintva állítható sebesség,
 * rugózó mutató, élő km/h ↔ m/s átváltás, száguldó autó és összehasonlító csíkok.
 * Tanterv: az átlagsebesség és mértékegységei; km/h ↔ m/s átváltás (÷ 3,6, · 3,6).
 * Stílus: styles/components/widget.css (.smr-…)
 */
import { hu } from "./_helpers.js";

const TARGYAK = [["Csiga", 0.04], ["Gyalogos", 5], ["Bicikli", 20], ["Autó", 90]];
const MAX = 130, ARC = 2 * Math.PI * 128 * (240 / 360);

export default function sebessegmero(el) {
  const ticks = [];
  for (let v = 0; v <= MAX; v += 10) ticks.push(`<g transform="rotate(${-120 + 240 * v / MAX} 150 150)"><line x1="150" y1="44" x2="150" y2="${v % 20 ? 60 : 72}" stroke="currentColor" stroke-width="${v % 20 ? 2 : 4}"/></g>`);
  el.innerHTML = `<h3>Milyen gyors?</h3><p class="small">Húzd a csúszkát, vagy bökj rá egy tárgyra! A mutató, a számok és az autó is együtt mozognak. Figyeld: a km/h-ban kifejezett szám mindig a <b>nagyobb</b> – km/h-ból m/s-ba <b>3,6-tal osztunk</b>.</p>
    <div class="smr">
      <div class="smr__gauge">
        <svg viewBox="0 0 300 220" role="img" aria-label="Sebességmérő"><path d="M 40 205 A 128 128 0 1 1 260 205" fill="none" stroke="currentColor" stroke-width="22" stroke-linecap="round"/>
          <path data-arc d="M 40 205 A 128 128 0 1 1 260 205" fill="none" stroke="var(--signal)" stroke-width="22" stroke-linecap="round" stroke-dasharray="0 9999"/>
          ${ticks.join("")}
          <g data-needle class="smr__needle"><path d="M150 150 L146 150 L150 50 L154 150 Z" fill="currentColor"/></g>
          <circle cx="150" cy="150" r="14" fill="var(--signal)" stroke="currentColor" stroke-width="4"/></svg>
        <span class="smr__sticker" aria-hidden="true">÷ 3,6</span>
      </div>
      <div class="smr__dash">
        <label class="smr__label" for="smr-r">SEBESSÉG – HÚZD!</label>
        <input id="smr-r" type="range" min="0" max="${MAX}" step="1" value="36">
        <div class="smr__read" aria-live="polite"><span><b data-kmh>36</b> km/h</span><i>=</i><span><b data-ms class="smr__ms">10,0</b> m/s</span></div>
      </div>
    </div>
    <div class="smr__road" aria-hidden="true"><div class="smr__lane" data-lane></div><div class="smr__car" data-car><svg viewBox="0 0 110 60" width="110" height="60"><path d="M6 40 L16 22 Q20 14 32 14 L70 14 Q80 14 86 22 L98 34 L106 36 Q108 46 104 48 L6 48 Z" fill="var(--signal)" stroke="#11110f" stroke-width="3" stroke-linejoin="round"/><path d="M34 19 L68 19 L78 32 L26 32 Z" fill="#cfe0ff" stroke="#11110f" stroke-width="2.5"/><circle cx="28" cy="50" r="9" fill="#11110f"/><circle cx="82" cy="50" r="9" fill="#11110f"/></svg></div></div>
    <p class="smr__label" style="margin-top:18px">KI MENNYIT TESZ MEG 1 MÁSODPERC ALATT?</p>
    <div class="smr__things">${TARGYAK.map(([n, k], i) => `<button type="button" class="smr__thing" data-i="${i}"><span class="smr__tname">${n}</span><span class="smr__tk">${hu(k, k < 1 ? 2 : 0)} km/h</span><span class="smr__tms">${hu(k / 3.6, k < 1 ? 3 : 1)} <small>m/s</small></span></button>`).join("")}</div>
    <div class="smr__bars">${TARGYAK.map(([n, k], i) => `<div class="smr__bar"><span>${n}</span><div><i data-bar="${i}" style="width:${Math.max(1.5, Math.min(100, k / 0.9))}%"></i></div></div>`).join("")}</div>`;
  const $ = s => el.querySelector(s), range = $("#smr-r");
  let picked = -1;
  function set(kmh) {
    const k = Math.max(0, Math.min(MAX, kmh));
    $("[data-needle]").style.transform = `rotate(${-120 + 240 * k / MAX}deg)`;
    $("[data-arc]").setAttribute("stroke-dasharray", `${(ARC * k / MAX).toFixed(1)} 9999`);
    $("[data-kmh]").textContent = hu(kmh, kmh > 0 && kmh < 1 ? 2 : 0);
    $("[data-ms]").textContent = hu(kmh / 3.6, kmh > 0 && kmh < 1 ? 3 : 1);
    const run = kmh > 0.5;
    $("[data-car]").style.animationDuration = run ? Math.max(0.6, 220 / kmh).toFixed(2) + "s" : "999s";
    $("[data-lane]").style.animationDuration = run ? Math.max(0.08, 18 / kmh).toFixed(2) + "s" : "999s";
    $("[data-car]").style.animationPlayState = $("[data-lane]").style.animationPlayState = run ? "running" : "paused";
    el.querySelectorAll(".smr__thing").forEach(b => b.classList.toggle("is-on", +b.dataset.i === picked));
    el.querySelectorAll("[data-bar]").forEach(b => b.classList.toggle("is-on", +b.dataset.bar === picked));
  }
  range.addEventListener("input", () => { picked = -1; set(+range.value); });
  el.querySelectorAll(".smr__thing").forEach(b => b.addEventListener("click", () => { picked = +b.dataset.i; const k = TARGYAK[picked][1]; range.value = Math.round(k); set(k); }));
  set(36);
}
