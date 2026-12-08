/**
 * VI. OSZTÁLY – A TANÁRNŐ 2026–2027-ES ANYAGA SZERINTI ÓRABEOSZTÁS (72 óra, 5 modul) – 2026-12-03
 * ----------------------------------------------------------------------------------------------
 * Forrás: a tanárnő „Fizika VI. osztály – Diákvázlat / Tanári anyag / Tanulási segédlet (teljes év)” PDF-jei
 * („Az év órái – áttekintés” táblázat). Minden modul végén kísérleti óra, összefoglalás, felmérő.
 *
 * Egy óra: T(óraszám, "cím", "hét · dátum", "típus", { ...beállítások })
 *   szoveg:    a „Tanuld” fül szövege – a tanárnő TANULÁSI SEGÉDLETE szó szerint (segedlet.js)
 *   resz:      a régi (tankönyv szerinti) leckék száma(i) a vi/modul-*.js fájlokban – innen jönnek az
 *              animációk, a virtuális laborok, a kísérletkártyák, a gyakorló feladatok és a tesztek
 *   feladatlap: a tanárnő II. modulos feladatlapjának feladatai ("2/2xx" = a feladatlap xx. feladata)
 *   magyarazat, kiserletezok, teszt: kiegészítés, ha nincs régi lecke (resz) mögötte
 *   felmero:   felmérő dolgozat témái;  tartalek: tartalékóra
 * A vázlatok: vazlatok/vi-diak.js (diákvázlat) és vi-tanari.js (tanári anyag), ugyanezzel az óraszámmal.
 */
import { SEGEDLET_VI as S, FELMERORE_VI as F } from "./segedlet.js";
import { ABRAK_VI } from "./abrak-uj.js";

const T = (n, cim, het, tipus, o = {}) => ({ n, cim, het, tipus, abrak: ABRAK_VI, ...(S[n] ? { szoveg: S[n] } : {}), ...o });
const FL = (...n) => n.map(x => "2/" + (200 + x));
const H = [null, "szept. 7–11", "szept. 14–18", "szept. 21–25", "szept. 28 – okt. 2", "okt. 5–9 (okt. 5. szünnap)", "okt. 12–16", "okt. 19–23",
  "nov. 2–6", "nov. 9–13", "nov. 16–20", "nov. 23–27", "nov. 30 – dec. 4 (nov. 30., dec. 1. szünnap)", "dec. 7–11", "dec. 14–18", "dec. 21–22 (hétfő–kedd)",
  "jan. 11–15", "jan. 18–22", "jan. 25–29", "febr. 1–5", "febr. 8–12", "febr. 15–19", "febr. 22–26",
  "márc. 8–12", "márc. 15–19", "márc. 22–26", "márc. 29 – ápr. 2", "ápr. 5–9", "ápr. 12–16", "ápr. 19–23",
  "máj. 5–7 (szerda–péntek)", "máj. 10–14", "máj. 17–21", "máj. 24–28", "máj. 31 – jún. 4 (jún. 1. szünnap)", "jún. 7–11", "jún. 14–18"].map((d, i) => d && `${i}. hét · ${d}`);
const TART = "Tartalék – ismétlés, pótlás";

export const TANMENET_VI = [
  {
    n: 1, cim: "Bevezetés; fizikai mennyiségek és mérésük", idoszak: "1–7. hét · szept. 7 – okt. 23", tanterv: "Bevezetés · Alapfogalmak",
    utana: "Őszi vakáció: okt. 24 – nov. 1.",
    leckek: [
      T(1, "Mi a fizika? Munka- és balesetvédelem", H[1], "elmélet", { resz: [1] }),
      T(2, "Test, anyag, tulajdonság, jelenség; összehasonlítás, osztályozás", H[1], "elmélet", { resz: [2, 4] }),
      T(3, "Fizikai mennyiségek, mértékegységek, SI", H[2], "elmélet", { resz: [5] }),
      T(4, "Többszörösök és törtrészek; mértékegység-átváltások", H[2], "elmélet", { resz: [6] }),
      T(5, "A hosszúság mérése: méréshatár, legkisebb osztás", H[3], "elmélet", { resz: [7] }),
      T(6, "Mérési hibák; átlagérték", H[3], "elmélet", { resz: [11] }),
      T(7, "A terület meghatározása", H[4], "elmélet", { resz: [8] }),
      T(8, "A térfogat meghatározása; a mérőhenger", H[4], "elmélet", { resz: [9] }),
      T(9, "Az idő mérése", H[5], "elmélet", { resz: [10] }),
      T(10, "Feladatmegoldás: átváltás, mérés, táblázatok", H[5], "gyakorlás", { resz: [13] }),
      T(11, "KÍSÉRLETI ÓRA – Hosszúság és terület mérése", H[6], "kísérleti óra", { resz: [12] }),
      T(12, "KÍSÉRLETI ÓRA – Térfogat és idő mérése", H[6], "kísérleti óra", { magyarazat: "meres", kiserletezok: ["skala-henger"] }),
      T(13, "Összefoglalás – Fizikai mennyiségek és mérésük", H[7], "összefoglalás", { szoveg: F[1], magyarazat: "meres", teszt: "6/14" }),
      T(14, "Felmérő – Fizikai mennyiségek és mérésük", H[7], "felmérő", { resz: [14], felmero: "fizikai mennyiségek és mértékegységek, átváltások, a hosszúság, a terület, a térfogat és az idő mérése, mérési hiba, átlag.", gyak: "a 10. és a 13. óra anyaga" }),
    ],
  },
  {
    n: 2, cim: "Mozgás és nyugalom; tehetetlenség, tömeg, sűrűség", idoszak: "8–15. hét · nov. 2 – dec. 22", projekt: true,
    tanterv: "Mozgás és nyugalom · Tehetetlenség, tömeg, sűrűség", utana: "Téli vakáció: dec. 23 – jan. 10.",
    leckek: [
      T(15, "Viszonyítási test; mozgás és nyugalom", H[8], "elmélet", { resz: [15], feladatlap: FL(1, 2, 3, 4) }),
      T(16, "A pálya; a megtett út és az időtartam", H[8], "elmélet", { resz: [16, 17], feladatlap: FL(5) }),
      T(17, "Az átlagsebesség", H[9], "elmélet", { resz: [18], feladatlap: FL(7, 8), kiserletezok: ["sebessegmero"] }),
      T(18, "Átváltás km/h ↔ m/s; feladatok", H[9], "gyakorlás", { magyarazat: "sebesseg", kiserletezok: ["valto", "sebessegmero"], teszt: "6/17-18", feladatlap: FL(6, 9, 10, 11, 12) }),
      T(19, "Az egyenletes mozgás; az út–idő grafikon", H[10], "elmélet", { resz: [19], feladatlap: FL(13, 14) }),
      T(20, "Grafikonok elemzése: haladás, megállás, lassabb és gyorsabb szakaszok", H[10], "elmélet", { resz: [20], feladatlap: FL(16) }),
      T(21, "Feladatmegoldás – mozgás", H[11], "gyakorlás", { magyarazat: "egyenletes", kiserletezok: ["mozgas"], teszt: "6/19-22", feladatlap: FL(15) }),
      T(22, "KÍSÉRLETI ÓRA – A mozgás vizsgálata", H[11], "kísérleti óra", { magyarazat: "egyenletes", kiserletezok: ["mozgas", "sebessegmero"] }),
      T(23, "Összefoglalás – Mozgás és nyugalom", H[12], "összefoglalás", { resz: [22], szoveg: F[2] }),
      T(24, "Felmérő – Mozgás és nyugalom", H[12], "felmérő", { felmero: "viszonyítási test, pálya, megtett út, időtartam, átlagsebesség és átváltás, egyenletes mozgás és grafikonja, változó mozgás.", gyak: "a 21. és a 23. óra anyaga", teszt: "6/19-22" }),
      T(25, "A tehetetlenség", H[13], "elmélet", { resz: [23, 24], feladatlap: FL(17, 18) }),
      T(26, "A tömeg; mértékegységek; a mérleg", H[13], "elmélet", { resz: [25, 26], feladatlap: FL(19, 20, 21, 22) }),
      T(27, "A sűrűség", H[14], "elmélet", { resz: [27], feladatlap: FL(23, 24, 25) }),
      T(28, "Feladatmegoldás – tömeg és sűrűség", H[14], "gyakorlás", { resz: [29], feladatlap: FL(26, 27, 28, 29, 30) }),
      T(29, "KÍSÉRLETI ÓRA – Tehetetlenség, tömeg, sűrűség", H[15], "kísérleti óra", { resz: [28], kiserletezok: ["tehetetlenseg", "merleg"] }),
      T(30, TART, H[15], "tartalék", { tartalek: true }),
    ],
  },
  {
    n: 3, cim: "Kölcsönhatás, erő; hőtani jelenségek", idoszak: "16–22. hét · jan. 11 – febr. 26",
    tanterv: "Kölcsönhatás, erő · Hőjelenségek", utana: "Mobil vakáció (Hargita megye): márc. 1–7.",
    leckek: [
      T(31, "A kölcsönhatás és hatásai; hatás–ellenhatás", H[16], "elmélet", { resz: [30], feladatlap: FL(31, 32) }),
      T(32, "Az erő; erőfajták; a súrlódás", H[16], "elmélet", { resz: [31, 36] }),
      T(33, "Az erő mérése; a rugó megnyúlása; rugóállandó", H[17], "elmélet", { resz: [32, 35] }),
      T(34, "A tömeg és a súly: G = m · g", H[17], "elmélet", { resz: [33, 34] }),
      T(35, "KÍSÉRLETI ÓRA – Kölcsönhatás és erő", H[18], "kísérleti óra", { magyarazat: "suly", kiserletezok: ["suly", "surlodas", "rugo"] }),
      T(36, "Összefoglalás – Kölcsönhatás, erő; feladatok", H[18], "összefoglalás", { resz: [37], szoveg: F[3] }),
      T(37, "Felmérő – Kölcsönhatás, erő", H[19], "felmérő", { resz: [38], felmero: "kölcsönhatás és hatásai, az erő és mérése, erőfajták, súrlódás, a rugó megnyúlása, a súly: G = m · g.", gyak: "a 36. óra anyaga" }),
      T(38, "Hőállapot, hőmérséklet; termikus kontaktus, hőegyensúly", H[19], "elmélet", { resz: [39] }),
      T(39, "A hőmérő; hőmérsékleti skálák; a hőmérséklet ábrázolása", H[20], "elmélet", { resz: [40] }),
      T(40, "Melegítés, hűtés; a hő terjedése", H[20], "elmélet", { resz: [41] }),
      T(41, "A hőtágulás", H[21], "elmélet", { resz: [42] }),
      T(42, "A hőtágulás a mindennapokban; a bimetál", H[21], "elmélet", { magyarazat: "hotagulas", kiserletezok: ["hotagulas"] }),
      T(43, TART, H[22], "tartalék", { tartalek: true }),
      T(44, TART, H[22], "tartalék", { tartalek: true }),
    ],
  },
  {
    n: 4, cim: "Halmazállapot-változások; elektromos és mágneses jelenségek", idoszak: "23–29. hét · márc. 8 – ápr. 23",
    tanterv: "Hőjelenségek (vége) · Elektromos és mágneses jelenségek", utana: "Tavaszi vakáció: ápr. 24 – máj. 4.",
    leckek: [
      T(45, "Halmazállapot-változások; a víz különleges viselkedése és körforgása", H[23], "elmélet", { resz: [43, 44] }),
      T(46, "KÍSÉRLETI ÓRA – Hőtani jelenségek", H[23], "kísérleti óra", { magyarazat: "halmazallapot", kiserletezok: ["hoegyensuly", "hotagulas", "melegitesigorbe"] }),
      T(47, "Összefoglalás – Hőtani jelenségek", H[24], "összefoglalás", { resz: [45] }),
      T(48, "Felmérő – Hőtani jelenségek", H[24], "felmérő", { resz: [46], felmero: "hőmérséklet és hőmérő, hőegyensúly, a hő terjedése, hőtágulás, halmazállapot-változások, a víz különleges viselkedése.", gyak: "a 47. óra anyaga" }),
      T(49, "A mágnesek; a Föld mágnesessége, az iránytű", H[25], "elmélet", { resz: [47, 48] }),
      T(50, "Az anyag atomos szerkezete; elektromos feltöltődés; a villám", H[25], "elmélet", { resz: [49, 50] }),
      T(51, "Az elektromos áram; áramforrások, fogyasztók; vezetők és szigetelők", H[26], "elmélet", { resz: [51] }),
      T(52, "Az egyszerű áramkör; kapcsolási rajz", H[26], "elmélet", { resz: [52] }),
      T(53, "Izzók soros és párhuzamos kapcsolása", H[27], "elmélet", { resz: [53] }),
      T(54, "Az áram hőhatása; rövidzárlat, olvadóbiztosíték; érintésvédelem", H[27], "elmélet", { resz: [54] }),
      T(55, "KÍSÉRLETI ÓRA – Mágnesesség és elektromosság", H[28], "kísérleti óra", { resz: [55], kiserletezok: ["magnesek", "elektrizalas"] }),
      T(56, "Összefoglalás – Elektromos és mágneses jelenségek", H[28], "összefoglalás", { szoveg: F[4], magyarazat: "aramkor" }),
      T(57, "Felmérő – Elektromos és mágneses jelenségek", H[29], "felmérő", { resz: [56], felmero: "mágnesek és iránytű, elektromos töltés és feltöltődés, villám, áram, vezetők és szigetelők, áramkör és kapcsolási rajz, soros és párhuzamos kapcsolás, biztonság.", gyak: "az 56. óra anyaga" }),
      T(58, TART, H[29], "tartalék", { tartalek: true }),
    ],
  },
  {
    n: 5, cim: "Optikai jelenségek; év végi ismétlés", idoszak: "30–36. hét · máj. 5 – jún. 18",
    tanterv: "Fényjelenségek · Év végi ismétlés", utana: "Nyári vakáció: jún. 19-től.",
    leckek: [
      T(59, "Fényforrások; átlátszó, áttetsző és átlátszatlan testek", H[30], "elmélet", { resz: [57] }),
      T(60, "A fény egyenes vonalú terjedése; a fény sebessége", H[30], "elmélet", { resz: [58] }),
      T(61, "Árnyék és félárnyék", H[31], "elmélet", { resz: [59] }),
      T(62, "Nap- és holdfogyatkozás", H[31], "elmélet", { magyarazat: "arnyekfogy", kiserletezok: ["fogyatkozas"] }),
      T(63, "A fény visszaverődése", H[32], "elmélet", { resz: [60] }),
      T(64, "A fény törése", H[32], "elmélet", { magyarazat: "visszaverodes", kiserletezok: ["fenyut"] }),
      T(65, "KÍSÉRLETI ÓRA – Optikai jelenségek", H[33], "kísérleti óra", { magyarazat: "feny", kiserletezok: ["atlatszosag", "arnyek", "fogyatkozas", "fenyut"] }),
      T(66, "Összefoglalás – Optikai jelenségek", H[33], "összefoglalás", { resz: [61], szoveg: F[5] }),
      T(67, "Felmérő – Optikai jelenségek", H[34], "felmérő", { resz: [62], felmero: "fényforrások, átlátszó, áttetsző és átlátszatlan testek, a fény terjedése és sebessége, árnyék, nap- és holdfogyatkozás, visszaverődés, fénytörés.", gyak: "a 66. óra anyaga" }),
      T(68, "Év végi ismétlés – mérés, mozgás, erő", H[34], "ismétlés", { resz: [63, 64, 65, 66] }),
      T(69, "Év végi ismétlés – hőtan, elektromosság, optika", H[35], "ismétlés", { resz: [67, 68] }),
      T(70, "Tartalék / projektek bemutatása", H[35], "tartalék", { tartalek: true }),
      T(71, "Tartalék", H[36], "tartalék", { tartalek: true }),
      T(72, "Tartalék / év végi zárás", H[36], "tartalék", { tartalek: true }),
    ],
  },
];
