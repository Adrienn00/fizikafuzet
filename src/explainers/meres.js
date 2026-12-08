/** Animált magyarázat: Hogyan mérünk? Mértékegység, mérőeszköz, pontosság, hiba, átlag, közvetett mérés (5–13. óra). */
import { C, seg, ease, lerp, text, tag, line, block, cylinder, formula, stopwatch } from "./lib.js";

const ruler = (x, y, len, o = {}) => {
  let s = `<rect x="${x - 6}" y="${y}" width="${len + 12}" height="34" rx="3" fill="#f6e7b0" stroke="${C.ink}" stroke-width="2"/>`;
  const step = o.step || 4;
  for (let i = 0; i * step <= len; i++) { const xx = x + i * step, h = i % 10 === 0 ? 16 : i % 5 === 0 ? 11 : 6; s += line(xx, y, xx, y + h, { w: 1 }); if (i % 10 === 0) s += text(xx, y + 29, i / 10, { size: 10, weight: 400 }); }
  return s;
};

export default {
  cim: "Hogyan mérünk? – mértékegység, pontosság, hiba",
  jelenetek: [
    {
      cim: "Mérni = összehasonlítani",
      szoveg: "Mérni annyit jelent, mint összehasonlítani egy mennyiséget egy kiválasztott, ugyanolyan fajtájú mennyiséggel: a mértékegységgel. Ha egy golyóstollal mérjük az asztal hosszát, a toll lesz a mértékegység: az asztal hat és fél toll hosszú.",
      ido: 9500,
      rajz: t => {
        const n = Math.min(6.5, Math.floor(seg(t, .1, .8) * 14) / 2);
        let s = block(60, 180, 520, 26, { fill: "#c89a64" }) + text(320, 165, "az asztal hossza", { size: 15 });
        for (let i = 0; i < Math.ceil(n); i++) { const w = Math.min(1, n - i) * 80; s += `<rect x="${60 + i * 80}" y="214" width="${w}" height="12" rx="5" fill="${C.blue}" stroke="${C.ink}" stroke-width="1.5"/>`; }
        return s + text(320, 260, `${String(n).replace(".", ",")} toll`, { size: 22, mono: true }) +
          formula(320, 320, "mennyiség = számérték · mértékegység", { opacity: seg(t, .8, .9), scale: .8 });
      },
    },
    {
      cim: "Közös mértékegységek: az SI",
      szoveg: "Régen könyökkel, lábbal, araszzal mértek – és mindenkinél mást kaptak. Ma a világ legtöbb országa a Nemzetközi Mértékegységrendszert, az SI-t használja. Alapmennyiségei közül eddig négyet ismerünk: a hosszúságot, a tömeget, az időt és a hőmérsékletet.",
      ido: 10000,
      rajz: t => {
        const rows = [["hosszúság", "l", "méter", "m"], ["tömeg", "m", "kilogramm", "kg"], ["idő", "t", "másodperc", "s"], ["hőmérséklet", "T", "kelvin", "K"]];
        return text(320, 50, "SI-alapmennyiségek", { size: 20 }) + rows.map((r, i) => { const y = 100 + i * 56, o = seg(t, .15 + i * .15, .28 + i * .15);
          return `<g opacity="${o}"><rect x="80" y="${y - 24}" width="480" height="44" rx="6" fill="${C.bg}" stroke="${C.ink}" stroke-width="1.5"/>${text(180, y + 4, r[0], { size: 17 })}${text(290, y + 4, r[1], { size: 18, mono: true, fill: C.blue })}${text(400, y + 4, r[2], { size: 17 })}${text(510, y + 4, r[3], { size: 18, mono: true, fill: C.red })}</g>`; }).join("");
      },
    },
    {
      cim: "A mérőeszköz pontossága",
      szoveg: "A vonalzó legkisebb beosztása egy milliméter: ez a pontossága. A tolómérő tized millimétert is mutat, a digitális stopper század másodpercet. Leolvasáskor mindig merőlegesen nézz a skálára, különben hibásan olvasol le!",
      ido: 9500,
      rajz: t => {
        const look = seg(t, .55, .95);
        return ruler(70, 120, 500) + `<rect x="70" y="92" width="${lerp(0, 372, ease(seg(t, .05, .35)))}" height="22" rx="3" fill="${C.red}" stroke="${C.ink}" stroke-width="1.5"/>` +
          tag(320, 70, "a legkisebb beosztás: 1 mm = a pontosság", { opacity: seg(t, .3, .4) }) +
          `<g opacity="${look}"><circle cx="442" cy="250" r="12" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/><circle cx="442" cy="250" r="4" fill="${C.ink}"/>${line(442, 238, 442, 160, { dash: "5 5", color: C.green, w: 2.5 })}${text(442, 290, "jó: merőlegesen", { size: 14, fill: C.green })}
          <circle cx="560" cy="250" r="12" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/><circle cx="560" cy="250" r="4" fill="${C.ink}"/>${line(552, 240, 446, 160, { dash: "5 5", color: C.red, w: 2.5 })}${text(570, 290, "rossz: ferdén", { size: 14, fill: C.red })}</g>`;
      },
    },
    {
      cim: "Mérési hiba és átlag",
      szoveg: "Ha ugyanazt többször megmérjük, kicsit eltérő eredményeket kapunk. Ezért több mérés átlagát vesszük. Az egyes mérések eltérése az átlagtól az abszolút hiba; ezek átlaga az átlagos hiba. Az eredményt így írjuk: átlag plusz-mínusz átlagos hiba.",
      ido: 11000,
      rajz: t => {
        const m = [12.3, 12.5, 12.4, 12.2, 12.6], atl = 12.4, X = v => 120 + (v - 12) * 800;
        let s = line(100, 230, 580, 230, { w: 2 }) + [12, 12.2, 12.4, 12.6, 12.8].map(v => line(X(v), 224, X(v), 236) + text(X(v), 256, String(v).replace(".", ","), { size: 13, weight: 400 })).join("") + text(600, 256, "cm", { size: 13 });
        m.forEach((v, i) => { const o = seg(t, .05 + i * .08, .12 + i * .08); s += `<circle cx="${X(v)}" cy="${200 - i * 22}" r="8" fill="${C.blue}" opacity="${o}"/>` + text(X(v) + 34, 205 - i * 22, String(v).replace(".", ","), { size: 13, opacity: o, mono: true }); });
        const a = seg(t, .5, .6);
        s += `<g opacity="${a}">${line(X(atl), 70, X(atl), 236, { color: C.red, w: 3 })}${tag(X(atl), 55, "átlag: 12,4 cm", { bg: C.yellow })}</g>`;
        const e = seg(t, .7, .8);
        s += `<rect x="${X(12.28)}" y="80" width="${X(12.52) - X(12.28)}" height="140" fill="${C.red}" opacity="${e * .15}"/>` + formula(320, 320, "l = 12,4 cm ± 0,12 cm", { opacity: e, scale: .85 });
        return s;
      },
    },
    {
      cim: "Közvetlen és közvetett mérés",
      szoveg: "A hosszúságot vonalzóval közvetlenül mérjük. A téglalap területét viszont közvetetten határozzuk meg: megmérjük a két oldalát, és összeszorozzuk őket. A szabálytalan test térfogatát mérőhengerrel mérjük: a vízszint emelkedése adja meg.",
      ido: 10500,
      rajz: t => {
        const k = ease(seg(t, .45, .8)), lv = 40 + 18 * k;
        return `<rect x="60" y="90" width="200" height="120" fill="var(--electric-soft)" stroke="${C.ink}" stroke-width="2.5"/>` + text(160, 232, "a = 5 cm", { size: 15 }) + text(282, 155, "b = 3 cm", { size: 15, anchor: "start" }) +
          formula(170, 300, "S = a · b = 15 cm²", { opacity: seg(t, .15, .3), scale: .8 }) +
          cylinder(500, 320, lv, { max: 100, h: 230, inside: `<circle cx="500" cy="${lerp(60, 300, k)}" r="13" fill="#8a7f70" stroke="${C.ink}" stroke-width="2"/>` }) +
          (t > .82 ? tag(500, 70, "V = 58 − 40 = 18 cm³") : tag(500, 70, "V₁ = 40 cm³"));
      },
    },
  ],
  tudtad: [
    "A métert eredetileg úgy határozták meg, hogy az Északi-sarktól az Egyenlítőig tartó távolság tízmilliomod része legyen.",
    "A „láb” mint hosszegység ma is él: a repülők magasságát lábban (kb. 30,5 cm) adják meg.",
    "A legpontosabb órák, az atomórák több tízmillió év alatt tévednek egyetlen másodpercet.",
  ],
};
