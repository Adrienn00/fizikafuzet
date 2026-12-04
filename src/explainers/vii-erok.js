/** VII. osztály – animált magyarázat: az erők összeadása (paralelogramma, sokszög), felbontása, a lejtő. */
import { C, seg, ease, lerp, text, tag, line, arrow, block, formula } from "./lib.js";

export default {
  cim: "Erők összeadása és felbontása – a paralelogramma-szabály",
  jelenetek: [
    {
      cim: "Két erő, egy hatás",
      szoveg: "Egy dobozt két kötéllel húzunk, a két kötél szöget zár be. A doboz úgy mozdul el, mintha egyetlen erő húzná – a két erő közé eső irányban. Ezt az egyetlen erőt eredőnek nevezzük.",
      ido: 9000,
      rajz: t => {
        const k = ease(seg(t, .45, .9)), bx = lerp(250, 330, k);
        return block(bx - 30, 160, 60, 50, { fill: C.wood }) + line(bx + 28, 175, bx + 140, 110, { color: "#a0784f", w: 3 }) + line(bx + 28, 195, bx + 150, 250, { color: "#a0784f", w: 3 }) +
          arrow(bx + 30, 175, bx + 130, 117, { color: C.red, label: "F₁" }) + arrow(bx + 30, 195, bx + 140, 245, { color: C.blue, label: "F₂", ly: 18 }) +
          (t > .35 ? arrow(bx + 30, 185, bx + 230, 177, { color: C.green, w: 6, label: "eredő", opacity: seg(t, .35, .45) }) : "");
      },
    },
    {
      cim: "A paralelogramma-szabály",
      szoveg: "A két erővektort közös támadáspontból rajzoljuk, és kiegészítjük őket paralelogrammává: mindkét vektor végpontjából a másikkal párhuzamos vonalat húzunk. Az eredő a paralelogramma közös pontból induló átlója.",
      ido: 10000,
      rajz: t => {
        const O = [180, 280], A = [420, 250], B = [260, 110], D = [A[0] + B[0] - O[0], A[1] + B[1] - O[1]];
        const s1 = seg(t, .25, .5), s2 = seg(t, .55, .8);
        return arrow(O[0], O[1], A[0], A[1], { color: C.red, label: "F₁", ly: 22 }) + arrow(O[0], O[1], B[0], B[1], { color: C.blue, label: "F₂", lx: -20 }) +
          line(A[0], A[1], lerp(A[0], D[0], s1), lerp(A[1], D[1], s1), { dash: "6 6", color: C.soft }) + line(B[0], B[1], lerp(B[0], D[0], s1), lerp(B[1], D[1], s1), { dash: "6 6", color: C.soft }) +
          (s2 > 0 ? arrow(O[0], O[1], lerp(O[0], D[0], s2), lerp(O[1], D[1], s2), { color: C.green, w: 6, label: s2 > .9 ? "R" : "" }) : "") +
          (t > .85 ? tag(320, 330, "Ha F₁ ⊥ F₂: R² = F₁² + F₂²") : "");
      },
    },
    {
      cim: "Sok erő: a sokszögszabály",
      szoveg: "Több erőt úgy is összeadhatunk, hogy egymás után illesztjük őket: a következő vektor a előző végpontjából indul. Az eredő az első vektor kezdőpontjától az utolsó vektor végpontjáig mutat.",
      ido: 9500,
      rajz: t => {
        const P = [[120, 280], [260, 250], [330, 150], [470, 130]], cols = [C.red, C.blue, "#9b5de5"];
        let s = ""; for (let i = 0; i < 3; i++) { const o = seg(t, .1 + i * .2, .28 + i * .2); if (o > 0) s += arrow(P[i][0], P[i][1], lerp(P[i][0], P[i + 1][0], o), lerp(P[i][1], P[i + 1][1], o), { color: cols[i], label: o > .9 ? "F" + (i + 1) : "" }); }
        if (t > .75) s += arrow(P[0][0], P[0][1], P[3][0], P[3][1], { color: C.green, w: 6, label: "R", ly: 26, opacity: seg(t, .75, .85) });
        return s;
      },
    },
    {
      cim: "Felbontás és lejtő",
      szoveg: "A felbontás az összeadás fordítottja: egy erőt két, egymásra merőleges összetevőre bontunk. A lejtőn a súly egyik összetevője a lejtővel párhuzamosan lefelé húzza a testet, a másik merőlegesen nyomja a lejtőt. Minél meredekebb a lejtő, annál nagyobb a lefelé húzó rész.",
      ido: 11000,
      rajz: t => {
        const a = lerp(20, 40, ease(seg(t, .55, .95))), r = a * Math.PI / 180, x0 = 80, y0 = 300, L = 460;
        const top = [x0 + L * Math.cos(r), y0 - L * Math.sin(r)], c = [x0 + 230 * Math.cos(r), y0 - 230 * Math.sin(r) - 26];
        const G = 110, gp = G * Math.sin(r), gn = G * Math.cos(r);
        return `<path d="M${x0} ${y0} L${top[0]} ${y0} L${top[0]} ${top[1]} Z" fill="var(--surface-2)" stroke="${C.ink}" stroke-width="2"/>` +
          `<g transform="translate(${c[0]} ${c[1]}) rotate(${-a})"><rect x="-28" y="-24" width="56" height="48" rx="3" fill="${C.wood}" stroke="${C.ink}" stroke-width="2"/></g>` +
          arrow(c[0], c[1], c[0], c[1] + G, { color: C.red, label: "G", lx: 14 }) +
          (t > .2 ? arrow(c[0], c[1], c[0] - gp * Math.cos(r), c[1] + gp * Math.sin(r), { color: C.blue, label: "Gₚ", ly: -12, opacity: seg(t, .2, .3) }) : "") +
          (t > .3 ? arrow(c[0], c[1], c[0] + gn * Math.sin(r), c[1] + gn * Math.cos(r), { color: "#9b5de5", label: "Gₘ", lx: 22, opacity: seg(t, .3, .4) }) : "") +
          text(x0 + 70, y0 - 12, Math.round(a) + "°", { size: 15 }) + (t > .45 ? formula(470, 60, "Gₚ = G · h / l", { scale: .75 }) : "");
      },
    },
  ],
  tudtad: [
    "A paralelogramma-szabályt Simon Stevin, Isaac Newton és Daniel Bernoulli munkái tették ismertté.",
    "A hegyi utak szerpentinjei hosszú, enyhe lejtők: a jármű kisebb erővel, de hosszabb úton jut fel.",
    "A kötélhúzásban az eredő a két csapat erejének különbsége – ha egyenlők, a kötél nem mozdul.",
  ],
};
