/** VII. osztály – animált magyarázat: nyomás, hidrosztatikai nyomás, légköri nyomás, Pascal és Arkhimédész törvénye. */
import { C, seg, ease, lerp, text, tag, line, arrow, block, formula } from "./lib.js";

const viz = "#5aa0ff";

export default {
  cim: "A folyadékok statikája – nyomás, Pascal, Arkhimédész",
  jelenetek: [
    {
      cim: "A nyomás",
      szoveg: "Ugyanaz a tégla a hóban mélyebbre süpped, ha a kis oldalára állítjuk, mint ha a nagyra fektetjük. A nyomóerő mindkét esetben a tégla súlya, de kisebb felületre jut. A nyomás az egységnyi felületre merőlegesen ható nyomóerő, mértékegysége a pascal.",
      ido: 10000,
      rajz: t => {
        const k = ease(seg(t, .15, .6)), s1 = 8 * k, s2 = 26 * k;
        return `<rect x="0" y="250" width="640" height="110" fill="#eef4ff" stroke="${C.ink}" stroke-width="2"/>` +
          block(70, 200 + s1, 200, 50, { fill: "#c8553d", label: "nagy felület" }) + `<rect x="70" y="250" width="200" height="${s1}" fill="#d6e2f5"/>` +
          block(430, 110 + s2, 60, 140, { fill: "#c8553d" }) + `<rect x="430" y="250" width="60" height="${s2}" fill="#d6e2f5"/>` +
          text(170, 300, "kis nyomás", { size: 15, fill: "#111" }) + text(460, 300, "nagy nyomás", { size: 15, fill: "#111" }) + formula(320, 60, "p = F / S", { scale: .85 });
      },
    },
    {
      cim: "A hidrosztatikai nyomás",
      szoveg: "A nyugvó folyadék is nyomást fejt ki – a felette levő folyadékoszlop súlya miatt. Minél mélyebben van egy lyuk a palackon, annál messzebbre spriccel a víz. A hidrosztatikai nyomás a mélységtől és a folyadék sűrűségétől függ, az edény alakjától nem.",
      ido: 10500,
      rajz: t => {
        const k = seg(t, .2, .5), lyuk = [130, 190, 250];
        let s = `<rect x="200" y="80" width="110" height="220" fill="${viz}" opacity=".4"/><path d="M200 50 V300 H310 V50" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
        lyuk.forEach((y, i) => { const h = y - 80, L = Math.sqrt(h) * 10 * k;
          s += `<path d="M310 ${y} q${L * .6} 0 ${L} ${L * .55 + 10}" fill="none" stroke="${viz}" stroke-width="5" stroke-linecap="round"/>` + `<circle cx="310" cy="${y}" r="4" fill="${C.ink}"/>`; });
        return s + line(180, 80, 180, 250, { color: C.green, w: 3 }) + text(165, 175, "h", { size: 16, fill: C.green }) + (t > .55 ? formula(470, 70, "p = ρ · g · h", { scale: .8, opacity: seg(t, .55, .65) }) : "");
      },
    },
    {
      cim: "Pascal törvénye: a hidraulikus emelő",
      szoveg: "A folyadékra kívülről kifejtett nyomás minden irányban, változatlanul továbbterjed. A hidraulikus emelőben a kis dugattyút kis erővel nyomjuk, a nagy dugattyún ugyanaz a nyomás sokszor nagyobb felületre hat – ezért sokszor nagyobb erővel emel.",
      ido: 11000,
      rajz: t => {
        const k = ease(seg(t, .2, .85)), d1 = 80 * k, d2 = 8 * k;
        return `<path d="M60 ${150 + d1} H120 V300 H520 V${170 - d2} H360 V300" fill="none"/>` +
          `<rect x="60" y="${150 + d1}" width="60" height="${150 - d1}" fill="${viz}" opacity=".45"/><rect x="60" y="270" width="460" height="30" fill="${viz}" opacity=".45"/><rect x="340" y="${170 - d2}" width="180" height="${130 + d2}" fill="${viz}" opacity=".45"/>` +
          `<path d="M60 60 V300 H520 V60 M120 60 V270 H340 V60" fill="none" stroke="${C.ink}" stroke-width="3"/>` +
          `<rect x="60" y="${140 + d1}" width="60" height="10" fill="${C.metal}" stroke="${C.ink}"/><rect x="340" y="${160 - d2}" width="180" height="10" fill="${C.metal}" stroke="${C.ink}"/>` +
          arrow(90, 70 + d1, 90, 136 + d1, { color: C.red, label: "F₁", lx: 18 }) + block(380, 100 - d2, 100, 60, { fill: C.red, label: "autó" }) + arrow(430, 158 - d2, 430, 90 - d2 - 20, { color: C.green, w: 6, label: "F₂", lx: 22, opacity: seg(t, .3, .4) }) +
          formula(300, 330, "F₁ / S₁ = F₂ / S₂", { scale: .6 });
      },
    },
    {
      cim: "Arkhimédész törvénye",
      szoveg: "A folyadékba merülő testre függőlegesen felfelé ható felhajtóerő hat, amely egyenlő a test által kiszorított folyadék súlyával. Ha a test súlya kisebb ennél, a test úszik; ha nagyobb, elmerül; ha egyenlő, lebeg – mint a hal vagy a tengeralattjáró.",
      ido: 12000,
      rajz: t => {
        const k = ease(seg(t, .1, .5)), wl = 150;
        const fa = lerp(60, wl - 30, k), vas = lerp(60, 250, ease(seg(t, .1, .7))), hal = wl + 60 + 6 * Math.sin(t * 20);
        return `<rect x="40" y="${wl}" width="560" height="170" fill="${viz}" opacity=".35"/><path d="M40 90 V320 H600 V90" fill="none" stroke="${C.ink}" stroke-width="3"/>` +
          block(110, fa, 70, 50, { fill: C.wood, label: "fa" }) + block(285, vas, 50, 50, { fill: C.metal, label: "vas" }) +
          `<ellipse cx="480" cy="${hal}" rx="34" ry="14" fill="#f0a030" stroke="${C.ink}" stroke-width="2"/><path d="M514 ${hal} l18 -12 v24 z" fill="#f0a030" stroke="${C.ink}" stroke-width="2"/>` +
          (t > .55 ? text(145, 340, "úszik", { size: 14 }) + text(310, 340, "elmerül", { size: 14 }) + text(480, 340, "lebeg", { size: 14 }) : "") +
          (t > .6 ? arrow(145, fa + 50, 145, fa + 5, { color: C.green, w: 3, label: "F_A", lx: 22 }) : "") + formula(320, 45, "F_A = ρ_f · V · g", { scale: .7 });
      },
    },
  ],
  tudtad: [
    "A Mariana-árok alján, kb. 11 km mélyen a víz nyomása közel ezerszerese a légköri nyomásnak.",
    "Magdeburgban Otto von Guericke két összeillesztett, kiszivattyúzott félgömbjét 8–8 ló sem tudta szétválasztani a légköri nyomás miatt.",
    "A pascal Blaise Pascal francia tudós nevét viseli, aki mechanikus számológépet is épített.",
  ],
};
