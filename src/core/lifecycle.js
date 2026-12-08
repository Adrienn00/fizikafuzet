/**
 * Takarítás oldalváltáskor. Ha egy komponens animációt, időzítőt vagy
 * eseményfigyelőt indít, itt regisztrálja a leállítását:
 *   onCleanup(() => cancelAnimationFrame(raf));
 * Az útválasztó minden oldalváltás előtt lefuttatja ezeket.
 */
let cleanups = [];
export const onCleanup = fn => { cleanups.push(fn); };
export function runCleanups() {
  const fns = cleanups; cleanups = [];
  fns.forEach(fn => { try { fn(); } catch (e) { console.warn("takarítási hiba", e); } });
}

/** Ismétlődő animáció, ami csak akkor fut, ha az elem látszik, és oldalváltáskor leáll. */
export function animateWhileVisible(el, frame) {
  let raf = 0, last = 0, on = false;
  const loop = now => { const dt = Math.min(0.05, (now - last) / 1000); last = now; frame(dt); if (on) raf = requestAnimationFrame(loop); };
  const start = () => { if (on) return; on = true; last = performance.now(); raf = requestAnimationFrame(loop); };
  const stop = () => { on = false; cancelAnimationFrame(raf); };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => (e.isIntersecting ? start() : stop())));
    io.observe(el); onCleanup(() => { io.disconnect(); stop(); });
  } else { start(); onCleanup(stop); }
}
