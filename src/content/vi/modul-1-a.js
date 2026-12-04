/**
 * VI. osztály · I. modul – 1–7. óra (bevezetés, mennyiségek, mértékegységek, a hosszúság mérése).
 * Forrás: a hivatalos VI. osztályos tankönyv 1. tanulási egysége (Minisztérium, Litera 2023) és a tanterv – saját szöveggel.
 */
export const TK = "VI. osztályos fizika tankönyv (Minisztérium, Litera 2023)";
export const q = (kerdes, valaszok, jo, miert = "") => [kerdes, valaszok, jo, miert];

export default [
  /* ------------------------------------------------------------ 1 */
  {
    n: 1, cim: "Munkavédelem a fizikaszertárban. Mi a fizika?",
    tanterv: "Bevezetés a fizika tanulmányozásába. Mi a fizika? Munkavédelmi szabályok",
    cel: ["megismerni a fizikaórák és a kísérletezés biztonsági szabályait", "megfogalmazni, mivel foglalkozik a fizika", "megkülönböztetni a testet, az anyagot, a tulajdonságot és a jelenséget"],
    szoveg: `## Mivel foglalkozik a fizika?

Miért dörög és villámlik? Hogyan jön létre a szivárvány? Mi az elektromosság? Miből vannak a körülöttünk levő tárgyak? A fizika ezekre és még sok más kérdésre keresi a választ. A **fizika** a természettudományok egyike: a természetben lejátszódó jelenségeket és a testek tulajdonságait vizsgálja.

- A természetet **testek** alkotják – egyesek élők, mások élettelenek.
- A testek **anyagból** vannak (fa, fém, üveg, víz, levegő…).
- Minden testnek vannak **tulajdonságai**. Egyes tulajdonságok **mérhetők**, mások nem.
- A testek mérhető tulajdonságainak mértékét **fizikai mennyiségeknek** nevezzük. A méréshez mértékegység, mérőeszköz és mérési eljárás kell.
- A testekkel mindenféle „esemény” történik – ezeket **jelenségeknek** nevezzük. Fizikai jelenség például a mozgás, a dörgés, a villám, a szivárvány, a fény terjedése.
- A jelenségek közben a testek **törvények** szerint viselkednek. A törvényeket **kísérletekkel** fedezzük fel és ellenőrizzük: a laboratóriumban vagy a természetben szándékosan előidézzük a jelenséget.
- A rokon jelenségek törvényeiből **elméletek** születnek. Egy elméletet csak akkor fogadunk el, ha a kísérletek igazolják.

:::tudd Röviden
A fizika mindaz, ami körülöttünk – sőt bennünk is – történik.
:::

## Munkavédelmi szabályok a fizikaórán

A fizikaórákon sokat kísérletezünk. Ahhoz, hogy ez biztonságos legyen, be kell tartanunk néhány szabályt:

- Kísérletet **csak a tanár engedélyével**, az ő utasításai szerint végzünk; otthon csak felnőtt jelenlétében.
- A munkaasztalon csak az legyen, ami a kísérlethez kell. A táskák, kabátok a helyükön maradnak.
- Az eszközöket **óvatosan** használjuk, rendeltetésük szerint. Üvegeszközzel különösen vigyázunk.
- Ismeretlen anyagot nem kóstolunk és nem szagolunk meg közvetlenül.
- **Hőforrással** (gyertya, borszeszégő, főzőlap) csak a tanár felügyeletével dolgozunk; a hajat összekötjük, forró tárgyhoz nem nyúlunk.
- **Elektromos** kísérletet csak elemmel (zseblámpaelemmel) végzünk – a konnektorhoz soha nem nyúlunk!
- Ha baleset történik (vágás, égés, eltört üveg), **azonnal szólunk** a tanárnak.
- A kísérlet végén az eszközöket elpakoljuk, a helyünket rendben hagyjuk.

:::figyelj Vigyázz!
Egyes kísérletek veszélyesek lehetnek. Amit a fizikaórán látsz, otthon csak felnőtt jelenlétében próbáld ki!
:::

:::tanar Tanárnak
A tankönyv bevezető kérdései (villám, szivárvány, elektromosság, mi alkotja a testeket) jó beszélgetésindítók. A munkavédelmi szabályokat érdemes a füzetbe is leíratni, és aláíratni a szülővel.
:::`,
    jegyezd: ["A fizika a természet jelenségeit és a testek tulajdonságait vizsgálja.", "Test – anyag – tulajdonság – jelenség – törvény – kísérlet.", "Kísérletet csak engedéllyel és a szabályok betartásával végzünk."],
    magyarazat: "fizika",
    teszt: { cim: "Mi a fizika? Munkavédelem", kerdesek: [
      q("Mivel foglalkozik a fizika?", ["a természet jelenségeivel és a testek tulajdonságaival", "csak a számokkal", "az élőlények életével", "a történelmi eseményekkel"], 0),
      q("Melyik fizikai jelenség?", ["a szivárvány megjelenése", "egy vers megírása", "a szavazás", "a születésnap"], 0),
      q("Mit nevezünk kísérletnek?", ["egy szándékosan, tanulmányozás céljából előidézett jelenséget", "egy véletlen balesetet", "egy rajzot a füzetben", "egy fényképet"], 0),
      q("Melyik viselkedés helyes a fizikaórán?", ["Csak a tanár engedélyével kísérletezek.", "Megkóstolom az ismeretlen anyagot.", "A konnektorba dugom a vezetéket.", "Az eltört üveget eldugom."], 0),
      q("Mikor fogadnak el egy fizikai elméletet?", ["ha kísérletek igazolják", "ha sokan hisznek benne", "ha régi", "ha egy híres ember mondta"], 0),
    ] },
    feladatok: [1],
    kiserletek: [],
  },

  /* ------------------------------------------------------------ 2 */
  {
    n: 2, cim: "A testek. A testek osztályozása alak és anyag szerint",
    tanterv: "A testek osztályozása alakjuk és anyaguk szerint (Bevezetés)",
    cel: ["megkülönböztetni a testet és az anyagot", "csoportosítani a testeket alakjuk szerint", "csoportosítani a testeket anyaguk és halmazállapotuk szerint"],
    szoveg: `## Test és anyag

**Test** minden, ami a térben helyet foglal el, és amit körül tudunk határolni: a ceruza, a pad, egy kavics, egy pohár víz, a Hold. A test **anyagból** van: a ceruza fából és grafitból, a pohár üvegből, a kavics kőzetből.

- Ugyanabból az anyagból **sokféle test** készülhet: fából van a pad, a ceruza, a hegedű.
- Egy test **többféle anyagból** is állhat: a kerékpár fémből, gumiból, műanyagból.

## Csoportosítás alak szerint

| Alak | Példák |
| gömb | labda, golyó, narancs |
| kocka | dobókocka, cukorkocka |
| téglatest | tégla, gyufásdoboz, könyv |
| henger | konzervdoboz, ceruza (nagyjából), farönk |
| kúp | tölcsér, fagylalttölcsér |
| szabálytalan | kavics, falevél, krumpli |

## Csoportosítás anyag szerint

- **fa**: ceruza, pad, vonalzó;
- **fém**: szeg, kulcs, alufólia;
- **üveg**: ablak, pohár, befőttesüveg;
- **műanyag**: flakon, tolltartó;
- **papír**, **gumi**, **textil**, **kő**…

## Csoportosítás halmazállapot szerint

A testek lehetnek **szilárdak** (kő, jég – saját alakjuk van), **folyékonyak** (víz, olaj – az edény alakját veszik fel) és **légneműek** (levegő, vízgőz – kitöltik a rendelkezésükre álló teret).

:::tudd Jó tudni!
Egy test többféle szempont szerint is csoportosítható. A jégkocka **alakja** szerint kocka, **anyaga** szerint víz (jég), **halmazállapota** szerint szilárd.
:::`,
    jegyezd: ["A test helyet foglal el a térben, és anyagból van.", "A testeket csoportosíthatjuk alakjuk, anyaguk és halmazállapotuk szerint.", "Halmazállapot: szilárd, folyékony, légnemű."],
    magyarazat: "fizika",
    teszt: { cim: "A testek osztályozása", kerdesek: [
      q("Melyik NEM test?", ["a fa mint anyag", "a ceruza", "a kavics", "a pohár"], 0, "A „fa” itt anyagot jelent; a ceruza, a kavics, a pohár testek."),
      q("Milyen alakú a konzervdoboz?", ["henger", "gömb", "kúp", "kocka"], 0),
      q("Melyik test készült fémből?", ["a szeg", "a radír", "a füzet", "a pohár"], 0),
      q("Melyik halmazállapotú test veszi fel az edény alakját, de térfogata megmarad?", ["a folyékony", "a szilárd", "a légnemű", "egyik sem"], 0),
      q("Lehet-e egy test többféle anyagból?", ["igen, pl. a kerékpár", "nem, soha", "csak a folyadék", "csak a gáz"], 0),
    ] },
    feladatok: [["Sorolj fel három testet, amely fából készült, és hármat, amely üvegből!", "Például fa: ceruza, pad, vonalzó; üveg: ablak, pohár, befőttesüveg."],
      ["Csoportosítsd alak szerint: labda, tégla, tölcsér, dobókocka, konzervdoboz, kavics!", "gömb: labda · téglatest: tégla · kúp: tölcsér · kocka: dobókocka · henger: konzervdoboz · szabálytalan: kavics."],
      ["Írj egy-egy példát szilárd, folyékony és légnemű testre a konyhából!", "Például szilárd: kanál, cukor; folyékony: olaj, tej; légnemű: a fazék fölötti vízgőz, a levegő."]],
    kiserletek: [{
      cim: "Rakjunk rendet: osztályozzuk a tárgyakat!",
      kerdes: "Hányféle szempont szerint csoportosíthatók ugyanazok a tárgyak?",
      eszkozok: ["10–15 apró tárgy: radír, kulcs, golyó, kavics, gyufásdoboz, ceruza, üvegcse, műanyag kupak, dobókocka, gumilabda, alufólia-gombóc", "három papírlap a csoportoknak"],
      menet: ["Rakjátok ki a tárgyakat a padra.", "Osztályozzátok őket **alak** szerint (gömb, kocka, téglatest, henger, szabálytalan) – minden csoport egy papírlapra kerüljön.", "Keverjétek össze, és osztályozzátok őket **anyaguk** szerint (fa, fém, üveg, műanyag, gumi, kő…).", "Írjátok le mindkét csoportosítást a füzetbe egy táblázatba."],
      figyeld: ["Van-e olyan tárgy, amelyet nehéz besorolni? Miért?", "Ugyanaz a tárgy ugyanabba a csoportba került mindkét szempontnál?"],
      tablazat: { fej: ["Tárgy", "Alakja", "Anyaga"], sorok: 6 },
      kovetkeztetes: "Ugyanazok a tárgyak **többféle szempont** szerint is csoportosíthatók, és a csoportok szempontonként mások. Vannak tárgyak, amelyek több anyagból vannak (pl. a ceruza fa és grafit) vagy szabálytalan alakúak – ezeket külön csoportba tehetjük.",
      forras: "a tankönyvhöz tartozó éves tervezés kísérlete (a testek osztályozása alak és anyag szerint); Tanterv: összehasonlítás, osztályozás",
    }],
  },

  /* ------------------------------------------------------------ 3 */
  {
    n: 3, cim: "Mit tudok már? – bemeneti felmérés",
    tanterv: "Bemeneti (prediktív) felmérés",
    szoveg: `## Mire épít a fizika?

Az V. osztályos természetismeret-órákon már sok mindent tanultál, amire most építünk: a halmazállapotokról, a mértékegységekről, a mérőeszközökről, a fényről és a mágnesekről.

Ezen az órán egy rövid felmérővel kiderül, mire emlékszel. **Nem osztályzat a cél**, hanem hogy tudjuk, honnan indulunk.

A kérdéseket a **Gyakorold** fülön találod.

:::tanar Tanárnak
A tankönyvhöz tartozó éves tervezés egy órát ad a bemeneti (prediktív) felmérésre. A Gyakorold fül tesztje kitölthető a gépen is; az eredményeket a tanári felület Tesztek fülén látod.
:::`,
    teszt: { cim: "Bemeneti felmérés", kerdesek: [
      q("Milyen halmazállapotú a jég?", ["szilárd", "folyékony", "légnemű", "egyik sem"], 0),
      q("Mi történik a vízzel 100 °C-on (tengerszinten)?", ["forr", "megfagy", "semmi", "megolvad"], 0),
      q("Mivel mérjük a hosszúságot?", ["vonalzóval, mérőszalaggal", "hőmérővel", "mérleggel", "órával"], 0),
      q("Mennyi 1 méter centiméterben?", ["100 cm", "10 cm", "1000 cm", "60 cm"], 0),
      q("Mennyi 1 óra percben?", ["60 perc", "100 perc", "30 perc", "24 perc"], 0),
      q("Mivel mérjük a testek tömegét?", ["mérleggel", "vonalzóval", "hőmérővel", "iránytűvel"], 0),
      q("Melyik anyag vonzódik a mágneshez?", ["a vas", "a fa", "a papír", "a műanyag"], 0),
      q("Melyik fényforrás?", ["a Nap", "a Hold", "a tükör", "az ablaküveg"], 0, "A Hold csak visszaveri a Nap fényét."),
      q("Mi a hőmérséklet mértékegysége a hétköznapokban?", ["Celsius-fok (°C)", "méter", "kilogramm", "liter"], 0),
      q("Melyik egy liter?", ["egy nagy tejesdoboz tartalma", "egy kávéskanálnyi víz", "egy fürdőkádnyi víz", "egy csepp víz"], 0),
    ] },
    feladatMegj: "Ezen az órán csak a bemeneti felmérés van (Gyakorold fül).",
    kiserletek: [],
  },

  /* ------------------------------------------------------------ 4 */
  {
    n: 4, cim: "A testek tulajdonságai és állapota. A fizikai jelenség",
    tanterv: "A testek tulajdonságai, állapot, fizikai jelenség",
    cel: ["megkülönböztetni a test állapotát és a jelenséget", "csoportosítani a fizikai jelenségeket (mechanikai, hő-, elektromágneses, optikai)", "egy tárgyat fizikai szempontból leírni"],
    szoveg: `## Állapot és jelenség

Ha arra a kérdésre válaszolunk, hogy **milyen** egy test, akkor a test **állapotát** írjuk le: egy adott pillanatban milyen a helyzete, a hőmérséklete, az alakja. Egy állapot **egy fényképen** megörökíthető.

Ha viszont **lefilmezzük** a testet, miközben valami történik vele, a film egymás utáni állapotok sorát mutatja. Ezt a változást **jelenségnek** (fizikai folyamatnak) nevezzük.

:::def Meghatározás
A **jelenség** egy test (vagy több test) állapotának megváltozása. Ha egy jelenséget szándékosan, tanulmányozás céljából idézünk elő, az a **kísérlet**.
:::

*Példa:* a szivárvány természeti jelenség. Ha egy pohár vízzel és napfénnyel szivárványt „készítünk”, az már kísérlet.

## A fizikai jelenségek csoportjai

A tudósok észrevették, hogy egyes jelenségek hasonlítanak egymásra, ezért csoportokba sorolták őket:

| Csoport | Mi történik? | Példák |
| **mechanikai** jelenségek | mozgás | a labda gurul, a falevél lehull |
| **hő**jelenségek (termikus) | egy test melegebb vagy hidegebb lesz, megváltozik a halmazállapota | a jég olvad, a víz forr, a tea kihűl |
| **elektromágneses** jelenségek | vonzás, taszítás, szikra, villám | a mágnes vonzza a szöget, villámlik |
| **optikai** (fény-) jelenségek | a fénnyel kapcsolatos történések | szivárvány, árnyék, tükörkép |

## Hogyan írjunk le egy tárgyat fizikai szempontból?

Vegyünk egy bögrét:

- **Leírás:** edény, amelybe folyadék tölthető; füle van; kívül kék, belül fehér.
- **Összehasonlítás:** az alakja egy konzervdobozéhoz hasonlít, csak magasabb.
- **Számokkal:** 1 füle van, 2 színű, nagyjából negyed liter fér bele.
- **Mértani alakja:** henger, alja kör alakú, teteje nyitott.
- **Felhasználás:** ivásra, ceruzatartónak, fejjel lefelé tárgyak letakarására.

:::erdekes Gondolkodj!
Egy pénzérmével is előidézhetsz különféle jelenségeket. Mit tennél, hogy mechanikai jelenség történjen? (Pörgesd meg!) És hogy hőjelenség? (Tartsd a kezedben, felmelegszik.) És optikai? (Csillogjon meg rajta a napfény!)
:::`,
    jegyezd: ["Állapot = a test egy pillanatban (fénykép); jelenség = az állapot változása (film).", "A szándékosan előidézett jelenség a kísérlet.", "Jelenségcsoportok: mechanikai, hő-, elektromágneses, optikai."],
    magyarazat: "fizika",
    teszt: { cim: "Állapot és jelenség", kerdesek: [
      q("Mi örökíthető meg egyetlen fényképen?", ["a test állapota", "egy jelenség", "egy törvény", "egy elmélet"], 0),
      q("Melyik hőjelenség?", ["a jégkocka megolvad", "a labda elgurul", "a mágnes vonz", "látszik a szivárvány"], 0),
      q("Melyik elektromágneses jelenség?", ["villámlik", "kihűl a leves", "lehull a levél", "árnyék keletkezik"], 0),
      q("Melyik mechanikai jelenség?", ["a kerékpár megáll", "a víz forr", "az iránytű északra áll", "a tükörben látjuk magunkat"], 0),
      q("Melyik optikai jelenség?", ["a fa árnyékot vet", "a tea kihűl", "a mágnes vonz", "a kő leesik"], 0),
    ] },
    feladatok: [1, 2],
    kiserletek: [{
      cim: "Négy jelenség egy pénzérmével",
      kerdes: "Hogyan idézhetsz elő egy pénzérmével mechanikai, hő- és optikai jelenséget?",
      eszkozok: ["egy pénzérme", "egy asztal", "egy zseblámpa (vagy napfény)", "egy kis mágnes (ha van)"],
      menet: ["**Mechanikai:** pörgesd meg az érmét az asztalon, vagy pöccintsd el.", "**Hőjelenség:** szorítsd az érmét fél percig a markodba, majd érintsd az arcodhoz.", "**Optikai:** világítsd meg zseblámpával, és keresd meg a fényfoltot, amelyet a falra vet (vagy az árnyékát).", "**Elektromágneses:** közelíts egy mágnest az érméhez – figyeld meg, vonzza-e (a fém anyagától függ)."],
      figyeld: ["Melyik esetben mi változott meg az érmén vagy körülötte?", "Melyik jelenségcsoportba tartozik az egyes esetek?"],
      tablazat: { fej: ["Mit csináltam?", "Mi változott?", "Melyik csoport?"], sorok: 4 },
      kovetkeztetes: "Ugyanazzal a testtel többféle jelenséget is előidézhetünk: a pörgés **mechanikai**, a felmelegedés **hő-**, a visszavert fény és az árnyék **optikai**, a mágnes vonzása **elektromágneses** jelenség. A jelenség mindig egy **változás**.",
      vigyazz: "A pénzérmét ne tedd a szádba, és a mágnest tartsd távol a telefontól, bankkártyától.",
      forras: TK + ", 12. o. (Alkalmazd!)",
    }],
  },

  /* ------------------------------------------------------------ 5 */
  {
    n: 5, cim: "Összehasonlítás, osztályozás, sorba rendezés. Fizikai mennyiségek",
    tanterv: "Összehasonlítás, osztályozás, sorba rendezés. Fizikai mennyiségek",
    cel: ["megmagyarázni, mi a fizikai mennyiség", "megérteni, hogy a mérés összehasonlítás egy mértékegységgel", "megkülönböztetni a mennyiséget, a mértékegységet és a mérőeszközt"],
    szoveg: `## Az érzékszerveink becsapnak

Tedd az egyik kezed hideg, a másikat langyos-meleg vízbe, majd fél perc múlva mindkettőt ugyanabba a szobahőmérsékletű vízbe! Az egyik kezed melegnek, a másik hidegnek érzi ugyanazt a vizet. Akkor milyen a víz?

Az érzékszerveinkkel végzett vizsgálat **nem egyértelmű**. A pontos összehasonlításhoz **mérőeszközre** van szükség.

## Összehasonlítás, osztályozás, sorba rendezés

- **Összehasonlítás:** két test egy tulajdonságát vetjük össze (melyik hosszabb, nehezebb, melegebb).
- **Osztályozás:** a testeket közös tulajdonságuk szerint csoportokba soroljuk.
- **Sorba rendezés:** a testeket egy tulajdonság szerint növekvő vagy csökkenő sorrendbe állítjuk (pl. magasság szerint a tornasorban).

## A fizikai mennyiség

:::def Meghatározás
A **fizikai mennyiség** egy test számszerűen kifejezhető, **mérhető** tulajdonsága. Azt az eljárást, amellyel egy fizikai mennyiség számértékét megállapítjuk, **mérésnek** nevezzük.
:::

A **mérés** azt jelenti, hogy a mérendő mennyiséget összehasonlítjuk egy **vele azonos természetű**, megállapodás alapján választott mennyiséggel – a **mértékegységgel**. A ceruza hosszát egy gombostű hosszával hasonlíthatjuk össze, de a tömegét nem: hosszúságot csak hosszúsággal, tömeget csak tömeggel lehet összevetni.

:::def Meghatározás
A **mértékegység** egy megállapodás alapján választott, jól meghatározott mennyiség, amellyel összehasonlítva a fizikai mennyiségek értékét kifejezzük. A **mérőeszköz** az a kísérleti eszköz, amely lehetővé teszi a két mennyiség összehasonlítását.
:::

$$ fizikai mennyiség = számérték · mértékegység $$

*Példa:* „a pad hossza 120 cm” – a mennyiség a hosszúság, a számérték 120, a mértékegység a centiméter.

| Test | Tulajdonság (fizikai mennyiség) | Mérőeszköz | Mértékegység |
| füzet | hosszúság | vonalzó | centiméter |
| bögre | tömeg | mérleg | gramm |
| tea | hőmérséklet | hőmérő | Celsius-fok |
| szünet | időtartam | óra | perc |`,
    jegyezd: ["A fizikai mennyiség a test mérhető tulajdonsága.", "Mérni = összehasonlítani a mennyiséget a mértékegységgel.", "Fizikai mennyiség = számérték · mértékegység."],
    magyarazat: "meres", kiserletezok: ["merleg"],
    teszt: { cim: "Fizikai mennyiségek", kerdesek: [
      q("Melyik fizikai mennyiség?", ["a hosszúság", "a szín", "az íz", "a szépség"], 0),
      q("Mit jelent mérni?", ["összehasonlítani a mennyiséget a mértékegységgel", "megbecsülni szemre", "megtapintani", "lerajzolni"], 0),
      q("Mi a mérőeszköze a tömegnek?", ["a mérleg", "a vonalzó", "a hőmérő", "a stopper"], 0),
      q("Választhatsz-e egy gombostűt a ceruza HOSSZÁNAK mértékegységéül?", ["igen, mert az is hosszúság", "nem, soha", "csak a tömegéhez", "csak a színéhez"], 0),
      q("„A tej térfogata 2 liter.” Mi itt a mértékegység?", ["liter", "2", "tej", "térfogat"], 0),
    ] },
    feladatok: [2, 3],
    kiserletek: [
      {
        cim: "Meleg vagy hideg?",
        kerdes: "Megbízható mérőeszköz-e a kezünk?",
        eszkozok: ["három tál víz: egy hideg (hűtőből), egy langyos-meleg (nem forró!), egy szobahőmérsékletű"],
        menet: ["Állítsd a három tálat egymás mellé: hideg – szobahőmérsékletű – meleg.", "Tedd a bal kezed a hideg, a jobb kezed a meleg vízbe, és tartsd ott fél percig.", "Ezután tedd mindkét kezed egyszerre a középső, szobahőmérsékletű vízbe."],
        figyeld: ["Milyennek érzi a középső vizet a bal kezed? És a jobb?", "Akkor most milyen a víz?"],
        kovetkeztetes: "A bal kéz (amely a hidegből jött) **melegnek**, a jobb kéz (amely a melegből jött) **hidegnek** érzi ugyanazt a vizet. Az érzékszerveink nem megbízható mérőeszközök – a pontos méréshez **mérőeszközt** (itt hőmérőt) kell használni.",
        vigyazz: "A meleg víz csak langyos legyen – forró vízbe ne tedd a kezed!",
        forras: TK + ", 15. o. (Alkalmazd!)",
      },
      {
        cim: "Mérjük meg az ajtót golyóstollal!",
        kerdes: "Hogyan kapunk számértéket egy hosszúságra?",
        eszkozok: ["egy golyóstoll (ez lesz a „mértékegység”)", "egy ajtó (vagy a pad)"],
        menet: ["Válasszatok egy golyóstollat mérőmintának.", "Számoljátok meg, hányszor fér rá a toll az ajtó magasságára (hosszára), majd a szélességére.", "Ha a végén nem fér el egész toll, becsüljétek meg: fél, negyed.", "Írjátok le: az ajtó magassága = … toll, szélessége = … toll. Hasonlítsátok össze egy másik csoport eredményével, akik másik tollal mértek."],
        figyeld: ["Pontos vagy csak megközelítő az eredmény?", "Hányszor nagyobb az ajtó magassága, mint a szélessége?", "Miért kapott más számot a másik csoport?"],
        tablazat: { fej: ["Csoport", "magasság (toll)", "szélesség (toll)", "magasság : szélesség"], sorok: 3 },
        kovetkeztetes: "A mérés **összehasonlítás** egy mértékegységgel (itt a tollal). Az eredmény egy **szám** és a **mértékegység**. Akik másik tollat választottak, más számot kaptak – ezért kell **közös, megállapodás szerinti** mértékegység (a méter). A magasság és a szélesség aránya viszont mindenkinél hasonló lett.",
        forras: TK + ", 15–16. o.",
      },
    ],
  },

  /* ------------------------------------------------------------ 6 */
  {
    n: 6, cim: "Mértékegységek. Többszörösök és törtrészek",
    tanterv: "Fizikai mennyiségek, mértékegységek, a mértékegységek többszörösei és törtrészei",
    cel: ["megismerni a Nemzetközi Mértékegységrendszert (SI) és négy alapmennyiségét", "használni a többszörösöket és törtrészeket (kilo, hekto, deka, deci, centi, milli)", "átváltani hosszúság-, tömeg- és időegységeket"],
    szoveg: `## Miért kell közös mértékegység?

Régen a hosszúságot testrészekkel mérték: könyökkel, lábbal, araszzal, hüvelykkel. Mivel mindenkinek más hosszú a karja, mindenki mást mért – nem értették meg egymást. 1960 óta a világ legtöbb országa egy közös rendszert használ: a **Nemzetközi Mértékegységrendszert**, röviden **SI**-t.

## Az SI alapmennyiségei

A fizikában **hét alapmennyiség** van; minden más mennyiséget ezekből fejezünk ki. Ezek közül az első négy:

| Fizikai mennyiség | Jele | Mértékegység | Jele |
| hosszúság | l | méter | m |
| tömeg | m | kilogramm | kg |
| idő | t | másodperc | s |
| hőmérséklet | T | kelvin | K |

A **mennyiségek jelét** (l, m, t) szükség esetén másképp is választhatjuk – a hosszúságot jelölhetjük a-val vagy b-vel is. A **mértékegységek jele** viszont kötött: a centiméter mindig cm.

## Többszörösök és törtrészek

A mértékegység elé tett előtag megmondja, hányszor nagyobb vagy kisebb egységről van szó:

| Előtag | Jele | Jelentése | Példa |
| kilo | k | 1000-szeres | 1 km = 1000 m |
| hekto | h | 100-szoros | 1 hl = 100 l |
| deka | dk (da) | 10-szeres | 1 dkg = 10 g |
| deci | d | tized rész | 1 dm = 0,1 m |
| centi | c | század rész | 1 cm = 0,01 m |
| milli | m | ezred rész | 1 mm = 0,001 m |

A tömegnél ezenkívül használjuk a **mázsát** (1 q = 100 kg) és a **tonnát** (1 t = 1000 kg).

## Az átváltás lépcsője

A hosszúság egységei: **km → m → dm → cm → mm**. A méter és a milliméter között minden lépcsőfok **10-szeres**, a kilométer és a méter között 1000-szeres.

- Kisebb egységre váltva **szorzunk** (a szám nagyobb lesz): 2,4 m = 24 dm = 240 cm.
- Nagyobb egységre váltva **osztunk** (a szám kisebb lesz): 750 mm = 75 cm = 7,5 dm.

Ugyanígy váltjuk a tömeg egységeit (**t → q → kg → dkg → g → mg**) és az időt (**1 h = 60 min, 1 min = 60 s**).`,
    jegyezd: ["SI-alapmennyiségek: hosszúság (m), tömeg (kg), idő (s), hőmérséklet (K).", "kilo = 1000-szeres, hekto = 100-szoros, deka = 10-szeres, deci = tized, centi = század, milli = ezred.", "Kisebb egységre szorzunk, nagyobbra osztunk."],
    magyarazat: "meres",
    gyakorlo: ["hossz-atvaltas-2", "tomeg-atvaltas", "ido-atvaltas"],
    teszt: { cim: "Mértékegységek", kerdesek: [
      q("Mi a hosszúság SI-mértékegysége?", ["méter", "centiméter", "kilométer", "láb"], 0),
      q("Mit jelent a „kilo” előtag?", ["ezerszeres", "százszoros", "tized", "ezred"], 0),
      q("Mennyi 2,5 m centiméterben?", ["250 cm", "25 cm", "2500 cm", "0,25 cm"], 0),
      q("Mennyi 1 kg grammban?", ["1000 g", "100 g", "10 g", "10 000 g"], 0),
      q("Melyik helyes?", ["A mennyiség jele választható, a mértékegység jele kötött.", "A mértékegység jele szabadon választható.", "A métert m-nek és M-nek is írhatjuk.", "Az SI-t csak Romániában használják."], 0),
    ] },
    feladatok: [4, 5],
    kidolgozott: [
      { cim: "átváltás a lépcsővel", feladat: "Váltsd át: a) 3,2 km = ? m; b) 450 mm = ? dm; c) 2 h 15 min = ? min",
        megoldas: "a) Kisebb egységre váltunk, szorzunk: 3,2 · 1000 = **3200 m**.\n\nb) Nagyobb egységre váltunk, osztunk: mm → cm (: 10) → dm (: 10): 450 : 100 = **4,5 dm**.\n\nc) 2 h = 2 · 60 = 120 min, és még 15 min: 120 + 15 = **135 min**." },
      { cim: "összeadás különböző egységekből", feladat: "Egy szalag három darabból áll: 1,5 m, 35 cm és 400 mm. Milyen hosszú összesen centiméterben?",
        megoldas: "Előbb minden ugyanabba az egységbe: 1,5 m = 150 cm; 35 cm; 400 mm = 40 cm.\n\nÖsszesen: 150 + 35 + 40 = **225 cm** (= 2,25 m).\n\nKülönböző egységben megadott mennyiségeket csak azonos egységre váltva szabad összeadni!" },
    ],
    kiserletek: [],
  },

  /* ------------------------------------------------------------ 7 */
  {
    n: 7, cim: "A hosszúság mérése",
    tanterv: "Egy fizikai mennyiség értékének meghatározása: a hosszúság közvetlen mérése",
    cel: ["kiválasztani a megfelelő hosszúságmérő eszközt", "megállapítani egy mérőeszköz pontosságát", "helyesen leolvasni a skálát, és kiszámítani két pont távolságát"],
    szoveg: `## Mivel mérjük a hosszúságot?

A **hosszúság** (távolság) alapmennyiség, jele **l** (vagy d, x), SI-egysége a **méter (m)**.

| Mérőeszköz | Mire jó? |
| vonalzó | a füzet, a ceruza hossza |
| mérőszalag (centi) | a tanterem hossza, a derékbőség |
| tolómérő (subler) | csavar, cső átmérője – tized milliméterre |
| mikrométer | drót, hajszál vastagsága – század milliméterre |

## A mérőeszköz pontossága

:::def Meghatározás
Egy mérőeszköz **pontossága** az a legnagyobb hiba, amelyet a mérés során elkövethetünk. Egy **skálás** (mutatós) mérőeszköz pontossága egyenlő a **legkisebb beosztás** értékével. Egy **digitális** eszköz pontossága az utolsó kijelzett számjegy helyiértéke.
:::

*Példák:* a hagyományos vonalzó pontossága **1 mm**, a tolómérőé **0,1 mm**; a századmásodpercet mutató digitális stopperé **0,01 s**.

A legkisebb beosztás értéke: két számozott vonás közötti érték osztva a köztük levő részek számával. Ha 1 cm 10 részre van osztva: 1 cm : 10 = 0,1 cm = 1 mm.

## Hogyan mérünk helyesen?

- A vonalzó **0-s jelét** a mért szakasz egyik végéhez illesztjük (nem a vonalzó széléhez!).
- A vonalzót a mért szakasz mentén, **párhuzamosan** fektetjük le.
- A skálát **merőlegesen**, felülről nézzük – ferdén nézve hibásan olvasunk le.
- Az eredményhez mindig odaírjuk a **mértékegységet**.

## Távolság a tengelyen

Ha két pont helyét egy tengelyen (koordinátájukkal) ismerjük, a távolságuk a nagyobb és a kisebb koordináta **különbsége**:

$$ d<sub>AB</sub> = x<sub>B</sub> − x<sub>A</sub> $$

*Példa:* A a 3 cm-es, B a 11,5 cm-es jelnél van: d = 11,5 cm − 3 cm = **8,5 cm**. Így akkor is pontosan mérünk, ha a vonalzó eleje kopott, és nem a 0-tól kezdünk.

:::tudd Jó tudni!
Ugyanaz a mérési eltérés (pl. 1 mm) egy ember magasságának mérésénél elhanyagolható, egy hangya hosszának mérésénél viszont óriási. Mindig a mért mennyiséghez illő pontosságú eszközt válasszunk!
:::`,
    jegyezd: ["A hosszúság SI-egysége a méter (m).", "A skálás eszköz pontossága = a legkisebb beosztás értéke (vonalzó: 1 mm).", "Két pont távolsága: d = x(B) − x(A)."],
    magyarazat: "meres", kiserletezok: ["skala-vonalzo"],
    gyakorlo: ["hossz-atvaltas-2", "egy-darab"],
    teszt: { cim: "A hosszúság mérése", kerdesek: [
      q("Mekkora egy hagyományos vonalzó pontossága?", ["1 mm", "1 cm", "0,1 mm", "1 m"], 0),
      q("Mivel mérnéd meg legpontosabban egy csavar átmérőjét?", ["tolómérővel", "mérőszalaggal", "lépésekkel", "araszzal"], 0),
      q("Hogyan nézz a skálára leolvasáskor?", ["merőlegesen", "ferdén balról", "ferdén jobbról", "mindegy"], 0),
      q("A pont a 4 cm-es, B a 10,5 cm-es jelnél van. Mekkora AB?", ["6,5 cm", "14,5 cm", "10,5 cm", "4 cm"], 0),
      q("Egy skálán 1 cm 10 részre van osztva. Mekkora a legkisebb beosztás?", ["1 mm", "1 cm", "10 cm", "0,1 mm"], 0),
    ] },
    feladatok: [9, 10, 4],
    kiserletek: [{
      cim: "Milyen vastag egy fogpiszkáló?",
      kerdes: "Hogyan mérjük meg vonalzóval egy olyan vékony test vastagságát, amely kisebb a legkisebb beosztásnál?",
      eszkozok: ["20 fogpiszkáló (vagy gyufaszál)", "beosztásos vonalzó"],
      menet: ["Tegyetek egymás mellé néhány fogpiszkálót szorosan a vonalzóra, a vonalzó élére merőlegesen.", "Olvassátok le, mekkora helyet foglalnak el együtt (D), és számoljátok meg őket (N).", "Számítsátok ki egy fogpiszkáló vastagságát: d = D / N.", "Ismételjétek meg ötször, mindig más számú fogpiszkálóval (pl. 8, 10, 12, 15, 20).", "Számítsátok ki a vastagságok átlagát."],
      figyeld: ["Mennyire térnek el egymástól az öt mérés eredményei?", "Miért nem érdemes egyetlen fogpiszkálót megmérni?"],
      tablazat: { fej: ["Sorsz.", "N (db)", "D (mm)", "d = D / N (mm)", "d átl (mm)"], sorok: 5 },
      kovetkeztetes: "Egy fogpiszkáló vastagsága kb. **2 mm** – alig több, mint a vonalzó legkisebb beosztása, ezért egyenként nem mérhető pontosan. Sok darab együttes mérésével a leolvasás hibája megoszlik a darabok között, így az eredmény pontosabb. Az öt mérés átlaga még megbízhatóbb.",
      forras: TK + ", 21. o.",
    }],
  },
];
