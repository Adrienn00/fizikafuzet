/** Számok, dátumok és római számok magyar formában. */

/** Szám magyar formában, legfeljebb `d` tizedesjeggyel: hu(2.5) → "2,5" */
export const hu = (x, d = 2) => (+(+x).toFixed(d)).toLocaleString("hu-HU", { maximumFractionDigits: d });

/** Dátum röviden: "nov. 17." */
export const shortDate = iso => { try { return new Date(iso).toLocaleDateString("hu-HU", { month: "short", day: "numeric" }); } catch (e) { return ""; } };

/** Modulszám római számmal. */
export const roman = n => ["", "I", "II", "III", "IV", "V", "VI"][n] || String(n);

/** Szövegből szám: elfogadja a tizedesvesszőt is. */
export const parseNum = s => parseFloat(String(s).replace(/\s/g, "").replace(",", "."));
