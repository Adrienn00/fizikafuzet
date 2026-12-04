/**
 * VIII. OSZTÁLY – PÓTLÓLAGOS SZEMLÉLTETŐ ÁBRÁK, 2. rész (2026-12-02): I. modul (hőtan), IV. modul (optika),
 * V. modul (energia). Claude rajzai. Formátum és működés: lásd abrak-plusz.js.
 */
import { svg, t, tm, L, P, grafikon, oszlop, KEK, PIROS, ZOLD, FEK, SZ, NAR } from "./abrak-plusz.js";

const SARGA2 = "#facc15";
const lang = (x, y, s = 1) => P(`M${x} ${y} q${8 * s} ${-14 * s} 0 ${-30 * s} q${14 * s} ${10 * s} ${12 * s} ${24 * s} q${6 * s} ${-8 * s} ${2 * s} ${-16 * s} q${12 * s} ${12 * s} ${2 * s} ${22 * s}z`, NAR, 2, "#fdba74");
const A = {};

/* ---------------------------------------------------------------- I. modul – hőtan */
/* 3 – Brown-mozgás */
A.brown = svg(420, 260, () => {
  const ut = [[210, 130], [240, 100], [228, 70], [270, 80], [300, 60], [290, 110], [320, 140], [280, 170], [300, 210], [250, 200], [220, 230], [180, 200], [150, 210], [160, 160], [120, 140], [140, 100]];
  const kicsi = [[60, 40], [110, 70], [360, 40], [380, 120], [340, 220], [80, 200], [60, 120], [200, 30], [380, 200], [100, 240]];
  return `<polyline points="${ut.map(p => p.join(",")).join(" ")}" fill="none" stroke="${PIROS}" stroke-width="2" stroke-dasharray="5 3"/>`
    + kicsi.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#93c5fd"/>`).join("")
    + `<circle cx="210" cy="130" r="16" fill="#a16207" stroke="${FEK}" stroke-width="2"/><circle cx="140" cy="100" r="16" fill="#a16207" opacity=".35"/>`
    + t(232, 128, "virágporszem", 'font-size="13" font-weight="700"') + t(10, 256, "szaggatott vonal: a szemcse útja · kék pontok: vízrészecskék", 'font-size="11" fill="#333"');
});

/* 4 – diffúzió: a festékcsepp szétterjed */
A.diffuzio = svg(560, 220, () => {
  const p = (x, belso, felirat) => `${P(`M${x} 30 L${x} 170 Q${x} 180 ${x + 10} 180 L${x + 130} 180 Q${x + 140} 180 ${x + 140} 170 L${x + 140} 30`, FEK, 2)}<rect x="${x + 2}" y="50" width="136" height="128" fill="#e0f2fe"/>${belso}${tm(x + 70, 205, felirat, 'font-size="13" font-weight="700"')}`;
  return p(20, `<circle cx="90" cy="70" r="9" fill="#6d28d9"/>`, "most csepegtettük bele")
    + p(210, `<ellipse cx="280" cy="105" rx="55" ry="45" fill="#7c3aed" opacity=".45"/><ellipse cx="280" cy="95" rx="28" ry="24" fill="#6d28d9" opacity=".5"/>`, "néhány perc múlva")
    + p(400, `<rect x="402" y="50" width="136" height="128" fill="#a78bfa" opacity=".55"/>`, "egy nap múlva: egyenletes");
});

/* 4 – ozmózis: féligáteresztő hártya */
A.ozmozis = svg(480, 240, () => `${P("M80 30 L80 200 L400 200 L400 30", FEK, 2)}<rect x="82" y="110" width="157" height="88" fill="#bfdbfe"/><rect x="241" y="70" width="157" height="128" fill="#93c5fd"/>
  ${L(240, 40, 240, 200, "#16a34a", 4)}${[90, 130, 170].map(y => `<circle cx="${300 + (y % 3) * 25}" cy="${y}" r="7" fill="#fbbf24" stroke="#a16207"/>`).join("")}
  ${tm(160, 100, "tiszta víz", 'font-size="13" font-weight="700"')}${tm(320, 60, "cukros víz", 'font-size="13" font-weight="700"')}${t(250, 30, "féligáteresztő hártya", 'font-size="12" fill="#16a34a" font-weight="700"')}
  ${P("M200 150 L265 150", KEK, 3, "none")}<path d="M265 150 l-8 -5 v10z" fill="${KEK}"/>${tm(240, 225, "a víz átjut a hártyán a cukros oldalra – ott megemelkedik a vízszint", 'font-size="12" fill="#333"')}`);

/* 5 – hőegyensúly: a forró és a hideg test hőmérséklete kiegyenlítődik */
A.hoegyensuly = grafikon({ xmax: 10, ymax: 90, xlep: 2, ylep: 20, xfel: "idő (perc)", yfel: "t (°C)",
  sorok: [{ pts: Array.from({ length: 21 }, (_, i) => [i / 2, 40 + 40 * Math.exp(-i / 6)]), c: PIROS, nev: "meleg tea", nx: 0.3, ny: 84 },
    { pts: Array.from({ length: 21 }, (_, i) => [i / 2, 40 - 30 * Math.exp(-i / 6)]), c: KEK, nev: "hideg kanál", nx: 0.3, ny: 4 }],
  cimkek: [[5.5, 58, "hőegyensúly", "#333"]] });

/* 5 – Celsius- és Kelvin-skála */
A.skala = svg(460, 300, () => {
  const h = (x, nev, ert) => `<rect x="${x - 12}" y="20" width="24" height="230" rx="12" fill="#fff" stroke="${FEK}" stroke-width="2"/><circle cx="${x}" cy="262" r="18" fill="${PIROS}" stroke="${FEK}" stroke-width="2"/><rect x="${x - 5}" y="${110}" width="10" height="150" fill="${PIROS}"/>${tm(x, 296, nev, 'font-weight="700"')}`
    + [[40, ert[0]], [120, ert[1]], [240, ert[2]]].map(([y, v]) => L(x - 12, y, x - 26, y) + t(x - 30, y + 5, v, 'text-anchor="end" font-weight="700" font-size="14"')).join("");
  return h(140, "Celsius", ["100 °C", "0 °C", "−273 °C"]) + h(380, "Kelvin", ["373 K", "273 K", "0 K"])
    + [[40, "a víz forr"], [120, "a jég olvad"], [240, "abszolút nulla fok"]].map(([y, s]) => L(160, y, 300, y, SZ, 1, "") + tm(230, y - 6, s, 'font-size="12" fill="#333"')).join("")
    + tm(230, 180, "T = t + 273", 'font-size="20" font-weight="700"');
});

/* 6 – a belső energia változtatása: hőközléssel vagy munkavégzéssel */
A.belsoEnergia = svg(560, 240, m => `${tm(140, 24, "hőközléssel", 'font-weight="700"')}${tm(420, 24, "munkavégzéssel", 'font-weight="700"')}
  ${P("M80 80 L80 150 Q80 160 90 160 L190 160 Q200 160 200 150 L200 80", FEK, 2, "#e0f2fe")}${L(70, 80, 210, 80, FEK, 3)}${lang(120, 200)}${lang(150, 200)}${lang(180, 200, .8)}
  ${tm(140, 228, "a láng melegíti a vizet", 'font-size="13"')}
  <rect x="390" y="50" width="60" height="140" fill="#f1f5f9" stroke="${FEK}" stroke-width="2"/><rect x="392" y="${110}" width="56" height="14" fill="#9ca3af"/>${L(420, 110, 420, 40, FEK, 5)}${L(395, 40, 445, 40, FEK, 6)}
  ${L(470, 60, 470, 110, PIROS, 3, m(0))}${t(478, 90, "lenyomjuk", `font-size="13" fill="${PIROS}"`)}<rect x="392" y="124" width="56" height="64" fill="#fecaca"/>
  ${tm(420, 228, "az összenyomott levegő felmelegszik", 'font-size="13"')}`, [PIROS]);

/* 7 – a hőterjedés három módja */
A.hoterjedes = svg(660, 250, m => `${tm(110, 22, "hővezetés", 'font-weight="700"')}${tm(330, 22, "hőáramlás", 'font-weight="700"')}${tm(550, 22, "hősugárzás", 'font-weight="700"')}
  <defs><linearGradient id="rud8" x1="0" x2="1"><stop offset="0" stop-color="#dc2626"/><stop offset="1" stop-color="#9ca3af"/></linearGradient></defs>
  <rect x="30" y="110" width="170" height="14" fill="url(#rud8)"/>${lang(42, 160)}${L(80, 96, 180, 96, PIROS, 2, m(0))}${tm(110, 200, "a fémrúd másik vége is", 'font-size="12"')}${tm(110, 216, "felmelegszik", 'font-size="12"')}
  ${P("M260 60 L260 170 Q260 180 270 180 L390 180 Q400 180 400 170 L400 60", FEK, 2)}<rect x="262" y="80" width="136" height="98" fill="#bfdbfe"/>
  ${P("M300 160 L300 100 Q300 92 310 92 L350 92 Q360 92 360 100 L360 160", PIROS, 2, "none", `marker-end="${m(0)}"`)}${P("M360 100 L360 165", KEK, 2, "none")}${lang(320, 220)}${lang(345, 220, .8)}
  ${tm(330, 240, "a meleg víz felszáll, a hideg lesüllyed", 'font-size="12"')}
  <circle cx="480" cy="120" r="26" fill="${SARGA2}" stroke="${NAR}" stroke-width="3"/>${[0, 1, 2].map(i => P(`M512 ${100 + i * 20} q10 -8 20 0 t20 0 t20 0 t20 0`, NAR, 2, "none", `marker-end="${m(1)}"`)).join("")}
  ${P("M610 90 q20 0 20 30 q0 30 -20 30 z", "#a16207", 2, "#fde68a")}${tm(550, 200, "közvetítő anyag nélkül is", 'font-size="12"')}${tm(550, 216, "(a Nap melege a világűrön át)", 'font-size="12"')}`, [PIROS, NAR]);

/* 7 – a termosz */
A.termosz = svg(440, 300, () => `<rect x="120" y="40" width="140" height="240" rx="20" fill="#e5e7eb" stroke="${FEK}" stroke-width="2"/>
  <rect x="136" y="62" width="108" height="206" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="5"/><rect x="146" y="72" width="88" height="186" rx="10" fill="#fdba74" stroke="#94a3b8" stroke-width="5"/>
  <rect x="160" y="22" width="60" height="44" rx="6" fill="#78350f"/>
  ${L(244, 150, 300, 120, FEK, 1)}${t(304, 120, "vákuum a két fal", 'font-size="13"')}${t(304, 136, "között: nincs vezetés,", 'font-size="13"')}${t(304, 152, "nincs áramlás", 'font-size="13"')}
  ${L(236, 220, 300, 220, FEK, 1)}${t(304, 216, "ezüstös fal:", 'font-size="13"')}${t(304, 232, "visszaveri a sugárzást", 'font-size="13"')}
  ${L(160, 40, 80, 30, FEK, 1)}${t(10, 26, "szigetelő dugó", 'font-size="13"')}${tm(190, 170, "forró ital", 'font-size="13" font-weight="700"')}`);

/* 8 – néhány anyag fajhője */
A.fajho = oszlop([["víz", 4200], ["jég", 2100], ["étolaj", 2000], ["alumínium", 900], ["vas", 460], ["réz", 380]], 4200, "", "fajhő J/(kg·°C)-ban (kb.): a víznek kiugróan nagy – lassan melegszik, lassan hűl", 560);

/* 10 – a kaloriméter */
A.kalorimeter = svg(460, 300, () => `${P("M90 60 L90 270 L330 270 L330 60", FEK, 3)}${P("M130 90 L130 240 L290 240 L290 90", FEK, 2)}<rect x="132" y="120" width="156" height="118" fill="#bfdbfe"/>
  <rect x="80" y="50" width="260" height="16" fill="#78350f"/>${L(170, 20, 170, 220, FEK, 6)}<circle cx="170" cy="225" r="8" fill="${PIROS}"/>${L(250, 20, 250, 200, SZ, 3)}${L(232, 200, 268, 200, SZ, 3)}
  ${t(180, 30, "hőmérő", 'font-size="13"')}${t(258, 30, "keverő", 'font-size="13"')}${t(340, 64, "szigetelő fedő", 'font-size="13"')}
  ${t(340, 150, "belső edény", 'font-size="13"')}${L(292, 146, 336, 146, FEK, 1)}${t(340, 260, "külső edény", 'font-size="13"')}${L(332, 256, 336, 256, FEK, 1)}
  ${tm(110, 170, "levegő", 'font-size="11" fill="#555"')}${tm(230, 292, "a hőcsere csak a belső edényben történik", 'font-size="12" fill="#333"')}`);

/* 11 – a fajhő mérésének lépései */
A.fajhoMeres = svg(660, 230, m => {
  const lep = (x, cim, belso, a) => `<rect x="${x}" y="30" width="190" height="150" rx="10" fill="#f8fafc" stroke="#94a3b8"/>${tm(x + 95, 22, cim, 'font-weight="700" font-size="13"')}${belso}${tm(x + 95, 205, a, 'font-size="12"')}`;
  return lep(10, "1. melegítés", `${P("M50 70 L50 150 L150 150 L150 70", FEK, 2)}<rect x="52" y="90" width="96" height="58" fill="#fecaca"/><rect x="85" y="110" width="30" height="24" fill="${SZ}"/>${lang(90, 178, .7)}${lang(110, 178, .7)}`, "fémtest forrásban levő vízben: 100 °C")
    + lep(235, "2. átrakjuk", `${P("M275 90 L275 160 L375 160 L375 90", FEK, 2)}<rect x="277" y="110" width="96" height="48" fill="#bfdbfe"/><rect x="310" y="60" width="30" height="24" fill="${SZ}"/>${L(325, 86, 325, 120, FEK, 2, m(0))}`, "a kaloriméter hideg vizébe")
    + lep(460, "3. leolvassuk", `${P("M500 90 L500 160 L600 160 L600 90", FEK, 2)}<rect x="502" y="110" width="96" height="48" fill="#ddd6fe"/><rect x="535" y="130" width="30" height="24" fill="${SZ}"/>${L(580, 50, 580, 140, FEK, 4)}<circle cx="580" cy="144" r="6" fill="${PIROS}"/>`, "a közös hőmérsékletet")
    + L(205, 105, 230, 105, FEK, 2, m(0)) + L(430, 105, 455, 105, FEK, 2, m(0));
}, [FEK]);

/* ---------------------------------------------------------------- IV. modul – optika */
/* 47 – árnyék */
A.arnyek = svg(560, 240, () => `<circle cx="60" cy="120" r="16" fill="${SARGA2}" stroke="${NAR}" stroke-width="2"/>${tm(60, 160, "fényforrás", 'font-size="13"')}
  <circle cx="240" cy="120" r="34" fill="#475569"/>${tm(240, 176, "átlátszatlan test", 'font-size="13"')}
  ${L(60, 120, 480, 40, "#f59e0b", 2)}${L(60, 120, 480, 200, "#f59e0b", 2)}<rect x="478" y="10" width="10" height="220" fill="#fef9c3" stroke="${FEK}"/><rect x="478" y="40" width="10" height="160" fill="#111"/>
  ${t(494, 124, "árnyék", 'font-size="13" font-weight="700"')}${tm(280, 230, "a fény egyenes vonalban terjed – ezért keletkezik éles árnyék", 'font-size="12" fill="#333"')}`);

/* 47 – fénynyalábok */
A.nyalabok = svg(600, 200, m => {
  const ny = (x, cim, sugarak) => tm(x + 80, 24, cim, 'font-weight="700" font-size="14"') + sugarak.map(([a, b, c, d]) => L(x + a, b, x + c, d, "#f59e0b", 3, m(0))).join("");
  return ny(10, "párhuzamos", [[0, 60, 160, 60], [0, 100, 160, 100], [0, 140, 160, 140]])
    + ny(210, "széttartó", [[0, 100, 160, 40], [0, 100, 160, 100], [0, 100, 160, 160]]) + `<circle cx="210" cy="100" r="6" fill="${SARGA2}" stroke="${NAR}"/>`
    + ny(410, "összetartó", [[0, 40, 160, 100], [0, 100, 160, 100], [0, 160, 160, 100]]) + tm(300, 194, "a fénynyalábot fénysugarakkal (nyilakkal) ábrázoljuk", 'font-size="12" fill="#333"');
}, ["#f59e0b"]);

/* 48 – a fény sebessége különböző anyagokban */
A.fenysebesseg = oszlop([["vákuum, levegő", 300000], ["víz", 225000], ["üveg", 200000], ["gyémánt", 124000]], 300000, "", "a fény sebessége km/s-ban (kb.) – sűrűbb közegben lassabb; törésmutató: n = c / v", 560);

/* 49 – a fényvisszaverődés törvénye */
A.visszaverodes = svg(560, 270, m => `${L(80, 200, 480, 200, FEK, 3)}${Array.from({ length: 16 }, (_, i) => L(90 + i * 25, 200, 80 + i * 25, 214, SZ, 1)).join("")}
  ${L(280, 40, 280, 200, SZ, 2)}<line x1="280" y1="40" x2="280" y2="200" stroke="#fff" stroke-width="2" stroke-dasharray="6 6"/>
  ${L(140, 60, 278, 198, "#f59e0b", 3, m(0))}${L(280, 200, 420, 60, "#f59e0b", 3, m(0))}
  ${P("M280 150 A50 50 0 0 0 244.6 164.6", KEK, 2)}${P("M280 150 A50 50 0 0 1 315.4 164.6", KEK, 2)}
  ${tm(258, 140, "α", `fill="${KEK}" font-weight="700" font-size="18"`)}${tm(302, 140, "α′", `fill="${KEK}" font-weight="700" font-size="18"`)}
  ${t(70, 56, "beeső sugár", 'font-size="13"')}${t(410, 56, "visszavert sugár", 'font-size="13"')}${tm(280, 30, "beesési merőleges", 'font-size="13"')}${t(484, 205, "tükör", 'font-size="13"')}
  ${tm(280, 250, "a beesési szög egyenlő a visszaverődési szöggel: α = α′", 'font-size="15" font-weight="700"')}`, ["#f59e0b"]);

/* 50 – a síktükör képe */
A.siktukor = svg(520, 260, m => `${L(280, 30, 280, 230, FEK, 4)}${Array.from({ length: 9 }, (_, i) => L(282, 40 + i * 22, 292, 30 + i * 22, SZ, 1)).join("")}
  ${L(180, 200, 180, 112, PIROS, 4, m(0))}${tm(180, 222, "tárgy", 'font-size="13" font-weight="700"')}
  <line x1="380" y1="200" x2="380" y2="112" stroke="${PIROS}" stroke-width="3" stroke-dasharray="6 5" opacity=".6"/>${tm(380, 222, "kép (látszólagos)", 'font-size="13" font-weight="700"')}
  <path d="M180 112 L280 85" stroke="#f59e0b" stroke-width="2.5" fill="none"/>${L(280, 85, 104, 41, "#f59e0b", 2, m(1))}<line x1="280" y1="85" x2="380" y2="110" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 4"/>
  ${P("M84 40 q16 -12 32 0 q-16 12 -32 0z", FEK, 2, "#fff")}<circle cx="100" cy="40" r="5" fill="${FEK}"/>${t(70, 66, "szem", 'font-size="13"')}
  ${L(180, 245, 278, 245, KEK, 2)}${L(282, 245, 380, 245, KEK, 2)}${tm(230, 240, "d", `fill="${KEK}" font-weight="700"`)}${tm(330, 240, "d", `fill="${KEK}" font-weight="700"`)}`, [PIROS, "#f59e0b"]);

/* 51 – a fénytörés */
A.fenytores = svg(520, 270, m => `<rect x="40" y="140" width="440" height="110" fill="#bfdbfe"/>${L(40, 140, 480, 140, KEK, 2)}<line x1="280" y1="30" x2="280" y2="250" stroke="${SZ}" stroke-width="2" stroke-dasharray="6 6"/>
  ${L(160, 40, 278, 138, "#f59e0b", 3, m(0))}${L(280, 140, 355, 247, "#f59e0b", 3, m(0))}<line x1="280" y1="140" x2="400" y2="40" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4 4" opacity=".7"/>
  ${t(50, 130, "levegő", 'font-size="14" font-weight="700"')}${t(50, 240, "víz", 'font-size="14" font-weight="700"')}
  ${t(370, 230, "megtört sugár: közelebb", 'font-size="13"')}${t(370, 246, "van a merőlegeshez", 'font-size="13"')}${t(410, 50, "(gyengén vissza", 'font-size="12" fill="#555"')}${t(410, 66, "is verődik)", 'font-size="12" fill="#555"')}`, ["#f59e0b"]);

/* 52 – a teljes visszaverődés */
A.teljesVissza = svg(600, 270, m => `<rect x="20" y="120" width="560" height="140" fill="#bfdbfe"/>${L(20, 120, 580, 120, KEK, 2)}<circle cx="200" cy="240" r="8" fill="${SARGA2}" stroke="${NAR}" stroke-width="2"/>
  ${L(200, 240, 256, 122, "#f59e0b", 3, m(0))}${L(256, 120, 310, 40, "#f59e0b", 3, m(0))}
  ${L(200, 240, 336, 122, NAR, 3, m(1))}${L(336, 120, 470, 118, NAR, 3, m(1))}
  ${L(200, 240, 406, 122, PIROS, 3, m(2))}${L(408, 120, 540, 200, PIROS, 3, m(2))}
  ${t(250, 34, "kilép, megtörik", 'font-size="13"')}${t(380, 104, "határszög", `font-size="13" fill="${NAR}" font-weight="700"`)}${t(470, 220, "teljesen", `font-size="13" fill="${PIROS}" font-weight="700"`)}${t(470, 236, "visszaverődik", `font-size="13" fill="${PIROS}" font-weight="700"`)}
  ${t(30, 112, "levegő", 'font-size="13" font-weight="700"')}${t(30, 140, "víz", 'font-size="13" font-weight="700"')}`, ["#f59e0b", NAR, PIROS]);

/* 54 – gyűjtő- és szórólencse */
A.lencsek = svg(600, 260, m => {
  const gy = [60, 100, 140].map(y => L(40, y, 160, y, "#f59e0b", 2) + L(160, y, 290, y + (100 - y) * 1.625, "#f59e0b", 2, m(0))).join("");
  const sz = [60, 100, 140].map(y => L(320, y, 440, y, "#f59e0b", 2) + L(440, y, 520, 100 + (y - 100) * (140 / 60), "#f59e0b", 2, m(0)) + (y !== 100 ? `<line x1="440" y1="${y}" x2="380" y2="100" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4 4"/>` : "")).join("");
  return `${P("M160 40 Q190 100 160 160 Q130 100 160 40Z", KEK, 2, "#dbeafe")}${P("M425 40 L455 40 Q438 100 455 160 L425 160 Q442 100 425 40Z", KEK, 2, "#dbeafe")}${gy}${sz}`
    + L(30, 100, 300, 100, SZ, 1) + L(310, 100, 570, 100, SZ, 1) + `<circle cx="240" cy="100" r="5" fill="${PIROS}"/><circle cx="380" cy="100" r="5" fill="${PIROS}"/>`
    + tm(240, 92, "F", `fill="${PIROS}" font-weight="700"`) + tm(380, 92, "F", `fill="${PIROS}" font-weight="700"`)
    + tm(160, 200, "gyűjtőlencse (domború)", 'font-weight="700"') + tm(160, 220, "a sugarak a fókuszban találkoznak", 'font-size="12"')
    + tm(440, 200, "szórólencse (homorú)", 'font-weight="700"') + tm(440, 220, "a sugarak széttartanak", 'font-size="12"')
    + tm(300, 252, "F: fókuszpont · a fókusz és a lencse távolsága a fókusztávolság (f)", 'font-size="12" fill="#333"');
}, ["#f59e0b"]);

/* 58 – az emberi szem */
A.szem = svg(560, 260, m => `<circle cx="330" cy="130" r="90" fill="#fff" stroke="${FEK}" stroke-width="2"/>${P("M248 90 Q228 130 248 170", KEK, 3)}
  ${P("M380 60 A90 90 0 0 1 380 200", PIROS, 6)}<ellipse cx="270" cy="130" rx="12" ry="34" fill="#bfdbfe" stroke="${KEK}" stroke-width="2"/>${L(420, 130, 470, 140, "#a16207", 6)}
  ${L(80, 170, 80, 100, ZOLD, 4, m(0))}${L(80, 100, 270, 130, "#f59e0b", 2)}${L(270, 130, 408, 152, "#f59e0b", 2)}${L(80, 170, 270, 130, "#f59e0b", 2)}${L(270, 130, 410, 112, "#f59e0b", 2)}${L(410, 112, 410, 150, ZOLD, 3, m(0))}
  ${t(190, 60, "szaruhártya", 'font-size="13"')}${L(230, 64, 244, 96, FEK, 1)}${t(220, 224, "szemlencse", 'font-size="13"')}${L(250, 214, 266, 166, FEK, 1)}
  ${t(390, 44, "recehártya", 'font-size="13"')}${t(476, 148, "látóideg", 'font-size="13"')}${tm(80, 194, "tárgy", 'font-size="13"')}
  ${tm(300, 252, "a recehártyán kicsinyített, fordított állású kép keletkezik", 'font-size="12" fill="#333"')}`, [ZOLD]);

/* 59 – a fényképezőgép */
A.fenykepezo = svg(560, 230, m => `<rect x="260" y="60" width="220" height="120" rx="10" fill="#374151"/><rect x="250" y="95" width="20" height="50" fill="#9ca3af"/>${P("M260 85 Q278 120 260 155 Q242 120 260 85Z", KEK, 2, "#dbeafe")}
  <rect x="460" y="75" width="8" height="90" fill="#22c55e"/>
  ${L(80, 170, 80, 90, ZOLD, 4, m(0))}${L(80, 90, 260, 120, "#f59e0b", 2)}${L(260, 120, 462, 152, "#f59e0b", 2)}${L(80, 170, 260, 120, "#f59e0b", 2)}${L(260, 120, 462, 92, "#f59e0b", 2)}${L(462, 94, 462, 150, ZOLD, 3, m(0))}
  ${tm(80, 194, "tárgy", 'font-size="13"')}${tm(260, 50, "objektív (gyűjtőlencse)", 'font-size="13"')}${t(390, 200, "képérzékelő", 'font-size="13"')}
  ${tm(280, 225, "mint a szem: a lencse kicsinyített, fordított képet vetít az érzékelőre", 'font-size="12" fill="#333"')}`, [ZOLD]);

/* 60 – a fehér fény felbontása prizmával */
A.prizma = svg(560, 240, () => {
  const szinek = ["#ef4444", "#f97316", "#facc15", "#22c55e", "#3b82f6", "#4f46e5", "#7c3aed"];
  return `${P("M220 40 L320 200 L120 200 Z", KEK, 2, "#e0f2fe")}${L(20, 150, 170, 120, "#f8fafc", 6)}${L(20, 150, 170, 120, "#94a3b8", 1)}${t(20, 172, "fehér fény", 'font-size="13" font-weight="700"')}
    ${szinek.map((c, i) => L(170, 120, 268, 132 + i * 4, c, 3) + L(268, 132 + i * 4, 520, 60 + i * 22, c, 4)).join("")}
    ${t(470, 50, "vörös", 'font-size="12"')}${t(470, 222, "ibolya", 'font-size="12"')}${tm(280, 234, "a prizma a színeket különbözőképpen töri meg: létrejön a színkép", 'font-size="12" fill="#333"')}`;
});

/* ---------------------------------------------------------------- V. modul – energia */
/* 63 – energiaátalakulások egy vízerőműben */
A.energialanc = svg(660, 170, m => {
  const d = [["víz a tározóban", "helyzeti energia", "#bfdbfe"], ["lezúduló víz", "mozgási energia", "#93c5fd"], ["generátor", "elektromos energia", "#fde68a"], ["izzó a lakásban", "fény és hő", "#fecaca"]];
  return d.map(([a, b, c], i) => { const x = 10 + i * 165; return `<rect x="${x}" y="40" width="140" height="70" rx="10" fill="${c}" stroke="${FEK}"/>${tm(x + 70, 68, a, 'font-weight="700" font-size="13"')}${tm(x + 70, 90, b, 'font-size="13"')}` + (i < 3 ? L(x + 142, 75, x + 162, 75, FEK, 2, m(0)) : ""); }).join("")
    + tm(330, 150, "az energia nem vész el, csak átalakul – de egy része mindig hővé alakul", 'font-size="12" fill="#333"');
}, [FEK]);

/* 64 – megújuló energiaforrások */
A.megujulo = svg(660, 170, () => {
  const ikon = [
    ["napenergia", `<circle cx="0" cy="0" r="18" fill="${SARGA2}"/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return L(26 * Math.cos(a), 26 * Math.sin(a), 36 * Math.cos(a), 36 * Math.sin(a), NAR, 3); }).join("")}`],
    ["szélenergia", `${L(0, 0, 0, 44, FEK, 4)}${[0, 120, 240].map(a => `<path d="M0 0 L-5 -34 L5 -34 Z" fill="#94a3b8" transform="rotate(${a})"/>`).join("")}<circle r="5" fill="${FEK}"/>`],
    ["vízenergia", `${P("M-36 10 q9 -10 18 0 t18 0 t18 0 t18 0", KEK, 3)}${P("M-36 24 q9 -10 18 0 t18 0 t18 0 t18 0", KEK, 3)}<rect x="-30" y="-30" width="60" height="22" fill="#9ca3af"/>`],
    ["biomassza", `${P("M0 30 Q-30 0 0 -34 Q30 0 0 30Z", ZOLD, 2, "#86efac")}${L(0, 30, 0, -20, ZOLD, 2)}`],
    ["geotermikus", `<path d="M-36 0 A36 36 0 0 1 36 0 Z" fill="#a16207"/><circle cx="0" cy="0" r="14" fill="${PIROS}"/>${L(0, -14, 0, -40, PIROS, 3)}${L(-10, -16, -18, -36, PIROS, 2)}${L(10, -16, 18, -36, PIROS, 2)}`],
  ];
  return ikon.map(([nev, g], i) => { const x = 66 + i * 130; return `<rect x="${x - 56}" y="10" width="112" height="120" rx="12" fill="#f8fafc" stroke="#cbd5e1"/><g transform="translate(${x} 66)">${g}</g>${tm(x, 150, nev, 'font-weight="700" font-size="13"')}`; }).join("");
});

/* 65 – hagyományos izzó és LED */
A.izzoLed = oszlop([["hagyományos izzó", 60], ["kompakt fénycső", 12], ["LED-izzó", 8]], 60, " W", "ugyanannyi fényhez szükséges teljesítmény (kb.) – a LED töredékét fogyasztja", 560);

export const ABRA_PLUSZ_VIII_2 = {
  3: [{ utan: "## Honnan tudjuk", id: "brown", svg: A.brown, felirat: "A Brown-mozgás: a vízben lebegő virágporszemet a mozgó vízrészecskék lökdösik, ezért cikcakkban mozog." }],
  4: [{ utan: "## A diffúzió", id: "diffuzio", svg: A.diffuzio, felirat: "Diffúzió: a festékcsepp részecskéi a hőmozgás miatt lassan szétkeverednek a vízben." },
    { utan: "## Az ozmózis", id: "ozmozis", svg: A.ozmozis, felirat: "Ozmózis: a víz a féligáteresztő hártyán át a töményebb oldat felé áramlik." }],
  5: [{ utan: "## A hőegyensúly", id: "hoegyensuly", svg: A.hoegyensuly, felirat: "A meleg test lehűl, a hideg felmelegszik, amíg a hőmérsékletük egyenlő nem lesz: beáll a hőegyensúly." },
    { utan: "## Hőmérsékleti skálák", id: "skala", svg: A.skala, felirat: "A Celsius- és a Kelvin-skála: a beosztás ugyanakkora, csak a nulla pont más." }],
  6: [{ utan: "## A belső energia", id: "belsoEnergia", svg: A.belsoEnergia, felirat: "A belső energia kétféleképpen növelhető: hőközléssel vagy munkavégzéssel." }],
  7: [{ utan: "## Hősugárzás", id: "hoterjedes", svg: A.hoterjedes, felirat: "A hőterjedés három módja: hővezetés, hőáramlás és hősugárzás." },
    { utan: "## A termosz", id: "termosz", svg: A.termosz, felirat: "A termosz mindhárom hőterjedési módot gátolja." }],
  8: [{ utan: "## A fajhő", id: "fajho", svg: A.fajho, felirat: "Néhány anyag fajhője: ennyi hő kell 1 kg anyag 1 °C-kal való felmelegítéséhez." }],
  10: [{ utan: "## A kaloriméter", id: "kalorimeter", svg: A.kalorimeter, felirat: "A kaloriméter részei." }],
  11: [{ utan: "## A mérés elve", id: "fajhoMeres", svg: A.fajhoMeres, felirat: "A szilárd test fajhőjének mérése három lépésben." }],
  47: [{ utan: "## A fény terjedésének elvei", id: "arnyek", svg: A.arnyek, felirat: "Az árnyék keletkezése: a fény egyenes vonalban terjed." },
    { utan: "## A fény terjedésének elvei", id: "nyalabok", svg: A.nyalabok, felirat: "Párhuzamos, széttartó és összetartó fénynyaláb." }],
  48: [{ utan: "## A fény sebessége", id: "fenysebesseg", svg: A.fenysebesseg, felirat: "A fény sebessége vákuumban kb. 300 000 km/s, átlátszó anyagokban kisebb." }],
  49: [{ utan: "## A visszaverődés törvényei", id: "visszaverodes", svg: A.visszaverodes, felirat: "A fényvisszaverődés: a beeső sugár, a visszavert sugár és a beesési merőleges egy síkban van, és α = α′." }],
  50: [{ utan: "## A síktükör képe", id: "siktukor", svg: A.siktukor, felirat: "A síktükör képe látszólagos, egyenes állású, a tárggyal egyenlő nagyságú, és ugyanolyan messze van a tükör mögött, mint a tárgy előtte." }],
  51: [{ utan: "## Mi a fénytörés?", id: "fenytores", svg: A.fenytores, felirat: "Fénytörés: a levegőből vízbe lépő fénysugár megtörik, és közelebb kerül a beesési merőlegeshez." }],
  52: [{ utan: "## A teljes visszaverődés", id: "teljesVissza", svg: A.teljesVissza, felirat: "Teljes visszaverődés: ha a sugár a határszögnél nagyobb szögben érkezik a felszínhez, nem lép ki, hanem visszaverődik." }],
  54: [{ utan: "## Mi a lencse?", id: "lencsek", svg: A.lencsek, felirat: "A gyűjtőlencse a párhuzamos sugarakat a fókuszba gyűjti, a szórólencse széttartóvá teszi őket." }],
  58: [{ utan: "## Az emberi szem", id: "szem", svg: A.szem, felirat: "Az emberi szem: a szemlencse a recehártyára vetíti a tárgy képét." }],
  59: [{ utan: "## A fényképezőgép", id: "fenykepezo", svg: A.fenykepezo, felirat: "A fényképezőgép: az objektív a képérzékelőre vetíti a tárgy kicsinyített, fordított képét." }],
  60: [{ utan: "## Newton prizmája", id: "prizma", svg: A.prizma, felirat: "A prizma a fehér fényt színeire bontja (diszperzió)." }],
  63: [{ utan: "## Energiaátalakulások", id: "energialanc", svg: A.energialanc, felirat: "Energiaátalakulások egy vízerőműtől a lakás izzójáig." }],
  64: [{ utan: "## Projekt: megújuló", id: "megujulo", svg: A.megujulo, felirat: "Megújuló energiaforrások." }],
  65: [{ utan: "## Hogyan takarékoskodhatunk", id: "izzoLed", svg: A.izzoLed, felirat: "Ugyanannyi fényt ad, de a LED-izzó a hagyományos izzó teljesítményének csak kb. hetedét veszi fel." }],
};
