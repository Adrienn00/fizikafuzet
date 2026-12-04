/** Az erő hatásai: négy animált jelenet (dinamikus/sztatikus, érintkezéses/távolhatás). */

export default function hatasok(el) {
  el.innerHTML = `<h3>Az erő hatásai</h3><p class="small">Válassz egy jelenetet! Figyeld meg, mi változik: a test <b>mozgásállapota</b> vagy az <b>alakja</b>? Érintkeznek-e a testek?</p>
   <svg viewBox="0 0 440 170" width="440" height="170" style="background:var(--paper)"><line x1="0" y1="150" x2="440" y2="150" stroke="var(--ink-soft)" stroke-width="2"/><g id="hS"></g></svg>
   <div class="row"><button class="btn btn--sm btn--ghost" data-s="0">Megrúgom a labdát</button><button class="btn btn--sm btn--ghost" data-s="1">Elkapom a labdát</button>
   <button class="btn btn--sm btn--ghost" data-s="2">Összenyomom a gyurmát</button><button class="btn btn--sm btn--ghost" data-s="3">Mágnes és vasgolyó</button></div>
   <div class="readout" id="hOut" style="min-height:3em">Válassz egy jelenetet!</div>`;
  const g = el.querySelector("#hS"), out = el.querySelector("#hOut"); let raf = 0;
  const foot = x => `<g transform="translate(${x} 0)"><rect x="-38" y="112" width="34" height="34" rx="8" fill="#5a6b8c"/><rect x="-30" y="40" width="16" height="78" fill="#7b8db0"/></g>`;
  const hand = x => `<g transform="translate(${x} 0)"><rect x="0" y="105" width="40" height="22" rx="10" fill="#e8b48f"/><rect x="34" y="100" width="60" height="16" rx="6" fill="#4a7bd0"/></g>`;
  const play = (dur, frame, done) => { cancelAnimationFrame(raf); const t0 = performance.now(); const f = now => { const k = Math.min(1, (now - t0) / dur); frame(k); if (k < 1) raf = requestAnimationFrame(f); else if (done) done(); }; raf = requestAnimationFrame(f); };
  const ball = (x, y) => `<circle cx="${x}" cy="${y}" r="17" fill="#f2f2f2" stroke="var(--ink)" stroke-width="2"/><path d="M${x - 8} ${y - 6}l8 -5 8 5 -3 9h-10z" fill="var(--ink)"/>`;
  const S = [
    () => play(1600, k => { const kick = Math.min(1, k * 4), bx = k < .25 ? 120 : 120 + (k - .25) / .75 * 280; g.innerHTML = foot(60 + kick * 40) + ball(bx, 132); },
        () => out.innerHTML = "<b>Dinamikus hatás:</b> a labda nyugalomból mozgásba jött – megváltozott a mozgásállapota. A láb és a labda <b>érintkezett</b>."),
    () => play(1500, k => { const bx = k < .6 ? 40 + k / .6 * 260 : 300, by = k < .6 ? 132 - Math.sin(k / .6 * Math.PI) * 40 : 116; g.innerHTML = hand(310) + ball(bx, by); },
        () => out.innerHTML = "<b>Dinamikus hatás:</b> a repülő labda megállt – megváltozott a mozgásállapota (a sebessége nullára csökkent). <b>Érintkezéses</b> kölcsönhatás."),
    () => play(1400, k => { const p = Math.min(1, k * 1.6), h = 46 - 26 * p, w = 60 + 36 * p;
        g.innerHTML = `<ellipse cx="220" cy="${150 - h / 2}" rx="${w / 2}" ry="${h / 2}" fill="#e26d8f"/><g transform="translate(0 ${46 - h})"><rect x="185" y="56" width="70" height="40" rx="12" fill="#e8b48f"/><text x="220" y="50" font-size="13" text-anchor="middle" fill="var(--ink-soft)">nyomom ↓</text></g>`; },
        () => out.innerHTML = "<b>Sztatikus hatás:</b> a gyurma nem mozdult el, de <b>megváltozott az alakja</b> (alakváltozás). Érintkezéses kölcsönhatás."),
    () => play(1800, k => { const bx = 120 + 190 * k * k;
        g.innerHTML = `<defs><marker id="hAr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="var(--blue)"/></marker></defs>
          <g transform="translate(330 96)"><path d="M0 0h60v54h-20v-34h-20v34h-20z" fill="#d9534f"/><rect x="0" y="40" width="20" height="14" fill="#c8ccd4"/><rect x="40" y="40" width="20" height="14" fill="#c8ccd4"/></g>
          <circle cx="${bx}" cy="138" r="12" fill="#8e98a8" stroke="var(--ink)"/>${k > .1 && k < .95 ? `<line x1="${bx + 16}" y1="138" x2="${bx + 40}" y2="138" stroke="var(--blue)" stroke-width="3" marker-end="url(#hAr)"/>` : ""}`; },
        () => out.innerHTML = "<b>Dinamikus hatás</b> – <b>érintkezés nélkül!</b> A mágnes távolról is vonzza a vasgolyót. Ilyen távolhatás a gravitáció (a Föld vonzása) is."),
  ];
  el.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { out.textContent = "…"; S[+b.dataset.s](); });
  g.innerHTML = foot(60) + ball(120, 132);
}
