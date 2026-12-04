/**
 * VII. OSZTÁLY – A TANÁRNŐ 2026–2027-ES ANYAGA SZERINTI ÓRABEOSZTÁS (72 óra, 5 modul) – 2026-12-03
 * ----------------------------------------------------------------------------------------------
 * Forrás: a tanárnő „Fizika VII. osztály – Diákvázlat / Tanári anyag / Tanulási segédlet (teljes év)” PDF-jei
 * („Az év órái – áttekintés” táblázat). Minden modul végén kísérleti óra, összefoglalás, felmérő – a tanárnő
 * szándékosan teszi a kísérleteket a modul végére (ha közben nincs idő, a vakáció előtti órákon pótolják).
 *
 * Egy óra: T(óraszám, "cím", "hét · dátum", "típus", { ...beállítások })
 *   szoveg:    a „Tanuld” fül szövege – a tanárnő TANULÁSI SEGÉDLETE szó szerint (segedlet.js)
 *   resz:      a régi (tankönyv szerinti) leckék száma(i) a vii/modul-*.js fájlokban – innen jönnek az
 *              animációk, a virtuális laborok, a kísérletkártyák, a gyakorló feladatok és a tesztek
 *   feladatlap: a tanárnő II. modulos feladatlapjának feladatai ("2/2xx" = a feladatlap xx. feladata, vii/feladatlap-2.js)
 *   magyarazat, kiserletezok, teszt: kiegészítés, ha nincs régi lecke (resz) mögötte
 *   felmero:   felmérő dolgozat témái;  tartalek: tartalékóra (extra: a 29–30. óra kiegészítő anyaga, tartalek-2.js)
 * A vázlatok: vazlatok/vii-diak.js (diákvázlat) és vii-tanari.js (tanári anyag), ugyanezzel az óraszámmal.
 */
import { SEGEDLET_VII as S, FELMERORE_VII as F } from "./segedlet.js";
import { ABRAK_VII } from "./abrak-uj.js";
import { TARTALEK_VII_2 } from "./tartalek-2.js";

const T = (n, cim, het, tipus, o = {}) => ({ n, cim, het, tipus, abrak: ABRAK_VII, ...(S[n] ? { szoveg: S[n] } : {}), ...o });
const FL = (...n) => n.map(x => "2/" + (200 + x));
const H = [null, "szept. 7–11", "szept. 14–18", "szept. 21–25", "szept. 28 – okt. 2", "okt. 5–9 (okt. 5. szünnap)", "okt. 12–16", "okt. 19–23",
  "nov. 2–6", "nov. 9–13", "nov. 16–20", "nov. 23–27", "nov. 30 – dec. 4 (nov. 30., dec. 1. szünnap)", "dec. 7–11", "dec. 14–18", "dec. 21–22 (hétfő–kedd)",
  "jan. 11–15", "jan. 18–22", "jan. 25–29", "febr. 1–5", "febr. 8–12", "febr. 15–19", "febr. 22–26",
  "márc. 8–12", "márc. 15–19", "márc. 22–26", "márc. 29 – ápr. 2", "ápr. 5–9", "ápr. 12–16", "ápr. 19–23",
  "máj. 5–7 (szerda–péntek)", "máj. 10–14", "máj. 17–21", "máj. 24–28", "máj. 31 – jún. 4 (jún. 1. szünnap)", "jún. 7–11", "jún. 14–18"].map((d, i) => d && `${i}. hét · ${d}`);
const TART = "Tartalék – ismétlés, pótlás";

export const TANMENET_VII = [
  {
    n: 1, cim: "Bevezetés; kölcsönhatás és erő", idoszak: "1–7. hét · szept. 7 – okt. 23",
    tanterv: "Bevezetés · Fizikai mennyiségek, vektorok · Kölcsönhatás, erő", utana: "Őszi vakáció: okt. 24 – nov. 1.",
    leckek: [
      T(1, "Bevezetés; ismétlés a VI. osztályból; balesetvédelem", H[1], "ismétlés", { resz: [1] }),
      T(2, "Fizikai mennyiségek: skaláris és vektoriális mennyiségek", H[1], "elmélet", { resz: [6, 7] }),
      T(3, "Mértékegységek, átváltások, mérési hibák (ismétlés)", H[2], "ismétlés", { resz: [3] }),
      T(4, "A kölcsönhatás; hatásai; érintéses és érintés nélküli kölcsönhatás", H[2], "elmélet", { resz: [11, 12] }),
      T(5, "Az erő; ábrázolása léptékkel", H[3], "elmélet", { resz: [13, 8] }),
      T(6, "Az erő mérése: a dinamométer", H[3], "elmélet", { resz: [14] }),
      T(7, "A gravitációs erő és a súly", H[4], "elmélet", { resz: [21] }),
      T(8, "A tartóerő és a feszítőerő", H[4], "elmélet", { resz: [24, 23] }),
      T(9, "A súrlódási erő", H[5], "elmélet", { resz: [25] }),
      T(10, "A rugalmas erő; mágneses és elektromos erő", H[5], "elmélet", { resz: [22], kiserletezok: ["magnesek", "elektrizalas"] }),
      T(11, "Feladatmegoldás: erők ábrázolása, súly", H[6], "gyakorlás", { resz: [9] }),
      T(12, "KÍSÉRLETI ÓRA – Az erő mérése, erőfajták", H[6], "kísérleti óra", { magyarazat: "rugo", kiserletezok: ["skala-ero", "rugo", "suly", "surlodas", "hatasok"] }),
      T(13, "Összefoglalás – Kölcsönhatás és erő", H[7], "összefoglalás", { szoveg: F[1], magyarazat: "ero", teszt: "7/28" }),
      T(14, "Felmérő – Kölcsönhatás és erő", H[7], "felmérő", { felmero: "skaláris és vektoriális mennyiségek, átváltások, a kölcsönhatás és hatásai, az erő ábrázolása léptékkel, a dinamométer, súly (G = m · g), tartóerő, feszítőerő, súrlódási és rugalmas erő, mágneses és elektromos erő.", gyak: "a 11. és a 13. óra anyaga", teszt: "7/28" }),
    ],
  },
  {
    n: 2, cim: "Erők összegzése; Newton törvényei; súrlódás, rugalmasság", idoszak: "8–15. hét · nov. 2 – dec. 22",
    tanterv: "Kölcsönhatás: erők összegzése és felbontása, Newton I. és III. törvénye, erőfajták", utana: "Téli vakáció: dec. 23 – jan. 10.",
    leckek: [
      T(15, "Egy egyenes mentén ható erők eredője", H[8], "elmélet", { resz: [15], feladatlap: FL(4, 5) }),
      T(16, "Egymásra merőleges erők eredője", H[8], "elmélet", { resz: [5], feladatlap: FL(6, 7), magyarazat: "vii-erok" }),
      T(17, "A paralelogramma-szabály", H[9], "elmélet", { resz: [16], feladatlap: FL(8, 11, 12) }),
      T(18, "A sokszögszabály; erők felbontása", H[9], "elmélet", { resz: [17, 18], feladatlap: FL(9, 10) }),
      T(19, "Feladatmegoldás – erők összegzése", H[10], "gyakorlás", { feladatlap: FL(1, 2, 3), magyarazat: "eredo", kiserletezok: ["eroabra", "erok"] }),
      T(20, "Newton I. törvénye – a tehetetlenség elve", H[10], "elmélet", { resz: [19], feladatlap: FL(13, 14) }),
      T(21, "Newton III. törvénye – a hatás–ellenhatás elve", H[11], "elmélet", { resz: [20], feladatlap: FL(15, 16, 17) }),
      T(22, "A súly és a tömeg; szabadtest-ábra", H[11], "elmélet", { resz: [21, 24], feladatlap: FL(18, 19, 20, 21, 22) }),
      T(23, "A súrlódási erő kiszámítása: Fs = μ · N", H[12], "elmélet", { resz: [25], feladatlap: FL(24, 25, 26, 27) }),
      T(24, "A rugalmas erő: Hooke törvénye", H[12], "elmélet", { resz: [22], feladatlap: FL(29, 30, 31, 23) }),
      T(25, "Feladatmegoldás – erők", H[13], "gyakorlás", { resz: [27], feladatlap: FL(28) }),
      T(26, "KÍSÉRLETI ÓRA – Erők összegzése, súrlódás, rugalmasság", H[13], "kísérleti óra", { magyarazat: "eredo", kiserletezok: ["erok", "surlodas", "rugo", "tehetetlenseg"] }),
      T(27, "Összefoglalás – Kölcsönhatások", H[14], "összefoglalás", { szoveg: F[2], magyarazat: "vii-erok", teszt: "7/28" }),
      T(28, "Témazáró – Kölcsönhatások", H[14], "felmérő", { felmero: "erők összegzése (egy egyenes mentén, merőleges erők, paralelogramma- és sokszögszabály), Newton I. és III. törvénye, szabadtest-ábra, G = m · g, a súrlódási erő (Fs = μ · N), Hooke törvénye.", gyak: "a 19., a 25. és a 27. óra anyaga és a modul feladatlapja", teszt: "7/28" }),
      T(29, TART, H[15], "tartalék", { tartalek: true, extra: TARTALEK_VII_2[29] }),
      T(30, TART, H[15], "tartalék", { tartalek: true, extra: TARTALEK_VII_2[30] }),
    ],
  },
  {
    n: 3, cim: "Mechanikai munka, teljesítmény, energia", idoszak: "16–22. hét · jan. 11 – febr. 26",
    tanterv: "Mechanikai munka, teljesítmény, energia", utana: "Mobil vakáció (Hargita megye): márc. 1–7.",
    leckek: [
      T(31, "A mechanikai munka", H[16], "elmélet", { resz: [29] }),
      T(32, "A munka előjele; a súly és a súrlódás munkája", H[16], "elmélet", { magyarazat: "munka" }),
      T(33, "A teljesítmény", H[17], "elmélet", { resz: [30] }),
      T(34, "Feladatmegoldás – munka, teljesítmény", H[17], "gyakorlás", { magyarazat: "munka" }),
      T(35, "Az energia; a mozgási energia", H[18], "elmélet", { resz: [31] }),
      T(36, "A helyzeti energia (gravitációs és rugalmas)", H[18], "elmélet", { resz: [32] }),
      T(37, "A mechanikai energia megmaradása", H[19], "elmélet", { resz: [33, 34] }),
      T(38, "A hatásfok", H[19], "elmélet", { magyarazat: "munka" }),
      T(39, "Feladatmegoldás – energia, hatásfok", H[20], "gyakorlás", { resz: [35] }),
      T(40, "KÍSÉRLETI ÓRA – Munka, teljesítmény, energia", H[20], "kísérleti óra", { magyarazat: "energia", kiserletezok: ["rugo", "surlodas"] }),
      T(41, "Összefoglalás – Munka, energia", H[21], "összefoglalás", { szoveg: F[3], magyarazat: "energia", teszt: "7/36" }),
      T(42, "Felmérő – Munka, teljesítmény, energia", H[21], "felmérő", { felmero: "a mechanikai munka és előjele, a teljesítmény, a mozgási és a helyzeti energia, a mechanikai energia megmaradása, a hatásfok.", gyak: "a 34., a 39. és a 41. óra anyaga", teszt: "7/36" }),
      T(43, TART, H[22], "tartalék", { tartalek: true }),
      T(44, TART, H[22], "tartalék", { tartalek: true }),
    ],
  },
  {
    n: 4, cim: "A testek egyensúlya; egyszerű gépek; a nyomás", idoszak: "23–29. hét · márc. 8 – ápr. 23",
    tanterv: "A testek egyensúlya, egyszerű gépek · Folyadékok sztatikája", utana: "Tavaszi vakáció: ápr. 24 – máj. 4.",
    leckek: [
      T(45, "Merev test; haladó és forgó mozgás; a haladó egyensúly feltétele", H[23], "elmélet", { resz: [37] }),
      T(46, "A forgatónyomaték", H[23], "elmélet", { resz: [38] }),
      T(47, "A forgási egyensúly; a súlypont; az egyensúly fajtái", H[24], "elmélet", { resz: [39, 44, 45] }),
      T(48, "Az emelő", H[24], "elmélet", { resz: [41, 42] }),
      T(49, "A csiga", H[25], "elmélet", { resz: [43] }),
      T(50, "A lejtő; az egyszerű gépek és a munka", H[25], "elmélet", { resz: [26] }),
      T(51, "KÍSÉRLETI ÓRA – Egyensúly, egyszerű gépek", H[26], "kísérleti óra", { magyarazat: "egyensuly", kiserletezok: ["emelo", "merleg"] }),
      T(52, "Összefoglalás – Egyensúly, egyszerű gépek", H[26], "összefoglalás", { resz: [46], szoveg: F[4] }),
      T(53, "Felmérő – Egyensúly, egyszerű gépek", H[27], "felmérő", { felmero: "haladó és forgó mozgás, a haladó és a forgási egyensúly feltétele, forgatónyomaték, súlypont, az egyensúly fajtái, emelő, csiga, lejtő.", gyak: "az 52. óra anyaga", teszt: "7/47" }),
      T(54, "A nyomás", H[27], "elmélet", { resz: [48] }),
      T(55, "A hidrosztatikai nyomás; a közlekedőedények", H[28], "elmélet", { resz: [49, 50] }),
      T(56, "A légköri nyomás", H[28], "elmélet", { resz: [51, 52] }),
      T(57, "Pascal törvénye; a hidraulikus emelő", H[29], "elmélet", { resz: [53, 54] }),
      T(58, TART, H[29], "tartalék", { tartalek: true }),
    ],
  },
  {
    n: 5, cim: "Arkhimédész törvénye; úszás; a hang; év végi ismétlés", idoszak: "30–36. hét · máj. 5 – jún. 18",
    tanterv: "Folyadékok sztatikája · Mechanikai hullámok, a hang · Év végi ismétlés", utana: "Nyári vakáció: jún. 19-től.",
    leckek: [
      T(59, "Arkhimédész törvénye", H[30], "elmélet", { resz: [55] }),
      T(60, "Úszás, lebegés, elmerülés", H[30], "elmélet", { resz: [56] }),
      T(61, "Feladatmegoldás – nyomás, felhajtóerő", H[31], "gyakorlás", { resz: [57] }),
      T(62, "KÍSÉRLETI ÓRA – Nyomás, folyadékok, felhajtóerő", H[31], "kísérleti óra", { magyarazat: "folyadek", kiserletezok: ["nyomas", "felhajtoero", "suruseg"] }),
      T(63, "Összefoglalás – Folyadékok és gázok", H[32], "összefoglalás", { szoveg: F[5], magyarazat: "folyadek", teszt: "7/58" }),
      T(64, "Felmérő – Folyadékok és gázok", H[32], "felmérő", { felmero: "a nyomás, a hidrosztatikai nyomás, a közlekedőedények, a légköri nyomás, Pascal törvénye, Arkhimédész törvénye, úszás, lebegés, elmerülés.", gyak: "a 61. és a 63. óra anyaga", teszt: "7/58" }),
      T(65, "Mechanikai hullámok; a hang keletkezése", H[33], "elmélet", { resz: [59, 61] }),
      T(66, "A hang terjedése és jellemzői", H[33], "elmélet", { resz: [62, 63] }),
      T(67, "KÍSÉRLETI ÓRA – A hang", H[34], "kísérleti óra", { magyarazat: "hang", kiserletezok: ["hullam"] }),
      T(68, "Év végi ismétlés", H[34], "ismétlés", { resz: [65, 66, 67, 68] }),
      T(69, "Év végi felmérő", H[35], "felmérő", { felmero: "az egész év anyaga: erők és Newton törvényei, munka, teljesítmény, energia, egyensúly és egyszerű gépek, nyomás, Arkhimédész törvénye, a hang.", gyak: "a 68. óra anyaga", teszt: "7/68" }),
      T(70, "Tartalék / projektek bemutatása", H[35], "tartalék", { tartalek: true }),
      T(71, "Tartalék", H[36], "tartalék", { tartalek: true }),
      T(72, "Tartalék / év végi zárás", H[36], "tartalék", { tartalek: true }),
    ],
  },
];
