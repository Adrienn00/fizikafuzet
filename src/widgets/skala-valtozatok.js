/** A műszerleolvasó változatai. */
import { skala } from "./skala.js";

export default {
  "skala-ero": skala({ cim: "Olvasd le az erőmérőt!", leiras: "A piros jel mutatja a mért erőt. Először állapítsd meg, mennyit ér egy beosztás!", egys: "N", min: 0, max: 10, oszt: 0.2, fo: 1, fajta: "ero" }),
  "skala-ho": skala({ cim: "Olvasd le a hőmérőt!", leiras: "A folyadékoszlop teteje mutatja a hőmérsékletet. Figyelj: a nulla alatti értékek negatívak!", egys: "°C", min: -20, max: 50, oszt: 1, fo: 10, fajta: "ho" }),
  "skala-henger": skala({ cim: "Olvasd le a mérőhengert!", leiras: "A homorú vízfelszín legalsó pontját olvasd le, szemmagasságból!", egys: "cm³", min: 0, max: 100, oszt: 2, fo: 10, fajta: "henger" }),
  "skala-vonalzo": skala({ cim: "Mérd meg a zöld test magasságát!", leiras: "A vonalzó nullája a test aljánál van. Hány centiméter magas a test?", egys: "cm", min: 0, max: 12, oszt: 0.1, fo: 1, fajta: "vonalzo" }),
};
