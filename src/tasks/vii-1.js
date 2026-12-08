/**
 * VII. osztály · I. modul – Bevezetés. Matematikai modellek. A kölcsönhatás (1–14. óra) feladatai.
 * Szerkezet: lásd vi-2-mozgas.js. Forrás: a hivatalos VII. osztályos tankönyv I. és II. egysége
 * (Minisztérium, OM 5420/2024; Litera, magyar kiadás 2025) – saját szöveggel, saját számokkal.
 */
import { rnd, pick, pickN, shuffle, f, betu, NEV, table } from "./_helpers.js";

const MENNY = [["tömeg", "skaláris"], ["sebesség", "vektoriális"], ["térfogat", "skaláris"], ["erő", "vektoriális"], ["idő", "skaláris"], ["sűrűség", "skaláris"], ["gyorsulás", "vektoriális"],
  ["hőmérséklet", "skaláris"], ["elmozdulás", "vektoriális"], ["terület", "skaláris"], ["súly", "vektoriális"], ["hosszúság", "skaláris"]];
const PIT = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25], [15, 20, 25], [20, 21, 29], [9, 40, 41]];
const LEPESEK = ["A cél megfogalmazása", "A munkahipotézis (feltevés) megfogalmazása", "A kísérlet megtervezése és a táblázat elkészítése", "Az eszközök kiválasztása és ellenőrzése", "A mérések elvégzése, az adatok lejegyzése", "A számítások és a mérési hibák meghatározása", "A következtetések megfogalmazása"];
const HATASOK = [
  ["A kalapács beveri a szöget a deszkába.", "érintkezési", "dinamikus és statikus"], ["A mágnes magához húzza a vasgolyót.", "távolhatás", "dinamikus"],
  ["A leejtett gyurmagolyó a padlón belapul.", "érintkezési", "statikus"], ["A Föld vonzza a leeső almát.", "távolhatás", "dinamikus"],
  ["A kapus elkapja a labdát.", "érintkezési", "dinamikus"], ["A megdörzsölt vonalzó magához vonzza a papírfecniket.", "távolhatás", "dinamikus"],
  ["Az íj húrja megfeszül, amikor kihúzzuk.", "érintkezési", "statikus"], ["A teniszütő visszaüti a labdát, közben a labda behorpad.", "érintkezési", "dinamikus és statikus"],
];

export default {
  1: {
    tipus: "Skaláris vagy vektoriális mennyiség?",
    alap: { k: [0, 1, 2, 3, 6, 9] },
    uj: () => ({ k: pickN(MENNY.map((_, i) => i), 6) }),
    szoveg: p => `Sorold a mennyiségeket két csoportba: skaláris vagy vektoriális?<p>${p.k.map((k, i) => `${betu(i)} ${MENNY[k][0]}`).join(" · ")}</p>`,
    megoldas: p => ({
      lepesek: [["A kérdés", "Elég-e egy szám (és mértékegység) a megadásához? Ha igen: <b>skaláris</b>. Ha a <b>nagyság</b> mellett az <b>irány</b>, az <b>irányítás</b> és a <b>támadáspont</b> is kell: <b>vektoriális</b>."]]
        .concat(p.k.map((k, i) => [`${betu(i)} ${MENNY[k][0]}`, `<b>${MENNY[k][1]}</b>`])),
      valasz: `Skaláris: ${p.k.filter(k => MENNY[k][1] === "skaláris").map(k => MENNY[k][0]).join(", ") || "–"} · Vektoriális: ${p.k.filter(k => MENNY[k][1] === "vektoriális").map(k => MENNY[k][0]).join(", ") || "–"}`,
      miert: "Gondolatkísérlet: ha telefonon csak egy számot mondasz („5 m/s-mal dobtam el”), a másik még nem tudja, merre repült a labda – a sebesség tehát vektor.",
    }),
  },

  2: {
    tipus: "A kísérlet lépéseinek sorrendje",
    alap: { s: [4, 0, 6, 2, 1, 5, 3] },
    uj: () => ({ s: shuffle([0, 1, 2, 3, 4, 5, 6]) }),
    szoveg: p => `Egy kísérlet lépései összekeveredtek. Állítsd őket helyes sorrendbe!<ul>${p.s.map((k, i) => `<li>${betu(i)} ${LEPESEK[k]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["A négy szakasz", "I. Tervezés (cél, hipotézis, terv, táblázat) → II. Előkészítés (eszközök kiválasztása, ellenőrzése) → III. Végrehajtás (mérés, lejegyzés) → IV. Elemzés (számítás, hibák, következtetés)."],
        ["A helyes sorrend", [0, 1, 2, 3, 4, 5, 6].map(k => `${betu(p.s.indexOf(k))} ${LEPESEK[k]}`).join("<br>")]],
      valasz: [0, 1, 2, 3, 4, 5, 6].map(k => betu(p.s.indexOf(k)).replace(")", "")).join(" → "),
      miert: "A kísérlet nem „próbálgatás”: előre tervezünk, és csak a mérések után vonunk le következtetést.",
    }),
  },

  3: {
    tipus: "Püthagorasz tétele: az átfogó",
    alap: { t: 1, k: 1, mi: "Egy létra" },
    uj: () => ({ t: rnd(0, PIT.length - 1), k: pick([1, 2, 10]), mi: pick(["Egy ferdén kifeszített kötél", "Egy téglalap alakú telek átlója", "Egy derékszögű háromszög alakú vitorla leghosszabb oldala", "Egy rámpa"]) }),
    szoveg: p => { const [a, b] = PIT[p.t]; return p.mi === "Egy létra" ? `Egy létra alja ${a * p.k} dm-re van a faltól, a teteje ${b * p.k} dm magasan éri a falat. Milyen hosszú a létra?` : `${p.mi}: a két derékszögű oldal (befogó) ${a * p.k} m és ${b * p.k} m. Milyen hosszú a harmadik oldal (az átfogó)?`; },
    megoldas: p => { const [a, b, c] = PIT[p.t].map(x => x * p.k), e = p.mi === "Egy létra" ? "dm" : "m";
      return {
        adatok: [`b₁ = ${a} ${e}`, `b₂ = ${b} ${e}`], keres: ["á = ?"],
        lepesek: [
          ["1. A tétel", "Derékszögű háromszögben a befogók négyzetének összege egyenlő az átfogó négyzetével: <span class=\"formula\">b₁² + b₂² = á²</span>"],
          ["2. Behelyettesítés", `<span class="formula">á² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}</span>`],
          ["3. Gyökvonás", `Melyik szám négyzete ${c * c}? <span class="formula">á = ${c} ${e}</span>`],
        ],
        valasz: `á = <b>${c} ${e}</b>`,
        miert: "Ellenőrzés: az átfogó mindig a leghosszabb oldal, de rövidebb, mint a két befogó összege.",
      }; },
    ell: p => [{ c: "á", a: PIT[p.t][2] * p.k, e: p.mi === "Egy létra" ? "dm" : "m" }],
  },

  4: {
    tipus: "Elmozdulás két merőleges irányban",
    alap: { t: 0, k: 100, ir: ["északra", "keletre"] },
    uj: () => ({ t: rnd(0, PIT.length - 1), k: pick([1, 10, 100]), ir: pick([["északra", "keletre"], ["északra", "nyugatra"], ["délre", "keletre"], ["keletre", "északra"]]) }),
    szoveg: p => { const [a, b] = PIT[p.t].map(x => x * p.k); return `${NEV()} egy tisztásról ${a} m-t megy ${p.ir[0]}, majd ${b} m-t ${p.ir[1]}. a) Mekkora utat tett meg? b) Milyen messze van a kiindulási ponttól (mekkora az elmozdulás nagysága)?`; },
    megoldas: p => { const [a, b, c] = PIT[p.t].map(x => x * p.k);
      return {
        lepesek: [
          ["a) A megtett út", `Az utak összeadódnak: <span class="formula">${a} m + ${b} m = ${a + b} m</span>`],
          ["b) Az elmozdulás", `Az elmozdulásvektor a kezdő- és a végpontot köti össze – egy derékszögű háromszög átfogója: <span class="formula">d² = ${a}² + ${b}² = ${c * c} → d = ${c} m</span>`],
        ],
        valasz: `a) ${a + b} m · b) <b>${c} m</b>`,
        miert: "Az elmozdulás vektor: a nagysága kisebb lehet, mint a megtett út, ha a test irányt változtat.",
      }; },
    ell: p => [{ c: "a) út", a: (PIT[p.t][0] + PIT[p.t][1]) * p.k, e: "m" }, { c: "b) elmozdulás", a: PIT[p.t][2] * p.k, e: "m" }],
  },

  5: {
    tipus: "Vektor ábrázolása léptékkel",
    alap: { F1: 120, L1: 8, L2: 6 },
    uj: () => { const sc = pick([5, 10, 15, 20, 25]), L1 = rnd(3, 10), L2 = rnd(2, 12); return { F1: sc * L1, L1, L2 }; },
    szoveg: p => `Egy ${p.F1} N nagyságú erőt ${p.L1} cm hosszú nyíllal ábrázoltak. a) Mekkora a lépték (1 cm hány N)? b) Mekkora az az erő, amelyet ugyanebben a léptékben ${p.L2} cm-es nyíl jelöl?`,
    megoldas: p => { const sc = p.F1 / p.L1;
      return {
        lepesek: [
          ["a) A lépték", `<span class="formula">${p.F1} N : ${p.L1} cm = ${f(sc)} N/cm</span> – 1 cm ↔ ${f(sc)} N.`],
          ["b) A második erő", `<span class="formula">F₂ = ${p.L2} cm · ${f(sc)} N/cm = ${f(sc * p.L2)} N</span>`],
        ],
        valasz: `a) 1 cm ↔ ${f(sc)} N · b) <b>${f(sc * p.L2)} N</b>`,
        miert: "A nyíl hossza arányos a vektor nagyságával – ezért kell léptéket választani.",
      }; },
    ell: p => [{ c: "b) F₂", a: p.F1 / p.L1 * p.L2, e: "N" }],
  },

  6: {
    tipus: "Vektor szorzása számmal",
    alap: { v: 4, k: [3, -2, 0.5] },
    uj: () => ({ v: pick([2, 3, 4, 5, 6, 8, 10]), k: pickN([2, 3, 4, -1, -2, -3, 0.5], 3) }),
    szoveg: p => `Egy kiskocsi sebessége v = ${p.v} m/s, keleti irányítással. Add meg a következő vektorok nagyságát és irányítását: ${p.k.map((k, i) => `${betu(i)} ${f(k)} · v`).join("; ")}.`,
    megoldas: p => ({
      lepesek: [["A szabály", "Számmal szorzáskor az irány megmarad, a nagyság a szám abszolút értékével szorzódik. <b>Pozitív</b> szám: az irányítás ugyanaz; <b>negatív</b>: ellentétes."]]
        .concat(p.k.map((k, i) => [`${betu(i)} ${f(k)} · v`, `nagysága |${f(k)}| · ${p.v} = <b>${f(Math.abs(k) * p.v)} m/s</b>, irányítása: <b>${k > 0 ? "kelet" : "nyugat"}</b>`])),
      valasz: p.k.map((k, i) => `${betu(i)} ${f(Math.abs(k) * p.v)} m/s ${k > 0 ? "kelet" : "nyugat"} felé`).join(" · "),
      miert: "Így kapjuk a súlyt is: a G vektor a tömeg (skalár) és a nehézségi gyorsulás (vektor) szorzata.",
    }),
    ell: p => p.k.map((k, i) => ({ c: `${betu(i)} nagyság`, a: Math.abs(k) * p.v, e: "m/s" })),
  },

  7: {
    tipus: "A kölcsönhatás fajtái és következményei",
    alap: { k: [0, 1, 2, 3] },
    uj: () => ({ k: pickN(HATASOK.map((_, i) => i), 4) }),
    szoveg: p => `Érintkezési kölcsönhatás vagy távolhatás? Statikus vagy dinamikus a következménye?<ul>${p.k.map((k, i) => `<li>${betu(i)} ${HATASOK[k][0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["Két kérdés", "<b>Összeérnek a testek?</b> → érintkezési; ha nem → távolhatás. <b>Mi változik?</b> Az alak → statikus; a mozgásállapot → dinamikus."]]
        .concat(p.k.map((k, i) => [`${betu(i)} ${HATASOK[k][0]}`, `<b>${HATASOK[k][1]}</b> kölcsönhatás, <b>${HATASOK[k][2]}</b> következmény`])),
      valasz: p.k.map((k, i) => `${betu(i)} ${HATASOK[k][1]}, ${HATASOK[k][2]}`).join(" · "),
      miert: "Egy kölcsönhatásnak egyszerre lehet statikus és dinamikus következménye is (a szög elindul és a fa benyomódik).",
    }),
  },

  8: {
    tipus: "Az erővektor jellemzői",
    alap: { i: 0 },
    uj: () => ({ i: rnd(0, ERO_LEIR.length - 1) }),
    szoveg: p => `${ERO_LEIR[p.i][0]} Add meg az erő négy jellemzőjét: támadáspont, irány, irányítás, nagyság!`,
    megoldas: p => { const [, tam, ir, irt, nagy] = ERO_LEIR[p.i];
      return {
        lepesek: [["A négy jellemző", `<b>támadáspont:</b> ${tam}<br><b>irány:</b> ${ir}<br><b>irányítás:</b> ${irt}<br><b>nagyság:</b> ${nagy}`]],
        valasz: `${tam}; ${ir}; ${irt}; ${nagy}`,
        miert: "Az erő vektor: a nagysága mellett az is számít, hol és merre hat – ezért ábrázoljuk nyíllal.",
      }; },
  },

  9: {
    tipus: "A dinamométer leolvasása",
    alap: { max: 5, oszt: 10, ert: 32 },
    uj: () => { const max = pick([1, 2, 5, 10]), oszt = pick([5, 10]); return { max, oszt, ert: rnd(1, max * oszt - 1) }; },
    szoveg: p => `Egy dinamométer méréshatára ${p.max} N, és minden newtonnyi rész ${p.oszt} egyenlő osztásra van osztva. a) Mekkora a beosztásérték? b) Mekkora erőt mér, ha a mutató a ${Math.floor(p.ert / p.oszt)} N-os vonás után a ${p.ert % p.oszt}. kis vonásnál áll?`,
    megoldas: p => { const be = 1 / p.oszt, F = p.ert * be;
      return {
        lepesek: [
          ["a) Beosztásérték", `<span class="formula">1 N : ${p.oszt} = ${f(be)} N</span>`],
          ["b) Leolvasás", `<span class="formula">${Math.floor(p.ert / p.oszt)} N + ${p.ert % p.oszt} · ${f(be)} N = ${f(F)} N</span>`],
        ],
        valasz: `a) ${f(be)} N · b) <b>${f(F)} N</b>`,
        miert: "A dinamométer rugója a ráakasztott test súlyával arányosan nyúlik meg – ezért egyenletes a skála.",
      }; },
    ell: p => [{ c: "b) F", a: p.ert / p.oszt, e: "N" }],
  },

  10: {
    tipus: "★ Készíts dinamométert: a skála kiszámítása",
    alap: { k: 25, F: [0.5, 1, 1.5, 2] },
    uj: () => ({ k: pick([10, 20, 25, 40, 50, 100]), F: pickN([0.2, 0.5, 1, 1.5, 2, 3], 4).sort((a, b) => a - b) }),
    szoveg: p => `★ A saját készítésű dinamométerünk rugóját egy 100 g-os nehezék ${f(1 / p.k * 100, 2)} cm-rel nyújtja meg (g = 10 N/kg). a) Mekkora a rugó rugalmassági állandója N/m-ben? b) Hány cm-re a nullától kell bejelölni a skálán a következő erőket: ${p.F.map(x => f(x) + " N").join(", ")}?`,
    megoldas: p => { const dl0 = 1 / p.k;
      return {
        lepesek: [
          ["a) Rugalmassági állandó", `A nehezék súlya G = 0,1 kg · 10 N/kg = 1 N; Δl = ${f(dl0 * 100, 2)} cm = ${f(dl0, 4)} m. <span class="formula">k = F / Δl = 1 N : ${f(dl0, 4)} m = ${p.k} N/m</span>`],
          ["b) A skála jelei", `Δl = F / k: ` + p.F.map(F => `${f(F)} N → ${f(F / p.k * 100, 2)} cm`).join(" · ")],
        ],
        valasz: `a) k = <b>${p.k} N/m</b> · b) ${p.F.map(F => f(F / p.k * 100, 2) + " cm").join(", ")}`,
        miert: "Mivel F = k · Δl, a jelek egyenlő közönként követik egymást – a skála egyenletes.",
      }; },
    ell: p => [{ c: "a) k", a: p.k, e: "N/m" }],
  },
};

const ERO_LEIR = [
  ["Bence vízszintesen jobbra húzza a szánkót egy kötéllel, 40 N erővel.", "a kötél és a szánkó találkozási pontja", "vízszintes (a kötél egyenese)", "jobbra, a szánkótól a kötél felé", "40 N"],
  ["Egy 2 kg-os könyv nyugszik az asztalon. Vizsgáld a könyv súlyát! (g = 10 N/kg)", "a könyv súlypontja", "függőleges", "lefelé, a Föld középpontja felé", "20 N"],
  ["A mágnes 0,5 N erővel vonzza a tőle balra levő vasgolyót.", "a vasgolyó (középpontja)", "a golyót és a mágnest összekötő vízszintes egyenes", "a golyótól a mágnes felé (jobbra)", "0,5 N"],
  ["A futballista a labdát 300 N erővel, ferdén fölfelé rúgja.", "a labda azon pontja, ahol a cipő éri", "ferde (a rúgás egyenese)", "ferdén fölfelé, a labda belseje felé", "300 N"],
];
