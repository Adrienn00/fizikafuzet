/**
 * VII. osztály – számolós gyakorlók.
 * Forrás: a hivatalos VII. osztályos tankönyv (Minisztérium, OM 5420/2024; Litera, magyar kiadás 2025) képletei:
 * Püthagorasz-tétel, vektor szorzása számmal, eredő, F_f = μ · N, L = F · d, P = L / Δt, η = L_h / L_v,
 * E_m = m·v²/2, E_h = m·g·h, M = F · b, F_A · b_A = F_R · b_R, p = F / S, p = ρ · g · h, F_A = ρ · V · g, visszhang.
 * A VII. osztályban g = 10 N/kg-mal számolunk (pontosabban 9,8 N/kg).
 */
import { rnd, pick, f } from "./_helpers.js";

const g = 10;

export default {
  "pitagorasz": { cim: "Püthagorasz tétele", gen() {
    const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25], [15, 20, 25], [20, 21, 29]]), k = pick([1, 1, 2]);
    const A = a * k, B = b * k, Cc = c * k;
    return Math.random() < .6
      ? { q: `Egy derékszögű háromszög befogói ${A} cm és ${B} cm. Milyen hosszú az átfogó?`, a: Cc, egys: "cm", m: `á² = b₁² + b₂² = ${A}² + ${B}² = ${A * A} + ${B * B} = ${Cc * Cc} → á = ${Cc} cm` }
      : { q: `Egy derékszögű háromszög átfogója ${Cc} cm, egyik befogója ${A} cm. Milyen hosszú a másik befogó?`, a: B, egys: "cm", m: `b₂² = á² − b₁² = ${Cc * Cc} − ${A * A} = ${B * B} → b₂ = ${B} cm` };
  } },
  "ero-leptek": { cim: "Erő ábrázolása léptékkel", gen() {
    const sc = pick([5, 10, 20, 50]), L = pick([1.5, 2, 2.5, 3, 4, 5, 6]);
    return Math.random() < .5
      ? { q: `Lépték: 1 cm ↔ ${sc} N. Milyen hosszú nyíllal ábrázolod a ${f(L * sc)} N-os erőt?`, a: L, egys: "cm", m: `${f(L * sc)} N : ${sc} N = ${f(L)} → ${f(L)} cm` }
      : { q: `Lépték: 1 cm ↔ ${sc} N. Mekkora erőt jelent egy ${f(L)} cm hosszú nyíl?`, a: L * sc, egys: "N", m: `${f(L)} · ${sc} N = ${f(L * sc)} N` };
  } },
  "vektor-szam": { cim: "Vektor szorzása számmal", gen() {
    const v = pick([2, 3, 4, 5, 6, 8, 10, 12, 15]), k = pick([2, 3, 4, -2, -3, 0.5]), mi = pick([["sebesség", "m/s"], ["erő", "N"]]);
    return { q: `Egy ${mi[0]}vektor nagysága ${v} ${mi[1]}. Mekkora a ${f(k)}-szeresének a nagysága? (Az irányítását is gondold végig!)`, a: Math.abs(k) * v, egys: mi[1],
      m: `|${f(k)}| · ${v} = ${f(Math.abs(k) * v)} ${mi[1]}; ${k > 0 ? "a szám pozitív, ezért az irányítás ugyanaz" : "a szám negatív, ezért az irányítás ellentétes"}.` };
  } },
  "eredo": { cim: "Eredő erő egy egyenes mentén", gen() {
    const a = rnd(2, 40) * 5, b = rnd(2, 40) * 5;
    return Math.random() < .5 ? { q: `Két erő ugyanabba az irányba húz: ${a} N és ${b} N. Mekkora az eredő?`, a: a + b, egys: "N", m: `Azonos irányítás: összeadjuk. R = ${a} + ${b} = ${a + b} N` }
      : { q: `Két erő ellentétes irányítással húz: ${a} N és ${b} N. Mekkora az eredő nagysága?`, a: Math.abs(a - b), egys: "N", m: `Ellentétes irányítás: a nagyobból kivonjuk a kisebbet. R = ${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)} N` };
  } },
  "eredo-meroleges": { cim: "Két merőleges erő eredője", gen() {
    const [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [12, 16, 20], [30, 40, 50], [15, 20, 25]]);
    return { q: `Egy testre két, egymásra merőleges erő hat: ${a} N és ${b} N. Mekkora az eredőjük?`, a: c, egys: "N", m: `A paralelogramma itt téglalap, az eredő az átlója: R² = ${a}² + ${b}² = ${a * a + b * b} → R = ${c} N` };
  } },
  "surlodasi-egyutthato": { cim: "Csúszási súrlódás: F_f = μ · N", gen() {
    const m = pick([0.5, 1, 2, 2.5, 4, 5, 8, 10]), mu = pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), N = m * g, F = mu * N;
    return Math.random() < .5
      ? { q: `Egy ${f(m)} kg-os hasábot vízszintes asztalon egyenletesen húzunk. A súrlódási együttható μ = ${f(mu)}. Mekkora a súrlódási erő? (g = 10 N/kg)`, a: F, egys: "N", m: `N = G = m · g = ${f(N)} N; F_f = μ · N = ${f(mu)} · ${f(N)} = ${f(F)} N` }
      : { q: `Egy ${f(N)} N súlyú testet vízszintes felületen egyenletesen húzva az erőmérő ${f(F)} N-t mutat. Mekkora a csúszási súrlódási együttható?`, a: mu, egys: "", m: `Egyenletes húzásnál F = F_f; N = G = ${f(N)} N; μ = F_f / N = ${f(F)} : ${f(N)} = ${f(mu)}` };
  } },
  "munka": { cim: "Mechanikai munka: L = F · d", gen() {
    const F = rnd(2, 40) * 5, d = pick([2, 3, 4, 5, 8, 10, 12, 20, 25]);
    return Math.random() < .6
      ? { q: `Egy ládát ${F} N erővel, az erő irányában ${d} m-en át tolunk. Mekkora munkát végzünk?`, a: F * d, egys: "J", m: `L = F · d = ${F} N · ${d} m = ${F * d} J` }
      : { q: `Egy ${F / 10} kg-os testet egyenletesen ${d} m magasra emelünk. Mekkora munkát végzünk? (g = 10 N/kg)`, a: F * d, egys: "J", m: `Az emelőerő a súllyal egyenlő: F = G = m · g = ${F} N; L = F · h = ${F} · ${d} = ${F * d} J` };
  } },
  "teljesitmeny": { cim: "Teljesítmény: P = L / Δt", gen() {
    const L = rnd(2, 60) * 100, t = pick([5, 10, 20, 25, 40, 50, 60, 100]);
    return Math.random() < .6
      ? { q: `Egy daru ${f(L)} J munkát ${t} s alatt végez el. Mekkora a teljesítménye?`, a: L / t, egys: "W", m: `P = L / Δt = ${f(L)} J : ${t} s = ${f(L / t)} W` }
      : { q: `Egy ${f(L / t)} W teljesítményű motor ${t} s-ig működik. Mekkora munkát végez?`, a: L, egys: "J", m: `L = P · Δt = ${f(L / t)} W · ${t} s = ${f(L)} J` };
  } },
  "hatasfok": { cim: "A hatásfok: η = L_h / L_v", gen() {
    const m = pick([5, 10, 20, 25, 40, 50]), h = pick([0.5, 1, 1.5, 2]), Lh = m * g * h, eta = pick([0.5, 0.6, 0.75, 0.8, 0.9]), Lv = Lh / eta;
    return { q: `Egy ${m} kg-os ládát lejtőn ${f(h)} m magasra juttatunk. A húzóerő munkája ${f(Lv, 1)} J. Mekkora a lejtő hatásfoka? (g = 10 N/kg)`, a: eta * 100, egys: "%", tol: .6,
      m: `Hasznos munka: L_h = G · h = ${m * g} N · ${f(h)} m = ${f(Lh)} J; η = L_h / L_v = ${f(Lh)} : ${f(Lv, 1)} = ${f(eta)} = ${f(eta * 100)} %` };
  } },
  "mozgasi-energia": { cim: "Mozgási energia: E_m = m · v² / 2", gen() {
    const m = pick([0.5, 1, 2, 4, 5, 10, 50, 60, 1000]), v = pick([2, 3, 4, 5, 6, 10, 20]);
    return { q: `Egy ${f(m)} kg tömegű test ${v} m/s sebességgel mozog. Mekkora a mozgási energiája?`, a: m * v * v / 2, egys: "J", m: `E_m = m · v² / 2 = ${f(m)} · ${v}² / 2 = ${f(m)} · ${v * v} / 2 = ${f(m * v * v / 2)} J` };
  } },
  "helyzeti-energia": { cim: "Gravitációs helyzeti energia: E_h = m · g · h", gen() {
    const m = pick([0.2, 0.5, 1, 2, 5, 10, 40, 50]), h = pick([1, 2, 3, 5, 8, 10, 20]);
    return { q: `Egy ${f(m)} kg-os test ${h} m magasan van a talaj fölött. Mekkora a helyzeti energiája a talajhoz képest? (g = 10 N/kg)`, a: m * g * h, egys: "J", m: `E_h = m · g · h = ${f(m)} · 10 · ${h} = ${f(m * g * h)} J` };
  } },
  "energia-megmaradas": { cim: "Energiamegmaradás: milyen gyors lesz?", gen() {
    const [h, v] = pick([[0.8, 4], [1.8, 6], [3.2, 8], [5, 10], [7.2, 12], [20, 20], [0.45, 3]]);
    return { q: `Egy labdát ${f(h)} m magasról ejtünk le. Mekkora sebességgel ér földet, ha a légellenállás elhanyagolható? (g = 10 N/kg)`, a: v, egys: "m/s", m: `m · g · h = m · v² / 2 → v² = 2 · g · h = 2 · 10 · ${f(h)} = ${v * v} → v = ${v} m/s` };
  } },
  "nyomatek": { cim: "Forgatónyomaték: M = F · b", gen() {
    const F = rnd(2, 30) * 5, b = pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1, 1.5]);
    return { q: `Egy ${F} N-os erő karja a forgástengelyhez képest ${f(b)} m. Mekkora a forgatónyomatéka?`, a: F * b, egys: "N·m", m: `M = F · b = ${F} N · ${f(b)} m = ${f(F * b)} N·m` };
  } },
  "emelo": { cim: "Az emelő törvénye: F_A · b_A = F_R · b_R", gen() {
    const R = rnd(4, 40) * 25, bR = pick([0.1, 0.2, 0.25, 0.3, 0.5]), k = pick([2, 4, 5, 8, 10]), bA = bR * k;
    return { q: `Egy feszítővassal ${R} N-os terhet emelünk. A teher karja ${f(bR)} m, a hatóerő karja ${f(bA)} m. Mekkora erő kell?`, a: R / k, egys: "N", m: `F_A = F_R · b_R / b_A = ${R} · ${f(bR)} / ${f(bA)} = ${f(R / k)} N – az erőkarok aránya (${k}) szerint kisebb erő is elég.` };
  } },
  "csiga": { cim: "Állócsiga és mozgócsiga", gen() {
    const G = rnd(4, 40) * 25, mozgo = Math.random() < .5;
    return { q: `Egy ${G} N súlyú terhet ${mozgo ? "mozgócsigával" : "állócsigával"} emelünk egyenletesen. Mekkora erővel kell húzni a kötelet (a csiga súlya és a súrlódás elhanyagolható)?`, a: mozgo ? G / 2 : G, egys: "N",
      m: mozgo ? `Mozgócsigánál a terhet két kötélág tartja: F = G / 2 = ${G} : 2 = ${f(G / 2)} N` : `Az állócsiga csak az erő irányát változtatja meg: F = G = ${G} N` };
  } },
  "nyomas": { cim: "A nyomás: p = F / S", gen() {
    const F = rnd(2, 60) * 10, S = pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 2]);
    return Math.random() < .6
      ? { q: `Egy ${F} N súlyú láda ${f(S)} m² felületen nyomja a padlót. Mekkora a nyomás?`, a: F / S, egys: "Pa", m: `p = F / S = ${F} N : ${f(S)} m² = ${f(F / S)} Pa` }
      : { q: `Mekkora nyomóerő hat egy ${f(S)} m²-es felületre, ha a nyomás ${f(F / S)} Pa?`, a: F, egys: "N", m: `F = p · S = ${f(F / S)} Pa · ${f(S)} m² = ${F} N` };
  } },
  "hidrosztatikai": { cim: "Hidrosztatikai nyomás: p = ρ · g · h", gen() {
    const [nev, r] = pick([["víz", 1000], ["tengervíz", 1030], ["olaj", 900], ["higany", 13600], ["benzin", 700]]), h = pick([0.1, 0.2, 0.5, 1, 2, 5, 10, 20]);
    return { q: `Mekkora a hidrosztatikai nyomás ${f(h)} m mélyen ${nev === "víz" ? "a vízben" : `(${nev}, ρ = ${r} kg/m³)`}? (g = 10 N/kg)`, a: r * g * h, egys: "Pa", m: `p = ρ · g · h = ${r} · 10 · ${f(h)} = ${f(r * g * h)} Pa` };
  } },
  "felhajtoero": { cim: "Arkhimédész: F_A = ρ_f · V · g", gen() {
    const V = pick([0.0001, 0.0002, 0.0005, 0.001, 0.002, 0.005, 0.01]), [nev, r] = pick([["vízbe", 1000], ["tengervízbe", 1030], ["olajba", 900]]);
    return { q: `Egy ${f(V * 1e6, 0)} cm³ térfogatú testet teljesen ${nev} merítünk (ρ = ${r} kg/m³). Mekkora felhajtóerő hat rá? (g = 10 N/kg)`, a: r * V * g, egys: "N", m: `V = ${f(V * 1e6, 0)} cm³ = ${f(V, 4)} m³; F_A = ρ_f · V · g = ${r} · ${f(V, 4)} · 10 = ${f(r * V * g, 2)} N` };
  } },
  "visszhang": { cim: "A visszhang: milyen messze a fal?", gen() {
    const t = pick([0.2, 0.4, 0.5, 1, 1.2, 2, 3]), v = 340;
    return Math.random() < .6
      ? { q: `Egy kiáltás visszhangját ${f(t)} s múlva halljuk. Milyen messze van a visszaverő sziklafal? (v = 340 m/s)`, a: v * t / 2, egys: "m", m: `A hang odaér és visszajön: 2 · d = v · t → d = 340 · ${f(t)} / 2 = ${f(v * t / 2)} m` }
      : { q: `A villám után ${f(t * 5)} s múlva halljuk a mennydörgést. Milyen messze csapott le? (v = 340 m/s)`, a: v * t * 5, egys: "m", m: `A fény szinte azonnal ideér; a hang útja d = v · t = 340 · ${f(t * 5)} = ${f(v * t * 5)} m` };
  } },
};
