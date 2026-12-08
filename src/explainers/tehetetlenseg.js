/** Animált magyarázat: a tehetetlenség (23–24. óra). */
import { C, seg, ease, easeOut, lerp, text, tag, line, ground, arrow, person, bus, block, car } from "./lib.js";

export default {
  cim: "A testek „lusták” – a tehetetlenség",
  jelenetek: [
    {
      cim: "A busz hirtelen fékez",
      szoveg: "A busz halad, az utas vele együtt mozog. Amikor a busz hirtelen fékez, az utas teste tovább akar mozogni – ezért előredől.",
      ido: 7000,
      rajz: t => {
        const k = seg(t, 0, .45), x = lerp(120, 330, easeOut(k)), brake = seg(t, .42, .6), lean = 22 * Math.sin(Math.min(1, brake) * Math.PI / 1.2);
        return ground(300) + bus(x, 300, { inside: person(-20, -50, { color: C.ink, scale: .9, lean }) }) +
          (t > .45 ? tag(x, 110, "FÉKEZ!", { bg: "var(--vector-soft)" }) + arrow(x + 10, 150, x + 70, 150, { color: C.red, label: "az utas előrelendül" }) : arrow(x + 130, 250, x + 190, 250, { color: C.green, label: "halad" }));
      },
    },
    {
      cim: "A busz hirtelen elindul",
      szoveg: "Most fordítva: a busz áll, aztán hirtelen elindul. Az utas teste nyugalomban akar maradni, ezért hátradől.",
      ido: 7000,
      rajz: t => {
        const k = seg(t, .25, 1), x = lerp(200, 420, k * k), lean = -20 * Math.sin(Math.min(1, seg(t, .25, .55)) * Math.PI / 1.2);
        return ground(300) + bus(x, 300, { inside: person(-20, -50, { color: C.ink, scale: .9, lean }) }) +
          (t > .25 ? tag(x, 110, "INDUL!", { bg: "var(--ok-soft)" }) + arrow(x - 30, 150, x - 90, 150, { color: C.red, label: "az utas hátradől" }) : "");
      },
    },
    {
      cim: "A trükk az érmével",
      szoveg: "A pohárra kartonlapot teszünk, rá egy érmét. Ha a lapot hirtelen kipöccintjük, az érme nem megy vele, hanem a pohárba esik. Tehetetlensége miatt megtartja a nyugalmi állapotát.",
      ido: 7500,
      rajz: t => {
        const flick = easeOut(seg(t, .3, .42)), drop = seg(t, .45, .7);
        return ground(320) + `<path d="M260 180 L276 318 L364 318 L380 180" fill="var(--electric-soft)" stroke="${C.ink}" stroke-width="3"/>` +
          block(240 + flick * 380, 170, 160, 9, { fill: C.wood }) + `<ellipse cx="320" cy="${162 + drop * drop * 146}" rx="14" ry="${drop > .98 ? 5 : 8}" fill="#e0b84a" stroke="#8a6a14" stroke-width="2"/>` +
          (t < .3 ? `<g transform="translate(${200 + Math.sin(t * 40) * 3} 174)">${line(0, 0, 30, 0, { w: 6, color: C.skin })}</g>` + text(320, 100, "Mi lesz az érmével?", { size: 18 }) : "") +
          (t > .72 ? tag(320, 90, "Plopp! A pohárba esett.", { bg: "var(--ok-soft)" }) : "");
      },
    },
    {
      cim: "Ezért kell a biztonsági öv",
      szoveg: "Ha az autó hirtelen megáll, a benne ülők teste a tehetetlenség miatt tovább mozogna előre. A biztonsági öv visszatart – ezért kell mindig bekötni.",
      ido: 8000,
      rajz: t => {
        const k = easeOut(seg(t, 0, .4)), x = lerp(60, 330, k), stop = seg(t, .4, .6), lunge = Math.sin(Math.min(1, stop) * Math.PI) * 26;
        const cabin = (cx, belt, label, y) => `<g transform="translate(${cx} ${y})"><rect x="-90" y="-60" width="180" height="62" rx="12" fill="var(--surface)" stroke="${C.ink}" stroke-width="2.5"/>
          ${person(-10 + (belt ? lunge * .25 : lunge), -8, { color: belt ? C.green : C.red, sit: true, scale: .75, lean: belt ? lunge * .3 : lunge * 1.2 })}
          ${belt ? line(-24, -40, 0, -6, { color: C.ink, w: 4 }) : ""}${text(0, 26, label, { size: 13, fill: belt ? C.green : C.red })}</g>`;
        return ground(300) + `<rect x="520" y="200" width="40" height="100" fill="${C.soft}"/>` + cabin(x, true, "övvel", 170) + cabin(x, false, "öv nélkül", 290) +
          (t > .45 ? tag(320, 50, "Hirtelen megáll!", { bg: "var(--vector-soft)" }) : "");
      },
    },
  ],
  tudtad: [
    "Az asztalterítős trükk is a tehetetlenségen múlik: ha elég gyorsan rántják ki a terítőt, a tányérok a helyükön maradnak.",
    "A kalapács fejét úgy erősítjük rá a nyélre, hogy a nyél végét a földhöz ütjük: a nyél megáll, a fej tehetetlensége miatt tovább csúszik rá.",
    "A világűrben egy elgurított golyó soha nem állna meg magától – nincs, ami lefékezze.",
  ],
};
