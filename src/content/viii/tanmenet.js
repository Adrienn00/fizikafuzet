/**
 * VIII. OSZTÁLY – A TANÁRNŐ TANMENETE 2026–2027 (átdolgozott, 2026. nov. 23.)
 * ----------------------------------------------------------------------------
 * Forrás: „Fizika VIII. osztály – Tanmenet 2026–2027 (átdolgozott, reális ütemezés)” (a tanárnő PDF-je, 2026-11-27),
 * Hargita megye, 35 tanítási hét, 70 óra. A weboldal VIII. osztálya EZT a számozást használja.
 * Ugyanúgy épül, mint a VI. és VII. osztály: a korábbi leckék (viii/modul-*.js, a RÉGI, nov. 25-i tanmenet
 * számozásával) a `resz` mezővel kerülnek az órákba (content/index.js).
 *   feladatok: a tanárnő feladatlap-számai az órán (a II. modul feladatlapja 1–26, az ismétlő feladatlap 101–112)
 *   megtartva / tartalek: mint a többi osztálynál
 * A 15–20. órát a tanmenet egy sorban adja („megtartva”) – témánként egy-egy órára bontottuk.
 */
import { TARTALEK_VIII_2 } from "./tartalek-2.js";
const T = (n, cim, het, tipus, o = {}) => ({ n, cim, het, tipus, ...o });
const H = {
  8: "8–10. hét · nov. 2–20", 11: "11. hét · nov. 23–27", 12: "12. hét · nov. 30 – dec. 4 (nov. 30., dec. 1. szünnap)",
  13: "13. hét · dec. 7–11", 14: "14. hét · dec. 14–18", 15: "15. hét · dec. 21–22 (hétfő–kedd)",
  16: "16. hét · jan. 11–15", 17: "17. hét · jan. 18–22", 18: "18. hét · jan. 25–29", 19: "19. hét · febr. 1–5",
  20: "20. hét · febr. 8–12", 21: "21. hét · febr. 15–19", 22: "22. hét · febr. 22–26",
  23: "23. hét · márc. 8–12", 24: "24. hét · márc. 15–19", 25: "25. hét · márc. 22–26", 26: "26. hét · márc. 29 – ápr. 2",
  27: "27. hét · ápr. 5–9", 28: "28. hét · ápr. 12–16", 29: "29. hét · ápr. 19–23",
  30: "30. hét · máj. 5–7 (szerda–péntek)", 31: "31. hét · máj. 10–14", 32: "32. hét · máj. 17–21", 33: "33. hét · máj. 24–28",
  34: "34. hét · máj. 31 – jún. 4 (jún. 1. szünnap)", 35: "35. hét · jún. 7–11",
};
const MT = { megtartva: true };
const TART = { tartalek: true };

export const TANMENET_VIII = [
  {
    n: 1, cim: "Bevezető ismétlés. Hőtani jelenségek", idoszak: "1–7. hét · szept. 7 – okt. 23", tanterv: "Bevezető ismétlés · 1. egység: Hőtani jelenségek",
    utana: "Őszi vakáció: okt. 24 – nov. 1.",
    leckek: [
      T(1, "Ismétlés: mechanika (erők, munka, energia)", "1. hét · szept. 7–11", "ismétlés", { megtartva: true, resz: [1] }),
      T(2, "Ismétlés: hőtani alapfogalmak (VI. osztály); bemeneti felmérés", "1. hét · szept. 7–11", "értékelés", { megtartva: true, resz: [2] }),
      T(3, "A Brown-mozgás; a hőmozgás", "2. hét · szept. 14–18", "kísérlet", { megtartva: true, resz: [3] }),
      T(4, "A diffúzió; az ozmózis", "2. hét · szept. 14–18", "kísérlet", { megtartva: true, resz: [4] }),
      T(5, "Hőállapot, termikus egyensúly, hőmérséklet; hőmérsékleti skálák (Celsius, Kelvin)", "3. hét · szept. 21–25", "új anyag", { megtartva: true, resz: [5] }),
      T(6, "A hő mint folyamatmennyiség; a belső energia és változtatása (hőközlés, munkavégzés)", "3. hét · szept. 21–25", "új anyag", { megtartva: true, resz: [6] }),
      T(7, "A hőterjedés módjai: hővezetés, hőáramlás, hősugárzás; a termosz", "4. hét · szept. 28 – okt. 2", "kísérlet", { megtartva: true, resz: [7] }),
      T(8, "Fajhő, hőkapacitás; Q = m · c · Δt", "4. hét · szept. 28 – okt. 2", "új anyag", { megtartva: true, resz: [8] }),
      T(9, "Feladatmegoldás: hőmennyiség", "5. hét · okt. 5–9 (okt. 5. szünnap)", "gyakorlás", { megtartva: true, resz: [9] }),
      T(10, "Hőcsere és hőegyensúly; kalorimetria, keverési feladatok", "5. hét · okt. 5–9 (okt. 5. szünnap)", "új anyag", { megtartva: true, resz: [10] }),
      T(11, "Egy szilárd test fajhőjének meghatározása", "6. hét · okt. 12–16", "kísérlet", { megtartva: true, resz: [11] }),
      T(12, "Feladatmegoldás: összefoglaló feladatlap (hőjelenségek)", "6. hét · okt. 12–16", "gyakorlás", { megtartva: true, resz: [12] }),
      T(13, "Összefoglalás – Hőjelenségek", "7. hét · okt. 19–23", "ismétlés", { megtartva: true, resz: [13] }),
      T(14, "Felmérő dolgozat – Hőjelenségek", "7. hét · okt. 19–23", "értékelés", { megtartva: true, resz: [14] }),
    ],
  },
  {
    n: 2, cim: "Halmazállapot-változások, hőerőgépek. Elektrosztatika, az egyszerű áramkör", idoszak: "8–15. hét · nov. 2 – dec. 22",
    tanterv: "1. egység (befejezés) · 2. egység: Elektromos és mágneses jelenségek", utana: "Téli vakáció: dec. 23 – jan. 10.",
    leckek: [
      T(15, "Halmazállapotok; olvadás, fagyás", H[8], "megtartva", { ...MT, resz: [15], feladatok: [1, 2, 3] }),
      T(16, "Az olvadáshő", H[8], "megtartva", { ...MT, resz: [16], feladatok: [4, 5, 6] }),
      T(17, "Párolgás, forrás, lecsapódás", H[8], "megtartva", { ...MT, resz: [17], feladatok: [7, 8, 9] }),
      T(18, "A párolgáshő", H[8], "megtartva", { ...MT, resz: [18], feladatok: [10, 11] }),
      T(19, "A víz melegítési görbéje", H[8], "megtartva", { ...MT, resz: [18], feladatok: [12] }),
      T(20, "A fűtőanyagok bevezetése", H[8], "megtartva", { ...MT, resz: [19], feladatok: [] }),
      T(21, "Fűtőanyagok, fűtőérték (Q = m · q); hőerőgépek, a négyütemű motor (röviden)", H[11], "új anyag", { resz: [19], feladatok: [13, 14, 15] }),
      T(22, "Ismétlő feladatlap: halmazállapot-változások", H[11], "gyakorlás", { resz: [20], feladatok: [101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112] }),
      T(23, "Az elektromos töltés; elektromozás dörzsöléssel", H[12], "kísérlet", { resz: [21], feladatok: [16, 17, 18] }),
      T(24, "Töltött testek kölcsönhatása; vezetők és szigetelők", H[12], "kísérlet", { resz: [22, 23], feladatok: [19, 20, 21] }),
      T(25, "Elektromozás megosztással; az elektroszkóp; a villám", H[13], "kísérlet", { resz: [23, 24], feladatok: [22, 23] }),
      T(26, "Az elektromos áram; az egyszerű áramkör, kapcsolási rajz", H[13], "kísérlet", { resz: [24, 25], feladatok: [24] }),
      T(27, "A feszültség és az áramerősség (minőségi tárgyalás)", H[14], "új anyag", { resz: [26, 27], feladatok: [25, 26] }),
      T(28, "Projektbemutatók", H[14], "értékelés", { resz: [30] }),
      T(29, "Tartalék (szünnap, lemaradás pótlása)", H[15], "tartalék", { ...TART, extra: TARTALEK_VIII_2[29], resz: [29], feladatok: [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26] }),
      T(30, "Tartalék (szünnap, projektbemutatók folytatása)", H[15], "tartalék", { ...TART, extra: TARTALEK_VIII_2[30] }),
    ],
  },
  {
    n: 3, cim: "Elektromos ellenállás, Ohm törvénye, kapcsolások. Elektromos energia. Elektromágnes", idoszak: "16–22. hét · jan. 11 – febr. 26",
    tanterv: "2. egység (folytatás és vége): Elektromos és mágneses jelenségek", utana: "Sí-szünet (Hargita megye): márc. 1–7.",
    leckek: [
      T(31, "Áramerősség és feszültség mérése (laborgyakorlat); I = q / Δt", H[16], "kísérlet", { resz: [28, 27] }),
      T(32, "Az elektromos ellenállás; Ohm törvénye áramkörrészre", H[16], "kísérlet", { resz: [31, 32] }),
      T(33, "Mitől függ a vezeték ellenállása?", H[17], "kísérlet", { resz: [33] }),
      T(34, "Feladatok: Ohm törvénye; a teljes áramkör (minőségileg)", H[17], "gyakorlás", { resz: [34, 35] }),
      T(35, "Ellenállások soros kapcsolása", H[18], "kísérlet", { resz: [36] }),
      T(36, "Ellenállások párhuzamos kapcsolása", H[18], "kísérlet", { resz: [37] }),
      T(37, "Az elektromos energia és teljesítmény; a villanyszámla (kWh)", H[19], "új anyag", { resz: [39, 41] }),
      T(38, "Joule törvénye; az olvadóbiztosíték; érintésvédelem", H[19], "kísérlet", { resz: [40] }),
      T(39, "Az áram mágneses hatása; az elektromágnes; az elektromos motor", H[20], "kísérlet", { resz: [42, 43] }),
      T(40, "Az elektromágneses indukció; a generátor (minőségi tárgyalás)", H[20], "kísérlet", { resz: [44] }),
      T(41, "Összefoglalás – Elektromos és mágneses jelenségek", H[21], "ismétlés", { resz: [45] }),
      T(42, "Felmérő – Elektromos és mágneses jelenségek", H[21], "értékelés", { resz: [46] }),
      T(43, "Tartalék", H[22], "tartalék", { ...TART, resz: [38] }),
      T(44, "Tartalék", H[22], "tartalék", TART),
    ],
  },
  {
    n: 4, cim: "Geometriai optika. Energia és élet", idoszak: "23–29. hét · márc. 8 – ápr. 23",
    tanterv: "3. egység: Geometriai optika · 4. egység: Energia és élet", utana: "Tavaszi vakáció: ápr. 24 – máj. 4.",
    leckek: [
      T(45, "Fényforrások; a fény terjedése és sebessége", H[23], "kísérlet", { resz: [47, 48] }),
      T(46, "A fényvisszaverődés törvényei; képalkotás síktükörben", H[23], "kísérlet", { resz: [49, 50] }),
      T(47, "A fénytörés; a törésmutató; a teljes visszaverődés", H[24], "kísérlet", { resz: [51, 52] }),
      T(48, "Feladatok: visszaverődés, törés", H[24], "gyakorlás", { resz: [53] }),
      T(49, "Lencsék: gyűjtő- és szórólencse; a fókusz", H[25], "kísérlet", { resz: [54] }),
      T(50, "Képalkotás gyűjtőlencsével; képszerkesztés", H[25], "új anyag", { resz: [55, 56] }),
      T(51, "Feladatok: képszerkesztés", H[26], "gyakorlás", { resz: [57] }),
      T(52, "Optikai eszközök: a szem, a lupa, a fényképezőgép, a mikroszkóp", H[26], "új anyag", { resz: [58, 59] }),
      T(53, "A fény színekre bontása (diszperzió)", H[27], "kísérlet", { resz: [60] }),
      T(54, "Összefoglalás – Optika", H[27], "ismétlés", { resz: [61] }),
      T(55, "Felmérő – Optika", H[28], "értékelés", { resz: [62] }),
      T(56, "Energiaformák, energiaforrások; energiaátalakulások, az energia megmaradása", H[28], "új anyag", { resz: [63] }),
      T(57, "Megújuló energiaforrások", H[29], "gyakorlás", { resz: [64] }),
      T(58, "Tartalék", H[29], "tartalék", TART),
    ],
  },
  {
    n: 5, cim: "Energiatakarékosság. Év végi ismétlés", idoszak: "30–35. hét · máj. 5 – jún. 11",
    tanterv: "4. egység (vége) · év végi ismétlés", utana: "A VIII. osztály jún. 11-én zár.",
    leckek: [
      T(59, "Energiatakarékosság a háztartásban (tanulói munkák)", H[30], "gyakorlás", { resz: [65] }),
      T(60, "Év végi ismétlés: hőtan", H[30], "ismétlés", { resz: [66] }),
      T(61, "Év végi ismétlés: elektromosság", H[31], "ismétlés", { resz: [66] }),
      T(62, "Év végi ismétlés: optika, energia", H[31], "ismétlés", { resz: [67] }),
      T(63, "Év végi felmérő", H[32], "értékelés", { resz: [68] }),
      T(64, "A felmérő megbeszélése", H[32], "gyakorlás", { szoveg: "## A felmérő megbeszélése\n\nEzen az órán közösen átnézzük az év végi felmérő feladatait: ki hol hibázott, és hogyan kell helyesen megoldani. Amit sokan elrontottak, azt még egyszer gyakoroljuk – a 60–62. óra feladataiból." }),
      T(65, "Tartalék", H[33], "tartalék", TART),
      T(66, "Tartalék", H[33], "tartalék", TART),
      T(67, "Tartalék", H[34], "tartalék", TART),
      T(68, "Tartalék", H[34], "tartalék", TART),
      T(69, "Tartalék", H[35], "tartalék", TART),
      T(70, "Tartalék / zárás", H[35], "tartalék", TART),
    ],
  },
];
