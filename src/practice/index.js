/**
 * SZÁMOLÓS GYAKORLÓK JEGYZÉKE
 * Egy gyakorló: { cim, gen() } – a gen() minden hívásra új feladatot ad:
 *   { q: "feladat szövege", a: helyes szám, egys: "m/s", m: "megoldás lépésenként", tol?: elfogadott eltérés }
 * A lecke így hivatkozik rá: gyakorlo: ["sebesseg", "ut"]
 */
import meres from "./meres.js";
import mozgas from "./mozgas.js";
import tomegSuruseg from "./tomeg-suruseg.js";
import ero from "./ero.js";
import ho from "./ho.js";
import feny from "./feny.js";
import vii from "./vii.js";
import viii from "./viii.js";

export const PRACTICE = Object.assign({}, meres, mozgas, tomegSuruseg, ero, ho, feny, vii, viii);
