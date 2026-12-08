/**
 * Közös segédfüggvények a feladatgenerátorokhoz (src/tasks/*.js).
 */

/** Véletlen egész a és b között (mindkettőt beleértve). */
export const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
/** Véletlen elem. */
export const pick = arr => arr[Math.floor(Math.random() * arr.length)];
/** Megkevert másolat. */
export const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** n különböző elem. */
export const pickN = (arr, n) => shuffle(arr).slice(0, n);
/** Szám magyar formában (tizedesvessző, ezres tagolás), legfeljebb d tizedesjeggyel. */
export const f = (x, d = 2) => (+(+x).toFixed(d)).toLocaleString("hu-HU", { maximumFractionDigits: d });
/** Betűjelek: a), b), c) … */
export const betu = i => "abcdefghijklmnop"[i] + ")";

export const FIUK = ["Kristóf", "Bence", "Máté", "Levente", "Botond", "Dávid", "Csaba", "Zsolt", "Szabolcs", "Hunor", "Előd", "Barna"];
export const LANYOK = ["Lilla", "Anna", "Réka", "Zsófi", "Csenge", "Hanna", "Boglárka", "Emese", "Tünde", "Kinga", "Enikő", "Noémi"];
export const NEV = () => pick(Math.random() < .5 ? FIUK : LANYOK);

/**
 * Távolság–idő grafikon SVG-ben (a feladatlap ábráinak mintájára).
 * series: [{ pts: [[t, d], …], color, label }], tmax, dmax, tStep, dStep
 */
export function graph({ series, tmax, dmax, tStep = 1, dStep = 10, labels = [], tUnit = "s", dUnit = "m" }) {
  const W = 460, H = 280, x0 = 52, y0 = 240, gw = 340, gh = 210, X = t => x0 + t / tmax * gw, Y = d => y0 - d / dmax * gh;
  let s = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12">`;
  for (let t = 0; t <= tmax + 1e-9; t += tStep) s += `<line x1="${X(t)}" y1="${y0}" x2="${X(t)}" y2="${Y(dmax)}" stroke="#d9d6cc"/><text x="${X(t)}" y="${y0 + 16}" text-anchor="middle" fill="#333">${f(t)}</text>`;
  for (let d = 0; d <= dmax + 1e-9; d += dStep) s += `<line x1="${x0}" y1="${Y(d)}" x2="${X(tmax)}" y2="${Y(d)}" stroke="#d9d6cc"/><text x="${x0 - 6}" y="${Y(d) + 4}" text-anchor="end" fill="#333">${f(d)}</text>`;
  s += `<line x1="${x0}" y1="${y0}" x2="${X(tmax) + 14}" y2="${y0}" stroke="#111" stroke-width="2"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${Y(dmax) - 14}" stroke="#111" stroke-width="2"/>`;
  s += `<text x="${X(tmax) + 12}" y="${y0 + 16}" fill="#111">t (${tUnit})</text><text x="${x0 + 6}" y="${Y(dmax) - 18}" fill="#111">d (${dUnit})</text>`;
  series.forEach(({ pts, color = "#d9472b", label }) => {
    s += `<polyline points="${pts.map(([t, d]) => X(t) + "," + Y(d)).join(" ")}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round"/>`;
    if (label) { const [t, d] = pts[pts.length - 1]; s += `<text x="${X(t) + 6}" y="${Y(d) - 4}" fill="${color}" font-weight="bold">${label}</text>`; }
  });
  labels.forEach(([t, d, txt]) => { s += `<circle cx="${X(t)}" cy="${Y(d)}" r="3.5" fill="#111"/><text x="${X(t) + 5}" y="${Y(d) - 6}" fill="#111" font-weight="bold">${txt}</text>`; });
  return s + "</svg>";
}

/** Egyszerű HTML-táblázat a feladat szövegébe. */
export const table = rows => `<table>${rows.map((r, i) => `<tr>${r.map(c => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join("")}</tr>`).join("")}</table>`;
