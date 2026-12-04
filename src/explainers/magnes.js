/** Animált magyarázat: mágnesek, pólusok, a Föld mágnessége, iránytű (VI. o. 47–48. óra). Tanterv: mágnesek, kölcsönhatás, pólusok; a Föld mágnessége, az iránytű. */
import { C, seg, ease, lerp, text, tag } from "./lib.js";

const bar = (x, y, nLeft, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-60" y="-16" width="60" height="32" fill="${nLeft ? "#d92d20" : "#2747ff"}"/><rect x="0" y="-16" width="60" height="32" fill="${nLeft ? "#2747ff" : "#d92d20"}"/><rect x="-60" y="-16" width="120" height="32" fill="none" stroke="#111" stroke-width="2"/>
  <text x="-30" y="6" font-size="15" font-weight="bold" fill="#fff" text-anchor="middle">${nLeft ? "É" : "D"}</text><text x="30" y="6" font-size="15" font-weight="bold" fill="#fff" text-anchor="middle">${nLeft ? "D" : "É"}</text></g>`;

export default {
  cim: "A láthatatlan húzóerő – a mágnes",
  jelenetek: [
    {
      cim: "Két pólus",
      szoveg: "Minden mágnesnek két pólusa van: északi (É) és déli (D). A vasreszelék a pólusoknál tapad meg a legjobban – ott a legerősebb a mágnes. A mágnes vasat, acélt, nikkelt és kobaltot vonz, de a rezet, az alumíniumot, a fát nem.",
      ido: 9000,
      rajz: t => {
        let s = bar(320, 180, true);
        for (let i = 0; i < 60; i++) { const side = i % 2 ? 1 : -1, a = (i * 37 % 180 - 90) * Math.PI / 180, r = 20 + (i * 13 % 40) * ease(seg(t, .1, .6)); s += `<rect x="${320 + side * 62 + side * Math.cos(a) * r - 3}" y="${180 + Math.sin(a) * r - 1}" width="6" height="2" fill="#555" transform="rotate(${a * 57} ${320 + side * 62 + side * Math.cos(a) * r} ${180 + Math.sin(a) * r})"/>`; }
        return s + (t > .6 ? tag(200, 90, "itt a legerősebb (É)", { bg: "var(--vector-soft)" }) + tag(440, 90, "itt is (D)", { bg: "var(--electric-soft)" }) + tag(320, 290, "középen alig vonz") : "");
      },
    },
    {
      cim: "Vonzás és taszítás",
      szoveg: "Ha két mágnest közelítünk egymáshoz, a különböző pólusok vonzzák, az azonos pólusok taszítják egymást. Ez érintkezés nélkül is működik – a mágnes távolról hat.",
      ido: 9000,
      rajz: t => {
        const a = ease(seg(t, .1, .45)), r = ease(seg(t, .55, .9));
        return text(320, 40, "különböző pólusok: vonzás", { size: 15, fill: C.green }) + bar(160 + 40 * a, 100, true) + bar(480 - 40 * a, 100, true) +
          text(320, 220, "azonos pólusok: taszítás", { size: 15, fill: C.red }) + bar(220 - 50 * r, 280, false) + bar(420 + 50 * r, 280, true);
      },
    },
    {
      cim: "A Föld egy óriási mágnes",
      szoveg: "A Földnek is van mágnessége, mintha a belsejében egy óriási rúdmágnes lenne. Ezért áll be az iránytű tűje mindig észak–dél irányba. A hajósok és a túrázók évszázadok óta így tájékozódnak.",
      ido: 9000,
      rajz: t => {
        const swing = Math.sin(t * 14) * 30 * (1 - ease(seg(t, .1, .7)));
        return `<circle cx="220" cy="180" r="110" fill="#5aa0ff" stroke="#111" stroke-width="2"/><path d="M160 120 q40 -30 80 0 q20 40 60 20 q10 60 -40 80 q-60 10 -100 -50z" fill="#3f9a5a"/>` +
          `<g opacity=".85">${bar(220, 180, false, 90)}</g>` + text(220, 55, "É (földrajzi)", { size: 13 }) + text(220, 315, "D", { size: 13 }) +
          `<g transform="translate(480 180)"><circle r="70" fill="var(--surface)" stroke="#111" stroke-width="3"/><g transform="rotate(${swing})"><path d="M0 -58 L9 0 L-9 0 Z" fill="#d92d20"/><path d="M0 58 L9 0 L-9 0 Z" fill="#2747ff"/></g><circle r="5" fill="#111"/>${text(0, -78, "É", { size: 14 })}</g>` +
          (t > .7 ? tag(480, 290, "az iránytű északra mutat") : "");
      },
    },
  ],
  tudtad: [
    "A sarki fény azért keletkezik a sarkok közelében, mert a Föld mágnessége oda tereli a Napból érkező részecskéket.",
    "A postagalambok és a vándormadarak is érzékelik a Föld mágnességét, és ennek segítségével tájékozódnak.",
    "A hűtőmágnes is mágnes: ezért tapad a hűtő acéllemezéhez – de a rézlemezre nem tapadna.",
  ],
};
