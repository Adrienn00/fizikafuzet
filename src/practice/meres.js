/** I. modul – fizikai mennyiségek és mérések: átváltások, terület, térfogat, átlag és hiba. */
import { rnd, pick, f } from "./_helpers.js";

const HOSSZ = { km: 1000, m: 1, dm: 0.1, cm: 0.01, mm: 0.001 };
const TERULET = { "m²": 1, "dm²": 0.01, "cm²": 0.0001, "mm²": 0.000001 };
const TERFOGAT = { "m³": 1, "dm³": 0.001, "l": 0.001, "cm³": 0.000001, "ml": 0.000001 };

/** Két különböző egység és egy „szép” érték közti átváltás. */
function atvalt(tabla, nev, lepcso) {
  const egys = Object.keys(tabla); let a, b, v, ered;
  do { [a, b] = [pick(egys), pick(egys)]; v = pick([0.5, 1.2, 2, 2.5, 3, 4.5, 7, 12, 25, 40, 150, 250, 600, 3000]); ered = v * tabla[a] / tabla[b]; }
  while (a === b || tabla[a] === tabla[b] || ered < 0.0001 || ered > 10000000);
  const k = tabla[a] / tabla[b];
  return { q: `${f(v)} ${a} = ? ${b}`, a: ered, egys: b, tol: Math.abs(ered) * 0.001,
    m: `${lepcso} 1 ${a} = ${f(k, 6)} ${b}, ezért ${f(v)} ${k >= 1 ? "· " + f(k, 6) : ": " + f(1 / k, 6)} = ${f(ered, 6)} ${b}` };
}

export default {
  "hossz-atvaltas-2": { cim: "Hosszúság átváltása (km, m, dm, cm, mm)", gen() { return atvalt(HOSSZ, "hosszúság", "A szomszédos egységek (m, dm, cm, mm) között 10-es a váltószám, 1 km = 1000 m."); } },
  "terulet-atvaltas": { cim: "Terület átváltása", gen() { return atvalt(TERULET, "terület", "A szomszédos területegységek között 100-as a váltószám (1 m² = 100 dm²)."); } },
  "terfogat-atvaltas": { cim: "Térfogat átváltása (m³, dm³, liter, cm³, ml)", gen() { return atvalt(TERFOGAT, "térfogat", "A szomszédos térfogategységek között 1000-es a váltószám (1 m³ = 1000 dm³); 1 l = 1 dm³, 1 ml = 1 cm³."); } },
  "terulet-teglalap": { cim: "Téglalap területe (S = a · b)", gen() {
    const a = rnd(3, 40), b = rnd(2, 30), egy = pick(["cm", "dm", "m"]), obj = pick(["egy füzetlap", "egy asztallap", "egy ablaküveg", "egy szőnyeg", "egy fénykép"]);
    return { q: `${obj[0].toUpperCase() + obj.slice(1)} téglalap alakú, oldalai ${a} ${egy} és ${b} ${egy}. Mekkora a területe ${egy}²-ben?`, a: a * b, egys: egy + "²", m: `S = a · b = ${a} ${egy} · ${b} ${egy} = ${a * b} ${egy}²` };
  } },
  "terfogat-teglatest": { cim: "Téglatest térfogata (V = a · b · c)", gen() {
    const a = rnd(2, 20), b = rnd(2, 15), c = rnd(1, 12), obj = pick(["Egy doboz", "Egy tégla", "Egy akvárium", "Egy könyv", "Egy gyufásdoboz"]);
    return { q: `${obj} élei ${a} cm, ${b} cm és ${c} cm. Mekkora a térfogata cm³-ben?`, a: a * b * c, egys: "cm³", m: `V = a · b · c = ${a} · ${b} · ${c} = ${a * b * c} cm³` };
  } },
  "egy-darab": { cim: "Egy kicsi test mérete sok darabból", gen() {
    const t = pick([["fogpiszkáló", "vastagsága", "mm", 2.2, "fogpiszkálót"], ["érme", "vastagsága", "mm", 1.8, "érmét"], ["füzetlap", "vastagsága", "mm", 0.1, "füzetlapot"], ["gyöngy", "átmérője", "mm", 4.5, "gyöngyöt"]]);
    const n = pick([10, 20, 25, 40, 50]), D = +(t[3] * n).toFixed(2);
    return { q: `${n} darab ${t[4]} szorosan egymás mellé (egymásra) tettünk, együtt ${f(D)} ${t[2]}. Mekkora egy ${t[0]} ${t[1]}?`, a: t[3], egys: t[2], m: `d = D / N = ${f(D)} ${t[2]} : ${n} = ${f(t[3])} ${t[2]}` };
  } },
  "atlag-hiba": { cim: "Átlag és átlagos abszolút hiba", gen() {
    const alap = rnd(100, 300) / 10, m = Array.from({ length: 4 }, () => +(alap + rnd(-3, 3) / 10).toFixed(1));
    const atl = m.reduce((s, x) => s + x, 0) / m.length, hib = m.map(x => Math.abs(x - atl)), ah = hib.reduce((s, x) => s + x, 0) / m.length;
    const kerd = pick(["atlag", "hiba"]);
    return kerd === "atlag"
      ? { q: `Egy ceruza hosszát négyszer mértük meg: ${m.map(x => f(x, 1)).join(" cm; ")} cm. Mennyi a mérések átlaga?`, a: atl, egys: "cm", tol: .005,
        m: `átlag = (${m.map(x => f(x, 1)).join(" + ")}) : 4 = ${f(m.reduce((s, x) => s + x, 0), 2)} : 4 = ${f(atl, 3)} cm` }
      : { q: `Négy mérés: ${m.map(x => f(x, 1)).join(" cm; ")} cm, az átlaguk ${f(atl, 3)} cm. Mekkora az átlagos abszolút hiba?`, a: ah, egys: "cm", tol: .005,
        m: `Az abszolút hibák (a nagyobból vonjuk ki a kisebbet): ${hib.map(x => f(x, 3)).join("; ")} cm. Átlaguk: (${hib.map(x => f(x, 3)).join(" + ")}) : 4 = ${f(ah, 3)} cm` };
  } },
};
