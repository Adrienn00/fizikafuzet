/** II. modul – tömeg és sűrűség. */
import { rnd, pick, f } from "./_helpers.js";

/** Anyagok: [név, sűrűség g/cm³-ben, részes eset] */
const MAT = [["alumínium", 2.7, "alumíniumnak"], ["vas", 7.8, "vasnak"], ["réz", 8.9, "réznek"], ["ólom", 11.3, "ólomnak"], ["üveg", 2.5, "üvegnek"], ["fenyőfa", 0.5, "fenyőfának"], ["jég", 0.9, "jégnek"], ["arany", 19.3, "aranynak"], ["ezüst", 10.5, "ezüstnek"]];

export default {
  "tomeg-atvaltas": { cim: "Tömeg átváltása", gen(){
  const t = pick([
    () => { const v = rnd(2, 95) / pick([1, 10]); return { q: `${f(v)} kg = ? g`, a: v * 1000, egys: "g", m: `1 kg = 1000 g → ${f(v)} · 1000 = ${f(v * 1000)} g` }; },
    () => { const v = rnd(1, 99) * 50; return { q: `${f(v)} g = ? kg`, a: v / 1000, egys: "kg", m: `1000 g = 1 kg → ${f(v)} : 1000 = ${f(v / 1000)} kg` }; },
    () => { const v = rnd(2, 80); return { q: `${v} dkg = ? g`, a: v * 10, egys: "g", m: `1 dkg = 10 g → ${v} · 10 = ${v * 10} g` }; },
    () => { const v = rnd(1, 9) / pick([1, 10]); return { q: `${f(v)} t = ? kg`, a: v * 1000, egys: "kg", m: `1 t (tonna) = 1000 kg → ${f(v)} · 1000 = ${f(v * 1000)} kg` }; },
  ]); return t(); } },
  "suruseg": { cim: "Sűrűség kiszámítása (ρ = m / V)", gen(){
  const [nm, r] = pick(MAT), V = rnd(2, 20) * 5, m = +(r * V).toFixed(2);
  return { q: `Egy test tömege ${f(m)} g, térfogata ${V} cm³. Mekkora a sűrűsége?`, a: r, egys: "g/cm³", m: `ρ = m / V = ${f(m)} g : ${V} cm³ = ${f(r)} g/cm³ – ez ${nm}.` }; } },
  "tomeg-surusegbol": { cim: "Tömeg a sűrűségből (m = ρ · V)", gen(){
  const [, r, nek] = pick(MAT), V = rnd(2, 30) * 2;
  return { q: `Mekkora a tömege ${V} cm³ ${nek}? (ρ = ${f(r)} g/cm³)`, a: r * V, egys: "g", m: `m = ρ · V = ${f(r)} g/cm³ · ${V} cm³ = ${f(r * V)} g` }; } },
  "terfogat-surusegbol": { cim: "Térfogat a sűrűségből (V = m / ρ)", gen(){
  const [nm, r] = pick(MAT), V = rnd(2, 25) * 2, m = +(r * V).toFixed(2);
  return { q: `Egy ${nm}darab tömege ${f(m)} g. Mekkora a térfogata? (ρ = ${f(r)} g/cm³)`, a: V, egys: "cm³", m: `V = m / ρ = ${f(m)} g : ${f(r)} g/cm³ = ${V} cm³` }; } },
  "terfogat-merohenger": { cim: "Térfogat mérőhengerrel", gen(){
  const v1 = rnd(3, 12) * 5, dv = rnd(2, 9) * 2;
  return { q: `A mérőhengerben ${v1} cm³ víz van. Belelógatunk egy kavicsot, és a vízszint ${v1 + dv} cm³-re emelkedik. Mekkora a kavics térfogata?`, a: dv, egys: "cm³", m: `V = V₂ − V₁ = ${v1 + dv} − ${v1} = ${dv} cm³` }; } },
};
