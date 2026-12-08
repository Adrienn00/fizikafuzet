/**
 * VI. osztály · I. modul – 8–14. óra (terület, térfogat, időtartam, mérési hibák, labor, feladatmegoldás, felmérő).
 * Forrás: a hivatalos VI. osztályos tankönyv 1. tanulási egysége (Minisztérium, Litera 2023) és a tanterv – saját szöveggel.
 */
import { TK, q } from "./modul-1-a.js";

const MMPAPIR = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12">
  ${Array.from({ length: 33 }, (_, i) => `<line x1="${10 + i * 9.4}" y1="10" x2="${10 + i * 9.4}" y2="170" stroke="#e7a08f" stroke-width="${i % 5 ? .5 : 1.2}"/>`).join("")}
  ${Array.from({ length: 18 }, (_, i) => `<line x1="10" y1="${10 + i * 9.4}" x2="310" y2="${10 + i * 9.4}" stroke="#e7a08f" stroke-width="${i % 5 ? .5 : 1.2}"/>`).join("")}
  <path d="M60 140 C 40 90, 90 40, 170 30 C 250 25, 280 80, 250 120 C 220 160, 120 170, 60 140 Z" fill="#7fbf6a" fill-opacity=".45" stroke="#2f6b2a" stroke-width="2.5"/>
  <text x="160" y="190" text-anchor="middle" fill="#333">falevél milliméterpapíron – a négyzeteket számoljuk</text></svg>`;

export default [
  /* ------------------------------------------------------------ 8 */
  {
    n: 8, cim: "A terület mérése és közvetett meghatározása",
    tanterv: "A terület közvetlen mérése és közvetett meghatározása",
    cel: ["megmérni egy felület területét négyzetek számlálásával", "kiszámítani a téglalap, a négyzet és a háromszög területét", "átváltani a területegységeket"],
    szoveg: `## A terület

Egy felület **területének** jele **S** (vagy T), SI-mértékegysége a **négyzetméter (m²)** – egy 1 m oldalú négyzet területe.

| m² | dm² | cm² | mm² |
| 1 m² = 100 dm² | 1 dm² = 100 cm² | 1 cm² = 100 mm² | |

**Miért 100?** 1 dm = 10 cm, így egy 1 dm oldalú négyzetbe 10 · 10 = 100 darab 1 cm-es négyzet fér. A területegységek lépcsőjén ezért minden lépcsőfok **100-szoros**.

## Közvetlen mérés

A területet **közvetlenül** úgy mérjük, hogy megszámoljuk, hány területegység (négyzet) fér rá. Erre jó a **milliméterpapír**: rárajzoljuk a felület körvonalát, és megszámoljuk a belsejébe eső négyzeteket – előbb a nagyobbakat (1 cm² = 100 mm²), majd a széleken a kisebbeket.

[[abra:mmpapir]]

## Közvetett meghatározás

Szabályos alakzatnál nem kell négyzeteket számolni: megmérjük az **oldalakat**, és a területet **kiszámítjuk**. Ez a **közvetett** meghatározás.

| Alakzat | Terület |
| téglalap (a, b oldalak) | S = a · b |
| négyzet (a oldal) | S = a · a = a² |
| háromszög (a oldal, m magasság) | S = a · m / 2 |

A háromszög területe azért a téglalapé fele, mert a háromszöget kiegészítve egy téglalapot kapunk, amelyből a háromszög éppen a felét foglalja el.

:::figyelj Vigyázz!
Szorzás előtt mindkét oldal **ugyanabban az egységben** legyen! 1,2 m és 80 cm szorzatánál előbb: 80 cm = 0,8 m.
:::`,
    abrak: { mmpapir: MMPAPIR },
    jegyezd: ["A terület jele S, SI-egysége m².", "Területegységek: m² → dm² → cm² → mm², a váltószám 100.", "Közvetlen mérés: négyzetek számlálása; közvetett: S = a · b (téglalap), S = a · m / 2 (háromszög)."],
    magyarazat: "meres", kiserletezok: ["koord"],
    gyakorlo: ["terulet-atvaltas", "terulet-teglalap"],
    teszt: { cim: "A terület", kerdesek: [
      q("Mi a terület SI-mértékegysége?", ["m²", "m", "m³", "cm"], 0),
      q("Mennyi 1 dm² cm²-ben?", ["100 cm²", "10 cm²", "1000 cm²", "1 cm²"], 0),
      q("Egy téglalap oldalai 6 cm és 4 cm. Mekkora a területe?", ["24 cm²", "20 cm²", "10 cm²", "24 cm"], 0),
      q("Mi a közvetett meghatározás?", ["a terület kiszámítása megmért hosszúságokból", "négyzetek számlálása", "szemre becslés", "a felület lerajzolása"], 0),
      q("Egy háromszög oldala 10 cm, a hozzá tartozó magassága 6 cm. Mekkora a területe?", ["30 cm²", "60 cm²", "16 cm²", "36 cm²"], 0),
    ] },
    feladatok: [13, 14, 7],
    kidolgozott: [
      { cim: "háromszög területe, átváltással", feladat: "Egy háromszög alakú vitorla egyik oldala 12 dm, a hozzá tartozó magasság 7 dm. Mekkora a vitorla területe dm²-ben és m²-ben?",
        megoldas: "A háromszöget egy 12 dm × 7 dm-es téglalapból vághatjuk ki, és ennek éppen a fele:\n\nS = a · m / 2 = 12 dm · 7 dm / 2 = 84 dm² / 2 = **42 dm²**.\n\nm²-be váltva egy lépcsőfokot lépünk felfelé, tehát 100-zal osztunk: 42 dm² = **0,42 m²**." },
    ],
    kiserletek: [
      {
        cim: "A téglalap területe kétféleképpen",
        kerdes: "Ugyanannyit kapunk-e, ha négyzeteket számolunk, mint ha a két oldalt összeszorozzuk?",
        eszkozok: ["egy kartonból kivágott téglalap (pl. 7 cm × 4,5 cm)", "milliméterpapír", "vonalzó", "ceruza"],
        menet: ["**Közvetlen mérés:** tegyétek a téglalapot a milliméterpapírra, rajzoljátok körül, és számoljátok meg a belsejébe eső 1 cm²-es négyzeteket, majd a maradék részt a kisebb négyzetekkel.", "Ismételjétek meg úgy, hogy a téglalapot elforgatva (ferdén) teszitek a papírra.", "**Közvetett meghatározás:** vonalzóval mérjétek meg a téglalap hosszát és szélességét, és számítsátok ki: S = a · b.", "Hasonlítsátok össze az eredményeket."],
        figyeld: ["Ugyanannyit kaptatok a két módszerrel?", "Melyik módszer gyorsabb? Melyik a pontosabb ferde helyzetben?"],
        tablazat: { fej: ["Módszer", "Eredmény (cm²)"], sorok: 3, megj: "1. sor: négyzetszámlálás · 2. sor: elforgatva · 3. sor: S = a · b" },
        kovetkeztetes: "A két módszer (közel) ugyanazt adja. Szabályos alakzatnál a **közvetett** meghatározás (S = a · b) gyorsabb és pontosabb; a négyzetszámlálás akkor jó, ha a felület szabálytalan. A kis eltérés oka a széleken levő, csak részben lefedett négyzetek becslése.",
        forras: TK + ", 23. o.",
      },
      {
        cim: "Mekkora egy falevél területe?",
        kerdes: "Hogyan mérhetjük meg egy szabálytalan felület területét?",
        eszkozok: ["egy falevél", "milliméterpapír", "hegyes ceruza"],
        menet: ["Tegyétek a levelet a milliméterpapírra, és ceruzával rajzoljátok körül.", "Számoljátok meg a körvonalon belüli teljes 100 mm²-es (1 cm × 1 cm) négyzeteket (N₁).", "A maradék részen számoljátok meg a teljes 25 mm²-es (5 mm × 5 mm) négyzeteket (N₂).", "Végül a széleken az 1 mm²-es négyzeteket (N₃).", "Számítsátok ki: S = N₁ · 100 mm² + N₂ · 25 mm² + N₃ · 1 mm²."],
        figyeld: ["Melyik négyzetekből van a legtöbb?", "Hogyan döntöttétek el a körvonal által kettévágott négyzeteket?"],
        tablazat: { fej: ["Sorsz.", "N₁ (· 100 mm²)", "N₂ (· 25 mm²)", "N₃ (· 1 mm²)", "S (mm²)"], sorok: 3 },
        kovetkeztetes: "A szabálytalan felület területét **közvetlenül**, a területegységek megszámlálásával mérjük. Minél kisebb négyzetekkel töltjük ki a széleket, annál pontosabb az eredmény. Egy átlagos falevél területe néhány ezer mm² (néhányszor tíz cm²).",
        forras: TK + ", 24. o.",
      },
    ],
  },

  /* ------------------------------------------------------------ 9 */
  {
    n: 9, cim: "A térfogat mérése és közvetett meghatározása",
    tanterv: "A térfogat közvetlen mérése és közvetett meghatározása",
    cel: ["megmérni a folyadék térfogatát mérőhengerrel", "megmérni egy szabálytalan szilárd test térfogatát vízkiszorítással", "kiszámítani a téglatest és a kocka térfogatát, és átváltani a térfogategységeket"],
    szoveg: `## A térfogat

A **térfogat** megmutatja, mekkora helyet foglal el egy test a térben. Jele **V**, SI-mértékegysége a **köbméter (m³)** – egy 1 m élű kocka térfogata.

| m³ | dm³ = liter | cm³ = milliliter | mm³ |
| 1 m³ = 1000 dm³ | 1 dm³ = 1000 cm³ | 1 cm³ = 1000 mm³ | |

A térfogategységek lépcsőjén minden fok **1000-szeres** (1 dm élű kockában 10 · 10 · 10 = 1000 darab 1 cm-es kocka van).

A folyadékok térfogatát gyakran **literben (l)** és **milliliterben (ml)** adjuk meg: **1 l = 1 dm³**, **1 ml = 1 cm³**. Egy nagy tejesdoboz 1 liter, egy kávéskanál kb. 5 ml.

## A folyadék térfogata: mérőhenger

A folyadék térfogatát **mérőhengerrel** (mérőpohárral) mérjük **közvetlenül**. A mérőhengert vízszintes asztalra tesszük, és a vízszintet **szemmagasságból** olvassuk le: a víz felszíne a henger falánál kissé felhajlik, ezért a görbület **alját** nézzük.

## Szabálytalan szilárd test: vízkiszorítás

Egy kavics térfogatát nem tudjuk képlettel kiszámítani. Ilyenkor a mérőhengerbe vizet töltünk (V₁), belemerítjük a testet, és leolvassuk az új vízszintet (V₂). A test pontosan annyi vizet szorít ki, amekkora a saját térfogata:

$$ V = V<sub>2</sub> − V<sub>1</sub> $$

## Szabályos test: közvetett meghatározás

| Test | Térfogat |
| téglatest (a, b, c élek) | V = a · b · c |
| kocka (a él) | V = a · a · a = a³ |

:::tudd Jó tudni!
Nagyon kicsi testeknél (egy cseresznye, egy babszem) sok darabot merítünk egyszerre a vízbe, és a vízszint emelkedését elosztjuk a darabszámmal: v = ΔV / N.
:::`,
    jegyezd: ["A térfogat jele V, SI-egysége m³; 1 l = 1 dm³, 1 ml = 1 cm³.", "Térfogategységek: a váltószám 1000.", "Folyadék: mérőhenger; szabálytalan test: V = V₂ − V₁; téglatest: V = a · b · c."],
    magyarazat: "meres", kiserletezok: ["skala-henger"],
    gyakorlo: ["terfogat-atvaltas", "terfogat-teglatest", "terfogat-merohenger"],
    teszt: { cim: "A térfogat", kerdesek: [
      q("Mi a térfogat SI-mértékegysége?", ["m³", "m²", "liter", "kg"], 0),
      q("Mennyi 1 liter cm³-ben?", ["1000 cm³", "100 cm³", "10 cm³", "1 cm³"], 0),
      q("A mérőhengerben 40 cm³ víz van, egy kavicsot beletéve 55 cm³. Mekkora a kavics térfogata?", ["15 cm³", "55 cm³", "95 cm³", "40 cm³"], 0),
      q("Mekkora egy 3 cm élű kocka térfogata?", ["27 cm³", "9 cm³", "12 cm³", "18 cm³"], 0),
      q("Hogyan olvassuk le a mérőhengert?", ["szemmagasságból, a vízfelszín görbületének alját", "felülről, ferdén", "a henger tetejét", "alulról"], 0),
    ] },
    feladatok: [15, 16, 8],
    kiserletek: [
      {
        cim: "A kocka térfogata kétféleképpen",
        kerdes: "Ugyanannyit ad-e a mérőhengeres mérés és a V = a³ képlet?",
        eszkozok: ["egy kis kocka (pl. dobókocka vagy fakocka nehezékkel, hogy elmerüljön)", "két egyforma mérőhenger (vagy egy mérőhenger és egy pohár)", "víz", "vonalzó"],
        menet: ["**Közvetlen mérés:** töltsetek vizet az egyik mérőhengerbe, és olvassátok le a térfogatát (V₁).", "Merítsétek bele a kockát, és olvassátok le az új vízszintet (V₂). A kocka térfogata: V = V₂ − V₁.", "**Közvetett meghatározás:** vonalzóval mérjétek meg a kocka élét (a), és számítsátok ki: V = a · a · a.", "Hasonlítsátok össze a két eredményt."],
        figyeld: ["Mennyire egyezik a két eredmény?", "Melyiknél követhettetek el nagyobb hibát?"],
        tablazat: { fej: ["Módszer", "Mért adatok", "V (cm³)"], sorok: 2 },
        kovetkeztetes: "A két módszer közel ugyanazt adja. Az eltérés oka a mérési hiba: a mérőhenger leolvasásának pontatlansága (és a kockára tapadó légbuborékok), illetve az él hosszának mérése – az él hibája a köbre emeléskor háromszor számít.",
        forras: TK + ", 24. o.",
      },
      {
        cim: "Mekkora egy cseresznye térfogata?",
        kerdes: "Hogyan mérhetjük meg nagyon kicsi testek térfogatát?",
        eszkozok: ["20 szem cseresznye (vagy babszem, mogyoró)", "mérőhenger", "víz"],
        menet: ["Töltsetek vizet a mérőhengerbe, és olvassátok le a térfogatát (V₀).", "Tegyetek bele 10 cseresznyét, és olvassátok le az új vízszintet (V).", "Számítsátok ki: ΔV = V − V₀, és egy szem térfogatát: v = ΔV / N.", "Ismételjétek meg 15, majd 20 szemmel (mindig tiszta, ugyanannyi vízzel kezdve).", "Számítsátok ki az átlagot, az abszolút hibákat és az átlagos hibát, és írjátok fel: v = v(átl) ± (Δv)(átl)."],
        figyeld: ["Mennyire térnek el a három mérés eredményei?", "Miért nem érdemes egyetlen szemmel mérni?"],
        tablazat: { fej: ["Sorsz.", "N (db)", "V₀ (cm³)", "V (cm³)", "ΔV (cm³)", "v (cm³)", "Δv (cm³)"], sorok: 3 },
        kovetkeztetes: "Egy cseresznye térfogata néhány cm³. Egyetlen szem alig emelné meg a vízszintet, ezért sok szemet mérünk egyszerre – így a leolvasás hibája egy szemre elosztva kicsi lesz. A mérés eredményét átlaggal és átlagos hibával adjuk meg.",
        forras: TK + ", 24. o.",
      },
      {
        cim: "Mennyi folyadék van a pohárban?",
        kerdes: "Hogyan mérjük meg pontosan egy folyadék térfogatát?",
        eszkozok: ["mérőhenger (vagy beosztásos mérőpohár)", "egy pohár víz", "egy teáscsésze", "egy kanál"],
        menet: ["Töltsétek a pohár vizét a mérőhengerbe, és olvassátok le a térfogatát – vízszintes asztalon, szemmagasságból, a vízfelszín görbületének alját nézve.", "Mérjétek meg ugyanígy egy teáscsésze és egy evőkanál víz térfogatát (a kanalat 10-szer töltsétek bele, és osszatok 10-zel).", "Írjátok fel az eredményeket ml-ben és l-ben is."],
        figyeld: ["Mi történik a leolvasott értékkel, ha felülről vagy alulról nézitek a skálát?", "Hány ml egy evőkanál?"],
        tablazat: { fej: ["Edény", "V (ml)", "V (l)"], sorok: 3 },
        kovetkeztetes: "A folyadék térfogatát mérőhengerrel **közvetlenül** mérjük. Helyes leolvasás: vízszintes asztal, szemmagasság, a görbület alja. Egy pohár kb. 200–250 ml, egy evőkanál kb. 15 ml.",
        forras: "a tankönyvhöz tartozó éves tervezés kísérlete (a folyadékok térfogatának meghatározása); " + TK + ", 23. o.",
      },
    ],
  },

  /* ------------------------------------------------------------ 10 */
  {
    n: 10, cim: "Az időtartam mérése",
    tanterv: "Az időtartam közvetlen mérése",
    cel: ["megkülönböztetni az időpontot és az időtartamot", "kiválasztani a megfelelő időmérő eszközt", "kiszámítani egy időtartamot, és átváltani az időegységeket"],
    szoveg: `## Időpont és időtartam

Az **idő** alapmennyiség, jele **t**, SI-egysége a **másodperc (s)**.

- Az **időpont** (pillanat) azt mondja meg, **mikor** történik valami: „8 óra 15 perckor”. Olyan, mint egy pont a tengelyen – nincs „hossza”.
- Az **időtartam** azt mondja meg, **meddig** tart valami: „25 percig”. Olyan, mint egy szakasz: két időpont közötti távolság az időtengelyen.

$$ Δt = t<sub>2</sub> − t<sub>1</sub> $$

*Példa:* az óra 8:00-kor kezdődik és 8:50-kor ér véget: Δt = 8:50 − 8:00 = 50 perc.

## Időmérő eszközök

| Eszköz | Mire jó? |
| óra (mutatós, digitális) | a napi időpontok, órák, percek |
| stopper | rövid időtartamok – század másodpercre |
| homokóra | egy előre beállított időtartam (pl. 3 perc) |
| naptár | napok, hetek, hónapok |

A digitális stopper pontossága az utolsó kijelzett számjegy: ha század másodpercet mutat, **0,01 s**.

## Időegységek

| | |
| 1 perc (min) = 60 s | 1 óra (h) = 60 min = 3600 s |
| 1 nap = 24 h | 1 hét = 7 nap |

Az időnél **nem 10-es** a váltószám: órából percbe 60-nal, percből másodpercbe 60-nal szorzunk.

:::tudd Jó tudni!
Az időt régen a Nap járásából mérték (napóra), később homokórával, vízórával, ingaórával. Ma a legpontosabb órák az **atomórák**.
:::

:::tudd Állandó vagy változó?
A távolság és az idő a viszonyítás két alapja. Egy mennyiség lehet **térben változó** (a szoba különböző pontjain más a hőmérséklet) vagy **időben változó** (reggel hideg van, délben meleg) – vagy állandó.
:::`,
    jegyezd: ["Időpont: mikor? – időtartam: meddig? Δt = t₂ − t₁.", "Az idő SI-egysége a másodperc (s); 1 min = 60 s, 1 h = 3600 s.", "Rövid időtartamot stopperrel mérünk."],
    magyarazat: "meres", kiserletezok: [],
    gyakorlo: ["ido-atvaltas"],
    teszt: { cim: "Az időtartam", kerdesek: [
      q("Mi az idő SI-mértékegysége?", ["másodperc", "perc", "óra", "nap"], 0),
      q("Melyik időtartam?", ["a szünet 10 percig tart", "8 óra 15 perckor", "hétfőn délben", "éjfélkor"], 0),
      q("Mennyi 1 óra másodpercben?", ["3600 s", "60 s", "100 s", "360 s"], 0),
      q("A busz 7:40-kor indul, 8:05-kor érkezik. Mennyi ideig utazik?", ["25 perc", "45 perc", "35 perc", "1 óra 25 perc"], 0),
      q("Mekkora a századmásodpercet mutató stopper pontossága?", ["0,01 s", "1 s", "0,1 s", "1 min"], 0),
    ] },
    feladatok: [6],
    kiserletek: [
      {
        cim: "Mennyi idő alatt telik meg egy pohár?",
        kerdes: "Hogyan mérjünk stopperrel egy rövid időtartamot?",
        eszkozok: ["egy pohár", "vízcsap (vagy kancsó)", "stopper (telefon)"],
        menet: ["Nyissátok ki a csapot mindig ugyanannyira (jelöljétek meg a csap állását).", "Tartsátok a poharat a csap alá, és indítsátok a stoppert abban a pillanatban, amikor a víz a pohárba ér.", "Állítsátok meg, amikor a víz a pohár pereméig ér (vagy egy jelig).", "Ismételjétek meg ötször, és számítsátok ki az átlagot."],
        figyeld: ["Mennyire térnek el egymástól a mért idők?", "Mi okozza az eltéréseket?"],
        tablazat: { fej: ["Sorsz.", "Δt (s)", "Δt átl (s)", "eltérés (s)"], sorok: 5 },
        kovetkeztetes: "A mért idők néhány tized másodperccel eltérnek egymástól. Az eltérés fő oka a **reakcióidőnk**: a stoppert nem pontosan a kellő pillanatban nyomjuk meg. Ezért mérünk többször, és veszünk átlagot.",
        forras: TK + ", 20. o. (Alkalmazd!)",
      },
      {
        cim: "Két tűzés között (ha van otthon varrógép)",
        kerdes: "Hogyan mérhetünk meg egy nagyon rövid időtartamot, amelyet a stopperrel nem tudnánk elkapni?",
        eszkozok: ["varrógép (felnőtt kezeli!)", "textil, cérna", "stopper"],
        menet: ["Egy felnőtt egyenletes sebességgel varr, ti stopperrel mérik a varrás időtartamát (T).", "Közben számoljátok meg, hány tűzés készült ez alatt (N).", "Két tűzés között eltelt idő: t = T / N.", "Ismételjétek meg ötször, és számítsátok ki az átlagot és az átlagos hibát."],
        figyeld: ["Miért nem mérhető közvetlenül két tűzés közötti idő?", "Mennyire térnek el a mérések?"],
        tablazat: { fej: ["Sorsz.", "T (s)", "N", "t = T / N (ms)", "t átl (ms)", "Δt (ms)"], sorok: 5 },
        kovetkeztetes: "Két tűzés között csak néhány tized másodperc telik el – ezt közvetlenül nem tudnánk megmérni. Sok tűzés idejét mérjük, és osztunk a darabszámmal (mint a fogpiszkálónál). Az eredményt t = t(átl) ± (Δt)(átl) alakban írjuk fel.",
        vigyazz: "A varrógépet csak felnőtt kezelje – a tű közelébe ne nyúljatok!",
        forras: TK + ", 21. o.",
      },
    ],
  },

  /* ------------------------------------------------------------ 11 */
  {
    n: 11, cim: "Mérési hibák. Átlag és átlagos abszolút hiba",
    tanterv: "Mérési hibák, a hibák forrásai. Az adatok táblázatba írása, átlag, átlagos abszolút hiba, a mérési eredmény felírása",
    cel: ["felismerni a mérési hibák forrásait", "kiszámítani több mérés átlagát és az átlagos abszolút hibát", "helyesen felírni a mérés eredményét: x = x(átl) ± (Δx)(átl)"],
    szoveg: `## Miért nem kapunk mindig ugyanannyit?

Ha ugyanazt a mennyiséget többször, többféleképpen megmérjük, az eredmények között **kis eltérések** lesznek. Akármilyen jó a módszer és az eszköz, a mért érték mindig eltér egy kicsit a valódi értéktől.

:::def Meghatározás
A **mérési hiba** a mért érték eltérése a mérendő mennyiség valódi értékétől.
:::

## A hibák forrásai

- **A mért test:** egyenetlen, furcsa alakú, összenyomódik.
- **A környezet:** ferde az asztal, huzat van, változik a hőmérséklet.
- **A mérést végző személy:** ferdén nézi a skálát, későn nyomja meg a stoppert.
- **A mérőeszköz:** pontatlan, kopott, durva a beosztása. Egy eszköz **pontossága** a legnagyobb megengedett hiba.

## Hogyan csökkentsük a hibát? Több mérés és átlag

Mivel teljesen pontos mérés nincs, a mennyiséget **többször** megmérjük, az adatokat **táblázatba** írjuk, és kiszámítjuk:

- az **átlagot**: x<sub>átl</sub> = (x₁ + x₂ + … + xₙ) / n;
- minden mérés **abszolút hibáját**: a mért érték és az átlag különbsége, mindig a nagyobból vonva ki a kisebbet: Δx = |x − x<sub>átl</sub>|;
- az **átlagos (abszolút) hibát**: az abszolút hibák átlaga, (Δx)<sub>átl</sub>.

A mérés eredményét így írjuk fel:

$$ x = x<sub>átl</sub> ± (Δx)<sub>átl</sub> $$

Ez azt jelenti, hogy a valódi érték **x<sub>átl</sub> − (Δx)<sub>átl</sub>** és **x<sub>átl</sub> + (Δx)<sub>átl</sub>** között van.

:::tudd Mekkora hiba „nagy”?
1 mm eltérés egy ember magasságának mérésénél semmiség, egy hangya hosszánál viszont nagy. A hibát mindig a mért értékhez kell viszonyítani.
:::`,
    jegyezd: ["Mérési hiba: eltérés a valódi értéktől. Forrásai: a test, a környezet, a mérő személy, az eszköz.", "Átlag, abszolút hiba Δx = |x − x(átl)|, átlagos hiba (Δx)(átl).", "Eredmény: x = x(átl) ± (Δx)(átl)."],
    magyarazat: "meres",
    gyakorlo: ["atlag-hiba"],
    teszt: { cim: "Mérési hibák", kerdesek: [
      q("Mi a mérési hiba?", ["a mért érték eltérése a valódi értéktől", "egy elrontott számolás", "a mértékegység rossz jele", "a mérőeszköz ára"], 0),
      q("Melyik a mérő személy hibája?", ["ferdén nézi a skálát", "kopott a vonalzó", "ferde az asztal", "görbe a mért faág"], 0),
      q("Három mérés: 12, 14, 13 cm. Mennyi az átlag?", ["13 cm", "12 cm", "14 cm", "39 cm"], 0),
      q("Az átlag 13 cm, egy mérés 14 cm. Mekkora ennek az abszolút hibája?", ["1 cm", "14 cm", "27 cm", "0 cm"], 0),
      q("Mit jelent: l = 20,5 cm ± 0,2 cm?", ["a valódi érték 20,3 és 20,7 cm között van", "pontosan 20,5 cm", "20,5 vagy 0,2 cm", "a hiba 20,5 cm"], 0),
    ] },
    feladatok: [11, 12],
    kidolgozott: [
      { cim: "átlag és hiba", feladat: "Egy könyv vastagságát öt mérés adta: 2,4 cm; 2,6 cm; 2,5 cm; 2,3 cm; 2,7 cm. Írd fel a mérés eredményét!",
        megoldas: "**1. Átlag:** (2,4 + 2,6 + 2,5 + 2,3 + 2,7) : 5 = 12,5 : 5 = 2,5 cm.\n\n**2. Abszolút hibák:** 0,1; 0,1; 0; 0,2; 0,2 cm.\n\n**3. Átlagos hiba:** (0,1 + 0,1 + 0 + 0,2 + 0,2) : 5 = 0,6 : 5 = 0,12 cm.\n\n**Eredmény:** d = **2,5 cm ± 0,12 cm** – a könyv vastagsága 2,38 cm és 2,62 cm között van." },
    ],
    kiserletek: [{
      cim: "Mérjük meg ötször ugyanazt!",
      kerdes: "Mennyire térnek el egymástól ugyanannak a hosszúságnak a mérései?",
      eszkozok: ["mérőszalag", "a tanári asztal (vagy a pad, a tábla)"],
      menet: ["Öt tanuló egymás után, egymástól függetlenül megméri a tanári asztal hosszát (a többiek nem súgnak!).", "Mindenki milliméter pontossággal írja fel az eredményét a táblára.", "Írjátok a mérési eredményeket táblázatba, és számítsátok ki az átlagot, az abszolút hibákat és az átlagos hibát.", "Írjátok fel a mérés eredményét: l = l(átl) ± (Δl)(átl)."],
      figyeld: ["Kaptak-e ketten pontosan ugyanannyit?", "Mi okozhatta az eltéréseket?"],
      tablazat: { fej: ["Sorsz.", "l (cm)", "l átl (cm)", "Δl (cm)", "(Δl) átl (cm)"], sorok: 5 },
      kovetkeztetes: "A mérések néhány milliméterrel eltérnek – senki sem mér tökéletesen. Az **átlag** közelebb van a valódi értékhez, mint az egyes mérések, az **átlagos hiba** pedig megmutatja, mennyire bízhatunk az eredményben.",
      forras: "Tanterv (OM 3393/2017), 1.2 és 1.3: adatok táblázatba írása, átlag és hiba számítása; " + TK + ", 20–21. o.",
    }],
  },

  /* ------------------------------------------------------------ 12 */
  {
    n: 12, cim: "Laborgyakorlat: mérjünk!",
    tanterv: "Közvetlen mérések és közvetett meghatározás (laborgyakorlat)",
    cel: ["önállóan elvégezni hosszúság-, terület-, térfogat- és időméréseket", "táblázatba rendezni a mért adatokat", "átlagot és hibát számítani, és felírni az eredményt"],
    szoveg: `## Mérőnap

Ezen az órán **csoportokban** mérünk. Minden csoport a **Kísérlet** fülön leírt mérések közül végez el egyet vagy többet, majd bemutatja az eredményét a többieknek.

## A laborgyakorlat menete

- 1) Olvassátok el a feladatot, és nézzétek meg, milyen eszközök kellenek.
- 2) Készítsetek **táblázatot** a füzetbe a mért adatoknak.
- 3) Minden mérést **legalább háromszor** végezzetek el.
- 4) Számítsátok ki az **átlagot** és az **átlagos hibát**.
- 5) Írjátok fel az eredményt: **x = x<sub>átl</sub> ± (Δx)<sub>átl</sub>**, mértékegységgel.
- 6) Gondoljátok végig: mi okozhatta a hibákat?

## A mérési jegyzőkönyv

A jegyzőkönyvbe (laborfüzetbe) ezeket írjuk:

- a mérés **címe** és **célja** (mit akarunk megtudni?);
- a használt **eszközök**;
- a **munka menete** röviden;
- a **táblázat** a mért és számított adatokkal;
- az **eredmény** és a **következtetés**, a hibaforrásokkal együtt.

:::figyelj Vigyázz!
A mérőhengert és az üvegeszközöket óvatosan kezeljétek, a kiömlött vizet azonnal töröljétek fel.
:::`,
    jegyezd: ["Minden mérést többször végzünk, és átlagot számolunk.", "A jegyzőkönyvben: cél, eszközök, menet, táblázat, eredmény, következtetés."],
    magyarazat: "meres", kiserletezok: ["skala-vonalzo", "skala-henger"],
    gyakorlo: ["egy-darab", "atlag-hiba", "terulet-teglalap", "terfogat-teglatest"],
    feladatok: [10, 16, 13],
    kiserletek: [
      {
        cim: "A füzetlap területe",
        kerdes: "Mekkora a füzetlap területe – és mekkora hibával mértük?",
        eszkozok: ["füzet", "vonalzó"],
        menet: ["Mérjétek meg háromszor a füzetlap hosszát (a) és szélességét (b) – mindig a lap másik helyén.", "Számítsátok ki a két oldal átlagát.", "Számítsátok ki a területet az átlagokból: S = a(átl) · b(átl).", "Váltsátok át cm²-ből dm²-be."],
        figyeld: ["Párhuzamosak-e a lap szélei? Mennyire térnek el a mérések?"],
        tablazat: { fej: ["Sorsz.", "a (cm)", "b (cm)"], sorok: 3, megj: "Alá: a(átl), b(átl), S = a(átl) · b(átl)" },
        kovetkeztetes: "Egy A5-ös füzetlap kb. 21 cm × 15 cm, a területe kb. 310–320 cm² ≈ 3,2 dm². A terület hibája nagyobb, mint az oldalaké, mert mindkét oldal hibája beleszámít.",
        forras: "Tanterv (OM 3393/2017), 1.1: a terület közvetett meghatározása; " + TK + ", 23. o.",
      },
      {
        cim: "Egy könyv térfogata és egy lap vastagsága",
        kerdes: "Mekkora a tankönyv térfogata, és milyen vastag egy lapja?",
        eszkozok: ["tankönyv", "vonalzó"],
        menet: ["Mérjétek meg a könyv hosszát, szélességét és vastagságát (a borító nélkül).", "Számítsátok ki a térfogatát: V = a · b · c.", "Olvassátok le az utolsó oldalszámot; a lapok száma ennek a fele.", "Egy lap vastagsága: d = a lapok együttes vastagsága / a lapok száma."],
        figyeld: ["Miért nem lehet egyetlen lapot vonalzóval megmérni?"],
        tablazat: { fej: ["Mennyiség", "Érték"], sorok: 5 },
        kovetkeztetes: "A könyv térfogatát **közvetetten** (képlettel), egy lap vastagságát pedig **sok lap együttes mérésével** határozzuk meg – egy lap kb. 0,1 mm, ezt a vonalzó egyenként nem mutatja.",
        forras: "Tanterv (OM 3393/2017), 1.1: a téglatest térfogatának közvetett meghatározása; " + TK + ", 21. o. (a sok darab együttes mérésének módszere)",
      },
      {
        cim: "Hány másodperc 10 lengés?",
        kerdes: "Mennyi ideig tart egy fonálinga egy lengése?",
        eszkozok: ["cérna (kb. 50 cm)", "egy kis nehezék (csavaranya, radír)", "stopper", "ragasztószalag a felfüggesztéshez"],
        menet: ["Akasszátok fel a nehezéket a cérnára (pl. a pad szélére ragasztva).", "Térítsétek ki kicsit, és engedjétek el.", "Mérjétek meg 10 teljes lengés (oda-vissza) idejét, és osszátok 10-zel.", "Ismételjétek meg háromszor, és számítsátok ki az átlagot."],
        figyeld: ["Változik-e a lengésidő, ha kisebbre vagy nagyobbra térítitek ki az ingát?"],
        tablazat: { fej: ["Sorsz.", "10 lengés ideje (s)", "1 lengés (s)"], sorok: 3 },
        kovetkeztetes: "Egy 50 cm-es inga egy lengése kb. 1,4 s. Egyetlen lengés idejét a reakcióidőnk miatt pontatlanul mérnénk – 10 lengés idejéből, osztással pontosabb az eredmény.",
        forras: "Tanterv (OM 3393/2017), 1.1: az időtartam mérése; " + TK + ", 21. o. (a sok ismétlés idejének mérése, osztással)",
      },
    ],
  },

  /* ------------------------------------------------------------ 13 */
  {
    n: 13, cim: "Feladatmegoldás: mennyiségek és mérések",
    tanterv: "Feladatmegoldás: fizikai mennyiségek, mértékegységek, mérések",
    szoveg: `## Amit eddig tanultunk

| Mennyiség | Jele | SI-egység | Mérőeszköz | Közvetett meghatározás |
| hosszúság | l | m | vonalzó, mérőszalag, tolómérő | d = x₂ − x₁ |
| terület | S | m² | milliméterpapír | S = a · b; S = a · m / 2 |
| térfogat | V | m³ | mérőhenger | V = a · b · c; V = V₂ − V₁ |
| idő | t | s | óra, stopper | Δt = t₂ − t₁ |

## A váltószámok

- hosszúság: **10** (km → m: 1000)
- terület: **100**
- térfogat: **1000** (1 l = 1 dm³, 1 ml = 1 cm³)
- idő: **60** (1 h = 60 min = 3600 s)

## Hogyan oldjunk meg egy feladatot?

- 1) Írd ki az **adatokat** és a **keresett** mennyiséget.
- 2) Váltsd át az egységeket, hogy **összeilljenek**.
- 3) Írd fel a **képletet**, és helyettesíts be.
- 4) Számolj, és írd oda a **mértékegységet**.
- 5) **Ellenőrizd:** reális-e az eredmény?`,
    jegyezd: ["Hosszúság: 10-es, terület: 100-as, térfogat: 1000-es, idő: 60-as váltás.", "Adatok → átváltás → képlet → számolás → ellenőrzés."],
    magyarazat: "meres",
    gyakorlo: ["hossz-atvaltas-2", "terulet-atvaltas", "terfogat-atvaltas", "atlag-hiba"],
    teszt: "6/14",
    feladatok: [5, 11, 14, 15, 6],
    kidolgozott: [
      { cim: "akvárium", feladat: "Egy téglatest alakú akvárium belső méretei: 60 cm × 30 cm × 35 cm. Hány liter víz fér bele? Hány vödörrel kell megtölteni, ha egy vödörbe 10 l fér?",
        megoldas: "V = a · b · c = 60 cm · 30 cm · 35 cm = 63 000 cm³.\n\n1 l = 1 dm³ = 1000 cm³, ezért 63 000 cm³ = **63 l**.\n\n63 l : 10 l = 6,3 → **7 vödör** kell (a hetedik nincs tele)." },
      { cim: "parkettázás", feladat: "Egy 4 m × 3,5 m-es szoba padlóját 50 cm × 50 cm-es lapokkal burkolják. Hány lap kell?",
        megoldas: "A szoba területe: S = 4 m · 3,5 m = **14 m²**.\n\nEgy lap: 50 cm = 0,5 m, S₁ = 0,5 m · 0,5 m = **0,25 m²**.\n\nA lapok száma: 14 : 0,25 = **56 lap**.\n\n(Ellenőrzés: egy 1 m²-es négyzetbe 4 ilyen lap fér, 14 · 4 = 56.)" },
      { cim: "időtartam", feladat: "Egy film 19 óra 40 perckor kezdődik, és 2 óra 5 percig tart. Hánykor ér véget? Hány másodperc a film?",
        megoldas: "19:40 + 2 h 5 min = 21:45 → a film **21 óra 45 perckor** ér véget.\n\n2 h 5 min = 2 · 60 + 5 = 125 min = 125 · 60 s = **7500 s**." },
    ],
    kiserletek: [],
  },

  /* ------------------------------------------------------------ 14 */
  {
    n: 14, cim: "Felmérő dolgozat",
    tanterv: "Értékelés: bevezetés, fizikai mennyiségek és mérések",
    szoveg: `## Mit kell tudnod a felmérőre?

- Mivel foglalkozik a fizika; mi a test, az anyag, a tulajdonság, az állapot, a jelenség és a kísérlet.
- A jelenségek négy csoportja: mechanikai, hő-, elektromágneses, optikai.
- Mi a fizikai mennyiség, a mértékegység és a mérőeszköz; mit jelent mérni.
- Az SI négy alapmennyisége és egysége: hosszúság (m), tömeg (kg), idő (s), hőmérséklet (K).
- Az előtagok (kilo, hekto, deka, deci, centi, milli) és az átváltások: hosszúság (10), terület (100), térfogat (1000), idő (60).
- A hosszúság, a terület, a térfogat és az időtartam mérése; a mérőeszköz pontossága.
- A közvetett meghatározás: S = a · b, S = a · m / 2, V = a · b · c, V = V₂ − V₁.
- A mérési hibák forrásai; átlag, abszolút hiba, átlagos hiba; x = x(átl) ± (Δx)(átl).

A gyakorló felmérőt a **Gyakorold** fülön találod.`,
    teszt: { cim: "Felmérő: mennyiségek és mérések", kerdesek: [
      q("Melyik hőjelenség?", ["a vaj megolvad a serpenyőben", "a labda elgurul", "villámlik", "árnyék keletkezik"], 0),
      q("Melyik NEM fizikai mennyiség?", ["az íz", "a térfogat", "az idő", "a tömeg"], 0),
      q("Mi az SI-ben a tömeg mértékegysége?", ["kilogramm", "gramm", "tonna", "newton"], 0),
      q("Mennyi 3,5 dm milliméterben?", ["350 mm", "35 mm", "3500 mm", "0,35 mm"], 0),
      q("Mennyi 2 m² dm²-ben?", ["200 dm²", "20 dm²", "2000 dm²", "0,02 dm²"], 0),
      q("Mennyi 750 ml literben?", ["0,75 l", "7,5 l", "75 l", "0,075 l"], 0),
      q("Egy téglalap oldalai 8 cm és 5 cm. Mekkora a területe?", ["40 cm²", "13 cm²", "26 cm²", "40 cm"], 0),
      q("A mérőhengerben 60 cm³ víz van, egy csavarral 68 cm³. Mekkora a csavar térfogata?", ["8 cm³", "68 cm³", "128 cm³", "60 cm³"], 0),
      q("Mekkora egy milliméteres beosztású vonalzó pontossága?", ["1 mm", "1 cm", "0,1 mm", "10 cm"], 0),
      q("Négy mérés: 20, 22, 21, 21 s. Mennyi az átlag?", ["21 s", "22 s", "20 s", "84 s"], 0),
      q("A futás 9:58-kor kezdődött és 10:13-kor ért véget. Mennyi ideig tartott?", ["15 perc", "55 perc", "25 perc", "1 óra 15 perc"], 0),
      q("Miért mérünk többször ugyanazt?", ["hogy az átlaggal csökkentsük a hiba hatását", "hogy elteljen az idő", "mert az első mérés mindig rossz", "hogy több legyen a szám"], 0),
    ] },
    feladatMegj: "Ezen az órán felmérő dolgozat van. Gyakorláshoz: a Gyakorold fül felmérője és a modul feladatlapja.",
    kiserletek: [],
  },
];
