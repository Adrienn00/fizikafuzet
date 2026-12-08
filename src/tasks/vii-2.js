/**
 * VII. osztály · II. modul – Erők. A mechanikai munka (15–30. óra) feladatai.
 * Szerkezet: lásd vi-2-mozgas.js. Forrás: a hivatalos VII. osztályos tankönyv II. és III. egysége
 * (Minisztérium, OM 5420/2024; Litera, magyar kiadás 2025) – saját szöveggel, saját számokkal. g = 10 N/kg.
 */
import { rnd, pick, pickN, shuffle, f, betu, NEV, table } from "./_helpers.js";

const PIT = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [12, 16, 20], [8, 15, 17], [30, 40, 50], [15, 20, 25]];
const BOLYGO = [["a Földön", 10], ["a Holdon", 1.6], ["a Marson", 3.7], ["a Jupiteren", 24.8], ["a Vénuszon", 8.9]];
const TEHET = [
  ["Miért lódul előre a gördeszkás, amikor a gördeszka egy kőbe ütközik?", "A gördeszka megáll, a gördeszkás teste a tehetetlensége miatt megtartja a sebességét, és előrebukik."],
  ["Miért nyomódunk a kanyar külső oldala felé, amikor a busz nagy sebességgel kanyarodik?", "A testünk a tehetetlensége miatt az eredeti irányban haladna tovább, a busz viszont befordul alattunk."],
  ["Miért kell a teherautónak hosszabb fékút, mint a személyautónak?", "Nagyobb a tömege, tehát nagyobb a tehetetlensége: nehezebb megváltoztatni a mozgásállapotát."],
  ["Miért gurul tovább egy darabig a gördeszka, ha már nem lökjük magunkat?", "A tehetetlensége miatt megtartja a mozgását; csak a súrlódás és a levegő fékezi le lassan."],
  ["Miért esik ki a por a megütött szőnyegből?", "A szőnyeg hirtelen elmozdul, a porszemek a tehetetlenségük miatt helyben maradnak."],
  ["Mi történne a világűrben egy meglökött labdával, ahol semmi sem fékezi?", "A tehetetlenség elve szerint egyenes vonalú egyenletes mozgással haladna tovább, amíg valami meg nem állítja."],
];
const HATAS = [
  ["A gördeszkán álló gyerek eltolja magától a falat.", "A gyerek keze erővel hat a falra; a fal ugyanakkora, ellentétes irányítású erővel hat a gyerekre – ezért a gyerek gurul hátra."],
  ["A csónakban ülő fiú a saját vitorlájára fúj.", "A kifújt levegő előre tolja a vitorlát, de ugyanakkora erővel hátra tolja a fiút (és vele a csónakot) – a csónak nem indul el."],
  ["Az anya maga előtt tolja a babakocsit.", "Az anya előre tolja a kocsit, a kocsi fogantyúja ugyanakkora erővel hátrafelé nyomja az anya kezét."],
  ["A rakéta hátrafelé löki ki a forró gázokat.", "A rakéta hátra löki a gázt; a gáz ugyanakkora erővel előre löki a rakétát – ezért emelkedik."],
  ["Az úszó hátrafelé tolja a vizet.", "Az úszó keze hátra tolja a vizet, a víz előre tolja az úszót."],
  ["A Föld vonzza az almát.", "Az alma is ugyanakkora erővel vonzza a Földet; ennek a hatása a Föld óriási tömege miatt észrevehetetlen."],
];

export default {
  1: {
    tipus: "Egy egyenes mentén ható erők eredője",
    alap: { F: [120, 80, 50], ir: [1, 1, -1] },
    uj: () => ({ F: [rnd(2, 30) * 10, rnd(2, 30) * 10, rnd(1, 20) * 10], ir: [1, pick([1, -1]), pick([1, -1])] }),
    szoveg: p => `Egy ládát hárman húznak ugyanazon egyenes mentén: ${p.F.map((F, i) => `${betu(i)} ${F} N ${p.ir[i] > 0 ? "jobbra" : "balra"}`).join(", ")}. Mekkora és merre mutat az eredő erő?`,
    megoldas: p => { const R = p.F.reduce((s, F, i) => s + F * p.ir[i], 0);
      return {
        lepesek: [
          ["1. Előjelek", "Egy egyenes mentén az egyik irányítást pozitívnak (jobbra +), a másikat negatívnak (balra −) vesszük."],
          ["2. Összegzés", `<span class="formula">R = ${p.F.map((F, i) => (p.ir[i] > 0 ? "+" : "−") + " " + F).join(" ").replace(/^\+ /, "")} = ${R} N</span>`],
        ],
        valasz: R === 0 ? "Az eredő <b>0 N</b> – a láda egyensúlyban van." : `R = <b>${Math.abs(R)} N</b>, ${R > 0 ? "jobbra" : "balra"}`,
        miert: "Azonos irányítású erők összeadódnak, ellentétesek kivonódnak. Ha az eredő nulla, a test nyugalomban marad vagy egyenletesen mozog.",
      }; },
    ell: p => [{ c: "|R|", a: Math.abs(p.F.reduce((s, F, i) => s + F * p.ir[i], 0)), e: "N" }],
  },

  2: {
    tipus: "Két, egymásra merőleges erő eredője (paralelogramma-szabály)",
    alap: { t: 0, k: 10 },
    uj: () => ({ t: rnd(0, PIT.length - 1), k: pick([1, 2, 5, 10]) }),
    szoveg: p => { const [a, b] = PIT[p.t].map(x => x * p.k); return `Egy uszályt két vontatóhajó húz: az egyik ${a} N, a másik ${b} N erővel, és a két kötél derékszöget zár be. Szerkeszd meg az eredőt (lépték: 1 cm ↔ ${p.k * (a > 100 ? 20 : 2)} N), és számítsd ki a nagyságát!`; },
    megoldas: p => { const [a, b, c] = PIT[p.t].map(x => x * p.k);
      return {
        lepesek: [
          ["1. A paralelogramma", "A két erővektort közös támadáspontból rajzoljuk, és kiegészítjük paralelogrammává. Az eredő a közös pontból induló **átló**.".replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")],
          ["2. Derékszög esetén", `A paralelogramma itt téglalap, az átló egy derékszögű háromszög átfogója: <span class="formula">R² = ${a}² + ${b}² = ${a * a + b * b} → R = ${c} N</span>`],
        ],
        valasz: `R = <b>${c} N</b>`,
        miert: `Az eredő kisebb, mint a két erő összege (${a + b} N), mert az erők nem egy irányba húznak.`,
      }; },
    ell: p => [{ c: "R", a: PIT[p.t][2] * p.k, e: "N" }],
  },

  3: {
    tipus: "Egy erő felbontása két, egymásra merőleges összetevőre",
    alap: { t: 1, k: 10 },
    uj: () => ({ t: rnd(0, PIT.length - 1), k: pick([1, 2, 5, 10]) }),
    szoveg: p => { const [a, , c] = PIT[p.t].map(x => x * p.k); return `Egy szánkót ${c} N erővel, ferdén húzunk. Ennek az erőnek a vízszintes összetevője ${a} N. Mekkora a függőleges összetevője?`; },
    megoldas: p => { const [a, b, c] = PIT[p.t].map(x => x * p.k);
      return {
        lepesek: [
          ["1. Fordítva a paralelogramma", "A felbontás a paralelogramma-szabály fordítottja: az adott erő lesz az átló, a két merőleges összetevő a téglalap oldalai."],
          ["2. Püthagorasz", `<span class="formula">F<sub>függ</sub>² = F² − F<sub>víz</sub>² = ${c}² − ${a}² = ${c * c - a * a} → F<sub>függ</sub> = ${b} N</span>`],
        ],
        valasz: `F<sub>függ</sub> = <b>${b} N</b>`,
        miert: "A ferde húzás vízszintes összetevője viszi előre a szánkót, a függőleges összetevő kicsit „megemeli” – ezért kisebb a nyomóerő és a súrlódás is.",
      }; },
    ell: p => [{ c: "F függőleges", a: PIT[p.t][1] * p.k, e: "N" }],
  },

  4: {
    tipus: "A tehetetlenség elve a mindennapokban",
    alap: { k: [0, 1, 2] },
    uj: () => ({ k: pickN(TEHET.map((_, i) => i), 3) }),
    szoveg: p => `Magyarázd meg a tehetetlenség elvével!<ul>${p.k.map((k, i) => `<li>${betu(i)} ${TEHET[k][0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["A tehetetlenség elve", "Minden test megtartja nyugalmi állapotát vagy egyenes vonalú egyenletes mozgását, amíg más testek hatása ennek megváltoztatására nem kényszeríti."]]
        .concat(p.k.map((k, i) => [`${betu(i)} ${TEHET[k][0]}`, TEHET[k][1]])),
      valasz: p.k.map((k, i) => `${betu(i)} ${TEHET[k][1]}`).join("<br>"),
      miert: "Isaac Newton fogalmazta meg (1687); a fizika elvei a megfigyelések általánosításai, amelyekből a törvényeket levezetjük.",
    }),
  },

  5: {
    tipus: "Hatás és visszahatás",
    alap: { k: [0, 1, 2] },
    uj: () => ({ k: pickN(HATAS.map((_, i) => i), 3) }),
    szoveg: p => `Nevezd meg a hatás–visszahatás erőpárt! Melyik erő melyik testre hat?<ul>${p.k.map((k, i) => `<li>${betu(i)} ${HATAS[k][0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["Az elv", "Ha egy test erővel hat egy másikra, a másik **ugyanakkora nagyságú, ellentétes irányítású** erővel hat vissza. A két erő **mindig két különböző testre** hat – ezért nem semlegesítik egymást.".replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")]]
        .concat(p.k.map((k, i) => [`${betu(i)} ${HATAS[k][0]}`, HATAS[k][1]])),
      valasz: p.k.map((k, i) => `${betu(i)} ${HATAS[k][1]}`).join("<br>"),
      miert: "Ha két egyenlő, ellentétes erő ugyanarra a testre hat, az NEM hatás–visszahatás pár (pl. az asztalon fekvő könyv súlya és a tartóerő).",
    }),
  },

  6: {
    tipus: "Tömeg és súly más égitesteken",
    alap: { m: 50, b: 1 },
    uj: () => ({ m: pick([2, 5, 10, 20, 40, 50, 60, 80]), b: rnd(1, BOLYGO.length - 1) }),
    szoveg: p => `Egy űrhajós felszerelése a Földön ${p.m} kg. Mekkora a tömege és a súlya ${BOLYGO[p.b][0]} (g = ${f(BOLYGO[p.b][1], 1)} N/kg)? Mekkora a súlya a Földön (g = 10 N/kg)?`,
    megoldas: p => { const [hol, gb] = BOLYGO[p.b];
      return {
        lepesek: [
          ["1. A tömeg", `A tömeg a tehetetlenség mértéke – **mindenhol ugyanannyi**: ${p.m} kg.`.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")],
          ["2. A súly a Földön", `<span class="formula">G = m · g = ${p.m} · 10 = ${p.m * 10} N</span>`],
          [`3. A súly ${hol}`, `<span class="formula">G = ${p.m} · ${f(gb, 1)} = ${f(p.m * gb, 1)} N</span>`],
        ],
        valasz: `tömeg: <b>${p.m} kg</b> · súly a Földön: ${p.m * 10} N · ${hol}: <b>${f(p.m * gb, 1)} N</b>`,
        miert: "A súly a Föld (vagy más égitest) vonzása, ezért függ attól, hol van a test; a tömeg nem.",
      }; },
    ell: p => [{ c: "súly", a: p.m * BOLYGO[p.b][1], e: "N", tol: .1 }],
  },

  7: {
    tipus: "A rugalmassági erő: F = k · Δl",
    alap: { k: 200, dl: 3, m: 0.6 },
    uj: () => { const k = pick([50, 100, 200, 250, 400, 500]), dl = rnd(1, 8); return { k, dl, m: k * dl / 100 / 10 }; },
    szoveg: p => `Egy függőleges rugó rugalmassági állandója ${p.k} N/m. a) Mekkora erő nyújtja meg ${p.dl} cm-rel? b) Mekkora tömegű testet akasszunk rá, hogy ennyit nyúljon? (g = 10 N/kg)`,
    megoldas: p => { const F = p.k * p.dl / 100;
      return {
        adatok: [`k = ${p.k} N/m`, `Δl = ${p.dl} cm = ${f(p.dl / 100, 2)} m`], keres: ["F = ?", "m = ?"],
        lepesek: [
          ["a) Az alakváltoztató erő", `<span class="formula">F = k · Δl = ${p.k} N/m · ${f(p.dl / 100, 2)} m = ${f(F, 2)} N</span>`],
          ["b) A tömeg", `Egyensúlyban a rugalmas erő egyenlő a test súlyával: G = F. <span class="formula">m = G / g = ${f(F, 2)} : 10 = ${f(F / 10, 3)} kg = ${f(F * 100, 1)} g</span>`],
        ],
        valasz: `a) F = <b>${f(F, 2)} N</b> · b) m = <b>${f(F * 100, 1)} g</b>`,
        miert: "A rugalmas erő a megnyúlással ellentétes irányítású: a megnyújtott rugó visszahúzza a testet.",
      }; },
    ell: p => [{ c: "a) F", a: p.k * p.dl / 100, e: "N" }, { c: "b) m", a: p.k * p.dl / 10, e: "g" }],
  },

  8: {
    tipus: "A feszítőerő a fonálban",
    alap: { m1: 2, m2: 3 },
    uj: () => ({ m1: pick([0.5, 1, 1.5, 2, 3]), m2: pick([0.5, 1, 2, 2.5, 4]) }),
    szoveg: p => `Egy mennyezetre erősített fonálon egy ${f(p.m1)} kg-os test lóg, és ennek aljára egy másik fonállal egy ${f(p.m2)} kg-os testet kötöttek. Mekkora a feszítőerő a) az alsó, b) a felső fonálban? (g = 10 N/kg)`,
    megoldas: p => { const T2 = p.m2 * 10, T1 = (p.m1 + p.m2) * 10;
      return {
        lepesek: [
          ["a) Az alsó fonál", `Csak az alsó testet tartja: <span class="formula">T₂ = G₂ = ${f(p.m2)} · 10 = ${f(T2)} N</span>`],
          ["b) A felső fonál", `Mindkét testet tartja: <span class="formula">T₁ = G₁ + G₂ = ${f(p.m1 * 10)} + ${f(T2)} = ${f(T1)} N</span>`],
        ],
        valasz: `a) <b>${f(T2)} N</b> · b) <b>${f(T1)} N</b>`,
        miert: "A fonál csak húzni tud, tolni nem; a feszítőerő a test felől a fonál felé mutat.",
      }; },
    ell: p => [{ c: "a) alsó", a: p.m2 * 10, e: "N" }, { c: "b) felső", a: (p.m1 + p.m2) * 10, e: "N" }],
  },

  9: {
    tipus: "A felület tartóereje (merőleges visszahatás)",
    alap: { m: 5, F: 20, mod: "nyom" },
    uj: () => ({ m: pick([2, 4, 5, 8, 10]), F: rnd(1, 6) * 5, mod: pick(["nyom", "huz", "semmi"]) }),
    szoveg: p => `Egy ${p.m} kg-os doboz vízszintes asztalon nyugszik. ${p.mod === "nyom" ? `Felülről még ${p.F} N erővel le is nyomjuk.` : p.mod === "huz" ? `Egy fonállal ${p.F} N erővel függőlegesen felfelé húzzuk (de nem emelkedik meg).` : "Más erő nem hat rá."} Mekkora a tartóerő? (g = 10 N/kg)`,
    megoldas: p => { const G = p.m * 10, N = p.mod === "nyom" ? G + p.F : p.mod === "huz" ? G - p.F : G;
      return {
        lepesek: [
          ["1. A súly", `<span class="formula">G = ${p.m} · 10 = ${G} N</span>`],
          ["2. Egyensúly", `A doboz nyugalomban van, ezért a lefelé és a felfelé ható erők egyenlők. ${p.mod === "nyom" ? `Lefelé: G + F; felfelé: N. <span class="formula">N = ${G} + ${p.F} = ${N} N</span>` : p.mod === "huz" ? `Lefelé: G; felfelé: N + F. <span class="formula">N = ${G} − ${p.F} = ${N} N</span>` : `<span class="formula">N = G = ${N} N</span>`}`],
        ],
        valasz: `N = <b>${N} N</b>`,
        miert: "A tartóerő mindig merőleges a felületre, és a felülettől a test felé mutat. Nincs rá képlet: a többi erőből határozzuk meg.",
      }; },
    ell: p => { const G = p.m * 10; return [{ c: "N", a: p.mod === "nyom" ? G + p.F : p.mod === "huz" ? G - p.F : G, e: "N" }]; },
  },

  10: {
    tipus: "A csúszási súrlódás: F_f = μ · N",
    alap: { m: 4, mu: 0.3, ter: 2 },
    uj: () => ({ m: pick([1, 2, 2.5, 4, 5, 8, 10]), mu: pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), ter: rnd(2, 3) }),
    szoveg: p => `Egy ${f(p.m)} kg-os fahasábot dinamométerrel egyenletesen húzunk egy vízszintes asztalon; a csúszási súrlódási együttható μ = ${f(p.mu)}. a) Mit mutat a dinamométer? b) Mit mutat, ha a hasábra még ${p.ter - 1} ugyanilyen hasábot teszünk? c) És ha a hasábot a keskenyebb oldalára fordítjuk (egyedül)? (g = 10 N/kg)`,
    megoldas: p => { const N = p.m * 10, Ff = p.mu * N;
      return {
        lepesek: [
          ["a) Egyenletes húzás", `Egyenletes mozgásnál a húzóerő egyenlő a súrlódási erővel. N = G = ${f(N)} N; <span class="formula">F = F_f = μ · N = ${f(p.mu)} · ${f(N)} = ${f(Ff)} N</span>`],
          ["b) Nagyobb nyomóerő", `${p.ter}-szeres nyomóerő → ${p.ter}-szeres súrlódás: <span class="formula">${p.ter} · ${f(Ff)} = ${f(p.ter * Ff)} N</span>`],
          ["c) Kisebb érintkezési felület", `A súrlódás <b>nem függ</b> az érintkezési felület nagyságától: <b>${f(Ff)} N</b>.`],
        ],
        valasz: `a) ${f(Ff)} N · b) ${f(p.ter * Ff)} N · c) ${f(Ff)} N`,
        miert: "A μ csúszási súrlódási együttható a két érintkező felület anyagától és simaságától függ; nincs mértékegysége.",
      }; },
    ell: p => [{ c: "a) F", a: p.mu * p.m * 10, e: "N" }, { c: "b) F", a: p.ter * p.mu * p.m * 10, e: "N" }],
  },

  11: {
    tipus: "A súly összetevői lejtőn",
    alap: { G: 50, h: 3, l: 5 },
    uj: () => { const [h, , l] = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]); return { G: pick([20, 40, 50, 100, 200]), h, l }; },
    szoveg: p => `Egy ${p.G} N súlyú kiskocsi egy ${p.l} m hosszú, ${p.h} m magas lejtőn áll. A súly mekkora része húzza a lejtővel párhuzamosan lefelé, és mekkora része nyomja merőlegesen a lejtőt? (A lejtő vízszintes alapja ${Math.round(Math.sqrt(p.l * p.l - p.h * p.h))} m.)`,
    megoldas: p => { const a = Math.sqrt(p.l * p.l - p.h * p.h), Gt = p.G * p.h / p.l, Gn = p.G * a / p.l;
      return {
        lepesek: [
          ["1. Hasonló háromszögek", "A súly és két összetevője ugyanolyan alakú derékszögű háromszöget alkot, mint maga a lejtő (magasság h, hossz l, alap a)."],
          ["2. A párhuzamos összetevő", `<span class="formula">G<sub>p</sub> = G · h / l = ${p.G} · ${p.h} / ${p.l} = ${f(Gt)} N</span>`],
          ["3. A merőleges összetevő", `<span class="formula">G<sub>m</sub> = G · a / l = ${p.G} · ${f(a)} / ${p.l} = ${f(Gn)} N</span> – ennyi a lejtő tartóereje is.`],
          ["Ellenőrzés", `G<sub>p</sub>² + G<sub>m</sub>² = ${f(Gt * Gt)} + ${f(Gn * Gn)} = ${f(p.G * p.G)} = G² ✓`],
        ],
        valasz: `párhuzamos: <b>${f(Gt)} N</b> · merőleges: <b>${f(Gn)} N</b>`,
        miert: "Minél meredekebb a lejtő, annál nagyobb a lefelé húzó összetevő, és annál kisebb a nyomóerő (és vele a súrlódás).",
      }; },
    ell: p => [{ c: "párhuzamos", a: p.G * p.h / p.l, e: "N" }, { c: "merőleges", a: p.G * Math.sqrt(p.l * p.l - p.h * p.h) / p.l, e: "N" }],
  },

  12: {
    tipus: "A mechanikai munka: L = F · d (pozitív és negatív munka)",
    alap: { F: 60, d: 15, Ff: 45 },
    uj: () => { const F = rnd(4, 30) * 5, d = pick([4, 5, 8, 10, 12, 15, 20]); return { F, d, Ff: F - pick([0, 5, 10, 15]) }; },
    szoveg: p => `${NEV()} egy szánkót vízszintesen húz ${p.F} N erővel ${p.d} m-en át; a súrlódási erő ${p.Ff} N. a) Mekkora munkát végez a húzóerő? b) Mekkora a súrlódási erő munkája? c) Végez-e munkát a szánkó súlya?`,
    megoldas: p => ({
      lepesek: [
        ["a) A húzóerő munkája", `Az erő és az elmozdulás azonos irányítású: <span class="formula">L = F · d = ${p.F} · ${p.d} = ${p.F * p.d} J</span> (pozitív, „hajtó” munka).`],
        ["b) A súrlódás munkája", `A súrlódás a mozgással ellentétes irányítású: <span class="formula">L_f = −F_f · d = −${p.Ff} · ${p.d} = −${p.Ff * p.d} J</span> (negatív, ellenálló munka).`],
        ["c) A súly", "A súly függőleges, az elmozdulás vízszintes – merőlegesek egymásra, ezért a súly <b>nem végez munkát</b> (0 J)."],
      ],
      valasz: `a) <b>${p.F * p.d} J</b> · b) <b>−${p.Ff * p.d} J</b> · c) 0 J`,
      miert: "Munkát csak az az erő végez, amelynek támadáspontja az erő irányában elmozdul. 1 J = 1 N · 1 m.",
    }),
    ell: p => [{ c: "a) L", a: p.F * p.d, e: "J" }, { c: "b) L_f", a: -p.Ff * p.d, e: "J" }],
  },

  13: {
    tipus: "A teljesítmény: ki dolgozott gyorsabban?",
    alap: { m: 20, h: 6, t1: 40, t2: 30 },
    uj: () => ({ m: pick([10, 15, 20, 25, 30]), h: pick([3, 6, 9, 12]), t1: rnd(4, 12) * 5, t2: rnd(4, 12) * 5 }),
    szoveg: p => `Két tanuló ${p.m} kg könyvet visz fel a ${p.h} m magasan levő emeletre. Az egyik ${p.t1} s, a másik ${p.t2} s alatt. Mekkora munkát végeztek, és mekkora volt a teljesítményük? (g = 10 N/kg)`,
    megoldas: p => { const L = p.m * 10 * p.h;
      return {
        lepesek: [
          ["1. A munka", `Mindketten ugyanannyit: <span class="formula">L = G · h = ${p.m * 10} N · ${p.h} m = ${L} J</span>`],
          ["2. A teljesítmények", `<span class="formula">P₁ = L / Δt₁ = ${L} : ${p.t1} = ${f(L / p.t1)} W</span> · <span class="formula">P₂ = ${L} : ${p.t2} = ${f(L / p.t2)} W</span>`],
        ],
        valasz: `L = ${L} J · P₁ = <b>${f(L / p.t1)} W</b>, P₂ = <b>${f(L / p.t2)} W</b>`,
        miert: "Ugyanazt a munkát rövidebb idő alatt elvégezve nagyobb a teljesítmény. 1 W = 1 J/s (James Watt tiszteletére).",
      }; },
    ell: p => { const L = p.m * 10 * p.h; return [{ c: "L", a: L, e: "J" }, { c: "P₁", a: L / p.t1, e: "W" }, { c: "P₂", a: L / p.t2, e: "W" }]; },
  },

  14: {
    tipus: "A lejtő hatásfoka",
    alap: { m: 40, h: 1, l: 4, F: 125 },
    uj: () => { const m = pick([10, 20, 40, 50]), h = pick([0.5, 1, 1.5]), l = h * pick([2, 3, 4, 5]), eta = pick([0.6, 0.75, 0.8]); return { m, h, l, F: m * 10 * h / (eta * l) }; },
    szoveg: p => `Egy ${p.m} kg-os ládát ${f(p.l)} m hosszú lejtőn ${f(p.h)} m magasra húzunk fel, egyenletesen, ${f(p.F, 1)} N erővel. Mekkora a hasznos munka, az elvégzett munka és a lejtő hatásfoka? (g = 10 N/kg)`,
    megoldas: p => { const Lh = p.m * 10 * p.h, Lv = p.F * p.l, eta = Lh / Lv;
      return {
        lepesek: [
          ["1. Hasznos munka", `Ennyi kellene a láda függőleges felemeléséhez: <span class="formula">L_h = G · h = ${p.m * 10} · ${f(p.h)} = ${f(Lh)} J</span>`],
          ["2. Elvégzett munka", `A húzóerő a lejtő hosszán: <span class="formula">L_v = F · l = ${f(p.F, 1)} · ${f(p.l)} = ${f(Lv, 1)} J</span>`],
          ["3. Hatásfok", `<span class="formula">η = L_h / L_v = ${f(Lh)} : ${f(Lv, 1)} = ${f(eta, 3)} = ${f(eta * 100, 1)} %</span>`],
        ],
        valasz: `L_h = ${f(Lh)} J · L_v = ${f(Lv, 1)} J · η ≈ <b>${f(eta * 100, 1)} %</b>`,
        miert: "A súrlódás miatt mindig több munkát kell végezni, mint a hasznos munka – a hatásfok kisebb 100%-nál. A lejtővel kisebb erővel, de hosszabb úton emelünk.",
      }; },
    ell: p => [{ c: "η", a: p.m * 10 * p.h / (p.F * p.l) * 100, e: "%", tol: .5 }],
  },
};
