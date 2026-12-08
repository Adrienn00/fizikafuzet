/** Animált magyarázat: egyenletes mozgás és a távolság–idő grafikon (19–22. óra). */
import { C, seg, ease, text, tag, line, ground, car, axes, polyline, stopwatch } from "./lib.js";

export default {
  cim: "Egyenletes mozgás – és hogyan lesz belőle grafikon",
  jelenetek: [
    {
      cim: "Nyomot hagyó autók",
      szoveg: "Mindkét autó minden másodpercben festékcseppet ejt az útra. A piros autó cseppjei egyforma távolságra vannak: egyenlő idők alatt egyenlő utat tesz meg – ez az egyenletes mozgás. A kék autó gyorsul, az ő cseppjei egyre távolabb kerülnek.",
      ido: 9000,
      rajz: t => {
        const T = 8 * seg(t, .05, .9), xr = s => 40 + s * 60, xb = s => 40 + 4.6 * s * s;
        let s = ground(300) + line(0, 170, 640, 170, { color: C.hair, w: 2 }) + text(20, 110, "egyenletes", { size: 14, anchor: "start", fill: C.red }) + text(20, 240, "gyorsuló", { size: 14, anchor: "start", fill: C.blue });
        for (let i = 0; i <= Math.floor(T); i++) s += `<circle cx="${xr(i)}" cy="160" r="6" fill="${C.red}"/><circle cx="${xb(i)}" cy="290" r="6" fill="${C.blue}"/>`;
        s += car(xr(T), 150, { scale: .8 }) + car(xb(T), 280, { scale: .8, color: C.blue });
        return s + stopwatch(585, 60, T, { r: 22 });
      },
    },
    {
      cim: "Rajzoljuk le!",
      szoveg: "Most minden másodpercben feljegyezzük, hány métert tett meg az autó, és pontot teszünk a grafikonra. Egyenletes mozgásnál a pontok egy ferde egyenesre esnek.",
      ido: 9000,
      rajz: t => {
        const T = 8 * seg(t, .05, .9), a = axes(80, 320, 460, 190, { xmax: 8, ymax: 80, xt: 8, yt: 4 });
        let s = line(30, 70, 610, 70, { color: C.hair, w: 2 }) + car(40 + T * 10 * 6.6, 66, { scale: .6 }) + a.svg;
        s += polyline([[a.X(0), a.Y(0)], [a.X(T), a.Y(10 * T)]], { color: C.red, w: 3 });
        for (let i = 0; i <= Math.floor(T); i++) s += `<circle cx="${a.X(i)}" cy="${a.Y(10 * i)}" r="5" fill="${C.red}" stroke="${C.ink}"/>`;
        return s + tag(560, 30, `t = ${T.toFixed(1).replace(".", ",")} s · d = ${Math.round(T * 10)} m`, { size: 12 });
      },
    },
    {
      cim: "Melyik a gyorsabb?",
      szoveg: "Két autó egyenletesen halad: a piros 10 m/s-mal, a kék 5 m/s-mal. A gyorsabb autó grafikonja meredekebb: ugyanannyi idő alatt nagyobb utat tesz meg.",
      ido: 8000,
      rajz: t => {
        const T = 8 * seg(t, .05, .85), a = axes(80, 320, 460, 220, { xmax: 8, ymax: 80, xt: 8, yt: 4 });
        let s = a.svg + polyline([[a.X(0), a.Y(0)], [a.X(T), a.Y(10 * T)]], { color: C.red }) + polyline([[a.X(0), a.Y(0)], [a.X(T), a.Y(5 * T)]], { color: C.blue });
        if (t > .85) s += tag(a.X(6.8), a.Y(70) - 10, "10 m/s – meredekebb", { bg: "var(--vector-soft)" }) + tag(a.X(6.6), a.Y(36) + 6, "5 m/s", { bg: "var(--electric-soft)" });
        return s;
      },
    },
    {
      cim: "Ha a test áll",
      szoveg: "Az autó 3 másodpercig megy, aztán 2 másodpercig áll a stoptáblánál, majd továbbmegy. Amíg áll, nem nő a megtett távolság: a grafikon vízszintes.",
      ido: 9000,
      rajz: t => {
        const T = 8 * seg(t, .05, .9), d = T < 3 ? 10 * T : T < 5 ? 30 : 30 + 10 * (T - 5), a = axes(80, 320, 460, 190, { xmax: 8, ymax: 60, xt: 8, yt: 3 });
        const pts = []; for (let u = 0; u <= T + 1e-9; u += .1) pts.push([a.X(u), a.Y(u < 3 ? 10 * u : u < 5 ? 30 : 30 + 10 * (u - 5))]);
        let s = line(30, 70, 610, 70, { color: C.hair, w: 2 }) + `<g transform="translate(${40 + 30 * 7.5 + 40} 30)"><polygon points="0,-14 10,-10 14,0 10,10 0,14 -10,10 -14,0 -10,-10" fill="#d92d20"/><rect x="-2" y="14" width="4" height="26" fill="#555"/></g>`;
        s += car(40 + d * 7.5, 66, { scale: .6 }) + a.svg + polyline(pts, { color: C.red });
        if (T > 3.2) s += tag(a.X(4), a.Y(30) - 26, "áll → vízszintes", { size: 12 });
        return s;
      },
    },
  ],
  tudtad: [
    "A mozgólépcső és a futószalag jó példa az egyenletes mozgásra: mindig ugyanakkora sebességgel haladnak.",
    "A fény a világűrben egyenletesen terjed, másodpercenként kb. 300 000 km-t tesz meg.",
    "A grafikon „meredeksége” a sebesség: minél meredekebb a vonal, annál gyorsabb a test.",
  ],
};
