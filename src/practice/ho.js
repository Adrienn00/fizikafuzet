/**
 * VI. osztály – hőjelenségek. Tanterv: a hőmérséklet mérése, skálák; kompetenciák: a hőmérséklet napi/éves
 * változása, átlaghőmérséklet; egy rúd hossza melegítés közben.
 */
import { rnd, pick, f } from "./_helpers.js";

const fok = t => (t > 0 ? "+" : "") + f(t) + " °C";

export default {
  "homerseklet-valtozas": { cim: "Mennyit változott a hőmérséklet?", gen() {
    const t1 = rnd(-15, 10), d = rnd(2, 20) * (Math.random() < .7 ? 1 : -1), t2 = t1 + d;
    return { q: `Reggel ${fok(t1)} volt, délben ${fok(t2)}. Mennyivel ${d > 0 ? "emelkedett" : "csökkent"} a hőmérséklet?`, a: Math.abs(d), egys: "°C",
      m: `Δt = t₂ − t₁ = (${f(t2)}) − (${f(t1)}) = ${f(d)} °C, tehát ${Math.abs(d)} fokkal ${d > 0 ? "emelkedett" : "csökkent"}. (Negatív számnál figyelj az előjelre!)` };
  } },
  "celsius-kelvin": { cim: "Celsius és Kelvin", gen() {
    if (Math.random() < .5) { const t = rnd(-40, 100); return { q: `Hány kelvin ${fok(t)}?`, a: t + 273, egys: "K", m: `T = t + 273 = ${f(t)} + 273 = ${t + 273} K` }; }
    const T = rnd(230, 380); return { q: `Hány Celsius-fok ${T} K?`, a: T - 273, egys: "°C", m: `t = T − 273 = ${T} − 273 = ${T - 273} °C` };
  } },
  /* A hivatalos VI. osztályos tankönyv szerint (74. o.): °F = °C · 1,8 + 32 */
  "celsius-fahrenheit": { cim: "Celsius és Fahrenheit", gen() {
    if (Math.random() < .6) { const t = pick([-20, -10, 0, 5, 10, 15, 20, 25, 30, 35, 37, 40, 100]); return { q: `Hány Fahrenheit-fok ${fok(t)}?`, a: t * 1.8 + 32, egys: "°F", m: `°F = °C · 1,8 + 32 = ${f(t)} · 1,8 + 32 = ${f(t * 1.8 + 32, 1)} °F` }; }
    const F = pick([32, 41, 50, 59, 68, 77, 86, 95, 104, 212, 14, -4]); return { q: `Hány Celsius-fok ${f(F)} °F?`, a: (F - 32) / 1.8, egys: "°C", m: `°C = (°F − 32) : 1,8 = (${f(F)} − 32) : 1,8 = ${f((F - 32) / 1.8, 1)} °C` };
  } },
  "atlaghomerseklet": { cim: "Átlaghőmérséklet", gen() {
    const n = pick([3, 4, 5]), ts = Array.from({ length: n }, () => rnd(-8, 25)), s = ts.reduce((a, b) => a + b, 0);
    return { q: `Egy nap ${n} mérés: ${ts.map(fok).join("; ")}. Mennyi az átlaghőmérséklet?`, a: s / n, egys: "°C", tol: .05,
      m: `Összeadjuk, és elosztjuk a mérések számával: (${ts.join(" + ").replace(/\+ -/g, "− ")}) : ${n} = ${f(s)} : ${n} = ${f(s / n)} °C` };
  } },
  "rud-tagulas": { cim: "A rúd megnyúlása melegítéskor", gen() {
    const per10 = pick([0.1, 0.2, 0.25, 0.4, 0.5]), d1 = rnd(1, 4) * 10; let d2 = rnd(1, 10) * 10; if (d2 === d1) d2 += 10;
    return { q: `Egy fémrúd ${d1} °C-os melegítéskor ${f(per10 * d1 / 10, 2)} mm-rel lesz hosszabb. Mennyivel nyúlik meg ${d2} °C-os melegítéskor?`, a: per10 * d2 / 10, egys: "mm",
      m: `A megnyúlás (kis melegítésnél) arányos a hőmérséklet-változással: ${d2} : ${d1} = ${f(d2 / d1, 2)}-szer akkora melegítés → ${f(d2 / d1, 2)} · ${f(per10 * d1 / 10, 2)} = ${f(per10 * d2 / 10, 2)} mm` };
  } },
};
