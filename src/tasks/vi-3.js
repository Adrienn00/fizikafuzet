/**
 * VI. osztály · III. modul – Kölcsönhatás, erő · feladatok 1–19.
 * Tanterv (docs/12-tanterv.md): az erő, a kölcsönhatás mértéke; példák erőkre (súly, súrlódási erő, rugalmas erő);
 * mértékegység; erőmérés, erőmérő; a tömeg és a súly kapcsolata. Kompetenciák: súly, sűrűség, térfogat számolása;
 * az m/Δl hányados állandóságának ellenőrzése, táblázat és grafikon.
 * NEM VI. osztályos (ezért a vii-elokeszitett.js-ben van): erőábrázolás léptékkel, rugóállandó, eredő erő.
 * A leckék a számukkal hivatkoznak rájuk: feladatok: [3, 4]. g = 10 N/kg (pontosan 9,8).
 */
import { rnd, pick, pickN, shuffle, f, betu, NEV, FIUK, LANYOK, table } from "./_helpers.js";

const G = 10;

/* ---------- példatárak ---------- */
const HATASOK = [
  ["A kapus elkapja a labdát.", "dinamikus", "érintkezéses"], ["A mágnes magához húzza a gemkapcsot.", "dinamikus", "távolhatás"],
  ["Az ujjunkkal benyomjuk a gyurmát.", "sztatikus", "érintkezéses"], ["Az alma leesik a fáról.", "dinamikus", "távolhatás"],
  ["A szél meghajlítja a fa ágát.", "sztatikus", "érintkezéses"], ["A megdörzsölt léggömb magához vonzza a papírdarabkákat.", "dinamikus", "távolhatás"],
  ["A biciklis fékez és megáll.", "dinamikus", "érintkezéses"], ["A rugót megnyújtjuk.", "sztatikus", "érintkezéses"],
  ["A teniszütő visszaüti a labdát.", "dinamikus", "érintkezéses"], ["Ráülünk a párnára, és az behorpad.", "sztatikus", "érintkezéses"],
  ["A Hold a Föld körül kering.", "dinamikus", "távolhatás"], ["A hóban lábnyomot hagyunk.", "sztatikus", "érintkezéses"],
];
const RUGALMAS = [
  ["a megnyújtott, majd elengedett gumiszalag", "rugalmas"], ["a nyomott gyurma", "maradandó (képlékeny)"], ["az ugródeszka", "rugalmas"],
  ["a meghajlított, majd elengedett vonalzó", "rugalmas"], ["a szétlapított alumíniumdoboz", "maradandó (képlékeny)"], ["a teniszlabda ütéskor", "rugalmas"],
  ["a homokba nyomott tenyér nyoma", "maradandó (képlékeny)"], ["az íj húrja lövéskor", "rugalmas"], ["a túlnyújtott rugó, amely már nem húzódik vissza", "maradandó (képlékeny)"],
  ["a matrac rugói, amikor felállunk róla", "rugalmas"], ["a meggyűrt papírlap", "maradandó (képlékeny)"],
];
const SURL = [
  ["A cipőtalp nem csúszik meg a járdán.", "hasznos"], ["A kerékpár lánca kopik.", "káros"], ["A fék megállítja az autót.", "hasznos"],
  ["A gép tengelye felmelegszik és kopik.", "káros"], ["A szög megmarad a falban.", "hasznos"], ["A szánkó nehezen halad a homokon.", "káros"],
  ["A kézzel meg tudjuk fogni a poharat.", "hasznos"], ["A gyufát meggyújtjuk dörzsöléssel.", "hasznos"], ["Az autógumi elkopik.", "káros"],
  ["A hegedű vonója megszólaltatja a húrt.", "hasznos"], ["A nadrág térde kidörzsölődik.", "káros"], ["A csomó nem bomlik ki a cipőfűzőn.", "hasznos"],
];
const SURL_MOD = [
  ["Télen homokot szórnak a jeges útra.", "növeli"], ["A gép csapágyait olajozzák.", "csökkenti"], ["A focicipőn stopli van.", "növeli"],
  ["A nehéz szekrény alá görgőket teszünk.", "csökkenti"], ["A korcsolya élét élesre fenik.", "csökkenti"], ["A téli gumi mintázata mély, barázdált.", "növeli"],
  ["A tornászok magnéziumport kennek a tenyerükre.", "növeli"], ["Az ajtózsanért megolajozzuk.", "csökkenti"], ["A csúszdát simára csiszolják.", "csökkenti"],
];
const HELYEK = [["a Holdon", 1.6], ["a Marson", 3.7], ["a Jupiteren", 25], ["a Vénuszon", 8.9]];
const TARGYAK = [["egy zsák krumpli", 25], ["egy kisautó", 900], ["egy tégla", 2.5], ["egy kutya", 18], ["egy osztálytárs", 42], ["egy kerékpár", 14]];

export default {
  /* ===== Az erő, a kölcsönhatás mértéke ===== */
  1: {
    tipus: "Az erő hatásai: sztatikus vagy dinamikus? Érintkezéses vagy távolhatás?",
    alap: { h: HATASOK.slice(0, 4) },
    uj: () => ({ h: pickN(HATASOK, 4) }),
    szoveg: p => `Döntsd el minden esetben: a) sztatikus (alakváltozás) vagy dinamikus (mozgásállapot-változás) a hatás? b) érintkezéses kölcsönhatás vagy távolhatás?<ul>${p.h.map((x, i) => `<li>${betu(i)} ${x[0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["Két kérdést teszünk fel", "1. <b>Mi változik?</b> Ha az alak → sztatikus; ha a mozgásállapot (elindul, megáll, gyorsul, lassul, irányt vált) → dinamikus. 2. <b>Összeérnek-e a testek?</b> Ha igen → érintkezéses; ha nem → távolhatás."]]
        .concat(p.h.map((x, i) => [`${betu(i)}`, `${x[0]} → <b>${x[1]}</b>, <b>${x[2]}</b>`])),
      valasz: p.h.map((x, i) => `${betu(i)} ${x[1]}, ${x[2]}`).join(" · "),
      miert: "A távolhatásokat (gravitáció, mágneses, elektromos) „mezők” közvetítik – ezért nem kell hozzájuk érintkezés.",
    }),
  },
  2: {
    tipus: "Az erő fogalma",
    szoveg: () => "Egészítsd ki! Az erő a ____________ mértéke. Jele: ___, mértékegysége a ____________ (jele: ___). Az erő hatására a test ____________ vagy ____________ változik meg.",
    megoldas: () => ({
      lepesek: [["Mit mér az erő?", "Azt, hogy <b>milyen erős a kölcsönhatás</b> két test között."], ["Jel és mértékegység", "Jele <b>F</b> (az angol <i>force</i> szóból). Mértékegysége Isaac Newton angol fizikus tiszteletére a <b>newton</b>, jele <b>N</b>."], ["Hatásai", "Megváltozhat a test <b>mozgásállapota</b> (dinamikus hatás) vagy <b>alakja</b> (sztatikus hatás)."]],
      valasz: "…<b>kölcsönhatás</b> mértéke. Jele: <b>F</b>, mértékegysége a <b>newton</b> (<b>N</b>). …a test <b>mozgásállapota</b> vagy <b>alakja</b> változik meg.",
      miert: "1 N körülbelül akkora erő, amekkorával egy 100 g-os csokoládé nyomja a tenyeredet.",
    }),
  },
  /* ===== Az erő mérése ===== */
  3: {
    tipus: "Erőmérő leolvasása (beosztásérték)",
    alap: { fo: 1, oszt: 5, egesz: 3, plusz: 4 },
    uj: () => { const fo = pick([1, 2, 5, 10]), oszt = pick([2, 4, 5, 10]); return { fo, oszt, egesz: rnd(1, 8) * fo, plusz: rnd(1, oszt - 1) }; },
    szoveg: p => `Egy erőmérőn két számozott vonás között ${p.fo} N a különbség, és ezt ${p.oszt} egyenlő részre osztották. A mutató a(z) ${p.egesz} N-os vonás után a ${p.plusz}. kis vonásnál áll. a) Mekkora egy beosztás értéke? b) Mekkora erőt mutat a műszer?`,
    megoldas: p => { const b = p.fo / p.oszt;
      return {
        lepesek: [
          ["a) Beosztásérték", `<span class="formula">${p.fo} N : ${p.oszt} = ${f(b, 3)} N</span> – ennyit ér egy kis vonás.`],
          ["b) Leolvasás", `A számozott vonástól ${p.plusz} kis vonást lépünk: <span class="formula">${p.egesz} N + ${p.plusz} · ${f(b, 3)} N = ${f(p.egesz + p.plusz * b, 3)} N</span>`],
        ],
        valasz: `a) ${f(b, 3)} N · b) <b>${f(p.egesz + p.plusz * b, 3)} N</b>`,
        miert: "Minden mérőeszköz leolvasása így kezdődik: előbb a beosztásértéket állapítjuk meg. Ez a mérés pontossága is.",
      }; },
    ell: p => [{ c: "a) beosztás", a: p.fo / p.oszt, e: "N", tol: .001 }, { c: "b) mért erő", a: p.egesz + p.plusz * p.fo / p.oszt, e: "N", tol: .001 }],
  },
  4: {
    tipus: "Melyik erőmérővel mérjünk?",
    alap: { mit: "egy 300 g-os almás zacskó súlyát", G: 3 },
    uj: () => { const t = pick([["egy 300 g-os almás zacskó súlyát", 3], ["egy 2 kg-os dinnye súlyát", 20], ["egy 50 g-os radír súlyát", 0.5], ["egy 4 kg-os táska súlyát", 40], ["egy 800 g-os könyv súlyát", 8], ["egy 150 g-os telefon súlyát", 1.5]]); return { mit: t[0], G: t[1] }; },
    szoveg: p => `Három erőmérőnk van, méréshatáruk: A) 1 N, B) 10 N, C) 50 N. Melyikkel mérnéd meg ${p.mit}? Miért?`,
    megoldas: p => { const ok = [["A", 1], ["B", 10], ["C", 50]].find(([, h]) => h >= p.G);
      return {
        lepesek: [
          ["Mekkora erőt mérünk?", `A test súlya kb. <b>${f(p.G)} N</b> (100 g ≈ 1 N, mert g ≈ 10 N/kg).`],
          ["A méréshatár", "A méréshatár a legnagyobb erő, amit a műszer mérni tud. Ennél nagyobb erő tönkreteheti a rugót!"],
          ["A legjobb választás", "Azt a műszert választjuk, amelynek a méréshatára <b>még elég</b>, de a lehető legkisebb – mert annak sűrűbb a beosztása, pontosabban mér."],
        ],
        valasz: `A(z) <b>${ok[0]}</b> erőmérővel (méréshatár ${ok[1]} N), mert ${f(p.G)} N még belefér, és ez a legpontosabb ilyen műszer.`,
        miert: "A túl nagy méréshatárú műszer pontatlanul mér, a túl kicsi meg elromolhat.",
      }; },
  },
  /* ===== A súly; a tömeg és a súly kapcsolata ===== */
  5: {
    tipus: "Tömeg vagy súly? (fogalmak)",
    alap: { hely: HELYEK[0], m: 60 },
    uj: () => ({ hely: pick(HELYEK), m: rnd(30, 90) }),
    szoveg: p => `Egy ${p.m} kg tömegű űrhajós ${p.hely[0]} sétál. Változik-e a) a tömege, b) a súlya a Földhöz képest? Mivel mérnéd a tömegét és mivel a súlyát?`,
    megoldas: p => ({
      lepesek: [
        ["a) A tömeg", "A tömeg a test <b>tehetetlenségét</b> méri – ez nem függ attól, hol van a test. Tehát <b>nem változik</b>: mindenhol ugyanannyi."],
        ["b) A súly", `A súly az az erő, amellyel az égitest vonzza a testet. ${p.hely[0].replace(/^a/, "A")} a vonzás ${p.hely[1] < 9.8 ? "gyengébb" : "erősebb"} (g ≈ ${f(p.hely[1], 1)} N/kg), ezért a súly <b>${p.hely[1] < 9.8 ? "kisebb" : "nagyobb"}</b>: G = ${p.m} · ${f(p.hely[1], 1)} ≈ ${f(p.m * p.hely[1], 0)} N (a Földön ≈ ${p.m * G} N).`],
        ["Mérőeszközök", "Tömeg: <b>kétkarú mérleg</b> (kg). Súly: <b>erőmérő</b> (N)."],
      ],
      valasz: `a) A tömeg nem változik (${p.m} kg). b) A súly ${p.hely[1] < 9.8 ? "kisebb" : "nagyobb"} lesz. Tömeg: mérleggel, súly: erőmérővel.`,
      miert: "A kétkarú mérleg a Holdon is helyesen mér, mert mindkét tányérra ugyanúgy hat a gyengébb vonzás – az erőmérő viszont kevesebbet mutat.",
    }),
  },
  6: {
    tipus: "Kinek nagyobb a súlya? (mértékegységek)",
    alap: { a: ["Anna", 450, "N"], b: ["Bence", 42, "kg"] },
    uj: () => ({ a: [pick(LANYOK), rnd(28, 60) * 10, "N"], b: [pick(FIUK), rnd(28, 60), "kg"] }),
    szoveg: p => `${p.a[0]} súlya ${p.a[1]} N, ${p.b[0]} tömege ${p.b[1]} kg. Kinek nagyobb a súlya? (g = 10 N/kg)`,
    megoldas: p => { const Gb = p.b[1] * G, nagyobb = p.a[1] > Gb ? p.a[0] : p.a[1] < Gb ? p.b[0] : "egyforma";
      return {
        lepesek: [
          ["Csak azonos mennyiséget hasonlíthatunk össze", `Az egyik adat súly (N), a másik tömeg (kg). Előbb ${p.b[0]} súlyát számoljuk ki newtonban.`],
          [`${p.b[0]} súlya`, `<span class="formula">G = m · g = ${p.b[1]} kg · 10 N/kg = ${Gb} N</span>`],
          ["Összehasonlítás", `${p.a[1]} N ${p.a[1] > Gb ? ">" : p.a[1] < Gb ? "<" : "="} ${Gb} N`],
        ],
        valasz: nagyobb === "egyforma" ? "A súlyuk egyforma." : `<b>${nagyobb}</b> súlya nagyobb.`,
        miert: "Kilogrammot newtonnal nem lehet összehasonlítani – ez olyan lenne, mint almát a körtével.",
      }; },
  },
  7: {
    tipus: "Súly más égitesten",
    alap: { m: 60, hely: HELYEK[0] },
    uj: () => ({ m: rnd(20, 90), hely: pick(HELYEK) }),
    szoveg: p => `Mekkora a súlya egy ${p.m} kg tömegű űrhajósnak a Földön (g = 10 N/kg) és ${p.hely[0]} (g = ${f(p.hely[1], 1)} N/kg)?`,
    megoldas: p => ({
      adatok: [`m = ${p.m} kg`, `g(Föld) = 10 N/kg`, `g = ${f(p.hely[1], 1)} N/kg ${p.hely[0]}`], keres: ["G(Föld) = ?", "G = ?"],
      lepesek: [["A Földön", `<span class="formula">G = m · g = ${p.m} · 10 = ${p.m * 10} N</span>`], [p.hely[0].replace(/^a/, "A"), `<span class="formula">G = ${p.m} · ${f(p.hely[1], 1)} = ${f(p.m * p.hely[1], 1)} N</span>`]],
      valasz: `A Földön <b>${p.m * 10} N</b>, ${p.hely[0]} <b>${f(p.m * p.hely[1], 1)} N</b>.`,
      miert: "A g (gravitációs gyorsulás, vagy nehézségi gyorsulás) megmutatja, mekkora erővel vonzza az égitest az 1 kg tömegű testet.",
    }),
    ell: p => [{ c: "G (Föld)", a: p.m * 10, e: "N" }, { c: `G ${p.hely[0]}`, a: p.m * p.hely[1], e: "N" }],
  },
  8: {
    tipus: "Súly kiszámítása (G = m · g)",
    alap: { t: TARGYAK[0] },
    uj: () => ({ t: pick(TARGYAK) }),
    szoveg: p => `Mekkora ${p.t[0]} súlya, ha a tömege ${f(p.t[1])} kg? (g = 10 N/kg)`,
    megoldas: p => ({
      adatok: [`m = ${f(p.t[1])} kg`, "g = 10 N/kg"], keres: ["G = ?"],
      lepesek: [["A képlet", `<span class="formula">G = m · g</span>`], ["Behelyettesítés", `<span class="formula">G = ${f(p.t[1])} kg · 10 N/kg = ${f(p.t[1] * G)} N</span>`]],
      valasz: `G = <b>${f(p.t[1] * G)} N</b>`,
      miert: "Gyors fejszámolás: a kilogrammban mért tömeget 10-zel szorozva kapjuk a súlyt newtonban.",
    }),
    ell: p => [{ c: "G", a: p.t[1] * G, e: "N" }],
  },
  9: {
    tipus: "Súly grammban megadott tömegből",
    alap: { nev: "egy csokoládé", g: 100 },
    uj: () => { const t = pick([["egy csokoládé", 100], ["egy alma", 150], ["egy mobiltelefon", 180], ["egy tolltartó", 250], ["egy liter tej", 1030], ["egy radír", 20], ["egy füzet", 80]]); return { nev: t[0], g: t[1] }; },
    szoveg: p => `Mekkora ${p.nev} súlya, ha tömege ${p.g} g? (g = 10 N/kg)`,
    megoldas: p => ({
      adatok: [`m = ${p.g} g`], keres: ["G = ?"],
      lepesek: [["1. Átváltás kilogrammba", `<span class="formula">${p.g} g = ${f(p.g / 1000, 3)} kg</span> (a képletben a tömeg kg-ban kell)`], ["2. Súly", `<span class="formula">G = ${f(p.g / 1000, 3)} kg · 10 N/kg = ${f(p.g / 100, 2)} N</span>`]],
      valasz: `G = <b>${f(p.g / 100, 2)} N</b>`,
      miert: "Jó megjegyezni: 100 g tömegű test súlya kb. 1 N.",
    }),
    ell: p => [{ c: "G", a: p.g / 100, e: "N" }],
  },
  10: {
    tipus: "Tömeg a súlyból (m = G / g)",
    alap: { G: 500 },
    uj: () => ({ G: pick([20, 35, 80, 150, 250, 380, 450, 600, 720, 1200, 8000]) }),
    szoveg: p => `Egy test súlya ${p.G} N. Mekkora a tömege? (g = 10 N/kg)`,
    megoldas: p => ({
      adatok: [`G = ${p.G} N`, "g = 10 N/kg"], keres: ["m = ?"],
      lepesek: [["A képlet átrendezése", `G = m · g-ből <span class="formula">m = G / g</span>`], ["Számolás", `<span class="formula">m = ${p.G} N : 10 N/kg = ${f(p.G / G)} kg</span>`]],
      valasz: `m = <b>${f(p.G / G)} kg</b>`,
      miert: `Ellenőrzés visszafelé: ${f(p.G / G)} kg · 10 N/kg = ${p.G} N ✓`,
    }),
    ell: p => [{ c: "m", a: p.G / G, e: "kg" }],
  },
  11: {
    tipus: "★ Súly a sűrűségből és a térfogatból",
    alap: { anyag: ["vas", 7.8, "vasdarab"], V: 50 },
    uj: () => ({ anyag: pick([["vas", 7.8, "vasdarab"], ["alumínium", 2.7, "alumíniumtömb"], ["réz", 8.9, "rézdarab"], ["ólom", 11.3, "ólomnehezék"], ["fenyőfa", 0.5, "fenyőfahasáb"], ["üveg", 2.5, "üvegkocka"]]), V: rnd(2, 40) * 10 }),
    szoveg: p => `★ Egy ${p.anyag[2]} térfogata ${p.V} cm³. A(z) ${p.anyag[0]} sűrűsége ${f(p.anyag[1], 1)} g/cm³. Mekkora a tömege és a súlya? (g = 10 N/kg)`,
    megoldas: p => { const m = p.anyag[1] * p.V, kg = m / 1000;
      return {
        adatok: [`V = ${p.V} cm³`, `ρ = ${f(p.anyag[1], 1)} g/cm³`, "g = 10 N/kg"], keres: ["m = ?", "G = ?"],
        lepesek: [
          ["1. A tömeg a sűrűségből (II. modul)", `<span class="formula">m = ρ · V = ${f(p.anyag[1], 1)} g/cm³ · ${p.V} cm³ = ${f(m, 1)} g</span>`],
          ["2. Átváltás kilogrammba", `<span class="formula">${f(m, 1)} g = ${f(kg, 4)} kg</span>`],
          ["3. A súly", `<span class="formula">G = m · g = ${f(kg, 4)} kg · 10 N/kg = ${f(kg * G, 3)} N</span>`],
        ],
        valasz: `m = <b>${f(m, 1)} g</b> · G = <b>${f(kg * G, 3)} N</b>`,
        miert: "A sűrűségből a tömeget kapjuk meg, a tömegből pedig a súlyt – két ismert képletet kapcsolunk össze.",
      }; },
    ell: p => [{ c: "m", a: p.anyag[1] * p.V, e: "g" }, { c: "G", a: p.anyag[1] * p.V / 100, e: "N" }],
  },
  /* ===== A rugalmas erő ===== */
  12: {
    tipus: "Rugalmas vagy maradandó alakváltozás?",
    alap: { h: RUGALMAS.slice(0, 5) },
    uj: () => ({ h: pickN(RUGALMAS, 5) }),
    szoveg: p => `Rugalmas vagy maradandó (képlékeny) az alakváltozás?<ul>${p.h.map((x, i) => `<li>${betu(i)} ${x[0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["A próba", "Képzeld el, hogy megszűnik az erő. <b>Visszanyeri az alakját?</b> → rugalmas. <b>Megmarad a változás?</b> → maradandó (képlékeny)."]]
        .concat(p.h.map((x, i) => [`${betu(i)}`, `${x[0]} → <b>${x[1]}</b>`])),
      valasz: p.h.map((x, i) => `${betu(i)} ${x[1]}`).join(" · "),
      miert: "Még a rugó is maradandóan deformálódik, ha túlnyújtjuk – ezért van az erőmérőknek méréshatára.",
    }),
  },
  13: {
    tipus: "A rugó megnyúlása arányos a ráakasztott tömeggel",
    alap: { m1: 100, l1: 3, m2: 250 },
    uj: () => { const cmPer100 = pick([1, 1.5, 2, 2.5, 3, 4]), m1 = rnd(1, 3) * 100; let m2 = rnd(1, 8) * 50; if (m2 === m1) m2 += 50; return { m1, l1: cmPer100 * m1 / 100, m2 }; },
    szoveg: p => `Egy rugóra ${p.m1} g-os testet akasztva a rugó ${f(p.l1)} cm-t nyúlik meg. Mennyit nyúlik meg, ha ${p.m2} g-os testet akasztunk rá (és nem nyújtjuk túl)?`,
    megoldas: p => { const egy = p.l1 / p.m1;
      return {
        adatok: [`${p.m1} g → ${f(p.l1)} cm`, `m₂ = ${p.m2} g`], keres: ["Δl₂ = ?"],
        lepesek: [
          ["Mit tudunk?", "A rugó megnyúlása <b>egyenesen arányos</b> a ráakasztott test tömegével: kétszer nagyobb tömeg – kétszer nagyobb megnyúlás. Az <b>m / Δl</b> hányados állandó."],
          ["Hányszoros a tömeg?", `<span class="formula">${p.m2} g : ${p.m1} g = ${f(p.m2 / p.m1, 3)}</span>`],
          ["Ugyanannyiszor nagyobb a megnyúlás", `<span class="formula">Δl₂ = ${f(p.m2 / p.m1, 3)} · ${f(p.l1)} cm = ${f(p.m2 * egy)} cm</span>`],
        ],
        valasz: `Δl₂ = <b>${f(p.m2 * egy)} cm</b>`,
        miert: "Ezen alapul az erőmérő is: a rugó megnyúlásából következtetünk a húzó erőre (a súlyra).",
      }; },
    ell: p => [{ c: "Δl₂", a: p.m2 * p.l1 / p.m1, e: "cm" }],
  },
  14: {
    tipus: "A tömeg a rugó megnyúlásából",
    alap: { m1: 200, l1: 4, l2: 10 },
    uj: () => { const m1 = rnd(1, 4) * 100, cmPer100 = pick([1, 2, 2.5, 4]), l1 = cmPer100 * m1 / 100; let l2 = cmPer100 * rnd(1, 8); if (l2 === l1) l2 += cmPer100; return { m1, l1, l2 }; },
    szoveg: p => `Egy rugót egy ${p.m1} g-os test ${f(p.l1)} cm-rel nyújt meg. Mekkora tömegű test nyújtja meg ${f(p.l2)} cm-rel?`,
    megoldas: p => { const m2 = p.m1 * p.l2 / p.l1;
      return {
        adatok: [`${p.m1} g → ${f(p.l1)} cm`, `Δl₂ = ${f(p.l2)} cm`], keres: ["m₂ = ?"],
        lepesek: [["Hányszoros a megnyúlás?", `<span class="formula">${f(p.l2)} cm : ${f(p.l1)} cm = ${f(p.l2 / p.l1, 3)}</span>`], ["Ugyanannyiszor nagyobb a tömeg", `<span class="formula">m₂ = ${f(p.l2 / p.l1, 3)} · ${p.m1} g = ${f(m2)} g</span>`]],
        valasz: `m₂ = <b>${f(m2)} g</b>`,
        miert: "Az arányosságot visszafelé is használhatjuk: a megnyúlásból megtudjuk, mekkora tömegű test lóg a rugón.",
      }; },
    ell: p => [{ c: "m₂", a: p.m1 * p.l2 / p.l1, e: "g" }],
  },
  15: {
    tipus: "Mérési táblázat kiegészítése (rugó)",
    alap: { k: 2.4 },
    uj: () => ({ k: pick([1.2, 1.5, 2, 2.4, 3, 4]) }),
    szoveg: p => `Egy rugóra 50 g-os nehezékeket akasztottunk, és megmértük a megnyúlást. Másold le és egészítsd ki a táblázatot! Ábrázold a megnyúlást a tömeg függvényében!` +
      table([["nehezékek száma", "1", "2", "3", "4"], ["m (g)", "50", "100", "", ""], ["súly G (N)", "0,5", "1", "", ""], ["Δl (cm)", f(0.5 * p.k), f(p.k), "", ""]]),
    megoldas: p => ({
      lepesek: [
        ["A tömeg és a súly", "3 nehezék: 150 g, súlya 1,5 N; 4 nehezék: 200 g, súlya 2 N (g = 10 N/kg)."],
        ["A megnyúlás", `Minden újabb 50 g újabb ${f(0.5 * p.k)} cm-rel nyújtja a rugót: 3 nehezéknél ${f(1.5 * p.k)} cm, 4-nél ${f(2 * p.k)} cm.` +
          table([["m (g)", "50", "100", "150", "200"], ["Δl (cm)", f(0.5 * p.k), f(p.k), f(1.5 * p.k), f(2 * p.k)], ["m / Δl (g/cm)"].concat([50, 100, 150, 200].map(m => f(m / (m / 100 * p.k), 2)))])],
        ["A grafikon", "A pontok egy <b>origón átmenő egyenesre</b> esnek, és az <b>m / Δl hányados mindenhol ugyanannyi</b> – ez mutatja az egyenes arányosságot."],
      ],
      valasz: `150 g → 1,5 N, ${f(1.5 * p.k)} cm · 200 g → 2 N, ${f(2 * p.k)} cm`,
      miert: "Ha egy pont nem esik az egyenesre, valószínűleg mérési hiba történt – ezért mérünk több pontot.",
    }),
    ell: p => [{ c: "F (3 nehezék)", a: 1.5, e: "N" }, { c: "Δl (3 nehezék)", a: 1.5 * p.k, e: "cm" }, { c: "Δl (4 nehezék)", a: 2 * p.k, e: "cm" }],
  },
  16: {
    tipus: "★ Állandó-e az m / Δl hányados? (mérés kiértékelése)",
    alap: { per: 2, hibas: 2, eltol: 0.8 },
    uj: () => ({ per: pick([1, 1.5, 2, 2.5, 3]), hibas: rnd(0, 3), eltol: pick([-0.8, -0.6, 0.6, 0.8, 1]) }),
    szoveg: p => { const ms = [50, 100, 150, 200], ls = ms.map((m, i) => m / 50 * p.per + (i === p.hibas ? p.eltol : 0));
      return `★ Egy csoport ezt mérte a rugóval. Számítsd ki minden mérésnél az m / Δl hányadost! Melyik mérés lehet hibás?` + table([["m (g)"].concat(ms), ["Δl (cm)"].concat(ls.map(l => f(l, 1)))]); },
    megoldas: p => { const ms = [50, 100, 150, 200], ls = ms.map((m, i) => m / 50 * p.per + (i === p.hibas ? p.eltol : 0)), r = ms.map((m, i) => m / ls[i]);
      return {
        lepesek: [
          ["A hányadosok", ms.map((m, i) => `${m} g : ${f(ls[i], 1)} cm = <b>${f(r[i], 1)} g/cm</b>`).join("<br>")],
          ["Melyik lóg ki?", `Három érték egyforma (${f(50 / p.per, 1)} g/cm), egy eltér: a(z) <b>${p.hibas + 1}. mérés</b>.`],
        ],
        valasz: `Az m / Δl hányados kb. ${f(50 / p.per, 1)} g/cm; a <b>${p.hibas + 1}. mérés</b> hibás (rosszul olvasták le a megnyúlást).`,
        miert: "Ha egy mennyiség hányadosa minden mérésnél ugyanannyi, a két mennyiség egyenesen arányos. Az ettől eltérő érték mérési hibára utal – ezért mérünk többször.",
      }; },
  },
  /* ===== A súrlódási erő ===== */
  17: {
    tipus: "Egyenletes húzás: mekkora a súrlódási erő?",
    alap: { F: 2.4, mit: "egy fahasábot az asztalon" },
    uj: () => ({ F: rnd(5, 60) / 10, mit: pick(["egy fahasábot az asztalon", "egy könyvet a padon", "egy dobozt a szőnyegen", "egy téglát a deszkán", "egy szánkót a havon"]) }),
    szoveg: p => `Erőmérővel egyenletesen (állandó sebességgel) húzunk ${p.mit}. Az erőmérő ${f(p.F)} N-t mutat. Mekkora a súrlódási erő? Rajzold le a két erőt!`,
    megoldas: p => ({
      lepesek: [
        ["Mit jelent az egyenletes mozgás?", "Ha a test sebessége nem változik, a rá ható erők <b>kiegyenlítik egymást</b> (egyensúlyban vannak)."],
        ["Két erő hat vízszintesen", `A húzóerő (${f(p.F)} N, előre) és a súrlódási erő (hátra). Egyensúlyban egyenlő nagyok, ellentétes irányításúak.`],
      ],
      valasz: `A súrlódási erő <b>${f(p.F)} N</b>, a mozgással ellentétes irányba mutat.`,
      miert: "Ezért mérjük a súrlódási erőt úgy, hogy egyenletesen húzzuk a testet: ilyenkor az erőmérő éppen a súrlódást mutatja.",
    }),
    ell: p => [{ c: "súrlódási erő", a: p.F, e: "N" }],
  },
  18: {
    tipus: "Hasznos vagy káros a súrlódás?",
    alap: { h: SURL.slice(0, 5) },
    uj: () => ({ h: pickN(SURL, 5) }),
    szoveg: p => `Hasznos vagy káros a súrlódás?<ul>${p.h.map((x, i) => `<li>${betu(i)} ${x[0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["Gondold végig", "Képzeld el, hogy <b>nincs súrlódás</b>. Ha emiatt baj lenne (elcsúsznánk, nem állna meg az autó) → hasznos. Ha jobb lenne (nem kopna, nem melegedne) → káros."]]
        .concat(p.h.map((x, i) => [`${betu(i)}`, `${x[0]} → <b>${x[1]}</b>`])),
      valasz: p.h.map((x, i) => `${betu(i)} ${x[1]}`).join(" · "),
      miert: "Súrlódás nélkül járni sem tudnánk – a talpunk tapadása tol minket előre.",
    }),
  },
  19: {
    tipus: "Növeljük vagy csökkentjük a súrlódást?",
    alap: { h: SURL_MOD.slice(0, 4) },
    uj: () => ({ h: pickN(SURL_MOD, 4) }),
    szoveg: p => `Növeli vagy csökkenti a súrlódást?<ul>${p.h.map((x, i) => `<li>${betu(i)} ${x[0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["Mitől függ a súrlódás?", "A felületek <b>érdességétől</b> (érdesebb → nagyobb), a <b>nyomóerőtől</b> (nagyobb → nagyobb), és attól, hogy csúszik vagy <b>gördül</b> a test (gördülésnél sokkal kisebb). A kenőanyag (olaj, zsír) csökkenti."]]
        .concat(p.h.map((x, i) => [`${betu(i)}`, `${x[0]} → <b>${x[1]}</b>`])),
      valasz: p.h.map((x, i) => `${betu(i)} ${x[1]}`).join(" · "),
      miert: "A kerék feltalálása azért volt óriási lépés, mert a gördülési súrlódás sokkal kisebb a csúszásinál.",
    }),
  },
};
