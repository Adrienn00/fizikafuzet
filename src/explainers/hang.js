/** VII. osztály – animált magyarázat: mechanikai hullámok, a hang keltése, terjedése, visszhang, jellemzők. */
import { C, seg, ease, lerp, text, tag, line, arrow, person, formula } from "./lib.js";

const wave = (x0, x1, y, A, lam, ph, col = C.blue, w = 3) => { let d = ""; for (let x = x0; x <= x1; x += 4) d += (x === x0 ? "M" : "L") + x + " " + (y - A * Math.sin((x - x0) / lam * 2 * Math.PI - ph)).toFixed(1); return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}"/>`; };

export default {
  cim: "Mechanikai hullámok és a hang",
  jelenetek: [
    {
      cim: "Transzverzális és longitudinális hullám",
      szoveg: "Ha a kifeszített spirál végét fel-le mozgatjuk, a menetek a terjedés irányára merőlegesen rezegnek: ez transzverzális hullám. Ha előre-hátra mozgatjuk, sűrűsödések és ritkulások futnak végig rajta: ez longitudinális hullám. A hullám energiát szállít, anyagot nem.",
      ido: 11000,
      rajz: t => {
        const ph = t * 2 * Math.PI * 5;
        let lon = ""; for (let i = 0; i < 40; i++) { const x0 = 70 + i * 12, x = x0 + 6 * Math.sin(i * .5 - ph); lon += line(x, 250, x, 290, { color: C.red, w: 2 }); }
        const piros = 70 + 20 * 12;
        return wave(70, 560, 110, 34, 160, ph) + `<circle cx="${piros}" cy="${110 - 34 * Math.sin((piros - 70) / 160 * 2 * Math.PI - ph)}" r="7" fill="${C.red}"/>` +
          arrow(580, 110, 620, 110, { color: C.ink, w: 2 }) + text(180, 50, "transzverzális", { size: 16 }) + lon + text(180, 330, "longitudinális (a hang is ilyen)", { size: 16 }) + arrow(580, 270, 620, 270, { color: C.ink, w: 2 });
      },
    },
    {
      cim: "A hullám jellemzői",
      szoveg: "Az amplitúdó a legnagyobb kitérés az egyensúlyi helyzettől. A periódus egy teljes rezgés ideje, a frekvencia az egy másodperc alatti rezgések száma, mértékegysége a hertz. A hullámhossz két szomszédos hullámhegy távolsága: ennyit halad a hullám egy periódus alatt.",
      ido: 11000,
      rajz: t => {
        const ph = t * 2 * Math.PI * 3, lam = 200;
        return line(40, 180, 600, 180, { dash: "5 5", color: C.soft }) + wave(40, 600, 180, 70, lam, ph) +
          line(60 + lam / 4, 80, 60 + lam / 4 + lam, 80, { color: C.green, w: 3 }) + text(60 + lam * .75, 70, "λ (hullámhossz)", { size: 14, fill: C.green }) +
          arrow(600 - 20, 180, 600 - 20, 110, { color: C.red, w: 3, label: "A", lx: 14 }) +
          (t > .4 ? formula(330, 320, "v = λ · ν     T = 1 / ν", { scale: .7, opacity: seg(t, .4, .5) }) : "");
      },
    },
    {
      cim: "A hang keltése és terjedése",
      szoveg: "A hangot rezgő testek keltik: a hangvilla, a hangszál, a rezgő vonalzó. A rezgés sűrűsödéseket és ritkulásokat kelt a levegőben, amelyek kb. 340 méter per másodperc sebességgel jutnak el a fülünkig. Légüres térben a hang nem terjed – a terjedéshez anyagi közeg kell.",
      ido: 11000,
      rajz: t => {
        const ph = t * 30;
        let rings = ""; for (let k = 0; k < 6; k++) { const r = ((t * 6 + k / 6 * 1) % 1) * 360; rings += `<circle cx="120" cy="180" r="${r}" fill="none" stroke="${C.blue}" stroke-width="${3 * (1 - r / 360)}" opacity="${1 - r / 360}"/>`; }
        const fork = `<g transform="translate(120 180)"><rect x="-4" y="20" width="8" height="60" fill="${C.metal}"/><path d="M-14 20 V-60 M14 20 V-60" stroke="${C.metal}" stroke-width="8" transform="translate(${Math.sin(ph) * 2} 0)"/><path d="M-14 20 Q0 34 14 20" fill="none" stroke="${C.metal}" stroke-width="8"/></g>`;
        return `<clipPath id="hc"><rect x="0" y="0" width="520" height="360"/></clipPath><g clip-path="url(#hc)">${rings}</g>` + fork +
          `<path d="M540 150 q30 -10 30 30 q0 40 -30 30 q12 -30 0 -60z" fill="${C.skin}" stroke="${C.ink}" stroke-width="2"/>` + text(555, 250, "fül", { size: 14 }) + tag(320, 330, "levegőben ≈ 340 m/s · vákuumban nem terjed");
      },
    },
    {
      cim: "A visszhang",
      szoveg: "A hang a sziklafalról visszaverődik. Ha a fal messze van, a visszavert hangot külön halljuk: ez a visszhang. A hang oda-vissza utat tesz meg, ezért a fal távolsága a sebesség és az idő szorzatának fele. Így tájékozódik a denevér és a delfin, és így működik a halászhajók szonárja.",
      ido: 11000,
      rajz: t => {
        const k = seg(t, .1, .9), x = k < .5 ? lerp(120, 520, k * 2) : lerp(520, 120, (k - .5) * 2);
        return `<path d="M540 40 L600 40 L600 320 L540 320 L560 250 L535 180 L555 110 Z" fill="#9a8f80" stroke="${C.ink}" stroke-width="2"/>` + person(90, 300, { color: C.blue }) +
          (k > 0 && k < 1 ? `<path d="M${x} 200 a20 30 0 0 ${k < .5 ? 1 : 0} 0 60" fill="none" stroke="${k < .5 ? C.red : C.green}" stroke-width="4"/>` : "") +
          line(120, 330, 530, 330, { color: C.soft }) + text(325, 350, "d", { size: 15 }) + (t > .85 ? formula(320, 80, "d = v · t / 2", { scale: .8 }) : "");
      },
    },
  ],
  tudtad: [
    "Az ember (gyermekkorban) kb. 20 Hz és 20 000 Hz közötti hangokat hall; a beszédhang kb. 300–4000 Hz.",
    "A súgás kb. 20 dB, egy repülőgép-motor kb. 130 dB – a decibel nevét Graham Bellről kapta.",
    "A cunamit az óceánfenék hirtelen elmozdulása kelti; a nyílt óceánon alig látszik, a part közelében óriásira nő.",
  ],
};
