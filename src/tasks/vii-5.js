/**
 * VII. osztály · V. modul – Mechanikai hullámok, a hang (59–64. óra) feladatai.
 * Szerkezet: lásd vi-2-mozgas.js. Forrás: a hivatalos VII. osztályos tankönyv VI. egysége
 * (Minisztérium, OM 5420/2024; Litera, magyar kiadás 2025) – saját szöveggel, saját számokkal.
 * Összefüggések: ν = N / Δt, T = 1 / ν, λ = v · T, v = λ · ν; a hang sebessége levegőben kb. 340 m/s.
 */
import { rnd, pick, f, NEV } from "./_helpers.js";

const HULL = [
  ["A stadionban a szurkolók sorban felállnak, majd leülnek; a „hullám” körbefut a lelátón.", "transzverzális", "a szurkolók fel-le mozognak, a hullám vízszintesen halad – a rezgés merőleges a terjedésre"],
  ["A kifeszített rugalmas spirál végét a hosszára merőlegesen fel-le mozgatjuk.", "transzverzális", "a spirál menetei fel-le rezegnek, a zavar a spirál hossza mentén halad"],
  ["A kifeszített rugalmas spirál végét a hossza mentén előre-hátra mozgatjuk.", "longitudinális", "a menetek a spirál hossza mentén sűrűsödnek és ritkulnak – a rezgés párhuzamos a terjedéssel"],
  ["A hangvilla rezgései sűrűsödéseket és ritkulásokat keltenek a levegőben.", "longitudinális", "a levegő részecskéi a terjedés irányában rezegnek – a hang longitudinális hullám"],
  ["A gitár megpengetett húrja fel-le rezeg, a zavar végigfut rajta.", "transzverzális", "a húr pontjai a húrra merőlegesen mozognak"],
  ["A kötél végét fel-le rázzuk, egy „púp” fut végig rajta.", "transzverzális", "a kötél pontjai fel-le mozognak, a púp a kötél mentén halad"],
];
const HANG = [["levegőben", 340], ["vízben", 1500], ["acélban", 5000]];

export default {
  1: {
    tipus: "Frekvencia és periódus",
    alap: { N: 60, t: 20 },
    uj: () => ({ N: pick([10, 20, 30, 40, 50, 60, 80, 100, 120]), t: pick([2, 4, 5, 10, 20]) }),
    szoveg: p => `${NEV()} megfigyeli, hogy egy hullámzó tavon a parti cölöphöz ${p.t} s alatt ${p.N} hullámhegy érkezik (a víz ${p.N} teljes rezgést végez). Mekkora a hullám frekvenciája és periódusa?`,
    megoldas: p => { const nu = p.N / p.t;
      return {
        lepesek: [
          ["1. Frekvencia", `Az egységnyi idő alatt végzett rezgések száma: <span class="formula">ν = N / Δt = ${p.N} : ${p.t} = ${f(nu)} Hz</span>`],
          ["2. Periódus", `Egy teljes rezgés ideje, a frekvencia fordítottja: <span class="formula">T = 1 / ν = Δt / N = ${p.t} : ${p.N} = ${f(1 / nu, 3)} s</span>`],
        ],
        valasz: `ν = <b>${f(nu)} Hz</b> · T = <b>${f(1 / nu, 3)} s</b>`,
        miert: "1 hertz (Hz) annak a hullámnak a frekvenciája, amely másodpercenként egy teljes rezgést végez. Minél nagyobb a frekvencia, annál rövidebb a periódus.",
      }; },
    ell: p => [{ c: "ν", a: p.N / p.t, e: "Hz" }, { c: "T", a: p.t / p.N, e: "s", tol: .001 }],
  },

  2: {
    tipus: "A hullám sebessége: v = λ · ν",
    alap: { l: 2, nu: 0.5, eset: 0 },
    uj: () => (Math.random() < .5 ? { l: pick([0.5, 1, 1.5, 2, 3, 4]), nu: pick([0.25, 0.5, 1, 2]), eset: 0 } : { l: pick([0.17, 0.34, 0.68, 1.7, 3.4]), nu: 0, eset: 1 }),
    szoveg: p => p.eset === 0
      ? `Egy tavon a szomszédos hullámhegyek távolsága ${f(p.l)} m, a hullám frekvenciája ${f(p.nu)} Hz. Mekkora a periódus és a hullám terjedési sebessége?`
      : `Egy hang hullámhossza a levegőben ${f(p.l)} m. Mekkora a frekvenciája, ha a hang sebessége 340 m/s? Halljuk-e ezt a hangot?`,
    megoldas: p => {
      if (p.eset === 0) { const T = 1 / p.nu, v = p.l * p.nu;
        return {
          lepesek: [
            ["1. Periódus", `<span class="formula">T = 1 / ν = 1 : ${f(p.nu)} = ${f(T)} s</span>`],
            ["2. Sebesség", `Egy periódus alatt a hullám egy hullámhossznyit halad: <span class="formula">v = λ / T = λ · ν = ${f(p.l)} · ${f(p.nu)} = ${f(v)} m/s</span>`],
          ],
          valasz: `T = <b>${f(T)} s</b> · v = <b>${f(v)} m/s</b>`,
          miert: "A hullámhossz két szomszédos hullámhegy távolsága – az az út, amelyet a hullám egy periódus alatt megtesz.",
        }; }
      const nu = 340 / p.l;
      return {
        lepesek: [["1. Frekvencia", `<span class="formula">ν = v / λ = 340 : ${f(p.l)} = ${f(nu)} Hz</span>`], ["2. Halljuk?", "Az ember (gyermekkorban) kb. 20 Hz és 20 000 Hz között hall."]],
        valasz: `ν = <b>${f(nu)} Hz</b> – ${nu >= 20 && nu <= 20000 ? "hallható" : "nem hallható"}`,
        miert: "Minél rövidebb a hullámhossz, annál nagyobb a frekvencia, és annál magasabb a hang.",
      };
    },
    ell: p => p.eset === 0 ? [{ c: "T", a: 1 / p.nu, e: "s" }, { c: "v", a: p.l * p.nu, e: "m/s" }] : [{ c: "ν", a: 340 / p.l, e: "Hz", tol: .5 }],
  },

  3: {
    tipus: "Transzverzális vagy longitudinális?",
    alap: { i: 0 },
    uj: () => ({ i: rnd(0, HULL.length - 1) }),
    szoveg: p => `${HULL[p.i][0]} Transzverzális vagy longitudinális ez a hullám? Indokold!`,
    megoldas: p => ({
      lepesek: [["Elemzés", `A rezgés és a terjedés irányát hasonlítjuk össze: ${HULL[p.i][2]}.`]],
      valasz: `<b>${HULL[p.i][1]}</b> hullám`,
      miert: "Transzverzális hullámban a közeg részecskéi a terjedés irányára merőlegesen, longitudinálisban azzal párhuzamosan rezegnek. A hullám energiát szállít, de anyagot nem.",
    }),
  },

  4: {
    tipus: "A visszhang: milyen messze a fal?",
    alap: { t: 1.2 },
    uj: () => ({ t: pick([0.2, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 3]) }),
    szoveg: p => `${NEV()} a hegyek között kiált, és a visszhangot ${f(p.t)} s múlva hallja. Milyen messze van a visszaverő sziklafal? (A hang sebessége a levegőben 340 m/s.)`,
    megoldas: p => { const d = 340 * p.t / 2;
      return {
        lepesek: [
          ["1. A hang útja", `A hang elmegy a falig, és vissza is jön: az út a távolság kétszerese, 2 · d = v · t = 340 · ${f(p.t)} = ${f(340 * p.t)} m.`],
          ["2. A távolság", `<span class="formula">d = v · t / 2 = ${f(d)} m</span>`],
        ],
        valasz: `d = <b>${f(d)} m</b>`,
        miert: "Ugyanezen az elven működik a halászhajók szonárja és a denevérek, delfinek visszhang alapú tájékozódása (echolokáció). A visszhangot csak akkor halljuk külön, ha a fal elég messze van (kb. 17 m-nél távolabb).",
      }; },
    ell: p => [{ c: "d", a: 340 * p.t / 2, e: "m" }],
  },

  5: {
    tipus: "Villám és mennydörgés",
    alap: { t: 6 },
    uj: () => ({ t: pick([2, 3, 4, 5, 6, 8, 9, 10, 12, 15]) }),
    szoveg: p => `Zivatarban a villám fényét látjuk, és ${p.t} másodperc múlva halljuk a mennydörgést. Milyen messze csapott le a villám? (v<sub>hang</sub> = 340 m/s; a fény szinte azonnal ideér.)`,
    megoldas: p => ({
      lepesek: [
        ["1. Miért késik a hang?", "A fény óriási sebességgel (300 000 km/s) terjed, szinte azonnal ideér; a hang csak 340 m/s-mal."],
        ["2. A távolság", `<span class="formula">d = v · t = 340 · ${p.t} = ${f(340 * p.t)} m ≈ ${f(340 * p.t / 1000, 1)} km</span>`],
      ],
      valasz: `d ≈ <b>${f(340 * p.t)} m</b>`,
      miert: "Gyakorlati szabály: a másodpercek számát 3-mal osztva megkapjuk a távolságot kilométerben.",
    }),
    ell: p => [{ c: "d", a: 340 * p.t, e: "m" }],
  },

  6: {
    tipus: "A hang terjedése különböző közegekben",
    alap: { L: 1700 },
    uj: () => ({ L: pick([340, 680, 1000, 1500, 1700, 2000, 3400]) }),
    szoveg: p => `${NEV()} a ${p.L} m hosszú acél vasúti sín egyik végén a fülét a sínre teszi, a másik végén a barátja kalapáccsal megüti a sínt. Mennyi idő alatt ér el hozzá a hang a sínen át, és mennyi idő alatt a levegőben? (v<sub>acél</sub> ≈ 5000 m/s, v<sub>levegő</sub> = 340 m/s)`,
    megoldas: p => { const t1 = p.L / 5000, t2 = p.L / 340;
      return {
        lepesek: [
          ["1. A sínben", `<span class="formula">t = d / v = ${p.L} : 5000 = ${f(t1, 3)} s</span>`],
          ["2. A levegőben", `<span class="formula">t = ${p.L} : 340 = ${f(t2, 2)} s</span>`],
          ["3. Különbség", `A két ütést ${f(t2 - t1, 2)} s különbséggel hallja.`],
        ],
        valasz: `sínben <b>${f(t1, 3)} s</b> · levegőben <b>${f(t2, 2)} s</b>`,
        miert: "A hang szilárd testekben és folyadékokban gyorsabban terjed, mint a levegőben, mert a részecskéik szorosabban kötődnek egymáshoz. Légüres térben a hang egyáltalán nem terjed.",
      }; },
    ell: p => [{ c: "sín", a: p.L / 5000, e: "s", tol: .002 }, { c: "levegő", a: p.L / 340, e: "s", tol: .01 }],
  },

  7: {
    tipus: "★ A szonár: milyen mély a tenger?",
    alap: { t: 0.8 },
    uj: () => ({ t: pick([0.04, 0.1, 0.2, 0.4, 0.6, 0.8, 1.2, 2]) }),
    szoveg: p => `Egy halászhajó szonárja ultrahang-jelet küld lefelé a vízbe; a tengerfenékről visszavert jel ${f(p.t)} s múlva érkezik vissza. Milyen mély itt a tenger? (A hang sebessége vízben kb. 1500 m/s.)`,
    megoldas: p => { const d = 1500 * p.t / 2;
      return {
        lepesek: [
          ["1. Oda-vissza", `A jel a fenékig megy és vissza: 2 · h = v · t = 1500 · ${f(p.t)} = ${f(1500 * p.t)} m.`],
          ["2. A mélység", `<span class="formula">h = ${f(d)} m</span>`],
        ],
        valasz: `h = <b>${f(d)} m</b>`,
        miert: "A szonár (SOund NAvigation and Ranging) a visszavert hangok alapján méri a távolságot – így találják meg a halrajokat is. Az orvosi ultrahang (ekográf) ugyanezen az elven készít képet a test belsejéről.",
      }; },
    ell: p => [{ c: "h", a: 1500 * p.t / 2, e: "m" }],
  },

  8: {
    tipus: "Hallható hang, infrahang, ultrahang",
    alap: { nu: 30000 },
    uj: () => ({ nu: pick([5, 12, 40, 262, 440, 1000, 3000, 15000, 25000, 40000, 100000, 2000000]) }),
    szoveg: p => `Egy rezgés frekvenciája ${f(p.nu)} Hz. Hallja-e ember? Ha nem, hogyan nevezzük? Mekkora a hullámhossza a levegőben? (v = 340 m/s)`,
    megoldas: p => { const tip = p.nu < 20 ? "infrahang" : p.nu > 20000 ? "ultrahang" : "hallható hang", l = 340 / p.nu;
      return {
        lepesek: [
          ["1. Hallástartomány", "Az emberi fül (gyermekkorban) kb. 20 Hz és 20 000 Hz között hall. Ennél mélyebb az infrahang, magasabb az ultrahang."],
          ["2. Hullámhossz", `<span class="formula">λ = v / ν = 340 : ${f(p.nu)} = ${l < 0.01 ? f(l * 1000, 3) + " mm" : f(l, 3) + " m"}</span>`],
        ],
        valasz: `<b>${tip}</b> · λ ≈ ${l < 0.01 ? f(l * 1000, 3) + " mm" : f(l, 3) + " m"}`,
        miert: "A denevérek, delfinek ultrahanggal tájékozódnak; a kutyasíp hangja a hallástartomány felső határán van. A földrengések infrahangot is keltenek.",
      }; },
    ell: p => [{ c: "λ", a: 340 / p.nu, e: "m", tol: Math.max(340 / p.nu * .01, 1e-6) }],
  },
};
