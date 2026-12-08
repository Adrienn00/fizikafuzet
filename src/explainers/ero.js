/** Animált magyarázat: az erő mint a kölcsönhatás mértéke, hatásai (VI. o. 31. óra). Tanterv: kölcsönhatás, erő, newton. */
import { C, seg, ease, easeOut, lerp, text, tag, line, ground, arrow, person, ball, block, formula } from "./lib.js";

export default {
  cim: "Mi az erő? – a kölcsönhatás mértéke",
  jelenetek: [
    {
      cim: "Az erő a kölcsönhatás mértéke",
      szoveg: "Ha két test hat egymásra, kölcsönhatásról beszélünk. Hogy ez a hatás mennyire erős, azt az erő mutatja meg. Jele F, mértékegysége a newton, röviden N.",
      ido: 7000,
      rajz: t => {
        const push = easeOut(seg(t, .15, .45)), x = lerp(250, 360, easeOut(seg(t, .35, .9)));
        return ground(300) + person(lerp(170, 240, push), 276, { color: C.blue, lean: 12, armX: 22, armY: -20 }) + block(x - 10, 230, 90, 70, { fill: C.wood, label: "láda" }) +
          (t > .3 ? arrow(x - 40, 210, x + 40, 210, { color: C.red, label: "F", w: 5 }) : "") + formula(320, 80, "[F] = N (newton)", { opacity: seg(t, .55, .7), scale: .8 });
      },
    },
    {
      cim: "Mit tehet az erő?",
      szoveg: "Az erő megváltoztathatja a test mozgásállapotát: elindíthatja, megállíthatja, gyorsíthatja, lassíthatja vagy elfordíthatja. Ez a dinamikus hatás. Vagy megváltoztathatja az alakját: ez a sztatikus hatás.",
      ido: 9000,
      rajz: t => {
        const k = seg(t, .1, .6), bx = lerp(80, 280, easeOut(k)), by = 250 - Math.sin(k * Math.PI) * 80, sq = ease(seg(t, .2, .55)), h = 60 - 30 * sq, w = 60 + 40 * sq;
        return ground(290) + line(320, 30, 320, 330, { color: C.hair, dash: "6 6" }) + ball(bx, by, 16, "#f2f2f2") + (k > .05 && k < .9 ? arrow(bx - 50, by, bx - 22, by, { color: C.red, w: 3 }) : "") +
          `<rect x="${480 - w / 2}" y="${290 - h}" width="${w}" height="${h}" rx="10" fill="#e26d8f" stroke="${C.ink}" stroke-width="2"/>` + arrow(480, 290 - h - 60, 480, 290 - h - 6, { color: C.red }) +
          text(160, 50, "dinamikus hatás", { size: 16, fill: C.blue }) + text(480, 50, "sztatikus hatás", { size: 16, fill: C.red }) +
          (t > .65 ? tag(160, 90, "mozgásállapot változik", { bg: "var(--electric-soft)" }) + tag(480, 90, "alak változik", { bg: "var(--vector-soft)" }) : "");
      },
    },
  ],
  tudtad: [
    "1 N körülbelül akkora erő, amekkorával egy 100 grammos csokoládé nyomja a tenyeredet.",
    "Isaac Newton angol fizikus (1643–1727) írta le először pontosan az erő és a mozgás kapcsolatát – róla nevezték el a mértékegységet.",
    "Egy hangya a saját súlyának akár 50-szeresét is meg tudja tartani.",
  ],
};
