/**
 * VIII. osztály · II. modul – a tanárnő feladatlapja (1–26.) és ismétlő feladatlapja (101–114.), 2026-11-25.
 * ---------------------------------------------------------------------------------------------------------
 * A feladatok SZÖVEGE a tanárnő anyagából van, szó szerint („Fizika VIII. osztály – II. modul · Feladatlap”,
 * „Ismétlő feladatlap: Halmazállapot-változások”); a megoldás az ő megoldókulcsa alapján, lépésekre bontva.
 * Az „Új változat” (uj) ugyanazt a feladattípust adja más számokkal.
 * Szerkezet: lásd vi-2-mozgas.js eleje.
 */
import { pick, f } from "./_helpers.js";

const LJEG = 330000, LP = 2260000, CVIZ = 4200;
const FELSO = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
/** 10 a k-adikon felső indexszel: tiz(6) → 10⁶ */
const tiz = k => "10" + String(k).split("").map(c => FELSO[c]).join("");
const sor = (...a) => a.map(([b, s]) => `${b} ${s}`).join("<br>");

/** Melegítési görbe: pontok [perc, °C]; a tengelyek beosztásával. */
function gorbe(pts, { tmax, tlep, ymin, ymax, ylep, cim = "idő (perc)", jel = [] }) {
  const W = 420, H = 230, L = 46, T = 14, R = 14, B = 34, w = W - L - R, h = H - T - B;
  const x = t => L + t / tmax * w, y = v => T + (ymax - v) / (ymax - ymin) * h;
  let g = "";
  for (let t = 0; t <= tmax; t += tlep) g += `<line x1="${x(t)}" y1="${T}" x2="${x(t)}" y2="${T + h}" stroke="#ddd"/><text x="${x(t)}" y="${T + h + 14}" text-anchor="middle">${t}</text>`;
  for (let v = ymin; v <= ymax; v += ylep) g += `<line x1="${L}" y1="${y(v)}" x2="${L + w}" y2="${y(v)}" stroke="${v === 0 ? "#111" : "#ddd"}"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
  const p = pts.map(([t, v]) => `${x(t)},${y(v)}`).join(" ");
  const j = jel.map(([t, v, s]) => `<rect x="${x(t) - 11}" y="${y(v) - 9}" width="22" height="16" fill="#eee" stroke="#111"/><text x="${x(t)}" y="${y(v) + 3}" text-anchor="middle" font-weight="700">${s}</text>`).join("");
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" style="max-width:420px">${g}
    <line x1="${L}" y1="${T}" x2="${L}" y2="${T + h}" stroke="#111"/><polyline points="${p}" fill="none" stroke="#c0392b" stroke-width="2.5"/>${j}
    <text x="${L - 6}" y="${T - 3}" text-anchor="end" font-weight="700">t (°C)</text><text x="${L + w}" y="${H - 4}" text-anchor="end" font-weight="700">${cim}</text></svg>`;
}

const LOMBIK = `<svg viewBox="0 0 300 130" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" style="max-width:300px">
  <text x="10" y="20" font-weight="700">1.</text><circle cx="75" cy="85" r="32" fill="none" stroke="#111"/><rect x="66" y="28" width="18" height="28" fill="#fff" stroke="#111"/>
  <ellipse cx="75" cy="20" rx="8" ry="10" fill="none" stroke="#111"/><path d="M50 108 Q75 100 100 108" stroke="#7fb3d5" stroke-width="5" fill="none"/>
  <line x1="30" y1="118" x2="120" y2="118" stroke="#111"/>
  <text x="160" y="20" font-weight="700">2.</text><circle cx="225" cy="85" r="32" fill="none" stroke="#111"/><circle cx="225" cy="85" r="26" fill="none" stroke="#111" stroke-dasharray="3 3"/>
  <rect x="216" y="28" width="18" height="28" fill="#fff" stroke="#111"/><line x1="180" y1="118" x2="270" y2="118" stroke="#111"/></svg>`;

export default {
  /* ---------- A) Halmazállapotok, olvadás és fagyás ---------- */
  1: {
    tipus: "A halmazállapot-változás megnevezése",
    alap: {},
    szoveg: () => "Nevezd meg a halmazállapot-változást! a) A jégcsap a napon csöpögni kezd. b) A tócsa vize télen befagy. c) A kiteregetett ruha megszárad. d) A hideg ablaküveg bepárásodik. e) A naftalingolyó elfogy a szekrényben. f) Hideg éjszaka után dér lepi a füvet.",
    megoldas: () => ({
      lepesek: [["Hogyan gondolkodj?", "Mindig nézd meg, milyen halmazállapotból milyenbe alakul az anyag: szilárd → folyékony, folyékony → gáz stb."],
        ["A megoldás", sor(["a)", "jég → víz: <b>olvadás</b>"], ["b)", "víz → jég: <b>fagyás</b>"], ["c)", "víz → vízgőz: <b>párolgás</b>"], ["d)", "vízgőz → víz: <b>lecsapódás</b>"], ["e)", "szilárd → gáz: <b>szublimáció</b>"], ["f)", "vízgőz → jég közvetlenül: <b>deszublimáció</b>"])]],
      valasz: "a) olvadás · b) fagyás · c) párolgás · d) lecsapódás · e) szublimáció · f) deszublimáció",
    }),
  },
  2: {
    tipus: "Olvadáspontok",
    alap: {},
    szoveg: () => "Olvadáspontok: jég 0 °C, higany −39 °C, ón 232 °C, ólom 327 °C, alumínium 660 °C, vas 1535 °C. a) Milyen halmazállapotú a higany −45 °C-on? b) Megolvasztható-e az ón egy vaslábasban? c) Milyen halmazállapotú az alumínium 680 °C-on? d) Mérhető-e Szibériában a −44 °C higanyos hőmérővel? Miért?",
    megoldas: () => ({
      lepesek: [["A szabály", "Az olvadáspont alatt az anyag szilárd, fölötte folyékony."],
        ["A megoldás", sor(["a)", "−45 °C &lt; −39 °C → <b>szilárd</b>"], ["b)", "<b>igen</b>, mert az ón olvadáspontja (232 °C) jóval kisebb a vasénál (1535 °C)"], ["c)", "680 °C &gt; 660 °C → <b>folyékony</b>"], ["d)", "<b>nem</b>, mert a higany −39 °C-on megfagy; alkoholos hőmérő kell"])]],
      valasz: "a) szilárd · b) igen · c) folyékony · d) nem, a higany −39 °C-on megfagy (alkoholos hőmérő kell)",
    }),
  },
  3: {
    tipus: "Miért? – a víz és a jég",
    alap: {},
    szoveg: () => "Válaszolj röviden! a) Miért szórnak sót télen az utakra? b) Miért reped szét a vízzel színültig töltött, lezárt üveg a fagyasztóban? c) Miért úszik a jég a vízen? d) Miért nem fagynak meg télen a halak a tó fenekén?",
    megoldas: () => ({
      lepesek: [["A megoldás", sor(["a)", "A sós víz olvadáspontja kisebb (kb. −2…−18 °C), így a jég 0 °C alatt is megolvad."], ["b)", "A víz fagyáskor kitágul (kb. 9%-kal)."], ["c)", "A jég sűrűsége kisebb a vízénél."], ["d)", "A jégréteg felül képződik és szigetel; alatta a víz kb. 4 °C-os marad."])]],
      valasz: "a) a sós víz alacsonyabb hőmérsékleten fagy · b) fagyáskor a víz kitágul · c) a jég sűrűsége kisebb · d) a jég felül képződik és szigetel, alatta 4 °C-os a víz",
    }),
  },
  /* ---------- B) Az olvadáshő ---------- */
  4: {
    tipus: "Az olvadáshő: Q = m · λ",
    alap: { m: 2 },
    uj: () => ({ m: pick([0.5, 1.5, 3, 4, 2.5, 5]) }),
    szoveg: p => `Mennyi hő szükséges ${f(p.m)} kg 0 °C-os jég megolvasztásához?`,
    megoldas: p => ({
      adatok: [`m = ${f(p.m)} kg`, "λjég = 330 000 J/kg"], keres: ["Q = ?"],
      lepesek: [["A képlet", "A jég már 0 °C-os, csak meg kell olvasztani: <span class=\"formula\">Q = m · λ</span>"],
        ["Behelyettesítés", `Q = ${f(p.m)} · 330 000 = ${f(p.m * LJEG)} J`]],
      valasz: `Q = <b>${f(p.m * LJEG)} J = ${f(p.m * LJEG / 1000)} kJ</b>`,
      miert: "Olvadás közben a hőmérséklet nem változik, ezért itt nem a Q = m · c · Δt kell.",
    }),
    ell: p => [{ c: "Q (kJ)", a: p.m * LJEG / 1000, e: "kJ" }],
  },
  5: {
    tipus: "Mennyi jeget olvaszt meg a hő?",
    alap: { Q: 99 },
    uj: () => ({ Q: pick([33, 66, 132, 165, 198, 264]) }),
    szoveg: p => `Hány kg 0 °C-os jeget olvaszt meg ${p.Q} kJ hő?`,
    megoldas: p => ({
      adatok: [`Q = ${p.Q} kJ = ${f(p.Q * 1000)} J`, "λjég = 330 000 J/kg"], keres: ["m = ?"],
      lepesek: [["A képlet átrendezése", "<span class=\"formula\">Q = m · λ → m = Q / λ</span>"], ["Behelyettesítés", `m = ${f(p.Q * 1000)} / 330 000 = ${f(p.Q * 1000 / LJEG)} kg`]],
      valasz: `m = <b>${f(p.Q * 1000 / LJEG)} kg</b>`,
      miert: "A kJ-t előbb J-ba váltjuk (· 1000), mert a λ J/kg-ban van megadva.",
    }),
    ell: p => [{ c: "m (kg)", a: p.Q * 1000 / LJEG, e: "kg" }],
  },
  6: {
    tipus: "★ Jégből meleg víz",
    alap: { m: 1, t: 20 },
    uj: () => ({ m: pick([0.5, 1, 2]), t: pick([10, 30, 40, 50]) }),
    szoveg: p => `★ Mennyi hő kell ahhoz, hogy ${f(p.m)} kg 0 °C-os jégből ${p.t} °C-os víz legyen?`,
    megoldas: p => { const Q1 = p.m * LJEG, Q2 = p.m * CVIZ * p.t; return {
      adatok: [`m = ${f(p.m)} kg`, "λjég = 330 000 J/kg", "cvíz = 4200 J/(kg·°C)", `Δt = ${p.t} °C`], keres: ["Q = ?"],
      lepesek: [["1. Olvasztás (0 °C-on)", `Q₁ = m · λ = ${f(p.m)} · 330 000 = ${f(Q1)} J`], ["2. A víz melegítése 0 °C-ról " + p.t + " °C-ra", `Q₂ = m · c · Δt = ${f(p.m)} · 4200 · ${p.t} = ${f(Q2)} J`], ["3. Összesen", `Q = Q₁ + Q₂ = ${f(Q1 + Q2)} J`]],
      valasz: `Q = <b>${f(Q1 + Q2)} J = ${f((Q1 + Q2) / 1000)} kJ</b>`,
      miert: "Két folyamat van: előbb halmazállapot-változás (λ), utána hőmérséklet-változás (c) – a két hőt összeadjuk.",
    }; },
    ell: p => [{ c: "Q (kJ)", a: (p.m * LJEG + p.m * CVIZ * p.t) / 1000, e: "kJ" }],
  },
  /* ---------- C) Párolgás, forrás, lecsapódás ---------- */
  7: {
    tipus: "A párolgás hűt",
    alap: {},
    szoveg: () => "Miért fázunk, amikor kilépünk a vízből, még meleg nyári napon is? Miért hűl gyorsabban a leves, ha fújjuk?",
    megoldas: () => ({ lepesek: [["A megoldás", "A bőrünkről párolgó víz hőt von el a testünktől (a párolgás hűt). Fújáskor elvisszük a gőzt a felszín fölül, így gyorsabb a párolgás, gyorsabban hűl a leves."]],
      valasz: "A párolgás hőt von el (hűt); fújáskor gyorsabb a párolgás." }),
  },
  8: {
    tipus: "Párolgás és forrás",
    alap: {},
    szoveg: () => "Mi a különbség a párolgás és a forrás között? (Hol megy végbe? Milyen hőmérsékleten?)",
    megoldas: () => ({ lepesek: [["A megoldás", "<b>Párolgás:</b> csak a felszínen, bármilyen hőmérsékleten.<br><b>Forrás:</b> a folyadék teljes tömegében (buborékok), egy meghatározott hőmérsékleten, a forrásponton; közben a hőmérséklet állandó."]],
      valasz: "Párolgás: felszínen, bármilyen hőmérsékleten · forrás: a teljes tömegben, a forrásponton (állandó hőmérséklet)" }),
  },
  9: {
    tipus: "Kukta és hegycsúcs",
    alap: {},
    szoveg: () => "Miért fő meg gyorsabban az étel a kuktában? Miért nehéz magas hegyen keményre főzni a tojást?",
    megoldas: () => ({ lepesek: [["A megoldás", "A kuktában nagyobb a nyomás, ezért a víz 100 °C fölött forr. Magas hegyen kisebb a légnyomás, a víz 100 °C alatt (pl. 85–90 °C-on) forr, ezért lassabban fő meg a tojás."]],
      valasz: "A forráspont függ a nyomástól: kukta → 100 °C fölött, hegyen → 100 °C alatt forr a víz." }),
  },
  /* ---------- D) A melegítési görbe és a párolgáshő ---------- */
  10: {
    tipus: "A melegítési görbe olvasása",
    alap: {},
    szoveg: () => `Csabi 200 g −20 °C-os jeget melegít egyenletesen, és a mért értékekből elkészíti a mellékelt grafikont. a) Mi történik a jéggel az első 2 percben? b) Mennyi ideig tartott az olvadás? c) Hány fokos a víz a 13. percben? d) Mikor van a pohárban jég és víz egyszerre? e) Miért vízszintes a grafikon két szakasza?
      <div class="figure">${gorbe([[0, -20], [2, 0], [8, 0], [18, 100], [24, 100]], { tmax: 24, tlep: 2, ymin: -20, ymax: 100, ylep: 20 })}</div>`,
    megoldas: () => ({ lepesek: [["A grafikon szakaszai", "0–2. perc: ferde (a jég melegszik) · 2–8. perc: vízszintes 0 °C-on (olvadás) · 8–18. perc: ferde (a víz melegszik) · 18. perctől: vízszintes 100 °C-on (forrás)."],
        ["A megoldás", sor(["a)", "A jég melegszik −20 °C-ról 0 °C-ra."], ["b)", "A 2.-tól a 8. percig: <b>6 percig</b>."], ["c)", "8.–18. perc között 10 perc alatt 100 °C-ot melegszik → 10 °C/perc → a 13. percben <b>50 °C</b>."], ["d)", "A 2. és a 8. perc között."], ["e)", "Olvadás (0 °C) és forrás (100 °C) közben a hőmérséklet nem változik, a felvett hő a halmazállapot-változásra fordítódik."])]],
      valasz: "a) melegszik 0 °C-ig · b) 6 perc · c) 50 °C · d) a 2. és 8. perc között · e) halmazállapot-változás közben állandó a hőmérséklet" }),
  },
  11: {
    tipus: "A párolgáshő: Q = m · λp",
    alap: { m: 0.5 },
    uj: () => ({ m: pick([0.1, 0.2, 0.25, 1, 1.5, 2]) }),
    szoveg: p => `Mennyi hő szükséges ${f(p.m)} kg forrásponton levő víz teljes elpárologtatásához?`,
    megoldas: p => ({
      adatok: [`m = ${f(p.m)} kg`, "λp, víz = 2 260 000 J/kg"], keres: ["Q = ?"],
      lepesek: [["A képlet", "<span class=\"formula\">Q = m · λp</span>"], ["Behelyettesítés", `Q = ${f(p.m)} · 2 260 000 = ${f(p.m * LP)} J`]],
      valasz: `Q = <b>${f(p.m * LP)} J = ${f(p.m * LP / 1000)} kJ</b>`,
    }),
    ell: p => [{ c: "Q (kJ)", a: p.m * LP / 1000, e: "kJ" }],
  },
  12: {
    tipus: "A gőz lecsapódása",
    alap: { g: 100 },
    uj: () => ({ g: pick([20, 50, 200, 250]) }),
    szoveg: p => `${p.g} g 100 °C-os vízgőz lecsapódik a bőrünkön. Mennyi hőt ad le? Miért éget csúnyábban a gőz, mint az ugyanolyan hőmérsékletű forró víz?`,
    megoldas: p => ({
      adatok: [`m = ${p.g} g = ${f(p.g / 1000)} kg`, "λp = 2 260 000 J/kg"], keres: ["Q = ?"],
      lepesek: [["Lecsapódáskor ugyanannyi hő szabadul fel, mint párolgáskor", `Q = m · λp = ${f(p.g / 1000)} · 2 260 000 = ${f(p.g / 1000 * LP)} J`],
        ["Miért éget jobban?", "A gőz lecsapódáskor még a nagy párolgáshőt is leadja, csak ezután hűl a víz – sokkal több hőt ad át."]],
      valasz: `Q = <b>${f(p.g / 1000 * LP)} J</b>; a gőz a lecsapódáskor a nagy párolgáshőt is leadja.`,
    }),
    ell: p => [{ c: "Q (J)", a: p.g / 1000 * LP, e: "J" }],
  },
  /* ---------- E) Fűtőanyagok és hőerőgépek ---------- */
  13: {
    tipus: "A fűtőérték: Q = m · q",
    alap: { m: 5, nev: "száraz bükkfa", q: 15 },
    uj: () => { const [nev, q] = pick([["szén", 29], ["benzin", 46], ["motorin", 42], ["földgáz", 50], ["alkohol", 27]]); return { m: pick([2, 3, 4, 6, 8]), nev, q }; },
    szoveg: p => `Mennyi hő szabadul fel ${p.m} kg ${p.nev} elégetésekor, ha q = ${p.q} MJ/kg?`,
    megoldas: p => ({ adatok: [`m = ${p.m} kg`, `q = ${p.q} MJ/kg`], keres: ["Q = ?"],
      lepesek: [["A képlet", "<span class=\"formula\">Q = m · q</span>"], ["Behelyettesítés", `Q = ${p.m} · ${p.q} = ${p.m * p.q} MJ`]], valasz: `Q = <b>${p.m * p.q} MJ</b>` }),
    ell: p => [{ c: "Q (MJ)", a: p.m * p.q, e: "MJ" }],
  },
  14: {
    tipus: "Mennyi fűtőanyag kell?",
    alap: { Q: 210, q: 42, nev: "motorint" },
    uj: () => { const [nev, q] = pick([["benzint", 46], ["szenet", 29], ["fát", 15], ["földgázt", 50]]); return { Q: q * pick([2, 3, 4, 6, 10]), q, nev }; },
    szoveg: p => `Hány kg ${p.nev} kell elégetni ${p.Q} MJ hő előállításához (q = ${p.q} MJ/kg)?`,
    megoldas: p => ({ adatok: [`Q = ${p.Q} MJ`, `q = ${p.q} MJ/kg`], keres: ["m = ?"],
      lepesek: [["Átrendezés", "<span class=\"formula\">m = Q / q</span>"], ["Behelyettesítés", `m = ${p.Q} / ${p.q} = ${f(p.Q / p.q)} kg`]], valasz: `m = <b>${f(p.Q / p.q)} kg</b>` }),
    ell: p => [{ c: "m (kg)", a: p.Q / p.q, e: "kg" }],
  },
  15: {
    tipus: "A négyütemű motor",
    alap: {},
    szoveg: () => "Állítsd helyes sorrendbe a négyütemű motor ütemeit: kipufogás, sűrítés, szívás, gyújtás (munkaütem)! Melyik ütemben végez a motor hasznos munkát? Miért nincs szükség gyújtógyertyára a dízelmotorban?",
    megoldas: () => ({ lepesek: [["A megoldás", "szívás → sűrítés → gyújtás (munkaütem) → kipufogás. Hasznos munka a 3. ütemben. A dízelmotorban a sűrítéskor a levegő annyira felmelegszik, hogy a befecskendezett üzemanyag magától meggyullad."]],
      valasz: "szívás → sűrítés → gyújtás → kipufogás; munka a 3. ütemben; dízelben a sűrített forró levegő gyújt" }),
  },
  /* ---------- F) Az elektromos töltés ---------- */
  16: {
    tipus: "Elektromozás dörzsöléssel – kiegészítés",
    alap: {},
    szoveg: () => "Egészítsd ki! Dörzsöléskor az egyik testről a másikra … mennek át. Az elektront felvevő test … töltésű lesz, az elektront leadó test … töltésű. A két test töltése … nagyságú, de … előjelű.",
    megoldas: () => ({ lepesek: [["A megoldás", "elektronok · negatív · pozitív · ugyanakkora (egyenlő) · ellentétes"]], valasz: "elektronok · negatív · pozitív · ugyanakkora · ellentétes" }),
  },
  17: {
    tipus: "Elemi töltés: q = n · e",
    alap: { k: 6 },
    uj: () => ({ k: pick([3, 4, 5, 7, 8, 9]) }),
    szoveg: p => p.k === 6 ? "Egy test egymillió (10⁶) elektront veszített. Mekkora és milyen előjelű a töltése?" : `Egy test ${tiz(p.k)} elektront veszített. Mekkora és milyen előjelű a töltése?`,
    megoldas: p => ({ adatok: [`n = ${tiz(p.k)}`, "e = 1,6 · 10⁻¹⁹ C"], keres: ["q = ?"],
      lepesek: [["A képlet", "<span class=\"formula\">q = n · e</span>"], ["Behelyettesítés", `q = ${tiz(p.k)} · 1,6 · 10⁻¹⁹ C = 1,6 · ${tiz(p.k - 19)} C`], ["Az előjel", "Elektront veszített → elektronhiány → <b>pozitív</b>."]],
      valasz: `q = <b>+1,6 · ${tiz(p.k - 19)} C</b> (pozitív)` }),
  },
  18: {
    tipus: "Hány többletelektron?",
    alap: { a: 3.2 },
    uj: () => ({ a: pick([1.6, 4.8, 6.4, 8]) }),
    szoveg: p => `Egy test töltése −${f(p.a)} μC (−${f(p.a)} · 10⁻⁶ C). Hány többletelektronja van?`,
    megoldas: p => ({ adatok: [`q = −${f(p.a)} · 10⁻⁶ C`, "e = 1,6 · 10⁻¹⁹ C"], keres: ["n = ?"],
      lepesek: [["Átrendezés", "<span class=\"formula\">n = q / e</span> (a töltés nagyságával számolunk)"], ["Behelyettesítés", `n = ${f(p.a)} · 10⁻⁶ / 1,6 · 10⁻¹⁹ = ${f(p.a / 1.6)} · 10¹³`]],
      valasz: `n = <b>${f(p.a / 1.6)} · 10¹³ elektron</b>`, miert: "A hatványok osztásakor a kitevőket kivonjuk: 10⁻⁶ : 10⁻¹⁹ = 10¹³." }),
  },
  /* ---------- G) Coulomb törvénye ---------- */
  19: {
    tipus: "Hogyan változik az erő?",
    alap: {},
    szoveg: () => "Hogyan változik két pontszerű töltés között ható erő, ha a) a távolság kétszeresére nő; b) a távolság felére csökken; c) mindkét töltés kétszeresére nő; d) a távolság háromszorosára nő?",
    megoldas: () => ({ lepesek: [["A törvény", "<span class=\"formula\">F = k · |q₁ · q₂| / r²</span> – egyenesen arányos a töltésekkel, fordítottan a távolság négyzetével."],
        ["A megoldás", sor(["a)", "negyedére csökken"], ["b)", "négyszeresére nő"], ["c)", "négyszeresére nő"], ["d)", "kilencedére csökken"])]],
      valasz: "a) negyedére · b) négyszeresére · c) négyszeresére · d) kilencedére" }),
  },
  20: {
    tipus: "Coulomb törvénye – számolás",
    alap: { q1: 2, q2: 3, r1: 1, r2: 3 },
    uj: () => ({ q1: pick([1, 2, 4, 5]), q2: pick([1, 3, 6]), r1: 1, r2: pick([2, 3]) }),
    szoveg: p => `Két pontszerű töltés: q₁ = ${p.q1} μC és q₂ = ${p.q2} μC, egymástól ${p.r1} m-re vannak. Mekkora erővel taszítják egymást? Mekkora lesz az erő, ha a távolságot ${p.r2} m-re növeljük?`,
    megoldas: p => { const F = 9e9 * p.q1 * p.q2 * 1e-12 / (p.r1 * p.r1); return {
      adatok: [`q₁ = ${p.q1} · 10⁻⁶ C`, `q₂ = ${p.q2} · 10⁻⁶ C`, `r = ${p.r1} m`, "k = 9 · 10⁹ N·m²/C²"], keres: ["F = ?", `F' = ? (r' = ${p.r2} m)`],
      lepesek: [["Coulomb törvénye", `F = 9 · 10⁹ · (${p.q1} · 10⁻⁶ · ${p.q2} · 10⁻⁶) / ${p.r1}² = 9 · 10⁹ · ${p.q1 * p.q2} · 10⁻¹² = ${f(F, 4)} N`],
        [`${p.r2} m-nél`, `A távolság ${p.r2}-szeres → az erő ${p.r2 * p.r2}-szer kisebb: ${f(F, 4)} : ${p.r2 * p.r2} = ${f(F / p.r2 / p.r2, 5)} N`]],
      valasz: `F = <b>${f(F, 4)} N</b>; ${p.r2} m-nél <b>${f(F / p.r2 / p.r2, 5)} N</b>`,
      miert: "9 · 10⁹ · 10⁻¹² = 9 · 10⁻³: a kitevőket összeadjuk." }; },
    ell: p => [{ c: "F (N)", a: 9e9 * p.q1 * p.q2 * 1e-12, e: "N", tol: .0005 }],
  },
  /* ---------- H) Vezetők, szigetelők, elektroszkóp, villám ---------- */
  21: {
    tipus: "Vezetők és szigetelők",
    alap: {},
    szoveg: () => "Csoportosítsd vezetőkre és szigetelőkre: réz, üveg, grafit (ceruzabél), gumi, sós víz, száraz fa, emberi test, desztillált víz, alumínium, műanyag!",
    megoldas: () => ({ lepesek: [["A megoldás", "<b>Vezetők:</b> réz, grafit, sós víz, emberi test, alumínium.<br><b>Szigetelők:</b> üveg, gumi, száraz fa, desztillált víz, műanyag."]],
      valasz: "Vezetők: réz, grafit, sós víz, emberi test, alumínium · Szigetelők: üveg, gumi, száraz fa, desztillált víz, műanyag" }),
  },
  22: {
    tipus: "Az elektroszkóp",
    alap: {},
    szoveg: () => "Mi történik az elektroszkóp lemezkéivel, ha a) egy negatív töltésű rúddal megérintjük a gömbjét; b) a rudat csak közelítjük, majd eltávolítjuk; c) a feltöltött elektroszkóp gömbjét kézzel megérintjük (földeljük)?",
    megoldas: () => ({ lepesek: [["A megoldás", sor(["a)", "szétnyílnak, az elektroszkóp negatív lesz és az is marad"], ["b)", "közelítéskor szétnyílnak (megosztás), eltávolításkor összecsukódnak"], ["c)", "összecsukódnak, a töltés a testünkön át a földbe távozik"])]],
      valasz: "a) szétnyílnak és nyitva maradnak · b) szétnyílnak, majd összecsukódnak · c) összecsukódnak" }),
  },
  23: {
    tipus: "A villám",
    alap: {},
    szoveg: () => "Hogyan véd a villámhárító? Miért ne álljunk viharban magányos fa alá? Miért biztonságos az autó belseje?",
    megoldas: () => ({ lepesek: [["A megoldás", "A hegyes fémrúd vastag vezetékkel a földhöz kapcsolódik: a villám rajta át ártalmatlanul a földbe jut. A magas, magányos tárgyba nagyobb eséllyel csap a villám. Az autó fém karosszériája Faraday-kalitka: a töltés a külső felületén marad."]],
      valasz: "villámhárító: a földbe vezeti a villámot · magányos fa: oda csap · autó: Faraday-kalitka" }),
  },
  /* ---------- I) Az egyszerű áramkör, feszültség, áramerősség ---------- */
  24: {
    tipus: "Kapcsolási rajz",
    alap: {},
    szoveg: () => "Rajzold le a füzetedbe annak az áramkörnek a kapcsolási rajzát, amelyben egy elem, egy kapcsoló, egy izzó és egy ampermérő sorosan van kötve, az izzóval párhuzamosan pedig egy voltmérő! Jelöld nyíllal az áram egyezményes irányát!",
    megoldas: () => ({ lepesek: [["A megoldás", "Egy zárt hurok: elem – kapcsoló – izzó – ampermérő (sorban); a voltmérő az izzó két kivezetésére kötve. Az áram iránya a külső körben az elem + sarkától a − sarka felé."]],
      valasz: "elem – kapcsoló – izzó – ampermérő egy hurokban; voltmérő az izzóval párhuzamosan; áram: + → −" }),
  },
  25: {
    tipus: "Áramerősség: I = q / Δt",
    alap: { t: 15, q: 0.3 },
    uj: () => { const t = pick([5, 10, 20, 30, 40]), I = pick([0.01, 0.02, 0.05, 0.1]); return { t, q: +(I * t).toFixed(3) }; },
    szoveg: p => `Egy vezető keresztmetszetén ${p.t} s alatt ${f(p.q)} C töltés halad át. Mekkora az áramerősség? Add meg milliamperben is!`,
    megoldas: p => ({ adatok: [`q = ${f(p.q)} C`, `Δt = ${p.t} s`], keres: ["I = ?"],
      lepesek: [["A képlet", "<span class=\"formula\">I = q / Δt</span>"], ["Behelyettesítés", `I = ${f(p.q)} / ${p.t} = ${f(p.q / p.t, 4)} A`], ["Átváltás", `1 A = 1000 mA → ${f(p.q / p.t * 1000)} mA`]],
      valasz: `I = <b>${f(p.q / p.t, 4)} A = ${f(p.q / p.t * 1000)} mA</b>` }),
    ell: p => [{ c: "I (mA)", a: p.q / p.t * 1000, e: "mA" }],
  },
  26: {
    tipus: "Az elektromotoros feszültség: E = W / q",
    alap: { E: 4.5, q: 2, E2: 1.5, W2: 3 },
    uj: () => ({ E: pick([3, 9, 12]), q: pick([1, 3, 5]), E2: pick([1.5, 4.5]), W2: pick([4.5, 9, 13.5]) }),
    szoveg: p => `Egy ${f(p.E)} V-os ${p.E === 4.5 ? "laposelem" : "áramforrás"} mennyi munkát végez, amíg ${f(p.q)} C töltést mozgat végig az áramkörön? Mennyi töltést mozgat egy ${f(p.E2)} V-os ${p.E2 === 1.5 ? "ceruzaelem" : "laposelem"}, ha ${f(p.W2)} J munkát végez?`,
    megoldas: p => ({ adatok: [`E = ${f(p.E)} V`, `q = ${f(p.q)} C`, `E₂ = ${f(p.E2)} V`, `W₂ = ${f(p.W2)} J`], keres: ["W = ?", "q₂ = ?"],
      lepesek: [["A képlet", "<span class=\"formula\">E = W / q</span> → W = E · q és q = W / E"], ["Első kérdés", `W = ${f(p.E)} · ${f(p.q)} = ${f(p.E * p.q)} J`], ["Második kérdés", `q = ${f(p.W2)} / ${f(p.E2)} = ${f(p.W2 / p.E2)} C`]],
      valasz: `W = <b>${f(p.E * p.q)} J</b>; q = <b>${f(p.W2 / p.E2)} C</b>` }),
    ell: p => [{ c: "W (J)", a: p.E * p.q, e: "J" }, { c: "q (C)", a: p.W2 / p.E2, e: "C" }],
  },

  /* =============== ISMÉTLŐ FELADATLAP: HALMAZÁLLAPOT-VÁLTOZÁSOK (a tanárnő anyaga) =============== */
  101: {
    no: "I/1",
    tipus: "Kösd össze!",
    alap: {},
    szoveg: () => `Kösd össze a kifejezéseket a megfelelő értelmezésekkel!<table class="match"><tr><td>szilárd → cseppfolyós</td><td>szublimáció</td></tr><tr><td>szilárd → gáz</td><td>lecsapódás</td></tr><tr><td>cseppfolyós → szilárd</td><td>kondenzáció</td></tr><tr><td>cseppfolyós → gáz</td><td>fagyás</td></tr><tr><td>gáz → szilárd</td><td>olvadás</td></tr><tr><td>gáz → cseppfolyós</td><td>párolgás</td></tr></table>`,
    megoldas: () => ({ lepesek: [["A megoldás", "szilárd → cseppfolyós: <b>olvadás</b> · szilárd → gáz: <b>szublimáció</b> · cseppfolyós → szilárd: <b>fagyás</b> · cseppfolyós → gáz: <b>párolgás</b> · gáz → szilárd: <b>lecsapódás</b> · gáz → cseppfolyós: <b>kondenzáció</b>"]],
      valasz: "olvadás · szublimáció · fagyás · párolgás · lecsapódás · kondenzáció" }),
  },
  102: {
    no: "I/2",
    tipus: "A képlet betűi",
    alap: {},
    szoveg: () => "Adott a Q = m · λolvadás összefüggés. Add meg a képletben megjelenő betűk fizikai jelentését! (Q, m, λolvadás)",
    megoldas: () => ({ lepesek: [["A megoldás", "Q – a felvett hőmennyiség (J); m – a test tömege (kg); λolvadás – az anyag fajlagos olvadáshője (J/kg)."]], valasz: "Q – hő (J) · m – tömeg (kg) · λ – fajlagos olvadáshő (J/kg)" }),
  },
  103: {
    no: "I/3",
    tipus: "A párolgás sebessége",
    alap: {},
    szoveg: () => "Írd le, hogy miképpen növelhető a párolgás sebessége!",
    megoldas: () => ({ lepesek: [["A megoldás", "Növeljük a folyadék hőmérsékletét; növeljük a szabad felszínt (szétterítjük, tányérba öntjük); légmozgást keltünk fölötte (szél, fújás, ventilátor)."]], valasz: "melegítés · nagyobb felszín · légmozgás" }),
  },
  104: {
    no: "I/4",
    tipus: "Jelöld meg a helyes választ!",
    alap: {},
    szoveg: () => "Jelöld meg a helyes választ! Azokat az anyagokat, amelyeknek nincs meghatározott olvadáspontjuk, a) szilárd b) amorf c) plazma anyagoknak nevezzük.",
    megoldas: () => ({ lepesek: [["A megoldás", "<b>b) amorf</b> – pl. üveg, viasz, vaj: fokozatosan lágyulnak."]], valasz: "b) amorf" }),
  },
  105: {
    no: "II/1",
    tipus: "Az olvadás hőmérséklete",
    alap: {},
    szoveg: () => "A jég olvadása során változik-e a hőmérséklet? Mire használódik ilyenkor a felvett hő?",
    megoldas: () => ({ lepesek: [["A megoldás", "Nem változik, végig 0 °C marad. A felvett hő a kristályrács lebontására (a részecskék közti kötések felbontására) fordítódik."]], valasz: "nem változik (0 °C); a kristályrács lebontására" }),
  },
  106: {
    no: "II/2",
    tipus: "Az adatok jelentése",
    alap: {},
    szoveg: () => "a) Magyarázd meg a következő adat gyakorlati jelentését: λolvadás(acél) = 205 kJ/kg! b) 1 kg higany elpárologtatásához 285 kJ energia szükséges. Mekkora a higany párolgáshője?",
    megoldas: () => ({ lepesek: [["a)", "1 kg olvadásponton levő acél megolvasztásához 205 kJ hő szükséges (és megszilárdulásakor ugyanennyi hőt ad le)."], ["b)", "λp = Q / m = 285 kJ / 1 kg = <b>285 kJ/kg</b>"]], valasz: "a) 1 kg acél megolvasztásához 205 kJ kell · b) 285 kJ/kg" }),
  },
  107: {
    no: "II/3",
    tipus: "Mit gondolsz?",
    alap: {},
    szoveg: () => "Mit gondolsz, <ul><li>mi van a forrás során fejlődő buborékokban?</li><li>miért párolog el gyorsabban egy fél deci víz egy lábasból, mint egy pohárból?</li><li>miért párásodik be a szemüveg, ha hidegből belépünk a meleg szobába?</li><li>miért nem lehet Szibériában a levegő hőmérsékletét higanyos hőmérővel mérni?</li><li>hogy állapítod meg a fürdőben ránézésre, hogy melyik a hideg, illetve melyik a meleg vizes cső?</li></ul>",
    megoldas: () => ({ lepesek: [["A megoldás", "<ul><li>A buborékokban <b>vízgőz</b> van (nem levegő).</li><li>A lábasban <b>nagyobb a víz szabad felszíne</b>, és a párolgás sebessége a felszín nagyságától függ.</li><li>A hideg szemüvegen a meleg szoba levegőjében levő <b>pára lecsapódik</b> (kondenzál), apró vízcseppek formájában.</li><li>A higany <b>−39 °C-on megfagy</b>, Szibériában pedig ennél jóval hidegebb is van (−50 °C alatt). Ott alkoholos hőmérőt használnak.</li><li>A <b>hideg vizes cső párás, nedves</b> („izzad”), mert a fürdő párája lecsapódik a hideg felületén; a meleg vizes cső száraz.</li></ul>"]],
      valasz: "vízgőz · nagyobb felszín · a pára lecsapódik · a higany −39 °C-on megfagy · a hideg cső párás" }),
  },
  108: {
    no: "II/4",
    tipus: "Igaz vagy hamis?",
    alap: {},
    szoveg: () => "Állapítsd meg a következő kijelentések logikai értékét (igaz / hamis)!<ul><li>Egy liter víz normál körülmények mellett 110 °C-ra is felmelegíthető.</li><li>A jég −25 °C-ra is lehűthető.</li><li>A szublimáció ellentétes folyamata a kondenzáció.</li><li>A párolgás sebessége nem függ az anyag minőségétől.</li></ul>",
    megoldas: () => ({ lepesek: [["A megoldás", "a) <b>hamis</b> – normál nyomáson a víz 100 °C-on forr, ennél jobban nem melegíthető fel · b) <b>igaz</b> · c) <b>hamis</b> – a szublimáció ellentéte a lecsapódás (deszublimáció) · d) <b>hamis</b> – függ az anyag fajtájától (pl. az alkohol gyorsabban párolog)."]],
      valasz: "hamis · igaz · hamis · hamis" }),
  },
  109: {
    no: "III/1",
    tipus: "Forrás 100 °C alatt",
    alap: {},
    szoveg: () => "Javasolj egy megoldást annak megvalósítására, hogy a víz 100 °C-nál alacsonyabb hőmérsékleten forrjon!",
    megoldas: () => ({ lepesek: [["A megoldás", "Csökkenteni kell a víz feletti nyomást: pl. zárt edényből szivattyúval kiszívjuk a levegőt, vagy magas hegyen forralunk, ahol kisebb a légnyomás."]], valasz: "csökkenteni kell a nyomást (szivattyú, magas hegy)" }),
  },
  110: {
    no: "III/2",
    tipus: "Melegítés és olvasztás",
    alap: { m: 10, t1: 36, c: 453, l: 272, t2: 1536, anyag: "vasat", jel: "Fe" },
    uj: () => pick([{ m: 5, t1: 36, c: 453, l: 272, t2: 1536, anyag: "vasat", jel: "Fe" }, { m: 2, t1: 27, c: 130, l: 25, t2: 327, anyag: "ólmot", jel: "Pb" }, { m: 4, t1: 60, c: 900, l: 380, t2: 660, anyag: "alumíniumot", jel: "Al" }]),
    szoveg: p => `Számítsd ki, összesen mennyi hővel lehet ${p.m} kg ${p.anyag} ${p.t1} °C-ról olvadáspontig (Tolv = ${p.t2} °C) melegíteni, majd megolvasztani! Adott a ${p.jel === "Fe" ? "vas" : p.jel === "Pb" ? "ólom" : "alumínium"} fajhője: c${p.jel} = ${p.c} J/(kg·K), és olvadáshője: λ${p.jel} = ${p.l} kJ/kg.`,
    megoldas: p => { const Q1 = p.m * p.c * (p.t2 - p.t1), Q2 = p.m * p.l * 1000; return {
      adatok: [`m = ${p.m} kg`, `c = ${p.c} J/(kg·K)`, `λ = ${p.l} kJ/kg = ${f(p.l * 1000)} J/kg`, `Δt = ${p.t2} − ${p.t1} = ${p.t2 - p.t1} K`], keres: ["Q = ?"],
      lepesek: [["Melegítés", `Q₁ = m · c · Δt = ${p.m} · ${p.c} · ${p.t2 - p.t1} = ${f(Q1)} J`], ["Olvasztás", `Q₂ = m · λ = ${p.m} · ${f(p.l * 1000)} = ${f(Q2)} J`], ["Összesen", `Q = Q₁ + Q₂ = ${f(Q1 + Q2)} J`]],
      valasz: `Q = <b>${f(Q1 + Q2)} J ≈ ${f((Q1 + Q2) / 1e6, 1)} MJ</b>` }; },
    ell: p => [{ c: "Q (MJ)", a: (p.m * p.c * (p.t2 - p.t1) + p.m * p.l * 1000) / 1e6, e: "MJ", tol: .05 }],
  },
  111: {
    no: "III/3",
    tipus: "A lufi a lombikban",
    alap: {},
    szoveg: () => `Egy lombikba kevés vizet öntünk, majd gázláng felett hosszan forraljuk. Amikor a vízgőz a levegő nagy részét már kiszorította a lombikból, abbahagyjuk a melegítést, és óvatosan a lombik szájára húzunk egy léggömböt. A lufi néhány pillanatig kissé felfújódik (1. ábra), majd lassan összeesik, és elindul a lombik belseje felé, ahol egyre jobban kifeszül (2. ábra). Magyarázd meg a jelenséget!<div class="figure">${LOMBIK}</div>`,
    megoldas: () => ({ lepesek: [["A megoldás", "Forralás után a lombikot vízgőz tölti ki. Amikor a lufit ráhúzzuk, a forró gőz még tágul, ezért a lufi kissé felfújódik. Ahogy a lombik hűl, a gőz <b>lecsapódik</b> – nagyon kis térfogatú vízzé alakul –, így a lombikban a <b>nyomás erősen lecsökken</b>. A külső légnyomás nagyobb, ezért <b>benyomja a lufit</b> a lombikba, ahol az kifeszül."]],
      valasz: "a gőz lecsapódik, a lombikban lecsökken a nyomás, a külső légnyomás benyomja a lufit" }),
  },
  112: {
    no: "III/4",
    tipus: "Csabi jégtömbje",
    alap: {},
    szoveg: () => `Csabi egy nyári napon a perzselő hőségben egy tömb −20 °C-os jeget tett ki a forró homokba egy nagy edényben, és folyamatosan mérte a hőmérsékletet. A kísérlet 130 percig tartott, majd ábrázolta a mért hőmérsékleti értékeket az idő függvényében, és a mellékelt grafikont kapta. Vedd alaposan szemügyre ezt a grafikont, és válaszolj a kérdésekre!<ul><li>Mit jelképez a grafikon I.-es szakasza?</li><li>Mennyi idő alatt olvadt meg a jég?</li><li>Mekkora a víz hőmérséklete a kísérlet végén?</li><li>Hány fokos a víz a 90. perc végén?</li><li>Mi látható az edényben a kísérlet kezdete után 50 perccel?</li><li>Kezdettől számítva mennyi idő múlva lesz a víz 20 °C-os?</li></ul>
      <div class="figure">${gorbe([[0, -20], [10, 0], [90, 0], [130, 40]], { tmax: 130, tlep: 10, ymin: -20, ymax: 40, ylep: 20, cim: "t (min)", jel: [[5, -14, "I."], [50, 8, "II."], [118, 32, "III."]] })}</div>`,
    megoldas: () => ({ lepesek: [["A megoldás", "<ul><li>I. szakasz: a <b>jég melegszik</b> −20 °C-ról 0 °C-ig (még szilárd).</li><li>A jég <b>80 perc</b> alatt olvadt meg (a 10. perctől a 90. percig).</li><li>A kísérlet végén a víz <b>40 °C</b>-os.</li><li>A 90. perc végén a víz <b>0 °C</b>-os (ekkor olvadt el az utolsó jég is).</li><li>50 perc után <b>jég és víz keveréke</b> van az edényben, 0 °C-on.</li><li>A víz percenként 1 °C-kal melegszik (90. perc: 0 °C, 130. perc: 40 °C), így <b>110 perc</b> múlva lesz 20 °C-os.</li></ul>"]],
      valasz: "melegszik a jég · 80 perc · 40 °C · 0 °C · jég + víz · 110 perc" }),
  },
};
