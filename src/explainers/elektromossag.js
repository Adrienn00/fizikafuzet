/** Animált magyarázat: az anyag szerkezete, elektromos feltöltődés, töltés, villám (VI. o. 49–50. óra). Tanterv: az elektromos feltöltődés (kísérletileg), az elektromos töltés; a villám. */
import { C, seg, ease, lerp, text, tag, line } from "./lib.js";

const minus = (x, y, o = 1) => `<g opacity="${o}"><circle cx="${x}" cy="${y}" r="8" fill="#2747ff"/><text x="${x}" y="${y + 4}" font-size="12" font-weight="bold" fill="#fff" text-anchor="middle">−</text></g>`;
const plus = (x, y, o = 1) => `<g opacity="${o}"><circle cx="${x}" cy="${y}" r="9" fill="#d92d20"/><text x="${x}" y="${y + 4}" font-size="13" font-weight="bold" fill="#fff" text-anchor="middle">+</text></g>`;

export default {
  cim: "Szikra a hajban – az elektromos töltés",
  jelenetek: [
    {
      cim: "Miből áll az anyag?",
      szoveg: "Minden anyag parányi részecskékből, atomokból áll. Az atom közepén a pozitív töltésű mag van, körülötte negatív töltésű elektronok keringenek. Általában ugyanannyi pozitív és negatív töltés van benne: az atom kifelé semleges.",
      ido: 9000,
      rajz: t => {
        let s = `<circle cx="320" cy="180" r="120" fill="none" stroke="${C.hair}" stroke-width="1.5" stroke-dasharray="4 6"/><circle cx="320" cy="180" r="70" fill="none" stroke="${C.hair}" stroke-width="1.5" stroke-dasharray="4 6"/>`;
        s += plus(310, 172) + plus(330, 172) + plus(320, 190);
        [[70, 0], [70, Math.PI], [120, Math.PI / 2]].forEach(([r, ph], i) => { const a = t * Math.PI * 4 * (i === 2 ? .7 : 1) + ph; s += minus(320 + Math.cos(a) * r, 180 + Math.sin(a) * r); });
        return s + tag(320, 40, "3 pozitív (mag) + 3 negatív (elektron) = semleges", { size: 13 });
      },
    },
    {
      cim: "Dörzsöléskor elektronok vándorolnak",
      szoveg: "Ha a léggömböt a hajunkhoz dörzsöljük, elektronok mennek át a hajról a léggömbre. A léggömbön több lesz a negatív töltés – negatívan töltődik fel, a haj pozitívan. A feltöltött testek vonzzák egymást, ezért áll fel a hajunk a léggömb felé.",
      ido: 10000,
      rajz: t => {
        const k = seg(t, .15, .7);
        let s = `<ellipse cx="420" cy="170" rx="70" ry="88" fill="#e26d8f" stroke="#111" stroke-width="2"/><circle cx="200" cy="200" r="60" fill="#e8b48f" stroke="#111" stroke-width="2"/><path d="M140 190 q60 -90 120 0" fill="#6b4a2a"/>`;
        for (let i = 0; i < 5; i++) { const p = Math.min(1, Math.max(0, k * 5 - i)); s += minus(lerp(180 + i * 12, 380 + (i % 3) * 25, p), lerp(150 - (i % 2) * 15, 130 + i * 18, p)); }
        if (t > .7) for (let i = 0; i < 5; i++) s += plus(160 + i * 18, 160 - (i % 2) * 14);
        return s + (t > .75 ? tag(200, 300, "haj: pozitív (+)", { bg: "var(--vector-soft)" }) + tag(420, 300, "léggömb: negatív (−)", { bg: "var(--electric-soft)" }) : "");
      },
    },
    {
      cim: "A villám – óriási szikra",
      szoveg: "A viharfelhőben a jégkristályok és vízcseppek ütközéskor feltöltődnek: a felhő alja negatív lesz. Ha elég nagy a töltés, hatalmas szikra ugrik át a felhő és a föld között: ez a villám. A villám az elektromos áram egyik természetes formája.",
      ido: 9000,
      rajz: t => {
        let s = `<rect width="640" height="360" fill="#1d2433" opacity=".9"/><ellipse cx="320" cy="70" rx="230" ry="55" fill="#5d6576"/><ellipse cx="230" cy="90" rx="120" ry="40" fill="#6d7586"/>`;
        for (let i = 0; i < 9; i++) s += minus(150 + i * 40, 110 + (i % 2) * 8, seg(t, .05, .3));
        s += `<rect x="0" y="300" width="640" height="60" fill="#2f3b2a"/>`;
        for (let i = 0; i < 7; i++) s += plus(150 + i * 55, 318, seg(t, .2, .4));
        const flash = t > .5 && t < .62 || t > .66 && t < .72;
        if (flash) s += `<rect width="640" height="360" fill="#fff" opacity=".25"/><path d="M330 120 L300 190 L340 195 L290 300" stroke="#fff6a0" stroke-width="6" fill="none"/>`;
        return s + (t > .75 ? text(320, 200, "villám: szikra a felhő és a föld között", { size: 16, fill: "#fff" }) : "");
      },
    },
  ],
  tudtad: [
    "A villám a hangnál sokkal gyorsabb – ezért előbb látjuk, és csak utána halljuk a mennydörgést.",
    "Egy villámban akkora energia van, hogy a levegő pillanatok alatt a Nap felszínénél is forróbb lesz.",
    "Ha a gyapjúpulóvert sötétben veszed le, apró szikrákat láthatsz – ugyanaz a jelenség, mint a villám, csak kicsiben.",
  ],
};
