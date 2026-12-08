/**
 * VI. osztály · V. modul – Fényjelenségek (57–62. óra) · Év végi ismétlés (63–68. óra)
 * ----------------------------------------------------------------------------------
 * TANTERV (docs/12-tanterv.md, VI. o. „Fényjelenségek”): a fény: fényforrások; átlátszó, áttetsző, átlátszatlan testek ·
 *   a fény egyenes vonalú terjedése; a fény sebessége · az árnyék; a fogyatkozások · a fénynyalábok irányváltozása:
 *   visszaverődés és fénytörés (CSAK MINŐSÉGILEG). Litera-vizsgálatok: árnyék és félárnyék, fogyatkozás szimulálása.
 *   NEM VI. osztályos: a visszaverődés és a törés törvényei, síktükör képszerkesztése, lencsék (VIII. osztály).
 * Év végi ismétlés: a korábbi modulok feladatai „modul/szám” hivatkozással (pl. "2/9" = II. modul 9. feladata).
 * A saját feladatok a src/tasks/vi-feny.js motorjaira mutatnak (1–7).
 */
const q = (kerdes, valaszok, jo, miert = "") => [kerdes, valaszok, jo, miert];

export default {
  ev: "6",
  modul: 5,
  leckek: [
    /* ------------------------------------------------------------ 57 */
    {
      n: 57, cim: "A fény. Fényforrások. Átlátszó, áttetsző és átlátszatlan testek",
      tanterv: "A fény: fényforrások; átlátszó, áttetsző és átlátszatlan testek",
      cel: ["mi a fényforrás és mi a megvilágított test", "a természetes és mesterséges fényforrásokat", "az átlátszó, áttetsző és átlátszatlan testeket"],
      szoveg: `
        ## Miért látunk?
        Csak akkor látunk egy tárgyat, ha róla **fény jut a szemünkbe**. Teljes sötétségben semmit sem látunk.

        :::def Fényforrás és megvilágított test
        A **fényforrás** maga bocsát ki fényt (Nap, csillagok, tűz, gyertya, izzó, villám, szentjánosbogár).
        A **megvilágított test** nem világít magától, csak **visszaveri** a rá eső fényt (Hold, bolygók, a körülöttünk levő tárgyak).
        :::

        | Természetes fényforrások | Mesterséges fényforrások |
        |---|---|
        | Nap, csillagok, villám, tűz, szentjánosbogár | izzó, LED-lámpa, gyertya, zseblámpa, képernyő |

        A saját fényt kibocsátó testeket **elsődleges fényforrásoknak**, a csak visszavert fénnyel világító testeket (pl. a Hold) **másodlagos fényforrásoknak** is nevezzük.

        :::tudd Pontszerű vagy kiterjedt?
        Egy fényforrás **pontszerű**, ha a mérete nagyon kicsi ahhoz a távolsághoz képest, ahonnan nézzük. A messziről látott zseblámpa pontszerű, de ha 2 cm-ről világítunk meg vele egy hangyát, már **kiterjedt** fényforrás.
        :::

        ## Átengedik a fényt?
        :::def Meghatározás
        - **Átlátszó** test: átengedi a fényt, élesen látunk át rajta (ablaküveg, tiszta víz, levegő).
        - **Áttetsző** test: a fény egy részét átengedi, de homályosan látunk át rajta (tejüveg, sütőpapír, függöny).
        - **Átlátszatlan** test: nem engedi át a fényt (fa, fém, tégla, karton).
        :::

        [[kiserletezo:atlatszosag]]
      `,
      jegyezd: ["Fényforrás (elsődleges): maga világít. Megvilágított test (másodlagos fényforrás): visszaveri a fényt.", "Átlátszó – áttetsző – átlátszatlan."],
      kiserletek: [{
        cim: "Átlátszó, áttetsző, átlátszatlan",
        kerdes: "Melyik anyag engedi át a fényt, és melyiken látunk át élesen?",
        eszkozok: ["egy gyertya (vagy zseblámpa)", "celofán vagy átlátszó fólia", "zsírozott (olajozott) papírlap vagy sütőpapír", "kartonlap"],
        menet: ["Gyújtsátok meg a gyertyát (vagy kapcsoljátok be a zseblámpát).", "Tartsátok egymás után a lapokat a láng elé, és nézzétek a lángot a lapokon át.", "Próbáljátok ki több celofánlapot egymásra téve is."],
        figyeld: ["Melyik lapon át látjátok élesen a lángot? Melyiken csak homályosan? Melyiken egyáltalán nem?", "Mi változik, ha sok celofánlapot tesztek egymásra?"],
        tablazat: { fej: ["Anyag", "Átengedi a fényt?", "Élesen látszik a láng?", "Átlátszó / áttetsző / átlátszatlan"], sorok: 4 },
        kovetkeztetes: "A celofán **átlátszó**: átengedi a fényt, és élesen látunk át rajta. A zsírozott papír **áttetsző**: átengedi a fényt, de a láng képe homályos. A karton **átlátszatlan**: nem engedi át a fényt. Sok celofánlap egymásra téve már áttetsző lesz.",
        vigyazz: "Égő gyertyával dolgozol: kösd össze a hajad, a lapokat ne tartsd a lángba, és legyen kéznél egy pohár víz.",
        forras: "VI. osztályos fizika tankönyv (Minisztérium, Litera 2023), 108. o.",
      }],
      tanarnak: "<p>Vizsgálat (Litera-ajánlás): zseblámpa és különböző anyagok (üveg, sütőpapír, karton, fólia) – a diákok csoportosítsák őket táblázatban.</p>",
      magyarazat: "feny", kiserletezok: ["atlatszosag"],
      teszt: { cim: "A fény, fényforrások", kerdesek: [
        q("Melyik fényforrás?", ["a Hold", "a Nap", "a tükör"], 1),
        q("Miért látjuk a Holdat?", ["mert maga világít", "mert visszaveri a Nap fényét"], 1),
        q("Melyik áttetsző?", ["ablaküveg", "tejüveg", "tégla"], 1),
        q("Melyik átlátszatlan?", ["levegő", "víz", "fa"], 2),
        q("Mikor látunk egy tárgyat?", ["ha róla fény jut a szemünkbe", "mindig", "ha sötét van"], 0),
      ] },
      feladatok: [1, 2],
    },
    /* ------------------------------------------------------------ 58 */
    {
      n: 58, cim: "A fény egyenes vonalú terjedése. A fény sebessége",
      tanterv: "A fény egyenes vonalú terjedése. A fény sebessége",
      cel: ["hogy a fény egyenes vonalban terjed", "mi a fénysugár és a fénynyaláb", "mekkora a fény sebessége"],
      szoveg: `
        ## A fény egyenesen halad
        A fény **egyenes vonalban terjed**. Ezt látjuk, amikor a napfény a felhők résein vagy egy poros szoba ablakán át egyenes sugarakban tűz be.

        :::def Fénysugár és fénynyaláb
        A fény útját egyenes vonallal, nyíllal jelöljük: ez a **fénysugár**. Sok fénysugár együtt **fénynyalábot** alkot (a zseblámpa fénye).
        :::

        A fénynyaláb sugarai lehetnek:
        - **széttartók**, ha egy pontból indulnak ki (gyertya, izzó fénye);
        - **párhuzamosak** (a távoli Nap sugarai, a lézer);
        - **összetartók**, ha egy pontba futnak össze (a nagyító mögött).

        ## A fény sebessége
        A fény **hihetetlenül gyorsan** terjed: légüres térben kb.

        $$ v ≈ 300 000 km/s $$

        - Egy másodperc alatt kb. hétszer és félszer kerülné meg a Földet.
        - A Holdról kb. 1,3 másodperc alatt, a Napból kb. 8 perc 20 másodperc alatt ér ide.
        - Ezért látjuk a villámot előbb, mint ahogy a mennydörgést halljuk.

        A fény sebessége a **legnagyobb ismert sebesség**. A csillagászatban a távolságokat **fényévben** mérik: **1 fényév** az a távolság, amelyet a fény egy év alatt megtesz (kb. 9,5 billió km). A legközelebbi csillag fénye is több mint 4 évig utazik hozzánk – amikor egy távoli csillagot nézünk, a régmúltba látunk.

        :::pelda Számoljunk! (II. modul: Δt = d / v)
        A Hold 384 000 km-re van. Δt = 384 000 km : 300 000 km/s = **1,28 s**.
        :::
      `,
      jegyezd: ["A fény egyenes vonalban terjed; útját fénysugárral jelöljük.", "A fénynyaláb lehet széttartó, párhuzamos vagy összetartó.", "A fény sebessége kb. 300 000 km/s; 1 fényév a fény által egy év alatt megtett út."],
      kiserletek: [
        {
          cim: "Lyukak egy vonalban",
          kerdes: "Milyen úton jut el a fény a gyertyától a szemünkig?",
          eszkozok: ["két (vagy három) kartonlap, közepükön egy-egy kis kerek lyukkal", "egy égő gyertya (vagy zseblámpa)", "gyurma a kartonok megtámasztásához"],
          menet: ["Állítsátok a kartonokat egymás mögé, a gyertya és a szemetek közé.", "Mozgassátok a kartonokat le-fel, jobbra-balra, amíg a lyukakon át meglátjátok a lángot.", "Toljátok el kicsit az egyik kartont oldalra, és nézzetek át újra."],
          figyeld: ["Mikor látjátok a lángot?", "Mi történik, ha a lyukak nincsenek egy vonalban?"],
          kovetkeztetes: "A lángot csak akkor látjuk, ha a **szem, a lyukak és a láng egy egyenesre** esnek. Ha egy kartont elmozdítunk, a fény nem jut a szemünkbe. A fény tehát **egyenes vonalban** terjed.",
          vigyazz: "Égő gyertyával dolgozol: a kartont ne tartsd a lángba, kösd össze a hajad.",
          forras: "VI. osztályos fizika tankönyv (Minisztérium, Litera 2023), 109. o.",
        },
        {
          cim: "Láthatóvá tett fénysugár",
          kerdes: "Hogyan tehetjük láthatóvá a fény útját?",
          eszkozok: ["lézermutató (vagy erős zseblámpa)", "fehér papírlap", "krétapor (vagy liszt, vízpára egy permetezőből)"],
          menet: ["Sötétítsétek el a termet.", "Irányítsátok a lézert egy papírlapra.", "Valaki óvatosan szórjon krétaport a fény útjába."],
          figyeld: ["Látszik-e a fény útja a por nélkül?", "Milyen alakú a fénysugár a porban?"],
          kovetkeztetes: "A porszemcsékről visszaverődő fény láthatóvá teszi a fény útját: egy **egyenes** vonalat látunk. Az egynemű (homogén) közegben, például a levegőben, a fény egyenes vonalban terjed.",
          vigyazz: "A lézert **soha ne irányítsd senki szemébe** – a lézerfény nagyon veszélyes a szemre!",
          forras: "VI. osztályos fizika tankönyv (Minisztérium, Litera 2023), 110. o.",
        },
      ],
      magyarazat: "feny", gyakorlo: ["feny-ido"],
      teszt: { cim: "A fény terjedése", kerdesek: [
        q("Hogyan terjed a fény?", ["egyenes vonalban", "körbe", "cikcakkban"], 0),
        q("Mekkora a fény sebessége?", ["kb. 340 m/s", "kb. 300 000 km/s", "kb. 100 km/h"], 1),
        q("Mennyi idő alatt ér ide a napfény?", ["kb. 1 másodperc", "kb. 8 perc", "kb. 1 nap"], 1),
        q("Miért látjuk előbb a villámot, mint halljuk a mennydörgést?", ["mert a fény sokkal gyorsabb, mint a hang", "mert a villám halk"], 0),
      ] },
      feladatok: [3, 7],
    },
    /* ------------------------------------------------------------ 59 */
    {
      n: 59, cim: "Az árnyék. Nap- és holdfogyatkozás",
      tanterv: "Az árnyék. A fogyatkozások · árnyék és félárnyék megfigyelése; fogyatkozás szimulálása",
      cel: ["hogyan keletkezik az árnyék és a félárnyék", "mikor van napfogyatkozás és mikor holdfogyatkozás"],
      szoveg: `
        ## Az árnyék
        Mivel a fény egyenes vonalban terjed, az **átlátszatlan** tárgy mögé nem jut fény: ott **árnyék** keletkezik.

        :::def Árnyék és félárnyék
        - **Árnyék:** az a rész, ahová a fényforrásból egyáltalán nem jut fény.
        - **Félárnyék:** az a rész, ahová a fényforrásnak csak egy részéből jut fény. Csak nagy (kiterjedt) fényforrásnál van.
        :::

        - **Pontszerű** (kicsi) fényforrás → éles szélű árnyék.
        - **Kiterjedt** (nagy) fényforrás → árnyék + félárnyék, elmosódott szél.
        - Minél **közelebb** van a tárgy a fényforráshoz, annál **nagyobb** az árnyéka.

        [[kiserletezo:arnyek]]

        ## A fogyatkozások
        :::def Napfogyatkozás
        A **Hold** kerül a Nap és a Föld közé (Nap – Hold – Föld). A Hold árnyéka a Földre esik: ott nappal a Hold eltakarja a Napot. Csak **újholdkor** lehet.
        :::

        :::def Holdfogyatkozás
        A **Föld** kerül a Nap és a Hold közé (Nap – Föld – Hold). A Hold a Föld árnyékába lép, és elsötétedik. Csak **teliholdkor**, éjjel lehet.
        :::

        :::figyelj Vigyázz!
        Napfogyatkozást **soha ne nézz szabad szemmel** vagy napszemüvegben – csak erre készült szűrőn át! A holdfogyatkozás szabad szemmel is nézhető.
        :::

        [[kiserletezo:fogyatkozas]]
      `,
      jegyezd: ["Árnyék: ide nem jut fény. Félárnyék: ide csak részben.", "Napfogyatkozás: Nap – Hold – Föld. Holdfogyatkozás: Nap – Föld – Hold."],
      kiserletek: [
        {
          cim: "Az alma árnyéka",
          kerdes: "Mitől függ az árnyék nagysága, és mikor keletkezik félárnyék?",
          eszkozok: ["egy zsinórra kötött, felfüggesztett alma (vagy labda)", "egy zseblámpa", "egy kisebb golyó", "fehér fal vagy lepedő ernyőnek"],
          menet: ["Sötétítsétek el a szobát, és világítsátok meg az almát úgy, hogy az árnyéka a falra essen.", "Vigyétek a zseblámpát közelebb az almához, majd távolabb tőle – figyeljétek az árnyékot.", "Tegyétek a golyót az alma elé, majd mögé, és világítsátok meg az egészet.", "Ismételjétek meg egy nagy felületű lámpával (pl. asztali lámpa búra nélkül)."],
          figyeld: ["Milyen alakú az alma árnyéka? Mekkora az almához képest?", "Mikor nagyobb az árnyék?", "Mikor éles és mikor elmosódott az árnyék széle?"],
          kovetkeztetes: "Az átlátszatlan test mögött **árnyék** keletkezik, mert a fény egyenesen terjed, és nem kerüli meg a testet. Minél **közelebb** van a lámpa a testhez, annál **nagyobb** az árnyék. A kicsi (pontszerű) fényforrás éles árnyékot ad; a nagy (kiterjedt) fényforrásnál az árnyék körül **félárnyék** is van, ahová a fényforrásnak csak egy részéből jut fény.",
          forras: "VI. osztályos fizika tankönyv (Minisztérium, Litera 2023), 114. o.",
        },
        {
          cim: "Készíts napórát!",
          kerdes: "Hogyan mérhetjük az időt egy bot árnyékával?",
          eszkozok: ["egy egyenes bot vagy hurkapálca", "egy nagy kartonlap vagy a napos udvar", "kréta vagy filctoll", "óra az ellenőrzéshez"],
          menet: ["Egy napos napon szúrd a botot függőlegesen a földbe (vagy rögzítsd a kartonlap közepére).", "Minden egész órában jelöld meg, hol van a bot árnyékának vége, és írd mellé az időt.", "Másnap ugyanabban az órában nézd meg, hová esik az árnyék."],
          figyeld: ["Hogyan mozog az árnyék a nap folyamán?", "Mikor a legrövidebb az árnyék?"],
          kovetkeztetes: "A bot árnyéka a nap folyamán **elfordul** és **változik a hossza**, mert a Nap helyzete változik az égen. Délben a legrövidebb. A megjelölt helyekről másnap leolvasható az idő – ez a **napóra**, a legrégebbi órafajta.",
          forras: "VI. osztályos fizika tankönyv (Minisztérium, Litera 2023), 115. o.",
        },
      ],
      tanarnak: "<p>Fogyatkozás szimulálása (Litera-ajánlás): zseblámpa (Nap), nagyobb labda (Föld), kis labda (Hold) a sötétített teremben.</p>",
      magyarazat: "arnyekfogy", kiserletezok: ["arnyek", "fogyatkozas"],
      teszt: { cim: "Árnyék és fogyatkozás", kerdesek: [
        q("Miért keletkezik árnyék?", ["mert a fény egyenes vonalban terjed", "mert a tárgy hideg", "mert sötét van"], 0),
        q("Mikor van félárnyék is?", ["ha a fényforrás nagy", "ha a fényforrás pontszerű", "soha"], 0),
        q("Napfogyatkozáskor mi van középen?", ["a Hold", "a Föld", "a Nap"], 0),
        q("Holdfogyatkozáskor a Hold…", ["a Föld árnyékába kerül", "eltakarja a Napot"], 0),
        q("Hogyan nézhetsz napfogyatkozást?", ["szabad szemmel", "csak külön védőszűrőn át", "napszemüvegben"], 1),
      ] },
      feladatok: [4, 5],
    },
    /* ------------------------------------------------------------ 60 */
    {
      n: 60, cim: "A fény visszaverődése és a fénytörés (megfigyelés)",
      tanterv: "A fénynyalábok irányváltozása: visszaverődés és fénytörés (csak minőségileg)",
      cel: ["mi a fény visszaverődése", "mi a fénytörés", "hol találkozunk velük a mindennapokban"],
      szoveg: `
        ## A fény visszaverődése
        :::def Meghatározás
        Ha a fény egy felületre esik, **visszaverődik**: más irányba halad tovább. A sima, fényes felületek (tükör, nyugodt víz, fényes fém) szabályosan verik vissza a fényt – ezekben **képet** látunk.
        :::

        Példák: a tükörkép, a tó vizében tükröződő hegyek, a Hold fénye (visszavert napfény), a bicikli macskaszeme, az autó visszapillantó tükre.

        A felületre érkező sugár a **beeső sugár**, a visszapattanó a **visszavert sugár**.

        :::tudd A síktükör képe
        A síktükörben látott kép **egyenes állású** (nem fejjel lefelé), **ugyanakkora**, mint a tárgy, és **ugyanolyan messze** van a tükör mögött, mint a tárgy a tükör előtt. A kép **látszólagos**: nem lehet ernyőn felfogni, mint a moziban a vetített képet.
        :::

        ## A fénytörés
        :::def Meghatározás
        Ha a fény egyik átlátszó anyagból a másikba lép (például **levegőből vízbe** vagy üvegbe), a határon **megtörik**: megváltozik az iránya.
        :::

        A rajzon a két közeg határfelületére érkező sugár a **beeső sugár**, a vízben továbbhaladó a **megtört sugár**. A beesési pontban a határfelületre merőlegesen húzott egyenes a **beesési merőleges**. A beeső sugár és a merőleges szöge a **beesési szög**, a megtört sugár és a merőleges szöge a **törési szög**. Levegőből vízbe lépve a megtört sugár **közelebb** hajlik a merőlegeshez.

        Példák:
        - a pohár vízbe tett ceruza **megtörtnek** látszik,
        - a medence vagy a patak **sekélyebbnek** tűnik, mint amilyen,
        - a nagyító és a szemüveg is fénytöréssel működik,
        - az esőcseppekben megtörő napfényből **szivárvány** lesz.

        :::kiserlet Próbáld ki!
        Tegyél egy érmét egy üres bögre aljára, és hajolj úgy, hogy a bögre széle éppen eltakarja. Valaki lassan öntsön vizet a bögrébe: az érme „előbukkan”! A víz megtöri a fényt.
        :::

        [[kiserletezo:fenyut]]
      `,
      jegyezd: ["Visszaverődés: a fény egy felületről visszapattan (tükör).", "Fénytörés: két átlátszó anyag határán a fény irányt vált (ceruza a vízben)."],
      tanarnak: "<p>A tanterv a jelenségek megfigyelését kéri; a tankönyv a síktükör képének tulajdonságait és a beesési és törési szög elnevezését is tanítja. A visszaverődés és a törés törvényei a VIII. osztályban jönnek.</p>",
      magyarazat: "visszaverodes", kiserletezok: ["fenyut"],
      teszt: { cim: "Visszaverődés és fénytörés", kerdesek: [
        q("Miért látjuk magunkat a tükörben?", ["a fény visszaverődik", "a fény megtörik", "a tükör világít"], 0),
        q("A vízbe tett ceruza megtörtnek látszik. Ez…", ["visszaverődés", "fénytörés"], 1),
        q("Hogyan keletkezik a szivárvány?", ["a fény megtörik az esőcseppekben", "a felhők színesek", "a Nap színes"], 0),
        q("A medence sekélyebbnek látszik, mint amilyen. Miért?", ["fénytörés miatt", "mert sötét van", "mert a víz kék"], 0),
      ] },
      feladatok: [6],
    },
    /* ------------------------------------------------------------ 61 */
    {
      n: 61, cim: "Összefoglalás: fényjelenségek",
      tanterv: "A „Fényjelenségek” terület összefoglalása",
      cel: ["átismételni a fényjelenségeket"],
      szoveg: `
        ## Fogalomtérkép
        | Fogalom | Lényeg |
        |---|---|
        | fényforrás | maga világít (Nap, tűz, izzó) |
        | megvilágított test | visszaveri a fényt (Hold, tárgyak) |
        | átlátszó / áttetsző / átlátszatlan | átengedi / részben / nem engedi át a fényt |
        | terjedés | egyenes vonalban, kb. 300 000 km/s |
        | árnyék, félárnyék | ahová nem / csak részben jut fény |
        | fogyatkozás | nap-: Nap–Hold–Föld · hold-: Nap–Föld–Hold |
        | visszaverődés | a fény visszapattan (tükör) |
        | fénytörés | átlátszó anyagok határán irányt vált (ceruza a vízben) |

        :::jegyezd Gyakori hibák
        - Azt hinni, hogy a Hold fényforrás.
        - A nap- és a holdfogyatkozást összekeverni.
        - A visszaverődést és a fénytörést összekeverni.
        :::
      `,
      kiserletezok: ["arnyek", "fenyut"], gyakorlo: ["feny-ido"],
      feladatok: [1, 4, 6],
    },
    /* ------------------------------------------------------------ 62 */
    {
      n: 62, cim: "Felmérő: fényjelenségek",
      tanterv: "Értékelés",
      cel: ["felmérni, mit tanultál a fényjelenségekről"],
      szoveg: `
        ## Felkészülés a felmérőre
        Nézd át az előző óra fogalomtérképét, és oldd meg a gyakorló tesztet! A **Feladatok** fülön minden feladatot más példákkal is kérhetsz.
      `,
      teszt: { cim: "Összefoglaló teszt – fényjelenségek", kerdesek: [
        q("Melyik megvilágított test?", ["a Nap", "a Hold", "a gyertya lángja"], 1),
        q("Melyik átlátszó?", ["tejüveg", "ablaküveg", "karton"], 1),
        q("Hogyan terjed a fény?", ["egyenes vonalban", "körben"], 0),
        q("Mekkora a fény sebessége?", ["kb. 300 000 km/s", "kb. 300 km/h"], 0),
        q("Hol van félárnyék?", ["ahová a fényforrásnak csak egy részéből jut fény", "ahová semmi fény nem jut"], 0),
        q("Napfogyatkozáskor…", ["a Hold eltakarja a Napot", "a Föld árnyéka a Holdra esik"], 0),
        q("Holdfogyatkozás csak…", ["újholdkor", "teliholdkor"], 1),
        q("A tóban tükröződő hegyek…", ["visszaverődés", "fénytörés"], 0),
        q("A nagyító…", ["fénytöréssel működik", "visszaverődéssel működik"], 0),
        q("Mennyi idő alatt ér ide a Hold fénye?", ["kb. 1,3 s", "kb. 8 perc"], 0),
      ] },
      feladatok: [5, 7],
    },

    /* ================= ÉV VÉGI ISMÉTLÉS ================= */
    /* ------------------------------------------------------------ 63 */
    {
      n: 63, cim: "Év végi ismétlés: mennyiségek és mérések",
      tanterv: "Ismétlés: fizikai mennyiségek, mértékegységek, mérések, mérési hibák",
      cel: ["átismételni a mértékegységeket és az átváltásokat", "a mérőeszközöket és a mérési hibát"],
      szoveg: `
        ## A tanult mennyiségek
        | Mennyiség | Jele | SI-mértékegység | Mérőeszköz |
        |---|---|---|---|
        | hosszúság | l | méter (m) | vonalzó, mérőszalag |
        | terület | S | négyzetméter (m²) | milliméterpapír; S = a · b |
        | térfogat | V | köbméter (m³) | mérőhenger |
        | idő | t | másodperc (s) | stopperóra |
        | tömeg | m | kilogramm (kg) | mérleg |
        | sűrűség | ρ | kg/m³ | (számoljuk) |
        | sebesség | v | m/s | (számoljuk) |
        | erő, súly | F, G | newton (N) | erőmérő |
        | hőmérséklet | t | °C (K) | hőmérő |

        ## Hogyan mérünk pontosan?
        - Megállapítjuk a **beosztásértéket**.
        - **Többször** mérünk, és **átlagot** számolunk.
        - A mérési hiba sosem nulla – vigyázunk a leolvasásra (szemmagasság!).

        [[kiserletezo:skala-vonalzo]]
      `,
      kiserletezok: ["skala-vonalzo", "skala-henger", "skala-ero", "skala-ho"], gyakorlo: ["hossz-atvaltas-2", "terulet-atvaltas", "terfogat-atvaltas", "ido-atvaltas", "tomeg-atvaltas", "atlag-hiba", "celsius-kelvin"],
      teszt: { cim: "Ismétlés: mennyiségek és mérések", kerdesek: [
        q("Mi a tömeg SI-mértékegysége?", ["gramm", "kilogramm", "newton"], 1),
        q("Mivel mérjük a térfogatot?", ["mérőhengerrel", "mérleggel", "erőmérővel"], 0),
        q("Mennyi 2,5 km méterben?", ["250 m", "2500 m", "25 000 m"], 1),
        q("Mennyi 3 perc másodpercben?", ["30 s", "180 s", "300 s"], 1),
        q("Miért mérünk többször?", ["hogy pontosabb legyen az eredmény (átlag)", "mert unatkozunk"], 0),
      ] },
      feladatok: ["1/4", "1/7", "1/8", "1/11", "1/14", "1/15"],
    },
    /* ------------------------------------------------------------ 64 */
    {
      n: 64, cim: "Év végi ismétlés: mozgás és nyugalom",
      tanterv: "Ismétlés: viszonyítás, pálya, sebesség, egyenletes mozgás, grafikon",
      cel: ["átismételni a mozgással kapcsolatos fogalmakat és számításokat"],
      szoveg: `
        ## Fogalomtérkép
        | Fogalom | Lényeg |
        |---|---|
        | viszonyítás | a mozgás és a nyugalom viszonylagos |
        | pálya | egyenes vagy görbe vonalú |
        | átlagsebesség | v = d / Δt; 1 m/s = 3,6 km/h |
        | egyenletes mozgás | egyenlő idők alatt egyenlő utak; a grafikon ferde egyenes |
        | grafikon | meredekebb → gyorsabb; vízszintes → áll |

        Gyakorolj! A **Feladatok** fülön a II. modul feladatait más számokkal is kérheted.
      `,
      magyarazat: "egyenletes", kiserletezok: ["mozgas"], gyakorlo: ["sebesseg", "atlagsebesseg", "kmh-ms", "ut"],
      feladatok: ["2/9", "2/13", "2/15"],
      teszt: "6/19-22",
    },
    /* ------------------------------------------------------------ 65 */
    {
      n: 65, cim: "Év végi ismétlés: tehetetlenség, tömeg, sűrűség",
      tanterv: "Ismétlés: tehetetlenség, tömeg, mérlegelés, sűrűség",
      cel: ["átismételni a tehetetlenséget, a tömeget és a sűrűséget"],
      szoveg: `
        ## Fogalomtérkép
        | Fogalom | Lényeg |
        |---|---|
        | tehetetlenség | a test megtartja mozgásállapotát (busz fékez → előredőlünk) |
        | tömeg | a tehetetlenség mértéke; kg; kétkarú mérleggel mérjük |
        | sűrűség | ρ = m / V; g/cm³ vagy kg/m³; 1 g/cm³ = 1000 kg/m³ |
        | úszik vagy elsüllyed | a víznél kisebb sűrűségű test úszik |
      `,
      magyarazat: "suruseg", kiserletezok: ["merleg", "suruseg"], gyakorlo: ["tomeg-atvaltas", "suruseg", "tomeg-surusegbol", "terfogat-merohenger"],
      feladatok: ["2/21", "2/25", "2/26"],
      teszt: "6/27-29",
    },
    /* ------------------------------------------------------------ 66 */
    {
      n: 66, cim: "Év végi ismétlés: kölcsönhatás, erők",
      tanterv: "Ismétlés: kölcsönhatás, erő, erőmérő, súly, rugalmas erő, súrlódás",
      cel: ["átismételni az erőket és a G = m · g összefüggést"],
      szoveg: `
        ## Fogalomtérkép
        | Fogalom | Lényeg |
        |---|---|
        | erő | a kölcsönhatás mértéke; newton (N); erőmérővel mérjük |
        | súly | G = m · g, g ≈ 10 N/kg; függőlegesen lefelé |
        | rugalmas erő | a rugó megnyúlása arányos a ráakasztott tömeggel |
        | súrlódás | a mozgással ellentétes; hasznos és káros is lehet |
      `,
      magyarazat: "suly", kiserletezok: ["rugo", "surlodas"], gyakorlo: ["suly", "tomeg-sulybol", "suly-surusegbol", "rugo-aranyos"],
      feladatok: ["3/8", "3/11", "3/13", "3/19"],
      teszt: "6/38",
    },
    /* ------------------------------------------------------------ 67 */
    {
      n: 67, cim: "Év végi ismétlés: hő-, elektromos és mágneses jelenségek",
      tanterv: "Ismétlés: hőmérséklet, hő terjedése, hőtágulás, halmazállapotok; mágnesek, töltések, áramkörök",
      cel: ["átismételni a hőjelenségeket", "átismételni az elektromos és mágneses jelenségeket"],
      szoveg: `
        ## Hőjelenségek
        | Fogalom | Lényeg |
        |---|---|
        | hőmérséklet | °C, hőmérővel; T = t + 273 |
        | hőmérsékleti egyensúly | a meleg hőt ad a hidegnek, amíg egyforma nem lesz |
        | a hő terjedése | vezetés, áramlás, sugárzás |
        | hőtágulás | melegben tágul, hidegben összehúzódik |
        | halmazállapot-változások | olvadás, fagyás, párolgás, forrás, lecsapódás… |

        ## Elektromos és mágneses jelenségek
        | Fogalom | Lényeg |
        |---|---|
        | mágnes | É és D pólus; azonosak taszítják, különbözők vonzzák egymást |
        | töltés | + és −; azonosak taszítják, különbözők vonzzák egymást |
        | áramkör | áramforrás + fogyasztó + kapcsoló + vezeték; zárt kör → áram |
        | soros / párhuzamos | egy kör / külön ágak |
      `,
      magyarazat: "aramkor", kiserletezok: ["melegitesigorbe", "aramkor"], gyakorlo: ["homerseklet-valtozas", "atlaghomerseklet"],
      feladatok: ["3/22", "4/2", "4/7", "4/14"],
      teszt: "6/56",
    },
    /* ------------------------------------------------------------ 68 */
    {
      n: 68, cim: "Év végi ismétlés: fényjelenségek – fizikai kvíz",
      tanterv: "Ismétlés: a VI. osztály teljes anyaga",
      cel: ["játékosan átismételni az egész évet"],
      szoveg: `
        ## Év végi fizikai kvíz
        Gratulálunk, végére értél a VI. osztálynak! Az alábbi **15 kérdéses kvízben** az egész év anyagából válogattunk – mérések, mozgás, tömeg és sűrűség, erők, hő-, elektromos, mágneses és fényjelenségek.

        :::tudd Tipp
        Ha egy kérdésnél bizonytalan vagy, nézd meg az adott témakör ismétlő óráját (63–67.), vagy a **Nézd** fülön az animált magyarázatot.
        :::
      `,
      magyarazat: "feny",
      teszt: { cim: "Év végi kvíz – VI. osztály", kerdesek: [
        q("Mi a hosszúság SI-mértékegysége?", ["centiméter", "méter", "kilométer"], 1),
        q("Ülsz a robogó buszon. Mihez képest vagy nyugalomban?", ["a buszhoz", "az úthoz", "a fákhoz"], 0),
        q("Mennyi 72 km/h m/s-ban?", ["20 m/s", "72 m/s", "259 m/s"], 0),
        q("Hirtelen fékezéskor előredőlünk. Ez…", ["tehetetlenség", "súrlódás", "fénytörés"], 0),
        q("Egy test tömege 60 g, térfogata 20 cm³. Mekkora a sűrűsége?", ["3 g/cm³", "40 g/cm³", "1200 g/cm³"], 0),
        q("Mekkora egy 8 kg-os test súlya? (g = 10 N/kg)", ["0,8 N", "8 N", "80 N"], 2),
        q("Merre mutat a súrlódási erő?", ["a mozgás irányába", "a mozgással ellentétesen"], 1),
        q("Hány kelvin 0 °C?", ["0 K", "100 K", "273 K"], 2),
        q("A forró teába tett kanál nyele felmelegszik. Ez…", ["hővezetés", "hőáramlás", "hősugárzás"], 0),
        q("Miért úszik a jég a vízen?", ["kisebb a sűrűsége", "nagyobb a sűrűsége"], 0),
        q("Két mágnes D pólusa…", ["vonzza egymást", "taszítja egymást"], 1),
        q("Melyik vezeti az áramot?", ["réz", "gumi", "üveg"], 0),
        q("Soros kapcsolásnál kiég egy izzó. A többi…", ["tovább világít", "kialszik"], 1),
        q("Melyik fényforrás?", ["a Hold", "a villám", "a tükör"], 1),
        q("Napfogyatkozáskor mi van középen?", ["a Hold", "a Föld"], 0),
      ] },
    },
  ],
};
