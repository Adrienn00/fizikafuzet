/**
 * FELADATGENERÁTOROK ÉS LEVEZETETT MEGOLDÁSOK JEGYZÉKE
 * Kulcs: "évfolyam/modul" → { feladatszám: feladatmotor }
 * Egy feladatmotor leírása: lásd vi-2-mozgas.js eleje és docs/07-tananyag-szerkesztese.md
 * ÚJ MODUL: írd meg a fájlt (pl. vi-3.js), importáld, és vedd fel ide.
 */
import vi1 from "./vi-1.js";
import vi2mozgas from "./vi-2-mozgas.js";
import vi2tomeg from "./vi-2-tomeg.js";
import vi3 from "./vi-3.js";
import * as viHo from "./vi-ho.js";
import viElektromos from "./vi-elektromos.js";
import viFeny from "./vi-feny.js";
import vii1 from "./vii-1.js";
import vii2 from "./vii-2.js";
import vii3 from "./vii-3.js";
import vii4 from "./vii-4.js";
import vii5 from "./vii-5.js";
import viii2 from "./viii-2.js";

export const TASK_ENGINES = {
  "6/1": Object.assign({}, vi1),              // 1–16: bevezetés, mennyiségek és mérések
  "6/2": Object.assign({}, vi2mozgas, vi2tomeg),
  "6/3": Object.assign({}, vi3, viHo.m3),   // 1–19: erők · 20–28: hőjelenségek
  "6/4": Object.assign({}, viHo.m4, viElektromos), // 1–6: hőjelenségek · 7–18: elektromos és mágneses jelenségek
  "6/5": Object.assign({}, viFeny),            // 1–7: fényjelenségek
  "7/1": Object.assign({}, vii1),              // VII. osztály, I. modul
  "7/2": Object.assign({}, vii2),              // VII. osztály, II. modul
  "7/3": Object.assign({}, vii3),              // VII. osztály, III. modul
  "7/4": Object.assign({}, vii4),              // VII. osztály, IV. modul
  "7/5": Object.assign({}, vii5),              // VII. osztály, V. modul
  "8/2": Object.assign({}, viii2),             // VIII. osztály, II. modul (a tanárnő feladatlapja + ismétlő feladatlap)
};
