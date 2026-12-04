/** Animált magyarázat: viszonyítás, mozgás és nyugalom, helyzet, pálya (15–16. óra). */
import { C, seg, ease, lerp, text, tag, line, ground, arrow, person, train, tree, ball, axes, polyline } from "./lib.js";

const platform = x => `<rect x="${x}" y="292" width="900" height="12" fill="${C.soft}"/>`;

export default {
  cim: "Ki mozog? – minden attól függ, mihez képest",
  jelenetek: [
    {
      cim: "Anna a vonaton, Bence a peronon",
      szoveg: "Anna a vonaton ül, Bence a peronon áll. A vonat elindul. Szerinted ki mozog: Anna vagy Bence?",
      ido: 6000,
      rajz: t => {
        const tx = lerp(150, 330, ease(seg(t, .3, 1)));
        return ground(300) + platform(-100) + tree(560, 292) + tree(40, 292, .8) +
          person(110, 268, { color: C.red, name: "Bence" }) +
          train(tx, 300, { inside: person(55, -50, { color: C.ink, sit: true, scale: .8 }) + text(55, -110, "Anna", { size: 13 }) }) +
          (t > .55 ? tag(320, 50, "Ki mozog?", { size: 16 }) : "");
      },
    },
    {
      cim: "A peronhoz képest",
      szoveg: "Ha a peronhoz viszonyítunk: Bence nyugalomban van, Anna pedig a vonattal együtt mozog. A peron most a viszonyítási test.",
      ido: 6500,
      rajz: t => {
        const tx = lerp(80, 380, ease(seg(t, 0, .8)));
        return ground(300) + platform(-100) + tree(560, 292) + person(110, 268, { color: C.red }) +
          train(tx, 300, { inside: person(55, -50, { color: C.ink, sit: true, scale: .8 }) }) +
          tag(110, 180, "nyugalomban", { bg: "var(--ok-soft)" }) + tag(tx + 55, 150, "mozog", { bg: C.yellow }) +
          arrow(tx + 20, 120, tx + 100, 120, { color: C.red }) + text(320, 40, "Viszonyítási test: a PERON", { size: 18 });
      },
    },
    {
      cim: "A vonathoz képest",
      szoveg: "Most üljünk be Anna mellé! A vonathoz képest Anna nyugalomban van, és Bence, a fák meg a peron mozognak – hátrafelé.",
      ido: 7000,
      rajz: t => {
        const off = -lerp(0, 380, seg(t, .05, 1));
        return ground(300) + `<g transform="translate(${off} 0)">${platform(-100)}${tree(560, 292)}${tree(860, 292)}${person(420, 268, { color: C.red })}${tag(420, 180, "mozog", { bg: C.yellow })}</g>` +
          train(180, 300, { inside: person(55, -50, { color: C.ink, sit: true, scale: .8 }) }) + tag(235, 150, "nyugalomban", { bg: "var(--ok-soft)" }) +
          arrow(560, 120, 480, 120, { color: C.red }) + text(320, 40, "Viszonyítási test: a VONAT", { size: 18 });
      },
    },
    {
      cim: "Hol van a pont?",
      szoveg: "A helyzet megadásához kell a viszonyítási test, az irány és a távolság. A síkban két számmal adjuk meg: a P pont 3 egységre van jobbra és 2 egységre fölfelé az origótól.",
      ido: 7500,
      rajz: t => {
        const a = axes(140, 310, 360, 240, { xmax: 6, ymax: 4, xt: 6, yt: 4, xl: "x", yl: "y" });
        const k1 = ease(seg(t, .15, .45)), k2 = ease(seg(t, .5, .8));
        return a.svg + line(a.X(0), a.Y(0), a.X(3 * k1), a.Y(0), { color: C.blue, w: 4 }) + line(a.X(3), a.Y(0), a.X(3), a.Y(2 * k2), { color: C.blue, w: 4 }) +
          (k1 > 0 ? text(a.X(1.5), a.Y(0) + 40, `${(3 * k1).toFixed(0)} egység jobbra`, { size: 14, fill: C.blue }) : "") +
          (k2 > 0 ? text(a.X(3) + 70, a.Y(1), `${(2 * k2).toFixed(0)} fölfelé`, { size: 14, fill: C.blue }) : "") +
          (t > .82 ? ball(a.X(3), a.Y(2), 9, C.red) + tag(a.X(3) + 48, a.Y(2) - 18, "P(3, 2)") : "") + text(a.X(0) - 12, a.Y(0) + 22, "O", { size: 14 });
      },
    },
    {
      cim: "A pálya",
      szoveg: "A pálya az a vonal, amelyen a test mozog. A leejtett kő pályája egyenes, az eldobott labdáé görbe, a körhinta üléséé kör.",
      ido: 8000,
      rajz: t => {
        const k = ease(seg(t, .05, .85)), N = 40;
        const stone = Array.from({ length: Math.round(N * k) + 1 }, (_, i) => [90, 70 + i / N * 220]);
        const throwP = Array.from({ length: Math.round(N * k) + 1 }, (_, i) => { const u = i / N; return [210 + u * 200, 270 - 180 * 4 * u * (1 - u)]; });
        const circ = Array.from({ length: Math.round(N * k) + 1 }, (_, i) => { const a = i / N * Math.PI * 2; return [530 + Math.cos(a) * 70, 170 + Math.sin(a) * 70]; });
        const last = arr => arr[arr.length - 1];
        return ground(300) + polyline(stone, { color: C.blue, w: 3 }) + polyline(throwP, { color: C.red, w: 3 }) + polyline(circ, { color: C.green, w: 3 }) +
          ball(...last(stone), 10, C.metal) + ball(...last(throwP), 10, C.red) + ball(...last(circ), 10, C.green) +
          `<circle cx="530" cy="170" r="5" fill="${C.ink}"/>` +
          text(90, 335, "egyenes", { size: 14, fill: C.blue }) + text(310, 335, "görbe", { size: 14, fill: C.red }) + text(530, 335, "kör", { size: 14, fill: C.green });
      },
    },
  ],
  tudtad: [
    "Most, amikor ezt olvasod, „nyugalomban” vagy a székedhez képest – de a Földdel együtt kb. 30 km-t teszel meg <b>másodpercenként</b> a Nap körül!",
    "A GPS is koordinátákkal adja meg a helyzetedet: két szám (szélesség, hosszúság) megmondja, hol vagy a Földön.",
    "A repülőgép kondenzcsíkja a gép pályáját rajzolja fel az égre.",
  ],
};
