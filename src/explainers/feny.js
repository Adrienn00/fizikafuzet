/** Animált magyarázat: fényforrások, átlátszó/áttetsző/átlátszatlan testek, a fény egyenes vonalú terjedése és sebessége (VI. o. 57–58. óra). Tanterv: a fény, fényforrások, átlátszó/áttetsző/átlátszatlan testek; egyenes vonalú terjedés, a fény sebessége. */
import { C, seg, ease, lerp, text, tag, line } from "./lib.js";

export default {
  cim: "Honnan jön és merre megy a fény?",
  jelenetek: [
    {
      cim: "Fényforrás vagy megvilágított test?",
      szoveg: "Vannak testek, amelyek maguk bocsátanak ki fényt: ezek a fényforrások – a Nap, a csillagok, a tűz, a gyertya, az izzó, a villám, a szentjánosbogár. A Hold, a könyv, a fal nem világít magától: csak visszaverik a rájuk eső fényt. Ezek megvilágított testek.",
      ido: 10000,
      rajz: t => {
        const glow = .5 + .5 * Math.sin(t * 20);
        return `<circle cx="120" cy="140" r="${55 + glow * 6}" fill="#ffd23f" opacity=".35"/><circle cx="120" cy="140" r="50" fill="#ffd23f"/>` + text(120, 230, "Nap: fényforrás", { size: 14 }) +
          `<path d="M300 200 q-10 -30 0 -50 q10 20 0 50" fill="#ff7a1f" opacity="${.7 + .3 * glow}"/><rect x="292" y="200" width="16" height="50" fill="#f2f2f2" stroke="#111"/>` + text(300, 280, "gyertya: fényforrás", { size: 14 }) +
          `<g opacity="${seg(t, .45, .6)}"><circle cx="490" cy="130" r="40" fill="#d9d6cc"/><circle cx="478" cy="120" r="7" fill="#bcb8ac"/><circle cx="500" cy="145" r="5" fill="#bcb8ac"/>${text(490, 205, "Hold: megvilágított test", { size: 14 })}${text(490, 225, "(a Nap fényét veri vissza)", { size: 12, fill: C.soft, weight: 400 })}</g>`;
      },
    },
    {
      cim: "Átengedi vagy nem?",
      szoveg: "Az átlátszó testeken – üveg, tiszta víz, levegő – a fény akadálytalanul átjut, és élesen látunk rajtuk át. Az áttetsző testek – tejüveg, sütőpapír, függöny – átengedik a fény egy részét, de homályosan látunk át rajtuk. Az átlátszatlan testek – fa, fém, tégla – egyáltalán nem engedik át a fényt.",
      ido: 10000,
      rajz: t => {
        const pane = (x, col, lab, at, blur) => `<rect x="${x - 10}" y="90" width="20" height="120" fill="${col}" stroke="#111" stroke-width="2"/><polygon points="${x + 10},110 ${x + 90},100 ${x + 90},200 ${x + 10},190" fill="#ffe680" opacity="${.8 * at}"/>
          <g transform="translate(${x + 70} 150)" opacity="${at}" ${blur ? 'filter="url(#bl)"' : ""}><circle r="14" fill="#d92d20"/></g>${text(x + 20, 240, lab, { size: 14 })}`;
        return `<defs><filter id="bl"><feGaussianBlur stdDeviation="4"/></filter></defs><polygon points="20,140 60,110 60,190 20,160" fill="#444"/>` +
          `<polygon points="60,110 600,60 600,240 60,190" fill="#ffe680" opacity=".25"/>` +
          pane(110, "#cfe8f7", "átlátszó", 1, false) + `<g opacity="${seg(t, .3, .4)}">${pane(300, "#eef3f7", "áttetsző", .45, true)}</g><g opacity="${seg(t, .6, .7)}">${pane(490, "#b98a52", "átlátszatlan", 0, false)}</g>`;
      },
    },
    {
      cim: "A fény egyenesen halad",
      szoveg: "A fény egyenes vonalban terjed. Ezt jól látjuk, amikor a napfény a felhők résein vagy egy poros szoba ablakán át egyenes sugarakban tűz be. A fény útját ezért egyenes vonallal, fénysugárral rajzoljuk; a sok fénysugár együtt a fénynyaláb.",
      ido: 8000,
      rajz: t => {
        let s = `<ellipse cx="200" cy="60" rx="180" ry="40" fill="#c9ced6"/><ellipse cx="460" cy="70" rx="170" ry="36" fill="#c9ced6"/>`;
        for (let i = 0; i < 4; i++) { const x0 = 350 + i * 12, o = seg(t, .1 + i * .1, .3 + i * .1); s += `<polygon points="${x0},90 ${x0 + 10},90 ${x0 + 90 + i * 40},330 ${x0 + 40 + i * 40},330" fill="#ffe680" opacity="${.55 * o}"/>`; }
        return s + `<rect x="0" y="330" width="640" height="30" fill="#6b8f4a"/>` + (t > .7 ? tag(160, 200, "egyenes fénysugarak") : "");
      },
    },
    {
      cim: "A leggyorsabb a világon",
      szoveg: "A fény hihetetlenül gyorsan terjed: légüres térben kb. 300 000 kilométert tesz meg másodpercenként. Egy másodperc alatt hétszer és félszer kerülné meg a Földet! A Nap fénye így is kb. 8 és fél perc alatt ér el hozzánk.",
      ido: 10000,
      rajz: t => {
        const k = seg(t, .1, .9), x = lerp(110, 540, k);
        return `<rect width="640" height="360" fill="#0d1530"/><circle cx="60" cy="180" r="55" fill="#ffd23f"/><circle cx="560" cy="180" r="18" fill="#5aa0ff"/>` +
          line(110, 180, x, 180, { color: "#ffe680", w: 3 }) + `<circle cx="${x}" cy="180" r="6" fill="#fff6a0"/>` +
          text(320, 120, `${(k * 8.3).toFixed(1).replace(".", ",")} perc`, { size: 22, fill: "#fff", mono: true }) + text(320, 260, "Nap → Föld: 150 millió km, kb. 8 és fél perc", { size: 15, fill: "#fff" }) +
          text(320, 300, "v ≈ 300 000 km/s", { size: 18, fill: "#ffd23f", mono: true });
      },
    },
  ],
  tudtad: [
    "Amikor egy távoli csillagot nézel, a régmúltat látod: a fénye évek, sőt évezredek óta úton van felénk.",
    "A szentjánosbogár „hideg fénnyel” világít: a testében zajló kémiai folyamat termeli a fényt, szinte hő nélkül.",
    "A Holdról visszavert napfény kb. 1,3 másodperc alatt ér a Földre.",
  ],
};
