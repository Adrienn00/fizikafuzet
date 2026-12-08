/** Koordináta-játék: kattintásra megmutatja a pont koordinátáit, vagy feladatot ad. */

export default function koord(el) {
  el.innerHTML = `<h3>Koordináta-játék</h3><p class="small">Kattints a rácsra: megmutatja a pont koordinátáit. Vagy kérj feladatot, és jelöld be a pontot!</p>
   <svg viewBox="0 0 300 300" width="300" height="300" style="background:var(--paper);touch-action:manipulation"></svg>
   <div class="row"><span class="readout" id="kOut">Kattints a rácsra!</span><button class="btn btn--sm btn--ghost" id="kTask">Kérek feladatot</button></div>`;
  const svg = el.querySelector("svg"), S = 30, O = 30; let target = null;
  let g = ""; for (let i = 0; i <= 8; i++){ g += `<line x1="${O+i*S}" y1="${O}" x2="${O+i*S}" y2="${O+8*S}" stroke="var(--line)"/><line x1="${O}" y1="${O+i*S}" x2="${O+8*S}" y2="${O+i*S}" stroke="var(--line)"/>`;
    g += `<text x="${O+i*S}" y="${O+8*S+16}" text-anchor="middle" font-size="11" fill="var(--ink-soft)">${i}</text><text x="${O-10}" y="${O+(8-i)*S+4}" text-anchor="middle" font-size="11" fill="var(--ink-soft)">${i}</text>`; }
  g += `<line x1="${O}" y1="${O+8*S}" x2="${O+8*S+10}" y2="${O+8*S}" stroke="var(--ink)" stroke-width="2"/><line x1="${O}" y1="${O+8*S}" x2="${O}" y2="${O-10}" stroke="var(--ink)" stroke-width="2"/>
    <text x="${O+8*S+12}" y="${O+8*S+4}" font-size="12" fill="var(--ink)">x</text><text x="${O+4}" y="${O-12}" font-size="12" fill="var(--ink)">y</text><g id="kPts"></g>`;
  svg.innerHTML = g; const pts = svg.querySelector("#kPts"), out = el.querySelector("#kOut");
  svg.addEventListener("click", ev => {
    const r = svg.getBoundingClientRect(), x = Math.round(((ev.clientX - r.left) * 300 / r.width - O) / S), y = Math.round((O + 8*S - (ev.clientY - r.top) * 300 / r.height) / S);
    if (x < 0 || x > 8 || y < 0 || y > 8) return;
    pts.innerHTML = `<line x1="${O+x*S}" y1="${O+8*S}" x2="${O+x*S}" y2="${O+(8-y)*S}" stroke="var(--blue)" stroke-dasharray="4 3"/><line x1="${O}" y1="${O+(8-y)*S}" x2="${O+x*S}" y2="${O+(8-y)*S}" stroke="var(--blue)" stroke-dasharray="4 3"/><circle cx="${O+x*S}" cy="${O+(8-y)*S}" r="6" fill="var(--margin)"/>`;
    if (target){ const ok = x === target[0] && y === target[1]; out.innerHTML = ok ? `Ügyes! ${target[2]}(${x}, ${y}) ✓` : `Ez a (${x}, ${y}) pont. A(z) ${target[2]} pont koordinátái: (${target[0]}, ${target[1]}). Próbáld újra!`; if (ok) target = null; }
    else out.textContent = `Ez a pont: (${x}, ${y}) – ${x} egységre van az y tengelytől, ${y} egységre az x tengelytől.`;
  });
  el.querySelector("#kTask").onclick = () => { target = [1 + Math.floor(Math.random()*7), 1 + Math.floor(Math.random()*7), "KSFAPQR"[Math.floor(Math.random()*7)]]; pts.innerHTML = ""; out.textContent = `Jelöld be a(z) ${target[2]}(${target[0]}, ${target[1]}) pontot!`; };
}
