/**
 * VII. OSZTÁLYHOZ ELŐKÉSZÍTETT GYAKORLÓK (túlmennek a VI. osztályos tantervén – lásd docs/12-tanterv.md).
 * Még NINCS bekötve a practice/index.js-be; a VII. osztály moduljainál kell felvenni.
 */
import { rnd, pick, f } from "./_helpers.js";

export default {
  "ero-leptek": { cim: "Erő ábrázolása léptékkel", gen() {
    const sc = pick([5, 10, 20, 50]), L = pick([1.5, 2, 2.5, 3, 4, 5]);
    return Math.random() < .5
      ? { q: `Lépték: 1 cm = ${sc} N. Milyen hosszú nyíllal ábrázolod a ${f(L * sc)} N erőt?`, a: L, egys: "cm", m: `${f(L * sc)} N : ${sc} N = ${f(L)} cm` }
      : { q: `Lépték: 1 cm = ${sc} N. Mekkora erőt jelent egy ${f(L)} cm-es nyíl?`, a: L * sc, egys: "N", m: `${f(L)} · ${sc} N = ${f(L * sc)} N` };
  } },
  "rugoallando": { cim: "Rugóállandó (k = F / Δl)", gen() {
    const k = pick([0.5, 1, 2, 2.5, 4, 5]), l = rnd(2, 10);
    return { q: `Egy rugót ${f(k * l)} N erő ${l} cm-rel nyújt meg. Mekkora a rugóállandó?`, a: k, egys: "N/cm", m: `k = F / Δl = ${f(k * l)} N : ${l} cm = ${f(k)} N/cm` };
  } },
  "surlodas-nyomoero": { cim: "Súrlódás és nyomóerő", gen() {
    const Fs = rnd(5, 30) / 10, n = rnd(2, 5);
    return { q: `Egy hasáb egyenletes húzásakor a súrlódási erő ${f(Fs)} N. Mekkora lesz, ha ${n} ugyanilyen hasábot rakunk egymásra, és így húzzuk?`, a: n * Fs, egys: "N", m: `A nyomóerő ${n}-szoros, így a súrlódás is: ${n} · ${f(Fs)} = ${f(n * Fs)} N` };
  } },
  "eredo": { cim: "Eredő erő egy egyenes mentén", gen() {
    const a = rnd(2, 40) * 5, b = rnd(2, 40) * 5;
    return Math.random() < .5 ? { q: `Két erő ugyanabba az irányba húz: ${a} N és ${b} N. Mekkora az eredő?`, a: a + b, egys: "N", m: `Azonos irány: összeadjuk. R = ${a} + ${b} = ${a + b} N` }
      : { q: `Két erő ellentétes irányba húz: ${a} N és ${b} N. Mekkora az eredő nagysága?`, a: Math.abs(a - b), egys: "N", m: `Ellentétes irány: kivonjuk a kisebbet a nagyobbikból. R = ${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)} N` };
  } },
};
