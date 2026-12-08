/**
 * VI. osztály · III. modul – kölcsönhatás, erő (g = 10 N/kg).
 * Tanterv: a tömeg és a súly kapcsolata; súly, sűrűség, térfogat számolása; a rugó megnyúlása a ráakasztott tömeggel.
 * A VII. osztályos gyakorlók (lépték, rugóállandó, eredő) a vii-elokeszitett.js-ben vannak.
 */
import { rnd, pick, f } from "./_helpers.js";

export default {
  "suly": { cim: "Súly kiszámítása (G = m · g)", gen() {
    if (Math.random() < .5) { const m = rnd(1, 80); return { q: `Mekkora a súlya egy ${m} kg tömegű testnek? (g = 10 N/kg)`, a: m * 10, egys: "N", m: `G = m · g = ${m} kg · 10 N/kg = ${m * 10} N` }; }
    const g = rnd(1, 19) * 50; return { q: `Mekkora a súlya egy ${g} g tömegű testnek? (g = 10 N/kg)`, a: g / 100, egys: "N", m: `Előbb kg-ba váltunk: ${g} g = ${f(g / 1000)} kg. G = ${f(g / 1000)} kg · 10 N/kg = ${f(g / 100)} N` };
  } },
  "tomeg-sulybol": { cim: "Tömeg a súlyból (m = G / g)", gen() {
    const m = rnd(1, 60); return { q: `Egy test súlya ${m * 10} N. Mekkora a tömege? (g = 10 N/kg)`, a: m, egys: "kg", m: `m = G / g = ${m * 10} N : 10 N/kg = ${m} kg` };
  } },
  "suly-hold": { cim: "Súly más égitesten", gen() {
    const [hol, g] = pick([["a Holdon", 1.6], ["a Marson", 3.7], ["a Jupiteren", 24.8]]), m = rnd(10, 90);
    return { q: `Mekkora egy ${m} kg tömegű test súlya ${hol}? (g = ${f(g, 1)} N/kg)`, a: m * g, egys: "N", m: `G = m · g = ${m} · ${f(g, 1)} = ${f(m * g, 1)} N (a tömeg mindenhol ${m} kg)` };
  } },
  "suly-surusegbol": { cim: "Súly a sűrűségből és a térfogatból", gen() {
    const [nek, r] = pick([["vasnak", 7.8], ["alumíniumnak", 2.7], ["réznek", 8.9], ["fenyőfának", 0.5], ["üvegnek", 2.5]]), V = rnd(1, 20) * 50;
    return { q: `Mekkora a súlya ${V} cm³ ${nek}? (ρ = ${f(r, 1)} g/cm³, g = 10 N/kg)`,
      a: r * V / 100, egys: "N", m: `m = ρ · V = ${f(r, 1)} · ${V} = ${f(r * V, 1)} g = ${f(r * V / 1000, 4)} kg; G = m · g = ${f(r * V / 100, 3)} N` };
  } },
  "rugo-aranyos": { cim: "A rugó megnyúlása és a ráakasztott tömeg", gen() {
    const per = pick([1, 1.5, 2, 2.5, 3]), m1 = rnd(1, 3) * 100; let m2 = rnd(1, 8) * 50; if (m2 === m1) m2 += 50;
    return { q: `Egy rugó egy ${m1} g-os testtől ${f(per * m1 / 100)} cm-t nyúlik. Mennyit nyúlik egy ${m2} g-os testtől?`, a: per * m2 / 100, egys: "cm", m: `A megnyúlás arányos a tömeggel: ${m2} : ${m1} = ${f(m2 / m1, 3)}-szoros tömeg → ${f(m2 / m1, 3)} · ${f(per * m1 / 100)} = ${f(per * m2 / 100)} cm` };
  } },
  /* A hivatalos VI. osztályos tankönyv szerint (59–60. o.): F = k · Δl, a k egysége N/m. */
  "rugalmassagi-allando": { cim: "A rugalmassági állandó (k = F / Δl)", gen() {
    const k = pick([20, 25, 40, 50, 80, 100, 200]), dl = rnd(2, 12);
    return Math.random() < .6
      ? { q: `Egy rugót ${f(k * dl / 100, 2)} N erő ${dl} cm-rel nyújt meg. Mekkora a rugalmassági állandója N/m-ben?`, a: k, egys: "N/m", m: `Δl = ${dl} cm = ${f(dl / 100, 2)} m; k = F / Δl = ${f(k * dl / 100, 2)} N : ${f(dl / 100, 2)} m = ${k} N/m` }
      : { q: `Egy rugó rugalmassági állandója ${k} N/m. Mekkora erő nyújtja meg ${dl} cm-rel?`, a: k * dl / 100, egys: "N", m: `Δl = ${dl} cm = ${f(dl / 100, 2)} m; F = k · Δl = ${k} N/m · ${f(dl / 100, 2)} m = ${f(k * dl / 100, 2)} N` };
  } },
  "surlodas-nyomoero": { cim: "Súrlódás és nyomóerő", gen() {
    const Fs = rnd(5, 30) / 10, n = rnd(2, 5);
    return { q: `Egy hasáb egyenletes húzásakor a súrlódási erő ${f(Fs)} N. Mekkora lesz, ha ${n} ugyanilyen hasábot rakunk egymásra, és így húzzuk ugyanazon a felületen?`, a: n * Fs, egys: "N", m: `A súrlódási erő egyenesen arányos a nyomóerővel. A nyomóerő ${n}-szoros, így a súrlódás is: ${n} · ${f(Fs)} = ${f(n * Fs)} N` };
  } },
};
