/**
 * VI. OSZTÁLY – A TANÁRNŐ 2026–2027-ES ANYAGÁNAK ÁBRÁI (tanulási segédlet, diákvázlat, tanári anyag)
 * ------------------------------------------------------------------------------------------------
 * A PDF-ek ábráit Claude rajzolta újra SVG-ben (a PDF-ben vektorrajzok voltak, feliratokkal).
 * Kulcs: f<óra>_<sorszám> – ugyanaz az ábra mindhárom anyagban (segedlet.js, vazlatok/vi-diak.js, vi-tanari.js).
 */
import { svg, t, tm, L, P, grafikon, elem, izzo, kapcs, KEK, PIROS, ZOLD, FEK, SZ, NAR } from "../viii/abrak-plusz.js";

const SOTET = "#1f4e79", BARNA = "#a16207";
const A = {};

/* 5. óra – a vonalzó */
A.f5_1 = svg(560, 160, () => {
  const x0 = 40, cm = 60;
  let s = `<rect x="${x0 - 10}" y="62" width="${8 * cm + 20}" height="50" fill="#fef3c7" stroke="${FEK}" stroke-width="2"/>`;
  for (let mm = 0; mm <= 80; mm++) { const x = x0 + mm * cm / 10, h = mm % 10 === 0 ? 18 : mm % 5 === 0 ? 12 : 7; s += L(x, 62, x, 62 + h, FEK, mm % 10 ? 1 : 1.6); if (mm % 10 === 0) s += tm(x, 104, mm / 10, 'font-size="13"'); }
  s += `<rect x="${x0 + 2 * cm}" y="34" width="${3.4 * cm}" height="24" fill="#5b9bd5" stroke="${SOTET}" stroke-width="2"/>`;
  s += tm(x0 + 3.7 * cm, 26, "ceruza: 3,4 cm = 34 mm", `font-weight="700" fill="${SOTET}"`);
  s += t(x0 - 10, 140, "méréshatár: 8 cm", `font-weight="700" fill="${PIROS}"`) + t(300, 140, "legkisebb osztás: 1 mm", `font-weight="700" fill="${ZOLD}"`);
  return s;
});

/* 8. óra – szabálytalan test térfogata mérőhengerrel */
A.f8_1 = svg(560, 270, m => {
  const henger = (x, viz, ko) => {
    const Y = v => 230 - v * 4; let s = `<rect x="${x}" y="${Y(viz)}" width="70" height="${viz * 4}" fill="#cfe3f7"/>`;
    s += P(`M${x} ${Y(55)} L${x} 230 L${x + 70} 230 L${x + 70} ${Y(55)}`, FEK, 2);
    for (let v = 0; v <= 50; v += 5) s += L(x + 70, Y(v), x + 70 - (v % 10 ? 8 : 16), Y(v), FEK, 1.4) + (v % 10 ? "" : t(x + 76, Y(v) + 4, v, 'font-size="12"'));
    if (ko) s += `<ellipse cx="${x + 30}" cy="214" rx="18" ry="12" fill="#9ca3af" stroke="${FEK}" stroke-width="2"/>`;
    return s;
  };
  return henger(80, 30, false) + henger(300, 42, true)
    + tm(115, 256, "V₁ = 30 cm³", `font-weight="700" fill="${SOTET}"`) + tm(335, 256, "V₂ = 42 cm³", `font-weight="700" fill="${SOTET}"`)
    + L(185, 100, 280, 100, FEK, 2, m(0)) + tm(232, 90, "+ kavics", 'font-weight="700"')
    + t(420, 120, "V = V₂ − V₁", `font-weight="700" fill="${PIROS}"`) + t(420, 145, "= 12 cm³", `font-weight="700" fill="${PIROS}"`);
}, [FEK]);

/* 9. óra – az idő egységei */
A.f9_1 = svg(560, 80, () => [["1 perc (min)", "= 60 s"], ["1 óra (h)", "= 60 min = 3600 s"], ["1 nap", "= 24 h"]].map(([a, b], i) => {
  const x = 10 + i * 185; return `<rect x="${x}" y="8" width="170" height="62" rx="4" fill="#eef3fb" stroke="#94a3b8"/>` + tm(x + 85, 34, a, `font-weight="700" fill="${SOTET}"`) + tm(x + 85, 56, b, 'font-size="13"');
}).join(""));

/* 16. óra – egyenes és görbe vonalú pálya */
A.f16_1 = svg(560, 150, () => `<line x1="30" y1="100" x2="230" y2="100" stroke="${SOTET}" stroke-width="2.5" stroke-dasharray="7 5"/><circle cx="240" cy="100" r="10" fill="${SOTET}"/>`
  + tm(130, 135, "egyenes vonalú pálya", `font-weight="700" fill="${SOTET}" font-size="13"`)
  + P("M300 110 Q410 -10 520 100", PIROS, 2.5, "none", 'stroke-dasharray="7 5"') + `<circle cx="526" cy="104" r="10" fill="${PIROS}"/>`
  + tm(410, 135, "görbe vonalú pálya (eldobott labda)", `font-weight="700" fill="${PIROS}" font-size="13"`));

/* 19. óra – két egyenletesen mozgó test */
A.f19_1 = grafikon({ xmax: 10, ymax: 50, xlep: 1, ylep: 10, xfel: "t (s)", yfel: "d (m)",
  sorok: [{ pts: [[0, 0], [10, 50]], c: SOTET, nev: "A: 5 m/s", nx: 7.6, ny: 47 }, { pts: [[0, 0], [10, 20]], c: PIROS, nev: "B: 2 m/s", nx: 8.2, ny: 22.5 }] });

/* 20. óra – kerékpáros: halad, áll, lassabban halad */
A.f20_1 = grafikon({ xmax: 8, ymax: 40, xlep: 1, ylep: 10, xfel: "t (s)", yfel: "d (m)", sorok: [{ pts: [[0, 0], [3, 30], [5, 30], [8, 40]], c: SOTET }] });

/* 26. óra – a kétkarú mérleg */
A.f26_1 = `<svg viewBox="0 0 460 210" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13" style="max-width:460px">
  <line x1="120" y1="60" x2="340" y2="60" stroke="#111" stroke-width="3"/><path d="M222 72 L230 54 L238 72 Z" fill="#111"/><line x1="230" y1="60" x2="230" y2="170" stroke="#111" stroke-width="3"/>
  <line x1="230" y1="54" x2="230" y2="30" stroke="#c0392b" stroke-width="2"/><text x="236" y="34" fill="#c0392b">mutató</text>
  <rect x="175" y="170" width="110" height="10" fill="#bbb" stroke="#111"/>
  <path d="M120 60 L95 120 M120 60 L145 120" stroke="#777"/><line x1="80" y1="120" x2="160" y2="120" stroke="#111" stroke-width="3"/><rect x="105" y="96" width="26" height="24" fill="#f2c94c" stroke="#111"/><text x="120" y="142" text-anchor="middle">mérendő test</text>
  <path d="M340 60 L315 120 M340 60 L365 120" stroke="#777"/><line x1="300" y1="120" x2="380" y2="120" stroke="#111" stroke-width="3"/>
  <rect x="318" y="104" width="14" height="16" fill="#999" stroke="#111"/><rect x="334" y="108" width="12" height="12" fill="#999" stroke="#111"/><rect x="348" y="111" width="10" height="9" fill="#999" stroke="#111"/><text x="340" y="142" text-anchor="middle">súlyok</text></svg>`;

/* 31. óra – a kölcsönhatás két hatása */
A.f31_1 = svg(560, 170, m => tm(130, 22, "mozgásállapot-változás", `font-weight="700" fill="${SOTET}"`) + tm(420, 22, "alakváltozás", `font-weight="700" fill="${PIROS}"`)
  + L(20, 140, 260, 140) + L(50, 140, 70, 50, FEK, 5) + `<circle cx="110" cy="118" r="22" fill="#fff" stroke="${FEK}" stroke-width="2"/>` + L(140, 112, 230, 82, SOTET, 3, m(0))
  + `<ellipse cx="350" cy="112" rx="32" ry="24" fill="#f9c6d0" stroke="${FEK}" stroke-width="2"/>` + tm(350, 158, "előtte", 'font-size="13"')
  + L(470, 50, 470, 92, PIROS, 3, m(1)) + `<ellipse cx="470" cy="118" rx="48" ry="12" fill="#f9c6d0" stroke="${FEK}" stroke-width="2"/>` + tm(470, 158, "összenyomva", 'font-size="13"'), [SOTET, PIROS]);

/* 32. óra – húzóerő és súrlódási erő */
A.f32_1 = svg(560, 130, m => `<rect x="230" y="40" width="90" height="60" fill="#f6dfa9" stroke="${FEK}" stroke-width="2"/>` + tm(275, 76, "láda", 'font-weight="700"')
  + L(60, 100, 520, 100) + Array.from({ length: 24 }, (_, i) => L(66 + i * 19, 100, 56 + i * 19, 114, SZ, 1)).join("")
  + L(320, 70, 440, 70, ZOLD, 3, m(0)) + tm(385, 58, "húzóerő", `font-weight="700" fill="${ZOLD}"`)
  + L(230, 86, 130, 86, "#7e3fa0", 3, m(1)) + tm(170, 74, "súrlódási erő", `font-weight="700" fill="#7e3fa0"`), [ZOLD, "#7e3fa0"]);

/* 33. óra – a dinamométer */
A.f33_1 = svg(360, 290, () => {
  let s = L(110, 20, 250, 20, FEK, 3) + L(180, 20, 180, 40) + `<rect x="150" y="40" width="60" height="160" fill="#eef3fb" stroke="${FEK}" stroke-width="2"/>`;
  s += P("M180 46 " + Array.from({ length: 10 }, (_, i) => `L${i % 2 ? 166 : 194} ${56 + i * 12}`).join(" ") + " L180 176", SZ, 1.6);
  for (let n = 0; n <= 5; n++) { const y = 60 + n * 26; s += L(210, y, 222, y) + t(228, y + 5, n + " N", 'font-size="13"'); }
  s += L(150, 138, 222, 138, PIROS, 3) + t(70, 143, "mutató", `font-weight="700" fill="${PIROS}"`) + t(90, 100, "rugó", 'font-weight="700"');
  s += L(180, 200, 180, 222) + `<rect x="158" y="222" width="44" height="48" fill="#9ca3af" stroke="${FEK}" stroke-width="2"/>` + t(90, 215, "kampó", 'font-weight="700"');
  return s;
});
/* 33. óra – a rugó erő–megnyúlás grafikonja */
A.f33_2 = grafikon({ xmax: 10, ymax: 5, xlep: 2, ylep: 1, xfel: "Δl (cm)", yfel: "F (N)", sorok: [{ pts: [[0, 0], [10, 5]], c: SOTET }, { pts: [[2, 1], [4, 2], [6, 3], [8, 4]], c: PIROS, pont: true, vonal: false }] });

/* 34. óra – a súly a Földön és a Holdon */
A.f34_1 = svg(640, 130, () => `<circle cx="70" cy="65" r="48" fill="#d1ead6" stroke="${FEK}" stroke-width="2"/>` + tm(70, 70, "Föld", 'font-weight="700"')
  + t(126, 58, "G = 50 kg · 10 N/kg = 500 N", `font-weight="700" fill="${SOTET}" font-size="13"`) + t(126, 80, "tömeg: 50 kg", 'font-size="13"')
  + `<circle cx="400" cy="65" r="48" fill="#e5e7eb" stroke="${FEK}" stroke-width="2"/>` + tm(400, 70, "Hold", 'font-weight="700"')
  + t(456, 58, "G = 50 kg · 1,6 N/kg", `font-weight="700" fill="${SOTET}" font-size="13"`) + t(456, 78, "= 80 N", `font-weight="700" fill="${SOTET}" font-size="13"`) + t(456, 100, "tömeg: 50 kg", 'font-size="13"'));

/* 39. óra – egy tavaszi nap hőmérséklete */
A.f39_1 = grafikon({ xmax: 24, ymax: 20, xlep: 4, ylep: 5, xfel: "óra", yfel: "t (°C)", sorok: [{ pts: [[0, 4], [4, 2], [8, 6], [12, 14], [16, 17], [20, 10], [24, 5]], c: PIROS, pont: true }] });

/* 41. óra – a hőtágulás */
A.f41_1 = svg(560, 150, m => tm(130, 22, "hideg rúd", `font-weight="700" fill="${SOTET}"`) + `<rect x="30" y="32" width="200" height="18" fill="#bdbdbd" stroke="${FEK}"/>`
  + `<rect x="30" y="86" width="226" height="18" fill="#f4a535" stroke="${FEK}"/>` + L(226, 95, 250, 95, PIROS, 2, m(0)) + tm(140, 128, "meleg rúd – hosszabb", `font-weight="700" fill="${PIROS}"`)
  + Array.from({ length: 5 }, (_, i) => `<rect x="${300 + i * 52}" y="64" width="44" height="7" fill="${FEK}"/>`).join("")
  + tm(424, 104, "sínek között hézag –", 'font-weight="700" font-size="13"') + tm(424, 122, "nyáron kitágulnak", 'font-weight="700" font-size="13"'), [PIROS]);

/* 49. óra – mágnesek kölcsönhatása */
A.f49_1 = svg(560, 110, m => {
  const mag = (x, b, j) => `<rect x="${x}" y="22" width="44" height="28" fill="${b === "É" ? "#e74c3c" : "#3b8fd8"}" stroke="${FEK}" stroke-width="2"/><rect x="${x + 44}" y="22" width="44" height="28" fill="${j === "É" ? "#e74c3c" : "#3b8fd8"}" stroke="${FEK}" stroke-width="2"/>` + tm(x + 22, 41, b, 'fill="#fff" font-weight="700"') + tm(x + 66, 41, j, 'fill="#fff" font-weight="700"');
  return mag(10, "D", "É") + mag(130, "D", "É") + L(102, 36, 124, 36, ZOLD, 2.5, m(0)) + tm(115, 84, "különböző pólusok: VONZÁS", `font-weight="700" fill="${ZOLD}" font-size="13"`)
    + mag(290, "D", "É") + mag(450, "É", "D") + L(400, 36, 384, 36, PIROS, 2.5, m(1)) + L(420, 36, 440, 36, PIROS, 2.5, m(1)) + tm(424, 84, "egyforma pólusok: TASZÍTÁS", `font-weight="700" fill="${PIROS}" font-size="13"`);
}, [ZOLD, PIROS]);

/* 50. óra – töltések kölcsönhatása */
A.f50_1 = svg(560, 100, () => {
  const q = (x, j) => `<circle cx="${x}" cy="36" r="18" fill="${j === "+" ? "#fde2e2" : "#dbe7f6"}" stroke="${FEK}" stroke-width="2"/>` + tm(x, 43, j, 'font-weight="700" font-size="18"');
  return q(55, "+") + q(115, "+") + tm(85, 84, "taszítják egymást", `font-weight="700" fill="${PIROS}" font-size="13"`)
    + q(250, "−") + q(310, "−") + tm(280, 84, "taszítják egymást", `font-weight="700" fill="${PIROS}" font-size="13"`)
    + q(445, "+") + q(505, "−") + tm(475, 84, "vonzzák egymást", `font-weight="700" fill="${ZOLD}" font-size="13"`);
});

/* 52. óra – az egyszerű áramkör és a jelek */
A.f52_1 = svg(640, 200, () => `<rect x="30" y="40" width="240" height="120" fill="none" stroke="${FEK}" stroke-width="2"/>` + elem(150, 40) + izzo(270, 100) + kapcs(135, 160)
  + elem(340, 40) + t(370, 45, "elem / áramforrás (hosszabb vonal: +)", 'font-size="13"')
  + izzo(340, 100) + t(370, 105, "izzó (fogyasztó)", 'font-size="13"')
  + kapcs(325, 160) + t(370, 165, "kapcsoló (nyitott)", 'font-size="13"'));

/* 53. óra – soros és párhuzamos kapcsolás */
A.f53_1 = svg(560, 220, () => `<rect x="20" y="40" width="230" height="120" fill="none" stroke="${FEK}" stroke-width="2"/>` + elem(135, 40) + izzo(90, 160) + izzo(180, 160)
  + tm(135, 195, "SOROS: egy út – ha egy izzó kiég,", 'font-weight="700" font-size="12"') + tm(135, 211, "a másik is elalszik", 'font-weight="700" font-size="12"')
  + `<rect x="300" y="40" width="230" height="120" fill="none" stroke="${FEK}" stroke-width="2"/>` + L(300, 100, 530, 100) + elem(415, 40) + izzo(415, 100) + izzo(415, 160)
  + tm(415, 195, "PÁRHUZAMOS: külön ágak –", 'font-weight="700" font-size="12"') + tm(415, 211, "a másik tovább világít", 'font-weight="700" font-size="12"'));

/* 61. óra – az árnyék */
A.f61_1 = svg(560, 200, () => `<circle cx="50" cy="100" r="16" fill="#facc15" stroke="${NAR}" stroke-width="2"/>` + tm(50, 140, "fényforrás", 'font-size="13"')
  + L(50, 100, 470, 30, NAR, 1.6) + L(50, 100, 470, 170, NAR, 1.6)
  + `<circle cx="220" cy="100" r="28" fill="#555" stroke="${FEK}" stroke-width="2"/>` + tm(220, 148, "átlátszatlan test", 'font-size="13"')
  + L(474, 10, 474, 190, FEK, 3) + `<rect x="466" y="30" width="8" height="140" fill="#333"/>` + t(482, 24, "ernyő", 'font-size="13"') + t(486, 105, "árnyék", 'font-weight="700"')
  + tm(260, 22, "a fény egyenes vonalban terjed", `font-weight="700" fill="${NAR}" font-size="13"`));

/* 62. óra – a napfogyatkozás */
A.f62_1 = svg(560, 170, () => tm(280, 18, "Napfogyatkozás: a Hold a Nap és a Föld közé kerül, árnyéka a Földre esik", 'font-weight="700" font-size="12"')
  + `<circle cx="80" cy="95" r="50" fill="#fcd34d" stroke="${NAR}" stroke-width="2"/>` + tm(80, 100, "Nap", 'font-weight="700"')
  + L(80, 45, 470, 102, NAR, 1.4) + L(80, 145, 470, 88, NAR, 1.4)
  + `<circle cx="330" cy="95" r="11" fill="#bbb" stroke="${FEK}" stroke-width="1.5"/>` + tm(330, 128, "Hold", 'font-size="13"')
  + `<circle cx="470" cy="95" r="26" fill="#6fa8dc" stroke="${FEK}" stroke-width="2"/>` + tm(470, 140, "Föld", 'font-size="13"'));

/* 63. óra – visszaverődés és törés */
A.f63_1 = svg(560, 170, m => L(30, 130, 250, 130, FEK, 3) + `<line x1="140" y1="30" x2="140" y2="130" stroke="#999" stroke-dasharray="4 4"/>`
  + L(60, 40, 138, 128, NAR, 2.5, m(0)) + L(140, 130, 220, 40, NAR, 2.5, m(0)) + t(30, 30, "beeső fény", `fill="${NAR}" font-size="13"`) + t(180, 30, "visszavert fény", `fill="${NAR}" font-size="13"`) + tm(140, 152, "tükör", 'font-size="13"')
  + `<rect x="300" y="80" width="240" height="70" fill="#cfe3f7"/>` + L(300, 80, 540, 80, SOTET, 1)
  + L(320, 20, 398, 78, NAR, 2.5) + L(400, 80, 430, 142, NAR, 2.5, m(0)) + t(430, 40, "a fény megtörik", `fill="${NAR}" font-size="13"`) + t(500, 140, "víz", `fill="${SOTET}" font-size="13"`), [NAR]);

export const ABRAK_VI = A;
