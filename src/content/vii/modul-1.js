/**
 * VII. osztály · I. modul – Bevezetés. Matematikai modellek. A kölcsönhatás (1–14. óra)
 * ----------------------------------------------------------------------------------------
 * Forrás: a hivatalos VII. osztályos tankönyv (Nevelési Minisztérium, OM 5420/04.07.2024;
 * Garabet–Constantineanu–Alexandru, Litera, magyar kiadás 2025, ford. Nagy István) I. és II. egysége,
 * a hozzá tartozó éves tervezés és a tanterv (OM 3393/2017) – saját megfogalmazásban, saját példákkal.
 * A feladatszámok a src/tasks/vii-1.js motorjaira mutatnak.
 */
export const TK7 = "VII. osztályos fizika tankönyv (Minisztérium, Litera 2025)";
export const q = (kerdes, valaszok, jo, miert = "") => [kerdes, valaszok, jo, miert];

export default {
  ev: "7",
  modul: 1,
  feladatlap: [{"title":"A) Fizikai mennyiségek. A kísérlet","tasks":[1,2],"tips":[{"k":"box","title":"Jó tudni!","items":["A mérés eredménye mindig két részből áll: egy <b>számból</b> és egy <b>mértékegységből</b>. „A pad hossza 120” semmit sem mond; „120 cm” már igen."]}]},{"title":"B) Matematikai eszközök: Püthagorasz-tétel, vektorok","tasks":[3,4,5,6],"tips":[{"k":"box","title":"Jó tudni!","items":["A 3–4–5 oldalú háromszög derékszögű: így egy 12 egyenlő részre csomózott kötéllel derékszöget lehet kijelölni a terepen."]}]},{"title":"C) Kölcsönhatás és erő. A dinamométer","tasks":[7,8,9,10],"tips":[{"k":"box","title":"Jó tudni!","items":["Az erő mértékegysége, a <b>newton</b> (N), Isaac Newton angol tudós nevét viseli. 1 N körülbelül egy 100 g-os tábla csokoládé súlya."]}]}],
  leckek: [
    /* ------------------------------------------------------------ 1 */
    {
      n: 1, cim: "Bevezetés: ismétlés a VI. osztály fizikájából",
      tanterv: "Bevezetés. A VI. osztályos ismeretek ismétlése",
      cel: ["felidézni a VI. osztályban tanult mennyiségeket és mértékegységeket", "felidézni a mozgás, a tehetetlenség, a kölcsönhatás és az erők alapfogalmait"],
      szoveg: `## Amit a VI. osztályból hozunk

| Mennyiség | Jele | SI-egység | Mérőeszköz vagy képlet |
| hosszúság, távolság | l, d | m | vonalzó, mérőszalag |
| idő | t | s | óra, stopper |
| tömeg | m | kg | mérleg |
| térfogat | V | m³ | mérőhenger; V = a · b · c |
| sűrűség | ρ | kg/m³ | ρ = m / V |
| sebesség | v | m/s | v = d / Δt |
| erő, súly | F, G | N | dinamométer; G = m · g |
| hőmérséklet | t, T | °C, K | hőmérő |

## A legfontosabb fogalmak

- **Mozgás és nyugalom** viszonylagos: mindig egy viszonyítási testhez képest adjuk meg.
- **Tehetetlenség:** a testek megőrzik nyugalmi vagy egyenes vonalú egyenletes mozgásállapotukat, amíg más test nem hat rájuk; mértéke a **tömeg**.
- **Kölcsönhatás:** két test hat egymásra; következménye lehet **statikus** (alakváltozás) vagy **dinamikus** (mozgásállapot-változás).
- **Erő:** a kölcsönhatás mértéke. Példák: a súly, a rugalmas erő (F = k · Δl), a súrlódási erő.

:::tudd Ebben az évben
A VII. osztályban megtanuljuk, hogy az erő **vektor**, és hogyan adjuk össze az erőket; megismerjük Newton elveit, a munkát és az energiát, a testek egyensúlyát és az egyszerű gépeket, a folyadékok nyomását és a hangot.
:::`,
      jegyezd: ["Sebesség: v = d / Δt · sűrűség: ρ = m / V · súly: G = m · g · rugalmas erő: F = k · Δl."],
      magyarazat: "kolcsonhatas",
      gyakorlo: ["kmh-ms", "suruseg", "suly", "rugalmassagi-allando"],
      teszt: { cim: "Ismétlés a VI. osztályból", kerdesek: [
        q("Mi a sebesség SI-mértékegysége?", ["m/s", "km/h", "m", "s"], 0),
        q("Mit mér a tömeg?", ["a test tehetetlenségét", "a test súlyát", "a test térfogatát", "a test sebességét"], 0),
        q("Egy 3 kg-os test súlya (g = 10 N/kg):", ["30 N", "3 N", "0,3 N", "300 N"], 0),
        q("A gyurma belapul. Milyen következmény ez?", ["statikus", "dinamikus", "egyik sem", "mindkettő"], 0),
        q("Mivel mérjük az erőt?", ["dinamométerrel", "mérleggel", "hőmérővel", "mérőhengerrel"], 0),
      ] },
      feladatMegj: "Gyakorlás: a Gyakorold fül számolós feladatai a VI. osztály anyagából.",
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 2 */
    {
      n: 2, cim: "Bemeneti felmérés",
      tanterv: "Bemeneti (prediktív) felmérés",
      szoveg: `## Mire emlékszel?

Ezen az órán egy rövid felmérő megmutatja, mennyire emlékszel a VI. osztályban tanultakra. Nem osztályzat a cél, hanem hogy lássuk, honnan indulunk.

A kérdéseket a **Gyakorold** fülön találod.`,
      teszt: { cim: "Bemeneti felmérés (VII. osztály)", kerdesek: [
        q("Mennyi 72 km/h m/s-ban?", ["20 m/s", "72 m/s", "7,2 m/s", "259 m/s"], 0),
        q("Egy autó 150 km-t 2 óra alatt tesz meg. Mekkora az átlagsebessége?", ["75 km/h", "300 km/h", "152 km/h", "1,3 km/h"], 0),
        q("A busz hirtelen fékez. Merre dőlnek az utasok?", ["előre", "hátra", "oldalra", "sehova"], 0),
        q("Mennyi 2,5 t kilogrammban?", ["2500 kg", "250 kg", "25 kg", "25 000 kg"], 0),
        q("Egy test tömege 54 g, térfogata 20 cm³. Mekkora a sűrűsége?", ["2,7 g/cm³", "1080 g/cm³", "0,37 g/cm³", "74 g/cm³"], 0),
        q("A Holdon a test…", ["tömege ugyanannyi, súlya kisebb", "tömege és súlya is kisebb", "súlya ugyanannyi, tömege kisebb", "tömege nagyobb"], 0),
        q("Egy rugót 2 N 4 cm-rel nyújt meg. Mennyivel nyújtja meg 3 N?", ["6 cm", "5 cm", "8 cm", "12 cm"], 0),
        q("Mitől NEM függ a csúszási súrlódási erő?", ["az érintkezési felület nagyságától", "a nyomóerőtől", "a felületek érdességétől", "a felületek anyagától"], 0),
        q("Hány kelvin 27 °C?", ["300 K", "246 K", "27 K", "327 K"], 0),
        q("Milyen sebességgel terjed a fény?", ["kb. 300 000 km/s", "kb. 340 m/s", "kb. 300 km/h", "végtelen gyorsan"], 0),
      ] },
      feladatMegj: "Ezen az órán csak a bemeneti felmérés van (Gyakorold fül).",
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 3 */
    {
      n: 3, cim: "Fizikai mennyiségek és jelenségek",
      tanterv: "Tanult fizikai mennyiségek és jelenségek; a fizikai mennyiségek osztályozása",
      cel: ["csoportosítani a fizikai mennyiségeket többféle szempont szerint", "megkülönböztetni az alap- és a származtatott, a skaláris és a vektoriális, az állapot- és a folyamatmennyiségeket"],
      szoveg: `## Tudományos kijelentések

A tudományos kijelentés **objektív**: nem véleményen, hanem **méréseken** alapul. A környezetünk tárgyait és jelenségeit fizikai mennyiségekkel írjuk le, amelyeket mérőeszközökkel mérünk.

## A fizikai mennyiségek csoportjai

- **Alapmennyiségek** – az SI hét alapmennyisége: hosszúság, tömeg, idő, hőmérséklet, elektromos áramerősség, fényerősség, anyagmennyiség.
- **Származtatott mennyiségek** – az alapmennyiségekből fejezzük ki őket: sebesség, sűrűség, erő, terület, térfogat.
- **Skaláris mennyiségek** – egy szám és a mértékegység elég a megadásukhoz: tömeg, idő, sűrűség, hőmérséklet.
- **Vektoriális mennyiségek** – a nagyság mellett irányuk, irányításuk és támadáspontjuk is van: sebesség, gyorsulás, erő.
- **Állapotmennyiségek** – a test egy pillanatbeli állapotát írják le: hosszúság, tömeg, térfogat, hőmérséklet.
- **Folyamatmennyiségek** – egy folyamatot írnak le, és a folyamattól függ az értékük: például az otthonunktól az iskoláig megtett út más-más útvonalon más.
- **Változó** és **állandó** mennyiségek. Az állandó lehet:
  - **testállandó** – egy adott testre jellemző (pl. a test tömege);
  - **anyagi állandó** – egy anyagra jellemző (pl. a víz sűrűsége);
  - **egyetemes állandó** – soha, sehol nem változik (pl. a fény sebessége légüres térben).

## A jelenségek csoportjai

Mechanikai, hő-, elektromos és mágneses, valamint fényjelenségek – mindegyikhez más-más mennyiségek tartoznak.`,
      jegyezd: ["Alap- és származtatott mennyiségek; skaláris és vektoriális mennyiségek.", "Állapot- és folyamatmennyiségek; változók és állandók (test-, anyagi és egyetemes állandó)."],
      teszt: { cim: "A fizikai mennyiségek", kerdesek: [
        q("Melyik alapmennyiség?", ["a tömeg", "a sebesség", "a sűrűség", "az erő"], 0),
        q("Melyik vektoriális mennyiség?", ["az erő", "az idő", "a tömeg", "a hőmérséklet"], 0),
        q("A víz sűrűsége milyen állandó?", ["anyagi állandó", "egyetemes állandó", "testállandó", "nem állandó"], 0),
        q("Melyik egyetemes állandó?", ["a fény sebessége légüres térben", "egy könyv tömege", "a víz hőmérséklete", "a levegő sűrűsége"], 0),
        q("Melyik folyamatmennyiség?", ["az iskoláig megtett út", "a test tömege", "a test térfogata", "a test hőmérséklete"], 0),
      ] },
      feladatok: [1],
      kiserletek: [{
        cim: "Mit tudunk mondani egy pénzérméről?",
        kerdes: "Hogyan fogalmazhatunk meg tudományos kijelentéseket egy egyszerű tárgyról?",
        eszkozok: ["egy pénzérme (vagy más kis tárgy)", "vonalzó, tolómérő (ha van)", "mérleg", "mérőhenger vízzel"],
        menet: ["Gyűjtsd össze a tárgy minél több mérhető tulajdonságát.", "Mindegyikhez válassz mérőeszközt, és végezd el a mérést.", "Számíts is: pl. a sűrűséget a tömegből és a térfogatból.", "Írj rövid tudományos beszámolót: mit, mivel mértél, mit kaptál."],
        figyeld: ["Melyik tulajdonság mérhető közvetlenül, melyik csak közvetetten?", "Melyik mennyiség skaláris, melyik vektoriális?"],
        tablazat: { fej: ["Mennyiség", "Mérőeszköz / módszer", "Mért vagy számított érték"], sorok: 5 },
        kovetkeztetes: "A tárgyakat és jelenségeket **fizikai mennyiségekkel** írjuk le. Ezeket **mérőeszközökkel** mérjük (vagy mért értékekből számítjuk), az eredményt **mértékegységgel** adjuk meg – így lesz a kijelentés tudományos és ellenőrizhető.",
        forras: TK7 + ", 8. o.",
      }],
    },
    /* ------------------------------------------------------------ 4 */
    {
      n: 4, cim: "Egy kísérlet megvalósításának lépései. Munkavédelem",
      tanterv: "Egy kísérlet megvalósításának lépései; munkavédelmi szabályok",
      cel: ["betartani a fizikalaboratórium munkavédelmi szabályait", "megtervezni és lépésről lépésre elvégezni egy kísérletet", "megkülönböztetni a megfigyelő, a felfedező és az ellenőrző kísérletet"],
      szoveg: `## Munkavédelmi szabályok a laboratóriumban

- Figyelmesen hallgasd meg és tartsd be a tanár utasításait.
- Eszközt csak engedéllyel használj, és csak ha tudod, hogyan kell.
- A tanár engedélye nélkül ne alakíts át semmilyen felszerelést.
- Vegyszert ne kóstolj, ne szagolj meg, ne fogj meg puszta kézzel.
- Soha ne dolgozz egyedül a laboratóriumban – legyen a közelben felelős felnőtt.
- Működj együtt a társaiddal, és tartsd tiszteletben a munkaterületüket.
- Minden balesetet azonnal jelents a tanárnak.
- A mérő- és más eszközöket csak a rendeltetésükre használd.

## A kísérlet lépései

A fizika legfontosabb kutatási módszere a **kísérlet**. Lépésekben végezzük:

| Szakasz | Lépések |
| I. Tervezés | 1. a cél megfogalmazása · 2. a munkahipotézis (feltevés) · 3. a kísérlet megtervezése · 4. a táblázat elkészítése |
| II. Előkészítés | 5. az eszközök kiválasztása · 6. az eszközök működésének ellenőrzése |
| III. Végrehajtás | 7. a mérések elvégzése és az adatok lejegyzése |
| IV. Elemzés | 8. számítások és a mérési hibák · 9. a következtetések megfogalmazása |

*Példa:* egy cérnára függesztett test kis kitérésű lengésének ideje (T). Feltevés: T függ a test tömegétől és a cérna hosszától. Mérés: ugyanazzal a hosszal, különböző tömegekkel, majd ugyanazzal a tömeggel, különböző hosszakkal. Következtetés: T **nem függ** a tömegtől, de **függ** a hossztól – négyszeres hosszhoz kétszeres lengésidő tartozik.

## A kísérletek fajtái

- **Megfigyelő** kísérlet – adatokat gyűjtünk (milyen pályán repül az eldobott test?).
- **Felfedező** kísérlet – összefüggést keresünk (hogyan függ a rugó megnyúlása a ráakasztott tömegtől?).
- **Ellenőrző** kísérlet – egy elméleti állítást ellenőrzünk (olvadás közben a jég hőmérséklete állandó?).

:::tudd Jó tudni!
Sok természeti jelenséget a laboratóriumban, biztonságos körülmények között idézünk elő újra, hogy mérhessük: a villámot például Van de Graaff-generátorral.
:::`,
      jegyezd: ["A kísérlet szakaszai: tervezés – előkészítés – végrehajtás – elemzés.", "Megfigyelő, felfedező és ellenőrző kísérlet."],
      teszt: { cim: "A kísérlet lépései", kerdesek: [
        q("Mi a fizika legfontosabb kutatási módszere?", ["a kísérlet", "a találgatás", "a szavazás", "a rajzolás"], 0),
        q("Mivel kezdődik egy kísérlet?", ["a cél megfogalmazásával", "a következtetéssel", "a számolással", "az eszközök elpakolásával"], 0),
        q("Mi a munkahipotézis?", ["egy feltevés, amelyet a kísérlettel ellenőrzünk", "a végeredmény", "a mérőeszköz neve", "a táblázat"], 0),
        q("„Hogyan függ a rugó megnyúlása a tömegtől?” – milyen kísérlet ez?", ["felfedező", "megfigyelő", "ellenőrző", "egyik sem"], 0),
        q("Mit teszel, ha baleset történik?", ["azonnal szólok a tanárnak", "eltitkolom", "egyedül megjavítom", "folytatom a munkát"], 0),
      ] },
      feladatok: [2],
      kiserletek: [{
        cim: "Mitől függ az inga lengésideje?",
        kerdes: "Függ-e egy cérnára függesztett test lengésideje a test tömegétől és a cérna hosszától?",
        eszkozok: ["cérna", "ismert tömegű testek (pl. 50 g, 100 g, 200 g)", "állvány", "stopper", "mérőszalag"],
        menet: ["**Cél és feltevés:** írd le, mit gondolsz: függ-e a lengésidő a tömegtől és a hossztól?", "Készíts két táblázatot (egyet a tömeg, egyet a hossz változtatásához).", "Mérj meg 25 cm-es cérnával, 50, 100 és 200 g-mal 4 teljes lengés idejét (Δt), és számítsd ki: T = Δt / 4.", "Ugyanazzal az 50 g-mal mérd meg 25, 50 és 100 cm-es cérnával is.", "A kitérés legyen kicsi (20°-nál kisebb). Számítsd ki az átlagokat, és vond le a következtetést."],
        figyeld: ["Változik-e T, amikor a tömeget változtatod?", "Hányszorosára változik T, ha a cérna négyszer hosszabb?"],
        tablazat: { fej: ["Sorsz.", "m (g)", "l (cm)", "Δt 4 lengésre (s)", "T = Δt / 4 (s)"], sorok: 6 },
        kovetkeztetes: "A lengésidő **nem függ** a test tömegétől, de **függ** a cérna hosszától: négyszeres hosszhoz kétszeres lengésidő tartozik. A feltevésünk egy része beigazolódott, a másik nem – ezért kell a kísérlet!",
        vigyazz: "Az állvány legyen stabil, a lengő test útjába ne hajolj.",
        forras: TK7 + ", 10–11. o.",
      }],
    },
    /* ------------------------------------------------------------ 5 */
    {
      n: 5, cim: "Püthagorasz tétele: összefüggések a derékszögű háromszögben",
      tanterv: "Metrikus összefüggések a derékszögű háromszögben",
      cel: ["alkalmazni Püthagorasz tételét", "kiszámítani a derékszögű háromszög ismeretlen oldalát", "felismerni, hol használjuk a fizikában (elmozdulás, eredő erő)"],
      szoveg: `## A 3–4–5-ös háromszög

Ha egy cérnára 13 csomót kötünk egyenlő távolságra (így 12 egyenlő szakaszt kapunk), és háromszöget formálunk belőle, amelynek oldalai 3, 4 és 5 egységnyiek, **derékszögű háromszöget** kapunk. Az ókori egyiptomi építők így jelölték ki a derékszöget.

$$ 3² + 4² = 5² → 9 + 16 = 25 $$

## Püthagorasz tétele

:::def Meghatározás
Egy derékszögű háromszögben a két **befogó** (b₁, b₂) négyzetének összege egyenlő az **átfogó** (á) négyzetével:
$$ b₁² + b₂² = á² $$
Az átfogó a derékszöggel szemközti, leghosszabb oldal.
:::

A tétel Püthagorasz görög matematikus és filozófus nevét viseli (Kr. e. VI. század). Eukleidész, a 12 éves Albert Einstein és James Garfield amerikai elnök is más-más, szellemes módon bizonyította.

## Hogyan számolunk vele?

- Ha a két befogót ismerjük: **á² = b₁² + b₂²**, majd gyököt vonunk.
- Ha az átfogót és az egyik befogót ismerjük: **b₂² = á² − b₁²**.

*Példa:* befogók 15 cm és 20 cm: á² = 225 + 400 = 625 → **á = 25 cm**.

## Miért kell ez a fizikában?

Ha egy test 3 m-t megy északra, majd 4 m-t nyugatra, **7 m utat** tesz meg, de a kiindulási ponttól csak **5 m-re** kerül. Az erők összeadásánál is ugyanígy számolunk, ha két erő merőleges egymásra.`,
      jegyezd: ["Püthagorasz tétele: b₁² + b₂² = á² (csak derékszögű háromszögben!).", "Az átfogó a leghosszabb oldal, a derékszöggel szemben."],
      gyakorlo: ["pitagorasz"],
      teszt: { cim: "Püthagorasz tétele", kerdesek: [
        q("Befogók: 6 cm és 8 cm. Mekkora az átfogó?", ["10 cm", "14 cm", "48 cm", "100 cm"], 0),
        q("Melyik oldal az átfogó?", ["a derékszöggel szemközti", "a legrövidebb", "bármelyik", "a vízszintes"], 0),
        q("Befogók 5 cm és 12 cm. Az átfogó:", ["13 cm", "17 cm", "7 cm", "24,8 cm"], 0),
        q("Igaz-e minden háromszögre, hogy a² + b² = c²?", ["nem, csak derékszögűre", "igen, mindegyikre", "csak egyenlő oldalúra", "csak tompaszögűre"], 0),
        q("3 m északra, majd 4 m nyugatra mentél. Milyen messze vagy a kiindulástól?", ["5 m", "7 m", "1 m", "12 m"], 0),
      ] },
      feladatok: [3, 4],
      kiserletek: [
        {
          cim: "Derékszög csomós cérnával",
          kerdes: "Milyen háromszöget kapunk, ha oldalai 3, 4 és 5 egyenlő részből állnak?",
          eszkozok: ["egy hosszú cérna (zsinór)", "vonalzó", "derékszögű vonalzó (az ellenőrzéshez)"],
          menet: ["Köss a cérnára 13 csomót egyenlő távolságra (12 egyenlő szakasz).", "Formálj belőle háromszöget úgy, hogy az oldalai 3, 4 és 5 szakaszból álljanak.", "Ellenőrizd derékszögű vonalzóval a 3 és a 4 egységnyi oldal közötti szöget."],
          figyeld: ["Milyen szöget zár be a két rövidebb oldal?", "Igaz-e: 3² + 4² = 5²?"],
          kovetkeztetes: "A 3, 4 és 5 egységnyi oldalú háromszög **derékszögű**, és oldalaira igaz: 3² + 4² = 5² (9 + 16 = 25). A befogók négyzetének összege egyenlő az átfogó négyzetével.",
          forras: TK7 + ", 12. o.",
        },
        {
          cim: "Püthagorasz tétele négy háromszöggel",
          kerdes: "Hogyan láthatjuk be kivágott háromszögekkel, hogy b₁² + b₂² = á²?",
          eszkozok: ["színes kartonlap", "fehér kartonlap", "derékszögű vonalzó", "ceruza", "olló"],
          menet: ["Vágj ki a színes kartonból négy egyforma derékszögű háromszöget.", "**A elrendezés:** rakd ki őket a fehér kartonon egy nagy négyzetté úgy, hogy középen egy ferde fehér négyzet maradjon (ennek oldala az átfogó). Rajzold körül a nagy négyzetet.", "**B elrendezés:** rakd át a négy háromszöget ugyanabba a nagy négyzetbe úgy, hogy két kisebb fehér négyzet maradjon (oldaluk a két befogó)."],
          figyeld: ["Mekkora fehér terület marad az A és a B elrendezésben?"],
          kovetkeztetes: "A négy háromszög mindkét elrendezésben ugyanannyit takar le ugyanabból a nagy négyzetből, tehát a fehér rész is ugyanakkora: az A esetben **á²**, a B esetben **b₁² + b₂²**. Ezért **b₁² + b₂² = á²**.",
          forras: TK7 + ", 12. o.",
        },
      ],
    },
    /* ------------------------------------------------------------ 6 */
    {
      n: 6, cim: "Skaláris fizikai mennyiségek",
      tanterv: "Skaláris fizikai mennyiségek: jellemzők, példák",
      cel: ["felismerni a skaláris mennyiségeket", "műveleteket végezni skaláris mennyiségekkel"],
      szoveg: `## Elég egy szám

Gondolatkísérlet: valaki felhív telefonon, és megkérdezi: „Mekkora a tömeged? Mennyi idő alatt érsz iskolába? Hány fok van a szobában?” Ha egy számmal és mértékegységgel válaszolsz („48 kg”, „15 perc”, „21 °C”), a kérdező teljesen elégedett – nem kér több információt.

:::def Meghatározás
Egy fizikai mennyiség **skaláris**, ha egyetlen meghatározó jellemzője van: a **számértéke** (a mértékegységgel együtt).
:::

A VI. osztályban tanultak közül skaláris: a **tömeg**, a **térfogat**, a **sűrűség**, az **idő**, a **hőmérséklet** (és a hosszúság, a terület).

## Műveletek skalárokkal

A skaláris mennyiségekkel a **számtan** és az **algebra** szabályai szerint számolunk: összeadhatók (ha azonos fajtájúak és azonos egységben vannak), szorozhatók, oszthatók.

*Példák:* 2 kg + 500 g = 2,5 kg · ρ = m / V · Δt = t₂ − t₁.`,
      jegyezd: ["Skaláris mennyiség: egyetlen jellemzője a számérték (mértékegységgel).", "Skalárok: tömeg, térfogat, sűrűség, idő, hőmérséklet, hosszúság, terület."],
      magyarazat: "vii-vektor",
      teszt: { cim: "Skaláris mennyiségek", kerdesek: [
        q("Mi jellemzi teljesen a skaláris mennyiséget?", ["a számértéke (mértékegységgel)", "az iránya", "a támadáspontja", "az irányítása"], 0),
        q("Melyik skaláris?", ["a térfogat", "az erő", "a sebesség", "az elmozdulás"], 0),
        q("Mennyi 2 kg + 500 g?", ["2,5 kg", "502 kg", "2,05 kg", "7 kg"], 0),
        q("A sűrűség…", ["skaláris", "vektoriális", "nem fizikai mennyiség", "csak gázokra értelmes"], 0),
      ] },
      feladatok: [1],
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 7 */
    {
      n: 7, cim: "Vektoriális fizikai mennyiségek. A vektor jellemzői",
      tanterv: "Vektoriális fizikai mennyiségek: jellemzők, példák",
      cel: ["felismerni a vektoriális mennyiségeket", "megnevezni a vektor jellemzőit: nagyság, irány, irányítás, támadáspont", "megérteni, mikor állandó egy vektor"],
      szoveg: `## Nem elég egy szám

Ismételjük meg a gondolatkísérletet: „Merre és milyen gyorsan rúgtad a labdát? Mekkora erővel és merre toltad a szekrényt?” Ha csak egy számmal válaszolsz, a kérdező további kérdéseket tesz fel: **merre?** Ezek a kérdések **vektoriális** mennyiségekre vonatkoznak.

:::def Meghatározás
A **vektoriális** mennyiség jellemzői:
- **nagyság** (modulusz) – a számértéke;
- **irány** – az az egyenes, amely mentén hat (a tartóegyenes);
- **irányítás** – az irány két lehetséges végigjárása közül az egyik;
- **támadáspont** (kezdőpont) – az a pont, ahol a mennyiség hat.
:::

A VI. osztályban tanultak közül vektoriális: az **elmozdulás**, a **sebesség**, a **gyorsulás**, az **erő** (és a súly).

## A vektor

A vektoriális mennyiséget **vektorral** ábrázoljuk: ez egy **irányított szakasz**. Az irányítását a nyílhegy jelzi, a **hossza arányos** a mennyiség nagyságával. A vektort a betűje fölé húzott nyíllal jelöljük (pl. F⃗, v⃗); a betű nyíl nélkül a vektor nagyságát jelenti.

:::figyelj Mikor állandó egy vektor?
Csak akkor, ha **sem a nagysága, sem az iránya, sem az irányítása** nem változik. A kanyarban egyenletes tempóval haladó autó sebessége **változik**, mert változik az iránya – akkor is, ha a sebességmérő végig 50 km/h-t mutat.
:::`,
      jegyezd: ["Vektor: nagyság, irány, irányítás, támadáspont.", "A vektor irányított szakasz; hossza arányos a nagysággal.", "Egy vektor csak akkor állandó, ha a nagysága, az iránya és az irányítása is állandó."],
      magyarazat: "vii-vektor", kiserletezok: ["eroabra"],
      teszt: { cim: "Vektorok", kerdesek: [
        q("Melyik NEM a vektor jellemzője?", ["a sűrűsége", "a nagysága", "az iránya", "az irányítása"], 0),
        q("Melyik vektoriális?", ["a sebesség", "a tömeg", "az idő", "a hőmérséklet"], 0),
        q("Az autó egyenletes tempóval kanyarodik. A sebessége…", ["változik, mert változik az iránya", "állandó", "nulla", "csak a nagysága változik"], 0),
        q("Mit mutat a vektor hossza?", ["a mennyiség nagyságát", "az irányát", "a támadáspontot", "semmit"], 0),
        q("Mi a vektor iránya?", ["az az egyenes, amely mentén hat", "a nyílhegy", "a hossza", "a betűje"], 0),
      ] },
      feladatok: [1, 8],
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 8 */
    {
      n: 8, cim: "Vektor szorzása számmal. Vektorok ábrázolása léptékkel",
      tanterv: "Vektoriális mennyiségek: vektor szorzása skalárral, ábrázolás léptékkel",
      cel: ["vektort számmal szorozni", "vektort léptékkel ábrázolni", "a léptékből kiszámítani egy vektor nagyságát"],
      szoveg: `## Vektor szorzása számmal

:::def Meghatározás
Egy vektor és egy szám (skalár) szorzata egy új vektor:
- az **iránya** ugyanaz;
- a **nagysága** a szám (abszolút értéke) és az eredeti vektor nagyságának szorzata;
- ha a szám **pozitív**, az irányítás **ugyanaz**; ha **negatív**, **ellentétes**.
:::

*Példa:* v = 4 m/s keletre. 3 · v → 12 m/s keletre; −2 · v → 8 m/s nyugatra; 0,5 · v → 2 m/s keletre.

A fizikában így kapjuk például a **súlyt**: G = m · g, ahol a tömeg (m) skalár, a nehézségi gyorsulás (g) vektor – ezért a súly vektor, és ugyanarra mutat, mint a g: függőlegesen lefelé.

## Ábrázolás léptékkel

A vektor hossza arányos a nagyságával. Ehhez **léptéket** választunk: például **1 cm ↔ 10 N**. Ekkor egy 35 N-os erőt 3,5 cm-es nyíllal rajzolunk.

*Példa:* két tárgy ugyanabból a pontból indul, egymásra merőleges v₁ = 4 m/s és v₂ = 6 m/s sebességgel. Lépték: 1 cm ↔ 1 m/s. Rajzolunk két merőleges irányt, és rájuk egy 4 cm-es és egy 6 cm-es nyilat.

:::tudd Visszafelé is megy
Ha tudjuk, hogy a 120 N-os erőt 8 cm-es nyíl jelöli, akkor a lépték 120 N : 8 cm = 15 N/cm, és egy 6 cm-es nyíl ugyanebben a léptékben 6 · 15 = 90 N-ot jelent.
:::`,
      jegyezd: ["Számmal szorzáskor az irány megmarad; negatív számnál az irányítás megfordul.", "Lépték: a nyíl hossza arányos a nagysággal (pl. 1 cm ↔ 10 N)."],
      magyarazat: "vii-vektor", kiserletezok: ["eroabra"],
      gyakorlo: ["ero-leptek", "vektor-szam"],
      teszt: { cim: "Vektor szorzása, lépték", kerdesek: [
        q("v = 5 m/s keletre. Mennyi −2 · v?", ["10 m/s nyugatra", "10 m/s keletre", "3 m/s nyugatra", "−10 m/s keletre"], 0),
        q("Lépték: 1 cm ↔ 20 N. Milyen hosszú a 60 N-os nyíl?", ["3 cm", "60 cm", "1,2 cm", "20 cm"], 0),
        q("Egy 120 N-os erő nyila 8 cm. Mekkora erőt jelent ugyanebben a léptékben 6 cm?", ["90 N", "160 N", "72 N", "15 N"], 0),
        q("Miért vektor a súly?", ["mert egy skalár (m) és egy vektor (g) szorzata", "mert nagy", "mert skalár", "mert newtonban mérjük"], 0),
      ] },
      feladatok: [5, 6],
      kidolgozott: [
        { cim: "két merőleges sebesség ábrázolása", feladat: "Két tárgy ugyanabból az O pontból indul, egymásra merőleges v₁ = 4 m/s és v₂ = 6 m/s sebességgel. Ábrázold a két sebességvektort!",
          megoldas: "Választunk két, egymásra merőleges irányt (pl. vízszintes és függőleges), és egy léptéket: **1 cm ↔ 1 m/s**.\n\nAz O pontból vízszintesen egy **4 cm**-es, függőlegesen egy **6 cm**-es nyilat rajzolunk – a nyilak hegye mutatja az irányítást." },
      ],
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 9 */
    {
      n: 9, cim: "Feladatmegoldás: skalárok és vektorok",
      tanterv: "Alkalmazások, feladatmegoldás: skaláris és vektoriális mennyiségek, Püthagorasz tétele",
      szoveg: `## Összefoglaló

| | Skaláris mennyiség | Vektoriális mennyiség |
| Mi jellemzi? | számérték (+ mértékegység) | nagyság, irány, irányítás, támadáspont |
| Példák | tömeg, idő, térfogat, sűrűség, hőmérséklet | elmozdulás, sebesség, gyorsulás, erő |
| Hogyan számolunk? | számtan, algebra | mértani szerkesztés, Püthagorasz tétele |

## Feladatmegoldási tanácsok

- Döntsd el először: skaláris vagy vektoriális mennyiségről van szó?
- Vektoroknál **rajzolj**: válassz léptéket, és ábrázold a vektorokat nyíllal.
- Ha két vektor merőleges, a „harmadik oldalt” Püthagorasz tételével számítod ki.`,
      gyakorlo: ["pitagorasz", "ero-leptek", "vektor-szam"],
      teszt: "7/10",
      feladatok: [1, 3, 4, 5, 6],
      kidolgozott: [
        { cim: "elmozdulás", feladat: "Egy hangya 30 cm-t mászik egyenesen előre, majd derékszögben elfordulva 40 cm-t. Mekkora utat tett meg, és mekkora az elmozdulása?",
          megoldas: "A megtett út: 30 cm + 40 cm = **70 cm**.\n\nAz elmozdulás a kezdő- és a végpontot összekötő vektor, egy derékszögű háromszög átfogója: d² = 30² + 40² = 900 + 1600 = 2500 → **d = 50 cm**." },
        { cim: "lépték", feladat: "Egy 120 N nagyságú erővektor 8 cm hosszú. Mekkora annak az erőnek a nagysága, amelyet ugyanebben a léptékben 6 cm-es vektor ábrázol?",
          megoldas: "Lépték: 120 N : 8 cm = 15 N/cm (1 cm ↔ 15 N).\n\nF = 6 cm · 15 N/cm = **90 N**." },
      ],
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 10 */
    {
      n: 10, cim: "Felmérő: matematikai eljárások és modellek",
      tanterv: "Értékelés: fizikai mennyiségek, kísérlet, Püthagorasz tétele, skalárok és vektorok",
      szoveg: `## Mit kell tudnod?

- A fizikai mennyiségek csoportjai (alap/származtatott, skaláris/vektoriális, állapot/folyamat, változó/állandó).
- A kísérlet lépései és fajtái; a munkavédelmi szabályok.
- Püthagorasz tétele és alkalmazása.
- A vektor jellemzői, vektor szorzása számmal, ábrázolás léptékkel.

A gyakorló felmérőt a **Gyakorold** fülön találod.`,
      teszt: { cim: "Felmérő: matematikai modellek", kerdesek: [
        q("Melyik a hét SI-alapmennyiség egyike?", ["a hőmérséklet", "a sebesség", "a sűrűség", "az erő"], 0),
        q("Mely mennyiségnek kell ismerni a számértékét, irányát, irányítását és támadáspontját?", ["a vektoriálisnak", "a skalárisnak", "az állapotmennyiségnek", "az állandónak"], 0),
        q("Egy tárgy 3 m-t halad északra, majd 4 m-t nyugatra. Elmozdulása:", ["5 m északnyugat felé", "7 m nyugatra", "12 m északra", "1 m keletre"], 0),
        q("Befogók 5 cm és 12 cm. Az átfogó:", ["13 cm", "7 cm", "17 cm", "24,8 cm"], 0),
        q("A sűrűség…", ["anyagi állandónak tekintett származtatott mennyiség", "vektoriális mennyiség", "alapmennyiség", "egyetemes állandó"], 0),
        q("A sebesség SI-egysége:", ["m/s", "km/h", "m", "N"], 0),
        q("Ha egy erőnek csak a nagysága állandó, de az iránya változik, akkor az erő…", ["változik", "állandó", "nulla", "skalár"], 0),
        q("Melyik vektoriális mennyiséget mérjük newtonban?", ["az erőt", "a tömeget", "az időt", "a sebességet"], 0),
      ] },
      feladatMegj: "Ezen az órán felmérő van. Gyakorláshoz: a 9. óra feladatai és a Gyakorold fül.",
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 11 */
    {
      n: 11, cim: "A kölcsönhatás. Statikus és dinamikus hatás. Érintkezési és távolhatás",
      tanterv: "A kölcsönhatás. A kölcsönhatás következményei (statikus, dinamikus). Érintkezési és távolható kölcsönhatás",
      cel: ["felismerni a kölcsönhatást és két következményét", "megkülönböztetni az érintkezési kölcsönhatást és a távolhatást", "megkülönböztetni a rugalmas és a rugalmatlan alakváltozást"],
      szoveg: `## Mi történik a leeső tárgyakkal?

Ha egy tárgy leesik az asztalról, a padlóra hull, mert a **Föld vonzza** – ez **távolhatás**: a tárgy és a Föld nem érnek össze. A padlóval ütközve viszont **érintkezési** kölcsönhatás jön létre: egyes tárgyak (az üvegpohár) összetörnek, maradandóan megváltozik az alakjuk, mások (a radírgumi, a gumilabda) visszapattannak, és nem sérülnek.

## A kölcsönhatás következményei

| Statikus következmény | Dinamikus következmény |
| a test **alakja** változik meg | a test **mozgásállapota** változik meg |
| **rugalmas** alakváltozás: a hatás megszűnése után visszanyeri az alakját (labda, rugó) | a nyugvó test **elindul** |
| **rugalmatlan** (maradó) alakváltozás: megváltozott alakja megmarad (gyurma, összetört pohár) | a mozgó test **megáll**, **gyorsul**, **lassul** vagy **irányt változtat** |

*Példák a gumilabdával:* ha elengeded, a sebessége **nő** (a Föld gyorsítja); ha függőlegesen feldobod, felfelé menet **csökken**; ha vízszintesen eldobod, a pályája **elgörbül**.

## Érintkezési kölcsönhatás és távolhatás

- **Érintkezési:** a testek összeérnek – rúgás, tolás, húzás, ütközés, súrlódás.
- **Távolhatás:** a testek nem érnek össze – a Föld vonzása, a mágnes vonzása vagy taszítása, a feltöltött testek kölcsönhatása.`,
      jegyezd: ["Statikus következmény: alakváltozás (rugalmas vagy rugalmatlan).", "Dinamikus következmény: a mozgásállapot változása.", "Érintkezési kölcsönhatás és távolhatás."],
      magyarazat: "kolcsonhatas", kiserletezok: ["hatasok"],
      teszt: { cim: "A kölcsönhatás", kerdesek: [
        q("A leeső tárgyat a Föld vonzza. Ez…", ["távolhatás", "érintkezési kölcsönhatás", "nem kölcsönhatás", "súrlódás"], 0),
        q("Az üvegpohár összetörik a padlón. Milyen alakváltozás ez?", ["rugalmatlan (maradó)", "rugalmas", "dinamikus", "egyik sem"], 0),
        q("A feldobott labda sebessége felfelé menet…", ["csökken", "nő", "állandó", "nulla"], 0),
        q("Melyik dinamikus következmény?", ["a test irányt változtat", "a rugó megnyúlik", "a gyurma belapul", "a labda behorpad"], 0),
        q("Melyik érintkezési kölcsönhatás?", ["a láb megrúgja a labdát", "a mágnes vonzza a szöget", "a Föld vonzza a Holdat", "a feltöltött léggömb vonzza a hajat"], 0),
      ] },
      feladatok: [7],
      kiserletek: [{
        cim: "Ejtsük le!",
        kerdes: "Mi történik a különféle tárgyakkal, amikor a padlóval kölcsönhatásba kerülnek?",
        eszkozok: ["gumilabda", "radírgumi", "gyurmagolyó", "egy darab papír", "puha szivacs"],
        menet: ["Ejtsd le egymás után a tárgyakat ugyanakkora magasságból a padlóra.", "Figyeld meg, mi történik az alakjukkal és a mozgásukkal az ütközés után.", "Dobd fel a labdát függőlegesen, majd dobd el vízszintesen – figyeld a sebességét és a pályáját."],
        figyeld: ["Melyik tárgy nyeri vissza az alakját, melyik nem?", "Melyik pattan vissza?", "Hogyan változik a labda sebessége esés, illetve felfelé repülés közben?"],
        tablazat: { fej: ["Tárgy", "Mi történt az alakjával?", "Mi történt a mozgásával?", "Statikus / dinamikus"], sorok: 5 },
        kovetkeztetes: "A padlóval létrejövő **érintkezési** kölcsönhatásnak **statikus** (a gyurma rugalmatlanul belapul, a labda rugalmasan behorpad) és **dinamikus** következménye (a labda visszapattan, a többi megáll) is lehet. Esés közben a Föld **távolhatással** gyorsítja a tárgyakat; a feldobott labdát felfelé lassítja.",
        forras: TK7 + ", 20. o.",
      }],
    },
    /* ------------------------------------------------------------ 12 */
    {
      n: 12, cim: "Kölcsönhatások vizsgálata: szálon át, érintkezéssel, távolról",
      tanterv: "A kölcsönhatás és következményei – kísérleti vizsgálat",
      cel: ["kísérletekkel vizsgálni az érintkezési kölcsönhatást és a távolhatást", "megfigyelni a fonálon át ható erő hatásait"],
      szoveg: `## Kölcsönhatások a kísérletekben

Ezen az órán kísérletekkel vizsgáljuk a kölcsönhatásokat (a **Kísérlet** fülön):

- **Mágnes és acélgolyó** – a mágnes távolról is vonzza a golyót (távolhatás); a ceruzával meglökött golyó érintkezéssel indul el.
- **Kisautó cérnán** – a fonálon (szálon) át ható erőnek háromféle hatása lehet:
  - **húzó (vontató)** hatás – mozgásba hozza a testet;
  - **akadályozó** hatás – ellenáll a test mozgásának;
  - ha a fonál egy pontban rögzített, és a testet oldalra lökjük, a fonál a test pályáját **elgörbíti**: a test egy kör mentén mozog. Az ilyen, a középpont felé mutató erőt **centripetális erőnek** nevezzük.

:::tudd Jó tudni!
A kalapácsvető is centripetális erővel tartja körpályán a kalapácsot. Amikor elengedi, a kalapács a tehetetlensége miatt érintő irányban repül tovább.
:::`,
      jegyezd: ["A fonálon át ható erő húzhat, akadályozhat, vagy elgörbítheti a pályát (centripetális erő)."],
      magyarazat: "kolcsonhatas", kiserletezok: ["hatasok"],
      teszt: { cim: "Kölcsönhatások vizsgálata", kerdesek: [
        q("A mágnes és az acélgolyó kölcsönhatása…", ["távolhatás", "érintkezési", "súrlódás", "nincs ilyen"], 0),
        q("Mit tesz a rögzített fonál a meglökött kisautóval?", ["körpályára kényszeríti", "megállítja azonnal", "felgyorsítja egyenesen", "semmit"], 0),
        q("Hogy hívjuk a körpálya középpontja felé mutató erőt?", ["centripetális erő", "súly", "súrlódás", "rugalmas erő"], 0),
        q("Mi történik az elengedett kalapáccsal?", ["érintő irányban repül tovább", "tovább kering", "visszafelé repül", "azonnal leesik"], 0),
      ] },
      feladatok: [7],
      kiserletek: [
        {
          cim: "Mágnes, acélgolyó, ceruza",
          kerdes: "Hogyan hozható mozgásba egy acélgolyó érintkezéssel és távolról?",
          eszkozok: ["egy acélgolyó", "egy mágnes", "egy ceruza"],
          menet: ["Tedd a golyót az asztalra, és lassan közelítsd hozzá a mágnest.", "Ezután lökd meg a golyót a ceruza hegyével."],
          figyeld: ["Mikor indult el a golyó a mágnes közelítésekor? Hozzáért a mágnes?", "Mi történt a ceruzás lökésnél?"],
          kovetkeztetes: "Vannak erők, amelyek **távolról** hatnak (a mágnes és a golyó között), és vannak, amelyek csak a testek **érintkezési** helyén (a ceruza és a golyó között).",
          forras: TK7 + ", 23. o.",
        },
        {
          cim: "Kisautó cérnán",
          kerdes: "Milyen hatásai lehetnek a fonálon át ható erőnek?",
          eszkozok: ["cérna", "ragasztószalag", "motor nélküli játékautó"],
          menet: ["Ragaszd a cérna egyik végét a kisautóra, és tedd az autót vízszintes asztalra.", "Húzd vízszintesen a cérna szabad végét.", "Ragaszd a cérna másik végét az asztalra, és told az autót úgy, hogy távolodjon a ragasztástól.", "Végül lökd meg az autót a kifeszített cérnára merőleges irányban."],
          figyeld: ["Mit csinál az autó az egyes esetekben?", "Milyen pályán mozog az utolsó esetben?"],
          kovetkeztetes: "A fonálon át ható erő **húzhatja** (mozgásba hozhatja) a testet, **akadályozhatja** a mozgását, vagy – ha a fonál egy pontban rögzített – a középpont felé húzva **elgörbítheti** a pályáját: a kisautó körív mentén mozog. Ez utóbbi a **centripetális erő**.",
          forras: TK7 + ", 24. o.",
        },
      ],
    },
    /* ------------------------------------------------------------ 13 */
    {
      n: 13, cim: "Az erő, a kölcsönhatás mértéke. Az erővektor",
      tanterv: "Az erő – a kölcsönhatás mértéke. Érintkezési és távolható erők",
      cel: ["megfogalmazni, hogy az erő vektoriális mennyiség", "megnevezni az erővektor jellemzőit", "ábrázolni az erőt léptékkel"],
      szoveg: `## Könnyebb vagy nehezebb?

Egy homokkal teli kis ládát könnyebb eltolni, mint egy nagyot: a kezünk és a láda kölcsönhatása más-más erősségű. Az erősséget az **erő** méri.

:::def Meghatározás
Az **erő** vektoriális fizikai mennyiség, amely a testek kölcsönhatásának erősségét – a kölcsönhatás **mértékét** – jellemzi. Jellemzői:
- **támadáspont** – az a pont, amelyben az erő hat;
- **irány** – az az egyenes, amely mentén hat;
- **irányítás** – amerre hat, a támadásponttól a nyílhegy felé;
- **nagyság** – a számértéke.

SI-mértékegysége a **newton**: [F]<sub>SI</sub> = 1 N.
:::

Gondolj az íjra: a nyílvesszőt a húr egy adott pontjára illeszted (támadáspont), egy egyenes mentén célzol (irány), a céltábla felé lősz (irányítás), és minél jobban kihúzod a húrt, annál erősebben hat a nyílra (nagyság).

## Az erővektor

Az erőt **erővektorral** ábrázoljuk. Ahhoz, hogy az ábra mérvadó legyen, a vektor hossza **arányos** az erő nagyságával – ehhez léptéket választunk (pl. 1 cm ↔ 5 N).

## Érintkezési és távolható erők

- **Érintkezési erők:** a tolóerő, a húzóerő, a súrlódási erő, a rugalmas erő, a felület tartóereje.
- **Távolható erők:** a súly (a Föld vonzása), a mágneses erő, az elektromos erő.`,
      jegyezd: ["Az erő vektor: támadáspont, irány, irányítás, nagyság. Egysége a newton (N).", "Érintkezési erők és távolható erők."],
      magyarazat: "ero", kiserletezok: ["eroabra", "hatasok"],
      gyakorlo: ["ero-leptek"],
      teszt: { cim: "Az erő", kerdesek: [
        q("Mit mér az erő?", ["a kölcsönhatás erősségét", "a test tömegét", "a test térfogatát", "a test hőmérsékletét"], 0),
        q("Mi az erő SI-mértékegysége?", ["newton", "kilogramm", "joule", "pascal"], 0),
        q("Melyik NEM az erő jellemzője?", ["a sűrűsége", "a támadáspontja", "az iránya", "a nagysága"], 0),
        q("Melyik távolható erő?", ["a súly", "a súrlódási erő", "a tolóerő", "a rugalmas erő"], 0),
        q("Lépték: 1 cm ↔ 5 N. Mekkora erőt jelöl egy 4 cm-es nyíl?", ["20 N", "9 N", "1,25 N", "4 N"], 0),
      ] },
      feladatok: [8, 5],
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 14 */
    {
      n: 14, cim: "Az erő mérése. A dinamométer",
      tanterv: "Az erő mérése. A dinamométer",
      cel: ["megmagyarázni a dinamométer működését", "erőt mérni dinamométerrel", "saját dinamométert készíteni és skálázni"],
      szoveg: `## A dinamométer

Az erőt közvetlenül **dinamométerrel** (erőmérővel) mérjük. Részei: **rugó**, **kampós rúd**, **mutató** és **beosztásos skála**, egy tartóban összeszerelve.

Amikor húzzuk, vagy testet akasztunk a kampóra, a rugó megnyúlik, és a mutató a skálán az erő nagyságát mutatja **newtonban**. A működés alapja, hogy a rugó megnyúlása **egyenesen arányos** az alakváltoztató erővel:

$$ F = k · Δl $$

Ezért egyenletes a skála: egyenlő erőkhöz egyenlő megnyúlások tartoznak.

## A nehézségi gyorsulás meghatározása

Ha egy test súlyát (G) dinamométerrel, a tömegét (m) mérleggel mérjük, a **G / m** hányados minden testre ugyanannyi. Ez az állandó a hely **nehézségi gyorsulása**: g = G / m ≈ 9,8 N/kg (a feladatokban 10 N/kg).

:::tudd Mini-labor
A Kísérlet fülön leírjuk, hogyan készíthetsz saját dinamométert egy golyóstoll rugójából, kartonból és milliméterpapírból – és hogyan skálázhatod (hitelesítheted) ismert tömegű korongokkal.
:::`,
      jegyezd: ["A dinamométer működése: F = k · Δl, ezért egyenletes a skálája.", "g = G / m ≈ 9,8 N/kg (feladatokban 10 N/kg)."],
      magyarazat: "rugo", kiserletezok: ["skala-ero", "rugo"],
      gyakorlo: ["rugalmassagi-allando", "suly"],
      teszt: { cim: "A dinamométer", kerdesek: [
        q("Mi a dinamométer működésének alapja?", ["a rugó megnyúlása arányos az erővel", "a higany tágulása", "a mágnes vonzása", "a súrlódás"], 0),
        q("Egy alma súlya 2 N, tömege 200 g. Mennyi a G / m?", ["10 N/kg", "100 N/kg", "0,01 N/kg", "400 N/kg"], 0),
        q("Miért egyenletes a dinamométer skálája?", ["mert F = k · Δl (egyenes arányosság)", "mert a rugó nem nyúlik", "mert a mutató könnyű", "mert a skála papírból van"], 0),
        q("Mit mutat a dinamométer, ha egy test lóg rajta?", ["a test súlyát", "a test tömegét", "a test térfogatát", "a test sűrűségét"], 0),
      ] },
      feladatok: [9, 10],
      kiserletek: [
        {
          cim: "A nehézségi gyorsulás meghatározása",
          kerdes: "Mekkora a G / m hányados ott, ahol vagyunk?",
          eszkozok: ["dinamométer", "mérleg", "egy alma", "további tárgyak: tolltartó, radírgumi, kulcscsomó"],
          menet: ["Akaszd az almát a dinamométer kampójára, és olvasd le a súlyát (G) newtonban.", "Tedd az almát a mérlegre, és olvasd le a tömegét grammban; váltsd át kg-ba.", "Számítsd ki a G / m hányadost.", "Ismételd meg a többi tárggyal is."],
          figyeld: ["Mennyire egyformák a G / m hányadosok?"],
          tablazat: { fej: ["Tárgy", "G (N)", "m (kg)", "G / m (N/kg)"], sorok: 4 },
          kovetkeztetes: "A **G / m** hányados (a mérési hibán belül) **minden testre ugyanannyi**, kb. 9,8 N/kg. Ez a hely **nehézségi gyorsulása** (g).",
          forras: TK7 + ", 33. o.",
        },
        {
          cim: "Mini-labor: készíts és skálázz dinamométert!",
          kerdes: "Hogyan készíthetünk erőmérőt egy rugóból?",
          eszkozok: ["egy rugó (golyóstollból)", "kartonlap tartónak", "milliméterpapír", "drót vagy gemkapocs a mutatóhoz és a kampóhoz", "ragasztó", "ismert tömegű korongok vagy nehezékek (pl. 10 g-os érmék zacskóban)"],
          menet: ["Rögzítsd a rugó felső végét a kartonhoz, az alsó végére erősíts mutatót és kampót.", "Ragaszd a milliméterpapírt a kartonra a mutató mellé.", "Jelöld meg a mutató helyét terheletlenül: ez a 0.", "Akassz a kampóra ismert tömegeket, írd fel a megnyúlásokat, és számítsd ki: k = G / Δl.", "Az F = k · Δl összefüggéssel jelöld be a skálán a 0,1 N, 0,2 N… értékeket."],
          figyeld: ["Egyenlő közönként követik egymást a jelek?", "Mekkora a te rugód rugalmassági állandója?"],
          tablazat: { fej: ["Sorsz.", "m (kg)", "G (N)", "Δl (m)", "k (N/m)"], sorok: 5 },
          kovetkeztetes: "A rugó megnyúlása egyenesen arányos a ráakasztott test súlyával, ezért a skála **egyenletes**. A hitelesítés után a saját dinamométereddel is mérhetsz erőt.",
          forras: TK7 + ", 34. o.",
        },
      ],
    },
  ],
};
