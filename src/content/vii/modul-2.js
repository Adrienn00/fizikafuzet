/**
 * VII. osztály · II. modul – Erők. A mechanikai munka (15–30. óra)
 * Forrás: a hivatalos VII. osztályos tankönyv II. egysége (2.3–2.10) és III. egysége (3.1–3.2)
 * (Minisztérium, OM 5420/2024; Litera, magyar kiadás 2025), a tankönyvhöz tartozó éves tervezés
 * és a tanterv – saját megfogalmazásban. A feladatszámok a src/tasks/vii-2.js motorjaira mutatnak.
 */
import { TK7, q } from "./modul-1.js";

export default {
  ev: "7",
  modul: 2,
  feladatlap: [{"title":"A) Az eredő erő. Erők összeadása és felbontása","tasks":[1,2,3],"tips":[{"k":"box","title":"Jó tudni!","items":["A paralelogramma-szabályt Simon Stevin, Isaac Newton és Daniel Bernoulli munkái tették ismertté."]}]},{"title":"B) Newton elvei","tasks":[4,5],"tips":[{"k":"box","title":"Jó tudni!","items":["A rakéta a világűrben is gyorsíthat: hátrafelé löki ki a gázokat, és a gázok – a hatás és visszahatás elve szerint – előre lökik a rakétát."]}]},{"title":"C) Erőfajták","tasks":[6,7,8,9,10,11],"tips":[{"k":"box","title":"Jó tudni!","items":["A Holdon a nehézségi gyorsulás kb. hatodannyi, mint a Földön: egy 60 kg-os űrhajós súlya ott csak kb. 100 N – a tömege viszont ugyanannyi."]}]},{"title":"D) Mechanikai munka, teljesítmény, hatásfok","tasks":[12,13,14],"tips":[{"k":"box","title":"Jó tudni!","items":["A <b>watt</b> James Watt skót feltaláló nevét viseli, aki a gőzgépet tökéletesítette."]}]}],
  leckek: [
    /* ------------------------------------------------------------ 15 */
    {
      n: 15, cim: "Egy test mozgása több erő hatására. Az eredő erő",
      tanterv: "Egy test mozgása több erő hatására. Az erők eredője",
      cel: ["megérteni, mi az eredő erő", "kiszámítani egy egyenes mentén ható erők eredőjét", "megfogalmazni, mikor van egy test nyugalomban vagy egyenletes mozgásban"],
      szoveg: `## Egyszerre több kölcsönhatás

A tárgyak rendszerint egyszerre több másik tárggyal vannak kölcsönhatásban, ezért egy pillanatban **több erő** hat rájuk. Ha az erők egymás után hatnának, más-más hatást okoznának. Ha egyszerre hatnak, a hatásuk **összeadódik**.

- Ha egy nyugvó testre csak balra mutató erő hat, a test balra indul el; ha csak jobbra mutató, jobbra.
- Ha mindkettő egyszerre hat, és egyenlő nagyságúak, a test **nyugalomban marad**.

:::def Meghatározás
Ha két vagy több erő együttesen ugyanazt a hatást váltja ki egy testen, mint egyetlen erő, akkor ezt az egyetlen erőt az erők **eredőjének** nevezzük (jele R).
:::

## Egy egyenes mentén ható erők

- **Azonos irányítás:** az eredő nagysága az erők nagyságának **összege**, irányítása ugyanaz.
- **Ellentétes irányítás:** az eredő nagysága a nagyobb és a kisebb erő **különbsége**, irányítása a nagyobbiké.

*Példa:* kötélhúzás – az egyik csapat 600 N-nal, a másik 550 N-nal húz. Az eredő 50 N, az erősebb csapat felé.

## Mi történik a testtel?

- Ha a (pontszerűnek tekintett) testre ható erők **eredője nulla**, a test **nyugalomban** van, vagy **egyenes vonalú egyenletes** mozgást végez.
- Ha az eredő **nem nulla**, a test **gyorsul**, **lassul** vagy **görbe pályán** mozog.`,
      jegyezd: ["Az eredő erő ugyanazt a hatást váltja ki, mint az erők együtt.", "Azonos irányítás: összeadjuk; ellentétes: kivonjuk.", "Ha az eredő nulla: nyugalom vagy egyenes vonalú egyenletes mozgás."],
      magyarazat: "eredo", kiserletezok: ["erok"],
      gyakorlo: ["eredo"],
      teszt: { cim: "Az eredő erő", kerdesek: [
        q("Két erő ugyanabba az irányba: 30 N és 50 N. Az eredő:", ["80 N", "20 N", "30 N", "1500 N"], 0),
        q("Két erő ellentétesen: 70 N és 40 N. Az eredő:", ["30 N, a 70 N-os felé", "110 N", "30 N, a 40 N-os felé", "0 N"], 0),
        q("Mi történik, ha az eredő nulla?", ["a test nyugalomban van vagy egyenletesen mozog", "a test gyorsul", "a test megáll mindig", "a test görbe pályán mozog"], 0),
        q("Kötélhúzás: 500 N és 500 N. Mi történik?", ["a kötél nem mozdul", "az egyik csapat nyer", "a kötél elszakad", "mindkét csapat elesik"], 0),
      ] },
      feladatok: [1],
      kiserletek: [{
        cim: "Két szállal húzott tárgy",
        kerdes: "Merre mozdul el a tárgy, ha egyszerre két irányba húzzuk?",
        eszkozok: ["egy kis tárgy (pl. radír, gyufásdoboz)", "két cérnaszál", "ragasztószalag"],
        menet: ["Ragassz a tárgy két oldalára egy-egy cérnát.", "Az egyik kezeddel az egyik, a másikkal a másik cérnát húzd úgy, hogy a cérnák hegyesszöget zárjanak be.", "Figyeld meg, merre halad a tárgy. Változtasd a húzás erősségét az egyik cérnán."],
        figyeld: ["Merre mozdul el a tárgy a két cérnához képest?", "Hogyan változik a mozgás iránya, ha az egyik cérnát erősebben húzod?"],
        kovetkeztetes: "A tárgy úgy mozog, mintha **egyetlen erő** hatna rá – a két húzás közötti irányban, közelebb az erősebbhez. Ez az egyetlen erő a két erő **eredője**.",
        forras: TK7 + ", 45. o.",
      }],
    },
    /* ------------------------------------------------------------ 16 */
    {
      n: 16, cim: "Az erők összeadása: a paralelogramma-szabály",
      tanterv: "Az erők összeadása. A paralelogramma-szabály",
      cel: ["két szöget bezáró erő eredőjét megszerkeszteni a paralelogramma-szabállyal", "kiszámítani két merőleges erő eredőjét"],
      szoveg: `## Ha az erők szöget zárnak be

Ha két erő nem egy egyenes mentén hat, az eredőt nem kapjuk meg egyszerű összeadással. Simon Stevin, Isaac Newton és Daniel Bernoulli munkái nyomán ismerjük a szabályt:

:::def A paralelogramma-szabály
- A két erővektort (F₁, F₂) **közös támadáspontból** rajzoljuk meg, léptékkel.
- Mindkét vektor végpontjából **párhuzamost** húzunk a másik vektorral: így egy **paralelogrammát** kapunk.
- Az eredő (R) a paralelogrammának a közös támadáspontból induló **átlója**.
:::

## Különleges esetek

- **Azonos irányú** erők: az eredő a két erő összege.
- **Ellentétes irányú** erők: az eredő a különbségük.
- **Egymásra merőleges** erők: a paralelogramma téglalap, az átlót Püthagorasz tételével számítjuk ki:

$$ R² = F₁² + F₂² $$

*Példa:* 30 N és 40 N, merőlegesen: R² = 900 + 1600 = 2500 → **R = 50 N**.

Ha több erő hat, a paralelogramma-szabályt **egymás után többször** alkalmazzuk: előbb két erőt adunk össze, majd az eredőjüket a harmadikkal, és így tovább.`,
      jegyezd: ["Paralelogramma-szabály: közös támadáspont, kiegészítés paralelogrammává, az eredő az átló.", "Merőleges erőknél: R² = F₁² + F₂²."],
      magyarazat: "vii-erok", kiserletezok: ["eroabra"],
      gyakorlo: ["eredo-meroleges", "ero-leptek"],
      teszt: { cim: "A paralelogramma-szabály", kerdesek: [
        q("Mi az eredő a paralelogramma-szabályban?", ["a közös pontból induló átló", "a paralelogramma kerülete", "a rövidebb oldal", "a két erő különbsége"], 0),
        q("6 N és 8 N merőlegesen. Az eredő:", ["10 N", "14 N", "2 N", "48 N"], 0),
        q("Mikor egyenlő az eredő a két erő összegével?", ["ha azonos irányúak", "ha merőlegesek", "ha ellentétesek", "mindig"], 0),
        q("Hogyan adunk össze három erőt?", ["kétszer alkalmazzuk a paralelogramma-szabályt", "összeadjuk a nagyságukat", "nem lehet", "csak ha egyenlők"], 0),
      ] },
      feladatok: [2],
      kiserletek: [{
        cim: "Két erő eredőjének meghatározása",
        kerdes: "Hogyan függ össze a két erő és az őket kiegyensúlyozó harmadik erő?",
        eszkozok: ["függőleges tábla nagy fehér papírral", "egy nagyon könnyű gyűrű", "három nyújthatatlan zsinór", "két csiga (a tábla két felső sarkán)", "ismert tömegű nehezékek (korongok)", "vonalzó, szögmérő, ceruza"],
        menet: ["Kössetek három zsinórt a gyűrűhöz. Kettőt vessetek át a csigákon, és akasszatok a végükre nehezékeket; a harmadikra középen lógjon egy nehezék.", "Várjátok meg, amíg a gyűrű nyugalomba kerül, és rajzoljátok a papírra a három zsinór irányát.", "A zsinórokban ható feszítőerő egyenlő a végükre akasztott nehezékek súlyával. Léptékkel rajzoljátok meg a három erővektort.", "Szerkesszétek meg a két ferde erő eredőjét a paralelogramma-szabállyal, és hasonlítsátok össze a harmadik erővel.", "Változtassátok meg a nehezékeket, és ismételjétek meg."],
        figyeld: ["Mekkora és merre mutat a két ferde erő eredője?", "Hogyan viszonyul a harmadik (függőleges) erőhöz?"],
        kovetkeztetes: "A gyűrű akkor van nyugalomban, ha a két csigán átvetett zsinór erejének **eredője ugyanakkora**, mint a harmadik erő, **ugyanazon az egyenesen** hat, de **ellentétes irányítású**. Az eredőt a paralelogramma-szabály adja meg.",
        forras: TK7 + ", 46. o.",
      }],
    },
    /* ------------------------------------------------------------ 17 */
    {
      n: 17, cim: "Több vektor összeadása: a sokszögszabály",
      tanterv: "Vektorok összeadása. A sokszögszabály",
      cel: ["több vektort összeadni a sokszögszabállyal"],
      szoveg: `## Gyorsabban, egyszerre

Ha egy testre egyszerre sok erő hat, a paralelogramma-szabály helyett egyszerűbb a **sokszögszabály**:

:::def A sokszögszabály
- Az első vektort a szokásos helyén rajzoljuk meg.
- A **második** vektort úgy toljuk el (iránya, irányítása, hossza nem változik!), hogy a kezdőpontja az első vektor **végpontjába** essen.
- A **harmadikat** a második végpontjából indítjuk, és így tovább.
- Az **eredő** az első vektor kezdőpontjától az utolsó vektor végpontjáig mutató vektor.
:::

A vektorok sorrendje tetszőleges – az eredő mindig ugyanaz lesz.

:::tudd Ha bezárul a sokszög
Ha az utolsó vektor végpontja visszaér az első vektor kezdőpontjába (a sokszög „bezárul”), az eredő **nulla**: a test egyensúlyban van.
:::

*Példa:* egy test 3 m-t megy keletre, 4 m-t északra, majd 3 m-t nyugatra. A vektorokat egymás után illesztve: az eredő elmozdulás 4 m északra.`,
      jegyezd: ["Sokszögszabály: a vektorokat egymás végéhez illesztjük; az eredő az első kezdőpontjától az utolsó végpontjáig mutat.", "Zárt sokszög: az eredő nulla."],
      magyarazat: "vii-erok", kiserletezok: ["eroabra"],
      gyakorlo: ["eredo-meroleges", "eredo"],
      teszt: { cim: "A sokszögszabály", kerdesek: [
        q("Honnan indul a második vektor a sokszögszabályban?", ["az első vektor végpontjából", "az első vektor kezdőpontjából", "bárhonnan", "az origóból"], 0),
        q("Mit jelent, ha a sokszög bezárul?", ["az eredő nulla", "az eredő nagyon nagy", "a vektorok egyenlők", "hiba történt"], 0),
        q("Számít-e a vektorok sorrendje?", ["nem, az eredő ugyanaz", "igen, mindig más", "csak két vektornál", "csak merőlegeseknél"], 0),
      ] },
      feladatok: [1, 2],
      kidolgozott: [
        { cim: "három elmozdulás", feladat: "Egy hajó 30 km-t halad keletre, majd 40 km-t északra, végül 30 km-t nyugatra. Mekkora az eredő elmozdulása?",
          megoldas: "A vektorokat egymás végéhez illesztjük. A keleti és a nyugati 30 km kiejti egymást (azonos nagyságú, ellentétes irányítású).\n\nMarad az északi 40 km: az eredő elmozdulás **40 km északra**. A megtett út viszont 30 + 40 + 30 = **100 km**." },
      ],
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 18 */
    {
      n: 18, cim: "Egy erő felbontása két, egymásra merőleges összetevőre",
      tanterv: "Egy erő felbontása két, egymásra merőleges összetevőre",
      cel: ["felbontani egy erőt két, egymásra merőleges összetevőre", "kiszámítani az összetevőket Püthagorasz tételével"],
      szoveg: `## Az összeadás fordítva

Egy ferdén húzott szánkóra ható erő egyszerre két dolgot tesz: **előre** viszi a szánkót, és kicsit **felfelé** is húzza. A két hatást úgy látjuk, ha az erőt két, egymásra merőleges **összetevőre** bontjuk.

:::def Hogyan bontunk fel egy erőt?
- Felveszünk két, egymásra merőleges irányt (pl. vízszintes és függőleges) az erő támadáspontjában.
- Az erővektor végpontjából **merőlegeseket** bocsátunk a két irányra.
- A merőlegesek talppontjáig tartó két vektor az erő két **összetevője**. Ezek összege – a paralelogramma-szabállyal – éppen az eredeti erő.
:::

A felbontás tehát a paralelogramma-szabály **fordított** alkalmazása: az adott erő az átló, az összetevők a (téglalap alakú) paralelogramma oldalai. Ezért:

$$ F² = F<sub>x</sub>² + F<sub>y</sub>² $$

*Példa:* egy 50 N-os ferde húzóerő vízszintes összetevője 40 N. A függőleges: F<sub>y</sub>² = 2500 − 1600 = 900 → **F<sub>y</sub> = 30 N**.`,
      jegyezd: ["A felbontás a paralelogramma-szabály fordítottja.", "Merőleges összetevőknél: F² = Fₓ² + F_y²."],
      magyarazat: "vii-erok",
      gyakorlo: ["pitagorasz", "eredo-meroleges"],
      teszt: { cim: "Az erő felbontása", kerdesek: [
        q("Mi a felbontás?", ["a paralelogramma-szabály fordított alkalmazása", "két erő összeadása", "az erő megmérése", "az erő megszüntetése"], 0),
        q("Egy 10 N-os erő egyik merőleges összetevője 6 N. A másik:", ["8 N", "4 N", "16 N", "60 N"], 0),
        q("Mit csinál a ferdén húzott szánkóra ható erő függőleges összetevője?", ["kicsit megemeli a szánkót", "előre viszi", "lenyomja", "semmit"], 0),
      ] },
      feladatok: [3],
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 19 */
    {
      n: 19, cim: "A tehetetlenség elve",
      tanterv: "Kölcsönhatás: a tehetetlenség elve",
      cel: ["megfogalmazni a tehetetlenség elvét", "megmagyarázni vele hétköznapi jelenségeket", "megérteni, mi a fizikai elv"],
      szoveg: `## Mit tapasztalunk a buszon?

- Hirtelen fékezéskor előrebukunk, hirtelen induláskor hátradőlünk.
- Ha a busz nagy sebességgel kanyarodik, úgy érezzük, kifelé nyomnak bennünket.

:::def Meghatározás
A **tehetetlenség** a testeknek és anyagoknak az a tulajdonsága, hogy ellenállnak egy vonatkoztatási rendszerhez viszonyított nyugalmi vagy egyenes vonalú egyenletes mozgásállapotuk megváltoztatásának.
:::

:::def A tehetetlenség elve
Minden test megőrzi nyugalmi állapotát vagy egyenes vonalú egyenletes mozgását mindaddig, amíg más testek hatása ennek megváltoztatására nem kényszeríti.
:::

Az első alapelveket **Galileo Galilei** fogalmazta meg; **Isaac Newton** 1687-ben, a *Philosophiae Naturalis Principia Mathematica* című művében mondta ki a tehetetlenség elvét – ezzel megalapozta a klasszikus mechanikát.

:::tudd Mi az elv?
A fizikában az **elvek** általánosan érvényes igazságok: a valóság megfigyeléséből fogalmazzuk meg őket, nem bizonyítjuk őket – belőlük bizonyítjuk a törvényeket –, és soha nem cáfolták meg őket. Az elvek a fizika elméleti alapjai.
:::

## A buszon tehát…

- **fékezéskor** a testünk igyekszik megtartani a Földhöz viszonyított sebességét → előrebukunk;
- **induláskor** igyekszik megőrizni a nyugalmi állapotát → hátradőlünk;
- **kanyarban** igyekszik megtartani a mozgás irányát → a kanyar külső oldala felé „csúszunk”.`,
      jegyezd: ["A tehetetlenség elve: a test megőrzi nyugalmi vagy egyenes vonalú egyenletes mozgásállapotát, amíg más test hatása nem változtatja meg.", "Az elveket megfigyelésből általánosítjuk, nem bizonyítjuk."],
      magyarazat: "tehetetlenseg", kiserletezok: ["tehetetlenseg"],
      teszt: { cim: "A tehetetlenség elve", kerdesek: [
        q("Ki mondta ki a tehetetlenség elvét a Principiában?", ["Isaac Newton", "Arkhimédész", "Blaise Pascal", "James Watt"], 0),
        q("A busz hirtelen fékez. Merre bukunk?", ["előre", "hátra", "oldalra", "sehova"], 0),
        q("Mi kell egy test mozgásállapotának megváltoztatásához?", ["egy másik test hatása", "semmi", "hosszú idő", "sötétség"], 0),
        q("Melyik állítás igaz az elvekre?", ["megfigyelésen alapulnak, nem bizonyítjuk őket", "levezetjük őket törvényekből", "gyakran megcáfolják őket", "csak a matematikában vannak"], 0),
      ] },
      feladatok: [4],
      kiserletek: [{
        cim: "Gördeszkán",
        kerdes: "Hogyan nyilvánul meg a tehetetlenség, amikor gördeszkán állunk?",
        eszkozok: ["egy gördeszka", "sima, vízszintes padló (az udvar)"],
        menet: ["Állj rá a gördeszkára mozdulatlanul: elindul magától?", "Lökd el magad egyszer a lábaddal, majd tartsd a lábad a deszkán.", "Gurulás közben hirtelen tedd le a lábad a földre."],
        figyeld: ["Mi történik a gördeszkával, amikor már nem lököd magad?", "Mi történik veled, amikor hirtelen leteszed a lábad?"],
        kovetkeztetes: "A nyugalomban levő gördeszka magától nem indul el. A meglökött gördeszka – a tehetetlensége miatt – egy ideig magától is gurul. Ha hirtelen leteszed a lábad, a deszka (és a tested) folytatná a mozgását, ezért kissé elveszíted az egyensúlyodat. A mozgásállapot megváltoztatásához **külső hatás** kell.",
        vigyazz: "Csak sík, forgalomtól mentes helyen, lassan próbáld ki – ha van, viselj bukósisakot!",
        forras: TK7 + ", 25. o.",
      }],
    },
    /* ------------------------------------------------------------ 20 */
    {
      n: 20, cim: "A hatás és visszahatás elve",
      tanterv: "Kölcsönhatás: a hatás és visszahatás elve",
      cel: ["megfogalmazni a hatás és visszahatás elvét", "felismerni a hatás–visszahatás erőpárokat", "megérteni, miért nem semlegesítik egymást"],
      szoveg: `## Miért nem indul el a csónak?

Ha a csónakban ülve a saját vitorládra fújsz, a csónak nem indul el. Ha a babakocsit tolod, a fogantyú hátrafelé nyomja a kezedet. Ha gördeszkán állva eltolod magadtól a falat, te gurulsz hátra.

:::def A hatás és visszahatás elve
Ha egy test erővel hat egy másik testre (**hatás**), akkor a másik test is erővel hat az elsőre (**visszahatás**). A két erő **egyenlő nagyságú**, **azonos irányú**, de **ellentétes irányítású**.
:::

- Minden erőnek van párja: minden hatáshoz tartozik egy visszahatás.
- A hatás és a visszahatás **soha nem ugyanarra a testre** hat – a támadáspontjuk két különböző testen van. Ezért **nem semlegesítik** egymást.
- A hatásuk mégis különböző lehet, a testek tömegétől függően: a falat tolva te gurulsz el, nem a fal.

:::figyelj Vigyázz!
Ha két egyenlő nagyságú, ellentétes irányítású erő **ugyanarra a testre** hat (például az asztalon fekvő könyvre a súlya és az asztal tartóereje), az **nem** hatás–visszahatás erőpár!
:::

## Magyarázatok

- **A csónak:** a kifújt levegő előre tolja a vitorlát, de a levegő ugyanakkora erővel hátra is tolja a fújó fiút – és vele a csónakot. A két hatás kiegyenlíti egymást.
- **A babakocsi:** az anya előre tolja a kocsit, a kocsi a fogantyún át ugyanakkora erővel hátrafelé nyomja az anya kezét.`,
      jegyezd: ["Hatás és visszahatás: egyenlő nagyságú, ellentétes irányítású erők.", "Mindig két különböző testre hatnak, ezért nem semlegesítik egymást."],
      magyarazat: "kolcsonhatas", kiserletezok: ["hatasok"],
      teszt: { cim: "Hatás és visszahatás", kerdesek: [
        q("A hatás és a visszahatás…", ["egyenlő nagyságú, ellentétes irányítású", "különböző nagyságú", "azonos irányítású", "ugyanarra a testre hat"], 0),
        q("Miért nem semlegesíti egymást a hatás és a visszahatás?", ["mert különböző testekre hatnak", "mert különböző nagyságúak", "mert merőlegesek", "mert az egyik nulla"], 0),
        q("A Föld vonzza az almát. Mi a visszahatás?", ["az alma ugyanakkora erővel vonzza a Földet", "a fa tartja az almát", "a levegő ellenállása", "nincs visszahatás"], 0),
        q("Az asztalon fekvő könyv súlya és a tartóerő…", ["NEM hatás–visszahatás pár (ugyanarra a testre hatnak)", "hatás–visszahatás pár", "eredője nem nulla", "különböző nagyságú"], 0),
      ] },
      feladatok: [5],
      kiserletek: [{
        cim: "Hatás és visszahatás gördeszkán",
        kerdes: "Mi történik velünk, ha egy rögzített testet tolunk vagy húzunk?",
        eszkozok: ["egy gördeszka", "egy zsinór", "egy fal vagy rögzített test (pl. korlát)", "két kiskocsi, rajtuk egy-egy mágnes (azonos pólusokkal egymás felé), egy őket összekötő cérna, olló"],
        menet: ["Tedd a gördeszkát a fal mellé, hosszával a falra merőlegesen. Állj rá, és told el a falat a tenyereddel.", "Köss egy zsinórt a korláthoz. Állj a gördeszkára, és húzd magad felé a zsinór végét.", "Tegyétek a két mágneses kiskocsit egymás mellé úgy, hogy a cérna összetartsa őket, majd vágjátok el a cérnát."],
        figyeld: ["Merre mozdulsz el, amikor a falat tolod? És amikor a zsinórt húzod?", "Mi történik a kiskocsikkal a cérna elvágásakor?"],
        kovetkeztetes: "Ha a falat tolod, a fal **ugyanakkora, ellentétes irányítású** erővel tol vissza – ezért gurulsz el tőle. Ha a zsinórt húzod, a korlát magához húz. A cérna elvágásakor **mindkét** kiskocsi elindul, ellentétes irányba: a mágnesek egymást taszítják. Minden hatáshoz tartozik egy visszahatás.",
        forras: TK7 + ", 27. o.",
      }],
    },
    /* ------------------------------------------------------------ 21 */
    {
      n: 21, cim: "A súly. A tömeg és a súly különbsége",
      tanterv: "A súly. A tömeg és a súly közötti különbség",
      cel: ["megnevezni a súlyvektor jellemzőit", "kiszámítani a súlyt: G = m · g", "megkülönböztetni a tömeget és a súlyt"],
      szoveg: `## Miért könnyebb lefelé kerékpározni?

A talaj közelében elengedett testek a Föld felé esnek; a lejtőn hagyott test lecsúszik. Egy tárgyat könnyebb lefelé húzni, mint fölfelé. Mindennek oka a **súly**.

:::def A súly
A súly (G) az az erő, amellyel a Föld magához vonzza a közelében levő testeket. Vektoriális mennyiség:
- **támadáspontja** a test **súlypontja**;
- **iránya** függőleges, **irányítása** lefelé, a Föld középpontja felé;
- **nagysága**: **G = m · g**, ahol g a hely nehézségi gyorsulása (Romániában a tenger szintjén kb. 9,8 N/kg).
:::

- A súly egy skalár (a tömeg) és egy vektor (a nehézségi gyorsulás) szorzata.
- A **függőleges** iránya a Föld különböző pontjain más: Európában más, mint Afrikában – mindenhol a Föld középpontja felé mutat.
- A g értéke függ a **magasságtól** (feljebb kisebb) és a **földrajzi szélességtől** (a sarkokon nagyobb, az Egyenlítőn kisebb).
- A Földtől távoli űrhajók és űrhajósok szinte nem éreznek vonzást: **súlytalanság** állapotában vannak.

## Hatás és visszahatás

Ha a Föld vonzza a testet, a test is ugyanakkora erővel vonzza a Földet (ennek támadáspontja a Föld középpontja). A Föld óriási tömege miatt ennek nincs látható hatása.

## Tömeg és súly

| | Tömeg (m) | Súly (G) |
| Mi ez? | a tehetetlenség mértéke | a Föld vonzóereje |
| Milyen mennyiség? | skaláris | vektoriális |
| Mértékegysége | kilogramm (kg) | newton (N) |
| Mérőeszköze | mérleg | dinamométer |
| Más égitesten | ugyanannyi | megváltozik |`,
      jegyezd: ["A súly: függőlegesen lefelé mutat, támadáspontja a súlypont, nagysága G = m · g.", "A tömeg skalár (kg, mérleg), a súly vektor (N, dinamométer)."],
      magyarazat: "suly", kiserletezok: ["suly"],
      gyakorlo: ["suly", "suly-hold", "tomeg-sulybol"],
      teszt: { cim: "A súly", kerdesek: [
        q("Merre mutat a súly?", ["függőlegesen lefelé, a Föld középpontja felé", "vízszintesen", "felfelé", "a Nap felé"], 0),
        q("Hol van a súly támadáspontja?", ["a test súlypontjában", "a test tetején", "a Föld középpontjában", "a talajon"], 0),
        q("Egy 8 kg-os test súlya a Földön (g = 10 N/kg):", ["80 N", "8 N", "0,8 N", "800 N"], 0),
        q("Mi változik meg, ha a testet a Holdra visszük?", ["a súlya", "a tömege", "mindkettő", "egyik sem"], 0),
        q("Mivel mérjük a súlyt?", ["dinamométerrel", "mérleggel", "vonalzóval", "hőmérővel"], 0),
      ] },
      feladatok: [6],
      kiserletek: [{
        cim: "Miért lesz egyre nehezebb a szatyor?",
        kerdes: "Hogyan függ a Föld vonzóereje a tárgyak tömegétől?",
        eszkozok: ["egy erős szatyor", "néhány tárgy (könyvek, kulacs)", "dinamométer (ha van)"],
        menet: ["Tegyél a szatyorba néhány tárgyat, és emeld meg egy kézzel.", "Tegyél bele még tárgyakat, és emeld meg újra.", "Ha van dinamométer, akaszd rá a szatyrot mindkét esetben."],
        figyeld: ["Mikor kell nagyobb erővel tartanod a szatyrot?"],
        kovetkeztetes: "Ahogy nő a szatyor tartalmának tömege, úgy nő az az erő is, amellyel a Föld lefelé vonzza: ez a **súly** (súlyerő). A súly egyenesen arányos a tömeggel: G = m · g.",
        forras: TK7 + ", 28. o.",
      }],
    },
    /* ------------------------------------------------------------ 22 */
    {
      n: 22, cim: "A rugalmassági erő",
      tanterv: "Példák erőkre: a rugalmassági erő",
      cel: ["megnevezni a rugalmassági erő jellemzőit", "alkalmazni az F = k · Δl összefüggést", "megnevezni a rugalmassági erő hatás–visszahatás párját"],
      szoveg: `## A bungee jumping és a lengéscsillapító

Ha a bungee jumpinggal ugró acélkábelt használna, a megállás nagyon hirtelen lenne, és a teste a tehetetlensége miatt megsérülhetne. A **rugalmas kötél** fokozatosan lassítja le. A kerékpárok, autók **lengéscsillapítói** ugyanígy, rugókkal tompítják az út rázkódásait.

## A rugalmassági erő

:::def Meghatározás
Az alakváltozást szenvedett rugalmas test **rugalmassági erővel** hat azokra a testekre, amelyekkel érintkezik – igyekszik visszanyerni eredeti alakját.
:::

- **Mikor hat?** Ha a rugalmas test alakja megváltozott (rugalmas alakváltozás). A gyurmánál nem: az alakváltozása rugalmatlan.
- **Merre mutat?** Az alakváltozással **ellentétesen**: a megnyújtott rugó **húzza**, az összenyomott rugó **taszítja** a hozzá kapcsolódó testet.
- **Mekkora?** A rugalmassági erő nagysága egyenlő az alakváltoztató erőével: **F = k · Δl**, ahol k a rugó **rugalmassági állandója** (N/m), Δl a megnyúlás (összenyomódás).

:::tudd Az ideális rugó
A rugót **ideálisnak** tekintjük, ha a tömege elhanyagolható, és mindkét végén egyenlő nagyságú erővel hat a hozzá kapcsolódó testekre.
:::

## Hatás és visszahatás

A merev test **alakváltoztató erővel** hat a rugalmas testre, a rugalmas test **rugalmassági erővel** hat vissza. A két erő egyenlő nagyságú és ellentétes irányítású.`,
      jegyezd: ["A rugalmassági erő az alakváltozással ellentétes irányítású.", "Nagysága: F = k · Δl (k: rugalmassági állandó, N/m).", "Párja: az alakváltoztató erő."],
      magyarazat: "rugo", kiserletezok: ["rugo"],
      gyakorlo: ["rugalmassagi-allando", "rugo-aranyos"],
      teszt: { cim: "A rugalmassági erő", kerdesek: [
        q("Merre mutat a megnyújtott rugó rugalmassági ereje?", ["a megnyúlással ellentétesen (visszahúz)", "a megnyúlás irányában", "felfelé mindig", "vízszintesen"], 0),
        q("Egy rugó k = 100 N/m, megnyúlása 5 cm. A rugalmas erő:", ["5 N", "500 N", "20 N", "0,05 N"], 0),
        q("Mi a rugalmassági erő hatás–visszahatás párja?", ["az alakváltoztató erő", "a súly", "a súrlódás", "nincs párja"], 0),
        q("Miért használnak rugalmas kötelet a bungee jumpingnál?", ["fokozatosan lassít, nem hirtelen", "mert olcsóbb", "mert könnyebb", "mert gyorsít"], 0),
      ] },
      feladatok: [7],
      kiserletek: [
        {
          cim: "A gumigyűrű és a pohár",
          kerdes: "Miért bírja megtartani a rugalmas gyűrű a pohárba rakott tárgyakat?",
          eszkozok: ["egy rugalmas (befőttes) gumigyűrű", "egy ívpapír a falon", "egy ceruza", "egy műanyag pohár", "cérna", "apró tárgyak (radír, érmék)"],
          menet: ["Ragaszd az ívpapírt a falra, és rögzítsd a gumigyűrűt a papír egy pontjához.", "Lyukaszd ki három helyen a pohár peremét, és cérnával kösd a gyűrűhöz.", "Jelöld meg a gyűrű alsó szélének helyét.", "Tegyél egymás után egy-egy tárgyat a pohárba, és minden alkalommal jelöld meg a gyűrű alsó szélét."],
          figyeld: ["Hogyan változik a gyűrű megnyúlása, ahogy nő a pohár terhe?", "Miért nem esik le a pohár?"],
          kovetkeztetes: "A pohár egyre nehezebb, mégsem esik le, mert a megnyúlt gumi megtartja: **rugalmassági erővel** hat a pohárra. A gumi annál jobban megnyúlik, minél nagyobb erő hat rá.",
          forras: TK7 + ", 30. o.",
        },
        {
          cim: "A megnyúlás és az alakváltoztató erő",
          kerdes: "Hogyan függ a rugó megnyúlása a rá ható erőtől?",
          eszkozok: ["mutatóval ellátott rugó állványon", "milliméterpapír", "cérna és ismert tömegű testek"],
          menet: ["Akaszd a rugót az állványra, és jelöld meg a milliméterpapíron a mutató kezdeti helyét.", "Akassz a rugóra egymás után 7 különböző tömegű testet, és jelöld meg a mutató helyzeteit.", "Írd táblázatba a tömegeket, a súlyokat (G = m · g) és a megnyúlásokat, és számítsd ki minden mérésre: k = G / Δl.", "Ábrázold grafikonon a megnyúlást az erő függvényében."],
          figyeld: ["Állandó-e a k hányados?", "Milyen alakú a grafikon?"],
          tablazat: { fej: ["Sorsz.", "m (kg)", "G (N)", "Δl (m)", "k = G / Δl (N/m)"], sorok: 7 },
          kovetkeztetes: "A megnyúlás **egyenesen arányos** az alakváltoztató erővel (a súllyal), a k hányados (a mérési hibán belül) **állandó**. A grafikon origón átmenő egyenes. Ez az **F = k · Δl** összefüggés.",
          forras: TK7 + ", 31–32. o.",
        },
      ],
    },
    /* ------------------------------------------------------------ 23 */
    {
      n: 23, cim: "A feszítőerő a fonálban",
      tanterv: "Példák erőkre: a fonálban fellépő feszítőerő (kötélerő)",
      cel: ["megnevezni a feszítőerő jellemzőit", "meghatározni a feszítőerőt egyszerű helyzetekben"],
      szoveg: `## Kötelek, zsinórok, kábelek

Sokszor a testek kölcsönhatását **nyújthatatlan szálak** közvetítik: zsinórok, kötelek, kábelek (a szánkót húzó kötél, a darukábel, a lámpát tartó vezeték).

:::def Meghatározás
Azt az erőt, amellyel a megfeszített szál a hozzá kötött testre hat, a szálban fellépő **feszítőerőnek** (kötélerőnek) nevezzük. Jele: T.
:::

- **Mikor hat?** Ha a szál a testhez van kötve, és **meg van feszítve**. A lazán lógó cérna nem hat a testre.
- **Merre mutat?** A szál mentén, **a testtől a szál felé**. Szállal csak **húzni** lehet, tolni nem.
- Egy **merev rúd** viszont húzni és tolni is tud: a rúdban ható erő mutathat a test felé (tolás) vagy a testtől (húzás).
- **Mekkora?** Nincs rá képlet: a többi erőből határozzuk meg. A függőlegesen felfüggesztett, nyugvó testnél: **T = G**.

:::tudd Az ideális szál
A szálat **ideálisnak** tekintjük, ha a tömege elhanyagolható, és ugyanaz a szál mindkét végén egyenlő nagyságú erővel hat. Ha egy testre két **különböző** szál hat, a feszítőerők általában eltérők.
:::

## Hatás és visszahatás

A test **alakváltoztató erővel** hat a szálra, a szál a **feszítőerővel** hat vissza a testre.`,
      jegyezd: ["A feszítőerő a szál mentén, a testtől a szál felé mutat; szál csak húzni tud.", "Függőlegesen lógó, nyugvó testnél: T = G."],
      magyarazat: "suly",
      gyakorlo: ["suly"],
      teszt: { cim: "A feszítőerő", kerdesek: [
        q("Merre mutat a feszítőerő?", ["a szál mentén, a testtől a szál felé", "a test felé", "mindig lefelé", "merőlegesen a szálra"], 0),
        q("Mit tud egy szál?", ["csak húzni", "húzni és tolni", "csak tolni", "semmit"], 0),
        q("Egy 3 kg-os lámpa lóg egy vezetéken. A feszítőerő (g = 10 N/kg):", ["30 N", "3 N", "0,3 N", "300 N"], 0),
        q("Mikor nem hat a cérna a testre?", ["ha lazán lóg", "ha megfeszül", "ha függőleges", "mindig hat"], 0),
      ] },
      feladatok: [8],
      kiserletek: [{
        cim: "Miért bírja a cérna?",
        kerdes: "Mikor hat a cérna a hozzá kötött tárgyra?",
        eszkozok: ["cérna", "különböző tömegű tárgyak", "egy ívpapír a falon"],
        menet: ["Rögzítsd a cérna egyik végét a falra ragasztott papír egy pontjához.", "A másik végét kösd egymás után különböző tárgyakhoz, és hagyd függőlegesen lógni.", "Mindig jelöld meg a cérna végének helyét.", "Tedd az egyik tárgyat a cérnával együtt az asztalra úgy, hogy a cérna lazán lógjon."],
        figyeld: ["Változik-e a cérna hossza a különböző tárgyaknál?", "Hat-e a laza cérna a tárgyra?"],
        kovetkeztetes: "A megfeszített cérna tartja a tárgyat: **feszítőerővel** hat rá. A cérna hossza alig változik – a szál **nyújthatatlan**. Ha a cérna lazán lóg, nem feszül meg, és nem hat a tárgyra.",
        forras: TK7 + ", 35. o.",
      }],
    },
    /* ------------------------------------------------------------ 24 */
    {
      n: 24, cim: "Az alátámasztási felület merőleges visszahatása (tartóerő)",
      tanterv: "Példák erőkre: a nyomóerő és a felület tartóereje",
      cel: ["megnevezni a tartóerő jellemzőit", "meghatározni a tartóerőt vízszintes felületen"],
      szoveg: `## Miért nem esik le a könyv az asztalról?

A polcon, az asztalon fekvő tárgyak nem mozognak a Föld felé, pedig hat rájuk a súlyuk. Az alátámasztó felülettel való kölcsönhatás **kiegyenlíti** a Földdel való kölcsönhatást.

Egy rugalmas textílián a nehezebb tárgy jobban behorpasztja a felületet. Az asztallapon nem látunk alakváltozást – az asztalt **merev testnek** tekintjük –, mégis hat a tárgyra.

:::def A tartóerő
Az alátámasztott testre a felület **merőleges visszahatással** (tartóerővel) hat. Jele: N.
- Mindig **merőleges** a felületre.
- A **felülettől a test felé** mutat (a felület csak tolni tudja a testet, magához húzni nem).
- Nagyságára nincs képlet; a többi erőből határozzuk meg. A **vízszintes** felületen nyugvó testnél: **N = G**.
:::

## A nyomóerő

A test a felületet a **merőleges nyomóerővel** nyomja. A nyomóerő és a tartóerő **hatás–visszahatás** erőpár: egyenlő nagyságúak, ellentétes irányításúak, és az egyik a felületre, a másik a testre hat.

:::figyelj Vigyázz!
A súly és a tartóerő **nem** hatás–visszahatás pár, bár vízszintes felületen egyenlők: mindkettő ugyanarra a testre hat. A súly párja az az erő, amellyel a test vonzza a Földet.
:::`,
      jegyezd: ["A tartóerő merőleges a felületre, a felülettől a test felé mutat.", "Vízszintes felületen, nyugalomban: N = G.", "A nyomóerő és a tartóerő hatás–visszahatás pár."],
      magyarazat: "suly",
      teszt: { cim: "A tartóerő", kerdesek: [
        q("Milyen irányú a tartóerő?", ["merőleges a felületre", "párhuzamos a felülettel", "mindig függőleges", "mindig vízszintes"], 0),
        q("Egy 2 kg-os könyv az asztalon nyugszik. A tartóerő (g = 10 N/kg):", ["20 N", "2 N", "0 N", "200 N"], 0),
        q("Mi a tartóerő hatás–visszahatás párja?", ["a test nyomóereje a felületre", "a test súlya", "a súrlódás", "a feszítőerő"], 0),
        q("Ha a dobozt felülről még le is nyomjuk, a tartóerő…", ["nő", "csökken", "nem változik", "nulla lesz"], 0),
      ] },
      feladatok: [9],
      kiserletek: [{
        cim: "Mi a merev test?",
        kerdes: "Hogyan tartja meg a felület a rátett tárgyakat?",
        eszkozok: ["két eltérő tömegű tárgy", "egy rugalmas felület (kifeszített textil, pl. egy kendő két szék között)", "egy fafelület (asztal vagy polc)"],
        menet: ["Tedd a két tárgyat egymás után a kifeszített textilre.", "Tedd őket ugyanígy az asztalra is."],
        figyeld: ["Mekkora horpadást okoz a két tárgy a textilen?", "Látsz-e alakváltozást az asztalon?"],
        kovetkeztetes: "A rugalmas textil a nehezebb tárgy alatt jobban behorpad – a felület annál nagyobb erővel tartja a tárgyat, minél nagyobb a súlya. Az asztallapon nem látunk alakváltozást: ezt a testet **merevnek** tekintjük, de ugyanúgy **tartóerővel** hat a rátett tárgyakra.",
        forras: TK7 + ", 37. o.",
      }],
    },
    /* ------------------------------------------------------------ 25 */
    {
      n: 25, cim: "A súrlódási erő. A csúszási súrlódási együttható",
      tanterv: "Példák erőkre: a súrlódási erő",
      cel: ["megkülönböztetni a nyugalmi, a tapadási és a csúszási súrlódást", "megmérni a súrlódási erőt", "alkalmazni az F_f = μ · N összefüggést"],
      szoveg: `## Miért bordázott a cipőtalp?

A bakancs talpát és a gumiabroncsot úgy készítik, hogy **ne csússzon**: a haladáshoz tapadás kell. A sárban, a jégen elcsúszunk.

Ha két könyv lapjait egymásba illesztjük, alig tudjuk szétválasztani őket: a lapok között **súrlódás** lép fel. A felületek nagyító alatt érdesek: dombok és völgyek akadnak egymásba.

## A súrlódás fajtái

- **Nyugalmi súrlódás:** ha kis erővel húzzuk a testet, nem mozdul meg – a nyugalmi súrlódási erő éppen akkora, mint a húzóerő.
- **Tapadási súrlódás:** a húzóerő egy értékénél a test hirtelen elindul. A súrlódási erő ekkori, legnagyobb értéke a tapadási súrlódási erő.
- **Csúszási súrlódás:** a csúszó testre ható súrlódás; kisebb, mint a tapadási. Egyenletes húzásnál a húzóerő egyenlő vele.
- **Gördülési súrlódás:** sokkal kisebb – ezért könnyebb a könyvet ceruzákon gurítva tolni.

## Mitől függ a csúszási súrlódás?

- **Nem függ** az érintkezési felület **nagyságától**.
- **Függ** a felületek **simaságától** és anyagától.
- **Egyenesen arányos** a felületre ható **merőleges nyomóerővel** (vízszintes felületen a test súlyával).

$$ F_f = μ · N $$

A **μ** (mű) a **csúszási súrlódási együttható**: a két érintkező felület anyagától és simaságától függ, és nincs mértékegysége.

## Merre mutat?

A súrlódási erő a csúszással (vagy a csúszási hajlammal) **ellentétes** irányítású. Néha akadályozza a mozgást (a szánkó a havon), máskor **segíti**: járáskor a lábunk hátrafelé tolja a talajt, és a súrlódás visz előre. A könyvön fekvő tárgyat a súrlódás viszi magával, amikor a könyvet mozgatjuk.

## Hatás és visszahatás

Ha az A test a B testen csúszik, két súrlódási erő lép fel: az egyik az A-ra, a másik a B-re hat – egyenlő nagyságú, ellentétes irányítású erők.

:::tudd Hasznos és káros súrlódás
**Hasznos:** járás, fékezés, írás, csomókötés, a hegedű hangja, a meteoritok elégése a légkörben. **Káros:** nehezíti a mozgást, koptatja az abroncsot és a cipősarkot. Csökkentésére kenőanyagot (olajat, vazelint) és golyóscsapágyat használunk.
:::`,
      jegyezd: ["Nyugalmi, tapadási, csúszási és gördülési súrlódás.", "A csúszási súrlódás: F_f = μ · N; nem függ az érintkezési felület nagyságától.", "A súrlódási erő a csúszással ellentétes irányítású."],
      magyarazat: "surlodas", kiserletezok: ["surlodas"],
      gyakorlo: ["surlodasi-egyutthato", "surlodas-nyomoero"],
      teszt: { cim: "A súrlódás", kerdesek: [
        q("Melyik a legnagyobb?", ["a tapadási súrlódás", "a csúszási súrlódás", "a gördülési súrlódás", "egyformák"], 0),
        q("Mitől NEM függ a csúszási súrlódás?", ["az érintkezési felület nagyságától", "a nyomóerőtől", "a felületek simaságától", "a felületek anyagától"], 0),
        q("N = 50 N, μ = 0,2. A csúszási súrlódási erő:", ["10 N", "250 N", "50,2 N", "0,004 N"], 0),
        q("Mi visz előre járáskor?", ["a talaj és a talp közötti súrlódás", "a súlyunk", "a levegő", "a tehetetlenség"], 0),
        q("Mi a μ mértékegysége?", ["nincs mértékegysége", "N", "N/m", "kg"], 0),
      ] },
      feladatok: [10],
      kiserletek: [
        {
          cim: "A csúszási súrlódás vizsgálata",
          kerdes: "Mitől függ a csúszási súrlódási erő, és mekkora a súrlódási együttható?",
          eszkozok: ["kampós, lyukas fahasáb", "dinamométer", "ismert tömegű testek", "ívpapír", "a hasáb alapjával egyező méretű fém-, műanyag- és kartonlapok"],
          menet: ["Húzd a hasábot a dinamométerrel egyenletesen, vízszintesen az asztalon. Figyeld: mekkora erőnél indul el, és mennyit mutat egyenletes mozgáskor?", "a) Húzd a hasábot a legnagyobb, majd a legkisebb oldalán.", "b) Húzd a hasábot különböző anyagú lapokon.", "c) Tegyél a hasábra egyenként egy, kettő, három nehezéket, és minden esetben mérd meg a húzóerőt.", "d) Írd táblázatba a súlyokat (N = G) és a súrlódási erőket, számítsd ki: μ = F_f / N, és rajzold meg az F_f–N grafikont."],
          figyeld: ["Mekkora erőnél indul el a hasáb, és mekkora kell az egyenletes húzáshoz?", "Változik-e a súrlódás az érintkezési felület nagyságával? Az anyaggal? A nyomóerővel?"],
          tablazat: { fej: ["Sorsz.", "N = G (N)", "F_f (N)", "μ = F_f / N"], sorok: 6 },
          kovetkeztetes: "Az indításhoz nagyobb erő kell (**tapadási** súrlódás), mint az egyenletes húzáshoz (**csúszási** súrlódás). A csúszási súrlódási erő **nem függ** az érintkezési felület nagyságától, **függ** a felületek simaságától, és **egyenesen arányos** a nyomóerővel. A μ hányados állandó – ez a **csúszási súrlódási együttható**: F_f = μ · N.",
          forras: TK7 + ", 41–42. o.",
        },
        {
          cim: "Ki hozza mozgásba a könyvet?",
          kerdes: "Hogyan hat egymásra két, egymáson csúszó test?",
          eszkozok: ["fényes műanyag fólia", "egy könyv", "egy radírgumi"],
          menet: ["Rögzítsd a fóliát az asztalra, tedd rá a könyvet, a könyvre a radírt.", "Nyomd le a radírt, és – a könyv érintése nélkül – húzd magad felé."],
          figyeld: ["Mi történik a könyvvel?"],
          kovetkeztetes: "A könyv is feléd csúszik. A könyv súrlódási erővel akadályozza a radír csúszását; a hatás–visszahatás elve szerint a radír **ugyanakkora, ellentétes irányítású** súrlódási erővel hat a könyvre – ez hozza mozgásba.",
          forras: TK7 + ", 43. o.",
        },
      ],
    },
    /* ------------------------------------------------------------ 26 */
    {
      n: 26, cim: "Egy test mozgása lejtőn",
      tanterv: "Egy test mozgása lejtőn",
      cel: ["felbontani a súlyt a lejtővel párhuzamos és arra merőleges összetevőre", "megmagyarázni, miért csúszik le a test a meredek lejtőn", "kiszámítani az összetevőket a lejtő méreteiből"],
      szoveg: `## Miért csúszunk a meredek felületen?

A vízszintes felületen a test a súlyával egyenlő erővel nyomja a felületet, és nem indul el magától. Ha a felületet megdöntjük, **lejtő** lesz belőle, és a test lecsúszhat.

## A súly két összetevője

A lejtőn a súlyt két, egymásra merőleges összetevőre bontjuk:

- **G<sub>p</sub>** – a lejtővel **párhuzamos** összetevő: lefelé húzza a testet a lejtőn;
- **G<sub>m</sub>** – a lejtőre **merőleges** összetevő: a lejtőt nyomja; ennyi a lejtő **tartóereje** is (N = G<sub>m</sub>).

A súly és két összetevője olyan derékszögű háromszöget alkot, amely **hasonló** a lejtőhöz (h magasság, l hossz, a alap), ezért:

$$ G<sub>p</sub> = G · h / l     G<sub>m</sub> = G · a / l $$

## A dőlésszög hatása

- Minél **meredekebb** a lejtő, annál **nagyobb** a lefelé húzó G<sub>p</sub>; függőleges felületnél G<sub>p</sub> = G.
- Ugyanakkor annál **kisebb** a nyomóerő (G<sub>m</sub>), és vele a súrlódás is – ezért a meredek lejtőn könnyebben megcsúszunk.

*Példa:* 5 m hosszú, 3 m magas lejtő, 50 N súlyú kiskocsi: G<sub>p</sub> = 50 · 3 / 5 = **30 N**, G<sub>m</sub> = 50 · 4 / 5 = **40 N**.`,
      jegyezd: ["A lejtőn a súly két összetevője: párhuzamos (lefelé húz) és merőleges (a lejtőt nyomja).", "G_p = G · h / l; meredekebb lejtőn nagyobb a G_p, kisebb a nyomóerő."],
      magyarazat: "vii-erok",
      teszt: { cim: "A lejtő", kerdesek: [
        q("Melyik összetevő húzza le a testet a lejtőn?", ["a lejtővel párhuzamos", "a lejtőre merőleges", "egyik sem", "a tartóerő"], 0),
        q("Mi történik a párhuzamos összetevővel, ha a lejtő meredekebb?", ["nő", "csökken", "nem változik", "nulla lesz"], 0),
        q("Mennyi a párhuzamos összetevő függőleges felületen?", ["egyenlő a súllyal", "nulla", "a súly fele", "kétszerese"], 0),
        q("100 N súly, 10 m hosszú, 2 m magas lejtő. G_p:", ["20 N", "50 N", "200 N", "500 N"], 0),
      ] },
      feladatok: [11],
      kiserletek: [{
        cim: "Kiskocsi a lejtőn",
        kerdes: "Hogyan változik a kiskocsit a lejtőn lefelé húzó erő a dőlésszöggel?",
        eszkozok: ["egy kiskocsi", "cérna", "egy dinamométer", "egy állítható lejtő (deszka könyvekkel alátámasztva)"],
        menet: ["Mérd meg a kiskocsi súlyát a dinamométerrel.", "Tedd a kocsit a lejtőre, és tartsd meg a lejtővel párhuzamos dinamométerrel; olvasd le az erőt.", "Növeld a lejtő dőlését (több könyv), és mérd meg újra – végül tartsd a deszkát függőlegesen."],
        figyeld: ["Hogyan változik a dinamométer által mutatott erő a dőlésszöggel?", "Mennyit mutat, amikor a deszka függőleges?"],
        tablazat: { fej: ["Dőlés (könyvek száma)", "h (cm)", "l (cm)", "F (N)", "G · h / l (N)"], sorok: 4 },
        kovetkeztetes: "A kocsit a lejtőn lefelé húzó erő **nő a dőlésszöggel**, és függőleges felületnél **egyenlő a kocsi súlyával**. Ez a súly lejtővel párhuzamos összetevője: G<sub>p</sub> = G · h / l. A lejtőt nyomó merőleges összetevő ezzel egyidőben csökken.",
        forras: TK7 + ", 49. o.",
      }],
    },
    /* ------------------------------------------------------------ 27 */
    {
      n: 27, cim: "Feladatmegoldás: erők",
      tanterv: "Alkalmazások, feladatmegoldás: erők, Newton elvei",
      szoveg: `## Összefoglaló: az erők

| Erő | Jele | Iránya, irányítása | Nagysága |
| súly | G | függőlegesen lefelé | G = m · g |
| rugalmassági erő | F_e | az alakváltozással ellentétes | F = k · Δl |
| feszítőerő | T | a szál mentén, a testtől a szál felé | a többi erőből |
| tartóerő | N | merőleges a felületre, a felülettől a test felé | a többi erőből (vízszintesen N = G) |
| csúszási súrlódás | F_f | a csúszással ellentétes | F_f = μ · N |

## A feladatmegoldás lépései

- 1) Rajzold le a testet, és **jelöld be az összes rá ható erőt** nyíllal.
- 2) Döntsd el, nyugalomban van-e (vagy egyenletesen mozog-e) – ekkor az **eredő nulla**.
- 3) Írd fel az egyensúlyt egy-egy irányban (pl. függőlegesen: N = G; vízszintesen: F = F_f).
- 4) Számolj, és ellenőrizd a mértékegységeket.`,
      jegyezd: ["Erők: súly, rugalmassági erő, feszítőerő, tartóerő, súrlódási erő.", "Egyensúlyban az eredő nulla – irányonként felírjuk."],
      gyakorlo: ["eredo", "eredo-meroleges", "surlodasi-egyutthato", "rugalmassagi-allando", "suly"],
      teszt: "7/28",
      feladatok: [1, 2, 7, 8, 9, 10, 11],
      kidolgozott: [
        { cim: "egyenletes húzás", feladat: "Egy 6 kg-os ládát vízszintes padlón kötéllel, vízszintesen húzunk egyenletesen. A súrlódási együttható 0,25. Mekkora a tartóerő, a súrlódási erő és a kötélerő? (g = 10 N/kg)",
          megoldas: "**Függőlegesen:** a láda nem mozdul fel-le, ezért N = G = 6 · 10 = **60 N**.\n\n**Súrlódás:** F_f = μ · N = 0,25 · 60 = **15 N**.\n\n**Vízszintesen:** a mozgás egyenletes, az eredő nulla, ezért a kötélerő T = F_f = **15 N**." },
        { cim: "rugó és súly", feladat: "Egy 0,4 kg-os test egy rugón lóg, a rugó 8 cm-t nyúlt meg. Mekkora a rugó rugalmassági állandója? (g = 10 N/kg)",
          megoldas: "Egyensúlyban a rugalmas erő egyenlő a súllyal: F = G = 0,4 · 10 = 4 N.\n\nΔl = 8 cm = 0,08 m; k = F / Δl = 4 N : 0,08 m = **50 N/m**." },
      ],
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 28 */
    {
      n: 28, cim: "Felmérő: kölcsönhatások, erők",
      tanterv: "Értékelés: kölcsönhatás, erők, Newton elvei",
      szoveg: `## Mit kell tudnod?

- A kölcsönhatás és következményei; érintkezési és távolható erők; az erővektor jellemzői.
- Az eredő; a paralelogramma- és a sokszögszabály; az erő felbontása.
- A tehetetlenség elve; a hatás és visszahatás elve.
- A súly, a rugalmassági erő, a feszítőerő, a tartóerő, a súrlódási erő – irányuk, nagyságuk, párjuk.
- A test mozgása lejtőn.

A gyakorló felmérőt a **Gyakorold** fülön találod.`,
      teszt: { cim: "Felmérő: kölcsönhatások, erők", kerdesek: [
        q("Két erő merőlegesen: 9 N és 12 N. Az eredő:", ["15 N", "21 N", "3 N", "108 N"], 0),
        q("A tehetetlenség elvét ki mondta ki?", ["Newton", "Pascal", "Arkhimédész", "Watt"], 0),
        q("A hatás és a visszahatás…", ["két különböző testre hat", "ugyanarra a testre hat", "különböző nagyságú", "azonos irányítású"], 0),
        q("Egy 5 kg-os test súlya (g = 10 N/kg):", ["50 N", "5 N", "0,5 N", "500 N"], 0),
        q("Egy rugó k = 200 N/m, 2 cm-t nyúlik. A rugalmas erő:", ["4 N", "400 N", "100 N", "0,04 N"], 0),
        q("Mit tud egy fonál?", ["csak húzni", "húzni és tolni", "csak tolni", "egyiket sem"], 0),
        q("A tartóerő…", ["merőleges a felületre", "párhuzamos a felülettel", "mindig lefelé mutat", "a súly párja"], 0),
        q("N = 40 N, μ = 0,3. A csúszási súrlódás:", ["12 N", "40,3 N", "133 N", "120 N"], 0),
        q("Meredekebb lejtőn a súly párhuzamos összetevője…", ["nagyobb", "kisebb", "ugyanannyi", "nulla"], 0),
        q("Ha a testre ható erők eredője nulla, a test…", ["nyugalomban van vagy egyenletesen mozog", "gyorsul", "lassul", "görbe pályán mozog"], 0),
      ] },
      feladatMegj: "Ezen az órán felmérő van. Gyakorláshoz: a 27. óra feladatai.",
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 29 */
    {
      n: 29, cim: "Az állandó erő mechanikai munkája",
      tanterv: "Az állandó erő által végzett mechanikai munka. Mértékegység",
      cel: ["megmondani, mikor végez egy erő mechanikai munkát", "kiszámítani a munkát: L = F · d", "megkülönböztetni a pozitív (hajtó) és a negatív (ellenálló) munkát"],
      szoveg: `## Mikor végez munkát egy erő?

- Ha a kerékpárt a kormánynál fogva néhány métert tolod: **munkát végzel**.
- Ha felemeled a válladra, és ott tartod percekig: elfáradsz, de amíg tartod, **nem végzel** fizikai munkát – a kerékpár nem mozdul el.

:::def Meghatározás
Ha az állandó nagyságú F erő és támadáspontjának d elmozdulása **azonos irányú**, az erő **mechanikai munkája** az erő és az elmozdulás nagyságának szorzata:
$$ L = F · d $$
A munka **skaláris** mennyiség. SI-egysége a **joule** (J): 1 J = 1 N · 1 m – ennyi munkát végez 1 N erő 1 m-es elmozduláson.
:::

## Pozitív, negatív, nulla

- Ha az erő irányítása **megegyezik** a mozgáséval, a munkája **pozitív**: az erő **hajtó** (aktív) erő, segíti a mozgást.
- Ha **ellentétes** a mozgással (pl. a súrlódás), a munkája **negatív**: **ellenálló** erő.
- Ha az erő **merőleges** az elmozdulásra (pl. a vízszintesen mozgó test súlya), **nem végez munkát**.

*Példa:* egy ládát 50 N-nal 6 m-en át tolunk: L = 50 · 6 = **300 J**. Ha közben a súrlódás 40 N, annak munkája −40 · 6 = **−240 J**.

:::tudd Emelés
Ha egy testet egyenletesen h magasra emelünk, az emelőerő a súllyal egyenlő, ezért a munka: **L = G · h = m · g · h**.
:::`,
      jegyezd: ["L = F · d, egysége a joule (J = N · m).", "Hajtó erő: pozitív munka; ellenálló erő: negatív munka; merőleges erő: nincs munka.", "Emeléskor: L = G · h."],
      magyarazat: "munka",
      gyakorlo: ["munka"],
      teszt: { cim: "A mechanikai munka", kerdesek: [
        q("Mi a munka SI-egysége?", ["joule", "watt", "newton", "pascal"], 0),
        q("100 N erő 5 m-en. A munka:", ["500 J", "20 J", "105 J", "0,05 J"], 0),
        q("Végez-e munkát, aki egy helyben tartja a táskát?", ["fizikai értelemben nem", "igen, sokat", "csak ha nehéz", "csak ha elfárad"], 0),
        q("Milyen a súrlódási erő munkája?", ["negatív", "pozitív", "nulla", "végtelen"], 0),
        q("Egy 2 kg-os testet 3 m magasra emelünk. A munka (g = 10 N/kg):", ["60 J", "6 J", "5 J", "600 J"], 0),
      ] },
      feladatok: [12],
      kiserletek: [{
        cim: "Mitől függ a húzóerő munkája?",
        kerdes: "Hogyan függ a munka az erőtől és az elmozdulástól?",
        eszkozok: ["egy játékautó", "ragasztószalag (a távolságok jelölésére)", "egy dinamométer"],
        menet: ["Jelölj ki az asztalon két szakaszt: 20 cm és 40 cm.", "Húzd a játékautót a dinamométerrel egyenletesen az egyik, majd a másik szakaszon; jegyezd fel az erőt.", "Terheld meg az autót (tegyél rá tárgyakat), és ismételd meg.", "Számítsd ki minden esetben: L = F · d."],
        figyeld: ["Hányszorosára nő a munka, ha kétszer hosszabb úton húzod?", "És ha nagyobb erő kell a húzáshoz?"],
        tablazat: { fej: ["Eset", "F (N)", "d (m)", "L = F · d (J)"], sorok: 4 },
        kovetkeztetes: "A húzóerő munkája függ az **erő nagyságától** és attól a **távolságtól**, amelyet az erő támadáspontja megtesz: kétszer hosszabb úton kétszer nagyobb, nagyobb erővel is nagyobb munka. L = F · d.",
        forras: TK7 + ", 53. o.",
      }],
    },
    /* ------------------------------------------------------------ 30 */
    {
      n: 30, cim: "A mechanikai teljesítmény. A hatásfok",
      tanterv: "A mechanikai teljesítmény. Mértékegység. A hatásfok",
      cel: ["kiszámítani a teljesítményt: P = L / Δt", "megérteni a hasznos és az elvégzett munka különbségét", "kiszámítani a lejtő hatásfokát"],
      szoveg: `## Ki dolgozik jobban?

Ha 100 könyvet kell felvinni az emeletre, a munka ugyanannyi, akár lassan, akár gyorsan visszük. Aki **rövidebb idő** alatt végez, annak nagyobb a **teljesítménye**.

:::def Meghatározás
Az átlagos **mechanikai teljesítmény** (P) a végzett L munka és a munkavégzés Δt időtartamának hányadosa:
$$ P = L / Δt $$
Skaláris mennyiség, SI-egysége a **watt** (W), James Watt skót feltaláló tiszteletére: 1 W = 1 J / 1 s.
:::

- Ugyanazt a munkát rövidebb idő alatt végezve **nagyobb** a teljesítmény.
- Ugyanannyi idő alatt több munkát végezve is nagyobb.

## A lejtő és a hatásfok

Nehéz tárgyat kamionra a munkások **lejtőn** tolnak fel: kisebb erő kell, de hosszabb úton.

:::def Hasznos és elvégzett munka
- **Hasznos munka** (L<sub>h</sub>): ami a cél eléréséhez legalább kell – a testet függőlegesen h magasra emelni: L<sub>h</sub> = G · h.
- **Elvégzett munka** (L<sub>v</sub>): amit a húzóerő ténylegesen végez, amíg a testet a lejtő l hosszán egyenletesen felhúzza: L<sub>v</sub> = F · l.
:::

A súrlódás miatt mindig L<sub>v</sub> > L<sub>h</sub>. A gépek, eszközök hatékonyságát a **hatásfok** jellemzi:

$$ η = L<sub>h</sub> / L<sub>v</sub> $$

A hatásfoknak nincs mértékegysége, és mindig **kisebb 1-nél** (100%-nál). Gyakran százalékban adjuk meg.`,
      jegyezd: ["P = L / Δt, egysége a watt (W = J/s).", "Hasznos munka: L_h = G · h; elvégzett munka: L_v = F · l.", "Hatásfok: η = L_h / L_v < 1."],
      magyarazat: "munka",
      gyakorlo: ["teljesitmeny", "hatasfok", "munka"],
      teszt: { cim: "Teljesítmény, hatásfok", kerdesek: [
        q("Mi a teljesítmény SI-egysége?", ["watt", "joule", "newton", "kilogramm"], 0),
        q("1200 J munka 20 s alatt. A teljesítmény:", ["60 W", "24 000 W", "1220 W", "0,016 W"], 0),
        q("Ki teljesít többet ugyanannyi munkánál?", ["aki rövidebb idő alatt végzi el", "aki lassabb", "mindketten ugyanannyit", "aki nehezebb"], 0),
        q("Miért kisebb a hatásfok 100%-nál?", ["a súrlódás miatt", "a gravitáció miatt", "mert a lejtő rövid", "nem kisebb"], 0),
        q("L_h = 300 J, L_v = 400 J. A hatásfok:", ["75%", "133%", "25%", "700%"], 0),
      ] },
      feladatok: [13, 14],
      kiserletek: [
        {
          cim: "Mekkora a teljesítményed?",
          kerdes: "Hogyan függ a teljesítmény a munkavégzés idejétől?",
          eszkozok: ["egy mérleg", "20 könyv (vagy egy könyvekkel teli táska)", "stopper (telefon)", "mérőszalag a lépcsőmagassághoz"],
          menet: ["Mérd meg a könyvek tömegét, és a lépcsősor magasságát (h).", "Vidd fel a könyveket a lépcsőn lassan, és mérd az időt.", "Vidd fel őket újra gyorsabban (óvatosan!), és mérd az időt.", "Számítsd ki mindkét esetben: L = m · g · h és P = L / Δt."],
          figyeld: ["Változott-e a munka a két esetben? És a teljesítmény?"],
          tablazat: { fej: ["Eset", "m (kg)", "h (m)", "L (J)", "Δt (s)", "P (W)"], sorok: 2 },
          kovetkeztetes: "A munka mindkét esetben **ugyanannyi**, de rövidebb idő alatt elvégezve az L / Δt hányados – a **teljesítmény** – nagyobb.",
          vigyazz: "A lépcsőn ne rohanj! A gyorsabb menet is legyen biztonságos, kapaszkodj a korlátba.",
          forras: TK7 + ", 57. o.",
        },
        {
          cim: "A lejtő hatásfoka",
          kerdes: "Mennyi munkát kell végezni, ha egy kiskocsit lejtőn húzunk fel, és mennyi kellene függőleges emeléshez?",
          eszkozok: ["egy dinamométer", "egy kiskocsi (vagy hasáb)", "egy lejtő (deszka)", "mérőszalag"],
          menet: ["Mérd meg a kocsi súlyát (G), a lejtő magasságát (h) és hosszát (l).", "Húzd fel a kocsit egyenletesen a lejtőn, a lejtővel párhuzamos dinamométerrel; olvasd le a húzóerőt (F).", "Számítsd ki: L_h = G · h, L_v = F · l és η = L_h / L_v.", "Ismételd meg más dőlésszöggel vagy más felülettel."],
          figyeld: ["Melyik munka nagyobb? Mennyi a hatásfok?"],
          tablazat: { fej: ["Sorsz.", "G (N)", "h (m)", "F (N)", "l (m)", "L_h (J)", "L_v (J)", "η"], sorok: 3 },
          kovetkeztetes: "A gyakorlatban mindig **L_v > L_h** – a súrlódás miatt több munkát kell végezni, mint a hasznos munka. Az eszközök hatékonyságát a **hatásfok** jellemzi: η = L_h / L_v, ami 1-nél kisebb.",
          forras: TK7 + ", 58. o.",
        },
      ],
    },
  ],
};
