/**
 * VII. osztály · IV. modul – Az egyensúly fajtái. A folyadékok statikája (45–58. óra) feladatai.
 * Szerkezet: lásd vi-2-mozgas.js. Forrás: a hivatalos VII. osztályos tankönyv IV. egységének vége és V. egysége
 * (Minisztérium, OM 5420/2024; Litera, magyar kiadás 2025) – saját szöveggel, saját számokkal. g = 10 N/kg.
 */
import { rnd, pick, f, NEV } from "./_helpers.js";

const g = 10, P0 = 100000;
const FOLY = [["víz", 1000, "vizet", "vízbe"], ["tengervíz", 1030, "tengervizet", "tengervízbe"], ["olaj", 900, "olajat", "olajba"], ["alkohol", 800, "alkoholt", "alkoholba"], ["glicerin", 1260, "glicerint", "glicerinbe"]];
const ANYAG = [["parafa", 240], ["fenyőfa", 500], ["tölgyfa", 700], ["jég", 900], ["paraffin", 900], ["alumínium", 2700], ["vas", 7800], ["réz", 8900], ["ólom", 11300], ["üveg", 2500]];

export default {
  1: {
    tipus: "A nyomás: melyik oldalán fekszik a tégla?",
    alap: { a: 25, b: 12, c: 6, m: 3 },
    uj: () => ({ a: pick([20, 24, 25, 30]), b: pick([10, 12, 15]), c: pick([5, 6, 8]), m: pick([1.5, 2, 2.4, 3, 3.6, 4]) }),
    szoveg: p => `Egy ${p.a} cm × ${p.b} cm × ${p.c} cm méretű, ${f(p.m)} kg tömegű tégla a havon fekszik. Mekkora a nyomás, ha a legnagyobb, illetve ha a legkisebb oldalán fekszik? Melyik esetben süpped mélyebbre? (g = 10 N/kg)`,
    megoldas: p => { const G = p.m * g, Smax = p.a * p.b / 1e4, Smin = p.b * p.c / 1e4;
      return {
        lepesek: [
          ["1. A nyomóerő", `A tégla a súlyával nyomja a havat: <span class="formula">F = G = m · g = ${f(p.m)} · 10 = ${f(G)} N</span> – mindkét esetben ugyanannyi.`],
          ["2. A felületek", `S<sub>max</sub> = ${p.a} · ${p.b} = ${p.a * p.b} cm² = ${f(Smax, 4)} m² · S<sub>min</sub> = ${p.b} · ${p.c} = ${p.b * p.c} cm² = ${f(Smin, 4)} m²`],
          ["3. A nyomások", `<span class="formula">p₁ = F / S<sub>max</sub> = ${f(G)} : ${f(Smax, 4)} = ${f(G / Smax, 0)} Pa</span> · <span class="formula">p₂ = ${f(G)} : ${f(Smin, 4)} = ${f(G / Smin, 0)} Pa</span>`],
        ],
        valasz: `nagy oldalon: <b>${f(G / Smax, 0)} Pa</b> · kis oldalon: <b>${f(G / Smin, 0)} Pa</b> – a kis oldalán süpped mélyebbre`,
        miert: "Ugyanakkora nyomóerő kisebb felületen nagyobb nyomást hoz létre. Ezért van széles talpa a sílécnek és a lánctalpnak, és ezért éles a kés és hegyes a szeg.",
      }; },
    ell: p => [{ c: "p₁", a: p.m * g / (p.a * p.b / 1e4), e: "Pa", tol: 1 }, { c: "p₂", a: p.m * g / (p.b * p.c / 1e4), e: "Pa", tol: 1 }],
  },

  2: {
    tipus: "Nagy nyomás kis felületen: a fakír és a tűsarok",
    alap: { m: 70, n: 1000, s: 2 },
    uj: () => ({ m: pick([50, 60, 70, 75, 80]), n: pick([500, 800, 1000, 1500, 2000]), s: pick([1, 2, 3, 4]) }),
    szoveg: p => `Egy ${p.m} kg-os fakír egy szögekkel teli deszkán fekszik; a teste ${p.n} szögre támaszkodik, egy szög hegyének területe ${p.s} mm². a) Mekkora nyomás nehezedik a szögek hegyére? b) Hányszorosára változik a nyomás, ha kétszer annyi szögre támaszkodik? (g = 10 N/kg)`,
    megoldas: p => { const G = p.m * g, S = p.n * p.s * 1e-6, pr = G / S;
      return {
        lepesek: [
          ["1. Erő és felület", `F = G = ${p.m} · 10 = ${G} N; S = ${p.n} · ${p.s} mm² = ${p.n * p.s} mm² = ${f(S, 6)} m² (1 mm² = 0,000001 m²).`],
          ["a) A nyomás", `<span class="formula">p = F / S = ${G} : ${f(S, 6)} = ${f(pr, 0)} Pa</span> ≈ ${f(pr / 1000, 0)} kPa`],
          ["b) Kétszer több szög", "A felület kétszeresére nő, az erő ugyanaz: a nyomás a <b>felére</b> csökken."],
        ],
        valasz: `a) p ≈ <b>${f(pr / 1000, 0)} kPa</b> · b) a felére csökken`,
        miert: "Minél több szögre oszlik el a súly, annál kisebb a nyomás – ezért „örül a fakír minden újabb szögnek”. A nyomás fordítottan arányos a felülettel.",
      }; },
    ell: p => [{ c: "a) p", a: p.m * g / (p.n * p.s * 1e-6) / 1000, e: "kPa", tol: 1 }],
  },

  3: {
    tipus: "A hidrosztatikai nyomás: p = ρ · g · h",
    alap: { i: 0, h1: 2, h2: 5 },
    uj: () => { const h1 = pick([0.5, 1, 2, 3]); return { i: rnd(0, FOLY.length - 1), h1, h2: h1 + pick([1, 2, 3, 5]) }; },
    szoveg: p => `Egy tartályban ${FOLY[p.i][0]} van (ρ = ${FOLY[p.i][1]} kg/m³). Mekkora a hidrosztatikai nyomás a) ${f(p.h1)} m, b) ${f(p.h2)} m mélységben? c) Mekkora a két pont közötti nyomáskülönbség? (g = 10 N/kg)`,
    megoldas: p => { const r = FOLY[p.i][1], p1 = r * g * p.h1, p2 = r * g * p.h2;
      return {
        lepesek: [
          ["a)", `<span class="formula">p₁ = ρ · g · h₁ = ${r} · 10 · ${f(p.h1)} = ${f(p1)} Pa</span>`],
          ["b)", `<span class="formula">p₂ = ${r} · 10 · ${f(p.h2)} = ${f(p2)} Pa</span>`],
          ["c) A hidrosztatika alapelve", `<span class="formula">p₂ − p₁ = ρ · g · (h₂ − h₁) = ${r} · 10 · ${f(p.h2 - p.h1)} = ${f(p2 - p1)} Pa</span>`],
        ],
        valasz: `a) <b>${f(p1)} Pa</b> · b) <b>${f(p2)} Pa</b> · c) <b>${f(p2 - p1)} Pa</b>`,
        miert: "A hidrosztatikai nyomás a mélységgel egyenesen arányosan nő, és függ a folyadék sűrűségétől – de nem függ az edény alakjától és a folyadék mennyiségétől. Egy pontban minden irányban ugyanakkora.",
      }; },
    ell: p => { const r = FOLY[p.i][1]; return [{ c: "a)", a: r * g * p.h1, e: "Pa" }, { c: "b)", a: r * g * p.h2, e: "Pa" }, { c: "c)", a: r * g * (p.h2 - p.h1), e: "Pa" }]; },
  },

  4: {
    tipus: "Búvár a tengerben: a teljes nyomás",
    alap: { h: 10, p2: 300000 },
    uj: () => ({ h: pick([5, 8, 10, 15, 20, 25]), p2: pick([200000, 250000, 300000, 350000, 400000]) }),
    szoveg: p => `Egy búvár a tengerben (ρ = 1000 kg/m³ – most számoljunk így) ${p.h} m mélyen úszik; a légköri nyomás p₀ = 100 000 Pa. a) Mekkora a víz hidrosztatikai nyomása, és mekkora teljes nyomás hat a búvárra? b) Milyen mélyre kell merülnie, hogy a teljes nyomás ${f(p.p2)} Pa legyen? (g = 10 N/kg)`,
    megoldas: p => { const ph = 1000 * g * p.h, h2 = (p.p2 - P0) / (1000 * g);
      return {
        lepesek: [
          ["a) Hidrosztatikai nyomás", `<span class="formula">p<sub>h</sub> = ρ · g · h = 1000 · 10 · ${p.h} = ${f(ph)} Pa</span>`],
          ["a) A teljes nyomás", `A víz felszínére a légkör is nyom (Pascal törvénye szerint ez is továbbterjed): <span class="formula">p = p₀ + ρ · g · h = ${f(P0)} + ${f(ph)} = ${f(P0 + ph)} Pa</span>`],
          ["b) A mélység", `<span class="formula">h = (p − p₀) / (ρ · g) = (${f(p.p2)} − ${f(P0)}) : 10 000 = ${f(h2)} m</span>`],
        ],
        valasz: `a) p<sub>h</sub> = ${f(ph)} Pa, p = <b>${f(P0 + ph)} Pa</b> · b) h = <b>${f(h2)} m</b>`,
        miert: "Vízben minden 10 m mélység kb. egy légköri nyomásnyi (100 000 Pa) többletet jelent. Ezért kell a búvároknak különleges felszerelés, és ezért kell lassan, megállásokkal felszínre jönniük (nyomáskiegyenlítés).",
      }; },
    ell: p => [{ c: "a) p", a: P0 + 1000 * g * p.h, e: "Pa" }, { c: "b) h", a: (p.p2 - P0) / (1000 * g), e: "m" }],
  },

  5: {
    tipus: "★ Közlekedőedény két folyadékkal",
    alap: { i: 2, h: 20 },
    uj: () => ({ i: pick([2, 3, 4]), h: pick([8, 10, 12, 15, 20, 24]) }),
    szoveg: p => `Egy U alakú csőben víz van. Az egyik ágba ${FOLY[p.i][2]} öntünk (ρ = ${FOLY[p.i][1]} kg/m³), amely nem keveredik a vízzel; a ${FOLY[p.i][0]}oszlop magassága ${p.h} cm. Milyen magas vízoszlop tart vele egyensúlyt a másik ágban (a két folyadék határától mérve)?`,
    megoldas: p => { const r = FOLY[p.i][1], hv = r * p.h / 1000;
      return {
        lepesek: [
          ["1. Az elv", "A két folyadék határának szintjén (és a másik ágban ugyanezen a szinten) a nyomás egyenlő – különben a folyadék elmozdulna."],
          ["2. Egyenlet", `<span class="formula">ρ₁ · g · h₁ = ρ<sub>víz</sub> · g · h<sub>víz</sub> → h<sub>víz</sub> = ${r} · ${p.h} / 1000 = ${f(hv, 1)} cm</span>`],
        ],
        valasz: `h<sub>víz</sub> = <b>${f(hv, 1)} cm</b>`,
        miert: r < 1000 ? "A kisebb sűrűségű folyadék oszlopa magasabb: a közlekedőedényben a szintek csak egyforma (homogén) folyadéknál egyeznek meg." : "A nagyobb sűrűségű folyadék oszlopa alacsonyabb: a közlekedőedényben a szintek csak egyforma (homogén) folyadéknál egyeznek meg.",
      }; },
    ell: p => [{ c: "h_víz", a: FOLY[p.i][1] * p.h / 1000, e: "cm", tol: .1 }],
  },

  6: {
    tipus: "A légköri nyomás ereje",
    alap: { a: 9, b: 7, S: 120 },
    uj: () => ({ a: pick([6, 8, 9, 10, 12]), b: pick([5, 6, 7, 8]), S: pick([90, 100, 110, 120, 150]) }),
    szoveg: p => `A légköri nyomás legyen p₀ = 100 000 Pa. a) Mekkora erővel nyomja a levegő egy ${p.a} m × ${p.b} m-es osztályterem padlóját? b) Mekkora erővel nyomja ${NEV()} ${p.S} cm²-es tenyerét? c) Mekkora tömegű test súlya volna ugyanekkora? (g = 10 N/kg)`,
    megoldas: p => { const F1 = P0 * p.a * p.b, F2 = P0 * p.S / 1e4;
      return {
        lepesek: [
          ["a) A padló", `<span class="formula">F = p₀ · S = 100 000 · ${p.a * p.b} = ${f(F1)} N</span>`],
          ["b) A tenyér", `S = ${p.S} cm² = ${f(p.S / 1e4, 4)} m²; <span class="formula">F = 100 000 · ${f(p.S / 1e4, 4)} = ${f(F2)} N</span>`],
          ["c) Mekkora tömeg?", `m = F / g = ${f(F2)} : 10 = ${f(F2 / g)} kg – mintha egy ${f(F2 / g)} kg-os óriás állna a tenyerén!`],
        ],
        valasz: `a) <b>${f(F1)} N</b> · b) <b>${f(F2)} N</b> · c) <b>${f(F2 / g)} kg</b>`,
        miert: "Mégsem érezzük, mert a levegő minden irányból egyformán nyom (a tenyér alá is), és a testünkben levő folyadékok nyomása kívülről befelé ható nyomással tart egyensúlyt.",
      }; },
    ell: p => [{ c: "a) F", a: P0 * p.a * p.b, e: "N" }, { c: "b) F", a: P0 * p.S / 1e4, e: "N" }, { c: "c) m", a: P0 * p.S / 1e4 / g, e: "kg" }],
  },

  7: {
    tipus: "Torricelli kísérlete: milyen magas folyadékoszlop?",
    alap: { i: 0 },
    uj: () => ({ i: rnd(0, 3) }),
    szoveg: p => { const [n, r] = [["víz", 1000], ["olaj", 900], ["alkohol", 800], ["higany", 13600]][p.i]; return `Torricelli higannyal mérte meg a légköri nyomást. Milyen magas ${n}oszlop (ρ = ${r} kg/m³) tartana egyensúlyt a p₀ = 100 000 Pa légköri nyomással? (g = 10 N/kg)`; },
    megoldas: p => { const [n, r] = [["víz", 1000], ["olaj", 900], ["alkohol", 800], ["higany", 13600]][p.i], h = P0 / (r * g);
      return {
        lepesek: [
          ["1. Egyensúly", "A csőben levő folyadékoszlop hidrosztatikai nyomása egyenlő a légköri nyomással: p₀ = ρ · g · h."],
          ["2. Számolás", `<span class="formula">h = p₀ / (ρ · g) = 100 000 : (${r} · 10) = ${f(h, 3)} m</span>`],
        ],
        valasz: `h ≈ <b>${f(h, 2)} m</b>`,
        miert: "A higany sűrűsége nagy, ezért elég kb. 76 cm-es cső (a normál légköri nyomás 760 Hgmm = 101 325 Pa). Vízzel több mint 10 méteres csőre volna szükség!",
      }; },
    ell: p => [{ c: "h", a: P0 / ([1000, 900, 800, 13600][p.i] * g), e: "m", tol: .01 }],
  },

  8: {
    tipus: "A hidraulikus sajtó (Pascal törvénye)",
    alap: { S1: 4, S2: 400, F1: 150 },
    uj: () => { const S1 = pick([2, 4, 5, 10]); return { S1, S2: S1 * pick([20, 50, 80, 100, 200]), F1: rnd(4, 30) * 10 }; },
    szoveg: p => `Egy autószerelő műhely hidraulikus emelőjében a kis dugattyú felülete ${p.S1} cm², a nagyé ${p.S2} cm². A kis dugattyút ${p.F1} N erővel nyomjuk. a) Mekkora nyomás keletkezik a folyadékban? b) Mekkora erővel emel a nagy dugattyú? c) Hány kg-os autót tudna így megemelni? (g = 10 N/kg)`,
    megoldas: p => { const pr = p.F1 / (p.S1 / 1e4), F2 = p.F1 * p.S2 / p.S1;
      return {
        lepesek: [
          ["a) A nyomás", `<span class="formula">p = F₁ / S₁ = ${p.F1} : ${f(p.S1 / 1e4, 4)} m² = ${f(pr)} Pa</span>`],
          ["b) Pascal törvénye", `A nyomás változatlanul terjed tovább a nagy dugattyúig: F₁ / S₁ = F₂ / S₂ → <span class="formula">F₂ = F₁ · S₂ / S₁ = ${p.F1} · ${p.S2 / p.S1} = ${f(F2)} N</span>`],
          ["c) Tömeg", `m = F₂ / g = ${f(F2 / g)} kg`],
        ],
        valasz: `a) <b>${f(pr)} Pa</b> · b) F₂ = <b>${f(F2)} N</b> · c) <b>${f(F2 / g)} kg</b>`,
        miert: `A hidraulikus sajtó annyiszor növeli az erőt, ahányszor nagyobb a nagy dugattyú felülete (${p.S2 / p.S1}-szor). Munkát nem takarít meg: a kis dugattyúnak ennyiszer hosszabb utat kell megtennie.`,
      }; },
    ell: p => [{ c: "b) F₂", a: p.F1 * p.S2 / p.S1, e: "N" }, { c: "c) m", a: p.F1 * p.S2 / p.S1 / g, e: "kg" }],
  },

  9: {
    tipus: "Arkhimédész törvénye: felhajtóerő és látszólagos súly",
    alap: { V: 200, a: 5, fi: 0 },
    uj: () => ({ V: pick([50, 100, 150, 200, 250, 400, 500]), a: pick([5, 6, 7, 8, 9]), fi: rnd(0, 3) }),
    szoveg: p => { const [an, ra] = ANYAG[p.a], [fn, rf] = FOLY[p.fi]; return `Egy ${p.V} cm³ térfogatú ${an}darabot (ρ = ${ra} kg/m³) dinamométerre akasztunk, majd teljesen ${FOLY[p.fi][3]} merítjük (ρ = ${rf} kg/m³). Mennyit mutat a dinamométer a levegőben, és mennyit a folyadékban? Mekkora a felhajtóerő? (g = 10 N/kg)`; },
    megoldas: p => { const [, ra] = ANYAG[p.a], [, rf] = FOLY[p.fi], V = p.V * 1e-6, G = ra * V * g, FA = rf * V * g;
      return {
        lepesek: [
          ["1. Súly a levegőben", `V = ${p.V} cm³ = ${f(V, 6)} m³; <span class="formula">G = ρ<sub>t</sub> · V · g = ${ra} · ${f(V, 6)} · 10 = ${f(G, 3)} N</span>`],
          ["2. Felhajtóerő", `A test a saját térfogatával egyenlő folyadékot szorít ki: <span class="formula">F<sub>A</sub> = ρ<sub>f</sub> · V · g = ${rf} · ${f(V, 6)} · 10 = ${f(FA, 3)} N</span>`],
          ["3. Látszólagos súly", `<span class="formula">G<sub>l</sub> = G − F<sub>A</sub> = ${f(G, 3)} − ${f(FA, 3)} = ${f(G - FA, 3)} N</span>`],
        ],
        valasz: `levegőben <b>${f(G, 2)} N</b> · folyadékban <b>${f(G - FA, 2)} N</b> · F<sub>A</sub> = <b>${f(FA, 2)} N</b>`,
        miert: "A folyadékba merülő testre függőlegesen felfelé ható felhajtóerő egyenlő a test által kiszorított folyadék súlyával. Ezért érezzük könnyebbnek a követ a vízben, és ezért nehezebb a vödör, amint kiemelkedik a kútból.",
      }; },
    ell: p => { const ra = ANYAG[p.a][1], rf = FOLY[p.fi][1], V = p.V * 1e-6; return [{ c: "G", a: ra * V * g, e: "N", tol: .01 }, { c: "G_l", a: (ra - rf) * V * g, e: "N", tol: .01 }, { c: "F_A", a: rf * V * g, e: "N", tol: .01 }]; },
  },

  10: {
    tipus: "Úszik, lebeg vagy elmerül?",
    alap: { a: 0, fi: 0 },
    uj: () => ({ a: rnd(0, ANYAG.length - 1), fi: rnd(0, FOLY.length - 1) }),
    szoveg: p => `Egy tömör ${ANYAG[p.a][0]}darabot (ρ = ${ANYAG[p.a][1]} kg/m³) ${FOLY[p.fi][3]} (ρ = ${FOLY[p.fi][1]} kg/m³) teszünk. Úszik, lebeg vagy elmerül? Ha úszik, térfogatának mekkora része merül a folyadékba?`,
    megoldas: p => { const ra = ANYAG[p.a][1], rf = FOLY[p.fi][1], v = ra < rf ? "úszik" : ra > rf ? "elmerül" : "lebeg";
      return {
        lepesek: [
          ["1. Összehasonlítás", `Teljesen bemerítve: G = ρ<sub>t</sub> · V · g, F<sub>A</sub> = ρ<sub>f</sub> · V · g. A döntés a sűrűségeken múlik: ρ<sub>t</sub> = ${ra} kg/m³ ${ra < rf ? "<" : ra > rf ? ">" : "="} ρ<sub>f</sub> = ${rf} kg/m³.`],
          ["2. Következtetés", ra < rf ? `F<sub>A</sub> > G: a test felemelkedik, és úszik. Úszáskor F<sub>A</sub> = G, ezért a bemerült rész: <span class="formula">V<sub>be</sub> / V = ρ<sub>t</sub> / ρ<sub>f</sub> = ${ra} / ${rf} ≈ ${f(ra / rf * 100, 0)} %</span>` : ra > rf ? "G > F<sub>A</sub>: a látszólagos súly lefelé húzza, a test az edény aljára süllyed." : "G = F<sub>A</sub>: a test egyensúlyban lebeg a folyadék belsejében."],
        ],
        valasz: ra < rf ? `<b>úszik</b>, kb. <b>${f(ra / rf * 100, 0)} %</b>-a merül be` : `<b>${v}</b>`,
        miert: "A kisebb sűrűségű test úszik, a nagyobb sűrűségű elmerül, az egyenlő sűrűségű lebeg. A jéghegy kb. 9/10 része van a víz alatt!",
      }; },
    ell: p => { const ra = ANYAG[p.a][1], rf = FOLY[p.fi][1]; return ra < rf ? [{ c: "bemerült rész", a: ra / rf * 100, e: "%", tol: 1 }] : []; },
  },

  11: {
    tipus: "Mekkora a sűrűsége az úszó hasábnak?",
    alap: { a: 20, b: 10, c: 4, k: 2 },
    uj: () => ({ a: pick([10, 20, 25, 30]), b: pick([8, 10, 12]), c: pick([4, 5, 6, 8]), k: pick([2, 4, 5, 10]) }),
    szoveg: p => `Egy ${p.a} cm × ${p.b} cm × ${p.c} cm-es hasáb a vízen úszik úgy, hogy ${p.c} cm-es magasságának ${p.k === 2 ? "fele" : p.k === 4 ? "negyede" : p.k === 5 ? "ötöde" : "tizede"} merül a vízbe. Mekkora a hasáb anyagának sűrűsége, és mekkora a tömege? (ρ<sub>víz</sub> = 1000 kg/m³)`,
    megoldas: p => { const rt = 1000 / p.k, V = p.a * p.b * p.c, m = rt * V * 1e-6;
      return {
        lepesek: [
          ["1. Az úszás feltétele", "G = F<sub>A</sub>, azaz ρ<sub>t</sub> · V · g = ρ<sub>víz</sub> · V<sub>bemerült</sub> · g."],
          ["2. Sűrűség", `V<sub>bemerült</sub> / V = 1/${p.k}, ezért <span class="formula">ρ<sub>t</sub> = ρ<sub>víz</sub> / ${p.k} = ${f(rt)} kg/m³</span>`],
          ["3. Tömeg", `V = ${p.a} · ${p.b} · ${p.c} = ${V} cm³ = ${f(V * 1e-6, 6)} m³; <span class="formula">m = ρ · V = ${f(rt)} · ${f(V * 1e-6, 6)} = ${f(m, 3)} kg</span>`],
        ],
        valasz: `ρ = <b>${f(rt)} kg/m³</b> · m = <b>${f(m, 3)} kg</b>`,
        miert: "Az úszó test a saját térfogatánál kevesebb folyadékot szorít ki – annyit, amennyinek a súlya a test súlyával egyenlő. Ezen alapul a sűrűségmérő (areométer) is.",
      }; },
    ell: p => [{ c: "ρ", a: 1000 / p.k, e: "kg/m³" }, { c: "m", a: 1000 / p.k * p.a * p.b * p.c * 1e-6, e: "kg", tol: .001 }],
  },

  12: {
    tipus: "★ Pascal hordója",
    alap: { h: 2, S: 4 },
    uj: () => ({ h: pick([1, 1.5, 2, 3, 4, 5]), S: pick([1, 2, 4, 5]) }),
    szoveg: p => `Egy vízzel teli hordó tetejébe ${f(p.h)} m hosszú, ${p.S} cm² keresztmetszetű függőleges csövet illesztünk, és a csövet is megtöltjük vízzel. a) Hány liter víz van a csőben? b) Mekkora többletnyomás keletkezik a hordó tetején? c) Mekkora többleterő nyomja a hordó oldalfalának egy 10 dm²-es darabját? (g = 10 N/kg)`,
    megoldas: p => { const V = p.h * 100 * p.S / 1000, pr = 1000 * g * p.h, F = pr * 0.1;
      return {
        lepesek: [
          ["a) A cső vize", `V = S · h = ${p.S} cm² · ${f(p.h * 100)} cm = ${f(p.h * 100 * p.S)} cm³ = <b>${f(V, 2)} l</b> – nagyon kevés.`],
          ["b) Többletnyomás", `A hidrosztatikai nyomás csak a vízoszlop magasságától függ: <span class="formula">p = ρ · g · h = 1000 · 10 · ${f(p.h)} = ${f(pr)} Pa</span>`],
          ["c) Erő a falon", `Pascal törvénye szerint ez a nyomás minden irányban továbbterjed: <span class="formula">F = p · S = ${f(pr)} · 0,1 m² = ${f(F)} N</span>`],
        ],
        valasz: `a) <b>${f(V, 2)} l</b> · b) <b>${f(pr)} Pa</b> · c) <b>${f(F)} N</b>`,
        miert: "Néhány deciliternyi víz egy magas, vékony csőben akkora nyomást hoz létre, mintha a hordót egy ugyanolyan magas, hatalmas vízoszlop nyomná – ezért reped szét Pascal hordója.",
      }; },
    ell: p => [{ c: "a) V", a: p.h * 100 * p.S / 1000, e: "l", tol: .01 }, { c: "b) p", a: 1000 * g * p.h, e: "Pa" }, { c: "c) F", a: 1000 * g * p.h * 0.1, e: "N" }],
  },
};
