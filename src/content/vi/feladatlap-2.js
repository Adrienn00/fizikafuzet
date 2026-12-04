/**
 * VI. OSZTÁLY · II. MODUL – A TANÁRNŐ FELADATLAPJA (2026-11-26), SZÓ SZERINT
 * ------------------------------------------------------------------------
 * Forrás: „Fizika VI. osztály – II. modul · Feladatlap” (a tanárnő PDF-je, 32 feladat, „Jó tudni!” dobozokkal).
 * Ez a modul feladatlapja (a „Feladatlap” gomb mögött); a Claude által készített feladatok az órákon vannak.
 * A „*” jelű (szorgalmi) feladatok csillaggal jelennek meg. A megoldókulcs a tanárnőé (lásd a fájl végén),
 * és a diákok is látják.
 * A feladatok belső azonosítója 201–232 (hogy ne ütközzön a modul feladatmotorjaival), a látható sorszám (no) 1–32.
 */
import { graph } from "../../tasks/_helpers.js";

const tabla = (fej, sorok) => `<div class="table-wrap"><table>${fej ? `<tr>${fej.map(h => `<th>${h}</th>`).join("")}</tr>` : ""}${sorok.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
const abra = svg => `<div class="figure">${svg}</div>`;
const F = (no, t, key, o = {}) => ({ n: 200 + no, no: String(no), t, key, ...o });
const box = (title, ...items) => ({ k: "box", title, items });

const G13 = graph({ series: [{ pts: [[0, 0], [5, 100]], color: "#1f4e79" }], tmax: 5, dmax: 100, tStep: 1, dStep: 20 });
const G14 = graph({ series: [{ pts: [[0, 0], [6, 60]], color: "#1f4e79", label: "1" }, { pts: [[0, 0], [6, 30]], color: "#c0392b", label: "2" }], tmax: 6, dmax: 60, tStep: 1, dStep: 10 });
const G16 = graph({ series: [{ pts: [[0, 0], [3, 15], [5, 15], [8, 30]], color: "#1f4e79" }], tmax: 8, dmax: 30, tStep: 1, dStep: 5 });

export const FELADATLAP_VI_2 = [
  { title: "A) Mozgás és nyugalom", tasks: [
    F(1, "Egészítsd ki a mondatokat!<br>Azt a testet, amelyhez képest egy másik test helyzetét megadjuk, __________________ testnek nevezzük. Az a test, amely egy másik testhez képest változtatja a helyzetét, ______________ test. A pontos helyzet megadásához meg kell adni: a _____________ testet, az ___________ és a ______________.",
      "viszonyítási · mozgó · viszonyítási testet, az irányt és a távolságot"),
    F(2, "Húzd alá egy vonallal a <b>viszonyítási testet</b>, két vonallal az <b>irányt</b>!<ul><li>A csillár az asztal fölött 2 m-re lóg.</li><li>Bögöz Székelyudvarhelytől nyugatra 12 km-re van.</li><li>Az autó a jelzőlámpától balra 2 m-re állt meg.</li><li>Mónika 3 m-re Csaba mögött ül.</li></ul>",
      "viszonyítási test / irány: asztal / fölött · Székelyudvarhely / nyugatra · jelzőlámpa / balra · Csaba / mögött"),
    F(3, "Egy vonat egyenletesen halad. Mozog-e a csomagtartón levő bőrönd? Válaszolj: <b>mozog</b> vagy <b>nyugalomban van</b>?<ul><li>a) a vonathoz</li><li>b) a sínekhez</li><li>c) a vele párhuzamosan, ugyanakkora sebességgel haladó másik vonathoz</li><li>d) a sínek mellett álló jelzőoszlophoz</li></ul>",
      "a) nyugalomban van · b) mozog · c) nyugalomban van · d) mozog"),
    F(4, "Rajzolj a füzetedbe egy koordinátarendszert (mindkét tengelyen 0-tól 8 cm-ig), és jelöld be a pontokat: <b>K(4, 6)</b>, <b>S(6, 4)</b>, <b>F(7, 2)</b>, <b>A(2, 5)</b>! Milyen messze van az F pont az y tengelytől?",
      "Az F pont az y tengelytől 7 cm-re van (az x koordinátája)."),
    F(5, "Egyenes vagy görbe vonalú a pálya? Készíts a füzetedbe egy kétoszlopos táblázatot, és írd a betűjeleket a megfelelő oszlopba!<br>a) a lift mozgása · b) az eldobott labda · c) a körhinta ülése · d) a leejtett kő · e) a kanyarodó autó",
      "egyenes: a), d) · görbe: b), c), e)"),
  ], tips: [box("★ Jó tudni!", "A mozgás és a nyugalom viszonylagos: miközben te nyugodtan ülsz a padban, a Földdel együtt körülbelül <b>30 km-t</b> teszel meg <b>másodpercenként</b> a Nap körül!")] },
  { title: "B) A sebesség", tasks: [
    F(6, "Alakítsd át a sebességeket a minta alapján! <i>Minta: 72 km/h = 72 · 1000 m / 3600 s = 20 m/s</i>" + tabla(["km/h → m/s", "", "m/s → km/h", ""], [["a) 36 km/h =", "______ m/s", "e) 10 m/s =", "______ km/h"], ["b) 108 km/h =", "______ m/s", "f) 25 m/s =", "______ km/h"], ["c) 54 km/h =", "______ m/s", "g) 5 m/s =", "______ km/h"], ["d) 90 km/h =", "______ m/s", "h) 30 m/s =", "______ km/h"]]),
      "a) 10 m/s · b) 30 m/s · c) 15 m/s · d) 25 m/s · e) 36 km/h · f) 90 km/h · g) 18 km/h · h) 108 km/h"),
    F(7, "Áron 3 km-t fél óra alatt tesz meg. Teréz ugyanezt a távot 900 s alatt futja be. Kinek nagyobb az átlagsebessége? Számolással indokold!",
      "Áron: 3 km / 0,5 h = 6 km/h (≈ 1,67 m/s); Teréz: 3000 m / 900 s ≈ 3,33 m/s = 12 km/h → Teréznek nagyobb."),
    F(8, "Egy személyautó 90 km/h sebességgel halad.<br>a) Hány kilométert tesz meg óránként? b) Hány métert tesz meg másodpercenként? c) Hány métert tesz meg percenként?",
      "a) 90 km · b) 25 m (90 km/h = 25 m/s) · c) 1500 m"),
    F(9, "Kovács úr reggel 4 óra 5 perckor indul Kolozsvárról, és 4 óra 30 perckor ér Tordára. A távolság 35 km. Mekkora az autó átlagsebessége m/s-ban?",
      "Δt = 25 perc = 1500 s; v = 35 000 m / 1500 s ≈ 23,3 m/s (= 84 km/h)"),
    F(10, "Mennyi idő alatt tesz meg 540 km-t egy autó, amelynek átlagsebessége 108 km/h?", "Δt = d / v = 540 km : 108 km/h = 5 h"),
    F(11, "Egy csiga 0,072 km-t 20 óra alatt tett meg. Számítsd ki a csiga átlagsebességét m/s-ban! Hány milliméter ez másodpercenként?",
      "d = 72 m, Δt = 20 h = 72 000 s; v = 72 / 72 000 = 0,001 m/s = 1 mm/s"),
    F(12, "Usain Bolt 2009-ben a 100 m-es síkfutást 9,58 s alatt futotta le. Számítsd ki az átlagsebességét m/s-ban és km/h-ban!",
      "v = 100 m / 9,58 s ≈ 10,44 m/s ≈ 37,6 km/h", { csillag: true }),
  ], tips: [box("★ Jó tudni!", "A tengeri hajók sebességét <b>csomóban</b> mérik: 1 csomó = 1 tengeri mérföld óránként = <b>1,852 km/h</b>.", "A hang a levegőben kb. <b>340 m/s</b>, a fény kb. <b>300 000 km/s</b> sebességgel terjed. Ezért látjuk előbb a villámot, és csak utána halljuk a mennydörgést.")] },
  { title: "C) Az egyenletes mozgás és a grafikonok", tasks: [
    F(13, "Olvasd le a grafikonról!" + abra(G13) + "Egy test egyenes vonalú egyenletes mozgását mutatja a grafikon. Válaszolj!<br>a) Hány métert tesz meg a test 1 s alatt? _______<br>b) Mekkora a test sebessége? _______<br>c) Hány métert tesz meg 4 s alatt? _______<br>d) Mennyi idő alatt tesz meg 70 m-t? _______<br>e) Mekkora utat fut be a 3. és az 5. másodperc között? _______",
      "a) 20 m · b) 20 m/s · c) 80 m · d) 3,5 s · e) 40 m"),
    F(14, "Hasonlítsd össze a két mozgást!" + abra(G14) + "Az ábra két test mozgását mutatja.<br>a) Melyik test gyorsabb? Honnan látod?<br>b) v<sub>1</sub> = _______ m/s, v<sub>2</sub> = _______ m/s<br>c) Milyen messze van egymástól a két test a 4. másodpercben? _______",
      "a) az 1. test – meredekebb a grafikonja · b) v₁ = 10 m/s, v₂ = 5 m/s · c) 40 m − 20 m = 20 m"),
    F(15, "Egy Wartburg és egy Opel egyenes úton egymás után halad. A Wartburgnak 20 m előnye van, és 15 m/s sebességgel halad. Az Opel 20 m/s sebességgel üldözi. Másold le és töltsd ki a táblázatot, ábrázold a két mozgást egy grafikonon a füzetedben, és olvasd le, mikor és hol éri utol az Opel a Wartburgot!" + tabla(["t (s)", "0", "1", "2", "3", "4"], [["d Wartburg (m)", "20", "", "", "", ""], ["d Opel (m)", "0", "", "", "", ""]]),
      "Wartburg: 20, 35, 50, 65, 80 m · Opel: 0, 20, 40, 60, 80 m → a 4. másodpercben, 80 m-nél éri utol."),
    F(16, "Egy kerékpáros mozgását mutatja a grafikon." + abra(G16) + "a) Jellemezd a mozgást az OA, AB és BC szakaszon!<br>b) Számítsd ki a sebességet az OA és a BC szakaszon!<br>c) *Mekkora a teljes útra vett átlagsebesség? _______",
      "a) OA: egyenletes mozgás; AB: áll (2 s); BC: újra egyenletes mozgás · b) OA: 15 m / 3 s = 5 m/s; BC: 15 m / 3 s = 5 m/s · c) 30 m / 8 s = 3,75 m/s"),
  ], tips: [box("★ Jó tudni!", "Egy grafikon „beszél”: a <b>meredekebb</b> egyenes gyorsabb mozgást jelent, a <b>vízszintes</b> szakasz pedig azt, hogy a test éppen áll. Egy pillantással többet elárul, mint egy hosszú táblázat!")] },
  { title: "D) Tehetetlenség és tömeg", tasks: [
    F(17, "Mi történik az utasokkal? Egészítsd ki!<br>a) Ha a busz hirtelen elindul, az utasok _____________ dőlnek.<br>b) Ha a busz hirtelen fékez, az utasok _____________ dőlnek.<br>c) Ha a busz hirtelen balra kanyarodik, az utasok _____________ felé nyomódnak.<br>d) Ha a pohárra tett papírlapot hirtelen kirántjuk, a rajta levő pénzérme ____________________.<br>Miért? Melyik testtulajdonság magyarázza ezeket?",
      "a) hátra · b) előre · c) jobbra (a kanyar külső oldala felé) · d) beleesik a pohárba · a tehetetlenség"),
    F(18, "Melyiket nehezebb elindítani és megállítani: a megrakott vagy az üres szekeret? Miért?", "A megrakottat, mert nagyobb a tömege, tehát nagyobb a tehetetlensége."),
    F(19, "Alakítsd át kilogrammba!" + tabla(null, [["a) 3 t =", "______ kg", "f) 678 dkg =", "______ kg"], ["b) 2,5 t =", "______ kg", "g) 5000 g =", "______ kg"], ["c) 7 q =", "______ kg", "h) 450 g =", "______ kg"], ["d) 0,05 q =", "______ kg", "i) 9875,5 g =", "______ kg"], ["e) 200 dkg =", "______ kg", "j) 3 520 000 mg =", "______ kg"]]),
      "a) 3000 · b) 2500 · c) 700 · d) 5 · e) 2 · f) 6,78 · g) 5 · h) 0,45 · i) 9,8755 · j) 3,52 kg"),
    F(20, "Állítsd növekvő sorrendbe a halakat tömegük szerint: csuka – 4 kg, harcsa – 0,3 t, kárász – 700 g, angolna – 25 dkg!", "angolna (0,25 kg) < kárász (0,7 kg) < csuka (4 kg) < harcsa (300 kg)"),
    F(21, "Egy egyszerű torta elkészítéséhez 18 dkg darált dió, 34 dkg porcukor és 6 tojás kell. A nyersanyagok együttes tömege 0,88 kg. Mennyi egy tojás tömege grammban?", "880 g − 180 g − 340 g = 360 g a 6 tojás → egy tojás 60 g"),
    F(22, "A kétkarú mérleg egyensúlyban van. Az egyik tányéron a test, a másikon ezek a mérősúlyok: 500 g, 200 g, 100 g, 20 g, 10 g. Mekkora a test tömege grammban és kilogrammban?", "830 g = 0,83 kg"),
  ], tips: [box("★ Jó tudni!", "A <b>biztonsági öv</b> azért életmentő, mert hirtelen fékezéskor a testünk a tehetetlensége miatt tovább mozogna előre. Az öv ezt a mozgást állítja meg.", "1889 és 2019 között a kilogrammot egy Párizs melletti Sèvres-ben őrzött <b>platina-irídium henger</b> tömege határozta meg. 2019 óta egy természeti állandó alapján definiálják.")] },
  { title: "E) A sűrűség", tasks: [
    F(23, "Mit jelentenek a következő adatok? Fogalmazd meg a minta alapján! <i>Minta: ρ<sub>acél</sub> = 7900 kg/m³ – 1 m³ acél tömege 7900 kg.</i><br>a) ρ<sub>olaj</sub> = 900 kg/m³ –<br>b) ρ<sub>ólom</sub> = 11,3 g/cm³ –",
      "a) 1 m³ olaj tömege 900 kg · b) 1 cm³ ólom tömege 11,3 g"),
    F(24, "Alakítsd át a sűrűségeket! <i>(1 g/cm³ = 1000 kg/m³)</i>" + tabla(null, [["a) 2,7 g/cm³ =", "______ kg/m³", "d) 7800 kg/m³ =", "______ g/cm³"], ["b) 0,9 g/cm³ =", "______ kg/m³", "e) 1030 kg/m³ =", "______ g/cm³"], ["c) 13,6 g/cm³ =", "______ kg/m³", "f) 500 kg/m³ =", "______ g/cm³"]]),
      "a) 2700 · b) 900 · c) 13 600 kg/m³ · d) 7,8 · e) 1,03 · f) 0,5 g/cm³"),
    F(25, "Egy téglatest élei 5 cm, 4 cm és 2 cm, tömege 108 g. Számítsd ki a sűrűségét! A sűrűségtáblázat alapján milyen anyagból készülhetett?", "V = 5 · 4 · 2 = 40 cm³; ρ = 108 / 40 = 2,7 g/cm³ = 2700 kg/m³ → alumínium"),
    F(26, "Egy csavar tömege 78 g. A mérőhengerben levő víz térfogata 50 cm³, a csavar belemerítése után 60 cm³. Mekkora a csavar térfogata és sűrűsége? Milyen anyagból készülhetett?", "V = 60 − 50 = 10 cm³; ρ = 78 / 10 = 7,8 g/cm³ = 7800 kg/m³ → vas (acél)"),
    F(27, "Egy tejszállító autó tartályában 4,3 m³ tej van. A tej sűrűsége 1030 kg/m³. Mekkora a tartályban levő tej tömege?", "m = ρ · V = 1030 · 4,3 = 4429 kg"),
    F(28, "Mekkora a térfogata 3 tonna vasnak? (ρ<sub>vas</sub> = 7800 kg/m³)", "V = m / ρ = 3000 / 7800 ≈ 0,385 m³"),
    F(29, "Hasonlítsd össze! a) Mekkora 1 m³ víz és 1 m³ jég tömege? (ρ<sub>víz</sub> = 1000 kg/m³, ρ<sub>jég</sub> = 900 kg/m³) b) Melyiknek nagyobb a térfogata: 1 kg víznek vagy 1 kg jégnek?",
      "a) 1000 kg, illetve 900 kg · b) az 1 kg jégnek (kb. 1,11 dm³, a vízé 1 dm³)"),
    F(30, "Belefér-e 2 kg étolaj egy 2 literes flakonba? (ρ<sub>olaj</sub> = 900 kg/m³, 1 liter = 1 dm³) Ha nem, legfeljebb hány kg olaj fér bele?",
      "2 dm³ = 0,002 m³; m = 900 · 0,002 = 1,8 kg < 2 kg → nem fér bele; legfeljebb 1,8 kg", { csillag: true }),
  ], tips: [box("★ Jó tudni!", "A legkisebb sűrűségű fém a <b>lítium</b> (530 kg/m³): úszik a vízen! A legnagyobb sűrűségű az <b>ozmium</b>: egy literes darabja több mint 22 kg.", "A Holt-tenger vize annyi sót tartalmaz, és olyan sűrű, hogy az ember úszás nélkül, a hátán fekve is lebeg a felszínén."),
    box("★ Jó tudni!", "A víz megfagyáskor kitágul (térfogata kb. egytizedével nő), ezért kisebb a jég sűrűsége, mint a vízé. Ezért úszik a jég a vízen, és ezért repedhet szét télen a vízzel teli üveg vagy vízcső.")] },
  { title: "F) A kölcsönhatás", tasks: [
    F(31, "Statikus (S) vagy dinamikus (D) a kölcsönhatás hatása? Van, ahol mindkettő igaz.<ul><li>a) A rugó megnyúlik, ha súlyt akasztunk rá.</li><li>b) A rúgás után a labda elindul.</li><li>c) A gyurmagolyó belapul, ha az asztalhoz nyomjuk.</li><li>d) A kerékpáros fékez, és megáll.</li><li>e) A labda a falnak ütközik: behorpad, majd visszapattan.</li></ul>",
      "a) S · b) D · c) S · d) D · e) S és D"),
    F(32, "Nevezz meg két olyan kölcsönhatást, amely érintkezés nélkül jön létre!", "Pl. a mágnes vonzza a vasat; a Föld vonzza a testeket (gravitáció); a megdörzsölt vonalzó vonzza a papírdarabkákat (elektromos)."),
  ] },
];

/* ---------- A TANÁRNŐ MEGOLDÓKULCSA (2026-12-03), szó szerint, feladatonként alpontokra bontva ----------
   Forrás: „Fizika VI. osztály · II. modul · Megoldókulcs” (PDF). A tanárnő kérésére a DIÁKOK IS látják
   (kulcsNyilt: true → a feladat alatt lenyitható „Megoldás” doboz). A számítások eredményei kerekítve szerepelnek. */
const sorok = (...r) => r.join("<br>");
const KULCS = {
  1: sorok("viszonyítási;", "mozgó;", "viszonyítási testet, irányt, távolságot."),
  2: sorok("<b>Viszonyítási test:</b> asztal, Székelyudvarhely, jelzőlámpa, Csaba.", "<b>Irány:</b> fölött, nyugatra, balra, mögött."),
  3: sorok("a) A vonathoz: nyugalomban van;", "b) a sínekhez: mozog;", "c) a párhuzamosan, ugyanakkora sebességgel haladó vonathoz: nyugalomban van;", "d) a jelzőoszlophoz: mozog."),
  4: sorok("A pontok berajzolása;", "az F pont 7 cm-re van az y tengelytől (és 2 cm-re az x tengelytől)."),
  5: sorok("<b>Egyenes:</b> a) lift, d) leejtett kő.", "<b>Görbe:</b> b) eldobott labda, c) körhinta, e) kanyarodó autó."),
  6: sorok("a) 10 m/s", "b) 30 m/s", "c) 15 m/s", "d) 25 m/s", "e) 36 km/h", "f) 90 km/h", "g) 18 km/h", "h) 108 km/h"),
  7: sorok("Áron: v = 3000 m / 1800 s ≈ 1,67 m/s (6 km/h).", "Teréz: v = 3000 m / 900 s ≈ 3,33 m/s (12 km/h).", "Teréznek kétszer akkora, mert ugyanazt a távot fele annyi idő alatt teszi meg."),
  8: sorok("a) 90 km", "b) 90 : 3,6 = 25 m", "c) 25 m · 60 = 1500 m (1,5 km)"),
  9: sorok("Δt = 25 perc = 1500 s;", "d = 35 km = 35 000 m;", "v = 35 000 m / 1500 s ≈ 23,33 m/s (84 km/h)."),
  10: "Δt = d / v = 540 km / 108 km/h = 5 óra.",
  11: sorok("d = 72 m;", "Δt = 20 · 3600 s = 72 000 s;", "v = 72 m / 72 000 s = 0,001 m/s = 1 mm/s."),
  12: sorok("v = 100 m / 9,58 s ≈ 10,44 m/s;", "10,44 · 3,6 ≈ 37,6 km/h."),
  13: sorok("a) 20 m", "b) 20 m/s", "c) 80 m", "d) 3,5 s", "e) 100 m − 60 m = 40 m"),
  14: sorok("a) Az 1-es, mert meredekebb az egyenese.", "b) v₁ = 60 m / 6 s = 10 m/s; v₂ = 30 m / 6 s = 5 m/s.", "c) 4 s-nál: 40 m és 20 m, a távolság 20 m."),
  15: sorok("Wartburg: 20, 35, 50, 65, 80 m.", "Opel: 0, 20, 40, 60, 80 m.", "Az Opel a 4. másodpercben éri utol, az indulási helyétől 80 m-re (a két egyenes metszéspontja)."),
  16: sorok("OA: egyenletes mozgás, v = 15 m / 3 s = 5 m/s.", "AB: nyugalom (2 s-ig áll), v = 0.", "BC: egyenletes mozgás, v = 15 m / 3 s = 5 m/s.", "Átlagsebesség: 30 m / 8 s = 3,75 m/s."),
  17: sorok("a) hátra", "b) előre", "c) jobbra, a kanyar külső oldala felé", "d) a pohárba esik.", "Oka: a tehetetlenség."),
  18: "A megrakottat, mert nagyobb a tömege, így nagyobb a tehetetlensége.",
  19: sorok("a) 3000", "b) 2500", "c) 700", "d) 5", "e) 2", "f) 6,78", "g) 5", "h) 0,45", "i) 9,8755", "j) 3,52 (kg)"),
  20: "angolna (0,25 kg) < kárász (0,7 kg) < csuka (4 kg) < harcsa (300 kg).",
  21: sorok("Dió + cukor = 18 dkg + 34 dkg = 52 dkg = 520 g.", "Tojások: 880 g − 520 g = 360 g.", "Egy tojás: 360 g : 6 = 60 g."),
  22: "500 + 200 + 100 + 20 + 10 = 830 g = 0,83 kg.",
  23: sorok("a) 1 m³ olaj tömege 900 kg.", "b) 1 cm³ ólom tömege 11,3 g."),
  24: sorok("a) 2700", "b) 900", "c) 13 600 kg/m³", "d) 7,8", "e) 1,03", "f) 0,5 g/cm³"),
  25: sorok("V = 5 · 4 · 2 = 40 cm³;", "ρ = 108 g / 40 cm³ = 2,7 g/cm³ (2700 kg/m³) → alumínium."),
  26: sorok("V = 60 − 50 = 10 cm³;", "ρ = 78 g / 10 cm³ = 7,8 g/cm³ → vas (acél)."),
  27: "m = ρ · V = 1030 kg/m³ · 4,3 m³ = 4429 kg ≈ 4,43 t.",
  28: "V = m / ρ = 3000 kg / 7800 kg/m³ ≈ 0,38 m³.",
  29: sorok("a) 1 m³ víz: 1000 kg; 1 m³ jég: 900 kg.", "b) 1 kg jégnek nagyobb (víz: 1 dm³, jég: 1 kg : 0,9 kg/dm³ ≈ 1,11 dm³)."),
  30: sorok("ρ = 900 kg/m³ = 0,9 kg/dm³;", "2 kg olaj térfogata: 2 : 0,9 ≈ 2,22 dm³ = 2,22 l > 2 l, tehát nem fér bele.", "Legfeljebb 2 l · 0,9 kg/l = 1,8 kg fér bele."),
  31: sorok("a) S", "b) D", "c) S", "d) D", "e) S és D"),
  32: "Pl. mágnes és vasszög vonzása; a Föld vonzza a leeső almát; két mágnes taszítja egymást; a megdörzsölt léggömb magához vonzza a hajszálakat.",
};
FELADATLAP_VI_2.forEach(s => s.tasks.forEach(t => { if (KULCS[t.no]) { t.key = KULCS[t.no]; t.kulcsNyilt = true; } }));
