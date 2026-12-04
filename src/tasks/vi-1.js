/**
 * VI. osztály · I. modul – Bevezetés. Fizikai mennyiségek és mérések (1–14. óra) feladatai.
 * A szerkezet ugyanaz, mint a vi-2-mozgas.js-ben (lásd ott a leírást).
 * Forrás: a hivatalos VI. osztályos tankönyv 1. tanulási egysége és a tanterv – saját szövegekkel, saját számokkal.
 */
import { rnd, pick, pickN, shuffle, f, betu, NEV, table } from "./_helpers.js";

/* ---------- példatárak ---------- */
const JELENSEGEK = [
  ["A focilabda begurul a kapuba.", "mechanikai jelenség"], ["A kerékpáros fékez, és megáll.", "mechanikai jelenség"], ["A falevél lehull a fáról.", "mechanikai jelenség"],
  ["A jégkocka megolvad a pohárban.", "hőjelenség"], ["A tea kihűl a bögrében.", "hőjelenség"], ["A víz forr a fazékban.", "hőjelenség"], ["A tócsa nyáron kiszárad.", "hőjelenség"],
  ["A mágnes magához vonzza a gemkapcsot.", "elektromágneses jelenség"], ["Villámlik.", "elektromágneses jelenség"], ["Az iránytű tűje észak felé fordul.", "elektromágneses jelenség"], ["A megdörzsölt léggömb a hajhoz tapad.", "elektromágneses jelenség"],
  ["Szivárvány jelenik meg az égen.", "optikai (fény-) jelenség"], ["A tükörben látjuk magunkat.", "optikai (fény-) jelenség"], ["A fa árnyékot vet.", "optikai (fény-) jelenség"], ["A vízbe tett kanál megtörtnek látszik.", "optikai (fény-) jelenség"],
];
const TULAJDONSAGOK = [["szín", false], ["hosszúság", true], ["íz", false], ["tömeg", true], ["szag", false], ["térfogat", true], ["hőmérséklet", true], ["alak (kerek, szögletes)", false], ["az időtartam, amíg leesik", true], ["szépség", false]];
const MERES = [
  ["a füzet szélessége", "hosszúság", "vonalzó", "centiméter (cm)"], ["a tolltartó tömege", "tömeg", "mérleg", "gramm (g)"], ["a szünet hossza", "időtartam", "óra, stopper", "perc (min)"],
  ["a víz hőmérséklete", "hőmérséklet", "hőmérő", "Celsius-fok (°C)"], ["a tanterem hossza", "hosszúság", "mérőszalag", "méter (m)"], ["a tej térfogata", "térfogat", "mérőpohár, mérőhenger", "liter (l)"],
  ["a 60 m-es futás ideje", "időtartam", "stopper", "másodperc (s)"], ["a krumpliszsák tömege", "tömeg", "mérleg", "kilogramm (kg)"],
];
const HOSSZ = { km: 1000, m: 1, dm: 0.1, cm: 0.01, mm: 0.001 };
const TER = { "m²": 1, "dm²": 0.01, "cm²": 0.0001, "mm²": 0.000001 };
const TERF = { "m³": 1, "dm³": 0.001, "l": 0.001, "cm³": 0.000001, "ml": 0.000001 };
const IDO = { "nap": 86400, "h": 3600, "min": 60, "s": 1 };
const tag = s => s.charAt(0).toUpperCase() + s.slice(1);

function atvaltSor(tabla, items) {
  return items.map(([v, a, b]) => { const r = v * tabla[a] / tabla[b]; return { v, a, b, r }; });
}

export default {
  /* ================= A) Mi a fizika? Jelenségek, tulajdonságok ================= */
  1: {
    tipus: "Melyik csoportba tartozik a jelenség?",
    alap: { j: [0, 3, 7, 11, 4, 13] },
    uj: () => ({ j: pickN(JELENSEGEK.map((_, i) => i), 6) }),
    szoveg: p => `Melyik csoportba tartozik a fizikai jelenség: mechanikai, hő-, elektromágneses vagy optikai (fény-) jelenség?<ul>${p.j.map((k, i) => `<li>${betu(i)} ${JELENSEGEK[k][0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["Hogyan döntsd el?", "<b>Mozgás</b> → mechanikai · <b>melegedés, hűlés, olvadás, forrás</b> → hőjelenség · <b>mágnes, villám, elektromosság</b> → elektromágneses · <b>fény, árnyék, tükör, szivárvány</b> → optikai."]]
        .concat(p.j.map((k, i) => [`${betu(i)} ${JELENSEGEK[k][0]}`, `<b>${JELENSEGEK[k][1]}</b>`])),
      valasz: p.j.map((k, i) => `${betu(i)} ${JELENSEGEK[k][1]}`).join(" · "),
      miert: "A hasonló jelenségeket a fizikusok csoportokba sorolták: így könnyebb a törvényeiket megkeresni.",
    }),
  },

  2: {
    tipus: "Mérhető vagy nem mérhető tulajdonság?",
    alap: { t: [0, 1, 2, 3, 6, 7] },
    uj: () => ({ t: pickN(TULAJDONSAGOK.map((_, i) => i), 6) }),
    szoveg: p => `Egy almát vizsgálunk. Melyik tulajdonsága mérhető (fizikai mennyiség), és melyik nem? Készíts a füzetedbe kétoszlopos táblázatot!<p>${p.t.map((k, i) => `${betu(i)} ${TULAJDONSAGOK[k][0]}`).join(" · ")}</p>`,
    megoldas: p => ({
      lepesek: [["A kérdés", "Mérhető az a tulajdonság, amelyet egy mértékegységgel össze tudunk hasonlítani, és egy számmal + mértékegységgel kifejezhetünk (pl. 12 cm, 150 g)."]]
        .concat(p.t.map((k, i) => [`${betu(i)} ${TULAJDONSAGOK[k][0]}`, TULAJDONSAGOK[k][1] ? "<b>mérhető</b> – fizikai mennyiség" : "<b>nem mérhető</b> – nincs rá mértékegység"])),
      valasz: `Mérhető: ${p.t.filter(k => TULAJDONSAGOK[k][1]).map(k => TULAJDONSAGOK[k][0]).join(", ")} · Nem mérhető: ${p.t.filter(k => !TULAJDONSAGOK[k][1]).map(k => TULAJDONSAGOK[k][0]).join(", ")}`,
      miert: "A színt vagy az ízt mindenki kicsit másképp érzékeli – ezért nem fizikai mennyiség. A hosszúságot viszont bárki ugyanannyinak méri.",
    }),
  },

  3: {
    tipus: "Mennyiség – mérőeszköz – mértékegység",
    alap: { m: [0, 1, 2, 3] },
    uj: () => ({ m: pickN(MERES.map((_, i) => i), 4) }),
    szoveg: p => `Másold le és töltsd ki a táblázatot!` + table([["Mit mérünk?", "Fizikai mennyiség", "Mérőeszköz", "Mértékegység"]].concat(p.m.map(k => [MERES[k][0], "", "", ""]))),
    megoldas: p => ({
      lepesek: [["A kitöltött táblázat", table([["Mit mérünk?", "Fizikai mennyiség", "Mérőeszköz", "Mértékegység"]].concat(p.m.map(k => MERES[k])))]],
      valasz: p.m.map(k => `${MERES[k][0]}: ${MERES[k][1]}, ${MERES[k][2]}, ${MERES[k][3]}`).join(" · "),
      miert: "Minden méréshez három dolog kell: tudni, melyik mennyiséget mérjük, a megfelelő mérőeszköz és a mértékegység.",
    }),
  },

  /* ================= B) Mértékegységek, átváltások ================= */
  4: {
    tipus: "Hosszúság átváltása",
    alap: { t: [[3.5, "km", "m"], [42, "cm", "mm"], [750, "mm", "dm"], [2.4, "m", "cm"], [8000, "m", "km"], [15, "dm", "m"]] },
    uj: () => ({ t: Array.from({ length: 6 }, () => { let a, b; do { [a, b] = [pick(Object.keys(HOSSZ)), pick(Object.keys(HOSSZ))]; } while (a === b); return [pick([0.5, 1.5, 2.4, 3, 6, 12, 15, 25, 42, 80, 150, 750, 2000]), a, b]; }) }),
    szoveg: p => `Alakítsd át!` + table([0, 1, 2].map(i => [`${betu(i)} ${f(p.t[i][0], 3)} ${p.t[i][1]} =`, `______ ${p.t[i][2]}`, `${betu(i + 3)} ${f(p.t[i + 3][0], 3)} ${p.t[i + 3][1]} =`, `______ ${p.t[i + 3][2]}`])),
    megoldas: p => { const s = atvaltSor(HOSSZ, p.t);
      return {
        lepesek: [["A lépcső", "km → (· 1000) → m → (· 10) → dm → (· 10) → cm → (· 10) → mm. Kisebb egységre váltva <b>szorzunk</b>, nagyobbra váltva <b>osztunk</b>."]]
          .concat(s.map((x, i) => [`${betu(i)} ${f(x.v, 3)} ${x.a}`, `<span class="formula">${f(x.v, 3)} ${x.a} = ${f(x.r, 6)} ${x.b}</span>`])),
        valasz: s.map((x, i) => `${betu(i)} ${f(x.r, 6)} ${x.b}`).join(" · "),
        miert: "Ellenőrzés: ha kisebb egységre váltasz, a szám nagyobb lesz (1 m = 100 cm) – és fordítva.",
      }; },
    ell: p => atvaltSor(HOSSZ, p.t).map((x, i) => ({ c: `${betu(i)} ${x.b}`, a: x.r, e: x.b, tol: Math.abs(x.r) * .001 })),
  },

  5: {
    tipus: "Csíkok összeragasztása (átváltás és összeadás)",
    alap: { a: 8, b: 350, c: 0.6, atf: 2 },
    uj: () => ({ a: rnd(3, 15), b: rnd(10, 60) * 10, c: rnd(2, 9) / 10, atf: rnd(1, 3) }),
    szoveg: p => `${NEV()} három színes papírcsíkot ragaszt össze egy hosszú szalaggá: az első ${p.a} dm, a második ${p.b} mm, a harmadik ${f(p.c, 2)} m hosszú. Minden ragasztásnál a csíkok ${p.atf} cm hosszan fedik egymást. Hány centiméteres lesz a szalag?`,
    megoldas: p => { const a = p.a * 10, b = p.b / 10, c = p.c * 100, ossz = a + b + c, L = ossz - 2 * p.atf;
      return {
        adatok: [`${p.a} dm`, `${p.b} mm`, `${f(p.c, 2)} m`, `átfedés: ${p.atf} cm (2 ragasztás)`], keres: ["a szalag hossza (cm)"],
        lepesek: [
          ["1. Minden cm-be", `${p.a} dm = <b>${f(a)} cm</b> · ${p.b} mm = <b>${f(b)} cm</b> · ${f(p.c, 2)} m = <b>${f(c)} cm</b>`],
          ["2. Összeadás", `<span class="formula">${f(a)} + ${f(b)} + ${f(c)} = ${f(ossz)} cm</span>`],
          ["3. Az átfedések", `Három csíkot <b>két</b> ragasztás köt össze, mindkettőnél ${p.atf} cm „eltűnik”: <span class="formula">${f(ossz)} − 2 · ${p.atf} = ${f(L)} cm</span>`],
        ],
        valasz: `A szalag <b>${f(L)} cm</b> hosszú.`,
        miert: "Különböző egységekben megadott hosszúságokat csak azonos egységre váltva szabad összeadni.",
      }; },
    ell: p => [{ c: "a szalag", a: p.a * 10 + p.b / 10 + p.c * 100 - 2 * p.atf, e: "cm" }],
  },

  6: {
    tipus: "Időtartam és időegységek",
    alap: { h1: 7, m1: 45, h2: 13, m2: 20 },
    uj: () => { const h1 = rnd(7, 11), m1 = rnd(0, 11) * 5, d = rnd(60, 400) ; const tot = h1 * 60 + m1 + d; return { h1, m1, h2: Math.floor(tot / 60), m2: tot % 60 }; },
    szoveg: p => `${NEV()} ${p.h1}:${String(p.m1).padStart(2, "0")}-kor ér az iskolába, és ${p.h2}:${String(p.m2).padStart(2, "0")}-kor indul haza. Mennyi ideig van az iskolában? Add meg órában és percben, percben, valamint másodpercben is!`,
    megoldas: p => { const d = p.h2 * 60 + p.m2 - (p.h1 * 60 + p.m1);
      return {
        adatok: [`t₁ = ${p.h1}:${String(p.m1).padStart(2, "0")}`, `t₂ = ${p.h2}:${String(p.m2).padStart(2, "0")}`], keres: ["Δt = ?"],
        lepesek: [
          ["1. Időtartam = végső időpont − kezdeti időpont", `<span class="formula">Δt = t₂ − t₁</span>`],
          ["2. Percekben", `${p.h2} · 60 + ${p.m2} = ${p.h2 * 60 + p.m2} perc, ${p.h1} · 60 + ${p.m1} = ${p.h1 * 60 + p.m1} perc → <span class="formula">Δt = ${d} perc</span>`],
          ["3. Órában és percben", `${d} perc = <b>${Math.floor(d / 60)} óra ${d % 60} perc</b>`],
          ["4. Másodpercben", `<span class="formula">${d} · 60 = ${d * 60} s</span>`],
        ],
        valasz: `Δt = ${Math.floor(d / 60)} óra ${d % 60} perc = <b>${d} perc</b> = ${d * 60} s`,
        miert: "Az időpont azt mondja meg, mikor történik valami; az időtartam azt, hogy meddig tart. Az időtartam a két időpont különbsége.",
      }; },
    ell: p => { const d = p.h2 * 60 + p.m2 - (p.h1 * 60 + p.m1); return [{ c: "Δt", a: d, e: "perc" }, { c: "Δt", a: d * 60, e: "s" }]; },
  },

  7: {
    tipus: "Terület átváltása",
    alap: { t: [[3, "m²", "dm²"], [450, "cm²", "dm²"], [2.5, "dm²", "cm²"], [8000, "mm²", "cm²"]] },
    uj: () => ({ t: Array.from({ length: 4 }, () => { let a, b; do { [a, b] = [pick(Object.keys(TER)), pick(Object.keys(TER))]; } while (a === b || Math.abs(Math.log10(TER[a] / TER[b])) > 4); return [pick([0.5, 1.2, 2.5, 3, 6, 12, 45, 450, 600, 8000]), a, b]; }) }),
    szoveg: p => `Alakítsd át!` + table([0, 1].map(i => [`${betu(i)} ${f(p.t[i][0], 3)} ${p.t[i][1]} =`, `______ ${p.t[i][2]}`, `${betu(i + 2)} ${f(p.t[i + 2][0], 3)} ${p.t[i + 2][1]} =`, `______ ${p.t[i + 2][2]}`])),
    megoldas: p => { const s = atvaltSor(TER, p.t);
      return {
        lepesek: [["Miért 100?", "1 dm = 10 cm, ezért egy 1 dm oldalú négyzet területe 10 cm · 10 cm = <b>100 cm²</b>. A szomszédos területegységek között tehát <b>100</b> a váltószám: m² → dm² → cm² → mm²."]]
          .concat(s.map((x, i) => [`${betu(i)} ${f(x.v, 3)} ${x.a}`, `<span class="formula">${f(x.v, 3)} ${x.a} = ${f(x.r, 6)} ${x.b}</span>`])),
        valasz: s.map((x, i) => `${betu(i)} ${f(x.r, 6)} ${x.b}`).join(" · "),
        miert: "Gyakori hiba, hogy a területnél is 10-zel szoroznak – pedig ott minden lépcső 100.",
      }; },
    ell: p => atvaltSor(TER, p.t).map((x, i) => ({ c: `${betu(i)} ${x.b}`, a: x.r, e: x.b, tol: Math.abs(x.r) * .001 })),
  },

  8: {
    tipus: "Térfogat átváltása (m³, dm³, liter, cm³, ml)",
    alap: { t: [[2, "m³", "l"], [750, "ml", "l"], [1.5, "dm³", "cm³"], [250, "cm³", "dm³"]] },
    uj: () => ({ t: Array.from({ length: 4 }, () => { let a, b; do { [a, b] = [pick(Object.keys(TERF)), pick(Object.keys(TERF))]; } while (TERF[a] === TERF[b]); return [pick([0.2, 0.5, 1.5, 2, 3, 25, 250, 330, 750, 1200]), a, b]; }) }),
    szoveg: p => `Alakítsd át!` + table([0, 1].map(i => [`${betu(i)} ${f(p.t[i][0], 3)} ${p.t[i][1]} =`, `______ ${p.t[i][2]}`, `${betu(i + 2)} ${f(p.t[i + 2][0], 3)} ${p.t[i + 2][1]} =`, `______ ${p.t[i + 2][2]}`])),
    megoldas: p => { const s = atvaltSor(TERF, p.t);
      return {
        lepesek: [["Miért 1000?", "1 dm = 10 cm, ezért egy 1 dm élű kocka térfogata 10 · 10 · 10 = <b>1000 cm³</b>. A szomszédos térfogategységek között 1000 a váltószám. Ráadásul <b>1 l = 1 dm³</b> és <b>1 ml = 1 cm³</b>."]]
          .concat(s.map((x, i) => [`${betu(i)} ${f(x.v, 3)} ${x.a}`, `<span class="formula">${f(x.v, 3)} ${x.a} = ${f(x.r, 6)} ${x.b}</span>`])),
        valasz: s.map((x, i) => `${betu(i)} ${f(x.r, 6)} ${x.b}`).join(" · "),
        miert: "Egy 1 literes tejesdoboz pontosan 1 dm³ – egy 10 cm élű kockába férne bele.",
      }; },
    ell: p => atvaltSor(TERF, p.t).map((x, i) => ({ c: `${betu(i)} ${x.b}`, a: x.r, e: x.b, tol: Math.abs(x.r) * .001 })),
  },

  /* ================= C) Közvetlen mérés, pontosság ================= */
  9: {
    tipus: "A skála leolvasása és a mérőeszköz pontossága",
    alap: { eszk: 0, osztas: 10, ertek: 37 },
    uj: () => ({ eszk: rnd(0, 2), osztas: pick([5, 10]), ertek: rnd(11, 89) }),
    szoveg: p => { const [nev, egy, nagy] = SKALAK[p.eszk]; return `Egy ${nev} skáláján a számozott vonások ${nagy} ${egy}-ként követik egymást, és két számozott vonás között ${p.osztas} egyenlő rész van. a) Mekkora a mérőeszköz pontossága (a legkisebb beosztás)? b) Mit mutat a mérőeszköz, ha a jel a ${Math.floor(p.ertek / p.osztas) * nagy} ${egy}-es vonás után a ${p.ertek % p.osztas}. kis vonásnál áll?`; },
    megoldas: p => { const [, egy, nagy] = SKALAK[p.eszk], kis = nagy / p.osztas, alap = Math.floor(p.ertek / p.osztas) * nagy, db = p.ertek % p.osztas, ert = alap + db * kis;
      return {
        lepesek: [
          ["a) A legkisebb beosztás", `Két számozott vonás között ${nagy} ${egy} van, ezt ${p.osztas} részre osztották: <span class="formula">${nagy} ${egy} : ${p.osztas} = ${f(kis, 3)} ${egy}</span> – ez a mérőeszköz <b>pontossága</b>.`],
          ["b) Leolvasás", `<span class="formula">${alap} ${egy} + ${db} · ${f(kis, 3)} ${egy} = ${f(ert, 3)} ${egy}</span>`],
        ],
        valasz: `a) ${f(kis, 3)} ${egy} · b) <b>${f(ert, 3)} ${egy}</b>`,
        miert: "Egy skálás mérőeszköz pontossága a legkisebb beosztás értéke. Leolvasáskor mindig merőlegesen nézz a skálára!",
      }; },
    ell: p => { const [, egy, nagy] = SKALAK[p.eszk]; return [{ c: "a) pontosság", a: nagy / p.osztas, e: egy }, { c: "b) mért érték", a: Math.floor(p.ertek / p.osztas) * nagy + (p.ertek % p.osztas) * nagy / p.osztas, e: egy }]; },
  },

  10: {
    tipus: "Egy nagyon vékony test vastagsága sok darabból",
    alap: { mi: 0, n: 20, d: 2.1 },
    uj: () => { const mi = rnd(0, VEKONY.length - 1); return { mi, n: pick([10, 15, 20, 25, 40]), d: VEKONY[mi][2] }; },
    szoveg: p => { const [nev, tobb] = VEKONY[p.mi]; return `${NEV()} ${p.n} ${tobb} szorosan egymás mellé tett egy vonalzón. Együtt ${f(p.n * p.d, 2)} mm-t foglalnak el. Mekkora egy ${nev} vastagsága? Miért jobb így mérni, mint egyetlen darabot?`; },
    megoldas: p => { const [nev] = VEKONY[p.mi], D = p.n * p.d;
      return {
        adatok: [`N = ${p.n} db`, `D = ${f(D, 2)} mm`], keres: ["d = ?"],
        lepesek: [
          ["1. Egy darab", `<span class="formula">d = D / N = ${f(D, 2)} mm : ${p.n} = ${f(p.d, 3)} mm</span>`],
          ["2. Miért így?", `Egyetlen ${nev} vastagsága kisebb lehet, mint a vonalzó legkisebb beosztása (1 mm). Sok darab együttes mérésénél a leolvasás hibája megoszlik a darabok között – egy darabra nagyon kicsi lesz.`],
        ],
        valasz: `d = <b>${f(p.d, 3)} mm</b>`,
        miert: "Ugyanez a fogás működik a lapok vastagságánál, egy babszem tömegénél vagy egy vízcsepp térfogatánál is.",
      }; },
    ell: p => [{ c: "d", a: p.d, e: "mm", tol: .005 }],
  },

  /* ================= D) Mérési hibák ================= */
  11: {
    tipus: "Átlag, abszolút hiba, átlagos hiba – a mérési eredmény felírása",
    alap: { mi: "a tanári asztal hossza", e: "cm", m: [151.2, 150.8, 151.0, 151.4, 150.6] },
    uj: () => { const t = pick([["a tanári asztal hossza", "cm", 150], ["a füzet hossza", "cm", 25], ["egy inga 10 lengésének ideje", "s", 14], ["a tornaterem szélessége", "m", 18]]);
      const m = Array.from({ length: 5 }, () => +(t[2] + rnd(-4, 4) / 10).toFixed(1)); return { mi: t[0], e: t[1], m }; },
    szoveg: p => `Öt tanuló megmérte ${p.mi}t, ezeket kapták: ${p.m.map(x => f(x, 1) + " " + p.e).join("; ")}. Számítsd ki a mérések átlagát, az átlagos abszolút hibát, és írd fel a mérés eredményét!`.replace(/hosszat|hossza t/g, "hosszát").replace("idejet", "idejét").replace("szélességet", "szélességét").replace("hosszat", "hosszát"),
    megoldas: p => { const n = p.m.length, sum = p.m.reduce((s, x) => s + x, 0), atl = sum / n, h = p.m.map(x => Math.abs(x - atl)), ah = h.reduce((s, x) => s + x, 0) / n;
      return {
        adatok: p.m.map((x, i) => `${i + 1}. mérés: ${f(x, 1)} ${p.e}`), keres: ["átlag", "átlagos hiba", "eredmény"],
        lepesek: [
          ["1. Átlag", `<span class="formula">x<sub>átl</sub> = (${p.m.map(x => f(x, 1)).join(" + ")}) : ${n} = ${f(sum, 2)} : ${n} = ${f(atl, 3)} ${p.e}</span>`],
          ["2. Abszolút hibák", `Minden mérésnél a nagyobb számból vonjuk ki a kisebbet: ${p.m.map((x, i) => `|${f(x, 1)} − ${f(atl, 3)}| = ${f(h[i], 3)}`).join("; ")} ${p.e}`],
          ["3. Átlagos hiba", `<span class="formula">(Δx)<sub>átl</sub> = (${h.map(x => f(x, 3)).join(" + ")}) : ${n} = ${f(ah, 3)} ${p.e}</span>`],
          ["4. Az eredmény", `<span class="formula">x = ${f(atl, 2)} ${p.e} ± ${f(ah, 2)} ${p.e}</span> – a valódi érték ${f(atl - ah, 2)} és ${f(atl + ah, 2)} ${p.e} között van.`],
        ],
        valasz: `átlag ≈ ${f(atl, 2)} ${p.e}, átlagos hiba ≈ ${f(ah, 2)} ${p.e} → <b>${f(atl, 2)} ± ${f(ah, 2)} ${p.e}</b>`,
        miert: "Egyetlen mérés sem tökéletes. Több mérés átlaga közelebb van a valódi értékhez, az átlagos hiba pedig megmutatja, mennyire bízhatunk benne.",
      }; },
    ell: p => { const n = p.m.length, atl = p.m.reduce((s, x) => s + x, 0) / n; return [{ c: "átlag", a: atl, e: p.e, tol: .006 }, { c: "átlagos hiba", a: p.m.reduce((s, x) => s + Math.abs(x - atl), 0) / n, e: p.e, tol: .006 }]; },
  },

  12: {
    tipus: "Melyik a hibaforrás?",
    alap: { k: [0, 1, 2, 3] },
    uj: () => ({ k: pickN([0, 1, 2, 3, 4, 5, 6], 4) }),
    szoveg: p => `Mi okozhatja a hibát az alábbi mérésekben? Válaszd ki: a mért test, a környezet, a mérést végző személy vagy a mérőeszköz.<ul>${p.k.map((k, i) => `<li>${betu(i)} ${HIBAK[k][0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["A négy hibaforrás", "<b>A mért test</b> (egyenetlen, furcsa alakú) · <b>a környezet</b> (ferde asztal, huzat, hőmérséklet) · <b>a mérő személy</b> (ferdén néz, későn nyomja a stoppert) · <b>a mérőeszköz</b> (pontatlan, kopott, durva beosztású)."]]
        .concat(p.k.map((k, i) => [`${betu(i)} ${HIBAK[k][0]}`, `→ <b>${HIBAK[k][1]}</b>`])),
      valasz: p.k.map((k, i) => `${betu(i)} ${HIBAK[k][1]}`).join(" · "),
      miert: "A hibákat nem lehet teljesen kiküszöbölni, de csökkenthetők: gondos méréssel, jobb eszközzel és több mérés átlagával.",
    }),
  },

  /* ================= E) Terület és térfogat: közvetlen és közvetett meghatározás ================= */
  13: {
    tipus: "Terület négyzetek számlálásával (milliméterpapír)",
    alap: { n100: 18, n25: 9, n1: 46 },
    uj: () => ({ n100: rnd(5, 40), n25: rnd(2, 12), n1: rnd(10, 90) }),
    szoveg: p => `${NEV()} egy falevél körvonalát milliméterpapírra rajzolta. A körvonalon belül ${p.n100} teljes 1 cm × 1 cm-es (100 mm²) négyzetet, ${p.n25} teljes 5 mm × 5 mm-es (25 mm²) négyzetet és ${p.n1} apró 1 mm²-es négyzetet számolt meg (amelyek nem részei a nagyobbaknak). Mekkora a levél területe mm²-ben és cm²-ben?`,
    megoldas: p => { const A = p.n100 * 100 + p.n25 * 25 + p.n1;
      return {
        lepesek: [
          ["1. A négyzetek területe összesen", `<span class="formula">S = ${p.n100} · 100 mm² + ${p.n25} · 25 mm² + ${p.n1} · 1 mm² = ${p.n100 * 100} + ${p.n25 * 25} + ${p.n1} = ${A} mm²</span>`],
          ["2. cm²-ben", `1 cm² = 100 mm², ezért <span class="formula">${A} mm² = ${f(A / 100, 2)} cm²</span>`],
        ],
        valasz: `S = <b>${A} mm²</b> = ${f(A / 100, 2)} cm²`,
        miert: "Ez közvetlen mérés: a területet a területegységekkel (a négyzetekkel) hasonlítjuk össze. Minél kisebb négyzetekkel töltjük ki a szélét, annál pontosabb.",
      }; },
    ell: p => [{ c: "S", a: p.n100 * 100 + p.n25 * 25 + p.n1, e: "mm²" }],
  },

  14: {
    tipus: "Téglalap területe közvetetten (S = a · b), átváltással",
    alap: { a: 1.2, b: 80, mi: "Egy tanterem ablaküvege" },
    uj: () => ({ a: rnd(6, 25) / 10, b: rnd(4, 18) * 10, mi: pick(["Egy tanterem ablaküvege", "Egy faliújság", "Egy asztallap", "Egy ajtó"]) }),
    szoveg: p => `${p.mi} téglalap alakú: hossza ${f(p.a, 2)} m, szélessége ${p.b} cm. Mekkora a területe m²-ben és dm²-ben?`,
    megoldas: p => { const b = p.b / 100, S = p.a * b;
      return {
        adatok: [`a = ${f(p.a, 2)} m`, `b = ${p.b} cm`], keres: ["S = ? (m², dm²)"],
        lepesek: [
          ["1. Azonos egység", `<span class="formula">b = ${p.b} cm = ${f(b, 2)} m</span>`],
          ["2. Terület", `<span class="formula">S = a · b = ${f(p.a, 2)} m · ${f(b, 2)} m = ${f(S, 4)} m²</span>`],
          ["3. dm²-ben", `1 m² = 100 dm², ezért <span class="formula">${f(S, 4)} m² = ${f(S * 100, 2)} dm²</span>`],
        ],
        valasz: `S = <b>${f(S, 4)} m²</b> = ${f(S * 100, 2)} dm²`,
        miert: "Ez közvetett meghatározás: nem a területet mérjük, hanem két hosszúságot, és számolással kapjuk meg a területet.",
      }; },
    ell: p => [{ c: "S", a: p.a * p.b / 100, e: "m²", tol: .0005 }],
  },

  15: {
    tipus: "Térfogat: téglatest (V = a · b · c) és mérőhenger",
    alap: { a: 6, b: 4, c: 3, v1: 60 },
    uj: () => ({ a: rnd(2, 8), b: rnd(2, 6), c: rnd(1, 4), v1: rnd(4, 10) * 10 }),
    szoveg: p => `Egy fémhasáb élei ${p.a} cm, ${p.b} cm és ${p.c} cm. a) Számítsd ki a térfogatát! b) Ha a hasábot belemerítjük egy mérőhengerbe, amelyben ${p.v1} cm³ víz van, hány cm³-nél fog állni a vízszint? c) Hány ml ez a térfogat?`,
    megoldas: p => { const V = p.a * p.b * p.c;
      return {
        adatok: [`a = ${p.a} cm, b = ${p.b} cm, c = ${p.c} cm`, `V₁ = ${p.v1} cm³`], keres: ["V = ?", "V₂ = ?"],
        lepesek: [
          ["a) Közvetett meghatározás", `<span class="formula">V = a · b · c = ${p.a} · ${p.b} · ${p.c} = ${V} cm³</span>`],
          ["b) Közvetlen mérés mérőhengerrel", `A test pontosan annyi vizet szorít ki, amekkora a térfogata: <span class="formula">V₂ = V₁ + V = ${p.v1} + ${V} = ${p.v1 + V} cm³</span>`],
          ["c) Milliliterben", `1 cm³ = 1 ml, ezért V = <b>${V} ml</b>.`],
        ],
        valasz: `a) V = <b>${V} cm³</b> · b) ${p.v1 + V} cm³-nél · c) ${V} ml`,
        miert: "A két módszernek (számolás és mérőhenger) ugyanazt kell adnia – a kis eltérés a mérési hiba.",
      }; },
    ell: p => [{ c: "a) V", a: p.a * p.b * p.c, e: "cm³" }, { c: "b) V₂", a: p.v1 + p.a * p.b * p.c, e: "cm³" }],
  },

  16: {
    tipus: "Egy apró test térfogata mérőhengerrel",
    alap: { mi: 0, n: 12, v0: 50, v: 2.5 },
    uj: () => { const mi = rnd(0, APRO.length - 1); return { mi, n: pick([8, 10, 12, 15, 20]), v0: pick([30, 40, 50, 60]), v: APRO[mi][1] }; },
    szoveg: p => { const [nev] = APRO[p.mi]; return `A mérőhengerben ${p.v0} cm³ víz van. ${p.n} ${nev} beletéve a vízszint ${f(p.v0 + p.n * p.v, 1)} cm³-re emelkedik. Mekkora egy ${APRO[p.mi][2]} térfogata?`; },
    megoldas: p => { const dV = p.n * p.v;
      return {
        adatok: [`V₀ = ${p.v0} cm³`, `V = ${f(p.v0 + dV, 1)} cm³`, `N = ${p.n} db`], keres: ["v = ?"],
        lepesek: [
          ["1. Az összes szem térfogata", `<span class="formula">ΔV = V − V₀ = ${f(p.v0 + dV, 1)} − ${p.v0} = ${f(dV, 1)} cm³</span>`],
          ["2. Egy szem", `<span class="formula">v = ΔV / N = ${f(dV, 1)} : ${p.n} = ${f(p.v, 3)} cm³</span>`],
        ],
        valasz: `v ≈ <b>${f(p.v, 3)} cm³</b>`,
        miert: "Egyetlen szem alig emelné meg a vízszintet – sok szemmel a leolvasás hibája egy szemre elosztva kicsi lesz.",
      }; },
    ell: p => [{ c: "v", a: p.v, e: "cm³", tol: .01 }],
  },
};

/* ---------- segéd-példatárak ---------- */
const SKALAK = [["vonalzó", "cm", 1], ["mérőhenger", "cm³", 10], ["hőmérő", "°C", 10]];
const VEKONY = [["fogpiszkáló", "fogpiszkálót", 2.1], ["gyufaszál", "gyufaszálat", 2.4], ["spagetti", "spagettiszálat", 1.6], ["hurkapálca", "hurkapálcát", 3.2]];
const HIBAK = [
  ["A víz magasságát mérjük egy pohárban, de az asztal ferde.", "a környezet"],
  ["A vonalzót ferdén nézve olvassuk le.", "a mérést végző személy"],
  ["Egy görbe faág hosszát mérjük egyenes vonalzóval.", "a mért test"],
  ["Egy kopott, alig látható beosztású vonalzóval mérünk.", "a mérőeszköz"],
  ["Későn nyomjuk meg a stoppert, amikor a futó célba ér.", "a mérést végző személy"],
  ["Egy szivacs vastagságát mérjük, de az összenyomódik.", "a mért test"],
  ["A szabadban mérjük az időt, és erős szél fúj.", "a környezet"],
];
const APRO = [["cseresznyét", 2.5, "cseresznye"], ["babszemet", 0.6, "babszem"], ["mogyorót", 1.2, "mogyoró"], ["üveggolyót", 1.8, "üveggolyó"]];
