/**
 * VI. osztály · II. modul · feladatlap 17–32. (tehetetlenség, tömeg, sűrűség, kölcsönhatás)
 * A szerkezet ugyanaz, mint a vi-2-mozgas.js-ben (lásd ott a leírást).
 */
import { rnd, pick, pickN, shuffle, f, betu, NEV, table } from "./_helpers.js";

/* ---------- példatárak ---------- */
const TEHET = [
  ["Ha a busz hirtelen elindul, az utasok _____ dőlnek.", "hátra", "Az utas teste nyugalomban akar maradni, a busz kihúzza alóla a lábát."],
  ["Ha a busz hirtelen fékez, az utasok _____ dőlnek.", "előre", "Az utas teste tovább akar mozogni ugyanazzal a sebességgel."],
  ["Ha a busz hirtelen balra kanyarodik, az utasok _____ felé nyomódnak.", "jobbra (a kanyar külső oldala)", "A test egyenesen akar továbbhaladni, a busz viszont elfordul alatta."],
  ["Ha a busz hirtelen jobbra kanyarodik, az utasok _____ felé nyomódnak.", "balra (a kanyar külső oldala)", "A test egyenesen akar továbbhaladni, a busz viszont elfordul alatta."],
  ["Ha a pohárra tett papírlapot hirtelen kirántjuk, a rajta levő pénzérme _____.", "a pohárba esik", "Az érme nyugalomban marad, nincs ideje a lappal együtt elmozdulni."],
  ["Ha a futó lába megakad egy kőben, a futó _____ esik.", "előre", "A lába megáll, de a teste tovább mozog előre."],
  ["Ha a poros szőnyeget megrázzuk, a por _____.", "kirepül belőle", "A szőnyeg hirtelen megáll vagy irányt vált, a porszemek tovább mozognak."],
  ["Ha a kalapács nyelének végét a földhöz ütjük, a kalapácsfej _____.", "rácsúszik a nyélre", "A nyél megáll, a fej tovább mozog lefelé."],
];
const TEHET_PAROK = [
  ["a fával megrakott szekeret", "az üres szekeret"], ["a megrakott teherautót", "az üres teherautót"], ["a felnőttel ülő hintát", "az üres hintát"],
  ["a teli bevásárlókocsit", "az üres bevásárlókocsit"], ["a nagy vasgolyót", "a kis üveggolyót"],
];
const TOMEG_EGYS = { t: 1000, q: 100, kg: 1, dkg: 0.01, g: 0.001, mg: 0.000001 };
const ALLATOK = [["ponty", 3.5, "kg"], ["pisztráng", 60, "dkg"], ["keszeg", 400, "g"], ["tok", 0.12, "t"], ["süllő", 2500, "g"], ["kecsege", 1.8, "kg"],
  ["csuka", 5, "kg"], ["harcsa", 0.25, "t"], ["kárász", 650, "g"], ["angolna", 30, "dkg"]];
const ANYAG = { "alumínium": 2.7, "vas (acél)": 7.8, "réz": 8.9, "ólom": 11.3, "ezüst": 10.5, "üveg": 2.5, "beton": 2.3 };
const ANYAG_KG = [["olaj", 900], ["ólom", 11300], ["acél", 7900], ["víz", 1000], ["alumínium", 2700], ["benzin", 750], ["jég", 900], ["higany", 13600], ["fenyőfa", 500], ["tengervíz", 1030], ["réz", 8900]];
const FOLYADEK = [["tej", 1030, "tejszállító autó"], ["víz", 1000, "locsolóautó"], ["étolaj", 900, "olajszállító autó"], ["benzin", 750, "tartálykocsi"]];
const SD = [
  ["A rugó megnyúlik, ha súlyt akasztunk rá.", "S"], ["A rúgás után a labda elindul.", "D"], ["A gyurmagolyó belapul, ha az asztalhoz nyomjuk.", "S"],
  ["A kerékpáros fékez, és megáll.", "D"], ["A labda a falnak ütközik: behorpad, majd visszapattan.", "S és D"], ["A szél meghajlítja a fát.", "S"],
  ["A mágnes magához rántja a vasszöget.", "D"], ["A hógolyó szétlapul a falon.", "S"], ["A kapus elkapja a labdát.", "D"], ["Az ugródeszka lehajlik, majd feldobja az ugrót.", "S és D"],
  ["A szivacsot összenyomjuk.", "S"], ["A szél vitorlázó hajót hajt.", "D"],
];

export default {
  /* ================= D) Tehetetlenség és tömeg ================= */
  17: {
    tipus: "Tehetetlenség a mindennapokban",
    alap: { h: [TEHET[5], TEHET[1], TEHET[7], TEHET[6]] },
    uj: () => ({ h: pickN(TEHET, 4) }),
    szoveg: p => `Mi történik? Egészítsd ki!<ul>${p.h.map((x, i) => `<li>${betu(i)} ${x[0]}</li>`).join("")}</ul>Miért? Melyik testtulajdonság magyarázza ezeket?`,
    megoldas: p => ({
      lepesek: [["A kulcsgondolat", "Minden test <b>megtartja</b> nyugalmi vagy mozgásállapotát, amíg egy másik test meg nem változtatja – ez a <b>tehetetlenség</b>. Kérdezd meg: mit akart volna csinálni a test, ha semmi nem zavarja?"]]
        .concat(p.h.map((x, i) => [`${betu(i)}`, `${x[0].replace("_____", `<b>${x[1]}</b>`)}<br><span class="caption">${x[2]}</span>`])),
      valasz: p.h.map((x, i) => `${betu(i)} ${x[1]}`).join(" · ") + ". Oka: a <b>tehetetlenség</b>.",
      miert: "A test nem „esik” előre fékezéskor – egyszerűen nem áll meg olyan gyorsan, mint a jármű.",
    }),
  },

  18: {
    tipus: "Tömeg és tehetetlenség",
    alap: { par: TEHET_PAROK[3] },
    uj: () => ({ par: pick(TEHET_PAROK) }),
    szoveg: p => `Melyiket nehezebb elindítani és megállítani: ${p.par[0]} vagy ${p.par[1]}? Miért?`,
    megoldas: p => ({
      lepesek: [
        ["Mi a különbség?", `${cap(p.par[0])} tömege nagyobb.`],
        ["Mit jelent ez?", "A nagyobb tömegű testnek nagyobb a <b>tehetetlensége</b>: nehezebb megváltoztatni a mozgásállapotát – elindítani is, megállítani is."],
      ],
      valasz: `${cap(p.par[0])}, mert nagyobb a tömege, így nagyobb a tehetetlensége.`,
      miert: "A tömeg éppen a tehetetlenség mértéke. Ezért kell a nehéz teherautónak hosszabb fékút.",
    }),
  },

  19: {
    tipus: "Tömeg átváltása kilogrammba",
    alap: { tetelek: [[4, "t"], [1.8, "t"], [6, "q"], [0.25, "q"], [350, "dkg"], [45, "dkg"], [7500, "g"], [820, "g"], [1250.5, "g"], [2600000, "mg"]] },
    uj: () => ({ tetelek: [[rnd(1, 9), "t"], [rnd(11, 49) / 10, "t"], [rnd(2, 9), "q"], [rnd(1, 9) / 100, "q"], [rnd(1, 9) * 100, "dkg"], [rnd(101, 999), "dkg"],
      [rnd(1, 9) * 1000, "g"], [rnd(1, 99) * 10, "g"], [rnd(10001, 99999) / 10, "g"], [rnd(1, 9) * 1000000 + rnd(1, 99) * 10000, "mg"]] }),
    szoveg: p => `Alakítsd át kilogrammba!` + table([0, 1, 2, 3, 4].map(i => [`${betu(i)} ${f(p.tetelek[i][0], 3)} ${p.tetelek[i][1]} =`, "______ kg", `${betu(i + 5)} ${f(p.tetelek[i + 5][0], 3)} ${p.tetelek[i + 5][1]} =`, "______ kg"])),
    megoldas: p => ({
      lepesek: [
        ["A létra", "1 t = 1000 kg · 1 q (mázsa) = 100 kg · 1 kg = 100 dkg = 1000 g · 1 g = 1000 mg. <b>Nagyobb egységből kisebbe: szorzunk; kisebből nagyobba: osztunk.</b>"],
        ["Számolás", p.tetelek.map(([v, e], i) => `${betu(i)} ${f(v, 3)} ${e} = ${f(v, 3)} ${TOMEG_EGYS[e] >= 1 ? "· " + f(TOMEG_EGYS[e], 0) : ": " + f(1 / TOMEG_EGYS[e], 0)} = <b>${f(v * TOMEG_EGYS[e], 6)} kg</b>`).join("<br>")],
      ],
      valasz: p.tetelek.map(([v, e], i) => `${betu(i)} ${f(v * TOMEG_EGYS[e], 6)}`).join(" · ") + " (kg)",
      miert: "Ellenőrzés: ha kisebb egységről váltasz kg-ra, a szám kisebb lesz; ha nagyobbról, nagyobb.",
    }),
    ell: p => p.tetelek.map(([v, e], i) => ({ c: `${betu(i)} ${f(v, 3)} ${e}`, a: v * TOMEG_EGYS[e], e: "kg", tol: 1e-6 })),
  },

  20: {
    tipus: "Tömegek sorba rendezése (különböző mértékegységekkel)",
    alap: { allatok: ALLATOK.slice(0, 4) },
    uj: () => ({ allatok: pickN(ALLATOK, 4) }),
    szoveg: p => `A horgászverseny mérlegelésén ezeket a halakat jegyezték fel: ${p.allatok.map(([n, v, e]) => `${n} – ${f(v, 3)} ${e}`).join(", ")}. Állítsd őket tömegük szerint növekvő sorrendbe!`,
    megoldas: p => { const kg = p.allatok.map(([n, v, e]) => [n, v * TOMEG_EGYS[e], v, e]).sort((a, b) => a[1] - b[1]);
      return {
        lepesek: [
          ["1. Váltsunk közös egységre (kg)!", "Különböző egységekben nem lehet összehasonlítani – előbb mindent kilogrammba váltunk."],
          ["Átváltás", p.allatok.map(([n, v, e]) => `${n}: ${f(v, 3)} ${e} = <b>${f(v * TOMEG_EGYS[e], 4)} kg</b>`).join("<br>")],
          ["2. Sorba rendezés", "Most már csak a számokat kell összehasonlítani."],
        ],
        valasz: kg.map(([n, k]) => `${n} (${f(k, 4)} kg)`).join(" &lt; "),
        miert: "Csapda: a nagyobb szám nem mindig nagyobb tömeg! 700 g kevesebb, mint 4 kg.",
      }; },
  },

  21: {
    tipus: "Tömegek összeadása és kivonása (recept)",
    alap: { a: 15, b: 20, n: 5, tojas: 60 },
    uj: () => ({ a: rnd(10, 25), b: rnd(15, 40), n: rnd(2, 6), tojas: pick([50, 55, 60, 65]) }),
    szoveg: p => `Nagymama piskótát süt: ${p.a} dkg lisztet, ${p.b} dkg cukrot és ${p.n} tojást használ. A konyhamérleg szerint a hozzávalók együtt ${f((p.a * 10 + p.b * 10 + p.n * p.tojas) / 1000, 3)} kg-ot nyomnak. Hány gramm egy tojás, ha mindegyik egyforma?`,
    megoldas: p => { const ossz = p.a * 10 + p.b * 10 + p.n * p.tojas, db = (p.a + p.b) * 10;
      return {
        adatok: [`liszt: ${p.a} dkg`, `cukor: ${p.b} dkg`, `${p.n} tojás`, `összesen: ${f(ossz / 1000, 3)} kg`], keres: ["egy tojás tömege (g)"],
        lepesek: [
          ["1. Minden grammba", `${p.a} dkg = ${p.a * 10} g · ${p.b} dkg = ${p.b * 10} g · ${f(ossz / 1000, 3)} kg = ${ossz} g`],
          ["2. Liszt + cukor", `<span class="formula">${p.a * 10} g + ${p.b * 10} g = ${db} g</span>`],
          ["3. A tojások együtt", `<span class="formula">${ossz} g − ${db} g = ${ossz - db} g</span>`],
          ["4. Egy tojás", `<span class="formula">${ossz - db} g : ${p.n} = ${p.tojas} g</span>`],
        ],
        valasz: `Egy tojás tömege <b>${p.tojas} g</b>.`,
        miert: "Ellenőrzés: egy tyúktojás tényleg kb. 50–65 g – az eredmény reális.",
      }; },
    ell: p => [{ c: "egy tojás", a: p.tojas, e: "g" }],
  },

  22: {
    tipus: "Tömegmérés kétkarú mérleggel",
    alap: { sulyok: [500, 200, 100, 20, 10] },
    uj: () => ({ sulyok: pickN([500, 200, 200, 100, 50, 20, 20, 10, 5, 2, 1], rnd(3, 6)).sort((a, b) => b - a) }),
    szoveg: p => `A kétkarú mérleg egyensúlyban van. Az egyik tányéron a test, a másikon ezek a mérősúlyok: ${p.sulyok.map(s => s + " g").join(", ")}. Mekkora a test tömege grammban és kilogrammban?`,
    megoldas: p => { const s = p.sulyok.reduce((a, b) => a + b, 0);
      return {
        lepesek: [
          ["Mit jelent az egyensúly?", "A két tányéron <b>egyenlő a tömeg</b>: a test tömege annyi, mint a mérősúlyoké együtt."],
          ["Összeadás", `<span class="formula">${p.sulyok.join(" + ")} = ${s} g</span>`],
          ["Kilogrammban", `<span class="formula">${s} g = ${s} : 1000 = ${f(s / 1000, 3)} kg</span>`],
        ],
        valasz: `m = <b>${s} g</b> = <b>${f(s / 1000, 3)} kg</b>`,
        miert: "Méréskor a legnagyobb súllyal kezdünk, és mindig a következő kisebbet próbáljuk – így gyorsan megtaláljuk az egyensúlyt.",
      }; },
    ell: p => [{ c: "m", a: p.sulyok.reduce((a, b) => a + b, 0), e: "g" }],
  },

  /* ================= E) A sűrűség ================= */
  23: {
    tipus: "Mit jelent a sűrűség értéke?",
    alap: { t: [["réz", "8900 kg/m³", "1 m³ réz tömege 8900 kg"], ["alumínium", "2,7 g/cm³", "1 cm³ alumínium tömege 2,7 g"]] },
    uj: () => ({ t: pickN(ANYAG_KG, 2).map(([n, r], i) => (i ? [n, `${f(r / 1000, 3)} g/cm³`, `1 cm³ ${n} tömege ${f(r / 1000, 3)} g`] : [n, `${f(r, 0)} kg/m³`, `1 m³ ${n} tömege ${f(r, 0)} kg`])) }),
    szoveg: p => `Mit jelentenek a következő adatok? Fogalmazd meg a minta alapján! Minta: ρ(arany) = 19 300 kg/m³ – 1 m³ arany tömege 19 300 kg.<ul>${p.t.map((x, i) => `<li>${betu(i)} ρ(${x[0]}) = ${x[1]} –</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["Hogyan olvasd ki?", "A mértékegység elárulja: a <b>tört vonal fölött</b> a tömeg egysége (kg vagy g), <b>alatta</b> a térfogaté (m³ vagy cm³). Tehát „1 térfogategység anyag tömege ennyi”."]]
        .concat(p.t.map((x, i) => [`${betu(i)} ${x[0]}`, `${x[1]} → <b>${x[2]}</b>.`])),
      valasz: p.t.map((x, i) => `${betu(i)} ${x[2]}.`).join(" "),
      miert: "A sűrűség az anyagra jellemző, nem a testre: egy kis és egy nagy vasdarab sűrűsége ugyanakkora.",
    }),
  },

  24: {
    tipus: "Sűrűség átváltása (g/cm³ ↔ kg/m³)",
    alap: { gcm: [8.9, 0.8, 19.3], kgm: [2500, 920, 1260] },
    uj: () => ({ gcm: pickN([0.5, 0.7, 0.9, 1.03, 2.5, 2.7, 7.8, 8.9, 10.5, 11.3, 13.6, 19.3], 3), kgm: pickN([250, 500, 750, 900, 1000, 1260, 2300, 2700, 7900, 8900, 11300], 3) }),
    szoveg: p => `Alakítsd át a sűrűségeket! (1 g/cm³ = 1000 kg/m³)` + table([0, 1, 2].map(i => [`${betu(i)} ${f(p.gcm[i], 3)} g/cm³ =`, "______ kg/m³", `${betu(i + 3)} ${f(p.kgm[i], 0)} kg/m³ =`, "______ g/cm³"])),
    megoldas: p => ({
      lepesek: [
        ["Miért 1000?", "1 g/cm³: 1 cm³ anyag 1 g. Egy m³-ben 1 000 000 cm³ van, az 1 000 000 g = 1000 kg. Tehát <b>1 g/cm³ = 1000 kg/m³</b>."],
        ["g/cm³ → kg/m³: · 1000", p.gcm.map((v, i) => `${betu(i)} ${f(v, 3)} · 1000 = <b>${f(v * 1000, 0)} kg/m³</b>`).join("<br>")],
        ["kg/m³ → g/cm³: : 1000", p.kgm.map((v, i) => `${betu(i + 3)} ${f(v, 0)} : 1000 = <b>${f(v / 1000, 3)} g/cm³</b>`).join("<br>")],
      ],
      valasz: p.gcm.map((v, i) => `${betu(i)} ${f(v * 1000, 0)} kg/m³`).concat(p.kgm.map((v, i) => `${betu(i + 3)} ${f(v / 1000, 3)} g/cm³`)).join(" · "),
      miert: "Jó támpont: a víz sűrűsége 1 g/cm³ = 1000 kg/m³.",
    }),
    ell: p => p.gcm.map((v, i) => ({ c: `${betu(i)} ${f(v, 3)} g/cm³`, a: v * 1000, e: "kg/m³" })).concat(p.kgm.map((v, i) => ({ c: `${betu(i + 3)} ${f(v, 0)} kg/m³`, a: v / 1000, e: "g/cm³", tol: .0005 }))),
  },

  25: {
    tipus: "Sűrűség a méretekből és a tömegből – milyen anyag?",
    alap: { a: 5, b: 4, c: 2, anyag: "alumínium" },
    uj: () => ({ a: rnd(2, 8), b: rnd(2, 6), c: rnd(1, 4), anyag: pick(Object.keys(ANYAG)) }),
    szoveg: p => `Egy téglatest élei ${p.a} cm, ${p.b} cm és ${p.c} cm, tömege ${f(p.a * p.b * p.c * ANYAG[p.anyag], 1)} g. Számítsd ki a sűrűségét! A sűrűségtáblázat alapján milyen anyagból készülhetett?`,
    megoldas: p => { const V = p.a * p.b * p.c, r = ANYAG[p.anyag], m = V * r;
      return {
        adatok: [`a = ${p.a} cm, b = ${p.b} cm, c = ${p.c} cm`, `m = ${f(m, 1)} g`], keres: ["ρ = ?", "milyen anyag?"],
        lepesek: [
          ["1. Térfogat", `Téglatest: <span class="formula">V = a · b · c = ${p.a} · ${p.b} · ${p.c} = ${V} cm³</span>`],
          ["2. Sűrűség", `<span class="formula">ρ = m / V = ${f(m, 1)} g / ${V} cm³ = ${f(r, 2)} g/cm³</span> (= ${f(r * 1000, 0)} kg/m³)`],
          ["3. Keresés a táblázatban", `A ${f(r, 2)} g/cm³ sűrűség a(z) <b>${p.anyag}</b> sűrűsége.`],
        ],
        valasz: `ρ = <b>${f(r, 2)} g/cm³</b> → <b>${p.anyag}</b>`,
        miert: "A sűrűség az anyag „ujjlenyomata”: a test méretétől függetlenül ugyanakkora, ezért ebből lehet kitalálni, miből készült.",
      }; },
    ell: p => [{ c: "V", a: p.a * p.b * p.c, e: "cm³" }, { c: "ρ", a: ANYAG[p.anyag], e: "g/cm³" }],
  },

  26: {
    tipus: "Térfogat mérőhengerrel, majd sűrűség",
    alap: { targy: "Egy csavar", v1: 50, dv: 10, anyag: "vas (acél)" },
    uj: () => ({ targy: pick(["Egy csavar", "Egy kulcs", "Egy kavics", "Egy fémgolyó", "Egy érme-köteg", "Egy kis szobor"]), v1: rnd(4, 12) * 5, dv: rnd(2, 12) * 2, anyag: pick(Object.keys(ANYAG)) }),
    szoveg: p => `${p.targy} tömege ${f(p.dv * ANYAG[p.anyag], 1)} g. A mérőhengerben levő víz térfogata ${p.v1} cm³, a test belemerítése után ${p.v1 + p.dv} cm³. Mekkora a test térfogata és sűrűsége? Milyen anyagból készülhetett?`,
    megoldas: p => { const r = ANYAG[p.anyag], m = p.dv * r;
      return {
        adatok: [`m = ${f(m, 1)} g`, `V₁ = ${p.v1} cm³`, `V₂ = ${p.v1 + p.dv} cm³`], keres: ["V = ?", "ρ = ?"],
        lepesek: [
          ["1. Térfogat", `A víz annyival emelkedik, amekkora a test térfogata: <span class="formula">V = V₂ − V₁ = ${p.v1 + p.dv} − ${p.v1} = ${p.dv} cm³</span>`],
          ["2. Sűrűség", `<span class="formula">ρ = m / V = ${f(m, 1)} g / ${p.dv} cm³ = ${f(r, 2)} g/cm³</span>`],
          ["3. Melyik anyag?", `A táblázat szerint: <b>${p.anyag}</b>.`],
        ],
        valasz: `V = <b>${p.dv} cm³</b> · ρ = <b>${f(r, 2)} g/cm³</b> → ${p.anyag}`,
        miert: "Szabálytalan alakú test térfogatát nem tudjuk vonalzóval megmérni – a kiszorított víz térfogata viszont pontosan megegyezik vele.",
      }; },
    ell: p => [{ c: "V", a: p.dv, e: "cm³" }, { c: "ρ", a: ANYAG[p.anyag], e: "g/cm³" }],
  },

  27: {
    tipus: "Tömeg a sűrűségből (m = ρ · V)",
    alap: { fi: 1, V: 6.5 },
    uj: () => ({ fi: rnd(0, FOLYADEK.length - 1), V: rnd(15, 95) / 10 }),
    szoveg: p => { const [n, r, au] = FOLYADEK[p.fi]; return `Egy ${au} tartályában ${f(p.V, 1)} m³ ${n} van. A(z) ${n} sűrűsége ${r} kg/m³. Mekkora a tartályban levő ${n} tömege?`; },
    megoldas: p => { const [n, r] = FOLYADEK[p.fi], m = r * p.V;
      return {
        adatok: [`V = ${f(p.V, 1)} m³`, `ρ = ${r} kg/m³`], keres: ["m = ?"],
        lepesek: [
          ["A képlet", `ρ = m / V-ből: <span class="formula">m = ρ · V</span>`],
          ["Behelyettesítés", `Az egységek illenek egymáshoz (kg/m³ · m³ = kg): <span class="formula">m = ${r} kg/m³ · ${f(p.V, 1)} m³ = ${f(m, 1)} kg</span>`],
        ],
        valasz: `m = <b>${f(m, 1)} kg</b> ≈ ${f(m / 1000, 2)} t`,
        miert: `Józan ész: 1 m³ ${n} kb. ${r} kg, a tartályban ${f(p.V, 1)}-szer ennyi van.`,
      }; },
    ell: p => [{ c: "m", a: FOLYADEK[p.fi][1] * p.V, e: "kg" }],
  },

  28: {
    tipus: "Térfogat a sűrűségből (V = m / ρ)",
    alap: { m: 23, anyag: ["beton", 2300, "betonnak"] },
    uj: () => ({ m: rnd(1, 9), anyag: pick([["vas", 7800, "vasnak"], ["alumínium", 2700, "alumíniumnak"], ["réz", 8900, "réznek"], ["ólom", 11300, "ólomnak"], ["beton", 2300, "betonnak"], ["fenyőfa", 500, "fenyőfának"]]) }),
    szoveg: p => `Egy építkezésre ${p.m} tonna ${p.anyag[0]} érkezik. Mekkora a térfogata? (ρ = ${p.anyag[1]} kg/m³)`,
    megoldas: p => { const kg = p.m * 1000, V = kg / p.anyag[1];
      return {
        adatok: [`m = ${p.m} t`, `ρ = ${p.anyag[1]} kg/m³`], keres: ["V = ?"],
        lepesek: [
          ["1. Átváltás", `<span class="formula">m = ${p.m} t = ${kg} kg</span>`],
          ["2. A képlet", `ρ = m / V-ből: <span class="formula">V = m / ρ</span>`],
          ["3. Számolás", `<span class="formula">V = ${kg} kg / ${p.anyag[1]} kg/m³ ≈ ${f(V, 3)} m³</span>`],
        ],
        valasz: `V ≈ <b>${f(V, 3)} m³</b>`,
        miert: `Ha az anyag sűrűsége nagy (pl. vas), akkor sok tömeg kis helyen elfér – ${p.m} t is csak ${f(V, 2)} m³.`,
      }; },
    ell: p => [{ c: "V", a: p.m * 1000 / p.anyag[1], e: "m³", tol: .005 }],
  },

  29: {
    tipus: "Két anyag összehasonlítása sűrűség alapján",
    alap: { a: ["tengervíz", 1030], b: ["benzin", 750], V: 2, m: 3 },
    uj: () => { const [a, b] = pickN([["víz", 1000], ["jég", 900], ["olaj", 900], ["benzin", 750], ["tengervíz", 1030], ["alumínium", 2700], ["vas", 7800]], 2); return { a, b, V: rnd(1, 3), m: rnd(1, 5) }; },
    szoveg: p => `Hasonlítsd össze! (ρ(${p.a[0]}) = ${p.a[1]} kg/m³, ρ(${p.b[0]}) = ${p.b[1]} kg/m³) a) Mekkora ${p.V} m³ ${p.a[0]} és ${p.V} m³ ${p.b[0]} tömege? b) Melyiknek nagyobb a térfogata: ${p.m} kg ${p.a[0]} vagy ${p.m} kg ${p.b[0]}?`,
    megoldas: p => { const Va = p.m / (p.a[1] / 1000), Vb = p.m / (p.b[1] / 1000), nagyobb = Va > Vb ? p.a[0] : p.b[0];
      return {
        lepesek: [
          ["a) Azonos térfogat", `m = ρ · V: ${p.a[0]}: ${p.a[1]} · ${p.V} = <b>${p.a[1] * p.V} kg</b> · ${p.b[0]}: ${p.b[1]} · ${p.V} = <b>${p.b[1] * p.V} kg</b>`],
          ["b) Azonos tömeg", `Váltsunk kg/dm³-re (: 1000), így literben kapjuk: V = m / ρ. ${p.a[0]}: ${p.m} : ${f(p.a[1] / 1000, 3)} ≈ <b>${f(Va, 2)} dm³</b> · ${p.b[0]}: ${p.m} : ${f(p.b[1] / 1000, 3)} ≈ <b>${f(Vb, 2)} dm³</b>`],
        ],
        valasz: `a) ${p.a[1] * p.V} kg és ${p.b[1] * p.V} kg · b) a(z) ${p.m} kg <b>${nagyobb}</b> térfogata nagyobb.`,
        miert: "Ugyanakkora tömegnél a <b>kisebb sűrűségű</b> anyag foglal több helyet. (Ezért reped szét a megfagyó víz az üvegben: a jég több helyet kér.)",
      }; },
    ell: p => [{ c: `${p.V} m³ ${p.a[0]}`, a: p.a[1] * p.V, e: "kg" }, { c: `${p.V} m³ ${p.b[0]}`, a: p.b[1] * p.V, e: "kg" }],
  },

  30: {
    tipus: "★ Belefér-e? (sűrűség és űrtartalom)",
    alap: { m: 3, L: 3, f: ["napraforgóolaj", 920] },
    uj: () => ({ m: rnd(2, 8) / 2 + 0.5, L: rnd(1, 5), f: pick([["étolaj", 900], ["benzin", 750], ["méz", 1400], ["tej", 1030], ["alkohol", 790]]) }),
    szoveg: p => `★ Belefér-e ${f(p.m)} kg ${p.f[0]} egy ${p.L} literes flakonba? (ρ = ${p.f[1]} kg/m³, 1 liter = 1 dm³) Ha nem, legfeljebb hány kg ${p.f[0]} fér bele?`,
    megoldas: p => { const r = p.f[1] / 1000, V = p.m / r, fer = V <= p.L + 1e-9;
      return {
        adatok: [`m = ${f(p.m)} kg`, `V(flakon) = ${p.L} l = ${p.L} dm³`, `ρ = ${p.f[1]} kg/m³`], keres: [`V(${p.f[0]}) = ?`, "belefér-e?"],
        lepesek: [
          ["1. Kényelmes egység", `${p.f[1]} kg/m³ = <b>${f(r, 3)} kg/dm³</b> (1 m³ = 1000 dm³) – így literben számolhatunk.`],
          ["2. A folyadék térfogata", `<span class="formula">V = m / ρ = ${f(p.m)} kg / ${f(r, 3)} kg/dm³ ≈ ${f(V, 2)} dm³</span>`],
          ["3. Összehasonlítás", `${f(V, 2)} l ${fer ? "≤" : ">"} ${p.L} l → ${fer ? "<b>belefér</b>" : "<b>nem fér bele</b>"}.`],
        ].concat(fer ? [] : [["4. Mennyi fér bele?", `<span class="formula">m = ρ · V = ${f(r, 3)} kg/dm³ · ${p.L} dm³ = ${f(r * p.L, 2)} kg</span>`]]),
        valasz: fer ? `Igen, belefér (${f(V, 2)} l ≤ ${p.L} l).` : `Nem fér bele (${f(V, 2)} l kellene). Legfeljebb <b>${f(r * p.L, 2)} kg</b> fér bele.`,
        miert: p.f[1] < 1000 ? `A(z) ${p.f[0]} kisebb sűrűségű a víznél, ezért 1 kg-ja <b>több mint 1 liter</b> helyet foglal.` : `A(z) ${p.f[0]} nagyobb sűrűségű a víznél, ezért 1 kg-ja <b>kevesebb mint 1 liter</b>.`,
      }; },
    ell: p => [{ c: "a folyadék térfogata", a: p.m / (p.f[1] / 1000), e: "dm³", tol: .01 }],
  },

  /* ================= F) A kölcsönhatás ================= */
  31: {
    tipus: "Statikus vagy dinamikus hatás?",
    alap: { h: SD.slice(0, 5) },
    uj: () => ({ h: pickN(SD, 5) }),
    szoveg: p => `Statikus (S) vagy dinamikus (D) a kölcsönhatás hatása? Van, ahol mindkettő igaz.<ul>${p.h.map((x, i) => `<li>${betu(i)} ${x[0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["A két kérdés", "<b>Megváltozott a test alakja?</b> → statikus hatás (S). <b>Megváltozott a mozgásállapota</b> (elindult, megállt, gyorsult, lassult, irányt váltott)? → dinamikus hatás (D)."]]
        .concat(p.h.map((x, i) => [`${betu(i)}`, `${x[0]} → <b>${x[1]}</b>`])),
      valasz: p.h.map((x, i) => `${betu(i)} ${x[1]}`).join(" · "),
      miert: "Egy hatásnak lehet egyszerre mindkét következménye: a falnak csapódó labda behorpad (S) és visszapattan (D).",
    }),
  },

  32: {
    tipus: "Kölcsönhatás érintkezés nélkül",
    szoveg: () => `Gyűjts két példát olyan kölcsönhatásra, amelyben a két test nem ér egymáshoz! Mindkettőnél írd le, mi változik meg (az alak vagy a mozgásállapot).`,
    megoldas: () => ({
      lepesek: [["Mire figyelj?", "Olyan példát keress, ahol a két test <b>nem ér egymáshoz</b>, mégis hatnak egymásra."]],
      valasz: "Például: a mágnes vonzza a vasszöget · a Föld vonzza a leeső almát · két mágnes taszítja egymást · a megdörzsölt léggömb magához vonzza a hajszálakat.",
      miert: "Ezeket „mezők” közvetítik: mágneses mező, gravitációs mező, elektromos mező – erről a későbbi években még sokat tanulsz.",
    }),
  },

  /* ========== 41–54: a tanárnő által küldött munkafüzeti feladattípusok alapján, átdolgozva ========== */
  41: {
    tipus: "Tömegek összehasonlítása különböző mértékegységekben",
    alap: { t: [[305, "dkg"], [3, "kg"], [3040, "g"], [0.031, "q"]] },
    uj: () => { const b = rnd(2, 9), kgs = shuffle([b, b + 0.05, b + 0.04, b + 0.1]), us = shuffle(["kg", "dkg", "g", "q"]);
      return { t: us.map((u, i) => [+(kgs[i] / TOMEG_EGYS[u]).toFixed(6), u]) }; },
    szoveg: p => `Négy csomag tömegét különböző mértékegységben írták rá a címkére: ${p.t.map(([v, u], i) => `<b>${"ABCD"[i]}</b>: ${f(v, 4)} ${u}`).join(", ")}. Melyik a legnehezebb és melyik a legkönnyebb? Állítsd a csomagokat tömegük szerint növekvő sorrendbe!`,
    megoldas: p => { const kg = p.t.map(([v, u], i) => [v * TOMEG_EGYS[u], "ABCD"[i]]), sor = kg.slice().sort((a, b) => a[0] - b[0]);
      return {
        lepesek: [
          ["1. Közös mértékegység", "Csak azonos mértékegységben lehet összehasonlítani – váltsunk mindent kilogrammba! (1 q = 100 kg, 1 dkg = 0,01 kg, 1 g = 0,001 kg)"],
          ["2. Átváltás", p.t.map(([v, u], i) => `${"ABCD"[i]}: ${f(v, 4)} ${u} = <b>${f(kg[i][0], 4)} kg</b>`).join("<br>")],
          ["3. Sorrend", sor.map(([v, b]) => `${b} (${f(v, 4)} kg)`).join(" &lt; ")],
        ],
        valasz: `${sor.map(([, b]) => b).join(" &lt; ")} · legkönnyebb: <b>${sor[0][1]}</b>, legnehezebb: <b>${sor[3][1]}</b>`,
        miert: "A nagyobb szám nem jelent nagyobb tömeget! A 3040 g számja sokkal nagyobb, mint a 3 kg-é, a tömegük mégis majdnem ugyanannyi.",
      }; },
  },

  42: {
    tipus: "Hányszor nagyobb a tömege?",
    alap: { par: 0 },
    uj: () => ({ par: rnd(0, HANYSZOR.length - 1) }),
    szoveg: p => { const [a, av, au, b, bv, bu] = HANYSZOR[p.par]; return `${cap(a)} tömege kb. ${f(av, 3)} ${au}, ${b} kb. ${f(bv, 3)} ${bu}. Hányszor nagyobb az előbbi tömege az utóbbiénál?`; },
    megoldas: p => { const [a, av, au, b, bv, bu] = HANYSZOR[p.par], A = av * TOMEG_EGYS[au], B = bv * TOMEG_EGYS[bu], k = A / B;
      return {
        adatok: [`${a}: ${f(av, 3)} ${au}`, `${b}: ${f(bv, 3)} ${bu}`], keres: ["hányszor nagyobb?"],
        lepesek: [
          ["1. Azonos mértékegység", `${f(av, 3)} ${au} = <b>${f(A < 1 ? A * 1000 : A, 3)} ${A < 1 ? "g" : "kg"}</b> · ${f(bv, 3)} ${bu} = <b>${f(A < 1 ? B * 1000 : B, 4)} ${A < 1 ? "g" : "kg"}</b>`],
          ["2. Osztás", `<span class="formula">${f(A < 1 ? A * 1000 : A, 3)} : ${f(A < 1 ? B * 1000 : B, 4)} = ${f(k, 1)}</span>`],
        ],
        valasz: `Kb. <b>${f(k, 1)}-szer</b> nagyobb.`,
        miert: "Hányadost csak azonos mértékegységben megadott mennyiségekből szabad számolni – különben értelmetlen számot kapunk.",
      }; },
    ell: p => { const [, av, au, , bv, bu] = HANYSZOR[p.par]; return [{ c: "hányszor", a: av * TOMEG_EGYS[au] / (bv * TOMEG_EGYS[bu]), e: "×", tol: .1 }]; },
  },

  43: {
    tipus: "Nagyon kicsi tömeg mérése sok darabból",
    alap: { i: 0, db: 200 },
    uj: () => ({ i: rnd(0, APROK.length - 1), db: pick([50, 100, 200, 250, 500]) }),
    szoveg: p => { const [mi, mg] = APROK[p.i]; return `Egyetlen ${mi} olyan könnyű, hogy a konyhai mérleg nem mutatja ki a tömegét. Ezért ${p.db} darabot tettek a mérlegre egyszerre, így ${f(mg * p.db / 1000, 3)} g-ot mértek. Mekkora egy ${mi} tömege grammban és milligrammban?`; },
    megoldas: p => { const [mi, mg] = APROK[p.i], g = mg * p.db / 1000;
      return {
        adatok: [`${p.db} db tömege: ${f(g, 3)} g`], keres: [`1 ${mi} tömege`],
        lepesek: [
          ["1. Egy darab", `Ha egyformák, a tömeget elosztjuk a darabszámmal: <span class="formula">${f(g, 3)} g : ${p.db} = ${f(mg / 1000, 4)} g</span>`],
          ["2. Milligrammban", `1 g = 1000 mg, ezért <span class="formula">${f(mg / 1000, 4)} g = ${f(mg, 2)} mg</span>`],
        ],
        valasz: `Egy ${mi} tömege kb. <b>${f(mg / 1000, 4)} g = ${f(mg, 2)} mg</b>.`,
        miert: "Ugyanezt a fogást használtuk a vízcsepp térfogatánál is: ha egy darab túl kicsi a méréshez, sokat mérünk egyszerre, és osztunk. Így a mérési hiba is kisebb lesz.",
      }; },
    ell: p => [{ c: "egy darab", a: APROK[p.i][1], e: "mg", tol: .01 }],
  },

  44: {
    tipus: "Tömegegységek táblázata",
    alap: { sorok: [[2500, "g"], [0.4, "t"], [75, "dkg"]] },
    uj: () => ({ sorok: pickN(["mg", "g", "dkg", "kg", "q", "t"], 3).map(u => [pick({ mg: [5000, 25000, 800000], g: [150, 2500, 40], dkg: [75, 12, 340], kg: [3, 45, 0.8], q: [2, 0.5, 12], t: [0.4, 3, 1.2] }[u]), u]) }),
    szoveg: p => `Másold le és töltsd ki a táblázatot! Minden sorban ugyanaz a tömeg áll, csak más mértékegységben.` +
      table([TABLA_EGYS].concat(p.sorok.map(([v, u]) => TABLA_EGYS.map(x => (x === u ? f(v, 4) : ""))))),
    megoldas: p => ({
      lepesek: [
        ["A lépcső", "mg → g → dkg → kg → q → t. A szomszédos egységek között: 1 g = 1000 mg, 1 dkg = 10 g, 1 kg = 100 dkg, 1 q = 100 kg, 1 t = 10 q. Nagyobb egységre váltva osztunk, kisebbre váltva szorzunk."],
        ["A kitöltött táblázat", table([TABLA_EGYS].concat(p.sorok.map(([v, u]) => { const kg = v * TOMEG_EGYS[u]; return TABLA_EGYS.map(x => f(kg / TOMEG_EGYS[x], 6)); })))],
      ],
      valasz: p.sorok.map(([v, u], i) => `${i + 1}. sor: ${f(v * TOMEG_EGYS[u], 6)} kg`).join(" · "),
      miert: "Ellenőrzés: egy sorban balról jobbra haladva a számok mindig csökkennek (nagyobb egységben kevesebb kell belőle).",
    }),
    ell: p => p.sorok.map(([v, u], i) => ({ c: `${i + 1}. sor kg-ban`, a: v * TOMEG_EGYS[u], e: "kg", tol: .00001 })),
  },

  45: {
    tipus: "Sűrűség kiszámítása (logikus következtetéssel és képlettel)",
    alap: { i: 0, V: 4 },
    uj: () => ({ i: rnd(0, NAGY_TEST.length - 1), V: pick([2, 3, 4, 5, 8, 10, 20, 50]) }),
    szoveg: p => { const [hol, anyag, r, e] = NAGY_TEST[p.i]; return `${hol} ${p.V} m³ ${anyag} van, ennek tömege ${f(r * p.V / TOMEG_EGYS[e], 3)} ${e}. Mekkora a sűrűsége? Oldd meg kétféleképpen: logikus következtetéssel és a képlettel is!`; },
    megoldas: p => { const [, anyag, r, e] = NAGY_TEST[p.i], m = r * p.V / TOMEG_EGYS[e], kg = r * p.V;
      return {
        adatok: [`V = ${p.V} m³`, `m = ${f(m, 3)} ${e} = ${f(kg, 2)} kg`], keres: ["ρ = ?"],
        lepesek: [
          ["1. Logikus következtetéssel", `${p.V} m³ ${anyag} tömege ${f(kg, 2)} kg. Akkor 1 m³ tömege ennek a ${p.V}-ed része: ${f(kg, 2)} kg : ${p.V} = <b>${f(r, 2)} kg</b>. A sűrűség éppen 1 m³ tömege.`],
          ["2. Képlettel", `<span class="formula">ρ = m / V = ${f(kg, 2)} kg / ${p.V} m³ = ${f(r, 2)} kg/m³</span>`],
        ],
        valasz: `ρ = <b>${f(r, 2)} kg/m³</b>`,
        miert: `Előbb a tömeget kilogrammba váltjuk (${e === "t" ? "1 t = 1000 kg" : e === "q" ? "1 q = 100 kg" : "kg-ban van"}), hogy kg/m³-ben kapjuk a sűrűséget.`,
      }; },
    ell: p => [{ c: "ρ", a: NAGY_TEST[p.i][2], e: "kg/m³", tol: .01 }],
  },

  46: {
    tipus: "Tömeg kiszámítása (cm³ → m³ átváltással)",
    alap: { i: 0 },
    uj: () => ({ i: rnd(0, KIS_TEST.length - 1) }),
    szoveg: p => { const [t, V, r] = KIS_TEST[p.i]; return `${t} térfogata ${f(V, 0)} cm³, az anyagának sűrűsége ${f(r, 0)} kg/m³. Mekkora a tömege?`; },
    megoldas: p => { const [, V, r] = KIS_TEST[p.i], m3 = V / 1e6, m = r * m3;
      return {
        adatok: [`V = ${f(V, 0)} cm³`, `ρ = ${f(r, 0)} kg/m³`], keres: ["m = ?"],
        lepesek: [
          ["1. Átváltás", `1 m³ = 1 000 000 cm³, ezért <span class="formula">V = ${f(V, 0)} cm³ = ${f(m3, 6)} m³</span>`],
          ["2. A képlet", `ρ = m / V-ből: <span class="formula">m = ρ · V</span>`],
          ["3. Számolás", `<span class="formula">m = ${f(r, 0)} kg/m³ · ${f(m3, 6)} m³ = ${f(m, 3)} kg</span>`],
        ],
        valasz: `m = <b>${f(m, 3)} kg</b> (${f(m * 1000, 1)} g)`,
        miert: `Másik út: ${f(r, 0)} kg/m³ = ${f(r / 1000, 3)} g/cm³, így m = ${f(r / 1000, 3)} g/cm³ · ${f(V, 0)} cm³ = ${f(m * 1000, 1)} g – ugyanaz, átváltás nélkül.`,
      }; },
    ell: p => [{ c: "m", a: KIS_TEST[p.i][2] * KIS_TEST[p.i][1] / 1e6, e: "kg", tol: .001 }],
  },

  47: {
    tipus: "Térfogat literben – belefér-e az edénybe?",
    alap: { i: 0 },
    uj: () => ({ i: rnd(0, BELEFER.length - 1) }),
    szoveg: p => { const [mi, m, r, ed] = BELEFER[p.i]; return `Belefér-e ${f(m, 2)} kg ${mi} egy ${f(ed, 2)} literes edénybe? (ρ = ${f(r, 0)} kg/m³) Számítsd ki, mekkora a térfogata literben!`; },
    megoldas: p => { const [mi, m, r, ed] = BELEFER[p.i], V = m / r, L = V * 1000, ok = L <= ed;
      return {
        adatok: [`m = ${f(m, 2)} kg`, `ρ = ${f(r, 0)} kg/m³`, `edény: ${f(ed, 2)} l`], keres: ["V = ? (liter)"],
        lepesek: [
          ["1. A képlet", "ρ = m / V-ből: <span class=\"formula\">V = m / ρ</span>"],
          ["2. Számolás", `<span class="formula">V = ${f(m, 2)} kg / ${f(r, 0)} kg/m³ = ${f(V, 6)} m³</span>`],
          ["3. Literbe", `1 m³ = 1000 dm³ = 1000 l, ezért <span class="formula">V = ${f(V, 6)} · 1000 l ≈ ${f(L, 3)} l</span>`],
          ["4. Összehasonlítás", `${f(L, 3)} l ${ok ? "≤" : ">"} ${f(ed, 2)} l`],
        ],
        valasz: ok ? `<b>Igen</b>, belefér: ${f(L, 3)} l nem több ${f(ed, 2)} l-nél.` : `<b>Nem</b> fér bele: ${f(L, 3)} l több, mint ${f(ed, 2)} l.`,
        miert: `${cap(az(mi))} ${mi} ${r > 1000 ? "sűrűbb a víznél, ezért 1 kg-ja kevesebb mint 1 liter" : r < 1000 ? "ritkább a víznél, ezért 1 kg-ja több mint 1 liter" : "sűrűsége a vízéhez közeli"} – ezt érdemes fejben előre megbecsülni.`,
      }; },
    ell: p => { const [, m, r] = BELEFER[p.i]; return [{ c: "V", a: m / r * 1000, e: "l", tol: .005 }]; },
  },

  48: {
    tipus: "Folyadék tömege hektoliterből (kg/l)",
    alap: { i: 0, V: 25 },
    uj: () => ({ i: rnd(0, HEKTO.length - 1), V: pick([4, 6, 8, 12, 15, 20, 25, 40]) }),
    szoveg: p => { const [hol, mi, r] = HEKTO[p.i]; return `${hol} ${p.V} hl ${mi} van. A ${mi} sűrűsége ${f(r, 2)} kg/l. Mekkora a tömege kilogrammban és tonnában?`; },
    megoldas: p => { const [, mi, r] = HEKTO[p.i], L = p.V * 100, m = L * r;
      return {
        adatok: [`V = ${p.V} hl`, `ρ = ${f(r, 2)} kg/l`], keres: ["m = ?"],
        lepesek: [
          ["1. Átváltás literbe", `1 hl (hektoliter) = 100 l, ezért <span class="formula">V = ${p.V} hl = ${L} l</span>`],
          ["2. Mit jelent a kg/l?", `${f(r, 2)} kg/l azt jelenti, hogy 1 liter ${mi} tömege ${f(r, 2)} kg.`],
          ["3. Számolás", `<span class="formula">m = ρ · V = ${f(r, 2)} kg/l · ${L} l = ${f(m, 1)} kg = ${f(m / 1000, 3)} t</span>`],
        ],
        valasz: `m = <b>${f(m, 1)} kg</b> ≈ ${f(m / 1000, 3)} t`,
        miert: "Ha a sűrűség kg/l-ben adott, a térfogatot literben kell behelyettesíteni – így nem kell m³-be váltani.",
      }; },
    ell: p => [{ c: "m", a: p.V * 100 * HEKTO[p.i][2], e: "kg", tol: .5 }],
  },

  49: {
    tipus: "Tömör vagy üreges? (sűrűség-összehasonlítás)",
    alap: { a: 0, V: 50, ureg: 10 },
    uj: () => { const V = rnd(4, 12) * 5; return { a: rnd(0, GOLYO.length - 1), V, ureg: pick([0, 0, rnd(1, V / 5)]) }; },
    szoveg: p => { const [nev, anyag, r] = GOLYO[p.a], m = (p.V - p.ureg) * r; return `Egy ${nev} tömege ${f(m, 1)} g. Mérőhengerrel megmérték a térfogatát is: ${p.V} cm³. ${cap(az(anyag))} ${anyag} sűrűsége ${f(r, 1)} g/cm³. Tömör-e a golyó, vagy üreg van benne? ★ Ha üreges, mekkora az üreg térfogata?`; },
    megoldas: p => { const [, anyag, r] = GOLYO[p.a], m = (p.V - p.ureg) * r, rm = m / p.V, tomor = !p.ureg;
      return {
        adatok: [`m = ${f(m, 1)} g`, `V = ${p.V} cm³`, `ρ(${anyag}) = ${f(r, 1)} g/cm³`], keres: ["tömör-e?"],
        lepesek: [
          ["1. A golyó (átlagos) sűrűsége", `<span class="formula">ρ = m / V = ${f(m, 1)} g / ${p.V} cm³ = ${f(rm, 2)} g/cm³</span>`],
          ["2. Összehasonlítás", tomor ? `${f(rm, 2)} g/cm³ = ${f(r, 1)} g/cm³ – megegyezik az anyag sűrűségével.` : `${f(rm, 2)} g/cm³ &lt; ${f(r, 1)} g/cm³ – kisebb, mint ${az(anyag)} ${anyag} sűrűsége, tehát a golyóban levegő (üreg) is van.`],
        ].concat(tomor ? [] : [["★ 3. Az üreg térfogata", `Ennyi tömegű tömör ${anyag} térfogata: <span class="formula">V(${anyag}) = m / ρ = ${f(m, 1)} / ${f(r, 1)} = ${f(p.V - p.ureg, 1)} cm³</span>. Az üreg: <span class="formula">${p.V} − ${f(p.V - p.ureg, 1)} = ${f(p.ureg, 1)} cm³</span>`]]),
        valasz: tomor ? "A golyó <b>tömör</b>." : `A golyó <b>üreges</b>; az üreg térfogata <b>${f(p.ureg, 1)} cm³</b>.`,
        miert: "Ha a test átlagos sűrűsége kisebb, mint az anyagáé, akkor a testben valami kisebb sűrűségű is van – például levegővel teli üreg.",
      }; },
    ell: p => { const r = GOLYO[p.a][2]; return [{ c: "a golyó sűrűsége", a: (p.V - p.ureg) * r / p.V, e: "g/cm³", tol: .01 }]; },
  },

  50: {
    tipus: "★ Ismeretlen folyadék sűrűsége (edény + folyadék)",
    alap: { ures: 250, V: 0.5, fi: 0 },
    uj: () => ({ ures: rnd(15, 45) * 10, V: pick([0.25, 0.5, 0.75, 1, 1.5]), fi: rnd(0, ISMERETLEN.length - 1) }),
    szoveg: p => `★ Egy üres üvegkancsó tömege ${p.ures} g, és pontosan ${f(p.V, 2)} liter fér bele. Ha színültig töltjük egy ismeretlen folyadékkal, a tömege ${f(p.ures + ISMERETLEN[p.fi][1] * p.V * 1000, 1)} g lesz. Mekkora a folyadék sűrűsége? A sűrűségtáblázat alapján mi lehet ez a folyadék?`,
    megoldas: p => { const [mi, r] = ISMERETLEN[p.fi], V = p.V * 1000, m = r * V;
      return {
        adatok: [`üres kancsó: ${p.ures} g`, `teli kancsó: ${f(p.ures + m, 1)} g`, `V = ${f(p.V, 2)} l`], keres: ["ρ = ?"],
        lepesek: [
          ["1. A folyadék tömege", `A kancsó tömegét le kell vonni: <span class="formula">m = ${f(p.ures + m, 1)} g − ${p.ures} g = ${f(m, 1)} g</span>`],
          ["2. A térfogat cm³-ben", `1 l = 1000 cm³, ezért <span class="formula">V = ${f(p.V, 2)} l = ${f(V, 0)} cm³</span>`],
          ["3. Sűrűség", `<span class="formula">ρ = ${f(m, 1)} g / ${f(V, 0)} cm³ = ${f(r, 2)} g/cm³</span>`],
        ],
        valasz: `ρ = <b>${f(r, 2)} g/cm³</b> = ${f(r * 1000, 0)} kg/m³ – valószínűleg <b>${mi}</b>.`,
        miert: "A leggyakoribb hiba, hogy a kancsó tömegét is beleszámítják a folyadékéba. Mindig csak annak a tömegét és térfogatát osszuk egymással, aminek a sűrűségét keressük!",
      }; },
    ell: p => [{ c: "ρ", a: ISMERETLEN[p.fi][1], e: "g/cm³", tol: .01 }],
  },

  51: {
    tipus: "★ Keverék átlagos sűrűsége",
    alap: { V1: 200, V2: 300, k: 0 },
    uj: () => ({ V1: rnd(1, 6) * 50, V2: rnd(1, 6) * 50, k: rnd(0, KEVERHETO.length - 1) }),
    szoveg: p => { const [mit, r] = KEVERHETO[p.k]; return `★ Egy mérőhengerbe ${p.V1} cm³ vizet (1 g/cm³) és ${p.V2} cm³ ${mit} (${f(r, 2)} g/cm³) töltünk, majd összekeverjük. Mekkora a keverék átlagos sűrűsége? (Tegyük fel, hogy a térfogatok egyszerűen összeadódnak.)`; },
    megoldas: p => { const [, r] = KEVERHETO[p.k], m1 = p.V1, m2 = p.V2 * r, M = m1 + m2, V = p.V1 + p.V2;
      return {
        adatok: [`V₁ = ${p.V1} cm³ víz (1 g/cm³)`, `V₂ = ${p.V2} cm³ (${f(r, 2)} g/cm³)`], keres: ["ρ(keverék) = ?"],
        lepesek: [
          ["1. A két tömeg", `<span class="formula">m₁ = 1 g/cm³ · ${p.V1} cm³ = ${m1} g</span> · <span class="formula">m₂ = ${f(r, 2)} g/cm³ · ${p.V2} cm³ = ${f(m2, 1)} g</span>`],
          ["2. Összes tömeg és térfogat", `<span class="formula">m = ${f(M, 1)} g</span> · <span class="formula">V = ${V} cm³</span>`],
          ["3. Átlagos sűrűség", `<span class="formula">ρ = ${f(M, 1)} g / ${V} cm³ ≈ ${f(M / V, 3)} g/cm³</span>`],
        ],
        valasz: `ρ ≈ <b>${f(M / V, 3)} g/cm³</b>`,
        miert: "A keverék sűrűsége mindig a két összetevő sűrűsége közé esik – ahhoz van közelebb, amelyikből több van. (A valóságban víz és alkohol keverésekor a térfogat kicsit kisebb lesz az összegnél, ettől most eltekintünk.)",
      }; },
    ell: p => { const r = KEVERHETO[p.k][1]; return [{ c: "ρ", a: (p.V1 + p.V2 * r) / (p.V1 + p.V2), e: "g/cm³", tol: .005 }]; },
  },

  52: {
    tipus: "Sűrűség literből és tonnából – összehasonlítás a vízzel",
    alap: { r: 920, V: 2000 },
    uj: () => ({ r: pick([750, 790, 920, 1030, 1100, 1260, 1400]), V: pick([500, 1000, 1500, 2000, 2500, 4000]) }),
    szoveg: p => `Egy tartályban ${f(p.V, 0)} liter folyadék van, a tömege ${f(p.r * p.V / 1e6, 3)} t. Mekkora a folyadék sűrűsége kg/m³-ben? Hasonlítsd össze a víz sűrűségével (1000 kg/m³): melyik a sűrűbb, és mit jelent ez?`,
    megoldas: p => { const m = p.r * p.V / 1000, V = p.V / 1000, nagyobb = p.r > 1000;
      return {
        adatok: [`V = ${f(p.V, 0)} l`, `m = ${f(m / 1000, 3)} t`], keres: ["ρ = ?"],
        lepesek: [
          ["1. Átváltások", `<span class="formula">V = ${f(p.V, 0)} l = ${f(p.V, 0)} dm³ = ${f(V, 3)} m³</span> · <span class="formula">m = ${f(m / 1000, 3)} t = ${f(m, 1)} kg</span>`],
          ["2. Sűrűség", `<span class="formula">ρ = ${f(m, 1)} kg / ${f(V, 3)} m³ = ${f(p.r, 0)} kg/m³</span>`],
          ["3. Összehasonlítás", `${f(p.r, 0)} kg/m³ ${nagyobb ? "&gt;" : "&lt;"} 1000 kg/m³`],
        ],
        valasz: `ρ = <b>${f(p.r, 0)} kg/m³</b> – ${nagyobb ? "<b>sűrűbb</b> a víznél: 1 m³-e nehezebb, mint 1 m³ víz" : "<b>kisebb sűrűségű</b> a víznél: 1 m³-e könnyebb, mint 1 m³ víz"}.`,
        miert: "Az azonos térfogatú víz tömegével is összevethetjük: " + `${f(p.V, 0)} l víz ${f(p.V, 0)} kg lenne, a folyadék pedig ${f(m, 1)} kg.`,
      }; },
    ell: p => [{ c: "ρ", a: p.r, e: "kg/m³", tol: .5 }],
  },

  53: {
    tipus: "Példák a kölcsönhatás következményeire",
    alap: { k: [0, 2, 3] },
    uj: () => ({ k: pickN([0, 1, 2, 3, 4, 5, 6], 3).sort((a, b) => a - b) }),
    szoveg: p => `Írj egy-egy saját példát olyan kölcsönhatásra, amelyben…<ul>${p.k.map((k, i) => `<li>${betu(i)} ${KOVETK[k][0]}!</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["Mire figyelj?", "Minden kölcsönhatásban <b>két test</b> vesz részt. Nézd meg mindkettőt: megváltozott-e az <b>alakja</b> (statikus hatás), vagy a <b>mozgásállapota</b> – elindult, megállt, gyorsult, lassult, irányt váltott (dinamikus hatás)?"]]
        .concat(p.k.map((k, i) => [`${betu(i)} ${KOVETK[k][0]}`, KOVETK[k][1]])),
      valasz: "Sokféle jó válasz lehet – lásd a példákat a megoldásban.",
      miert: "A kölcsönhatás mindig kölcsönös: ha az egyik test hat a másikra, a másik is hat rá.",
    }),
  },

  54: {
    tipus: "Mit gondolsz? – a tehetetlenség a hétköznapokban",
    alap: { k: [5, 4, 6] },
    uj: () => ({ k: pickN([0, 1, 2, 3, 4, 5, 6, 7], 3) }),
    szoveg: p => `Magyarázd meg a tehetetlenség segítségével!<ul>${p.k.map((k, i) => `<li>${betu(i)} ${MIERT_TEH[k][0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["A kulcsmondat", "Minden test megtartja a mozgásállapotát (nyugalmát vagy egyenletes mozgását), amíg egy másik test hatása meg nem változtatja. Ez a <b>tehetetlenség</b>; mértéke a <b>tömeg</b>."]]
        .concat(p.k.map((k, i) => [`${betu(i)} ${MIERT_TEH[k][0]}`, MIERT_TEH[k][1]])),
      valasz: p.k.map((k, i) => `${betu(i)} ${MIERT_TEH[k][1]}`).join("<br>"),
      miert: "Minél nagyobb egy test tömege, annál nagyobb a tehetetlensége: annál nehezebb elindítani, megállítani vagy irányt változtatni vele.",
    }),
  },
};

/* ---------- a 41–54. feladat példatárai ---------- */
const HANYSZOR = [
  ["egy afrikai elefánt", 4.5, "t", "egy felnőtt emberé", 75, "kg"], ["egy kék bálna", 150, "t", "egy elefánté", 5, "t"],
  ["egy személyautó", 1.2, "t", "egy kerékpáré", 15, "kg"], ["egy megrakott teherautó", 12, "t", "egy személyautóé", 1500, "kg"],
  ["egy tégla", 3.5, "kg", "egy ceruzáé", 7, "g"], ["egy tyúktojás", 60, "g", "egy rizsszemé", 25, "mg"], ["egy barnamedve", 3, "q", "egy rókáé", 6, "kg"],
];
const APROK = [["rizsszem", 25], ["babszem", 500], ["gemkapocs", 450], ["gombostű", 120], ["borsószem", 200], ["kukoricaszem", 350]];
const TABLA_EGYS = ["mg", "g", "dkg", "kg", "q", "t"];
const NAGY_TEST = [["Egy tartálykocsiban", "gázolaj", 840, "q"], ["Egy teherautó platóján", "homok", 1600, "t"], ["Egy silóban", "búza", 750, "t"], ["Egy fatelep udvarán", "fenyődeszka", 500, "kg"], ["Egy tornaterem egyik sarkában", "levegő", 1.29, "kg"], ["Egy vasúti kocsiban", "kőszén", 1300, "t"]];
const KIS_TEST = [["Egy tégla", 2000, 1800], ["Egy parafa alátét-csomag", 500, 240], ["Egy tálcányi jégkocka", 300, 900], ["Egy alumíniumlábas", 400, 2700], ["Egy üvegpohár", 120, 2500], ["Egy tölgyfa deszka", 6000, 700]];
const BELEFER = [["méz", 1, 1400, 0.7], ["napraforgóolaj", 2, 920, 2], ["higany", 2, 13600, 0.2], ["tej", 2, 1030, 2], ["alkohol", 0.5, 790, 0.5], ["benzin", 35, 750, 50]];
const HEKTO = [["Egy szüreti kádban", "must", 1.08], ["Egy tejcsarnok hűtőtartályában", "tej", 1.03], ["Egy pince nagy hordójában", "bor", 0.99], ["Egy esővízgyűjtő tartályban", "víz", 1], ["Egy méhész tárolóedényeiben", "méz", 1.4]];
const GOLYO = [["rézgolyó", "réz", 8.9], ["alumíniumgolyó", "alumínium", 2.7], ["vasgolyó", "vas", 7.8], ["ólomgolyó", "ólom", 11.3]];
const ISMERETLEN = [["étolaj", 0.92], ["alkohol", 0.79], ["tej", 1.03], ["glicerin", 1.26], ["méz", 1.4]];
const KEVERHETO = [["alkoholt", 0.8], ["glicerint", 1.26], ["sűrű cukorszörpöt", 1.3]];
const KOVETK = [
  ["csak az egyik test alakja változik meg", "Pl. ujjunkkal megnyomjuk a gyurmát: a gyurma behorpad, az ujjunk alakja (lényegében) nem változik."],
  ["mindkét test alakja megváltozik", "Pl. két gyurmagolyót egymáshoz nyomunk: mindkettő belapul az érintkezésnél."],
  ["az egyik test alakja, a másiknak a mozgásállapota változik meg", "Pl. a labda a kapuhálóba vágódik: a háló kidudorodik (alakváltozás), a labda megáll (mozgásállapot-változás)."],
  ["mindkét test mozgásállapota megváltozik: az egyik elindul, a másik lelassul", "Pl. a guruló golyó nekiütközik egy álló golyónak: az álló elindul, a guruló lelassul."],
  ["egy test megáll", "Pl. a kapus elkapja a labdát: a labda megáll."],
  ["egy test mozgásának iránya változik meg", "Pl. a pingpongütő visszaüti a labdát: a labda visszafelé repül."],
  ["a testek nem érnek egymáshoz, mégis megváltozik az egyik mozgásállapota", "Pl. a mágnes magához húzza a gemkapcsot: a gemkapocs elindul a mágnes felé."],
];
const MIERT_TEH = [
  ["Miért gurul még egy darabig a kerékpár, ha abbahagyjuk a pedálozást?", "A kerékpár és a rajta ülő tehetetlensége miatt: megtartanák a mozgásállapotukat; a súrlódás és a légellenállás csak fokozatosan lassítja le őket."],
  ["Miért nehezebb meglökni a hintát, ha egy felnőtt ül benne, mint ha egy óvodás?", "A felnőttel együtt nagyobb a tömeg, vagyis nagyobb a tehetetlenség: nehezebb megváltoztatni a mozgásállapotát."],
  ["Mire való az autóban a biztonsági öv?", "Hirtelen fékezéskor az utas teste a tehetetlensége miatt tovább mozogna előre; az öv állítja meg."],
  ["Miért nyomódunk a busz oldalához, amikor élesen kanyarodik?", "A testünk a tehetetlensége miatt egyenesen haladna tovább, a busz viszont elfordul alattunk – így a kanyar külső oldala felé „csúszunk”."],
  ["Miért nem lehet egy megrakott teherautót egy pillanat alatt megállítani?", "Nagy a tömege, tehát nagy a tehetetlensége: hosszú idő (és hosszú fékút) kell a mozgásállapota megváltoztatásához."],
  ["Miért fut neki a távolugró, mielőtt elrugaszkodik?", "A nekifutással szerzett sebességét a tehetetlensége miatt az ugrás közben is megtartja, így messzebbre jut."],
  ["Miért löttyen ki a leves, ha a tányért hirtelen meglökjük?", "A tányér hirtelen elmozdul, a leves viszont a tehetetlensége miatt a helyén maradna – ezért a tányér pereme „kiszalad” alóla, és a leves kilöttyen."],
  ["Miért kell kapaszkodni a villamoson, amikor hirtelen elindul?", "A testünk a tehetetlensége miatt nyugalomban maradna, a villamos padlója viszont elindul a lábunk alatt – kapaszkodás nélkül hátraesnénk."],
];
function az(szo) { return /^[aáeéiíoóöőuúüű]/i.test(szo) ? "az" : "a"; }

function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
