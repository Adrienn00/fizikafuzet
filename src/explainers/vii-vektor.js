/**
 * VII. osztály: az erő mint vektor – a nyíl négy jellemzője.
 * A VI. osztályos tanterv nem tartalmazza (lásd docs/12-tanterv.md); a VII. osztály „Vektorok” fejezeténél kell felhasználni.
 */
import { C, seg, easeOut, text, tag, line, arrow, block } from "./lib.js";

export default {
  cim: "Az erő mint vektor – a nyíl négy titka",
  jelenetek: [
    {
      cim: "A nyíl négy titka",
      szoveg: "Az erőt nyíllal ábrázoljuk. A nyíl kezdőpontja a támadáspont. Az egyenese az irány, a hegye az irányítás. A hossza pedig – a lépték szerint – az erő nagysága.",
      ido: 11000,
      rajz: t => {
        const L = 260 * easeOut(seg(t, .05, .35));
        let s = block(80, 150, 120, 80, { fill: "var(--electric-soft)" }) + `<circle cx="200" cy="190" r="7" fill="${C.red}"/>`;
        s += arrow(200, 190, 200 + L, 190, { color: C.red, w: 6 });
        if (t > .35) s += line(150, 190, 600, 190, { color: C.hair, dash: "4 6", w: 2 }) + tag(200, 270, "1. támadáspont", { opacity: seg(t, .35, .45) });
        if (t > .48) s += tag(560, 140, "2. irány: vízszintes", { opacity: seg(t, .48, .58) });
        if (t > .6) s += tag(470, 245, "3. irányítás: jobbra", { opacity: seg(t, .6, .7) });
        if (t > .72) { for (let i = 0; i <= 5; i++) s += line(200 + i * 52, 120, 200 + i * 52, 132, { w: 2 }); s += line(200, 126, 460, 126, { w: 1.5 }) + tag(330, 95, "4. nagyság: 5 cm = 50 N", { opacity: seg(t, .72, .82) }); }
        return s + text(320, 340, "lépték: 1 cm = 10 N", { size: 14, fill: C.soft, opacity: seg(t, .72, .82) });
      },
    }
  ],
  tudtad: ["A vektor latin szó, jelentése: „hordozó”."],
};
