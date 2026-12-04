/** Súrlódás: hasáb húzása különböző felületeken, terheléssel, görgőkkel. */
import { hu } from "./_helpers.js";
import { animateWhileVisible } from "../core/lifecycle.js";

export default function surlodas(el) {
  const SURF = [["jég", .08, "#cfe8f7"], ["fa asztal", .35, "#d9b88a"], ["szőnyeg", .55, "#b56b6b"], ["csiszolópapír", .75, "#8f8676"]];
  el.innerHTML = `<h3>Húzd meg a hasábot!</h3><p class="small">Növeld lassan a húzóerőt! Amíg a hasáb áll, a <b>tapadási súrlódás</b> pont akkora, mint a húzóerő. Ha elindul, a <b>csúszási súrlódás</b> hat rá. Próbáld ki más felületen, nagyobb terheléssel és görgőkkel is!</p>
   <svg viewBox="0 0 440 150" width="440" height="150" id="fS"></svg>
   <div class="row"><label>Felület <select id="fSu">${SURF.map((s, i) => `<option value="${i}" ${i === 1 ? "selected" : ""}>${s[0]}</option>`).join("")}</select></label>
   <label>Terhelés <select id="fN"><option value="5">1 hasáb (5 N)</option><option value="10">2 hasáb (10 N)</option><option value="15">3 hasáb (15 N)</option></select></label>
   <label><input type="checkbox" id="fR"> görgőkön</label></div>
   <div class="row"><label>Húzóerő <input id="fF" type="range" min="0" max="12" step="0.1" value="0" style="width:200px"> <span class="readout" id="fFo"></span></label><button class="btn btn--sm btn--ghost" id="fRe">Vissza</button></div>
   <div class="readout" id="fOut" style="min-height:2.6em"></div>`;
  const S = el.querySelector("#fS"); let x = 60;
  function state(){
    const su = SURF[+el.querySelector("#fSu").value], G = +el.querySelector("#fN").value, roll = el.querySelector("#fR").checked, F = +el.querySelector("#fF").value;
    const mu = roll ? .02 : su[1], Fmax = mu * G, Fk = mu * .8 * G; return { su, G, roll, F, Fmax, Fk, moving: F > Fmax };
  }
  function draw(){
    const s = state(), n = s.G / 5; el.querySelector("#fFo").textContent = hu(s.F, 1) + " N";
    const by = s.roll ? -12 : 0;
    let blocks = ""; for (let i = 0; i < n; i++) blocks += `<rect x="${x}" y="${82 - i * 26 + by}" width="70" height="25" rx="2" fill="#a0784f" stroke="#5e4529"/>`;
    const wheels = s.roll ? `<circle cx="${x + 14}" cy="101" r="7" fill="#444"/><circle cx="${x + 56}" cy="101" r="7" fill="#444"/>` : "";
    const fr = s.moving ? s.Fk : s.F, aw = 6 * fr;
    S.innerHTML = `<defs><marker id="fa" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="var(--margin)"/></marker></defs>
      <rect x="0" y="108" width="440" height="40" fill="${s.su[2]}"/>${blocks}${wheels}
      <line x1="${x + 70}" y1="${95 + by}" x2="${x + 120}" y2="${95 + by}" stroke="var(--ink)" stroke-width="2"/>
      <g transform="translate(${x + 120} ${85 + by})"><rect width="60" height="20" rx="6" fill="#f4f4f4" stroke="var(--ink-soft)"/><text x="30" y="14" font-size="11" text-anchor="middle" fill="#222">${hu(s.F, 1)} N</text></g>
      ${fr > 0.05 ? `<line x1="${x + 35}" y1="128" x2="${x + 35 - aw}" y2="128" stroke="var(--margin)" stroke-width="4" marker-end="url(#fa)"/>` : ""}`;
    el.querySelector("#fOut").innerHTML = s.F === 0 ? "Nem húzod: nincs súrlódási erő sem." : !s.moving
      ? `A hasáb <b>áll</b>. A tapadási súrlódási erő ${hu(s.F, 1)} N, éppen ellentart a húzásnak. (Legfeljebb ${hu(s.Fmax, 1)} N-ig bírja.)`
      : `A hasáb <b>csúszik</b>! A csúszási súrlódási erő ${hu(s.Fk, 1)} N – kisebb, mint amennyi az elindításhoz kellett (${hu(s.Fmax, 1)} N). A piros nyíl a súrlódási erő.`;
  }
  animateWhileVisible(el, dt => { const s = state(); if (s.moving){ x += (s.F - s.Fk + 1) * 30 * dt; if (x > 250) x = 60; } draw(); });
  el.querySelectorAll("select,input").forEach(i => i.oninput = draw);
  el.querySelector("#fRe").onclick = () => { el.querySelector("#fF").value = 0; x = 60; draw(); };
  draw();
}
