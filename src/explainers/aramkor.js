/** Animált magyarázat: az elektromos áram, az egyszerű áramkör, soros és párhuzamos kapcsolás (VI. o. 50–53. óra). Tanterv: áram, áramforrás, fogyasztó, áramkör; az egyszerű áramkör, jelek; izzók soros és párhuzamos kapcsolása. */
import { C, seg, text, tag } from "./lib.js";
import { soros, parhuzamos } from "../drawings/aramkor.js";

/** Egy kapcsolási rajzot (SVG-szöveg) beágyaz a 640×360-as jelenetbe. */
const embed = (svgStr, x, y, w) => { const m = svgStr.match(/viewBox="0 0 (\d+) (\d+)"/), sc = w / +m[1]; return `<g transform="translate(${x} ${y}) scale(${sc})">${svgStr.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "")}</g>`; };

export default {
  cim: "Körbe-körbe – az elektromos áramkör",
  jelenetek: [
    {
      cim: "Zárt kör – folyik az áram",
      szoveg: "Az elektromos áram a töltések rendezett áramlása a vezetőben. Az áramforrás – például az elem – hajtja körbe a töltéseket. Az áram csak akkor folyik, ha a kör zárt: az elemtől a fogyasztón át vissza az elemig.",
      ido: 9000,
      rajz: t => {
        const zart = t > .3, L = 182, R = 471, T = 109, B = 315; // a beágyazott rajz vezetékei (100 + 60·1,375 … ; 40 + 50·1,375 …)
        let s = embed(soros(["izzo"], { zart, glow: [zart ? 1 : 0] }), 100, 40, 440);
        if (zart) { const per = 2 * (R - L) + 2 * (B - T); for (let i = 0; i < 14; i++) { let d = ((t * 2 + i / 14) % 1) * per, x, y; if (d < R - L) { x = L + d; y = T; } else if ((d -= R - L) < B - T) { x = R; y = T + d; } else if ((d -= B - T) < R - L) { x = R - d; y = B; } else { d -= R - L; x = L; y = B - d; } s += `<circle cx="${x}" cy="${y}" r="5" fill="#2747ff" opacity=".8"/>`; } }
        return s + tag(320, 330, zart ? "zárt áramkör: az izzó világít" : "nyitott kapcsoló: nem folyik áram", { bg: zart ? "var(--ok-soft)" : "var(--vector-soft)" });
      },
    },
    {
      cim: "Az áramkör részei és jelei",
      szoveg: "Az egyszerű áramkör részei: az áramforrás, a fogyasztó (izzó, motor, csengő), a kapcsoló és a vezetékek. A kapcsolási rajzon mindegyiket egyszerű jellel ábrázoljuk.",
      ido: 9000,
      rajz: t => embed(soros(["izzo", "motor"], { szamok: true }), 110, 30, 420) +
        tag(130, 320, "1 elem", { opacity: seg(t, .1, .2) }) + tag(260, 320, "2 izzó", { opacity: seg(t, .25, .35) }) + tag(380, 320, "3 motor", { opacity: seg(t, .4, .5) }) + tag(510, 320, "4 kapcsoló", { opacity: seg(t, .55, .65) }),
    },
    {
      cim: "Soros és párhuzamos",
      szoveg: "Sorosan kapcsolva az izzók egymás után, egyetlen körben vannak: ha egy kiég, mind kialszik – ilyen volt a régi karácsonyfaégő-füzér. Párhuzamosan kapcsolva mindegyik külön ágon van: ha egy kiég, a többi tovább világít – így vannak bekötve a lakás lámpái.",
      ido: 11000,
      rajz: t => {
        const out = t > .5;
        return text(160, 30, "soros", { size: 16 }) + text(480, 30, "párhuzamos", { size: 16 }) +
          embed(soros(["izzo", "izzo"], { zart: true, glow: out ? [0, 0] : [.6, .6], kiegett: out ? [1] : [] }), 10, 50, 300) +
          embed(parhuzamos(["izzo", "izzo"], { zart: true, glow: out ? [1, 0] : [1, 1], kiegett: out ? [1] : [] }), 340, 50, 290) +
          (out ? tag(160, 320, "egy kiégett → mind kialszik", { bg: "var(--vector-soft)" }) + tag(480, 320, "egy kiégett → a másik ég", { bg: "var(--ok-soft)" }) : text(320, 330, "most mindkét kapcsolásban ég minden izzó…", { size: 14, fill: C.soft }));
      },
    },
  ],
  tudtad: [
    "Az első elemet Alessandro Volta olasz fizikus készítette 1800-ban – róla nevezték el a feszültség mértékegységét (volt).",
    "Az áram a vezetékben szinte azonnal elindul a kör minden pontján, amikor felkapcsolod a lámpát.",
    "A modern karácsonyfaégő-füzérek LED-jei már úgy vannak bekötve, hogy egy hibás égő ne oltsa ki az egészet.",
  ],
};
