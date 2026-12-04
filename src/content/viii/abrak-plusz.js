/**
 * VIII. OSZTÁLY – PÓTLÓLAGOS SZEMLÉLTETŐ ÁBRÁK (2026-12-02, a tanárnő kérése: „kevés a szemléltető a leckéknél,
 * főleg a 8.-nál”). Claude rajzai (SVG): kapcsolási rajzok, grafikonok, kísérleti elrendezések.
 *
 * Kulcs: a RÉGI (viii/modul-*.js) lecke száma. Minden bejegyzés: { utan, id, svg, felirat }
 *   utan:    a lecke szövegének az a címsora (eleje), amelynek a SZAKASZA VÉGÉRE kerül az ábra
 *   felirat: az ábra alatti magyarázó sor
 * A content/index.js teszi be a leckék szövegébe (a tanmenet szerinti órákba így automatikusan bekerülnek).
 */
import { ABRAK8 } from "../vazlatok/viii-2-vazlat.js";

const KEK = "#1d4ed8", PIROS = "#c0392b", ZOLD = "#15803d", FEK = "#111", SZ = "#6b7280", NAR = "#ea580c", SARGA = "#f2c94c";
const nyil = (id, c) => `<marker id="${id}" markerWidth="5" markerHeight="5" refX="4.5" refY="2.5" orient="auto"><path d="M0 0 L5 2.5 L0 5z" fill="${c}"/></marker>`;
let _n = 0; // egyedi jelölő-azonosítók (egy oldalon több ábra is lehet)
function svg(w, h, belso, szinek = []) {
  const p = "p" + (++_n) + "_";
  const defs = szinek.map((c, i) => nyil(p + i, c)).join("");
  const s = belso((i) => `url(#${p}${i})`);
  return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="15" style="max-width:${w}px"><defs>${defs}</defs>${s}</svg>`;
}
const t = (x, y, s, o = "") => `<text x="${x}" y="${y}" ${o}>${s}</text>`;
const tm = (x, y, s, o = "") => t(x, y, s, `text-anchor="middle" ${o}`);
const L = (x1, y1, x2, y2, c = FEK, w = 2, m = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" ${m ? `marker-end="${m}"` : ""}/>`;
const P = (d, c = FEK, w = 2, f = "none", e = "") => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}" ${e}/>`;

/* --- áramköri jelek --- */
const elem = (x, y, fugg = false) => fugg
  ? `<rect x="${x - 16}" y="${y - 10}" width="32" height="20" fill="#fff" stroke="none"/>${L(x - 14, y - 5, x + 14, y - 5)}${L(x - 8, y + 5, x + 8, y + 5, FEK, 5)}${t(x + 18, y - 4, "+", 'font-size="13"')}${t(x + 12, y + 14, "−", 'font-size="13"')}`
  : `<rect x="${x - 10}" y="${y - 16}" width="20" height="32" fill="#fff" stroke="none"/>${L(x - 5, y - 14, x - 5, y + 14)}${L(x + 5, y - 8, x + 5, y + 8, FEK, 5)}${t(x - 11, y - 18, "+", 'font-size="13"')}${t(x + 4, y - 18, "−", 'font-size="13"')}`;
const izzo = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="${FEK}" stroke-width="2"/>${L(x - 9, y - 9, x + 9, y + 9)}${L(x - 9, y + 9, x + 9, y - 9)}`;
const mero = (x, y, b) => `<circle cx="${x}" cy="${y}" r="14" fill="#fff" stroke="${FEK}" stroke-width="2"/>${tm(x, y + 5, b, 'font-weight="700"')}`;
const ell = (x, y, b, fugg = false) => fugg
  ? `<rect x="${x - 9}" y="${y - 22}" width="18" height="44" fill="#fff" stroke="${FEK}" stroke-width="2"/>${t(x + 14, y + 5, b, 'font-weight="700"')}`
  : `<rect x="${x - 22}" y="${y - 9}" width="44" height="18" fill="#fff" stroke="${FEK}" stroke-width="2"/>${tm(x, y - 15, b, 'font-weight="700"')}`;
const kapcs = (x, y) => `<rect x="${x - 4}" y="${y - 6}" width="38" height="12" fill="#fff"/><circle cx="${x}" cy="${y}" r="3.5" fill="${FEK}"/>${L(x, y, x + 26, y - 14)}<circle cx="${x + 30}" cy="${y}" r="3.5" fill="${FEK}"/>`;

/** vonaldiagram: pontsorok, tengelyfeliratok (y lehet negatív is) */
function grafikon({ w = 480, h = 300, xmax, ymin = 0, ymax, xlep, ylep, xfel, yfel, sorok, cimkek = [] }) {
  const x0 = 64, y0 = h - 54, gw = w - 120, gh = h - 96, X = x => x0 + x / xmax * gw, Y = y => y0 - (y - ymin) / (ymax - ymin) * gh;
  let s = "";
  for (let x = 0; x <= xmax + 1e-9; x += xlep) s += `<line x1="${X(x)}" y1="${y0}" x2="${X(x)}" y2="${Y(ymax)}" stroke="#e2ded3"/>${tm(X(x), y0 + 18, String(x).replace(".", ","), 'font-size="13"')}`;
  for (let y = ymin; y <= ymax + 1e-9; y += ylep) s += `<line x1="${x0}" y1="${Y(y)}" x2="${X(xmax)}" y2="${Y(y)}" stroke="#e2ded3"/>${t(x0 - 8, Y(y) + 4, String(+y.toFixed(2)).replace(".", ","), 'text-anchor="end" font-size="13"')}`;
  s += L(x0, Y(Math.max(0, ymin)), X(xmax) + 14, Y(Math.max(0, ymin))) + L(x0, y0, x0, Y(ymax) - 14);
  s += t(X(xmax) + 12, y0 + 40, xfel, 'text-anchor="end" font-weight="700" font-size="14"') + t(x0 + 8, Y(ymax) - 18, yfel, 'font-weight="700" font-size="14"');
  for (const { pts, c = PIROS, d = "", pont = false, vonal = true, nev, nx, ny } of sorok) {
    if (vonal) s += `<polyline points="${pts.map(([x, y]) => X(x) + "," + Y(y)).join(" ")}" fill="none" stroke="${c}" stroke-width="3" ${d ? `stroke-dasharray="${d}"` : ""} stroke-linejoin="round"/>`;
    if (pont) s += pts.map(([x, y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="4.5" fill="${c}"/>`).join("");
    if (nev) s += t(X(nx), Y(ny), nev, `fill="${c}" font-weight="700" font-size="14"`);
  }
  for (const [x, y, s2, c = FEK] of cimkek) s += t(X(x), Y(y), s2, `fill="${c}" font-weight="700" font-size="14"`);
  return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14" style="max-width:${w}px">${s}</svg>`;
}

/** vízszintes oszlopdiagram */
function oszlop(adat, mx, egyseg, felirat, w = 520) {
  const x0 = 160, gw = w - x0 - 80, h = 36 + adat.length * 40;
  return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14" style="max-width:${w}px">` + adat.map(([nev, e], i) => {
    const y = 10 + i * 40, b = Math.max(4, e / mx * gw);
    return t(x0 - 10, y + 20, nev, 'text-anchor="end" font-weight="700"') + `<rect x="${x0}" y="${y}" width="${b}" height="28" fill="${i % 2 ? "#93c5fd" : KEK}"/>` + t(x0 + b + 8, y + 19, String(e).replace(".", ",") + egyseg, 'font-weight="700"');
  }).join("") + L(x0, 4, x0, 10 + adat.length * 40) + tm(w / 2, h - 4, felirat, 'font-size="12" fill="#333"') + "</svg>";
}

/* ====================================================================== ÁBRÁK */
const A = {};

/* 15 – a halmazállapot-változások körforgása */
A.halmazKor = svg(560, 300, m => {
  const box = (x, y, s, f) => `<rect x="${x - 62}" y="${y - 22}" width="124" height="44" rx="10" fill="${f}" stroke="${FEK}" stroke-width="2"/>${tm(x, y + 6, s, 'font-weight="700" font-size="16"')}`;
  const G = [280, 46], Sz = [90, 240], F = [470, 240];
  return box(...G, "gáz", "#e0f2fe") + box(...Sz, "szilárd", "#e5e7eb") + box(...F, "folyékony", "#bfdbfe")
    + L(155, 232, 404, 232, PIROS, 3, m(0)) + tm(280, 222, "olvadás", `fill="${PIROS}" font-weight="700"`)
    + L(404, 252, 155, 252, KEK, 3, m(1)) + tm(280, 274, "fagyás", `fill="${KEK}" font-weight="700"`)
    + L(452, 216, 322, 70, PIROS, 3, m(0)) + t(408, 130, "párolgás, forrás", `fill="${PIROS}" font-weight="700"`)
    + L(300, 72, 430, 218, KEK, 3, m(1)) + t(300, 160, "lecsapódás", `fill="${KEK}" font-weight="700"`)
    + L(108, 216, 236, 70, PIROS, 3, m(0)) + t(36, 130, "szublimáció", `fill="${PIROS}" font-weight="700"`)
    + L(258, 72, 130, 218, KEK, 3, m(1)) + t(160, 175, "kicsapódás", `fill="${KEK}" font-weight="700" font-size="13"`)
    + t(8, 296, "piros: az anyag hőt vesz fel · kék: hőt ad le", 'font-size="13" fill="#333"');
}, [PIROS, KEK]);

/* 16 – a jég melegítése: az olvadás alatt nem nő a hőmérséklet */
A.olvadasGorbe = grafikon({ xmax: 12, ymin: -10, ymax: 30, xlep: 2, ylep: 10, xfel: "idő (perc)", yfel: "t (°C)",
  sorok: [{ pts: [[0, -10], [2, 0], [8, 0], [12, 28]], c: PIROS, pont: false }],
  cimkek: [[1.6, -8, "jég melegszik", KEK], [3, 4, "olvad: 0 °C marad", PIROS], [6.2, 22, "víz melegszik", KEK]] });

/* 17 – párolgás és forrás */
A.parForras = svg(560, 250, m => {
  const pohar = x => P(`M${x} 70 L${x} 200 Q${x} 212 ${x + 12} 212 L${x + 148} 212 Q${x + 160} 212 ${x + 160} 200 L${x + 160} 70`, FEK, 2) + `<rect x="${x + 2}" y="110" width="156" height="100" fill="#bfdbfe"/>`;
  return pohar(30) + pohar(330)
    + [60, 100, 140].map(x => L(x + 10, 104, x + 10, 64, KEK, 2, m(0))).join("")
    + [[360, 190], [400, 170], [440, 195], [470, 160], [380, 145], [450, 130], [420, 185]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${5 + (x % 3)}" fill="#fff" stroke="${KEK}" stroke-width="1.5"/>`).join("")
    + [370, 410, 450].map(x => L(x, 104, x, 60, KEK, 2, m(0))).join("")
    + P("M380 236 q10 -18 20 0 q10 -22 20 0 q10 -18 20 0", NAR, 3, "#fdba74")
    + tm(110, 22, "párolgás: csak a felszínen", 'font-size="14" font-weight="700"') + tm(110, 44, "bármilyen hőmérsékleten", 'font-size="13"')
    + tm(410, 22, "forrás: az egész folyadékban", 'font-size="14" font-weight="700"') + tm(410, 44, "buborékok, meghatározott hőmérsékleten", 'font-size="13"');
}, [KEK]);

/* 19 – fűtőértékek összehasonlítása */
A.futoertek = oszlop([["száraz fa", 15], ["alkohol", 27], ["kőszén", 29], ["benzin", 44], ["földgáz", 50], ["hidrogén", 120]], 120, " MJ/kg", "1 kg tüzelőanyag elégetésekor felszabaduló hő (kb.)");

/* 19 – a négyütemű motor ütemei (henger, dugattyú, szelepek, gyertya) */
A.motor4 = svg(660, 300, m => {
  const U = [["1. szívás", 160, "le", "be"], ["2. sűrítés", 90, "fel", ""], ["3. munkaütem", 160, "le", "gyujt"], ["4. kipufogás", 90, "fel", "ki"]];
  return U.map(([nev, dugY, irany, mod], i) => {
    const x = 22 + i * 160, cx = x + 55;
    const gaz = mod === "gyujt" ? "#fdba74" : mod === "ki" ? "#d1d5db" : "#dbeafe";
    return `<rect x="${x}" y="50" width="110" height="${dugY - 50}" fill="${gaz}"/>`
      + P(`M${x} 50 L${x} 220 M${x + 110} 50 L${x + 110} 220 M${x} 50 L${x + 30} 50 M${x + 80} 50 L${x + 110} 50`, FEK, 3)
      + (mod === "be" ? L(x + 30, 50, x + 40, 64, FEK, 3) + L(x + 22, 34, x + 36, 52, KEK, 2, m(0)) : L(x + 30, 50, x + 40, 50, FEK, 3))
      + (mod === "ki" ? L(x + 80, 50, x + 70, 64, FEK, 3) + L(x + 76, 52, x + 92, 32, SZ, 2, m(1)) : L(x + 70, 50, x + 80, 50, FEK, 3))
      + L(cx, 36, cx, 50, FEK, 4) + (mod === "gyujt" ? P(`M${cx} 56 l-8 10 l7 -2 l-5 12 l12 -14 l-7 2 l6 -8z`, PIROS, 1, "#facc15") : "")
      + `<rect x="${x + 3}" y="${dugY}" width="104" height="22" fill="#9ca3af" stroke="${FEK}"/>` + L(cx, dugY + 22, cx, 240, FEK, 5)
      + L(x + 125, irany === "le" ? dugY - 10 : dugY + 30, x + 125, irany === "le" ? dugY + 30 : dugY - 10, i === 2 ? PIROS : FEK, 3, m(i === 2 ? 2 : 3))
      + tm(cx, 270, nev, `font-weight="700" fill="${i === 2 ? PIROS : FEK}"`);
  }).join("") + t(22, 296, "bal szelep: bemenet (keverék) · jobb szelep: kipufogó · középen a gyújtógyertya", 'font-size="12" fill="#333"');
}, [KEK, SZ, PIROS, FEK]);

/* 21 – az atom egyszerű modellje */
A.atom = svg(420, 240, () => `<ellipse cx="160" cy="120" rx="120" ry="45" fill="none" stroke="#94a3b8"/><ellipse cx="160" cy="120" rx="120" ry="45" fill="none" stroke="#94a3b8" transform="rotate(60 160 120)"/><ellipse cx="160" cy="120" rx="120" ry="45" fill="none" stroke="#94a3b8" transform="rotate(-60 160 120)"/>
  <circle cx="160" cy="120" r="24" fill="#fecaca" stroke="${PIROS}" stroke-width="2"/>${tm(160, 127, "+ +", `font-weight="700" fill="${PIROS}" font-size="16"`)}
  ${[[280, 120], [100, 16], [100, 224]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#bfdbfe" stroke="${KEK}" stroke-width="2"/>${tm(x, y + 5, "−", `font-weight="700" fill="${KEK}"`)}`).join("")}
  ${t(300, 70, "atommag (+)", `fill="${PIROS}" font-weight="700"`)}${L(296, 72, 186, 112, PIROS, 1)}${t(300, 160, "elektron (−)", `fill="${KEK}" font-weight="700"`)}${L(298, 152, 288, 126, KEK, 1)}`);

/* 21 – dörzsölés: elektronok vándorolnak */
A.dorzsoles = svg(560, 220, m => `<rect x="30" y="40" width="200" height="40" rx="4" fill="#fde68a" stroke="#a16207" stroke-width="2"/>${tm(130, 30, "műanyag vonalzó", 'font-weight="700"')}
  ${tm(130, 67, "− − − − − −", `fill="${KEK}" font-weight="700" font-size="18"`)}
  <rect x="330" y="40" width="200" height="40" rx="14" fill="#e9d5ff" stroke="#7e22ce" stroke-width="2"/>${tm(430, 30, "gyapjú", 'font-weight="700"')}
  ${tm(430, 67, "+ + + + + +", `fill="${PIROS}" font-weight="700" font-size="18"`)}
  ${P("M330 110 Q280 140 230 110", KEK, 3, "none", `marker-end="${m(0)}"`)}${tm(280, 150, "elektronok", `fill="${KEK}" font-weight="700"`)}
  ${tm(130, 120, "negatív lett", `fill="${KEK}" font-weight="700"`)}${tm(130, 140, "(elektrontöbblet)", 'font-size="13"')}
  ${tm(430, 120, "pozitív lett", `fill="${PIROS}" font-weight="700"`)}${tm(430, 140, "(elektronhiány)", 'font-size="13"')}
  ${tm(280, 200, "az atommagok (+) a helyükön maradnak – csak elektronok mennek át", 'font-size="13" fill="#333"')}`, [KEK]);

/* 22 – Coulomb: a távolság növelésével gyorsan csökken az erő */
A.coulombGraf = grafikon({ xmax: 4, ymax: 1.2, xlep: 1, ylep: 0.25, xfel: "távolság (r, 2r, 3r…)", yfel: "erő",
  sorok: [{ pts: Array.from({ length: 31 }, (_, i) => { const r = 1 + i * 0.1; return [r, 1 / (r * r)]; }), c: PIROS },
    { pts: [[1, 1], [2, 0.25], [3, 1 / 9], [4, 1 / 16]], c: PIROS, pont: true, vonal: false }],
  cimkek: [[1.08, 1.05, "F"], [2.08, 0.34, "F/4"], [3.08, 0.2, "F/9"], [4.05, 0.14, "F/16"]] });

/* 23 – elektromozás megosztással */
A.megosztas = svg(560, 200, () => `<rect x="30" y="70" width="120" height="34" rx="4" fill="#fde68a" stroke="#a16207" stroke-width="2"/>${tm(90, 93, "− − − −", `fill="${KEK}" font-weight="700" font-size="18"`)}${tm(90, 58, "negatív vonalzó", 'font-weight="700"')}
  <rect x="200" y="66" width="300" height="42" rx="20" fill="#d1d5db" stroke="${FEK}" stroke-width="2"/>
  ${tm(240, 94, "+ + +", `fill="${PIROS}" font-weight="700" font-size="18"`)}${tm(460, 94, "− − −", `fill="${KEK}" font-weight="700" font-size="18"`)}
  ${tm(350, 58, "semleges fémrúd (hozzá sem érünk)", 'font-weight="700"')}
  ${tm(240, 136, "közeli oldal: +", `fill="${PIROS}" font-weight="700"`)}${tm(460, 136, "távoli oldal: −", `fill="${KEK}" font-weight="700"`)}
  ${tm(300, 180, "a rúd elektronjai elmenekülnek a negatív vonalzótól", 'font-size="13" fill="#333"')}`);

/* 24 – a villám és a villámhárító */
A.villam = svg(560, 300, m => `<g fill="#9ca3af"><ellipse cx="200" cy="50" rx="110" ry="34"/><ellipse cx="300" cy="40" rx="90" ry="32"/><ellipse cx="390" cy="56" rx="90" ry="30"/><rect x="110" y="56" width="360" height="34"/></g>
  ${tm(290, 84, "− − − − − − − − − −", `fill="${KEK}" font-weight="700" font-size="18"`)}${t(10, 22, "a felhő alja negatív", 'font-size="13" font-weight="700"')}
  ${L(0, 270, 560, 270, "#65a30d", 4)}${tm(140, 292, "+ + + + + + + + + + + + +", `fill="${PIROS}" font-weight="700"`)}${t(300, 292, "a föld (megosztással) pozitív", 'font-size="13" font-weight="700"')}
  <rect x="330" y="200" width="90" height="70" fill="#fef3c7" stroke="${FEK}" stroke-width="2"/>${P("M320 200 L375 160 L430 200 Z", FEK, 2, "#fca5a5")}
  ${L(375, 160, 375, 128, FEK, 3)}${P("M375 160 L440 165 L440 270", ZOLD, 3)}${t(446, 230, "levezető", `fill="${ZOLD}" font-size="13"`)}${t(382, 128, "villámhárító", 'font-size="13" font-weight="700"')}
  ${P("M330 92 L350 112 L338 116 L362 128 L352 132 L374 152", "#facc15", 4)}${P("M330 92 L350 112 L338 116 L362 128 L352 132 L374 152", PIROS, 1)}
  ${P("M120 270 L120 190 M120 210 l-22 -18 M120 225 l20 -16", "#78350f", 4)}<circle cx="120" cy="180" r="32" fill="#4d7c0f"/>${t(60, 140, "magányos fa – veszélyes!", 'font-size="13" fill="#b91c1c" font-weight="700"')}`);

/* 25 – az áram iránya az áramkörben */
A.aramirany = svg(520, 260, m => `${P("M60 40 L460 40 L460 220 L60 220 Z", FEK, 2)}${elem(60, 130)}${izzo(460, 130)}${kapcs(240, 220)}
  ${L(150, 22, 300, 22, PIROS, 3, m(0))}${t(160, 14, "az áram iránya: + → −", `fill="${PIROS}" font-weight="700" font-size="14"`)}
  ${L(300, 58, 150, 58, KEK, 2, m(1))}${t(160, 80, "az elektronok fordítva mozognak", `fill="${KEK}" font-size="13"`)}
  ${t(80, 136, "elem", 'font-size="13"')}${t(400, 112, "izzó", 'font-size="13"')}${tm(255, 250, "kapcsoló (nyitva: nincs áram)", 'font-size="13"')}`, [PIROS, KEK]);

/* 26 – vízkör-hasonlat */
A.vizkor = svg(640, 270, () => {
  const kor = (x, a, b, c, d) => `${P(`M${x} 50 L${x + 240} 50 L${x + 240} 210 L${x} 210 Z`, KEK, 8)}${tm(x, 135, a, 'font-size="13" font-weight="700"')}${tm(x + 120, 40, c, 'font-size="13"')}${tm(x + 240, 135, b, 'font-size="13" font-weight="700"')}${tm(x + 120, 236, d, 'font-size="13"')}`;
  return `<g>${P("M40 50 L280 50 L280 210 L40 210 Z", "#60a5fa", 10)}<circle cx="40" cy="130" r="24" fill="#fff" stroke="${KEK}" stroke-width="3"/>${P("M28 130 a12 12 0 1 1 12 12", KEK, 3)}
    <circle cx="280" cy="130" r="26" fill="#fff" stroke="${KEK}" stroke-width="3"/>${[0, 45, 90, 135].map(a => L(280 - 22 * Math.cos(a * Math.PI / 180), 130 - 22 * Math.sin(a * Math.PI / 180), 280 + 22 * Math.cos(a * Math.PI / 180), 130 + 22 * Math.sin(a * Math.PI / 180), KEK, 2)).join("")}
    <rect x="148" y="198" width="24" height="24" fill="#fff" stroke="${KEK}" stroke-width="3"/>${L(150, 200, 170, 220, KEK, 2)}
    ${tm(40, 175, "szivattyú", 'font-size="13" font-weight="700"')}${tm(280, 175, "vízikerék", 'font-size="13" font-weight="700"')}${tm(160, 245, "csap", 'font-size="13" font-weight="700"')}${tm(160, 40, "cső", 'font-size="13" font-weight="700"')}</g>
    <g>${P("M360 50 L600 50 L600 210 L360 210 Z", FEK, 2)}${elem(360, 130)}${izzo(600, 130)}${kapcs(465, 210)}
    ${tm(360, 175, "elem", 'font-size="13" font-weight="700"')}${tm(600, 175, "izzó", 'font-size="13" font-weight="700"')}${tm(480, 245, "kapcsoló", 'font-size="13" font-weight="700"')}${tm(480, 40, "vezeték", 'font-size="13" font-weight="700"')}</g>
    ${tm(320, 265, "a feszültség olyan, mint a szivattyú „nyomása”, az áramerősség, mint a másodpercenként átfolyó víz", 'font-size="12" fill="#333"')}`;
});

/* 26 – a voltmérő párhuzamosan */
A.voltmero = svg(460, 250, () => `${P("M60 40 L360 40 L360 200 L60 200 Z", FEK, 2)}${elem(60, 120)}${izzo(360, 120)}
  ${P("M360 70 L430 70 L430 106 M430 134 L430 170 L360 170", ZOLD, 2)}${mero(430, 120, "V")}<circle cx="360" cy="70" r="4" fill="${FEK}"/><circle cx="360" cy="170" r="4" fill="${FEK}"/>
  ${t(300, 124, "izzó", 'font-size="13"')}${tm(230, 232, "a voltmérőt a fogyasztó két végére kötjük (párhuzamosan)", 'font-size="13" fill="#333"')}`);

/* 27 – az ampermérő sorosan */
A.ampermero = svg(460, 250, () => `${P("M60 40 L360 40 L360 200 L60 200 Z", FEK, 2)}${elem(60, 120)}${izzo(360, 120)}${mero(210, 40, "A")}
  ${t(300, 124, "izzó", 'font-size="13"')}${tm(230, 232, "az ampermérőn átmegy az áram – sorosan kötjük", 'font-size="13" fill="#333"')}`);

/* 28 – az izzó áram–feszültség grafikonja */
A.izzoIU = grafikon({ xmax: 6, ymax: 0.4, xlep: 1, ylep: 0.1, xfel: "U (V)", yfel: "I (A)",
  sorok: [{ pts: [[0, 0], [1, 0.12], [2, 0.2], [3, 0.26], [4, 0.31], [5, 0.35], [6, 0.38]], c: PIROS, pont: true, nev: "izzó", nx: 5.2, ny: 0.31 }],
  });

/* 31 – két ellenállás I(U) grafikonja */
A.IUgraf = grafikon({ xmax: 6, ymax: 0.6, xlep: 1, ylep: 0.1, xfel: "U (V)", yfel: "I (A)",
  sorok: [{ pts: [[0, 0], [6, 0.6]], c: KEK, nev: "R₁ = 10 Ω", nx: 4.2, ny: 0.5 }, { pts: [[0, 0], [6, 0.3]], c: PIROS, nev: "R₂ = 20 Ω", nx: 4.4, ny: 0.18 }] });

/* 32 – Ohm-háromszög */
A.ohm = svg(480, 220, () => `${P("M120 20 L210 180 L30 180 Z", FEK, 3, "#fef3c7")}${L(66, 116, 174, 116, FEK, 2)}${L(120, 116, 120, 180, FEK, 2)}
  ${tm(120, 92, "U", 'font-size="30" font-weight="700"')}${tm(85, 160, "I", 'font-size="28" font-weight="700"')}${tm(155, 160, "R", 'font-size="28" font-weight="700"')}
  ${t(260, 70, "I = U / R", 'font-size="22" font-weight="700"')}${t(260, 115, "U = I · R", 'font-size="22" font-weight="700"')}${t(260, 160, "R = U / I", 'font-size="22" font-weight="700"')}
  ${t(20, 212, "takard le, amit keresel: ami látszik, az a képlet", 'font-size="13" fill="#333"')}`);

/* 33 – mitől függ a vezeték ellenállása */
A.vezetek = svg(560, 250, () => {
  const sor = (y, a, b, cim, megj) => `${tm(280, y - 22, cim, 'font-weight="700"')}${a}${b}${t(420, y + 5, megj, 'font-size="13"')}`;
  return sor(50, `<rect x="30" y="${44}" width="120" height="10" fill="#b45309"/>`, `<rect x="180" y="44" width="220" height="10" fill="#b45309"/>`, "hossz: a hosszabb vezetéknek nagyobb", "→ nagyobb R")
    + sor(130, `<rect x="30" y="${118}" width="160" height="24" fill="#b45309"/>`, `<rect x="220" y="126" width="160" height="8" fill="#b45309"/>`, "keresztmetszet: a vékonyabbnak nagyobb", "→ nagyobb R")
    + sor(210, `<rect x="30" y="204" width="160" height="12" fill="#b45309"/>${tm(110, 236, "réz", 'font-size="13"')}`, `<rect x="220" y="204" width="160" height="12" fill="#6b7280"/>${tm(300, 236, "vas", 'font-size="13"')}`, "anyag: a vasnak nagyobb, mint a réznek", "→ nagyobb R");
});

/* 35 – az áramforrás belső ellenállása */
A.belso = svg(480, 240, () => `<rect x="28" y="58" width="80" height="130" rx="8" fill="none" stroke="${SZ}" stroke-dasharray="6 4" stroke-width="2"/>${tm(68, 28, "az áramforrás", 'font-size="13" font-weight="700"')}
  ${P("M60 40 L400 40 L400 210 L60 210 Z", FEK, 2)}${elem(60, 95)}${ell(60, 155, "r", true)}${ell(400, 125, "R", true)}
  ${tm(240, 234, "r: belső, R: külső ellenállás · rövidzárlatnál R ≈ 0, ezért nagyon nagy áram folyik", 'font-size="12" fill="#333"')}`);

/* 36 – soros kapcsolás */
A.soros = svg(560, 230, () => `${P("M60 40 L340 40 L340 190 L60 190 Z", FEK, 2)}${elem(60, 115)}${ell(160, 40, "R₁")}${ell(260, 40, "R₂")}${t(80, 120, "U", 'font-size="13"')}
  ${t(370, 70, "I mindenhol ugyanaz", 'font-size="15"')}${t(370, 110, "U = U₁ + U₂", 'font-size="17" font-weight="700"')}${t(370, 150, "R = R₁ + R₂", 'font-size="17" font-weight="700"')}
  ${tm(200, 222, "egyetlen út: ha egy izzó kiég, mind kialszik", 'font-size="13" fill="#333"')}`);

/* 37 – párhuzamos kapcsolás */
A.parhuzamos = svg(580, 250, () => `${P("M60 40 L300 40 M60 200 L300 200 M60 40 L60 200 M180 40 L180 200 M300 40 L300 200", FEK, 2)}${elem(60, 120)}${ell(180, 120, "R₁", true)}${ell(300, 120, "R₂", true)}
  <circle cx="180" cy="40" r="4" fill="${FEK}"/><circle cx="180" cy="200" r="4" fill="${FEK}"/>
  ${t(350, 70, "a feszültség ugyanaz: U", 'font-size="15"')}${t(350, 110, "I = I₁ + I₂", 'font-size="17" font-weight="700"')}${t(350, 150, "1/R = 1/R₁ + 1/R₂", 'font-size="17" font-weight="700"')}
  ${tm(200, 240, "külön utak: a lakásban így kötik a fogyasztókat", 'font-size="13" fill="#333"')}`);

/* 38 – azonos elemek kapcsolása */
A.elemek = svg(580, 210, () => `${tm(140, 24, "sorosan: a feszültségek összeadódnak", 'font-weight="700" font-size="14"')}${P("M30 90 L250 90", FEK, 2)}${[70, 140, 210].map(x => elem(x, 90)).join("")}${tm(140, 140, "3 · 1,5 V = 4,5 V", 'font-size="16" font-weight="700"')}
  ${tm(430, 24, "párhuzamosan: a feszültség 1,5 V marad", 'font-weight="700" font-size="14"')}${P("M360 50 L360 170 M500 50 L500 170", FEK, 2)}${[60, 110, 160].map(y => P(`M360 ${y} L500 ${y}`, FEK, 2) + elem(430, y)).join("")}${tm(430, 200, "de tovább bírja (több töltést ad le)", 'font-size="13"')}`);

/* 39 – háztartási készülékek teljesítménye */
A.teljesitmeny = oszlop([["LED-izzó", 10], ["televízió", 100], ["hűtőszekrény", 150], ["porszívó", 800], ["vasaló", 2000], ["vízforraló", 2200]], 2200, " W", "háztartási készülékek teljesítménye (kb.) – a melegítő készülékek a legnagyobbak");

/* 40 – az olvadóbiztosíték */
A.biztositek = svg(560, 180, () => {
  const cso = (x, ep) => `<rect x="${x}" y="60" width="200" height="50" rx="20" fill="#f1f5f9" stroke="${FEK}" stroke-width="2"/><rect x="${x - 14}" y="62" width="24" height="46" fill="#9ca3af" stroke="${FEK}"/><rect x="${x + 190}" y="62" width="24" height="46" fill="#9ca3af" stroke="${FEK}"/>`
    + (ep ? P(`M${x + 10} 85 Q${x + 60} 70 ${x + 100} 85 T${x + 190} 85`, "#b45309", 2) : P(`M${x + 10} 85 Q${x + 40} 76 ${x + 80} 85`, "#b45309", 2) + P(`M${x + 120} 85 Q${x + 160} 94 ${x + 190} 85`, "#b45309", 2) + `<circle cx="${x + 100}" cy="85" r="8" fill="#1f2937" opacity=".5"/>`);
  return cso(40, true) + cso(320, false) + tm(140, 40, "ép biztosíték: a vékony szál vezet", 'font-weight="700" font-size="14"') + tm(420, 40, "kiégett: túl nagy áram → elolvadt", `font-weight="700" font-size="14" fill="${PIROS}"`)
    + tm(280, 160, "a túl nagy áram hője megolvasztja a szálat, és megszakad az áramkör – így nem gyullad ki a vezeték", 'font-size="12" fill="#333"');
});

/* 40 – az elektrolízis */
A.elektrolizis = svg(480, 280, m => `${P("M100 110 L100 250 Q100 262 112 262 L368 262 Q380 262 380 250 L380 110", FEK, 2)}<rect x="102" y="140" width="276" height="120" fill="#bae6fd"/>
  <rect x="160" y="90" width="18" height="140" fill="#b45309"/><rect x="302" y="90" width="18" height="140" fill="#6b7280"/>
  ${P("M169 90 L169 40 L230 40 M250 40 L311 40 L311 90", FEK, 2)}${elem(240, 40)}
  ${tm(169, 250, "− katód", 'font-size="13" font-weight="700"')}${tm(311, 250, "+ anód", 'font-size="13" font-weight="700"')}
  ${t(20, 170, "réz rakódik", `fill="#b45309" font-size="13" font-weight="700"`)}${t(20, 188, "a katódra", `fill="#b45309" font-size="13" font-weight="700"`)}
  ${t(392, 160, "réz-szulfát", 'font-size="13"')}${t(392, 178, "oldat", 'font-size="13"')}${tm(240, 278, "az áram kémiai hatása: az oldatból fém válik ki (galvanizálás)", 'font-size="12" fill="#333"')}`);

/* 42 – Oersted kísérlete */
A.oersted = svg(560, 220, () => {
  const tu = (x, szog, aram) => `<circle cx="${x}" cy="140" r="46" fill="#fff" stroke="${FEK}" stroke-width="2"/>${tm(x, 106, "É", 'font-size="12"')}`
    + `<g transform="rotate(${szog} ${x} 140)"><path d="M${x} 104 L${x + 7} 140 L${x - 7} 140 Z" fill="${PIROS}"/><path d="M${x} 176 L${x + 7} 140 L${x - 7} 140 Z" fill="#9ca3af"/></g>`
    + L(x - 90, 60, x + 90, 60, "#b45309", 5) + tm(x, 44, aram ? "folyik az áram" : "nincs áram", `font-weight="700" ${aram ? `fill="${PIROS}"` : ""}`);
  return tu(140, 0, false) + tu(420, 60, true) + tm(280, 214, "az áram körül mágneses mező van: kitéríti az iránytűt", 'font-size="13" fill="#333"');
});

/* 42 – az elektromágnes */
A.elektromagnes = svg(520, 230, () => `<rect x="120" y="90" width="260" height="20" fill="#6b7280"/><path d="M380 90 L400 100 L380 110 Z" fill="#6b7280"/>
  ${Array.from({ length: 12 }, (_, i) => `<ellipse cx="${140 + i * 20}" cy="100" rx="8" ry="18" fill="none" stroke="#b45309" stroke-width="3"/>`).join("")}
  ${P("M132 100 L60 100 L60 190 L250 190 M270 190 L470 190 L470 100 L362 100", FEK, 2)}${elem(260, 190, true)}
  ${[[420, 70, 20], [440, 110, -10], [425, 140, 35]].map(([x, y, r]) => `<rect x="${x}" y="${y}" width="26" height="10" rx="5" fill="none" stroke="${SZ}" stroke-width="3" transform="rotate(${r} ${x} ${y})"/>`).join("")}
  ${tm(250, 64, "vasmagos tekercs", 'font-weight="700"')}${t(410, 60, "gemkapcsok", 'font-size="13"')}
  ${tm(260, 225, "több menet, nagyobb áram, vasmag → erősebb elektromágnes", 'font-size="13" fill="#333"')}`);

/* 43 – az egyenáramú motor (minőségi vázlat) */
A.motor = svg(520, 260, m => `<rect x="40" y="70" width="90" height="120" fill="#ef4444"/>${tm(85, 138, "É", 'font-size="28" font-weight="700" fill="#fff"')}
  <rect x="390" y="70" width="90" height="120" fill="#3b82f6"/>${tm(435, 138, "D", 'font-size="28" font-weight="700" fill="#fff"')}
  ${P("M190 90 L330 70 L330 190 L190 170 Z", "#b45309", 4)}${L(260, 40, 260, 230, SZ, 2)}
  ${L(196, 140, 196, 80, KEK, 3, m(0))}${L(324, 100, 324, 160, KEK, 3, m(0))}${tm(260, 30, "forgástengely", 'font-size="13"')}
  ${P("M210 230 A60 20 0 0 0 310 230", ZOLD, 3, "none", `marker-end="${m(1)}"`)}${tm(260, 258, "a mágneses erők elforgatják az áramjárta tekercset", 'font-size="13" fill="#333"')}`, [KEK, ZOLD]);

/* 44 – elektromágneses indukció */
A.indukcio = svg(560, 230, m => `${Array.from({ length: 10 }, (_, i) => `<ellipse cx="${220 + i * 16}" cy="110" rx="9" ry="40" fill="none" stroke="#b45309" stroke-width="3"/>`).join("")}
  <rect x="30" y="94" width="70" height="32" fill="#ef4444"/><rect x="100" y="94" width="70" height="32" fill="#3b82f6"/>${tm(65, 116, "É", 'font-weight="700" fill="#fff"')}${tm(135, 116, "D", 'font-weight="700" fill="#fff"')}
  ${L(120, 70, 190, 70, PIROS, 3, m(0))}${tm(150, 60, "mozgatjuk", `font-size="13" fill="${PIROS}" font-weight="700"`)}
  ${P("M220 150 L220 200 L420 200 M364 150 L364 180 L460 180 L460 160", FEK, 2)}<circle cx="460" cy="140" r="26" fill="#fff" stroke="${FEK}" stroke-width="2"/>${L(460, 150, 476, 124, PIROS, 2)}${tm(460, 128, "mA", 'font-size="11"')}
  ${tm(280, 225, "a mozgó mágnes áramot kelt a tekercsben – így működik a generátor", 'font-size="13" fill="#333"')}`, [PIROS]);

/* ====================================================================== HOVÁ KERÜLNEK */
export const ABRA_PLUSZ_VIII = {
  15: [{ utan: "### Mi van belül?", id: "reszecskek", svg: ABRAK8.reszecskek, felirat: "A részecskék elrendeződése a szilárd, a folyékony és a légnemű halmazállapotban." },
    { utan: "## Olvadás és fagyás", id: "halmazKor", svg: A.halmazKor, felirat: "A halmazállapot-változások. Ha az anyag hőt vesz fel (piros), olvad, párolog, szublimál; ha hőt ad le (kék), fagy, lecsapódik." }],
  16: [{ utan: "## A „rejtett” hő", id: "olvadasGorbe", svg: A.olvadasGorbe, felirat: "Jég melegítése: amíg olvad, a hőmérséklet 0 °C marad – a felvett hő az olvadásra megy el (olvadáshő)." }],
  17: [{ utan: "## A forrás", id: "parForras", svg: A.parForras, felirat: "Párolgás és forrás: a párolgás csak a felszínen történik, a forrásnál az egész folyadékban buborékok keletkeznek." }],
  19: [{ utan: "## Fűtőanyagok", id: "futoertek", svg: A.futoertek, felirat: "Melyik fűtőanyag ad több hőt? Ugyanannyi (1 kg) tüzelőanyagból a földgáz és a hidrogén adja a legtöbbet." },
    { utan: "### A négyütemű motor", id: "motor4", svg: A.motor4, felirat: "A négyütemű benzinmotor: szívás, sűrítés, munkaütem (a gyertya szikrája meggyújtja a keveréket), kipufogás." }],
  21: [{ utan: "## Az atom felépítése", id: "atom", svg: A.atom, felirat: "Az atom egyszerű modellje: középen a pozitív atommag, körülötte a negatív elektronok." },
    { utan: "## Elektromozás dörzsöléssel", id: "dorzsoles", svg: A.dorzsoles, felirat: "Dörzsöléskor elektronok mennek át a gyapjúról a vonalzóra: a vonalzó negatív, a gyapjú pozitív lesz." }],
  22: [{ utan: "## Vonzás és taszítás", id: "kolcsonhatas", svg: ABRAK8.kolcsonhatas, felirat: "Az azonos töltések taszítják, a különbözők vonzzák egymást." },
    { utan: "## Coulomb törvénye", id: "coulombGraf", svg: A.coulombGraf, felirat: "Kétszer akkora távolságban negyedakkora, háromszor akkorában kilencedakkora az elektromos erő." }],
  23: [{ utan: "## Az elektromozás három módja", id: "megosztas", svg: A.megosztas, felirat: "Megosztás: a töltött testet csak közelítjük – a fémben az elektronok átrendeződnek." }],
  24: [{ utan: "## A villám", id: "villam", svg: A.villam, felirat: "A villám: a felhő negatív alja és a föld között hatalmas szikra ugrik át. A villámhárító a földbe vezeti." }],
  25: [{ utan: "## Az áram iránya", id: "aramirany", svg: A.aramirany, felirat: "Megállapodás szerint az áram a + pólustól a fogyasztón át a − pólus felé folyik; az elektronok fordítva mozognak." }],
  26: [{ utan: "### Egy hasonlat", id: "vizkor", svg: A.vizkor, felirat: "Az áramkör olyan, mint egy zárt vízkör: az elem a szivattyú, a vezeték a cső, az izzó a vízikerék, a kapcsoló a csap." },
    { utan: "## A feszültség mérése", id: "voltmero", svg: A.voltmero, felirat: "A voltmérőt a fogyasztóval párhuzamosan kötjük be." }],
  27: [{ utan: "## Az áramerősség mérése", id: "ampermero", svg: A.ampermero, felirat: "Az ampermérőt a fogyasztóval sorosan kötjük be – az áramnak át kell mennie rajta." }],
  28: [{ utan: "## 2. mérés", id: "izzoIU", svg: A.izzoIU, felirat: "Egy izzó mért áram–feszültség grafikonja (mintamérés). A görbe ellaposodik: az izzószál felmelegszik, és nő az ellenállása." }],
  31: [{ utan: "## Mit mutat az I(U) grafikon?", id: "IUgraf", svg: A.IUgraf, felirat: "Két ellenállás I(U) grafikonja: ugyanakkora feszültségnél a kisebb ellenálláson folyik nagyobb áram." }],
  32: [{ utan: "## Ohm törvénye", id: "ohm", svg: A.ohm, felirat: "Az Ohm-háromszög: letakarod, amit keresel, és leolvasod a képletet." }],
  33: [{ utan: "## Három tényező", id: "vezetek", svg: A.vezetek, felirat: "A vezeték ellenállása nagyobb, ha hosszabb, ha vékonyabb, és ha rosszabbul vezető anyagból van." }],
  35: [{ utan: "## Az áramforrásnak is van ellenállása", id: "belso", svg: A.belso, felirat: "Az áramforrásnak is van (belső) ellenállása; a külső ellenállással sorba kapcsolódik." }],
  36: [{ utan: "## Soros kapcsolás", id: "soros", svg: A.soros, felirat: "Soros kapcsolás: egyetlen út, az áram mindenhol ugyanaz, a feszültségek és az ellenállások összeadódnak." }],
  37: [{ utan: "## Párhuzamos kapcsolás", id: "parhuzamos", svg: A.parhuzamos, felirat: "Párhuzamos kapcsolás: minden ágon ugyanaz a feszültség, az áramok összeadódnak." }],
  38: [{ utan: "## Azonos áramforrások kapcsolása", id: "elemek", svg: A.elemek, felirat: "Három 1,5 V-os elem sorosan és párhuzamosan." }],
  39: [{ utan: "## Az elektromos teljesítmény", id: "teljesitmeny", svg: A.teljesitmeny, felirat: "Mennyi a teljesítményük? A melegítő készülékek (vasaló, vízforraló) „fogyasztanak” a legtöbbet." }],
  40: [{ utan: "## Az olvadóbiztosíték", id: "biztositek", svg: A.biztositek, felirat: "Az olvadóbiztosíték: túl nagy áramnál elolvad a szála, és megszakítja az áramkört." },
    { utan: "## Az áram kémiai hatása", id: "elektrolizis", svg: A.elektrolizis, felirat: "Elektrolízis: a réz-szulfát oldatból réz válik ki a negatív elektródon." }],
  42: [{ utan: "## Oersted kísérlete", id: "oersted", svg: A.oersted, felirat: "Oersted kísérlete: ha a vezetékben áram folyik, kitér az alatta levő iránytű." },
    { utan: "## A tekercs és az elektromágnes", id: "elektromagnes", svg: A.elektromagnes, felirat: "Az elektromágnes: vasmagos tekercs, amely csak akkor mágnes, amíg áram folyik benne." }],
  43: [{ utan: "## Az elektromos motor", id: "motor", svg: A.motor, felirat: "Az elektromos motor vázlata: a mágnes pólusai között az áramjárta tekercs elfordul." }],
  44: [{ utan: "## Áram mágnesből", id: "indukcio", svg: A.indukcio, felirat: "Elektromágneses indukció: ha a mágnest a tekercsbe toljuk, a műszer áramot jelez." }],
};

/* a rajzoló segédek a többi ábrafájlnak (abrak-plusz-2.js) */
export { svg, t, tm, L, P, grafikon, oszlop, elem, izzo, kapcs, KEK, PIROS, ZOLD, FEK, SZ, NAR, SARGA };
