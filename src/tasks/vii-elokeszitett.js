/**
 * VII. OSZTÁLYHOZ ELŐKÉSZÍTETT FELADATOK (a VI. osztályos III. modulból kivéve, mert túlmennek a VI. osztályos tantervén).
 * Témák: az erő ábrázolása léptékkel (vektor), a rugóállandó, az erők összegzése (eredő), egyensúly.
 * Lásd docs/12-tanterv.md. Még NINCS bekötve a tasks/index.js-be – a VII. osztály moduljainál kell majd felhasználni és újraszámozni.
 */
import { rnd, pick, pickN, shuffle, f, betu, NEV, FIUK, LANYOK, table } from "./_helpers.js";
const G = 10;

export default {
  2: {
    tipus: "Erő ábrázolása léptékkel (a nyíl hossza)",
    alap: { F: 30, sc: 10, ir: "vízszintes, jobbra" },
    uj: () => { const sc = pick([5, 10, 20, 50, 100]); return { F: sc * pick([2, 3, 4, 5, 6, 1.5, 2.5, 3.5]), sc, ir: pick(["vízszintes, jobbra", "vízszintes, balra", "függőleges, fölfelé", "függőleges, lefelé"]) }; },
    szoveg: p => `Ábrázold a füzetedben azt a ${f(p.F)} N nagyságú erőt, amely ${p.ir} hat! Lépték: 1 cm = ${p.sc} N. Milyen hosszú lesz a nyíl?`,
    megoldas: p => ({
      adatok: [`F = ${f(p.F)} N`, `lépték: 1 cm ↔ ${p.sc} N`], keres: ["a nyíl hossza"],
      lepesek: [
        ["A nyíl hossza", `Ahány ${p.sc} N van az erőben, annyi cm lesz a nyíl: <span class="formula">${f(p.F)} N : ${p.sc} N = ${f(p.F / p.sc)} cm</span>`],
        ["A rajz", `Jelöld a <b>támadáspontot</b> (pötty), onnan húzz ${f(p.F / p.sc)} cm-es nyilat ${p.ir}. Írd mellé: F = ${f(p.F)} N.`],
      ],
      valasz: `A nyíl <b>${f(p.F / p.sc)} cm</b> hosszú, ${p.ir} mutat.`,
      miert: "A nyíl mind a négy jellemzőt megmutatja: a kezdőpontja a támadáspont, az egyenese az irány, a hegye az irányítás, a hossza a nagyság.",
    }),
    ell: p => [{ c: "a nyíl hossza", a: p.F / p.sc, e: "cm" }],
  },
  3: {
    tipus: "Erő nagysága a nyíl hosszából",
    alap: { L: 4.5, sc: 20 },
    uj: () => ({ L: pick([1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6]), sc: pick([5, 10, 20, 50, 100]) }),
    szoveg: p => `Egy erőt ${f(p.L)} cm hosszú nyíllal ábrázoltak. A lépték: 1 cm = ${p.sc} N. Mekkora az erő?`,
    megoldas: p => ({
      adatok: [`a nyíl hossza: ${f(p.L)} cm`, `1 cm ↔ ${p.sc} N`], keres: ["F = ?"],
      lepesek: [["Visszaszámolás", `Minden centiméter ${p.sc} N-t ér: <span class="formula">F = ${f(p.L)} · ${p.sc} N = ${f(p.L * p.sc)} N</span>`]],
      valasz: `F = <b>${f(p.L * p.sc)} N</b>`,
      miert: "A lépték olyan, mint a térkép méretaránya: a rajzon mért hosszból számoljuk ki a valódi értéket.",
    }),
    ell: p => [{ c: "F", a: p.L * p.sc, e: "N" }],
  },
  8: {
    tipus: "A rugóállandó (k = F / Δl)",
    alap: { F: 6, l: 3 },
    uj: () => { const k = pick([0.5, 1, 2, 2.5, 4, 5]), l = rnd(2, 8); return { F: k * l, l }; },
    szoveg: p => `Egy rugót ${f(p.F)} N erő ${p.l} cm-rel nyújt meg. Mekkora a rugóállandója N/cm-ben? Melyik rugó a keményebb: ez, vagy egy 3 N/cm rugóállandójú?`,
    megoldas: p => { const k = p.F / p.l;
      return {
        adatok: [`F = ${f(p.F)} N`, `Δl = ${p.l} cm`], keres: ["k = ?"],
        lepesek: [
          ["Mit mutat a rugóállandó?", "Azt, hogy mekkora erő nyújtja meg a rugót <b>1 cm-rel</b>. Minél nagyobb, annál keményebb a rugó."],
          ["Számolás", `<span class="formula">k = F / Δl = ${f(p.F)} N / ${p.l} cm = ${f(k)} N/cm</span>`],
          ["Összehasonlítás", `${f(k)} N/cm ${k > 3 ? ">" : k < 3 ? "<" : "="} 3 N/cm`],
        ],
        valasz: `k = <b>${f(k)} N/cm</b> · ${k > 3 ? "ez a rugó a keményebb" : k < 3 ? "a 3 N/cm-es rugó a keményebb" : "egyformán kemények"}.`,
        miert: "A rugalmas erő: F = k · Δl. Ugyanakkora erő a puha (kis k) rugót jobban megnyújtja.",
      }; },
    ell: p => [{ c: "k", a: p.F / p.l, e: "N/cm" }],
  },
  26: {
    tipus: "★ Súly és rugó együtt",
    alap: { m: 300, k: 2 },
    uj: () => ({ m: rnd(1, 9) * 100, k: pick([1, 2, 4, 5]) }),
    szoveg: p => `★ Egy ${p.k} N/cm rugóállandójú rugóra ${p.m} g tömegű testet akasztunk. Mennyit nyúlik meg a rugó? (g = 10 N/kg)`,
    megoldas: p => { const Gs = p.m / 100;
      return {
        adatok: [`m = ${p.m} g = ${f(p.m / 1000, 3)} kg`, `k = ${p.k} N/cm`], keres: ["Δl = ?"],
        lepesek: [
          ["1. A test súlya", `<span class="formula">G = ${f(p.m / 1000, 3)} kg · 10 N/kg = ${f(Gs)} N</span>`],
          ["2. Ekkora erő nyújtja a rugót", "Nyugalomban a rugalmas erő éppen akkora, mint a súly: F = G."],
          ["3. A megnyúlás", `F = k · Δl-ből <span class="formula">Δl = F / k = ${f(Gs)} N : ${p.k} N/cm = ${f(Gs / p.k)} cm</span>`],
        ],
        valasz: `Δl = <b>${f(Gs / p.k)} cm</b>`,
        miert: "Ez az erőmérő működésének lényege: a súly megnyújtja a rugót, a megnyúlásból olvassuk le az erőt.",
      }; },
    ell: p => [{ c: "Δl", a: p.m / 100 / p.k, e: "cm" }],
  },
  20: {
    tipus: "A súrlódás függ a nyomóerőtől",
    alap: { Fs1: 2, n: 3 },
    uj: () => ({ Fs1: rnd(5, 40) / 10, n: rnd(2, 4) }),
    szoveg: p => `Egy hasábot egyenletesen húzva a súrlódási erő ${f(p.Fs1)} N. Ráteszünk még ${p.n - 1} ugyanilyen hasábot (összesen ${p.n} hasáb). Mekkora lesz a súrlódási erő?`,
    megoldas: p => ({
      lepesek: [
        ["Mi változott?", `A hasábok ${p.n}-szor jobban nyomják az asztalt (${p.n}-szoros a nyomóerő), a felületek ugyanazok maradtak.`],
        ["Arányosság", `A súrlódási erő egyenesen arányos a nyomóerővel: <span class="formula">${p.n} · ${f(p.Fs1)} N = ${f(p.n * p.Fs1)} N</span>`],
      ],
      valasz: `<b>${f(p.n * p.Fs1)} N</b>`,
      miert: "Ezért nehezebb a megrakott szekrényt eltolni, mint az üreset. A felület nagysága viszont (jó közelítéssel) nem számít.",
    }),
    ell: p => [{ c: "súrlódási erő", a: p.n * p.Fs1, e: "N" }],
  },
  21: {
    tipus: "Azonos irányú erők eredője",
    alap: { F1: 120, F2: 80, kik: "Két gyerek ugyanabba az irányba tolja az autót." },
    uj: () => ({ F1: rnd(4, 30) * 10, F2: rnd(4, 30) * 10, kik: pick(["Két gyerek ugyanabba az irányba tolja az autót.", "Két ló húzza a szekeret egy irányba.", "Két vontatóhajó egy irányba húzza a nagy hajót.", "Két barát együtt tolja a szekrényt."]) }),
    szoveg: p => `${p.kik} Az egyik ${p.F1} N, a másik ${p.F2} N erővel. Mekkora az eredő erő, és merre mutat?`,
    megoldas: p => ({
      adatok: [`F₁ = ${p.F1} N`, `F₂ = ${p.F2} N`, "azonos irányítás"], keres: ["R = ?"],
      lepesek: [["Azonos irányítású erők", "Ha az erők egy egyenesen, ugyanarra mutatnak, <b>összeadódnak</b>."], ["Számolás", `<span class="formula">R = F₁ + F₂ = ${p.F1} + ${p.F2} = ${p.F1 + p.F2} N</span>`]],
      valasz: `R = <b>${p.F1 + p.F2} N</b>, ugyanarra mutat, mint a két erő.`,
      miert: "Az eredő az az egyetlen erő, amely ugyanazt a hatást váltaná ki, mint a két erő együtt.",
    }),
    ell: p => [{ c: "R", a: p.F1 + p.F2, e: "N" }],
  },
  22: {
    tipus: "Ellentétes irányú erők eredője",
    alap: { F1: 350, F2: 280, j1: "jobbra", j2: "balra" },
    uj: () => { let F1 = rnd(10, 60) * 10, F2 = rnd(10, 60) * 10; if (F1 === F2) F2 += 30; return { F1, F2, j1: "jobbra", j2: "balra" }; },
    szoveg: p => `Egy ládára két erő hat egy egyenes mentén: ${p.F1} N ${p.j1} és ${p.F2} N ${p.j2}. Mekkora az eredő, merre mutat, és merre mozdul el a láda (ha nincs súrlódás)?`,
    megoldas: p => { const R = Math.abs(p.F1 - p.F2), ir = p.F1 > p.F2 ? p.j1 : p.j2;
      return {
        adatok: [`F₁ = ${p.F1} N (${p.j1})`, `F₂ = ${p.F2} N (${p.j2})`], keres: ["R = ?", "irány"],
        lepesek: [["Ellentétes irányítás", "Ha az erők egy egyenesen, de ellentétesen mutatnak, a <b>nagyobbikból kivonjuk a kisebbiket</b>. Az eredő a nagyobbik erő irányába mutat."], ["Számolás", `<span class="formula">R = ${Math.max(p.F1, p.F2)} − ${Math.min(p.F1, p.F2)} = ${R} N</span>`]],
        valasz: `R = <b>${R} N</b>, <b>${ir}</b> mutat; a láda ${ir} mozdul el.`,
        miert: "Ha a két erő egyenlő, az eredő nulla: ez az egyensúly – a nyugvó test nyugalomban marad.",
      }; },
    ell: p => [{ c: "R", a: Math.abs(p.F1 - p.F2), e: "N" }],
  },
  23: {
    tipus: "Kötélhúzás: csapatok eredője",
    alap: { a: [250, 200, 180], b: [300, 220, 150] },
    uj: () => ({ a: Array.from({ length: rnd(2, 4) }, () => rnd(12, 32) * 10), b: Array.from({ length: rnd(2, 4) }, () => rnd(12, 32) * 10) }),
    szoveg: p => `Kötélhúzás! A kék csapat tagjai ${p.a.map(x => x + " N").join(", ")} erővel húznak balra, a piros csapat tagjai ${p.b.map(x => x + " N").join(", ")} erővel jobbra. Ki nyer? Mekkora az eredő erő?`,
    megoldas: p => { const A = p.a.reduce((s, x) => s + x, 0), B = p.b.reduce((s, x) => s + x, 0), R = Math.abs(A - B);
      return {
        lepesek: [
          ["1. A kék csapat (egy irányba húznak → összeadjuk)", `<span class="formula">${p.a.join(" + ")} = ${A} N</span> balra`],
          ["2. A piros csapat", `<span class="formula">${p.b.join(" + ")} = ${B} N</span> jobbra`],
          ["3. A két csapat egymás ellen", `<span class="formula">R = ${Math.max(A, B)} − ${Math.min(A, B)} = ${R} N</span>`],
        ],
        valasz: R === 0 ? "Döntetlen: az eredő 0 N, a kötél nem mozdul." : `A <b>${A > B ? "kék" : "piros"}</b> csapat nyer; az eredő <b>${R} N</b>, ${A > B ? "balra" : "jobbra"}.`,
        miert: "Nem a létszám dönt, hanem az erők összege!",
      }; },
    ell: p => [{ c: "R", a: Math.abs(p.a.reduce((s, x) => s + x, 0) - p.b.reduce((s, x) => s + x, 0)), e: "N" }],
  },
  24: {
    tipus: "Mekkora erő kell az egyensúlyhoz?",
    alap: { F1: 40, F2: 25 },
    uj: () => { const F1 = rnd(3, 15) * 5, F2 = rnd(1, F1 / 5 - 1) * 5; return { F1, F2 }; },
    szoveg: p => `Egy testet ${p.F1} N erővel balra húzunk, egy másik ${p.F2} N erő jobbra húzza. Mekkora és milyen irányú harmadik erő kell, hogy a test egyensúlyban legyen?`,
    megoldas: p => { const R = p.F1 - p.F2;
      return {
        lepesek: [["1. A két erő eredője", `<span class="formula">R = ${p.F1} − ${p.F2} = ${R} N</span>, balra`], ["2. Egyensúly", "Egyensúlyban az összes erő eredője nulla. A harmadik erőnek ki kell egyenlítenie az eredőt: ugyanakkora, de ellentétes irányú."]],
        valasz: `<b>${R} N</b> nagyságú, <b>jobbra</b> mutató erő.`,
        miert: "Az egyensúlyt biztosító erő mindig az eredő „ellenkezője”: azonos nagyságú, ellentétes irányítású.",
      }; },
    ell: p => [{ c: "a harmadik erő", a: p.F1 - p.F2, e: "N" }],
  },
  25: {
    tipus: "Ketten emelik a terhet",
    alap: { m: 30, F1: 180 },
    uj: () => { const m = rnd(10, 40); return { m, F1: rnd(Math.ceil(m * 3), Math.floor(m * 7)) }; },
    szoveg: p => `Két gyerek együtt emel fel egy ${p.m} kg tömegű kosarat, mindketten függőlegesen fölfelé húzzák. Az egyik ${p.F1} N erővel húz. Legalább mekkora erővel kell húznia a másiknak? (g = 10 N/kg)`,
    megoldas: p => { const Gs = p.m * G;
      return {
        adatok: [`m = ${p.m} kg`, `F₁ = ${p.F1} N`], keres: ["F₂ = ?"],
        lepesek: [
          ["1. A kosár súlya", `<span class="formula">G = ${p.m} · 10 = ${Gs} N</span>, lefelé`],
          ["2. Mikor emelkedik?", "A két fölfelé ható erő összege (eredője) legalább akkora legyen, mint a súly."],
          ["3. A másik erő", `<span class="formula">F₂ = G − F₁ = ${Gs} − ${p.F1} = ${Gs - p.F1} N</span>`],
        ],
        valasz: `Legalább <b>${Gs - p.F1} N</b> erővel.`,
        miert: "Két egy irányba ható erő összeadódik – ezért könnyebb ketten cipelni a nehéz tárgyat.",
      }; },
    ell: p => [{ c: "F₂", a: p.m * G - p.F1, e: "N" }],
  },
  27: {
    tipus: "★ Húzás súrlódással: mekkora az eredő?",
    alap: { F: 50, Fs: 35 },
    uj: () => { const Fs = rnd(4, 20) * 5; return { F: Fs + rnd(-2, 6) * 5, Fs }; },
    szoveg: p => `★ Egy ládát ${p.F} N erővel húzunk vízszintesen. A láda és a padló között legfeljebb ${p.Fs} N súrlódási erő léphet fel. Elmozdul-e a láda? Ha igen, mekkora az eredő erő?`,
    megoldas: p => { const mozog = p.F > p.Fs;
      return {
        lepesek: [
          ["Összehasonlítás", `Húzóerő: ${p.F} N · a súrlódás legfeljebb ${p.Fs} N.`],
          mozog ? ["Elmozdul", `A húzóerő nagyobb, a láda elindul. Eredő: <span class="formula">R = ${p.F} − ${p.Fs} = ${p.F - p.Fs} N</span>, a húzás irányába.`]
                : ["Nem mozdul", `A súrlódás akkora erővel tart ellen, amekkora a húzás (${p.F} N) – az eredő 0 N, a láda nyugalomban marad.`],
        ],
        valasz: mozog ? `Igen, elmozdul; az eredő <b>${p.F - p.Fs} N</b>.` : "Nem mozdul el; az eredő <b>0 N</b>.",
        miert: "A tapadási súrlódás „okos” erő: pontosan akkora, amekkora a nyugalomban tartáshoz kell – de csak egy határig.",
      }; },
    ell: p => [{ c: "eredő", a: Math.max(0, p.F - p.Fs), e: "N" }],
  },
};
