/** Animált magyarázat: hőállapot, hőmérséklet, hőmérő, hőmérsékleti egyensúly (VI. o. 39–40. óra). Tanterv: hőállapot, hőmérsékleti egyensúly, hőmérséklet, termikus érintkezés, a hőmérséklet mérése, skálák. */
import { C, seg, ease, lerp, text, tag, line, axes, polyline, formula } from "./lib.js";

const bowl = (x, col, label) => `<path d="M${x - 60} 230 q0 60 60 60 q60 0 60 -60 z" fill="${col}" opacity=".6" stroke="${C.ink}" stroke-width="2.5"/>` + text(x, 320, label, { size: 14 });
const hand = (x, y) => `<rect x="${x - 16}" y="${y}" width="32" height="70" rx="14" fill="${C.skin}" stroke="${C.ink}" stroke-width="2"/>`;

export default {
  cim: "Meleg vagy hideg? – a hőmérséklet",
  jelenetek: [
    {
      cim: "Becsap a kezünk!",
      szoveg: "Bal kezünket hideg, jobb kezünket meleg vízbe tesszük. Egy perc múlva mindkettőt a középső, langyos vízbe dugjuk. A bal kezünk melegnek, a jobb hidegnek érzi ugyanazt a vizet! Az érzékeinkre nem hagyatkozhatunk – hőmérő kell.",
      ido: 10000,
      rajz: t => {
        const k = ease(seg(t, .35, .55)), lx = lerp(120, 290, k), rx = lerp(520, 350, k), y = 170;
        return bowl(120, "#7fb2ff", "hideg") + bowl(320, "#c9b6f0", "langyos") + bowl(520, "#ff9a7a", "meleg") + hand(lx, y) + hand(rx, y) +
          (t > .6 ? tag(250, 120, "„meleg!”", { bg: "var(--vector-soft)" }) + tag(390, 120, "„hideg!”", { bg: "var(--electric-soft)" }) : "") +
          (t > .8 ? tag(320, 50, "Ugyanaz a víz! → mérjük hőmérővel", { size: 15 }) : "");
      },
    },
    {
      cim: "Így működik a hőmérő",
      szoveg: "A hőmérőben folyadék van, amely melegítéskor kitágul, és feljebb kúszik a csőben. A Celsius-skálán az olvadó jég 0 fok, a forrásban levő víz 100 fok. Ezt a távolságot 100 egyenlő részre osztották: egy rész 1 Celsius-fok.",
      ido: 10000,
      rajz: t => {
        const T = t < .3 ? 0 : t < .6 ? lerp(0, 100, ease(seg(t, .3, .6))) : lerp(100, 25, ease(seg(t, .65, .9))), y0 = 300, k = 2.2;
        let s = `<rect x="300" y="60" width="26" height="250" rx="13" fill="var(--surface)" stroke="${C.ink}" stroke-width="2.5"/><circle cx="313" cy="315" r="20" fill="#d92d20" stroke="${C.ink}" stroke-width="2"/>`;
        s += `<rect x="308" y="${y0 - T * k}" width="10" height="${T * k + 12}" fill="#d92d20"/>`;
        for (let v = 0; v <= 100; v += 10) s += line(326, y0 - v * k, v % 50 ? 336 : 344, y0 - v * k, { w: 1.5 }) + (v % 20 === 0 ? text(350, y0 - v * k + 4, v, { size: 12, anchor: "start", weight: 400 }) : "");
        s += text(372, 52, "°C", { size: 14 });
        s += `<g opacity="${t < .3 ? 1 : .3}">${text(150, 290, "olvadó jég: 0 °C", { size: 15, fill: C.blue })}</g><g opacity="${t > .35 && t < .65 ? 1 : .3}">${text(150, 80, "forrásban levő víz: 100 °C", { size: 15, fill: C.red })}</g>`;
        return s + tag(500, 200, `${Math.round(T)} °C`, { size: 20 }) + (t > .9 ? text(500, 250, "szobahőmérséklet", { size: 13, fill: C.soft }) : "");
      },
    },
    {
      cim: "A hőmérsékleti egyensúly",
      szoveg: "A forró tea a szobában lassan kihűl, amíg a hőmérséklete meg nem egyezik a szobáéval. Ha két különböző hőmérsékletű test érintkezik, a melegebb hőt ad a hidegebbnek, amíg egyforma nem lesz a hőmérsékletük. Ez a hőmérsékleti egyensúly.",
      ido: 10000,
      rajz: t => {
        const a = axes(340, 300, 260, 200, { xmax: 30, ymax: 100, xt: 3, yt: 5, xl: "perc", yl: "t (°C)" }), now = 30 * seg(t, .05, .9);
        const pts = []; for (let m = 0; m <= now + 1e-9; m += .5) pts.push([a.X(m), a.Y(22 + 58 * Math.exp(-m / 7))]);
        const T = 22 + 58 * Math.exp(-now / 7), steam = T > 40;
        return `<path d="M80 200 h110 v80 q0 20 -20 20 h-70 q-20 0 -20 -20 z" fill="#c08a52" stroke="${C.ink}" stroke-width="2.5"/><path d="M190 220 q30 0 30 25 q0 25 -30 25" fill="none" stroke="${C.ink}" stroke-width="5"/>` +
          (steam ? `<path d="M110 190 q10 -20 0 -40 M135 190 q10 -20 0 -40 M160 190 q10 -20 0 -40" stroke="${C.soft}" stroke-width="3" fill="none" opacity="${(T - 40) / 40}"/>` : "") +
          tag(135, 120, `tea: ${Math.round(T)} °C`) + text(135, 330, "a szoba: 22 °C", { size: 13, fill: C.soft }) +
          a.svg + line(a.X(0), a.Y(22), a.X(30), a.Y(22), { color: C.blue, dash: "5 5", w: 2 }) + polyline(pts, { color: C.red, w: 3 }) + (t > .9 ? tag(a.X(22), a.Y(22) - 22, "egyensúly", { bg: "var(--ok-soft)" }) : "");
      },
    },
  ],
  tudtad: [
    "A Kelvin-skálán 0 K a lehető leghidegebb hőmérséklet (−273 °C); a 0 °C 273 K-nek felel meg.",
    "A Föld valaha mért leghidegebb hőmérséklete −89 °C volt az Antarktiszon, a legmelegebb kb. +57 °C a kaliforniai Halál-völgyben.",
    "Az orvosi lázmérő azért nem esik vissza magától, mert a cső egy helyen elszűkül – ezért kell lerázni.",
  ],
};
