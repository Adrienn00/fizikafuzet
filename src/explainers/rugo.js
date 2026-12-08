/** Animált magyarázat: rugalmas alakváltozás, rugalmas erő, az erőmérő (VI. o. 32., 35. óra). Tanterv: rugalmas erő, erőmérő, a megnyúlás és a tömeg kapcsolata (m/Δl állandó). */
import { C, seg, ease, easeOut, lerp, text, tag, line, arrow, block, axes, polyline, formula } from "./lib.js";

function spring(x, top, len, turns = 12) {
  let d = `M${x} ${top}`; for (let i = 1; i <= turns; i++) d += ` L${x + (i % 2 ? 16 : -16)} ${top + len * i / (turns + 1)}`;
  return `<path d="${d} L${x} ${top + len}" fill="none" stroke="${C.blue}" stroke-width="3"/>`;
}
const ceiling = (x0, x1) => `<rect x="${x0}" y="30" width="${x1 - x0}" height="12" fill="${C.soft}"/>`;

export default {
  cim: "Rugók és erőmérők – a rugalmas erő",
  jelenetek: [
    {
      cim: "Rugalmas vagy maradandó?",
      szoveg: "Ha a gumiszalagot megnyújtjuk és elengedjük, visszanyeri az alakját: ez rugalmas alakváltozás. A gyurma viszont nyomás után is lapos marad: ez maradandó, más néven képlékeny alakváltozás.",
      ido: 8000,
      rajz: t => {
        const pull = Math.sin(seg(t, .1, .7) * Math.PI), press = ease(seg(t, .1, .4));
        const band = `<path d="M90 180 Q${200} ${180 + pull * 70} 310 180" fill="none" stroke="#d9534f" stroke-width="6"/><circle cx="90" cy="180" r="6" fill="${C.ink}"/><circle cx="310" cy="180" r="6" fill="${C.ink}"/>`;
        const h = 60 - 34 * press, w = 70 + 50 * press;
        return band + (pull > .05 ? arrow(200, 180 + pull * 70, 200, 200 + pull * 100, { color: C.red, w: 3 }) : "") +
          `<rect x="${480 - w / 2}" y="${260 - h}" width="${w}" height="${h}" rx="12" fill="#e26d8f" stroke="${C.ink}" stroke-width="2"/>` + line(380, 260, 580, 260, { w: 2.5 }) +
          text(200, 80, "gumiszalag", { size: 16 }) + text(480, 80, "gyurma", { size: 16 }) +
          (t > .72 ? tag(200, 300, "visszaugrik → rugalmas", { bg: "var(--ok-soft)" }) + tag(480, 300, "lapos marad → maradandó", { bg: "var(--vector-soft)" }) : "");
      },
    },
    {
      cim: "A rugó visszahúz",
      szoveg: "A megnyújtott rugó vissza akar húzódni: rugalmas erővel hat arra, ami megnyújtotta. Ez az erő ellentétes irányítású a megnyújtó erővel – ezért érezzük, hogy a rugó húzza a kezünket.",
      ido: 8000,
      rajz: t => {
        const k = Math.sin(seg(t, .05, .9) * Math.PI), len = 120 + 90 * k;
        return ceiling(240, 400) + spring(320, 42, len) + `<rect x="300" y="${42 + len}" width="40" height="30" rx="8" fill="${C.skin}" stroke="${C.ink}" stroke-width="2"/>` +
          (k > .1 ? arrow(380, 60 + len, 380, 60 + len + 40 * k, { color: C.red, label: "húzom", lx: 40, ly: 0 }) + arrow(260, 60 + len, 260, 60 + len - 40 * k, { color: C.blue, label: "rugalmas erő", lx: -60, ly: 0 }) : "");
      },
    },
    {
      cim: "Kétszer akkora tömeg – kétszer akkora megnyúlás",
      szoveg: "Akasszunk a rugóra egyforma, 50 grammos nehezékeket! Egy nehezék egy egységnyit nyújt rajta, kettő kétszer annyit, három háromszor annyit. A megnyúlás egyenesen arányos a ráakasztott tömeggel: az m / Δl hányados minden mérésnél ugyanannyi, a grafikon egy origón átmenő egyenes.",
      ido: 10000,
      rajz: t => {
        const n = Math.min(3, Math.floor(seg(t, .05, .75) * 4)), len = 90 + n * 40, a = axes(380, 300, 200, 200, { xmax: 3, ymax: 120, xt: 3, yt: 3, xl: "m", yl: "Δl" });
        let w = ""; for (let i = 0; i < n; i++) w += block(150, 50 + len + 6 + i * 26, 40, 24, { fill: C.metal });
        const pts = []; for (let i = 0; i <= n; i++) pts.push([a.X(i), a.Y(i * 40)]);
        return ceiling(100, 240) + spring(170, 42, len) + line(170, 42 + len, 170, 48 + len, { w: 2 }) + w +
          line(220, 132, 260, 132, { color: C.hair, dash: "4 4" }) + line(220, 42 + len, 260, 42 + len, { color: C.red, dash: "4 4" }) + (n ? arrow(250, 135, 250, 40 + len, { color: C.red, w: 3, label: `${n}×`, lx: 22, ly: 0 }) : "") +
          a.svg + polyline(pts, { color: C.red }) + pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${C.red}"/>`).join("") +
          formula(480, 60, "m / Δl = állandó", { opacity: seg(t, .8, .9), scale: .75 });
      },
    },
    {
      cim: "Így működik az erőmérő",
      szoveg: "Az erőmérő – más néven dinamométer – egy rugó skálával. A rugó annyit nyúlik, amekkora erő húzza, a mutató a skálán megmutatja az erőt newtonban. Vigyázz: a méréshatárnál nagyobb erő tönkreteheti a rugót!",
      ido: 9000,
      rajz: t => {
        const F = 7 * ease(seg(t, .1, .7)), y = 70 + F * 22;
        let scale = ""; for (let v = 0; v <= 10; v++) scale += line(330, 70 + v * 22, v % 5 ? 342 : 348, 70 + v * 22, { w: 1.5 }) + (v % 2 ? "" : text(360, 74 + v * 22, v, { size: 12, anchor: "start" }));
        return `<rect x="270" y="40" width="70" height="270" rx="10" fill="var(--surface-2)" stroke="${C.ink}" stroke-width="2.5"/>` + line(305, 10, 305, 40, { w: 3 }) + scale +
          spring(300, 50, y - 50, 10) + `<rect x="280" y="${y - 2}" width="56" height="5" fill="${C.red}"/>` + line(300, y, 300, 330, { w: 2 }) + block(275, 330, 50, 26, { fill: C.metal, label: "?" }) +
          text(388, 30, "N", { size: 14 }) + tag(500, 180, `${F.toFixed(1).replace(".", ",")} N`, { size: 18 }) + (t > .75 ? tag(500, 240, "méréshatár: 10 N", { bg: "var(--vector-soft)" }) : "");
      },
    },
  ],
  tudtad: [
    "A trambulin, az íj és a rugós ágy mind a rugalmas alakváltozást használja ki.",
    "Robert Hooke angol tudós 1676-ban fedezte fel, hogy a rugó megnyúlása arányos az erővel – ezért Hooke-törvénynek is hívják.",
    "Az autók lengéscsillapítójában erős rugók nyelik el az út zökkenőit.",
  ],
};
