/** Erőnyíl rajzolása rácson: nagyság, irány, irányítás; feladatokkal. */
import { hu } from "./_helpers.js";

export default function eroabra(el) {
  const N = 12, S = 28, O = 14;
  el.innerHTML = `<h3>Rajzold meg az erőt!</h3><p class="small">A piros pont a <b>támadáspont</b>. Kattints oda, ahol a nyíl hegye legyen. Lépték: <b>1 négyzet = <span id="eSc">10</span> N</b>.</p>
   <svg viewBox="0 0 ${N * S + 2 * O} ${8 * S + 2 * O}" width="${N * S + 2 * O}" style="background:var(--paper);touch-action:none;cursor:crosshair"></svg>
   <div class="readout" id="eOut">Kattints a rácsra!</div>
   <div class="row"><button class="btn btn--sm btn--ghost" id="eTask">Kérek feladatot</button><label class="small">Lépték <select id="eSel"><option>5</option><option selected>10</option><option>20</option><option>50</option></select> N / négyzet</label></div>`;
  const svg = el.querySelector("svg"), out = el.querySelector("#eOut"), P = [4, 4]; let tip = null, task = null, sc = 10;
  const dirName = (dx, dy) => dx && dy ? "ferde" : dx ? "vízszintes" : "függőleges";
  const senseName = (dx, dy) => dx && dy ? (dy < 0 ? "fölfelé " : "lefelé ") + (dx > 0 ? "jobbra" : "balra") : dx ? (dx > 0 ? "jobbra" : "balra") : (dy < 0 ? "fölfelé" : "lefelé");
  function draw(){
    let g = ""; for (let i = 0; i <= N; i++) g += `<line x1="${O + i * S}" y1="${O}" x2="${O + i * S}" y2="${O + 8 * S}" stroke="var(--line)"/>`;
    for (let j = 0; j <= 8; j++) g += `<line x1="${O}" y1="${O + j * S}" x2="${O + N * S}" y2="${O + j * S}" stroke="var(--line)"/>`;
    g += `<defs><marker id="eh" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--blue)"/></marker></defs>`;
    g += `<rect x="${O + 2 * S}" y="${O + 3 * S}" width="${4 * S}" height="${2 * S}" fill="var(--blue-soft)" stroke="var(--blue)" rx="4" opacity=".7"/>`;
    if (tip) g += `<line x1="${O + P[0] * S}" y1="${O + P[1] * S}" x2="${O + tip[0] * S}" y2="${O + tip[1] * S}" stroke="var(--blue)" stroke-width="4" marker-end="url(#eh)"/>`;
    g += `<circle cx="${O + P[0] * S}" cy="${O + P[1] * S}" r="6" fill="var(--margin)"/>`;
    svg.innerHTML = g;
  }
  function pick(ev){
    const r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal, x = Math.round(((ev.clientX - r.left) * vb.width / r.width - O) / S), y = Math.round(((ev.clientY - r.top) * vb.height / r.height - O) / S);
    if (x < 0 || x > N || y < 0 || y > 8 || (x === P[0] && y === P[1])) return;
    tip = [x, y]; draw();
    const dx = x - P[0], dy = y - P[1], F = Math.hypot(dx, dy) * sc, straight = !dx || !dy;
    let s = `Nagyság: ${straight ? "" : "kb. "}${hu(F, 1)} N · Irány: ${dirName(dx, dy)} · Irányítás: ${senseName(dx, dy)}`;
    if (task){ const ok = straight && Math.abs(F - task.F) < 1e-6 && dirName(dx, dy) === task.d && senseName(dx, dy) === task.s;
      s = (ok ? "Ügyes! ✓ " : "Még nem jó. ") + s + (ok ? "" : ` – a feladat: ${task.F} N, ${task.d}, ${task.s}.`); if (ok) task = null; }
    out.textContent = s;
  }
  svg.addEventListener("pointerdown", pick);
  el.querySelector("#eSel").onchange = e => { sc = +e.target.value; el.querySelector("#eSc").textContent = sc; tip = null; task = null; draw(); out.textContent = "Kattints a rácsra!"; };
  el.querySelector("#eTask").onclick = () => {
    const opts = [["vízszintes", "jobbra", 8], ["vízszintes", "balra", 4], ["függőleges", "fölfelé", 4], ["függőleges", "lefelé", 4]];
    const o = opts[Math.floor(Math.random() * 4)], n = 1 + Math.floor(Math.random() * o[2]);
    task = { F: n * sc, d: o[0], s: o[1] }; tip = null; draw(); out.textContent = `Rajzolj egy ${task.F} N nagyságú, ${task.d} irányú, ${task.s} mutató erőt!`;
  };
  draw();
}
