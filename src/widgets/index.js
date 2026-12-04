/**
 * KÍSÉRLETEZŐK JEGYZÉKE
 * Minden kísérletező egy függvény, ami egy üres <div>-be felépíti magát: mount(el).
 * Egy lecke a nevével hivatkozik rá: kiserletezok: ["rugo"]  vagy a szövegben [[kiserletezo:rugo]]
 * ÚJ KÍSÉRLETEZŐ: írd meg külön fájlba (pl. inga.js), importáld és vedd fel ide.
 */
import koord from "./koord.js";
import valto from "./valto.js";
import mozgas from "./mozgas.js";
import tehetetlenseg from "./tehetetlenseg.js";
import merleg from "./merleg.js";
import suruseg from "./suruseg.js";
import hatasok from "./hatasok.js";
import eroabra from "./eroabra.js";
import rugo from "./rugo.js";
import suly from "./suly.js";
import surlodas from "./surlodas.js";
import erok from "./erok.js";
import emelo from "./emelo.js";
import nyomas from "./nyomas.js";
import felhajtoero from "./felhajtoero.js";
import hullam from "./hullam.js";
import sebessegmero from "./sebessegmero.js";
import hoegyensuly from "./hoegyensuly.js";
import napihomerseklet from "./napihomerseklet.js";
import hotagulas from "./hotagulas.js";
import melegitesigorbe from "./melegitesigorbe.js";
import magnesek from "./magnesek.js";
import iranytu from "./iranytu.js";
import elektrizalas from "./elektrizalas.js";
import aramkor from "./aramkor.js";
import vezetoteszt from "./vezetoteszt.js";
import atlatszosag from "./atlatszosag.js";
import arnyek from "./arnyek.js";
import fogyatkozas from "./fogyatkozas.js";
import fenyut from "./fenyut.js";
import skalak from "./skala-valtozatok.js";

export const WIDGETS = Object.assign({
  // II. modul
  koord, valto, mozgas, tehetetlenseg, merleg, suruseg,
  // III. modul – kölcsönhatás, erő (az eroabra és az erok a VII. osztályhoz van előkészítve)
  hatasok, eroabra, rugo, suly, surlodas, erok,
  // VII. osztály – a testek egyensúlya
  emelo, nyomas, felhajtoero, hullam,
  // VI. osztály – a „Műszerfal” sebességmérője
  sebessegmero,
  // hőjelenségek
  hoegyensuly, napihomerseklet, hotagulas, melegitesigorbe,
  // elektromos és mágneses jelenségek
  magnesek, iranytu, elektrizalas, aramkor, vezetoteszt,
  // fényjelenségek
  atlatszosag, arnyek, fogyatkozas, fenyut,
}, skalak);

/** Az összes [data-widget] elem felépítése a megadott gyökéren belül. */
export function mountWidgets(root) {
  root.querySelectorAll("[data-widget]").forEach(el => {
    const fn = WIDGETS[el.dataset.widget];
    if (!fn) { el.innerHTML = `<p class="small">Ismeretlen kísérletező: ${el.dataset.widget}</p>`; return; }
    try { fn(el); } catch (e) { console.error(e); el.innerHTML = `<p class="small">A kísérletező nem indult el.</p>`; }
  });
}
