/**
 * VI. osztály · III. modul – Kölcsönhatás, erő (31–38. óra) · Hőjelenségek eleje (39–42. óra, készül)
 * ----------------------------------------------------------------------------------
 * TANTERV (docs/12-tanterv.md, VI. o. „Tehetetlenség. Kölcsönhatás”):
 *   – Az erő, a kölcsönhatás mértéke · Példák erőkre (súly, súrlódási erő, rugalmas erő) · Mértékegység
 *   – Az erők mérése, az erőmérő · A tömeg és a súly kapcsolata
 *   Kompetenciák: erőmérés; az m/Δl hányados állandóságának ellenőrzése, táblázat, grafikon;
 *   súly, sűrűség, térfogat számolása; a súly a földgömb különböző pontjain; hatás–ellenhatás megfigyelése.
 *   A hivatalos VI. osztályos tankönyv (Minisztérium, Litera 2023, 54–62. o.) szerint a VI. osztályban van:
 *   az erő nyíllal (irány, irányítás), a kölcsönös erők egyenlősége (minőségileg), F = k · Δl (k, N/m),
 *   G = m · g (g = 9,8 N/kg), a súrlódás függése a nyomóerőtől és a felületektől (nem a felület nagyságától).
 *   NEM VI. osztályos (a VII-ben jön): erőábrázolás léptékkel, eredő erő (erők összegzése).
 * A feladatok számai a src/tasks/vi-3.js feladatmotorjaira mutatnak. g = 10 N/kg (pontosan 9,8 N/kg).
 */
const q = (kerdes, valaszok, jo, miert = "") => [kerdes, valaszok, jo, miert];

export default {
  ev: "6",
  modul: 3,
  leckek: [
    /* ------------------------------------------------------------ 31 */
    {
      n: 31, cim: "Az erő, a kölcsönhatás mértéke. A newton",
      tanterv: "Az erő, a kölcsönhatás mértéke. Mértékegység",
      cel: ["mi az erő, mi a jele és a mértékegysége", "hogyan ismerjük fel az erő hatásait", "hogy a kölcsönhatásban mindkét test hat a másikra"],
      szoveg: `
        ## Emlékszel még?
        Az előző órán láttuk: ha két test hat egymásra, **kölcsönhatásról** beszélünk. A kölcsönhatásnak kétféle hatása lehet:
        - **dinamikus hatás:** megváltozik a test *mozgásállapota* (elindul, megáll, gyorsul, lassul, irányt vált),
        - **sztatikus hatás:** megváltozik a test *alakja* (alakváltozás).

        Most azt tanuljuk meg, hogyan lehet a kölcsönhatás erősségét **mérni**.

        :::def Meghatározás
        Az **erő** a kölcsönhatás mértéke: megmutatja, milyen erős két test egymásra hatása.
        :::

        $$ jele: F · mértékegysége: newton (N) $$

        A mértékegységet Isaac Newton angol fizikus tiszteletére nevezték el. **1 N** körülbelül akkora erő, amekkorával egy 100 grammos csokoládé nyomja a tenyeredet.

        ## Az erőt nyíllal ábrázoljuk
        Az erő hatása attól is függ, **merre** hat: ha a labdát fölfelé rúgod, felrepül; ha oldalra, elgurul. Ezért az erőt **nyíllal** ábrázoljuk:
        - a nyíl **iránya** az az egyenes, amely mentén az erő hat (vízszintes, függőleges, ferde);
        - a nyíl **hegye** az **irányítást** mutatja (fölfelé, lefelé, jobbra, balra);
        - a nyíl kezdőpontja a **támadáspont** – ahol az erő a testre hat;
        - a hosszabb nyíl nagyobb erőt jelent.

        ## Mindkét test hat
        Ha meglököd a falat, a fal is visszanyom téged. Ha két korcsolyázó eltolja egymást, **mindketten** elmozdulnak. A kölcsönhatásban **mindkét test hat a másikra**: a két erő **egyenlő nagyságú**, de **ellentétes irányítású**, és mindegyik a **másik** testre hat.

        :::tudd Az alma is vonzza a Földet
        A Föld vonzza a leeső almát – de az alma is ugyanakkora erővel vonzza a Földet! Csak a Föld tömege olyan óriási, hogy ennek a hatása nem észrevehető.
        :::

        ## Érintkezéssel vagy anélkül
        | Érintkezéses kölcsönhatás | Távolhatás |
        |---|---|
        | lábbal megrúgott labda | a Föld vonzza a leeső almát |
        | kézzel összenyomott szivacs | a mágnes vonzza a vasszöget |
        | a fék megállítja a kereket | a megdörzsölt léggömb vonzza a hajszálakat |

        Ebben a modulban három gyakori erővel ismerkedünk meg: a **súllyal**, a **rugalmas erővel** és a **súrlódási erővel**.

        [[kiserletezo:hatasok]]
      `,
      jegyezd: ["Az erő a kölcsönhatás mértéke. Jele **F**, mértékegysége a **newton (N)**.", "Hatásai: mozgásállapot-változás (dinamikus) és alakváltozás (sztatikus).", "A kölcsönhatásban mindkét test hat a másikra."],
      tanarnak: "<p>Bemutató: labda, gyurma, mágnes + gemkapocs; két diák görkorcsolyán vagy két kiskocsi rugóval – mindkettő elmozdul (hatás–ellenhatás, csak megfigyelés).</p>",
      magyarazat: "ero", kiserletezok: ["hatasok"],
      teszt: { cim: "Az erő", kerdesek: [
        q("Mi az erő mértékegysége?", ["kilogramm (kg)", "newton (N)", "méter per szekundum (m/s)"], 1),
        q("Mit mér az erő?", ["a test tömegét", "a kölcsönhatás erősségét", "a test sebességét"], 1),
        q("A gyurma belapul. Milyen hatás ez?", ["sztatikus (alakváltozás)", "dinamikus (mozgásállapot-változás)"], 0),
        q("Melyik távolhatás?", ["a cipő benyomja a havat", "a mágnes vonzza a szöget", "a kéz összenyomja a szivacsot"], 1),
        q("Két korcsolyázó eltolja egymást. Mi történik?", ["csak az mozdul el, akit meglöktek", "mindketten elmozdulnak", "egyikük sem mozdul"], 1, "A kölcsönhatásban mindkét test hat a másikra."),
      ] },
      feladatok: [1, 2],
    },
    /* ------------------------------------------------------------ 32 */
    {
      n: 32, cim: "Az erő mérése. Az erőmérő",
      tanterv: "Az erők mérése, az erőmérő (dinamométer)",
      cel: ["hogyan működik az erőmérő", "mi a méréshatár és a beosztásérték", "hogyan mérünk erőt pontosan"],
      szoveg: `
        ## Az erőmérő
        Az erőt **erőmérővel** (más néven **dinamométerrel**) mérjük. Belsejében egy **rugó** van: minél nagyobb erő húzza, annál jobban megnyúlik. A rugóhoz rögzített mutató a skálán megmutatja az erőt newtonban.

        :::def Két fontos adat
        - **Méréshatár:** a legnagyobb erő, amelyet a műszer mérni tud (pl. 10 N). Nagyobb erő tönkreteheti a rugót!
        - **Beosztásérték:** mennyit ér a skála egy kis osztása (pl. 0,2 N).
        :::

        ## A beosztásérték kiszámítása
        Két számozott vonás közötti különbséget elosztjuk a köztük levő osztások számával.

        :::pelda Példa
        A 2 N és a 3 N között 5 osztás van: 1 N : 5 = **0,2 N**. Ha a mutató a 2 N után a 3. vonásnál áll: 2 N + 3 · 0,2 N = **2,6 N**.
        :::

        ## Hogyan mérünk?
        - Ellenőrizzük, hogy terheletlenül a mutató a **nullán** áll-e.
        - Az erőmérőt az erő **irányában** tartjuk (súlymérésnél függőlegesen).
        - Leolvasáskor a szemünk a mutatóval **egy magasságban** legyen.
        - A mérést többször megismételjük, és **átlagot** számolunk (I. modul).

        :::kiserlet Mérd meg!
        Mérd meg erőmérővel a tolltartód, egy teli kulacs és a táskád súlyát! Írd az eredményeket táblázatba. Melyik mérésnél kellett nagyobb méréshatárú erőmérő?
        :::

        [[kiserletezo:skala-ero]]
      `,
      jegyezd: ["Az erőt **erőmérővel (dinamométerrel)** mérjük; belsejében rugó van.", "**Méréshatár:** a legnagyobb mérhető erő. **Beosztásérték:** egy kis osztás értéke."],
      tanarnak: "<p>Mutassunk be két különböző méréshatárú erőmérőt; a diákok számolják ki mindkettő beosztásértékét.</p>",
      magyarazat: "rugo", kiserletezok: ["skala-ero"],
      teszt: { cim: "Az erő mérése", kerdesek: [
        q("Mivel mérjük az erőt?", ["kétkarú mérleggel", "erőmérővel (dinamométerrel)", "mérőhengerrel"], 1),
        q("Mi található az erőmérő belsejében?", ["rugó", "mágnes", "folyadék"], 0),
        q("Két számozott vonás között 1 N van, 10 osztással. Mennyi a beosztásérték?", ["0,1 N", "1 N", "10 N"], 0),
        q("Mi a méréshatár?", ["a legkisebb mérhető erő", "a legnagyobb mérhető erő", "a skála hossza"], 1),
        q("Mit tegyél mérés előtt?", ["ellenőrizd, hogy a mutató nullán áll-e", "rázd meg a műszert", "semmit"], 0),
      ] },
      feladatok: [3, 4],
    },
    /* ------------------------------------------------------------ 33 */
    {
      n: 33, cim: "A súly",
      tanterv: "Példák erőkre: a súly · a súly a földgömb különböző pontjain",
      cel: ["mi a súly", "merre mutat a súly", "mi a különbség a tömeg és a súly között", "hol nagyobb és hol kisebb a súly"],
      szoveg: `
        ## Miért esnek le a testek?
        Az elengedett test leesik, a feldobott labda visszahull. A Föld minden testet **maga felé vonz** – érintkezés nélkül, távolhatással.

        :::def Meghatározás
        Azt az erőt, amellyel a Föld vonzza a testeket, **súlynak** nevezzük. Jele: **G**. Mértékegysége a newton (N).
        :::

        A súly mindig **függőlegesen lefelé**, a Föld középpontja felé mutat.

        :::tudd Függőón
        A kőművesek egy zsinórra kötött nehezékkel, a **függőónnal** ellenőrzik, hogy a fal függőleges-e – a zsinór a súly irányát mutatja.
        :::

        ## Tömeg és súly – nem ugyanaz!
        | | Tömeg | Súly |
        |---|---|---|
        | Mit mér? | a test tehetetlenségét | a Föld vonzását |
        | Jele | m | G |
        | Mértékegysége | kilogramm (kg) | newton (N) |
        | Mivel mérjük? | kétkarú mérleggel | erőmérővel |
        | Ha máshová visszük | ugyanannyi | megváltozhat |

        ## Hol mennyi a súly?
        Ugyanannak a testnek a súlya **nem mindenhol ugyanakkora**:
        - a Föld **sarkain** egy kicsit nagyobb, az **Egyenlítőn** egy kicsit kisebb,
        - **magas hegyen** egy kicsit kisebb, mint a tengerparton,
        - a **Holdon** kb. hatodannyi, mint a Földön, mert a Hold gyengébben vonz.

        A tömeg közben mindenhol ugyanannyi marad!

        [[kiserletezo:suly]]
      `,
      jegyezd: ["A **súly (G)** az az erő, amellyel a Föld vonzza a testet; függőlegesen lefelé mutat; mértékegysége a newton.", "A tömeg mindenhol ugyanannyi, a súly attól függ, hol van a test."],
      magyarazat: "suly", kiserletezok: ["suly"],
      teszt: { cim: "A súly", kerdesek: [
        q("Merre mutat a súly?", ["függőlegesen fölfelé", "függőlegesen lefelé", "vízszintesen"], 1),
        q("Mi a súly mértékegysége?", ["kg", "N", "g"], 1),
        q("Mivel mérjük a súlyt?", ["kétkarú mérleggel", "erőmérővel", "vonalzóval"], 1),
        q("Hol a legnagyobb ugyanannak a testnek a súlya a Földön?", ["az Egyenlítőn", "a sarkokon", "egy magas hegy csúcsán"], 1),
        q("Egy űrhajós a Holdra utazik. Mi változik?", ["a tömege", "a súlya", "egyik sem"], 1, "A tömeg ugyanaz marad, de a Hold gyengébben vonz."),
      ] },
      feladatok: [5, 6],
    },
    /* ------------------------------------------------------------ 34 */
    {
      n: 34, cim: "A tömeg és a súly kapcsolata",
      tanterv: "A tömeg és a súly kapcsolata · a súly kiszámítása",
      cel: ["mérésekkel megállapítani a tömeg és a súly kapcsolatát", "kiszámítani a súlyt a tömegből és a tömeget a súlyból"],
      szoveg: `
        ## Vizsgáljuk meg!
        :::kiserlet Mérés
        Akassz erőmérőre 100 g-os, 200 g-os és 300 g-os testeket! Írd le a súlyukat, és számítsd ki minden esetben a **G / m** hányadost!
        :::

        | m (kg) | 0,1 | 0,2 | 0,3 |
        |---|---|---|---|
        | G (N) | 1 | 2 | 3 |
        | G / m (N/kg) | 10 | 10 | 10 |

        Mit látunk? Kétszer akkora tömegnek kétszer akkora a súlya. A **G / m hányados mindig ugyanannyi**: a súly **egyenesen arányos** a tömeggel.

        $$ G = m · g $$

        :::def A g jelentése
        A **g** megmutatja, mekkora erővel vonzza a Föld az **1 kg** tömegű testet. A Földön **g ≈ 9,8 N/kg ≈ 10 N/kg**. (A feladatokban 10 N/kg-mal számolunk.)
        :::

        :::pelda Kidolgozott példa
        Mekkora egy 25 kg-os krumpliszsák súlya? G = m · g = 25 kg · 10 N/kg = **250 N**
        :::

        :::pelda Visszafelé
        Egy test súlya 80 N. Mekkora a tömege? m = G / g = 80 N : 10 N/kg = **8 kg**
        :::

        :::figyelj Vigyázz!
        A képletben a tömeget **kilogrammban** kell beírni! 300 g = 0,3 kg → G = 0,3 · 10 = 3 N.
        :::

        ## Más égitesteken
        | Égitest | g (N/kg) |
        |---|---|
        | Föld | 9,8 |
        | Hold | 1,6 |
        | Mars | 3,7 |
        | Jupiter | 24,8 |

        [[kiserletezo:suly]]
      `,
      jegyezd: ["A súly egyenesen arányos a tömeggel: **G = m · g**, a Földön g ≈ 10 N/kg.", "**m = G / g** · a tömeget kg-ban írjuk a képletbe."],
      tanarnak: "<p>A G/m hányadost a diákok maguk számolják ki a mérésből – a képletet ők „fedezik fel”.</p>",
      magyarazat: "suly", kiserletezok: ["suly"], gyakorlo: ["suly", "tomeg-sulybol", "suly-hold"],
      teszt: { cim: "A tömeg és a súly kapcsolata", kerdesek: [
        q("Mekkora egy 5 kg-os test súlya? (g = 10 N/kg)", ["0,5 N", "5 N", "50 N"], 2),
        q("Mekkora egy 200 g-os test súlya?", ["2 N", "20 N", "2000 N"], 0, "200 g = 0,2 kg; 0,2 · 10 = 2 N"),
        q("Egy test súlya 350 N. Mekkora a tömege?", ["3,5 kg", "35 kg", "3500 kg"], 1),
        q("Mit mutat meg a g?", ["mekkora erővel vonzza a Föld az 1 kg-os testet", "a test sebességét", "a test sűrűségét"], 0),
        q("Ha egy test tömege kétszer nagyobb, a súlya…", ["kétszer nagyobb", "ugyanannyi", "kétszer kisebb"], 0),
      ] },
      feladatok: [8, 9, 10, 7],
    },
    /* ------------------------------------------------------------ 35 */
    {
      n: 35, cim: "A rugalmas erő. A rugó megnyúlása",
      tanterv: "Példák erőkre: a rugalmas erő · a rugó megnyúlása és a ráakasztott tömeg (m/Δl állandó; táblázat, grafikon)",
      cel: ["mi a rugalmas és a maradandó alakváltozás", "mi a rugalmas erő", "mérésekkel megállapítani, hogyan függ a rugó megnyúlása a ráakasztott tömegtől"],
      szoveg: `
        ## Kétféle alakváltozás
        :::def Meghatározás
        **Rugalmas** az alakváltozás, ha az erő megszűnése után a test **visszanyeri** eredeti alakját (rugó, gumiszalag, ugródeszka).
        **Maradandó (képlékeny)** az alakváltozás, ha a test alakja **megmarad** megváltozva (gyurma, agyag, összenyomott alumíniumdoboz).
        :::

        ## A rugalmas erő
        A megnyújtott rugó vissza akar húzódni: **rugalmas erővel** hat arra a testre, amely megnyújtotta. A rugalmas erő **ellentétes irányba** mutat, mint a megnyújtó erő.

        ## Vizsgáljuk meg!
        :::kiserlet Mérés
        Akassz a rugóra egyenként 50 g-os nehezékeket! Mérd meg minden esetben a **megnyúlást (Δl)**, és írd táblázatba. Számítsd ki az **m / Δl** hányadost!
        :::

        | m (g) | 50 | 100 | 150 | 200 |
        |---|---|---|---|---|
        | Δl (cm) | | | | |
        | m / Δl (g/cm) | | | | |

        Azt tapasztaljuk, hogy kétszer akkora tömeg kétszer annyira nyújtja meg a rugót: **a megnyúlás egyenesen arányos a ráakasztott tömeggel**, az **m / Δl hányados állandó**.
        Ha a mérési pontokat grafikonon ábrázoljuk (vízszintesen a tömeg, függőlegesen a megnyúlás), egy **origón átmenő egyenest** kapunk.

        ## A rugalmassági állandó
        A ráakasztott test súlya a rugót megnyújtó **alakváltoztató erő** (F). Mivel a súly arányos a tömeggel, a megnyúlás az alakváltoztató erővel is egyenesen arányos:

        $$ F = k · Δl $$

        :::def Meghatározás
        A **k** a rugó **rugalmassági állandója**: megmutatja, mekkora erő nyújtja meg a rugót egységnyi hosszúsággal. Kiszámítása: **k = F / Δl**. SI-mértékegysége a **newton per méter (N/m)**.
        :::

        Minél **merevebb** a rugó, annál nagyobb a k: ugyanakkora erő kevésbé nyújtja meg. Egy golyóstoll rugójának kicsi, egy autó lengéscsillapító rugójának nagyon nagy a rugalmassági állandója.

        *Példa:* egy rugót 2 N erő 4 cm-rel nyújt meg. Δl = 4 cm = 0,04 m, k = 2 N : 0,04 m = **50 N/m**. Ez azt jelenti, hogy 1 m-es megnyúláshoz 50 N kellene – vagy 1 cm-hez 0,5 N.

        Az F–Δl grafikon is origón átmenő egyenes; a meredekebb egyenes merevebb (nagyobb k-jú) rugót jelent.

        :::figyelj Rugalmassági határ
        Ha túl nagy tömeget akasztunk rá, a rugó maradandóan megnyúlik, és többé nem húzódik vissza. Ezért van az erőmérőnek méréshatára.
        :::

        [[kiserletezo:rugo]]
      `,
      jegyezd: ["Rugalmas alakváltozás: visszanyeri az alakját; maradandó: nem.", "A rugalmas erő a megnyújtó erővel ellentétes irányú.", "A rugó megnyúlása egyenesen arányos a ráakasztott tömeggel (**m / Δl = állandó**) és az alakváltoztató erővel: **F = k · Δl**.", "A rugalmassági állandó: **k = F / Δl**, egysége N/m."],
      kiserletek: [{
        cim: "A dinamométer rugója",
        kerdes: "Hogyan függ a rugó megnyúlása az alakváltoztató erőtől? Mekkora a rugó rugalmassági állandója?",
        eszkozok: ["dinamométer (vagy rugó állványon)", "kampós rúd korongokkal (vagy egyforma nehezékek)", "milliméterpapír", "vonalzó"],
        menet: ["Jelöljétek be a milliméterpapíron a rugó kezdeti hosszát (vagy a mutató kezdő helyzetét).", "Akasszátok a kampós rudat a dinamométerre, olvassátok le az erőt (F), és mérjétek meg a megnyúlást (Δl).", "Ismételjétek meg hétszer, minden mérés előtt egy újabb korongot téve a rúdra.", "Minden mérésre számítsátok ki: k = F / Δl, majd a k átlagát és az átlagos hibát.", "Ábrázoljátok grafikonon az erőt a megnyúlás függvényében (vízszintesen Δl, függőlegesen F)."],
        figyeld: ["Mi nyújtja meg a dinamométer rugóját? Mi itt az alakváltoztató erő?", "Hogyan változik a megnyúlás, ha az erő nő?", "Mennyire állandó a k hányados?"],
        tablazat: { fej: ["Sorsz.", "F (N)", "Δl (m)", "k = F / Δl (N/m)", "k átl (N/m)", "Δk (N/m)"], sorok: 7 },
        kovetkeztetes: "A rugót a ráakasztott test súlya nyújtja meg – ez az alakváltoztató erő. A megnyúlás **egyenesen arányos** az erővel: kétszer akkora erő kétszer akkora megnyúlást okoz, a **k = F / Δl** hányados (a mérési hibán belül) **állandó**. A grafikon origón átmenő egyenes. Ez a rugó rugalmassági állandója: **F = k · Δl**.",
        forras: "VI. osztályos fizika tankönyv (Minisztérium, Litera 2023), 59. o.; Tanterv: az m/Δl hányados állandóságának ellenőrzése",
      }],
      tanarnak: "<p>Csoportmunka (3–4 fő): rugó, állvány, vonalzó, 50 g-os nehezékek; milliméterpapíron grafikon. A Próbáld fül kísérletezője ugyanezt szimulálja, a táblázat és a grafikon automatikusan készül.</p>",
      magyarazat: "rugo", kiserletezok: ["rugo"], gyakorlo: ["rugo-aranyos", "rugalmassagi-allando"],
      teszt: { cim: "A rugalmas erő", kerdesek: [
        q("Melyik alakváltozás rugalmas?", ["a gyurma belapul", "a gumiszalag megnyúlik, majd visszaugrik", "az alumíniumdoboz összenyomódik"], 1),
        q("Merre mutat a rugalmas erő?", ["ugyanarra, mint a megnyújtó erő", "a megnyújtó erővel ellentétesen", "mindig vízszintesen"], 1),
        q("Egy rugó 100 g-tól 2 cm-t nyúlik. Mennyit nyúlik 300 g-tól?", ["3 cm", "4 cm", "6 cm"], 2, "Háromszoros tömeg → háromszoros megnyúlás."),
        q("Mit mutat, ha az m / Δl hányados minden mérésnél ugyanannyi?", ["hogy a megnyúlás arányos a tömeggel", "hogy elrontottuk a mérést", "hogy a rugó elszakadt"], 0),
      ] },
      feladatok: [12, 13, 14, 15],
    },
    /* ------------------------------------------------------------ 36 */
    {
      n: 36, cim: "A súrlódási erő",
      tanterv: "Példák erőkre: a súrlódási erő",
      cel: ["mi a súrlódási erő és merre mutat", "mitől függ a súrlódás", "hogyan mérjük", "mikor hasznos és mikor káros"],
      szoveg: `
        ## A láthatatlan fék
        A meglökött könyv egy darabig csúszik az asztalon, aztán megáll. A mozgását a **súrlódási erő** fékezi.

        :::def Meghatározás
        A **súrlódási erő** két érintkező test felülete között lép fel, ha egymáson elmozdulnak (vagy el akarnak mozdulni). Mindig a mozgással **ellentétes irányba** mutat.
        :::

        ## Honnan ered?
        A legsimább felület is egyenetlen, ha nagyítóval nézzük: apró dudorok és mélyedések vannak rajta. Amikor két test érintkezik, ezek egymásba akadnak. Csúszáskor az egyenetlenségek egymáshoz dörzsölődnek, letörnek – ez fékezi a mozgást.

        ## Mitől függ?
        - A felületek **minőségétől**: érdesebb felületen nagyobb (csiszolópapír), simábbon kisebb (jég).
        - Attól, **mennyire nyomja** a test az alátámasztást (a **nyomóerőtől**): a megrakott szekrényt nehezebb eltolni, mint az üreset. Vízszintes felületen a nyomóerő a test súlyával egyenlő, és a súrlódási erő **egyenesen arányos** vele: kétszer akkora nyomóerő – kétszer akkora súrlódás.
        - **Nem függ** az érintkező felületek **nagyságától**: egy téglát ugyanakkora erővel kell húzni, akár a széles, akár a keskeny oldalán fekszik.
        - Ha a test **gördül**, sokkal kisebb, mint ha csúszik – ezért van a járműveknek kereke.

        ## Hogyan mérjük?
        A testet erőmérővel **egyenletesen** (állandó sebességgel) húzzuk. Ilyenkor a **húzóerő ugyanakkora, mint a súrlódási erő** – az erőmérő tehát a súrlódási erőt mutatja.

        ## Hasznos vagy káros?
        | Hasznos – növeljük | Káros – csökkentjük |
        |---|---|
        | járás, fékezés, a szög megmarad a falban | a gépek alkatrészei kopnak és melegszenek |
        | homokot szórunk a jégre, mintás a cipőtalp | olajozzuk a láncot és a zsanért |
        | a tornászok magnéziumport használnak | golyóscsapágy, görgők a bútorok alatt |

        [[kiserletezo:surlodas]]
      `,
      jegyezd: ["A súrlódási erő a mozgással ellentétes irányú.", "Egyenesen arányos a nyomóerővel, függ a felületek minőségétől, de nem függ az érintkezési felület nagyságától; gördülésnél sokkal kisebb.", "Egyenletes húzáskor az erőmérő a súrlódási erőt mutatja.", "Hasznos (járás, fékezés) és káros (kopás, melegedés) is lehet."],
      kiserletek: [{
        cim: "Mitől függ a csúszási súrlódás?",
        kerdes: "Hogyan változik a súrlódási erő, ha nő a nyomóerő, ha más a felület, és ha a test másik oldalán csúszik?",
        eszkozok: ["dinamométer", "kampós fahasáb (vagy egy tégla alakú doboz)", "néhány nehezék (vagy egy második hasáb)", "különböző felületek: asztallap, törülköző, csiszolópapír"],
        menet: ["Húzzátok a hasábot a dinamométerrel **egyenletesen** a vízszintes asztalon, és olvassátok le az erőt.", "Tegyetek a hasábra egy, majd két nehezéket (vagy hasábot), és mérjétek meg újra.", "Húzzátok a hasábot törülközőn, majd csiszolópapíron is.", "Fordítsátok a hasábot a keskenyebb oldalára, és mérjétek meg újra az asztalon."],
        figyeld: ["Mit mutat a dinamométer az egyes esetekben?", "Hányszorosára nő a súrlódás, ha kétszer akkora a nyomóerő?", "Változott-e a súrlódás, amikor a hasáb a keskeny oldalán csúszott?"],
        tablazat: { fej: ["Eset", "Felület", "Nyomóerő (hány hasáb)", "F (N)"], sorok: 6 },
        kovetkeztetes: "Egyenletes húzáskor a húzóerő egyenlő a súrlódási erővel. A súrlódási erő **egyenesen arányos a nyomóerővel** (két hasáb → kétszeres erő), **függ a felületek minőségétől** (törülközőn, csiszolópapíron nagyobb), de **nem függ** az érintkezési felület **nagyságától** (a keskeny oldalon ugyanannyi).",
        forras: "VI. osztályos fizika tankönyv (Minisztérium, Litera 2023), 61–62. o.",
      }],
      tanarnak: "<p>Vita: „Mi lenne, ha egy napra megszűnne a súrlódás?” – a diákok 2 percben gyűjtsenek következményeket.</p>",
      magyarazat: "surlodas", kiserletezok: ["surlodas"], gyakorlo: ["surlodas-nyomoero"],
      teszt: { cim: "A súrlódási erő", kerdesek: [
        q("Merre mutat a súrlódási erő?", ["a mozgás irányába", "a mozgással ellentétesen", "fölfelé"], 1),
        q("Hol a legkisebb a súrlódás?", ["csiszolópapíron", "fán", "jégen"], 2),
        q("Miért szórnak homokot a jeges útra?", ["hogy csökkenjen a súrlódás", "hogy nőjön a súrlódás", "hogy olvadjon a jég"], 1),
        q("Miért olajozzuk a kerékpár láncát?", ["hogy csökkenjen a súrlódás és a kopás", "hogy nőjön a súrlódás", "hogy fényes legyen"], 0),
        q("Egyenletes húzáskor az erőmérő 3 N-t mutat. Mekkora a súrlódás?", ["0 N", "3 N", "6 N"], 1),
      ] },
      feladatok: [17, 18, 19],
    },
    /* ------------------------------------------------------------ 37 */
    {
      n: 37, cim: "Feladatmegoldás: erők",
      tanterv: "Számolás: súly, sűrűség, térfogat · mérési adatok kiértékelése",
      cel: ["a súly, a tömeg, a sűrűség és a térfogat kiszámítását együtt alkalmazni", "mérési táblázatot kiértékelni"],
      szoveg: `
        ## Hogyan oldj meg egy feladatot?
        - **Olvasd el kétszer!** Mi történik? Rajzold le!
        - **Írd ki az adatokat** a mértékegységükkel, és azt, amit keresel.
        - **Egységesíts:** a tömeg kg-ban, az erő N-ban legyen.
        - **Válaszd ki a képletet**, és csak utána helyettesíts be.
        - **Ellenőrizd:** reális-e az eredmény?

        ## Amit eddig tanultunk
        | Mit számolunk? | Képlet |
        |---|---|
        | sűrűség (II. modul) | ρ = m / V |
        | tömeg a sűrűségből | m = ρ · V |
        | súly | G = m · g (g ≈ 10 N/kg) |
        | tömeg a súlyból | m = G / g |
        | rugó | a megnyúlás arányos a tömeggel (m / Δl állandó) |

        :::pelda Kidolgozott példa
        Mekkora egy 20 cm³ térfogatú vasdarab súlya? (ρ = 7,8 g/cm³)
        - 1. lépés – a tömeg: m = ρ · V = 7,8 · 20 = 156 g = 0,156 kg.
        - 2. lépés – a súly: G = m · g = 0,156 · 10 = **1,56 N**.
        :::

        Gyakorolj: a **Gyakorold** fülön mindig új számokkal kapsz feladatot, a **Feladatok** fülön pedig minden feladatot újra kérhetsz más adatokkal.
      `,
      gyakorlo: ["suly", "tomeg-sulybol", "suly-surusegbol", "rugo-aranyos"],
      feladatok: [11, 16],
    },
    /* ------------------------------------------------------------ 38 */
    {
      n: 38, cim: "Összefoglalás és felmérő: kölcsönhatás, erő",
      tanterv: "A „Tehetetlenség. Kölcsönhatás” terület összefoglalása",
      cel: ["átismételni a kölcsönhatásról és az erőkről tanultakat a felmérő előtt"],
      szoveg: `
        ## Fogalomtérkép
        | Fogalom | Lényeg |
        |---|---|
        | kölcsönhatás | két test hat egymásra; hatása lehet dinamikus vagy sztatikus |
        | erő (F) | a kölcsönhatás mértéke, mértékegysége a newton (N) |
        | erőmérő | rugós műszer; méréshatár, beosztásérték |
        | súly (G) | a Föld vonzása, függőlegesen lefelé; G = m · g |
        | rugalmas erő | a rugó megnyúlása arányos a ráakasztott tömeggel |
        | súrlódási erő | a mozgással ellentétes; függ a felülettől és a nyomástól |

        :::jegyezd Gyakori hibák
        - A tömeget (kg) és a súlyt (N) összekeverni.
        - A G = m · g képletbe grammot írni kilogramm helyett.
        - Elfelejteni, hogy a súrlódás a mozgással **ellentétes**.
        :::

        A felmérő előtt nézd át a modul **feladatlapját**, és oldd meg az összefoglaló tesztet!
      `,
      feladatMegj: "Ismétlés: oldd meg a modul feladatlapjáról azokat a feladatokat, amelyeket még nem oldottál meg (utána felmérő).",
      teszt: { cim: "Összefoglaló teszt – kölcsönhatás, erő", kerdesek: [
        q("Mi az erő mértékegysége?", ["kg", "N", "m/s"], 1),
        q("Melyik dinamikus hatás?", ["a rugó megnyúlik", "a labda elindul", "a gyurma belapul"], 1),
        q("Két számozott vonás között 2 N van, 4 osztással. Mennyi a beosztásérték?", ["0,5 N", "2 N", "4 N"], 0),
        q("Mekkora egy 12 kg-os test súlya?", ["1,2 N", "12 N", "120 N"], 2),
        q("Egy test súlya 45 N. Mekkora a tömege?", ["4,5 kg", "45 kg", "450 kg"], 0),
        q("A Holdon az űrhajós…", ["tömege kisebb", "súlya kisebb", "tömege és súlya is nagyobb"], 1),
        q("Egy rugó 50 g-tól 1 cm-t nyúlik. Mennyit nyúlik 200 g-tól?", ["2 cm", "4 cm", "200 cm"], 1),
        q("Melyik alakváltozás maradandó?", ["a megnyújtott gumiszalagé", "a meggyúrt gyurmáé", "az ugródeszkáé"], 1),
        q("Hogyan csökkenthetjük a súrlódást?", ["homokot szórunk", "olajozunk", "mintás talpat használunk"], 1),
        q("Egyenletes húzáskor az erőmérő 4 N-t mutat. Mekkora a súrlódás?", ["0 N", "4 N", "8 N"], 1),
      ] },
      gyakorlo: ["suly", "tomeg-sulybol", "rugo-aranyos"],
      magyarazat: "ero",
    },

    /* ================= HŐJELENSÉGEK (tanterv: „Hőjelenségek – hőállapot, hőmérséklet”) ================= */
    /* ------------------------------------------------------------ 39 */
    {
      n: 39, cim: "Hőállapot, hőmérséklet. Hőmérsékleti egyensúly",
      tanterv: "Hőállapot, hőmérsékleti egyensúly, hőmérséklet. Termikus érintkezés",
      cel: ["mi a test hőállapota és a hőmérséklet", "miért nem bízhatunk az érzékeinkben", "mi történik, ha két különböző hőmérsékletű test érintkezik"],
      szoveg: `
        ## Meleg vagy hideg?
        A testek lehetnek hidegek, langyosak, melegek, forrók – ezt a test **hőállapotának** nevezzük. A hőállapotot érzékeinkkel csak durván tudjuk megítélni, és könnyen tévedünk.

        :::kiserlet Becsap a kezünk!
        Tegyél három tálba hideg, langyos és meleg vizet. Bal kezedet a hidegbe, jobb kezedet a melegbe tedd egy percre, aztán mindkettőt a langyosba! A bal kezed melegnek, a jobb hidegnek érzi ugyanazt a vizet.
        :::

        :::def Meghatározás
        A **hőmérséklet** a test hőállapotát jellemző fizikai mennyiség. Jele: **t**, mértékegysége a **Celsius-fok (°C)**. Hőmérővel mérjük.
        :::

        ## Termikus érintkezés és hőmérsékleti egyensúly
        Ha két különböző hőmérsékletű test érintkezik (**termikus érintkezés**), a melegebb **lehűl**, a hidegebb **felmelegszik**: a melegebb **hőt ad át** a hidegebbnek. Ez addig tart, amíg a hőmérsékletük egyforma nem lesz.

        :::def Hőmérsékleti egyensúly
        Ha az érintkező testek hőmérséklete egyenlővé vált, és már nem változik, a testek **hőmérsékleti egyensúlyban** vannak.
        :::

        Példák: a forró tea a szobában lehűl a szoba hőmérsékletére; a hűtőből kivett kóla felmelegszik; a lázmérő azért mutatja a testhőmérsékletet, mert néhány perc alatt egyensúlyba kerül a testünkkel.

        [[kiserletezo:hoegyensuly]]
      `,
      jegyezd: ["A **hőmérséklet (t)** a hőállapotot jellemzi; mértékegysége a **°C**; hőmérővel mérjük.", "Termikus érintkezéskor a melegebb test hőt ad a hidegebbnek, amíg **hőmérsékleti egyensúly** nem lesz."],
      kiserletek: [{
        cim: "Öt tárgy hőállapota",
        kerdes: "Mi történik, ha különböző hőállapotú tárgyak érintkeznek egymással?",
        eszkozok: ["egy jégkocka", "egy fémgolyó (vagy kanál)", "egy csésze meleg tea", "egy kiskanál, amelyet a teából vettünk ki", "egy szobahőmérsékletű műanyag edény"],
        menet: ["Tapintással rendezzétek sorba a tárgyakat a leghidegebbtől a legmelegebbig.", "Tegyétek a kiskanalat a teába, és lassan keverjétek meg.", "Tegyétek a jégkockát is a teába, és várjatok, amíg elolvad.", "Öntsétek a teát a műanyag edénybe, és tegyétek bele a fémgolyót. Várjatok néhány percet, majd tapintsátok meg őket újra."],
        figyeld: ["Biztosak lehettetek volna a sorrendben tapintás nélkül?", "Mi történt a jégkockával? Miért?", "Hasonlítsátok össze a végén az edény, a tea és a golyó hőállapotát!"],
        kovetkeztetes: "A melegebb testek lehűltek, a hidegebbek felmelegedtek, a jég elolvadt. A hőállapotok változása egy idő után **megszűnik**: a testek **hőegyensúlyba** kerültek, és ugyanaz lett a hőmérsékletük.",
        vigyazz: "A tea ne legyen forró, csak meleg – nagyon forró vagy nagyon hideg tárgy megégetheti, illetve megfagyaszthatja a bőrt.",
        forras: "VI. osztályos fizika tankönyv (Minisztérium, Litera 2023), 71. o.",
      }],
      tanarnak: "<p>A három tálas kísérletet érdemes bemutatni – a diákok a saját kezükön tapasztalják, miért kell mérőeszköz.</p>",
      magyarazat: "hoallapot", kiserletezok: ["hoegyensuly"],
      teszt: { cim: "Hőállapot, hőmérséklet", kerdesek: [
        q("Mi a hőmérséklet mértékegysége?", ["Celsius-fok (°C)", "newton (N)", "kilogramm (kg)"], 0),
        q("Mivel mérjük a hőmérsékletet?", ["erőmérővel", "hőmérővel", "mérőhengerrel"], 1),
        q("A forró tea a szobában hagyva…", ["tovább melegszik", "lehűl a szoba hőmérsékletére", "megfagy"], 1),
        q("Két test termikus érintkezésekor melyik ad hőt?", ["a melegebb", "a hidegebb", "a nagyobb"], 0),
        q("Miért nem jó a kezünkkel „mérni” a hőmérsékletet?", ["mert az érzékeink becsaphatnak", "mert a kéz mindig hideg", "mert a kezünk nem érzi a meleget"], 0),
      ] },
      feladatok: [20],
    },
    /* ------------------------------------------------------------ 40 */
    {
      n: 40, cim: "A hőmérséklet mérése. Hőmérsékleti skálák",
      tanterv: "A hőmérséklet mérése. Hőmérsékleti skálák · a hőmérséklet napi változásának grafikonja",
      cel: ["hogyan működik a folyadékos hőmérő", "a Celsius- és a Kelvin-skálát", "hogyan olvassuk le a hőmérőt és a hőmérséklet grafikonját"],
      szoveg: `
        ## A folyadékos hőmérő
        A hőmérő vékony üvegcsövében folyadék (alkohol vagy higany) van. Melegítéskor a folyadék **kitágul**, és feljebb kúszik a csőben; hűléskor **összehúzódik**, és lejjebb száll. A cső mellett skála van.

        ## A Celsius-skála
        Anders Celsius svéd csillagász két jól megismételhető pontot választott:
        - **0 °C** – az olvadó jég hőmérséklete,
        - **100 °C** – a forrásban levő víz hőmérséklete (normál légnyomáson).

        A kettő közötti távolságot 100 egyenlő részre osztotta: egy rész **1 °C**. A 0 °C alatti hőmérsékletek **negatívak** (pl. −5 °C, mínusz öt fok).

        ## A Kelvin-skála
        A tudományban a **Kelvin-skálát** is használják. Lépései ugyanakkorák, mint a Celsius-fokok, de a nullája a lehető leghidegebb hőmérséklet. Jele: **T**, mértékegysége a **kelvin (K)**.

        $$ T = t + 273 $$

        A Kelvin-skála nullája, az **abszolút nulla fok** (0 K = −273,15 °C) az a hőmérséklet, amelyen a részecskék hőmozgása megszűnne – ennél hidegebb nem létezhet. A hőmérséklet SI-mértékegysége a **kelvin**; a Kelvin-skálán mért hőmérsékletet **abszolút hőmérsékletnek** nevezzük. (Pontosan T = t + 273,15; a feladatokban 273-mal számolunk.)

        ## A Fahrenheit-skála
        Az Amerikai Egyesült Államokban a **Fahrenheit-skálát** használják (Daniel Gabriel Fahrenheit, 1724). Ezen a víz **32 °F**-on fagy meg és **212 °F**-on forr; egy Fahrenheit-fok 1,8-szer kisebb, mint egy Celsius-fok.

        $$ °F = °C · 1,8 + 32 $$

        | | Celsius (°C) | Kelvin (K) | Fahrenheit (°F) |
        |---|---|---|---|
        | abszolút nulla | −273,15 | 0 | −459,67 |
        | olvadó jég | 0 | 273 | 32 |
        | testhőmérséklet | 37 | 310 | 98,6 |
        | forrásban levő víz | 100 | 373 | 212 |

        :::figyelj Vigyázz a higanyos hőmérővel!
        A hőmérővel ne kavard a folyadékot, nehogy eltörjön. A higany **mérgező**: ha eltörik egy higanyos hőmérő, ne nyúlj hozzá, és azonnal szólj a tanárnak!
        :::

        ## Hogyan mérünk?
        - Állapítsd meg a **beosztásértéket** (mint az erőmérőnél)!
        - Várd meg, amíg a hőmérő **egyensúlyba kerül** a mért testtel (a szál már nem mozdul).
        - A szemed a folyadékszál tetejével **egy magasságban** legyen.

        ## A hőmérséklet napi változása
        Ha óránként leolvassuk a hőmérőt, és az adatokat grafikonon ábrázoljuk, látjuk, hogyan változik a hőmérséklet egy nap alatt: hajnalban a leghidegebb, délután a legmelegebb. Hegyen hidegebb van, mint a völgyben.

        [[kiserletezo:skala-ho]]
        [[kiserletezo:napihomerseklet]]
      `,
      jegyezd: ["Celsius-skála: 0 °C az olvadó jég, 100 °C a forrásban levő víz.", "**T = t + 273** (kelvin és Celsius-fok); a hőmérséklet SI-egysége a kelvin.", "Fahrenheit: **°F = °C · 1,8 + 32**.", "Leolvasás előtt: beosztásérték; várjuk meg az egyensúlyt."],
      kiserletek: [{
        cim: "Egy hét időjárása",
        kerdes: "Hogyan változik a levegő hőmérséklete egy nap alatt és egy héten át?",
        eszkozok: ["kültéri hőmérő (alkoholos vagy digitális)", "füzet a táblázatnak", "milliméterpapír a grafikonhoz"],
        menet: ["Egy héten át minden nap ugyanabban az időpontban – reggel, délben és este – olvasd le a kinti hőmérsékletet (árnyékban!).", "Jegyezd fel mellé az időjárást is (napos, felhős, esős, havas).", "Készíts grafikont: vízszintesen a napok (reggel–dél–este), függőlegesen a hőmérséklet °C-ban.", "Számítsd ki minden nap átlaghőmérsékletét."],
        figyeld: ["Mikor volt a leghidegebb és mikor a legmelegebb egy napon belül?", "Melyik nap volt a legnagyobb a napi ingadozás?", "Milyen hőmérő a legalkalmasabb a feladatra?"],
        tablazat: { fej: ["Nap", "reggel t (°C)", "délben t (°C)", "este t (°C)", "időjárás", "átlag (°C)"], sorok: 7 },
        kovetkeztetes: "A hőmérséklet egy napon belül változik: általában reggel a leghidegebb, kora délután a legmelegebb. A grafikonról egy pillantással leolvasható a változás. A hőmérőt árnyékban kell elhelyezni, különben a napsugárzás is melegíti.",
        forras: "VI. osztályos fizika tankönyv (Minisztérium, Litera 2023), 72. o. (portfólió); Tanterv: a hőmérséklet napi változásának grafikonja",
      }],
      tanarnak: "<p>Házi feladat (a tanterv ajánlja): egy héten át minden nap ugyanabban az órában leolvasni a hőmérsékletet, táblázatba írni és grafikont rajzolni.</p>",
      magyarazat: "hoallapot", kiserletezok: ["skala-ho", "napihomerseklet"], gyakorlo: ["homerseklet-valtozas", "celsius-kelvin", "celsius-fahrenheit", "atlaghomerseklet"],
      teszt: { cim: "A hőmérséklet mérése", kerdesek: [
        q("Hány fok az olvadó jég a Celsius-skálán?", ["0 °C", "100 °C", "273 °C"], 0),
        q("Hány kelvin 0 °C?", ["0 K", "100 K", "273 K"], 2),
        q("Miért száll fel a folyadékszál a hőmérőben melegítéskor?", ["mert a folyadék kitágul", "mert a cső összeszűkül", "mert a folyadék elpárolog"], 0),
        q("Reggel −4 °C, délben +6 °C. Mennyit emelkedett a hőmérséklet?", ["2 °C", "6 °C", "10 °C"], 2, "−4-től 0-ig 4 fok, onnan +6-ig még 6: összesen 10."),
        q("Mikor van általában a legmelegebb egy napon?", ["hajnalban", "kora délután", "éjfélkor"], 1),
      ] },
      feladatok: [21, 22, 23, 24],
    },
    /* ------------------------------------------------------------ 41 */
    {
      n: 41, cim: "Melegítés és hűtés. A hő terjedése",
      tanterv: "A hőállapot megváltozása. Melegítés, hűtés (a hő terjedése)",
      cel: ["hogyan változtatható meg egy test hőállapota", "a hő terjedésének három módját", "a jó és rossz hővezetőket"],
      szoveg: `
        ## Melegítés és hűtés
        Egy test **melegszik**, ha hőt kap egy melegebb testtől (tűz, napsugár, meleg víz), és **hűl**, ha hőt ad le egy hidegebbnek. A hő mindig magától a **melegebb** testtől a **hidegebb** felé terjed.

        ## A hő terjedésének három módja
        :::def Hővezetés
        A hő a test anyagában, részecskéről részecskére terjed, **anélkül, hogy az anyag elmozdulna**. Főleg szilárd testekben (a forró teába tett kanál nyele is felmelegszik).
        :::

        :::def Hőáramlás
        A felmelegedett **folyadék vagy gáz maga mozog**, és viszi magával a hőt: a meleg felszáll, a hideg lesüllyed (radiátor a szobában, víz a fazékban).
        :::

        :::def Hősugárzás
        A hő **anyag nélkül**, a légüres téren át is terjed (a Nap melege, a tábortűz melege az arcunkon).
        :::

        ## Jó és rossz hővezetők
        | Jó hővezetők | Rossz hővezetők (hőszigetelők) |
        |---|---|
        | fémek: réz, alumínium, vas, ezüst | fa, műanyag, üveg, gyapjú, levegő, hungarocell |

        :::tudd Alkalmazások
        A fazék fémből készül (jól vezeti a hőt az ételhez), a füle fából vagy műanyagból (ne égesse meg a kezünket). A kettős ablak két üvegtáblája közötti levegő szigetel. A téli kabát a sok bezárt levegő miatt melegít.
        :::
      `,
      jegyezd: ["A hő a melegebb testtől a hidegebb felé terjed.", "Három módja: **hővezetés**, **hőáramlás**, **hősugárzás**.", "A fémek jó hővezetők; a fa, a műanyag, a levegő hőszigetelők."],
      kiserletek: [{
        cim: "Meleg víz a hideg vízben",
        kerdes: "Hogyan változik a meleg és a hideg víz hőmérséklete, ha termikus érintkezésbe kerülnek?",
        eszkozok: ["egy nagyobb átlátszó edény hideg vízzel", "egy pohár meleg (nem forró) vízzel", "két hőmérő", "stopper", "milliméterpapír"],
        menet: ["Állítsátok a meleg vizes poharat a hideg vizes edénybe úgy, hogy a két víz ne keveredjen össze, de a pohár falán át érintkezzenek.", "Tegyetek egy-egy hőmérőt mindkét vízbe.", "Percenként olvassátok le mindkét hőmérőt, 10 percen át.", "Ábrázoljátok grafikonon mindkét hőmérsékletet az idő függvényében."],
        figyeld: ["Mi történik a két hőmérő által mutatott értékekkel?", "Mikor áll meg a változás?"],
        tablazat: { fej: ["t (min)", "meleg víz (°C)", "hideg víz (°C)"], sorok: 10 },
        kovetkeztetes: "A meleg víz hőmérséklete **csökken**, a hidegé **nő** – a meleg vízből hő adódik át a hideg vízbe. Egy idő után a két hőmérő **ugyanannyit** mutat, és már nem változik: kialakult a **hőegyensúly**. A közös hőmérséklet a hőegyensúlyi hőmérséklet. A grafikonon a két görbe egymás felé tart, majd összefut.",
        vigyazz: "A hőmérővel ne kavarjátok a vizet, nehogy eltörjön!",
        forras: "VI. osztályos fizika tankönyv (Minisztérium, Litera 2023), 75. o.",
      }],
      tanarnak: "<p>Bemutató: viaszdarabkák egy fém- és egy farúdon, a végüket melegítve – melyiken olvad le előbb? Áramlás: fűrészpor vagy teafű a melegített vízben.</p>",
      magyarazat: "hoterjedes",
      teszt: { cim: "A hő terjedése", kerdesek: [
        q("Hogyan jut el hozzánk a Nap melege?", ["hővezetéssel", "hőáramlással", "hősugárzással"], 2),
        q("A teába tett kanál nyele is felmelegszik. Ez…", ["hővezetés", "hőáramlás", "hősugárzás"], 0),
        q("Melyik jó hővezető?", ["fa", "réz", "gyapjú"], 1),
        q("Miért száll fel a radiátor fölött a levegő?", ["mert meleg, és a meleg levegő felszáll", "mert a radiátor fújja", "mert hideg"], 0),
        q("Miből készüljön a fazék füle?", ["rézből", "fából vagy műanyagból", "alumíniumból"], 1),
      ] },
      feladatok: [25, 26],
    },
    /* ------------------------------------------------------------ 42 */
    {
      n: 42, cim: "Hőtágulás és összehúzódás. Alkalmazások",
      tanterv: "A hőállapot-változás hatásai: hőtágulás/összehúzódás. Alkalmazások · egy rúd hossza melegítés közben",
      cel: ["hogy a szilárd, folyékony és légnemű testek melegítéskor kitágulnak", "a hőtágulás hasznát és veszélyeit a mindennapokban"],
      szoveg: `
        ## Melegben nagyobb, hidegben kisebb
        :::def Meghatározás
        Melegítéskor a testek **kitágulnak** (megnő a méretük, a térfogatuk), hűtéskor **összehúzódnak**. Ez a **hőtágulás**.
        :::

        :::kiserlet Golyó és gyűrű
        Egy fémgolyó hidegen éppen átfér egy fémgyűrűn. Melegítsd meg a golyót: már nem fér át! Hűlés után újra átesik.
        :::

        ## Szilárd, folyékony, légnemű
        - **Szilárd testek:** a melegített fémrúd hosszabb lesz (de csak kicsit: 1 m-es vasrúd 100 °C-os melegítéskor kb. 1 mm-t nyúlik).
        - **Folyadékok:** a hőmérő folyadéka kitágul és feljebb kúszik.
        - **Gázok:** az üveg szájára húzott léggömb meleg vízben felfúvódik. A gázok tágulnak a legjobban.

        :::kiserlet A rúd hossza melegítés közben
        Ha egy rúd hosszát melegítés közben mérjük, és táblázatba írjuk, azt látjuk: **egyenlő hőmérséklet-emelkedésre egyenlő megnyúlás** jut.
        :::

        ## Hőtágulás a mindennapokban
        - A **vasúti sínek** és a **hidak** elemei közé hézagot hagynak, különben nyáron meggörbülnének.
        - A **villanyvezetékek** nyáron jobban belógnak, télen feszesebbek.
        - A szoros **befőttesüveg-tető** meleg víz alatt könnyebben lecsavarható.
        - A vastag **üvegpohár** elrepedhet, ha hirtelen forró vizet öntünk bele.
        - A napon hagyott **léggömb** kidurranhat.

        [[kiserletezo:hotagulas]]
      `,
      jegyezd: ["Melegítéskor a testek kitágulnak, hűtéskor összehúzódnak.", "A gázok tágulnak a legjobban, a szilárd testek a legkevésbé.", "Alkalmazások és veszélyek: sínek, hidak, vezetékek, üvegpohár."],
      tanarnak: "<p>Ha van Gravesande-gyűrű (golyó és gyűrű), mutassuk be; ha nincs, az üvegre húzott léggömb meleg vízben is látványos.</p>",
      magyarazat: "hotagulas", kiserletezok: ["hotagulas"], gyakorlo: ["rud-tagulas"],
      teszt: { cim: "Hőtágulás", kerdesek: [
        q("Mi történik a fémrúddal melegítéskor?", ["megrövidül", "megnyúlik", "nem változik"], 1),
        q("Miért hagynak hézagot a sínek között?", ["hogy nyáron legyen hely a tágulásnak", "hogy olcsóbb legyen", "hogy zörögjön a vonat"], 0),
        q("Melyik tágul a legjobban melegítéskor?", ["a vas", "a víz", "a levegő"], 2),
        q("Nyáron a villanyvezeték…", ["jobban belóg", "feszesebb", "rövidebb"], 0),
        q("Mit tegyél a szoros befőttesüveg-tetővel?", ["tartsd hideg víz alá", "tartsd meleg víz alá", "tedd a fagyasztóba"], 1),
      ] },
      feladatok: [27, 28],
    },
  ],
};
