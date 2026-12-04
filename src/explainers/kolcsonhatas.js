/** Animált magyarázat: a kölcsönhatás és hatásai (30. óra). */
import { C, seg, ease, easeOut, lerp, text, tag, line, ground, arrow, person, ball } from "./lib.js";

export default {
  cim: "Mindig ketten vannak – a kölcsönhatás",
  jelenetek: [
    {
      cim: "Két korcsolyázó",
      szoveg: "Két korcsolyázó áll egymással szemben a jégen. Anna meglöki Bencét. Mi történik? Nemcsak Bence indul el – Anna is hátracsúszik! Ha egy test hat egy másikra, az is hat rá vissza: ez a kölcsönhatás.",
      ido: 8000,
      rajz: t => {
        const go = easeOut(seg(t, .3, 1)), xa = lerp(290, 120, go), xb = lerp(350, 560, go * 1.1);
        return ground(290, { fill: "#e3f3ff" }) + person(xa, 266, { color: C.red, name: "Anna", armX: t < .35 ? 22 : 12, armY: -24 }) + person(xb, 266, { color: C.blue, name: "Bence", armX: -12 }) +
          (t > .3 && t < .7 ? arrow(330, 200, 400, 200, { color: C.blue, label: "Anna hat Bencére" }) + arrow(310, 240, 240, 240, { color: C.red, label: "Bence hat Annára", ly: 22 }) : "") +
          (t > .7 ? tag(320, 60, "Mindketten elmozdulnak!") : "");
      },
    },
    {
      cim: "Mit okozhat egy hatás?",
      szoveg: "A hatásnak kétféle eredménye lehet. Megváltozhat a test mozgásállapota – a megrúgott labda elrepül. Vagy megváltozhat az alakja – a gyurma belapul.",
      ido: 8000,
      rajz: t => {
        const kick = easeOut(seg(t, .15, .7)), bx = lerp(130, 290, kick), by = 250 - Math.sin(kick * Math.PI) * 90;
        const sq = ease(seg(t, .2, .5)), h = 50 - 26 * sq, w = 70 + 40 * sq;
        return ground(280) + line(320, 30, 320, 330, { color: C.hair, w: 2, dash: "6 6" }) +
          `<g transform="translate(${t < .2 ? 70 + t * 160 : 102} 0)"><rect x="-12" y="242" width="30" height="20" rx="8" fill="#5a6b8c"/><rect x="-6" y="190" width="14" height="56" fill="#7b8db0"/></g>` + ball(bx, by, 16, "#f2f2f2") +
          `<ellipse cx="480" cy="${280 - h / 2}" rx="${w / 2}" ry="${h / 2}" fill="#e26d8f" stroke="${C.ink}" stroke-width="1.5"/><rect x="445" y="${200 + 46 - h + 4}" width="70" height="30" rx="10" fill="${C.skin}" stroke="${C.ink}" stroke-width="1.5"/>` +
          text(160, 60, "mozgásállapot-változás", { size: 15, fill: C.blue }) + text(480, 60, "alakváltozás", { size: 15, fill: C.red }) +
          (t > .7 ? tag(160, 100, "dinamikus hatás", { bg: "var(--electric-soft)" }) + tag(480, 100, "sztatikus hatás", { bg: "var(--vector-soft)" }) : "");
      },
    },
    {
      cim: "Érintkezés nélkül is",
      szoveg: "Vannak kölcsönhatások, amelyekhez nem kell érintkezni. A mágnes távolról is magához húzza a vasszöget. A Föld is távolról vonzza a leeső almát.",
      ido: 8000,
      rajz: t => {
        const k = seg(t, .1, .7), nx = lerp(80, 216, k * k), ay = lerp(80, 260, Math.pow(seg(t, .2, .75), 2));
        return ground(290) + `<g transform="translate(232 230)"><path d="M0 0 h50 v-60 h-50 v18 h30 v24 h-30z" fill="#d92d20" stroke="${C.ink}" stroke-width="2"/></g>` +
          `<rect x="${nx}" y="208" width="40" height="5" fill="${C.metal}" stroke="${C.ink}"/>` + (k > .05 && k < .95 ? arrow(nx + 46, 200, nx + 90, 200, { color: C.blue, w: 3 }) : "") +
          `<g transform="translate(480 0)"><rect x="-6" y="70" width="12" height="40" fill="#7a5530"/><circle cx="0" cy="56" r="44" fill="#3f9a5a" stroke="${C.ink}" stroke-width="2"/></g>` + ball(520, ay, 12, "#d9534f") +
          (t > .7 ? tag(200, 80, "mágneses vonzás") + tag(520, 330 - 10, "a Föld vonzása (gravitáció)") : "");
      },
    },
  ],
  tudtad: [
    "Amikor lépsz, a lábaddal hátrafelé nyomod a földet – és a föld előre nyom téged. Jégen ezért nehéz járni: ott ez a kölcsönhatás gyenge.",
    "A rakéta úgy repül, hogy nagy sebességgel kilöki a gázt hátrafelé – a gáz pedig előre löki a rakétát.",
    "A Hold vonzása okozza a tengerek apályát és dagályát.",
  ],
};
