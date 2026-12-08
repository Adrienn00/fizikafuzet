/**
 * ANIMÁLT MAGYARÁZATOK JEGYZÉKE (a „Nézd” fül tartalma)
 * Egy magyarázat: { cim, jelenetek: [{ cim, szoveg, ido (ms), rajz(t) → SVG }], tudtad: [] }
 *  - rajz(t): t 0-tól 1-ig halad a jelenet alatt; a függvény a 640×360-as kép SVG-tartalmát adja vissza
 *  - szoveg: a felirat (és a felolvasott szöveg)
 * A lecke így hivatkozik rá: magyarazat: "sebesseg"
 */
// I. modul – bevezetés, mérések
import fizika from "./fizika.js";
import meres from "./meres.js";
import viszonyitas from "./viszonyitas.js";
// VII. osztály
import viiVektor from "./vii-vektor.js";
import eredo from "./eredo.js";
import viiErok from "./vii-erok.js";
import munka from "./munka.js";
import energia from "./energia.js";
import egyensuly from "./egyensuly.js";
import folyadek from "./folyadek.js";
import hang from "./hang.js";
import sebesseg from "./sebesseg.js";
import egyenletes from "./egyenletes.js";
import tehetetlenseg from "./tehetetlenseg.js";
import tomeg from "./tomeg.js";
import suruseg from "./suruseg.js";
import kolcsonhatas from "./kolcsonhatas.js";
// III. modul – kölcsönhatás, erő (az eredo.js és a vii-vektor.js a VII. osztályhoz van félretéve)
import ero from "./ero.js";
import rugo from "./rugo.js";
import suly from "./suly.js";
import surlodas from "./surlodas.js";
// hőjelenségek
import hoallapot from "./hoallapot.js";
import hoterjedes from "./hoterjedes.js";
import hotagulas from "./hotagulas.js";
import halmazallapot from "./halmazallapot.js";
// elektromos és mágneses jelenségek
import magnes from "./magnes.js";
import elektromossag from "./elektromossag.js";
import aramkor from "./aramkor.js";
import biztonsag from "./biztonsag.js";
// fényjelenségek
import feny from "./feny.js";
import arnyekfogy from "./arnyekfogy.js";
import visszaverodes from "./visszaverodes.js";

export const EXPLAINERS = { "vii-vektor": viiVektor, eredo, "vii-erok": viiErok, munka, energia, egyensuly, folyadek, hang, fizika, meres, viszonyitas, sebesseg, egyenletes, tehetetlenseg, tomeg, suruseg, kolcsonhatas, ero, rugo, suly, surlodas, hoallapot, hoterjedes, hotagulas, halmazallapot, magnes, elektromossag, aramkor, biztonsag, feny, arnyekfogy, visszaverodes };
