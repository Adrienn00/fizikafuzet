/** Animált magyarázat: a súrlódás, hasznos és káros súrlódás (38–39. óra). */
import { C, seg, ease, easeOut, lerp, text, tag, line, ground, arrow, person, block } from "./lib.js";

export default {
  cim: "A láthatatlan fék – a súrlódás",
  jelenetek: [
    {
      cim: "Miért áll meg a gurított könyv?",
      szoveg: "Meglökünk egy könyvet az asztalon. Egy darabig csúszik, aztán megáll. Valami fékezi: ez a súrlódási erő. Mindig a mozgással ellentétes irányba mutat.",
      ido: 7000,
      rajz: t => {
        const k = easeOut(seg(t, .05, .75)), x = lerp(80, 380, k);
        return ground(250, { fill: "#d9b88a" }) + block(x, 200, 110, 50, { fill: "#2f6be0", label: "könyv", labelFill: "#fff" }) +
          (k < .97 ? arrow(x + 60, 186, x + 10, 186, { color: C.red, label: "súrlódás", ly: -8 }) + arrow(x + 115, 225, x + 165, 225, { color: C.green, label: "mozgás" }) : tag(x + 55, 160, "megállt", { bg: "var(--vector-soft)" }));
      },
    },
    {
      cim: "Mitől függ?",
      szoveg: "Nagyítóval nézve még a sima felület is egyenetlen: a kis kiszögellések egymásba akadnak. Érdesebb felületen és nagyobb nyomóerőnél nagyobb a súrlódás. Ha a test gördül, sokkal kisebb, mint ha csúszik.",
      ido: 10000,
      rajz: t => {
        const z = ease(seg(t, .05, .3)), shift = Math.sin(t * 30) * 2 * seg(t, .3, .6);
        let top = "M120 140", bot = "M120 180"; for (let i = 0; i <= 20; i++) { top += ` L${120 + i * 20} ${140 + (i % 2 ? 12 : 0)}`; bot += ` L${120 + i * 20} ${180 - (i % 2 ? 0 : 12)}`; }
        const zoom = `<g opacity="${z}" transform="translate(${shift} 0)"><path d="${top} L520 80 L120 80 Z" fill="#a0784f" stroke="${C.ink}" stroke-width="2"/></g><g opacity="${z}"><path d="${bot} L520 240 L120 240 Z" fill="#c9c6bb" stroke="${C.ink}" stroke-width="2"/></g>`;
        return zoom + text(320, 40, "nagyítva: egymásba akadó egyenetlenségek", { size: 15, opacity: z }) +
          (t > .62 ? tag(150, 300, "érdes → nagyobb") + tag(320, 300, "jobban nyomja → nagyobb") + tag(500, 300, "gördül → sokkal kisebb", { bg: "var(--ok-soft)" }) : "");
      },
    },
    {
      cim: "Hasznos vagy káros?",
      szoveg: "Súrlódás nélkül nem tudnánk járni, a fék nem állítaná meg az autót, a szög kicsúszna a falból – ilyenkor hasznos, és növeljük: homokot szórunk a jégre, mintás a cipőtalp. A gépekben viszont koptat és melegít – ott káros, és csökkentjük: olajozunk, golyóscsapágyat használunk.",
      ido: 11000,
      rajz: t => {
        const slip = seg(t, .1, .45), sp = Math.sin(slip * Math.PI * 3) * 8;
        return line(320, 30, 320, 330, { color: C.hair, dash: "6 6" }) + text(160, 40, "hasznos – növeljük", { size: 16, fill: C.green }) + text(480, 40, "káros – csökkentjük", { size: 16, fill: C.red }) +
          `<rect x="40" y="250" width="240" height="20" fill="#cfe8f7"/>` + Array.from({ length: Math.round(30 * seg(t, .4, .55)) }, (_, i) => `<circle cx="${50 + (i * 37) % 220}" cy="${252 + (i * 7) % 12}" r="2.5" fill="#8a7f70"/>`).join("") +
          person(160 + (t < .45 ? sp : 0), 226, { color: C.blue, lean: t < .45 ? sp : 0 }) + (t < .45 ? tag(160, 120, "csúszik a jégen…") : tag(160, 120, "homok → nem csúszik", { bg: "var(--ok-soft)" })) +
          `<g transform="translate(480 190) rotate(${t * 720})"><circle r="56" fill="none" stroke="${C.ink}" stroke-width="3"/><circle r="26" fill="none" stroke="${C.ink}" stroke-width="3"/>${Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2; return `<circle cx="${Math.cos(a) * 41}" cy="${Math.sin(a) * 41}" r="10" fill="${C.metal}" stroke="${C.ink}"/>`; }).join("")}</g>` +
          (t > .55 ? tag(480, 290, "golyóscsapágy + olaj", { bg: "var(--electric-soft)" }) : "");
      },
    },
  ],
  tudtad: [
    "A gyufa a súrlódás hőjétől gyullad meg.",
    "Az ősember dörzsöléssel, súrlódással gyújtott tüzet két fadarabbal.",
    "A Forma–1-es autók gumiabroncsai szándékosan ragacsosak, hogy minél nagyobb legyen a tapadás a kanyarban.",
  ],
};
