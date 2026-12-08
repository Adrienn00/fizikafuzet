/** Animált magyarázat: megtett távolság, időtartam, sebesség, átlagsebesség (17–18. óra). */
import { C, seg, ease, lerp, clamp, text, tag, line, ground, arrow, person, car, stopwatch, formula, block } from "./lib.js";

const lanes = [["csiga", 0.01, "#8e6b3a"], ["futó", 5, "var(--electric)"], ["kerékpáros", 8, "var(--ok)"], ["autó", 20, "var(--vector)"]];
const X0 = 110, SCALE = 2.3; // 1 m = 2,3 px, 0..200 m

export default {
  cim: "Ki a gyorsabb? – a sebesség",
  jelenetek: [
    {
      cim: "Verseny 10 másodpercig",
      szoveg: "Négy versenyző indul egyszerre: egy csiga, egy futó, egy kerékpáros és egy autó. Mindegyik pontosan 10 másodpercig halad. Ki jut a legmesszebbre?",
      ido: 8000,
      rajz: t => {
        const sec = 10 * seg(t, .1, .9);
        let s = "";
        for (let m = 0; m <= 200; m += 50) s += line(X0 + m * SCALE, 40, X0 + m * SCALE, 300, { color: C.hair, w: 1 }) + text(X0 + m * SCALE, 320, m + " m", { size: 12, weight: 400, fill: C.soft });
        lanes.forEach(([nm, v], i) => {
          const y = 80 + i * 60, d = v * sec, x = X0 + d * SCALE;
          s += line(X0, y + 14, 600, y + 14, { color: C.hair, w: 1, dash: "4 4" }) + text(X0 - 12, y + 6, nm, { size: 13, anchor: "end" });
          s += nm === "autó" ? car(x, y + 14, { scale: .7 }) : nm === "csiga" ? `<g transform="translate(${x} ${y + 8})"><circle r="9" fill="#c9a46a" stroke="${C.ink}" stroke-width="1.5"/><path d="M-12 6 h22" stroke="${C.ink}" stroke-width="3"/></g>` : `<circle cx="${x}" cy="${y + 4}" r="9" fill="${lanes[i][2]}" stroke="${C.ink}" stroke-width="2"/>`;
          if (t > .9) s += tag(Math.min(560, x + 40), y - 8, (Math.round(d * 10) / 10).toString().replace(".", ",") + " m", { size: 12 });
        });
        return s + stopwatch(585, 60, sec, { r: 22, dec: 1 });
      },
    },
    {
      cim: "Mit mutat a sebesség?",
      szoveg: "A sebesség megmutatja, mekkora utat tesz meg a test egy másodperc alatt. A kerékpáros 10 másodperc alatt 80 métert tett meg, tehát másodpercenként 8 métert: a sebessége 8 méter per szekundum.",
      ido: 9000,
      rajz: t => {
        const k = seg(t, .05, .6), steps = Math.floor(k * 10);
        let s = ground(220);
        for (let i = 0; i <= 10; i++) s += line(60 + i * 52, 214, 60 + i * 52, 226, { w: 2 }) + (i % 2 === 0 ? text(60 + i * 52, 246, i * 8 + " m", { size: 11, weight: 400, fill: C.soft }) : "");
        for (let i = 0; i < steps; i++) s += arrow(62 + i * 52, 196, 110 + i * 52, 196, { color: C.green, w: 3 }) + text(86 + i * 52, 184, "8 m", { size: 11, fill: C.green });
        s += `<circle cx="${60 + k * 520}" cy="205" r="9" fill="${C.green}" stroke="${C.ink}" stroke-width="2"/>`;
        s += stopwatch(560, 80, k * 10, { r: 26 });
        s += formula(280, 300, "v = d / Δt", { opacity: seg(t, .6, .7) });
        if (t > .75) s += text(280, 350, "v = 80 m : 10 s = 8 m/s", { size: 18, fill: C.ink, opacity: seg(t, .75, .85) });
        return s;
      },
    },
    {
      cim: "km/h vagy m/s?",
      szoveg: "Az autó sebességmérője km/h-ban mutat. Egy óra 3600 másodperc, ezért 36 km/h ugyanannyi, mint 10 m/s. Szabály: km/h-ból m/s-ba 3,6-tal osztunk, visszafelé 3,6-tal szorzunk.",
      ido: 9000,
      rajz: t => {
        const k = ease(seg(t, .05, .4)), ang = lerp(-210, -210 + 36 / 180 * 240, k) * Math.PI / 180;
        let g = `<g transform="translate(150 170)"><circle r="96" fill="#111" stroke="${C.ink}" stroke-width="3"/>`;
        for (let v = 0; v <= 180; v += 20) { const a = (-210 + v / 180 * 240) * Math.PI / 180; g += line(Math.cos(a) * 78, Math.sin(a) * 78, Math.cos(a) * 90, Math.sin(a) * 90, { color: "#eee", w: 2 }) + `<text x="${Math.cos(a) * 62}" y="${Math.sin(a) * 62 + 4}" font-size="11" fill="#eee" text-anchor="middle">${v}</text>`; }
        g += line(0, 0, Math.cos(ang) * 80, Math.sin(ang) * 80, { color: "#ff4b1f", w: 4 }) + `<circle r="7" fill="#ffd23f"/><text y="50" font-size="14" fill="#ffd23f" text-anchor="middle" font-family="var(--font-mono)">km/h</text></g>`;
        const o = seg(t, .4, .55), o2 = seg(t, .6, .75);
        return g + `<g opacity="${o}">${tag(420, 90, "36 km/h")}${arrow(420, 112, 420, 168, { color: C.blue, label: ": 3,6", lx: 34, ly: 4 })}${tag(420, 190, "10 m/s", { bg: "var(--ok-soft)" })}</g>` +
          `<g opacity="${o2}">${text(420, 260, "1 h = 3600 s", { size: 18, mono: true })}${text(420, 290, "36 000 m : 3600 s = 10 m/s", { size: 15, fill: C.soft })}</g>`;
      },
    },
    {
      cim: "Az átlagsebesség",
      szoveg: "Réka biciklivel 300 métert tesz meg 60 másodperc alatt, aztán 20 másodpercig áll a pirosnál, végül még 500 métert megy 80 másodperc alatt. Átlagsebesség: a teljes út osztva a teljes idővel – a várakozás is beleszámít! 800 méter osztva 160 másodperccel: 5 m/s.",
      ido: 11000,
      rajz: t => {
        const T = 160 * seg(t, .05, .7), d = T < 60 ? T * 5 : T < 80 ? 300 : 300 + (T - 80) * 6.25, x = 60 + d / 800 * 520;
        const light = T >= 60 && T < 80 ? "#ff4b1f" : "#2fbf71";
        let s = ground(230) + line(60, 236, 580, 236, { w: 1, color: C.hair });
        s += `<g transform="translate(${60 + 300 / 800 * 520} 140)"><rect x="-10" y="0" width="20" height="44" rx="4" fill="#222"/><circle cy="12" r="6" fill="${light}"/><rect x="-2" y="44" width="4" height="46" fill="#444"/></g>`;
        s += person(x, 205, { color: C.red, scale: .8, name: "Réka" }) + `<circle cx="${x - 10}" cy="222" r="9" fill="none" stroke="${C.ink}" stroke-width="2"/><circle cx="${x + 12}" cy="222" r="9" fill="none" stroke="${C.ink}" stroke-width="2"/>`;
        s += stopwatch(580, 70, T, { r: 24 });
        const bar = (x0, w, col, lab) => block(x0, 270, w, 26, { fill: col, label: lab, size: 12 });
        s += bar(60, 60 / 160 * 520, "var(--electric-soft)", "60 s · 300 m") + bar(60 + 60 / 160 * 520, 20 / 160 * 520, "var(--vector-soft)", "20 s") + bar(60 + 80 / 160 * 520, 80 / 160 * 520, "var(--electric-soft)", "80 s · 500 m");
        s += `<rect x="${60 + T / 160 * 520 - 1}" y="262" width="3" height="42" fill="${C.red}"/>`;
        if (t > .75) s += formula(320, 340, "800 m : 160 s = 5 m/s", { opacity: seg(t, .75, .85), scale: .8 });
        return s;
      },
    },
  ],
  tudtad: [
    "A gepárd a leggyorsabb szárazföldi állat: rövid ideig kb. 30 m/s-mal (több mint 100 km/h-val) is tud futni.",
    "A csiga sebessége kb. 1 cm/s – 100 métert nagyjából 3 óra alatt tenne meg.",
    "Az autópályán megengedett 130 km/h kb. 36 m/s: egyetlen másodperc alatt több, mint egy kosárlabdapálya hossza (28 m)!",
  ],
};
