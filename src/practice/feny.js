/** VI. osztály – fényjelenségek. Tanterv: a fény sebessége (≈ 300 000 km/s); számolás: Δt = d / v (II. modul). */
import { pick, f } from "./_helpers.js";

export default {
  "feny-ido": { cim: "Mennyi idő alatt ér ide a fény?", gen() {
    const [hon, d] = pick([["a Holdról", 384000], ["a Napból", 150000000], ["a Föld körül (40 000 km)", 40000], ["egy 600 000 km-re levő űrszondáról", 600000], ["egy 900 000 km-re levő űrtávcsőről", 900000], ["a Marsról (78 millió km)", 78000000]]);
    const t = d / 300000;
    return { q: `A fény sebessége kb. 300 000 km/s. Hány másodperc alatt ér ide a fény ${hon}? (${f(d, 0)} km)`, a: t, egys: "s", tol: Math.max(t * .01, .005),
      m: `Δt = d / v = ${f(d, 0)} km : 300 000 km/s = ${f(t, 3)} s${t > 60 ? ` ≈ ${Math.floor(t / 60)} perc ${Math.round(t % 60)} s` : ""}` };
  } },
};
