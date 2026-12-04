/** Animált magyarázat: a fény visszaverődése és a fénytörés – megfigyelés (VI. o. 60. óra). Tanterv: a fénynyalábok irányváltozása: visszaverődés és fénytörés (csak minőségileg). */
import { C, seg, ease, lerp, text, tag, line, person } from "./lib.js";

export default {
  cim: "Tükör és pohár – a fény irányt vált",
  jelenetek: [
    {
      cim: "Visszaverődés",
      szoveg: "Ha a fény egy sima, fényes felületre – tükörre, vízfelszínre – esik, visszaverődik, és más irányba halad tovább. A tükörben azért látjuk magunkat, mert rólunk fény indul a tükör felé, és onnan visszaverődik a szemünkbe.",
      ido: 9000,
      rajz: t => {
        const k = ease(seg(t, .1, .5)), k2 = ease(seg(t, .5, .9));
        // az ember a tükör előtt (x = 400), a tükörképe a tükör mögött ugyanolyan távol (x = 600); a fény a lábáról a tükörre, onnan a szemébe jut
        return `<rect x="500" y="60" width="12" height="240" fill="#c9d6e3" stroke="#111" stroke-width="2"/>` + person(400, 266, { color: C.blue }) +
          `<g opacity="${.4 * seg(t, .8, 1)}">${person(600, 266, { color: C.blue })}</g>` +
          line(405, 288, lerp(405, 500, k), lerp(288, 252, k), { color: "#ffb000", w: 4 }) + (k2 > 0 ? line(500, 252, lerp(500, 408, k2), lerp(252, 220, k2), { color: "#ffb000", w: 4 }) : "") +
          (t > .9 ? tag(600, 150, "tükörkép", { size: 13 }) : "");
      },
    },
    {
      cim: "Fénytörés",
      szoveg: "Ha a fény egyik átlátszó anyagból egy másikba lép – például levegőből vízbe –, a határon megtörik: megváltozik az iránya. Ezért látszik a pohárba tett ceruza megtörtnek, és ezért tűnik a medence sekélyebbnek, mint amilyen valójában.",
      ido: 9000,
      rajz: t => {
        const k = ease(seg(t, .1, .6));
        return `<rect x="0" y="180" width="320" height="180" fill="#5aa0ff" opacity=".35"/><line x1="0" y1="180" x2="320" y2="180" stroke="#2747ff" stroke-width="2"/>` +
          line(40, 40, lerp(40, 160, Math.min(1, k * 2)), lerp(40, 180, Math.min(1, k * 2)), { color: "#ffb000", w: 4 }) + (k > .5 ? line(160, 180, lerp(160, 230, (k - .5) * 2), lerp(180, 340, (k - .5) * 2), { color: "#ffb000", w: 4 }) : "") +
          text(280, 170, "levegő", { size: 13 }) + text(280, 205, "víz", { size: 13 }) +
          `<path d="M400 90 v230 q0 14 14 14 h150 q14 0 14 -14 v-230" fill="none" stroke="#111" stroke-width="3"/><rect x="402" y="170" width="176" height="162" fill="#5aa0ff" opacity=".35"/>` +
          `<line x1="420" y1="60" x2="490" y2="170" stroke="#e0b84a" stroke-width="10" stroke-linecap="round"/><line x1="490" y1="170" x2="${lerp(560, 535, seg(t, .5, .8))}" y2="300" stroke="#e0b84a" stroke-width="10" stroke-linecap="round"/>` +
          (t > .8 ? tag(490, 40, "„megtörtnek” látszik") : "");
      },
    },
    {
      cim: "A szivárvány",
      szoveg: "Az esőcseppekben a napfény megtörik és visszaverődik, közben színeire bomlik: így keletkezik a szivárvány. Mindig akkor láthatjuk, ha a Nap a hátunk mögött süt, előttünk pedig esik az eső.",
      ido: 8000,
      rajz: t => {
        const cols = ["#e53935", "#fb8c00", "#fdd835", "#43a047", "#1e88e5", "#3949ab", "#8e24aa"], o = seg(t, .1, .7);
        let s = `<rect width="640" height="360" fill="#8fb8e8"/><rect x="0" y="300" width="640" height="60" fill="#6b8f4a"/>`;
        cols.forEach((c, i) => (s += `<path d="M${120 + i * 10} 300 A ${200 - i * 10} ${200 - i * 10} 0 0 1 ${520 - i * 10} 300" fill="none" stroke="${c}" stroke-width="10" opacity="${o}"/>`));
        return s + `<circle cx="590" cy="50" r="30" fill="#ffd23f"/>` + text(320, 340, "piros, narancs, sárga, zöld, kék, indigó, ibolya", { size: 14, fill: "#fff" });
      },
    },
  ],
  tudtad: [
    "A „tükörírás” azért olvasható a tükörben, mert a tükör felcseréli a jobbot és a balt.",
    "A mentőautók elejére a feliratot sokszor tükörírással festik, hogy az előttük haladó sofőr a visszapillantó tükörben helyesen olvassa.",
    "A sivatagi délibáb is a fénytörés játéka: a forró levegő fölött a távoli tárgyak képe „víztükörnek” látszik.",
  ],
};
