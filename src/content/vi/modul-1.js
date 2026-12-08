/**
 * VI. osztály · I. modul – Bevezetés. Fizikai mennyiségek és mérések (1–14. óra)
 * ------------------------------------------------------------------------------
 * Forrás: a hivatalos VI. osztályos tankönyv 1. tanulási egysége („Alapfogalmak a fizikában”;
 * a Nevelési Minisztérium tulajdona, Litera 2023, magyar kiadás), a hozzá tartozó éves tervezés
 * és a tanterv (OM 3393/2017) – saját megfogalmazásban, saját példákkal. Lásd docs/12-tanterv.md.
 * A leckék: modul-1-a.js (1–7. óra) és modul-1-b.js (8–14. óra).
 * A feladatok számai a src/tasks/vi-1.js feladatmotorjaira mutatnak.
 */
import resz1 from "./modul-1-a.js";
import resz2 from "./modul-1-b.js";

export default {
  ev: "6",
  modul: 1,
  leckek: resz1.concat(resz2),
  feladatlap: [
    { title: "A) Mi a fizika? Jelenségek és mennyiségek", tasks: [1, 2, 3],
      tips: [{ k: "box", title: "Jó tudni!", items: ["A „fizika” szó a görög <b>physis</b> szóból ered, jelentése: természet."] }] },
    { title: "B) Mértékegységek, átváltások", tasks: [4, 5, 7, 8, 6],
      tips: [{ k: "box", title: "Jó tudni!", items: ["Váltószámok: hosszúság <b>10</b> · terület <b>100</b> · térfogat <b>1000</b> · idő <b>60</b>. 1 l = 1 dm³, 1 ml = 1 cm³."] }] },
    { title: "C) Mérés és pontosság", tasks: [9, 10, 12],
      tips: [] },
    { title: "D) Átlag és mérési hiba", tasks: [11],
      tips: [{ k: "box", title: "Jó tudni!", items: ["A mérés eredménye: <b>x = x(átl) ± (Δx)(átl)</b> – a valódi érték a két szélső érték között van."] }] },
    { title: "E) Terület és térfogat", tasks: [13, 14, 15, 16],
      tips: [] },
  ],
};
