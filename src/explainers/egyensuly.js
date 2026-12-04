/** VII. osztály – animált magyarázat: forgatónyomaték, forgási egyensúly, emelő, csiga, súlypont, egyensúlyfajták. */
import { C, seg, ease, lerp, text, tag, line, ground, arrow, ball, block, formula } from "./lib.js";


export default {
  cim: "A testek egyensúlya – nyomaték, emelő, csiga",
  jelenetek: [
    {
      cim: "A forgatónyomaték",
      szoveg: "Az ajtót könnyű kinyitni, ha a kilincsnél nyomjuk, és nagyon nehéz, ha a zsanér közelében. Egy erő forgató hatása az erőtől és az erőkartól függ: az erőkar a forgástengely és az erő hatásvonala közötti távolság. A kettő szorzata a forgatónyomaték, mértékegysége a newtonméter.",
      ido: 10000,
      rajz: t => {
        const close = t > .5, k = ease(seg(t, close ? .6 : .1, close ? .95 : .45));
        const b = close ? 70 : 240, F = close ? 110 : 34;
        return line(120, 60, 120, 300, { w: 6 }) + `<rect x="120" y="150" width="280" height="22" fill="${C.wood}" stroke="${C.ink}" stroke-width="2" transform="rotate(${-20 * k} 120 161)"/>` + `<circle cx="120" cy="161" r="8" fill="${C.ink}"/>` +
          line(120, 205, 120 + b, 205, { color: C.green, w: 3 }) + text(120 + b / 2, 228, "b", { size: 16, fill: C.green }) + arrow(120 + b, 130 - F, 120 + b, 140, { color: C.red, label: "F", lx: 16 }) +
          formula(470, 70, "M = F · b", { scale: .85 }) + tag(470, 290, close ? "kis kar → nagy erő kell" : "nagy kar → kis erő is elég");
      },
    },
    {
      cim: "Forgási egyensúly: a libikóka",
      szoveg: "A libikóka akkor marad vízszintesen, ha a két oldalon a nyomatékok egyenlők: a súly szorozva a forgásponttól mért távolsággal. A nehezebb gyereknek közelebb kell ülnie a forgásponthoz. Ez az emelő törvénye is.",
      ido: 10500,
      rajz: t => {
        const x2 = lerp(230, 120, ease(seg(t, .3, .75))), M1 = 30 * 200, M2 = 50 * x2, ang = Math.max(-12, Math.min(12, (M2 - M1) / 300));
        return ground(310) + `<path d="M300 310 L280 250 L320 250 Z" fill="${C.soft}"/>` +
          `<g transform="rotate(${ang} 300 250)"><rect x="60" y="244" width="480" height="12" rx="4" fill="${C.wood}" stroke="${C.ink}" stroke-width="2"/>` +
          block(300 - 200 - 18, 208, 36, 36, { fill: C.blue, label: "30" }) + block(300 + x2 - 26, 192, 52, 52, { fill: C.red, label: "50" }) + `</g>` +
          text(200, 290, "200 cm", { size: 13 }) + text(300 + x2 / 2, 290, Math.round(x2) + " cm", { size: 13 }) +
          (Math.abs(ang) < 1 ? tag(300, 60, "30 · 200 = 50 · 120 → egyensúly") : formula(300, 60, "F₁ · b₁ = F₂ · b₂", { scale: .7 }));
      },
    },
    {
      cim: "A csiga",
      szoveg: "Az állócsiga csak az erő irányát változtatja meg: lefelé húzva emeljük a terhet, ugyanakkora erővel. A mozgócsigán a terhet két kötélág tartja, ezért fele akkora erő is elég – de kétszer annyi kötelet kell áthúzni. Munkát egyik sem takarít meg.",
      ido: 11000,
      rajz: t => {
        const k = ease(seg(t, .15, .9)), lift = 70 * k;
        const allo = line(60, 30, 260, 30, { w: 5 }) + `<circle cx="150" cy="70" r="26" fill="none" stroke="${C.ink}" stroke-width="4"/>` + line(150, 30, 150, 70) +
          line(124, 70, 124, 230 - lift) + line(176, 70, 176, 190 + lift) + block(104, 230 - lift, 40, 40, { fill: C.metal, label: "G" }) + arrow(176, 190 + lift, 176, 240 + lift, { color: C.red, label: "F = G", lx: 30 });
        const my = 160 - lift / 2;
        const mozgo = line(360, 30, 600, 30, { w: 5 }) + line(400, 30, 400, my) + `<circle cx="430" cy="${my}" r="30" fill="none" stroke="${C.ink}" stroke-width="4"/>` + line(460, my, 460, 30) +
          `<circle cx="490" cy="60" r="20" fill="none" stroke="${C.ink}" stroke-width="3"/>` + line(490, 30, 490, 60) + line(510, 60, 510, 150 + lift) + line(430, my, 430, my + 40) + block(410, my + 40, 40, 40, { fill: C.metal, label: "G" }) +
          arrow(510, 150 + lift, 510, 200 + lift, { color: C.red, label: "F = G/2", lx: 38 });
        return allo + mozgo + text(150, 320, "állócsiga", { size: 15 }) + text(460, 320, "mozgócsiga (+ állócsiga)", { size: 15 });
      },
    },
    {
      cim: "A súlypont és az egyensúly fajtái",
      szoveg: "A test súlyának támadáspontja a súlypont. Az alátámasztott test addig nem borul fel, amíg a súlypontján átmenő függőleges az alátámasztási felületen belül halad. A tál alján fekvő golyó stabil, a felfordított tál tetején levő bizonytalan, az asztalon fekvő közömbös egyensúlyban van.",
      ido: 12000,
      rajz: t => {
        const a = lerp(0, 32, ease(seg(t, .05, .45))), r = a * Math.PI / 180, px = 120, py = 230;
        const cx = px - 40 * Math.cos(r) + 90 * Math.sin(r), cy = py - 40 * Math.sin(r) - 90 * Math.cos(r);
        const out = cx > px;
        const doboz = `<g transform="rotate(${a} ${px} ${py})"><rect x="${px - 80}" y="${py - 180}" width="80" height="180" fill="#e8d3a8" stroke="${C.ink}" stroke-width="2"/></g>`;
        const sp = ball(cx, cy, 6, C.red) + line(cx, cy, cx, py + 6, { dash: "5 5", color: C.red });
        const s2 = seg(t, .55, 1), wob = Math.sin(t * 40) * 10 * (1 - s2);
        const tal = `<path d="M330 250 q50 50 100 0" fill="none" stroke="${C.ink}" stroke-width="3"/>` + ball(380 + wob, 262 - Math.abs(wob) * .3, 10, C.green) +
          `<path d="M450 280 q50 -50 100 0" fill="none" stroke="${C.ink}" stroke-width="3"/>` + ball(500 + (t > .7 ? 60 * ease(seg(t, .7, .9)) : 0), 247 + (t > .7 ? 30 * ease(seg(t, .7, .9)) : 0), 10, C.red);
        return ground(230 + 6) + doboz + sp + tag(120, 30, out ? "a függőleges kívül esik → felborul" : "a függőleges az alapon belül → áll") + (t > .55 ? tal + text(380, 310, "stabil", { size: 14 }) + text(500, 310, "bizonytalan", { size: 14 }) : "");
      },
    },
  ],
  tudtad: [
    "„Adjatok egy szilárd pontot, és kimozdítom a Földet” – Arkhimédésznek tulajdonítják, aki az emelő törvényét leírta.",
    "Csigákat már az asszírok is használtak, több mint 2800 évvel ezelőtt.",
    "A testünkben is emelők működnek: az alkar III. fajú emelő, a forgáspontja a könyök.",
  ],
};
