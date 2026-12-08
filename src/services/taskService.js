/**
 * Feladatok: levezetett megoldás az eredeti feladathoz, új változat generálása,
 * a beírt végeredmények ellenőrzése.
 */
import { TASK_ENGINES } from "../tasks/index.js";
import { parseNum } from "../core/format.js";

export const taskService = {
  /** A feladat motorja, ha van (ev "6", modul 2, feladatszám 9). */
  engine(ev, mod, n) { const m = TASK_ENGINES[ev + "/" + mod]; return (m && m[n]) || null; },

  /** Lehet-e új változatot kérni? */
  canVary(engine) { return !!(engine && engine.uj && engine.szoveg); },

  /** Az eredeti feladat levezetése (null, ha nincs). */
  original(engine) {
    if (!engine) return null;
    const p = engine.alap || {};
    return { params: p, solution: engine.megoldas(p), checks: engine.ell ? engine.ell(p) : [] };
  },

  /** Új változat: { params, text, solution, checks } */
  variant(engine) {
    const p = engine.uj();
    return { params: p, text: engine.szoveg(p), solution: engine.megoldas(p), checks: engine.ell ? engine.ell(p) : [] };
  },

  /** Egy beírt válasz ellenőrzése. Alapból 1% (legalább 0,005) eltérés fogadható el. */
  check(expected, typed) {
    const v = parseNum(typed);
    if (isNaN(v)) return null;
    const tol = expected.tol !== undefined ? expected.tol : Math.max(Math.abs(expected.a) * 0.01, 0.005);
    return Math.abs(v - expected.a) <= tol;
  },
};
