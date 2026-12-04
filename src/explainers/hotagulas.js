/** Animált magyarázat: hőtágulás és összehúzódás, alkalmazások (VI. o. 42. óra). Tanterv: a hőállapot-változás hatásai: dilatáció/kontrakció; alkalmazások. */
import { C, seg, ease, lerp, text, tag, line, ground } from "./lib.js";

export default {
  cim: "Miért vannak hézagok a sínek között? – a hőtágulás",
  jelenetek: [
    {
      cim: "A golyó és a gyűrű",
      szoveg: "Egy fémgolyó hidegen éppen átfér egy fémgyűrűn. Ha a golyót megmelegítjük, már nem fér át rajta: melegítéskor kitágult. Ha lehűl, újra átesik. A testek melegítéskor kitágulnak, hűtéskor összehúzódnak.",
      ido: 10000,
      rajz: t => {
        const hot = t > .3 && t < .75, r = 40 + (hot ? 6 * ease(seg(t, .3, .45)) : 0), fall = t < .3 ? ease(seg(t, .05, .25)) : t > .78 ? ease(seg(t, .8, .95)) : 0, by = 120 + fall * 140;
        return line(200, 40, 200, 80, { w: 3 }) + line(200, 80, 200, by - r, { w: 2 }) + `<circle cx="200" cy="${by}" r="${r}" fill="${hot ? "#e0703a" : "#9aa5b1"}" stroke="${C.ink}" stroke-width="2.5"/>` +
          `<ellipse cx="200" cy="230" rx="44" ry="10" fill="none" stroke="${C.ink}" stroke-width="6"/>` + line(244, 230, 330, 230, { w: 6 }) +
          (hot ? `<path d="M190 ${by + r + 40} q8 -18 0 -30 q14 10 10 30z" fill="#ff7a1f"/>` : "") +
          tag(470, 120, t < .3 ? "hideg golyó: átfér" : hot ? "meleg golyó: nem fér át!" : "lehűlt: újra átfér", { bg: hot ? "var(--vector-soft)" : "var(--ok-soft)", size: 15 });
      },
    },
    {
      cim: "Sínek nyáron és télen",
      szoveg: "A vasúti sínek közé kis hézagot hagynak. Nyáron a forró sínek kitágulnak, a hézag szinte eltűnik. Télen összehúzódnak, a hézag nagyobb lesz. Hézag nélkül nyáron a sínek meggörbülnének.",
      ido: 9000,
      rajz: t => {
        const summer = Math.sin(seg(t, .05, .95) * Math.PI), gap = lerp(18, 2, summer);
        return ground(250) + `<rect x="40" y="200" width="${280 - gap / 2}" height="16" fill="#8e98a8" stroke="${C.ink}" stroke-width="1.5"/><rect x="${320 + gap / 2}" y="200" width="280" height="16" fill="#8e98a8" stroke="${C.ink}" stroke-width="1.5"/>` +
          line(320, 175, 320, 195, { color: C.red, w: 2 }) + text(320, 165, `hézag: ${gap.toFixed(0)} mm`, { size: 14, fill: C.red }) +
          `<circle cx="560" cy="70" r="${20 + summer * 12}" fill="#ffd23f" opacity="${.3 + summer * .7}"/>` + text(560, 130, summer > .5 ? "nyár, forróság" : "tél, hideg", { size: 14 }) +
          (summer < .5 ? text(120, 80, "❄  ❄  ❄", { size: 22, fill: C.blue }) : "");
      },
    },
    {
      cim: "Folyadékok és gázok is tágulnak",
      szoveg: "A hőmérő folyadéka melegben feljebb kúszik: a folyadékok is kitágulnak. Ha egy üres üveg szájára léggömböt húzunk, és az üveget meleg vízbe állítjuk, a léggömb felfúvódik: a levegő kitágul. A gázok tágulnak a legjobban.",
      ido: 9000,
      rajz: t => {
        const k = ease(seg(t, .15, .7)), r = 8 + 40 * k;
        return `<rect x="380" y="210" width="200" height="110" rx="6" fill="#ff9a7a" opacity="${.2 + .5 * k}" stroke="${C.ink}" stroke-width="2"/>` + text(480, 340, "meleg víz", { size: 13 }) +
          `<path d="M455 300 v-80 q0 -20 15 -30 v-30 h20 v30 q15 10 15 30 v80 z" fill="var(--surface)" stroke="${C.ink}" stroke-width="2.5"/><circle cx="480" cy="${160 - r}" r="${r}" fill="#e26d8f" stroke="${C.ink}" stroke-width="1.5"/>` +
          `<rect x="150" y="70" width="22" height="230" rx="11" fill="var(--surface)" stroke="${C.ink}" stroke-width="2"/><circle cx="161" cy="305" r="18" fill="#d92d20"/><rect x="156" y="${240 - 120 * k}" width="12" height="${60 + 120 * k}" fill="#d92d20"/>` +
          text(161, 50, "folyadék", { size: 14 }) + text(480, 60, "levegő", { size: 14 });
      },
    },
  ],
  tudtad: [
    "Az Eiffel-torony nyáron kb. 15 cm-rel magasabb, mint télen!",
    "A villanyvezetékeket nyáron lazábban szerelik fel, hogy télen összehúzódva ne szakadjanak el.",
    "A fogászati tömés anyagát úgy választják meg, hogy ugyanúgy táguljon, mint a fog – különben a forró tea és a fagylalt kirepesztené.",
  ],
};
