/**
 * RAJZKÉSZLET az animált magyarázatokhoz.
 * Minden függvény SVG-szöveget ad vissza egy 640 × 360-as vászonra.
 * A színek CSS-változók, így világos és sötét módban is jól látszanak.
 */

/* ---------- időzítés ---------- */
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
/** A [a, b] időszakasz helyi haladása 0..1 között: seg(t, .2, .6) */
export const seg = (t, a, b) => clamp((t - a) / (b - a));
/** Lágy indulás és megállás. */
export const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
export const easeOut = t => 1 - Math.pow(1 - t, 3);

/* ---------- színek ---------- */
export const C = {
  ink: "var(--ink)", soft: "var(--ink-2)", hair: "var(--hair)", bg: "var(--surface)",
  yellow: "var(--signal)", blue: "var(--electric)", red: "var(--vector)", green: "var(--ok)",
  wood: "#b98a52", metal: "#8e98a8", skin: "#e8b48f", water: "#5aa0ff",
};

/* ---------- alapelemek ---------- */
export const text = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 16}" font-weight="${o.weight || 600}" text-anchor="${o.anchor || "middle"}" fill="${o.fill || C.ink}" font-family="var(--font-body)"${o.mono ? ' font-family="var(--font-mono)"' : ""} opacity="${o.opacity ?? 1}">${s}</text>`;
export const tag = (x, y, s, o = {}) => { const w = s.length * (o.size || 13) * .58 + 18; return `<g opacity="${o.opacity ?? 1}"><rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="24" rx="4" fill="${o.bg || C.yellow}" stroke="${C.ink}" stroke-width="1.5"/>${text(x, y + 2, s, { size: o.size || 13, fill: o.fill || "#111" })}</g>`; };
export const line = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.color || C.ink}" stroke-width="${o.w || 2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""} stroke-linecap="round" opacity="${o.opacity ?? 1}"/>`;
export const ground = (y = 300, o = {}) => `<rect x="0" y="${y}" width="640" height="${360 - y}" fill="${o.fill || "var(--surface-2)"}"/>` + line(0, y, 640, y, { w: 2.5 });

/** Nyíl (erő, sebesség, elmozdulás). */
export function arrow(x1, y1, x2, y2, o = {}) {
  const col = o.color || C.red, w = o.w || 4, a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1);
  if (L < 2) return "";
  const h = Math.min(14, L * .6), bx = x2 - h * Math.cos(a), by = y2 - h * Math.sin(a), px = Math.sin(a) * h * .55, py = -Math.cos(a) * h * .55;
  return `<g opacity="${o.opacity ?? 1}"><line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x2} ${y2}L${bx + px} ${by + py}L${bx - px} ${by - py}z" fill="${col}"/>${o.label ? text((x1 + x2) / 2 + (o.lx || 0), (y1 + y2) / 2 + (o.ly ?? -10), o.label, { size: 14, fill: col }) : ""}</g>`;
}

/** Pálcikaember. lean: dőlés fokban (+ előre/jobbra), sit: ül-e. */
export function person(x, y, o = {}) {
  const col = o.color || C.blue, s = o.scale || 1, lean = o.lean || 0;
  const body = o.sit
    ? `<line x1="0" y1="-30" x2="0" y2="-6" stroke="${col}" stroke-width="5" stroke-linecap="round"/><line x1="0" y1="-6" x2="16" y2="-6" stroke="${col}" stroke-width="5" stroke-linecap="round"/><line x1="16" y1="-6" x2="16" y2="12" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`
    : `<line x1="0" y1="-30" x2="0" y2="0" stroke="${col}" stroke-width="5" stroke-linecap="round"/><line x1="0" y1="0" x2="-8" y2="24" stroke="${col}" stroke-width="4" stroke-linecap="round"/><line x1="0" y1="0" x2="8" y2="24" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><g transform="rotate(${lean} 0 ${o.sit ? -6 : 0})">${body}
    <line x1="0" y1="-24" x2="${o.armX ?? 12}" y2="${o.armY ?? -10}" stroke="${col}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="0" cy="-42" r="10" fill="${C.bg}" stroke="${col}" stroke-width="4"/>${o.name ? text(0, -60, o.name, { size: 13, fill: col }) : ""}</g></g>`;
}

/** Autó (jobbra néz). */
export function car(x, y, o = {}) {
  const col = o.color || C.red, s = o.scale || 1, flip = o.flip ? -1 : 1;
  return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><path d="M-34 -8 L-34 -22 L-16 -22 L-6 -36 L18 -36 L28 -22 L36 -20 L36 -8 Z" fill="${col}" stroke="${C.ink}" stroke-width="2"/>
    <rect x="-3" y="-32" width="18" height="10" fill="#cfe6ff" stroke="${C.ink}" stroke-width="1"/><circle cx="-20" cy="-6" r="7" fill="#222"/><circle cx="22" cy="-6" r="7" fill="#222"/></g>`;
}

/** Busz (jobbra néz). Az utas a buszhoz rögzítve, dőléssel. */
export function bus(x, y, o = {}) {
  return `<g transform="translate(${x} ${y})"><rect x="-110" y="-90" width="220" height="80" rx="10" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2.5"/>
    <rect x="-96" y="-78" width="150" height="34" rx="4" fill="#cfe6ff" stroke="${C.ink}" stroke-width="1.5"/><rect x="66" y="-78" width="34" height="50" rx="3" fill="#cfe6ff" stroke="${C.ink}" stroke-width="1.5"/>
    <circle cx="-66" cy="-8" r="13" fill="#222"/><circle cx="66" cy="-8" r="13" fill="#222"/>${o.inside || ""}</g>`;
}

/** Vonat (egy kocsi), ablakkal. inside: ami az ablakban látszik. */
export function train(x, y, o = {}) {
  return `<g transform="translate(${x} ${y})"><rect x="0" y="-100" width="280" height="84" rx="8" fill="${C.blue}" stroke="${C.ink}" stroke-width="2.5"/>
    <rect x="20" y="-86" width="70" height="40" rx="4" fill="#d8ecff" stroke="${C.ink}"/><rect x="110" y="-86" width="70" height="40" rx="4" fill="#d8ecff" stroke="${C.ink}"/><rect x="200" y="-86" width="60" height="40" rx="4" fill="#d8ecff" stroke="${C.ink}"/>
    <circle cx="50" cy="-12" r="12" fill="#222"/><circle cx="230" cy="-12" r="12" fill="#222"/>${o.inside || ""}</g>`;
}

export const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-40" width="10" height="40" fill="#7a5530"/><circle cx="0" cy="-58" r="26" fill="#3f9a5a" stroke="${C.ink}" stroke-width="2"/></g>`;
export const ball = (x, y, r = 14, col = C.red) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" stroke="${C.ink}" stroke-width="2"/>`;
export const block = (x, y, w, h, o = {}) => `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 3}" fill="${o.fill || C.metal}" stroke="${C.ink}" stroke-width="2"/>${o.label ? text(x + w / 2, y + h / 2 + 5, o.label, { size: o.size || 14, fill: o.labelFill || "#111" }) : ""}</g>`;

/** Stopperóra, a mutató `sec` másodpercnél (60 s / kör). */
export function stopwatch(x, y, sec, o = {}) {
  const a = (sec % 60) / 60 * Math.PI * 2 - Math.PI / 2, r = o.r || 30;
  return `<g transform="translate(${x} ${y})"><rect x="-6" y="${-r - 12}" width="12" height="8" fill="${C.ink}"/><circle r="${r}" fill="${C.bg}" stroke="${C.ink}" stroke-width="3"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => { const b = i / 12 * Math.PI * 2; return line(Math.cos(b) * (r - 6), Math.sin(b) * (r - 6), Math.cos(b) * (r - 2), Math.sin(b) * (r - 2), { w: 1.5 }); }).join("")}
    <line x1="0" y1="0" x2="${Math.cos(a) * (r - 7)}" y2="${Math.sin(a) * (r - 7)}" stroke="${C.red}" stroke-width="3" stroke-linecap="round"/><circle r="3" fill="${C.ink}"/>
    ${text(0, r + 22, (o.label ?? (sec.toFixed(o.dec ?? 0).replace(".", ",") + " s")), { size: 15, mono: true })}</g>`;
}

/** Grafikon-tengelyek. Visszaad egy {svg, X, Y} objektumot: X(érték)→px, Y(érték)→px */
export function axes(x0, y0, w, h, o = {}) {
  const xm = o.xmax || 10, ym = o.ymax || 10, X = v => x0 + v / xm * w, Y = v => y0 - v / ym * h;
  let s = "";
  for (let i = 0; i <= (o.xt || 5); i++) { const v = xm * i / (o.xt || 5); s += line(X(v), y0, X(v), y0 - h, { color: C.hair, w: 1 }) + text(X(v), y0 + 18, String(+v.toFixed(1)).replace(".", ","), { size: 12, weight: 400, fill: C.soft }); }
  for (let i = 0; i <= (o.yt || 4); i++) { const v = ym * i / (o.yt || 4); s += line(x0, Y(v), x0 + w, Y(v), { color: C.hair, w: 1 }) + text(x0 - 8, Y(v) + 4, String(+v.toFixed(1)).replace(".", ","), { size: 12, weight: 400, fill: C.soft, anchor: "end" }); }
  s += arrow(x0, y0, x0 + w + 18, y0, { color: C.ink, w: 2 }) + arrow(x0, y0, x0, y0 - h - 18, { color: C.ink, w: 2 });
  s += text(x0 + w + 16, y0 + 20, o.xl || "t (s)", { size: 13 }) + text(x0 + 4, y0 - h - 24, o.yl || "d (m)", { size: 13, anchor: "start" });
  return { svg: s, X, Y };
}
export const polyline = (pts, o = {}) => pts.length < 2 ? "" : `<polyline points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="${o.color || C.red}" stroke-width="${o.w || 4}" stroke-linejoin="round" stroke-linecap="round"/>`;

/** Kétkarú mérleg. angle: a rúd dőlése fokban (+ = jobb oldal lent). */
export function balance(x, y, angle, left = "", right = "") {
  const pan = (px, content) => `<g transform="translate(${px} 0) rotate(${-angle})"><line x1="0" y1="0" x2="0" y2="50" stroke="${C.soft}" stroke-width="2"/><path d="M-46 50 h92 q-6 16 -46 16 q-40 0 -46 -16z" fill="var(--electric-soft)" stroke="${C.blue}" stroke-width="2"/><g transform="translate(0 48)">${content}</g></g>`;
  return `<g transform="translate(${x} ${y})"><path d="M-16 120 L16 120 L4 0 L-4 0 Z" fill="${C.soft}"/><rect x="-60" y="118" width="120" height="10" fill="${C.ink}"/>
    <g transform="rotate(${angle})"><rect x="-150" y="-4" width="300" height="8" rx="3" fill="${C.ink}"/>${pan(-140, left)}${pan(140, right)}</g><circle r="7" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2"/></g>`;
}

/** Mérőhenger vízzel. level: térfogat cm³-ben (0..max). */
export function cylinder(x, y, level, o = {}) {
  const h = o.h || 220, w = o.w || 70, max = o.max || 100, ly = y - level / max * h;
  let ticks = ""; for (let v = 0; v <= max; v += 10) { const ty = y - v / max * h; ticks += line(x + w / 2 - 14, ty, x + w / 2, ty, { w: 1.5 }) + (v % 20 === 0 ? text(x + w / 2 + 6, ty + 4, v, { size: 11, weight: 400, anchor: "start" }) : ""); }
  return `<g><path d="M${x - w / 2} ${ly} q${w / 2} 8 ${w} 0 V${y} H${x - w / 2} Z" fill="${C.water}" opacity=".45"/>${o.inside || ""}
    <path d="M${x - w / 2} ${y - h - 14} V${y} H${x + w / 2} V${y - h - 14}" fill="none" stroke="${C.ink}" stroke-width="3"/><rect x="${x - w / 2 - 14}" y="${y}" width="${w + 28}" height="8" fill="${C.ink}"/>${ticks}
    ${text(x + w / 2 + 6, y - h - 18, "cm³", { size: 11, weight: 400, anchor: "start", fill: C.soft })}</g>`;
}

/** Vízzel teli tartály (oldalnézet). */
export const tank = (x, y, w, h, level) => `<g><rect x="${x}" y="${y + h - level}" width="${w}" height="${level}" fill="${C.water}" opacity=".4"/><path d="M${x} ${y} V${y + h} H${x + w} V${y}" fill="none" stroke="${C.ink}" stroke-width="3"/></g>`;

/** Képlet kártya (sárga kijelző). */
export const formula = (x, y, s, o = {}) => { const w = o.w || s.replace(/<[^>]+>/g, "").length * 15 + 40; return `<g opacity="${o.opacity ?? 1}" transform="translate(${x} ${y}) scale(${o.scale || 1})"><rect x="${-w / 2}" y="-30" width="${w}" height="52" rx="6" fill="#111" stroke="${C.ink}" stroke-width="2"/><text x="0" y="5" font-size="26" font-weight="600" text-anchor="middle" fill="#ffd23f" font-family="var(--font-mono)">${s}</text></g>`; };
