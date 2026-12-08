/**
 * VII. osztály · IV. modul – Az egyensúly fajtái. A folyadékok statikája (45–58. óra)
 * Forrás: a hivatalos VII. osztályos tankönyv 4.8. leckéje és V. egysége (5.1–5.5)
 * (Minisztérium, OM 5420/2024; Litera, magyar kiadás 2025), a tankönyvhöz tartozó éves tervezés
 * és a tanterv – saját megfogalmazásban. A feladatszámok a src/tasks/vii-4.js motorjaira mutatnak
 * ("3/n": a vii-3.js motorjai).
 */
import { TK7, q } from "./modul-1.js";

export default {
  ev: "7",
  modul: 4,
  feladatlap: [{"title":"A) A nyomás","tasks":[1,2],"tips":[{"k":"box","title":"Jó tudni!","items":["A síléc és a lánctalp azért nem süpped be, mert nagy felületen oszlik el a súly – a nyomás kicsi lesz."]}]},{"title":"B) Hidrosztatikai nyomás. Közlekedőedények","tasks":[3,4,5,12],"tips":[{"k":"box","title":"Jó tudni!","items":["A Mariana-árok alján, kb. 11 km mélyen a víz nyomása közel ezerszerese a légköri nyomásnak."]}]},{"title":"C) A légköri nyomás","tasks":[6,7],"tips":[{"k":"box","title":"Jó tudni!","items":["Magdeburgban Otto von Guericke két kiszivattyúzott félgömbjét 8–8 ló sem tudta szétválasztani – a légköri nyomás szorította össze őket."]}]},{"title":"D) Pascal törvénye","tasks":[8],"tips":[]},{"title":"E) Arkhimédész törvénye. Úszás","tasks":[9,10,11],"tips":[{"k":"box","title":"Jó tudni!","items":["A jéghegy térfogatának kb. 9/10 része a víz alatt van – ezért olyan veszélyes a hajókra."]}]}],
  leckek: [
    /* ------------------------------------------------------------ 45 */
    {
      n: 45, cim: "Az egyensúly fajtái és a helyzeti energia",
      tanterv: "A testek egyensúlya és a helyzeti energia. Az egyensúly fajtái",
      cel: ["megkülönböztetni a stabil, a bizonytalan és a közömbös egyensúlyt", "megmagyarázni az egyensúly fajtáit a helyzeti energiával", "megmondani, mikor nem borul fel az alátámasztott test"],
      szoveg: `## Miért terpeszben állunk a buszon?

Ha a buszon állva meg akarjuk tartani az egyensúlyunkat, szétterpesztjük a lábunkat. Földrengés után a függőlegesen álló tárgyak eldőlnek, a polcokról lehullanak – a testek „inkább” bizonyos egyensúlyi helyzeteket választanak.

## Az egyensúly három fajtája

- **Stabil (biztos) egyensúly:** ha a testet kissé kimozdítjuk, a rá ható erők **visszaviszik** eredeti helyzetébe. *A golyó a tál alján.* Kimozdításkor a test feljebb kerül: a **helyzeti energiája nő**.
- **Bizonytalan (labilis) egyensúly:** ha kissé kimozdítjuk, a test **eltávolodik** eredeti helyzetétől. *A golyó a felfordított tál tetején.* Kimozdításkor lejjebb kerül: a **helyzeti energiája csökken**.
- **Közömbös egyensúly:** kimozdítva **az új helyzetében is** egyensúlyban marad. *A golyó a vízszintes asztalon.* A **helyzeti energiája nem változik**.

:::tudd A legkisebb energia
A testek arra törekszenek, hogy a helyzeti energiájuk **a lehető legkisebb** legyen. Ugyanannak a testnek az egyensúlyi helyzetei közül az a legstabilabb, amelyikben a súlypontja a legalacsonyabban van.
:::

## Felfüggesztett test

A felfüggesztett test akkor van egyensúlyban, ha a súlypontja a felfüggesztési ponton átmenő **függőlegesen** van:
- ha a súlypont a felfüggesztési pont **alatt** van: **stabil**;
- ha **fölötte**: **bizonytalan**;
- ha a súlypont éppen **a felfüggesztési pontban** van: **közömbös**.

## Alátámasztott test

Az alátámasztott test addig **nem borul fel**, amíg a súlypontján átmenő függőleges az **alátámasztási felületen belül** halad. Ha kívül esik, a súlynak nyomatéka lesz, és a test felborul.

- Minél **nagyobb** az alátámasztási felület és minél **lejjebb** van a súlypont, annál stabilabb a test (versenyautó, terpeszállás).`,
      jegyezd: ["Stabil: kimozdítva visszatér (E_h nő). Bizonytalan: eltávolodik (E_h csökken). Közömbös: új helyén is egyensúlyban (E_h állandó).", "Alátámasztott test: nem borul fel, amíg a súlypontján átmenő függőleges az alátámasztási felületen belül van."],
      magyarazat: "egyensuly",
      teszt: { cim: "Az egyensúly fajtái", kerdesek: [
        q("A golyó egy tál alján nyugszik. Az egyensúlya:", ["stabil", "bizonytalan", "közömbös", "nincs egyensúlyban"], 0),
        q("Mi történik a helyzeti energiával, ha a bizonytalan egyensúlyból kimozdítjuk a testet?", ["csökken", "nő", "nem változik", "nulla lesz"], 0),
        q("Mikor borul fel az alátámasztott test?", ["ha a súlypontján átmenő függőleges az alapon kívül esik", "ha nehéz", "ha magas", "soha"], 0),
        q("Miért terpesztünk a buszon?", ["nagyobb lesz az alátámasztási felület", "kisebb lesz a súlyunk", "nő a tömegünk", "csökken a súrlódás"], 0),
        q("A súlypontján felfüggesztett vonalzó egyensúlya:", ["közömbös", "stabil", "bizonytalan", "nincs egyensúlyban"], 0),
      ] },
      feladatok: ["3/13", "3/12"],
      kiserletek: [
        {
          cim: "Alma a szedőkanálon",
          kerdes: "Milyen egyensúlyi helyzetekben lehet egy test?",
          eszkozok: ["egy szedőkanál (merőkanál)", "egy alma"],
          menet: ["Tedd a szedőkanalat szájával lefelé az asztalra, és óvatosan egyensúlyozd rá az almát. Üsd meg enyhén a kanál nyelét.", "Fordítsd meg a kanalat (szájával felfelé), tedd bele az almát, és üsd meg újra enyhén a nyelét.", "Tedd az almát az asztalra, és lökd meg gyengén az ujjaddal."],
          figyeld: ["Mi történik az almával az egyes esetekben a kis lökés után?"],
          kovetkeztetes: "A felfordított kanálról az alma a legkisebb zavarra **leesik**: **bizonytalan** egyensúly. A kanál belsejében kimozdítva **visszagurul**: **stabil** egyensúly. Az asztalon meglökve kicsit elgurul, és az új helyén is megáll: **közömbös** egyensúly.",
          forras: TK7 + ", 101–102. o.",
        },
        {
          cim: "A szegre akasztott vonalzó",
          kerdes: "Milyen egyensúlyban van egy felfüggesztett test?",
          eszkozok: ["egy lyukas vonalzó (az egyik végén és a közepén is legyen lyuk)", "egy szeg a falban"],
          menet: ["Akaszd a vonalzót a felső végén levő lyukánál a szegre. Lökd meg kissé a szabad végét, és engedd el.", "Fordítsd fel: a lyuk legyen alul, a vonalzó álljon függőlegesen a szegen. Lökd meg enyhén.", "Akaszd a szegre a vonalzót a középső lyukánál, és állítsd különböző szögekbe."],
          figyeld: ["Visszatér-e a vonalzó a kiinduló helyzetébe?", "Hol van a súlypontja a szeghez képest?"],
          kovetkeztetes: "Ha a súlypont a szeg **alatt** van, a vonalzó visszalendül: **stabil** egyensúly (kimozdítva nő a helyzeti energiája). Ha **fölötte**, lefordul: **bizonytalan**. Ha a szeg a **súlyponton** megy át, bármilyen helyzetben megáll: **közömbös** egyensúly.",
          forras: TK7 + ", 102–103. o.",
        },
        {
          cim: "A ferdén álló üdítős doboz",
          kerdes: "Miért lehet egy félig üres dobozt ferdén megállítani, egy üreset pedig nem?",
          eszkozok: ["egy fémdoboz üdítő"],
          menet: ["Öntsd ki (vagy idd meg) a doboz tartalmának nagy részét, kb. egyharmadát hagyd benne.", "Billentsd meg a dobozt az alsó pereme élén, és próbáld meg ferdén megállítani.", "Próbáld ugyanezt teljesen üres dobozzal is."],
          figyeld: ["Melyik doboz áll meg ferdén? Hol lehet a súlypontja?"],
          kovetkeztetes: "A részben teli dobozban a folyadék lejjebb és oldalra viszi a **súlypontot**, így a súlypontján átmenő függőleges az alátámasztó peremen **belül** halad: a doboz megáll. Az üres doboz súlypontja magasabban van, a függőleges kívül esik, ezért eldől.",
          forras: TK7 + ", 103. o.",
        },
      ],
    },
    /* ------------------------------------------------------------ 46 */
    {
      n: 46, cim: "Feladatmegoldás: a testek egyensúlya",
      tanterv: "Alkalmazások, feladatmegoldás: a testek egyensúlya",
      szoveg: `## Összefoglaló

| Fogalom | Összefüggés |
| haladási egyensúly | az erők eredője nulla |
| forgatónyomaték | M = F · b (N · m) |
| forgási egyensúly | az eredő nyomaték nulla |
| emelő törvénye | F<sub>A</sub> · b<sub>A</sub> = F<sub>R</sub> · b<sub>R</sub> |
| állócsiga / mozgócsiga | F = G / F = G / 2 |
| összetett test súlypontja | G₁ · x₁ = G₂ · x₂ |

## Hogyan oldjunk meg egy egyensúlyi feladatot?

- Rajzold le a testet és **az összes rá ható erőt**.
- Írd fel: **eredő erő = 0** (irányonként).
- Válassz forgáspontot (egy ismeretlen erő támadáspontját), és írd fel: **eredő nyomaték = 0**.
- Oldd meg, és ellenőrizd a mértékegységeket.`,
      jegyezd: ["Egyensúly = eredő erő nulla + eredő nyomaték nulla.", "Egyszerű gépek: erőt takaríthatnak meg, munkát nem."],
      magyarazat: "egyensuly", kiserletezok: ["emelo"],
      gyakorlo: ["nyomatek", "emelo", "csiga"],
      teszt: "7/47",
      feladatok: ["3/6", "3/7", "3/8", "3/9", "3/10", "3/11", "3/12"],
      kidolgozott: [
        { cim: "feszítővas", feladat: "Egy 1,5 m hosszú feszítővas alá a végétől 30 cm-re egy követ teszünk alátámasztásnak, a vas vége egy 960 N súlyú kő alá ér. Mekkora erővel kell a vas másik végét lenyomni?",
          megoldas: "**Fajta:** I. fajú emelő – az alátámasztás (forgáspont) a kéz és a teher között van.\n\n**Karok:** b<sub>R</sub> = 0,3 m; b<sub>A</sub> = 1,5 − 0,3 = 1,2 m.\n\n**Az emelő törvénye:** F<sub>A</sub> · 1,2 = 960 · 0,3 → F<sub>A</sub> = 288 : 1,2 = **240 N**.\n\nA hatóerő négyszer kisebb a tehernél, mert a karja négyszer hosszabb." },
        { cim: "csigasor", feladat: "Egy építkezésen egy 1200 N súlyú gerendát egy állócsigából és két mozgócsigából álló csigasorral emelnek 5 m magasra. Mekkora erővel kell húzni a kötelet, és mennyi kötelet kell áthúzni? (A csigák súlya és a súrlódás elhanyagolható.)",
          megoldas: "**Erő:** minden mozgócsiga felezi az erőt: F = 1200 : 2 : 2 = **300 N** (az állócsiga csak az irányt változtatja).\n\n**Kötél:** ahányszor kisebb az erő, annyiszor hosszabb út: 4 · 5 = **20 m**.\n\n**Ellenőrzés:** F · d = 300 · 20 = 6000 J = G · h = 1200 · 5 ✓" },
      ],
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 47 */
    {
      n: 47, cim: "Felmérő: a testek egyensúlya",
      tanterv: "Értékelés: a testek egyensúlya",
      szoveg: `## Mit kell tudnod?

- Haladó és forgó mozgás; a mechanikai egyensúly; a haladási egyensúly feltétele.
- A forgatónyomaték; a forgási egyensúly feltétele; testrendszerek egyensúlya.
- Az emelő és fajtái; emelők a testünkben; a csiga.
- A súlypont; az egyensúly fajtái és a helyzeti energia.

A gyakorló felmérőt a **Gyakorold** fülön találod.`,
      teszt: { cim: "Felmérő: a testek egyensúlya", kerdesek: [
        q("Mikor van egy test haladási egyensúlyban?", ["ha az erők eredője nulla", "ha forog", "ha gyorsul", "ha nehéz"], 0),
        q("Egy 30 N-os erő karja 0,4 m. A nyomaték:", ["12 N · m", "75 N · m", "30,4 N · m", "7,5 N · m"], 0),
        q("Mi a nyomaték mértékegysége?", ["N · m", "J", "W", "Pa"], 0),
        q("Libikóka: 400 N 1,5 m-re. Hova üljön a 300 N-os gyerek?", ["2 m-re", "1,5 m-re", "1 m-re", "3 m-re"], 0),
        q("Hányadfajú emelő a diótörő?", ["II. fajú", "I. fajú", "III. fajú", "nem emelő"], 0),
        q("Mozgócsigával 500 N-os terhet emelünk. A szükséges erő:", ["250 N", "500 N", "1000 N", "125 N"], 0),
        q("Mi a súlypont?", ["a súly támadáspontja", "a test közepe mindig", "a legnehezebb pont", "az alátámasztás"], 0),
        q("Kimozdítva nő a helyzeti energiája. Az egyensúly:", ["stabil", "bizonytalan", "közömbös", "nincs egyensúly"], 0),
        q("Takarít-e meg munkát az emelő vagy a csiga?", ["nem", "igen", "csak a csiga", "csak az emelő"], 0),
        q("Mikor borul fel a doboz az asztal szélén?", ["ha a súlypontja az asztal széle fölé kerül", "ha könnyű", "ha piros", "soha"], 0),
      ] },
      feladatMegj: "Ezen az órán felmérő van. Gyakorláshoz: a 46. óra feladatai.",
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 48 */
    {
      n: 48, cim: "A nyomás",
      tanterv: "A nyomás. Mértékegységek",
      cel: ["meghatározni a nyomást", "kiszámítani a nyomást: p = F / S", "megmagyarázni, hogyan növelhető és csökkenthető a nyomás"],
      szoveg: `## Hó, sár, éles kés

- A tégla mélyebben süpped a hóba, ha a kis oldalára állítjuk, mint ha a nagyra fektetjük.
- Síléc nélkül nehéz a mély hóban járni; a buldózernek és a kotrógépnek **lánctalpa** van.
- A kés és az olló pengéje **éles**, a szeg és a rajzszeg **hegyes**.

Ugyanakkora nyomóerő hatása annál nagyobb, minél **kisebb felületre** jut. Ennek leírására vezetjük be a **nyomást**.

:::def Meghatározás
A **nyomás** (p) skaláris mennyiség, amely egyenlő a felület egységnyi területére merőlegesen ható nyomóerővel:
$$ p = F / S $$
SI-mértékegysége a **pascal** (Pa): 1 Pa = 1 N / 1 m² – ekkora nyomást fejt ki 1 N erő, amely merőlegesen, egyenletesen nyom egy 1 m²-es felületet.
:::

- Nyomóerőt **szilárd** testek, **folyadékok** és **gázok** is kifejthetnek.
- Gyakori egységek még: kilopascal (1 kPa = 1000 Pa), bar (1 bar = 100 000 Pa), atmoszféra, higanymilliméter (Hgmm).
- A nyomást **manométerrel** mérjük (pl. a gumiabroncs nyomásmérője).

## Hogyan változtatható a nyomás?

| Növelni akarjuk | Csökkenteni akarjuk |
| kisebb felület: éles kés, hegyes szeg, tűsarok | nagyobb felület: síléc, lánctalp, széles talp |
| nagyobb nyomóerő | kisebb nyomóerő |`,
      jegyezd: ["p = F / S, egysége a pascal (Pa = N/m²).", "Kisebb felület → nagyobb nyomás; nagyobb felület → kisebb nyomás."],
      magyarazat: "folyadek",
      gyakorlo: ["nyomas"],
      teszt: { cim: "A nyomás", kerdesek: [
        q("Mi a nyomás mértékegysége?", ["pascal", "newton", "joule", "watt"], 0),
        q("200 N erő 0,5 m² felületen. A nyomás:", ["400 Pa", "100 Pa", "200,5 Pa", "0,0025 Pa"], 0),
        q("Miért van lánctalpa a buldózernek?", ["nagyobb felület → kisebb nyomás", "hogy gyorsabb legyen", "hogy nagyobb legyen a nyomás", "díszként"], 0),
        q("Miért éles a kés?", ["kis felületen nagy nyomást fejt ki", "mert könnyebb", "mert csillog", "hogy kisebb legyen a nyomás"], 0),
        q("Mivel mérjük a nyomást?", ["manométerrel", "dinamométerrel", "hőmérővel", "mérleggel"], 0),
      ] },
      feladatok: [1, 2],
      kidolgozott: [
        { cim: "a doboz nyomása", feladat: "Egy 2,4 kg-os, 30 cm × 20 cm × 8 cm-es tejesrekesz a padlón áll. Mekkora a nyomás, ha a legnagyobb, illetve a legkisebb oldalán áll? (g = 10 N/kg)",
          megoldas: "**Nyomóerő:** F = G = 2,4 · 10 = 24 N.\n\n**Felületek:** S<sub>max</sub> = 30 · 20 = 600 cm² = 0,06 m²; S<sub>min</sub> = 20 · 8 = 160 cm² = 0,016 m².\n\n**Nyomások:** p₁ = 24 : 0,06 = **400 Pa**; p₂ = 24 : 0,016 = **1500 Pa**.\n\nA kisebb oldalán állva nagyobb a nyomás." },
      ],
      kiserletek: [{
        cim: "Hol süpped mélyebbre?",
        kerdes: "Hogyan függ a benyomódás mélysége attól, hogy mekkora felületen nyom a test?",
        eszkozok: ["egy tégla (vagy egy téglatest alakú, nehéz doboz)", "friss hó, vagy egy tálca egyenletesen elsimított homokkal, liszttel", "vonalzó"],
        menet: ["Fektesd a téglát a legnagyobb oldalára a hóra (homokra), majd emeld fel óvatosan.", "Tedd mellé a középső oldalára, majd a legkisebb oldalára (állítsd fel).", "Mérd meg mindhárom nyom mélységét, és a tégla oldalainak méreteit."],
        figyeld: ["Melyik esetben a legmélyebb a nyom?", "Változott-e a nyomóerő (a tégla súlya)?"],
        kovetkeztetes: "A tégla súlya mindhárom esetben ugyanakkora, mégis a **legkisebb** oldalán állva süpped a **legmélyebbre**: ugyanaz az erő kisebb felületre jut, ezért nagyobb a **nyomás** (p = F / S).",
        forras: TK7 + ", 110–111. o.",
      }],
    },
    /* ------------------------------------------------------------ 49 */
    {
      n: 49, cim: "A hidrosztatikai nyomás",
      tanterv: "A hidrosztatikai nyomás. A hidrosztatika alapelve",
      cel: ["megmondani, mitől függ a hidrosztatikai nyomás", "kiszámítani: p = ρ · g · h", "alkalmazni a hidrosztatika alapelvét"],
      szoveg: `## Búvárok és völgyzáró gátak

Minél mélyebbre merülünk, annál jobban nyom bennünket a víz. A mélytengeri búvároknak különleges felszerelés kell, és felfelé lassan, megállásokkal jönnek (**nyomáskiegyenlítés**). A völgyzáró gát alja mindig **vastagabb**, mint a teteje.

:::def Meghatározás
A nyugvó folyadék a vele érintkező felületekre merőleges nyomást fejt ki: ez a **hidrosztatikai nyomás**. Egy adott mélységben a fölötte levő **folyadékoszlop súlya** határozza meg.
:::

## Mitől függ?

A dobozos manométerrel végzett mérések szerint a hidrosztatikai nyomás:
- **nő a mélységgel**;
- egy adott pontban **minden irányban ugyanakkora** (nem függ a felület irányától);
- **függ a folyadék sűrűségétől**: a sós vízben nagyobb, az alkoholban kisebb;
- **nem függ** az edény alakjától és a folyadék mennyiségétől.

## A képlet

Képzeljünk el a folyadékban egy S alapú, h magas folyadékoszlopot. A súlya G = ρ · S · h · g, ezért az alján a nyomás:

$$ p = ρ · g · h $$

:::tudd A hidrosztatika alapelve
Két pont közötti nyomáskülönbség, amelyek egymás alatt h távolságra vannak: **p₂ − p₁ = ρ · g · h**.
:::

*Példa:* 5 m mélyen a vízben a hidrosztatikai nyomás 1000 · 10 · 5 = **50 000 Pa**. A Mariana-árok alján (kb. 11 km) a nyomás közel ezerszerese a légköri nyomásnak!`,
      jegyezd: ["p = ρ · g · h – a mélységtől és a sűrűségtől függ, az edény alakjától nem.", "Egy pontban minden irányban ugyanakkora.", "p₂ − p₁ = ρ · g · h (a hidrosztatika alapelve)."],
      magyarazat: "folyadek", kiserletezok: ["nyomas"],
      gyakorlo: ["hidrosztatikai"],
      teszt: { cim: "A hidrosztatikai nyomás", kerdesek: [
        q("Mekkora a hidrosztatikai nyomás 2 m mélyen a vízben? (g = 10 N/kg)", ["20 000 Pa", "2000 Pa", "200 Pa", "200 000 Pa"], 0),
        q("Mitől NEM függ a hidrosztatikai nyomás?", ["az edény alakjától", "a mélységtől", "a folyadék sűrűségétől", "g-től"], 0),
        q("Miért vastagabb a gát alja?", ["mert lent nagyobb a víz nyomása", "mert szebb", "mert fent több a víz", "mert lent hidegebb"], 0),
        q("Melyik folyadékban nagyobb a nyomás ugyanabban a mélységben?", ["a sós vízben", "az alkoholban", "egyforma", "az olajban"], 0),
      ] },
      feladatok: [3, 4],
      kiserletek: [
        {
          cim: "Lyukas palackok",
          kerdes: "Hogyan nyom a víz a palack falára különböző mélységekben?",
          eszkozok: ["két műanyag palack", "egy szeg (melegítve könnyebben lyukaszt – csak felnőttel!)", "ragasztószalag", "víz", "tálca vagy mosdó"],
          menet: ["Az egyik palackon fúrj egymás alá, függőleges sorban 3–4 egyforma lyukat; a másikon ugyanabban a magasságban, körben.", "Ragaszd le a lyukakat, és töltsd meg a palackokat vízzel.", "Tedd a palackokat a mosdóba, és húzd le a ragasztószalagot."],
          figyeld: ["Melyik lyukból spriccel a legmesszebbre a víz?", "Milyen irányban lép ki a víz a falból?"],
          kovetkeztetes: "A nyugvó víz a palack falára **merőlegesen** nyom: minden vízsugár merőlegesen lép ki a falból. A függőleges sorban **minél mélyebben** van a lyuk, annál messzebbre spriccel a víz – a nyomás **nő a mélységgel**. Az azonos magasságú lyukakból egyforma messzire jut.",
          vigyazz: "A szeget csak felnőtt melegítse, fogóval!",
          forras: TK7 + ", 112. o.",
        },
        {
          cim: "A dobozos manométer",
          kerdes: "Mitől függ a hidrosztatikai nyomás?",
          eszkozok: ["dobozos manométer (vagy saját készítésű: dobozka rugalmas léggömbhártyával, cső, U alakú átlátszó cső színes vízzel)", "három egyforma edény", "csapvíz, sós víz (2 kanál só 1 l vízben), egészségügyi alkohol"],
          menet: ["Merítsd a manométer dobozát a vízbe egyre mélyebbre, és olvasd le az U-csőben a szintkülönbséget.", "Egy adott mélységben fordítsd a hártyát felfelé, oldalra, lefelé – a doboz közepe maradjon ugyanott.", "Ugyanabban a mélységben mérj a sós vízben és az alkoholban is."],
          figyeld: ["Hogyan változik a szintkülönbség a mélységgel? Az iránnyal? A folyadékkal?"],
          tablazat: { fej: ["Folyadék", "Mélység (cm)", "A hártya iránya", "Szintkülönbség (cm)"], sorok: 6 },
          kovetkeztetes: "A hidrosztatikai nyomás **nő a mélységgel**; egy adott pontban **minden irányban ugyanakkora**; és **függ a folyadék sűrűségétől** (sós vízben nagyobb, alkoholban kisebb).",
          forras: TK7 + ", 114–115. o.",
        },
      ],
    },
    /* ------------------------------------------------------------ 50 */
    {
      n: 50, cim: "Közlekedőedények",
      tanterv: "Közlekedőedények. Alkalmazások",
      cel: ["megfogalmazni a közlekedőedények törvényét", "felismerni alkalmazásait (szifon, zsilip, folyadékáthúzás)"],
      szoveg: `## Miért ugyanolyan magasan áll a tea?

A teáskanna kiöntőcsövében ugyanolyan magasan áll a tea, mint a kanna belsejében. A kanna és a kiöntő alul össze van kötve: **közlekedőedényt** alkotnak.

:::def A közlekedőedények törvénye
Az alul összekötött edényekben a nyugvó, **homogén** (egyféle) folyadék szintje **minden ágban ugyanolyan magasan** van – függetlenül az ágak alakjától és keresztmetszetétől.
:::

**Miért?** Ugyanazon a vízszintes szinten a nyomásnak mindenhol egyenlőnek kell lennie. Ha az egyik ágban magasabb volna a folyadék, ott nagyobb lenne a hidrosztatikai nyomás, és a folyadék átáramlana a másik ágba, amíg a szintek ki nem egyenlítődnek.

:::figyelj Két különböző folyadék
Ha az U alakú cső két ágában két különböző, nem keveredő folyadék van (pl. víz és olaj), a szintek **nem** egyeznek: a kisebb sűrűségű folyadék oszlopa magasabb (ρ₁ · h₁ = ρ₂ · h₂).
:::

## Alkalmazások

- **Bűzzár (szifon):** a mosdó, a kád, a WC lefolyója alatt hattyúnyak alakú cső; a benne maradó víz elzárja a csatornagázok útját.
- **Hajózsilip:** két kapuval lezárt medence; vizet engednek bele vagy ki, amíg a szintje egyenlő lesz a magasabb vagy az alacsonyabb vízszinttel, így a hajó átjut.
- **Folyadékáthúzás:** egy fordított U alakú, folyadékkal feltöltött csővel a folyadék a magasabban levő edényből átfolyik az alacsonyabban levőbe.
- A **vízvezeték-hálózat**: a víztorony magasan van, hogy a víz a házakba is felérjen.`,
      jegyezd: ["Közlekedőedényekben a homogén folyadék szintje minden ágban egyforma.", "Alkalmazások: bűzzár, hajózsilip, folyadékáthúzás, víztorony."],
      magyarazat: "folyadek",
      gyakorlo: ["hidrosztatikai"],
      teszt: { cim: "Közlekedőedények", kerdesek: [
        q("Hogyan áll a víz egy közlekedőedény ágaiban?", ["mindenhol egyforma magasan", "a vastagabb ágban magasabban", "a vékonyabb ágban magasabban", "véletlenszerűen"], 0),
        q("Mire való a mosdó alatti hattyúnyak?", ["elzárja a csatornagázok útját", "díszítés", "felgyorsítja a vizet", "melegíti a vizet"], 0),
        q("Víz és olaj az U-csőben: melyik oszlop magasabb?", ["az olajé", "a vízé", "egyformák", "nem lehet tudni"], 0),
        q("Melyik NEM közlekedőedény-alkalmazás?", ["a dinamométer", "a hajózsilip", "a teáskanna", "a víztorony"], 0),
      ] },
      feladatok: [5, 3],
      kiserletek: [{
        cim: "Folyadékáthúzás",
        kerdes: "Hogyan juttatható át a víz egy edényből a másikba szivattyú nélkül?",
        eszkozok: ["két edény (pl. két befőttesüveg vagy vödör)", "egy kb. 1 m-es átlátszó műanyag cső (akváriumcső)", "víz", "könyvek az egyik edény megemeléséhez"],
        menet: ["Tedd az egyik, vízzel teli edényt könyvekre, a másik, üres edényt alacsonyabbra.", "Töltsd meg a csövet teljesen vízzel (merítsd a vízbe, és fogd be a két végét az ujjaddal).", "Az egyik végét tartsd a felső edény vizébe, a másikat engedd el az alsó edény fölött.", "Emeld fel lassan az alsó edényt egyre magasabbra."],
        figyeld: ["Merre folyik a víz?", "Mikor áll meg az áramlás?"],
        kovetkeztetes: "A víz a magasabban levő edényből a csövön át az alacsonyabban levőbe folyik. Ha a két edényt azonos szintre hozzuk, az áramlás **megáll**: a két vízfelszín ugyanolyan magasra áll be – a cső és az edények **közlekedőedényt** alkotnak.",
        forras: TK7 + ", 116. o.",
      }],
    },
    /* ------------------------------------------------------------ 51 */
    {
      n: 51, cim: "A légköri nyomás",
      tanterv: "A légköri nyomás",
      cel: ["megmagyarázni, mi a légköri nyomás", "kimutatni egyszerű kísérlettel", "megérteni, miért nem nyom szét bennünket"],
      szoveg: `## 12 tonna a vállunkon?

Egy átlagos ember testének felszínére mintegy **12 tonnányi** levegő súlya nehezedik. Miért nem nyom szét bennünket?

## A légkör

A **légkör** gázok, vízpára, jégkristályok, por és különféle szennyeződések keveréke, amely körülveszi a Földet. Összetétele a magassággal változik. Mint minden anyagnak, a levegőnek is van súlya: a levegő folyamatosan nyomja a Föld felszínét és a rajta levő testeket.

:::def Meghatározás
A **légköri nyomás** az a nyomás, amelyet a légkör levegője fejt ki a Föld felszínére és a benne levő testekre. Normális értéke a tenger szintjén kb. **100 000 Pa** (pontosan 101 325 Pa).
:::

- A légköri nyomás – a folyadékok nyomásához hasonlóan – **minden irányban** hat.
- **Felfelé haladva csökken**, mert egyre kevesebb levegő van fölöttünk.
- Változik az időjárással is.

## Miért nem nyom szét bennünket?

A levegő **minden irányból** egyformán nyom (a tenyerünk alá is, nem csak a tetejére), és a **testünkben levő folyadékok** kifelé ható nyomása kiegyenlíti a külső nyomást. Ugyanezért nem törik be az ablaküveg sem: mindkét oldalára ugyanakkora nyomás hat.

:::tudd A magdeburgi félgömbök
Otto von Guericke a XVII. században kiszivattyúzta a levegőt két összeillesztett félgömbből. A kívülről nyomó légkör annyira összeszorította őket, hogy 8–8 ló sem tudta szétválasztani a két félgömböt.
:::`,
      jegyezd: ["A légköri nyomás a levegő súlyából ered, normális értéke kb. 100 000 Pa.", "Minden irányban hat; a magassággal csökken.", "Nem nyom szét, mert a testünk belső nyomása kiegyenlíti."],
      magyarazat: "folyadek",
      gyakorlo: ["nyomas"],
      teszt: { cim: "A légköri nyomás", kerdesek: [
        q("Mekkora kb. a normális légköri nyomás?", ["100 000 Pa", "1000 Pa", "10 Pa", "1 000 000 000 Pa"], 0),
        q("Hogyan változik a légköri nyomás felfelé haladva?", ["csökken", "nő", "nem változik", "előbb nő, aztán csökken"], 0),
        q("Miért nem nyom szét bennünket a levegő?", ["a testünk belső nyomása kiegyenlíti", "mert a levegőnek nincs súlya", "mert csak felülről nyom", "mert vékony"], 0),
        q("Ki végezte a magdeburgi félgömbös kísérletet?", ["Otto von Guericke", "Arkhimédész", "Newton", "Pascal"], 0),
      ] },
      feladatok: [6],
      kiserletek: [{
        cim: "Miért nem folyik ki a víz?",
        kerdes: "Hogyan tarthatja meg egy papírlap a pohárban levő vizet?",
        eszkozok: ["egy pohár", "egy papírlap (képeslap vagy írólap)", "víz", "egy tál vagy a mosdó"],
        menet: ["Töltsd meg a poharat színültig vízzel.", "Takard le a papírlappal, és szorítsd rá a tenyereddel.", "A mosdó fölött fordítsd fejjel lefelé a poharat, majd óvatosan vedd el a tenyeredet."],
        figyeld: ["Kifolyik-e a víz? Mi tartja a papírlapot?"],
        kovetkeztetes: "A víz nem folyik ki, a papír a pohár száján marad. A papírt alulról a **légköri nyomás** nyomja felfelé, és ez a nyomás nagyobb, mint a pohárban levő víz nyomása a papírra. A levegő tehát **minden irányban** – alulról felfelé is – nyomást fejt ki.",
        forras: TK7 + ", 113. o.",
      }],
    },
    /* ------------------------------------------------------------ 52 */
    {
      n: 52, cim: "A légköri nyomás mérése és hatásai",
      tanterv: "A légköri nyomás mérése. Barométerek. Alkalmazások",
      cel: ["leírni Torricelli kísérletét", "megnevezni a barométerfajtákat", "megmagyarázni a tapadókorong és a szívószál működését"],
      szoveg: `## Torricelli kísérlete

1643-ban **Evangelista Torricelli** olasz fizikus egy 1 m hosszú, egyik végén zárt üvegcsövet higannyal töltött meg, és nyitott végével lefelé egy higanyos tálba állította. A higany a csőben **kb. 76 cm** magasságig süllyedt le, fölötte **légüres tér** (vákuum) maradt.

**Miért éppen 76 cm?** A csőben levő higanyoszlop egyensúlyban van: a súlyát a tál higanyának felszínére nehezedő **légköri nyomás** tartja. Ezért:

$$ p₀ = ρ<sub>Hg</sub> · g · h $$

13 600 kg/m³ · 9,8 N/kg · 0,76 m ≈ **101 300 Pa**.

:::def A normális légköri nyomás
Megegyezés szerint: **p₀ = 101 325 Pa = 760 Hgmm** (higanymilliméter, más néven torr).
:::

Vízzel több mint **10 m** magas cső kellene ugyanehhez – ezért használt Torricelli higanyt. Pascal azt is megmutatta, hogy a hegy tetején a higanyoszlop **alacsonyabb**, mint a hegy lábánál: a jelenség oka a levegő súlya.

## Barométerek

- **Higanyos barométer:** Torricelli csöve, beosztással.
- **Aneroid (fém) barométer:** egy légmentesen zárt, hullámos fedelű fémdoboz; nagyobb légnyomás behorpasztja, kisebb kidomborítja, a mozgást mutató jelzi a skálán.

A meteorológusok a légnyomásból az időjárásra is következtetnek: a nagy nyomású területen (anticiklon) általában szép idő, a kis nyomásún (ciklon) csapadékos idő van; a szél a nagyobb nyomású helyről a kisebb felé fúj.

## A légköri nyomás hatásai

- **Tapadókorong:** a falhoz nyomva kiszorítjuk alóla a levegőt; kívülről a légköri nyomás a falhoz szorítja.
- **Szívószál:** szíváskor csökkentjük a nyomást a szánkban, és a pohárban levő folyadékot a légköri nyomás tolja fel a szívószálban.
- **Orvosi fecskendő, pipetta** – ugyanígy működnek.`,
      jegyezd: ["Torricelli: p₀ = ρ_Hg · g · h, a higanyoszlop kb. 76 cm.", "Normális légköri nyomás: 101 325 Pa = 760 Hgmm.", "Barométerek: higanyos és aneroid."],
      magyarazat: "folyadek",
      gyakorlo: ["hidrosztatikai", "nyomas"],
      teszt: { cim: "A légköri nyomás mérése", kerdesek: [
        q("Ki mérte meg először a légköri nyomást higannyal?", ["Torricelli", "Pascal", "Newton", "Arkhimédész"], 0),
        q("Milyen magas a higanyoszlop normál légnyomáson?", ["76 cm", "10 m", "1 m", "7,6 cm"], 0),
        q("Mi van a higanyoszlop fölött a csőben?", ["légüres tér", "levegő", "víz", "higanygőz nagy nyomáson"], 0),
        q("Mivel mérjük a légköri nyomást?", ["barométerrel", "manométerrel csak", "dinamométerrel", "hőmérővel"], 0),
        q("Mi tolja fel az üdítőt a szívószálban?", ["a légköri nyomás", "a szánk szívóereje közvetlenül", "a hő", "a súrlódás"], 0),
      ] },
      feladatok: [7, 6],
      kiserletek: [{
        cim: "A szívószál és a tapadókorong",
        kerdes: "Hogyan tartja meg a légköri nyomás a folyadékot a szívószálban és a tapadókorongot a falon?",
        eszkozok: ["egy átlátszó szívószál", "egy pohár színes víz", "egy tapadókorong", "egy sima csempe vagy ablak"],
        menet: ["Merítsd a szívószálat a vízbe, fogd be a felső végét az ujjaddal, és emeld ki.", "Tartsd függőlegesen, majd döntsd meg – végül engedd fel az ujjad.", "Nyomd a tapadókorongot a csempére, és próbáld meg elhúzni a faltól. Emeld meg a szélét egy ujjal, és próbáld újra."],
        figyeld: ["Mikor marad a víz a szívószálban?", "Mikor tart a tapadókorong, és mikor enged el?"],
        kovetkeztetes: "Amíg a szívószál felső vége be van fogva, a vizet alulról a **légköri nyomás** tartja benn; ha felengedjük az ujjunkat, felülről is hat a légnyomás, és a víz kifolyik. A tapadókorong alól kiszorítottuk a levegőt, ezért a külső légköri nyomás a falhoz szorítja; ha a szélét megemeljük, beáramlik a levegő, és a korong elenged.",
        forras: TK7 + ", 120. o.",
      }],
    },
    /* ------------------------------------------------------------ 53 */
    {
      n: 53, cim: "Pascal törvénye",
      tanterv: "Pascal törvénye",
      cel: ["kimondani Pascal törvényét", "kísérlettel kimutatni a nyomás továbbterjedését", "megmagyarázni Pascal hordóját"],
      szoveg: `## Pascal hordója

Egy vízzel színültig töltött hordóba egy **vékony, nagyon hosszú** csövet illesztenek, és a csövet is megtöltik vízzel. Néhány pohárnyi víz – és a hordó **szétreped**! Hogyan lehetséges?

## A nyomás továbbterjedése

Ha egy fecskendővel felfújunk egy helyenként kiszúrt, lisztes léggömböt, a liszt **minden lyukon** egyformán spriccel ki. Ha egy vízzel teli, kiszúrt labdát megszorítunk, **minden irányban** egyforma vízsugarak törnek elő.

:::def Pascal törvénye
A folyadékra (vagy gázra) kifejtett **külső nyomás** változatlanul, **minden irányban** továbbterjed a folyadék (gáz) egész tömegében.
:::

**Blaise Pascal** (1623–1662) francia matematikus, fizikus és filozófus; mechanikus számológépet is épített. A nyomás mértékegységét róla nevezték el.

## A szilárd testek másképp viselkednek

A szilárd test a rá ható **erőt** adja tovább a hatás irányában (a szeget a kalapács lefelé löki). A folyadék és a gáz a **nyomást** adja tovább – minden irányban.

## Most már értjük a hordót

A cső vize kevés, de **magas** oszlopot alkot: a hidrosztatikai nyomás csak a magasságtól függ (p = ρ · g · h), a cső vastagságától nem. Ez a nagy nyomás Pascal törvénye szerint **minden irányban** továbbterjed, és a hordó egész belső falát nyomja – a nagy felületen óriási erővel.

:::tudd A folyadék szinte összenyomhatatlan
A folyadékok térfogata nyomás hatására szinte nem változik. Ezért tudják a nyomást veszteség nélkül továbbítani – ezen alapulnak a hidraulikus gépek.
:::`,
      jegyezd: ["Pascal törvénye: a külső nyomás minden irányban változatlanul terjed tovább a folyadékban (gázban).", "A szilárd test az erőt, a folyadék a nyomást adja tovább."],
      magyarazat: "folyadek",
      gyakorlo: ["hidrosztatikai", "nyomas"],
      teszt: { cim: "Pascal törvénye", kerdesek: [
        q("Mit mond ki Pascal törvénye?", ["a külső nyomás minden irányban továbbterjed a folyadékban", "a folyadék felfelé nyom", "a nyomás a mélységgel csökken", "a folyadék összenyomható"], 0),
        q("Mit ad tovább a szilárd test?", ["az erőt, a hatás irányában", "a nyomást minden irányban", "semmit", "a hőt"], 0),
        q("Miért reped szét Pascal hordója?", ["a magas vízoszlop nagy nyomása minden irányban hat", "mert sok víz van a csőben", "mert a cső nehéz", "mert a víz kitágul"], 0),
        q("Kiről nevezték el a nyomás egységét?", ["Blaise Pascal", "Torricelli", "Newton", "Watt"], 0),
      ] },
      feladatok: [12],
      kiserletek: [
        {
          cim: "Lisztes léggömb",
          kerdes: "Hogyan terjed tovább a nyomás egy gázban?",
          eszkozok: ["egy fecskendő vagy labdapumpa", "egy léggömb", "egy befőttesgumi", "egy tű", "kevés liszt"],
          menet: ["Szórj egy kevés lisztet a léggömbbe.", "Rögzítsd a léggömböt a gumival a fecskendőre (pumpára), és szúrd ki a tűvel több helyen.", "Nyomd a dugattyút, mintha fel akarnád fújni a léggömböt."],
          figyeld: ["Hol spriccel ki a liszt? Milyen erősen?"],
          kovetkeztetes: "A liszt **minden lyukon** ki-spriccel, minden irányban – nemcsak a dugattyú mozgásának irányában. A dugattyúval kifejtett nyomás a gázban **minden irányban egyformán** továbbterjed.",
          forras: TK7 + ", 117. o.",
        },
        {
          cim: "A kiszúrt vizes labda",
          kerdes: "Hogyan terjed tovább a nyomás egy folyadékban?",
          eszkozok: ["egy vízzel töltött rugalmas labda (vagy vizes léggömb)", "egy tű", "a mosdó vagy az udvar"],
          menet: ["Szúrd ki a labdát több helyen, különböző oldalakon.", "Fogd a tenyeredbe, és szorítsd meg."],
          figyeld: ["Merre törnek ki a vízsugarak?"],
          kovetkeztetes: "A vízsugarak **minden lyukból**, minden irányban kitörnek. A markunkkal kifejtett nyomás a folyadékban is **minden irányban változatlanul** továbbterjed: ez **Pascal törvénye**.",
          forras: TK7 + ", 117. o.",
        },
      ],
    },
    /* ------------------------------------------------------------ 54 */
    {
      n: 54, cim: "Pascal törvényének alkalmazásai",
      tanterv: "Pascal törvényének alkalmazásai: a hidraulikus sajtó, a fékrendszer",
      cel: ["megmagyarázni a hidraulikus sajtó működését", "alkalmazni: F₁ / S₁ = F₂ / S₂", "leírni a gépkocsi fékrendszerének működését"],
      szoveg: `## A hidraulikus sajtó

A **hidraulikus sajtó** két különböző keresztmetszetű hengerből áll, amelyeket S₁ és S₂ felületű dugattyú zár le, és egy vékony cső köt össze. A rendszer folyadékkal (rendszerint **ásványi olajjal**) van töltve.

- A kis dugattyúra ható F₁ erő **p = F₁ / S₁** nyomást hoz létre.
- Pascal törvénye szerint ez a nyomás **változatlanul** eljut a nagy dugattyúig.
- A nagy dugattyúra tehát F₂ = p · S₂ erő hat:

$$ F₁ / S₁ = F₂ / S₂   →   F₂ = F₁ · S₂ / S₁ $$

A sajtó annyiszor **sokszorozza** az erőt, ahányszor nagyobb a nagy dugattyú felülete.

*Példa:* S₁ = 1 cm², S₂ = 100 cm², F₁ = 10 N → F₂ = 10 · 100 = **1000 N**.

:::figyelj Munkát nem takarít meg
A folyadék térfogata nem változik: ha a kis dugattyú d₁ utat tesz meg, a nagy csak d₂ = d₁ · S₁ / S₂ utat. F₁ · d₁ = F₂ · d₂ – a munka ugyanannyi.
:::

**Alkalmazások:** autóemelő a szervizben, olaj- és gyümölcsprés, daruk, kotrógépek, buldózerek, hidraulikus szék a fodrásznál és a fogorvosnál.

## A gépkocsi fékrendszere

A fékpedál lenyomásával a **főfékhenger** dugattyúja megnöveli a **fékfolyadék** nyomását. A nyomás a csöveken át – Pascal törvénye szerint – mind a **négy kerékhez** eljut, ahol a fékmunkahengerek dugattyúit nyomja. Ezek a fékbetéteket a **féktárcsákra** (elöl), illetve a fékpofákat a **fékdobokra** (hátul) szorítják. Így a pedálra kifejtett kis erővel megállítható a nehéz autó.`,
      jegyezd: ["Hidraulikus sajtó: F₁ / S₁ = F₂ / S₂, az erő az S₂ / S₁ arányban nő.", "Munkát nem takarít meg.", "A fékrendszer a fékfolyadék nyomását juttatja el a négy kerékhez."],
      magyarazat: "folyadek",
      gyakorlo: ["nyomas"],
      teszt: { cim: "A hidraulikus sajtó", kerdesek: [
        q("Melyik törvényen alapul a hidraulikus sajtó?", ["Pascal törvényén", "Arkhimédész törvényén", "a tehetetlenség elvén", "az emelő törvényén"], 0),
        q("S₁ = 2 cm², S₂ = 200 cm², F₁ = 50 N. F₂ =", ["5000 N", "500 N", "50 N", "0,5 N"], 0),
        q("Mi van a sajtó hengereiben?", ["folyadék (olaj)", "levegő", "homok", "semmi"], 0),
        q("Takarít-e meg munkát a hidraulikus sajtó?", ["nem", "igen", "csak nagy dugattyúnál", "csak olajjal"], 0),
      ] },
      feladatok: [8],
      kiserletek: [{
        cim: "Hidraulikus emelő két fecskendőből",
        kerdes: "Hogyan sokszorozhatja meg az erőt egy folyadékkal töltött csőrendszer?",
        eszkozok: ["egy kis (5 ml) és egy nagy (20–50 ml) orvosi fecskendő, tű nélkül", "egy kb. 30 cm-es vékony műanyag cső (akváriumcső)", "víz", "egy könyv vagy kisebb nehezék"],
        menet: ["Töltsd meg vízzel a kis fecskendőt, a csövet és félig a nagyot, buborékok nélkül; kösd össze őket a csővel.", "Tegyél a nagy fecskendő dugattyújára egy könyvet.", "Nyomd le a kis fecskendő dugattyúját. Figyeld, mekkora erő kell, és mennyit mozdul el a két dugattyú.", "Cseréld fel a szerepeket: tedd a könyvet a kis dugattyúra, és a nagyot nyomd."],
        figyeld: ["Melyik dugattyút könnyebb nyomni?", "Melyik dugattyú mozdul el többet?"],
        kovetkeztetes: "A kis dugattyúval **kisebb erővel** is megemeljük a nagy dugattyún levő terhet, mert a nyomás (Pascal törvénye szerint) változatlanul jut el a nagy dugattyúhoz, és ott nagyobb felületre hat: F₂ = F₁ · S₂ / S₁. Cserébe a kis dugattyú **sokkal nagyobb utat** tesz meg – ez a tankönyvben leírt hidraulikus sajtó működése kicsiben.",
        forras: TK7 + ", 118. o. (a hidraulikus sajtó modellje)",
      }],
    },
    /* ------------------------------------------------------------ 55 */
    {
      n: 55, cim: "Arkhimédész törvénye",
      tanterv: "Arkhimédész törvénye",
      cel: ["kimondani Arkhimédész törvényét", "kiszámítani a felhajtóerőt: F_A = ρ_f · V · g", "kiszámítani a látszólagos súlyt"],
      szoveg: `## Heuréka!

A legenda szerint **Arkhimédész** (Kr. e. 287–212, Szürakuszai) a fürdőkádban jött rá, miért érezzük könnyebbnek a testünket a vízben, és „Heuréka!” (Megtaláltam!) kiáltással szaladt végig a városon.

## Mit tapasztalunk?

- A vödör a kútban könnyű, de amint kiemelkedik a vízből, **nehezebb** lesz.
- A labdát nehéz a víz alá nyomni: a víz **felfelé** tolja.
- A dinamométerre akasztott kő a vízben **kevesebbet** mutat.

:::def Arkhimédész törvénye
A nyugvó folyadékba merülő testre függőlegesen felfelé ható **felhajtóerő** hat, amely egyenlő a test által **kiszorított folyadék súlyával**:
$$ F<sub>A</sub> = ρ<sub>f</sub> · V · g $$
ahol ρ<sub>f</sub> a **folyadék** sűrűsége, V a **kiszorított** folyadék térfogata (teljesen bemerült testnél a test térfogata).
:::

## Honnan ered a felhajtóerő?

Képzeljünk el a folyadékban egy hasábot. A **felső** lapját h₁ mélységben a p₁ = ρ · g · h₁ nyomás nyomja **lefelé**, az **alsó** lapját a mélyebben levő, h₂-ben a **nagyobb** p₂ = ρ · g · h₂ nyomás **felfelé**. Az oldallapokra ható erők kiegyenlítik egymást. A felfelé ható erő nagyobb – a különbség a felhajtóerő:

F<sub>A</sub> = S · (p₂ − p₁) = ρ · g · S · h = ρ · V · g.

## Látszólagos súly

A folyadékba merült test a dinamométeren kevesebbet mutat: ez a **látszólagos súly**:

$$ G<sub>l</sub> = G − F<sub>A</sub> $$

*Példa:* egy 100 cm³-es alumíniumdarab súlya 2,7 N. Vízben a felhajtóerő 1000 · 0,0001 · 10 = 1 N, így a dinamométer **1,7 N**-t mutat.`,
      jegyezd: ["F_A = ρ_f · V · g – a kiszorított folyadék súlya, függőlegesen felfelé.", "Látszólagos súly: G_l = G − F_A.", "A felhajtóerő oka: a test alján nagyobb a nyomás, mint a tetején."],
      magyarazat: "folyadek", kiserletezok: ["felhajtoero"],
      gyakorlo: ["felhajtoero"],
      teszt: { cim: "Arkhimédész törvénye", kerdesek: [
        q("Mivel egyenlő a felhajtóerő?", ["a kiszorított folyadék súlyával", "a test súlyával mindig", "a test tömegével", "a folyadék teljes súlyával"], 0),
        q("Merre mutat a felhajtóerő?", ["függőlegesen felfelé", "lefelé", "vízszintesen", "a test felé"], 0),
        q("Egy 200 cm³-es test teljesen vízben. F_A (g = 10 N/kg):", ["2 N", "20 N", "0,2 N", "200 N"], 0),
        q("G = 5 N, F_A = 2 N. A látszólagos súly:", ["3 N", "7 N", "2,5 N", "10 N"], 0),
        q("Miért nehezebb a vödör, amint kiemelkedik a vízből?", ["megszűnik rá a felhajtóerő", "nő a tömege", "több víz lesz benne", "a kötél megnyúlik"], 0),
      ] },
      feladatok: [9],
      kiserletek: [
        {
          cim: "Mi merül el, mi úszik?",
          kerdes: "Milyen testek úsznak a vízen, és melyek merülnek el?",
          eszkozok: ["egy edény víz", "kulcs, pénzérme, kis tasak vatta, kis tasak homok, polisztirén darab, alma, parafadugó, gyufaszál", "ha van: három egyforma térfogatú kocka parafából, fából és fémből"],
          menet: ["Tedd egymás után a tárgyakat a vízbe, és figyeld, mi történik.", "Tedd a három egyforma kockát három pohár vízbe."],
          figyeld: ["Melyik tárgy merül le? Melyik úszik, és mekkora része marad a víz fölött?", "Melyik kocka merül a legkevésbé?"],
          kovetkeztetes: "A kulcs, az érme, a homokos tasak **elmerül**; a vatta, a polisztirén, az alma, a dugó, a gyufaszál **úszik** – kisebb-nagyobb részük a víz fölött marad. Az egyforma térfogatú kockák közül a fém elmerül, a fa és a parafa úszik, a parafa merül a legkevésbé. A folyadék **felfelé ható erőt** fejt ki a benne levő testekre; a merülés mértéke a test súlyától és anyagától függ.",
          forras: TK7 + ", 121–122. o.",
        },
        {
          cim: "Arkhimédész törvényének ellenőrzése",
          kerdes: "Mekkora a felhajtóerő a kiszorított folyadék súlyához képest?",
          eszkozok: ["dinamométer", "egy kő vagy fémdarab cérnán", "egy színültig töltött edény (pl. bögre) egy tányérban, vagy kiöntőcsöves pohár", "mérőhenger", "víz"],
          menet: ["Mérd meg a test súlyát a levegőben (G).", "Merítsd a testet teljesen a színültig töltött edénybe úgy, hogy ne érjen az aljához; olvasd le a dinamométert (G_l).", "Öntsd a kifolyt vizet a mérőhengerbe, és olvasd le a térfogatát (V).", "Számítsd ki: F_A = G − G_l, és a kifolyt víz súlyát: ρ · V · g."],
          figyeld: ["Mennyivel mutat kevesebbet a dinamométer a vízben?", "Hogyan viszonyul ez a kifolyt víz súlyához?"],
          tablazat: { fej: ["Test", "G (N)", "G_l (N)", "F_A = G − G_l (N)", "V kifolyt (cm³)", "ρ · V · g (N)"], sorok: 3 },
          kovetkeztetes: "A felhajtóerő (a dinamométer két mérésének különbsége) a mérési hibán belül **egyenlő a kiszorított víz súlyával**. Ez **Arkhimédész törvénye**. (A tankönyvben ugyanezt mutatja meg a mérleg és az Arkhimédész-hengerek: a tömör henger bemerítése után a mérleg csak akkor kerül újra egyensúlyba, ha a vele egyenlő térfogatú üres hengert színültig töltjük vízzel.)",
          forras: TK7 + ", 122. o.",
        },
      ],
    },
    /* ------------------------------------------------------------ 56 */
    {
      n: 56, cim: "Úszás, lebegés, elmerülés. Alkalmazások",
      tanterv: "A testek úszása. Alkalmazások: hajók, tengeralattjáró, areométer",
      cel: ["eldönteni a sűrűségekből, hogy egy test úszik, lebeg vagy elmerül", "kiszámítani az úszó test bemerült részét", "megmagyarázni a hajó, a tengeralattjáró és az areométer működését"],
      szoveg: `## Három eset

A folyadékba merített, majd elengedett testre a G súly és az F<sub>A</sub> felhajtóerő hat:

- **F<sub>A</sub> > G** (ρ<sub>test</sub> < ρ<sub>folyadék</sub>): a test **felemelkedik**, és a felszínen **úszik**. *Parafa, fa, jéghegy, hajó, görögdinnye.*
- **F<sub>A</sub> < G** (ρ<sub>test</sub> > ρ<sub>folyadék</sub>): a test **elmerül** az edény aljára. *Kő, tömör fémgolyó.*
- **F<sub>A</sub> = G** (ρ<sub>test</sub> = ρ<sub>folyadék</sub>): a test a folyadék belsejében **lebeg**. *Hal, tengeralattjáró.*

## Az úszó test

Az úszó testnek csak egy része merül a folyadékba – annyi, hogy a kiszorított folyadék súlya **egyenlő** a test súlyával:

$$ ρ<sub>f</sub> · V<sub>bemerült</sub> · g = ρ<sub>t</sub> · V · g   →   V<sub>bemerült</sub> / V = ρ<sub>t</sub> / ρ<sub>f</sub> $$

*Példa:* a jég sűrűsége 900 kg/m³, a vízé 1000 kg/m³: a jéghegy térfogatának **9/10 része** a víz alatt van!

## Alkalmazások

- **A hajó** acélból készül (sűrűbb a víznél), de **nagy térfogatú**, belül sok levegővel: az átlagos sűrűsége kisebb a vízénél, így csak egy kis része merül a vízbe.
- **A tengeralattjáró** kettős falai között tartályok vannak. Ha tengervízzel töltik meg őket, a hajó nehezebb lesz és lemerül; ha sűrített levegővel kifújják a vizet, felemelkedik. Megfelelő töltéssel **lebeg**.
- **A halak** úszóhólyagjuk gázmennyiségével szabályozzák átlagos sűrűségüket.
- **Az areométer** (sűrűségmérő) addig merül a folyadékba, amíg a kiszorított folyadék súlya egyenlő nem lesz a saját súlyával; a skáláról közvetlenül leolvasható a folyadék sűrűsége (sűrűbb folyadékban kevésbé merül).`,
      jegyezd: ["ρ_t < ρ_f: úszik; ρ_t > ρ_f: elmerül; ρ_t = ρ_f: lebeg.", "Úszó test: V_bemerült / V = ρ_t / ρ_f.", "Hajó, tengeralattjáró, hal, areométer – mind Arkhimédész törvényén alapul."],
      magyarazat: "folyadek", kiserletezok: ["felhajtoero", "suruseg"],
      gyakorlo: ["felhajtoero"],
      teszt: { cim: "Úszás, lebegés, elmerülés", kerdesek: [
        q("Mikor úszik egy test?", ["ha a sűrűsége kisebb a folyadékénál", "ha nehéz", "ha nagy", "ha a sűrűsége nagyobb"], 0),
        q("Mikor lebeg egy test a folyadékban?", ["ha a sűrűsége egyenlő a folyadékéval", "ha könnyű", "ha üreges", "soha"], 0),
        q("Miért úszik az acélhajó?", ["az átlagos sűrűsége kisebb a vízénél", "mert az acél könnyű", "mert motorja van", "mert sós a víz"], 0),
        q("A jég (900 kg/m³) vízen úszik. Mekkora része merül be?", ["9/10", "1/10", "1/2", "egésze"], 0),
        q("Hogyan merül le a tengeralattjáró?", ["vízzel tölti a tartályait", "kiengedi a vizet", "motorral lefelé tolja magát csak", "könnyebb lesz"], 0),
      ] },
      feladatok: [10, 11],
      kiserletek: [
        {
          cim: "A tojás a sós vízben",
          kerdes: "Hogyan függ a felhajtóerő a folyadék sűrűségétől?",
          eszkozok: ["két magas pohár csapvízzel", "két nyers tojás", "konyhasó", "hosszú nyelű kanál"],
          menet: ["Tegyél egy tojást az első pohár vizébe.", "A második pohárba keverj sok sót, amíg feloldódik (tömény sóoldat).", "Tedd a második tojást a sóoldatba.", "Próbáld ki: ha óvatosan, kanálon át sima vizet rétegzel a sóoldatra, a tojás lebeghet a két réteg határán."],
          figyeld: ["Mi történik a tojással a sima vízben és a sós vízben?"],
          kovetkeztetes: "A tojás a csapvízben **elmerül**, a sós vízben a felszín közelében **úszik**. A sós víz sűrűsége nagyobb, ezért ugyanakkora bemerült térfogatnál **nagyobb felhajtóerőt** fejt ki. A tojás akkor úszik, ha a sűrűsége kisebb a folyadékénál.",
          forras: TK7 + ", 121. o.",
        },
        {
          cim: "Mini-labor: tengeralattjáró palackokból",
          kerdes: "Hogyan változtatható meg egy test átlagos sűrűsége úgy, hogy úszzon vagy elmerüljön?",
          eszkozok: ["egy 1,5 l-es műanyag palack homokkal vagy sóval töltve", "két 0,5 l-es műanyag palack", "két szívószál", "ragasztó vagy ragasztószalag", "két ruhacsipesz", "egy kád vagy nagy vödör víz"],
          menet: ["Erősítsd a két kis palackot a nagy oldalára. A kis palackok egyik oldalán fúrj kis lyukat, ragassz bele egy-egy szívószálat; a másik oldalukon fúrj egy-egy kb. 1 cm-es lyukat.", "Zárd le a szívószálakat a csipeszekkel, és tedd a „tengeralattjárót” a vízbe: úszik.", "Vedd le a csipeszeket: a levegő kiáramlik, a kis palackokba víz jut, a tengeralattjáró lemerül.", "Fújj levegőt a szívószálakba: a víz kiszorul, a tengeralattjáró felemelkedik."],
          figyeld: ["Mikor úszik, mikor merül el, és mikor lebeg?"],
          kovetkeztetes: "Amikor a kis palackokban **levegő** van, a szerkezet átlagos sűrűsége kisebb a vízénél: **úszik**. Ha víz jut beléjük, az átlagos sűrűsége nő: **elmerül**. Levegőt befújva újra felemelkedik. A valódi tengeralattjáró is így, a tartályai feltöltésével és kiürítésével merül és emelkedik.",
          forras: TK7 + ", 124. o.",
        },
      ],
    },
    /* ------------------------------------------------------------ 57 */
    {
      n: 57, cim: "Feladatmegoldás: a folyadékok statikája",
      tanterv: "Alkalmazások, feladatmegoldás: a folyadékok statikája",
      szoveg: `## Összefoglaló

| Fogalom | Összefüggés |
| nyomás | p = F / S (Pa) |
| hidrosztatikai nyomás | p = ρ · g · h |
| teljes nyomás a folyadékban | p = p₀ + ρ · g · h |
| légköri nyomás (Torricelli) | p₀ = ρ<sub>Hg</sub> · g · h ≈ 101 325 Pa |
| hidraulikus sajtó | F₁ / S₁ = F₂ / S₂ |
| felhajtóerő | F<sub>A</sub> = ρ<sub>f</sub> · V · g |
| látszólagos súly | G<sub>l</sub> = G − F<sub>A</sub> |
| úszás | V<sub>be</sub> / V = ρ<sub>t</sub> / ρ<sub>f</sub> |

## Mértékegység-átváltások

- 1 cm² = 0,0001 m²; 1 mm² = 0,000001 m²
- 1 cm³ = 0,000001 m³; 1 l = 1 dm³ = 0,001 m³
- 1 g/cm³ = 1000 kg/m³`,
      jegyezd: ["A nyomásnál mindig m²-ben számolj!", "A felhajtóerőben a FOLYADÉK sűrűsége szerepel, nem a testé."],
      magyarazat: "folyadek",
      gyakorlo: ["nyomas", "hidrosztatikai", "felhajtoero"],
      teszt: "7/58",
      feladatok: [1, 3, 4, 6, 7, 8, 9, 10, 11, 12],
      kidolgozott: [
        { cim: "a delfin", feladat: "Egy delfin a tengerben 8 m mélyen úszik (ρ = 1025 kg/m³, p₀ = 100 000 Pa, g = 10 N/kg). a) Mekkora teljes nyomás hat rá? b) Milyen mélyen lesz a teljes nyomás 202 500 Pa?",
          megoldas: "**a)** p = p₀ + ρ · g · h = 100 000 + 1025 · 10 · 8 = 100 000 + 82 000 = **182 000 Pa**.\n\n**b)** ρ · g · h = 202 500 − 100 000 = 102 500 Pa → h = 102 500 : (1025 · 10) = **10 m**." },
        { cim: "az úszó hasáb", feladat: "Egy 25 cm × 10 cm × 6 cm-es hasáb a vízen úszik úgy, hogy 6 cm-es magasságából 4,5 cm van a víz alatt. Mekkora a sűrűsége? (ρ<sub>víz</sub> = 1000 kg/m³)",
          megoldas: "**Úszás:** G = F<sub>A</sub>, azaz ρ<sub>t</sub> · S · h = ρ<sub>víz</sub> · S · h<sub>be</sub>.\n\n**Sűrűség:** ρ<sub>t</sub> = 1000 · 4,5 / 6 = **750 kg/m³** (a térfogat 3/4 része merül be)." },
      ],
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 58 */
    {
      n: 58, cim: "Felmérő: a folyadékok statikája",
      tanterv: "Értékelés: a folyadékok statikája",
      szoveg: `## Mit kell tudnod?

- A nyomás; növelése és csökkentése.
- A hidrosztatikai nyomás; a hidrosztatika alapelve; közlekedőedények.
- A légköri nyomás, Torricelli kísérlete, barométerek.
- Pascal törvénye; a hidraulikus sajtó, a fékrendszer.
- Arkhimédész törvénye; úszás, lebegés, elmerülés; hajó, tengeralattjáró, areométer.

A gyakorló felmérőt a **Gyakorold** fülön találod.`,
      teszt: { cim: "Felmérő: a folyadékok statikája", kerdesek: [
        q("300 N erő 0,02 m² felületen. A nyomás:", ["15 000 Pa", "6 Pa", "600 Pa", "1500 Pa"], 0),
        q("Mekkora a hidrosztatikai nyomás 3 m mélyen a vízben? (g = 10 N/kg)", ["30 000 Pa", "3000 Pa", "300 Pa", "300 000 Pa"], 0),
        q("A közlekedőedény ágaiban a homogén folyadék szintje…", ["egyforma", "a szélesebb ágban magasabb", "a keskenyebb ágban magasabb", "változó"], 0),
        q("Milyen magas a higanyoszlop Torricelli csövében normál légnyomáson?", ["76 cm", "10 m", "1 m", "7,6 mm"], 0),
        q("Mit mond ki Pascal törvénye?", ["a külső nyomás minden irányban továbbterjed", "a felhajtóerő a kiszorított folyadék súlya", "a nyomás a mélységgel csökken", "a folyadék összenyomható"], 0),
        q("Hidraulikus sajtó: S₂ / S₁ = 50, F₁ = 20 N. F₂ =", ["1000 N", "70 N", "2,5 N", "0,4 N"], 0),
        q("Egy 500 cm³-es test teljesen vízben. F_A (g = 10 N/kg):", ["5 N", "50 N", "0,5 N", "500 N"], 0),
        q("Mikor merül el egy test?", ["ha sűrűbb a folyadéknál", "ha kisebb a sűrűsége", "ha egyenlő a sűrűsége", "soha"], 0),
        q("Mire szolgál az areométer?", ["a folyadék sűrűségének mérésére", "a légnyomás mérésére", "az erő mérésére", "a hőmérséklet mérésére"], 0),
        q("Miért van lánctalpa a kotrógépnek?", ["nagyobb felület, kisebb nyomás", "nagyobb nyomás", "gyorsabb", "könnyebb"], 0),
      ] },
      feladatMegj: "Ezen az órán felmérő van. Gyakorláshoz: az 57. óra feladatai.",
      kiserletek: [],
    },
  ],
};
