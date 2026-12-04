/** Animált magyarázat: halmazállapot-változások, a víz rendellenes viselkedése, a víz körforgása (VI. o. 43–44. óra). Tanterv: halmazállapot-változások; alkalmazások: a víz rendellenes viselkedése, a víz körforgása. */
import { C, seg, ease, lerp, text, tag, line, arrow } from "./lib.js";

const box = (x, y, label, col) => `<rect x="${x - 70}" y="${y - 28}" width="140" height="56" rx="10" fill="${col}" stroke="${C.ink}" stroke-width="2.5"/>` + text(x, y + 6, label, { size: 17 });

export default {
  cim: "Jég, víz, gőz – a halmazállapot-változások",
  jelenetek: [
    {
      cim: "Hat átalakulás",
      szoveg: "Ugyanaz az anyag lehet szilárd, folyékony vagy légnemű. Melegítéskor a jég megolvad, a víz elpárolog vagy felforr. Hűléskor a gőz lecsapódik, a víz megfagy. A szilárd anyag olvadás nélkül is légneművé válhat: ez a szublimáció, a fordítottja a kicsapódás.",
      ido: 12000,
      rajz: t => {
        const S = [140, 250], F = [320, 90], L = [500, 250];
        const ar = (a, b, lab, o, dx = 0, dy = 0) => `<g opacity="${o}">${arrow(a[0] + dx, a[1] + dy, b[0] + dx, b[1] + dy, { color: C.red, w: 3 })}${text((a[0] + b[0]) / 2 + dx * 3, (a[1] + b[1]) / 2 + dy * 3, lab, { size: 13, fill: C.red })}</g>`;
        return box(...S, "szilárd", "#e3f3ff") + box(...F, "folyékony", "#bcd9ff") + box(...L, "légnemű", "#f2f2f2") +
          ar([200, 225], [270, 120], "olvadás", seg(t, .05, .15), -12, 0) + ar([270, 120], [200, 225], "fagyás", seg(t, .2, .3), 14, 8) +
          ar([370, 120], [440, 225], "párolgás, forrás", seg(t, .35, .45), 14, -6) + ar([440, 225], [370, 120], "lecsapódás", seg(t, .5, .6), -14, 8) +
          ar([215, 260], [425, 260], "szublimáció", seg(t, .65, .75), 0, -8) + ar([425, 280], [215, 280], "kicsapódás", seg(t, .8, .9), 0, 10) +
          text(320, 340, "melegítés: hőt vesz fel · hűlés: hőt ad le", { size: 13, fill: C.soft });
      },
    },
    {
      cim: "A víz különc – rendellenes viselkedés",
      szoveg: "A legtöbb anyag hűléskor összehúzódik. A víz viszont fagyáskor kitágul, ezért a jég könnyebb a víznél, és úszik rajta. A tavak felülről fagynak be, alul a víz 4 fokos marad – így élik túl a halak a telet.",
      ido: 10000,
      rajz: t => {
        const ice = ease(seg(t, .1, .6)) * 40;
        let fish = ""; for (let i = 0; i < 3; i++) { const x = 180 + ((t * 120 + i * 140) % 300); fish += `<path d="M${x} ${270 + i * 14} q15 -10 30 0 q-15 10 -30 0 z m30 0 l10 -7 v14 z" fill="#ff9a3f"/>`; }
        return `<path d="M100 120 h440 v200 q0 20 -20 20 h-400 q-20 0 -20 -20 z" fill="#5aa0ff" opacity=".5" stroke="${C.ink}" stroke-width="2.5"/>` +
          `<rect x="102" y="120" width="436" height="${ice}" fill="#e3f3ff" stroke="#7fb2ff" stroke-width="2"/>` + fish +
          text(320, 100, "−10 °C a levegőben", { size: 14, fill: C.blue }) + (t > .5 ? tag(320, 150, "jég: 0 °C (felül)") : "") + tag(320, 315, "4 °C a tó alján", { bg: "var(--ok-soft)" });
      },
    },
    {
      cim: "A víz körforgása",
      szoveg: "A Nap melegétől a tengerek, tavak vize párolog. A pára felszáll, a hideg magasban lecsapódik apró cseppekké: felhő lesz belőle. A cseppekből eső vagy hó lesz, a víz a folyókon visszajut a tengerbe – és kezdődik elölről.",
      ido: 11000,
      rajz: t => {
        const u = t * 2 % 1;
        let s = `<rect x="0" y="260" width="640" height="100" fill="#5aa0ff" opacity=".45"/><path d="M380 260 L480 120 L580 260 z" fill="#8a7f70"/><path d="M450 160 L480 120 L510 160 z" fill="#fff"/>` +
          `<circle cx="70" cy="60" r="34" fill="#ffd23f"/><ellipse cx="300" cy="80" rx="80" ry="30" fill="#e8e8e8" stroke="${C.soft}" stroke-width="2"/><ellipse cx="370" cy="70" rx="50" ry="24" fill="#e8e8e8" stroke="${C.soft}" stroke-width="2"/>`;
        for (let i = 0; i < 4; i++) s += `<path d="M${150 + i * 30} ${250 - ((u + i * .25) % 1) * 140} q6 -8 0 -16" stroke="${C.soft}" stroke-width="3" fill="none"/>`;
        for (let i = 0; i < 6; i++) s += line(330 + i * 18, 110 + ((u + i * .17) % 1) * 120, 326 + i * 18, 122 + ((u + i * .17) % 1) * 120, { color: C.blue, w: 2 });
        s += `<path d="M560 260 q-60 -20 -120 0" stroke="${C.blue}" stroke-width="5" fill="none"/>`;
        return s + tag(170, 120, "1. párolgás", { size: 12 }) + tag(300, 30, "2. lecsapódás: felhő", { size: 12 }) + tag(420, 210, "3. eső, hó", { size: 12 }) + tag(520, 300, "4. folyó → tenger", { size: 12 });
      },
    },
  ],
  tudtad: [
    "A víz az egyetlen anyag, amely a Földön természetes módon mindhárom halmazállapotban előfordul.",
    "A harmat és a dér a levegő párájából keletkezik: a harmat lecsapódással, a dér kicsapódással.",
    "A Föld vizének kb. 97%-a sós tengervíz – az édesvíz nagy része jégként van a sarkokon.",
  ],
};
