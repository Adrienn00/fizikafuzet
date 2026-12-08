/** Az érmés kísérlet: lassú húzás vs. hirtelen kirántás (tehetetlenség). */

export default function tehetetlenseg(el) {
  el.innerHTML = `<h3>Az érmés kísérlet</h3><p class="small">A pohár szájára kartonlapot teszünk, rá egy érmét. Mi történik, ha lassan húzzuk, és mi, ha hirtelen rántjuk ki a lapot?</p>
   <svg viewBox="0 0 400 220" width="400" height="220"><g id="tGlass"><path d="M150 110 L162 210 L238 210 L250 110" fill="none" stroke="var(--ink-soft)" stroke-width="3"/></g>
   <rect id="tCard" x="130" y="102" width="140" height="7" rx="2" fill="#c8a165"/><circle id="tCoin" cx="200" cy="94" r="9" fill="#e0b84a" stroke="#a07d1c" stroke-width="2"/></svg>
   <div class="row"><button class="btn btn--sm btn--ghost" id="tSlow">Lassan húzom</button><button class="btn btn--sm" id="tFast">Hirtelen kirántom</button><span class="readout" id="tOut"></span></div>`;
  const card = el.querySelector("#tCard"), coin = el.querySelector("#tCoin"), out = el.querySelector("#tOut"); let busy = false;
  const reset = () => { card.setAttribute("x", 130); coin.setAttribute("cx", 200); coin.setAttribute("cy", 94); };
  function anim(fast){ if (busy) return; busy = true; reset(); out.textContent = ""; const dur = fast ? 160 : 1800, t0 = performance.now();
    const f = now => { const k = Math.min(1, (now - t0) / dur), dx = 260*k; card.setAttribute("x", 130 + dx);
      if (!fast) coin.setAttribute("cx", 200 + Math.min(dx, 260));
      if (k < 1) requestAnimationFrame(f);
      else if (fast){ const t1 = performance.now(); const g = n => { const kk = Math.min(1, (n - t1) / 400); coin.setAttribute("cy", 94 + 105*kk*kk); if (kk < 1) requestAnimationFrame(g); else { busy = false; out.textContent = "Az érme a pohárba esett: tehetetlensége miatt helyben maradt."; } }; requestAnimationFrame(g); }
      else { busy = false; out.textContent = "Az érme a lappal együtt mozdult: a súrlódás magával vitte."; } };
    requestAnimationFrame(f); }
  el.querySelector("#tSlow").onclick = () => anim(false); el.querySelector("#tFast").onclick = () => anim(true);
}
