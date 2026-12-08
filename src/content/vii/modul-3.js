/**
 * VII. osztály · III. modul – Mechanikai energia. A testek egyensúlya (31–44. óra)
 * Forrás: a hivatalos VII. osztályos tankönyv III. egysége (3.3–3.8) és IV. egysége (4.1–4.7)
 * (Minisztérium, OM 5420/2024; Litera, magyar kiadás 2025), a tankönyvhöz tartozó éves tervezés
 * és a tanterv – saját megfogalmazásban. A feladatszámok a src/tasks/vii-3.js motorjaira mutatnak.
 * Jelölés: a tankönyv E_c (mozgási) és E_p (helyzeti) jelét itt E_m és E_h helyettesíti.
 */
import { TK7, q } from "./modul-1.js";

export default {
  ev: "7",
  modul: 3,
  feladatlap: [{"title":"A) Mozgási, helyzeti és mechanikai energia","tasks":[1,2,3,4,5],"tips":[{"k":"box","title":"Jó tudni!","items":["A vízierőmű gyűjtőtavában a víz helyzeti energiája előbb mozgási, majd elektromos energiává alakul."]}]},{"title":"B) Haladási és forgási egyensúly","tasks":[6,7,8,9],"tips":[{"k":"box","title":"Jó tudni!","items":["A kilincset azért szerelik a zsanértól a lehető legtávolabbra, mert nagyobb erőkarral kisebb erő is elég az ajtó kinyitásához."]}]},{"title":"C) Az emelő, a csiga, a súlypont, az egyensúly fajtái","tasks":[10,11,12,13],"tips":[{"k":"box","title":"Jó tudni!","items":["„Adjatok egy szilárd pontot, és kimozdítom helyéből a világot.” – Arkhimédész az emelő törvényére gondolt.","Csigát már az asszírok is használtak, több mint 2800 évvel ezelőtt."]}]}],
  leckek: [
    /* ------------------------------------------------------------ 31 */
    {
      n: 31, cim: "A mozgási energia",
      tanterv: "A mozgási energia",
      cel: ["megmondani, mikor van egy testnek mozgási energiája", "kiszámítani a mozgási energiát", "megérteni, hogyan változik a mozgási energia a munka hatására"],
      szoveg: `## Minden mozgó testnek van energiája

A futók, a guruló gördeszka, a húzott kisautó mind mozognak a Földhöz képest. Ha egy mozgó test valaminek nekiütközik, azt elmozdíthatja, deformálhatja: **munkát képes végezni**. Ezt a képességet a **mozgási energia** jellemzi.

:::def Meghatározás
Egy vonatkoztatási rendszerhez képest v sebességgel mozgó, m tömegű test **mozgási energiája** skaláris mennyiség:
$$ E<sub>m</sub> = m · v² / 2 $$
Mértékegysége – akárcsak a munkáé – a **joule** (J).
:::

- A mozgási energia **állapotjelző**: a test egy adott pillanatbeli állapotát jellemzi.
- Csak a sebesség **nagyságától** függ, az iránytól és az irányítástól nem.
- A sebesség **négyzeten** szerepel: kétszer nagyobb sebességnél **négyszer** nagyobb a mozgási energia.
- Más vonatkoztatási rendszerhez képest más lehet: a vonatban ülő utasnak a vonathoz képest nincs mozgási energiája, a Földhöz képest van.

## A mozgási energia változása

Ha egy erő munkát végez a testen, a mozgási energiája megváltozik:

:::tudd A mozgási energia változásának tétele
A test mozgási energiájának változása egyenlő a rá ható erők eredője által végzett munkával:
$$ ΔE<sub>m</sub> = E<sub>m,végső</sub> − E<sub>m,kezdeti</sub> = L $$
:::

- A **hajtó** (pozitív munkát végző) erő **növeli** a mozgási energiát – így indul el a gördeszka, amikor ellököd magad.
- A **fékező** (negatív munkát végző) erő, például a súrlódás, **csökkenti** – így áll meg a gördeszka.

*Példa:* egy 1000 kg-os autó 20 m/s (72 km/h) sebességgel halad: E<sub>m</sub> = 1000 · 400 / 2 = **200 000 J**. Ennyi munkát kell a fékeknek végezniük, hogy megálljon.`,
      jegyezd: ["E_m = m · v² / 2, egysége a joule.", "Kétszer nagyobb sebesség → négyszer nagyobb mozgási energia.", "A mozgási energia változása egyenlő az eredő erő munkájával."],
      magyarazat: "energia",
      gyakorlo: ["mozgasi-energia", "munka"],
      teszt: { cim: "A mozgási energia", kerdesek: [
        q("Mi a mozgási energia képlete?", ["E = m · v² / 2", "E = m · g · h", "E = F · d", "E = m · v"], 0),
        q("Egy 2 kg-os labda 3 m/s-mal gurul. A mozgási energiája:", ["9 J", "6 J", "3 J", "18 J"], 0),
        q("Ha a sebesség háromszorosára nő, a mozgási energia…", ["kilencszeresére nő", "háromszorosára nő", "hatszorosára nő", "nem változik"], 0),
        q("Mi csökkenti a guruló gördeszka mozgási energiáját?", ["a súrlódás negatív munkája", "a súlya", "a tartóerő", "semmi"], 0),
        q("Az ülésen ülő utasnak a vonathoz képest…", ["nincs mozgási energiája", "nagy a mozgási energiája", "negatív a mozgási energiája", "végtelen a mozgási energiája"], 0),
      ] },
      feladatok: [1],
      kiserletek: [{
        cim: "Gördeszka és doboz",
        kerdes: "Hogyan változtatható meg egy test mozgási energiája, és mitől függ, mekkora munkát végez a mozgó test?",
        eszkozok: ["egy gördeszka", "egy üres kartondoboz", "sima, vízszintes padló"],
        menet: ["Állj a gördeszkára, és lökd el magad a lábaddal. Mit kellett tenned, hogy elinduljon?", "Tedd az útba az üres dobozt, és gurulj neki lassan (óvatosan!).", "Gurítsd üresen a gördeszkát a dobozhoz; jelöld meg, meddig tolja el.", "Lökd meg erősebben a gördeszkát (nagyobb sebesség), és jelöld meg újra, meddig jut a doboz."],
        figyeld: ["Milyen erő indította el a gördeszkát?", "Mikor tolja el messzebbre a dobozt: lassan vagy gyorsan, üresen vagy veled együtt?"],
        kovetkeztetes: "Az elinduláshoz **munkát kellett végezned** (ellökted magad a talajtól): ez adta a mozgási energiát. Ütközéskor a gördeszka annál nagyobb munkát végez a dobozon (annál messzebbre tolja), minél **nagyobb a tömege** és főleg minél **nagyobb a sebessége**. A mozgási energia a rá ható erők munkájával változtatható meg.",
        vigyazz: "A dobozba csak lassan gurulj, sík, akadálymentes helyen.",
        forras: TK7 + ", 66–67. o.",
      }],
    },
    /* ------------------------------------------------------------ 32 */
    {
      n: 32, cim: "A helyzeti energia: gravitációs és rugalmassági",
      tanterv: "A helyzeti energia: gravitációs és rugalmassági",
      cel: ["megmondani, mikor van egy rendszernek helyzeti energiája", "kiszámítani a gravitációs helyzeti energiát", "felismerni a rugalmassági helyzeti energiát"],
      szoveg: `## Energia mozgás nélkül

A vízierőmű gyűjtőtavában a víz, a fán lógó alma nem mozog – mégis, ha a víz lezúdul, az alma leesik, a **súlyuk munkát végez**. Ezt a képességet nem egyedül a test, hanem a **test–Föld rendszer** birtokolja: a **helyzeti energia** a rendszer részeinek egymáshoz viszonyított helyzetétől függ.

## A gravitációs helyzeti energia

Ha egy test h magasságból leesik, a súlya **L<sub>G</sub> = m · g · h** munkát végez: minél magasabbról esik, annál többet.

:::def Meghatározás
A test–Föld rendszer helyzeti energiájának változása egyenlő a súly munkájának ellentettjével: ΔE<sub>h</sub> = −L<sub>G</sub>. **Megegyezés szerint** a talajon levő test helyzeti energiája nulla; így a talajtól h magasságban levő test helyzeti energiája:
$$ E<sub>h</sub> = m · g · h $$
Mértékegysége a joule (J).
:::

- A helyzeti energia egyenesen arányos a **tömeggel**, a **nehézségi gyorsulással** és a **magassággal**.
- Az értéke attól függ, melyik szintet tekintjük **nullának** (viszonyítási szint). Célszerű a legalacsonyabb szintet választani.
- Ha a test emelkedik, a helyzeti energiája nő (a súly negatív munkát végez); ha süllyed, csökken.

## A rugalmassági helyzeti energia

A játékpisztoly összenyomott rugója kilövi a golyót, a parittya megnyújtott gumija elröpíti a kavicsot. Az alakváltozást szenvedett rugalmas testnek is van helyzeti energiája: ez a **rugalmassági helyzeti energia**.

- Nulla, ha a rugalmas test **nem szenved alakváltozást**.
- Annál nagyobb, minél **nagyobb az alakváltozás** – ezért húzza ki jobban az íjász az íjat, ha messzebbre akar lőni.

:::tudd Konzervatív erők
A súly és a rugalmassági erő munkája **nem függ az úttól**, csak a kezdeti és a végső helyzettől. Az ilyen erőket **konzervatív erőknek** nevezzük.
:::`,
      jegyezd: ["A helyzeti energia a rendszer részeinek egymáshoz viszonyított helyzetétől függ.", "E_h = m · g · h (a nulla szint megegyezés kérdése).", "Az alakváltozott rugalmas testnek rugalmassági helyzeti energiája van."],
      magyarazat: "energia", kiserletezok: ["rugo"],
      gyakorlo: ["helyzeti-energia"],
      teszt: { cim: "A helyzeti energia", kerdesek: [
        q("Mi a gravitációs helyzeti energia képlete?", ["E = m · g · h", "E = m · v² / 2", "E = F / S", "E = k · Δl"], 0),
        q("Egy 5 kg-os test 2 m magasan van. A helyzeti energiája (g = 10 N/kg):", ["100 J", "10 J", "50 J", "20 J"], 0),
        q("Kinek a helyzeti energiájáról beszélünk valójában?", ["a test–Föld rendszeréről", "csak a testéről", "csak a Földéről", "a levegőéről"], 0),
        q("Mitől függ a helyzeti energia értéke?", ["attól is, melyik szintet választjuk nullának", "csak a test sebességétől", "a test színétől", "semmitől"], 0),
        q("Mikor nulla a rugó rugalmassági helyzeti energiája?", ["ha nincs megnyújtva vagy összenyomva", "ha nagyon meg van nyújtva", "mindig", "soha"], 0),
      ] },
      feladatok: [2],
      kiserletek: [
        {
          cim: "Labda különböző magasságokból",
          kerdes: "Mitől függ a leeső test súlyának munkája?",
          eszkozok: ["egy asztal", "két szék", "mérőszalag", "egy labda vagy egy kis kartondoboz", "mérleg"],
          menet: ["Mérd meg a labda tömegét.", "Tegyél egy széket az asztalra. Mérd meg a talajtól (D szint) a szék ülőlapjának (A), az asztallapnak (B) és a másik, földön álló szék ülőlapjának (C) magasságát.", "Ejtsd le a labdát egymás után az A, B és C szintről, és számítsd ki mindhárom esetben a súly munkáját: L_G = m · g · h.", "Számold újra a munkákat úgy, hogy most a C szintet tekinted viszonyítási (nulla) szintnek."],
          figyeld: ["Melyik szintről végez a súly a legtöbb munkát?", "Hogyan változnak az értékek, ha más a viszonyítási szint?"],
          tablazat: { fej: ["Honnan esik?", "h a talajtól (m)", "L_G a talajig (J)", "h a C szinttől (m)", "L_G a C szintig (J)"], sorok: 3 },
          kovetkeztetes: "Minél **magasabbról** esik a labda a viszonyítási szinthez képest, annál nagyobb munkát végez a súlya. Ha megváltoztatjuk a viszonyítási szintet, a kapott értékek is megváltoznak – ezért a helyzeti energiánál mindig meg kell mondani, mihez viszonyítunk.",
          forras: TK7 + ", 69–70. o.",
        },
        {
          cim: "A golyóstoll rugója",
          kerdes: "Mikor van egy rugónak rugalmassági helyzeti energiája?",
          eszkozok: ["egy golyóstoll rugója"],
          menet: ["Fogd a rugót két ujjad közé úgy, hogy ne nyomd össze – ez a viszonyítási állapot.", "Nyomd össze lassan a rugót, és figyeld, mit érzel.", "Lassan engedd vissza (ne ejtsd le!), amíg visszanyeri eredeti alakját."],
          figyeld: ["Érzed-e a rugó ellenálló erejét összenyomáskor?", "Mikor volt a rendszernek rugalmassági helyzeti energiája, és mikor nem?"],
          kovetkeztetes: "Összenyomás közben a rugó rugalmassági erővel hat az ujjaidra, és ha elengednéd, **munkát végezne** (elpattanna): a rugó–ujjak rendszernek **rugalmassági helyzeti energiája** van. Az alakváltozás nélküli kezdeti és végső állapotban ez az energia **nulla**.",
          forras: TK7 + ", 71. o.",
        },
      ],
    },
    /* ------------------------------------------------------------ 33 */
    {
      n: 33, cim: "A mechanikai energia",
      tanterv: "A mechanikai energia",
      cel: ["kiszámítani egy rendszer mechanikai energiáját", "megmagyarázni, hogyan változtatja meg a súrlódás és a húzóerő a mechanikai energiát"],
      szoveg: `## Csúszás a csúszdán

Amikor lecsúszol a csúszdán, egyre lejjebb kerülsz: a **helyzeti energiád csökken**, közben egyre gyorsabb leszel: a **mozgási energiád nő**. Ha a nadrágod és a csúszda között nagy a súrlódás, nem gyorsulsz annyira, és a nadrágod **felmelegszik**: az energia egy része hővé alakul.

:::def Meghatározás
Egy rendszer **mechanikai energiája** a mozgási és a helyzeti energiájának összege:
$$ E = E<sub>m</sub> + E<sub>h</sub> $$
Ha a rendszernek rugalmassági helyzeti energiája is van, azt is hozzáadjuk. Mértékegysége a joule (J).
:::

A mechanikai energia a rendszer **munkavégző képességét** jellemzi.

## Mi változtatja meg a mechanikai energiát?

Egy rendszert **szigeteltnek** nevezünk, ha részei nem hatnak kölcsön a környezetükkel.

:::tudd A mechanikai energia változásának tétele
Ha a rendszerben súrlódási és/vagy húzóerők is hatnak, a mechanikai energia változása egyenlő ezeknek az erőknek az összes munkájával.
:::

- A **súrlódási erő** ellenálló munkát végez: **csökkenti** a mechanikai energiát (az energia hővé alakul).
- A **húzóerő** (pl. a motor, a kezünk ereje) **növelheti** a mechanikai energiát.

*Példa:* egy ágról leeső fenyőtoboz kezdetben csak helyzeti energiával rendelkezik; ha a légellenállás nem hanyagolható el, a földet éréskor a mozgási energiája kisebb, mint a kezdeti helyzeti energiája.`,
      jegyezd: ["E = E_m + E_h.", "A súrlódás csökkenti, a húzóerő növelheti a mechanikai energiát.", "Szigetelt rendszer: nem hat kölcsön a környezetével."],
      magyarazat: "energia",
      gyakorlo: ["mozgasi-energia", "helyzeti-energia"],
      teszt: { cim: "A mechanikai energia", kerdesek: [
        q("Mi a mechanikai energia?", ["a mozgási és a helyzeti energia összege", "csak a mozgási energia", "a munka és az idő hányadosa", "az erő és az út szorzata"], 0),
        q("Mi történik a súrlódás miatt a mechanikai energiával?", ["csökken, hővé alakul", "nő", "nem változik", "elektromossá alakul"], 0),
        q("Egy test E_m = 30 J, E_h = 50 J. A mechanikai energia:", ["80 J", "20 J", "1500 J", "30 J"], 0),
        q("Csúszdán lefelé a helyzeti energia…", ["csökken", "nő", "nem változik", "nulla"], 0),
      ] },
      feladatok: [3, 5],
      kiserletek: [{
        cim: "A súrlódási együttható szappannal",
        kerdes: "Hogyan határozható meg a csúszási súrlódási együttható egy csúszó szappan útjából?",
        eszkozok: ["egy állítható lejtő, amely vízszintes felületben folytatódik", "fényes műanyag- vagy alufólia a lejtőre", "egy szappan (vagy kis hasáb)", "vonalzó, mérőszalag"],
        menet: ["Ragassz fóliát a lejtőre, hogy rajta a súrlódás elhanyagolható legyen.", "Engedd el a szappant a lejtő tetejéről, kezdősebesség nélkül.", "Mérd meg a lejtő h magasságát és azt a d utat, amelyet a szappan a vízszintes felületen a megállásig megtesz.", "Ismételd meg más magassággal és dőlésszöggel, és számítsd ki mindig a h / d hányadost."],
        figyeld: ["Hogyan változik a d út, ha nagyobb a h magasság?", "Mennyi a h / d hányados a különböző méréseknél?"],
        tablazat: { fej: ["Sorsz.", "h (m)", "d (m)", "μ = h / d"], sorok: 4 },
        kovetkeztetes: "A lejtőn a súly munkája mozgási energiát ad a szappannak (m · g · h); a vízszintes felületen a súrlódás ugyanennyi ellenálló munkát végez a megállásig (μ · m · g · d). Ezért **μ = h / d**: a hányados minden mérésnél közel ugyanannyi, és egyenlő a csúszási súrlódási együtthatóval.",
        forras: TK7 + ", 67–68. o.",
      }],
    },
    /* ------------------------------------------------------------ 34 */
    {
      n: 34, cim: "A mechanikai energia megmaradása. Az energia átalakításai",
      tanterv: "A mechanikai energia megmaradása. A mechanikai energia átalakítása",
      cel: ["kimondani a mechanikai energia megmaradásának tételét", "alkalmazni szabadesésre és ingára", "példákat adni a mechanikai energia átalakítására"],
      szoveg: `## Zsetonok a zsebben

Ha piros és kék zsetonokat raksz át egyik zsebedből a másikba, és egyet sem költesz el, a végén ugyanannyi zsetonod lesz. Ugyanígy a lejtőn leguruló golyó **helyzeti energiája mozgási energiává alakul**, de – ha nincs súrlódás – a kettő összege nem változik.

:::def A mechanikai energia megmaradásának tétele
Egy szigetelt rendszer mechanikai energiája **állandó** (megmarad), ha a rendszerben nem hatnak sem súrlódási, sem húzóerők:
$$ E = E<sub>m</sub> + E<sub>h</sub> = állandó $$
:::

## Szabadesés

A h magasságból elengedett test:
- **fent:** csak helyzeti energiája van (E<sub>h</sub> = m · g · h, E<sub>m</sub> = 0);
- **félúton:** a helyzeti és a mozgási energia egyenlő;
- **földet éréskor:** csak mozgási energiája van (E<sub>h</sub> = 0).

Ebből a földet érés sebessége: m · g · h = m · v² / 2, vagyis **v² = 2 · g · h** – a tömegtől független!

## A gravitációs inga

Az inga a két szélső helyzetében egy pillanatra megáll (csak helyzeti energiája van), a legalsó ponton a leggyorsabb (főleg mozgási energiája van). Mindig **ugyanolyan magasra** lendül fel – amíg a légellenállás lassan el nem fogyasztja az energiáját.

## A mechanikai energia átalakítása

Az energia nem teremthető és nem semmisíthető meg – csak **átalakítható**.
- **Vízierőmű:** a gyűjtőtó vizének helyzeti energiája → a lezúduló víz mozgási energiája → a turbina és a generátor forgása → **elektromos energia**.
- **Hullámerőmű:** a tengeri hullámok mozgási energiája → elektromos energia.
- **Szélerőmű:** a szél mozgási energiája → elektromos energia; nem szennyez, de zavarhatja a madarak vonulását.

:::tudd A Nap energiája
A szél, a hullámok és a folyók energiájának végső forrása a **Nap**: a napsugárzás melegíti a levegőt és párologtatja a vizet.
:::`,
      jegyezd: ["Szigetelt rendszerben, súrlódás és húzóerő nélkül: E_m + E_h = állandó.", "Szabadesésnél v² = 2 · g · h.", "Az energia nem vész el, csak átalakul."],
      magyarazat: "energia",
      gyakorlo: ["energia-megmaradas", "helyzeti-energia", "mozgasi-energia"],
      teszt: { cim: "Az energia megmaradása", kerdesek: [
        q("Mikor marad meg a mechanikai energia?", ["szigetelt rendszerben, súrlódás és húzóerő nélkül", "mindig", "csak ha a test áll", "csak a Holdon"], 0),
        q("A leeső test félúton: E_h = 40 J. Mennyi az E_m (súrlódás nélkül)?", ["40 J", "80 J", "20 J", "0 J"], 0),
        q("Hol a leggyorsabb az inga?", ["a legalsó ponton", "a szélső helyzetekben", "mindenhol egyforma", "a felfüggesztésnél"], 0),
        q("5 m magasról ejtett labda földet éréskor (g = 10 N/kg):", ["10 m/s", "5 m/s", "50 m/s", "100 m/s"], 0),
        q("Mi a szélenergia végső forrása?", ["a Nap", "a Hold", "a Föld forgása", "a vulkánok"], 0),
      ] },
      feladatok: [4],
      kiserletek: [{
        cim: "Az inga energiája",
        kerdes: "Mi történik a gravitációs inga energiájával lengés közben?",
        eszkozok: ["egy kis fémtárgy (anyacsavar)", "cérna", "állvány", "beosztásos rúd (vonalzó), az állványra rögzítve"],
        menet: ["Kösd a fémtárgyat a cérnára, és akaszd fel az állványra: kész az egyszerű inga.", "Rögzíts a felfüggesztés mellé függőlegesen egy vonalzót.", "Emeld ki az ingát oldalra (a cérna maradjon feszes), és engedd el.", "Figyeld meg a vonalzón, milyen magasra lendül fel a túloldalon, és hova tér vissza."],
        figyeld: ["Ugyanolyan magasra lendül-e fel mindkét oldalon?", "Hol a leggyorsabb, és hol áll meg egy pillanatra?"],
        kovetkeztetes: "A test (közelítőleg) **ugyanolyan magasra** lendül fel mindkét oldalon: a szélső helyzetekben csak helyzeti energiája van, és ez ugyanakkora. Ha a légellenállás elhanyagolható, a szigetelt rendszer mechanikai energiája **állandó**. Hosszabb idő alatt a lengés lassan csillapodik – az energia egy része hővé alakul.",
        forras: TK7 + ", 75–76. o.",
      }],
    },
    /* ------------------------------------------------------------ 35 */
    {
      n: 35, cim: "Feladatmegoldás: munka, teljesítmény, energia",
      tanterv: "Alkalmazások, feladatmegoldás: munka, teljesítmény, mechanikai energia",
      szoveg: `## Összefoglaló

| Mennyiség | Képlet | Mértékegység |
| mechanikai munka | L = F · d | J |
| teljesítmény | P = L / Δt | W |
| hatásfok | η = L<sub>h</sub> / L<sub>v</sub> | – (vagy %) |
| mozgási energia | E<sub>m</sub> = m · v² / 2 | J |
| gravitációs helyzeti energia | E<sub>h</sub> = m · g · h | J |
| mechanikai energia | E = E<sub>m</sub> + E<sub>h</sub> | J |

## Kapcsolatok

- A mozgási energia változása = az eredő erő munkája.
- A helyzeti energia változása = a súly munkájának ellentettje.
- Súrlódás és húzóerő nélkül: **E = állandó**.`,
      jegyezd: ["Munka és energia mértékegysége egyaránt a joule.", "Az energia átalakul, de nem vész el."],
      magyarazat: "energia",
      gyakorlo: ["munka", "teljesitmeny", "mozgasi-energia", "helyzeti-energia", "energia-megmaradas"],
      teszt: "7/36",
      feladatok: [1, 2, 3, 4, 5, "2/12", "2/13"],
      kidolgozott: [
        { cim: "felfelé dobott labda", feladat: "Egy 0,2 kg-os labdát 10 m/s sebességgel függőlegesen feldobunk. Milyen magasra emelkedik, ha a légellenállás elhanyagolható? (g = 10 N/kg)",
          megoldas: "**Indulás:** E<sub>m</sub> = 0,2 · 10² / 2 = 10 J, E<sub>h</sub> = 0.\n\n**A legmagasabb ponton:** a labda egy pillanatra megáll, E<sub>m</sub> = 0, és minden energia helyzeti: m · g · h = 10 J.\n\n**Számolás:** h = 10 J : (0,2 kg · 10 N/kg) = **5 m**. (Ellenőrzés: v² = 2 · g · h → 100 = 2 · 10 · 5 ✓)" },
        { cim: "a súrlódás munkája", feladat: "Egy 30 kg-os gyerek 4 m magas csúszdáról csúszik le, és alul 6 m/s sebességgel ér le. Mennyi energia alakult hővé? (g = 10 N/kg)",
          megoldas: "**Fent:** E = E<sub>h</sub> = 30 · 10 · 4 = 1200 J.\n\n**Lent:** E = E<sub>m</sub> = 30 · 6² / 2 = 540 J.\n\n**A különbség** a súrlódás munkája: 1200 − 540 = **660 J** alakult hővé (a nadrág és a csúszda felmelegedett)." },
      ],
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 36 */
    {
      n: 36, cim: "Felmérő: munka és energia",
      tanterv: "Értékelés: mechanikai munka, teljesítmény, energia",
      szoveg: `## Mit kell tudnod?

- A mechanikai munka; a hajtó és az ellenálló erő munkája.
- A teljesítmény és a hatásfok.
- A mozgási energia; a gravitációs és a rugalmassági helyzeti energia.
- A mechanikai energia, megmaradása, átalakítása más energiafajtákká.

A gyakorló felmérőt a **Gyakorold** fülön találod.`,
      teszt: { cim: "Felmérő: munka és energia", kerdesek: [
        q("50 N erő 4 m-en. A munka:", ["200 J", "12,5 J", "54 J", "0,08 J"], 0),
        q("900 J munka 30 s alatt. A teljesítmény:", ["30 W", "27 000 W", "930 W", "870 W"], 0),
        q("A hatásfok mindig…", ["kisebb 1-nél", "nagyobb 1-nél", "pontosan 1", "negatív"], 0),
        q("Egy 4 kg-os test 5 m/s-mal mozog. E_m =", ["50 J", "20 J", "100 J", "10 J"], 0),
        q("Egy 3 kg-os test 4 m magasan van. E_h (g = 10 N/kg) =", ["120 J", "12 J", "7 J", "1,2 J"], 0),
        q("Melyik erő munkája negatív a vízszintesen csúszó ládán?", ["a súrlódásé", "a húzóerőé", "a súlyé", "a tartóerőé"], 0),
        q("Mi a mechanikai energia?", ["E_m + E_h", "E_m − E_h", "F · d", "P · t"], 0),
        q("Egy 1,8 m magasról ejtett test földet éréskor (g = 10 N/kg):", ["6 m/s", "18 m/s", "3,6 m/s", "36 m/s"], 0),
        q("A vízierőműben a víz helyzeti energiája végül…", ["elektromos energiává alakul", "eltűnik", "fénnyé alakul közvetlenül", "nő"], 0),
        q("Mikor nincs a rugónak rugalmassági helyzeti energiája?", ["ha nem szenved alakváltozást", "ha össze van nyomva", "ha meg van nyújtva", "soha"], 0),
      ] },
      feladatMegj: "Ezen az órán felmérő van. Gyakorláshoz: a 35. óra feladatai.",
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 37 */
    {
      n: 37, cim: "A merev test haladó és forgó mozgása. A haladási egyensúly",
      tanterv: "A merev testek haladó és forgó mozgása. A haladási egyensúly",
      cel: ["megkülönböztetni a haladó és a forgó mozgást", "megmondani, mikor van egy test mechanikai egyensúlyban", "alkalmazni a haladási egyensúly feltételét"],
      szoveg: `## Anyagi pont és merev test

Ha az esernyőt a vállunkon visszük, minden pontja **párhuzamos** pályán halad: elég egyetlen pontját figyelni, amelyben a test egész tömegét összpontosulni képzeljük – ez az **anyagi pont** modell. Ha az esernyőt a fogasra akasztjuk és meglendül, a pontjai a fogas körül **köríveket** írnak le: már nem tekinthetjük pontnak.

:::def Merev test
Egy testet **merevnek** tekintünk, ha bármely két pontja közötti távolság mozgás közben nem változik (az alakváltozásait elhanyagoljuk).
:::

## Haladó és forgó mozgás

- **Haladó mozgás:** a test minden pontja egyforma, párhuzamos pályán mozog (a futó atléta, a tolt doboz).
- **Forgó mozgás:** a test pontjai egy tengely körüli köríveken mozognak (a tornász a korláton, a kinyíló ajtó).
- A kettő együtt is lehet: a magasugró a léc fölött **halad és forog**.

## A mechanikai egyensúly

Az egyensúly nem ugyanaz, mint a nyugalom!

:::def Meghatározás
Egy test **mechanikai egyensúlyban** van, ha nyugalomban van, egyenes vonalú egyenletes haladó mozgást végez, vagy egyenletesen forog.
- **Haladási egyensúly:** nyugalom vagy egyenes vonalú egyenletes mozgás.
- **Forgási egyensúly:** nincs forgás, vagy egyenletes a forgás.
:::

:::tudd A haladási egyensúly feltétele
Egy merev test **haladási egyensúlyban** van, ha a rá ható erők **eredője nulla**. Felületen mozgó testnél az erőket két irányban, a felülettel **párhuzamosan** és rá **merőlegesen** vizsgáljuk.
:::

*Példa:* a légkörben eső esőcseppre a súlya és a sebességgel növekvő légellenállás hat. Egy idő után a kettő kiegyenlíti egymást: a csepp **egyenletesen** esik tovább – haladási egyensúlyban van, pedig mozog.`,
      jegyezd: ["Merev test: pontjai közti távolság nem változik.", "Haladó mozgás: párhuzamos pályák; forgó mozgás: körívek egy tengely körül.", "Haladási egyensúly: az eredő erő nulla."],
      magyarazat: "egyensuly", kiserletezok: ["surlodas"],
      gyakorlo: ["eredo", "surlodasi-egyutthato"],
      teszt: { cim: "Haladás, forgás, egyensúly", kerdesek: [
        q("Milyen mozgást végez a nyíló ajtó?", ["forgó mozgást", "haladó mozgást", "egyenes vonalú mozgást", "semmilyet"], 0),
        q("Mikor van egy test haladási egyensúlyban?", ["ha a rá ható erők eredője nulla", "ha mozog", "ha gyorsul", "ha nagy a súlya"], 0),
        q("Egyensúlyban van-e az egyenletesen eső esőcsepp?", ["igen", "nem, mert mozog", "nem, mert esik", "csak ha megáll"], 0),
        q("Mi a merev test?", ["pontjai közti távolság nem változik", "nagyon kemény test", "nehéz test", "nem mozgó test"], 0),
      ] },
      feladatok: [6],
      kiserletek: [
        {
          cim: "Hogyan mozog a vonalzó?",
          kerdes: "Miben különbözik a haladó és a forgó mozgás?",
          eszkozok: ["egy lyukas vonalzó", "egy rajzszeg vagy szeg", "cérna"],
          menet: ["Kösd a cérnát a vonalzóhoz, tedd az asztalra, és húzd egyenesen. Figyeld a vonalzó sarkait.", "Rögzítsd a vonalzót a lyukánál egy rajzszeggel úgy, hogy szabadon foroghasson, és lökd meg a végét. Figyeld a sarkait.", "Dobd oda óvatosan a vonalzót a társadnak, és figyeld a sarkait repülés közben."],
          figyeld: ["Milyen pályán mozognak a vonalzó sarkai az egyes esetekben?"],
          kovetkeztetes: "Húzáskor a sarkok **párhuzamos egyenesek** mentén mozognak: **haladó** mozgás. A rajzszeg körül **köríveken**: **forgó** mozgás. Repülés közben a vonalzó egyszerre **halad és forog**.",
          forras: TK7 + ", 84. o.",
        },
        {
          cim: "Egyensúly az üveg peremén",
          kerdes: "Hogyan lehet egy rendszert egyetlen pontra állítva egyensúlyban tartani?",
          eszkozok: ["egy parafadugó", "három egyforma villa", "egy fogpiszkáló", "egy üres üveg"],
          menet: ["Szúrd a villákat a dugó oldalába egyforma szögekben, enyhén lefelé dőlve.", "Szúrd a fogpiszkálót a dugó aljába.", "Állítsd a fogpiszkáló hegyét az üveg szájának peremére."],
          figyeld: ["Megáll-e a rendszer? Hol van a súlypontja az alátámasztáshoz képest?"],
          kovetkeztetes: "A rendszer **egyensúlyban** marad: ha szabadon hagyjuk, nyugalomban marad. Azért stabil, mert a lefelé hajló villák miatt a **súlypontja az alátámasztási pont alatt** van.",
          forras: TK7 + ", 86. o.",
        },
        {
          cim: "A hasáb a csúszás határán",
          kerdes: "Mikor van haladási egyensúlyban egy húzott hasáb?",
          eszkozok: ["vízszintes asztal, a szélén állócsiga", "lyukas, kampós fahasáb, 100 g-os nehezékekkel", "cérna", "kampó és bevágott korongok"],
          menet: ["Tedd a nehezékekkel megrakott hasábot az asztalra. Kösd a cérnát a kampójára, vesd át a csigán, és akaszd a végére a kampót.", "Rakj egyenként korongokat a kampóra, és minden korong után bökd meg gyengéden a hasábot.", "Jegyezd fel, hány korongnál csúszik a hasáb meglökés után egyenletesen.", "Rakj fel még korongokat: mi történik?"],
          figyeld: ["Mikor marad nyugalomban a hasáb, mikor csúszik egyenletesen, és mikor gyorsul?"],
          kovetkeztetes: "Kis teher esetén a hasábot a **nyugalmi súrlódás** egyensúlyban tartja. Egy bizonyos tehernél a meglökött hasáb **egyenletesen** csúszik – ekkor is egyensúlyban van: T = F_f = μ · N és N = G. Nagyobb tehernél gyorsul: már nincs egyensúlyban. A haladási egyensúly feltétele: **az eredő erő nulla**.",
          forras: TK7 + ", 87–88. o.",
        },
      ],
    },
    /* ------------------------------------------------------------ 38 */
    {
      n: 38, cim: "Az erő forgatónyomatéka",
      tanterv: "Az erő forgatónyomatéka. Mértékegység",
      cel: ["meghatározni az erőkart", "kiszámítani a forgatónyomatékot: M = F · b", "megmagyarázni hétköznapi eszközök működését a nyomatékkal"],
      szoveg: `## Miért a zsanértól távol van a kilincs?

Az ajtót könnyű kinyitni, ha a kilincsnél toljuk, és nagyon nehéz, ha a zsanér közelében. Egy erő **forgató hatása** nemcsak az erő nagyságától függ, hanem attól is, **milyen messze** hat a forgástengelytől, és **milyen irányban**.

:::def Meghatározás
- Az **erőkar** (b) a forgáspont és az erő **hatásvonala** (iránya) közötti távolság.
- Az erő **forgatónyomatéka** (M) az erő forgató hatását jellemzi; nagysága az erő és az erőkar szorzata:
$$ M = F · b $$
- SI-mértékegysége a **newtonméter** (N · m).
:::

:::figyelj Vigyázz!
A munkánál 1 N · m = 1 J, de a nyomaték **nem energia**: mértékegysége N · m, **nem joule**!
:::

- Ha az erő **merőleges** a rúdra, az erőkar a támadáspont és a tengely távolsága.
- Ha az erőt **megdöntjük**, a hatásvonala közelebb kerül a tengelyhez: az erőkar **kisebb**, nagyobb erő kell ugyanahhoz a hatáshoz.
- Ha az erő hatásvonala **átmegy** a tengelyen, az erőkar nulla: az erő **nem forgat**.

## Forgásirány

Egy erő az óramutató járásával **megegyező** vagy **ellentétes** irányba forgathat. Megegyezés szerint az egyik irányt pozitívnak, a másikat negatívnak vesszük. Ha több erő forgat, a nyomatékok **összeadódnak** (előjelesen).

*A hétköznapokban:* a szerelők hosszú szárú csavarkulcsot használnak; a szkanderben az nyer, aki nagyobb nyomatékot fejt ki.`,
      jegyezd: ["Erőkar: a tengely és az erő hatásvonala közti távolság.", "M = F · b, egysége N · m (nem joule!).", "Ha az erő hatásvonala átmegy a tengelyen, nem forgat."],
      magyarazat: "egyensuly", kiserletezok: ["emelo"],
      gyakorlo: ["nyomatek"],
      teszt: { cim: "A forgatónyomaték", kerdesek: [
        q("Mi a nyomaték mértékegysége?", ["N · m", "J", "W", "Pa"], 0),
        q("Egy 40 N-os erő karja 0,5 m. A nyomaték:", ["20 N · m", "80 N · m", "40,5 N · m", "0,0125 N · m"], 0),
        q("Miért szerelik a kilincset a zsanértól távol?", ["nagyobb erőkarral kisebb erő is elég", "mert szebb", "mert ott erősebb az ajtó", "mert így lassabban nyílik"], 0),
        q("Mikor nem forgat egy erő?", ["ha a hatásvonala átmegy a tengelyen", "ha nagy", "ha vízszintes", "ha függőleges"], 0),
        q("Mi az erőkar?", ["a tengely és az erő hatásvonala közti távolság", "az erő nagysága", "a rúd hossza mindig", "a forgás ideje"], 0),
      ] },
      feladatok: [7],
      kiserletek: [{
        cim: "Mennyi erő tartja vízszintesen a vonalzót?",
        kerdes: "Hogyan függ a vonalzót megtartó erő a tengelytől mért távolságtól és az erő irányától?",
        eszkozok: ["egy nagyobb, lyukas vonalzó (fém vagy fa)", "állvány tengellyel", "cérnahurok", "dinamométer"],
        menet: ["Akaszd a vonalzót a lyukánál fogva a tengelyre úgy, hogy könnyen elfordulhasson.", "Tedd a cérnahurkot a tengelytől 5 cm-re, akaszd rá a dinamométert, és függőlegesen felfelé húzva tartsd a vonalzót vízszintesen. Olvasd le az erőt.", "Ismételd meg 10, 15, 20, 25 és 30 cm-nél, és számítsd ki az x · F szorzatot.", "A hurkot 25 cm-nél hagyva tartsd a vonalzót vízszintesen előbb függőleges, majd 30°-ban megdöntött dinamométerrel."],
        figyeld: ["Hogyan változik az erő, ha távolabb húzod?", "Állandó-e az x · F szorzat?", "Mekkora erő kell a megdöntött dinamométerrel?"],
        tablazat: { fej: ["x (m)", "F (N)", "x · F (N · m)"], sorok: 6 },
        kovetkeztetes: "Ha a távolságot n-szeresére növeljük, a szükséges erő n-ed részére csökken: az **x · F szorzat állandó** – ez jellemzi a forgató hatást. A 30°-ban megdöntött erő **kétszer nagyobb**, mert a hatásvonala közelebb kerül a tengelyhez: az **erőkar** felére csökken. A forgató hatás az erőtől és az erőkartól függ: **M = F · b**.",
        forras: TK7 + ", 90–91. o.",
      }],
    },
    /* ------------------------------------------------------------ 39 */
    {
      n: 39, cim: "A forgási egyensúly",
      tanterv: "A forgási egyensúly",
      cel: ["kimondani a forgási egyensúly feltételét", "alkalmazni egyszerű helyzetekben (libikóka, pad)"],
      szoveg: `## Hova üljek a padon?

Ha egy könnyű fapad szélére ülünk, és a padon nincs más, a pad **felbillenhet**. Ha a két alátámasztás közé ülünk, vagy a másik végére is ül valaki, a pad nyugton marad.

:::tudd A forgási egyensúly feltétele
Egy test **forgási egyensúlyban** van, ha az egyik irányba forgató nyomatékok összege egyenlő az ellentétes irányba forgató nyomatékok összegével – vagyis ha a testre ható erők **eredő nyomatéka nulla**:
$$ M₁ + M₂ + … = 0 $$
Ez **bármelyik** pontra igaz, amelyet forgáspontnak választunk.
:::

## Hogyan választunk forgáspontot?

- A tengely (alátámasztás) ereje a tengelyen megy át, karja **nulla**, ezért a nyomatéka is nulla.
- Ügyes, ha forgáspontnak azt a pontot választjuk, ahol egy **ismeretlen** erő hat: annak nyomatéka kiesik a számításból.

## A merev test teljes egyensúlya

Egy merev test akkor van **teljes egyensúlyban**, ha egyszerre
- **haladási egyensúlyban** van (az erők eredője nulla), és
- **forgási egyensúlyban** van (az eredő nyomaték nulla).

*Példa:* a libikóka egyik oldalán 2 m-re egy 300 N súlyú gyerek ül. A másik oldalon a 400 N súlyú gyereknek 300 · 2 / 400 = **1,5 m**-re kell ülnie.`,
      jegyezd: ["Forgási egyensúly: az eredő nyomaték nulla.", "A forgáspont szabadon választható; a tengely erejének nyomatéka nulla.", "Teljes egyensúly: eredő erő = 0 és eredő nyomaték = 0."],
      magyarazat: "egyensuly", kiserletezok: ["emelo"],
      gyakorlo: ["nyomatek", "emelo"],
      teszt: { cim: "A forgási egyensúly", kerdesek: [
        q("Mikor van egy test forgási egyensúlyban?", ["ha az eredő nyomaték nulla", "ha az eredő erő nagy", "ha forog", "ha nehéz"], 0),
        q("Mennyi a tengely erejének nyomatéka a tengelyhez képest?", ["nulla", "egyenlő a súllyal", "végtelen", "negatív"], 0),
        q("Libikóka: 200 N 3 m-re. Hova üljön a 300 N-os gyerek?", ["2 m-re", "3 m-re", "4,5 m-re", "1 m-re"], 0),
        q("Melyik nem kell a teljes egyensúlyhoz?", ["hogy a test mozogjon", "eredő erő nulla", "eredő nyomaték nulla", "mindkettő kell"], 0),
      ] },
      feladatok: [8],
      kiserletek: [{
        cim: "A korong egyensúlya",
        kerdes: "Mikor nem fordul el a tengelyen forgó korong?",
        eszkozok: ["kemény kartonból kivágott korong, közepén lyukkal", "állvány tengellyel", "rajzszegek", "vonalzó, ceruza, cérna", "két kampó", "ismert tömegű bevágott korongok (nehezékek)"],
        menet: ["Akaszd a korongot a tengelyre úgy, hogy könnyen elforduljon. Húzz rá egy átmérőt.", "Az átmérő mentén, a középpont két oldalán 5 cm-enként szúrj be rajzszegeket.", "Akassz a bal oldalon egy rajzszegre kampót nehezékekkel, majd a jobb oldalon annyi nehezéket, hogy a korong ne forduljon el.", "Tedd át a jobb oldali kampót egy másik rajzszegre, és ismételd meg. Számítsd ki mindig a két súly nyomatékát a középponthoz képest."],
        figyeld: ["Mikor van egyensúlyban a korong?", "Hogyan viszonyul egymáshoz a két nyomaték?"],
        tablazat: { fej: ["Sorsz.", "G₁ (N)", "b₁ (m)", "M₁ (N · m)", "G₂ (N)", "b₂ (m)", "M₂ (N · m)"], sorok: 4 },
        kovetkeztetes: "A korong akkor van **forgási egyensúlyban**, ha az egyik irányba forgató nyomaték egyenlő az ellentétes irányba forgatóval: G₁ · b₁ = G₂ · b₂ – az **eredő nyomaték nulla**. A tengely erejének a középponthoz képest nincs nyomatéka.",
        forras: TK7 + ", 93. o.",
      }],
    },
    /* ------------------------------------------------------------ 40 */
    {
      n: 40, cim: "Testrendszerek egyensúlya",
      tanterv: "Testrendszerek egyensúlya. Az egyensúlyi helyzetek elemzése",
      cel: ["lépésről lépésre elemezni egy testrendszer egyensúlyát", "kiszámítani az alátámasztások erejét"],
      szoveg: `## Az elemzés lépései

Ha egy feladatban több test (deszka, bakok, vödör, kötelek) együtt van egyensúlyban, mindig ugyanúgy haladunk:

- 1) **Rajzold le** a testeket, és **válaszd ki** azt, amelynek az egyensúlyát vizsgálod.
- 2) Jelöld be az **összes rá ható erőt**: súly, tartóerők, feszítőerők, súrlódás.
- 3) Írd fel a **haladási egyensúlyt**: a felfelé ható erők összege = a lefelé hatóké (és vízszintesen is).
- 4) Válassz egy **forgáspontot** (célszerűen egy ismeretlen erő támadáspontját), és írd fel a **forgási egyensúlyt**: az egyik irányba forgató nyomatékok összege = a másik irányba forgatóké.
- 5) Oldd meg az egyenleteket, és **ellenőrizd** az eredményt.

## Deszka két bakon

Egy könnyű deszka két bakon fekszik, rajta egy vödör. Melyik bak viseli a nagyobb terhet?

- Haladási egyensúly: F<sub>bal</sub> + F<sub>jobb</sub> = G.
- Forgási egyensúly a bal bakhoz képest: F<sub>jobb</sub> · l = G · x, ahol x a vödör távolsága a bal baktól.
- Eredmény: a vödörhöz **közelebbi** bak nagyobb erővel tartja a deszkát. Ha a vödör éppen középen van, mindkét bak a súly **felét** viseli.

:::tudd A mindennapokban
Ugyanígy számolják ki a mérnökök, mekkora terhet visel egy híd két pillére, amikor egy teherautó halad át rajta, vagy mekkora erővel kell két embernek egy hosszú gerendát vinnie.
:::`,
      jegyezd: ["Lépések: test kiválasztása → erők → haladási egyensúly → forgási egyensúly → megoldás.", "A teherhez közelebbi alátámasztás nagyobb erőt visel."],
      magyarazat: "egyensuly",
      gyakorlo: ["nyomatek", "emelo"],
      teszt: { cim: "Testrendszerek egyensúlya", kerdesek: [
        q("Deszka két bakon, a vödör pontosan középen, súlya 100 N. Egy bak ereje:", ["50 N", "100 N", "200 N", "25 N"], 0),
        q("Melyik bak visel nagyobb terhet?", ["a vödörhöz közelebbi", "a távolabbi", "egyformák mindig", "a bal oldali mindig"], 0),
        q("Melyik pontot célszerű forgáspontnak választani?", ["egy ismeretlen erő támadáspontját", "mindig a test közepét", "a Föld középpontját", "bármelyik végtelen távoli pontot"], 0),
      ] },
      feladatok: [9, 8],
      kidolgozott: [
        { cim: "gerendát visznek ketten", feladat: "Egy 4 m hosszú, 600 N súlyú, egyenletes gerendát két munkás visz a vállán: az egyik a gerenda egyik végén, a másik a másik végétől 1 m-re. Mekkora erővel nyomja a gerenda egy-egy munkás vállát?",
          megoldas: "**Erők:** a gerenda súlya (600 N) a közepén, azaz az A végtől 2 m-re hat; az A munkás ereje az A végén, a B munkásé az A végtől 3 m-re.\n\n**Forgási egyensúly az A pontra:** F<sub>B</sub> · 3 = 600 · 2 → F<sub>B</sub> = **400 N**.\n\n**Haladási egyensúly:** F<sub>A</sub> = 600 − 400 = **200 N**.\n\nA súlyponthoz közelebbi munkás viseli a nagyobb terhet." },
      ],
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 41 */
    {
      n: 41, cim: "Az emelő. Az emelők fajtái",
      tanterv: "Egyszerű gépek: az emelő. Az emelők fajtái",
      cel: ["megnevezni az emelő részeit", "alkalmazni az emelő törvényét", "felismerni az I., II. és III. fajú emelőket"],
      szoveg: `## Diótörő, feszítővas, olló

Puszta kézzel nem tudunk diót törni, diótörővel könnyen. A diótörő és sok más eszköz, amelyben egy kis erőt **hosszú kar** segít, **emelő**.

:::def Meghatározás
Az **emelő** egy merev rúd, amely egy rögzített pont, a **támaszpont** (forgáspont) körül elfordulhat. Ideálisnak tekintjük, ha a súlya, a súrlódás és az alakváltozása elhanyagolható.
- Az emelőre egy legyőzendő **ellenálló erő** (teher, R) és egy **hatóerő** (A) hat.
- A két erő karja: b<sub>R</sub> és b<sub>A</sub>.
:::

:::tudd Az emelő törvénye
Az emelő egyensúlyban van, ha:
$$ F<sub>A</sub> · b<sub>A</sub> = F<sub>R</sub> · b<sub>R</sub> $$
Ahányszor hosszabb a hatóerő karja, annyiszor kisebb erő elég.
:::

## Az emelők fajtái

- **I. fajú (kétkarú):** a forgáspont a két erő támadáspontja **között** van. *Libikóka, kétkarú mérleg, olló* (két emelő együtt).
- **II. fajú (egykarú):** a **teher** van a forgáspont és a hatóerő között. *Talicska, diótörő, sörnyitó.*
- **III. fajú (egykarú):** a **hatóerő** van a forgáspont és a teher között. *Lapát, csipesz, horgászbot.*

Az I. és II. fajú emelő **erőt takarít meg**. A III. fajú emelőnél nagyobb erő kell, mint a teher – akkor hasznos, ha a teherhez nehéz hozzáférni, vagy **nagy, gyors elmozdulás** kell.

## Munkát nem takarít meg

Ha az emelő n-szer kisebb erővel emeli a terhet, a hatóerő támadáspontjának n-szer **hosszabb utat** kell megtennie: a végzett munka ugyanannyi. A valódi emelőnél a súrlódás és a rúd súlya miatt még több: a hatásfok kisebb 1-nél.`,
      jegyezd: ["Emelő törvénye: F_A · b_A = F_R · b_R.", "I. fajú: forgáspont középen; II. fajú: teher középen; III. fajú: hatóerő középen.", "Az emelő erőt takaríthat meg, munkát nem."],
      magyarazat: "egyensuly", kiserletezok: ["emelo", "merleg"],
      gyakorlo: ["emelo", "nyomatek"],
      teszt: { cim: "Az emelő", kerdesek: [
        q("Hányadfajú emelő a talicska?", ["II. fajú", "I. fajú", "III. fajú", "nem emelő"], 0),
        q("Hányadfajú emelő a libikóka?", ["I. fajú", "II. fajú", "III. fajú", "nem emelő"], 0),
        q("Feszítővas: teher 800 N, karja 0,2 m; a hatóerő karja 1,6 m. F_A =", ["100 N", "6400 N", "160 N", "400 N"], 0),
        q("Takarít-e meg munkát az emelő?", ["nem, csak erőt takaríthat meg", "igen, mindig", "csak a III. fajú", "csak ha hosszú"], 0),
        q("Melyik III. fajú emelő?", ["a csipesz", "az olló", "a diótörő", "a mérleg"], 0),
      ] },
      feladatok: [10],
      kiserletek: [{
        cim: "Az emelők tanulmányozása",
        kerdes: "Milyen összefüggés van az emelőre ható erők és az erőkarjaik között egyensúlyban?",
        eszkozok: ["beosztásos rúd, a közepén felfüggesztve (állványon)", "két csúszó akasztó", "kampók és ismert tömegű bevágott korongok"],
        menet: ["Függeszd fel a rudat a közepénél úgy, hogy szabadon foroghasson.", "Tedd a csúszó akasztókat a rúd két oldalára, akassz rájuk korongos kampókat, és told el őket, amíg a rúd vízszintes lesz.", "Írd fel a két kampó tömegét, számítsd ki a súlyukat, és olvasd le a karjukat a rúdon.", "Ismételd meg többször, más tömegekkel és más helyeken."],
        figyeld: ["Mit veszel észre a két oldal F · b szorzatán?"],
        tablazat: { fej: ["Sorsz.", "m₁ (kg)", "F₁ (N)", "b₁ (m)", "F₁ · b₁", "m₂ (kg)", "F₂ (N)", "b₂ (m)", "F₂ · b₂"], sorok: 4 },
        kovetkeztetes: "A mérési hibán belül a két oldalon az **erő és az erőkar szorzata egyenlő**. Ha az egyik súlyt ellenálló erőnek (teher), a másikat hatóerőnek tekintjük, megkapjuk az **emelő törvényét**: F_A · b_A = F_R · b_R.",
        forras: TK7 + ", 95. o.",
      }],
    },
    /* ------------------------------------------------------------ 42 */
    {
      n: 42, cim: "Emelők a mozgásszervekben és a mindennapokban",
      tanterv: "Emelők a mozgásszervekben és a mindennapi életben",
      cel: ["felismerni az emberi test emelőit", "elemezni hétköznapi eszközöket emelőként", "kiszámítani az emelő hatásfokát"],
      szoveg: `## Emelők a testünkben

Az emberi testben az **ízületek** a forgáspontok, a **csontok** a merev rudak, az **izmok** a hatóerőt fejtik ki, a teher pedig a testrész súlya vagy a tartott tárgy.

- **A fej bólintása – I. fajú emelő:** a forgáspont a gerinc legfelső csigolyája; a tarkó izmai hátul húznak, a fej súlya elöl hat.
- **Lábujjhegyre állás – II. fajú emelő:** a forgáspont a lábujjak töve; a teher (a test súlya) a bokánál hat, a vádli izma a sarokcsontot húzza fel az Achilles-ín révén.
- **Az alkar – III. fajú emelő:** a forgáspont a könyök; a bicepsz az alkarcsonthoz a könyök közelében tapad, a teher a tenyérben van. Az izomnak **sokkal nagyobb** erőt kell kifejtenie, mint a teher – cserébe a kéz kis izom-összehúzódásra **nagy és gyors** mozdulatot tesz.

## Emelők a mindennapokban

| Eszköz | Fajta | Miért hasznos? |
| olló, harapófogó | I. (kettős) | erőt takarít meg |
| feszítővas | I. | nagy terhet mozdít kis erővel |
| talicska, diótörő | II. | erőt takarít meg |
| lapát, csipesz, seprű | III. | gyors, nagy elmozdulás; elérhetetlen helyek |

## Az emelő hatásfoka

Ha az emelő nem ideális (számít a súlya, súrlódik a csuklója), a teher legyőzéséhez több munka kell:

$$ η = L<sub>h</sub> / L<sub>v</sub> < 1 $$`,
      jegyezd: ["Testünkben: ízület = forgáspont, csont = rúd, izom = hatóerő.", "Az alkar III. fajú emelő: nagy izomerő, de gyors, nagy mozdulat."],
      magyarazat: "egyensuly", kiserletezok: ["emelo"],
      gyakorlo: ["emelo", "hatasfok"],
      teszt: { cim: "Emelők körülöttünk", kerdesek: [
        q("Hányadfajú emelő az alkar (a könyök a forgáspont)?", ["III. fajú", "I. fajú", "II. fajú", "nem emelő"], 0),
        q("Mi a forgáspont a testünk emelőinél?", ["az ízület", "az izom", "a bőr", "a vér"], 0),
        q("Lábujjhegyre álláskor a láb…", ["II. fajú emelő", "I. fajú emelő", "III. fajú emelő", "csiga"], 0),
        q("Mi az előnye a III. fajú emelőnek?", ["gyors, nagy elmozdulás", "erőt takarít meg", "munkát takarít meg", "nincs előnye"], 0),
      ] },
      feladatok: [10, 7],
      kidolgozott: [
        { cim: "a bicepsz ereje", feladat: "Egy tanuló a tenyerében 2 kg-os könyvet tart, alkarja vízszintes. A könyv a könyöktől 30 cm-re van, a bicepsz a könyöktől 3 cm-re tapad az alkarhoz. Mekkora erőt fejt ki a bicepsz? (Az alkar súlyát elhanyagoljuk, g = 10 N/kg.)",
          megoldas: "**Fajta:** III. fajú emelő – a hatóerő (bicepsz) a forgáspont (könyök) és a teher között hat.\n\n**Az emelő törvénye:** F<sub>A</sub> · 0,03 m = 20 N · 0,30 m → F<sub>A</sub> = 6 : 0,03 = **200 N**.\n\nAz izomnak tízszer nagyobb erőt kell kifejtenie, mint a teher – cserébe kis összehúzódással nagy utat tesz meg a kéz." },
      ],
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 43 */
    {
      n: 43, cim: "A csiga",
      tanterv: "Egyszerű gépek: a csiga. Állócsiga, mozgócsiga",
      cel: ["megkülönböztetni az álló- és a mozgócsigát", "kiszámítani a szükséges erőt", "megérteni, hogy a csiga munkát nem takarít meg"],
      szoveg: `## Az építkezésen

Az építkezéseken nehéz terheket kell magasra juttatni; máskor az erő irányát kell megváltoztatni. Ilyenkor **csigát** használunk – az asszírok már 2800 évvel ezelőtt ismerték.

:::def Meghatározás
A **csiga** egy peremén vájattal ellátott, saját tengelye körül forgó korong, amelyen kötél, zsinór, kábel vethető át. Ideálisnak tekintjük, ha a súlya és a tengelyén fellépő súrlódás elhanyagolható.
:::

## Állócsiga

A tengelye **rögzített**. A terhet egyetlen kötélág tartja, ezért a húzóerő egyenlő a teher súlyával:

$$ F = G $$

Az állócsiga **az erő irányát** változtatja meg: kényelmesebb lefelé húzni a kötelet, mint felfelé emelni a terhet.

## Mozgócsiga

A tengelye a teherrel együtt **mozog**. A terhet **két kötélág** tartja, mindkettőben ugyanakkora a feszítőerő:

$$ 2 · F = G  →  F = G / 2 $$

## Összetett csiga és csigasor

Egy álló- és egy mozgócsiga együtt (**összetett csiga**) mindkét előnyt nyújtja: fele akkora erő, kényelmes irányban. Csigasorral még kisebb erő elég: **két** mozgócsigával **negyed**, hárommal **nyolcad** akkora.

:::figyelj A csiga munkát nem takarít meg
A mozgócsigánál a teher d magasra emeléséhez **2d** kötelet kell áthúzni: L = (G / 2) · 2d = G · d. Amit erőben nyerünk, azt úton elveszítjük. A valódi csigánál a súrlódás miatt még több munka kell – a hatásfok kisebb 1-nél.
:::`,
      jegyezd: ["Állócsiga: F = G, csak az erő irányát változtatja meg.", "Mozgócsiga: F = G / 2, de kétszer annyi kötelet kell húzni.", "A csiga munkát nem takarít meg."],
      magyarazat: "egyensuly",
      gyakorlo: ["csiga", "hatasfok"],
      teszt: { cim: "A csiga", kerdesek: [
        q("Mekkora erő kell állócsigával egy 300 N-os teher egyenletes emeléséhez?", ["300 N", "150 N", "600 N", "75 N"], 0),
        q("Mekkora erő kell mozgócsigával egy 300 N-os teherhez?", ["150 N", "300 N", "600 N", "100 N"], 0),
        q("Mi az állócsiga előnye?", ["megváltoztatja az erő irányát", "felezi az erőt", "munkát takarít meg", "nincs előnye"], 0),
        q("Mozgócsigával 2 m-re emeljük a terhet. Mennyi kötelet húzunk át?", ["4 m-t", "2 m-t", "1 m-t", "8 m-t"], 0),
        q("Két mozgócsigás csigasorral az erő a teher…", ["negyede", "fele", "kétszerese", "nyolcada"], 0),
      ] },
      feladatok: [11],
      kiserletek: [{
        cim: "Állócsiga és mozgócsiga",
        kerdes: "Mekkora erővel tartható egyensúlyban egy teher álló-, illetve mozgócsigával?",
        eszkozok: ["állvány tengellyel", "egy csiga", "cérna", "kampó ismert tömegű bevágott korongokkal", "dinamométer"],
        menet: ["Mérd meg a korongos kampó súlyát (G) a dinamométerrel.", "Állócsiga: akaszd a csigát az állványra, vesd át rajta a cérnát; az egyik végére a kampó kerül, a másikat a dinamométerrel tartsd nyugalomban. Olvasd le az F erőt.", "Mozgócsiga: a cérna egyik végét rögzítsd az állványhoz, a kampót akaszd a csigára, a cérna másik végét tartsd a dinamométerrel felfelé. Olvasd le F-et.", "Ismételd meg több koronggal, és töltsd ki a táblázatot."],
        figyeld: ["Mekkora F a G-hez képest a két esetben?"],
        tablazat: { fej: ["Sorsz.", "G (N)", "F állócsigával (N)", "F mozgócsigával (N)", "G / F (mozgó)"], sorok: 4 },
        kovetkeztetes: "**Állócsigánál F = G**: csak az erő iránya változik. **Mozgócsigánál F = G / 2**: a terhet két kötélág tartja. (A valódi mérésnél a mozgócsiga saját súlya és a súrlódás miatt F kissé nagyobb a G felénél.)",
        forras: TK7 + ", 97–98. o.",
      }],
    },
    /* ------------------------------------------------------------ 44 */
    {
      n: 44, cim: "A súlypont",
      tanterv: "A súlypont",
      cel: ["meghatározni a súlypontot", "kísérletileg megkeresni egy lap súlypontját", "meghatározni egy összetett test súlypontját"],
      szoveg: `## Hol hat a súly?

Egy kiterjedt, merev testnek minden apró része vonzódik a Földhöz. Ezeknek az apró súlyoknak az **eredője** a test súlya – és ennek van egy jól meghatározott támadáspontja.

:::def Meghatározás
Egy merev test súlyának támadáspontját a test **súlypontjának** nevezzük.
:::

- Ha a testet a **súlypontja alatt** támasztjuk alá (pl. az ujjunk hegyén), egyensúlyban marad.
- A súlypont lehet a testen **kívül** is: egy gyűrű, egy perec vagy egy drótkeret súlypontja a „lyukban” van.
- **Szabályos alakú, homogén** testek súlypontja a mértani középpontjukban van (rúd: a felezőpont; téglalap: az átlók metszéspontja; kör, gömb: a középpont).

## Szabálytalan lap súlypontja

- Akaszd fel a lapot egy pontjánál, és mellé egy **függőónt**. Húzd meg a lapon a függőón vonalát.
- Akaszd fel egy másik pontjánál, és húzd meg újra a vonalat.
- A súlypont a két vonal **metszéspontja** (egy harmadik vonal is ezen megy át).

## Összetett test súlypontja

Két összeragasztott test súlypontja a két súlypontot összekötő **egyenesen** van, ott, ahol G₁ · x₁ = G₂ · x₂ – vagyis a **nehezebb** testhez közelebb.

:::tudd Az akrobaták titka
A cirkuszi akrobaták és a kötéltáncosok úgy maradnak egyensúlyban, hogy a testük (és a hosszú rúdjuk) **súlypontján átmenő függőleges** mindig az alátámasztásukon menjen át.
:::`,
      jegyezd: ["Súlypont: a súly támadáspontja.", "Lap súlypontja: két függőón-vonal metszéspontja.", "Összetett test: G₁ · x₁ = G₂ · x₂, a nehezebbhez közelebb."],
      magyarazat: "egyensuly", kiserletezok: ["emelo"],
      gyakorlo: ["nyomatek"],
      teszt: { cim: "A súlypont", kerdesek: [
        q("Mi a súlypont?", ["a súly támadáspontja", "a test legnehezebb része", "a test teteje", "a test alja"], 0),
        q("Hol van egy homogén rúd súlypontja?", ["a felezőpontjában", "az egyik végén", "a rúdon kívül", "nincs súlypontja"], 0),
        q("Lehet-e a súlypont a testen kívül?", ["igen, pl. egy gyűrűnél", "nem, soha", "csak a folyadékoknál", "csak a Holdon"], 0),
        q("Hogyan keressük meg egy kartonlap súlypontját?", ["két függőón-vonal metszéspontjaként", "megmérjük a tömegét", "megmérjük a kerületét", "lemérjük vonalzóval a szélét"], 0),
      ] },
      feladatok: [12],
      kiserletek: [
        {
          cim: "Mikor esik le a doboz?",
          kerdes: "Mikor esik le az asztal széle felé tolt doboz?",
          eszkozok: ["egy (cipős)doboz", "ragasztószalag", "néhány fémérme"],
          menet: ["Tedd a dobozt az asztalra, és told lassan az asztal széle felé. Figyeld, mikor esik le.", "Nyisd ki a dobozt, és ragassz érméket az egyik sarkába.", "Told újra a széle felé – egyszer az érmés, máskor az üres oldalával előre."],
          figyeld: ["Az üres doboz mikor esik le?", "Hogyan változik ez, ha az érmék a doboz kiálló, illetve az asztal fölötti részén vannak?"],
          kovetkeztetes: "Az üres doboz akkor esik le, amikor az **alaplapja közepe** elhagyja az asztalt. Az érmékkel megváltozik a doboz **súlyának támadáspontja**: ha az érmék elöl vannak, hamarabb, ha hátul, később esik le. Amint a súly támadáspontja (a súlypont) az asztal széle fölé kerül, a súlynak nyomatéka lesz, és a doboz lefordul.",
          forras: TK7 + ", 99. o.",
        },
        {
          cim: "Szabálytalan kartonlap súlypontja",
          kerdes: "Hogyan határozható meg egy szabálytalan alakú lap súlypontja?",
          eszkozok: ["egy kartonból kivágott szabálytalan lap, a szélein 3 kis lyukkal", "függőón (cérna + kis nehezék)", "állvány vagy szeg", "ceruza, vonalzó"],
          menet: ["Akaszd fel a lapot az egyik lyukánál, és ugyanoda akaszd a függőónt.", "Jelölj meg két pontot a függőón cérnája mentén, és húzd meg rajtuk át az egyenest.", "Akaszd fel a lapot egy másik lyukánál, és ismételd meg.", "Ellenőrzésképp ismételd meg a harmadik lyuknál is, majd próbáld a lapot a metszéspontnál az ujjad hegyén egyensúlyozni."],
          figyeld: ["Hol metszik egymást a vonalak?", "Megáll-e a lap az ujjadon a metszéspontnál?"],
          kovetkeztetes: "A vonalak **egy pontban** metszik egymást: ez a lap **súlypontja** – a helye egyértelműen meghatározott. Ha a lapot ebben a pontban támasztjuk alá, egyensúlyban marad.",
          forras: TK7 + ", 100. o.",
        },
      ],
    },
  ],
};
