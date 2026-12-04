/** Animált magyarázat: védekezés az áramütés ellen – természetes (villám) és mesterséges (hálózat) veszélyek, rövidzárlat (VI. o. 54. óra). Tanterv: az áramütés elleni védelem; kompetencia: rövidzárlat és áramütés veszélye. */
import { C, seg, ease, text, tag, line, person, tree, ground } from "./lib.js";

const tilos = (x, y) => `<g transform="translate(${x} ${y})"><circle r="26" fill="none" stroke="#d92d20" stroke-width="6"/><line x1="-18" y1="18" x2="18" y2="-18" stroke="#d92d20" stroke-width="6"/></g>`;
const helyes = (x, y) => `<g transform="translate(${x} ${y})"><circle r="26" fill="#0f8a5a"/><path d="M-12 0 l8 9 l16 -18" stroke="#fff" stroke-width="5" fill="none"/></g>`;

export default {
  cim: "Vigyázz, áram! – így védekezz",
  jelenetek: [
    {
      cim: "Villámláskor",
      szoveg: "Villámláskor ne állj magányos fa alá, és ne maradj nyílt terepen vagy a vízben – a villám a magas, kiálló tárgyakba és a vízbe is becsaphat. A legbiztonságosabb egy épületben vagy egy autóban.",
      ido: 9000,
      rajz: t => ground(290) + tree(160, 290, 1.4) + person(195, 266, { color: C.red }) + tilos(160, 110) + text(160, 330, "magányos fa alatt: VESZÉLYES", { size: 13, fill: C.red }) +
        `<g opacity="${seg(t, .4, .55)}"><rect x="400" y="170" width="170" height="120" fill="#c9b49a" stroke="#111" stroke-width="2"/><path d="M390 170 L485 110 L580 170 z" fill="#8a4a3a" stroke="#111" stroke-width="2"/>${person(485, 266, { color: C.green, scale: .8 })}${helyes(485, 80)}${text(485, 330, "épületben: biztonságos", { size: 13, fill: C.green })}</g>`,
    },
    {
      cim: "Otthon, a konnektornál",
      szoveg: "A konnektor áramütése életveszélyes! Soha ne nyúlj elektromos készülékhez vizes kézzel, ne dugj semmit a konnektorba, és ne használd a sérült, kilógó szigetelésű kábelt. A víz és az emberi test is vezeti az áramot.",
      ido: 9000,
      rajz: t => {
        const sock = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-38" y="-38" width="76" height="76" rx="12" fill="#f4f4f4" stroke="#111" stroke-width="2.5"/><circle cx="-14" cy="0" r="7" fill="#111"/><circle cx="14" cy="0" r="7" fill="#111"/></g>`;
        return sock(130, 150) + `<path d="M60 160 q30 -5 40 -10" stroke="${C.skin}" stroke-width="16" stroke-linecap="round"/><path d="M70 175 q4 10 0 18 M85 178 q4 10 0 18" stroke="#5aa0ff" stroke-width="3"/>` + tilos(130, 60) + text(130, 250, "vizes kézzel – TILOS", { size: 13, fill: C.red }) +
          `<g opacity="${seg(t, .3, .45)}"><path d="M260 150 h120" stroke="#111" stroke-width="10"/><path d="M380 150 h40" stroke="#c87a3a" stroke-width="4"/><path d="M420 150 h80" stroke="#111" stroke-width="10"/>${tilos(400, 60)}${text(400, 250, "sérült kábel – NE használd!", { size: 13, fill: C.red })}</g>` +
          `<g opacity="${seg(t, .65, .8)}">${helyes(560, 60)}${text(560, 250, "szólj egy felnőttnek!", { size: 13, fill: C.green })}</g>`;
      },
    },
    {
      cim: "Rövidzárlat",
      szoveg: "Ha az áram a fogyasztót megkerülve, közvetlenül jut vissza az áramforráshoz, rövidzárlat keletkezik. Ilyenkor nagyon nagy áram folyik, a vezeték felforrósodik, tűz is keletkezhet. A biztosíték ilyenkor megszakítja az áramkört, és megvéd.",
      ido: 9000,
      rajz: t => {
        const hot = ease(seg(t, .3, .7));
        return `<rect x="270" y="230" width="100" height="50" rx="6" fill="#e0b84a" stroke="#111" stroke-width="2"/><text x="300" y="262" font-size="18" font-weight="bold">+</text><text x="345" y="262" font-size="20" font-weight="bold">−</text>` +
          `<path d="M290 230 V120 H350 V230" fill="none" stroke="rgb(${Math.round(80 + 175 * hot)},${Math.round(80 - 30 * hot)},${Math.round(80 - 60 * hot)})" stroke-width="${4 + hot * 3}"/>` +
          (hot > .5 ? `<path d="M320 110 q8 -20 0 -34 q16 12 10 34z" fill="#ff7a1f" opacity="${hot}"/>` : "") + text(320, 320, "a drót közvetlenül köti össze a két pólust", { size: 13, fill: C.soft }) +
          (t > .75 ? tag(320, 50, "rövidzárlat: forró drót, tűzveszély!", { bg: "var(--vector-soft)" }) : "");
      },
    },
  ],
  tudtad: [
    "Az elemlámpa kis eleme nem veszélyes, de a konnektor áramát sokszor erősebb áramforrás hajtja – az életveszélyes.",
    "A villámhárító egy fémrúd a ház tetején, amely a villámot biztonságosan a földbe vezeti.",
    "A lemerült elemeket elemgyűjtőbe kell vinni: mérgező anyagokat tartalmazhatnak, a fémjük pedig újrahasznosítható.",
  ],
};
