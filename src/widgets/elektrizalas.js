/** Elektromos feltöltődés: léggömb és haj, papírdarabkák vonzása, két feltöltött léggömb taszítása, elektroszkóp. Tanterv: az elektromos feltöltődés (kísérletileg), az elektromos töltés. */
import { css } from "./_helpers.js";

export default function elektrizalas(el) {
  el.innerHTML = `<h3>Dörzsöld meg a léggömböt!</h3><p class="small">Kattints a lépésekre sorban, és figyeld a töltéseket: a „−” a negatív töltés (elektron), a „+” a pozitív.</p>
   <div class="row"><button class="btn btn--sm" data-a="0">1. Dörzsölés a hajhoz</button><button class="btn btn--sm btn--ghost" data-a="1">2. Közel a papírdarabkákhoz</button><button class="btn btn--sm btn--ghost" data-a="2">3. Két feltöltött léggömb</button><button class="btn btn--sm btn--ghost" data-a="3">4. Elektroszkóp</button></div>
   <svg viewBox="0 0 480 240" width="480" height="240" data-s></svg><div class="readout" data-out style="min-height:3em"></div>`;
  const $ = s => el.querySelector(s), S = $("[data-s]");
  const minus = (x, y) => `<text x="${x}" y="${y}" font-size="15" font-weight="bold" fill="#2747ff" text-anchor="middle">−</text>`;
  const plus = (x, y) => `<text x="${x}" y="${y}" font-size="15" font-weight="bold" fill="#d92d20" text-anchor="middle">+</text>`;
  const balloon = (x, y, charged, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="42" ry="52" fill="#e26d8f" stroke="#111" stroke-width="2"/><path d="M0 52 l-6 10 h12 z" fill="#e26d8f" stroke="#111"/><path d="M0 62 q8 30 -4 60" stroke="#111" fill="none"/>${charged ? [[-20, -20], [0, -30], [20, -15], [-25, 10], [5, 5], [25, 20]].map(([a, b]) => minus(a, b)).join("") : ""}</g>`;
  let raf = 0;
  const anim = (dur, f) => { cancelAnimationFrame(raf); const t0 = performance.now(); const loop = now => { const k = Math.min(1, (now - t0) / dur); f(k); if (k < 1) raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); };
  const STEPS = [
    () => anim(1600, k => {
      const rub = Math.sin(k * Math.PI * 6) * 12;
      S.innerHTML = `<g transform="translate(130 120)"><circle r="36" fill="#e8b48f" stroke="#111" stroke-width="2"/><path d="M-36 -10 q36 -50 72 0" fill="#6b4a2a"/>${k > .5 ? [[-20, -28], [0, -36], [20, -28]].map(([a, b]) => plus(a, b)).join("") : ""}</g>` + balloon(250 + rub, 110, k > .5);
      $("[data-out]").innerHTML = k < .5 ? "Dörzsöljük…" : "A dörzsöléskor elektronok (−) mennek át a hajról a léggömbre. A léggömb <b>negatív</b>, a haj <b>pozitív</b> töltésű lett – mindkettő <b>feltöltődött</b>.";
    }),
    () => anim(1800, k => {
      let bits = ""; for (let i = 0; i < 9; i++) { const x0 = 170 + i * 16, y0 = 220, y = y0 - (k > .3 ? Math.min(1, (k - .3) * 2 + i * .02) * (60 + (i % 3) * 8) : 0); bits += `<rect x="${x0}" y="${y - 5}" width="9" height="6" fill="#f5f5f5" stroke="#555" transform="rotate(${i * 23} ${x0 + 4} ${y - 2})"/>`; }
      S.innerHTML = `<line x1="80" y1="226" x2="420" y2="226" stroke="${css("--hair")}" stroke-width="2"/>` + balloon(240, 80, true) + bits;
      $("[data-out]").innerHTML = "A feltöltött léggömb magához vonzza az apró papírdarabkákat – érintés nélkül!";
    }),
    () => anim(1500, k => {
      const d = 50 + 40 * k;
      S.innerHTML = `<line x1="240" y1="0" x2="${240 - d}" y2="60" stroke="#111"/><line x1="240" y1="0" x2="${240 + d}" y2="60" stroke="#111"/>` + balloon(240 - d - 10, 110, true, 10 * k) + balloon(240 + d + 10, 110, true, -10 * k);
      $("[data-out]").innerHTML = "Két egyformán (negatívan) feltöltött léggömb <b>taszítja</b> egymást. Szabály: az <b>azonos</b> töltések taszítják, a <b>különböző</b> töltések vonzzák egymást.";
    }),
    () => anim(1600, k => {
      const touch = k > .4, a = touch ? Math.min(1, (k - .4) * 3) * 28 : 0;
      S.innerHTML = `<rect x="190" y="90" width="100" height="130" rx="10" fill="none" stroke="#111" stroke-width="2"/><line x1="240" y1="30" x2="240" y2="150" stroke="#8e98a8" stroke-width="5"/><circle cx="240" cy="30" r="12" fill="#c9ced6" stroke="#111" stroke-width="2"/>
        <g transform="translate(240 150) rotate(${a})"><rect x="-3" y="0" width="6" height="50" fill="#e0b84a"/></g><g transform="translate(240 150) rotate(${-a})"><rect x="-3" y="0" width="6" height="50" fill="#e0b84a"/></g>
        ${touch ? minus(225, 185) + minus(255, 185) + minus(240, 60) : ""}<g transform="translate(${touch ? 300 : 360} 20) scale(.6)">${balloon(0, 0, true)}</g>`;
      $("[data-out]").innerHTML = touch ? "Az elektroszkóphoz érintve a töltés átjut a fémlemezkékre. A két lemezke azonos töltésű lett, ezért <b>szétnyílnak</b> – az elektroszkóp így jelzi a töltést." : "Ez az elektroszkóp: két könnyű fémlemezke egy fémrúd végén…";
    }),
  ];
  el.querySelectorAll("[data-a]").forEach(b => (b.onclick = () => STEPS[+b.dataset.a]()));
  STEPS[0]();
}
