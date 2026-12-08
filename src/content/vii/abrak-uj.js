/**
 * VII. OSZTÁLY – A TANÁRNŐ 2026–2027-ES ANYAGÁNAK ÁBRÁI (tanulási segédlet, diákvázlat, tanári anyag)
 * ------------------------------------------------------------------------------------------------
 * A PDF-ek ábráit Claude rajzolta újra SVG-ben (2026-12-03). Ahol az ábra ugyanaz, mint a VI. osztályos
 * anyagban (kölcsönhatás, dinamométer, súrlódás, mágnesek, töltések, rugó-grafikon), azt vesszük át.
 * Kulcs: f<óra>_<sorszám> – ugyanaz az ábra mindhárom anyagban (segedlet.js, vazlatok/vii-diak.js, vii-tanari.js).
 */
import { svg, t, tm, L, P, PIROS, ZOLD, FEK, SZ } from "../viii/abrak-plusz.js";
import { ABRAK_VI as VI } from "../vi/abrak-uj.js";

const SOTET = "#1f4e79", LILA = "#7e3fa0", VIZ = "#cfe3f7", LADA = "#f6dfa9";
const B = (s, c = FEK, extra = "") => `font-weight="700" fill="${c}" ${extra}`;
/** alsó index SVG-szövegben: ix("F", "f", " = ρ", "folyadék", " · g") – páros helyeken az indexek */
const ix = (...p) => p.map((s, i) => i % 2 ? `<tspan dy="4" font-size="10">${s}</tspan>` : (i ? `<tspan dy="-4">${s}</tspan>` : s)).join("");
const A = {};

/* 2. óra – a vektor (erő) jellemzői */
A.f2_1 = svg(600, 110, m => tm(210, 20, "nagyság = a nyíl hossza (léptékkel)", B(0, ZOLD, 'font-size="13"'))
  + tm(250, 42, "F = 30 N", B(0, SOTET)) + `<circle cx="120" cy="54" r="5" fill="${FEK}"/>` + L(120, 54, 376, 54, SOTET, 3, m(0))
  + tm(120, 92, "támadáspont", B(0, PIROS, 'font-size="13"')) + tm(380, 92, "irány (a nyíl hegye)", B(0, PIROS, 'font-size="13"'))
  + t(420, 44, "Lépték: 1 cm ↔ 10 N", B(0, FEK, 'font-size="13"')) + t(420, 66, "30 N → 3 cm hosszú nyíl", 'font-size="12"'), [SOTET]);

/* 4. óra – a kölcsönhatás két hatása (= VI. o. 31. óra) */
A.f4_1 = VI.f31_1;
/* 6. óra – a dinamométer (= VI. o. 33. óra) */
A.f6_1 = VI.f33_1;
/* 9. óra – húzóerő és súrlódási erő (= VI. o. 32. óra) */
A.f9_1 = VI.f32_1;
/* 10. óra – mágnesek és töltések kölcsönhatása (= VI. o. 49. és 50. óra) */
A.f10_1 = VI.f49_1 + VI.f50_1;

/* 15. óra – egy egyenes mentén ható erők eredője */
A.f15_1 = svg(620, 130, m => `<circle cx="60" cy="36" r="5" fill="${FEK}"/>` + L(60, 28, 120, 28, SOTET, 2.5, m(0)) + t(126, 24, "20 N", B(0, SOTET, 'font-size="12"'))
  + L(60, 46, 150, 46, ZOLD, 2.5, m(1)) + t(156, 56, "30 N", B(0, ZOLD, 'font-size="12"'))
  + L(60, 86, 210, 86, PIROS, 3, m(2)) + tm(135, 116, "R = 20 + 30 = 50 N", B(0, PIROS, 'font-size="13"'))
  + L(410, 46, 350, 46, SOTET, 2.5, m(0)) + tm(370, 36, "20 N", B(0, SOTET, 'font-size="12"')) + L(410, 46, 560, 46, ZOLD, 2.5, m(1)) + tm(520, 36, "50 N", B(0, ZOLD, 'font-size="12"'))
  + `<circle cx="410" cy="46" r="5" fill="${FEK}"/>` + L(410, 86, 500, 86, PIROS, 3, m(2)) + tm(455, 116, "R = 50 − 20 = 30 N (a nagyobb irányába)", B(0, PIROS, 'font-size="13"')), [SOTET, ZOLD, PIROS]);

/* 16. óra – egymásra merőleges erők eredője */
A.f16_1 = svg(560, 215, m => `<line x1="210" y1="180" x2="210" y2="20" stroke="${SZ}" stroke-dasharray="4 4"/><line x1="90" y1="20" x2="210" y2="20" stroke="${SZ}" stroke-dasharray="4 4"/>`
  + L(90, 180, 206, 180, SOTET, 3, m(0)) + L(90, 180, 90, 24, ZOLD, 3, m(1)) + L(90, 180, 207, 24, PIROS, 3, m(2)) + `<circle cx="90" cy="180" r="5" fill="${FEK}"/>`
  + tm(150, 204, "F₁ = 30 N", B(0, SOTET, 'font-size="13"')) + t(82, 95, "F₂ = 40 N", B(0, ZOLD, 'font-size="13" text-anchor="end"')) + t(160, 92, "R = 50 N", B(0, PIROS, 'font-size="13"'))
  + t(290, 86, "R² = F₁² + F₂²", B(0)) + t(290, 114, "R² = 900 + 1600 = 2500") + t(290, 142, "R = 50 N (nem 70 N!)", B(0, PIROS)), [SOTET, ZOLD, PIROS]);

/* 17. óra – a paralelogramma-szabály */
A.f17_1 = svg(560, 170, m => `<line x1="110" y1="36" x2="290" y2="36" stroke="${SZ}" stroke-dasharray="4 4"/><line x1="230" y1="140" x2="290" y2="36" stroke="${SZ}" stroke-dasharray="4 4"/>`
  + L(60, 140, 226, 140, SOTET, 3, m(0)) + L(60, 140, 108, 40, ZOLD, 3, m(1)) + L(60, 140, 286, 38, PIROS, 3, m(2)) + `<circle cx="60" cy="140" r="5" fill="${FEK}"/>`
  + tm(145, 162, "F₁", B(0, SOTET)) + t(62, 82, "F₂", B(0, ZOLD)) + t(180, 82, "R", B(0, PIROS))
  + t(330, 80, "Az eredő a paralelogramma", 'font-size="13"') + t(330, 100, "közös pontból induló átlója.", 'font-size="13"'), [SOTET, ZOLD, PIROS]);

/* 18. óra – a sokszögszabály */
A.f18_1 = svg(620, 190, m => `<circle cx="100" cy="120" r="5" fill="${FEK}"/>` + L(100, 120, 186, 120, SOTET, 2.5, m(0)) + L(100, 120, 130, 62, ZOLD, 2.5, m(1)) + L(100, 120, 76, 76, PIROS, 2.5, m(2))
  + t(192, 125, "F₁", B(0, SOTET, 'font-size="13"')) + t(134, 60, "F₂", B(0, ZOLD, 'font-size="13"')) + t(60, 72, "F₃", B(0, PIROS, 'font-size="13"'))
  + tm(120, 172, "a testre ható erők", 'font-size="12"')
  + L(350, 140, 436, 140, SOTET, 2.5, m(0)) + L(440, 140, 469, 82, ZOLD, 2.5, m(1)) + L(470, 80, 447, 38, PIROS, 2.5, m(2)) + L(350, 140, 442, 36, FEK, 3.5, m(3))
  + t(380, 80, "R (eredő)", B(0, FEK, 'font-size="13" text-anchor="end"')) + tm(430, 172, "egymás után fűzve: az első kezdetétől az utolsó végéig", 'font-size="12"'), [SOTET, ZOLD, PIROS, FEK]);

/* 18. és 50. óra – a súly hatásai a lejtőn */
const lejto = () => svg(460, 175, m => {
  const th = Math.atan2(130, 340), dg = th * 180 / Math.PI, sn = Math.sin(th), cs = Math.cos(th);
  const px = 185.4, py = 59.5, G = 70;
  return `<path d="M40 20 L40 150 L380 150 Z" fill="#eeeeee" stroke="${FEK}" stroke-width="2"/>`
    + `<g transform="translate(180 73.5) rotate(${dg.toFixed(2)})"><rect x="-22" y="-30" width="44" height="30" fill="${LADA}" stroke="${FEK}" stroke-width="2"/></g>`
    + L(px, py, px, py + G, PIROS, 3, m(0)) + t(px + 6, py + G + 2, "G", B(0, PIROS))
    + L(px, py, px + G * sn * cs, py + G * sn * sn, ZOLD, 3, m(1)) + t(px + 30, py - 4, "lehúzza a lejtőn", B(0, ZOLD, 'font-size="12"'))
    + L(px, py, px - G * cs * sn, py + G * cs * cs, SOTET, 3, m(2)) + t(52, 138, "a lejtőhöz nyomja", B(0, SOTET, 'font-size="12"'))
    + `<circle cx="${px}" cy="${py}" r="4" fill="${FEK}"/>`;
}, [PIROS, ZOLD, SOTET]);
A.f18_2 = lejto();
A.f50_1 = lejto();

/* 21. óra – Newton III. törvénye */
A.f21_1 = svg(620, 130, m => tm(170, 20, "F' (B hat A-ra)", B(0, PIROS, 'font-size="12"')) + tm(275, 20, "F (A hat B-re)", B(0, SOTET, 'font-size="12"'))
  + L(222, 36, 124, 36, PIROS, 3, m(0)) + L(222, 36, 320, 36, SOTET, 3, m(1))
  + `<rect x="120" y="58" width="84" height="48" fill="#eeeeee" stroke="${FEK}" stroke-width="2"/><rect x="240" y="58" width="84" height="48" fill="#eeeeee" stroke="${FEK}" stroke-width="2"/>`
  + tm(162, 88, "A", B(0, SOTET, 'font-size="17"')) + tm(282, 88, "B", B(0, PIROS, 'font-size="17"'))
  + t(350, 76, "F = F', ellentétes irányúak,", 'font-size="13"') + t(350, 98, "és két KÜLÖNBÖZŐ testre hatnak!", B(0, FEK, 'font-size="13"')), [PIROS, SOTET]);

/* 22. óra – szabadtest-ábra */
A.f22_1 = svg(460, 195, m => L(60, 120, 400, 120) + `<rect x="190" y="72" width="70" height="48" fill="${LADA}" stroke="${FEK}" stroke-width="2"/>`
  + L(225, 96, 225, 18, SOTET, 3, m(0)) + t(232, 22, "N (tartóerő)", B(0, SOTET, 'font-size="13"'))
  + L(225, 96, 225, 178, PIROS, 3, m(1)) + t(232, 182, "G", B(0, PIROS))
  + L(225, 96, 345, 96, ZOLD, 3, m(2)) + tm(320, 86, "F (húzóerő)", B(0, ZOLD, 'font-size="13"'))
  + L(225, 96, 112, 96, LILA, 3, m(3)) + tm(130, 86, ix("F", "s", ""), B(0, LILA, 'font-size="13"')) + `<circle cx="225" cy="96" r="5" fill="${FEK}"/>`, [SOTET, PIROS, ZOLD, LILA]);

/* 24. óra – Hooke törvénye: erő–megnyúlás grafikon (= VI. o. 33. óra) */
A.f24_1 = VI.f33_2;

/* 31. óra – a mechanikai munka */
A.f31_1 = svg(600, 125, m => tm(236, 22, "elmozdulás: d", B(0, PIROS, 'font-size="13"')) + L(30, 92, 560, 92)
  + `<rect x="60" y="52" width="54" height="40" fill="${LADA}" stroke="${FEK}" stroke-width="2"/><rect x="360" y="52" width="54" height="40" fill="${LADA}" stroke="${FEK}" stroke-width="2"/>`
  + tm(87, 44, "kezdet", `fill="${SZ}" font-size="12"`) + tm(387, 44, "vég", `fill="${SZ}" font-size="12"`)
  + L(114, 72, 196, 72, ZOLD, 3, m(0)) + tm(150, 64, "F", B(0, ZOLD, 'font-size="13"')) + L(87, 108, 384, 108, PIROS, 2, m(1))
  + t(440, 66, "L = F · d", B(0, SOTET, 'font-size="18"')) + t(440, 88, "1 J = 1 N · 1 m", 'font-size="12"'), [ZOLD, PIROS]);

/* 37. óra – az inga: a mechanikai energia megmaradása */
A.f37_1 = svg(600, 170, () => L(180, 16, 300, 16, FEK, 4) + L(240, 16, 172, 88, SZ, 1.5) + L(240, 16, 240, 108, SZ, 1.5) + L(240, 16, 308, 88, SZ, 1.5)
  + `<circle cx="172" cy="92" r="12" fill="${SOTET}" stroke="${FEK}" stroke-width="1.5"/><circle cx="308" cy="92" r="12" fill="${SOTET}" stroke="${FEK}" stroke-width="1.5"/><circle cx="240" cy="114" r="12" fill="${PIROS}" stroke="${FEK}" stroke-width="1.5"/>`
  + t(152, 116, "fent: helyzeti energia", B(0, SOTET, 'font-size="12" text-anchor="end"')) + t(258, 140, "lent: mozgási energia", B(0, PIROS, 'font-size="12"'))
  + t(380, 62, ix("E", "p", " = m · g · h"), B(0, SOTET, 'font-size="14"')) + t(380, 90, ix("E", "k", " = m · v² / 2"), B(0, PIROS, 'font-size="14"'))
  + t(380, 118, ix("E", "p", " + E", "k", " = állandó"), B(0, FEK, 'font-size="14"')));

/* 48. óra – az emelő */
A.f48_1 = svg(600, 140, m => L(100, 30, 380, 30, SZ, 1.5, m(0)) + L(380, 30, 100, 30, SZ, 1.5, m(0)) + L(270, 24, 270, 36, SZ, 1.5)
  + tm(185, 22, "d₁", B(0, FEK, 'font-size="13"')) + tm(325, 22, "d₂", B(0, FEK, 'font-size="13"'))
  + L(100, 58, 380, 58, FEK, 5) + `<path d="M270 60 L250 96 L290 96 Z" fill="#9ca3af" stroke="${FEK}" stroke-width="1.5"/>` + tm(270, 114, "forgástengely", 'font-size="12"')
  + L(102, 60, 102, 100, PIROS, 3, m(1)) + t(108, 104, "F₁", B(0, PIROS, 'font-size="13"')) + L(378, 60, 378, 100, SOTET, 3, m(2)) + t(384, 104, "F₂", B(0, SOTET, 'font-size="13"'))
  + t(420, 52, "Egyensúly:", B(0, FEK, 'font-size="13"')) + t(420, 78, "F₁ · d₁ = F₂ · d₂", B(0, SOTET, 'font-size="14"')), [SZ, PIROS, SOTET]);

/* 49. óra – állócsiga és mozgócsiga */
A.f49_1 = svg(560, 195, m => {
  const kor = (x, y) => `<circle cx="${x}" cy="${y}" r="22" fill="#fff" stroke="${FEK}" stroke-width="2"/>`, teher = (x, y) => `<rect x="${x - 17}" y="${y}" width="34" height="28" fill="#9ca3af" stroke="${FEK}" stroke-width="1.5"/>`;
  return L(50, 14, 230, 14, FEK, 3) + L(140, 14, 140, 30) + kor(140, 52) + L(118, 52, 118, 132, "#a0522d", 1.5) + teher(118, 132) + L(162, 52, 162, 150, PIROS, 2.5, m(0)) + t(170, 148, "F = G", B(0, PIROS, 'font-size="12"'))
    + tm(140, 184, "állócsiga: irányt vált", B(0, FEK, 'font-size="12"'))
    + L(330, 14, 510, 14, FEK, 3) + L(378, 14, 378, 100, "#a0522d", 1.5) + L(422, 100, 422, 18, PIROS, 2.5, m(0)) + t(430, 38, "F = G / 2", B(0, PIROS, 'font-size="12"'))
    + kor(400, 100) + L(400, 122, 400, 132) + teher(400, 132) + tm(400, 184, "mozgócsiga: fele erő", B(0, FEK, 'font-size="12"'));
}, [PIROS]);

/* 54. óra – a nyomás */
A.f54_1 = svg(560, 110, () => L(30, 92, 540, 92) + `<rect x="60" y="64" width="110" height="28" fill="${PIROS}" stroke="${FEK}"/><rect x="390" y="10" width="36" height="82" fill="${PIROS}" stroke="${FEK}"/>`
  + tm(115, 46, "nagy felület → kis nyomás", B(0, FEK, 'font-size="12"')) + tm(280, 66, "p = F / A", B(0, SOTET, 'font-size="17"'))
  + t(440, 40, "kis felület →", B(0, FEK, 'font-size="12"')) + t(440, 60, "nagy nyomás", B(0, FEK, 'font-size="12"')));

/* 55. óra – a hidrosztatikai nyomás: a palack oldalán kifolyó vízsugarak */
A.f55_1 = svg(560, 205, () => tm(90, 16, "víz", `fill="${SOTET}" font-size="12"`) + `<rect x="50" y="24" width="80" height="150" fill="${VIZ}" stroke="${FEK}" stroke-width="2"/>`
  + P("M130 62 Q150 66 158 98", SOTET, 2) + P("M130 104 Q172 108 188 152", SOTET, 2) + P("M130 146 Q196 150 214 200", SOTET, 2)
  + t(270, 72, "Mélyebben nagyobb a nyomás:", B(0, FEK, 'font-size="13"')) + t(270, 102, "p = ρ · g · h", B(0, SOTET, 'font-size="17"')) + t(270, 128, "(h – a folyadékoszlop magassága)", 'font-size="12"'));

/* 55. óra – közlekedőedények */
A.f55_2 = svg(560, 200, () => {
  const v = 70; // a vízszint
  let s = `<rect x="50" y="130" width="305" height="20" fill="${VIZ}"/><rect x="50" y="${v}" width="25" height="${130 - v}" fill="${VIZ}"/><rect x="110" y="${v}" width="80" height="${130 - v}" fill="${VIZ}"/>`;
  s += `<path d="M${230 + (v - 30) * 25 / 80} ${v} L${310 - (v - 30) * 25 / 80} ${v} L285 110 L285 130 L255 130 L255 110 Z" fill="${VIZ}"/><path d="M340 130 L355 130 L379 ${v} L364 ${v} Z" fill="${VIZ}"/>`;
  s += `<line x1="30" y1="${v}" x2="420" y2="${v}" stroke="${SOTET}" stroke-dasharray="5 4"/>`;
  s += P("M50 30 L50 150 L355 150 L355 130 L395 30") + P("M75 30 L75 130 L110 130 L110 30") + P("M190 30 L190 130 L255 130 L255 110 L230 30") + P("M310 30 L285 110 L285 130 L340 130 L380 30");
  return s + tm(240, 176, "Közlekedőedények: a folyadék", 'font-size="13"') + tm(240, 195, "mindegyik szárban ugyanolyan magas", B(0, SOTET, 'font-size="13"'));
});

/* 59. óra – Arkhimédész törvénye */
A.f59_1 = svg(600, 165, m => `<rect x="40" y="24" width="150" height="112" fill="${VIZ}" stroke="${FEK}" stroke-width="2"/><rect x="88" y="70" width="52" height="36" fill="#9ca3af" stroke="${FEK}" stroke-width="1.5"/>`
  + L(114, 88, 114, 28, SOTET, 3, m(0)) + tm(114, 16, ix("F", "f", " (felhajtóerő)"), B(0, SOTET, 'font-size="12"'))
  + L(114, 88, 114, 148, PIROS, 3, m(1)) + t(120, 158, "G", B(0, PIROS, 'font-size="13"')) + `<circle cx="114" cy="88" r="4" fill="${FEK}"/>`
  + t(220, 40, ix("F", "f", " = ρ", "folyadék", " · g · V", "test", ""), B(0, SOTET, 'font-size="14"'))
  + t(220, 70, ix("F", "f", " = a kiszorított folyadék súlya"), 'font-size="13"')
  + t(220, 98, ix("G > F", "f", ": elmerül · G = F", "f", ": lebeg / úszik"), 'font-size="13"'), [SOTET, PIROS]);

/* 65. óra – a hullám: amplitúdó és hullámhossz */
A.f65_1 = svg(580, 120, m => {
  const pts = []; for (let x = 40; x <= 540; x += 5) pts.push(`${x},${(66 - 28 * Math.sin(2 * Math.PI * (x - 40) / 200)).toFixed(1)}`);
  return `<line x1="30" y1="66" x2="550" y2="66" stroke="${SZ}" stroke-dasharray="4 4"/><polyline points="${pts.join(" ")}" fill="none" stroke="${SOTET}" stroke-width="2.5"/>`
    + L(190, 66, 190, 92, PIROS, 2, m(0)) + t(198, 112, "amplitúdó", `fill="${PIROS}" font-size="12"`)
    + L(90, 16, 286, 16, ZOLD, 2, m(1)) + tm(190, 11, "hullámhossz", `fill="${ZOLD}" font-size="12"`) + L(90, 10, 90, 34, ZOLD, 1) + L(290, 10, 290, 34, ZOLD, 1);
}, [PIROS, ZOLD]);

export const ABRAK_VII = A;
