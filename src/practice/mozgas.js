/** II. modul – mozgás: átváltások, sebesség, út, idő. */
import { rnd, pick, f, NAMES } from "./_helpers.js";

export default {
  "hossz-atvaltas": { cim: "Hosszúság átváltása", gen(){
  const t = pick([
    () => { const v = rnd(2, 95) / (pick([1, 10])); return { q: `${f(v)} km = ? m`, a: v * 1000, egys: "m", m: `1 km = 1000 m, ezért ${f(v)} · 1000 = ${f(v * 1000)} m` }; },
    () => { const v = rnd(1, 99) * 100; return { q: `${f(v)} m = ? km`, a: v / 1000, egys: "km", m: `1000 m = 1 km, ezért ${f(v)} : 1000 = ${f(v / 1000)} km` }; },
    () => { const v = rnd(2, 450); return { q: `${f(v)} cm = ? m`, a: v / 100, egys: "m", m: `100 cm = 1 m, ezért ${f(v)} : 100 = ${f(v / 100)} m` }; },
    () => { const v = rnd(2, 90) / 10; return { q: `${f(v)} m = ? cm`, a: v * 100, egys: "cm", m: `1 m = 100 cm, ezért ${f(v)} · 100 = ${f(v * 100)} cm` }; },
  ]); return t(); } },
  "ido-atvaltas": { cim: "Idő átváltása", gen(){
  const t = pick([
    () => { const v = rnd(2, 15); return { q: `${v} perc = ? s`, a: v * 60, egys: "s", m: `1 perc = 60 s, ezért ${v} · 60 = ${v * 60} s` }; },
    () => { const v = rnd(1, 3), p = pick([0, 15, 30, 45]); return { q: `${v} óra ${p} perc = ? perc`, a: v * 60 + p, egys: "perc", m: `${v} · 60 + ${p} = ${v * 60 + p} perc` }; },
    () => { const v = pick([0.5, 1, 1.5, 2, 3]); return { q: `${f(v)} h = ? s`, a: v * 3600, egys: "s", m: `1 h = 60 perc = 3600 s, ezért ${f(v)} · 3600 = ${f(v * 3600)} s` }; },
    () => { const h1 = rnd(7, 15), m1 = rnd(0, 5) * 10, d = rnd(2, 9) * 5, tot = h1 * 60 + m1 + d, h2 = Math.floor(tot / 60), m2 = tot % 60;
      return { q: `A vonat ${h1}:${String(m1).padStart(2, "0")}-kor indul és ${h2}:${String(m2).padStart(2, "0")}-kor érkezik. Mennyi ideig utazik?`, a: d, egys: "perc", m: `${h2}:${String(m2).padStart(2, "0")} − ${h1}:${String(m1).padStart(2, "0")} = ${d} perc` }; },
  ]); return t(); } },
  "kmh-ms": { cim: "km/h és m/s átváltása", gen(){
  if (Math.random() < .5){ const v = pick([18, 36, 54, 72, 90, 108, 126, 144]); return { q: `${v} km/h = ? m/s`, a: v / 3.6, egys: "m/s", m: `km/h-ból m/s-ba: osztunk 3,6-tal. ${v} : 3,6 = ${f(v / 3.6)} m/s` }; }
  const v = rnd(2, 30); return { q: `${v} m/s = ? km/h`, a: v * 3.6, egys: "km/h", m: `m/s-ból km/h-ba: szorzunk 3,6-tal. ${v} · 3,6 = ${f(v * 3.6)} km/h` }; } },
  "sebesseg": { cim: "Sebesség kiszámítása (v = d / Δt)", gen(){
  const who = pick([["kerékpáros", 3, 8], ["futó", 2, 6], ["autó", 10, 30], ["csiga", 0.01, 0.01]]), v = who[1] === who[2] ? who[1] : rnd(who[1], who[2]), t = who[0] === "csiga" ? rnd(2, 9) * 10 : rnd(2, 12) * 10, d = +(v * t).toFixed(2);
  return { q: `Egy ${who[0]} ${f(d)} m-t tesz meg ${t} s alatt. Mekkora az átlagsebessége?`, a: v, egys: "m/s", m: `v = d / Δt = ${f(d)} m : ${t} s = ${f(v)} m/s` }; } },
  "atlagsebesseg": { cim: "Átlagsebesség két szakaszból", gen(){
  const d1 = rnd(2, 9) * 100, t1 = rnd(1, 4) * 50, d2 = rnd(1, 6) * 100, t2 = rnd(1, 4) * 50, rest = pick([0, 0, 50, 100]), d = d1 + d2, t = t1 + t2 + rest;
  return { q: `${pick(NAMES)} ${d1} m-t biciklizik ${t1} s alatt${rest ? `, megáll ${rest} s-ra` : ""}, majd még ${d2} m-t tesz meg ${t2} s alatt. Mekkora az átlagsebessége a teljes úton?`, a: d / t, egys: "m/s",
    m: `Teljes út: ${d1} + ${d2} = ${d} m. Teljes idő: ${t1} + ${rest ? rest + " + " : ""}${t2} = ${t} s (a megállás is beleszámít!). v = ${d} : ${t} = ${f(d / t)} m/s` }; } },
  "ut": { cim: "Megtett út (d = v · Δt)", gen(){
  const v = rnd(2, 25), t = rnd(3, 20);
  return { q: `Egy test ${v} m/s sebességgel egyenletesen mozog. Mekkora utat tesz meg ${t} s alatt?`, a: v * t, egys: "m", m: `d = v · Δt = ${v} m/s · ${t} s = ${v * t} m` }; } },
  "ido-mozgas": { cim: "Időtartam (Δt = d / v)", gen(){
  const v = rnd(2, 20), t = rnd(3, 30);
  return { q: `Mennyi idő alatt tesz meg ${v * t} m-t egy ${v} m/s sebességgel egyenletesen haladó test?`, a: t, egys: "s", m: `Δt = d / v = ${v * t} m : ${v} m/s = ${t} s` }; } },
};
