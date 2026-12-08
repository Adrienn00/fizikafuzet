/** Animált magyarázat: Mi a fizika? Test, anyag, tulajdonság, jelenség – a jelenségek négy csoportja (1–4. óra). */
import { C, seg, ease, easeOut, lerp, text, tag, line, ground, arrow, ball, block, formula } from "./lib.js";

export default {
  cim: "Mi a fizika? – testek, tulajdonságok, jelenségek",
  jelenetek: [
    {
      cim: "Testek és anyagok",
      szoveg: "A természetet testek alkotják: a bögre, a ceruza, a fa, a Hold. Minden test valamilyen anyagból van: üvegből, fából, fémből, vízből. Ugyanabból az anyagból sokféle test készülhet, és egy testben többféle anyag is lehet.",
      ido: 9000,
      rajz: t => {
        const items = [
          [110, "bögre", "porcelán", `<path d="M-30 -40 h60 v70 q0 10 -10 10 h-40 q-10 0 -10 -10z" fill="#e85d4a" stroke="${C.ink}" stroke-width="2"/><path d="M30 -25 q24 0 24 20 q0 20 -24 20" fill="none" stroke="${C.ink}" stroke-width="5"/>`],
          [250, "ceruza", "fa + grafit", `<rect x="-60" y="-8" width="110" height="16" fill="#f2c14e" stroke="${C.ink}" stroke-width="2"/><path d="M50 -8 l24 8 l-24 8z" fill="#e8c9a0" stroke="${C.ink}" stroke-width="2"/>`],
          [390, "csavar", "vas", `<rect x="-8" y="-40" width="16" height="70" fill="${C.metal}" stroke="${C.ink}" stroke-width="2"/><rect x="-22" y="-52" width="44" height="14" rx="3" fill="${C.metal}" stroke="${C.ink}" stroke-width="2"/>`],
          [530, "pohár víz", "üveg + víz", `<path d="M-28 -45 l6 80 h44 l6 -80z" fill="#d8ecff" stroke="${C.ink}" stroke-width="2"/><path d="M-25 -15 l3 50 h44 l3 -50z" fill="${C.water}" opacity=".5"/>`],
        ];
        return items.map(([x, nev, anyag, rajz], i) => {
          const o = ease(seg(t, .05 + i * .14, .2 + i * .14));
          return `<g opacity="${o}" transform="translate(${x} 160)">${rajz}</g>${text(x, 245, nev, { size: 17, opacity: o })}${tag(x, 280, anyag, { opacity: seg(t, .65, .75) })}`;
        }).join("") + text(320, 60, "TEST → miből van? → ANYAG", { size: 20, opacity: seg(t, .6, .7) });
      },
    },
    {
      cim: "Mérhető és nem mérhető tulajdonságok",
      szoveg: "Minden testnek vannak tulajdonságai. Egyeseket nem tudunk mérni: a színt, az ízt, a szagot. Másokat mérni lehet: a hosszúságot, a tömeget, a hőmérsékletet. A mérhető tulajdonságok mértékét fizikai mennyiségeknek nevezzük.",
      ido: 9500,
      rajz: t => {
        const a = ["szín", "íz", "szag", "alak"], b = ["hosszúság", "tömeg", "térfogat", "hőmérséklet"];
        return `<rect x="40" y="70" width="260" height="250" rx="10" fill="var(--bad-soft)" stroke="${C.ink}" stroke-width="2"/><rect x="340" y="70" width="260" height="250" rx="10" fill="var(--ok-soft)" stroke="${C.ink}" stroke-width="2"/>` +
          text(170, 105, "nem mérhető", { size: 19 }) + text(470, 105, "mérhető → fizikai mennyiség", { size: 17 }) +
          a.map((s, i) => text(170, 155 + i * 42, s, { size: 18, weight: 400, opacity: seg(t, .1 + i * .08, .2 + i * .08) })).join("") +
          b.map((s, i) => tag(470, 150 + i * 42, s, { size: 15, opacity: seg(t, .45 + i * .08, .55 + i * .08) })).join("");
      },
    },
    {
      cim: "A jelenség",
      szoveg: "Egy fénykép egyetlen pillanatot, a test állapotát mutatja. Egy film viszont változást mutat: a jég megolvad, a labda elgurul. Ezt a változást jelenségnek nevezzük. Ha egy jelenséget szándékosan, tanulmányozás céljából idézünk elő, az a kísérlet.",
      ido: 9500,
      rajz: t => {
        const k = seg(t, .3, .85), melt = ease(k);
        const frame = (x, lab) => `<rect x="${x}" y="70" width="230" height="190" rx="8" fill="${C.bg}" stroke="${C.ink}" stroke-width="2.5"/>${text(x + 115, 290, lab, { size: 16 })}`;
        const ice = (x, y, s) => `<rect x="${x - 30 * s}" y="${y - 60 * s}" width="${60 * s}" height="${60 * s}" rx="${6 * s}" fill="#e3f3ff" stroke="${C.ink}" stroke-width="2"/>`;
        return frame(50, "fénykép: ÁLLAPOT") + frame(360, "film: JELENSÉG") + ice(165, 220, 1) + `<rect x="80" y="225" width="170" height="8" fill="${C.soft}"/>` +
          ice(475, 220, 1 - .75 * melt) + `<ellipse cx="475" cy="226" rx="${10 + 70 * melt}" ry="${3 + 4 * melt}" fill="${C.water}" opacity=".55"/><rect x="390" y="228" width="170" height="8" fill="${C.soft}"/>` +
          `<circle cx="378" cy="88" r="7" fill="${C.red}" opacity="${Math.round(t * 6) % 2}"/>` + tag(320, 335, "szándékosan előidézett jelenség = KÍSÉRLET", { opacity: seg(t, .8, .9) });
      },
    },
    {
      cim: "A jelenségek négy csoportja",
      szoveg: "A hasonló jelenségeket csoportokba soroljuk. Mechanikai jelenség a mozgás. Hőjelenség, amikor egy test melegszik, hűl, olvad. Elektromágneses a mágnes vonzása vagy a villám. Optikai, vagyis fényjelenség a szivárvány.",
      ido: 11000,
      rajz: t => {
        const cell = (i, cim, rajz) => { const x = 20 + (i % 2) * 310, y = 20 + Math.floor(i / 2) * 170, o = ease(seg(t, .05 + i * .2, .18 + i * .2));
          return `<g opacity="${o}"><rect x="${x}" y="${y}" width="290" height="155" rx="10" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/>${text(x + 145, y + 28, cim, { size: 17 })}<g transform="translate(${x} ${y})">${rajz}</g></g>`; };
        const bx = lerp(60, 230, seg(t, .05, .25));
        return cell(0, "mechanikai – mozgás", ball(bx, 110, 18) + line(30, 130, 270, 130)) +
          cell(1, "hőjelenség – melegítés", `<path d="M120 120 q30 -40 60 0 z" fill="${C.red}" opacity=".85"/><rect x="100" y="70" width="100" height="40" rx="4" fill="${C.metal}" stroke="${C.ink}" stroke-width="2"/>${text(150, 145, "olvad, forr, tágul", { size: 13, weight: 400 })}`) +
          cell(2, "elektromágneses – mágnes, villám", `<path d="M70 55 v60 a30 30 0 0 0 60 0 v-60 h-18 v60 a12 12 0 0 1 -24 0 v-60z" fill="${C.red}" stroke="${C.ink}" stroke-width="2"/><path d="M200 50 l-22 45 h20 l-14 45 l38 -58 h-20 l14 -32z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2"/>`) +
          cell(3, "optikai – fény, szivárvány", ["#e63946", "#f4a261", "#e9c46a", "#2a9d8f", "#457b9d", "#6a4c93"].map((c, i) => `<path d="M${60 + i * 8} 140 a${90 - i * 8} ${90 - i * 8} 0 0 1 ${180 - i * 16} 0" fill="none" stroke="${c}" stroke-width="7"/>`).join(""));
      },
    },
  ],
  tudtad: [
    "A „fizika” szó a görög physis szóból ered, jelentése: természet.",
    "Egy fizikai elméletet csak akkor fogadnak el, ha kísérletekkel igazolták – a fizika kísérleti tudomány.",
    "A bűvésztrükkök többsége mögött fizika rejlik: tehetetlenség, fénytörés, mágnesség.",
  ],
};
