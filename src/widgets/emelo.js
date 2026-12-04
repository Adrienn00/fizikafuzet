/** Kétkarú emelő (rúd a közepén felfüggesztve): nehezékek a két oldalon, nyomatékok, mérési táblázat. */
import { hu } from "./_helpers.js";

export default function emelo(el) {
  el.innerHTML = `<h3>Az emelő egyensúlya</h3><p class="small">A rúd a közepén forog. Akassz mindkét oldalra 100 g-os nehezékeket (súlyuk 1 N), és told el az akasztókat úgy, hogy a rúd <b>vízszintes</b> legyen! Hasonlítsd össze a két oldal <b>F · b</b> szorzatát (a nyomatékot).</p>
   <svg viewBox="0 0 640 300" style="width:100%;max-width:640px" id="eS"></svg>
   <div class="row" style="flex-wrap:wrap;gap:8px">
     <span class="small"><b>Bal:</b></span><button class="btn btn--sm" data-a="n1+">+ nehezék</button><button class="btn btn--sm btn--ghost" data-a="n1-">−</button><button class="btn btn--sm btn--ghost" data-a="b1-">◀ közelebb</button><button class="btn btn--sm btn--ghost" data-a="b1+">távolabb ▶</button>
   </div>
   <div class="row" style="flex-wrap:wrap;gap:8px">
     <span class="small"><b>Jobb:</b></span><button class="btn btn--sm" data-a="n2+">+ nehezék</button><button class="btn btn--sm btn--ghost" data-a="n2-">−</button><button class="btn btn--sm btn--ghost" data-a="b2-">◀ közelebb</button><button class="btn btn--sm btn--ghost" data-a="b2+">távolabb ▶</button>
     <button class="btn btn--sm btn--ok" id="eRec">Mérés rögzítése</button><button class="btn btn--sm btn--ghost" id="eClr">Táblázat törlése</button>
   </div>
   <div class="readout" id="eOut"></div><div class="tbl"><table id="eT"></table></div>`;
  const S = el.querySelector("#eS"); const st = { n1: 2, n2: 1, b1: 10, b2: 10 }; let pts = [], ang = 0, raf = 0;
  const target = () => { const d = st.n2 * st.b2 - st.n1 * st.b1; return Math.max(-14, Math.min(14, d * 1.2)); };
  function svg() {
    const cx = 320, cy = 110, px = 13, r = ang * Math.PI / 180;
    const hang = (side, n, b, col) => { const x = cx + side * b * px; let w = ""; for (let i = 0; i < n; i++) w += `<rect x="${-13}" y="${36 + i * 15}" width="26" height="13" rx="2" fill="${col}" stroke="#333"/>`;
      const ex = cx + side * b * px * Math.cos(r), ey = cy + side * b * px * Math.sin(r);
      return `<line x1="${ex}" y1="${ey}" x2="${ex}" y2="${ey + 34}" stroke="var(--ink)" stroke-width="2"/><g transform="translate(${ex} ${ey})">${w}</g>`; };
    let ticks = ""; for (let i = -20; i <= 20; i += 2) ticks += `<line x1="${i * px}" y1="-6" x2="${i * px}" y2="${i % 10 ? 0 : 4}" stroke="#333" stroke-width="1"/>` + (i % 10 || !i ? "" : `<text x="${i * px}" y="18" font-size="10" text-anchor="middle" fill="#333">${Math.abs(i)}</text>`);
    S.innerHTML = `<path d="M${cx - 18} 290 L${cx + 18} 290 L${cx + 4} ${cy} L${cx - 4} ${cy} Z" fill="var(--ink-2)"/><rect x="${cx - 90}" y="288" width="180" height="10" fill="var(--ink)"/>
      <g transform="translate(${cx} ${cy}) rotate(${ang})"><rect x="${-20 * px - 8}" y="-6" width="${40 * px + 16}" height="12" rx="3" fill="#e8d3a8" stroke="#6b5a2a"/>${ticks}</g>
      ${hang(-1, st.n1, st.b1, "#5a8be0")}${hang(1, st.n2, st.b2, "#e07a5a")}<circle cx="${cx}" cy="${cy}" r="7" fill="var(--signal)" stroke="var(--ink)" stroke-width="2"/>
      <text x="${cx}" y="60" font-size="13" text-anchor="middle" fill="var(--ink)">${Math.abs(st.n1 * st.b1 - st.n2 * st.b2) ? (st.n1 * st.b1 > st.n2 * st.b2 ? "a bal oldal lefelé forog" : "a jobb oldal lefelé forog") : "egyensúly ✓"}</text>`;
  }
  function anim() { const tg = target(); ang += (tg - ang) * .18; svg(); if (Math.abs(tg - ang) > .05) raf = requestAnimationFrame(anim); else { ang = tg; svg(); raf = 0; } }
  function draw() {
    if (!raf) raf = requestAnimationFrame(anim);
    const M1 = st.n1 * st.b1 / 100, M2 = st.n2 * st.b2 / 100;
    el.querySelector("#eOut").innerHTML = `Bal: F₁ = ${st.n1} N, b₁ = ${st.b1} cm → M₁ = F₁ · b₁ = <b>${hu(M1)} N·m</b> &nbsp;·&nbsp; Jobb: F₂ = ${st.n2} N, b₂ = ${st.b2} cm → M₂ = <b>${hu(M2)} N·m</b>`;
    el.querySelector("#eT").innerHTML = pts.length ? `<tr><th>Mérés</th><th>F₁ (N)</th><th>b₁ (m)</th><th>F₁·b₁ (N·m)</th><th>F₂ (N)</th><th>b₂ (m)</th><th>F₂·b₂ (N·m)</th><th>egyensúly?</th></tr>` +
      pts.map((p, i) => `<tr><td>${i + 1}.</td><td>${p.n1}</td><td>${hu(p.b1 / 100)}</td><td>${hu(p.n1 * p.b1 / 100)}</td><td>${p.n2}</td><td>${hu(p.b2 / 100)}</td><td>${hu(p.n2 * p.b2 / 100)}</td><td>${p.n1 * p.b1 === p.n2 * p.b2 ? "igen" : "nem"}</td></tr>`).join("") : "";
  }
  el.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { const a = b.dataset.a, k = a.slice(0, 2), up = a.endsWith("+");
    if (k[0] === "n") st[k] = Math.max(0, Math.min(8, st[k] + (up ? 1 : -1))); else st[k] = Math.max(2, Math.min(20, st[k] + (up ? 2 : -2))); draw(); });
  el.querySelector("#eRec").onclick = () => { pts.push({ ...st }); draw(); };
  el.querySelector("#eClr").onclick = () => { pts = []; draw(); };
  ang = target(); svg(); draw();
}
