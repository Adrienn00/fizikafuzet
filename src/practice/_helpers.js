/** Közös segédfüggvények a számolós gyakorlókhoz. */

/** Véletlen egész szám a és b között (mindkettőt beleértve). */
export const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

/** Véletlen elem egy tömbből. */
export const pick = arr => arr[Math.floor(Math.random() * arr.length)];

/** Szám magyar formában, legfeljebb d tizedesjeggyel. */
export const f = (x, d = 3) => (+(+x).toFixed(d)).toLocaleString("hu-HU", { maximumFractionDigits: d });

/** Nevek a szöveges feladatokhoz. */
export const NAMES = ["Anna", "Bence", "Réka", "Máté", "Zsófi", "Levente", "Csenge", "Botond", "Hanna", "Dávid"];
