/** Kétkarú mérleg: mérősúlyokkal kell egyensúlyba hozni egy ismeretlen tömeget. */

export default function merleg(el) {
  const W8 = [200, 100, 50, 20, 20, 10, 5];
  el.innerHTML = `<h3>Kétkarú mérleg</h3><p class="small">A bal tányéron egy ismeretlen tömegű test van. Tegyél a jobb tányérra mérősúlyokat (kattints rájuk), amíg a mérleg egyensúlyba nem kerül! Kezdd a nagyobbakkal.</p>
   <svg viewBox="0 0 420 210" width="420" height="210"><polygon points="210,190 196,205 224,205" fill="var(--ink-soft)"/><line x1="210" y1="190" x2="210" y2="60" stroke="var(--ink-soft)" stroke-width="5"/>
   <g id="beam"><line x1="80" y1="60" x2="340" y2="60" stroke="var(--ink)" stroke-width="5"/><g id="panL"><line x1="80" y1="60" x2="80" y2="120" stroke="var(--ink-soft)"/><path d="M40 120 h80 q-6 14 -40 14 q-34 0 -40 -14z" fill="var(--blue-soft)" stroke="var(--blue)"/><rect x="62" y="92" width="36" height="28" rx="4" fill="#8a6bbf"/><text x="80" y="110" text-anchor="middle" font-size="14" fill="#fff">?</text></g>
   <g id="panR"><line x1="340" y1="60" x2="340" y2="120" stroke="var(--ink-soft)"/><path d="M300 120 h80 q-6 14 -40 14 q-34 0 -40 -14z" fill="var(--blue-soft)" stroke="var(--blue)"/><text id="rTxt" x="340" y="112" text-anchor="middle" font-size="13" fill="var(--ink)"></text></g></g>
   <circle cx="210" cy="60" r="5" fill="var(--margin)"/></svg>
   <div class="row" id="wBtns"></div><div class="row"><span class="readout" id="wOut"></span><button class="btn btn--sm btn--ghost" id="wNew">Új test</button></div>`;
  let mass, on;
  const btns = el.querySelector("#wBtns"), beam = el.querySelector("#beam"), out = el.querySelector("#wOut");
  function render(){
    const sum = on.reduce((a, i) => a + W8[i], 0), diff = mass - sum, ang = Math.max(-12, Math.min(12, -diff / 15));
    beam.setAttribute("transform", `rotate(${ang} 210 60)`);
    el.querySelector("#panL").setAttribute("transform", `rotate(${-ang} 80 60)`); el.querySelector("#panR").setAttribute("transform", `rotate(${-ang} 340 60)`);
    el.querySelector("#rTxt").textContent = sum ? sum + " g" : "";
    btns.innerHTML = W8.map((w, i) => `<button class="btn btn--sm ${on.includes(i) ? "" : "btn--ghost"}" data-w="${i}">${w} g</button>`).join("");
    btns.querySelectorAll("button").forEach(b => b.onclick = () => { const i = +b.dataset.w; on = on.includes(i) ? on.filter(x => x !== i) : on.concat(i); render(); });
    out.textContent = diff === 0 ? `Egyensúly! A test tömege ${mass} g = ${(mass/1000).toLocaleString("hu-HU")} kg.` : diff > 0 ? "A bal oldal nehezebb: tegyél még a jobb tányérra." : "A jobb oldal nehezebb: vegyél le egy súlyt.";
  }
  function fresh(){ const sums = []; for (let m = 1; m < 128; m++){ let s = 0; W8.forEach((w, i) => { if (m >> i & 1) s += w; }); sums.push(s); } mass = sums[Math.floor(Math.random()*sums.length)]; on = []; render(); }
  el.querySelector("#wNew").onclick = fresh; fresh();
}
