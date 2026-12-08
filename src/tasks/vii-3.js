/**
 * VII. osztály · III. modul – Mechanikai energia. A testek egyensúlya (31–44. óra) feladatai.
 * Szerkezet: lásd vi-2-mozgas.js. Forrás: a hivatalos VII. osztályos tankönyv III. és IV. egysége
 * (Minisztérium, OM 5420/2024; Litera, magyar kiadás 2025) – saját szöveggel, saját számokkal. g = 10 N/kg.
 * A tankönyv jelölése: mozgási energia E_c, helyzeti energia E_p; itt E_m és E_h.
 */
import { rnd, pick, f, NEV } from "./_helpers.js";

const g = 10;
const ESES = [[0.8, 4], [1.25, 5], [1.8, 6], [3.2, 8], [5, 10], [7.2, 12], [11.25, 15], [20, 20], [0.45, 3]];
const EMELO = [
  ["libikóka", 1, "a forgáspont a két gyerek között van"],
  ["olló", 1, "a forgáspont (a csavar) a kéz és a vágott anyag között van"],
  ["kétkarú mérleg", 1, "a forgáspont a két serpenyő között van"],
  ["feszítővas (a kő alá dugva, a végét lenyomva)", 1, "a forgáspont (az alátámasztás) a kéz és a kő között van"],
  ["talicska", 2, "a teher a kerék (forgáspont) és a kéz között van"],
  ["diótörő", 2, "a dió a csukló (forgáspont) és a kéz között van"],
  ["sörnyitó", 2, "a kupak széle a forgáspont és a kéz között fekszik"],
  ["lapát (földhányáskor)", 3, "a hatóerő (az alsó kéz) a forgáspont (a felső kéz) és a teher között van"],
  ["csipesz", 3, "az ujjak a forgáspont és a megfogott tárgy között nyomják"],
  ["alkar (a könyökízület a forgáspont)", 3, "a bicepsz a könyök és a tenyérben tartott teher között hat"],
];
const EGYENS = [
  ["A golyó egy tál alján nyugszik.", "stabil", "Ha kimozdítjuk, feljebb kerül (nő a helyzeti energiája), és visszagurul."],
  ["A golyó egy felfordított tál tetején nyugszik.", "bizonytalan", "Ha kimozdítjuk, lejjebb kerül (csökken a helyzeti energiája), és nem tér vissza."],
  ["A golyó vízszintes asztalon nyugszik.", "közömbös", "Kimozdítva ugyanolyan magasan marad (a helyzeti energiája állandó), és új helyén is egyensúlyban van."],
  ["Egy vonalzó a felső végén levő lyuknál fogva lóg a szegen.", "stabil", "A súlypont a felfüggesztési pont alatt van; kimozdítva felemelkedik, és visszalendül."],
  ["Egy vonalzót az alsó végén levő lyuknál fogva a szegre állítunk függőlegesen.", "bizonytalan", "A súlypont a felfüggesztési pont fölött van; a legkisebb lökésre lefordul."],
  ["Egy vonalzó a közepén (a súlypontján) átszúrt szegen forog.", "közömbös", "A súlypont a forgástengelyen van; bármilyen helyzetben megáll, a helyzeti energiája nem változik."],
  ["A kúp a csúcsán áll.", "bizonytalan", "A legkisebb kibillentésre a súlypont lejjebb kerül, és a kúp eldől."],
  ["A henger az oldalán fekszik egy vízszintes asztalon.", "közömbös", "Gurítás közben a súlypont ugyanolyan magasan marad."],
];

export default {
  1: {
    tipus: "A mozgási energia: E_m = m · v² / 2",
    alap: { m: 60, v: 5, k: 2 },
    uj: () => ({ m: pick([0.5, 2, 4, 40, 50, 60, 80, 1000]), v: pick([2, 3, 4, 5, 6, 8, 10, 20]), k: pick([2, 3]) }),
    szoveg: p => `${p.m >= 1000 ? "Egy autó" : p.m >= 40 ? `${NEV()} a kerékpárjával együtt` : "Egy labda"} (m = ${f(p.m)} kg) ${p.v} m/s sebességgel halad. a) Mekkora a mozgási energiája? b) Hányszorosára nő a mozgási energiája, ha a sebessége ${p.k}-szeresére nő?`,
    megoldas: p => { const E = p.m * p.v * p.v / 2;
      return {
        lepesek: [
          ["a) A képlet", `<span class="formula">E_m = m · v² / 2 = ${f(p.m)} · ${p.v}² / 2 = ${f(p.m)} · ${p.v * p.v} / 2 = ${f(E)} J</span>`],
          ["b) Kétszer, háromszor gyorsabban", `A sebesség a képletben <b>négyzeten</b> szerepel: ha v ${p.k}-szeresére nő, v² ${p.k}² = ${p.k * p.k}-szeresére. Az új energia: ${f(E * p.k * p.k)} J.`],
        ],
        valasz: `a) E_m = <b>${f(E)} J</b> · b) <b>${p.k * p.k}-szeresére</b>`,
        miert: "A mozgási energia egyenesen arányos a tömeggel és a sebesség négyzetével. Ezért olyan veszélyes a gyorshajtás: kétszer nagyobb sebességnél négyszer nagyobb az ütközés energiája.",
      }; },
    ell: p => [{ c: "a) E_m", a: p.m * p.v * p.v / 2, e: "J" }, { c: "b) hányszoros", a: p.k * p.k, e: "" }],
  },

  2: {
    tipus: "A gravitációs helyzeti energia – két viszonyítási szinthez",
    alap: { m: 2, hA: 2.2, hB: 0.8 },
    uj: () => ({ m: pick([0.4, 0.5, 1, 2, 3, 5]), hA: pick([1.6, 1.8, 2, 2.2, 2.5]), hB: pick([0.5, 0.6, 0.75, 0.8, 1]) }),
    szoveg: p => `Egy ${f(p.m)} kg-os virágcserép a szekrény tetején van, ${f(p.hA)} m magasan a padló fölött. Az asztal lapja ${f(p.hB)} m magasan van. Mekkora a cserép helyzeti energiája a) a padlóhoz, b) az asztallaphoz viszonyítva? c) Mekkora munkát végez a súlya, ha a cserép a padlóra esik? (g = 10 N/kg)`,
    megoldas: p => { const EA = p.m * g * p.hA, EB = p.m * g * (p.hA - p.hB);
      return {
        lepesek: [
          ["a) A padlóhoz", `<span class="formula">E_h = m · g · h = ${f(p.m)} · 10 · ${f(p.hA)} = ${f(EA)} J</span>`],
          ["b) Az asztalhoz", `A magasság most csak ${f(p.hA)} − ${f(p.hB)} = ${f(p.hA - p.hB)} m: <span class="formula">E_h = ${f(p.m)} · 10 · ${f(p.hA - p.hB)} = ${f(EB)} J</span>`],
          ["c) A súly munkája", `Esés közben a súly munkája egyenlő a helyzeti energia csökkenésével: <span class="formula">L_G = m · g · h = ${f(EA)} J</span>`],
        ],
        valasz: `a) <b>${f(EA)} J</b> · b) <b>${f(EB)} J</b> · c) <b>${f(EA)} J</b>`,
        miert: "A helyzeti energia értéke attól függ, melyik szintet választjuk nullának (megegyezés szerint a legalacsonyabbat, pl. a talajt). A súly munkája csak a két helyzet közti szintkülönbségtől függ.",
      }; },
    ell: p => [{ c: "a)", a: p.m * g * p.hA, e: "J" }, { c: "b)", a: p.m * g * (p.hA - p.hB), e: "J" }, { c: "c)", a: p.m * g * p.hA, e: "J" }],
  },

  3: {
    tipus: "A mechanikai energia: E = E_m + E_h",
    alap: { m: 50, h: 4, v: 6 },
    uj: () => ({ m: pick([0.2, 0.5, 2, 30, 40, 50]), h: pick([2, 3, 4, 5, 10, 15]), v: pick([2, 4, 6, 8, 10]) }),
    szoveg: p => `${p.m >= 30 ? `${NEV()} (m = ${p.m} kg) a hullámvasút kocsijában` : `Egy ${f(p.m)} kg-os madár`} ${p.h} m magasan, ${p.v} m/s sebességgel halad. Mekkora a mozgási, a helyzeti (a talajhoz képest) és a teljes mechanikai energiája? (g = 10 N/kg)`,
    megoldas: p => { const Em = p.m * p.v * p.v / 2, Eh = p.m * g * p.h;
      return {
        lepesek: [
          ["1. Mozgási energia", `<span class="formula">E_m = m · v² / 2 = ${f(p.m)} · ${p.v * p.v} / 2 = ${f(Em)} J</span>`],
          ["2. Helyzeti energia", `<span class="formula">E_h = m · g · h = ${f(p.m)} · 10 · ${p.h} = ${f(Eh)} J</span>`],
          ["3. Összeg", `<span class="formula">E = E_m + E_h = ${f(Em)} + ${f(Eh)} = ${f(Em + Eh)} J</span>`],
        ],
        valasz: `E_m = ${f(Em)} J · E_h = ${f(Eh)} J · E = <b>${f(Em + Eh)} J</b>`,
        miert: "A mechanikai energia a mozgási és a helyzeti energia összege; mindhárom skaláris mennyiség, mértékegységük a joule.",
      }; },
    ell: p => [{ c: "E_m", a: p.m * p.v * p.v / 2, e: "J" }, { c: "E_h", a: p.m * g * p.h, e: "J" }, { c: "E", a: p.m * p.v * p.v / 2 + p.m * g * p.h, e: "J" }],
  },

  4: {
    tipus: "A mechanikai energia megmaradása: szabadesés",
    alap: { m: 0.5, i: 4 },
    uj: () => ({ m: pick([0.1, 0.2, 0.5, 1, 2]), i: rnd(0, ESES.length - 1) }),
    szoveg: p => { const [h] = ESES[p.i]; return `Egy ${f(p.m)} kg-os fenyőtoboz ${f(h)} m magasról leesik az ágról. A légellenállás elhanyagolható. a) Mekkora a mechanikai energiája indulás előtt? b) Mekkora a mozgási és a helyzeti energiája félúton? c) Mekkora sebességgel ér földet? (g = 10 N/kg)`; },
    megoldas: p => { const [h, v] = ESES[p.i], E = p.m * g * h;
      return {
        lepesek: [
          ["a) Kezdetben", `A toboz nyugalomban van (E_m = 0), ezért <span class="formula">E = E_h = m · g · h = ${f(p.m)} · 10 · ${f(h)} = ${f(E)} J</span>`],
          ["b) Félúton", `A helyzeti energia a magassággal arányos, tehát a felére csökkent: E_h = ${f(E / 2)} J. Mivel E állandó: E_m = ${f(E)} − ${f(E / 2)} = ${f(E / 2)} J.`],
          ["c) Földet éréskor", `Ekkor E_h = 0, minden helyzeti energia mozgásivá alakult: <span class="formula">m · v² / 2 = m · g · h → v² = 2 · g · h = ${f(2 * g * h)} → v = ${v} m/s</span>`],
        ],
        valasz: `a) <b>${f(E)} J</b> · b) E_m = E_h = <b>${f(E / 2)} J</b> · c) v = <b>${v} m/s</b>`,
        miert: "Szigetelt rendszerben, súrlódás és húzóerő nélkül a mechanikai energia megmarad: E = E_m + E_h = állandó. A tömeg kiesik a számításból – a nehéz és a könnyű test ugyanakkora sebességgel érne földet.",
      }; },
    ell: p => { const [h, v] = ESES[p.i]; return [{ c: "a) E", a: p.m * g * h, e: "J" }, { c: "b) E_m", a: p.m * g * h / 2, e: "J" }, { c: "c) v", a: v, e: "m/s" }]; },
  },

  5: {
    tipus: "Az energia változása súrlódással: mennyit csúszik a szappan?",
    alap: { h: 0.3, mu: 0.25 },
    uj: () => ({ h: pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4]), mu: pick([0.1, 0.2, 0.25, 0.4, 0.5]) }),
    szoveg: p => `Egy szappan egy nagyon sima (súrlódásmentes) lejtő ${f(p.h * 100, 0)} cm magas tetejéről nyugalomból indul, majd a lejtő alján vízszintes asztalon csúszik tovább, ahol a csúszási súrlódási együttható ${f(p.mu)}. Mekkora utat tesz meg az asztalon a megállásig?`,
    megoldas: p => { const d = p.h / p.mu;
      return {
        lepesek: [
          ["1. A lejtőn", "A lejtő sima, ezért a lejtő alján a szappan mozgási energiája egyenlő a kezdeti helyzeti energiájával: E_m = m · g · h."],
          ["2. Az asztalon", "A súrlódási erő (F_f = μ · m · g) ellenálló munkát végez, amíg az egész mozgási energiát „elfogyasztja”: μ · m · g · d = m · g · h."],
          ["3. Az út", `A tömeg és g kiesik: <span class="formula">d = h / μ = ${f(p.h)} m : ${f(p.mu)} = ${f(d)} m</span>`],
        ],
        valasz: `d = <b>${f(d)} m</b> (${f(d * 100, 0)} cm)`,
        miert: "Fordítva: ha megmérjük h-t és d-t, a h / d hányadosból kísérletileg meghatározhatjuk a súrlódási együtthatót (a tankönyv szappanos kísérlete).",
      }; },
    ell: p => [{ c: "d", a: p.h / p.mu, e: "m" }],
  },

  6: {
    tipus: "Haladási egyensúly: a csúszás határán",
    alap: { M: 400, m0: 100 },
    uj: () => ({ M: pick([200, 300, 400, 500, 600]), m0: pick([40, 50, 60, 80, 100, 120]) }),
    szoveg: p => `Egy ${p.M} g-os fahasáb vízszintes asztalon fekszik. Az asztal szélén levő állócsigán átvetett cérna végén egy kampó lóg; a kampóra korongokat rakunk. Amikor a kampó a korongokkal együtt ${p.m0} g, a hasáb – egy kis meglökés után – egyenletesen csúszik. Mekkora a csúszási súrlódási együttható? Mekkora a cérnában a feszítőerő? (g = 10 N/kg)`,
    megoldas: p => { const G = p.M / 1000 * g, G0 = p.m0 / 1000 * g, mu = G0 / G;
      return {
        lepesek: [
          ["1. A lógó test egyensúlya", `Egyenletes mozgás: a lógó test haladási egyensúlyban van, T = G₀ = ${f(p.m0 / 1000, 3)} kg · 10 N/kg = ${f(G0)} N.`],
          ["2. A hasáb egyensúlya", `Vízszintesen: T = F_f; függőlegesen: N = G = ${f(G)} N.`],
          ["3. Az együttható", `<span class="formula">μ = F_f / N = ${f(G0)} : ${f(G)} = ${f(mu, 3)}</span>`],
        ],
        valasz: `μ = <b>${f(mu, 3)}</b> · T = <b>${f(G0)} N</b>`,
        miert: "Egy test haladási egyensúlyban van, ha a rá ható erők eredője nulla – ilyenkor nyugalomban van vagy egyenes vonalú egyenletes mozgást végez. Az erőket irányonként (vízszintesen, függőlegesen) vizsgáljuk.",
      }; },
    ell: p => [{ c: "μ", a: p.m0 / p.M, e: "", tol: .005 }, { c: "T", a: p.m0 / 1000 * g, e: "N" }],
  },

  7: {
    tipus: "Az erő forgatónyomatéka: M = F · b",
    alap: { M: 60, b1: 0.2, b2: 0.3 },
    uj: () => ({ M: pick([20, 30, 40, 60, 80, 120]), b1: pick([0.1, 0.15, 0.2, 0.25]), b2: pick([0.3, 0.4, 0.5, 0.6]) }),
    szoveg: p => `Egy kerékcsavar meglazításához ${p.M} N·m forgatónyomaték kell. Mekkora erővel kell a csavarkulcs végét (a szárára merőlegesen) nyomni, ha a kulcs a) ${f(p.b1 * 100, 0)} cm, b) ${f(p.b2 * 100, 0)} cm hosszú?`,
    megoldas: p => ({
      lepesek: [
        ["1. A nyomaték", "M = F · b, ahol b az erőkar: a forgástengely és az erő hatásvonala közötti távolság. Merőleges nyomásnál b a kulcs hossza."],
        ["a) Rövid kulcs", `<span class="formula">F = M / b = ${p.M} : ${f(p.b1)} = ${f(p.M / p.b1)} N</span>`],
        ["b) Hosszú kulcs", `<span class="formula">F = ${p.M} : ${f(p.b2)} = ${f(p.M / p.b2)} N</span>`],
      ],
      valasz: `a) <b>${f(p.M / p.b1)} N</b> · b) <b>${f(p.M / p.b2)} N</b>`,
      miert: "Ugyanakkora forgató hatáshoz hosszabb erőkarral kisebb erő is elég – ezért szerelik a kilincset a zsanértól távol, és ezért használnak a szerelők hosszú szárú kulcsot. A nyomaték egysége N·m (nem joule!).",
    }),
    ell: p => [{ c: "a) F", a: p.M / p.b1, e: "N" }, { c: "b) F", a: p.M / p.b2, e: "N" }],
  },

  8: {
    tipus: "Forgási egyensúly: hova üljön a libikókán?",
    alap: { m1: 30, m2: 40, b1: 2 },
    uj: () => { const m1 = pick([20, 24, 25, 30, 32, 35]), m2 = m1 + pick([5, 8, 10, 15, 20]); return { m1, m2, b1: pick([1.2, 1.5, 1.6, 2, 2.4]) }; },
    szoveg: p => `${NEV()} (${p.m1} kg) a libikóka egyik végén, a forgásponttól ${f(p.b1)} m-re ül. Milyen messze kell a forgásponttól ülnie a másik oldalon a ${p.m2} kg-os barátjának, hogy a libikóka vízszintesen egyensúlyban legyen?`,
    megoldas: p => { const b2 = p.m1 * p.b1 / p.m2;
      return {
        lepesek: [
          ["1. A nyomatékok", `A két súly ellentétes irányba forgat. Forgási egyensúlyban a két nyomaték egyenlő: <span class="formula">G₁ · b₁ = G₂ · b₂</span>`],
          ["2. Számolás", `<span class="formula">${p.m1 * g} N · ${f(p.b1)} m = ${p.m2 * g} N · b₂ → b₂ = ${f(p.m1 * g * p.b1)} : ${p.m2 * g} = ${f(b2, 3)} m</span>`],
        ],
        valasz: `b₂ ≈ <b>${f(b2, 2)} m</b> (közelebb a forgásponthoz)`,
        miert: "Forgási egyensúlyban az egyik irányba forgató nyomatékok összege egyenlő az ellentétes irányba forgatókéval – az eredő nyomaték nulla. A nehezebb gyereknek közelebb kell ülnie.",
      }; },
    ell: p => [{ c: "b₂", a: p.m1 * p.b1 / p.m2, e: "m", tol: .01 }],
  },

  9: {
    tipus: "Testrendszer egyensúlya: deszka két bakon",
    alap: { L: 4, G: 200, x: 1 },
    uj: () => { const L = pick([2, 3, 4, 5, 6]); return { L, G: pick([100, 150, 200, 240, 300]), x: L * pick([0.2, 0.25, 0.4, 0.5, 0.75]) }; },
    szoveg: p => { const x = p.x || p.L / 4; return `Egy ${p.L} m hosszú, elhanyagolható súlyú deszka a két végén egy-egy bakon fekszik. A deszkára, a bal oldali baktól ${f(x)} m-re egy ${p.G} N súlyú vödör kerül. Mekkora erővel tartja a deszkát a bal és a jobb oldali bak?`; },
    megoldas: p => { const x = p.x || p.L / 4, FJ = p.G * x / p.L, FB = p.G - FJ;
      return {
        lepesek: [
          ["1. Haladási egyensúly", `Függőlegesen az eredő nulla: <span class="formula">F_B + F_J = G = ${p.G} N</span>`],
          ["2. Forgási egyensúly a bal bakhoz képest", `A bal bak erejének itt nincs karja. <span class="formula">F_J · ${p.L} = G · ${f(x)} → F_J = ${p.G} · ${f(x)} / ${p.L} = ${f(FJ)} N</span>`],
          ["3. A másik bak", `<span class="formula">F_B = ${p.G} − ${f(FJ)} = ${f(FB)} N</span>`],
        ],
        valasz: `bal bak: <b>${f(FB)} N</b> · jobb bak: <b>${f(FJ)} N</b>`,
        miert: "Egy merev test akkor van egyensúlyban, ha az erők eredője nulla ÉS az eredő nyomaték is nulla – bármelyik pontot választjuk forgáspontnak. Ügyes választás: annak az erőnek a támadáspontja, amelyet még nem ismerünk. A vödörhöz közelebbi bak nagyobb terhet visel.",
      }; },
    ell: p => { const x = p.x || p.L / 4, FJ = p.G * x / p.L; return [{ c: "bal", a: p.G - FJ, e: "N" }, { c: "jobb", a: FJ, e: "N" }]; },
  },

  10: {
    tipus: "Az emelő fajtái és törvénye",
    alap: { i: 4, R: 600, bR: 0.2, bA: 1.2 },
    uj: () => ({ i: rnd(0, EMELO.length - 1), R: rnd(4, 40) * 25, bR: pick([0.05, 0.1, 0.2, 0.25]), bA: pick([0.5, 0.6, 0.8, 1, 1.2]) }),
    szoveg: p => { const [nev, faj] = EMELO[p.i], [bA, bR] = faj === 3 ? [p.bR, p.bA] : [p.bA, p.bR];
      return `a) Hányadfajú emelő a(z) ${nev}? b) Egy ilyen típusú emelőnél a teher (ellenálló erő) ${p.R} N, a karja ${f(bR)} m; a hatóerő karja ${f(bA)} m. Mekkora hatóerő tartja egyensúlyban? Könnyít-e az emelő?`; },
    megoldas: p => { const [nev, faj, ok] = EMELO[p.i], [bA, bR] = faj === 3 ? [p.bR, p.bA] : [p.bA, p.bR], FA = p.R * bR / bA;
      return {
        lepesek: [
          ["a) A fajta", `A(z) ${nev} <b>${faj === 1 ? "I" : faj === 2 ? "II" : "III"}. fajú</b> emelő: ${ok}.`],
          ["b) Az emelő törvénye", `<span class="formula">F_A · b_A = F_R · b_R → F_A = ${p.R} · ${f(bR)} / ${f(bA)} = ${f(FA)} N</span>`],
          ["Könnyít?", FA < p.R ? `Igen: a hatóerő ${f(p.R / FA)}-szor kisebb a tehernél, mert a karja ennyiszer hosszabb.` : `Nem: a hatóerő nagyobb a tehernél (${f(FA / p.R)}-szoros). A III. fajú emelő akkor hasznos, ha a hatóerő támadáspontja nehezen hozzáférhető helyre kerülne, vagy gyors, nagy elmozdulás kell.`],
        ],
        valasz: `a) ${faj === 1 ? "I" : faj === 2 ? "II" : "III"}. fajú · b) F_A = <b>${f(FA)} N</b>`,
        miert: "I. fajú: a forgáspont középen; II. fajú: a teher középen; III. fajú: a hatóerő középen. Az emelő az erőkarok arányával sokszorozza az erőnket – de a munkán nem spórolunk: ahányszor kisebb az erő, annyiszor hosszabb úton kell hatnia.",
      }; },
    ell: p => { const faj = EMELO[p.i][1], [bA, bR] = faj === 3 ? [p.bR, p.bA] : [p.bA, p.bR]; return [{ c: "fajta", a: faj, e: "" }, { c: "F_A", a: p.R * bR / bA, e: "N" }]; },
  },

  11: {
    tipus: "Csigák: állócsiga, mozgócsiga, csigasor",
    alap: { G: 800, n: 1, h: 3 },
    uj: () => ({ G: rnd(4, 48) * 25, n: pick([0, 1, 2]), h: pick([2, 3, 4, 5, 6]) }),
    szoveg: p => `Egy kőműves ${p.G} N súlyú vödör maltert emel fel egyenletesen ${p.h} m magasra ${p.n === 0 ? "egy állócsigával" : p.n === 1 ? "egy állócsigából és egy mozgócsigából álló összetett csigával" : "két mozgócsigát tartalmazó csigasorral"} (a csigák súlya és a súrlódás elhanyagolható). Mekkora erővel kell húznia a kötelet? Mennyi kötelet kell áthúznia? Mennyi munkát végez?`,
    megoldas: p => { const k = 2 ** p.n, F = p.G / k, d = p.h * k;
      return {
        lepesek: [
          ["1. Az erő", p.n === 0 ? `Az állócsiga csak az erő irányát változtatja meg: <span class="formula">F = G = ${p.G} N</span> – de kényelmesebb lefelé húzni.` : `Minden mozgócsiga felezi az erőt (a terhet két kötélág tartja): <span class="formula">F = G / ${k} = ${p.G} : ${k} = ${f(F)} N</span>`],
          ["2. A kötél hossza", p.n === 0 ? `A kötél vége ugyanannyit mozdul, mint a teher: ${p.h} m.` : `Ahányszor kisebb az erő, annyiszor hosszabb kötelet kell áthúzni: ${k} · ${p.h} = ${d} m.`],
          ["3. A munka", `<span class="formula">L = F · d = ${f(F)} · ${d} = ${f(F * d)} J</span> = G · h = ${p.G} · ${p.h} – ugyanannyi, mint csiga nélkül.`],
        ],
        valasz: `F = <b>${f(F)} N</b> · kötél: <b>${d} m</b> · L = <b>${f(F * d)} J</b>`,
        miert: "A csiga erőben segíthet, munkában nem: amit erőben nyerünk, azt úton elveszítjük. A valódi csigánál a súrlódás miatt még több munka kell – a hatásfok kisebb 1-nél.",
      }; },
    ell: p => { const k = 2 ** p.n; return [{ c: "F", a: p.G / k, e: "N" }, { c: "kötél", a: p.h * k, e: "m" }, { c: "L", a: p.G * p.h, e: "J" }]; },
  },

  12: {
    tipus: "Egy összetett test súlypontja",
    alap: { m1: 3, m2: 1, L: 80 },
    uj: () => ({ m1: pick([1, 2, 3, 4, 5]), m2: pick([1, 2, 3]), L: pick([40, 60, 80, 90, 100, 120]) }),
    szoveg: p => `Egy ${p.L} cm hosszú, elhanyagolható tömegű pálca két végére egy ${p.m1} kg-os és egy ${p.m2} kg-os testet erősítünk. Hol kell alátámasztani a pálcát, hogy vízszintesen egyensúlyban maradjon (hol van a rendszer súlypontja)?`,
    megoldas: p => { const x1 = p.L * p.m2 / (p.m1 + p.m2);
      return {
        lepesek: [
          ["1. A feltétel", "A súlypont a két test súlypontját összekötő egyenesen van, ott, ahol alátámasztva a két súly nyomatéka egyenlő: G₁ · x₁ = G₂ · x₂, és x₁ + x₂ = " + p.L + " cm."],
          ["2. Arányok", `x₁ : x₂ = G₂ : G₁ = ${p.m2} : ${p.m1}, vagyis a súlypont a <b>nehezebb</b> testhez van közelebb.`],
          ["3. Számolás", `<span class="formula">x₁ = ${p.L} · ${p.m2} / (${p.m1} + ${p.m2}) = ${f(x1, 1)} cm</span> a ${p.m1} kg-os testtől (és ${f(p.L - x1, 1)} cm a másiktól).`],
        ],
        valasz: `a ${p.m1} kg-os testtől <b>${f(x1, 1)} cm</b>-re`,
        miert: "Ha a testet a súlypontja alatt támasztjuk alá, a súly nyomatéka nulla, és a test egyensúlyban marad. Egyenlő tömegeknél a súlypont pontosan középen van.",
      }; },
    ell: p => [{ c: "x₁", a: p.L * p.m2 / (p.m1 + p.m2), e: "cm", tol: .1 }],
  },

  13: {
    tipus: "Az egyensúly fajtái",
    alap: { i: 0 },
    uj: () => ({ i: rnd(0, EGYENS.length - 1) }),
    szoveg: p => `${EGYENS[p.i][0]} Milyen egyensúlyban van (stabil, bizonytalan vagy közömbös)? Indokold a helyzeti energia változásával!`,
    megoldas: p => ({
      lepesek: [["Elemzés", EGYENS[p.i][2]]],
      valasz: `<b>${EGYENS[p.i][1]}</b> egyensúly`,
      miert: "Stabil: kimozdítva nő a helyzeti energia, és a test visszatér. Bizonytalan: csökken, a test eltávolodik. Közömbös: nem változik, a test az új helyén is egyensúlyban van. A test mindig a legkisebb helyzeti energiájú állapotra törekszik.",
    }),
  },
};
