/** Animált magyarázat: a nehézségi erő, a súly, G = m · g (36–37. óra). */
import { C, seg, ease, easeOut, lerp, text, tag, line, ground, arrow, person, ball, block, formula } from "./lib.js";

export default {
  cim: "Miért esik le az alma? – a súly",
  jelenetek: [
    {
      cim: "A Föld mindent magához vonz",
      szoveg: "Ha elengedünk egy almát, leesik. A Föld minden testet maga felé vonz, érintkezés nélkül is. Ezt az erőt nehézségi erőnek vagy súlynak nevezzük, és mindig függőlegesen lefelé, a Föld középpontja felé mutat.",
      ido: 8000,
      rajz: t => {
        const y = lerp(90, 270, Math.pow(seg(t, .2, .6), 2));
        const globe = `<circle cx="520" cy="200" r="70" fill="#5aa0ff" stroke="${C.ink}" stroke-width="2"/><path d="M480 170 q20 -20 40 0 q10 20 30 10 q10 30 -20 40 q-30 0 -40 -20z" fill="#3f9a5a"/>`;
        let arrows = ""; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, r1 = 120, r2 = 84; arrows += arrow(520 + Math.cos(a) * r1, 200 + Math.sin(a) * r1, 520 + Math.cos(a) * r2, 200 + Math.sin(a) * r2, { color: C.red, w: 3, opacity: seg(t, .6, .75) }); }
        return ground(290) + `<g transform="translate(160 0)"><rect x="-6" y="80" width="12" height="210" fill="#7a5530"/><circle cx="0" cy="70" r="50" fill="#3f9a5a" stroke="${C.ink}" stroke-width="2"/></g>` +
          ball(190, y, 12, "#d9534f") + (y > 100 ? arrow(215, y - 10, 215, y + 40, { color: C.red, label: "G", lx: 18, ly: 10 }) : "") + globe + arrows + text(520, 310, "mindenhol a Föld középpontja felé", { size: 13, fill: C.soft, opacity: seg(t, .6, .75) });
      },
    },
    {
      cim: "Nagyobb tömeg – nagyobb súly",
      szoveg: "Akasszunk erőmérőre különböző tömegű testeket! A 100 grammos test súlya körülbelül 1 newton, a kétszer nagyobb tömegűé kétszer akkora. A súly egyenesen arányos a tömeggel: G = m · g, ahol g körülbelül 10 newton per kilogramm.",
      ido: 10000,
      rajz: t => {
        const items = [["100 g", 1], ["200 g", 2], ["500 g", 5]];
        let s = "";
        items.forEach(([lab, G], i) => { const x = 140 + i * 180, o = seg(t, .08 + i * .2, .25 + i * .2), y = 80 + G * 20 * o;
          s += `<rect x="${x - 20}" y="40" width="40" height="170" rx="8" fill="var(--surface-2)" stroke="${C.ink}" stroke-width="2"/>` + line(x, 10, x, 40, { w: 2 }) +
            `<rect x="${x - 22}" y="${y}" width="44" height="4" fill="${C.red}"/>` + line(x, 210, x, 230, { w: 2 }) + block(x - 26, 230, 52, 30 + G * 4, { fill: C.metal, label: lab, size: 12 }) +
            (o > .9 ? tag(x, 320, `${G} N`) : ""); });
        return s + formula(320, 345, "G = m · g", { opacity: seg(t, .78, .88), scale: .7 });
      },
    },
    {
      cim: "Tömeg és súly – nem ugyanaz!",
      szoveg: "A tömeg a test tehetetlenségét méri, kilogrammban, és mindenhol ugyanannyi. A súly erő, newtonban mérjük, és attól függ, hol vagyunk. A Holdon a 60 kilogrammos űrhajós tömege is 60 kilogramm, de a súlya csak hatodannyi: kb. 100 newton.",
      ido: 10000,
      rajz: t => {
        const o = seg(t, .3, .45);
        const scale = (x, G, gl) => `<rect x="${x - 50}" y="270" width="100" height="18" rx="4" fill="#ddd" stroke="${C.ink}" stroke-width="2"/>` + person(x, 246, { color: C.ink, scale: 1.1 }) + `<rect x="${x - 30}" y="292" width="60" height="22" rx="3" fill="#111"/><text x="${x}" y="308" font-size="13" fill="#ffd23f" text-anchor="middle" font-family="var(--font-mono)">${Math.round(G * o)} N</text>` + text(x, 340, gl, { size: 13, fill: C.soft });
        return `<rect x="0" y="288" width="320" height="72" fill="#5aa0ff" opacity=".25"/><rect x="320" y="288" width="320" height="72" fill="#c9c6bb" opacity=".5"/>` + text(160, 40, "Föld", { size: 20 }) + text(480, 40, "Hold", { size: 20 }) +
          scale(160, 600, "g ≈ 10 N/kg") + scale(480, 96, "g ≈ 1,6 N/kg") + tag(160, 90, "m = 60 kg") + tag(480, 90, "m = 60 kg") + (t > .5 ? tag(320, 150, "a tömeg ugyanaz, a súly nem!", { bg: "var(--vector-soft)" }) : "");
      },
    },
  ],
  tudtad: [
    "A „Hány kiló vagy?” kérdésre a tömegünket mondjuk meg – a fizikus súly helyett ezt tömegnek nevezi.",
    "A Jupiteren egy 40 kg-os gyerek súlya kb. 1000 N lenne – mintha a Földön 100 kg-os volna.",
    "Az űrállomáson az űrhajósok lebegnek, de tömegük ott is van: egy lebegő társat is nehéz hirtelen meglökni.",
  ],
};
