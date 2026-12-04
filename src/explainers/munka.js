/** VII. osztály – animált magyarázat: a mechanikai munka, a teljesítmény és a hatásfok. */
import { C, seg, ease, lerp, text, tag, line, ground, arrow, block, person, formula, stopwatch } from "./lib.js";

export default {
  cim: "Munka, teljesítmény, hatásfok",
  jelenetek: [
    {
      cim: "Mikor végez munkát egy erő?",
      szoveg: "A fizikában egy erő akkor végez munkát, ha a támadáspontja elmozdul az erő irányában. Ha a ládát tolod, és az elmozdul, munkát végzel. Ha csak a kezedben tartod a táskát, elfáradsz ugyan, de fizikai értelemben nem végzel munkát.",
      ido: 9500,
      rajz: t => {
        const x = lerp(140, 400, ease(seg(t, .1, .7)));
        return ground(290) + block(x, 230, 70, 60, { fill: C.wood }) + person(x - 32, 290, { lean: 14 }) + arrow(x - 10, 255, x + 40, 255, { color: C.red, label: "F" }) +
          (t > .7 ? line(140, 310, x, 310, { color: C.green, w: 3 }) + text((140 + x) / 2, 334, "d", { size: 16, fill: C.green }) + formula(470, 90, "L = F · d", { scale: .9 }) : "");
      },
    },
    {
      cim: "Pozitív és negatív munka",
      szoveg: "Ha az erő a mozgás irányába mutat, a munkája pozitív: segíti a mozgást. A súrlódási erő a mozgással ellentétes irányítású, ezért negatív, ellenálló munkát végez. A súly vízszintes mozgásnál merőleges az elmozdulásra, ezért nem végez munkát.",
      ido: 10000,
      rajz: t => {
        const x = lerp(160, 360, ease(seg(t, .1, .8)));
        return ground(290) + block(x, 230, 80, 60, { fill: C.wood }) + arrow(x + 80, 260, x + 150, 260, { color: C.red, label: "F: L > 0" }) +
          arrow(x, 285, x - 60, 285, { color: C.blue, label: "Fₛ: L < 0", ly: 26 }) + arrow(x + 40, 260, x + 40, 335, { color: "#9b5de5", label: "G: L = 0", lx: 50 });
      },
    },
    {
      cim: "A teljesítmény",
      szoveg: "Két tanuló ugyanannyi könyvet visz fel az emeletre: ugyanannyi munkát végeznek. Aki gyorsabban ér fel, annak nagyobb a teljesítménye. A teljesítmény az egységnyi idő alatt végzett munka, mértékegysége a watt.",
      ido: 10000,
      rajz: t => {
        const stairs = Array.from({ length: 6 }, (_, i) => `<rect x="${200 + i * 50}" y="${300 - (i + 1) * 30}" width="50" height="${(i + 1) * 30}" fill="var(--surface-2)" stroke="${C.ink}" stroke-width="1.5"/>`).join("");
        const k1 = ease(seg(t, .1, .55)), k2 = ease(seg(t, .1, .85));
        return stairs + person(210 + 270 * k1, 270 - 180 * k1, { color: C.red, scale: .7 }) + person(190 + 270 * k2, 270 - 180 * k2, { color: C.blue, scale: .7 }) +
          stopwatch(90, 120, 40 * t) + formula(320, 50, "P = L / Δt", { scale: .8, opacity: seg(t, .6, .7) });
      },
    },
    {
      cim: "A hatásfok",
      szoveg: "A ládát a lejtőn kisebb erővel húzhatjuk fel, mint ha függőlegesen emelnénk, de hosszabb úton. A súrlódás miatt a húzóerő munkája mindig nagyobb, mint a hasznos munka. A kettő hányadosa a hatásfok, ami mindig kisebb egynél, vagyis száz százaléknál.",
      ido: 10500,
      rajz: t => {
        const k = ease(seg(t, .1, .8)), x = lerp(120, 470, k), y = lerp(290, 140, k);
        return `<path d="M100 300 L520 300 L520 130 Z" fill="var(--surface-2)" stroke="${C.ink}" stroke-width="2"/>` +
          `<g transform="translate(${x} ${y - 22}) rotate(-22)"><rect x="-24" y="-20" width="48" height="40" rx="3" fill="${C.wood}" stroke="${C.ink}" stroke-width="2"/></g>` +
          line(540, 300, 540, 130, { color: C.green, w: 2 }) + text(560, 220, "h", { size: 16, fill: C.green }) + text(300, 200, "l", { size: 16 }) +
          (t > .8 ? formula(220, 70, "η = Lₕ / Lᵥ < 1", { scale: .8 }) : "");
      },
    },
  ],
  tudtad: [
    "A watt nevét James Watt skót feltalálóról kapta, aki a gőzgépet tökéletesítette.",
    "Egy ember tartósan kb. 100 W teljesítményre képes; egy autómotor ennek ezerszeresére is.",
    "A „lóerő” régi teljesítményegység: kb. 735 W.",
  ],
};
