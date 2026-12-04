/** VII. osztály: egy egyenes mentén ható erők, eredő, egyensúly. A VI. osztályos tanterv nem tartalmazza. */
import { C, seg, ease, easeOut, lerp, text, tag, line, ground, arrow, person, block, formula } from "./lib.js";

const rope = (x0, x1) => line(x0, 200, x1, 200, { color: "#a0784f", w: 4 });

export default {
  cim: "Ki nyeri a kötélhúzást? – az eredő erő",
  jelenetek: [
    {
      cim: "Egy irányba húznak",
      szoveg: "Két gyerek ugyanabba az irányba tolja a szekrényt: az egyik 100, a másik 80 newtonnal. Hatásuk összeadódik: olyan, mintha egyetlen 180 newtonos erő tolná. Ezt az egyetlen erőt nevezzük eredőnek.",
      ido: 9000,
      rajz: t => {
        const go = easeOut(seg(t, .4, 1)), x = lerp(330, 430, go);
        return ground(290) + block(x, 170, 90, 120, { fill: C.wood, label: "szekrény" }) + person(x - 30, 266, { color: C.blue, lean: 15, armX: 24, armY: -18 }) + person(x - 75, 266, { color: C.red, lean: 15, armX: 24, armY: -18 }) +
          arrow(80, 110, 80 + 100, 110, { color: C.blue, label: "100 N" }) + arrow(80, 145, 80 + 80, 145, { color: C.red, label: "80 N" }) +
          (t > .3 ? arrow(80, 60, 80 + 180, 60, { color: C.green, w: 6, label: "eredő: 180 N", opacity: seg(t, .3, .4) }) : "") + formula(470, 50, "R = F₁ + F₂", { opacity: seg(t, .55, .65), scale: .7 });
      },
    },
    {
      cim: "Egymás ellen húznak",
      szoveg: "Kötélhúzás: a kék csapat 300, a piros 220 newtonnal húz. Az erők ellentétesek, ezért kivonjuk őket: az eredő 80 newton, a kék csapat felé. A kötél arra mozdul, amerre az eredő mutat.",
      ido: 9000,
      rajz: t => {
        const go = easeOut(seg(t, .45, 1)), d = -lerp(0, 90, go), c = 320 + d;
        return ground(290) + rope(c - 200, c + 200) + `<circle cx="${c}" cy="200" r="7" fill="${C.red}"/>` + line(320, 160, 320, 290, { color: C.hair, dash: "4 4" }) +
          person(c - 150, 266, { color: C.blue, lean: -20, armX: 20, armY: -20 }) + person(c - 115, 266, { color: C.blue, lean: -20, armX: 20, armY: -20 }) + person(c + 115, 266, { color: C.red, lean: 20, armX: -20, armY: -20 }) + person(c + 150, 266, { color: C.red, lean: 20, armX: -20, armY: -20 }) +
          arrow(320, 80, 320 - 150, 80, { color: C.blue, label: "300 N" }) + arrow(320, 115, 320 + 110, 115, { color: C.red, label: "220 N" }) +
          (t > .35 ? arrow(320, 40, 320 - 40, 40, { color: C.green, w: 6, label: "eredő: 80 N", opacity: seg(t, .35, .45), ly: -8 }) : "") + formula(520, 40, "R = F₁ − F₂", { opacity: seg(t, .55, .65), scale: .6 });
      },
    },
    {
      cim: "Egyensúly",
      szoveg: "Ha a két csapat egyformán erős, például mindkettő 250 newtonnal húz, az eredő nulla. A kötél nem mozdul: a rá ható erők egyensúlyban vannak. Egyensúlyban a nyugvó test nyugalomban marad.",
      ido: 8000,
      rajz: t => {
        const wob = Math.sin(t * 40) * 3;
        return ground(290) + rope(120, 520) + `<circle cx="${320 + wob}" cy="200" r="7" fill="${C.red}"/>` + line(320, 160, 320, 290, { color: C.hair, dash: "4 4" }) +
          person(170, 266, { color: C.blue, lean: -20, armX: 20, armY: -20 }) + person(470, 266, { color: C.red, lean: 20, armX: -20, armY: -20 }) +
          arrow(320, 90, 195, 90, { color: C.blue, label: "250 N" }) + arrow(320, 90, 445, 90, { color: C.red, label: "250 N" }) +
          (t > .4 ? tag(320, 40, "R = 250 N − 250 N = 0 → egyensúly", { bg: "var(--ok-soft)", opacity: seg(t, .4, .5) }) : "");
      },
    },
  ],
  tudtad: [
    "Amikor egy könyv nyugodtan fekszik az asztalon, rá is két erő hat: a súlya lefelé, az asztal tartóereje fölfelé – egyensúlyban vannak.",
    "Az ejtőernyős egy idő után egyenletesen esik: ekkor a súlya és a légellenállás egyensúlyban van.",
    "A kötélhúzás 1900 és 1920 között olimpiai sportág volt!",
  ],
};
