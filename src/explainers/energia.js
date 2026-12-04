/** VII. osztály – animált magyarázat: mozgási és helyzeti energia, a mechanikai energia megmaradása. */
import { C, seg, ease, lerp, text, tag, line, ground, arrow, ball, tree, formula } from "./lib.js";

/** Energiaoszlopok: Em (piros), Eh (kék), összeg keret. */
const bars = (x, y, em, eh, o = {}) => {
  const H = 150, w = 34, hm = em * H, hh = eh * H;
  return `<g>${line(x - 10, y, x + 3 * w + 30, y, { w: 2 })}` +
    `<rect x="${x}" y="${y - hm}" width="${w}" height="${hm}" fill="${C.red}" stroke="${C.ink}" stroke-width="1.5"/>` +
    `<rect x="${x + w + 10}" y="${y - hh}" width="${w}" height="${hh}" fill="${C.blue}" stroke="${C.ink}" stroke-width="1.5"/>` +
    `<rect x="${x + 2 * w + 20}" y="${y - hm - hh}" width="${w}" height="${hm + hh}" fill="${o.lost ? "none" : C.green}" stroke="${C.ink}" stroke-width="1.5"/>` +
    text(x + w / 2, y + 18, "Em", { size: 13 }) + text(x + 1.5 * w + 10, y + 18, "Eh", { size: 13 }) + text(x + 2.5 * w + 20, y + 18, "E", { size: 13 }) + `</g>`;
};

export default {
  cim: "A mechanikai energia és megmaradása",
  jelenetek: [
    {
      cim: "A mozgási energia",
      szoveg: "Minden mozgó testnek van mozgási energiája. Annál nagyobb, minél nagyobb a test tömege, és főleg minél nagyobb a sebessége: ha a sebesség kétszeresére nő, a mozgási energia négyszeresére. A gyorsabban guruló gördeszka messzebbre löki az útjába tett dobozt.",
      ido: 10000,
      rajz: t => {
        const k1 = seg(t, .05, .4), k2 = seg(t, .5, .85), sk = x => `<g transform="translate(${x} 0)"><rect x="-40" y="262" width="80" height="10" rx="4" fill="${C.wood}" stroke="${C.ink}" stroke-width="2"/><circle cx="-26" cy="278" r="6" fill="#222"/><circle cx="26" cy="278" r="6" fill="#222"/></g>`;
        const lassu = lerp(60, 250, k1), gyors = lerp(60, 250, k2), d1 = 250 + 40 * ease(seg(t, .4, .48)), d2 = 250 + 160 * ease(seg(t, .85, .97));
        return ground(285) + (t < .48 ? sk(lassu) + `<rect x="${d1 + 42}" y="236" width="44" height="46" fill="#e8d3a8" stroke="${C.ink}" stroke-width="2"/>` + arrow(lassu + 44, 240, lassu + 84, 240, { color: C.red, w: 3, label: "v" })
          : sk(gyors) + `<rect x="${d2 + 42}" y="236" width="44" height="46" fill="#e8d3a8" stroke="${C.ink}" stroke-width="2"/>` + arrow(gyors + 44, 240, gyors + 124, 240, { color: C.red, w: 3, label: "2v" })) +
          formula(320, 80, "Em = m · v² / 2", { scale: .8 }) + (t > .9 ? tag(320, 140, "kétszer gyorsabban → négyszer több energia") : "");
      },
    },
    {
      cim: "A gravitációs helyzeti energia",
      szoveg: "A fán lógó alma nem mozog, mégis van energiája: ha leesik, a súlya munkát végez. Ez a test–Föld rendszer helyzeti energiája. Egyenesen arányos a tömeggel, a nehézségi gyorsulással és a magassággal. Hogy melyik szint a nulla, azt mi választjuk meg – rendszerint a talajt.",
      ido: 10000,
      rajz: t => {
        const h = lerp(60, 200, ease(seg(t, .15, .6)));
        return ground(300) + tree(170, 300, 2.2) + ball(450, 300 - h, 14, C.red) + line(500, 300, 500, 300 - h, { color: C.green, w: 3 }) + text(520, 300 - h / 2, "h", { size: 18, fill: C.green, anchor: "start" }) +
          line(380, 300, 560, 300, { dash: "6 5", color: C.blue }) + text(470, 324, "nulla szint (talaj)", { size: 13, fill: C.blue }) + formula(330, 60, "Eh = m · g · h", { scale: .8 }) + bars(560, 250, 0, h / 260);
      },
    },
    {
      cim: "Az energia átalakul – de megmarad",
      szoveg: "Eséskor a toboz helyzeti energiája csökken, a mozgási energiája ugyanannyival nő. Ha a légellenállás elhanyagolható, a kettő összege, a mechanikai energia, állandó: félúton éppen fele-fele, földet éréskor már minden mozgási energia.",
      ido: 11000,
      rajz: t => {
        const k = seg(t, .1, .85), y = lerp(70, 280, k * k), frac = (y - 70) / 210;
        return ground(296) + line(200, 60, 200, 296, { dash: "4 6", color: C.soft }) + ball(200, y, 12, "#8a5a2b") + (k > .05 ? arrow(222, y - 10, 222, y - 10 + 20 + 60 * k, { color: C.red, w: 3, label: "v", lx: 14 }) : "") +
          bars(380, 270, frac, 1 - frac) + formula(470, 50, "Em + Eh = állandó", { scale: .7 }) + (Math.abs(frac - .5) < .08 ? tag(200, 30, "félúton: Em = Eh") : "");
      },
    },
    {
      cim: "Az inga és a súrlódás",
      szoveg: "Az inga a legmagasabb pontjain csak helyzeti, a legalsó ponton főleg mozgási energiával rendelkezik – és mindig ugyanolyan magasra lendül fel. A valóságban a súrlódás lassan csökkenti a mechanikai energiát: az energia egy része hővé alakul, az inga egyre kisebbet leng. Az energia nem vész el, csak átalakul.",
      ido: 12000,
      rajz: t => {
        const damp = 1 - .55 * seg(t, .5, 1), a = .7 * damp * Math.cos(t * Math.PI * 2 * 3), L = 190, px = 220 + L * Math.sin(a), py = 50 + L * Math.cos(a);
        const em = (Math.cos(a) - Math.cos(.7 * damp)) / (1 - Math.cos(.7)), eh = (1 - Math.cos(a)) / (1 - Math.cos(.7));
        return line(120, 50, 320, 50, { w: 5 }) + line(220, 50, px, py, { w: 2 }) + ball(px, py, 16, C.metal) +
          line(220 + L * Math.sin(-.7), 50 + L * Math.cos(.7), 220 + L * Math.sin(.7), 50 + L * Math.cos(.7), { dash: "6 6", color: C.green }) +
          bars(400, 280, Math.max(0, em) * .9, eh * .9, { lost: t > .55 }) + (t > .55 ? tag(470, 70, "súrlódás → hő") : "");
      },
    },
  ],
  tudtad: [
    "Az energia szó a görög energeia (tevékenység) szóból származik; a „kinetikus” (mozgási) a görög kinetikosz (mozgás) szóból.",
    "A vízierőmű gyűjtőtavában a víz helyzeti energiája előbb mozgási, majd elektromos energiává alakul.",
    "Az örökmozgó (perpetuum mobile) azért nem építhető meg, mert ellentmondana az energia megmaradásának.",
  ],
};
