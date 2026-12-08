/**
 * VIII. osztály · V. modul – Optika (vége). Energia és élet. Év végi ismétlés (59–70. óra)
 * ---------------------------------------------------------------------------------------
 * A „Tanuld” szövege: a hivatalos VIII. osztályos tankönyv (Minisztérium, OM 5523/2020; Litera, magyar kiadás)
 * 3.1.1 (színszóródás), 3.5 és 4. egysége, valamint a tanterv (OM 3393/2017) alapján – saját megfogalmazásban.
 * A fényképezőgép, a mikroszkóp és a színszóródás a tanterv ajánlott kísérletei (23–25.) között szerepel.
 * A 69–70. óra tartalék (a tanmenet szerint) – a content/index.js automatikusan kezeli.
 */
import { TK8 } from "./modul-2.js";
const q = (kerdes, valaszok, jo, miert = "") => [kerdes, valaszok, jo, miert];

export default {
  ev: "8",
  modul: 5,
  leckek: [
    /* ------------------------------------------------------------ 59 */
    {
      n: 59, cim: "A fényképezőgép és a mikroszkóp",
      tanterv: "Ajánlott kísérletek: a fényképezőgép, a mikroszkóp tanulmányozása",
      cel: ["elmagyarázni a fényképezőgép és a mikroszkóp képalkotását a gyűjtőlencse képei alapján"],
      szoveg: `## A fényképezőgép

A fényképezőgép **objektívje** gyűjtőlencse (több lencséből álló lencserendszer). A lefényképezett tárgy általában **messze**, a kétszeres fókusztávolságon túl van, ezért a kép az érzékelőn (régen a filmen) **valódi, fordított, kicsinyített**.

- **Élességállítás:** az objektív és az érzékelő távolságát változtatjuk (közeli tárgynál nagyobb képtávolság kell).
- **Rekesz** (blende): a lencse előtti nyílás, a pupillához hasonlóan szabályozza a fény mennyiségét.
- **Zár:** meghatározza, mennyi ideig éri fény az érzékelőt (expozíciós idő).

A **szem** és a **fényképezőgép** felépítése nagyon hasonló: szemlencse ↔ objektív, pupilla ↔ rekesz, retina ↔ érzékelő. A különbség: a szem a lencse **domborúságát**, a fényképezőgép a lencse **helyzetét** változtatja az élességhez.

## A mikroszkóp

A mikroszkóp **két gyűjtőlencse** (lencserendszer) összekapcsolása:

1. Az **objektív** (nagyon rövid fókusztávolságú) a tárgyhoz közel van, f és 2f között – **valódi, fordított, nagyított** képet ad.
2. Ezt a képet az **okulárral**, mint egy **nagyítóval** nézzük – tovább nagyít.

A teljes nagyítás a két nagyítás **szorzata**: pl. 40× (objektív) · 10× (okulár) = **400×**. A mikroszkóppal sejteket, baktériumokat, kristályokat láthatunk – így látta Robert Brown is a virágporszemcsék mozgását.`,
      jegyezd: ["A fényképezőgép képe valódi, fordított, kicsinyített (a tárgy 2f-en túl).", "Mikroszkóp: objektív (valódi, nagyított kép) + okulár (nagyító); a nagyítások szorzódnak."],
      kiserletezok: ["fenyut"],
      kiserletek: [{ cim: "Lyukkamera és lencsés kamera", kerdes: "Milyen képet ad egy egyszerű „fényképezőgép”?", eszkozok: ["cipősdoboz", "zsírpapír vagy sütőpapír (ernyő)", "gyűjtőlencse (nagyító)", "ragasztó, olló"],
        menet: ["Vágj lyukat a doboz egyik végén, ragaszd elé a nagyítót; a másik végét vágd ki, és ragaszd be zsírpapírral.", "Fordítsd a lencsét egy világos ablak felé, és nézd az ernyőt (takard le a fejedet egy kabáttal)."],
        figyeld: ["Milyen a kép az ernyőn? Hogyan lesz éles?"],
        kovetkeztetes: "Az ernyőn valódi, fordított, kicsinyített kép jelenik meg; a doboz hosszának (képtávolság) változtatásával élesíthetünk – mint a fényképezőgépnél." }],
      feladatok: [
        { t: "Milyen a fényképezőgép képe, és miért?", m: "Valódi, fordított, kicsinyített, mert a tárgy a kétszeres fókusztávolságon túl van." },
        { t: "Egy mikroszkóp objektívje 10×, okulárja 15× nagyít. Mekkora a teljes nagyítás?", m: "10 · 15 = 150×" },
        { t: "Párosítsd a szem részeit a fényképezőgép részeivel: szemlencse, pupilla, retina!", m: "szemlencse – objektív; pupilla – rekesz; retina – érzékelő (film)." },
      ],
      teszt: { cim: "Fényképezőgép, mikroszkóp", kerdesek: [
        q("Milyen a fényképezőgép képe?", ["valódi, fordított, kicsinyített", "látszólagos, nagyított", "valódi, nagyított", "egyenes, ugyanakkora"], 0),
        q("Mi felel meg a szemben a fényképezőgép rekeszének?", ["a pupilla", "a retina", "a látóideg", "a szemhéj"], 0),
        q("Objektív 40×, okulár 10×. A teljes nagyítás:", ["400×", "50×", "4×", "30×"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 60 */
    {
      n: 60, cim: "A fény színekre bontása (diszperzió)",
      tanterv: "Ajánlott kísérlet: a fény színszóródása",
      cel: ["megmagyarázni, hogyan bontja színekre a prizma a fehér fényt", "megmagyarázni a szivárvány keletkezését"],
      szoveg: `## Newton prizmája

Isaac Newton 1666-ban egy sötét szobába résen át napfényt engedett, és üvegprizmán vezette át. A falon nem fehér folt, hanem **színes sáv** jelent meg: **vörös, narancs, sárga, zöld, kék, ibolya** – ez a **színkép (spektrum)**.

:::def A színszóródás (diszperzió)
A fehér fény különböző színű fények keveréke. A prizmában a különböző színek **különböző mértékben törnek meg** (az üveg törésmutatója a színtől függ): a **vörös** törik meg a **legkevésbé**, az **ibolya** a **legjobban**. Így a színek szétválnak – ez a **színszóródás**.
:::

Newton egy második, fordított prizmával a színeket **újra fehér fénnyé** egyesítette: a fehér fény tehát valóban a színek keveréke. A **Newton-korong** (színes cikkekre festett korong) gyors forgatáskor fehéresnek látszik.

## A szivárvány

Eső után, ha a Nap a hátunk mögött van, szivárványt láthatunk. A napfény az apró **esőcseppekben** megtörik, a csepp belső falán **visszaverődik**, és kilépéskor újra megtörik – a cseppek kis prizmaként **színekre bontják**. A szivárványban a vörös van kívül, az ibolya belül.

## Miért színesek a tárgyak?

A testek a fehér fény egyes színeit **elnyelik**, másokat **visszavernek**. A paradicsom a vöröset veri vissza, a többit elnyeli – ezért vörös. A fehér test minden színt visszaver, a fekete mindet elnyeli (ezért melegszik jobban a napon).`,
      jegyezd: ["A fehér fény színek keveréke; a prizma színekre bontja (diszperzió).", "A vörös törik a legkevésbé, az ibolya a legjobban.", "A szivárványt az esőcseppek színszóródása okozza."],
      magyarazat: "feny",
      kiserletezok: ["fenyut"],
      kiserletek: [
        { cim: "Szivárvány a pohárban", kerdes: "Hogyan bontható színekre a fehér fény?", eszkozok: ["pohár víz (vagy üvegprizma)", "erős napfény vagy zseblámpa", "fehér papír"],
          menet: ["Tedd a vízzel teli poharat a napsütötte ablakpárkány szélére.", "Tegyél a padlóra (vagy a falra) fehér papírt oda, ahová a pohár után a fény esik."],
          figyeld: ["Milyen színeket látsz, és milyen sorrendben?"],
          kovetkeztetes: "A papíron színes sáv jelenik meg (vörös … ibolya): a víz, mint a prizma, **színekre bontja** a fehér fényt.", forras: TK8 + ", 91. o." },
        { cim: "Newton-korong", kerdes: "Visszaállítható-e a színekből a fehér fény?", eszkozok: ["kartonkorong", "színes ceruzák (a szivárvány színei)", "ceruza tengelynek vagy fonal"],
          menet: ["Oszd a korongot hét cikkre, és színezd ki őket a szivárvány színeire.", "Forgasd meg gyorsan."],
          figyeld: ["Milyen színűnek látszik a forgó korong?"],
          kovetkeztetes: "A forgó korong fehéresszürkének látszik: a színek a szemünkben újra fehérré „keverednek”." },
      ],
      feladatok: [
        { t: "Sorold fel a színkép színeit a legkevésbé megtörőtől a legjobban megtörőig!", m: "vörös, narancs, sárga, zöld, kék, (indigó), ibolya" },
        { t: "Mikor és merre nézve láthatunk szivárványt?", m: "Ha süt a Nap és esik (vagy esőcseppek vannak a levegőben), és a Nap a hátunk mögött van – az esőfüggöny felé nézve." },
        { t: "Miért látszik zöldnek a fű?", m: "A zöld fényt visszaveri, a többi színt elnyeli." },
      ],
      teszt: { cim: "Színszóródás", kerdesek: [
        q("Ki bontotta először színekre a napfényt prizmával?", ["Isaac Newton", "Albert Einstein", "Robert Brown", "Alessandro Volta"], 0),
        q("Melyik szín törik meg a legjobban?", ["az ibolya", "a vörös", "a zöld", "egyformán törnek"], 0),
        q("Mi okozza a szivárványt?", ["az esőcseppek színszóródása", "a felhők árnyéka", "a szél", "a villám"], 0),
        q("Miért fekete egy test?", ["minden színt elnyel", "minden színt visszaver", "csak a feketét veri vissza", "nincs színe"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 61 */
    {
      n: 61, cim: "Összefoglalás – Optika",
      tipus: "ismétlés",
      tanterv: "Összefoglalás",
      szoveg: `## Az optika összefoglalása

| Téma | Lényeg |
| a fény terjedése | homogén közegben egyenes vonalban; c ≈ 3 · 10⁸ m/s |
| törésmutató | n = c / v; víz 1,33, üveg 1,5 |
| visszaverődés | r = i; tükrös és szórt visszaverődés |
| síktükör | látszólagos, egyenes, ugyanakkora, szimmetrikus kép |
| fénytörés | sűrűbbe a merőleges felé, ritkábba attól el |
| teljes visszaverődés | sűrűbből ritkábba, i > határszög; optikai szál |
| lencsék | gyűjtő (középen vastag) és szóró (középen vékony); C = 1/f (dioptria) |
| képszerkesztés | párhuzamos → F₂; O-n át egyenesen; F₁-en át → párhuzamos |
| a szem | valódi, fordított, kicsinyített kép a retinán; rövidlátás: szóró, távollátás: gyűjtőlencse |
| eszközök | nagyító (f-en belül), fényképezőgép (2f-en túl), mikroszkóp, projektor (f és 2f között) |
| színszóródás | a fehér fény színek keveréke; prizma, szivárvány |`,
      gyakorlo: ["visszaverodes-szog", "torosmutato", "dioptria"],
      feladatok: [
        { t: "Egy 1,7 m magas lány 2 m-re áll a síktükörtől. Milyen magas a képe, és milyen messze van tőle?", m: "1,7 m; 4 m-re (a kép 2 m-re a tükör mögött)." },
        { t: "Egy gyűjtőlencse törőképessége +4 dioptria. Mekkora a fókusztávolsága? Hova tegyük a tárgyat, hogy nagyítóként használjuk?", m: "f = 0,25 m = 25 cm; 25 cm-en belülre." },
        { t: "Miért látszik sekélyebbnek a medence, mint amilyen?", m: "A fenékről jövő fény a víz–levegő határon a merőlegestől el törik, ezért a fenék képét magasabban látjuk." },
      ],
      teszt: { cim: "Felkészülés a felmérőre: optika", kerdesek: [
        q("A beesési szög 25°. A visszaverődési szög:", ["25°", "65°", "50°", "90°"], 0),
        q("Melyik lencse javítja a távollátást?", ["gyűjtőlencse", "szórólencse", "síküveg", "egyik sem"], 0),
        q("A tárgy egy gyűjtőlencse 2f-jén túl van. A kép:", ["valódi, fordított, kicsinyített", "látszólagos, nagyított", "valódi, nagyított", "nincs kép"], 0),
        q("Mit mutat a törésmutató?", ["hányszor lassabb a fény a közegben", "a közeg színét", "a fókusztávolságot", "a fény erősségét"], 0),
        q("Mi bontja színekre a fehér fényt?", ["a prizma", "a síktükör", "a szórólencse", "a fekete papír"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 62 */
    {
      n: 62, cim: "Felmérő dolgozat – Optika",
      tipus: "értékelés",
      tanterv: "Értékelés",
      szoveg: `## Felmérő dolgozat

Ezen az órán felmérő dolgozat van az optikából: a fény terjedése, a fény sebessége és a törésmutató, a visszaverődés és a síktükör, a fénytörés és a teljes visszaverődés, a lencsék, a képszerkesztés, a szem és az optikai eszközök, a színszóródás.

Gyakorláshoz a 61. óra összefoglalója és az alábbi teszt.`,
      feladatMegj: "Ezen az órán felmérő dolgozat van.",
      gyakorlo: ["visszaverodes-szog", "torosmutato", "dioptria"],
      teszt: { cim: "Próbafelmérő: optika", kerdesek: [
        q("Hogyan terjed a fény homogén közegben?", ["egyenes vonalban", "körben", "görbe vonalban", "sehogy"], 0),
        q("Mekkora a fény sebessége vízben (n = 1,33)?", ["kb. 225 000 km/s", "400 000 km/s", "300 000 km/s", "1,33 km/s"], 0),
        q("Milyen a síktükör képe?", ["látszólagos, egyenes, ugyanakkora", "valódi, fordított", "nagyított", "kicsinyített"], 0),
        q("Egy szórólencse fókusztávolsága 50 cm. A törőképessége:", ["−2 dioptria", "+2 dioptria", "−0,5 dioptria", "+50 dioptria"], 0),
        q("Hol van a tárgy a projektorban?", ["f és 2f között", "f-en belül", "2f-en túl", "a fókuszban"], 0),
        q("Mire épül az optikai szál?", ["teljes visszaverődésre", "színszóródásra", "szórt visszaverődésre", "elnyelésre"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 63 */
    {
      n: 63, cim: "Energiaformák és energiaforrások; energiaátalakulások, az energia megmaradása",
      tanterv: "Energia és élet: energiafajták, energiaforrások; az energia átalakulása és megmaradása",
      cel: ["felsorolni az energiaformákat és energiaforrásokat", "megmondani, milyen energiaátalakulás történik egy-egy eszközben", "megfogalmazni az energia megmaradásának elvét"],
      szoveg: `## Energiaformák

Az év során sokféle energiával találkoztunk:

- **mechanikai energia:** mozgási és helyzeti (VII. osztály);
- **belső energia, hő** (I–II. modul);
- **elektromos energia** (II–III. modul);
- **fényenergia** (IV. modul);
- **kémiai energia** (a tüzelőanyagban, az élelmiszerben, az elemben);
- **nukleáris energia** (az atommagokban).

## Energiaátalakulások

Az energia **nem keletkezik a semmiből és nem vész el**, csak egyik formából a másikba **alakul**:

| Eszköz, folyamat | Átalakulás |
| elektromos motor | elektromos → mechanikai |
| generátor | mechanikai → elektromos |
| izzó, LED | elektromos → fény (+ hő) |
| vasaló | elektromos → hő |
| elem, akkumulátor | kémiai → elektromos |
| napelem | fény → elektromos |
| belső égésű motor | kémiai → hő → mechanikai |
| fotoszintézis | fény → kémiai |
| izommunka | kémiai (táplálék) → mechanikai + hő |

:::def Az energia megmaradása
Zárt rendszerben az energia **összes mennyisége állandó**: átalakulhat egyik formából a másikba, de nem keletkezik és nem semmisül meg.
:::

Az átalakulásokban mindig keletkezik **„haszontalan” hő** is (pl. a motor felmelegszik) – ezért egy gép **hatásfoka** mindig kisebb 100%-nál.

## Energiaforrások

- **Nem megújuló:** szén, kőolaj, földgáz (fosszilis), urán – egyszer elfogynak, elégetésük szennyez (szén-dioxid, üvegházhatás).
- **Megújuló:** Nap, szél, víz, geotermikus (a Föld belső hője), biomassza (fa, növényi hulladék) – újratermelődnek, kevésbé szennyeznek.`,
      jegyezd: ["Az energia nem keletkezik és nem vész el, csak átalakul.", "Megújuló: Nap, szél, víz, geotermikus, biomassza; nem megújuló: szén, kőolaj, földgáz, urán."],
      magyarazat: "energia",
      kiserletek: [{ cim: "Energiaátalakulás-lánc", kerdes: "Milyen átalakulásokon megy át az energia?", eszkozok: ["kis napelem", "kis villanymotor vagy LED", "vezetékek", "lámpa vagy napfény"],
        menet: ["Kösd a napelemet a motorra (vagy a LED-re), és tedd napfényre vagy erős lámpa alá.", "Takard le a napelemet egy füzettel."],
        figyeld: ["Mi történik a motorral? Milyen energiaátalakulások zajlanak?"],
        kovetkeztetes: "Fény → elektromos (napelem) → mechanikai (motor) energia; árnyékban leáll – az energia csak átalakul, nem keletkezik.", forras: TK8 + ", 134–137. o." }],
      feladatok: [
        { t: "Milyen energiaátalakulás történik a) a kerékpár dinamójában; b) a mobiltelefon töltésekor az akkumulátorban; c) a gyertya égésekor?", m: "a) mechanikai → elektromos; b) elektromos → kémiai; c) kémiai → hő + fény." },
        { t: "Sorolj fel három megújuló és két nem megújuló energiaforrást!", m: "Megújuló: Nap, szél, víz (geotermikus, biomassza). Nem megújuló: szén, kőolaj (földgáz, urán)." },
        { t: "Miért kisebb minden gép hatásfoka 100%-nál?", m: "Mert az átalakulás során az energia egy része mindig „haszontalan” hővé alakul (súrlódás, melegedés)." },
      ],
      teszt: { cim: "Energia", kerdesek: [
        q("Mi az energia megmaradásának elve?", ["az energia nem keletkezik és nem vész el, csak átalakul", "az energia elfogy", "az energia a semmiből keletkezik", "csak a hő marad meg"], 0),
        q("Melyik megújuló energiaforrás?", ["a szél", "a kőolaj", "a szén", "a földgáz"], 0),
        q("Milyen átalakulás történik a napelemben?", ["fény → elektromos", "elektromos → fény", "hő → mechanikai", "kémiai → hő"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 64 */
    {
      n: 64, cim: "Megújuló energiaforrások (tanulói projekt)",
      tipus: "gyakorlás",
      tanterv: "Energia és élet – összefoglaló téma (projekt)",
      szoveg: `## Projekt: megújuló energiaforrások

Kis csoportokban egy-egy megújuló energiaforrást dolgoztok fel, és a következő órán bemutatjátok.

| Energiaforrás | Hogyan lesz belőle áram vagy hő? |
| **napenergia** | napelem (fény → elektromos), napkollektor (fény → hő a melegvízhez) |
| **szélenergia** | a szél forgatja a szélturbina lapátjait → generátor |
| **vízenergia** | a duzzasztott víz turbinát forgat → generátor (vízerőmű) |
| **geotermikus energia** | a Föld belsejének hője – hőforrások, hőszivattyú (Hargitán is vannak hévizek, borvizek) |
| **biomassza** | fa, mezőgazdasági hulladék, biogáz elégetése vagy erjesztése |

### A bemutató szempontjai

1. Hogyan működik? Milyen energiaátalakulás történik?
2. Előnyei és hátrányai (időjárásfüggés, költség, tájkép, élővilág).
3. Hol használják Romániában, Erdélyben, a környékünkön?
4. Hogyan használhatnánk az iskolában vagy otthon?

:::tudd Életfenntartás az űrben és a víz alatt
A tankönyv két izgalmas példát is hoz: az **űrállomáson** és a **tengeralattjárón** zárt rendszerben kell előállítani a levegőt, a vizet és az energiát – az energia megmaradása és az anyagok körforgása itt életkérdés.
:::`,
      feladatMegj: "Ezen az órán a projekten dolgoztok csoportokban.",
      feladatok: [
        { t: "Készíts egy táblázatot két megújuló energiaforrás előnyeiről és hátrányairól!", m: "Pl. napenergia: tiszta, de éjjel és borús időben nincs; szélenergia: tiszta, de szélcsendben nincs, zajos, a madarakra veszélyes lehet." },
        { t: "Miért nem lehet egy országot csak napelemmel ellátni árammal?", m: "Mert éjjel és borús időben nem termel; tárolni kell az energiát vagy más forrás is kell." },
      ],
    },
    /* ------------------------------------------------------------ 65 */
    {
      n: 65, cim: "Energiatakarékosság a háztartásban (projektbemutató)",
      tipus: "gyakorlás",
      tanterv: "Energia és élet – projektbemutató",
      szoveg: `## Projektbemutatók

Az előző órán elkészített projekteket mutatjátok be.

## Hogyan takarékoskodhatunk az energiával otthon?

- **LED-izzó** a régi izzólámpa helyett – hétszer kevesebbet fogyaszt.
- Kapcsold le a villanyt, ha kimész a szobából; ne hagyd a készülékeket **készenléti** (stand-by) állapotban.
- A hűtőt ne tartsd nyitva, ne tegyél bele meleg ételt, ne álljon a tűzhely vagy a radiátor mellett.
- Csak annyi vizet forralj, amennyi kell; főzéskor tegyél fedőt a lábasra.
- Teljes adagot mosson a mosógép, alacsonyabb hőfokon.
- Szigetelt ablakok, falak, ajtók – kevesebb hő szökik el (hővezetés!).
- Szellőztess röviden és erősen, ne hagyd órákig résnyire nyitva az ablakot fűtés közben.

Számold ki a III. modulban tanultak szerint (W = P · t), mennyi energiát és pénzt takaríthat meg a családod egy hónap alatt egy-egy változtatással!`,
      gyakorlo: ["kwh", "el-teljesitmeny"],
      feladatok: [
        { t: "Egy családban 6 db 60 W-os izzót 9 W-os LED-re cserélnek; naponta 4 órát világítanak. Hány kWh-t takarítanak meg egy hónapban (30 nap)?", m: "6 · (60 − 9) · 4 · 30 = 36 720 Wh ≈ 36,7 kWh" },
        { t: "Egy tévé készenléti állapotban 1 W-ot fogyaszt, és naponta 20 órát van így. Hány kWh ez egy évben?", m: "1 · 20 · 365 = 7300 Wh = 7,3 kWh" },
      ],
    },
    /* ------------------------------------------------------------ 66 */
    {
      n: 66, cim: "Év végi ismétlés: hőtan, elektromosság",
      tipus: "ismétlés",
      tanterv: "Év végi ismétlés",
      szoveg: `## Hőtan

- hőmozgás, Brown-mozgás, diffúzió; hőmérséklet és hőegyensúly; T = t + 273
- a hő terjedése: vezetés, áramlás, sugárzás
- **Q = m · c · Δt**; C = m · c; kalorimetria: Qfelvett = |Qleadott|
- halmazállapot-változások: **Q = m · λ** (olvadás), **Q = m · λp** (párolgás); fűtőérték: **Q = m · q**
- hőerőgépek, a négyütemű motor

## Elektromosság és mágnesség

- töltés: q = n · e; Coulomb: F = k · q₁q₂ / r²
- áramkör; U = W / q; I = q / Δt
- Ohm: **I = U / R**, **I = E / (R + r)**; R = ρ · l / S
- soros: Rs = R₁ + R₂; párhuzamos: 1/Rp = 1/R₁ + 1/R₂
- **P = U · I**; W = U · I · Δt; Joule: **Q = R · I² · Δt**; kWh
- az áram hatásai: hő, kémiai (elektrolízis), mágneses (elektromágnes)`,
      gyakorlo: ["fajho-q", "keveres", "olvadasho", "futoertek", "ohm", "soros", "parhuzamos", "el-teljesitmeny", "joule"],
      teszt: { cim: "Év végi ismétlés: hőtan, elektromosság", kerdesek: [
        q("Mennyi hő kell 2 kg víz 10 °C-kal való melegítéséhez?", ["84 kJ", "42 kJ", "20 kJ", "840 kJ"], 0),
        q("Melyik képlet a fűtőértékhez tartozik?", ["Q = m · q", "Q = m · λ", "Q = m · c · Δt", "Q = R · I² · t"], 0),
        q("Két 20 Ω-os ellenállás párhuzamosan:", ["10 Ω", "40 Ω", "20 Ω", "400 Ω"], 0),
        q("Egy 1000 W-os vasaló 2 órát megy. Fogyasztása:", ["2 kWh", "2000 kWh", "500 kWh", "0,5 kWh"], 0),
        q("Melyik hőterjedés jut át a vákuumon?", ["a sugárzás", "a vezetés", "az áramlás", "egyik sem"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 67 */
    {
      n: 67, cim: "Év végi ismétlés: optika, energia",
      tipus: "ismétlés",
      tanterv: "Év végi ismétlés",
      szoveg: `## Optika

- a fény egyenes vonalú terjedése; c ≈ 3 · 10⁸ m/s; **n = c / v**
- visszaverődés: **r = i**; síktükör képe
- fénytörés, teljes visszaverődés, optikai szál
- lencsék: gyűjtő és szóró; **C = 1 / f** (dioptria); képszerkesztés; nagyítás β = y₂ / y₁
- a szem; rövid- és távollátás; nagyító, fényképezőgép, mikroszkóp; színszóródás

## Energia és élet

- energiaformák és -átalakulások; **az energia megmaradása**
- megújuló és nem megújuló energiaforrások; energiatakarékosság`,
      gyakorlo: ["visszaverodes-szog", "torosmutato", "dioptria", "kwh"],
      teszt: { cim: "Év végi ismétlés: optika, energia", kerdesek: [
        q("Milyen kép keletkezik a retinán?", ["valódi, fordított, kicsinyített", "látszólagos, egyenes", "valódi, nagyított", "nincs kép"], 0),
        q("Melyik lencse a nagyító?", ["gyűjtőlencse", "szórólencse", "síktükör", "prizma"], 0),
        q("Milyen energiaátalakulás történik a generátorban?", ["mechanikai → elektromos", "elektromos → mechanikai", "fény → hő", "hő → fény"], 0),
        q("Mi bontja színekre a fehér fényt?", ["a prizma", "a síktükör", "a szórólencse", "a fekete test"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 68 */
    {
      n: 68, cim: "Év végi felmérő",
      tipus: "értékelés",
      tanterv: "Értékelés",
      szoveg: `## Év végi felmérő

Ezen az órán az év végi felmérőt írjátok: hőtan, elektromosság és mágnesség, optika, energia.

Gyakorláshoz a 66–67. óra összefoglalója és az alábbi teszt.`,
      feladatMegj: "Ezen az órán év végi felmérő van.",
      gyakorlo: ["fajho-q", "ohm", "el-teljesitmeny", "dioptria", "olvadasho"],
      teszt: { cim: "Próbafelmérő: év vége", kerdesek: [
        q("Hány kelvin 0 °C?", ["273 K", "0 K", "100 K", "−273 K"], 0),
        q("Mennyi hő kell 1 kg 0 °C-os jég megolvasztásához?", ["330 kJ", "4,2 kJ", "2260 kJ", "0 J"], 0),
        q("12 V-on 3 A folyik. Mekkora az ellenállás?", ["4 Ω", "36 Ω", "15 Ω", "0,25 Ω"], 0),
        q("Mekkora egy 100 W-os izzó árama 230 V-on (kb.)?", ["0,43 A", "2,3 A", "23 000 A", "130 A"], 0),
        q("A beesési szög 40°. A visszaverődési szög:", ["40°", "50°", "80°", "20°"], 0),
        q("Egy +2 dioptriás lencse fókusztávolsága:", ["50 cm", "2 cm", "20 cm", "200 cm"], 0),
        q("Melyik megújuló energiaforrás?", ["napenergia", "kőolaj", "szén", "urán"], 0),
      ] },
    },
  ],
};
