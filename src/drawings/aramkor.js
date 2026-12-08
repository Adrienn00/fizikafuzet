/**
 * ÁRAMKÖRI JELEK ÉS KAPCSOLÁSI RAJZOK (SVG) – a leckék, a feladatok és a kísérletezők közösen használják.
 * Tanterv (VI. o.): az egyszerű áramkör, áramköri elemek, jelek; izzók soros és párhuzamos kapcsolása.
 * Minden jel vízszintes, a középpontja (x, y), hossza 60; `rot: 90` függőlegessé forgatja.
 */
const INK = "#111", W = 2.5;
const g = (x, y, rot, body) => `<g transform="translate(${x} ${y}) rotate(${rot || 0})">${body}</g>`;
const wire = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="${W}" stroke-linecap="round"/>`;

/** Áramforrás (elem): hosszú vékony vonal a +, rövid vastag a − pólus. */
export const elem = (x, y, o = {}) => {
  // a + és − felirat ne forduljon el a jellel együtt: a helyüket forgatjuk, a szöveget visszaforgatjuk
  const r = (o.rot || 0) * Math.PI / 180, at = (px, py) => [px * Math.cos(r) - py * Math.sin(r), px * Math.sin(r) + py * Math.cos(r)];
  const lab = (px, py, s) => { const [lx, ly] = at(px, py); return `<text x="${(x + lx).toFixed(1)}" y="${(y + ly + 4).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="bold" font-family="sans-serif" fill="${INK}">${s}</text>`; };
  return g(x, y, o.rot, `${wire(-30, 0, -5, 0)}${wire(5, 0, 30, 0)}<line x1="-5" y1="-16" x2="-5" y2="16" stroke="${INK}" stroke-width="2.5"/><line x1="5" y1="-8" x2="5" y2="8" stroke="${INK}" stroke-width="6"/>`)
    + (o.jel === false ? "" : lab(-12, -24, "+") + lab(12, -18, "−"));
};

/** Izzó: kör, benne X. glow: 0..1 világítás. */
export const izzo = (x, y, o = {}) => g(x, y, o.rot, `${wire(-30, 0, -13, 0)}${wire(13, 0, 30, 0)}${o.glow ? `<circle r="${14 + 10 * o.glow}" fill="#ffd23f" opacity="${0.25 + 0.45 * o.glow}"/>` : ""}
  <circle r="13" fill="${o.glow ? "#fff3b0" : "#fff"}" stroke="${o.kiegett ? "#999" : INK}" stroke-width="${W}" ${o.kiegett ? 'stroke-dasharray="3 3"' : ""}/><path d="M-9 -9 L9 9 M9 -9 L-9 9" stroke="${o.kiegett ? "#999" : INK}" stroke-width="2"/>`);

/** Kapcsoló: nyitott (zart: false) vagy zárt. */
export const kapcsolo = (x, y, o = {}) => g(x, y, o.rot, `${wire(-30, 0, -14, 0)}${wire(14, 0, 30, 0)}<circle cx="-14" cy="0" r="3" fill="${INK}"/><circle cx="14" cy="0" r="3" fill="${INK}"/>
  ${o.zart ? wire(-14, 0, 14, 0) : `<line x1="-14" y1="0" x2="12" y2="-14" stroke="${INK}" stroke-width="${W}" stroke-linecap="round"/>`}`);

/** Motor: kör, benne M. */
export const motor = (x, y, o = {}) => g(x, y, o.rot, `${wire(-30, 0, -13, 0)}${wire(13, 0, 30, 0)}<circle r="13" fill="#fff" stroke="${INK}" stroke-width="${W}"/><text y="5" text-anchor="middle" font-size="14" font-weight="bold" font-family="sans-serif" fill="${INK}">M</text>`);

/** Csengő: félkör a vezeték fölött. */
export const csengo = (x, y, o = {}) => g(x, y, o.rot, `${wire(-30, 0, -12, 0)}${wire(12, 0, 30, 0)}<path d="M-12 0 v-6 a12 12 0 0 1 24 0 v6 z" fill="#fff" stroke="${INK}" stroke-width="${W}"/><line x1="-12" y1="0" x2="12" y2="0" stroke="${INK}" stroke-width="${W}"/>`);

/** Biztosíték (olvadóbiztosíték): téglalap, benne vonal. */
export const biztositek = (x, y, o = {}) => g(x, y, o.rot, `${wire(-30, 0, -16, 0)}${wire(16, 0, 30, 0)}<rect x="-16" y="-7" width="32" height="14" fill="#fff" stroke="${INK}" stroke-width="${W}"/><line x1="-16" y1="0" x2="16" y2="0" stroke="${INK}" stroke-width="1.5"/>`);

export const JELEK = { elem, izzo, kapcsolo, motor, csengo, biztositek };
export const JEL_NEV = { elem: "áramforrás (elem)", izzo: "izzó (fogyasztó)", kapcsolo: "kapcsoló", motor: "villanymotor (fogyasztó)", csengo: "csengő (fogyasztó)", biztositek: "biztosíték", vezetek: "vezeték" };

const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" style="background:#fff">${body}</svg>`;

/**
 * Soros kapcsolás: egyetlen kör. elemek: ["izzo", "izzo", "motor"] a felső ágon; kapcsoló az alsó ágon.
 * o: { zart, glow: [0..1, …], kiegett: [index…], szamok: true (az elemek sorszámozása) }
 */
export function soros(elemek, o = {}) {
  const L = 60, R = 60 + Math.max(2, elemek.length) * 90 + 30, T = 50, B = 200, step = (R - L) / (elemek.length + 1);
  let s = wire(L, T, L, (T + B) / 2 - 30) + elem(L, (T + B) / 2, { rot: 90 }) + wire(L, (T + B) / 2 + 30, L, B);
  let x = L;
  elemek.forEach((k, i) => { const cx = L + step * (i + 1); s += wire(x, T, cx - 30, T) + JELEK[k](cx, T, { glow: (o.glow || [])[i], kiegett: (o.kiegett || []).includes(i) }); x = cx + 30; if (o.szamok) s += num(cx, T - 32, i + 2); });
  s += wire(x, T, R, T) + wire(R, T, R, B);
  const kx = (L + R) / 2; s += wire(R, B, kx + 30, B) + kapcsolo(kx, B, { zart: o.zart }) + wire(kx - 30, B, L, B);
  if (o.szamok) s += num(L - 30, (T + B) / 2, 1) + num(kx, B + 30, elemek.length + 2);
  return svg(R + 50, B + 50, s);
}

/** Párhuzamos kapcsolás: minden fogyasztó külön ágon. */
export function parhuzamos(elemek, o = {}) {
  const L = 60, T = 50, B = 210, first = 170, gap = 100, R = first + (elemek.length - 1) * gap;
  let s = wire(L, T, L, (T + B) / 2 - 30) + elem(L, (T + B) / 2, { rot: 90 }) + wire(L, (T + B) / 2 + 30, L, B);
  s += wire(L, T, R, T) + wire(L, B, 85, B) + kapcsolo(115, B, { zart: o.zart }) + wire(145, B, R, B);
  elemek.forEach((k, i) => { const bx = first + i * gap; s += wire(bx, T, bx, (T + B) / 2 - 30) + JELEK[k](bx, (T + B) / 2, { rot: 90, glow: (o.glow || [])[i], kiegett: (o.kiegett || []).includes(i) }) + wire(bx, (T + B) / 2 + 30, bx, B) + `<circle cx="${bx}" cy="${T}" r="3.5" fill="${INK}"/><circle cx="${bx}" cy="${B}" r="3.5" fill="${INK}"/>`; if (o.szamok) s += num(bx + 30, (T + B) / 2, i + 2); });
  if (o.szamok) s += num(L - 30, (T + B) / 2, 1) + num(115, B + 30, elemek.length + 2);
  return svg(R + 50, B + 50, s);
}

const num = (x, y, n) => `<circle cx="${x}" cy="${y}" r="11" fill="#ffd23f" stroke="${INK}" stroke-width="1.5"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="12" font-weight="bold" font-family="sans-serif" fill="${INK}">${n}</text>`;

/** Jeltáblázat (a leckéhez): minden jel és a neve. */
export function jeltabla(nevek = ["elem", "izzo", "kapcsolo", "motor", "csengo", "biztositek"]) {
  const w = 150, cols = 3, rows = Math.ceil(nevek.length / cols);
  let s = "";
  nevek.forEach((k, i) => { const cx = 75 + (i % cols) * w, cy = 40 + Math.floor(i / cols) * 90; s += JELEK[k](cx, cy, k === "kapcsolo" ? { zart: false } : {}) + `<text x="${cx}" y="${cy + 40}" text-anchor="middle" font-size="12" font-family="sans-serif" fill="${INK}">${JEL_NEV[k]}</text>`; });
  return svg(cols * w, rows * 90 + 10, s);
}
