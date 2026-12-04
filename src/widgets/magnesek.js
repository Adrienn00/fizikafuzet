/** Mágnesek kölcsönhatása: két rúdmágnes vonzza vagy taszítja egymást; mit vonz a mágnes? Tanterv: mágnesek, kölcsönhatásuk, mágneses pólusok. */
import { css } from "./_helpers.js";
import { animateWhileVisible } from "../core/lifecycle.js";

const TARGY = [["vasszög", true, "#8e98a8"], ["acél gemkapocs", true, "#b8c0cc"], ["nikkel érme", true, "#c9ced6"], ["rézdrót", false, "#c87a3a"], ["alumíniumfólia", false, "#dfe3e8"], ["fa ceruza", false, "#d9b88a"], ["műanyag kupak", false, "#2f6be0"], ["üveggolyó", false, "#9fd3d0"]];

export default function magnesek(el) {
  el.innerHTML = `<h3>Vonzza vagy taszítja?</h3><p class="small">Fordítsd meg a jobb oldali mágnest, vagy tegyél helyette egy tárgyat, és figyeld, mi történik! (É = északi pólus, piros; D = déli pólus, kék)</p>
   <div class="row"><button class="btn btn--sm" data-flip>A jobb mágnes megfordítása</button><label>Mágnes helyett: <select data-t><option value="">– mágnes –</option>${TARGY.map((t, i) => `<option value="${i}">${t[0]}</option>`).join("")}</select></label><button class="btn btn--sm btn--ghost" data-re>Újra</button></div>
   <svg viewBox="0 0 520 170" width="520" height="170" data-s></svg><div class="readout" data-out></div>`;
  const $ = s => el.querySelector(s), S = $("[data-s]");
  let flip = false, x = 330, v = 0;
  const bar = (x0, nLeft) => `<g transform="translate(${x0} 70)"><rect x="0" y="0" width="70" height="34" fill="${nLeft ? "#d92d20" : "#2747ff"}"/><rect x="70" y="0" width="70" height="34" fill="${nLeft ? "#2747ff" : "#d92d20"}"/><rect width="140" height="34" fill="none" stroke="#111" stroke-width="2"/>
    <text x="35" y="23" fill="#fff" font-size="16" font-weight="bold" text-anchor="middle">${nLeft ? "É" : "D"}</text><text x="105" y="23" fill="#fff" font-size="16" font-weight="bold" text-anchor="middle">${nLeft ? "D" : "É"}</text></g>`;
  function state() {
    const t = $("[data-t]").value;
    if (t !== "") { const [nev, vonz] = TARGY[+t]; return { force: vonz ? -1 : 0, txt: vonz ? `A mágnes vonzza: a(z) ${nev} vasból, nikkelből vagy acélból van.` : `Nem történik semmi: a(z) ${nev} anyagát a mágnes nem vonzza.` }; }
    // bal mágnes: É–D (jobb vége D). Jobb mágnes bal vége: flip ? D : É
    const right = flip ? "D" : "É";
    return right === "É" ? { force: -1, txt: "A bal mágnes D pólusa és a jobb mágnes É pólusa közel van: <b>a különböző pólusok vonzzák egymást</b>." } : { force: 1, txt: "Két D pólus néz egymással szembe: <b>az azonos pólusok taszítják egymást</b>." };
  }
  function draw() {
    const st = state(), t = $("[data-t]").value;
    let right;
    if (t === "") right = bar(x, !flip);
    else { const [nev, , col] = TARGY[+t]; right = `<g transform="translate(${x} 72)"><rect width="70" height="30" rx="6" fill="${col}" stroke="#111" stroke-width="2"/><text x="35" y="52" font-size="12" text-anchor="middle" fill="${css("--ink")}">${nev}</text></g>`; }
    S.innerHTML = `<line x1="0" y1="140" x2="520" y2="140" stroke="${css("--hair")}" stroke-width="2"/>` + bar(40, true) + right;
    $("[data-out]").innerHTML = st.txt;
  }
  animateWhileVisible(el, dt => {
    const st = state(), gap = x - 180;
    if (st.force < 0 && gap > 2) { v += 900 / Math.max(gap, 10) * dt; x = Math.max(182, x - v * dt * 20); }
    else if (st.force > 0 && x < 370) { v += 900 / Math.max(gap, 10) * dt; x = Math.min(370, x + v * dt * 20); }
    else v = 0;
    draw();
  });
  const reset = () => { x = 330; v = 0; draw(); };
  $("[data-flip]").onclick = () => { flip = !flip; $("[data-t]").value = ""; reset(); };
  $("[data-t]").onchange = reset; $("[data-re]").onclick = reset;
  reset();
}
