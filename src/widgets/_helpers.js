/** Közös segédfüggvények a kísérletezőkhöz. */

/** Egy CSS-változó aktuális értéke (vászonra rajzoláshoz kell, ott nem működik a var()). */
export const css = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "#333";

/** Szám magyar formában. */
export const hu = (x, d = 2) => (+(+x).toFixed(d)).toLocaleString("hu-HU", { maximumFractionDigits: d });

/**
 * Éles vászon: a megadott logikai méretben rajzolunk, de kétszeres felbontásban,
 * és a megjelenített szélességet korlátozzuk, hogy ne nyúljon szét (és ne mosódjon el).
 */
export function sharpCanvas(canvas, w, h) {
  const r = 2;
  canvas.width = w * r; canvas.height = h * r;
  canvas.style.width = "100%"; canvas.style.maxWidth = Math.round(w * 1.25) + "px"; canvas.style.height = "auto";
  const ctx = canvas.getContext("2d"); ctx.setTransform(r, 0, 0, r, 0, 0);
  return ctx;
}
