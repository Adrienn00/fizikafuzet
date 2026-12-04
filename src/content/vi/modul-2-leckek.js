/**
 * VI. osztály · II. modul – a leckék SZÖVEGE és KÍSÉRLETEI (15–30. óra).
 * ----------------------------------------------------------------------
 * Alap: a tanárnő régi Fizikafüzetének szövege (változatlanul vagy minimálisan igazítva).
 * Kiegészítés: a hivatalos VI. osztályos tankönyv (a Nevelési Minisztérium tulajdona, jóváhagyva a
 * 2023-as miniszteri rendelettel; Garabet–Constantineanu–Alexandru, Litera 2023, magyar kiadás) és a
 * tanterv (OM 3393/2017) ajánlott tevékenységei alapján – SAJÁT MEGFOGALMAZÁSBAN, saját példákkal.
 * A „forras” mező a kísérleteknél megmondja, honnan való a kísérlet (a tanárnő ellenőrizheti).
 *
 * A többi lecke-adat (fülek, feladatok, teszt, ábrák) a modul-2.js-ben van; a kettőt ott fésüljük össze.
 */
const TK = "VI. osztályos fizika tankönyv (Minisztérium, Litera 2023)";

export default {
  15: {
    tanterv: "Test. Mozgó test. Viszonyítási test. Vonatkoztatási rendszer",
    cel: ["megkülönböztetni a mozgó testet és a viszonyítási testet", "megadni egy test helyzetét egy, két vagy három adattal (koordinátával)", "megmondani, miből áll a vonatkoztatási rendszer"],
    szoveg: `## A test helyzete

Egy test **helyzete** megmutatja, hogy a test hol található a térben. A helyzetet mindig egy másik testhez viszonyítva adjuk meg.

:::def Meghatározás
**Viszonyítási testnek** nevezzük azt a testet, amelyhez képest egy másik test helyzetét megadjuk.

**Mozgó testnek** nevezzük azt a testet, amely a viszonyítási testhez képest változtatja a helyzetét.
:::

A pontos helyzet megadásához három dolgot kell megadnunk:

- 1) a **viszonyítási testet** (mihez képest?),
- 2) az **irányt** (merre?),
- 3) a **távolságot** (milyen messze?).

*Példa:* „A lámpa a kanapé fölött másfél méterre függ.” Viszonyítási test: a kanapé; irány: fölötte; távolság: 1,5 m.

## Hány adat kell a helyzethez?

Attól függ, merre mozoghat a test:

| A test mozgása | Hány tengely kell? | Példa |
| egy egyenes mentén | **egy** tengely (Ox) – **egy** szám | gyöngy egy kifeszített damilon, vonat a sínen |
| egy síkban (lapon) | **két** tengely (xOy) – **két** szám | pénzérme az asztallapon, sakkfigura a táblán |
| a térben | **három** tengely (Oxyz) – **három** szám | méh a szobában, hal az akváriumban |

A tengelyeken mért távolságokat (x, y, z) a test **koordinátáinak** nevezzük.

## A vonatkoztatási rendszer

Egy pont helyzetét a síkban két, egymásra merőleges egyenes (tengely) segítségével adhatjuk meg. A két tengely közös pontja az **origó (O)**, a kezdőpont. A pont két távolságát a tengelyektől a pont **koordinátáinak** nevezzük.

[[abra:abra1]]

> 1. ábra – A P(3, 2) pont 3 cm-re van az y tengelytől és 2 cm-re az x tengelytől.

:::tanar Tanárnak – így magyarázd
A koordinátákat így olvasd le: az első szám azt mondja meg, hány cm-t megyünk az origótól jobbra (x), a második, hány cm-t felfelé (y). Hasonlat: a mozijegy (sor és szék) vagy a torpedójáték (B5). Két szám kell, mert a síkban két irányban kell megmondani a helyet.
:::

:::def Meghatározás
**Vonatkoztatási rendszer** = viszonyítási test + hozzá rögzített koordinátarendszer (tengelyek) + időmérő eszköz (óra, stopper).
:::

:::tanar Tanárnak – így magyarázd
Az óra azért kell bele, mert a mozgásnál nemcsak az számít, hol van a test, hanem az is, hogy mikor van ott.
:::

:::erdekes Gondolkodj!
Haladhatsz úgy, hogy közben nem mozogsz? És maradhatsz egy helyben úgy, hogy közben mozogsz? (Gondolj arra, hogy a buszon ülsz!) A következő órán kiderül.
:::

:::tanar Tanárnak
A tankönyv koordinátarendszeres feladatát (pontok berajzolása) érdemes itt közösen megoldani. A tankönyv páros írásfeladata („A mérkőzés” – helyzet, pálya, viszonyítási pont, nyugalom, elmozdult szavakkal) jó bevezető.
:::`,
    jegyezd: ["A helyzetet mindig egy viszonyítási testhez képest adjuk meg: mihez képest, merre, milyen messze.", "Egyenes mentén 1, síkban 2, térben 3 koordináta kell.", "Vonatkoztatási rendszer = viszonyítási test + tengelyek + óra."],
    kiserletek: [],
  },

  16: {
    tanterv: "Mozgás és nyugalom. Pálya",
    cel: ["eldönteni, hogy egy test mozog-e vagy nyugalomban van egy másik testhez képest", "megérteni, miért viszonylagos a mozgás és a nyugalom", "felismerni a pálya alakját (egyenes, kör, ellipszis, görbe)"],
    szoveg: `:::def Meghatározás
Egy test **mozog** egy vonatkoztatási testhez képest, ha hozzá képest változtatja a helyzetét. Ha a helyzete nem változik, akkor **nyugalomban** van.

A mozgás és a nyugalom **viszonylagos** (relatív) fogalmak: ugyanaz a test egyszerre lehet mozgásban az egyik testhez képest, és nyugalomban egy másikhoz képest.
:::

*Példa:* a vonatban ülő utas a vonathoz képest nyugalomban van, a sínekhez (a Földhöz) képest viszont mozog.

Ezért mindig meg kell mondani, hogy **mihez képest** mozog vagy nyugszik egy test.

## Honnan tudjuk, hogy egy test mozog?

Megmérjük a helyzetét (koordinátáját) **különböző időpontokban**. Két játékautó adatai:

| t (s) | 0 | 1 | 2 | 3 | 4 |
| x – piros autó (m) | 2 | 2 | 2 | 2 | 2 |
| x – kék autó (m) | 0 | 1,5 | 3 | 4,5 | 6 |

A piros autó koordinátája nem változik: a viszonyítási testhez képest **nyugalomban** van. A kék autó koordinátája változik: **mozog**.

:::tanar Tanárnak – így magyarázd
Hasonlat: ülsz a vonatban, a mellettetek álló vonat elindul, és egy pillanatig azt hiszed, te mozogsz. A mozgást mindig valamihez viszonyítva látjuk. A vonaton sétáló kalauz a vonathoz képest lassan, a sínekhez képest gyorsan mozog.
:::

## A pálya

:::def Meghatározás
**Pályának** nevezzük azt a képzeletbeli vonalat, amelyet a mozgó test a mozgása során leír (egy vonatkoztatási rendszerhez képest).
:::

A pálya alakja szerint a mozgás lehet:

- **egyenes vonalú** – a pálya egyenes (pl. a leejtett kő, a lift);
- **körmozgás** – a pálya kör (pl. a körhinta ülése, az óramutató hegye);
- **ellipszis alakú** pályán mozgás – pl. a Föld a Nap körül (a pálya „lapított kör”);
- **görbe vonalú** – a pálya görbe (pl. az eldobott labda).

[[abra:abra1]]

> 2. ábra – Egyenes és görbe vonalú pálya

:::tanar Tanárnak – így magyarázd
A pálya az a „nyom”, amelyet a test hagyna, ha festék csöpögne belőle – pl. a repülő kondenzcsíkja az égen vagy a lábnyomok a hóban. A pálya is viszonylagos: a kerékpár szelepe a biciklishez képest kört ír le, a földhöz képest hullámos görbét.
:::

:::erdekes A pálya is viszonylagos
Milyen pályán mozog a repülőgép légcsavarjának hegye? **A légcsavarhoz képest** sehogy – nyugalomban van. **A repülőhöz képest** kört ír le. **A Földhöz képest** – miközben a repülő előrehalad – csavarvonalat, mint egy rugó menete.
:::`,
    jegyezd: ["Mozgás: a helyzet változik a viszonyítási testhez képest; nyugalom: nem változik.", "A mozgás, a nyugalom és a pálya alakja is viszonylagos – mindig meg kell mondani, mihez képest.", "Pálya szerint: egyenes vonalú, kör-, ellipszis- és görbe vonalú mozgás."],
    kiserletek: [],
  },

  17: {
    tanterv: "A megtett távolság. A mozgás időtartama",
    cel: ["kiszámítani a mozgás időtartamát az indulás és az érkezés időpontjából", "megkülönböztetni az elmozdulást és a megtett távolságot", "átváltani a hosszúság- és időegységeket"],
    szoveg: `:::def Meghatározás
A **megtett távolság** (út) a pálya azon részének hossza, amelyet a test a mozgás során befutott. Jele: **d**, mértékegysége az SI-ben a **méter (m)**.

A **mozgás időtartama** az indulás és az érkezés pillanata között eltelt idő. Jele: **Δt** (delta té), mértékegysége a **másodperc (s)**.
:::

$$ Δt = t<sub>érkezés</sub> − t<sub>indulás</sub> $$

:::tanar Tanárnak – így magyarázd
A Δ (delta) mindig változást, különbséget jelent: „a végső mínusz a kezdeti”. Az időpont (mikor? – 8:15) és az időtartam (meddig? – 25 perc) nem ugyanaz; a sebességhez az időtartam kell. Átváltásnál nagyobb egységből kisebbe szorzunk (km → m: · 1000; óra → s: · 3600).
:::

Hasznos átváltások:

| Távolság | Idő |
| 1 km = 1000 m | 1 perc (min) = 60 s |
| 1 m = 10 dm = 100 cm = 1000 mm | 1 óra (h) = 60 perc = 3600 s |

*Példa:* Egy busz 8 óra 15 perckor indul, és 8 óra 40 perckor érkezik. A mozgás időtartama: Δt = 8:40 − 8:15 = 25 perc = 25 · 60 s = 1500 s.

## Elmozdulás vagy megtett távolság?

Egy egyenes mentén mozgó test helyét a tengelyen mért **koordinátája** (x) adja meg.

:::def Meghatározás
Az egyenes vonalú mozgást végző test **elmozdulása** a végső és a kezdeti koordináta különbsége:
$$ Δx = x<sub>2</sub> − x<sub>1</sub> $$
:::

*Példa:* egy katica egy vonalzó mentén mászik. A 3 cm-es jeltől a 15 cm-es jelig halad, ott megfordul, és visszamászik a 9 cm-es jelig.

- Az elmozdulása: Δx = 9 cm − 3 cm = **6 cm**.
- A megtett távolság: előre 12 cm, vissza 6 cm, összesen d = 12 cm + 6 cm = **18 cm**.

Az elmozdulás és a megtett távolság **csak akkor egyenlő**, ha a test egyenes vonalon mozog, és közben **nem fordul vissza**. Ha a test visszaér a kiindulási pontba, az elmozdulása 0, pedig utat tett meg!

:::tudd Jó tudni!
A futópályán egy teljes kört lefutó atléta 400 m-t tesz meg, de az elmozdulása 0 – ugyanott áll meg, ahonnan elindult.
:::`,
    jegyezd: ["Δt = t(érkezés) − t(indulás); az időpont és az időtartam nem ugyanaz.", "Elmozdulás: Δx = x₂ − x₁. Megtett távolság: a pálya befutott hossza.", "A kettő csak akkor egyenlő, ha a test egyenesen halad, és nem fordul vissza."],
    kiserletek: [],
  },

  18: {
    tanterv: "Az átlagsebesség, mértékegységei. A sebesség jellemzői (irány, irányítás)",
    cel: ["kiszámítani az átlagsebességet: v = d / Δt", "átváltani m/s és km/h között (és más egységekből)", "megadni a sebesség jellemzőit: nagyság, irány, irányítás"],
    szoveg: `:::def Meghatározás
Az **átlagsebesség** megmutatja, hogy a test időegység alatt (pl. 1 másodperc alatt) átlagosan mekkora távolságot tesz meg. Jele: **v**. Az átlagsebesség a megtett távolság és a megtételéhez szükséges időtartam hányadosa – a mozgás **gyorsaságát** írja le.
:::

$$ v = d / Δt $$

:::tanar Tanárnak – így magyarázd
Az átlagsebesség megmutatja, mennyi utat tesz meg a test 1 másodperc alatt. Azért „átlag”, mert közben gyorsulhat, lassulhat, megállhat: azt mondja meg, mekkora állandó sebességgel tette volna meg ugyanazt az utat ugyanannyi idő alatt.
:::

Ebből kifejezhető: **d = v · Δt** és **Δt = d / v**.

Mértékegysége az SI-ben a **méter per másodperc (m/s)**. A közlekedésben a **kilométer per óra (km/h)** használatos.

$$ 1 m/s = 3,6 km/h $$

:::tanar Tanárnak – így magyarázd
Honnan a 3,6? 1 m/s azt jelenti, hogy 1 s alatt 1 m-t tesz meg; 1 óra = 3600 s alatt tehát 3600 m-t = 3,6 km-t. Ellenőrzés: a km/h-ban kifejezett szám mindig nagyobb.
:::

*Átváltási minta:* 54 km/h = 54 · 1000 m / 3600 s = 15 m/s. Röviden: km/h-ból m/s-ba **osztunk 3,6-tal**, m/s-ból km/h-ba **szorzunk 3,6-tal**.

## Bármilyen egységből

A sebesség egysége egy hosszúságegység osztva egy időegységgel. Átváltáskor **külön** váltjuk át a hosszúságot és **külön** az időt:

$$ 1,2 km/min = 1200 m / 60 s = 20 m/s $$

$$ 90 cm/min = 0,9 m / 60 s = 0,015 m/s $$

## Ha a mozgás nem egyenletes

Egy kisautó helyzetét 2 másodpercenként jegyeztük fel:

| t (s) | 0 | 2 | 4 | 6 | 8 |
| x (cm) | 0 | 10 | 30 | 30 | 50 |

- 0–2 s között: v = 10 cm / 2 s = 5 cm/s;
- 2–4 s között: v = 20 cm / 2 s = 10 cm/s;
- 4–6 s között: v = 0 – az autó **áll**;
- a teljes 8 s-ra: v = 50 cm / 8 s ≈ 6,3 cm/s.

Különböző időközökre **különböző** átlagsebességet kapunk – ezért mindig meg kell mondani, melyik szakaszra számoltunk.

## A sebesség jellemzői

A sebességet nem elég egy számmal megadni. Ha azt mondod: „3 m/s-mal dobom el a labdát”, még nem tudni, merre repül! A sebességnek három jellemzője van:

- **nagysága (értéke)** – pl. 3 m/s;
- **iránya** – az az egyenes, amely mentén a test halad (pl. vízszintes, függőleges);
- **irányítása** – a két lehetséges haladási mód közül melyik az egyenesen (pl. fölfelé vagy lefelé, jobbra vagy balra).

*Példa:* „A lift 1,5 m/s sebességgel **függőlegesen** (irány) **lefelé** (irányítás) halad.”

*Példa:* Egy kerékpáros 3 km-t 10 perc alatt tesz meg. d = 3000 m, Δt = 600 s, v = 3000 m / 600 s = **5 m/s** = 18 km/h.`,
    jegyezd: ["v = d / Δt; SI-egysége m/s; 1 m/s = 3,6 km/h.", "Átváltáskor a hosszúságot és az időt külön váltjuk át.", "A sebesség jellemzői: nagyság, irány, irányítás."],
    kiserletek: [
      {
        cim: "Mérd meg a saját átlagsebességedet!",
        kerdes: "Mekkora az átlagsebességed sétálva és kocogva?",
        eszkozok: ["mérőszalag (legalább 10 m)", "stopper (vagy telefon)", "kréta vagy két tárgy a táv kijelöléséhez", "füzet a táblázathoz"],
        menet: ["Az iskolaudvaron jelöljetek ki egy 20 m-es egyenes távot (mérőszalaggal mérjétek ki!).", "Egyikőtök végigsétál a távon, a társa stopperrel méri az időt (indulástól az érkezésig).", "Ismételjétek meg kocogva, majd háromszor mindkettőt – a mérést mindig ugyanaz mérje.", "Írjátok a táblázatba a mért időket, és számítsátok ki minden esetben: v = d / Δt."],
        figyeld: ["Mennyire térnek el egymástól az egyes mérések?", "Hányszor gyorsabb a kocogás a sétánál?", "Mi okozhatja a mérési hibát (a stopper indítása, a célvonal)?"],
        tablazat: { fej: ["Mérés", "d (m)", "Δt séta (s)", "v séta (m/s)", "Δt kocogás (s)", "v kocogás (m/s)"], sorok: 3 },
        kovetkeztetes: "A séta átlagsebessége általában **1–1,5 m/s** (kb. 4–5 km/h), a kocogásé **2,5–3,5 m/s**. A három mérés eredménye nem pontosan egyforma – ezért számítunk **átlagot**. A hibák fő oka, hogy a stoppert nem pontosan az indulás és az érkezés pillanatában nyomjuk meg.",
        forras: "Tanterv (OM 3393/2017), 1.1 és 1.3: hosszúság és idő mérése, sebesség kiszámítása mért adatokból",
      },
    ],
  },

  19: {
    tanterv: "Az egyenes vonalú egyenletes mozgás",
    cel: ["felismerni az egyenes vonalú egyenletes mozgást", "mérésekkel eldönteni, hogy egy mozgás egyenletes-e", "megkülönböztetni az egyenletes, a gyorsuló és a lassuló mozgást"],
    szoveg: `:::def Meghatározás
Egy test **egyenes vonalú egyenletes mozgást** végez, ha a pályája egyenes, és egyenlő időközök alatt egyenlő távolságokat tesz meg. Ilyenkor a sebessége **állandó** – vagyis a test egyenes pályán, állandó sebességgel mozog.
:::

Egyenletes mozgásnál a megtett távolság egyenesen arányos az eltelt idővel: kétszer annyi idő alatt kétszer akkora utat tesz meg a test.

:::tanar Tanárnak – így magyarázd
A hétköznapokban szinte semmi sem mozog teljesen egyenletesen, de jó közelítés a tempomattal haladó autó, a mozgólépcső vagy a futószalag. Az egyenletességet úgy ellenőrizzük, hogy egyenlő időközönként megnézzük, mennyit haladt a test.
:::

## Hogyan ellenőrizzük?

Egyenlő időközönként feljegyezzük a test helyzetét, és minden szakaszra kiszámítjuk az átlagsebességet. Ha **minden szakaszon ugyanannyi** (a mérési hibán belül), a mozgás egyenletes.

| t (s) | 0 | 1 | 2 | 3 | 4 |
| x (cm) | 0 | 12 | 24 | 36 | 48 |

Minden másodpercben 12 cm-t halad: v = 12 cm/s állandó – a mozgás **egyenletes**.

A Kísérlet fülön két mérést is találsz: a tintacsepp útját az olajban és a leguruló golyó mozgását.

:::tudd Jó tudni!
Nem minden mozgás egyenletes. Ha a test egyenlő idők alatt **egyre nagyobb** utat tesz meg, **gyorsuló** mozgást végez (az induló autó, a lejtőn leguruló golyó). Ha **egyre kisebb** utat, **lassuló** mozgást végez (a fékező kerékpár, a gurulva megálló labda).

Mi okozza? Mindig egy **másik test hatása**: a motor hajtja az autót, a fék lassítja a kereket, a Föld vonzása gyorsítja a leeső követ. Erről a kölcsönhatásnál és az erőknél tanulunk.

A grafikonon: egyenletes mozgásnál a vonal **egyenes**; gyorsulásnál **egyre meredekebb**, lassulásnál **egyre laposabb** görbe.
:::`,
    jegyezd: ["Egyenes vonalú egyenletes mozgás: egyenes pálya, állandó sebesség – egyenlő idők alatt egyenlő utak.", "Gyorsuló mozgás: egyre nagyobb utak; lassuló: egyre kisebb utak egyenlő idők alatt."],
    kiserletek: [
      {
        cim: "Tintacsepp az olajban",
        kerdes: "Egyenletes-e a tintacsepp mozgása, amikor lassan lesüllyed az olajban?",
        eszkozok: ["magas mérőhenger (vagy hosszú, átlátszó cső)", "napraforgóolaj", "tinta (vagy ételfesték vízzel)", "fecskendő tűvel (vagy szemcseppentő)", "stopper (5–6 tanulónak egy-egy)"],
        menet: ["Töltsétek meg a mérőhengert olajjal. 5–6 fős csoportokban dolgozzatok.", "A fecskendő tűjét az olajba merítve óvatosan nyomjatok ki egy tintacseppet.", "Amikor a csepp eléri a mérőhenger 0-s (felső) jelét, mindenki elindítja a stopperét.", "Az első tanuló az 5 cm-es jelnél, a második a 10 cm-esnél… állítja meg a stoppert – amíg a csepp az utolsó beosztásig ér.", "Írjátok a mért adatokat a táblázatba, és számítsátok ki minden szakaszra a sebességet.", "Milliméterpapíron ábrázoljátok a csepp helyzetét az idő függvényében."],
        figyeld: ["Egyenlő utakat egyenlő idők alatt tesz meg a csepp?", "Milyen alakú lesz a grafikon?", "Mik a hibaforrások (a stopper megnyomása, a leolvasás)?"],
        tablazat: { fej: ["Sorsz.", "x (cm)", "t (s)", "v (cm/s)"], sorok: 6, megj: "Végül számítsátok ki a sebességek átlagát is." },
        kovetkeztetes: "A tintacsepp – miután elindult – **egyenlő utakat egyenlő idők alatt** tesz meg: a mozgása (jó közelítéssel) **egyenes vonalú egyenletes**. A grafikon egy **egyenes**. A kis eltérések a mérési hibákból adódnak (a stoppert nem pontosan abban a pillanatban nyomjuk meg).",
        tanarnak: "Ha nincs fecskendő, egy vízzel kevert ételfestékcsepp szemcseppentőből is jó. Egy hosszú, olajjal töltött üvegcsőben a buborék mozgása ugyanígy vizsgálható.",
        forras: TK + ", 35–36. o. (és a tankönyvhöz tartozó éves tervezés kísérlete)",
      },
      {
        cim: "Gurul a golyó (vagy a játékautó)",
        kerdes: "Egyenletesen mozog-e a golyó a vízszintes asztalon?",
        eszkozok: ["golyó vagy elemes játékautó", "egy deszka vagy vastag könyv lejtőnek", "kréta vagy ragasztószalag a jelekhez", "mérőszalag", "stopper"],
        menet: ["A lejtőről legurított golyó (vagy a játékautó) a vízszintes asztalon halad.", "Krétával 20 cm-enként jelöljétek meg a pályát.", "Mérjétek, mennyi idő alatt ér el a golyó egy-egy jelig.", "Írjátok az adatokat a táblázatba, és számítsátok ki a d/t hányadost."],
        figyeld: ["Minden mérésnél (közel) ugyanannyi a d/t hányados?", "Mi történik a golyóval a mozgás végén – és miért?"],
        tablazat: { fej: ["t (s)", "0", "1", "2", "3", "4"], sorok: 1, megj: "A második sorba a mért d (cm) értékek kerülnek." },
        kovetkeztetes: "Ha a d/t hányados minden mérésnél (közel) ugyanannyi, a mozgás **egyenletes**. A golyó a mozgás végén lassul, majd megáll – ennek oka egy másik test hatása (a súrlódás az asztallal és a levegő), erről később tanulunk.",
        forras: "a tanárnő Fizikafüzete (a régi 19. óra kísérlete)",
      },
    ],
  },

  20: {
    tanterv: "A mozgás grafikus ábrázolása. A mozgástörvény",
    cel: ["elkészíteni egy mozgás grafikonját értéktáblázatból", "leolvasni a grafikonról: honnan és mikor indul a test, mikor áll, milyen gyors", "megérteni a mozgástörvényt: x = x₀ + v · (t − t₀)"],
    szoveg: `A mozgást grafikonon is ábrázolhatjuk. A vízszintes tengelyre az időt (t), a függőleges tengelyre a megtett távolságot (d) vagy a helyzetet (x) mérjük fel.

*Példa:* egy roller 5 m/s állandó sebességgel halad.

| t (s) | 0 | 1 | 2 | 3 | 4 |
| d (m) | 0 | 5 | 10 | 15 | 20 |

[[abra:abra1]]

> 3. ábra – Egyenletes mozgás grafikonja: origón átmenő egyenes

:::tanar Tanárnak – így magyarázd
Hogyan rajzold: előbb a táblázat értékpárjait pontként jelöljük (1 s – 5 m, 2 s – 10 m …), majd összekötjük – egyenest kapunk, mert egyenlő idők alatt egyenlő utakat tesz meg a test. A meredekség a sebesség: a gyorsabb test ugyanannyi idő alatt többet tesz meg, ezért a vonala meredekebb. Vízszintes vonal: telik az idő, de nem nő az út – a test áll.
:::

Amit a grafikonról leolvashatunk:

- Egyenletes mozgásnál a grafikon **egyenes**.
- Minél **meredekebb** az egyenes, annál **nagyobb** a sebesség.
- **Vízszintes** szakasz: a test helyzete nem változik, tehát **nyugalomban** van.
- Bármely pontból leolvasható, hol volt a test egy adott időpontban, és mekkora utat tett meg egy adott idő alatt.
- Ha a grafikon **nem az origóból** indul: a test vagy nem a viszonyítási testtől indult (x₀ ≠ 0), vagy **később** indult, mint ahogy a stoppert elindítottuk (t₀ ≠ 0).
- Ha a grafikon **lefelé** halad: a test **közeledik** a viszonyítási testhez.

## A mozgástörvény

Az egyenletes mozgást egyetlen képlettel is leírhatjuk. Ha a test a **t₀** időpontban az **x₀** helyen van, és **v** sebességgel egyenletesen mozog, akkor a t időpontban a helyzete:

$$ x = x<sub>0</sub> + v · (t − t<sub>0</sub>) $$

Ezt az egyenes vonalú egyenletes mozgás **mozgástörvényének** (mozgásegyenletének) nevezzük. Benne x₀, t₀ és v a mozgás **állandói**, x és t pedig változik.

- Ha a stoppert akkor indítjuk, amikor a test indul (t₀ = 0): **x = x₀ + v · t**.
- Ha ráadásul a viszonyítási testtől indul (x₀ = 0): **x = v · t**.
- Ha a test a viszonyítási test felé halad, a sebességét **negatív** számmal írjuk (pl. v = −2 m/s).

*Példa:* x = 6 + 3 · (t − 2) (méterben és másodpercben) azt jelenti: a test a 2. másodpercben indul, a viszonyítási testtől 6 m-re, és másodpercenként 3 m-rel távolodik tőle. A 4. másodpercben: x = 6 + 3 · 2 = 12 m.

*Példa:* x = 20 − 4 · t azt jelenti: a test induláskor 20 m-re van, és másodpercenként 4 m-rel **közeledik**; az 5. másodpercben éri el a viszonyítási testet (x = 0).

:::tudd Hol találkoznak?
Két test akkor találkozik, ha **ugyanabban az időpontban ugyanott** vannak: a grafikonon a két egyenes **metszéspontja** mutatja a találkozás idejét és helyét. Számolással: a két mozgástörvényből x₁ = x₂.
:::`,
    jegyezd: ["Egyenletes mozgás grafikonja egyenes; meredekebb = gyorsabb; vízszintes = áll.", "Mozgástörvény: x = x₀ + v · (t − t₀).", "Találkozás: a két grafikon metszéspontja."],
    kiserletek: [
      {
        cim: "Grafikon a mérésből",
        kerdes: "Hogyan lesz a mérési táblázatból grafikon?",
        eszkozok: ["az előző óra mérési táblázata (tintacsepp vagy golyó)", "milliméterpapír", "vonalzó, ceruza"],
        menet: ["Rajzoljatok tengelyeket: vízszintesen az időt (t, s), függőlegesen a helyzetet (x, cm). Válasszatok jól olvasható léptéket (pl. 1 s = 1 cm, 5 cm = 1 cm).", "Minden mérést (t, x) jelöljetek egy ponttal.", "A pontok közé húzzatok egy egyenest úgy, hogy a lehető legtöbb ponthoz közel menjen.", "Olvassátok le a grafikonról, hol lett volna a csepp egy olyan időpontban, amikor nem mértetek!"],
        figyeld: ["Egy egyenesre esnek a pontok?", "Melyik pont „lóg ki”, és mi lehetett az oka?"],
        kovetkeztetes: "Egyenletes mozgásnál a pontok (a mérési hibán belül) **egy egyenesre** esnek. Az egyenes meredeksége a sebességet mutatja: v = Δx / Δt bármely két pontjából kiszámítható.",
        forras: "Tanterv (OM 3393/2017), 1.2: a mozgástörvény grafikus ábrázolása mért adatok alapján; " + TK + ", 34–35. o.",
      },
    ],
  },

  21: {
    cim: "Mozgásba hozás és megállítás. Az átlagos gyorsulás. Feladatmegoldás",
    tanterv: "Egy test mozgásba hozása és megállítása. Az átlagos gyorsulás; mértékegysége. Az egyenletesen változó mozgás. Feladatmegoldás",
    cel: ["megérteni, mit mutat az átlagos gyorsulás: a = Δv / Δt", "kiszámítani az induló és a fékező jármű átlagos gyorsulását", "feladatokat megoldani sebességre és grafikonokra"],
    szoveg: `## Indulás és fékezés

Figyeld meg egy autó sebességmérőjét! Induláskor a mutató 0-ról indul, egy ideig nő, majd egy értéken megáll – ekkor az autó egyenletesen halad. Megállás előtt a sebesség lecsökken 0-ra. Egy busz sebessége lassabban nő induláskor, és lassabban csökken fékezéskor, mint egy sportautóé.

Azt, hogy **milyen gyorsan változik** a sebesség, egy új fizikai mennyiség mutatja meg.

:::def Meghatározás
Az **átlagos gyorsulás** a sebességváltozás és az ehhez szükséges időtartam hányadosa. Jele: **a**.
$$ a = Δv / Δt $$
SI-mértékegysége: (1 m/s) : 1 s = **1 m/s²** (méter per szekundum négyzet).
:::

Mit jelent a szám? Ha egy villamos gyorsulása induláskor **0,5 m/s²**, akkor a sebessége **minden másodpercben 0,5 m/s-mal nő**.

- **Induláskor** (gyorsuláskor) a sebesség nő: Δv pozitív, ezért **a > 0**.
- **Fékezéskor** (lassuláskor) a sebesség csökken: Δv negatív, ezért **a < 0** – a negatív előjel a lassulást jelzi.
- Minél hamarabb éri el a jármű ugyanazt a sebességet (vagy minél hamarabb áll meg), annál **nagyobb** a gyorsulása.

## Az egyenletesen változó mozgás

Ha egy test sebessége **minden másodpercben ugyanannyival** nő (például 0 – 3 – 6 – 9 m/s…), a test **egyenletesen gyorsuló** mozgást végez: egyenlő idők alatt egyre nagyobb utakat tesz meg. Ha a sebesség minden másodpercben ugyanannyival csökken, a mozgás **egyenletesen lassuló**: egyenlő idők alatt egyre kisebb utakat tesz meg.

Jó példa: a szabadon eső kavics (egyenletesen gyorsul) és a függőlegesen feldobott labda felfelé menet (egyenletesen lassul).

## Az átlagsebesség megállással

Ha a test útközben megáll, az átlagsebességnél a teljes utat a **teljes idővel** osztjuk – a megállás ideje is beleszámít. Ezért az átlagsebesség kisebb lesz, mint a mozgás közbeni sebesség.`,
    jegyezd: ["Átlagos gyorsulás: a = Δv / Δt, egysége m/s².", "Gyorsuláskor a > 0, fékezéskor a < 0.", "Egyenletesen változó mozgás: a sebesség minden másodpercben ugyanannyival nő vagy csökken.", "Átlagsebesség = teljes út / teljes idő (a megállással együtt)."],
    kidolgozott: [
      {
        cim: "út állandó sebességnél",
        feladat: "Egy busz 54 km/h állandó sebességgel halad. Hány métert tesz meg 1 perc alatt?",
        megoldas: `Adatok: v = 54 km/h = 54 : 3,6 = 15 m/s; Δt = 1 perc = 60 s. Keresett: d = ?

Megoldás: d = v · Δt = 15 m/s · 60 s = **900 m**.`,
      },
      {
        cim: "grafikon, átlagsebesség megállással",
        feladat: `[[abra:abra1]]

Egy test mozgását az ábra mutatja. Jellemezd a mozgást, és számítsd ki a teljes útra vett átlagsebességet!`,
        megoldas: `AB: 2 s alatt 20 m → v = 10 m/s, egyenletes mozgás.

BC: 4 s-ig helyben áll → **nyugalom**, v = 0.

CD: 2 s alatt 20 m → v = 10 m/s.

Teljes út: 40 m, teljes idő: 8 s, v<sub>átl</sub> = 40 m / 8 s = **5 m/s**.

Figyeljük meg: az átlagsebesség kisebb, mint a mozgás közbeni sebesség, mert a megállás ideje is beleszámít.

:::tanar Tanárnak – így magyarázd
A grafikont szakaszonként olvassuk: a ferde szakaszoknál leolvassuk, mennyi idő alatt mennyi utat tett meg (v = d / Δt), a vízszintesnél a test áll. Az átlagsebességnél a teljes utat osztjuk a teljes idővel, a megállással együtt – ezért kisebb.
:::`,
      },
      {
        cim: "átlagos gyorsulás",
        feladat: "Egy villamos nyugalomból 20 s alatt gyorsul fel 36 km/h-ra, majd később ugyanerről a sebességről 8 s alatt áll meg. Mekkora az átlagos gyorsulása induláskor és fékezéskor?",
        megoldas: `v = 36 km/h = 36 000 m / 3600 s = 10 m/s.

Induláskor: a = (10 m/s − 0) / 20 s = **0,5 m/s²** – a sebesség másodpercenként 0,5 m/s-mal nő.

Fékezéskor: a = (0 − 10 m/s) / 8 s = **−1,25 m/s²** – a negatív előjel azt jelenti, hogy a sebesség csökken.`,
      },
      {
        cim: "találkozás",
        feladat: "Egy egyenes, 30 km-es kerékpárút két végéből egyszerre indul el Bence (A-ból, 12 km/h) és Kinga (B-ből, 18 km/h), egymás felé. Mikor és hol találkoznak?",
        megoldas: `Mozgástörvények (A-tól mérve, km-ben és órában): Bence x₁ = 12 · t; Kinga x₂ = 30 − 18 · t.

Találkozáskor x₁ = x₂: 12 · t = 30 − 18 · t → 30 · t = 30 → t = **1 óra**; a hely: x = 12 · 1 = **12 km** az A végtől.

Ellenőrzés: Kinga 1 óra alatt 18 km-t tesz meg, és 30 − 18 = 12 km – ugyanoda ér.`,
      },
    ],
    kiserletek: [],
  },

  22: {
    tanterv: "Összefoglalás – Mozgás és nyugalom",
    szoveg: `| Mennyiség | Jele | Képlete | SI mértékegység | Más egységek |
| megtett távolság | d | d = v · Δt | m | km, cm, mm |
| elmozdulás | Δx | Δx = x₂ − x₁ | m | km, cm |
| időtartam | Δt | Δt = d / v | s | perc, óra |
| átlagsebesség | v | v = d / Δt | m/s | km/h (1 m/s = 3,6 km/h) |
| átlagos gyorsulás | a | a = Δv / Δt | m/s² | – |

- Mozgás és nyugalom: viszonylagos, mindig meg kell adni a viszonyítási testet.
- Vonatkoztatási rendszer: viszonyítási test + tengelyek (1, 2 vagy 3) + óra.
- Pálya: egyenes, kör, ellipszis vagy görbe vonalú – a pálya alakja is viszonylagos.
- A sebesség jellemzői: nagyság, irány, irányítás.
- Egyenletes mozgás: egyenlő idők alatt egyenlő utak, a grafikon egyenes; meredekebb egyenes = nagyobb sebesség.
- Mozgástörvény: x = x₀ + v · (t − t₀); két test ott találkozik, ahol a grafikonjuk metszi egymást.
- Gyorsuló mozgás: a sebesség nő; lassuló: csökken. Az egyenletesen változó mozgásnál minden másodpercben ugyanannyival.

:::tanar Tanárnak
A tankönyv javasolja, hogy a tanulók maguk készítsenek kapcsolati ábrát (fogalomtérképet) a mozgásról és a nyugalomról: helyzet – pálya – viszonyítási test – mozgás – nyugalom – idő.
:::`,
    kiserletek: [],
  },

  23: {
    tanterv: "A tehetetlenség, a testek általános tulajdonsága",
    cel: ["megfogalmazni, mi a tehetetlenség", "kísérlettel kimutatni a tehetetlenséget", "megmagyarázni hétköznapi jelenségeket a tehetetlenséggel"],
    szoveg: `Tapasztalat: a nyugalomban levő test magától nem indul el, a mozgó test magától nem áll meg és nem tér le az útjáról. Ehhez mindig egy másik test hatása kell.

:::def Meghatározás
**Tehetetlenségnek** nevezzük a testek azon tulajdonságát, hogy (egy vonatkoztatási rendszerhez képest) megőrzik nyugalmi vagy egyenes vonalú egyenletes mozgásállapotukat, és **ellenállnak** ezen állapot megváltoztatásának.

A tehetetlenség minden test **általános tulajdonsága** – a világegyetem minden testének van tehetetlensége.
:::

**A tehetetlenség törvénye:** minden test megtartja nyugalmi állapotát vagy egyenes vonalú egyenletes mozgását, amíg egy másik test hatása ennek megváltoztatására nem kényszeríti.

:::tanar Tanárnak – így magyarázd
A testek „lusták”: maguktól nem változtatnak a mozgásukon. Nem a mozgáshoz kell valami, hanem a változáshoz. Azért hisszük, hogy a mozgó test magától megáll, mert a súrlódás és a levegő lassítja – a jégen a korong nagyon sokáig csúszik.
:::

## Mit tapasztalunk a buszon?

- Amikor a busz **hirtelen elindul**, az utasok igyekeznek megőrizni a nyugalmi állapotukat (a Földhöz képest): ezért a mozgással **ellentétes irányba**, hátra dőlnek – kapaszkodni kell!
- Amikor a busz **hirtelen fékez**, az utasok igyekeznek megőrizni a mozgásukat: ezért **előre** dőlnek. A **biztonsági öv** azt akadályozza meg, hogy hirtelen megálláskor az utas előrerepüljön.

A Kísérlet fülön két egyszerű kísérlettel te is kimutathatod a tehetetlenséget.

A törvényt **Galileo Galilei** ismerte fel, és **Isaac Newton** fogalmazta meg pontosan.

:::erdekes Gondold végig!
Mi történne, ha a világűrben – ahol nincs levegő, és semmi sem fékez – hirtelen meglöknél egy szabadon lebegő tárgyat? (Tovább mozogna ugyanazzal a sebességgel, egyenesen – a végtelenségig, amíg valami meg nem állítja.)
:::

:::tanar Tanárnak
Ha a két szünnap miatt csak egy óra marad ezen a héten, a 23–24. óra összevonható.
:::`,
    jegyezd: ["Tehetetlenség: a testek megőrzik nyugalmi vagy egyenes vonalú egyenletes mozgásállapotukat, és ellenállnak a megváltoztatásának.", "A tehetetlenség minden test általános tulajdonsága.", "A mozgásállapot megváltoztatásához egy másik test hatása kell."],
    kiserletek: [
      {
        cim: "Pénzérme a pohár fölött",
        kerdes: "Mi történik az érmével, ha a papírlapot lassan húzzuk, és mi, ha hirtelen kirántjuk?",
        eszkozok: ["egy pohár", "egy papírlap (vagy névjegykártya)", "egy pénzérme"],
        menet: ["Tedd a papírlapot a pohár tetejére, a lap közepére pedig a pénzérmét.", "Húzd a lapot **lassan** oldalra.", "Tedd vissza, majd **rántsd ki** a lapot hirtelen, vízszintesen.", "Ismételd meg többször, és írd le, mit tapasztaltál."],
        figyeld: ["Mi történik az érmével lassú húzáskor?", "És hirtelen rántáskor?", "Mi változik, ha még hirtelenebbül rántod?"],
        kovetkeztetes: "Lassú húzáskor az érme a lappal **együtt mozog**. Hirtelen rántáskor az érme **ellenáll** a nyugalmi állapota hirtelen megváltoztatásának: helyben marad, és a pohárba esik. Minél hirtelenebb a rántás, annál biztosabban marad helyben – ez a **tehetetlenség**.",
        tanarnak: "Lassú húzásnál a lap súrlódással „magával viszi” az érmét; hirtelen rántásnál kicsúszik alóla, mielőtt az érme mozgásba jönne. A buszon a testünk ugyanígy „késik”.",
        forras: TK + ", 45. o.",
      },
      {
        cim: "A pohár víz (és az inga)",
        kerdes: "Mit csinál a víz a pohárban, ha a poharat hirtelen elindítjuk vagy megállítjuk?",
        eszkozok: ["egy pohár, félig vízzel", "sima asztal", "(ingához: vékony zsinór és egy kis nehezék, pl. csavaranya)"],
        menet: ["Tedd a vizes poharat az asztalra, és **told meg hirtelen**. Figyeld a víz felszínét!", "Mozgasd a poharat egyenletesen az asztalon, majd **állítsd meg hirtelen**.", "Ismételd meg ingával: fogd a zsinór végét, indulj el hirtelen, majd állj meg hirtelen. Figyeld, merre lendül ki a nehezék!"],
        figyeld: ["Merre emelkedik meg a víz szintje induláskor? És megálláskor?", "Merre lendül ki az inga induláskor és megálláskor?"],
        tablazat: { fej: ["Mit csinálok?", "A víz szintje hol emelkedik meg?", "Merre lendül az inga?"], sorok: 2, megj: "1. sor: hirtelen indítás · 2. sor: hirtelen megállítás" },
        kovetkeztetes: "Hirtelen indításkor a víz (és az inga nehezéke) **lemarad** – hátul emelkedik meg, az inga hátralendül. Hirtelen megállításkor **előrelódul** – elöl emelkedik meg, az inga előrelendül. A víz és a nehezék a tehetetlensége miatt szembeszegül a mozgásállapota megváltoztatásának – pontosan úgy, mint az utasok a buszon.",
        vigyazz: "A víz kilöttyenhet – tegyél törlőt a pohár alá, és ne használj üvegpoharat a hirtelen megállításhoz, ha csúszik az asztal.",
        forras: TK + ", 46. o.",
      },
    ],
  },

  24: {
    tanterv: "A tehetetlenség a mindennapokban",
    cel: ["felismerni a tehetetlenséget a hétköznapi helyzetekben", "megmagyarázni, mire való a biztonsági öv", "megfogalmazni, mi a szerepe más testek hatásának"],
    szoveg: `## Példák a mindennapokból

- Hirtelen induló buszban **hátradőlünk**, hirtelen fékező buszban **előredőlünk**.
- Kanyarban a kanyar **külső** oldala felé nyomódunk.
- A **biztonsági öv** azért kell, mert fékezéskor a testünk tehetetlensége miatt előre mozogna tovább.
- „Miért jön ki a por a szőnyegből, ha porolóval megütjük?” – A szőnyeg hirtelen elmozdul, a por szemcséi viszont tehetetlenségük miatt a helyükön maradnak, így kihullanak.

:::tanar Tanárnak – így magyarázd
A buszon a testünk ugyanúgy „késik”, mint a pénzérme a pohár fölött (23. óra): induláskor a busz előremegy, mi helyben maradnánk, ezért hátradőlünk.
:::

## Lassan vagy hirtelen?

- Ha egy tárgyat a kezünkkel **lassan** tolunk, az csak addig mozog, amíg toljuk – a tehetetlensége abban nyilvánul meg, hogy erőfeszítés kell az elindításához.
- Ha **hirtelen** meglökjük, majd elengedjük, a tárgy **tovább mozog** egy darabig – a mozgásállapotát igyekszik megtartani –, és csak akkor áll meg, amikor a talaj és a levegő fékező hatása megállítja.

## A mozgásállapot megváltoztatásához hatás kell

:::jegyezd Jegyezd meg!
A **nyugalomban levő** testek mindaddig nyugalomban maradnak, amíg más testek nem hatnak rájuk. A **mozgó** testek igyekeznek ugyanolyan irányú, irányítású és sebességű mozgásban maradni. A mozgásállapot megváltoztatásához mindig egy **külső hatás** kell.
:::`,
    jegyezd: ["A hétköznapokban a tehetetlenség az elinduláskor, fékezéskor és kanyarodáskor érezhető.", "A mozgásállapot megváltoztatásához mindig egy másik test hatása kell."],
    kiserletek: [],
  },

  25: {
    tanterv: "A tömeg, a tehetetlenség mértéke. Mértékegységek",
    cel: ["megmagyarázni, miért a tömeg a tehetetlenség mértéke", "használni a tömeg mértékegységeit (t, q, kg, dkg, g, mg)", "átváltani a tömegegységek között"],
    szoveg: `Tapasztalat: a megrakott szekeret nehezebb elindítani és megállítani, mint az üreset. A nagyobb testnek nagyobb a tehetetlensége.

:::def Meghatározás
A **tömeg** az a fizikai mennyiség, amely a test tehetetlenségét jellemzi (a tehetetlenség mértéke). Jele: **m**.

SI mértékegysége a **kilogramm (kg)**. A tömeg az SI egyik **alapvető mennyisége**, a kilogramm pedig **alapvető mértékegység**.

Minél nagyobb egy test tömege, annál nagyobb a tehetetlensége – annál jobban ellenáll a mozgásba hozásnak és a megállításnak.
:::

:::tanar Tanárnak – így magyarázd
A tömeg azt méri, mennyire nehéz a testet megmozdítani vagy megállítani (pl. focilabda és egy ugyanakkora tömör vasgolyó). A tömeg nem a súly: a Holdon is ugyanakkora lenne. A dkg a boltokban gyakori: 10 dkg = 100 g.
:::

:::tudd Jó tudni!
Egy test tömege **bárhol ugyanakkora** a világegyetemben: a Földön, a Holdon vagy az űrállomáson is.
:::

| Többszörösök | Törtrészek |
| 1 t (tonna) = 1000 kg | 1 kg = 100 dkg (dekagramm) |
| 1 q (mázsa) = 100 kg | 1 kg = 1000 g (gramm) |
|  | 1 g = 1000 mg (milligramm) |

*Példák:* 3 t = 3000 kg; 2,5 q = 250 kg; 75 dkg = 0,75 kg; 450 g = 0,45 kg; 2 500 000 mg = 2,5 kg.

A tömeg mérésére szolgáló eszköz a **mérleg** (erről a következő órán).`,
    jegyezd: ["A tömeg a tehetetlenség mértéke; jele m, SI-egysége kg (alapvető mértékegység).", "Nagyobb tömeg = nagyobb tehetetlenség.", "1 t = 1000 kg, 1 q = 100 kg, 1 kg = 1000 g, 1 g = 1000 mg."],
    kiserletek: [
      {
        cim: "Melyiket nehezebb megmozdítani?",
        kerdes: "Melyik tárgy áll ellen jobban, amikor nyugalomból mozgásba akarjuk hozni?",
        eszkozok: ["egy szék", "egy iskolatáska (könyvekkel)", "egy asztal (vagy pad)"],
        menet: ["Told meg kicsit az üres széket, hogy elmozduljon a padlón.", "Tedd a táskát a székre, és told meg ugyanígy.", "Próbáld meg ugyanígy megmozdítani az asztalt is.", "Rangsorold a három esetet aszerint, mennyire „ellenkezett” a tárgy."],
        figyeld: ["Melyik tárgyat volt a legnehezebb elindítani?", "Mi a közös azokban, amelyek jobban ellenálltak?"],
        kovetkeztetes: "Egy test annál kevésbé áll ellen a mozgásba hozásnak, minél **kisebb a tömege**. A **nagyobb tömegű** testek jobban ellenállnak – nagyobb a tehetetlenségük. Ezért mondjuk, hogy a tömeg a tehetetlenség mértéke.",
        forras: TK + ", 47. o.",
      },
      {
        cim: "Két vödör",
        kerdes: "Ugyanakkora erőfeszítés kell-e egy üres és egy homokkal teli vödör meglendítéséhez?",
        eszkozok: ["két egyforma vödör", "homok (vagy víz)", "két erős kampó vagy rúd a felfüggesztéshez (pl. egy korlát)"],
        menet: ["Akasszátok fel a két vödröt egymás mellé úgy, hogy szabadon lóghassanak.", "Az egyiket hagyjátok üresen, a másikat töltsétek meg homokkal.", "Két kézzel egyszerre próbáljátok meglendíteni mindkettőt.", "Utána próbáljátok meg egyszerre megállítani a lengő vödröket."],
        figyeld: ["Ugyanakkora erőfeszítést fejt ki a két kezed?", "Melyiket nehezebb megállítani?"],
        kovetkeztetes: "A homokkal teli vödröt **nehezebb meglendíteni és nehezebb megállítani** is: nagyobb a tömege, ezért nagyobb a tehetetlensége. A tehetetlenség nemcsak elindításkor, hanem megállításkor is érződik.",
        vigyazz: "A teli vödör nehéz – csak biztos felfüggesztést használjatok, és ne álljatok a lengő vödör útjába!",
        forras: TK + ", 46. o.",
      },
    ],
  },

  26: {
    cim: "A tömeg mérése, a mérlegelés. Átlag és mérési hiba",
    tanterv: "A tömeg közvetlen mérése, a mérlegelés. Átlag és mérési hiba",
    cel: ["megmérni a tömeget kétkarú (és digitális) mérleggel", "kiszámítani több mérés átlagát", "kiszámítani az abszolút hibát és megadni a mérési eredményt"],
    szoveg: `A tömeget **mérleggel** mérjük – ezt **mérlegelésnek** nevezzük. A kétkarú mérlegen a test tömegét ismert tömegű **mérősúlyokkal** hasonlítjuk össze.

## A mérés lépései

- 1) Ellenőrizzük, hogy az üres mérleg egyensúlyban van-e (a mutató középen áll).
- 2) Az egyik tányérra a mérendő testet tesszük.
- 3) A másik tányérra addig rakunk mérősúlyokat (a nagyobbaktól a kisebbek felé), amíg a mérleg egyensúlyba nem kerül.
- 4) A mérősúlyok tömegét összeadjuk: ez a test tömege.

*Példa:* a tányéron 200 g + 100 g + 50 g + 20 g + 5 g mérősúly van, tehát a test tömege **375 g**.

:::tanar Tanárnak – így magyarázd
A kétkarú mérleg összehasonlít: ha egyensúlyban van, a két tányéron ugyanakkora a tömeg. A nagyobb mérősúlyokkal kezdünk, mert így kevesebb próbálkozással érünk célt – mint a pénz kiszámolásánál, ahol előbb a nagy címleteket vesszük.
:::

## Ha a test túl kicsi a méréshez

Egy babszem vagy egy kávészem tömegét a mérleg nem mutatja ki pontosan. Ilyenkor **sok darabot** mérünk egyszerre (M), megszámoljuk őket (N), és osztunk: m = M / N.

## Átlag és mérési hiba

Ha egy mérést többször megismétlünk, az eredmények kicsit eltérnek. Ezért:

- **átlagot** számítunk: m<sub>átl</sub> = (m₁ + m₂ + … + m₅) / 5;
- minden mérésre kiszámítjuk az **abszolút hibát** – a mért érték és az átlag különbségét, mindig a nagyobból vonva ki a kisebbet: Δm = |m − m<sub>átl</sub>|;
- az abszolút hibák átlaga az **átlagos (abszolút) hiba**: (Δm)<sub>átl</sub>;
- a mérés eredményét így írjuk fel: **m = m<sub>átl</sub> ± (Δm)<sub>átl</sub>**.

*Példa:* öt mérés: 0,52 g; 0,48 g; 0,50 g; 0,51 g; 0,49 g. Átlag: 2,50 g / 5 = 0,50 g. Abszolút hibák: 0,02; 0,02; 0; 0,01; 0,01 g → átlagos hiba: 0,06 g / 5 = 0,012 g ≈ 0,01 g. Eredmény: **m = (0,50 ± 0,01) g** – a valódi érték 0,49 g és 0,51 g között van.`,
    jegyezd: ["Mérlegelés: a test tömegét mérősúlyokkal hasonlítjuk össze.", "Kicsi testnél sok darabot mérünk, és osztunk a darabszámmal.", "Eredmény: m = m(átlag) ± (Δm)(átlag)."],
    kiserletek: [
      {
        cim: "Mérjük meg a tanszereink tömegét!",
        kerdes: "Mekkora a tolltartó, a radír és a tankönyv tömege?",
        eszkozok: ["kétkarú mérleg mérősúlyokkal (vagy digitális konyhamérleg)", "tolltartó, radír, tankönyv"],
        menet: ["Ellenőrizzétek, hogy az üres mérleg egyensúlyban van-e.", "Tegyétek a tárgyat az egyik tányérra, a másikra mérősúlyokat – a nagyobbaktól a kisebbek felé.", "Amikor a mérleg egyensúlyban van, adjátok össze a mérősúlyokat.", "Minden tárgyat mérjetek meg kétszer, és írjátok az eredményt a táblázatba."],
        figyeld: ["Ugyanannyit kaptatok a két mérésnél?", "Melyik tárgy a legnehezebb?"],
        tablazat: { fej: ["Tárgy", "m₁ (g)", "m₂ (g)", "átlag (g)", "kg-ban"], sorok: 3 },
        kovetkeztetes: "A mérleg a test tömegét ismert tömegekkel **hasonlítja össze**. Két mérés eredménye kicsit eltérhet – ezért érdemes többször mérni és átlagot számolni.",
        forras: "a tanárnő Fizikafüzete (a régi 26. óra tanári megjegyzése); Tanterv 1.1: a tömeg mérése",
      },
      {
        cim: "Mennyi egy babszem tömege?",
        kerdes: "Hogyan mérhetjük meg egy nagyon kicsi test tömegét?",
        eszkozok: ["mérleg (konyhai vagy laboratóriumi)", "egy marék száraz bab (vagy kávészem, rizs)", "egy kis tál"],
        menet: ["3–4 fős csoportokban dolgozzatok.", "Tegyetek a mérlegre egy adag babot, és olvassátok le az együttes tömeget (M).", "Számoljátok meg a babszemeket (N).", "Számítsátok ki egy babszem tömegét: m = M / N.", "Ismételjétek meg ötször, mindig más mennyiségű babbal.", "Számítsátok ki az átlagot, az abszolút hibákat és az átlagos hibát, majd írjátok fel az eredményt."],
        figyeld: ["Mennyire térnek el az öt mérés eredményei?", "Mekkora lehet egy babszem legkisebb és legnagyobb tömege?"],
        tablazat: { fej: ["Sorsz.", "M (g)", "N (db)", "m (g)", "m átl (g)", "Δm (g)", "(Δm) átl (g)"], sorok: 5 },
        kovetkeztetes: "Egy babszem tömege **m = m<sub>átl</sub> ± (Δm)<sub>átl</sub>**. A legkisebb lehetséges érték m<sub>átl</sub> − (Δm)<sub>átl</sub>, a legnagyobb m<sub>átl</sub> + (Δm)<sub>átl</sub>. Sok szem együttes mérésével a mérleg pontatlansága egy szemre elosztva nagyon kicsi lesz.",
        forras: TK + ", 48. o.",
      },
    ],
  },

  27: {
    tanterv: "A sűrűség, mértékegysége",
    cel: ["megmagyarázni, mit mutat meg a sűrűség", "kiszámítani a sűrűséget: ρ = m / V", "átváltani g/cm³ és kg/m³ között, és használni a sűrűségtáblázatot"],
    szoveg: `Tapasztalat: ugyanakkora térfogatú vasdarab és fadarab tömege különböző. A tömeg az anyagtól is függ. Egy nagy szivacsmatrac könnyű, egy kis tégla nehéz.

Három kocka, mindegyik pontosan **1 cm³**:

| Kocka (1 cm³) | habszivacs | üveg | vas |
| tömege | kb. 0,03 g | 2,5 g | 7,8 g |

Az anyagokat megkülönböztethetjük aszerint, mekkora az **azonos térfogatú** darabjuk tömege.

:::def Meghatározás
A **sűrűség** megmutatja, hogy mekkora az adott anyagból készült, egységnyi térfogatú (1 m³ vagy 1 cm³) test tömege. Jele: **ρ** (ró, görög betű).
:::

$$ ρ = m / V $$

:::tanar Tanárnak – így magyarázd
A sűrűség megmutatja, milyen „tömör” az anyag: mekkora 1 cm³-ének a tömege. Egy kiló vas és egy kiló toll tömege ugyanannyi, de a vas sokkal kisebb helyen elfér, mert nagyobb a sűrűsége. A sűrűség az anyagra jellemző, nem a tárgyra: egy vasszög és egy vasúti sín sűrűsége ugyanannyi.
:::

Ebből kifejezhető: **m = ρ · V** és **V = m / ρ**.

SI mértékegysége a **kilogramm per köbméter (kg/m³)**. Gyakran használjuk a **g/cm³** egységet is.

$$ 1 g/cm³ = 1000 kg/m³ $$

*Jelentése:* a víz sűrűsége 1000 kg/m³, vagyis 1 m³ víz tömege 1000 kg (1 cm³ víz tömege 1 g).

Átváltás: g/cm³-ből kg/m³-be **szorzunk 1000-rel**, kg/m³-ből g/cm³-be **osztunk 1000-rel**.

| Anyag | ρ (kg/m³) | ρ (g/cm³) | Anyag | ρ (kg/m³) | ρ (g/cm³) |
| levegő | 1,29 | 0,00129 | alumínium | 2700 | 2,7 |
| fenyőfa | 500 | 0,5 | vas, acél | 7800 | 7,8 |
| olaj | 900 | 0,9 | réz | 8900 | 8,9 |
| jég | 900 | 0,9 | ólom | 11 300 | 11,3 |
| víz | 1000 | 1 | higany | 13 600 | 13,6 |
| tengervíz | 1025 | 1,025 | arany | 19 300 | 19,3 |

## Úszik, lebeg vagy elmerül?

Egy folyadékba tett test:

- **úszik** a felszínen, ha a sűrűsége **kisebb** a folyadékénál (pl. jég és fa a vízen);
- **lebeg** a folyadékban, ha a sűrűsége **ugyanakkora**;
- **elmerül**, ha a sűrűsége **nagyobb** (pl. vas a vízben).

:::tanar Tanárnak – így magyarázd
Ezért úszik a jég (900 < 1000), és ezért süllyed el a kavics. A tengervíz sűrűbb, ezért a tengerben könnyebb úszni – a Holt-tengerben el sem lehet merülni.
:::

:::tudd A sűrűségmérő (aerométer)
A folyadékok sűrűségét közvetlenül is mérhetjük: a **sűrűségmérő** egy beosztásos üvegcső, amelynek alján nehezék (homok vagy ólomsörét) tartja függőlegesen. Sűrű folyadékba **kevésbé** merül bele, ritkább folyadékba **mélyebben** – a beosztásról leolvasható a sűrűség.
:::

:::erdekes Arkhimédész és a király koronája
Hierón, Szürakúza királya aranyat adott egy ékszerésznek, hogy koronát készítsen belőle. A kész korona tömege pontosan annyi volt, mint az aranyé – a király mégis gyanakodott, hogy az ékszerész az arany egy részét olcsóbb ezüstre cserélte. Arkhimédészt kérte meg, hogy derítse ki – de a koronát nem szabad megrongálni!

Az ezüst sűrűsége kisebb az aranyénál, ezért ugyanakkora tömegű ezüstös korona **nagyobb térfogatú**, mint a tiszta arany. A térfogatot kellett megmérni – de hogyan, szétszedés nélkül? A megoldás a fürdőben jutott eszébe: amikor beült a teli kádba, víz folyt ki belőle – éppen annyi, amennyi a teste térfogata. „Heuréka!” – „Megtaláltam!” – kiáltotta.

Vízbe merítette a koronát, majd ugyanakkora tömegű színaranyat, és összehasonlította a kiszorított víz térfogatát: a koronáé több volt. A koronába tehát kisebb sűrűségű fémet kevertek.
:::`,
    jegyezd: ["Sűrűség: az egységnyi térfogatú anyag tömege; ρ = m / V.", "SI-egysége kg/m³; 1 g/cm³ = 1000 kg/m³.", "Kisebb sűrűség, mint a folyadéké: úszik; ugyanakkora: lebeg; nagyobb: elmerül."],
    kiserletek: [],
  },

  28: {
    tanterv: "A sűrűség meghatározása (kísérlet)",
    cel: ["meghatározni egy szilárd test sűrűségét mérleggel és mérőhengerrel", "több mérés átlagát kiszámítani", "összevetni a mért értéket a táblázatbelivel, és megkeresni az eltérés okait"],
    szoveg: `A sűrűséget nem tudjuk közvetlenül megmérni: megmérjük a **tömeget** (mérleggel) és a **térfogatot** (mérőhengerrel), majd kiszámítjuk: ρ = m / V. Ezt **közvetett meghatározásnak** nevezzük.

## Hogyan mérjük meg egy szabálytalan test térfogatát?

A mérőhengerbe vizet töltünk, és leolvassuk a térfogatát: V₁. Belemerítjük a testet, és leolvassuk az új vízszintet: V₂. A test térfogata:

$$ V = V<sub>2</sub> − V<sub>1</sub> $$

:::tanar Tanárnak – így magyarázd
A vízkiszorítás lényege: a vízbe merülő test pontosan annyi helyet foglal el, amennyi a saját térfogata, ezért a víz szintje ennyivel emelkedik. Jó óraindító történet: Arkhimédész és a király koronája (27. óra).
:::

Szabályos alakú testnél (pl. téglatest) a térfogatot képlettel is kiszámíthatjuk: V = a · b · c.

## Az eredmény összevetése

A mért sűrűséget összehasonlítjuk a táblázatbeli értékkel. A kis eltérés oka a **mérési hiba** (pontatlan leolvasás, a test felületén maradt légbuborék, a mérleg pontossága stb.) – vagy az, hogy a test nem tiszta anyagból készült.

A mérés menetét és a táblázatot a **Kísérlet** fülön találod.`,
    jegyezd: ["A sűrűséget közvetetten határozzuk meg: mérleg (m) + mérőhenger (V), majd ρ = m / V.", "Szabálytalan test térfogata: V = V₂ − V₁.", "Többször mérünk, és átlagot számolunk."],
    kiserletek: [
      {
        cim: "Mekkora a kő sűrűsége?",
        kerdes: "Hogyan határozhatjuk meg egy kavics (vagy csavar, gyurma) sűrűségét?",
        eszkozok: ["mérleg", "mérőhenger vízzel", "a vizsgált test (kis kő, csavar, gyurmadarab) – beleférjen a mérőhengerbe", "cérna (a test óvatos leeresztéséhez)"],
        menet: ["Mérlegen mérjétek meg a test tömegét (m), és írjátok a táblázatba.", "Töltsetek vizet a mérőhengerbe, olvassátok le a térfogatát (V₁) – a vízszint alját nézzétek, szemmagasságból!", "A testet cérnán eresszétek bele óvatosan a vízbe, olvassátok le az új vízszintet (V₂).", "Számítsátok ki a test térfogatát: V = V₂ − V₁, majd a sűrűségét: ρ = m / V.", "Ismételjétek meg a mérést háromszor, és számítsátok ki a sűrűség átlagát: ρ<sub>átl</sub> = (ρ₁ + ρ₂ + ρ₃) / 3.", "A sűrűségtáblázat alapján állapítsátok meg, milyen anyagból lehet a test."],
        figyeld: ["Mennyit emelkedett a víz szintje?", "Mennyire tér el a három mérés eredménye?", "Mennyire közelíti meg a mért érték a táblázatbelit? Mi lehet az eltérés oka?"],
        tablazat: { fej: ["Sorsz.", "m (g)", "V₁ (cm³)", "V₂ (cm³)", "V (cm³)", "ρ (g/cm³)", "ρ átl (g/cm³)"], sorok: 3 },
        kovetkeztetes: "A test sűrűsége ρ<sub>átl</sub>. Ha közel van egy táblázatbeli értékhez, valószínűleg abból az anyagból készült (pl. ≈ 7,8 g/cm³ → vas; ≈ 2,5–2,7 g/cm³ → kő vagy alumínium). Az eltérés okai: a leolvasás pontatlansága, a testre tapadó légbuborékok, a test nem tiszta anyag.",
        vigyazz: "A testet ne ejtsétek bele a mérőhengerbe – eltörhet, és a víz is kifröccsenhet.",
        forras: TK + ", 49. o.; a tanárnő Fizikafüzete (a régi 28. óra mérési táblázata); Tanterv 1.1 és 4.1",
      },
    ],
  },

  29: {
    tanterv: "Feladatmegoldás: tömeg, térfogat, sűrűség",
    szoveg: `## A sűrűség három képlete

A ρ = m / V összefüggésből bármelyik mennyiség kifejezhető:

| Mit keresünk? | Képlet |
| a sűrűséget | ρ = m / V |
| a tömeget | m = ρ · V |
| a térfogatot | V = m / ρ |

A három képlet egy háromszögből megjegyezhető: felül **m**, alul **ρ** és **V** – amit letakarsz, azt fejezed ki.

## Figyelj a mértékegységekre!

Egy feladaton belül vagy **kg és m³** (ekkor ρ kg/m³-ben), vagy **g és cm³** (ekkor ρ g/cm³-ben) – keverni nem szabad.

- 1 t = 1000 kg; 1 kg = 1000 g;
- 1 m³ = 1000 dm³ = 1 000 000 cm³; 1 l = 1 dm³;
- 1 g/cm³ = 1000 kg/m³.

## Hogyan dolgozzunk?

- 1) Írd ki az adatokat és a keresett mennyiséget.
- 2) Váltsd át az egységeket, hogy összeilljenek.
- 3) Válaszd ki a megfelelő képletet, és helyettesíts be.
- 4) Ellenőrizd: reális-e az eredmény? (Pl. egy fém sűrűsége néhány g/cm³, egy fadarabé 1 g/cm³-nél kisebb.)

:::tanar Tanárnak – így magyarázd
A kidolgozott feladatok a Megoldva fülön vannak – érdemes közösen végigmenni rajtuk, mielőtt a tanulók a Feladatok fülön önállóan dolgoznak.
:::`,
    kidolgozott: [
      { cim: "sűrűség", feladat: "Egy teherautó platóján 5 m³ homok van, a tömege 8 t. Mekkora a homok sűrűsége?",
        megoldas: "Adatok: V = 5 m³; m = 8 t = 8000 kg. Keresett: ρ = ?\n\nρ = m / V = 8000 kg / 5 m³ = **1600 kg/m³**." },
      { cim: "tömeg", feladat: "Mekkora a tömege egy 2500 cm³ térfogatú tölgyfa hasábnak? (ρ = 700 kg/m³)",
        megoldas: "Adatok: V = 2500 cm³ = 0,0025 m³; ρ = 700 kg/m³. Keresett: m = ?\n\nm = ρ · V = 700 kg/m³ · 0,0025 m³ = **1,75 kg**." },
      { cim: "térfogat", feladat: "Mekkora helyet foglal el 2 kg ezüst? (ρ = 10,5 g/cm³)",
        megoldas: "Adatok: m = 2 kg = 2000 g; ρ = 10,5 g/cm³. Keresett: V = ?\n\nV = m / ρ = 2000 g / 10,5 g/cm³ ≈ **190,5 cm³** – két kilogramm ezüst is elfér egy kisebb bögrében!" },
      { cim: "milyen anyagból van?", feladat: "Botond 40 egyforma alátétet mér le: együtt 89 g-ot nyomnak. Mérőhengerbe téve a víz szintje 50 cm³-ről 60 cm³-re emelkedik. Miből készültek az alátétek?",
        megoldas: "V = 60 cm³ − 50 cm³ = 10 cm³; ρ = m / V = 89 g / 10 cm³ = **8,9 g/cm³**. A sűrűségtáblázatban a **réz** sűrűsége ennyi – az alátétek rézből vannak." },
    ],
    kiserletek: [],
  },

  30: {
    tanterv: "A kölcsönhatás, a kölcsönhatás hatásai",
    cel: ["felismerni a kölcsönhatást két test között", "megkülönböztetni a statikus (alakváltozás) és a dinamikus (mozgásállapot-változás) hatást", "megkülönböztetni a rugalmas és a rugalmatlan alakváltozást"],
    szoveg: `Tapasztalat: ha két gyurmagolyót egymáshoz nyomunk, **mindkettő** belapul. Ha két labda összeütközik, **mindkettő** mozgása megváltozik.

:::def Meghatározás
**Kölcsönhatásnak** nevezzük azt a jelenséget, amikor két test egymásra hat. A hatások mindig **párosával** lépnek fel: ha az egyik test hat a másikra, a másik is hat az elsőre.
:::

A korábbi években már találkoztál többféle kölcsönhatással: **gravitációs** (a Föld vonzza az almát), **mágneses** (a mágnes vonzza a vasszöget), **elektromos** (a megdörzsölt léggömb vonzza a hajszálakat) és **érintkezési** (húzás, tolás, súrlódás).

## A kölcsönhatás hatásai

| Statikus hatás | Dinamikus hatás |
| A test **alakja** változik meg (alakváltozás). | A test **mozgásállapota** változik meg. |
| Pl. a gyurma belapul, a rugó megnyúlik, a labda behorpad. | Pl. a test elindul, megáll, gyorsul, lassul vagy irányt változtat. |

## Rugalmas vagy rugalmatlan?

:::def Meghatározás
Ha a kölcsönhatás megszűnése után a test **visszanyeri** eredeti alakját, **rugalmas** alakváltozás jött létre (labda, rugó, gumiszalag).

Ha az alakváltozás **megmarad**, **rugalmatlan** (maradó) alakváltozás jött létre (gyurma, homokzsák, összegyűrt alufólia).
:::

## A dinamikus hatás háromféle lehet

- egy nyugalomban levő test **mozgásba jön** (a rúgott labda elindul);
- egy mozgó test **megáll** (a kapus elkapja a labdát);
- egy mozgó test **mozgásiránya megváltozik** (a mágnes eltéríti a guruló vasgolyót).

A kölcsönhatás létrejöhet **érintkezéssel** (pl. rúgás, ütközés) vagy **távolból**, érintkezés nélkül (pl. mágnesek vonzása, a Föld vonzása).

:::tanar Tanárnak – így magyarázd
A hatás mindig kölcsönös: ha rúgod a labdát, a labda is „visszarúg” – ezért fáj a lábad, ha nagyon keményen rúgsz. Statikus hatás = alakváltozás, dinamikus hatás = mozgásváltozás; egy rúgásnál mindkettő látszik (a labda benyomódik és elrepül).
:::

:::tudd Jó tudni!
Kölcsönhatáskor a két test egyforma nagyságú hatást fejt ki egymásra, csak **ellentétes irányítással**. A kölcsönhatás mértékét az **erő** nevű fizikai mennyiség fejezi ki – erről a következő órákon tanulunk.
:::

:::tanar Tanárnak
A III. modul első órája (az erő, a kölcsönhatás mértéke) erre a vázlatra épít.
:::`,
    jegyezd: ["Kölcsönhatás: két test hat egymásra – a hatások mindig párosával lépnek fel.", "Statikus hatás: alakváltozás (rugalmas vagy rugalmatlan); dinamikus hatás: elindul, megáll vagy irányt vált.", "A kölcsönhatás lehet érintkezéses vagy távolhatás."],
    kiserletek: [
      {
        cim: "Alakváltozások",
        kerdes: "Visszanyeri-e az eredeti alakját a test, amikor megszűnik rá a hatás?",
        eszkozok: ["gumilabda", "rugó (pl. golyóstollból vagy a szertárból)", "kis zacskó homok", "gyurma"],
        menet: ["Szorítsd a labdát a tenyereid közé, majd engedd el.", "Fogd a rugó két végét, és húzd szét; utána nyomd össze, majd engedd el.", "Nyomd meg a homokzsákot, változtasd meg az alakját, majd engedd el.", "Gyúrj golyót a gyurmából, majd nyomd laposra."],
        figyeld: ["Mi történik a labda alakjával szorításkor, és mi az elengedés után?", "Érzed, hogy a rugó ellenáll a húzásnak és az összenyomásnak?", "Visszanyeri-e a homokzsák és a gyurma az eredeti alakját?"],
        tablazat: { fej: ["Test", "Mi történt az alakjával?", "Visszanyerte az alakját?", "Rugalmas / rugalmatlan"], sorok: 4 },
        kovetkeztetes: "A labda és a rugó **rugalmas** alakváltozást szenved – a hatás megszűnése után visszanyeri az alakját. A homokzsák és a gyurma alakváltozása **rugalmatlan** – megmarad. Mindegyik a kölcsönhatás **statikus** hatása.",
        forras: TK + ", 55–56. o.",
      },
      {
        cim: "A kisteherautó terhelése",
        kerdes: "Hogyan hozható mozgásba és hogyan állítható meg egy test?",
        eszkozok: ["játék kisteherautó", "zsinór", "műanyag pohár", "apró tárgyak: radír, ceruzák, hegyező", "egy alma (vagy más nehezebb tárgy)"],
        menet: ["Kössétek a poharat zsinórral a kisteherautóhoz, és lógassátok le az asztal széléről.", "Tegyetek egymás után a pohárba radírt, ceruzákat, hegyezőt – figyeljétek, mikor indul el a kisautó.", "Amikor a kisautó már gurul, tegyétek rá az almát, majd további tárgyakat – amíg meg nem áll."],
        figyeld: ["Mikor indul el a kisteherautó?", "Mi történik, amikor egyre több tárgyat raktok rá menet közben? Miért?"],
        kovetkeztetes: "Egy nyugalomban levő test egy másik test hatására **mozgásba hozható** (a pohárban levő tárgyak húzzák), egy mozgó test pedig **megállítható**. Mindkettő a kölcsönhatás **dinamikus** hatása.",
        forras: TK + ", 56. o.",
      },
      {
        cim: "A mágnes eltéríti a kisautót",
        kerdes: "Megváltoztathatja-e egy test a másik mozgásának irányát úgy, hogy hozzá sem ér?",
        eszkozok: ["vasvázas (fém) játékautó", "erős mágnes"],
        menet: ["Indítsátok el a kisautót egy egyenes vonal mentén az asztalon (vagy a padlón).", "Tegyétek a mágnest a pálya mellé, kicsit oldalra.", "Ismételjétek meg úgy is, hogy a mágnest messzebbre teszitek."],
        figyeld: ["Mi történik a kisautó mozgásirányával a mágnes közelében?", "Hozzáért a mágnes a kisautóhoz?"],
        kovetkeztetes: "A mágnes **érintkezés nélkül** megváltoztatja a kisautó **mozgásirányát** – ez is dinamikus hatás. A mágneses kölcsönhatás **távolhatás**. Minél közelebb van a mágnes, annál jobban eltéríti az autót.",
        forras: TK + ", 56. o.",
      },
    ],
  },
};
