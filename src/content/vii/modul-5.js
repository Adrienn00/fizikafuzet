/**
 * VII. osztály · V. modul – Mechanikai hullámok, a hang. Év végi ismétlés (59–68. óra)
 * Forrás: a hivatalos VII. osztályos tankönyv VI. egysége (6.1–6.4) és a tanév végi felmérő
 * (Minisztérium, OM 5420/2024; Litera, magyar kiadás 2025), a tankönyvhöz tartozó éves tervezés
 * és a tanterv – saját megfogalmazásban. A feladatszámok a src/tasks/vii-5.js motorjaira mutatnak
 * ("m/n": az m. modul motorjai).
 */
import { TK7, q } from "./modul-1.js";

export default {
  ev: "7",
  modul: 5,
  feladatlap: [{"title":"A) Mechanikai hullámok","tasks":[1,2,3],"tips":[{"k":"box","title":"Jó tudni!","items":["A hullám energiát szállít, de anyagot nem: a stadionban a szurkolók „hulláma” körbefut, mégis mindenki a saját helyén marad."]}]},{"title":"B) A hang terjedése, a visszhang, a hang jellemzői","tasks":[4,5,6,7,8],"tips":[{"k":"box","title":"Jó tudni!","items":["A súgás kb. 20 dB, egy repülőgép-motor kb. 130 dB. A tartós, erős zaj maradandóan károsítja a hallást.","A denevérek és a delfinek ultrahanggal tájékozódnak: a visszavert hangból „látják” a környezetüket."]}]}],
  leckek: [
    /* ------------------------------------------------------------ 59 */
    {
      n: 59, cim: "A mechanikai hullámok",
      tanterv: "A mechanikai hullámok. Transzverzális és longitudinális hullámok. Jellemzők",
      cel: ["megmagyarázni, hogyan keletkezik és terjed a mechanikai hullám", "megkülönböztetni a transzverzális és a longitudinális hullámot", "használni a hullám jellemzőit: amplitúdó, frekvencia, periódus, hullámhossz, sebesség"],
      szoveg: `## Körök a víz felszínén

Ha egy követ a nyugodt tóba dobunk, a víz felszínén **körök** indulnak el. A kő mozgásba hozza a vele érintkező vízrészecskéket, ezek a szomszédaikat, azok a következőket: egy **rezgés (zavar)** terjed tova. A víz **rugalmas közeg**: a részecskéi kölcsönhatnak egymással.

:::def Meghatározás
A **mechanikai hullám** egy rezgés (zavar) terjedése egy rugalmas közegben. Minden mechanikai hullám forrása egy **rezgés**.
:::

- A hullám **nem szállít anyagot**: a közeg részecskéi csak a helyük körül rezegnek. A hullám **energiát** szállít – a rezgő részecskék mozgási és helyzeti energiáját adja tovább.
- A stadionban a szurkolók „hulláma” körbefut, de mindenki a saját helyén marad.

## Két fajta

- **Transzverzális hullám:** a részecskék rezgése **merőleges** a terjedés irányára (a kötélen végigfutó „púp”, a gitárhúr).
- **Longitudinális hullám:** a részecskék rezgése **párhuzamos** a terjedés irányával – sűrűsödések és ritkulások haladnak (a spirálrugó, amelyet hosszában rázunk; a **hang**).
- Szilárd testekben mindkét fajta terjedhet.

## A hullám jellemzői

- **Amplitúdó** (A): a legnagyobb távolság, amennyire a közeg egy pontja eltávolodik az egyensúlyi helyzetétől. Egysége a méter.
- **Frekvencia** (ν): a Δt idő alatti N rezgés száma osztva az idővel: **ν = N / Δt**. Egysége a **hertz** (Hz): 1 Hz = 1 rezgés másodpercenként.
- **Periódus** (T): egy teljes rezgés ideje, a frekvencia fordítottja: **T = 1 / ν**.
- **Hullámhossz** (λ): két szomszédos hullámhegy távolsága – az az út, amelyet a hullám egy periódus alatt megtesz. Egysége a méter.
- **Terjedési sebesség** (v): homogén közegben állandó.

$$ λ = v · T     v = λ · ν $$`,
      jegyezd: ["A mechanikai hullám egy rezgés terjedése rugalmas közegben; energiát szállít, anyagot nem.", "Transzverzális: rezgés ⊥ terjedés; longitudinális: rezgés ∥ terjedés.", "ν = N / Δt, T = 1 / ν, v = λ · ν."],
      magyarazat: "hang", kiserletezok: ["hullam"],
      teszt: { cim: "A mechanikai hullámok", kerdesek: [
        q("Mit szállít a hullám?", ["energiát, anyagot nem", "anyagot", "anyagot és energiát", "semmit"], 0),
        q("Milyen hullám a hang?", ["longitudinális", "transzverzális", "egyik sem", "mindkettő a levegőben"], 0),
        q("20 rezgés 4 s alatt. A frekvencia:", ["5 Hz", "80 Hz", "0,2 Hz", "24 Hz"], 0),
        q("Mi a hullámhossz?", ["két szomszédos hullámhegy távolsága", "a legnagyobb kitérés", "egy rezgés ideje", "a rezgések száma"], 0),
        q("λ = 2 m, ν = 3 Hz. A sebesség:", ["6 m/s", "1,5 m/s", "5 m/s", "0,67 m/s"], 0),
      ] },
      feladatok: [1, 2, 3],
      kiserletek: [
        {
          cim: "Hullámok a vízen",
          kerdes: "Hogyan terjednek a hullámok a víz felszínén?",
          eszkozok: ["egy átlátszó, lapos edény (tál, tepsi) vízzel", "egy pipetta vagy orvosi fecskendő", "zseblámpa vagy írásvetítő és egy ernyő (fal)", "egy kis papírgalacsin vagy gyufaszál"],
          menet: ["Tedd az edényt úgy, hogy a lámpa fénye átmenjen a vízen, és a víz felszínének árnyéka a falra (ernyőre) vetüljön.", "Várd meg, amíg a víz teljesen megnyugszik, és tegyél a felszínére egy papírgalacsint.", "Csepegtess egy-egy csepp vizet a víz közepére, és figyeld az ernyőn a hullámokat és a papírgalacsint."],
          figyeld: ["Milyen alakú hullámok indulnak a cseppből?", "Elmozdul-e a papírgalacsin a hullámmal, vagy csak fel-le mozog?"],
          kovetkeztetes: "A cseppből **koncentrikus körök** indulnak el. A papírgalacsin csak **fel-le** mozog a helyén – a hullámmal a **rezgés** terjed tova, nem a víz. A víz rugalmas közeg: a meglökött részecskék a szomszédaikat is mozgásba hozzák.",
          forras: TK7 + ", 130. o.",
        },
        {
          cim: "Hullámok a spirálrugón",
          kerdes: "Milyen hullámok keletkeznek egy rugalmas spirálon?",
          eszkozok: ["egy hosszú, rugalmas spirál (játék „slinky”), vagy egy hosszú kötél", "egy társ, aki a másik végét fogja (vagy rögzítsd)"],
          menet: ["Feszítsd ki a spirált a padlón. Mozgasd a szabad végét a hosszára merőlegesen, fel-le (vagy oldalra).", "Most mozgasd a végét a spirál hosszában, előre-hátra.", "Köss a spirál egyik menetére egy szalagot, és figyeld a mozgását mindkét esetben."],
          figyeld: ["Milyen alakot vesz fel a spirál?", "Merre mozog a szalag a terjedés irányához képest?"],
          kovetkeztetes: "Fel-le mozgatáskor a menetek a terjedés irányára **merőlegesen** rezegnek: **transzverzális** hullám. Előre-hátra mozgatáskor **sűrűsödések és ritkulások** futnak végig, a menetek a terjedés irányában rezegnek: **longitudinális** hullám. A szalag mindkét esetben a helye körül mozog – a hullám **energiát szállít, anyagot nem**.",
          forras: TK7 + ", 131. o.",
        },
      ],
    },
    /* ------------------------------------------------------------ 60 */
    {
      n: 60, cim: "Hullámok a természetben: földrengés, vízhullám",
      tanterv: "Mechanikai hullámok a természetben (tantárgyközi: földrajz – szeizmikus hullámok, vízhullámok)",
      cel: ["megmagyarázni a tengeri hullámok, az árapály és a földrengés keletkezését", "megnevezni a földrengés elleni védekezés szabályait"],
      szoveg: `## Tengeri hullámok és árapály

A tengeri és óceáni hullámokat a **szél**, a légnyomás változása, a Hold vonzása vagy egy hajó mozgása keltheti. A szél nyomja és súrolja a víz felső rétegét; a vízrészecskék **körpályán** mozognak a nyugalmi helyük körül – ebből lesznek a hullámok.

- Az **árapályt** a Hold és a Föld vonzóereje és a Föld forgása okozza.
- A hullámok és tengeráramlatok energiáját **hullámerőművek** alakítják elektromos energiává.

## A földrengés

A **földrengés** olyan rezgések terjedése, amelyek a földkéreg belső rétegeiben bekövetkező **törések, elmozdulások** (vagy robbanások) nyomán keletkeznek. A felszabaduló energia **szeizmikus hullámok** formájában, pontról pontra nagy távolságokra jut el. A földrengéseket **szeizmográffal** rögzítik.

- Romániában a legerősebb földrengések a **Vrancea-zónában** keletkeznek.

## A cunami

A **cunami** óriási hullám, amelyet az óceánfenék hirtelen függőleges elmozdulása kelt (erős földrengés, víz alatti földcsuszamlás, vulkánkitörés). A nyílt óceánon alig látszik, de a part közelében, a sekély vízben hatalmasra nő, és nagy pusztítást okoz.

:::figyelj Mit tegyél földrengéskor?
- Őrizd meg a nyugalmadat; **ne rohanj** ki a lépcsőházba, ne használd a liftet.
- Bent: húzódj egy **erős asztal alá** vagy egy teherhordó fal, ajtókeret mellé; védd a fejedet, maradj távol az ablakoktól, polcoktól.
- Kint: menj **nyílt térre**, távol az épületektől, villanyoszlopoktól, vezetékektől.
- A rengés után ellenőrizd, nincs-e gázszag, és kövesd a hatóságok utasításait.
:::`,
      jegyezd: ["A tengeri hullámokat főleg a szél kelti; az árapályt a Hold vonzása.", "A földrengés a földkéreg töréseiből induló szeizmikus hullámok terjedése.", "Földrengéskor: asztal alá vagy nyílt térre, nem a liftbe."],
      magyarazat: "hang", kiserletezok: ["hullam"],
      teszt: { cim: "Hullámok a természetben", kerdesek: [
        q("Mi kelti leggyakrabban a tengeri hullámokat?", ["a szél", "a halak", "a Nap fénye", "a hajók mindig"], 0),
        q("Mi okozza az árapályt?", ["a Hold (és a Föld) vonzása, a Föld forgása", "a szél", "a földrengés", "a hőmérséklet"], 0),
        q("Mivel rögzítik a földrengést?", ["szeizmográffal", "barométerrel", "hőmérővel", "manométerrel"], 0),
        q("Mit NE tegyél földrengéskor?", ["ne használd a liftet", "bújj erős asztal alá", "menj nyílt térre", "védd a fejed"], 0),
        q("Mi kelti a cunamit?", ["az óceánfenék hirtelen elmozdulása", "a szél", "a Hold", "a hajók"], 0),
      ] },
      feladatok: [3, 1],
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 61 */
    {
      n: 61, cim: "A hang keltése és érzékelése. A fül",
      tanterv: "A hangok keltése és érzékelése (tantárgyközi: biológia – a hallószerv)",
      cel: ["kimutatni, hogy a hangot rezgő testek keltik", "leírni a fül részeit és működését", "megnevezni a hallástartományt"],
      szoveg: `## Hangforrások

A hangot **rezgő testek** keltik: a megpengetett húr, a megütött hangvilla, a rezgő vonalzó, a hangszóró membránja, a **hangszálaink**.

- A hang **longitudinális hullám**: a rezgő test sűrűsödéseket és ritkulásokat kelt a vele érintkező levegőben.
- A hang gázokban, folyadékokban és szilárd testekben terjed – **légüres térben nem**.

**A hangszálak** a gégében levő, nyálkahártyával borított izmok. Beszédkor a tüdőből kiáramló levegő rezgésbe hozza őket (**hangképzés**); a hangot a torok, a száj és az orrüreg formálja. Az anyanyelvünk hangjainak képzését gyermekkorban tanuljuk meg.

## A fül – a hangérzékelő

Az emberi fülnek három része van:

- **Külső fül:** a fülkagyló összegyűjti a hangot, a hallójárat a **dobhártyához** vezeti, amely rezegni kezd.
- **Középfül:** a három **hallócsontocska** – kalapács, üllő, kengyel – átveszi és felerősíti a dobhártya rezgését.
- **Belső fül:** a rezgés a **csigában** levő folyadékba jut; itt az érzősejtek a rezgést idegi jellé alakítják, amelyet a **hallóideg** az agyba továbbít. Az agy értelmezi a hangot.

:::tudd A hallástartomány
Gyermekkorban kb. **20 Hz** és **20 000 Hz** közötti hangokat hallunk. A 20 Hz alatti rezgés az **infrahang**, a 20 000 Hz fölötti az **ultrahang**. Az emberi beszéd kb. 300 Hz és 4000 Hz között van. A kutyák, denevérek, delfinek az ultrahangot is hallják.
:::`,
      jegyezd: ["A hangot rezgő testek keltik; a hang longitudinális hullám.", "A fül: külső fül (dobhártya), középfül (kalapács, üllő, kengyel), belső fül (csiga, hallóideg).", "Hallástartomány: kb. 20 Hz – 20 000 Hz."],
      magyarazat: "hang",
      teszt: { cim: "A hang keltése és a fül", kerdesek: [
        q("Mi kelti a hangot?", ["rezgő testek", "a fény", "a hő", "a mágnes"], 0),
        q("Melyik NEM hallócsontocska?", ["a csiga", "a kalapács", "az üllő", "a kengyel"], 0),
        q("Hol alakul a rezgés idegi jellé?", ["a belső fülben, a csigában", "a fülkagylóban", "a dobhártyán", "a hallójáratban"], 0),
        q("Mekkora a gyermekek hallástartománya?", ["kb. 20 Hz – 20 000 Hz", "kb. 1 Hz – 100 Hz", "kb. 20 000 – 100 000 Hz", "bármilyen frekvencia"], 0),
        q("Mi az ultrahang?", ["20 000 Hz fölötti rezgés", "20 Hz alatti rezgés", "nagyon hangos hang", "a visszhang"], 0),
      ] },
      feladatok: [8],
      kiserletek: [{
        cim: "Hogyan működnek a hangforrások?",
        kerdes: "Mi történik a hangot keltő testtel?",
        eszkozok: ["egy (fém vagy műanyag) vonalzó", "egy hangvilla és ütő (ha van) – vagy egy villa", "egy pohár víz"],
        menet: ["Szorítsd a vonalzó egyik végét az asztal széléhez, és pendítsd meg a szabad végét. Változtasd a kilógó rész hosszát.", "Üsd meg a hangvillát, és hallgasd. Fogd meg az egyik ágát – mi történik a hanggal? Üsd meg újra, és érintsd a víz felszínéhez.", "Tedd az ujjaidat finoman a torkodra, és beszélj, énekelj, dúdolj."],
        figyeld: ["Látod, érzed-e a rezgést?", "Mi történik a hanggal, ha a hangvillát megfogod?", "Hogyan változik a vonalzó hangja a kilógó rész hosszával?"],
        kovetkeztetes: "A rezgő vonalzó **hangot kelt**; rövidebb kilógó résznél gyorsabban rezeg, és magasabb a hangja. A hangvilla ágai rezegnek (a vizet fröcskölik); ha megfogjuk, a rezgés megszűnik, és **elhallgat**. Beszédkor a torkunkban a **hangszálak rezgését** érezzük. A hangot mindig **rezgő test** kelti.",
        forras: TK7 + ", 135. o.",
      }],
    },
    /* ------------------------------------------------------------ 62 */
    {
      n: 62, cim: "A hang terjedése. A visszhang",
      tanterv: "A hang terjedése. A hang sebessége. A visszhang, az echolokáció, a szonár",
      cel: ["megmagyarázni, miért nem terjed a hang légüres térben", "kiszámítani távolságot a visszhang idejéből", "példákat adni a visszhang felhasználására"],
      szoveg: `## Kell-e közeg a hanghoz?

Ha egy működő csengőt üvegharang alá teszünk, és vákuumszivattyúval kiszívjuk alóla a levegőt, a csengő hangja **egyre halkabb** lesz, végül egyáltalán nem halljuk – pedig látjuk, hogy az ütője tovább mozog.

:::def A hang terjedése
A hang terjedéséhez **anyagi közeg** kell: gáz, folyadék vagy szilárd test. **Légüres térben a hang nem terjed.**
:::

## A hang sebessége

- A hang sebessége függ a **közegtől** és a **hőmérséklettől**.
- **Levegőben** kb. **340 m/s**.
- **Folyadékokban és szilárd testekben nagyobb** (vízben kb. 1500 m/s, acélban kb. 5000 m/s), mert a részecskéik szorosabban kötődnek egymáshoz.

*Ezért halljuk* a mennydörgést később, mint ahogy a villámot látjuk: a fény szinte azonnal ideér, a hang 3 másodperc alatt kb. 1 km-t tesz meg.

## A visszhang

Ha egy faltól, sziklától távolabb kiáltunk, a hangot előbb közvetlenül halljuk, majd a falról **visszaverődve** még egyszer: ez a **visszhang**. A hang oda-vissza utat tesz meg:

$$ 2 · d = v · t   →   d = v · t / 2 $$

## A visszhang felhasználása

- **Szonár** (Sound Navigation and Ranging): a halászhajók hangot bocsátanak ki, és a halrajokról, a tengerfenékről visszavert hangból meghatározzák a távolságot.
- **Echolokáció:** a denevérek, a delfinek és egyes lepkék (molyok) magas frekvenciájú hangokat bocsátanak ki, és a visszaverődésükből tájékozódnak, kikerülik az akadályokat, megtalálják a zsákmányt.
- **Ultrahangos vizsgálat (ekográfia):** az orvosi készülék 10⁶ Hz-nél nagyobb frekvenciájú ultrahangot küld a testbe; a visszavert hullámokból képet készít a belső szervekről, a magzatról.`,
      jegyezd: ["A hang légüres térben nem terjed.", "A hang sebessége levegőben kb. 340 m/s; folyadékban, szilárd testben nagyobb.", "Visszhang: d = v · t / 2 – szonár, echolokáció, ekográfia."],
      magyarazat: "hang",
      gyakorlo: ["visszhang"],
      teszt: { cim: "A hang terjedése", kerdesek: [
        q("Terjed-e a hang légüres térben?", ["nem", "igen", "csak lassan", "csak a magas hang"], 0),
        q("Mekkora a hang sebessége levegőben?", ["kb. 340 m/s", "kb. 3 m/s", "300 000 km/s", "kb. 34 000 m/s"], 0),
        q("Hol terjed gyorsabban a hang?", ["acélban", "levegőben", "vákuumban", "mindenhol egyformán"], 0),
        q("A visszhang 2 s múlva jön. A fal távolsága:", ["340 m", "680 m", "170 m", "1360 m"], 0),
        q("Mivel tájékozódik a denevér?", ["echolokációval", "a fény visszaverődésével", "mágnesességgel", "szaglással csak"], 0),
      ] },
      feladatok: [4, 5, 6, 7],
      kiserletek: [{
        cim: "A hang a fán és a falon át",
        kerdes: "Terjed-e a hang szilárd testekben, és hogyan?",
        eszkozok: ["egy hosszú asztal vagy pad", "egy ceruza vagy kulcs", "két papírpohár és egy hosszú cérna (vagy damil)"],
        menet: ["Tedd a füled az asztal egyik végére, a társad a másik végén finoman kocogtassa meg az asztalt a ceruzával. Ismételjétek meg úgy, hogy a füled nincs az asztalon.", "Készítsetek „cérnatelefont”: szúrjatok lyukat a poharak aljába, fűzzétek át a cérnát, és kössétek meg. Feszítsétek ki a cérnát, és beszéljetek bele halkan a pohárba.", "Engedjétek meg lazára a cérnát, és próbáljátok újra."],
        figyeld: ["Mikor hallod jobban a kopogást?", "Mikor működik a cérnatelefon?"],
        kovetkeztetes: "Az asztalra tett füllel a halk kopogást is **jól halljuk**: a hang a **szilárd testben** is terjed, sőt jobban, mint a levegőben. A cérnatelefon akkor működik, ha a cérna **feszes**: a pohár aljának rezgését a cérna viszi át. A hang terjedéséhez **rugalmas közeg** kell. (A tankönyv kísérletében a vákuumszivattyúval kiürített üvegharang alatt a csengő hangja elhal: légüres térben a hang nem terjed.)",
        forras: TK7 + ", 136–137. o.",
      }],
    },
    /* ------------------------------------------------------------ 63 */
    {
      n: 63, cim: "A hang jellemzői. Zenei hangok",
      tanterv: "A hang jellemzői: hangmagasság, hangerősség, hangszín, időtartam. Zenei hangok és zajok (tantárgyközi: zene)",
      cel: ["megnevezni a hang jellemzőit", "megkülönböztetni a zenei hangot és a zajt", "ismerni a hallásvédelem szabályait"],
      szoveg: `## Hang és zaj

Az **akusztika** a hangok keltésével, terjedésével, érzékelésével és az emberi szervezetre gyakorolt hatásával foglalkozó tudomány.

Ha egy kötél egyik végét rögzítjük, a másikat fel-le mozgatjuk, a kimenő és a visszavert hullám találkozik: **állóhullám** jön létre. Vannak helyek, ahol a kötél alig mozog (**csomópontok**), és helyek, ahol nagyon (**duzzadóhelyek**).

- Az **alaphangnál** egy duzzadóhely van; a **felharmonikusok** frekvenciája az alaphang egész számú többszöröse (2, 3, 4… duzzadóhely).
- Ha a hangforrásban **állóhullámok** jönnek létre, a hang ismétlődő, szabályos: **zenei hang**. Ha nem, **zajt** hallunk.
- A hangszerek a **húrjaikban** vagy **csöveikben** keletkező állóhullámokkal keltenek zenei hangokat; a **rezonátordoboz** felerősíti a hangot.

## A hang jellemzői

- **Hangmagasság:** a mély és a magas hangot különbözteti meg; a **frekvenciától** függ – nagyobb frekvencia, magasabb hang. Szubjektív érzet, műszerrel nem mérhető.
- **Hangerősség:** az egységnyi idő alatt, egységnyi felületen átjutó energia (W/m²). Függ az **amplitúdótól** és a frekvenciától. A hangerősség **szintjét decibelben** (dB) adjuk meg (Graham Bell nevéből). Súgás kb. 20 dB, repülőgép-motor kb. 130 dB.
- **Hangszín:** az alaphang és a felharmonikusok keveréke adja – ezért szól másképp ugyanaz a hang hegedűn és zongorán.
- **Időtartam:** amíg a hangot halljuk (másodperc).

:::figyelj Védd a hallásodat!
Az erős vagy tartós zaj fokozatosan tönkreteszi a hallóideg végződéseit. Veszélyes a hang, ha:
- kiabálnod kell, hogy halld a saját hangodat;
- fáj a füled a zajban;
- a füled cseng, vagy rosszabbul hallasz, miután órákig zajban voltál.

Fülhallgatóval ne hallgass hosszan, hangosan zenét!
:::`,
      jegyezd: ["Zenei hang: állóhullámok a hangforrásban; zaj: szabálytalan.", "Jellemzők: hangmagasság (frekvencia), hangerősség (amplitúdó, dB), hangszín (felharmonikusok), időtartam.", "Az erős, tartós zaj károsítja a hallást."],
      magyarazat: "hang", kiserletezok: ["hullam"],
      teszt: { cim: "A hang jellemzői", kerdesek: [
        q("Mitől függ a hangmagasság?", ["a frekvenciától", "az amplitúdótól", "a hőmérséklettől", "a hang időtartamától"], 0),
        q("Miben mérjük a hangerősség szintjét?", ["decibelben", "hertzben", "méterben", "pascalban"], 0),
        q("Miért szól másképp ugyanaz a hang hegedűn és zongorán?", ["más a hangszíne", "más a frekvenciája", "más a sebessége", "más az időtartama"], 0),
        q("Mi jön létre a hangszer húrjában?", ["állóhullám", "zaj", "vákuum", "infrahang"], 0),
        q("Mikor veszélyes a hang a hallásra?", ["ha kiabálni kell, hogy halljuk magunkat", "ha halk", "ha mély", "soha"], 0),
      ] },
      feladatok: [8, 2],
      kiserletek: [
        {
          cim: "Gitármodell",
          kerdes: "Hogyan függ a húr hangja a hosszától, és mire jó a rezonátordoboz?",
          eszkozok: ["egy edény (doboz, tál)", "átlátszó élelmiszerfólia vagy léggömb", "egy gumiszalag", "ragasztószalag"],
          menet: ["Feszítsd a fóliát az edény szájára, mint egy dobot, és ragaszd a közepére a gumiszalag egyik végét. Feszítsd ki a gumit, és rögzítsd a másik végét.", "Pengesd meg a gumit, figyeld az alakját, és hallgasd a hangot.", "Változtasd a rezgő rész hosszát (szorítsd le az ujjaddal), és pengesd újra.", "Feszíts ki ugyanakkora gumidarabot közvetlenül az asztalon, edény nélkül, és hasonlítsd össze a hangját."],
          figyeld: ["Hogyan változik a hang, ha rövidebb a rezgő rész?", "Melyik szól hangosabban: az edényes vagy az asztali?"],
          kovetkeztetes: "A megpendített gumin **állóhullám** keletkezik; a rövidebb húr **magasabb** hangot ad (nagyobb a frekvenciája). Az edényen kifeszített gumi **hangosabban** szól: az edény **rezonátordobozként** felerősíti a hangot – ezért van a gitárnak, a hegedűnek teste.",
          forras: TK7 + ", 138. o.",
        },
        {
          cim: "Zenélő poharak",
          kerdes: "Hogyan függ a pohár hangja a benne levő víz mennyiségétől?",
          eszkozok: ["több egyforma (lehetőleg vékony falú) üvegpohár", "víz", "egy kávéskanál"],
          menet: ["Önts a poharakba különböző mennyiségű vizet.", "Kocogtasd meg mindegyiket finoman a kanállal, és hallgasd a hangjukat.", "Próbáld meg nedves ujjal körbedörzsölni a poharak peremét.", "Állíts össze egy egyszerű dallamot."],
          figyeld: ["Melyik pohár hangja a legmagasabb, melyiké a legmélyebb?"],
          kovetkeztetes: "A poharak **különböző magasságú** hangokat adnak: a kocogtatott pohárnál minél **több** benne a víz, annál **mélyebb** a hang. A hangszerek rezgő részeikkel **zenei hangokat** keltenek; a hangok magassága, erőssége, hangszíne és időtartama alapján különböztetjük meg őket.",
          vigyazz: "Vékony üvegpoharat csak finoman kocogtass!",
          forras: TK7 + ", 139. o.",
        },
      ],
    },
    /* ------------------------------------------------------------ 64 */
    {
      n: 64, cim: "Felmérő: mechanikai hullámok, a hang",
      tanterv: "Értékelés: mechanikai hullámok, a hang",
      szoveg: `## Mit kell tudnod?

- A mechanikai hullám; transzverzális és longitudinális hullám; amplitúdó, frekvencia, periódus, hullámhossz, sebesség.
- Hullámok a természetben: tengeri hullám, árapály, földrengés, cunami.
- A hang keltése; a fül; a hallástartomány; infrahang, ultrahang.
- A hang terjedése, sebessége; a visszhang; szonár, echolokáció.
- A hang jellemzői; zenei hang és zaj; a hallás védelme.

A gyakorló felmérőt a **Gyakorold** fülön találod.`,
      teszt: { cim: "Felmérő: mechanikai hullámok, a hang", kerdesek: [
        q("Mit szállít a mechanikai hullám?", ["energiát", "anyagot", "levegőt", "semmit"], 0),
        q("Melyik longitudinális hullám?", ["a hang", "a kötélen futó púp", "a gitárhúr rezgése", "a stadionhullám"], 0),
        q("30 rezgés 6 s alatt. A frekvencia:", ["5 Hz", "180 Hz", "0,2 Hz", "36 Hz"], 0),
        q("ν = 4 Hz. A periódus:", ["0,25 s", "4 s", "40 s", "2 s"], 0),
        q("λ = 0,5 m, ν = 680 Hz. A sebesség:", ["340 m/s", "1360 m/s", "680 m/s", "170 m/s"], 0),
        q("Melyik hallócsontocska?", ["az üllő", "a dobhártya", "a csiga", "a fülkagyló"], 0),
        q("A 40 000 Hz-es rezgés…", ["ultrahang", "infrahang", "hallható", "zaj"], 0),
        q("A visszhang 0,5 s múlva jön (v = 340 m/s). A fal távolsága:", ["85 m", "170 m", "340 m", "680 m"], 0),
        q("Mitől függ a hangmagasság?", ["a frekvenciától", "az amplitúdótól", "a közegtől", "a időtartamtól"], 0),
        q("Terjed-e a hang a világűrben?", ["nem", "igen", "csak a magas hang", "csak a mély hang"], 0),
      ] },
      feladatMegj: "Ezen az órán felmérő van. Gyakorláshoz: a 59–63. óra feladatai.",
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 65 */
    {
      n: 65, cim: "Év végi ismétlés: vektorok, erők",
      tanterv: "Év végi ismétlés: skaláris és vektoriális mennyiségek, kölcsönhatások, erők",
      szoveg: `## Amit az év elején tanultunk

**Skalárok és vektorok**
- Skaláris mennyiség: egy szám és mértékegység (tömeg, idő, hőmérséklet, munka, energia).
- Vektoriális mennyiség: nagyság, irány, irányítás, támadáspont (elmozdulás, sebesség, erő, súly).
- Püthagorasz tétele: a² + b² = c².

**Kölcsönhatás és erő**
- Statikus (alakváltozás) és dinamikus (mozgásállapot-változás) hatás; érintkezési és távolható kölcsönhatás.
- Az erő a kölcsönhatás mértéke, mértékegysége a newton; dinamométerrel mérjük.

**Erők összeadása**
- Egy egyenes mentén: összeadás / kivonás. Szöget bezáró erők: paralelogramma-szabály; sok erő: sokszögszabály. Merőleges erők: R² = F₁² + F₂².

**Newton elvei**
- A tehetetlenség elve; a hatás és visszahatás elve.

**Erőfajták**
- Súly: G = m · g; rugalmassági erő: F = k · Δl; feszítőerő; tartóerő; súrlódás: F_f = μ · N.
- Lejtőn: G<sub>p</sub> = G · h / l.`,
      jegyezd: ["Vektor: nagyság, irány, irányítás, támadáspont.", "Erők: súly, rugalmassági erő, feszítőerő, tartóerő, súrlódás."],
      magyarazat: "vii-erok", kiserletezok: ["eroabra", "erok"],
      gyakorlo: ["pitagorasz", "eredo", "eredo-meroleges", "surlodasi-egyutthato", "rugalmassagi-allando"],
      teszt: "7/28",
      feladatok: ["1/1", "1/3", "2/1", "2/2", "2/7", "2/10", "2/11"],
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 66 */
    {
      n: 66, cim: "Év végi ismétlés: munka és energia",
      tanterv: "Év végi ismétlés: mechanikai munka, teljesítmény, hatásfok, mechanikai energia",
      szoveg: `## Munka, teljesítmény, energia

| Mennyiség | Képlet | Egység |
| munka | L = F · d | J |
| teljesítmény | P = L / Δt | W |
| hatásfok | η = L<sub>h</sub> / L<sub>v</sub> | – |
| mozgási energia | E<sub>m</sub> = m · v² / 2 | J |
| helyzeti energia | E<sub>h</sub> = m · g · h | J |
| mechanikai energia | E = E<sub>m</sub> + E<sub>h</sub> | J |

- Hajtó erő: pozitív munka; ellenálló erő: negatív munka; az elmozdulásra merőleges erő nem végez munkát.
- Súrlódás és húzóerő nélkül a mechanikai energia **megmarad**; a súrlódás az energia egy részét hővé alakítja.
- Az energia nem teremthető és nem semmisíthető meg, csak átalakul (vízi-, szél-, hullámerőmű).`,
      jegyezd: ["A munka és az energia egysége a joule.", "E_m + E_h = állandó, ha nincs súrlódás és húzóerő."],
      magyarazat: "energia",
      gyakorlo: ["munka", "teljesitmeny", "hatasfok", "mozgasi-energia", "helyzeti-energia", "energia-megmaradas"],
      teszt: "7/36",
      feladatok: ["2/12", "2/13", "2/14", "3/1", "3/3", "3/4"],
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 67 */
    {
      n: 67, cim: "Év végi ismétlés: egyensúly, folyadékok",
      tanterv: "Év végi ismétlés: a testek egyensúlya, a folyadékok statikája",
      szoveg: `## A testek egyensúlya

- Haladási egyensúly: az eredő erő nulla. Forgási egyensúly: az eredő nyomaték nulla (M = F · b).
- Emelő: F<sub>A</sub> · b<sub>A</sub> = F<sub>R</sub> · b<sub>R</sub>; I., II., III. fajú emelő. Csiga: állócsiga F = G, mozgócsiga F = G / 2.
- Súlypont; stabil, bizonytalan, közömbös egyensúly.

## A folyadékok statikája

- Nyomás: p = F / S (Pa). Hidrosztatikai nyomás: p = ρ · g · h. Közlekedőedények.
- Légköri nyomás: kb. 100 000 Pa; Torricelli: 760 Hgmm.
- Pascal törvénye; hidraulikus sajtó: F₁ / S₁ = F₂ / S₂.
- Arkhimédész törvénye: F<sub>A</sub> = ρ<sub>f</sub> · V · g; úszás, lebegés, elmerülés.`,
      jegyezd: ["Egyensúly: eredő erő = 0 és eredő nyomaték = 0.", "p = F / S, p = ρ · g · h, F_A = ρ_f · V · g."],
      magyarazat: "folyadek", kiserletezok: ["emelo", "nyomas", "felhajtoero"],
      gyakorlo: ["nyomatek", "emelo", "csiga", "nyomas", "hidrosztatikai", "felhajtoero"],
      teszt: "7/58",
      feladatok: ["3/8", "3/10", "3/11", "4/1", "4/3", "4/8", "4/9", "4/10"],
      kiserletek: [],
    },
    /* ------------------------------------------------------------ 68 */
    {
      n: 68, cim: "Év végi ismétlés: a hang. Fizikai kvíz",
      tanterv: "Év végi ismétlés: mechanikai hullámok, a hang. Tanév végi felmérő, fizikai kvíz",
      szoveg: `## A hang – röviden

- A hang rezgő testek által keltett **longitudinális** mechanikai hullám; légüres térben nem terjed, levegőben kb. 340 m/s.
- v = λ · ν; hallástartomány kb. 20 Hz – 20 000 Hz.
- Visszhang: d = v · t / 2.
- Jellemzők: hangmagasság, hangerősség (dB), hangszín, időtartam.

## Fizikai kvíz

A **Gyakorold** fülön az egész év anyagából összeállított kvízt találod. Versenyezzetek csapatokban! Minden helyes válasz egy pont – a döntetlen esetén a gyorsabb csapat nyer.`,
      jegyezd: ["Egész évben a mechanikát tanultuk: erők, munka és energia, egyensúly, folyadékok, hullámok."],
      magyarazat: "hang",
      gyakorlo: ["visszhang", "pitagorasz", "munka", "nyomas", "felhajtoero"],
      teszt: { cim: "Fizikai kvíz – a VII. osztály anyagából", kerdesek: [
        q("Melyik vektoriális mennyiség?", ["az erő", "a tömeg", "az idő", "az energia"], 0),
        q("Két merőleges erő: 12 N és 16 N. Az eredő:", ["20 N", "28 N", "4 N", "192 N"], 0),
        q("Ki mondta ki a tehetetlenség elvét?", ["Newton", "Arkhimédész", "Pascal", "Torricelli"], 0),
        q("Egy 6 kg-os test súlya (g = 10 N/kg):", ["60 N", "6 N", "0,6 N", "600 N"], 0),
        q("N = 80 N, μ = 0,25. A csúszási súrlódás:", ["20 N", "320 N", "80,25 N", "0,003 N"], 0),
        q("Egy 2 kg-os test 10 m/s-mal mozog. E_m =", ["100 J", "20 J", "200 J", "10 J"], 0),
        q("Mi a teljesítmény egysége?", ["watt", "joule", "newton", "pascal"], 0),
        q("Hányadfajú emelő az olló?", ["I. fajú", "II. fajú", "III. fajú", "nem emelő"], 0),
        q("Mozgócsigával 600 N-os terhet emelünk. Az erő:", ["300 N", "600 N", "1200 N", "150 N"], 0),
        q("Hidrosztatikai nyomás 4 m mélyen vízben (g = 10 N/kg):", ["40 000 Pa", "4000 Pa", "400 Pa", "400 000 Pa"], 0),
        q("Kiről nevezték el a nyomás egységét?", ["Pascal", "Newton", "Watt", "Joule"], 0),
        q("Mivel egyenlő a felhajtóerő?", ["a kiszorított folyadék súlyával", "a test súlyával mindig", "a test tömegével", "nullával"], 0),
        q("A jég úszik a vízen, mert…", ["kisebb a sűrűsége a vízénél", "hideg", "nagy a térfogata", "nagy a tömege"], 0),
        q("Milyen gyors a hang a levegőben?", ["kb. 340 m/s", "kb. 3 m/s", "300 000 km/s", "kb. 1500 m/s"], 0),
        q("Mitől függ a hangmagasság?", ["a frekvenciától", "az amplitúdótól", "a hangszíntől", "az időtartamtól"], 0),
      ] },
      feladatok: [4, 2, "4/11", "3/12"],
      kiserletek: [],
    },
  ],
};
