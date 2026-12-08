/**
 * VIII. osztály · II. modul – Halmazállapot-változások, fűtőanyagok · Elektrosztatika · Az egyszerű áramkör (15–30. óra)
 * ----------------------------------------------------------------------------------------------------------------
 * A „Tanuld” szövege: a hivatalos VIII. osztályos tankönyv (Oktatási Minisztérium tulajdona, OM 5523/07.09.2020;
 * Garabet–Constantineanu–Alexandru, Litera, magyar kiadás, ford. Nagy István) 1.1.6–1.1.10, 2.1 és 2.2.1–2.2.4
 * leckéi és a tanterv (OM 3393/2017) alapján – saját megfogalmazásban, saját példákkal; a kísérleteknél a tankönyv oldalszáma.
 * Az órák címe és sorrendje a tanárnő tanmenete (viii/tanmenet.js). A feladatok a tanárnő feladatlapjáról valók
 * (tasks/viii-2.js, szó szerint), a „Feladatlap az órán” beosztás az ő vázlatából.
 * A vázlatok (diák/tanári) a vazlatok/viii-*.js fájlokban vannak, szó szerint.
 */
export const TK8 = "VIII. osztályos fizika tankönyv (Minisztérium, Litera 2020)";
const q = (kerdes, valaszok, jo, miert = "") => [kerdes, valaszok, jo, miert];

/** A tanárnő „Jó tudni!” dobozai – szó szerint. */
const JO = {
  szarazjeg: "A szárazjég valójában fagyott szén-dioxid: −78 °C-on nem olvad meg, hanem rögtön gázzá alakul (szublimál) – ezért „száraz”. Koncertek színpadán ebből készül a földön kúszó „füst”.",
  black: "Joseph Black skót fizikus 1761-ben vette észre, hogy a jég olvadás közben hőt nyel el, mégsem melegszik. Ezt a hőt nevezte el „rejtett hőnek”. A tavaszi hóolvadás ezért lassú: a nap melege hetekig „eltűnik” a hóban, mielőtt a víz melegedni kezdene.",
  citrom: "Egy citromba szúrt rézdrót és horganyzott (cinkes) szög között kb. 1 V feszültség keletkezik – így működött Volta első eleme is 1799-ben, csak ott sós vízzel átitatott papír volt a két fém között. Négy-öt sorba kötött citromelemmel már egy kis LED is világít!",
};
const ISM = {
  nevek: "Az átalakulások nevei: a <b>kondenzáció</b> (cseppfolyósodás) a gőz folyadékká alakulása – így lesznek vízcseppek a hideg fedőn. A gőz közvetlenül szilárddá is alakulhat, folyadék nélkül: ezt <b>lecsapódásnak</b> (deszublimációnak) is nevezik – így keletkezik a dér és a jégvirág az ablakon. Minden átalakulásnak van „párja”, amely visszafelé zajlik: olvadás ↔ fagyás, párolgás ↔ kondenzáció, szublimáció ↔ lecsapódás.",
  amorf: "A <b>kristályos</b> anyagok (jég, fémek, konyhasó) részecskéi rendezett rácsban állnak, ezért pontosan egy hőmérsékleten olvadnak meg. Az <b>amorf</b> anyagok (üveg, viasz, vaj, csokoládé, műanyagok) részecskéi rendezetlenül helyezkednek el: melegítéskor fokozatosan puhulnak, lágyulnak – ezért lehet az üveget hajlítani és fújni. A <b>plazma</b> a negyedik halmazállapot: nagyon forró, elektromosan töltött részecskékből álló gáz (a Nap, a villám, a neoncső).",
  parolgasho: "<b>Érdekesség:</b> A párolgáshő mindig jóval nagyobb, mint az olvadáshő: a víz elpárologtatásához majdnem hétszer annyi hő kell, mint ugyanannyi jég megolvasztásához. Ezért okoz a 100 °C-os gőz súlyosabb égési sérülést, mint a 100 °C-os víz – lecsapódáskor a bőrünkön leadja ezt a sok hőt.",
  gallium: "<b>Érdekesség:</b> A <b>gallium</b> nevű fém már 30 °C-on megolvad – a tenyeredben is folyékonnyá válik. A <b>volfrám</b> csak 3422 °C-on olvad, ezért készült belőle a régi izzók szála. A <b>szárazjég</b> (szilárd szén-dioxid) −78 °C-on szublimál: nem olvad, hanem rögtön gázzá válik – ebből a „füst” a színpadon.",
  everest: "<b>Érdekesség:</b> A Mount Everest csúcsán (8849 m) a légnyomás harmadakkora, mint a tenger szintjén, és a víz már kb. 70 °C-on forr – ott nem lehet rendesen megfőzni a tojást. A kuktában viszont kb. 120 °C-on forr a víz.",
  gozliter: "100 °C-on 1 g vízből kb. 1,7 liter gőz lesz – és fordítva: amikor 1,7 liter gőz lehűl és lecsapódik, csupán egy gyűszűnyi víz marad belőle. Ha ez zárt edényben történik, a gőz „eltűnik”, és az edényben nagyon lecsökken a nyomás, a kinti levegő nyomása viszont változatlan marad.",
  jegviz: "Amíg az edényben jég és víz együtt van, a keverék hőmérséklete 0 °C marad, akármennyi hőt kap kívülről – a hő a jég olvasztására fordítódik. Ezért szórnak télen sót az utakra: a sós víz csak −10…−20 °C-on fagy meg.",
};
const box = (title, ...items) => ({ k: "box", title, items });
/** a dobozok szövege a leckeszövegbe: HTML-félkövér → **, az „Érdekesség:” előtag nélkül */
const md = s => s.replace("<b>Érdekesség:</b> ", "").replace(/<\/?b>/g, "**");

export default {
  ev: "8",
  modul: 2,
  szamozas: "motor",
  tanarnoFeladatlapja: true, // a tanárnő feladatlapja (2026-11-25), szó szerint
  feladatlap: [
    { title: "A) Halmazállapotok, olvadás és fagyás", tasks: [1, 2, 3], tips: [box("★ Jó tudni!", JO.szarazjeg)] },
    { title: "B) Az olvadáshő", tasks: [4, 5, 6], tips: [box("★ Jó tudni!", JO.black)] },
    { title: "C) Párolgás, forrás, lecsapódás", tasks: [7, 8, 9] },
    { title: "D) A melegítési görbe és a párolgáshő", tasks: [10, 11, 12] },
    { title: "E) Fűtőanyagok és hőerőgépek", tasks: [13, 14, 15] },
    { title: "F) Az elektromos töltés", tasks: [16, 17, 18] },
    { title: "G) Töltött testek kölcsönhatása, Coulomb törvénye", tasks: [19, 20] },
    { title: "H) Vezetők, szigetelők, elektroszkóp, villám", tasks: [21, 22, 23] },
    { title: "I) Az egyszerű áramkör, feszültség, áramerősség", tasks: [24, 25, 26], tips: [box("★ Jó tudni!", JO.citrom)] },
  ],
  leckek: [
    /* ------------------------------------------------------------ 15 */
    {
      n: 15, cim: "Halmazállapotok; olvadás és fagyás (a jég olvadásának vizsgálata)",
      tanterv: "Halmazállapotok. Halmazállapot-változások: olvadás, fagyás",
      cel: ["felismerni a három halmazállapotot és jellemzőiket", "megmagyarázni a részecskék elrendeződésével, miért van a szilárd testnek saját alakja", "megnevezni az olvadást és a fagyást, ismerni az olvadáspont fogalmát"],
      szoveg: `## Három halmazállapot

A körülöttünk levő anyagok lehetnek **szilárdak** (kő, fa, üveg), **folyékonyak** (víz, olaj, tej) vagy **gáz halmazállapotúak** (levegő, szén-dioxid, vízgőz).

| | Szilárd | Folyékony | Gáz |
| alak | saját alakja van | felveszi az edény alakját | felveszi az edény alakját |
| térfogat | saját térfogata van | saját térfogata van | kitölti az egész edényt |
| összenyomható? | nem | gyakorlatilag nem | igen |

### Mi van belül?

- **Szilárd test:** az atomok rendezett, mértani szerkezetben, a **kristályrácsban** ülnek, és helyben rezegnek. Erős kötések tartják őket a helyükön – ezért nem tudjuk a kezünket „belenyomni” egy kőbe.
- **Folyadék:** a részecskék ugyanolyan közel vannak egymáshoz, de elcsúszhatnak egymáson – ezért folyik a víz, de nem lehet összenyomni.
- **Gáz:** a részecskék távol vannak egymástól, szabadon száguldanak és ütköznek – ezért tölti ki a gáz az egész edényt, és ezért nyomható össze.

## Olvadás és fagyás

:::def Olvadás és fagyás
**Olvadás:** a szilárd anyag folyékonnyá alakul. **Fagyás (szilárdulás, dermedés):** a folyadék szilárddá alakul.
:::

Ha melegítünk egy szilárd testet, a rácsban ülő atomok egyre hevesebben rezegnek. Egy bizonyos hőmérsékleten a rezgés olyan erős lesz, hogy a kötések felszakadnak: az anyag megolvad. Ez a hőmérséklet az **olvadáspont** – és az anyag **ugyanezen a hőmérsékleten fagy meg**, ha hűtjük.

| Anyag | higany | jég | ólom | cink | alumínium | ezüst | vas |
| olvadáspont (°C) | −39 | 0 | 327 | 430 | 660 | 960 | 1535 |

:::tudd Fontos
Olvadás közben a hőmérséklet **nem változik**, pedig az anyag folyamatosan hőt kap. Amíg van jég a pohárban, a hőmérő 0 °C-ot mutat.
:::

## A víz rendhagyó viselkedése

A legtöbb anyag fagyáskor összehúzódik – a víz viszont **kitágul** (kb. 9%-kal). Ezért kisebb a jég sűrűsége, mint a vízé, és ezért **úszik a jég a vízen**. Télen a tavak felszínén képződik jégréteg, amely szigeteli az alatta levő, kb. 4 °C-os vizet: így élnek túl a halak. A megfagyó víz viszont szétrepeszti a színültig töltött üveget, sőt a sziklákat is.

## Mitől függ az olvadáspont?

- **az anyag fajtájától** (lásd a táblázatot);
- **az oldott anyagtól:** a sós víz 0 °C alatt fagy meg – ezért szórnak sót télen az utakra;
- **a nyomástól:** nagy nyomáson a jég olvadáspontja kissé csökken – a korcsolya éle alatt vékony vízréteg keletkezik, amely „keni” a csúszást.

## Szublimáció

Egyes anyagok a folyékony állapotot „átugorják”: a **naftalin**, a **jód** vagy a **szárazjég** közvetlenül gázzá alakul (**szublimáció**). A fordított folyamat a **deszublimáció**: így lesz a vízgőzből közvetlenül dér és jégvirág.`,
      jegyezd: ["Olvadás: szilárd → folyékony; fagyás: folyékony → szilárd – ugyanazon a hőmérsékleten (olvadáspont).", "Olvadás közben a hőmérséklet állandó.", "A víz fagyáskor kitágul, ezért a jég úszik a vízen.", "Szublimáció: szilárd → gáz; deszublimáció: gáz → szilárd."],
      magyarazat: "halmazallapot",
      kiserletezok: ["melegitesigorbe"],
      kiserletek: [
        { cim: "A jég olvadása", kerdes: "Változik-e a hőmérséklet, amíg a jég olvad?", eszkozok: ["pohár", "zúzott jég", "hőmérő", "óra"],
          menet: ["Tegyél zúzott jeget a pohárba, és dugd bele a hőmérőt.", "Percenként olvasd le a hőmérsékletet, és írd táblázatba.", "Figyeld, mikor kezd emelkedni a hőmérséklet."],
          figyeld: ["Mit mutat a hőmérő, amíg van jég a pohárban?", "Mikor kezd emelkedni a hőmérséklet?"],
          kovetkeztetes: "Amíg a pohárban jég van, a hőmérő végig **0 °C**-ot mutat: olvadás közben a hőmérséklet állandó, a kapott hő a jég olvasztására fordítódik.", forras: TK8 + ", 29. és 32. o." },
        { cim: "A víz megfagyása", kerdes: "Mi történik a víz térfogatával, amikor megfagy?", eszkozok: ["fedeles befőttesüveg", "víz", "fagyasztó"],
          menet: ["Töltsd az üveget színültig vízzel, és tedd rá a fedelét – de ne csavard rá!", "Tedd a fagyasztóba, és várd meg, amíg a víz teljesen megfagy."],
          figyeld: ["Mi történt a fedővel?"],
          kovetkeztetes: "A fedő megemelkedett: a víz fagyáskor **kitágul**. Ezért reped szét a lezárt, teli üveg a fagyasztóban.", forras: TK8 + ", 28. o." },
        { cim: "Só a jégen", kerdes: "Mitől függ az olvadáspont?", eszkozok: ["műanyag pohár", "víz", "gyufaszál", "finom só", "fagyasztó"],
          menet: ["Tegyél egy gyufaszálat a pohárban levő víz tetejére, és fagyaszd meg.", "Szórj sót a jégbe fagyott gyufaszálra.", "Néhány másodperc múlva próbáld kivenni a gyufaszálat."],
          figyeld: ["Kivehető-e a gyufaszál?"],
          kovetkeztetes: "A gyufaszál kivehető: a **sós víz** alacsonyabb hőmérsékleten fagy, mint a tiszta víz – az olvadáspont az anyag összetételétől függ.", forras: TK8 + ", 29. o." },
      ],
      teszt: { cim: "Halmazállapotok, olvadás, fagyás", kerdesek: [
        q("Melyik halmazállapotú anyag tölti ki az egész edényt?", ["a gáz", "a folyadék", "a szilárd", "mindegyik"], 0),
        q("Mi történik a hőmérséklettel, amíg a jég olvad?", ["állandó marad (0 °C)", "folyamatosan nő", "csökken", "ugrál"], 0),
        q("Miért úszik a jég a vízen?", ["mert kisebb a sűrűsége", "mert nagyobb a sűrűsége", "mert levegő van benne", "mert hideg"], 0),
        q("Hogyan nevezzük, amikor a naftalin közvetlenül gázzá alakul?", ["szublimáció", "olvadás", "párolgás", "fagyás"], 0),
        q("Megolvasztható-e az ólom (327 °C) egy vaslábasban (1535 °C)?", ["igen", "nem", "csak nyomás alatt", "csak sóval"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 16 */
    {
      n: 16, cim: "Az olvadáshő; Q = m · λ",
      tanterv: "A jég olvadásakor fellépő hőcserék – rejtett hők (kiterjesztés)",
      cel: ["megérteni, hogy olvadáskor az anyag hőt vesz fel, mégsem melegszik", "kiszámítani az olvadáshoz szükséges hőt: Q = m · λ"],
      szoveg: `## A „rejtett” hő

Ha egy tölcsérbe tett zúzott jeget egyenletesen melegítünk, azt tapasztaljuk, hogy **kétszer annyi idő alatt kétszer annyi víz** gyűlik össze. Vagyis minél több jeget akarunk megolvasztani, annál több hő kell – a hő **egyenesen arányos a tömeggel**. Közben a hőmérő végig 0 °C-ot mutat.

Ezt a hőt, amelyet a jég „elnyel”, mégsem melegszik tőle, Joseph Black skót fizikus nevezte el **rejtett (látens) hőnek** (1761). A megfagyó víz **ugyanennyi** hőt ad vissza a környezetének.

:::def A fajlagos olvadáshő
A **fajlagos olvadáshő** (λ, lambda) megmutatja, mennyi hő szükséges **1 kg** olvadásponton levő szilárd anyag megolvasztásához.
:::

:::def Képlet
**Q = m · λ**   **λ = Q / m**   [λ]SI = J/kg
:::

| Anyag | jég | vas | réz | alumínium | ólom |
| λ (J/kg) | 3,3 · 10⁵ | 2,7 · 10⁵ | 1,8 · 10⁵ | 3,8 · 10⁵ | 0,25 · 10⁵ |

**Jelentése:** a jég fajlagos olvadáshője 330 000 J/kg – 1 kg 0 °C-os jég megolvasztásához 330 kJ hő kell, és 1 kg 0 °C-os víz megfagyásakor ugyanennyi hő szabadul fel.

:::tudd c vagy λ?
Ha **a hőmérséklet változik**, a fajhővel számolunk: Q = m · c · Δt. Ha **a halmazállapot változik** (a hőmérséklet közben állandó), az olvadáshővel: Q = m · λ.
:::

### Mekkora ez a hő?

330 000 J-lal 1 kg vizet kb. 79 °C-kal lehetne felmelegíteni! Ezért olvad olyan lassan a hó tavasszal: a napsütés melege hetekig a hó olvasztására megy el.`,
      jegyezd: ["Q = m · λ; [λ] = J/kg.", "λjég = 330 000 J/kg: 1 kg jég megolvasztásához 330 kJ kell; fagyáskor ugyanennyi szabadul fel.", "Olvadásnál (állandó hőmérséklet) λ kell, melegítésnél c."],
      gyakorlo: ["olvadasho", "jegbol-viz"],
      kidolgozott: [
        { cim: "500 g jég", feladat: "Mennyi hő szükséges 500 g 0 °C-os jég megolvasztásához? (λ = 330 000 J/kg)",
          megoldas: "m = 500 g = 0,5 kg.\n\nQ = m · λ = 0,5 kg · 330 000 J/kg = **165 000 J = 165 kJ**." },
        { cim: "mennyi jég olvad meg?", feladat: "Hány gramm 0 °C-os jeget olvaszt meg 66 kJ hő?",
          megoldas: "Q = 66 kJ = 66 000 J.\n\nm = Q / λ = 66 000 J : 330 000 J/kg = 0,2 kg = **200 g**." },
      ],
      kiserletek: [{ cim: "Olvasztás tölcsérben", kerdes: "Hogyan függ az olvadáshoz szükséges hő a jég tömegétől?", eszkozok: ["fémtölcsér", "elektromos melegítő", "beosztásos pohár", "zúzott jég", "stopper"],
        menet: ["A pohár fölé szereld a tölcsért, és töltsd meg zúzott jéggel.", "Tedd a melegítőt a jégdarabok közé, és kapcsold be.", "Mérd, mennyi idő alatt gyűlik össze 50 cm³, majd 100 cm³ víz a pohárban."],
        figyeld: ["Hogyan aránylik egymáshoz a két idő?", "Mit mutat közben a jégbe dugott hőmérő?"],
        kovetkeztetes: "Kétszer annyi víz kétszer annyi idő alatt gyűlik össze: az olvadáshoz szükséges hő **egyenesen arányos a tömeggel** (Q = m · λ). A hőmérséklet közben 0 °C marad.", forras: TK8 + ", 31–32. o." }],
      teszt: { cim: "Az olvadáshő", kerdesek: [
        q("Mi a fajlagos olvadáshő mértékegysége?", ["J/kg", "J/(kg·°C)", "J", "°C"], 0),
        q("Mennyi hő kell 2 kg 0 °C-os jég megolvasztásához? (λ = 330 000 J/kg)", ["660 kJ", "165 kJ", "330 kJ", "6600 kJ"], 0),
        q("Mennyi hőt ad le 1 kg 0 °C-os víz, amikor megfagy?", ["330 kJ", "0 J", "4200 J", "2260 kJ"], 0),
        q("Melyik képlettel számolunk, ha a jég olvad (és nem melegszik)?", ["Q = m · λ", "Q = m · c · Δt", "Q = m · q", "Q = C · Δt"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 17 */
    {
      n: 17, cim: "Párolgás, forrás, lecsapódás; mitől függ a párolgás sebessége?",
      tanterv: "Halmazállapot-változások: párolgás, forrás, lecsapódás (kiterjesztés)",
      cel: ["megkülönböztetni a párolgást és a forrást", "felsorolni, mitől függ a párolgás sebessége", "megmagyarázni, miért hűt a párolgás, és hogyan függ a forráspont a nyomástól"],
      szoveg: `## Párolgás és lecsapódás

:::def Párolgás
A **párolgás** a folyadék gázzá alakulása, amely a folyadék **felszínén**, **bármilyen hőmérsékleten** végbemegy. Ellentéte a **lecsapódás (kondenzáció)**: a gőz folyadékká alakul.
:::

A teafőző fölé tartott hideg fedőn vízcseppek jelennek meg: a meleg gőz a hideg fedőnek hőt ad át, lehűl és **lecsapódik**. A napos ablakpárkányon hagyott pohárban pedig néhány óra alatt csökken a víz szintje: a víz **elpárolog**.

### Mitől függ a párolgás sebessége?

- **a hőmérséklettől:** melegben gyorsabb;
- **a szabad felszín nagyságától:** tányérból gyorsabban párolog, mint pohárból;
- **a légmozgástól:** szélben gyorsabban szárad a ruha;
- **az anyag fajtájától:** az alkohol, a kölnivíz gyorsabban párolog, mint a víz.

### A párolgás hűt

A folyadék részecskéi különböző sebességgel mozognak, és a felszínről mindig **a leggyorsabbak** szöknek ki. A maradék átlagosan lassabb – vagyis hidegebb. Ezért fázunk, amikor kilépünk a vízből, ezért hűt az izzadás, és ezért hűl gyorsabban a leves, ha fújjuk (a fújás elviszi a gőzt a felszín fölül).

## A forrás

:::def Forrás
A **forrás** olyan párolgás, amely a folyadék **teljes tömegében** megy végbe (buborékok keletkeznek benne), egy meghatározott hőmérsékleten: a **forrásponton**.
:::

- Forrás közben a hőmérséklet **nem változik**.
- A buborékokban **vízgőz** van, nem levegő.

| Anyag | éter | alkohol | víz | higany | vas |
| forráspont (°C) | 35 | 78 | 100 | 357 | kb. 3000 |

### A forráspont függ a nyomástól

Magas hegyen kisebb a légnyomás, ott a víz 100 °C **alatt** forr – ezért nehéz keményre főzni a tojást. A **kuktában** nagyobb a nyomás, a víz 100 °C **fölött** forr, így gyorsabban fő meg benne az étel.

:::tudd Láthatatlan gőz
A fazék fölött látott fehér „gőz” valójában már **lecsapódott, apró vízcsepp**: az igazi vízgőz láthatatlan.
:::

## A természetben és a technikában

- **A víz körforgása:** a tengerek, tavak vize párolog, a pára a hideg magasban lecsapódik (felhő), majd eső vagy hó formájában visszahull.
- **Desztillálás:** két különböző forráspontú folyadék keveréke szétválasztható: melegítéskor előbb az alacsonyabb forráspontú párolog el, a gőzét lehűtve külön összegyűjtjük.
- **A hűtőszekrény:** a hűtőközeg a fagyasztóban elpárolog, és közben hőt von el az ételektől; a kompresszor összesűríti, ekkor a hátsó rácson lecsapódik és leadja a hőt.`,
      jegyezd: ["Párolgás: a felszínen, bármilyen hőmérsékleten; forrás: a teljes tömegben, a forrásponton.", "A párolgás sebessége függ a hőmérséklettől, a felszíntől, a légmozgástól, az anyag fajtájától.", "A párolgás hűt.", "Kisebb nyomáson alacsonyabb, nagyobb nyomáson magasabb a forráspont."],
      magyarazat: "halmazallapot",
      kiserletek: [
        { cim: "Párolgás és lecsapódás", kerdes: "Hogyan alakul a víz gőzzé, és a gőz vízzé?", eszkozok: ["teafőző", "hideg fémfedő", "víz", "pohár", "filctoll"],
          menet: ["A) Forralj vizet a teafőzőben, és tartsd a hideg fedőt ferdén a gőz fölé.", "B) Jelöld filctollal a víz szintjét egy pohárban, és hagyd néhány órára napos helyen."],
          figyeld: ["Mi jelenik meg a fedőn?", "Hogyan változik a víz szintje a pohárban?"],
          kovetkeztetes: "A fedőn vízcseppek jelennek meg (**lecsapódás**); a pohárban csökken a vízszint (**párolgás** – a forráspontnál jóval alacsonyabb hőmérsékleten is).", forras: TK8 + ", 27. o." },
        { cim: "Melyik szárad gyorsabban?", kerdes: "Mitől függ a párolgás sebessége?", eszkozok: ["két egyforma papírtörlő", "víz", "kölnivíz", "tányér és pohár", "legyező (füzet)"],
          menet: ["Ugyanannyi vizet önts egy tányérba és egy pohárba – figyeld meg, melyikből fogy gyorsabban.", "Nedvesíts be két papírtörlőt: az egyiket legyezd, a másikat ne.", "Csepegtess egy csepp vizet és egy csepp kölnit a kézfejedre."],
          figyeld: ["Melyik szárad gyorsabban, és miért?", "Mit érzel a kézfejeden?"],
          kovetkeztetes: "Nagyobb felszínen, légmozgásban és illékonyabb anyagnál gyorsabb a párolgás. A kölni gyorsan párolog, ezért **hűt**: a párolgás hőt von el." },
      ],
      teszt: { cim: "Párolgás, forrás", kerdesek: [
        q("Hol megy végbe a párolgás?", ["csak a folyadék felszínén", "a folyadék teljes tömegében", "csak az edény alján", "csak 100 °C-on"], 0),
        q("Mi van a forrásban levő víz buborékjaiban?", ["vízgőz", "levegő", "oxigén", "semmi"], 0),
        q("Miért fő meg gyorsabban az étel a kuktában?", ["nagyobb a nyomás, 100 °C fölött forr a víz", "kisebb a nyomás", "mert le van zárva a hő", "mert több a víz"], 0),
        q("Melyik NEM gyorsítja a párolgást?", ["ha pohárba öntjük a tányérból", "ha melegítjük", "ha fújjuk", "ha szétterítjük"], 0),
        q("Miért fázunk, amikor kilépünk a vízből?", ["a párolgó víz hőt von el a testünktől", "mert a víz hideg", "mert fúj a szél", "mert a víz lecsapódik"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 18 */
    {
      n: 18, cim: "A párolgáshő; Q = m · L; a víz melegítési görbéje (jégtől a gőzig)",
      tanterv: "A rejtett hők; a melegítési görbe",
      cel: ["kiszámítani az elpárologtatáshoz szükséges hőt", "leolvasni és megmagyarázni a melegítési görbét", "összekapcsolni a melegítést (c) és a halmazállapot-változást (λ) egy feladatban"],
      szoveg: `## A fajlagos párolgáshő

:::def A fajlagos párolgáshő
A **fajlagos párolgáshő** (λp, a tanmenetben L) megmutatja, mennyi hő szükséges **1 kg** forrásponton levő folyadék elpárologtatásához.
:::

:::def Képlet
**Q = m · λp**   [λp]SI = J/kg
:::

A víz fajlagos párolgáshője **2 260 000 J/kg** (2260 kJ/kg) – közel **hétszer** annyi, mint a jég olvadáshője. Lecsapódáskor ugyanennyi hő szabadul fel: ezért éget csúnyábban a 100 °C-os gőz, mint a 100 °C-os víz.

| Anyag | víz | alkohol | higany |
| λp (J/kg) | 2,26 · 10⁶ | 0,85 · 10⁶ | 0,29 · 10⁶ |
| forráspont (°C) | 100 | 78 | 357 |

## A víz melegítési görbéje

Ha −20 °C-os jeget egyenletesen melegítünk, és ábrázoljuk a hőmérsékletet az idő függvényében, ilyen görbét kapunk:

[[abra:gorbe]]

- **Ferde szakaszok:** nő a hőmérséklet (jég, majd víz, majd gőz melegszik): **Q = m · c · Δt**.
- **Vízszintes szakaszok:** halmazállapot-változás, a hőmérséklet állandó: olvadás 0 °C-on (**Q = m · λ**), forrás 100 °C-on (**Q = m · λp**).
- A forrás szakasza **sokkal hosszabb**, mert a párolgáshő sokkal nagyobb.

:::tudd Miért nagyobb a párolgáshő?
Olvadáskor a részecskék csak „meglazulnak”, párolgáskor viszont **teljesen el kell szakadniuk** egymástól – ehhez sokkal több energia kell.
:::

## Több lépés egy feladatban

Ha az anyag nem a halmazállapot-változás hőmérsékletén van, **lépésenként** számolunk, és a hőket összeadjuk: előbb melegítjük az olvadáspontig (c), aztán megolvasztjuk (λ), majd tovább melegítjük (c) …`,
      abrak: { gorbe: `<svg viewBox="0 0 440 230" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" style="max-width:440px">
  <line x1="50" y1="15" x2="50" y2="205" stroke="#111"/><line x1="50" y1="175" x2="425" y2="175" stroke="#111"/>
  <text x="44" y="22" text-anchor="end" font-weight="700">t (°C)</text><text x="425" y="192" text-anchor="end" font-weight="700">idő</text>
  <text x="44" y="179" text-anchor="end">0</text><text x="44" y="205" text-anchor="end">−20</text><text x="44" y="49" text-anchor="end">100</text><line x1="50" y1="45" x2="425" y2="45" stroke="#bbb" stroke-dasharray="4 4"/>
  <polyline points="50,201 90,175 170,175 280,45 380,45 420,25" fill="none" stroke="#c0392b" stroke-width="3"/>
  <text x="58" y="198">jég</text><text x="96" y="168">olvad: jég + víz</text><text x="110" y="190" fill="#1f4e79" font-weight="700">Q = m·λ</text>
  <text x="200" y="120">víz</text><text x="232" y="140" fill="#1f4e79" font-weight="700">Q = m·c·Δt</text>
  <text x="290" y="38">forr: víz + gőz</text><text x="300" y="62" fill="#1f4e79" font-weight="700">Q = m·λp</text><text x="400" y="20">gőz</text></svg>` },
      jegyezd: ["Q = m · λp; λp, víz = 2 260 000 J/kg – kb. hétszer annyi, mint a jég olvadáshője.", "A melegítési görbe ferde szakaszain Q = m · c · Δt, vízszintes szakaszain Q = m · λ.", "A gőz égési sérülése súlyosabb: lecsapódáskor leadja a párolgáshőt."],
      kiserletezok: ["melegitesigorbe"],
      gyakorlo: ["parolgasho", "jegbol-viz", "olvadasho"],
      kidolgozott: [
        { cim: "olvasztás és melegítés", feladat: "Mennyi hő kell 2 kg 0 °C-os jég megolvasztásához és a víz 100 °C-ra melegítéséhez? (λ = 330 000 J/kg, cvíz = 4200 J/(kg·°C))",
          megoldas: "1. olvasztás: Q₁ = m · λ = 2 · 330 000 = 660 000 J.\n\n2. melegítés: Q₂ = m · c · Δt = 2 · 4200 · 100 = 840 000 J.\n\nQ = Q₁ + Q₂ = **1 500 000 J = 1,5 MJ**." },
        { cim: "elpárologtatás", feladat: "Mennyi hő kell 200 g forrásban levő víz elpárologtatásához?",
          megoldas: "m = 0,2 kg; Q = m · λp = 0,2 · 2 260 000 = **452 000 J = 452 kJ**." },
      ],
      teszt: { cim: "Párolgáshő, melegítési görbe", kerdesek: [
        q("Mi történik a melegítési görbe vízszintes szakaszain?", ["halmazállapot-változás, állandó hőmérsékleten", "a test melegszik", "a test hűl", "semmi"], 0),
        q("Melyik nagyobb a víznél?", ["a párolgáshő", "az olvadáshő", "egyformák", "attól függ"], 0),
        q("Mennyi hő kell 1 kg forrásban levő víz elpárologtatásához?", ["2260 kJ", "330 kJ", "4,2 kJ", "100 kJ"], 0),
        q("Miért éget jobban a 100 °C-os gőz, mint a 100 °C-os víz?", ["lecsapódáskor leadja a párolgáshőt is", "mert forróbb", "mert gyorsabb", "mert nagyobb a sűrűsége"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 19 */
    {
      n: 19, cim: "Fűtőanyagok, fűtőérték (Q = m · q); hőerőgépek, a négyütemű motor",
      tanterv: "Fűtőanyagok (kiterjesztés); a hőerőgép (technológiai kiterjesztés)",
      cel: ["csoportosítani a fűtőanyagokat", "kiszámítani az elégetéskor felszabaduló hőt: Q = m · q", "elmondani a négyütemű motor ütemeit"],
      szoveg: `## Fűtőanyagok

Hőt legtöbbször valamilyen anyag elégetésével állítunk elő. Az elégő anyag a **fűtőanyag**.

- **halmazállapot szerint:** szilárd (fa, szén), folyékony (benzin, motorin, petróleum, alkohol), gáznemű (földgáz, metán, hidrogén);
- **előállítás szerint:** természetes (fa, földgáz) vagy mesterséges (benzin, motorin).

A jó fűtőanyag könnyen meggyullad, égése magától fennmarad, és sok hőt ad.

Két egyforma borszeszégővel melegítve ugyanannyi vizet azt tapasztaljuk, hogy **kétszer annyi alkohol** kétszer annyi hőt ad, és **különböző fűtőanyagok** ugyanakkora tömege különböző hőt ad.

:::def A fűtőérték
A **fűtőérték** (q) megmutatja, mennyi hő szabadul fel **1 kg** fűtőanyag tökéletes elégetésekor.
:::

:::def Képlet
**Q = m · q**   **q = Q / m**   [q]SI = J/kg
:::

| Fűtőanyag | fa | szén | alkohol | benzin | motorin | földgáz |
| q (MJ/kg) | ≈ 15 | ≈ 29 | ≈ 27 | 46 | 42 | ≈ 50 |

A tankönyv táblázata kJ/kg-ban, kissé eltérő értékekkel adja meg ezeket (pl. fa 16 470 kJ/kg) – feladatoknál **mindig a feladatban megadott értékkel** számolunk.

## A hőerőgépek

:::def Hőerőgép
A **hőerőgép** a fűtőanyag elégetésekor felszabaduló hő egy részét **mechanikai munkává** alakítja.
:::

- **Külső égésű:** a gőzgép (James Watt, 1769) – a tűz a hengeren kívül ég, a gőz mozgatja a dugattyút.
- **Belső égésű:** a benzin- és a dízelmotor – az üzemanyag a hengerben ég el.

### A négyütemű motor

1. **szívás** – a dugattyú lefelé megy, beszívja az üzemanyag és a levegő keverékét;
2. **sűrítés** – a dugattyú felfelé megy, összenyomja a keveréket;
3. **gyújtás – munkaütem** – a gyertya szikrája meggyújtja a keveréket, a forró gáz lenyomja a dugattyút: **csak ebben az ütemben végez a motor hasznos munkát**;
4. **kipufogás** – a dugattyú kinyomja az égéstermékeket.

A **dízelmotorban nincs gyújtógyertya:** a sűrítéskor a levegő annyira felforrósodik, hogy a befecskendezett üzemanyag magától meggyullad.

:::tudd A hő nem alakul át teljesen
A hőnek csak egy része (kb. 25–40%) alakul munkává, a többi a kipufogógázzal és a hűtővízzel távozik.
:::`,
      jegyezd: ["Q = m · q; a fűtőérték 1 kg fűtőanyag elégetésekor felszabaduló hő.", "A négyütemű motor ütemei: szívás, sűrítés, gyújtás (munkaütem), kipufogás.", "A dízelmotorban a sűrítéskor felforrósodó levegő gyújt."],
      gyakorlo: ["futoertek"],
      kidolgozott: [
        { cim: "bükkfa", feladat: "Mennyi hő szabadul fel 3 kg bükkfa elégetésekor (q = 15 MJ/kg)?", megoldas: "Q = m · q = 3 kg · 15 MJ/kg = **45 MJ**." },
        { cim: "motorin", feladat: "Mennyi motorin szükséges 126 MJ hő előállításához (q = 42 MJ/kg)?", megoldas: "m = Q / q = 126 MJ : 42 MJ/kg = **3 kg**." },
      ],
      kiserletek: [{ cim: "Fűtőanyag és hő", kerdes: "Mitől függ, mennyi hőt ad egy fűtőanyag?", eszkozok: ["két egyforma edény ugyanannyi, ugyanolyan hőmérsékletű vízzel", "két borszeszégő", "két hőmérő", "alkohol"],
        menet: ["Az egyik égőbe m tömegű, a másikba m/2 tömegű alkoholt tegyél.", "Mindkettővel melegítsd a saját edényét, amíg az alkohol elfogy.", "Hasonlítsd össze a két edényben a víz hőmérséklet-változását."],
        figyeld: ["Hányszor nagyobb a hőmérséklet-változás az első edényben?"],
        kovetkeztetes: "A felszabaduló hő **egyenesen arányos** az elégett fűtőanyag tömegével, és függ a fűtőanyag fajtájától: Q = m · q.", forras: TK8 + ", 34. o." }],
      teszt: { cim: "Fűtőanyagok, motor", kerdesek: [
        q("Mi a fűtőérték mértékegysége?", ["J/kg", "J", "kg/J", "J/(kg·°C)"], 0),
        q("Mennyi hő szabadul fel 2 kg benzin elégetésekor (q = 46 MJ/kg)?", ["92 MJ", "23 MJ", "48 MJ", "46 MJ"], 0),
        q("A négyütemű motor melyik ütemében végez hasznos munkát?", ["gyújtás (munkaütem)", "szívás", "sűrítés", "kipufogás"], 0),
        q("Mi gyújtja meg az üzemanyagot a dízelmotorban?", ["a sűrítéskor felforrósodó levegő", "a gyújtógyertya", "a kipufogó", "a hűtővíz"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 20 */
    {
      n: 20, cim: "Feladatmegoldás: halmazállapot-változások",
      tipus: "gyakorlás",
      tanterv: "Gyakorlás: ismétlő feladatlap",
      cel: ["begyakorolni a halmazállapot-változásokkal kapcsolatos számításokat", "megoldani az ismétlő feladatlapot"],
      szoveg: `## Hogyan oldjunk meg egy számolási feladatot?

1. **Adatok kiírása**, mértékegységek átváltása (g → kg, kJ → J).
2. **Melyik folyamat?**
   - melegítés, hűlés → **Q = m · c · Δt**
   - olvadás, fagyás → **Q = m · λ**
   - párolgás, lecsapódás → **Q = m · λp**
   - égés → **Q = m · q**
3. **Behelyettesítés.**
4. **Válasz mértékegységgel.**

Ha több folyamat követi egymást (pl. jégből meleg víz), mindegyikre külön kiszámoljuk a hőt, és **összeadjuk**.

## Ismétlő feladatlap: Halmazállapot-változások

Az ismétlő feladatlap feladatait a **Feladatok** fülön találod (I. Megismerés · II. Megértés · III. Alkalmazás), a levezetéseket a **Megoldva** fülön.

:::tudd Jó tudni!
${md(ISM.nevek)}
:::

:::tudd Jó tudni!
${md(ISM.amorf)}
:::

:::erdekes Érdekesség
${md(ISM.parolgasho)}
:::

:::erdekes Érdekesség
${md(ISM.gallium)}
:::

:::erdekes Érdekesség
${md(ISM.everest)}
:::

:::tudd Jó tudni!
${md(ISM.gozliter)}
:::

:::tudd Jó tudni!
${md(ISM.jegviz)}
:::`,
      jegyezd: ["c: ha a hőmérséklet változik; λ: ha a halmazállapot; q: ha ég az anyag."],
      gyakorlo: ["olvadasho", "parolgasho", "jegbol-viz", "futoertek"],
      teszt: { cim: "Gyakorló teszt: halmazállapot-változások", kerdesek: [
        q("Hideg éjszaka után dér lepi a füvet. Melyik halmazállapot-változás ez?", ["deszublimáció", "fagyás", "lecsapódás", "szublimáció"], 0),
        q("A kiteregetett ruha megszárad. Melyik halmazállapot-változás ez?", ["párolgás", "forrás", "szublimáció", "olvadás"], 0),
        q("Mennyi hő kell 3 kg 0 °C-os jég megolvasztásához? (λ = 330 000 J/kg)", ["990 kJ", "330 kJ", "110 kJ", "99 kJ"], 0),
        q("A melegítési görbén 2. és 8. perc között 0 °C-on vízszintes a vonal. Mi történik?", ["a jég olvad", "a víz forr", "a jég melegszik", "a víz melegszik"], 0),
        q("Melyik képlet kell, ha a víz 20 °C-ról 80 °C-ra melegszik?", ["Q = m · c · Δt", "Q = m · λ", "Q = m · q", "Q = m · λp"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 21 */
    {
      n: 21, cim: "Az elektromos töltés, az elemi töltés; elektromozás dörzsöléssel",
      tanterv: "Elektromozás és elektromos töltés. Elektromozott testek kölcsönhatása",
      cel: ["elmagyarázni a dörzsöléses elektromozást az elektronok átadásával", "ismerni az elemi töltést és a q = n · e összefüggést"],
      szoveg: `## Egy ősi megfigyelés

Már Milétoszi Thalész (Kr. e. VI. sz.) észrevette, hogy a megdörzsölt **borostyán** – görögül *élektron* – magához vonzza a könnyű tárgyakat. A műanyag fésű is vonzza a papírdarabkákat, ha megfésülködtünk vele; a gyapjúpulóver levételekor pedig pattogást hallunk és apró szikrákat látunk.

## Az atom felépítése (ismétlés)

- Az **atommag** pozitív töltésű **protonokból** és semleges **neutronokból** áll.
- Az atommag körül negatív töltésű **elektronok** mozognak.
- A semleges atomban az elektronok száma egyenlő a protonok számával.

## Elektromozás dörzsöléssel

Dörzsöléskor **elektronok mennek át** az egyik testről a másikra – protonok soha, mert azok az atommagban erősen kötöttek.

- Az **elektront felvevő** test **negatív** lesz (pl. gyapjúval dörzsölt műanyag vonalzó).
- Az **elektront leadó** test **pozitív** lesz (pl. selyemmel dörzsölt üvegrúd).
- A két test **ugyanakkora, de ellentétes előjelű** töltést kap: töltés nem keletkezik, csak szétválik.

A „pozitív” és „negatív” elnevezést Benjamin Franklin vezette be; később derült ki, hogy a két töltésfajta a proton és az elektron töltése.

## Az elektromos töltés

:::def Az elektromos töltés
Az **elektromos töltés** (q vagy Q) megmutatja, mekkora egy test elektronfeleslege vagy elektronhiánya. Mértékegysége a **coulomb (C)**.
A legkisebb töltés az **elemi töltés**, az elektron (illetve a proton) töltésének nagysága: **e = 1,6 · 10⁻¹⁹ C**.
:::

:::def Képlet
**q = n · e**   (n: a többlet- vagy hiányzó elektronok száma)
:::

Minden test töltése az elemi töltés **egész számú többszöröse**. Kis töltések: 1 μC = 10⁻⁶ C, 1 nC = 10⁻⁹ C.

**Példa:** egy test 1000 elektront veszített. Töltése q = +1000 · 1,6 · 10⁻¹⁹ C = +1,6 · 10⁻¹⁶ C.`,
      jegyezd: ["Dörzsöléskor elektronok mennek át: az elektront felvevő test negatív, a leadó pozitív lesz.", "e = 1,6 · 10⁻¹⁹ C; q = n · e; [q] = C (coulomb)."],
      magyarazat: "elektromossag",
      kiserletezok: ["elektrizalas"],
      gyakorlo: ["elemi-toltes"],
      kiserletek: [{ cim: "Elektromozás dörzsöléssel", kerdes: "Hogyan hatnak egymásra a megdörzsölt rudak?", eszkozok: ["két üvegrúd", "selyemdarab", "műanyag rúd vagy vonalzó", "gyapjúszövet vagy prém", "papírdarabkák"],
        menet: ["Dörzsölj meg selyemmel két üvegrudat, és közelítsd őket egymáshoz.", "Dörzsöld meg a műanyag rudat gyapjúval, és közelítsd valamelyik üvegrúdhoz.", "Közelítsd a megdörzsölt rudakat apró papírdarabkákhoz."],
        figyeld: ["Mi történik a két üvegrúddal?", "Mi történik az üvegrúddal és a műanyag rúddal?", "Mi történik a papírdarabkákkal?"],
        kovetkeztetes: "A két egyformán dörzsölt üvegrúd **taszítja** egymást, az üveg és a műanyag **vonzza** egymást: kétféle töltés van. A dörzsölt test a semleges papírt is vonzza.", forras: TK8 + ", 41. o." }],
      teszt: { cim: "Elektromos töltés", kerdesek: [
        q("Mi megy át dörzsöléskor egyik testről a másikra?", ["elektronok", "protonok", "neutronok", "atommagok"], 0),
        q("Milyen töltésű lesz az a test, amely elektront kapott?", ["negatív", "pozitív", "semleges", "attól függ"], 0),
        q("Mennyi az elemi töltés?", ["1,6 · 10⁻¹⁹ C", "1,6 · 10¹⁹ C", "9 · 10⁹ C", "1 C"], 0),
        q("Egy test 10 000 elektront veszített. Mekkora a töltése?", ["+1,6 · 10⁻¹⁵ C", "−1,6 · 10⁻¹⁵ C", "+1,6 · 10⁻¹⁹ C", "10 000 C"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 22 */
    {
      n: 22, cim: "Töltött testek kölcsönhatása; Coulomb törvénye (kísérleti vizsgálat)",
      tanterv: "Elektromozott testek kölcsönhatása. Coulomb törvénye",
      cel: ["megmondani, mikor vonzzák és mikor taszítják egymást a töltött testek", "alkalmazni Coulomb törvényét arányossági és számolási feladatokban"],
      szoveg: `## Vonzás és taszítás

:::def A töltések kölcsönhatása
Az **azonos előjelű** töltések **taszítják**, a **különböző előjelűek vonzzák** egymást. A töltött test a **semleges** testet is vonzza.
:::

Miért vonzza a töltött vonalzó a semleges papírt? A papírban a töltések kicsit eltolódnak: a közelebbi oldalra az ellentétes töltés kerül, és a közelebbi vonzás erősebb, mint a távolabbi taszítás.

A két testre ható erő mindig **ugyanakkora és ellentétes irányú** – akkor is, ha a töltések különbözők (hatás–ellenhatás, VII. osztály).

## Coulomb törvénye (1784–1785)

Charles-Augustin de Coulomb egy **torziós mérleggel** mérte két kis töltött gömb között ható erőt: a vékony szálra függesztett rúd elfordulásából számította ki az erőt. Azt találta, hogy:

- ha a távolság **felére** csökken, az erő **négyszeres**; ha **harmadára**, **kilencszeres** lesz;
- ha az egyik töltés **felére** csökken, az erő is **felére** csökken.

:::def Coulomb törvénye
Két pontszerű töltés között ható erő a töltéseket összekötő egyenes mentén hat; nagysága **egyenesen arányos a töltések szorzatával**, és **fordítottan arányos a köztük levő távolság négyzetével**:
**F = k · |q₁ · q₂| / r²**   **k = 9 · 10⁹ N·m²/C²** (vákuumban, jó közelítéssel levegőben is)
:::

| Ha … | az erő … |
| a távolság 2-szeresére nő | 4-szer kisebb lesz |
| a távolság 3-szorosára nő | 9-szer kisebb lesz |
| a távolság felére csökken | 4-szeresére nő |
| az egyik töltés 2-szeresére nő | 2-szeresére nő |
| mindkét töltés 2-szeresére nő | 4-szeresére nő |

:::tudd Tízes hatványok
A számolásnál a kitevők összeadódnak: 10⁻⁶ · 10⁻⁶ = 10⁻¹², és 9 · 10⁹ · 10⁻¹² = 9 · 10⁻³.
:::`,
      jegyezd: ["Azonos előjelű töltések taszítják, különbözők vonzzák egymást.", "F = k · |q₁ · q₂| / r²; k = 9 · 10⁹ N·m²/C².", "Kétszer akkora távolság → negyed akkora erő."],
      kiserletezok: ["elektrizalas"],
      gyakorlo: ["coulomb", "coulomb-arany"],
      kidolgozott: [
        { cim: "két 1 μC-os töltés", feladat: "Két 1 μC-os töltés 3 m-re van egymástól. Mekkora erővel taszítják egymást?",
          megoldas: "F = 9 · 10⁹ · (10⁻⁶ · 10⁻⁶) / 3² = 9 · 10⁹ · 10⁻¹² / 9 = 10⁻³ N = **0,001 N**." },
        { cim: "érintkező gömbök", feladat: "Két azonos fémgömb töltése 10 μC és 20 μC. Mekkora lesz a töltésük, ha összeérintjük, majd szétválasztjuk őket?",
          megoldas: "Az összes töltés 30 μC, amely az azonos gömbökön egyenlően oszlik el: mindegyiknek **15 μC** lesz." },
      ],
      kiserletek: [{ cim: "Két lufi", kerdes: "Hogyan hatnak egymásra a töltött testek?", eszkozok: ["két felfújt lufi cérnán", "gyapjúszövet", "papírlap"],
        menet: ["Dörzsöld meg az egyik lufit a gyapjúval, és közelítsd a másikhoz.", "Érintsd össze a két lufit, majd lógasd őket egymás mellé.", "Tegyél papírlapot a két lufi közé."],
        figyeld: ["Mi történik érintkezés előtt és után?", "Mit csinálnak a lufik a papírlappal?"],
        kovetkeztetes: "A töltött lufi vonzza a semlegest; érintkezés után azonos töltésűek lesznek és **taszítják** egymást. A semleges papírlapot mindkettő **vonzza**.", forras: TK8 + ", 42. o." }],
      teszt: { cim: "Coulomb törvénye", kerdesek: [
        q("Két pozitív töltésű test …", ["taszítja egymást", "vonzza egymást", "nem hat egymásra", "csak érintéskor hat"], 0),
        q("Hányszorosára változik az erő, ha a távolság kétszeresére nő?", ["negyedére csökken", "felére csökken", "kétszeresére nő", "négyszeresére nő"], 0),
        q("Hányszorosára változik az erő, ha mindkét töltés kétszeresére nő?", ["négyszeresére nő", "kétszeresére nő", "nem változik", "felére csökken"], 0),
        q("Mennyi a Coulomb-állandó (k)?", ["9 · 10⁹ N·m²/C²", "1,6 · 10⁻¹⁹ C", "6,67 · 10⁻¹¹", "3 · 10⁸ m/s"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 23 */
    {
      n: 23, cim: "Vezetők és szigetelők; elektromozás érintéssel és megosztással; az elektroszkóp",
      tanterv: "Vezetők és szigetelők. Az elektromozás módjai. Az elektroszkóp",
      cel: ["csoportosítani az anyagokat vezetőkre és szigetelőkre", "megmagyarázni az elektromozás három módját", "elmondani, hogyan működik az elektroszkóp"],
      szoveg: `## Vezetők és szigetelők

:::def Vezetők és szigetelők
**Vezetők:** olyan anyagok, amelyekben szabadon mozgó töltéshordozók vannak (a fémekben **szabad elektronok**), ezért a töltés „átfolyhat” rajtuk. Pl. fémek, grafit, sós víz, csapvíz, emberi test.
**Szigetelők:** bennük nincsenek szabad töltéshordozók. Pl. műanyag, üveg, porcelán, száraz fa, gumi, desztillált víz, levegő.
:::

A **kézben tartott fém** dörzsöléssel nem elektromozható: a töltés a testünkön át a földbe távozik. Szigetelő nyélre szerelve viszont a fém is feltölthető. A szigetelőn a töltés ott marad, ahol keletkezett.

:::tudd Vigyázat!
A desztillált víz szigetel, de a csapvíz az oldott sók miatt **vezet** – ezért veszélyes vizes kézzel konnektorhoz nyúlni.
:::

## Az elektromozás három módja

- **dörzsöléssel** – elektronátadás a két test között;
- **érintéssel** – a töltött test érintésekor töltés megy át a semleges vezetőre, és az **ugyanolyan előjelűre** töltődik;
- **megosztással (influencia)** – a töltött testet csak **közelítjük**: a vezetőben a szabad elektronok átrendeződnek, a közeli végén ellentétes, a távolin azonos előjelű töltés jelenik meg. Ha eltávolítjuk, visszaáll a semleges állapot. Ha közben **földeljük**, majd megszakítjuk a földelést, a vezető töltve marad.

## Az elektroszkóp

:::def Az elektroszkóp
Az **elektroszkóp** a töltés kimutatására szolgáló eszköz.
:::

[[abra:elektroszkop]]

A fémgömb, a fémrúd és a lemezkék **vezetők** – így a töltés eljut a lemezkékig; a dugó **szigetel**, hogy a töltés ne távozzon. Ha a gömb töltést kap, a két lemezke azonos töltése miatt taszítják egymást, és **szétnyílnak** – minél nagyobb a töltés, annál jobban.

- **Érintéskor** a lemezkék töltést kapnak, és nyitva maradnak.
- **Megosztáskor** (csak közelítünk) a lemezkék szétnyílnak, a rudat elvéve összecsukódnak.
- Ha az elektroszkópot **földeljük**, a töltése a földbe távozik, a lemezkék összecsukódnak.`,
      abrak: { elektroszkop: `<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" style="max-width:360px">
  <circle cx="120" cy="22" r="14" fill="#ddd" stroke="#111"/><rect x="102" y="44" width="36" height="10" fill="#f2c94c" stroke="#111"/>
  <line x1="120" y1="36" x2="120" y2="130" stroke="#111" stroke-width="2"/><rect x="40" y="50" width="160" height="130" fill="none" stroke="#111"/>
  <line x1="120" y1="130" x2="98" y2="165" stroke="#c0392b" stroke-width="3"/><line x1="120" y1="130" x2="142" y2="165" stroke="#c0392b" stroke-width="3"/>
  <text x="140" y="20">fémgömb</text><text x="210" y="56">szigetelő dugó</text><line x1="140" y1="50" x2="206" y2="52" stroke="#777"/>
  <text x="210" y="160" fill="#c0392b">fémlemezkék</text><line x1="146" y1="158" x2="206" y2="156" stroke="#777"/><text x="210" y="120">üvegdoboz</text><line x1="200" y1="116" x2="206" y2="116" stroke="#777"/></svg>` },
      jegyezd: ["Vezetőben szabad töltéshordozók vannak (fémekben szabad elektronok), szigetelőben nincsenek.", "Elektromozás: dörzsöléssel, érintéssel, megosztással.", "Az elektroszkóp lemezkéi azonos töltés miatt szétnyílnak."],
      kiserletezok: ["vezetoteszt", "elektrizalas"],
      kiserletek: [{ cim: "Az elektroszkóp", kerdes: "Mi történik a lemezkékkel érintéskor, közelítéskor és földeléskor?", eszkozok: ["elektroszkóp", "műanyag rúd", "gyapjú", "üvegrúd", "selyem"],
        menet: ["Dörzsöld meg a műanyag rudat, és érintsd az elektroszkóp gömbjéhez.", "Süsd ki az elektroszkópot (érintsd meg a gömböt az ujjaddal).", "Most csak közelítsd a feltöltött rudat a gömbhöz, majd vedd el.", "Töltsd fel újra, és közelíts hozzá egy ellentétes töltésű üvegrudat."],
        figyeld: ["Mit csinálnak a lemezkék az egyes esetekben?"],
        kovetkeztetes: "Érintéskor a lemezkék töltést kapnak és nyitva maradnak; megosztáskor csak a rúd jelenlétében nyílnak szét; földeléskor (ujjunkkal) összecsukódnak.", forras: TK8 + ", 43. o." }],
      teszt: { cim: "Vezetők, szigetelők, elektroszkóp", kerdesek: [
        q("Melyik szigetelő?", ["desztillált víz", "sós víz", "grafit", "réz"], 0),
        q("Miért nem elektromozható dörzsöléssel a kézben tartott fém?", ["a töltés a testünkön át a földbe távozik", "mert a fém nem tud elektront leadni", "mert a fém szigetelő", "mert túl nehéz"], 0),
        q("Mi történik az elektroszkóp lemezkéivel, ha megérintjük a gömbjét egy töltött rúddal?", ["szétnyílnak", "összecsukódnak", "nem mozdulnak", "megolvadnak"], 0),
        q("Megosztáskor a töltött rudat …", ["csak közelítjük", "hozzáérintjük", "megdörzsöljük", "földeljük"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 24 */
    {
      n: 24, cim: "A villám, védekezés ellene; az elektromos áram fogalma",
      tanterv: "A villám. Alkalmazások a természetben és a technikában. Az elektromos áram",
      cel: ["elmagyarázni, hogyan keletkezik a villám", "felsorolni a villám elleni védekezés szabályait", "megfogalmazni az elektromos áram fogalmát"],
      szoveg: `## A villám

A viharfelhőben a feláramló levegő jégszemeket és vízcseppeket sodor, ezek dörzsölődnek – a felhő egyes részei így elektromos töltésre tesznek szert (alul többnyire negatív). Ha a felhő és a föld (vagy két felhő) között elég nagy a töltéskülönbség, a levegőben hatalmas szikra keletkezik: a **villám**. Ha a kisülés a felhő és a föld között jön létre, **villámcsapásról** beszélünk.

A levegő a villám útjában kb. 30 000 °C-ra hevül és hirtelen kitágul – ez a **dörgés**. A villanás és a dörgés között eltelt 3 s kb. 1 km távolságot jelent.

## Védekezés villámlás ellen

- A **villámhárító** (Benjamin Franklin) hegyes fémrúd, amely vastag vezetékkel a földhöz kapcsolódik: a villám rajta keresztül ártalmatlanul a földbe jut.
- Viharban **ne állj magányos fa alá**, ne tarts magasba hegyes fémtárgyat (esernyő, horgászbot); húzódj épületbe, és a vihar után még fél óráig maradj bent.
- Az **autó belseje biztonságos:** a fém karosszéria **Faraday-kalitkaként** véd, a töltés a külső felületén marad. Ugyanez védi a villámcsapás érte repülőgépek utasait is.

:::tudd Figyelem!
Franklin 1752-ben sárkányeregetéssel bizonyította, hogy a villám elektromos jelenség – **soha ne próbálj ki hasonlót**, életveszélyes!
:::

## Az elektromos áram

:::def Az elektromos áram
Az **elektromos áram** a töltéshordozók **rendezett mozgása**. Fémekben a szabad elektronok rendezett mozgása.
:::

A fémben az elektronok amúgy is össze-vissza mozognak (hőmozgás). Áramról akkor beszélünk, ha közben **egy irányba is sodródnak**, mint a víz a folyóban. A villám nagyon rövid ideig tartó, nagyon erős áram. Tartós áramot **áramforrás** (elem, akkumulátor, generátor) segítségével tarthatunk fenn.`,
      jegyezd: ["A villám elektromos kisülés felhő és felhő vagy felhő és föld között.", "Villámhárító, Faraday-kalitka (autó); viharban ne állj magányos fa alá.", "Az elektromos áram a töltéshordozók rendezett mozgása."],
      kiserletek: [{ cim: "Szikrák a sötétben", kerdes: "Láthatók-e az elektromos kisülések?", eszkozok: ["műanyag vonalzó vagy lufi", "gyapjúpulóver", "elsötétített szoba"],
        menet: ["Sötét szobában dörzsöld meg erősen a vonalzót a gyapjúval.", "Közelítsd az ujjadat a vonalzóhoz. Vedd le lassan a gyapjúpulóvert."],
        figyeld: ["Mit látsz és hallasz?"],
        kovetkeztetes: "Apró szikrák és pattogás: kicsiben ugyanaz történik, mint a villámnál – a felgyűlt töltések a levegőn át kisülnek." }],
      teszt: { cim: "Villám, elektromos áram", kerdesek: [
        q("Miért biztonságos viharban az autó belseje?", ["a fém karosszéria Faraday-kalitka", "mert gumi a kereke", "mert zárt az ablak", "mert mozog"], 0),
        q("Hogyan véd a villámhárító?", ["a villámot a földbe vezeti", "elnyeli a villámot", "eltaszítja a felhőt", "szigetel"], 0),
        q("Mi az elektromos áram?", ["a töltéshordozók rendezett mozgása", "a töltések nyugalma", "az elektronok hőmozgása", "a protonok áramlása a fémben"], 0),
        q("9 s telt el a villanás és a dörgés között. Milyen messze csapott le a villám?", ["kb. 3 km", "kb. 9 km", "kb. 1 km", "kb. 300 m"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 25 */
    {
      n: 25, cim: "Az egyszerű áramkör; kapcsolási rajz; áramforrások",
      tanterv: "Elektromos áramkörök. Egy áramkör összetevői. Áramforrások",
      cel: ["felsorolni az egyszerű áramkör részeit", "lerajzolni egy áramkör kapcsolási rajzát egyezményes jelekkel", "megadni az áram egyezményes irányát", "csoportosítani az áramforrásokat"],
      szoveg: `## Az egyszerű áramkör

:::def Az egyszerű áramkör
Az **egyszerű áramkör** részei: **áramforrás** (elem), **fogyasztó** (izzó, motor), **kapcsoló** és **összekötő vezetékek**.
:::

Az izzó csak **zárt** áramkörben világít. Nyitott kapcsolónál nem folyik áram.

## A kapcsolási rajz

A kapcsolási rajzon az áramkör elemeit **egyezményes jelekkel** ábrázoljuk, a vezetékeket egyenes vonalakkal, derékszögben.

[[abra:jelek]]

Az elem jelében a **hosszabb, vékonyabb** vonal a **+** sarok, a **rövidebb, vastagabb** a **−**.

## Az áram iránya

:::def Az áram egyezményes iránya
Az áram egyezményes iránya a **külső áramkörben** az áramforrás **pozitív** sarkától a **negatív** felé mutat. (Az elektronok ezzel ellentétesen mozognak.)
:::

Az irányt Franklin idejében választották, amikor még nem tudták, mi mozog a vezetékben; később kiderült, hogy az elektronok épp fordítva haladnak – de a megállapodás megmaradt.

:::tudd Lassú elektronok, gyors áram
Az elektronok a vezetékben nagyon lassan, kb. **1 cm/s** sebességgel sodródnak – mégis a kapcsoló felkattintásakor az izzó azonnal világít, mert a „lökés” közel **fénysebességgel** terjed végig a vezetékben.
:::

## Áramforrások

Az áramforrások **nem termelnek** energiát, hanem más energiát alakítanak át elektromos energiává:

- **galvánelemek és akkumulátorok:** kémiai energia → elektromos energia;
- **dinamók, generátorok:** mechanikai energia → elektromos energia;
- **napelemek:** fényenergia → elektromos energia.

Az első elemet **Alessandro Volta** készítette 1799-ben: réz- és cinkkorongok között sós vízzel átitatott papír.`,
      abrak: { jelek: `<svg viewBox="0 0 460 170" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11" text-anchor="middle" style="max-width:460px">
  <g stroke="#111" stroke-width="2" fill="none">
    <line x1="20" y1="40" x2="48" y2="40"/><line x1="48" y1="24" x2="48" y2="56"/><line x1="56" y1="32" x2="56" y2="48" stroke-width="4"/><line x1="56" y1="40" x2="84" y2="40"/>
    <line x1="130" y1="40" x2="148" y2="40"/><circle cx="160" cy="40" r="12"/><line x1="152" y1="32" x2="168" y2="48"/><line x1="168" y1="32" x2="152" y2="48"/><line x1="172" y1="40" x2="190" y2="40"/>
    <line x1="240" y1="40" x2="258" y2="40"/><line x1="258" y1="40" x2="284" y2="28"/><line x1="290" y1="40" x2="308" y2="40"/>
    <line x1="350" y1="40" x2="420" y2="40"/>
    <line x1="20" y1="120" x2="40" y2="120"/><circle cx="52" cy="120" r="12"/><line x1="64" y1="120" x2="84" y2="120"/>
    <line x1="130" y1="120" x2="146" y2="120"/><rect x="146" y="113" width="28" height="14"/><line x1="174" y1="120" x2="190" y2="120"/>
    <line x1="240" y1="120" x2="260" y2="120"/><circle cx="272" cy="120" r="12"/><line x1="284" y1="120" x2="304" y2="120"/>
    <line x1="350" y1="120" x2="370" y2="120"/><circle cx="382" cy="120" r="12"/><line x1="394" y1="120" x2="414" y2="120"/></g>
  <g fill="#111"><circle cx="258" cy="40" r="2.5"/><circle cx="290" cy="40" r="2.5"/><circle cx="372" cy="40" r="2.5"/><circle cx="398" cy="40" r="2.5"/></g>
  <text x="44" y="20">+  −</text><text x="52" y="124" font-weight="700">M</text><text x="272" y="124" font-weight="700">A</text><text x="382" y="124" font-weight="700">V</text>
  <text x="52" y="78">elem</text><text x="160" y="78">izzó</text><text x="274" y="78">nyitott kapcsoló</text><text x="385" y="78">zárt kapcsoló</text>
  <text x="52" y="152">motor</text><text x="160" y="152">ellenállás</text><text x="272" y="152">ampermérő</text><text x="382" y="152">voltmérő</text></svg>` },
      jegyezd: ["Egyszerű áramkör: áramforrás, fogyasztó, kapcsoló, vezetékek; csak zárt áramkörben folyik áram.", "Az áram egyezményes iránya a külső körben + → −.", "Az áramforrás más energiát alakít elektromos energiává."],
      magyarazat: "aramkor",
      kiserletezok: ["aramkor", "vezetoteszt"],
      kiserletek: [{ cim: "Mi vezeti az áramot?", kerdes: "Melyik anyag zárja az áramkört?", eszkozok: ["izzó foglalattal", "elem", "vezetékek", "gémkapocs", "fogpiszkáló", "ceruzabél", "üvegdarab", "papír", "desztillált víz, csapvíz, sós víz"],
        menet: ["Kapcsold össze az izzót az elemmel, és ellenőrizd, hogy világít.", "A vezetékek szabad végei közé sorban iktasd be a tárgyakat.", "Merítsd a vezetékvégeket (egymástól távol!) a háromféle vízbe – a folyadékhoz kézzel ne nyúlj!"],
        figyeld: ["Mikor világít az izzó?"],
        kovetkeztetes: "A fémek, a grafit és az ásványi sókat tartalmazó víz **vezető**; a fa, az üveg, a papír és a desztillált víz **szigetelő** – megszakítja az áramkört.", forras: TK8 + ", 54–55. o." }],
      teszt: { cim: "Az egyszerű áramkör", kerdesek: [
        q("Mikor világít az izzó?", ["ha zárt az áramkör", "ha nyitott a kapcsoló", "ha nincs elem", "mindig"], 0),
        q("Az elem jelében melyik vonal a + sarok?", ["a hosszabb, vékonyabb", "a rövidebb, vastagabb", "mindegy", "egyik sem"], 0),
        q("Merre mutat az áram egyezményes iránya a külső körben?", ["+ sarktól a − felé", "− sarktól a + felé", "mindkét irányba", "nincs iránya"], 0),
        q("Milyen energiát alakít elektromos energiává a napelem?", ["fényenergiát", "kémiai energiát", "mechanikai energiát", "hőt"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 26 */
    {
      n: 26, cim: "Az elektromotoros feszültség és a feszültség",
      tanterv: "Az elektromos feszültség. Az elektromotoros feszültség",
      cel: ["megfogalmazni az elektromotoros feszültség és a feszültség fogalmát", "számolni az E = W / q összefüggéssel", "tudni, hogyan kötjük be a voltmérőt"],
      szoveg: `## Az áramforrás munkát végez

A vezetékben mozgó elektronok ütköznek a fém atomjaival, és lelassulnak. Az áramforrás úgy működik, mint egy **szivattyú**: munkát végez, hogy a töltéseket újra és újra körbe mozgassa az áramkörben.

:::def Elektromotoros feszültség
Az áramforrás **elektromotoros feszültsége** (E) az áramforrás által a töltés mozgatására a **teljes áramkörben** végzett munka és a szállított töltés hányadosa.
:::

:::def Képlet
**E = W / q**   [E]SI = **V (volt)**   **1 V = 1 J / 1 C**
:::

**1 volt** annak az áramforrásnak az elektromotoros feszültsége, amely 1 J munkát végez, miközben 1 C töltés végighalad az egész áramkörön. Az egység Alessandro Volta nevét viseli.

:::def Feszültség
Két pont közötti **feszültség** (U) megmutatja, mennyi munkát végez az elektromos tér, amíg 1 C töltést az egyik pontból a másikba szállít: **U = W / q**.
:::

### Egy hasonlat

Képzelj el egy **vízkört szivattyúval**: a szivattyú (az elem) „felemeli” a vizet (a töltéseket), a víz lefelé folyva hajtja a vízikereket (az izzót), és közben leadja az energiáját. A feszültség a „szintkülönbség”: mennyi energiát kap, illetve ad le 1 C töltés. **1,5 V** azt jelenti, hogy minden coulomb **1,5 J** energiát kap.

## A feszültség mérése

A feszültséget **voltmérővel** mérjük, amelyet a mérendő áramköri résszel **párhuzamosan** kapcsolunk (a voltmérő két pontot hasonlít össze).

| Áramforrás | Feszültség |
| ceruzaelem (AA, AAA) | 1,5 V |
| laposelem | 4,5 V |
| autó akkumulátora | 12 V |
| hálózati konnektor | 230 V |
| villám | akár 10⁸–10⁹ V |`,
      jegyezd: ["E = W / q; 1 V = 1 J / 1 C.", "U = W / q – két pont közötti feszültség.", "A voltmérőt párhuzamosan kötjük."],
      kiserletezok: ["aramkor"],
      gyakorlo: ["feszultseg-munka"],
      kidolgozott: [{ cim: "ceruzaelem", feladat: "Egy elem 1,5 V elektromotoros feszültségű. Mennyi munkát végez, amíg 2 C töltést mozgat körbe?", megoldas: "W = E · q = 1,5 V · 2 C = **3 J**." }],
      kiserletek: [{ cim: "Feszültségmérés", kerdes: "Mekkora feszültség van az elem és az izzó sarkain?", eszkozok: ["izzó", "1, 2, 3 db ceruzaelem", "vezetékek", "kapcsoló", "voltmérő vagy multiméter"],
        menet: ["Állítsd össze az áramkört egy elemmel, és kösd a voltmérőt párhuzamosan az izzóval.", "Mérd meg az elem sarkai közötti feszültséget is.", "Ismételd meg két, majd három sorba kötött elemmel."],
        figyeld: ["Hogyan változik az izzó fénye és a mért feszültség?"],
        kovetkeztetes: "Több sorba kötött elemmel nagyobb a feszültség, és erősebben világít az izzó. A voltmérőt mindig **párhuzamosan** kötjük.", forras: TK8 + ", 58. o." }],
      teszt: { cim: "Feszültség", kerdesek: [
        q("Mi a feszültség mértékegysége?", ["volt (V)", "amper (A)", "coulomb (C)", "joule (J)"], 0),
        q("Hogyan kötjük be a voltmérőt?", ["párhuzamosan", "sorosan", "mindegy", "az elem helyére"], 0),
        q("Egy 4,5 V-os laposelem 2 C töltést mozgat körbe. Mennyi munkát végez?", ["9 J", "2,25 J", "6,5 J", "4,5 J"], 0),
        q("Mit jelent az, hogy egy elem 1,5 V-os?", ["minden coulomb 1,5 J energiát kap", "1,5 A áramot ad", "1,5 C töltése van", "1,5 óráig működik"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 27 */
    {
      n: 27, cim: "Az áramerősség: I = q / Δt",
      tanterv: "Az elektromos áram erőssége",
      cel: ["megfogalmazni az áramerősség fogalmát", "számolni az I = q / Δt összefüggéssel, átváltani mA-be", "tudni, hogyan kötjük be az ampermérőt"],
      szoveg: `## Mennyi áram halad át a vezetőn?

Ha egy vezető két pontja közé feszültséget kapcsolunk, a szabad elektronok rendezetten mozogni kezdenek. Egy Δt idő alatt n elektron halad át a vezető keresztmetszetén, és ezek q = n · e töltést szállítanak.

:::def Az áramerősség
Az **áramerősség** (I) megmutatja, mennyi töltés halad át a vezető keresztmetszetén **egységnyi idő** alatt.
:::

:::def Képlet
**I = q / Δt**   [I]SI = **A (amper)**   **1 A = 1 C / 1 s**
:::

Az amper az SI egyik **alapegysége**. Kisebb egység: **1 mA (milliamper) = 0,001 A**.

### Egy hasonlat

Az áramerősség olyan, mint a folyó **vízhozama**: hány liter víz folyik át másodpercenként a híd alatt – itt: hány coulomb a vezeték keresztmetszetén.

## Az áramerősség mérése

Az áramerősséget **ampermérővel** mérjük, amelyet **sorosan** kapcsolunk az áramkörbe – ugyanannak az áramnak kell átfolynia rajta, amit mérünk (mint a csőbe épített vízórán).

:::tudd Vigyázat!
Az ampermérőt **soha ne kösd közvetlenül az elem sarkaira** – az rövidzár, a műszer és az elem is tönkremehet!
:::`,
      jegyezd: ["I = q / Δt; 1 A = 1 C / 1 s; 1 mA = 0,001 A.", "Az ampermérőt sorosan kötjük."],
      kiserletezok: ["aramkor"],
      gyakorlo: ["aramerosseg"],
      kidolgozott: [
        { cim: "100 mA", feladat: "Egy vezető keresztmetszetén 5 s alatt 0,5 C töltés halad át. Mekkora az áramerősség?", megoldas: "I = q / Δt = 0,5 C : 5 s = 0,1 A = **100 mA**." },
        { cim: "töltés", feladat: "Mennyi töltés halad át 10 s alatt 2 A erősségű áramnál?", megoldas: "q = I · Δt = 2 A · 10 s = **20 C**." },
        { cim: "villám", feladat: "Egy villám 0,002 s-ig tart, és 40 C töltést szállít. Mekkora az áramerősség?", megoldas: "I = q / Δt = 40 C : 0,002 s = **20 000 A**." },
      ],
      teszt: { cim: "Áramerősség", kerdesek: [
        q("Mi az áramerősség mértékegysége?", ["amper (A)", "volt (V)", "coulomb (C)", "watt (W)"], 0),
        q("Hogyan kötjük be az ampermérőt?", ["sorosan", "párhuzamosan", "az elem sarkaira", "mindegy"], 0),
        q("Hány mA 0,25 A?", ["250 mA", "25 mA", "2,5 mA", "2500 mA"], 0),
        q("10 s alatt 3 C töltés halad át. Mekkora az áramerősség?", ["0,3 A", "30 A", "3 A", "13 A"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 28 */
    {
      n: 28, cim: "Áramerősség és feszültség mérése (laborgyakorlat)",
      tipus: "kísérlet",
      tanterv: "Az elektromos áram erősségének és az elektromos feszültségeknek a mérése",
      cel: ["helyesen bekötni az ampermérőt és a voltmérőt", "megmérni egy izzó áramerősségét különböző feszültségeken, és grafikont készíteni"],
      szoveg: `## Ampermérő és voltmérő

| | Ampermérő | Voltmérő |
| mit mér? | áramerősséget (A) | feszültséget (V) |
| hogyan kötjük? | **sorosan** a fogyasztóval | **párhuzamosan** a fogyasztóval |
| figyelem! | soha ne kösd közvetlenül az elem sarkaira! | az elem sarkaira kötve E-t mutatja |

A **multiméter** több mérőműszert tartalmaz (feszültség-, áram-, ellenállásmérő): méréskor előbb a megfelelő **funkciót** és **méréshatárt** választjuk ki.

## 1. mérés – ugyanakkora-e az áram mindenhol?

Ha egy egyszerű áramkörben az ampermérőt különböző helyekre iktatjuk be (az izzó előtt, után, az elem mellett), mindig **ugyanazt** az értéket mutatja.

:::tudd Következtetés
Az egyszerű áramkörben az áramerősség **minden helyen ugyanakkora**. Az áram nem „fogy el” az izzóban: ugyanannyi töltés megy be, mint amennyi kijön – csak az energia alakul át fénnyé és hővé.
:::

## 2. mérés – az izzó áram–feszültség grafikonja

Növeljük lépésenként a feszültséget, és minden lépésben olvassuk le az ampermérőt és a voltmérőt. Az értékeket táblázatba írjuk, és ábrázoljuk az **I(U) grafikont**. (Ha nincs tápegység: 1, 2, 3 sorba kötött ceruzaelemmel – 1,5 V, 3 V, 4,5 V – három mérési pont is felvehető.)

Az izzó grafikonja nem egyenes, hanem kissé elgörbül: a melegedő izzószál rosszabbul vezet – ez az **ellenállás**, a III. modul első órájának témája.`,
      jegyezd: ["Ampermérő: sorosan; voltmérő: párhuzamosan.", "Egyszerű áramkörben az áramerősség mindenhol ugyanakkora."],
      kiserletezok: ["aramkor"],
      kiserletek: [
        { cim: "Az áramerősség mérése több helyen", kerdes: "Ugyanakkora-e az áramerősség az áramkör minden pontján?", eszkozok: ["izzó", "elem", "vezetékek", "kapcsoló", "ampermérő (vagy multiméter)"],
          menet: ["Állítsd össze az elemből, kapcsolóból és izzóból álló áramkört.", "Iktasd be sorosan az ampermérőt az izzó elé, és olvasd le.", "Tedd át az izzó mögé, majd az elem mellé, és olvasd le újra."],
          figyeld: ["Változik-e a mért érték?"],
          kovetkeztetes: "Az egyszerű áramkörben az áramerősség **minden helyen ugyanakkora**.", forras: TK8 + ", 58–59. o." },
        { cim: "Az izzó I(U) grafikonja", kerdes: "Hogyan függ az izzón átfolyó áram a feszültségtől?", eszkozok: ["izzó", "változtatható feszültségű tápegység vagy 1–3 ceruzaelem", "ampermérő", "voltmérő", "vezetékek", "milliméterpapír"],
          menet: ["Kösd az ampermérőt sorosan, a voltmérőt párhuzamosan az izzóval.", "Növeld lépésenként a feszültséget, és írd táblázatba az U és az I értékét.", "Ábrázold az I(U) grafikont."],
          figyeld: ["Egyenes-e a grafikon?"],
          kovetkeztetes: "Nagyobb feszültségen nagyobb az áramerősség. Az izzó grafikonja kissé elgörbül, mert a melegedő izzószál rosszabbul vezet (ellenállás – III. modul)." },
      ],
      teszt: { cim: "Mérés laborban", kerdesek: [
        q("Az ampermérőt az izzó előtt és után is bekötjük. Mit mutat?", ["mindkét helyen ugyanannyit", "előtte többet", "utána többet", "utána nullát"], 0),
        q("Mit mér a voltmérő, ha közvetlenül az elem sarkaira kötjük?", ["az elem elektromotoros feszültségét", "az áramerősséget", "semmit", "az ellenállást"], 0),
        q("Mit kell beállítani a multiméteren mérés előtt?", ["a funkciót és a méréshatárt", "csak a színét", "semmit", "a hőmérsékletet"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 29 */
    {
      n: 29, cim: "Ismétlés: halmazállapot-változások és áramkörök",
      tipus: "ismétlés",
      tanterv: "Összefoglalás",
      szoveg: `## A modul képletei

| Mennyiség | Képlet | Mértékegység |
| olvadáshő / párolgáshő | Q = m · λ (λp) | J; λ: J/kg |
| fűtőérték | Q = m · q | J; q: J/kg |
| elemi töltés | q = n · e, e = 1,6 · 10⁻¹⁹ C | C |
| Coulomb-erő | F = k · q₁ · q₂ / r² | N |
| feszültség | U = W / q (E = W / q) | V |
| áramerősség | I = q / Δt | A |

## Ellenőrizd magad!

- Melyik halmazállapot-változásnál marad állandó a hőmérséklet? Miért?
- Mitől függ a párolgás sebessége? Miért hűt a párolgás?
- Hogyan változik a Coulomb-erő, ha a távolság kétszeresére nő?
- Mi a különbség a vezető és a szigetelő között?
- Hogyan kötjük be az ampermérőt és a voltmérőt?

Gyakorláshoz a **Feladatok** fülön a feladatlap F–I részéből a még meg nem oldott feladatokat találod.`,
      gyakorlo: ["olvadasho", "parolgasho", "futoertek", "elemi-toltes", "coulomb", "aramerosseg", "feszultseg-munka"],
      teszt: { cim: "Összefoglaló: II. modul", kerdesek: [
        q("Mennyi hő kell 0,5 kg 0 °C-os jég megolvasztásához? (λ = 330 000 J/kg)", ["165 kJ", "660 kJ", "330 kJ", "16,5 kJ"], 0),
        q("Miért úszik a jég a vízen?", ["kisebb a sűrűsége", "nagyobb a sűrűsége", "hidegebb", "könnyebb a molekulája"], 0),
        q("Mi megy át dörzsöléskor?", ["elektronok", "protonok", "neutronok", "ionok"], 0),
        q("A távolság háromszorosára nő. Mi történik a Coulomb-erővel?", ["kilencedére csökken", "harmadára csökken", "háromszorosára nő", "nem változik"], 0),
        q("Hogyan kötjük be a voltmérőt?", ["párhuzamosan", "sorosan", "mindegy", "rövidzárban"], 0),
        q("20 s alatt 0,4 C töltés halad át. Mekkora az áramerősség?", ["20 mA", "8 A", "0,2 A", "50 mA"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 30 */
    {
      n: 30, cim: "Projektbemutatók",
      tipus: "értékelés",
      tanterv: "Értékelés: projekt",
      szoveg: `## Projektbemutatók

Ezen az órán bemutatjátok a modul egyéni projektjét, amely a 15–28. órák anyagára épül (halmazállapot-változások, fűtőanyagok, elektrosztatika, az egyszerű áramkör).

A projekt részleteit külön anyag tartalmazza. Ha a bemutatók nem férnek bele, a téli szünet utáni első órán folytathatók.`,
      feladatMegj: "Ezen az órán projektbemutatók vannak.",
    },
  ],
};
