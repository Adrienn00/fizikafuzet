/**
 * VI. osztály · II. modul · feladatlap 1–16. (mozgás, sebesség, grafikonok)
 * ------------------------------------------------------------------------
 * Feladatonként:
 *   tipus      – a feladattípus neve
 *   alap       – az eredeti feladat adatai (a „Megoldva” fül ezt vezeti le)
 *   uj()       – új, véletlen adatok (az „Új változat” gomb)
 *   szoveg(p)  – a feladat szövege adott adatokkal (HTML)
 *   megoldas(p)– { adatok[], keres[], lepesek: [[cím, HTML]], valasz, miert }
 *   ell(p)     – (nem kötelező) beírható, ellenőrizhető válaszok: [{ c, a, e, tol? }]
 * Ha nincs uj(), a feladatnak csak levezetett megoldása van.
 */
import { rnd, pick, pickN, shuffle, f, betu, NEV, FIUK, LANYOK, graph, table } from "./_helpers.js";

/* ---------- példatárak ---------- */
const HELYZETEK = [
  ["A lámpa a kanapé fölött másfél méterre függ.", "a kanapé", "fölött"],
  ["Parajd Szovátától keletre kb. 7 km-re van.", "Szováta", "keletre"],
  ["A kerékpár a kaputól jobbra 3 m-re áll.", "a kapu", "jobbra"],
  ["A kutyaház a fészer mögött 4 m-re van.", "a fészer", "mögött"],
  ["A macska az ágy alatt fél méterre alszik.", "az ágy", "alatt"],
  ["Az iskola a templomtól keletre 300 m-re van.", "a templom", "keletre"],
  ["A gólya a kémény fölött 5 m-re köröz.", "a kémény", "fölött"],
  ["Réka a táblától jobbra 2 m-re áll.", "a tábla", "jobbra"],
  ["A labda a kapu előtt 11 m-re van.", "a kapu", "előtt"],
  ["Csíkszereda Gyergyószentmiklóstól délre kb. 60 km-re van.", "Gyergyószentmiklós", "délre"],
  ["A buszmegálló a postától északra 150 m-re van.", "a posta", "északra"],
  ["Hunor két székkel Emese előtt ül.", "Emese", "előtt"],
];
const JARMUVEK = [
  { jarmu: "Egy vonat", test: "a csomagtartón levő bőrönd", sajat: "a vonathoz", fold: ["a sínekhez", "a sínek mellett álló jelzőoszlophoz", "az állomás épületéhez"], parh: "a vele párhuzamosan, ugyanakkora sebességgel haladó másik vonathoz", szem: "a szemből érkező vonathoz" },
  { jarmu: "Egy busz", test: "az ülésen ülő Bence", sajat: "a buszhoz", fold: ["az úttesthez", "a buszmegállóhoz", "az út menti fákhoz"], parh: "a mellette ugyanakkora sebességgel haladó autóhoz", szem: "a szembejövő biciklishez" },
  { jarmu: "Egy hajó", test: "a fedélzeten álló kapitány", sajat: "a hajóhoz", fold: ["a parthoz", "a világítótoronyhoz", "a kikötőhöz"], parh: "a mellette ugyanakkora sebességgel haladó csónakhoz", szem: "a szemből jövő hajóhoz" },
  { jarmu: "Egy repülőgép", test: "a gépben alvó utas", sajat: "a repülőgéphez", fold: ["a reptéri toronyhoz", "a Földhöz", "a felhők alatti hegycsúcshoz"], parh: "a mellette ugyanakkora sebességgel repülő másik géphez", szem: "a szemből közeledő repülőhöz" },
];
const PALYAK = [
  ["a lift mozgása", "egyenes"], ["az eldobott labda", "görbe"], ["a körhinta ülése", "görbe"], ["a leejtett kő", "egyenes"],
  ["a kanyarodó autó", "görbe"], ["az óramutató hegye", "görbe"], ["az egyenes sínen haladó vonat", "egyenes"],
  ["a kosárra dobott labda", "görbe"], ["a Föld a Nap körül", "görbe"], ["szélcsendben leeső falevél nélküli kavics", "egyenes"],
  ["a hinta ülése", "görbe"], ["az egyenes lejtőn lecsúszó szánkó", "egyenes"], ["a forgó kerék szelepe", "görbe"], ["a függőlegesen feldobott labda", "egyenes"],
];

export default {
  /* ================= A) Mozgás és nyugalom ================= */
  1: {
    tipus: "Alapfogalmak: viszonyítási test, mozgó test, helyzet",
    szoveg: () => `Egészítsd ki a mondatokat!<ul><li>a) Ha egy test helyét egy másik testhez képest adjuk meg, ezt a másik testet __________ testnek nevezzük.</li><li>b) Ha egy test helyzete egy másik testhez képest változik, akkor azt mondjuk, hogy ahhoz képest __________.</li><li>c) Egy test pontos helyzetéhez három adat kell: a __________, az __________ és a __________.</li></ul>`,
    megoldas: () => ({
      lepesek: [
        ["Mit jelent a viszonyítás?", "Egy test helyzetét mindig egy <b>másik testhez képest</b> adjuk meg. Ez a másik test a <b>viszonyítási test</b>."],
        ["Mikor mozgó egy test?", "Ha egy másik testhez képest <b>változtatja a helyzetét</b>, akkor ahhoz képest <b>mozgó test</b>."],
        ["Mi kell a pontos helyzethez?", "Három adat: <b>mihez képest</b> (viszonyítási test), <b>merre</b> (irány), <b>milyen messze</b> (távolság)."],
      ],
      valasz: "a) <b>viszonyítási</b> · b) <b>mozog</b> (mozgó test) · c) a <b>viszonyítási test</b>, az <b>irány</b> és a <b>távolság</b>",
      miert: "Gondolj egy térképre: „a templomtól (viszonyítási test) keletre (irány) 300 m-re (távolság)” – bárki megtalálja a helyet.",
    }),
  },

  2: {
    tipus: "Viszonyítási test és irány felismerése",
    alap: { mondatok: HELYZETEK.slice(0, 4) },
    uj: () => ({ mondatok: pickN(HELYZETEK, 4) }),
    szoveg: p => `Húzd alá egy vonallal a viszonyítási testet, két vonallal az irányt!<ul>${p.mondatok.map(m => `<li>${m[0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["Hogyan keresd meg?", "Kérdezd meg: <b>„Mihez képest?”</b> – ez a viszonyítási test. <b>„Merre?”</b> – ez az irány. A szám a távolság."]]
        .concat(p.mondatok.map((m, i) => [`${i + 1}. mondat`, `${m[0]}<br>Mihez képest? → <b>${m[1]}</b> (viszonyítási test) · Merre? → <b>${m[2]}</b> (irány)`])),
      valasz: `Viszonyítási test: ${p.mondatok.map(m => m[1]).join(", ")}. Irány: ${p.mondatok.map(m => m[2]).join(", ")}.`,
      miert: "Az irány mindig egy viszonyszó (fölött, mögött, balra, nyugatra…), a viszonyítási test pedig az a tárgy vagy hely, amelyhez ez a szó kapcsolódik.",
    }),
  },

  3: {
    tipus: "Mozgás vagy nyugalom – mihez képest?",
    alap: { j: 2, sor: ["fold0", "sajat", "szem", "parh"] },
    uj: () => ({ j: rnd(0, JARMUVEK.length - 1), sor: shuffle(["sajat", "fold0", "parh", pick(["fold1", "szem"])]) }),
    szoveg: p => { const J = JARMUVEK[p.j]; return `${J.jarmu} egyenletesen halad. Mozog-e ${J.test}? Válaszolj: mozog vagy nyugalomban van?<ul>${p.sor.map((k, i) => `<li>${betu(i)} ${ref(J, k)}</li>`).join("")}</ul>`; },
    megoldas: p => { const J = JARMUVEK[p.j];
      return {
        lepesek: [["A szabály", `Nézd meg, változik-e a <b>távolság</b> ${J.test} és a viszonyítási test között. Ha nem változik: <b>nyugalomban van</b>. Ha változik: <b>mozog</b>.`]]
          .concat(p.sor.map((k, i) => [`${betu(i)} ${ref(J, k)}`, ok3(J, k)])),
        valasz: p.sor.map((k, i) => `${betu(i)} ${k === "sajat" || k === "parh" ? "nyugalomban van" : "mozog"}`).join(" · "),
        miert: "Ugyanaz a test egyszerre lehet mozgó és nyugvó – attól függ, mihez viszonyítunk. Ezért mondjuk, hogy a mozgás és a nyugalom <b>viszonylagos</b>.",
      }; },
  },

  4: {
    tipus: "Pontok a koordináta-rendszerben",
    alap: { pontok: [["M", 3, 5], ["B", 6, 2], ["R", 5, 7], ["E", 1, 4]], kerdes: 1 },
    uj: () => { const betuk = pickN("ABCDEFGKLMPRST".split(""), 4); const pontok = betuk.map(b => [b, rnd(1, 8), rnd(1, 8)]); return { pontok, kerdes: rnd(0, 3) }; },
    szoveg: p => { const q = p.pontok[p.kerdes]; return `Rajzolj a füzetedbe egy koordinátarendszert (mindkét tengelyen 0-tól 8 cm-ig), és jelöld be a pontokat: ${p.pontok.map(([b, x, y]) => `${b}(${x}, ${y})`).join(", ")}! Milyen messze van a(z) ${q[0]} pont az y tengelytől és az x tengelytől?`; },
    megoldas: p => { const [b, x, y] = p.pontok[p.kerdes];
      return {
        adatok: [`${b}(${x}, ${y})`], keres: [`a(z) ${b} pont távolsága az y és az x tengelytől`],
        lepesek: [
          ["Mit jelent a két szám?", "Az <b>első</b> szám (x) azt mondja meg, mennyit lépünk <b>jobbra</b> az origótól – ez a távolság az <b>y tengelytől</b>. A <b>második</b> szám (y) azt, mennyit lépünk <b>fölfelé</b> – ez a távolság az <b>x tengelytől</b>."],
          ["Bejelölés", `Az origóból (0, 0) lépj ${x} cm-t jobbra, majd ${y} cm-t fölfelé: ott van a(z) ${b} pont.`],
        ],
        valasz: `A(z) ${b} pont <b>${x} cm</b>-re van az y tengelytől és <b>${y} cm</b>-re az x tengelytől.`,
        miert: "Sokan összekeverik: az x-koordináta NEM az x tengelytől mért távolság, hanem az y tengelytől mért! (Hiszen vízszintesen ennyire vagyunk az y tengelytől.)",
      }; },
    ell: p => { const [, x, y] = p.pontok[p.kerdes]; return [{ c: "távolság az y tengelytől", a: x, e: "cm" }, { c: "távolság az x tengelytől", a: y, e: "cm" }]; },
  },

  5: {
    tipus: "Egyenes vagy görbe vonalú pálya?",
    alap: { mozg: PALYAK.slice(0, 5) },
    uj: () => ({ mozg: pickN(PALYAK, 5) }),
    szoveg: p => `Egyenes vagy görbe vonalú a pálya? Készíts a füzetedbe egy kétoszlopos táblázatot, és írd a betűjeleket a megfelelő oszlopba!<p>${p.mozg.map((m, i) => `${betu(i)} ${m[0]}`).join(" · ")}</p>`,
    megoldas: p => ({
      lepesek: [["Hogyan döntsd el?", "Képzeld el, hogy a test nyomot hagy maga után (mint a krétás golyó). Ha a nyom <b>egyenes vonal</b>: egyenes vonalú a pálya. Ha <b>görbül</b> (ív, kör): görbe vonalú."]]
        .concat(p.mozg.map((m, i) => [`${betu(i)} ${m[0]}`, `A nyoma ${m[1] === "egyenes" ? "egy egyenes vonal" : "ív vagy kör"} → <b>${m[1]}</b> vonalú.`])),
      valasz: `Egyenes: ${p.mozg.map((m, i) => m[1] === "egyenes" ? betu(i) : "").filter(Boolean).join(", ") || "–"} · Görbe: ${p.mozg.map((m, i) => m[1] === "görbe" ? betu(i) : "").filter(Boolean).join(", ") || "–"}`,
      miert: "A pálya alakja is viszonylagos: a robogó vonat ablakából leejtett almát a vonatban ülő egyenesen látja leesni, a peronon álló viszont görbe vonalon.",
    }),
  },

  /* ================= B) A sebesség ================= */
  6: {
    tipus: "km/h ↔ m/s átváltás",
    alap: { kmh: [18, 126, 45, 144], ms: [4, 15, 35, 12] },
    uj: () => ({ kmh: pickN([18, 36, 54, 72, 90, 108, 126, 144, 162, 180], 4), ms: pickN([2, 4, 5, 8, 10, 12, 15, 20, 25, 30, 35, 40], 4) }),
    szoveg: p => `Alakítsd át a sebességeket a minta alapján! Minta: 54 km/h = 54 · 1000 m / 3600 s = 15 m/s` +
      table([["km/h → m/s", "", "m/s → km/h", ""]].concat([0, 1, 2, 3].map(i => [`${betu(i)} ${p.kmh[i]} km/h =`, "______ m/s", `${betu(i + 4)} ${p.ms[i]} m/s =`, "______ km/h"]))),
    megoldas: p => ({
      lepesek: [
        ["Honnan jön a 3,6?", "1 km = 1000 m és 1 h = 3600 s, ezért 1 km/h = 1000 m / 3600 s. Így <b>1 m/s = 3,6 km/h</b>."],
        ["km/h → m/s: osztunk 3,6-tal", p.kmh.map((v, i) => `${betu(i)} ${v} : 3,6 = <b>${f(v / 3.6)} m/s</b>`).join("<br>")],
        ["m/s → km/h: szorzunk 3,6-tal", p.ms.map((v, i) => `${betu(i + 4)} ${v} · 3,6 = <b>${f(v * 3.6)} km/h</b>`).join("<br>")],
      ],
      valasz: p.kmh.map((v, i) => `${betu(i)} ${f(v / 3.6)} m/s`).concat(p.ms.map((v, i) => `${betu(i + 4)} ${f(v * 3.6)} km/h`)).join(" · "),
      miert: "Ellenőrzés józan ésszel: a km/h-ban kifejezett szám mindig nagyobb (kb. három és félszer), mint ugyanaz a sebesség m/s-ban.",
    }),
    ell: p => p.kmh.map((v, i) => ({ c: `${betu(i)} ${v} km/h`, a: v / 3.6, e: "m/s" })).concat(p.ms.map((v, i) => ({ c: `${betu(i + 4)} ${v} m/s`, a: v * 3.6, e: "km/h" }))),
  },

  7: {
    tipus: "Két átlagsebesség összehasonlítása",
    alap: { n1: "Botond", n2: "Kinga", d: 4, ido1: ["háromnegyed óra", 2700], t2: 2400 },
    uj: () => { const ido1 = pick([["fél óra", 1800], ["negyed óra", 900], ["egy óra", 3600], ["háromnegyed óra", 2700]]); let t2; do { t2 = rnd(4, 24) * 150; } while (t2 === ido1[1]); return { n1: pick(FIUK), n2: pick(LANYOK), d: rnd(2, 6), ido1, t2 }; },
    szoveg: p => `A terepfutó edzésen ${p.n1} a ${p.d} km-es kört ${p.ido1[0]} alatt teszi meg, ${p.n2} pedig ${p.t2} másodperc alatt. Melyikük futott nagyobb átlagsebességgel? Számolással indokold!`,
    megoldas: p => { const d = p.d * 1000, v1 = d / p.ido1[1], v2 = d / p.t2, nagyobb = v1 > v2 ? p.n1 : p.n2;
      return {
        adatok: [`d = ${p.d} km = ${d} m`, `Δt₁ = ${p.ido1[0]} = ${p.ido1[1]} s`, `Δt₂ = ${p.t2} s`], keres: ["v₁ = ?", "v₂ = ?"],
        lepesek: [
          ["Váltsunk át!", `A sebességet m/s-ban számoljuk, ezért az utat méterbe, az időt másodpercbe váltjuk: ${p.d} km = ${d} m, ${p.ido1[0]} = ${p.ido1[1]} s.`],
          [`${p.n1} sebessége`, `<span class="formula">v₁ = d / Δt₁ = ${d} m / ${p.ido1[1]} s ≈ ${f(v1)} m/s</span> (≈ ${f(v1 * 3.6, 1)} km/h)`],
          [`${p.n2} sebessége`, `<span class="formula">v₂ = d / Δt₂ = ${d} m / ${p.t2} s ≈ ${f(v2)} m/s</span> (≈ ${f(v2 * 3.6, 1)} km/h)`],
        ],
        valasz: `<b>${nagyobb}</b> átlagsebessége nagyobb.`,
        miert: `Ugyanazt a távot az teszi meg gyorsabban, aki <b>kevesebb idő</b> alatt ér célba – számolás nélkül is látszik: ${Math.min(p.ido1[1], p.t2)} s kevesebb, mint ${Math.max(p.ido1[1], p.t2)} s.`,
      }; },
    ell: p => [{ c: `${p.n1}: v₁`, a: p.d * 1000 / p.ido1[1], e: "m/s", tol: .01 }, { c: `${p.n2}: v₂`, a: p.d * 1000 / p.t2, e: "m/s", tol: .01 }],
  },

  8: {
    tipus: "Mit jelent a sebesség? (út egy óra, egy másodperc, egy perc alatt)",
    alap: { v: 72, jarmu: "Egy távolsági busz" },
    uj: () => ({ v: pick([36, 54, 72, 90, 108, 126, 144]), jarmu: pick(["Egy személyautó", "Egy busz", "Egy kamion", "Egy motoros", "Egy vonat"]) }),
    szoveg: p => `${p.jarmu} sebességmérője hosszú ideig ${p.v} km/h-t mutat. Mekkora utat tesz meg a) 1 óra alatt (km-ben)? b) 1 másodperc alatt (m-ben)? c) 1 perc alatt (m-ben)?`,
    megoldas: p => { const ms = p.v / 3.6;
      return {
        adatok: [`v = ${p.v} km/h`], keres: ["út 1 h alatt", "út 1 s alatt", "út 1 perc alatt"],
        lepesek: [
          ["a) Óránként", `A ${p.v} km/h éppen azt jelenti: <b>1 óra alatt ${p.v} km</b>.`],
          ["b) Másodpercenként", `Átváltjuk m/s-ba: <span class="formula">${p.v} : 3,6 = ${f(ms)} m/s</span> – vagyis 1 s alatt ${f(ms)} m.`],
          ["c) Percenként", `1 perc = 60 s, tehát <span class="formula">${f(ms)} m · 60 = ${f(ms * 60)} m</span>.`],
        ],
        valasz: `a) ${p.v} km · b) ${f(ms)} m · c) ${f(ms * 60)} m (${f(ms * 60 / 1000)} km)`,
        miert: "A sebesség mindig azt mutatja meg, mekkora utat tesz meg a test egy időegység alatt.",
      }; },
    ell: p => [{ c: "a) óránként", a: p.v, e: "km" }, { c: "b) másodpercenként", a: p.v / 3.6, e: "m" }, { c: "c) percenként", a: p.v / 3.6 * 60, e: "m" }],
  },

  9: {
    tipus: "Átlagsebesség indulási és érkezési időből",
    alap: { nev: "Szabó néni", honnan: "Sepsiszentgyörgyről", hova: "Brassóba", d: 32, ora: 7, p1: 40, dt: 30 },
    uj: () => { const ut = pick([["Kolozsvárról", "Bánffyhunyadra", 58], ["Székelyudvarhelyről", "Segesvárra", 52], ["Csíkszeredából", "Gyergyószentmiklósra", 60], ["Marosvásárhelyről", "Szovátára", 60], ["Sepsiszentgyörgyről", "Brassóba", 32], ["Nagyváradról", "Biharra", 15]]);
      const dt = Math.round(ut[2] / pick([60, 70, 75, 80, 90]) * 60 / 5) * 5 || 10; return { nev: pick(["Molnár úr", "Szabó néni", "Nagy úr", "Fekete néni", "Balázs bácsi"]), honnan: ut[0], hova: ut[1], d: ut[2], ora: rnd(6, 17), p1: rnd(0, 6) * 5, dt }; },
    szoveg: p => { const e = p.ora * 60 + p.p1 + p.dt; return `${p.nev} autóval megy ${p.honnan} ${p.hova}. Az autó órája indulásnál ${p.ora}:${String(p.p1).padStart(2, "0")}-t, érkezéskor ${Math.floor(e / 60)}:${String(e % 60).padStart(2, "0")}-t mutat. A két város között ${p.d} km az út. Mekkora volt az autó átlagsebessége m/s-ban?`; },
    megoldas: p => { const e = p.ora * 60 + p.p1 + p.dt, s = p.dt * 60, d = p.d * 1000, v = d / s;
      return {
        adatok: [`indulás: ${p.ora}:${String(p.p1).padStart(2, "0")}`, `érkezés: ${Math.floor(e / 60)}:${String(e % 60).padStart(2, "0")}`, `d = ${p.d} km`], keres: ["v = ? (m/s)"],
        lepesek: [
          ["1. Az utazás ideje", `Érkezés − indulás: <span class="formula">Δt = ${p.dt} perc = ${p.dt} · 60 s = ${s} s</span>`],
          ["2. Az út méterben", `<span class="formula">d = ${p.d} km = ${d} m</span>`],
          ["3. Az átlagsebesség", `<span class="formula">v = d / Δt = ${d} m / ${s} s ≈ ${f(v)} m/s</span>`],
          ["Ellenőrzés km/h-ban", `${f(v)} · 3,6 ≈ ${f(v * 3.6, 0)} km/h – ez reális autós sebesség.`],
        ],
        valasz: `v ≈ <b>${f(v)} m/s</b> (≈ ${f(v * 3.6, 0)} km/h)`,
        miert: "A leggyakoribb hiba: az órákat és perceket nem váltjuk át, vagy kilométert osztunk másodperccel. Mindig előbb egységesíts: m és s!",
      }; },
    ell: p => [{ c: "v", a: p.d * 1000 / (p.dt * 60), e: "m/s", tol: .01 }],
  },

  10: {
    tipus: "Időtartam kiszámítása (Δt = d / v)",
    alap: { d: 315, v: 90 },
    uj: () => { const v = pick([45, 54, 60, 72, 80, 90, 108, 120]), t = rnd(2, 7); return { d: v * t, v }; },
    szoveg: p => `Egy kiránduló busz ${p.d} km-es utat tesz meg ${p.v} km/h átlagsebességgel. Hány óráig tart az út?`,
    megoldas: p => ({
      adatok: [`d = ${p.d} km`, `v = ${p.v} km/h`], keres: ["Δt = ?"],
      lepesek: [
        ["A képlet átrendezése", `v = d / Δt-ből: <span class="formula">Δt = d / v</span> (az időt úgy kapjuk, hogy az utat elosztjuk a sebességgel).`],
        ["Behelyettesítés", `Itt nem kell átváltani, mert km és km/h egymáshoz illik – az eredmény órában jön ki: <span class="formula">Δt = ${p.d} km / ${p.v} km/h = ${f(p.d / p.v)} h</span>`],
      ],
      valasz: `Δt = <b>${f(p.d / p.v)} óra</b>`,
      miert: `Gondold végig: ${p.v} km-t tesz meg óránként, a ${p.d} km-ben a ${p.v} pontosan ${f(p.d / p.v)}-szer van meg.`,
    }),
    ell: p => [{ c: "Δt", a: p.d / p.v, e: "h" }],
  },

  11: {
    tipus: "Nagyon lassú mozgás – átváltások",
    alap: { mm: 1.5, h: 8 },
    uj: () => ({ mm: pick([1, 2, 1.5, 0.5]), h: pick([5, 8, 10, 12, 15, 20, 24]) }),
    szoveg: p => `Egy éti csiga egy éjszaka alatt, ${p.h} óra alatt ${f(p.mm * p.h * 3.6 / 1000, 4)} km-t kúszott a kertben. Mekkora volt az átlagsebessége m/s-ban? Hány milliméter ez másodpercenként?`,
    megoldas: p => { const d = p.mm * p.h * 3.6, s = p.h * 3600;
      return {
        adatok: [`d = ${f(d / 1000, 4)} km`, `Δt = ${p.h} h`], keres: ["v = ? (m/s)", "v = ? (mm/s)"],
        lepesek: [
          ["Átváltások", `d = ${f(d / 1000, 4)} km = <b>${f(d)} m</b> · Δt = ${p.h} · 3600 s = <b>${f(s, 0)} s</b>`],
          ["Sebesség", `<span class="formula">v = ${f(d)} m / ${f(s, 0)} s = ${f(p.mm / 1000, 4)} m/s</span>`],
          ["Milliméterben", `1 m = 1000 mm, ezért ${f(p.mm / 1000, 4)} m/s = <b>${f(p.mm)} mm/s</b>.`],
        ],
        valasz: `v = ${f(p.mm / 1000, 4)} m/s = <b>${f(p.mm)} mm/s</b>`,
        miert: "Nagyon kicsi sebességnél kényelmesebb kisebb egységet (mm/s) használni – így nem kell sok nullát írni.",
      }; },
    ell: p => [{ c: "v", a: p.mm, e: "mm/s" }],
  },

  12: {
    tipus: "★ Futók átlagsebessége (m/s és km/h)",
    alap: { ki: "Florence Griffith-Joyner 1988-ban a 100 m-es síkfutást", d: 100, t: 10.49 },
    uj: () => pick([
      { ki: "Usain Bolt 2009-ben a 200 m-es síkfutást", d: 200, t: 19.19 },
      { ki: "Usain Bolt 2009-ben a 100 m-es síkfutást", d: 100, t: 9.58 },
      { ki: "Wayde van Niekerk 2016-ban a 400 m-es síkfutást", d: 400, t: 43.03 },
      { ki: `${NEV()} az iskolai versenyen a 60 m-t`, d: 60, t: rnd(80, 105) / 10 },
      { ki: `${NEV()} a tornaórán a 100 m-t`, d: 100, t: rnd(130, 175) / 10 },
    ]),
    szoveg: p => `${p.ki} ${f(p.t)} s alatt futotta le. Számítsd ki az átlagsebességét m/s-ban és km/h-ban!`,
    megoldas: p => { const v = p.d / p.t;
      return {
        adatok: [`d = ${p.d} m`, `Δt = ${f(p.t)} s`], keres: ["v = ? (m/s, km/h)"],
        lepesek: [["Sebesség m/s-ban", `<span class="formula">v = ${p.d} m / ${f(p.t)} s ≈ ${f(v)} m/s</span>`], ["Átváltás km/h-ba", `<span class="formula">${f(v)} · 3,6 ≈ ${f(v * 3.6, 1)} km/h</span>`]],
        valasz: `v ≈ <b>${f(v)} m/s</b> ≈ <b>${f(v * 3.6, 1)} km/h</b>`,
        miert: "Ez átlagsebesség: a futó a rajtnál lassabb, a táv közepén gyorsabb, mint ez az érték.",
      }; },
    ell: p => [{ c: "v", a: p.d / p.t, e: "m/s", tol: .01 }, { c: "v", a: p.d / p.t * 3.6, e: "km/h", tol: .1 }],
  },

  /* ================= C) Egyenletes mozgás és grafikonok ================= */
  13: {
    tipus: "Grafikon leolvasása (egy test)",
    alap: { v: 15, T: 3, D: 75, t1: 2, t2: 5 },
    uj: () => { const v = pick([5, 10, 15, 20, 25]); return { v, T: rnd(2, 5), D: v * pick([1.5, 2.5, 3.5, 4.5]), t1: rnd(1, 3), t2: rnd(4, 6) }; },
    szoveg: p => `Egy test egyenes vonalú egyenletes mozgását mutatja a grafikon.<figure class="figure">${graph({ series: [{ pts: [[0, 0], [6, 6 * p.v]] }], tmax: 6, dmax: 6 * p.v, dStep: p.v })}</figure>
      a) Hány métert tesz meg a test 1 s alatt? b) Mekkora a test sebessége? c) Hány métert tesz meg ${p.T} s alatt? d) Mennyi idő alatt tesz meg ${f(p.D)} m-t? e) Mekkora utat fut be a ${p.t1}. és a ${p.t2}. másodperc között?`,
    megoldas: p => ({
      lepesek: [
        ["a) Leolvasás", `A grafikonon t = 1 s-nál d = ${p.v} m.`],
        ["b) Sebesség", `<span class="formula">v = d / Δt = ${p.v} m / 1 s = ${p.v} m/s</span> (bármelyik pontból ugyanez jön ki, mert a mozgás egyenletes).`],
        ["c) Út", `<span class="formula">d = v · Δt = ${p.v} · ${p.T} = ${p.v * p.T} m</span>`],
        ["d) Idő", `<span class="formula">Δt = d / v = ${f(p.D)} / ${p.v} = ${f(p.D / p.v)} s</span>`],
        ["e) Két időpont között", `t = ${p.t2} s-nál ${p.v * p.t2} m, t = ${p.t1} s-nál ${p.v * p.t1} m. A különbség: <span class="formula">${p.v * p.t2} − ${p.v * p.t1} = ${p.v * (p.t2 - p.t1)} m</span>`],
      ],
      valasz: `a) ${p.v} m · b) ${p.v} m/s · c) ${p.v * p.T} m · d) ${f(p.D / p.v)} s · e) ${p.v * (p.t2 - p.t1)} m`,
      miert: "Az e) kérdésnél nem a 2 s alatt megtett utat „olvassuk le a 2-nél”, hanem a két időpont helyzetének <b>különbségét</b> vesszük.",
    }),
    ell: p => [{ c: "b) v", a: p.v, e: "m/s" }, { c: "c) d", a: p.v * p.T, e: "m" }, { c: "d) Δt", a: p.D / p.v, e: "s" }, { c: "e) d", a: p.v * (p.t2 - p.t1), e: "m" }],
  },

  14: {
    tipus: "Két mozgás összehasonlítása grafikonon",
    alap: { v1: 15, v2: 10, t: 3 },
    uj: () => { const [v1, v2] = pickN([5, 10, 15, 20], 2).sort((a, b) => b - a); return { v1, v2, t: rnd(2, 5) }; },
    szoveg: p => `Az ábra két test mozgását mutatja.<figure class="figure">${graph({ series: [{ pts: [[0, 0], [6, 6 * p.v1]], label: "1" }, { pts: [[0, 0], [6, 6 * p.v2]], color: "#2747ff", label: "2" }], tmax: 6, dmax: 6 * p.v1, dStep: p.v1 })}</figure>
      a) Melyik test gyorsabb? Honnan látod? b) v₁ = ? v₂ = ? c) Milyen messze van egymástól a két test a ${p.t}. másodpercben?`,
    megoldas: p => ({
      lepesek: [
        ["a) Melyik gyorsabb?", "Az 1-es, mert az egyenese <b>meredekebb</b>: ugyanannyi idő alatt nagyobb utat tesz meg."],
        ["b) Sebességek", `t = 6 s-nál: <span class="formula">v₁ = ${6 * p.v1} m / 6 s = ${p.v1} m/s</span> · <span class="formula">v₂ = ${6 * p.v2} m / 6 s = ${p.v2} m/s</span>`],
        ["c) Távolság", `t = ${p.t} s-nál: d₁ = ${p.v1 * p.t} m, d₂ = ${p.v2 * p.t} m. Különbség: <span class="formula">${p.v1 * p.t} − ${p.v2 * p.t} = ${(p.v1 - p.v2) * p.t} m</span>`],
      ],
      valasz: `a) az 1-es · b) v₁ = ${p.v1} m/s, v₂ = ${p.v2} m/s · c) ${(p.v1 - p.v2) * p.t} m`,
      miert: "A grafikonon a két vonal közötti függőleges távolság mutatja, milyen messze vannak egymástól a testek az adott pillanatban.",
    }),
    ell: p => [{ c: "v₁", a: p.v1, e: "m/s" }, { c: "v₂", a: p.v2, e: "m/s" }, { c: "távolság", a: (p.v1 - p.v2) * p.t, e: "m" }],
  },

  15: {
    tipus: "Üldözés: mikor és hol éri utol?",
    alap: { a1: "traktor", a2: "kisbusz", d0: 30, v1: 10, v2: 15 },
    uj: () => { const [a1, a2] = pickN(["traktor", "kisbusz", "teherautó", "személyautó", "motoros", "mentőautó"], 2), v1 = pick([10, 15, 20]), dv = pick([5, 10]), t = rnd(2, 4); return { a1, a2, d0: dv * t, v1, v2: v1 + dv }; },
    szoveg: p => `Egy egyenes országúton egy ${p.a1} halad ${p.v1} m/s sebességgel. Amikor egy ${p.a2} ${p.d0} m-rel mögötte van, a ${p.a2} ${p.v2} m/s sebességgel jön utána. (Mindkettő egyenletesen mozog.) Másold le és töltsd ki a táblázatot, ábrázold a két mozgást ugyanazon a grafikonon, és olvasd le, mikor és hol éri utol a ${p.a2} a ${p.a1}t!` +
      table([["t (s)", 0, 1, 2, 3, 4], [`d ${p.a1} (m)`, p.d0, "", "", "", ""], [`d ${p.a2} (m)`, 0, "", "", "", ""]]),
    megoldas: p => { const t = p.d0 / (p.v2 - p.v1), T = Math.max(4, t);
      const sor = (d0, v) => Array.from({ length: T + 1 }, (_, i) => d0 + v * i);
      return {
        adatok: [`előny: ${p.d0} m`, `elöl (${p.a1}): v₁ = ${p.v1} m/s`, `üldöző (${p.a2}): v₂ = ${p.v2} m/s`], keres: ["mikor? hol?"],
        lepesek: [
          ["A táblázat", `Mindkét autó másodpercenként a saját sebességével növeli a távolságát: d = kezdőhely + v · t.` +
            table([["t (s)"].concat(sor(0, 1)), [p.a1].concat(sor(p.d0, p.v1)), [p.a2].concat(sor(0, p.v2))])],
          ["A grafikon", `<figure class="figure">${graph({ series: [{ pts: [[0, p.d0], [T, p.d0 + p.v1 * T]], label: p.a1 }, { pts: [[0, 0], [T, p.v2 * T]], color: "#2747ff", label: p.a2 }], tmax: T, dmax: p.v2 * T, dStep: p.v2 * T / 4, labels: [[t, p.v2 * t, "találkozás"]] })}</figure>`],
          ["Számolással is", `Az üldöző autó másodpercenként ${p.v2 - p.v1} m-rel közelebb kerül. A ${p.d0} m előnyt <span class="formula">${p.d0} : ${p.v2 - p.v1} = ${t} s</span> alatt dolgozza le. Ekkor <span class="formula">d = ${p.v2} · ${t} = ${p.v2 * t} m</span>.`],
        ],
        valasz: `Az üldöző ${p.a2} a <b>${t}. másodpercben</b> éri utol az elöl haladó ${p.a1}t, a saját indulási helyétől <b>${p.v2 * t} m</b>-re.`,
        miert: "Ahol a két egyenes metszi egymást, ott a két autó ugyanabban a pillanatban ugyanott van – ez a találkozás.",
      }; },
    ell: p => [{ c: "mikor", a: p.d0 / (p.v2 - p.v1), e: "s" }, { c: "hol", a: p.v2 * p.d0 / (p.v2 - p.v1), e: "m" }],
  },

  16: {
    tipus: "Mozgás szakaszokban, megállással (grafikon)",
    alap: { t1: 2, d1: 12, t2: 3, t3: 4, d3: 16 },
    uj: () => { const t1 = rnd(2, 4), t2 = rnd(1, 3), t3 = rnd(2, 4); return { t1, d1: t1 * pick([3, 4, 5, 6]), t2, t3, d3: t3 * pick([2, 3, 4, 5]) }; },
    szoveg: p => { const T = p.t1 + p.t2 + p.t3, D = p.d1 + p.d3;
      return `Egy kerékpáros mozgását mutatja a grafikon.<figure class="figure">${graph({ series: [{ pts: [[0, 0], [p.t1, p.d1], [p.t1 + p.t2, p.d1], [T, D]] }], tmax: T, dmax: D, dStep: D / 6, labels: [[0, 0, "O"], [p.t1, p.d1, "A"], [p.t1 + p.t2, p.d1, "B"], [T, D, "C"]] })}</figure>
      a) Jellemezd a mozgást az OA, AB és BC szakaszon! b) Számítsd ki a sebességet az OA és a BC szakaszon! c) ★ Mekkora a teljes útra vett átlagsebesség?`; },
    megoldas: p => { const T = p.t1 + p.t2 + p.t3, D = p.d1 + p.d3;
      return {
        lepesek: [
          ["OA szakasz", `Ferde egyenes → egyenletes mozgás. <span class="formula">v = ${p.d1} m / ${p.t1} s = ${f(p.d1 / p.t1)} m/s</span>`],
          ["AB szakasz", `Vízszintes → a távolság nem változik, a kerékpáros <b>áll</b> ${p.t2} s-ig. v = 0.`],
          ["BC szakasz", `Ismét ferde egyenes → egyenletes mozgás. <span class="formula">v = ${p.d3} m / ${p.t3} s = ${f(p.d3 / p.t3)} m/s</span>`],
          ["★ Átlagsebesség", `Teljes út: ${p.d1} + ${p.d3} = ${D} m. Teljes idő (a megállással együtt!): ${T} s. <span class="formula">v = ${D} m / ${T} s = ${f(D / T)} m/s</span>`],
        ],
        valasz: `OA: ${f(p.d1 / p.t1)} m/s · AB: áll · BC: ${f(p.d3 / p.t3)} m/s · átlag: <b>${f(D / T)} m/s</b>`,
        miert: "Az átlagsebesség NEM a két sebesség átlaga! A teljes utat osztjuk a teljes idővel, és az álldogálás ideje is beleszámít.",
      }; },
    ell: p => [{ c: "v (OA)", a: p.d1 / p.t1, e: "m/s" }, { c: "v (BC)", a: p.d3 / p.t3, e: "m/s" }, { c: "átlag", a: (p.d1 + p.d3) / (p.t1 + p.t2 + p.t3), e: "m/s", tol: .01 }],
  },

  /* ========== 33–40: a tanárnő által küldött munkafüzeti feladattípusok alapján, átdolgozva ========== */
  33: {
    tipus: "Betartja-e a sebességkorlátozást? (m/s → km/h)",
    alap: { jarmu: "Egy robogó", hol: "a falu főutcáján, ahol 40 km/h", lim: 40, ms: 12 },
    uj: () => { const [hol, lim] = pick(KORLATOK); let ms; do { ms = Math.round(lim / 3.6) + pick([-4, -3, -2, 2, 3, 4]); } while (Math.abs(ms * 3.6 - lim) < 1);
      return { jarmu: pick(lim > 60 ? ["Egy személyautó", "Egy kisbusz", "Egy furgon"] : ["Egy robogó", "Egy személyautó", "Egy motoros", "Egy furgon"]), hol, lim, ms }; },
    szoveg: p => `${p.jarmu} ${p.hol} a megengedett legnagyobb sebesség, másodpercenként ${p.ms} m-t tesz meg. Betartja-e a szabályt? Számolással indokold!`,
    megoldas: p => { const kmh = p.ms * 3.6, ok = kmh <= p.lim;
      return {
        adatok: [`v = ${p.ms} m/s (másodpercenként ${p.ms} m)`, `megengedett: ${p.lim} km/h`], keres: ["v km/h-ban, összehasonlítás"],
        lepesek: [
          ["1. Azonos mértékegység kell", "Csak azonos mértékegységben megadott sebességeket lehet összehasonlítani. A jármű sebességét átváltjuk km/h-ba (vagy a korlátot m/s-ba)."],
          ["2. Átváltás", `<span class="formula">${p.ms} m/s = ${p.ms} · 3,6 km/h = ${f(kmh, 1)} km/h</span>`],
          ["3. Összehasonlítás", `${f(kmh, 1)} km/h ${ok ? "≤" : ">"} ${p.lim} km/h`],
        ],
        valasz: ok ? `<b>Igen</b>, betartja: ${f(kmh, 1)} km/h nem több ${p.lim} km/h-nál.` : `<b>Nem</b> tartja be: ${f(kmh, 1)} km/h több, mint ${p.lim} km/h.`,
        miert: `Másik út: a korlátot váltjuk m/s-ba: ${p.lim} : 3,6 ≈ ${f(p.lim / 3.6)} m/s, és ezt hasonlítjuk a ${p.ms} m/s-hoz – ugyanaz a döntés jön ki.`,
      }; },
    ell: p => [{ c: "v", a: p.ms * 3.6, e: "km/h", tol: .1 }],
  },

  34: {
    tipus: "Átváltás m/s-ba szokatlan mértékegységekből",
    alap: { t: [[90, "cm/perc"], [48, "dkm/perc"], [540, "hm/h"], [432, "km/nap"]] },
    uj: () => ({ t: pickN(Object.keys(SEB_EGYS), 4).map(u => { const [m, s] = SEB_EGYS[u]; let v, guard = 0;
      do { v = pick([0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]) * s / m; guard++; } while ((Math.abs(v - Math.round(v * 10) / 10) > 1e-9 || v < 1 || v > 100000) && guard < 80);
      return [Math.round(v * 10) / 10, u]; }) }),
    szoveg: p => `Alakítsd át a sebességeket m/s-ba! Minta: 6 dm/perc = 6 · 0,1 m / 60 s = 0,01 m/s` + table([0, 1].map(i => [`${betu(i)} ${f(p.t[i][0], 3)} ${p.t[i][1]} =`, "______ m/s", `${betu(i + 2)} ${f(p.t[i + 2][0], 3)} ${p.t[i + 2][1]} =`, "______ m/s"])),
    megoldas: p => ({
      lepesek: [["A módszer", "A számláló hosszúságát méterbe, a nevező idejét másodpercbe írjuk át, aztán elosztjuk. (1 dkm = 10 m, 1 hm = 100 m, 1 perc = 60 s, 1 h = 3600 s, 1 nap = 86 400 s.)"]]
        .concat(p.t.map(([v, u], i) => { const [m, s] = SEB_EGYS[u]; return [`${betu(i)} ${f(v, 3)} ${u}`, `<span class="formula">${f(v, 3)} · ${f(m, 3)} m / ${f(s, 0)} s = ${f(v * m / s, 4)} m/s</span>`]; })),
      valasz: p.t.map(([v, u], i) => `${betu(i)} ${f(v * SEB_EGYS[u][0] / SEB_EGYS[u][1], 4)} m/s`).join(" · "),
      miert: "Ellenőrzés: ha a nevezőben hosszú idő áll (perc, óra, nap), a m/s-ban kapott szám kisebb lesz.",
    }),
    ell: p => p.t.map(([v, u], i) => ({ c: `${betu(i)} ${f(v, 3)} ${u}`, a: v * SEB_EGYS[u][0] / SEB_EGYS[u][1], e: "m/s", tol: .0005 })),
  },

  35: {
    tipus: "★ Mennyivel később induljon? (két jármű, egy cél)",
    alap: { gy: "Lili", d: 30, v1: 12, v2: 60 },
    uj: () => { let d, v1, v2; do { d = pick([12, 15, 18, 20, 24, 30, 36]); v1 = pick([10, 12, 15, 18]); v2 = pick([40, 45, 60, 72, 90]); } while (!Number.isInteger(d / v1 * 60) || !Number.isInteger(d / v2 * 60));
      return { gy: NEV(), d, v1, v2 }; },
    szoveg: p => `★ ${p.gy} kerékpárral indul a ${p.d} km-re lakó nagyszüleihez, átlagosan ${p.v1} km/h sebességgel. Édesapja ugyanazon az úton autóval megy utána, ${p.v2} km/h átlagsebességgel. Mennyivel később induljon el az apa, ha azt szeretné, hogy egyszerre érkezzenek?`,
    megoldas: p => { const t1 = p.d / p.v1 * 60, t2 = p.d / p.v2 * 60, k = t1 - t2;
      return {
        adatok: [`d = ${p.d} km`, `v₁ = ${p.v1} km/h (kerékpár)`, `v₂ = ${p.v2} km/h (autó)`], keres: ["a két indulás közötti idő"],
        lepesek: [
          ["1. Mennyi ideig kerékpározik?", `<span class="formula">Δt₁ = d / v₁ = ${p.d} km / ${p.v1} km/h = ${f(t1 / 60)} h = ${f(t1, 0)} perc</span>`],
          ["2. Mennyi ideig autózik az apa?", `<span class="formula">Δt₂ = d / v₂ = ${p.d} km / ${p.v2} km/h = ${f(t2 / 60)} h = ${f(t2, 0)} perc</span>`],
          ["3. A különbség", `<span class="formula">${f(t1, 0)} perc − ${f(t2, 0)} perc = ${f(k, 0)} perc</span>`],
        ],
        valasz: `Az apa <b>${f(k, 0)} perccel</b>${k >= 60 ? ` (${oraPerc(k / 60)})` : ""} később induljon.`,
        miert: "Ha egyszerre kell érkezniük, a lassabban haladónak annyival korábban kell elindulnia, amennyivel tovább tart az útja.",
      }; },
    ell: p => [{ c: "később", a: p.d / p.v1 * 60 - p.d / p.v2 * 60, e: "perc" }],
  },

  36: {
    tipus: "★ Fejtörő: tükörszám a kilométerórán",
    alap: { k1: 41214, t: 1.25 },
    uj: () => { let k1, t, v; do { const a = rnd(1, 9), b = rnd(0, 9), c = rnd(0, 9); k1 = +`${a}${b}${c}${b}${a}`; t = pick([1, 1.25, 1.5, 2]); v = (kovTukor(k1) - k1) / t; } while (v > 90 || v < 40); return { k1, t }; },
    szoveg: p => `★ Az osztálykirándulás buszának kilométerórája induláskor ${p.k1} km-t mutatott. Ez „tükörszám”: visszafelé olvasva is ugyanaz. ${oraPerc(p.t)} múlva Dóri észrevette, hogy az óra megint tükörszámot mutat – éppen a következőt. Mekkora volt a busz átlagsebessége?`,
    megoldas: p => { const k2 = kovTukor(p.k1), d = k2 - p.k1, v = d / p.t;
      return {
        adatok: [`kezdő állás: ${p.k1} km`, `Δt = ${oraPerc(p.t)} = ${f(p.t)} h`], keres: ["v = ?"],
        lepesek: [
          ["1. A következő tükörszám", `A szám közepén álló számjegyet kell eggyel növelni${String(p.k1)[2] === "9" ? " – itt azonban a középső számjegy 9, ezért átfordul 0-ra, és a mellette levő két számjegy nő eggyel" : ""}: <b>${k2}</b>.`],
          ["2. A megtett út", `<span class="formula">d = ${k2} km − ${p.k1} km = ${d} km</span>`],
          ["3. Az átlagsebesség", `<span class="formula">v = d / Δt = ${d} km / ${f(p.t)} h = ${f(v, 1)} km/h</span>`],
        ],
        valasz: `v = <b>${f(v, 1)} km/h</b>`,
        miert: "A kilométeróra a megtett utat számlálja: két leolvasás különbsége a két időpont között megtett út.",
      }; },
    ell: p => [{ c: "v", a: (kovTukor(p.k1) - p.k1) / p.t, e: "km/h", tol: .1 }],
  },

  37: {
    tipus: "★ Átlagsebesség két szakaszon (nem a sebességek átlaga!)",
    alap: { d: 120, v1: 40, v2: 60 },
    uj: () => { const [v1, v2] = pickN([30, 40, 45, 60, 80, 90], 2); return { d: pick([60, 90, 120, 180, 240]), v1, v2 }; },
    szoveg: p => `★ A nagyszülőkhöz vezető ${p.d} km-es út első felén sok a kanyar, ezért az autó ott csak ${p.v1} km/h átlagsebességgel halad. A második felén ${p.v2} km/h-val megy. Mekkora a teljes útra számított átlagsebesség?`,
    megoldas: p => { const h = p.d / 2, t1 = h / p.v1, t2 = h / p.v2, v = p.d / (t1 + t2);
      return {
        adatok: [`d = ${p.d} km (két egyenlő, ${h} km-es fél)`, `v₁ = ${p.v1} km/h`, `v₂ = ${p.v2} km/h`], keres: ["v(átlag) = ?"],
        lepesek: [
          ["1. Az első fél ideje", `<span class="formula">Δt₁ = ${h} km / ${p.v1} km/h = ${f(t1, 3)} h</span>`],
          ["2. A második fél ideje", `<span class="formula">Δt₂ = ${h} km / ${p.v2} km/h = ${f(t2, 3)} h</span>`],
          ["3. Teljes út / teljes idő", `<span class="formula">v = ${p.d} km / (${f(t1, 3)} h + ${f(t2, 3)} h) = ${p.d} km / ${f(t1 + t2, 3)} h ≈ ${f(v, 1)} km/h</span>`],
        ],
        valasz: `v(átlag) ≈ <b>${f(v, 1)} km/h</b>`,
        miert: `Nem ${f((p.v1 + p.v2) / 2, 1)} km/h! A lassabb szakaszon az autó több időt tölt, ezért az átlagsebesség a kisebb sebességhez van közelebb.`,
      }; },
    ell: p => [{ c: "v(átlag)", a: p.d / (p.d / 2 / p.v1 + p.d / 2 / p.v2), e: "km/h", tol: .1 }],
  },

  38: {
    tipus: "Három mozgás egy grafikonon: sebesség és meredekség",
    alap: { v: [5, 2, 3.5] },
    uj: () => ({ v: pickN([0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6], 3) }),
    szoveg: p => { const dmax = Math.ceil(Math.max(...p.v) * 10 / 10) * 10;
      return `Három távirányítós kisautó egyszerre indul ugyanarról a vonalról. Mozgásukat a grafikon mutatja.<figure class="figure">${graph({ series: p.v.map((v, i) => ({ pts: [[0, 0], [10, v * 10]], label: String(i + 1), color: SZINEK[i] })), tmax: 10, dmax, dStep: 5 })}</figure>
      a) Milyen mozgást végeznek a kisautók? b) Számítsd ki mindhárom sebességét! c) Állítsd a sebességeket csökkenő sorrendbe! Mi a kapcsolat a sebesség és az egyenes meredeksége között?`; },
    megoldas: p => { const sor = p.v.map((v, i) => [v, i + 1]).sort((a, b) => b[0] - a[0]);
      return {
        lepesek: [
          ["a) A mozgás fajtája", "Mindhárom grafikon az origóból induló ferde egyenes: a megtett út egyenesen arányos az idővel → <b>egyenes vonalú egyenletes mozgás</b>."],
          ["b) Sebességek (t = 10 s-nál olvasva)", p.v.map((v, i) => `<span class="formula">v${i + 1} = ${f(v * 10)} m / 10 s = ${f(v)} m/s</span>`).join("<br>")],
          ["c) Sorrend", sor.map(([v, i]) => `v${i} = ${f(v)} m/s`).join(" &gt; ")],
        ],
        valasz: `v1 = ${f(p.v[0])} m/s, v2 = ${f(p.v[1])} m/s, v3 = ${f(p.v[2])} m/s · sorrend: ${sor.map(([, i]) => i + "-es").join(" > ")}`,
        miert: "Minél meredekebb az egyenes, annál nagyobb a sebesség: ugyanannyi idő alatt nagyobb utat tesz meg a test.",
      }; },
    ell: p => p.v.map((v, i) => ({ c: `v${i + 1}`, a: v, e: "m/s" })),
  },

  39: {
    tipus: "Út–idő grafikon km-ben és percben: megállás, átlagsebesség",
    alap: { t1: 15, d1: 12, t2: 10, t3: 20, d3: 18 },
    uj: () => { const t1 = rnd(2, 4) * 5, t2 = rnd(1, 3) * 5, t3 = rnd(2, 5) * 5; return { t1, d1: t1 * pick([0.6, 0.8, 1, 1.2]), t2, t3, d3: t3 * pick([0.6, 0.8, 1, 1.2]) }; },
    szoveg: p => { const T = p.t1 + p.t2 + p.t3, D = p.d1 + p.d3;
      return `Egy család autóval utazik a hegyekbe. Útjukat a grafikon mutatja (az idő percben, a megtett út kilométerben).<figure class="figure">${graph({ series: [{ pts: [[0, 0], [p.t1, p.d1], [p.t1 + p.t2, p.d1], [T, D]] }], tmax: T, dmax: D, tStep: 5, dStep: D / 6, tUnit: "perc", dUnit: "km" })}</figure>
      a) Mennyi ideig álltak meg útközben? b) Mekkora utat tettek meg összesen? c) Mennyi ideig tartott az egész út? d) Mekkora volt a teljes útra számított átlagsebesség km/h-ban?`; },
    megoldas: p => { const T = p.t1 + p.t2 + p.t3, D = p.d1 + p.d3, v = D / T * 60;
      return {
        lepesek: [
          ["a) A megállás", `A vízszintes szakaszon nem nő a megtett út: a ${p.t1}. perctől a ${p.t1 + p.t2}. percig, vagyis <b>${p.t2} percig</b> álltak.`],
          ["b) Az összes út", `A grafikon végpontjáról leolvasva: <b>${f(D)} km</b> (${f(p.d1)} km + ${f(p.d3)} km).`],
          ["c) Az összes idő", `<b>${T} perc</b> = ${f(T / 60, 3)} h (a megállással együtt!)`],
          ["d) Átlagsebesség", `<span class="formula">v = ${f(D)} km / ${f(T / 60, 3)} h ≈ ${f(v, 1)} km/h</span>`],
        ],
        valasz: `a) ${p.t2} perc · b) ${f(D)} km · c) ${T} perc · d) ≈ <b>${f(v, 1)} km/h</b>`,
        miert: "Az átlagsebességnél a teljes utat a teljes idővel osztjuk – a pihenő ideje is beleszámít. A perceket órába kell váltani, hogy km/h-t kapjunk.",
      }; },
    ell: p => [{ c: "a) megállás", a: p.t2, e: "perc" }, { c: "b) út", a: p.d1 + p.d3, e: "km" }, { c: "d) átlagsebesség", a: (p.d1 + p.d3) / (p.t1 + p.t2 + p.t3) * 60, e: "km/h", tol: .1 }],
  },

  40: {
    tipus: "Két test egymással szemben: találkozás grafikonon",
    alap: { D: 60, v1: 4, v2: 6 },
    uj: () => { let D, v1, v2; do { D = pick([30, 40, 60, 80, 90, 120]); [v1, v2] = pickN([2, 3, 4, 5, 6, 8, 10], 2); } while (D % v1 || D % v2 || D % (v1 + v2) || D / Math.min(v1, v2) > 30); return { D, v1, v2 }; },
    szoveg: p => { const T = Math.max(p.D / p.v1, p.D / p.v2);
      return `Két játékrobot ugyanazon az egyenes, ${p.D} m hosszú folyosón mozog. A grafikon megmutatja, milyen messze van mindegyik a folyosó „A” végétől.<figure class="figure">${graph({ series: [{ pts: [[0, p.D], [p.D / p.v1, 0]], label: "1" }, { pts: [[0, 0], [p.D / p.v2, p.D]], label: "2", color: "#2747ff" }], tmax: T, dmax: p.D, tStep: T > 20 ? 5 : T > 12 ? 2 : 1, dStep: p.D / 6 })}</figure>
      a) Honnan és merre indul az 1-es, illetve a 2-es robot? b) Mekkora a sebességük? c) Mikor és hol találkoznak? Olvasd le a grafikonról, majd ellenőrizd számolással!`; },
    megoldas: p => { const t = p.D / (p.v1 + p.v2), x = p.v2 * t;
      return {
        lepesek: [
          ["a) Indulás", `Az 1-es robot a folyosó másik végéből (${p.D} m) indul az „A” vég felé – a grafikonja <b>csökken</b>. A 2-es az „A” végből (0 m) indul a másik vég felé – a grafikonja <b>nő</b>.`],
          ["b) Sebességek", `<span class="formula">v₁ = ${p.D} m / ${p.D / p.v1} s = ${p.v1} m/s</span> · <span class="formula">v₂ = ${p.D} m / ${p.D / p.v2} s = ${p.v2} m/s</span>`],
          ["c) Találkozás a grafikonon", "Ahol a két vonal metszi egymást: ott ugyanabban a pillanatban ugyanott vannak."],
          ["c) Számolással", `Egymással szemben haladnak, így másodpercenként ${p.v1} + ${p.v2} = ${p.v1 + p.v2} m-rel kerülnek közelebb. A ${p.D} m-t <span class="formula">${p.D} : ${p.v1 + p.v2} = ${f(t)} s</span> alatt „fogyasztják el”. Hely: <span class="formula">${p.v2} m/s · ${f(t)} s = ${f(x)} m</span> az „A” végtől.`],
        ],
        valasz: `a) 1-es: ${p.D} m-ről az A felé, 2-es: A-ból (0 m) · b) v₁ = ${p.v1} m/s, v₂ = ${p.v2} m/s · c) <b>${f(t)} s</b> múlva, az A végtől <b>${f(x)} m</b>-re`,
        miert: `Ellenőrzés: az 1-es robot ennyi idő alatt ${f(p.v1 * t)} m-t tesz meg, és ${p.D} − ${f(p.v1 * t)} = ${f(x)} m – ugyanoda jut.`,
      }; },
    ell: p => [{ c: "v₁", a: p.v1, e: "m/s" }, { c: "v₂", a: p.v2, e: "m/s" }, { c: "mikor", a: p.D / (p.v1 + p.v2), e: "s" }, { c: "hol", a: p.v2 * p.D / (p.v1 + p.v2), e: "m" }],
  },

  /* ========== 55–56: a hivatalos VI. osztályos tankönyv témái (átlagos gyorsulás, elmozdulás) ========== */
  55: {
    tipus: "Átlagos gyorsulás indulásnál és fékezésnél (a = Δv / Δt)",
    alap: { jarmu: "Egy trolibusz", kmh: 36, t1: 20, t2: 8 },
    uj: () => { const kmh = pick([18, 36, 54, 72, 90, 108]), v = kmh / 3.6; return { jarmu: pick(["Egy trolibusz", "Egy személyautó", "Egy villamos", "Egy motoros", "Egy vonat"]), kmh, t1: pick([5, 10, 15, 20, 25, 30, 40, 50, 60]), t2: pick([4, 5, 6, 8, 10, 12, 15, 20]) }; },
    szoveg: p => `${p.jarmu} nyugalomból indulva ${p.t1} s alatt gyorsul fel ${p.kmh} km/h sebességre, egy darabig egyenletesen halad, majd ${p.t2} s alatt fékez le megállásig. Mekkora az átlagos gyorsulása a) induláskor, b) fékezéskor?`,
    megoldas: p => { const v = p.kmh / 3.6, a1 = v / p.t1, a2 = -v / p.t2;
      return {
        adatok: [`v = ${p.kmh} km/h`, `Δt₁ = ${p.t1} s (indulás)`, `Δt₂ = ${p.t2} s (fékezés)`], keres: ["a₁ = ?", "a₂ = ?"],
        lepesek: [
          ["1. A sebesség m/s-ban", `<span class="formula">v = ${p.kmh} km/h = ${p.kmh} · 1000 m / 3600 s = ${f(v)} m/s</span>`],
          ["2. Induláskor", `A sebesség 0-ról ${f(v)} m/s-ra nő: <span class="formula">a₁ = Δv / Δt₁ = (${f(v)} − 0) m/s / ${p.t1} s ≈ ${f(a1, 3)} m/s²</span>`],
          ["3. Fékezéskor", `A sebesség ${f(v)} m/s-ról 0-ra csökken: <span class="formula">a₂ = (0 − ${f(v)}) m/s / ${p.t2} s ≈ ${f(a2, 3)} m/s²</span>`],
        ],
        valasz: `a) a₁ ≈ <b>${f(a1, 3)} m/s²</b> · b) a₂ ≈ <b>${f(a2, 3)} m/s²</b> (a negatív előjel: lassul)`,
        miert: `Az a₁ = ${f(a1, 2)} m/s² azt jelenti, hogy induláskor a sebesség másodpercenként ${f(a1, 2)} m/s-mal nőtt. Fékezéskor a sebesség csökken, ezért a gyorsulás negatív.`,
      }; },
    ell: p => [{ c: "a) a₁", a: p.kmh / 3.6 / p.t1, e: "m/s²", tol: .005 }, { c: "b) a₂", a: -p.kmh / 3.6 / p.t2, e: "m/s²", tol: .005 }],
  },

  56: {
    tipus: "Elmozdulás és megtett távolság egyenes mentén",
    alap: { ki: "Egy katica", x: [4, 16, 10] },
    uj: () => { let a, b, c; do { a = rnd(0, 10); b = rnd(a + 4, 30); c = rnd(0, b - 2); } while (c === a); return { ki: pick(["Egy katica", "Egy hangya", "Egy kisautó", "Egy csiga"]), x: [a, b, c] }; },
    szoveg: p => `${p.ki} egy vonalzó mentén halad. A ${p.x[0]} cm-es jeltől a ${p.x[1]} cm-es jelig megy, ott megfordul, és visszamegy a ${p.x[2]} cm-es jelig. a) Mekkora az elmozdulása? b) Mekkora utat tett meg?`,
    megoldas: p => { const [a, b, c] = p.x, dx = c - a, d = (b - a) + (b - c);
      return {
        adatok: [`kezdő helyzet: x₁ = ${a} cm`, `a fordulópont: ${b} cm`, `végső helyzet: x₂ = ${c} cm`], keres: ["Δx = ?", "d = ?"],
        lepesek: [
          ["a) Elmozdulás", `A végső és a kezdeti koordináta különbsége: <span class="formula">Δx = x₂ − x₁ = ${c} cm − ${a} cm = ${dx} cm</span>${dx < 0 ? " – a negatív előjel azt jelenti, hogy a kiindulási ponthoz képest a tengely irányával ellentétes oldalra került." : ""}`],
          ["b) Megtett távolság", `Előre: ${b} − ${a} = ${b - a} cm, vissza: ${b} − ${c} = ${b - c} cm. Összesen: <span class="formula">d = ${b - a} cm + ${b - c} cm = ${d} cm</span>`],
        ],
        valasz: `a) Δx = <b>${dx} cm</b> · b) d = <b>${d} cm</b>`,
        miert: "Az elmozdulás csak a kezdő- és a végpontot nézi, a megtett távolság az egész befutott utat. Ha a test visszafordul, a megtett út nagyobb, mint az elmozdulás.",
      }; },
    ell: p => [{ c: "a) Δx", a: p.x[2] - p.x[0], e: "cm" }, { c: "b) d", a: (p.x[1] - p.x[0]) + (p.x[1] - p.x[2]), e: "cm" }],
  },
};

/* ---------- a 33–40. feladat segédei ---------- */
const KORLATOK = [["a lakott területen, ahol 50 km/h", 50], ["az iskola előtt, ahol 30 km/h", 30], ["az országúton, ahol 90 km/h", 90], ["az autópályán, ahol 130 km/h", 130], ["a falu főutcáján, ahol 40 km/h", 40]];
const SEB_EGYS = { "cm/perc": [0.01, 60], "dm/perc": [0.1, 60], "m/perc": [1, 60], "dkm/perc": [10, 60], "hm/h": [100, 3600], "km/perc": [1000, 60], "km/nap": [1000, 86400], "mm/s": [0.001, 1] };
const SZINEK = ["#d9472b", "#2747ff", "#0a8f5a"];
function kovTukor(k) { for (let x = k + 1; ; x++) { const s = String(x); if (s === s.split("").reverse().join("")) return x; } }
function oraPerc(h) { const o = Math.floor(h), p = Math.round((h - o) * 60); return `${o ? o + " óra" : ""}${o && p ? " " : ""}${p ? p + " perc" : ""}`; }

/* ---------- a 3. feladat segédei ---------- */
function ref(J, k) { return k === "sajat" ? J.sajat : k === "parh" ? J.parh : k === "szem" ? J.szem : J.fold[+k.slice(4)]; }
function ok3(J, k) {
  if (k === "sajat") return `A távolság ${J.test} és a jármű között nem változik → <b>nyugalomban van</b>.`;
  if (k === "parh") return "A másik jármű ugyanolyan gyorsan, ugyanarra halad, így a távolság nem változik → <b>nyugalomban van</b>.";
  if (k === "szem") return "A szembejövő jármű és a test egyre közelebb kerül egymáshoz, majd távolodnak → <b>mozog</b>.";
  return "A jármű a földhöz rögzített tárgyhoz képest halad, vele együtt a test is → <b>mozog</b>.";
}
