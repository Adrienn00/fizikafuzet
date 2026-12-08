/** Animált magyarázat: a tömeg mint a tehetetlenség mértéke, mérés kétkarú mérleggel (25–26. óra). */
import { C, seg, ease, easeOut, lerp, text, tag, line, ground, arrow, block, balance, person } from "./lib.js";

function cart(x, y, full) {
  let load = "";
  if (full) load = block(-36, -62, 28, 24, { fill: "#d9534f" }) + block(-6, -66, 30, 28, { fill: "#e0b84a" }) + block(26, -58, 22, 20, { fill: "#5aa0ff" }) + block(-20, -86, 34, 24, { fill: "#8fbf8f" });
  return `<g transform="translate(${x} ${y})">${load}<path d="M-46 -40 L46 -40 L38 -10 L-38 -10 Z" fill="none" stroke="${C.ink}" stroke-width="3"/><line x1="46" y1="-40" x2="64" y2="-56" stroke="${C.ink}" stroke-width="3"/><circle cx="-28" cy="0" r="8" fill="#222"/><circle cx="28" cy="0" r="8" fill="#222"/></g>`;
}

export default {
  cim: "Mennyire „lusta” egy test? – a tömeg",
  jelenetek: [
    {
      cim: "Az üres és a teli kocsi",
      szoveg: "Ugyanakkorát lökünk egy üres és egy megrakott bevásárlókocsin. Az üres sokkal könnyebben mozdul és messzebbre gurul. A teli kocsinak nagyobb a tehetetlensége – nagyobb a tömege.",
      ido: 8000,
      rajz: t => {
        const push = seg(t, .1, .25), go = easeOut(seg(t, .25, .9));
        const x1 = 160 + go * 360, x2 = 160 + go * 110;
        return ground(310) + line(0, 190, 640, 190, { color: C.hair, w: 2 }) +
          cart(x1, 180, false) + cart(x2, 300, true) +
          (push > 0 && push < 1 ? arrow(60, 160, 110, 160, { color: C.red, label: "lökés" }) + arrow(60, 280, 110, 280, { color: C.red, label: "ugyanaz" }) : "") +
          (t > .9 ? tag(x1, 110, "üres: messzire gurul") + tag(x2 + 40, 210, "teli: alig mozdul", { bg: "var(--vector-soft)" }) : "");
      },
    },
    {
      cim: "Mérés kétkarú mérleggel",
      szoveg: "A tömeget kétkarú mérleggel mérjük. A bal tányérra tesszük a testet, a jobbra mérősúlyokat – a nagyobbakkal kezdjük. Amikor a mérleg egyensúlyban van, a test tömege a súlyok összege: 200 + 50 + 20 = 270 gramm.",
      ido: 10000,
      rajz: t => {
        const steps = [[.15, 200], [.4, 50], [.65, 20]], on = steps.filter(([at]) => t >= at).map(([, w]) => w), sum = on.reduce((a, b) => a + b, 0);
        const diff = 270 - sum, ang = Math.max(-14, Math.min(14, -diff / 14));
        const weights = on.map((w, i) => block(-38 + i * 26, -[30, 20, 14][i], 22, [30, 20, 14][i], { fill: C.metal })).join("");
        return balance(320, 150, ang, block(-22, -40, 44, 40, { fill: "#8a6bbf", label: "?", labelFill: "#fff" }), weights) +
          text(470, 320, sum ? `${on.join(" g + ")} g = ${sum} g` : "tegyünk súlyokat a jobb tányérra", { size: 15 }) +
          (diff === 0 ? tag(320, 50, "Egyensúly! m = 270 g", { bg: "var(--ok-soft)" }) : "");
      },
    },
    {
      cim: "A tömeg mértékegységei",
      szoveg: "A tömeg mértékegysége a kilogramm. Egy kilogramm 1000 gramm, vagy 100 dekagramm. Nagy tömegeket tonnában mérünk: egy tonna 1000 kilogramm.",
      ido: 8000,
      rajz: t => {
        const rows = [["1 t", "= 1000 kg", "egy kisautó"], ["1 kg", "= 100 dkg = 1000 g", "egy liter víz"], ["1 dkg", "= 10 g", "két kockacukor"], ["1 g", "", "egy gemkapocs"]];
        return rows.map(([a, b, ex], i) => { const o = seg(t, .08 + i * .18, .2 + i * .18), y = 70 + i * 72;
          return `<g opacity="${o}" transform="translate(${(1 - o) * -30} 0)">${block(70, y - 26, 110, 44, { fill: "var(--signal)", label: a, size: 20 })}${text(200, y + 2, b, { size: 20, anchor: "start", mono: true })}${text(600, y + 2, ex, { size: 14, anchor: "end", fill: C.soft, weight: 400 })}</g>`; }).join("");
      },
    },
  ],
  tudtad: [
    "A kilogramm mintáját 130 évig egy Párizs melletti széfben őrizték – ma már egy fizikai állandó (a Planck-állandó) segítségével határozzák meg.",
    "Egy kifejlett kék bálna tömege kb. 150 tonna – mint 100 kisautóé együtt.",
    "Az űrhajósok tömege az űrben is ugyanannyi, mint a Földön, csak a súlyukat nem érzik.",
  ],
};
