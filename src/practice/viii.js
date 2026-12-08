/**
 * VIII. osztály – számolós gyakorlók (mindig új számokkal).
 * Forrás: a hivatalos VIII. osztályos tankönyv (Minisztérium, Litera 2020, magyar kiadás) képletei és adatai;
 * a tanárnő feladatlapjának adatai (λjég = 330 000 J/kg, λp,víz = 2 260 000 J/kg, cvíz = 4200 J/(kg·°C),
 * e = 1,6 · 10⁻¹⁹ C, k = 9 · 10⁹ N·m²/C²).
 */
import { rnd, pick, f } from "./_helpers.js";

const LJEG = 330000, LP = 2260000, CVIZ = 4200, K = 9e9;
const ANYAGOK = [["víz", 4200], ["alumínium", 920], ["vas", 460], ["réz", 380], ["ólom", 130], ["olaj", 2000]];

export default {
  "torosmutato": { cim: "Törésmutató: n = c / v", gen() {
    const [nev, n] = pick([["víz", 1.33], ["üveg", 1.5], ["gyémánt", 2.42], ["jég", 1.31], ["alkohol", 1.36]]), v = 3e5 / n;
    if (Math.random() < .5) return { q: `A fény sebessége a(z) ${nev} anyagában kb. ${f(v, 0)} km/s. Mekkora a törésmutatója? (c = 300 000 km/s)`, a: n, egys: "", tol: .01, m: `n = c / v = 300 000 : ${f(v, 0)} ≈ ${f(n, 2)}` };
    return { q: `A(z) ${nev} törésmutatója ${f(n, 2)}. Mekkora benne a fény sebessége km/s-ban? (c = 300 000 km/s)`, a: v, egys: "km/s", tol: v * .01, m: `v = c / n = 300 000 : ${f(n, 2)} ≈ ${f(v, 0)} km/s` };
  } },
  "visszaverodes-szog": { cim: "A visszaverődés törvénye", gen() {
    const i = pick([20, 25, 30, 35, 40, 50, 60, 70]);
    if (Math.random() < .5) return { q: `A fénysugár ${i}°-os beesési szöggel érkezik a síktükörre. Mekkora a visszaverődési szög?`, a: i, egys: "°", m: `A visszaverődési szög egyenlő a beesési szöggel: r = i = ${i}°` };
    return { q: `A fénysugár a tükör síkjával ${90 - i}°-os szöget zár be. Mekkora a beesési és a visszavert sugár közötti szög?`, a: 2 * i, egys: "°", m: `A beesési szöget a beesési merőlegestől mérjük: i = 90° − ${90 - i}° = ${i}°. A két sugár szöge: i + r = 2 · ${i}° = ${2 * i}°` };
  } },
  "dioptria": { cim: "Törőképesség: C = 1 / f", gen() {
    const f_cm = pick([10, 20, 25, 40, 50, 100, -25, -50]);
    if (Math.random() < .6) return { q: `Egy lencse fókusztávolsága ${f_cm} cm. Mekkora a törőképessége? (Szórólencsénél negatív.)`, a: 100 / f_cm, egys: "dioptria", m: `f = ${f(f_cm / 100, 2)} m; C = 1 / f = 1 : ${f(f_cm / 100, 2)} = ${f(100 / f_cm, 2)} dioptria (${f_cm > 0 ? "gyűjtőlencse" : "szórólencse"})` };
    return { q: `Egy szemüveglencse törőképessége ${f(100 / f_cm, 2)} dioptria. Hány cm a fókusztávolsága?`, a: f_cm, egys: "cm", m: `f = 1 / C = 1 : ${f(100 / f_cm, 2)} = ${f(f_cm / 100, 2)} m = ${f_cm} cm` };
  } },
  "ohm": { cim: "Ohm törvénye: I = U / R", gen() {
    const R = pick([5, 10, 20, 50, 100, 200]), I = pick([0.1, 0.2, 0.25, 0.5, 1, 2]), U = R * I, v = Math.random();
    if (v < .34) return { q: `Egy ${R} Ω-os ellenállásra ${f(U)} V feszültséget kapcsolunk. Mekkora az áramerősség?`, a: I, egys: "A", m: `I = U / R = ${f(U)} V : ${R} Ω = ${f(I)} A` };
    if (v < .67) return { q: `Egy ellenálláson ${f(I)} A áram folyik, a sarkain ${f(U)} V a feszültség. Mekkora az ellenállása?`, a: R, egys: "Ω", m: `R = U / I = ${f(U)} V : ${f(I)} A = ${R} Ω` };
    return { q: `Mekkora feszültség kell, hogy egy ${R} Ω-os ellenálláson ${f(I)} A áram folyjon?`, a: U, egys: "V", m: `U = R · I = ${R} Ω · ${f(I)} A = ${f(U)} V` };
  } },
  "fajlagos-ellenallas": { cim: "A vezeték ellenállása: R = ρ · l / S", gen() {
    const [nev, rho] = pick([["réz", 1.7e-8], ["alumínium", 2.8e-8], ["vas", 1e-7], ["nikkelin", 4e-7]]), l = pick([10, 20, 50, 100]), Smm = pick([0.5, 1, 2]);
    const R = rho * l / (Smm * 1e-6);
    return { q: `Mekkora egy ${l} m hosszú, ${f(Smm)} mm² keresztmetszetű ${nev}vezeték ellenállása? (ρ = ${f(rho * 1e8, 2)} · 10⁻⁸ Ω·m)`, a: R, egys: "Ω", tol: R * .01,
      m: `S = ${f(Smm)} mm² = ${f(Smm)} · 10⁻⁶ m²; R = ρ · l / S = ${f(rho * 1e8, 2)} · 10⁻⁸ · ${l} / (${f(Smm)} · 10⁻⁶) = ${f(R, 3)} Ω` };
  } },
  "soros": { cim: "Soros kapcsolás", gen() {
    const R1 = pick([2, 4, 5, 10, 20]), R2 = pick([3, 6, 10, 15, 30]), U = pick([6, 12, 24]), Re = R1 + R2;
    return { q: `Egy ${R1} Ω-os és egy ${R2} Ω-os ellenállást sorosan kapcsolunk ${U} V-ra. Mekkora az eredő ellenállás és az áramerősség? (Az áramerősséget írd be!)`, a: U / Re, egys: "A", tol: .005,
      m: `Re = R₁ + R₂ = ${R1} + ${R2} = ${Re} Ω; I = U / Re = ${U} : ${Re} = ${f(U / Re, 3)} A (soros kapcsolásban mindenhol ugyanakkora)` };
  } },
  "parhuzamos": { cim: "Párhuzamos kapcsolás", gen() {
    const [R1, R2] = pick([[6, 3], [10, 10], [12, 6], [20, 5], [30, 60], [4, 12]]), Re = R1 * R2 / (R1 + R2);
    return { q: `Mekkora egy ${R1} Ω-os és egy ${R2} Ω-os, párhuzamosan kapcsolt ellenállás eredője?`, a: Re, egys: "Ω", tol: .01,
      m: `1/Re = 1/R₁ + 1/R₂ = 1/${R1} + 1/${R2} → Re = R₁ · R₂ / (R₁ + R₂) = ${R1 * R2} / ${R1 + R2} = ${f(Re, 2)} Ω (kisebb, mint a legkisebb ellenállás)` };
  } },
  "teljes-aramkor": { cim: "Ohm törvénye a teljes áramkörre", gen() {
    const E = pick([4.5, 6, 9, 12]), r = pick([0.5, 1, 1.5]), R = pick([2, 4, 5, 8, 10]), I = E / (R + r);
    return { q: `Egy E = ${f(E)} V elektromotoros feszültségű, r = ${f(r)} Ω belső ellenállású áramforrásra R = ${R} Ω-os fogyasztót kapcsolunk. Mekkora az áramerősség?`, a: I, egys: "A", tol: .005,
      m: `I = E / (R + r) = ${f(E)} : (${R} + ${f(r)}) = ${f(I, 3)} A` };
  } },
  "el-teljesitmeny": { cim: "Elektromos teljesítmény: P = U · I", gen() {
    const U = pick([6, 12, 230]), I = pick([0.25, 0.5, 1, 2, 5]), P = U * I;
    if (Math.random() < .6) return { q: `Egy ${U} V-ra kapcsolt fogyasztón ${f(I)} A áram folyik. Mekkora a teljesítménye?`, a: P, egys: "W", m: `P = U · I = ${U} V · ${f(I)} A = ${f(P)} W` };
    return { q: `Egy ${f(P)} W-os fogyasztó ${U} V-ra van kapcsolva. Mekkora áram folyik rajta?`, a: I, egys: "A", m: `I = P / U = ${f(P)} : ${U} = ${f(I)} A` };
  } },
  "kwh": { cim: "Fogyasztás kWh-ban", gen() {
    const [nev, P] = pick([["vasaló", 2000], ["mosógép", 1500], ["hűtőszekrény", 150], ["LED-izzó", 10], ["porszívó", 800], ["televízió", 100]]), h = pick([1, 2, 3, 5, 10]);
    return { q: `Egy ${P} W-os ${nev} ${h} órát működik. Hány kWh energiát fogyaszt?`, a: P * h / 1000, egys: "kWh", m: `W = P · t = ${f(P / 1000, 3)} kW · ${h} h = ${f(P * h / 1000, 3)} kWh` };
  } },
  "joule": { cim: "Joule törvénye: Q = R · I² · Δt", gen() {
    const R = pick([2, 5, 10, 20, 50]), I = pick([0.5, 1, 2, 3]), t = pick([10, 30, 60, 120]), Q = R * I * I * t;
    return { q: `Egy ${R} Ω-os ellenálláson ${f(I)} A áram folyik ${t} s-ig. Mennyi hő fejlődik?`, a: Q, egys: "J", m: `Q = R · I² · Δt = ${R} · ${f(I)}² · ${t} = ${f(Q)} J` };
  } },
  "fajho-q": { cim: "Hőmennyiség: Q = m · c · Δt", gen() {
    const [nev, c] = pick(ANYAGOK), m = pick([0.2, 0.5, 1, 2, 3]), t1 = pick([10, 15, 20, 25]), t2 = t1 + pick([10, 20, 30, 40, 50]);
    const Q = m * c * (t2 - t1);
    return { q: `Mennyi hő kell ${f(m)} kg ${nev} ${t1} °C-ról ${t2} °C-ra melegítéséhez? (c = ${c} J/(kg·°C)) Az eredményt kJ-ban add meg!`, a: Q / 1000, egys: "kJ",
      m: `Q = m · c · Δt = ${f(m)} · ${c} · (${t2} − ${t1}) = ${f(Q)} J = ${f(Q / 1000)} kJ` };
  } },
  "fajho-c": { cim: "A fajhő kiszámítása", gen() {
    const [nev, c] = pick(ANYAGOK.slice(1)), m = pick([0.5, 1, 2]), dt = pick([10, 20, 40, 50]), Q = m * c * dt;
    return { q: `Egy ${f(m)} kg-os ${nev}test ${f(Q)} J hőt vesz fel, és ${dt} °C-kal melegszik. Mekkora a fajhője?`, a: c, egys: "J/(kg·°C)",
      m: `c = Q / (m · Δt) = ${f(Q)} : (${f(m)} · ${dt}) = ${c} J/(kg·°C) – ez a(z) ${nev} fajhője.` };
  } },
  "hokapacitas": { cim: "Hőkapacitás: C = m · c", gen() {
    const [nev, c] = pick(ANYAGOK), m = pick([0.1, 0.2, 0.5, 2]), C = m * c, dt = pick([10, 20, 30]);
    if (Math.random() < .5) return { q: `Mekkora egy ${f(m)} kg-os ${nev}test hőkapacitása? (c = ${c} J/(kg·°C))`, a: C, egys: "J/°C", m: `C = m · c = ${f(m)} · ${c} = ${f(C)} J/°C` };
    return { q: `Egy edény hőkapacitása ${f(C)} J/°C. Mennyi hő kell ${dt} °C-os melegítéséhez?`, a: C * dt, egys: "J", m: `Q = C · Δt = ${f(C)} · ${dt} = ${f(C * dt)} J` };
  } },
  "keveres": { cim: "Keverés: a közös hőmérséklet", gen() {
    const m1 = pick([1, 2, 3]), m2 = pick([1, 2, 3]), t1 = pick([10, 20, 30]), t2 = pick([50, 60, 70, 80, 90]);
    const t = (m1 * t1 + m2 * t2) / (m1 + m2);
    return { q: `${m1} kg ${t1} °C-os vizet összeöntünk ${m2} kg ${t2} °C-os vízzel. Mekkora lesz a közös hőmérséklet (hőveszteség nélkül)?`, a: t, egys: "°C", tol: .05,
      m: `Qfelvett = |Qleadott|: ${m1} · c · (t − ${t1}) = ${m2} · c · (${t2} − t) → t = (${m1} · ${t1} + ${m2} · ${t2}) : (${m1} + ${m2}) = ${f(t, 2)} °C` };
  } },
  "olvadasho": { cim: "Olvadáshő: Q = m · λ", gen() {
    const m = pick([0.2, 0.3, 0.4, 0.5, 0.8, 1, 1.5, 2, 2.5, 3]);
    if (Math.random() < .6) return { q: `Mennyi hő szükséges ${f(m)} kg 0 °C-os jég megolvasztásához? (λjég = 330 000 J/kg) Az eredményt kJ-ban add meg!`, a: m * LJEG / 1000, egys: "kJ",
      m: `Q = m · λ = ${f(m)} kg · 330 000 J/kg = ${f(m * LJEG)} J = ${f(m * LJEG / 1000)} kJ` };
    const Q = m * LJEG;
    return { q: `Hány kg 0 °C-os jeget olvaszt meg ${f(Q / 1000)} kJ hő? (λjég = 330 000 J/kg)`, a: m, egys: "kg",
      m: `m = Q / λ = ${f(Q)} J : 330 000 J/kg = ${f(m)} kg` };
  } },
  "parolgasho": { cim: "Párolgáshő: Q = m · λp", gen() {
    const m = pick([0.05, 0.1, 0.2, 0.25, 0.5, 1, 2]);
    return { q: `Mennyi hő szükséges ${f(m)} kg forrásponton levő víz teljes elpárologtatásához? (λp = 2 260 000 J/kg) Az eredményt kJ-ban add meg!`, a: m * LP / 1000, egys: "kJ",
      m: `Q = m · λp = ${f(m)} kg · 2 260 000 J/kg = ${f(m * LP)} J = ${f(m * LP / 1000)} kJ` };
  } },
  "jegbol-viz": { cim: "Jégből meleg víz (két lépés)", gen() {
    const m = pick([0.5, 1, 2]), t = pick([10, 20, 30, 40, 50]), Q1 = m * LJEG, Q2 = m * CVIZ * t;
    return { q: `Mennyi hő kell ahhoz, hogy ${f(m)} kg 0 °C-os jégből ${t} °C-os víz legyen? (λ = 330 000 J/kg, c = 4200 J/(kg·°C)) Az eredményt kJ-ban add meg!`, a: (Q1 + Q2) / 1000, egys: "kJ",
      m: `1. olvasztás: Q₁ = m · λ = ${f(m)} · 330 000 = ${f(Q1)} J<br>2. melegítés: Q₂ = m · c · Δt = ${f(m)} · 4200 · ${t} = ${f(Q2)} J<br>Q = Q₁ + Q₂ = ${f(Q1 + Q2)} J = ${f((Q1 + Q2) / 1000)} kJ` };
  } },
  "futoertek": { cim: "Fűtőérték: Q = m · q", gen() {
    const [nev, q] = pick([["száraz bükkfa", 15], ["szén", 29], ["alkohol", 27], ["benzin", 46], ["motorin", 42], ["földgáz", 50]]);
    const m = pick([2, 3, 4, 5, 6, 8, 10]);
    if (Math.random() < .55) return { q: `Mennyi hő szabadul fel ${m} kg ${nev} elégetésekor, ha q = ${q} MJ/kg?`, a: m * q, egys: "MJ", m: `Q = m · q = ${m} kg · ${q} MJ/kg = ${m * q} MJ` };
    return { q: `Hány kg fűtőanyagot (${nev}) kell elégetni ${m * q} MJ hő előállításához (q = ${q} MJ/kg)?`, a: m, egys: "kg", m: `m = Q / q = ${m * q} MJ : ${q} MJ/kg = ${m} kg` };
  } },
  "elemi-toltes": { cim: "Elemi töltés: q = n · e", gen() {
    const n = pick([1000, 2000, 3000, 5000, 10000, 20000]), s = n * 1.6e-3;
    if (Math.random() < .5) return { q: `Egy test ${f(n)} elektront kapott. Mekkora a töltése? Írd be a szorzót: q = −? · 10⁻¹⁶ C (e = 1,6 · 10⁻¹⁹ C)`, a: s, egys: "",
      m: `q = n · e = ${f(n)} · 1,6 · 10⁻¹⁹ C = ${f(s)} · 10⁻¹⁶ C; negatív, mert elektront kapott: q = −${f(s)} · 10⁻¹⁶ C` };
    return { q: `Egy test töltése +${f(s)} · 10⁻¹⁶ C. Hány elektront veszített? (e = 1,6 · 10⁻¹⁹ C)`, a: n, egys: "elektron",
      m: `n = q / e = ${f(s)} · 10⁻¹⁶ C : 1,6 · 10⁻¹⁹ C = ${f(n)} elektron (pozitív a test, tehát elektront veszített)` };
  } },
  "coulomb": { cim: "Coulomb törvénye", gen() {
    const q1 = rnd(1, 5), q2 = rnd(1, 5), r = pick([1, 2, 3]), F = K * q1 * 1e-6 * q2 * 1e-6 / (r * r);
    return { q: `Két pontszerű töltés: q₁ = ${q1} μC és q₂ = ${q2} μC, egymástól ${r} m-re vannak. Mekkora erővel hatnak egymásra? (k = 9 · 10⁹ N·m²/C²)`, a: F, egys: "N", tol: F * 0.02,
      m: `F = k · q₁ · q₂ / r² = 9 · 10⁹ · (${q1} · 10⁻⁶ · ${q2} · 10⁻⁶) / ${r}² = 9 · 10⁹ · ${q1 * q2} · 10⁻¹² / ${r * r} = ${f(F, 4)} N` };
  } },
  "coulomb-arany": { cim: "Hányszorosára változik az erő?", gen() {
    const v = pick([["a távolság kétszeresére nő", 1 / 4, "negyedére csökken"], ["a távolság háromszorosára nő", 1 / 9, "kilencedére csökken"], ["a távolság felére csökken", 4, "négyszeresére nő"],
      ["mindkét töltés kétszeresére nő", 4, "négyszeresére nő"], ["az egyik töltés háromszorosára nő", 3, "háromszorosára nő"], ["a távolság négyszeresére nő", 1 / 16, "tizenhatodára csökken"]]);
    return { q: `Hányszorosára változik két pontszerű töltés között ható erő, ha ${v[0]}? (Törtet tizedes alakban írj, pl. 0,25)`, a: v[1], egys: "-szoros", tol: .002,
      m: `F = k · q₁ · q₂ / r²: az erő egyenesen arányos a töltésekkel és fordítottan a távolság négyzetével → az erő ${v[2]} (${f(v[1], 4)}-szeres).` };
  } },
  "aramerosseg": { cim: "Áramerősség: I = q / Δt", gen() {
    const t = pick([2, 4, 5, 10, 15, 20, 30, 60]), I = pick([0.02, 0.05, 0.1, 0.2, 0.25, 0.5, 1, 2]), q = I * t;
    if (Math.random() < .6) return { q: `Egy vezető keresztmetszetén ${t} s alatt ${f(q)} C töltés halad át. Mekkora az áramerősség milliamperben?`, a: I * 1000, egys: "mA",
      m: `I = q / Δt = ${f(q)} C : ${t} s = ${f(I)} A = ${f(I * 1000)} mA` };
    return { q: `Mennyi töltés halad át ${t} s alatt ${f(I)} A erősségű áramnál?`, a: q, egys: "C", m: `q = I · Δt = ${f(I)} A · ${t} s = ${f(q)} C` };
  } },
  "feszultseg-munka": { cim: "Feszültség: E = W / q", gen() {
    const E1 = pick([1.5, 3, 4.5, 9, 12]), q = pick([0.5, 1, 2, 3, 4, 10]);
    if (Math.random() < .5) return { q: `Egy ${f(E1)} V-os áramforrás mennyi munkát végez, amíg ${f(q)} C töltést mozgat végig az áramkörön?`, a: E1 * q, egys: "J", m: `W = E · q = ${f(E1)} V · ${f(q)} C = ${f(E1 * q)} J` };
    return { q: `Mennyi töltést mozgat egy ${f(E1)} V-os áramforrás, ha ${f(E1 * q)} J munkát végez?`, a: q, egys: "C", m: `q = W / E = ${f(E1 * q)} J : ${f(E1)} V = ${f(q)} C` };
  } },
};
