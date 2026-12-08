/**
 * VI. osztály · IV. modul – Hőjelenségek vége (43–46. óra) · Elektromos és mágneses jelenségek (47–56. óra)
 * ----------------------------------------------------------------------------------
 * TANTERV (docs/12-tanterv.md):
 *  „Hőjelenségek”: halmazállapot-változások; alkalmazások: a víz rendellenes viselkedése, a víz körforgása.
 *     Kompetenciák: a hőmérséklet forralás közben (grafikon), átlaghőmérséklet.
 *  „Elektromos és mágneses jelenségek”: mágnesek, kölcsönhatásuk, pólusok · a Föld mágnessége, iránytű ·
 *     elektromos feltöltődés (kísérletileg), töltés (+ az anyag atomos szerkezete) · villám, áram, áramforrások,
 *     fogyasztók, áramkörök · vezetők és szigetelők · egyszerű áramkör, elemek, jelek · izzók soros és párhuzamos
 *     kapcsolása · védekezés az áramütés ellen. Kompetenciák: karácsonyfaégő-füzér, rövidzárlat, áramütés, újrahasznosítás.
 *  NEM VI. osztályos: feszültség, áramerősség, ellenállás, Ohm-törvény, elektromágnes (VIII. osztály).
 * A feladatok számai a src/tasks/vi-ho.js (1–6) és a src/tasks/vi-elektromos.js (7–18) feladatmotoraira mutatnak.
 */
import { jeltabla, soros, parhuzamos } from "../../drawings/aramkor.js";

const q = (kerdes, valaszok, jo, miert = "") => [kerdes, valaszok, jo, miert];

export default {
  ev: "6",
  modul: 4,
  leckek: [
    /* ------------------------------------------------------------ 43 */
    {
      n: 43, cim: "Halmazállapot-változások",
      tanterv: "Halmazállapot-változások · a hőmérséklet forralás közben",
      cel: ["a három halmazállapotot", "a halmazállapot-változások nevét", "mi történik a hőmérséklettel olvadás és forrás közben"],
      szoveg: `
        ## Három halmazállapot
        | Halmazállapot | Alakja | Térfogata | Példa |
        |---|---|---|---|
        | szilárd | állandó | állandó | jég, vas, kő |
        | folyékony | felveszi az edény alakját | állandó | víz, olaj |
        | légnemű (gáz) | kitölti a teret | nem állandó | levegő, vízgőz |

        ## A halmazállapot-változások
        | Változás | Honnan → hová | Példa |
        |---|---|---|
        | **olvadás** | szilárd → folyékony | a jég elolvad |
        | **fagyás** (dermedés) | folyékony → szilárd | a víz megfagy |
        | **párolgás** | folyékony → légnemű, a felszínen, bármilyen hőmérsékleten | a ruha megszárad |
        | **forrás** | folyékony → légnemű, a folyadék belsejében is | a víz bugyog 100 °C-on |
        | **lecsapódás** | légnemű → folyékony | párás ablak, harmat |
        | **szublimáció** | szilárd → légnemű | a naftalin „eltűnik” |
        | **kicsapódás** | légnemű → szilárd | dér, zúzmara |

        Az olvadáshoz, párolgáshoz, forráshoz **hőt kell közölni** (melegíteni kell); fagyáskor és lecsapódáskor az anyag **hőt ad le**.

        :::kiserlet A hőmérséklet olvadás és forrás közben
        Melegíts jégdarabkákat egy edényben, és percenként olvasd le a hőmérőt! Készíts grafikont! Olvadás közben a hőmérséklet **0 °C-on marad**, amíg az összes jég el nem olvad; forrás közben **100 °C-on marad**, akármeddig melegítjük.
        :::

        :::tudd Mitől gyorsabb a párolgás?
        Ha **magasabb a hőmérséklet**, ha **nagyobb a folyadék felszíne**, és ha **szél** (légáramlás) van. A párolgás **hűt**: ezért fázunk vizesen a szélben.
        :::

        [[kiserletezo:melegitesigorbe]]
      `,
      jegyezd: ["Olvadás, fagyás, párolgás, forrás, lecsapódás, szublimáció, kicsapódás.", "Olvadás és forrás közben a hőmérséklet nem változik (víz: 0 °C és 100 °C)."],
      tanarnak: "<p>Biztonság: forralásnál vigyázat a gőzzel! A grafikont a diákok milliméterpapíron is elkészíthetik a mért adatokból.</p>",
      magyarazat: "halmazallapot", kiserletezok: ["melegitesigorbe"],
      teszt: { cim: "Halmazállapot-változások", kerdesek: [
        q("Mi a neve a szilárd → folyékony változásnak?", ["fagyás", "olvadás", "párolgás"], 1),
        q("A hideg ablak bepárásodik. Ez…", ["lecsapódás", "forrás", "olvadás"], 0),
        q("Mi történik a hőmérséklettel, amíg a jég olvad?", ["emelkedik", "0 °C-on marad", "csökken"], 1),
        q("Hány fokon forr a víz normál légnyomáson?", ["0 °C", "50 °C", "100 °C"], 2),
        q("Melyik NEM gyorsítja a párolgást?", ["a szél", "a nagyobb felület", "a hidegebb idő"], 2),
      ] },
      feladatok: [1, 2, 3],
    },
    /* ------------------------------------------------------------ 44 */
    {
      n: 44, cim: "A víz rendellenes viselkedése. A víz körforgása",
      tanterv: "Alkalmazások: a víz rendellenes viselkedése, a víz körforgása a természetben",
      cel: ["miben különleges a víz", "miért úszik a jég, és miért fagynak be felülről a tavak", "a víz körforgását a természetben"],
      szoveg: `
        ## A víz különc
        A legtöbb anyag hűléskor összehúzódik. A víz más:
        - **4 °C-on a legsűrűbb**; ennél hidegebbre hűtve már **kitágul**,
        - **fagyáskor is kitágul** (térfogata kb. egytizedével nő).

        :::def Következmények
        - A jég sűrűsége (0,9 g/cm³) kisebb a vízénél (1 g/cm³), ezért a **jég úszik** a vízen.
        - A tavak **felülről fagynak be**; a tó alján a víz 4 °C-os marad, így a halak túlélik a telet.
        - A vízzel teli üveg vagy vízcső a fagyban **szétreped**.
        - A kövek repedéseibe jutó víz megfagyva szétfeszíti a követ (fagyaprózódás).
        :::

        ## A víz körforgása
        - **Párolgás:** a Nap melegétől a tengerek, tavak, a talaj és a növények vize párolog.
        - **Lecsapódás:** a pára felszáll, a hideg magasban apró vízcseppekké és jégkristályokká alakul – felhők lesznek belőle.
        - **Csapadék:** a cseppekből eső, jégkristályokból hó vagy jégeső lesz.
        - **Lefolyás:** a víz patakokban, folyókban és a talajban visszajut a tengerbe – és kezdődik elölről.

        :::erdekes Érdekesség
        A Föld vizének kb. 97%-a sós tengervíz. Az édesvíz nagy része jégként van a sarkokon – ezért kell takarékoskodni a vízzel!
        :::
      `,
      jegyezd: ["A víz 4 °C-on a legsűrűbb, fagyáskor kitágul – ezért úszik a jég.", "A víz körforgása: párolgás → lecsapódás (felhő) → csapadék → lefolyás."],
      magyarazat: "halmazallapot",
      teszt: { cim: "A víz", kerdesek: [
        q("Miért úszik a jég a vízen?", ["mert hideg", "mert kisebb a sűrűsége, mint a vízé", "mert levegő van benne"], 1),
        q("Hány fokos a víz egy befagyott tó alján?", ["kb. 4 °C", "−10 °C", "0 °C alatt"], 0),
        q("Mi történik a vízzel teli üveggel a fagyasztóban?", ["összehúzódik", "szétrepedhet", "semmi"], 1),
        q("Hogyan keletkezik a felhő?", ["a pára lecsapódik a hideg magasban", "a jég elolvad", "a víz felforr"], 0),
        q("Mi hajtja a víz körforgását?", ["a szél", "a Nap melege", "a Hold"], 1),
      ] },
      feladatok: [4, 5],
    },
    /* ------------------------------------------------------------ 45 */
    {
      n: 45, cim: "Feladatmegoldás: hőjelenségek",
      tanterv: "Számolás és grafikon: hőmérséklet-változás, átlaghőmérséklet, skálák",
      cel: ["hőmérséklet-változást számolni negatív értékekkel is", "átlaghőmérsékletet számolni", "grafikont leolvasni"],
      szoveg: `
        ## Amit eddig tanultunk
        | Mit? | Hogyan? |
        |---|---|
        | hőmérséklet-változás | Δt = t₂ − t₁ (a későbbiből a korábbit) |
        | Celsius → kelvin | T = t + 273 |
        | átlaghőmérséklet | az értékek összege : az értékek száma |
        | napi hőingadozás | legmagasabb − legalacsonyabb |

        :::figyelj Negatív számok
        −3 °C-ról +5 °C-ra: a hőmérséklet **8** fokot emelkedett (3 fok 0-ig, és még 5). A −8 °C **hidegebb**, mint a −3 °C!
        :::

        :::pelda Kidolgozott példa
        Egy nap 6, 12 és 18 órakor mértünk: −2 °C, +6 °C, +2 °C. Az átlag: (−2 + 6 + 2) : 3 = 6 : 3 = **2 °C**. A napi ingadozás: 6 − (−2) = **8 °C**.
        :::

        Gyakorolj: a **Gyakorold** fülön mindig új számokkal kapsz feladatot.
      `,
      kiserletezok: ["napihomerseklet"], gyakorlo: ["homerseklet-valtozas", "atlaghomerseklet", "celsius-kelvin", "rud-tagulas"],
      feladatok: [6],
    },
    /* ------------------------------------------------------------ 46 */
    {
      n: 46, cim: "Összefoglalás és felmérő: hőjelenségek",
      tanterv: "A „Hőjelenségek” terület összefoglalása",
      cel: ["átismételni a hőjelenségekről tanultakat a felmérő előtt"],
      szoveg: `
        ## Fogalomtérkép
        | Fogalom | Lényeg |
        |---|---|
        | hőmérséklet (t) | a hőállapot jellemzője; °C; hőmérővel mérjük |
        | hőmérsékleti egyensúly | érintkezéskor a meleg hőt ad a hidegnek, amíg egyforma nem lesz a hőmérsékletük |
        | skálák | 0 °C olvadó jég, 100 °C forrásban levő víz; T = t + 273 |
        | a hő terjedése | vezetés, áramlás, sugárzás |
        | hőtágulás | melegítéskor tágul, hűtéskor összehúzódik |
        | halmazállapot-változások | olvadás, fagyás, párolgás, forrás, lecsapódás, szublimáció, kicsapódás |
        | a víz | 4 °C-on a legsűrűbb; fagyáskor kitágul; körforgás a természetben |

        :::jegyezd Gyakori hibák
        - A hőmérsékletet és a hőt összekeverni: a hőmérő a **hőmérsékletet** méri.
        - Negatív számoknál rosszul számolni a változást.
        - Azt hinni, hogy olvadás közben emelkedik a hőmérséklet.
        :::
      `,
      feladatMegj: "Ismétlés: oldd meg a modul feladatlapjáról azokat a feladatokat, amelyeket még nem oldottál meg (utána felmérő).",
      teszt: { cim: "Összefoglaló teszt – hőjelenségek", kerdesek: [
        q("Mivel mérjük a hőmérsékletet?", ["hőmérővel", "erőmérővel", "mérleggel"], 0),
        q("Hány kelvin 27 °C?", ["27 K", "246 K", "300 K"], 2),
        q("A forró vasgolyót hideg vízbe dobjuk. Melyik ad hőt?", ["a víz", "a vasgolyó", "egyik sem"], 1),
        q("A Nap melege hogyan jut el hozzánk?", ["vezetéssel", "áramlással", "sugárzással"], 2),
        q("Melyik rossz hővezető?", ["ezüst", "réz", "gyapjú"], 2),
        q("Mi történik a sínekkel nyáron?", ["kitágulnak", "összehúzódnak", "megolvadnak"], 0),
        q("Mi a neve a folyékony → szilárd változásnak?", ["olvadás", "fagyás", "lecsapódás"], 1),
        q("Hogyan változik a víz hőmérséklete forrás közben?", ["nő", "100 °C-on marad", "csökken"], 1),
        q("Miért úszik a jég a vízen?", ["kisebb a sűrűsége", "nagyobb a sűrűsége", "mert lebeg"], 0),
        q("Reggel −6 °C, délben +3 °C. Mennyit melegedett?", ["3 °C", "6 °C", "9 °C"], 2),
      ] },
      gyakorlo: ["homerseklet-valtozas", "celsius-kelvin"],
      magyarazat: "halmazallapot",
    },

    /* ================= ELEKTROMOS ÉS MÁGNESES JELENSÉGEK ================= */
    /* ------------------------------------------------------------ 47 */
    {
      n: 47, cim: "Mágnesek. Mágneses pólusok és kölcsönhatás",
      tanterv: "Mágnesek, a mágnesek kölcsönhatása, mágneses pólusok",
      cel: ["mi a mágnes, és mit vonz", "a mágnes két pólusát", "hogyan hat egymásra két mágnes"],
      szoveg: `
        ## A mágnes
        A **mágnes** olyan test, amely magához vonzza a vasból, acélból, nikkelből és kobaltból készült tárgyakat. A rezet, az alumíniumot, az ezüstöt, a fát, a műanyagot, az üveget **nem** vonzza.

        Vannak **természetes mágnesek** (a magnetit nevű kőzet) és **mesterséges mágnesek** (rúdmágnes, patkómágnes, hűtőmágnes).

        ## A mágneses pólusok
        :::def Meghatározás
        A mágnesnek két **pólusa** van: az **északi (É)** és a **déli (D)** pólus. A pólusoknál a legerősebb a vonzás, a mágnes közepén alig vonz.
        :::

        :::kiserlet Vasreszelék
        Szórj vasreszeléket egy papírlapra, alá tegyél egy rúdmágnest! A reszelék a pólusok körül sűrűsödik.
        :::

        ## Két mágnes kölcsönhatása
        :::def A szabály
        A **különböző** pólusok (É és D) **vonzzák**, az **azonos** pólusok (É és É, vagy D és D) **taszítják** egymást.
        :::

        A mágnes **érintkezés nélkül**, távolról is hat – ez távolhatás, mint a Föld vonzása. Ha egy mágnest kettétörünk, mindkét darabnak lesz É és D pólusa.

        ## A mágneses mező
        A mágnes körüli teret, ahol a mágneses hatás érvényesül, **mágneses mezőnek** nevezzük. A papírlapra szórt vasreszelék a mágnes körül **vonalak** mentén rendeződik el: ezek a mágneses mező **erővonalai**. Az erővonalak a pólusoknál a legsűrűbbek – ott a legerősebb a mező.

        ## Állandó és időleges mágnes
        Ha egy gemkapcsot a mágneshez érintünk, az maga is **mágnessé válik**: egy másik gemkapcsot is magához vonz – így egész lánc lóghat a mágnesről. Ezt a jelenséget **mágnesezésnek** nevezzük.

        :::def Meghatározás
        Az a mágnes, amely mindig megtartja mágneses tulajdonságait, **állandó mágnes**. Az a test, amely csak korlátozott ideig mágneses (pl. a mágnesről levett gemkapocs), **időleges mágnes**.
        :::

        [[kiserletezo:magnesek]]
      `,
      jegyezd: ["A mágnes vasat, acélt, nikkelt, kobaltot vonz.", "Két pólusa van: É és D.", "Különböző pólusok vonzzák, azonosak taszítják egymást.", "A mágnes körül mágneses mező van; erővonalait a vasreszelék mutatja.", "Állandó mágnes: mindig mágneses; időleges mágnes: csak egy ideig."],
      kiserletek: [{
        cim: "Mágnesek, mágnestűk, gemkapcsok",
        kerdes: "Hogyan hat egymásra két mágnes, és mi történik a mágneshez érintett gemkapcsokkal?",
        eszkozok: ["két rúdmágnes", "két mágnestű (vagy iránytű)", "gemkapcsok"],
        menet: ["Közelítsétek egymáshoz a két rúdmágnest először az azonos, majd a különböző pólusukkal.", "Közelítsetek egy rúdmágnest a mágnestűkhöz – először az egyik, aztán a másik végével.", "Akasszatok egy gemkapcsot a mágnes pólusára, majd ennek az aljára egy másikat, egy harmadikat…", "Óvatosan vegyétek le a felső gemkapcsot a mágnesről, és figyeljétek a többit."],
        figyeld: ["Mikor vonzzák és mikor taszítják egymást a mágnesek?", "Hogyan fordulnak a mágnestűk?", "Hány gemkapocs tart meg egymást? Mi történik, ha levesszük a láncot a mágnesről?"],
        kovetkeztetes: "Az **azonos** pólusok **taszítják**, a **különbözők** **vonzzák** egymást; a mágnestű ugyanígy fordul a mágnes felé. A mágneshez érintett gemkapcsok maguk is **mágnesessé válnak**, ezért láncot alkotnak. A mágnesről levéve a lánc rövidesen szétesik: a gemkapcsok csak **időleges** mágnesek voltak.",
        forras: "VI. osztályos fizika tankönyv (Minisztérium, Litera 2023), 87. o.",
      }],
      tanarnak: "<p>Bemutató: két rúdmágnes, vasreszelék papírlapon, különböző tárgyak (gemkapocs, rézérme, alufólia) – a diákok jósolják meg előre, melyiket vonzza.</p>",
      magyarazat: "magnes", kiserletezok: ["magnesek"],
      teszt: { cim: "Mágnesek", kerdesek: [
        q("Melyiket vonzza a mágnes?", ["rézérme", "vasszög", "fakanál"], 1),
        q("Hány pólusa van egy rúdmágnesnek?", ["egy", "kettő", "három"], 1),
        q("Két mágnes É pólusát közelítjük egymáshoz. Mi történik?", ["vonzzák egymást", "taszítják egymást", "semmi"], 1),
        q("Hol a legerősebb a mágnes?", ["a pólusoknál", "a közepén", "mindenhol egyforma"], 0),
        q("Kettétörünk egy rúdmágnest. Hány pólusa lesz egy darabnak?", ["egy", "kettő", "egy sem"], 1),
      ] },
      feladatok: [7, 8],
    },
    /* ------------------------------------------------------------ 48 */
    {
      n: 48, cim: "A Föld mágnessége. Az iránytű",
      tanterv: "A Föld mágnessége. Az iránytű",
      cel: ["hogy a Föld is mágnes", "hogyan működik az iránytű", "hogyan tájékozódunk iránytűvel"],
      szoveg: `
        ## A Föld egy óriási mágnes
        Ha egy rúdmágnest fonálra felfüggesztünk, és hagyjuk szabadon elfordulni, mindig **észak–dél** irányba áll be. Ennek az oka, hogy a **Föld is mágnes**, mintha a belsejében egy óriási rúdmágnes lenne.

        ## Az iránytű
        :::def Meghatározás
        Az **iránytű** (más néven kompasz) egy könnyen forgó, kicsi **mágnestű**. Az északi (általában piros) vége mindig **észak** felé mutat.
        :::

        :::tudd Érdekes
        A Föld **mágneses déli pólusa** a földrajzi északi sark közelében van – ezért fordul arra az iránytű **északi** vége (a különböző pólusok vonzzák egymást).
        :::

        ## Tájékozódás iránytűvel
        - Tartsd az iránytűt vízszintesen, és várd meg, amíg a tű megáll.
        - Forgasd el az iránytű tokját úgy, hogy az „É” jel a tű piros vége alá kerüljön.
        - Most leolvashatod a többi égtájat is: K (kelet), D (dél), Ny (nyugat).

        :::figyelj Vigyázz!
        Vastárgy, mágnes vagy elektromos vezeték közelében az iránytű rossz irányt mutat!
        :::

        [[kiserletezo:iranytu]]
      `,
      jegyezd: ["A Föld egy óriási mágnes.", "Az iránytű egy mágnestű; az északi vége észak felé mutat.", "Vas és mágnes közelében az iránytű eltérül."],
      magyarazat: "magnes", kiserletezok: ["iranytu"],
      teszt: { cim: "A Föld mágnessége", kerdesek: [
        q("Merre mutat az iránytű piros (É) vége?", ["északra", "délre", "keletre"], 0),
        q("Miért áll be az iránytű mindig ugyanarra?", ["mert a Föld is mágnes", "a szél miatt", "a Nap miatt"], 0),
        q("Mi történik az iránytűvel egy mágnes mellett?", ["eltérül a mágnes felé", "megáll", "semmi"], 0),
        q("Kik használták először tájékozódásra az iránytűt?", ["a hajósok", "a pékek", "a festők"], 0),
      ] },
      feladatok: [9],
    },
    /* ------------------------------------------------------------ 49 */
    {
      n: 49, cim: "Az anyag szerkezete. Az elektromos feltöltődés, az elektromos töltés",
      tanterv: "Az elektromos feltöltődés (kísérletileg), elektromos töltés · az anyag atomos szerkezete",
      cel: ["miből áll az anyag", "hogyan töltődnek fel a testek", "hogyan hatnak egymásra a töltések"],
      szoveg: `
        ## Miből áll az anyag?
        Minden anyag parányi részecskékből, **atomokból** áll. Az atom közepén a **pozitív (+)** töltésű **atommag** van, körülötte **negatív (−)** töltésű **elektronok** mozognak – mint bolygók a Nap körül (ezért nevezik ezt az atom **bolygómodelljének**). Az atommagot **protonok** (pozitív töltésűek) és **neutronok** (semlegesek) építik fel. Általában ugyanannyi proton van a magban, ahány elektron körülötte – az atom kifelé **semleges**.

        Az elektron töltése a legkisebb töltés, amely a természetben szabadon előfordul: ez az **elemi töltés** (jele e). Minden test töltése ennek egész számú többszöröse: **q = n · e**.

        ## Az elektromos feltöltődés
        Dörzsöléskor **elektronok mennek át** az egyik testről a másikra:
        - aki elektronokat **kap**, **negatív** töltésű lesz (a léggömb),
        - aki elektronokat **ad le**, **pozitív** töltésű lesz (a haj).

        :::def Meghatározás
        Az a test, amelyben a pozitív és a negatív töltések száma nem egyenlő, **elektromosan feltöltött**. A feltöltődés történhet **dörzsöléssel**, **érintéssel** (egy feltöltött test megérint egy másikat), és **megosztással** (a feltöltött test csak közel kerül a másikhoz).
        :::

        ## A töltések kölcsönhatása
        :::def A szabály
        Az **azonos** töltések (+ és +, − és −) **taszítják**, a **különböző** töltések (+ és −) **vonzzák** egymást.
        :::

        ## Az elektroszkóp
        Az **elektroszkóp** a töltés kimutatására szolgál: egy fémrúd végén két könnyű fémlemezke van. Ha feltöltött testtel megérintjük, a lemezkék azonos töltést kapnak, és **szétnyílnak**.

        [[kiserletezo:elektrizalas]]
      `,
      jegyezd: ["Az atom: pozitív mag (protonok + neutronok) + negatív elektronok.", "Dörzsöléskor elektronok vándorolnak: aki kap, negatív; aki ad, pozitív lesz; aki nem kap és nem ad, semleges.", "Azonos töltések taszítják, különbözők vonzzák egymást."],
      kiserletek: [
        {
          cim: "A megdörzsölt léggömb",
          kerdes: "Mi változik meg a léggömbön, ha gyapjúval megdörzsöljük?",
          eszkozok: ["egy felfújt, bekötött léggömb", "gyapjúszövet (sál, pulóver)", "apró papírdarabkák"],
          menet: ["Közelítsétek a léggömböt a papírdarabkákhoz – történik valami?", "Dörzsöljétek meg a léggömböt erősen a gyapjúval, majd közelítsétek újra a papírdarabkákhoz.", "Közelítsétek a megdörzsölt léggömböt a hajatokhoz is."],
          figyeld: ["Mi történt a papírdarabkákkal a dörzsölés előtt és után?", "Mit csinál a hajad?"],
          kovetkeztetes: "Dörzsölés előtt a léggömb nem vonzza a papírt. Dörzsöléskor a léggömb **elektronokat kap** a gyapjútól: **negatív** töltésű lesz (a gyapjú pozitív). A feltöltött (elektromozott) léggömb vonzza a papírdarabkákat és a hajszálakat.",
          forras: "VI. osztályos fizika tankönyv (Minisztérium, Litera 2023), 90. o.",
        },
        {
          cim: "Két feltöltött léggömb",
          kerdes: "Hogyan hat egymásra két azonos módon feltöltött test?",
          eszkozok: ["két felfújt léggömb cérnára kötve", "gyapjúszövet", "egy papírlap"],
          menet: ["Lógassátok fel a két léggömböt egymás mellé a cérnájuknál fogva.", "Dörzsöljétek meg mindkettőt a gyapjúval, és engedjétek, hogy szabadon lógjanak.", "Tegyetek egy papírlapot a két léggömb közé."],
          figyeld: ["Mi történik a léggömbökkel, amikor mindkettő fel van töltve?", "Mi történik, amikor a papírlapot közéjük teszitek?"],
          kovetkeztetes: "Az azonos módon dörzsölt léggömbök **azonos** (negatív) töltésűek, ezért **taszítják** egymást – eltávolodnak. A közéjük tett papírlapot viszont mindkettő **vonzza**. Szabály: az azonos töltések taszítják, a különbözők vonzzák egymást.",
          tanarnak: "Száraz időben a legjobb. A tankönyv a PhET „Léggömbök és statikus elektromosság” szimulációját is ajánlja.",
          forras: "VI. osztályos fizika tankönyv (Minisztérium, Litera 2023), 91. o.",
        },
      ],
      tanarnak: "<p>Száraz időben sikerülnek a legjobban a kísérletek. Elektroszkóp helyett készíthető befőttesüvegből, drótból és alufólia-csíkokból.</p>",
      magyarazat: "elektromossag", kiserletezok: ["elektrizalas"],
      teszt: { cim: "Elektromos feltöltődés", kerdesek: [
        q("Milyen töltésű az elektron?", ["pozitív", "negatív", "semleges"], 1),
        q("A léggömb a hajhoz dörzsölve elektronokat kap. Milyen töltésű lesz?", ["negatív", "pozitív", "semleges"], 0),
        q("Két negatív töltésű test…", ["vonzza egymást", "taszítja egymást", "nem hat egymásra"], 1),
        q("Mire szolgál az elektroszkóp?", ["a töltés kimutatására", "a hőmérséklet mérésére", "a tömeg mérésére"], 0),
        q("Miért nyílnak szét az elektroszkóp lemezkéi?", ["azonos töltésűek lettek, és taszítják egymást", "elolvadtak", "a szél miatt"], 0),
      ] },
      feladatok: [10],
    },
    /* ------------------------------------------------------------ 50 */
    {
      n: 50, cim: "A villám. Az elektromos áram",
      tanterv: "A villám. Az elektromos áram",
      cel: ["hogyan keletkezik a villám", "mi az elektromos áram"],
      szoveg: `
        ## A villám
        A viharfelhőben a jégkristályok és a vízcseppek ütköznek, és feltöltődnek: a felhő alja általában **negatív** töltésű lesz. Ha a töltés elég nagy, hatalmas **szikra** ugrik át a felhő és a föld (vagy két felhő) között: ez a **villám**. A levegő hirtelen felhevül és kitágul – ez okozza a **mennydörgést**.

        :::tudd Miért halljuk később?
        A fény szinte azonnal ideér, a hang lassabb (kb. 340 m/s). Ha a villám után 3 másodpercet számolsz a mennydörgésig, a vihar kb. 1 km-re van.
        :::

        ## Az elektromos áram
        A villámban egy pillanatra rengeteg töltés áramlik a felhőből a földbe. Ha a töltések **rendezetten, egy irányba áramlanak** egy vezetőben, **elektromos áramról** beszélünk.

        :::def Meghatározás
        Az **elektromos áram** a töltések rendezett áramlása. Az áramot az **áramforrás** (elem, akkumulátor, generátor, napelem) hajtja.
        :::

        Az elektromos áramnak sok hatása van, amit a mindennapokban használunk: az izzó **világít**, a vasaló **melegít**, a motor **forog**, a csengő **szól**.
      `,
      jegyezd: ["A villám óriási szikra a felhő és a föld között.", "Az elektromos áram a töltések rendezett áramlása; áramforrás hajtja."],
      magyarazat: "elektromossag",
      teszt: { cim: "A villám, az áram", kerdesek: [
        q("Mi a villám?", ["óriási elektromos szikra", "egy fajta szél", "a Nap fénye"], 0),
        q("Miért halljuk később a mennydörgést, mint ahogy látjuk a villámot?", ["mert a hang lassabb, mint a fény", "mert a villám halk", "mert a felhő elnyeli"], 0),
        q("Mi az elektromos áram?", ["a töltések rendezett áramlása", "a víz áramlása", "a levegő mozgása"], 0),
        q("Melyik áramforrás?", ["izzó", "elem", "kapcsoló"], 1),
      ] },
      feladatok: [],
      feladatMegj: "Ehhez az órához nincs külön feladat – oldd meg a 49. óra feladatait, ha még nem tetted.",
    },
    /* ------------------------------------------------------------ 51 */
    {
      n: 51, cim: "Áramforrások és fogyasztók. Vezetők és szigetelők",
      tanterv: "Áramforrások (generátorok), fogyasztók, áramkörök · vezetők és szigetelők",
      cel: ["az áramforrásokat és a fogyasztókat", "mely anyagok vezetik az áramot", "mire jók a szigetelők"],
      szoveg: `
        ## Áramforrások és fogyasztók
        | Áramforrások | Fogyasztók |
        |---|---|
        | elem, akkumulátor | izzó, lámpa |
        | erőművi generátor (a konnektor mögött) | villanymotor, ventilátor |
        | napelem | csengő, hangszóró |
        | kerékpár dinamója | vasaló, vízforraló, hűtő |

        Az **áramforrás** hajtja az áramot, a **fogyasztó** az áram segítségével működik (világít, melegít, forog, szól).

        ## Vezetők és szigetelők
        :::kiserlet Vizsgáld meg!
        Építs egy áramkört elemmel és izzóval, de hagyj benne egy rést. Tegyél a résbe különböző tárgyakat! Ha az izzó világít, a tárgy vezeti az áramot.
        :::

        :::def Meghatározás
        **Vezetők:** az elektromos áramot jól vezető anyagok – a **fémek** (réz, alumínium, vas, ezüst), a **grafit**, a sós víz, az emberi test.
        **Szigetelők:** az áramot nem vezető anyagok – **műanyag, gumi, üveg, porcelán, fa, száraz papír, levegő**.
        :::

        :::tudd Mire jók a szigetelők?
        A vezeték belseje rézdrót (vezető), a burkolata műanyag (szigetelő): így az áram a drótban marad, és nem ér minket áramütés.
        :::

        [[kiserletezo:vezetoteszt]]
      `,
      jegyezd: ["Áramforrás: elem, akkumulátor, generátor, napelem. Fogyasztó: izzó, motor, csengő, vasaló.", "Vezetők: fémek, grafit; szigetelők: műanyag, gumi, üveg, fa."],
      magyarazat: "aramkor", kiserletezok: ["vezetoteszt"],
      teszt: { cim: "Vezetők és szigetelők", kerdesek: [
        q("Melyik vezeti az elektromos áramot?", ["réz", "műanyag", "üveg"], 0),
        q("Melyik szigetelő?", ["alumínium", "gumi", "vas"], 1),
        q("Melyik áramforrás?", ["napelem", "izzó", "csengő"], 0),
        q("Miért műanyag a vezeték burkolata?", ["mert szigetel", "mert vezeti az áramot", "mert szép"], 0),
        q("A ceruzabél (grafit)…", ["vezeti az áramot", "szigetelő"], 0),
      ] },
      feladatok: [11],
    },
    /* ------------------------------------------------------------ 52 */
    {
      n: 52, cim: "Az egyszerű áramkör. Áramköri elemek és jelek",
      tanterv: "Az egyszerű áramkör. Az áramkör elemei, jelek",
      cel: ["az egyszerű áramkör részeit", "mikor folyik áram a körben", "az áramköri jeleket és a kapcsolási rajzot"],
      szoveg: `
        ## Az egyszerű áramkör
        :::def Meghatározás
        Az **egyszerű áramkör** részei: az **áramforrás** (elem), a **fogyasztó** (izzó), a **kapcsoló** és az ezeket összekötő **vezetékek**.
        :::

        - Ha a kapcsoló **zárva** van, a kör **zárt**: az áram az elemtől a fogyasztón át visszajut az elemhez – az izzó világít.
        - Ha a kapcsoló **nyitva** van (vagy valahol megszakad a vezeték), a kör **nyitott**: nem folyik áram.

        ## Az áram iránya
        Az elemnek két sarka (pólusa) van: **pozitív (+)** és **negatív (−)**. Megegyezés szerint az áram a **külső áramkörben** (a vezetékekben, a fogyasztón át) az elem **pozitív** sarkától a **negatív** sarka felé folyik, az elem belsejében pedig a negatív sarktól a pozitív felé.

        ## Áramköri jelek
        A kapcsolási rajzon az elemeket egyszerű, mindenhol egyforma **jelekkel** rajzoljuk:

        [[abra:jelek]]

        ## A kapcsolási rajz
        A vezetékeket egyenes vonalakkal, derékszögben húzzuk. Íme egy egyszerű áramkör nyitott, majd zárt kapcsolóval:

        [[abra:nyitott]]
        [[abra:zart]]
      `,
      abrak: { jelek: jeltabla(), nyitott: soros(["izzo"], { zart: false }), zart: soros(["izzo"], { zart: true, glow: [1] }) },
      jegyezd: ["Egyszerű áramkör: áramforrás + fogyasztó + kapcsoló + vezetékek.", "Zárt kör: folyik az áram; nyitott kör: nem folyik.", "A külső körben az áram megegyezés szerint a + sarktól a − sark felé folyik.", "Elem: hosszú (+) és rövid (−) vonal; izzó: kör X-szel; kapcsoló: két pont, ferde vonal."],
      kiserletek: [{
        cim: "Világítson az égő!",
        kerdes: "Minek kell történnie ahhoz, hogy az égő világítson?",
        eszkozok: ["zseblámpaizzó foglalattal", "egy laposelem (4,5 V)", "szigetelt összekötő vezetékek (a végükről lehúzott szigeteléssel)", "egy kapcsoló (ha van)"],
        menet: ["Tegyétek az izzót a foglalatba.", "Próbáljátok ki különböző bekötésekkel: egy vezetékkel az elem egyik sarkához; két vezetékkel mindkét sarkához; két vezetékkel, de mindkettő ugyanahhoz a sarokhoz.", "Iktassatok be egy kapcsolót is a körbe, és kapcsoljátok ki-be.", "Rajzoljátok le a működő áramkör kapcsolási rajzát."],
        figyeld: ["Melyik bekötésnél világít az izzó?", "Mi a szerepe a kapcsolónak?"],
        kovetkeztetes: "Az izzó csak akkor világít, ha **zárt áramkör** jön létre: az elem **pozitív** sarkától a vezetéken és az izzón át **vissza** a **negatív** sarkáig. Ha a kör bárhol megszakad (nyitott kapcsoló, kilazult vezeték), nem folyik áram, és az izzó nem világít.",
        vigyazz: "Csak zseblámpaelemmel kísérletezz! Az elem két sarkát soha ne kösd össze közvetlenül egy vezetékkel (rövidzárlat – a vezeték és az elem felforrósodik).",
        forras: "VI. osztályos fizika tankönyv (Minisztérium, Litera 2023), 96. o.",
      }],
      tanarnak: "<p>Ha van rá lehetőség: zseblámpaelem, izzó foglalattal, kapcsoló, krokodilcsipeszes vezetékek – a diákok párban építsék meg a rajz alapján.</p>",
      magyarazat: "aramkor", kiserletezok: ["aramkor"],
      teszt: { cim: "Az egyszerű áramkör", kerdesek: [
        q("Mi NEM része az egyszerű áramkörnek?", ["elem", "izzó", "hőmérő"], 2),
        q("Mikor világít az izzó?", ["ha a kör zárt", "ha a kapcsoló nyitva", "ha a vezeték elszakadt"], 0),
        q("Milyen jel az elemé?", ["egy hosszú és egy rövid vonal", "kör X-szel", "kör M-mel"], 0),
        q("Mit csinál a kapcsoló?", ["zárja vagy megszakítja a kört", "áramot termel", "világít"], 0),
      ] },
      feladatok: [12, 13],
    },
    /* ------------------------------------------------------------ 53 */
    {
      n: 53, cim: "Izzók soros és párhuzamos kapcsolása",
      tanterv: "Izzók soros és párhuzamos kapcsolása (vizsgálat) · a karácsonyfaégő-füzér működése",
      cel: ["mi a soros és a párhuzamos kapcsolás", "mi történik, ha egy izzó kiég", "hogyan vannak bekötve a lakás lámpái"],
      szoveg: `
        ## Két izzó – kétféleképpen
        :::def Soros kapcsolás
        Az izzók **egymás után**, egyetlen körben vannak. Ugyanaz az áram folyik át mindegyiken.
        :::

        [[abra:soros]]

        :::def Párhuzamos kapcsolás
        Minden izzó **külön ágon** kapcsolódik az áramforráshoz. Az ágak közös pontokban (csomópontokban) találkoznak.
        :::

        [[abra:parhuzamos]]

        ## Vizsgáljuk meg!
        :::kiserlet Kísérlet
        Építs két áramkört két-két izzóval: az egyikben sorosan, a másikban párhuzamosan kapcsold őket! Figyeld meg, mennyire világítanak, aztán csavarj ki egy-egy izzót!
        :::

        | | Soros | Párhuzamos |
        |---|---|---|
        | Hogyan világítanak? | halványabban | erősebben (mintha egyedül lennének) |
        | Ha egy izzót kicsavarunk | mind kialszik | a többi tovább világít |
        | Hol találkozunk vele? | régi karácsonyfaégő-füzér | a lakás lámpái, konnektorai |

        [[kiserletezo:aramkor]]
      `,
      abrak: { soros: soros(["izzo", "izzo"], { zart: true, glow: [.6, .6] }), parhuzamos: parhuzamos(["izzo", "izzo"], { zart: true, glow: [1, 1] }) },
      jegyezd: ["Soros: egy kör; ha egy izzó kiég, mind kialszik.", "Párhuzamos: külön ágak; ha egy kiég, a többi világít.", "A lakásban a fogyasztók párhuzamosan vannak kapcsolva."],
      tanarnak: "<p>A tanterv vizsgálatként kéri: a diákok maguk építsék meg mindkét kapcsolást. A kísérletező ugyanezt szimulálja, ha nincs elég eszköz.</p>",
      magyarazat: "aramkor", kiserletezok: ["aramkor"],
      teszt: { cim: "Soros és párhuzamos kapcsolás", kerdesek: [
        q("Soros kapcsolásnál kiég egy izzó. Mi történik a többivel?", ["tovább világítanak", "kialszanak", "erősebben világítanak"], 1),
        q("Párhuzamos kapcsolásnál kiég egy izzó. Mi történik a többivel?", ["tovább világítanak", "kialszanak"], 0),
        q("Hogyan vannak kapcsolva a lakás lámpái?", ["sorosan", "párhuzamosan"], 1),
        q("Miért aludt ki a régi karácsonyfaégő-füzér, ha egy égő kiégett?", ["mert az égők sorosan voltak kapcsolva", "mert párhuzamosan voltak kapcsolva", "mert lemerült az elem"], 0),
        q("Melyik kapcsolásnál világít halványabban két egyforma izzó?", ["sorosnál", "párhuzamosnál"], 0),
      ] },
      feladatok: [14, 15],
    },
    /* ------------------------------------------------------------ 54 */
    {
      n: 54, cim: "Védekezés az áramütés ellen",
      tanterv: "Az áramütés elleni védelem (természetes: villám; mesterséges: áramforrások) · rövidzárlat, újrahasznosítás",
      cel: ["mikor veszélyes az áram", "hogyan védekezzünk villámláskor", "mi a rövidzárlat, és mire jó a biztosíték"],
      szoveg: `
        ## Az áram veszélyes lehet!
        Az emberi test vezeti az áramot. A **konnektor** (hálózati áram) és a **villám** áramütése **életveszélyes**. A kis zsebelem árama nem veszélyes.

        ## Természetes veszély: a villám
        - Ne állj **magányos fa** alá, ne maradj nyílt terepen, dombtetőn.
        - Jöjj ki a **vízből** (tó, folyó, uszoda).
        - A legbiztonságosabb egy **épületben** vagy egy **autóban**.
        - Az épületeket a **villámhárító** védi: az épület (hajó, fa) legmagasabb pontjára szerelt fémrúd, amely vezetéken át a földhöz csatlakozik, és a villámot a földbe vezeti. **Benjamin Franklin** amerikai tudós találta fel.
        - A vihar elvonulása után még **fél óráig** maradj a biztonságos helyen – még csaphat le villám.

        ## Mesterséges veszély: a hálózati áram
        - Ne nyúlj elektromos készülékhez **vizes kézzel**, és ne használd **víz közelében** (kád, mosdó).
        - Ne dugj semmit a **konnektorba**.
        - Ne használd a **sérült, kilógó szigetelésű** kábelt; szólj egy felnőttnek.
        - Maradj távol a **leszakadt villanyvezetéktől**, és értesíts felnőttet.

        :::figyelj Rövidzárlat
        Ha az áram a fogyasztót megkerülve, közvetlenül jut vissza az áramforráshoz (például összeér a két vezeték), **rövidzárlat** keletkezik: nagyon nagy áram folyik, a vezeték felforrósodik, **tűz** is keletkezhet. A **biztosíték** ilyenkor megszakítja az áramkört.
        :::

        :::tudd Újrahasznosítás
        A lemerült elemeket **elemgyűjtőbe**, a kiégett izzókat és a régi elektromos eszközöket **elektronikai hulladékgyűjtőbe** vigyük: mérgező anyagokat tartalmazhatnak, és a fémjük újrahasznosítható.
        :::
      `,
      jegyezd: ["Villámláskor: épületbe vagy autóba; ne fa alá, ne a vízbe.", "Konnektor: soha vizes kézzel, soha fémtárggyal.", "Rövidzárlat: tűzveszély – a biztosíték megszakítja a kört.", "Az elemek és elektromos eszközök külön gyűjtendők."],
      magyarazat: "biztonsag",
      teszt: { cim: "Áramütés elleni védelem", kerdesek: [
        q("Hová menj villámláskor?", ["egy magányos fa alá", "egy épületbe vagy autóba", "a tóba"], 1),
        q("Szabad-e vizes kézzel kihúzni a hajszárítót?", ["igen", "nem, mert a víz vezeti az áramot"], 1),
        q("Mi a rövidzárlat?", ["az áram a fogyasztót megkerülve folyik vissza az áramforráshoz", "amikor a kapcsoló nyitva van", "amikor kiég az izzó"], 0),
        q("Mire jó a biztosíték?", ["rövidzárlatkor megszakítja a kört", "áramot termel", "világít"], 0),
        q("Hová kerüljön a lemerült elem?", ["a háztartási szemétbe", "az elemgyűjtőbe", "a kertbe"], 1),
      ] },
      feladatok: [16, 17, 18],
    },
    /* ------------------------------------------------------------ 55 */
    {
      n: 55, cim: "Feladatmegoldás: elektromos és mágneses jelenségek",
      tanterv: "Ismétlés és gyakorlás: mágnesek, töltések, áramkörök, kapcsolási rajzok",
      cel: ["kapcsolási rajzot olvasni és rajzolni", "megjósolni, mikor világít az izzó", "a mágneses és elektromos kölcsönhatásokat összehasonlítani"],
      szoveg: `
        ## Hasonlóság: mágnesek és töltések
        | | Mágnesek | Elektromos töltések |
        |---|---|---|
        | Fajtái | É és D pólus | pozitív (+) és negatív (−) |
        | Azonosak | taszítják egymást | taszítják egymást |
        | Különbözők | vonzzák egymást | vonzzák egymást |
        | Hatnak-e távolról? | igen | igen |

        ## Áramkörök – ellenőrzőlista
        - Van **áramforrás**, és nincs lemerülve?
        - **Zárt** a kör (zárva a kapcsoló, nincs szakadás)?
        - **Vezetők** alkotják a kört (nincs benne szigetelő)?
        - Soros vagy párhuzamos? Mi történik, ha egy fogyasztó kiesik?

        Gyakorolj: a **Feladatok** fülön minden feladatot újra kérhetsz más rajzzal, más példákkal.
      `,
      kiserletezok: ["aramkor", "vezetoteszt"],
      feladatok: [14, 15, 13],
      feladatMegj: "",
    },
    /* ------------------------------------------------------------ 56 */
    {
      n: 56, cim: "Összefoglalás és felmérő: elektromos és mágneses jelenségek",
      tanterv: "Az „Elektromos és mágneses jelenségek” terület összefoglalása",
      cel: ["átismételni az elektromos és mágneses jelenségeket a felmérő előtt"],
      szoveg: `
        ## Fogalomtérkép
        | Fogalom | Lényeg |
        |---|---|
        | mágnes | vasat, acélt, nikkelt, kobaltot vonz; É és D pólus |
        | iránytű | mágnestű; a Föld mágnessége miatt észak felé mutat |
        | elektromos töltés | pozitív és negatív; dörzsöléskor elektronok vándorolnak |
        | villám | óriási szikra a felhő és a föld között |
        | elektromos áram | a töltések rendezett áramlása; áramforrás hajtja |
        | vezető / szigetelő | fémek, grafit / műanyag, gumi, üveg, fa |
        | egyszerű áramkör | áramforrás, fogyasztó, kapcsoló, vezeték; zárt vagy nyitott |
        | soros / párhuzamos | egy kör / külön ágak |
        | biztonság | villám, konnektor, rövidzárlat, biztosíték |

        :::jegyezd Gyakori hibák
        - Azt hinni, hogy a mágnes minden fémet vonz (a rezet, az alumíniumot nem!).
        - A soros és a párhuzamos kapcsolást összekeverni.
        - Azt hinni, hogy a kapcsoló „termeli” az áramot.
        :::
      `,
      feladatMegj: "Ismétlés: oldd meg a modul feladatlapjáról azokat a feladatokat, amelyeket még nem oldottál meg (utána felmérő).",
      teszt: { cim: "Összefoglaló teszt – elektromos és mágneses jelenségek", kerdesek: [
        q("Melyiket vonzza a mágnes?", ["alumínium", "acél", "réz"], 1),
        q("Két D pólus…", ["vonzza egymást", "taszítja egymást"], 1),
        q("Merre mutat az iránytű É vége?", ["északra", "délre"], 0),
        q("A léggömb elektronokat kap. Milyen töltésű lesz?", ["negatív", "pozitív"], 0),
        q("Egy + és egy − töltésű test…", ["vonzza egymást", "taszítja egymást"], 0),
        q("Melyik szigetelő?", ["grafit", "porcelán", "vas"], 1),
        q("Mikor folyik áram az áramkörben?", ["ha a kör zárt", "ha a kapcsoló nyitva"], 0),
        q("Párhuzamos kapcsolásnál kiég egy izzó. A többi…", ["kialszik", "tovább világít"], 1),
        q("Villámláskor hol vagy a legnagyobb biztonságban?", ["egy fa alatt", "egy épületben"], 1),
        q("Mi a rövidzárlat veszélye?", ["a vezeték felforrósodik, tűz keletkezhet", "semmi"], 0),
      ] },
      magyarazat: "aramkor",
    },
  ],
};
