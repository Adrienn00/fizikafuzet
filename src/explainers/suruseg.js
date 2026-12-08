/** Animált magyarázat: a sűrűség, térfogatmérés vízzel, úszás és süllyedés (27–29. óra). */
import { C, seg, ease, easeOut, lerp, text, tag, line, ground, block, cylinder, tank, formula } from "./lib.js";

const MATS = [["fenyőfa", 0.5, "#c8a165"], ["alumínium", 2.7, "#b8c0cc"], ["vas", 7.8, "#6e7684"]];

export default {
  cim: "Egyforma méret, más tömeg – a sűrűség",
  jelenetek: [
    {
      cim: "Három egyforma kocka",
      szoveg: "Három pontosan egyforma, 10 köbcentis kockánk van: fából, alumíniumból és vasból. Rátesszük őket a mérlegre. A fakocka csak 5 gramm, az alumínium 27 gramm, a vas 78 gramm!",
      ido: 9000,
      rajz: t => MATS.map(([nm, rho, col], i) => {
        const x = 130 + i * 190, o = seg(t, .1 + i * .22, .25 + i * .22), m = Math.round(rho * 10 * o), h = rho * 10 / 78 * 150 * o;
        return `${block(x - 30, 120, 60, 60, { fill: col })}${text(x, 106, nm, { size: 15 })}<rect x="${x - 50}" y="${310 - h}" width="100" height="${h}" fill="${col}" stroke="${C.ink}" stroke-width="1.5" opacity=".85"/>
          <rect x="${x - 60}" y="310" width="120" height="16" rx="3" fill="${C.ink}"/>${text(x, 302 - h, m + " g", { size: 18, mono: true })}`;
      }).join("") + text(320, 50, "mindegyik térfogata: V = 10 cm³", { size: 16, fill: C.soft }),
    },
    {
      cim: "Mit mutat a sűrűség?",
      szoveg: "A sűrűség megmutatja, mekkora egy köbcentiméter anyag tömege. A vaskockát tíz egyforma, egy köbcentis darabra vágjuk: mindegyik 7,8 gramm. A vas sűrűsége tehát 7,8 gramm per köbcentiméter.",
      ido: 9000,
      rajz: t => {
        const k = ease(seg(t, .1, .5));
        let s = "";
        for (let i = 0; i < 10; i++) { const x = lerp(250 + (i % 5) * 28, 70 + i * 52, k), y = lerp(110 + Math.floor(i / 5) * 28, 130, k); s += block(x, y, 26, 26, { fill: "#6e7684", r: 2 }); if (k > .95) s += text(x + 13, y + 46, "7,8 g", { size: 11, weight: 400 }); }
        return s + formula(320, 260, "ρ = m / V", { opacity: seg(t, .55, .65) }) + (t > .7 ? text(320, 320, "ρ = 78 g : 10 cm³ = 7,8 g/cm³", { size: 18, opacity: seg(t, .7, .8) }) : "");
      },
    },
    {
      cim: "Térfogatmérés vízzel",
      szoveg: "Egy szabálytalan kavics térfogatát mérőhengerrel mérjük. Előbb leolvassuk a vízszintet: 50 köbcentiméter. Belelógatjuk a kavicsot, a víz 65-ig emelkedik. A kavics térfogata a különbség: 15 köbcentiméter.",
      ido: 9000,
      rajz: t => {
        const dip = ease(seg(t, .3, .6)), level = 50 + 15 * seg(t, .45, .62);
        const stoneY = lerp(40, 275, dip);
        return cylinder(250, 320, level, { inside: `<path d="M${236} ${stoneY} q14 -16 30 -4 q8 14 -6 24 q-20 6 -24 -20z" fill="#8a7f70" stroke="${C.ink}" stroke-width="2"/>` }) + line(251, 0, 251, stoneY - 4, { w: 1.5, color: C.soft }) +
          (t < .3 ? tag(450, 200, "V₁ = 50 cm³") : "") + (t > .65 ? tag(450, 130, "V₂ = 65 cm³") + tag(450, 190, "V = 65 − 50 = 15 cm³", { bg: "var(--ok-soft)" }) : "");
      },
    },
    {
      cim: "Úszik vagy elsüllyed?",
      szoveg: "Ha egy test sűrűsége kisebb, mint a vízé – ami 1 gramm per köbcentiméter –, akkor úszik. A fa és a jég úszik, a vas elsüllyed. A jég 0,9-es sűrűsége miatt a jéghegynek csak kis része áll ki a vízből.",
      ido: 9000,
      rajz: t => {
        const k = easeOut(seg(t, .1, .6)), water = 210;
        const obj = (x, rho, col, nm) => { const h = 50, y = rho < 1 ? lerp(40, water - h * rho, k) : lerp(40, 312 - h, k); return block(x - 25, y, 50, h, { fill: col }) + text(x, 345, nm + ` (${String(rho).replace(".", ",")})`, { size: 13 }); };
        return tank(60, 120, 520, 200, 110) + obj(160, 0.5, "#c8a165", "fa") + obj(320, 0.9, "#e3f3ff", "jég") + obj(480, 7.8, "#6e7684", "vas") +
          (t > .65 ? tag(320, 60, "ρ < 1 g/cm³ → úszik · ρ > 1 g/cm³ → elsüllyed") : "");
      },
    },
  ],
  tudtad: [
    "Az ozmium a legnagyobb sűrűségű elem: egy 1 literes doboz belőle 22,6 kg lenne!",
    "A Holt-tenger vize olyan sós (és sűrű), hogy az ember úszás nélkül is fennmarad benne.",
    "A Szaturnusz bolygó átlagos sűrűsége kisebb a vízénél – egy óriási kádban úszna.",
  ],
};
