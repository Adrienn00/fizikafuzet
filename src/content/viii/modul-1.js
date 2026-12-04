/**
 * VIII. osztály · I. modul – Bevezető ismétlés. Hőtani jelenségek (1–14. óra)
 * ---------------------------------------------------------------------------
 * A „Tanuld” szövege: a hivatalos VIII. osztályos tankönyv (Oktatási Minisztérium tulajdona, OM 5523/07.09.2020;
 * Garabet–Constantineanu–Alexandru, Litera, magyar kiadás) 1.1.1–1.1.5 leckéi és a tanterv (OM 3393/2017) alapján –
 * saját megfogalmazásban, saját példákkal, saját számokkal; a kísérleteknél a tankönyv oldalszáma.
 * Az órák címe és sorrendje a tanárnő tanmenete (viii/tanmenet.js). Az ozmózis és a belső energia a tanmenet
 * témája (a tankönyvben nincs külön lecke) – ezeket röviden, a tanterv szintjén tárgyaljuk.
 */
import { TK8 } from "./modul-2.js";
const q = (kerdes, valaszok, jo, miert = "") => [kerdes, valaszok, jo, miert];

export default {
  ev: "8",
  modul: 1,
  leckek: [
    /* ------------------------------------------------------------ 1 */
    {
      n: 1, cim: "Ismétlés: mechanika (erők, munka, energia)",
      tanterv: "Bevezető ismétlés (VII. osztály)",
      cel: ["felidézni a VII. osztály mechanikájának legfontosabb mennyiségeit és képleteit"],
      szoveg: `## Amit a VII. osztályból hozunk

| Mennyiség | Jele | Képlet | SI-egység |
| erő | F | (dinamométer) | N |
| súly | G | G = m · g | N |
| rugalmas erő | F | F = k · Δl | N |
| súrlódási erő | Ff | Ff = μ · N | N |
| mechanikai munka | L (W) | L = F · d | J |
| teljesítmény | P | P = L / Δt | W |
| mozgási energia | Em | Em = m · v² / 2 | J |
| helyzeti energia | Eh | Eh = m · g · h | J |
| nyomás | p | p = F / S | Pa |
| hidrosztatikai nyomás | p | p = ρ · g · h | Pa |
| felhajtóerő | Ff | Ff = ρfoly · g · Vbemerült | N |

:::tudd Ebben az évben
A VIII. osztályban a **hő**, az **elektromosság**, a **fény** és az **energia** jelenségeit tanulmányozzuk. Sokszor visszanyúlunk az energiához: a hő is energiaátadás, az elektromos áram is energiát szállít.
:::`,
      jegyezd: ["Munka: L = F · d; teljesítmény: P = L / Δt; mozgási energia: m · v² / 2; helyzeti energia: m · g · h."],
      gyakorlo: ["munka", "teljesitmeny", "mozgasi-energia", "helyzeti-energia"],
      teszt: { cim: "Ismétlés: mechanika", kerdesek: [
        q("Mi a munka mértékegysége?", ["joule (J)", "newton (N)", "watt (W)", "pascal (Pa)"], 0),
        q("Egy 2 kg-os test 5 m magasan van. Mekkora a helyzeti energiája? (g = 10 N/kg)", ["100 J", "10 J", "50 J", "20 J"], 0),
        q("Egy motor 600 J munkát végez 20 s alatt. Mekkora a teljesítménye?", ["30 W", "12 000 W", "580 W", "3 W"], 0),
        q("Mitől függ a mozgási energia?", ["a tömegtől és a sebességtől", "csak a magasságtól", "csak a tömegtől", "a hőmérséklettől"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 2 */
    {
      n: 2, cim: "Ismétlés: hőtani alapfogalmak (VI. osztály); bemeneti felmérés",
      tanterv: "Bevezető ismétlés (VI. osztály). Bemeneti felmérés",
      szoveg: `## A VI. osztály hőtana

- A test **hőállapotát** (milyen meleg) a **hőmérséklet** jellemzi; **hőmérővel** mérjük.
- Celsius-skála: a jég olvadáspontja **0 °C**, a víz forráspontja (normál nyomáson) **100 °C**.
- Melegítéskor a testek általában **kitágulnak**, hűtéskor **összehúzódnak** (hőtágulás).
- A hő terjedhet vezetéssel, áramlással és sugárzással.
- A víz **halmazállapota** változhat: jég ↔ víz ↔ vízgőz.

## Bemeneti felmérés

A **Gyakorold** fülön egy rövid felmérő megmutatja, mire emlékszel. Nem az osztályzat a cél, hanem hogy lássuk, honnan indulunk.`,
      teszt: { cim: "Bemeneti felmérés (VIII. osztály)", kerdesek: [
        q("Mivel mérjük a hőmérsékletet?", ["hőmérővel", "mérleggel", "dinamométerrel", "barométerrel"], 0),
        q("Hány °C-on forr a víz normál légköri nyomáson?", ["100 °C", "0 °C", "50 °C", "212 °C"], 0),
        q("Mi történik a vasúti sínnel nyáron?", ["kitágul", "összehúzódik", "nem változik", "megolvad"], 0),
        q("Melyik nem halmazállapot?", ["hőmérséklet", "szilárd", "folyékony", "gáz"], 0),
        q("Egy 3 kg-os test súlya (g = 10 N/kg):", ["30 N", "3 N", "0,3 N", "13 N"], 0),
        q("Egy autó 2 óra alatt 120 km-t tesz meg. Mekkora az átlagsebessége?", ["60 km/h", "240 km/h", "122 km/h", "30 km/h"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 3 */
    {
      n: 3, cim: "A Brown-mozgás; a hőmozgás",
      tanterv: "Brown-mozgás (kísérletileg). Hőmozgás",
      cel: ["leírni a Brown-mozgást, és megmagyarázni, mit bizonyít", "felsorolni a hőmozgás jellemzőit"],
      szoveg: `## Honnan tudjuk, hogy az anyag részecskékből áll?

Ha egy terembe valami illatosat hozunk, az illat lassan szétterjed – valaminek „el kell vinnie” hozzánk. **Robert Brown** skót botanikus 1827-ben mikroszkóppal figyelte a vízben lebegő apró virágporszemcséket, és azt látta, hogy azok **szüntelenül, rendezetlenül cikáznak**, és melegebb vízben hevesebben mozognak. Ezt a jelenséget róla nevezték el **Brown-mozgásnak**.

A magyarázatot Albert Einstein adta meg 1905-ben: a virágporszemcséket a sokkal kisebb, mikroszkóppal sem látható **vízmolekulák** lökdösik minden irányból – hol az egyik oldalról kap több lökést, hol a másikról. Ezért tört vonalú a szemcse pályája.

:::def A Brown-mozgás
A folyadékban vagy gázban lebegő, mikroszkóppal látható apró szemcsék **rendezetlen, szüntelen mozgása**. Annál élénkebb, minél **kisebbek** a szemcsék és minél **magasabb** a hőmérséklet.
:::

:::def A hőmozgás
Az anyagot alkotó részecskék (atomok, molekulák) **szüntelen, rendezetlen mozgása**.
- minden anyagban létezik, bármilyen halmazállapotban;
- **spontán** (magától) és **örökös** (soha nem áll le);
- **rendezetlen**, nincs kitüntetett iránya;
- **magasabb hőmérsékleten hevesebb** – a részecskék gyorsabbak.
:::

A Brown-mozgás tehát a láthatatlan hőmozgás **látható bizonyítéka**.`,
      jegyezd: ["A Brown-mozgás a hőmozgás látható bizonyítéka.", "A hőmozgás szüntelen, rendezetlen, és magasabb hőmérsékleten hevesebb."],
      magyarazat: "hoallapot",
      kiserletek: [{ cim: "A Brown-mozgás", kerdes: "Hogyan mozognak a vízben lebegő apró szemcsék?", eszkozok: ["színes ceruzabél", "mikroszkóp, tárgylemez", "víz"],
        menet: ["Kaparj le nagyon finom port a színes ceruza hegyéről, és keverd el nagyon kevés vízben.", "Tegyél egy cseppet a tárgylemezre, és nézd meg mikroszkóppal.", "Próbáld lerajzolni egy szemcse pályáját."],
        figyeld: ["Milyen a szemcsék mozgása? Megállnak-e valaha?"],
        kovetkeztetes: "A szemcsék szüntelenül, rendezetlenül, tört vonalú pályán mozognak: a víz apró, állandóan mozgó részecskékből áll, amelyek lökdösik őket.", forras: TK8 + ", 10. o." }],
      feladatok: [
        { t: "Mi bizonyítja, hogy a víz részecskéi állandóan mozognak?", m: "A Brown-mozgás: a vízben lebegő apró szemcsék rendezetlen mozgását a vízmolekulák ütközései okozzák." },
        { t: "Két pohár vízbe ugyanolyan finom port szórunk; az egyik víz 10 °C-os, a másik 40 °C-os. Melyikben mozognak élénkebben a szemcsék? Miért?", m: "A 40 °C-os vízben, mert magasabb hőmérsékleten hevesebb a hőmozgás." },
        { t: "Sorold fel a hőmozgás négy jellemzőjét!", m: "minden anyagban létezik; spontán és örökös; rendezetlen; magasabb hőmérsékleten hevesebb." },
      ],
      teszt: { cim: "Brown-mozgás, hőmozgás", kerdesek: [
        q("Ki figyelte meg először a Brown-mozgást?", ["Robert Brown", "Albert Einstein", "Isaac Newton", "Anders Celsius"], 0),
        q("Mi lökdösi a vízben lebegő virágporszemcséket?", ["a vízmolekulák", "a fény", "a szél", "a mikroszkóp"], 0),
        q("Mikor hevesebb a hőmozgás?", ["magasabb hőmérsékleten", "alacsonyabb hőmérsékleten", "mindig ugyanolyan", "csak gázokban"], 0),
        q("Melyik igaz a hőmozgásra?", ["szüntelen és rendezetlen", "egyirányú", "időnként leáll", "csak folyadékban van"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 4 */
    {
      n: 4, cim: "A diffúzió; az ozmózis",
      tanterv: "Diffúzió",
      cel: ["megmagyarázni a diffúziót a hőmozgással", "felsorolni, mitől gyorsabb a diffúzió", "megismerni az ozmózist mint féligáteresztő hártyán át zajló diffúziót"],
      szoveg: `## A diffúzió

Ha egy pohár víz aljára óvatosan tintát juttatunk, és nem keverjük meg, a tinta lassan magától szétterjed az egész pohárban. Meleg vízben ez sokkal gyorsabban megy, mint hidegben.

:::def A diffúzió
A **diffúzió** az egyik anyag részecskéinek behatolása egy másik anyag részecskéi közé, **külső beavatkozás nélkül**. A **hőmozgás** okozza.
:::

- Bármilyen halmazállapotban létrejön: gázokban gyors (az illat terjedése), folyadékokban lassabb (tinta a vízben), szilárd testekben nagyon lassú (két összeszorított fémlap évek alatt kissé „egymásba nő”).
- **Magasabb hőmérsékleten gyorsabb**, mert a részecskék gyorsabban mozognak.

**A természetben és a mindennapokban:** az illatok terjedése, a cukor oldódása a teában, a só beszívódása a savanyúságba, a tüdőben az oxigén átjutása a vérbe.

## Az ozmózis

Vannak olyan hártyák (membránok), amelyeken a **kisebb** részecskék (pl. a vízmolekulák) átjutnak, a nagyobbak (pl. a cukor vagy a só részecskéi) nem: ezek a **féligáteresztő hártyák**. Ha egy ilyen hártya két oldalán különböző töménységű oldat van, a víz a **hígabb** oldal felől a **töményebb** felé diffundál.

:::def Az ozmózis
Az **ozmózis** a víz (oldószer) diffúziója egy **féligáteresztő hártyán** át a hígabb oldat felől a töményebb felé.
:::

**Példák:** a sós vízbe tett uborka összezsugorodik (a víz kiáramlik belőle); a vízbe tett mazsola megdagad (a víz beáramlik); a növények gyökerei ozmózissal veszik fel a vizet.`,
      jegyezd: ["Diffúzió: részecskék keveredése külső beavatkozás nélkül, a hőmozgás miatt; melegben gyorsabb.", "Ozmózis: a víz diffúziója féligáteresztő hártyán át a hígabb oldattól a töményebb felé."],
      kiserletek: [
        { cim: "Tinta hideg és meleg vízben", kerdes: "Mitől függ a diffúzió gyorsasága?", eszkozok: ["két egyforma átlátszó pohár", "hideg és meleg víz", "tinta vagy ételfesték"],
          menet: ["Tölts az egyik pohárba hideg, a másikba meleg vizet – kb. ugyanannyit.", "Várd meg, amíg a víz megnyugszik, majd mindkettőbe cseppents óvatosan egy csepp tintát.", "Ne keverd! Figyeld néhány percig."],
          figyeld: ["Melyik pohárban terjed szét gyorsabban a tinta?"],
          kovetkeztetes: "A meleg vízben gyorsabban terjed szét a tinta: a diffúzió magasabb hőmérsékleten gyorsabb, mert hevesebb a hőmozgás.", forras: TK8 + ", 11. o." },
        { cim: "Mazsola és uborka", kerdes: "Mi történik, ha a hártya két oldalán különböző töménységű oldat van?", eszkozok: ["mazsolák", "tiszta víz", "uborkaszeletek", "tömény sós víz", "két tál"],
          menet: ["Tegyél mazsolákat tiszta vízbe, uborkaszeleteket tömény sós vízbe.", "Hagyd állni néhány órát (vagy reggelig)."],
          figyeld: ["Hogyan változott a mazsola és az uborka?"],
          kovetkeztetes: "A mazsola megdagad, az uborka összezsugorodik: a víz a héjon (féligáteresztő hártyán) át mindig a töményebb oldat felé áramlik – ez az **ozmózis**." },
      ],
      feladatok: [
        { t: "Miért érezzük a konyhából kiáramló sütemény illatát a szobában is?", m: "Az illatanyag molekulái diffúzióval keverednek a levegő molekulái közé, és szétterjednek." },
        { t: "Miért oldódik gyorsabban a cukor a forró teában, mint a jeges teában?", m: "Magasabb hőmérsékleten hevesebb a hőmozgás, ezért gyorsabb a diffúzió." },
        { t: "A szilvát sűrű cukorszirupba tesszük. Mi történik a szilva vizével? Hogy hívjuk a jelenséget?", m: "A szilvából víz áramlik ki a töményebb szirup felé (a szilva ráncosodik) – ozmózis." },
      ],
      teszt: { cim: "Diffúzió, ozmózis", kerdesek: [
        q("Mi okozza a diffúziót?", ["a hőmozgás", "a keverés", "a gravitáció", "a mágnesség"], 0),
        q("Hol a leggyorsabb a diffúzió?", ["gázokban", "szilárd testekben", "folyadékokban", "mindenhol egyforma"], 0),
        q("Hogyan változik a diffúzió sebessége melegítéskor?", ["gyorsul", "lassul", "nem változik", "megáll"], 0),
        q("Mi az ozmózis?", ["a víz diffúziója féligáteresztő hártyán át", "a víz párolgása", "a só olvadása", "a hő terjedése"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 5 */
    {
      n: 5, cim: "Hőállapot, termikus egyensúly, hőmérséklet; hőmérsékleti skálák (Celsius, Kelvin)",
      tanterv: "Hőállapot. Hőmérsékleti egyensúly. Az empirikus hőmérséklet",
      cel: ["megfogalmazni a hőegyensúly fogalmát", "átváltani Celsius-fokot kelvinre és vissza"],
      szoveg: `## Hőállapot és hőmérséklet

Egy test „melegségét” a **hőállapota** fejezi ki. Ezt a **hőmérséklet** méri számszerűen – ez skaláris alapmennyiség, **hőmérővel** mérjük.

## A hőegyensúly

Tegyünk egy pohár meleg vizet egy nagyobb edény hideg vizébe úgy, hogy ne keveredjenek, és mérjük mindkettő hőmérsékletét. A meleg víz hűlni, a hideg melegedni kezd – egy idő után **egyforma** lesz a hőmérsékletük, és onnantól nem változik.

:::def A hőegyensúly
Ha két különböző hőmérsékletű test **termikus érintkezésbe** kerül, a melegebb hűl, a hidegebb melegszik, amíg hőmérsékletük **egyenlő** nem lesz. Ez a **hőegyensúly** állapota, a közös hőmérséklet az **egyensúlyi hőmérséklet**.
:::

A hőmérő is így működik: megvárjuk, amíg hőegyensúlyba kerül a mérendő testtel.

## Hőmérsékleti skálák

- **Celsius-skála** (Anders Celsius, 1742): a jég olvadáspontja 0 °C, a víz forráspontja 100 °C (normál nyomáson). Jele: **t**.
- **Kelvin-skála** (abszolút skála, Lord Kelvin, 1848): nullpontja az **abszolút nulla fok** (−273,15 °C), ahol megszűnne a hőmozgás. Jele: **T**, egysége a **kelvin (K)** – ez az SI-egység.

:::def Átváltás
**T = t + 273**    **t = T − 273**
A hőmérséklet **változása** ugyanakkora °C-ban és K-ben: Δt = Δ T.
:::

| | Celsius | Kelvin |
| abszolút nulla | −273 °C | 0 K |
| a jég olvad | 0 °C | 273 K |
| testhőmérséklet | 37 °C | 310 K |
| a víz forr | 100 °C | 373 K |`,
      jegyezd: ["Hőegyensúlyban a testek hőmérséklete egyenlő.", "T = t + 273; az abszolút nulla fok 0 K = −273 °C.", "A hőmérséklet-változás °C-ban és K-ben ugyanakkora."],
      magyarazat: "hoallapot",
      kiserletezok: ["hoegyensuly"],
      gyakorlo: ["celsius-kelvin", "homerseklet-valtozas"],
      kiserletek: [{ cim: "A hőegyensúly", kerdes: "Mi történik, ha meleg és hideg víz érintkezik (keveredés nélkül)?", eszkozok: ["átlátszó edény hideg vízzel", "kisebb pohár meleg vízzel", "két hőmérő", "óra"],
        menet: ["Tedd az egyik hőmérőt a hideg, a másikat a meleg vízbe, és olvasd le őket.", "Állítsd a meleg vizes poharat a hideg vizes edénybe.", "Percenként olvasd le mindkét hőmérőt, és írd táblázatba."],
        figyeld: ["Hogyan változik a két hőmérséklet? Meddig változik?"],
        kovetkeztetes: "A meleg víz hűl, a hideg melegszik, amíg a két hőmérséklet egyenlő nem lesz: beáll a **hőegyensúly**.", forras: TK8 + ", 11–12. o." }],
      feladatok: [
        { t: "Váltsd át kelvinre: 27 °C; −13 °C; 100 °C!", m: "300 K; 260 K; 373 K" },
        { t: "Váltsd át Celsius-fokra: 0 K; 250 K; 320 K!", m: "−273 °C; −23 °C; 47 °C" },
        { t: "Egy test hőmérséklete 15 °C-ról 65 °C-ra nőtt. Mennyi a hőmérséklet-változás °C-ban és kelvinben?", m: "Δt = 50 °C = 50 K (a változás a két skálán ugyanakkora)." },
      ],
      teszt: { cim: "Hőegyensúly, skálák", kerdesek: [
        q("Mi jellemzi a hőegyensúlyt?", ["a testek hőmérséklete egyenlő", "a testek tömege egyenlő", "a testek hőt termelnek", "a hőmérséklet nő"], 0),
        q("Hány kelvin 27 °C?", ["300 K", "246 K", "27 K", "−246 K"], 0),
        q("Mennyi az abszolút nulla fok Celsiusban?", ["−273 °C", "0 °C", "−100 °C", "273 °C"], 0),
        q("Mi a hőmérséklet SI-mértékegysége?", ["kelvin", "Celsius-fok", "joule", "Fahrenheit-fok"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 6 */
    {
      n: 6, cim: "A hő mint folyamatmennyiség; a belső energia és változtatása (hőközlés, munkavégzés)",
      tanterv: "A hő, folyamatfüggő mennyiség",
      cel: ["megkülönböztetni a hőmérsékletet (állapotjelző) és a hőt (folyamatjelző)", "megnevezni a belső energia megváltoztatásának két módját"],
      szoveg: `## A hő

Ha egy meleg és egy hideg test érintkezik, a melegebb hűl, a hidegebb melegszik: **energia megy át** az egyikből a másikba. Ezt az átadott energiát nevezzük **hőnek**.

:::def A hő
A **hő** (Q) skaláris fizikai mennyiség: a melegítés vagy hűlés **folyamata** során az egyik testről a másikra átadott energia. SI-egysége a **joule (J)**.
A test által **felvett** hőt pozitívnak, a **leadott** hőt negatívnak tekintjük.
:::

Ha egy edény vizet borszeszégővel melegítünk, azt tapasztaljuk, hogy **minél tovább** melegítjük, annál jobban nő a hőmérséklete – annál több hőt vett fel.

| Hőmérséklet | Hő |
| a test **állapotát** jellemzi (állapotjelző) | egy **folyamatot** jellemez (folyamatjelző) |
| minden **időpontban** van értéke | egy **időtartamra** vonatkozik |
| „a test 40 °C-os” – helyes | „a test hője 40 J” – **helytelen**; helyesen: „a test 40 J hőt vett fel” |

A hő mértékegysége James Prescott Joule angol fizikus nevét viseli, aki kísérletekkel kimutatta, hogy a hő is az energia egyik formája. Régi egység a **kalória**: 1 cal ≈ 4,19 J.

## A belső energia

A testet alkotó részecskék a hőmozgás miatt mozgási energiával rendelkeznek, és egymással kölcsönhatnak. Ezek összessége a test **belső energiája**. Ha a test hőmérséklete nő, a belső energiája is nő.

A belső energia kétféleképpen változtatható meg:

- **hőközléssel** – a test egy melegebb testtől hőt vesz fel (a fazék vize a tűzhelyen);
- **munkavégzéssel** – a test felmelegszik, ha munkát végeznek rajta (összedörzsölt tenyér, a pumpa felforrósodó vége, fékezéskor a fékbetét).`,
      jegyezd: ["A hő a folyamat során átadott energia; jele Q, egysége J.", "A hőmérséklet állapotjelző, a hő folyamatjelző.", "A belső energia hőközléssel és munkavégzéssel változtatható meg."],
      kiserletek: [{ cim: "Melegítés és hőfelvétel", kerdes: "Hogyan függ a víz melegedése a melegítés idejétől?", eszkozok: ["borszeszégő", "stopper", "hőmérő", "edény vízzel"],
        menet: ["Mérd meg a víz kezdeti hőmérsékletét.", "Melegítsd a vizet, és mérd, mennyi idő alatt nő a hőmérséklet 5 °C-kal, majd 15 °C-kal."],
        figyeld: ["Hosszabb melegítés alatt hogyan változik a hőmérséklet?"],
        kovetkeztetes: "Minél tovább melegítjük, annál jobban nő a hőmérséklet – a víz több hőt vett fel. A hő a folyamat során átadott energia.", forras: TK8 + ", 13. o." }],
      feladatok: [
        { t: "Melyik mondat helyes? a) „A tea hője 60 °C.” b) „A tea hőmérséklete 60 °C.” c) „A tea 2000 J hőt adott le, amíg kihűlt.”", m: "b) és c) helyes; a) helytelen – a hő nem a test jellemzője, hanem a folyamaté." },
        { t: "Dörzsöld össze a tenyeredet! Mit érzel? Hogyan változott a bőröd belső energiája, és milyen módon?", m: "Felmelegszik: a belső energia munkavégzéssel (súrlódással) nőtt." },
        { t: "Írj egy-egy példát a belső energia megváltoztatására hőközléssel és munkavégzéssel!", m: "Pl. hőközlés: a fazék vize a tűzhelyen; munkavégzés: a biciklipumpa vége pumpáláskor felmelegszik." },
      ],
      teszt: { cim: "A hő, a belső energia", kerdesek: [
        q("Mi a hő mértékegysége?", ["joule (J)", "Celsius-fok (°C)", "kelvin (K)", "watt (W)"], 0),
        q("Melyik folyamatjelző mennyiség?", ["a hő", "a hőmérséklet", "a tömeg", "a térfogat"], 0),
        q("Hogyan nő a belső energia, amikor kalapáccsal ütögetünk egy szöget?", ["munkavégzéssel", "hőközléssel", "sugárzással", "sehogy"], 0),
        q("Ki mutatta ki, hogy a hő az energia egyik formája?", ["James Prescott Joule", "Robert Brown", "Anders Celsius", "Isaac Newton"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 7 */
    {
      n: 7, cim: "A hőterjedés módjai: hővezetés, hőáramlás, hősugárzás; a termosz",
      tanterv: "A hő terjedése",
      cel: ["megkülönböztetni a hőterjedés három módját", "példákat mondani hővezetőkre és hőszigetelőkre", "elmagyarázni a termosz működését"],
      szoveg: `## Hővezetés

Ha egy fémrúd egyik végét melegítjük, a rá viasszal ragasztott rajzszegek **sorban, a melegített végtől kezdve** esnek le: a hő lépésről lépésre halad végig a rúdon. A részecskék nem vándorolnak, hanem a szomszédjuknak adják át a rezgésük energiáját.

:::def Hővezetés
A **hővezetés** során a hő a test részecskéiről a szomszédos részecskékre adódik át, **anyagáramlás nélkül**. Főleg szilárd testekre jellemző.
:::

- **Jó hővezetők:** a fémek (réz, alumínium, vas). **Hőszigetelők:** fa, műanyag, textil, üveg, gyapjú, és főleg a **levegő**.
- A folyadékok (pl. a víz) és a gázok **rossz hővezetők**. Ezért szigetel jobban a dupla ablak (levegőréteg van a két üveg között), és ezért meleg a pihe.
- **Vákuumban** nincs hővezetés, mert nincsenek részecskék.

## Hőáramlás (konvekció)

A gyertya fölé függesztett papírspirál forogni kezd: a láng fölött a levegő felmelegszik, kitágul, és **felfelé áramlik**.

:::def Hőáramlás
A **hőáramlás** során a felmelegedett folyadék vagy gáz **maga áramlik** el, és viszi magával a hőt. Folyadékokra és gázokra jellemző.
:::

- A radiátor fölött a meleg levegő felszáll, a hideg leereszkedik – körbeáramlik a szobában. Ezért a fűtőtestet **alulra**, a hűtőt (a fagyasztót) **felülre** teszik.
- A tengerparti szél nappal a tenger felől fúj, éjjel a szárazföld felől.

## Hősugárzás

:::def Hősugárzás
A meleg testek **sugárzást** bocsátanak ki, amely **vákuumon is átjut** – így ér el hozzánk a Nap melege.
:::

A **sötét, matt** felületek több sugárzást nyelnek el (jobban melegszenek), a **világos, fényes** felületek visszaverik. Ezért hordunk nyáron világos ruhát. A hőkamera az emberi szem számára láthatatlan hősugárzást teszi láthatóvá.

## A termosz

A termosz mindhárom hőterjedést gátolja: **dupla üvegfala** között **vákuum** van (nincs hővezetés és hőáramlás), a falak **ezüstözöttek** (visszaverik a sugárzást), a dugó **hőszigetelő** anyag.`,
      jegyezd: ["A hőterjedés módjai: vezetés (szilárd testek), áramlás (folyadékok, gázok), sugárzás (vákuumban is).", "A fémek jó hővezetők; a levegő, a fa, a műanyag hőszigetelő.", "A termosz vákuummal és ezüstözött fallal gátolja a hőterjedést."],
      magyarazat: "hoterjedes",
      kiserletek: [
        { cim: "Hővezetés a fémrúdban", kerdes: "Milyen sorrendben esnek le a rajzszegek?", eszkozok: ["fémrúd állványon", "gyertya", "rajzszegek", "viasz"],
          menet: ["Ragassz viasszal rajzszegeket a vízszintes rúdra, egyenlő távolságokra.", "Melegítsd a rúd szabad végét a gyertyával."],
          figyeld: ["Melyik szeg esik le először?"],
          kovetkeztetes: "A szegek a melegített végtől kezdve sorban esnek le: a hő lépésről lépésre terjed a rúdban – **hővezetés**.", forras: TK8 + ", 14. o." },
        { cim: "Forgó papírspirál", kerdes: "Mi forgatja a spirált?", eszkozok: ["papírspirál (papírlapból kivágva)", "állvány", "gyertya"],
          menet: ["Függeszd a spirált kb. 10 cm-rel az égő gyertya fölé.", "Figyeld meg."],
          figyeld: ["Merre áramlik a levegő?"],
          kovetkeztetes: "A láng fölött felmelegedett levegő felfelé áramlik, és forgatja a spirált – **hőáramlás**.", forras: TK8 + ", 16. o." },
        { cim: "Fekete és fényes", kerdes: "Melyik felület nyeli el jobban a hősugárzást?", eszkozok: ["két egyforma hőmérő", "fekete papír", "alufólia (sztaniol)", "hősugárzó vagy erős lámpa"],
          menet: ["Az egyik hőmérő tartályát vond be fekete papírral, a másikét alufóliával.", "Tedd őket ugyanolyan távolságra a lámpától.", "Néhány perc múlva olvasd le őket."],
          figyeld: ["Melyik mutat magasabb hőmérsékletet?"],
          kovetkeztetes: "A fekete papíros hőmérő melegszik jobban: a sötét felület elnyeli, a fényes visszaveri a **hősugárzást**.", forras: TK8 + ", 17. o." },
      ],
      feladatok: [
        { t: "Melyik hőterjedési mód a jellemző? a) a kanál nyele felmelegszik a forró teában; b) a radiátor felmelegíti a szoba levegőjét; c) a Nap felmelegíti a Földet.", m: "a) hővezetés; b) hőáramlás; c) hősugárzás." },
        { t: "Miért készül a fazék fogantyúja műanyagból vagy fából?", m: "Mert ezek hőszigetelők, rosszul vezetik a hőt, így nem égetjük meg a kezünket." },
        { t: "Miért melegebb télen a két vékony pulóver, mint egy vastag?", m: "A két pulóver között levegőréteg van, és a levegő jó hőszigetelő." },
      ],
      teszt: { cim: "A hő terjedése", kerdesek: [
        q("Hogyan jut el hozzánk a Nap melege?", ["hősugárzással", "hővezetéssel", "hőáramlással", "sehogy"], 0),
        q("Melyik a legjobb hővezető?", ["réz", "fa", "levegő", "műanyag"], 0),
        q("Miért teszik a radiátort az ablak alá, alulra?", ["mert a meleg levegő felfelé áramlik", "mert ott van hely", "mert a hő lefelé terjed", "mert így szebb"], 0),
        q("Mit gátol a vákuum a termosz falai között?", ["a hővezetést és a hőáramlást", "csak a sugárzást", "a párolgást", "semmit"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 8 */
    {
      n: 8, cim: "Fajhő, hőkapacitás; Q = m · c · Δt",
      tanterv: "Kalorikus együtthatók",
      cel: ["megmondani, mitől függ a felvett vagy leadott hő", "kiszámítani a hőt a Q = m · c · Δt összefüggéssel", "megkülönböztetni a fajhőt és a hőkapacitást"],
      szoveg: `## Mitől függ, mennyi hő kell?

Egyforma borszeszégőkkel melegítve azt tapasztaljuk:

- **kétszer annyi víz** ugyanannyi fokkal való melegítéséhez kétszer annyi idő (hő) kell – a hő **egyenesen arányos a tömeggel**;
- **kétszer akkora hőmérséklet-emelkedéshez** kétszer annyi hő kell – a hő **egyenesen arányos a hőmérséklet-változással**;
- ugyanannyi **víz** és **olaj** közül a víz melegszik lassabban – a hő **függ az anyag fajtájától**.

## A fajhő

:::def A fajhő
A **fajhő** (c) megmutatja, mennyi hő szükséges **1 kg** anyag hőmérsékletének **1 °C-kal** (1 K-nel) való emeléséhez.
**c = Q / (m · Δt)**   [c]SI = J/(kg·K)
:::

:::def A hő kiszámítása
**Q = m · c · Δt**
:::

| Anyag | víz | jég | alkohol | alumínium | vas | réz | ólom |
| c (J/(kg·K)) | ≈ 4200 | 2090 | 2480 | 920 | 460 | 380 | 125 |

A víznek nagyon nagy a fajhője: lassan melegszik és lassan hűl. Ezért enyhébb a tengerparti éghajlat, és ezért jó a víz a radiátorokban és az autó hűtőjében.

## A hőkapacitás

:::def A hőkapacitás
Egy **test** hőkapacitása (C) megmutatja, mennyi hő kell a test hőmérsékletének **1 °C-kal** való emeléséhez.
**C = Q / Δt**   [C]SI = J/K   **C = m · c**
:::

A **fajhő** az **anyagra** jellemző, a **hőkapacitás** az adott **testre** (függ a tömegétől is). A fajhő és a hőkapacitás a két **kalorikus együttható**.`,
      jegyezd: ["Q = m · c · Δt", "A fajhő az anyagra, a hőkapacitás a testre jellemző: C = m · c.", "cvíz ≈ 4200 J/(kg·K) – nagyon nagy."],
      kiserletezok: ["hoegyensuly"],
      gyakorlo: ["fajho-q", "fajho-c", "hokapacitas"],
      kidolgozott: [
        { cim: "víz melegítése", feladat: "Mennyi hő kell 2 kg víz 15 °C-ról 65 °C-ra melegítéséhez? (c = 4200 J/(kg·°C))",
          megoldas: "Δt = 65 − 15 = 50 °C.\n\nQ = m · c · Δt = 2 · 4200 · 50 = **420 000 J = 420 kJ**." },
        { cim: "edény és víz", feladat: "Egy 400 J/K hőkapacitású lábasban 1 kg víz van. Mennyi hő kell, hogy a lábas a vízzel együtt 20 °C-ról 70 °C-ra melegedjen?",
          megoldas: "Δt = 50 °C. A víz: Q₁ = 1 · 4200 · 50 = 210 000 J. A lábas: Q₂ = C · Δt = 400 · 50 = 20 000 J.\n\nQ = Q₁ + Q₂ = **230 000 J = 230 kJ**." },
      ],
      kiserletek: [{ cim: "Víz és olaj", kerdes: "Ugyanannyi hőtől egyformán melegszik-e a víz és az olaj?", eszkozok: ["két egyforma borszeszégő", "két egyforma edény", "ugyanannyi víz és olaj (azonos kezdeti hőmérsékleten)", "két hőmérő", "stopper"],
        menet: ["Melegítsd egyszerre a vizet és az olajat.", "Mérd, mennyi idő alatt melegszik mindkettő 15 °C-kal."],
        figyeld: ["Melyiknek kell több idő (több hő)?"],
        kovetkeztetes: "A víznek több idő kell: ugyanakkora tömegű és ugyanannyi fokkal melegedő anyagok közül a víz vesz fel több hőt – **nagyobb a fajhője**.", forras: TK8 + ", 20–21. o." }],
      feladatok: [
        { t: "Mennyi hő kell 0,5 kg alumínium 20 °C-ról 120 °C-ra melegítéséhez? (c = 920 J/(kg·°C))", m: "Q = 0,5 · 920 · 100 = 46 000 J = 46 kJ" },
        { t: "Egy 2 kg-os vasdarab 36 800 J hőt vesz fel, és 40 °C-kal melegszik. Mekkora a vas fajhője?", m: "c = Q / (m · Δt) = 36 800 / (2 · 40) = 460 J/(kg·°C)" },
        { t: "Mekkora egy 3 kg-os rézkocka hőkapacitása? (c = 380 J/(kg·°C))", m: "C = m · c = 3 · 380 = 1140 J/K" },
        { t: "★ Miért hűl ki lassabban nyáron a tó vize este, mint a part homokja?", m: "Mert a víz fajhője sokkal nagyobb, ugyanakkora hőleadástól kevésbé hűl le." },
      ],
      teszt: { cim: "Fajhő, hőkapacitás", kerdesek: [
        q("Mi a fajhő mértékegysége?", ["J/(kg·K)", "J/K", "J/kg", "J"], 0),
        q("Mennyi hő kell 1 kg víz 10 °C-kal való melegítéséhez? (c = 4200 J/(kg·°C))", ["42 000 J", "4200 J", "420 J", "420 000 J"], 0),
        q("Melyik jellemző a testre (és nem az anyagra)?", ["a hőkapacitás", "a fajhő", "az olvadáspont", "a sűrűség"], 0),
        q("Miért használnak vizet a radiátorokban?", ["nagy a fajhője, sok hőt szállít", "olcsó a fűtés", "nem fagy meg", "kicsi a fajhője"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 9 */
    {
      n: 9, cim: "Feladatmegoldás: hőmennyiség",
      tipus: "gyakorlás",
      tanterv: "Gyakorlás: kalorikus együtthatók",
      szoveg: `## Hogyan oldjunk meg egy hőmennyiséges feladatot?

1. Írd ki az adatokat, és váltsd át SI-be (g → kg, kJ → J).
2. Számold ki a hőmérséklet-változást: **Δt = t₂ − t₁** (°C-ban és K-ben ugyanannyi).
3. Válaszd ki a képletet:
   - **Q = m · c · Δt** (anyag fajhőjével), vagy
   - **Q = C · Δt** (a test hőkapacitásával).
4. Ha a kérdés más mennyiségre vonatkozik, **rendezd át** a képletet: c = Q / (m · Δt), m = Q / (c · Δt), Δt = Q / (m · c).
5. Ha több test melegszik együtt (pl. edény és víz), a hőket **összeadjuk**.`,
      gyakorlo: ["fajho-q", "fajho-c", "hokapacitas", "celsius-kelvin"],
      kidolgozott: [
        { cim: "mekkora a melegedés?", feladat: "Egy 0,5 kg-os rézdarab 3800 J hőt vesz fel. Hány fokkal melegszik? (c = 380 J/(kg·°C))",
          megoldas: "Δt = Q / (m · c) = 3800 / (0,5 · 380) = 3800 / 190 = **20 °C**." },
      ],
      feladatok: [
        { t: "Mennyi hőt ad le 3 kg víz, amíg 80 °C-ról 30 °C-ra hűl? (c = 4200 J/(kg·°C))", m: "Q = 3 · 4200 · 50 = 630 000 J = 630 kJ" },
        { t: "Hány kg víz melegíthető fel 20 °C-ról 70 °C-ra 840 kJ hővel?", m: "m = Q / (c · Δt) = 840 000 / (4200 · 50) = 4 kg" },
        { t: "Egy 600 J/K hőkapacitású test 12 kJ hőt vesz fel. Hány fokkal melegszik?", m: "Δt = Q / C = 12 000 / 600 = 20 °C" },
        { t: "★ Egy 0,3 kg-os alumíniumlábasban 2 kg víz van, 15 °C-on. Mennyi hő kell a forrásig (100 °C)? (cAl = 920, cvíz = 4200 J/(kg·°C))", m: "Q = (0,3 · 920 + 2 · 4200) · 85 = (276 + 8400) · 85 = 737 460 J ≈ 737 kJ" },
      ],
      teszt: { cim: "Hőmennyiség – gyakorló", kerdesek: [
        q("Mennyi hő kell 2 kg víz 5 °C-kal való melegítéséhez? (c = 4200 J/(kg·°C))", ["42 000 J", "21 000 J", "8400 J", "4200 J"], 0),
        q("Melyik képlettel számolod ki a fajhőt?", ["c = Q / (m · Δt)", "c = Q · m · Δt", "c = m / Q", "c = Q / m"], 0),
        q("A hőmérséklet 20 °C-ról 75 °C-ra nőtt. Mennyi Δt kelvinben?", ["55 K", "328 K", "95 K", "348 K"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 10 */
    {
      n: 10, cim: "Hőcsere és hőegyensúly; kalorimetria, keverési feladatok",
      tanterv: "Kalorimetria",
      cel: ["felírni a kalorimetrikus egyenletet", "kiszámítani két összekevert víz közös hőmérsékletét"],
      szoveg: `## A hőcsere

Ha hideg és meleg vizet összeöntünk, a meleg víz hőt ad le, a hideg hőt vesz fel, amíg beáll a **hőegyensúly**. Ha a környezet felé nincs hőveszteség:

:::def A kalorimetrikus egyenlet
**Qfelvett = |Qleadott|**
A hidegebb test által felvett hő egyenlő a melegebb test által leadott hővel.
:::

A **kalorimetria** a fizikának az a része, amely a hőcserét és a kalorikus együtthatókat vizsgálja.

## A kaloriméter

A **kaloriméter** hőszigetelt edény: egy belső és egy külső edényből áll, köztük **levegőréteg** és hőszigetelő tartók vannak; a fedelén egy **hőmérő** és egy **keverő** nyúlik be. Így a benne levő testek alig cserélnek hőt a környezettel.

## Keverési feladat lépésről lépésre

m₁ tömegű, t₁ hőmérsékletű hideg vizet és m₂ tömegű, t₂ hőmérsékletű meleg vizet összeöntünk; a közös hőmérséklet t.

- a hideg víz felvesz: Q₁ = m₁ · c · (t − t₁)
- a meleg víz lead: |Q₂| = m₂ · c · (t₂ − t)
- egyenlővé tesszük őket: m₁ · c · (t − t₁) = m₂ · c · (t₂ − t)

Ha ugyanaz az anyag (víz–víz), a c kiesik: **t = (m₁ · t₁ + m₂ · t₂) / (m₁ + m₂)**

:::tudd Ellenőrzés
A közös hőmérséklet mindig a két kezdeti hőmérséklet **között** van, és **közelebb** ahhoz, amelyikből több volt.
:::`,
      jegyezd: ["Qfelvett = |Qleadott| – a kalorimetrikus egyenlet.", "Két víz keverésekor: t = (m₁t₁ + m₂t₂) / (m₁ + m₂)."],
      kiserletezok: ["hoegyensuly"],
      gyakorlo: ["keveres", "fajho-q"],
      kidolgozott: [
        { cim: "fürdővíz", feladat: "Egy kádba 40 kg 20 °C-os és 20 kg 80 °C-os vizet engedünk. Mekkora lesz a közös hőmérséklet (hőveszteség nélkül)?",
          megoldas: "t = (40 · 20 + 20 · 80) / (40 + 20) = (800 + 1600) / 60 = **40 °C**.\n\nEllenőrzés: a hideg víz felvesz 40 · 4200 · 20 = 3 360 000 J, a meleg lead 20 · 4200 · 40 = 3 360 000 J – egyenlők." },
      ],
      kiserletek: [{ cim: "Kalorimetria", kerdes: "Egyenlő-e a meleg víz által leadott és a hideg víz által felvett hő?", eszkozok: ["kaloriméter", "két hőmérő", "mérleg", "üvegedény", "hideg és meleg víz"],
        menet: ["Mérd meg a hideg víz tömegét és hőmérsékletét, és öntsd a kaloriméterbe.", "Mérd meg a meleg víz tömegét és hőmérsékletét.", "Öntsd össze, keverd meg, és olvasd le a közös hőmérsékletet.", "Számold ki: Q₁ = m₁ · c · (t − t₁), Q₂ = m₂ · c · (t₂ − t)."],
        figyeld: ["Mennyire egyezik Q₁ és Q₂?"],
        kovetkeztetes: "A felvett és a leadott hő közel egyenlő; az eltérést a mérési hibák és a kaloriméter saját hőfelvétele okozza.", forras: TK8 + ", 23. o." }],
      feladatok: [
        { t: "1 kg 10 °C-os vizet összeöntünk 1 kg 50 °C-os vízzel. Mekkora a közös hőmérséklet?", m: "t = (10 + 50) / 2 = 30 °C" },
        { t: "3 kg 20 °C-os vizet összeöntünk 1 kg 80 °C-os vízzel. Mekkora a közös hőmérséklet?", m: "t = (3 · 20 + 1 · 80) / 4 = 140 / 4 = 35 °C" },
        { t: "★ Hány kg 90 °C-os vizet kell 6 kg 15 °C-os vízhez önteni, hogy 40 °C-os legyen?", m: "6 · (40 − 15) = m · (90 − 40) → 150 = 50 · m → m = 3 kg" },
      ],
      teszt: { cim: "Kalorimetria", kerdesek: [
        q("Mi a kalorimetrikus egyenlet?", ["Qfelvett = |Qleadott|", "Q = m · q", "Q = m · λ", "Q = C / Δt"], 0),
        q("2 kg 20 °C-os és 2 kg 60 °C-os vizet összeöntünk. Mekkora a közös hőmérséklet?", ["40 °C", "80 °C", "20 °C", "60 °C"], 0),
        q("Mire való a kaloriméter?", ["hőszigetelt edény a hőcsere méréséhez", "a hő előállítására", "a tömeg mérésére", "a víz forralására"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 11 */
    {
      n: 11, cim: "Egy szilárd test fajhőjének meghatározása",
      tipus: "kísérlet",
      tanterv: "Kalorimetria – laborgyakorlat (ajánlott kísérlet: egy szilárd test fajhőjének meghatározása)",
      cel: ["meghatározni egy fémtárgy fajhőjét kaloriméterrel", "kiszámolni az eredményt a kalorimetrikus egyenletből"],
      szoveg: `## A mérés elve

A forró fémtárgyat (t₂ = 100 °C, forrásban levő vízben melegítve) a kaloriméter hideg vizébe tesszük. A fém hőt ad le, a víz felveszi, amíg beáll a közös hőmérséklet (t). A kalorimetrikus egyenletből:

m₁ · c₁ · (t − t₁) = m₂ · c₂ · (t₂ − t)

:::def A fém fajhője
**c₂ = m₁ · c₁ · (t − t₁) / [m₂ · (t₂ − t)]**
(1: víz, 2: fémtárgy; c₁ ≈ 4200 J/(kg·K))
:::

## Mérési táblázat

| Test | Tömeg (kg) | Kezdeti hőmérséklet (°C) | Közös hőmérséklet (°C) |
| víz | m₁ = | t₁ = | t = |
| fémtárgy | m₂ = | t₂ = 100 | |

## Hibaforrások

- a kaloriméter is vesz fel hőt (a hőkapacitását elhanyagoljuk);
- a tárgy a forró vízből a kaloriméterbe vivés közben hűl;
- a hőmérő leolvasása, a tömegmérés pontatlansága.

Az eredményt vesd össze a fajhőtáblázattal – melyik fémből lehet a tárgy?`,
      gyakorlo: ["fajho-c", "keveres"],
      kidolgozott: [{ cim: "egy mérés kiértékelése", feladat: "A kaloriméterben 0,2 kg 20 °C-os víz van. Belerakunk egy 0,1 kg-os, 100 °C-os fémhengert; a közös hőmérséklet 23,5 °C lesz. Mekkora a fém fajhője? Miből lehet?",
        megoldas: "A víz felvett: 0,2 · 4200 · 3,5 = 2940 J. A fém leadott: 0,1 · c · (100 − 23,5) = 7,65 · c.\n\nc = 2940 / 7,65 ≈ **384 J/(kg·K)** – ez a **réz** fajhője." }],
      kiserletek: [{ cim: "Egy szilárd test fajhőjének meghatározása", kerdes: "Mekkora a fémtárgy fajhője?", eszkozok: ["kaloriméter hőmérővel és keverővel", "kis fémtárgy (cérnán)", "mérleg", "víz", "vízforraló edény", "hőforrás"],
        menet: ["Mérd meg a kaloriméterbe öntött víz tömegét (m₁) és hőmérsékletét (t₁).", "Mérd meg a fémtárgy tömegét (m₂), majd tedd néhány percre forrásban levő vízbe (t₂ = 100 °C).", "Gyorsan tedd át a tárgyat a kaloriméterbe, keverd, és olvasd le a közös hőmérsékletet (t).", "Számold ki a fajhőt, és hasonlítsd össze a táblázattal."],
        figyeld: ["Mennyire tér el az eredmény a táblázat értékétől? Mi okozhatja?"],
        kovetkeztetes: "A kalorimetrikus egyenletből kiszámítható a fém fajhője; az eltérést a hőveszteségek és a kaloriméter hőfelvétele okozzák.", forras: TK8 + ", 24. o." }],
      feladatok: [
        { t: "Mérési adatok: m₁ = 0,15 kg víz, t₁ = 18 °C; m₂ = 0,2 kg fém, t₂ = 100 °C; t = 28 °C. Mekkora a fém fajhője? (cvíz = 4200 J/(kg·K))", m: "c₂ = 0,15 · 4200 · 10 / (0,2 · 72) = 6300 / 14,4 ≈ 437,5 J/(kg·K) – vas lehet." },
        { t: "Miért kell a fémtárgyat gyorsan átrakni a forró vízből a kaloriméterbe?", m: "Hogy közben ne hűljön le (ne adjon le hőt a levegőnek), különben kisebb fajhőt mérnénk." },
      ],
      teszt: { cim: "Fajhő mérése", kerdesek: [
        q("Mire fordítódik a forró fém által leadott hő a kaloriméterben?", ["a víz (és a kaloriméter) melegítésére", "a fém olvasztására", "a víz forralására", "semmire"], 0),
        q("Melyik NEM hibaforrás?", ["a víz fajhője nagy", "a kaloriméter is melegszik", "a tárgy hűl átrakás közben", "a hőmérő pontatlan"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 12 */
    {
      n: 12, cim: "Feladatmegoldás: összefoglaló feladatlap (hőjelenségek)",
      tipus: "gyakorlás",
      tanterv: "Gyakorlás: hőjelenségek",
      szoveg: `## Összefoglaló feladatok

Ezen az órán a hőjelenségek összefoglaló feladatlapját oldjátok meg: hőmozgás, diffúzió, ozmózis, hőmérséklet és skálák, hő és belső energia, hőterjedés, fajhő, hőcsere, keverési feladatok.

A **Feladatok** fülön gyakorló feladatokat, a **Gyakorold** fülön mindig új számokkal készülő számolós gyakorlókat találsz.`,
      gyakorlo: ["fajho-q", "fajho-c", "hokapacitas", "keveres", "celsius-kelvin"],
      feladatok: [
        { t: "Mi a különbség a Brown-mozgás és a hőmozgás között?", m: "A hőmozgás a láthatatlan részecskék rendezetlen mozgása; a Brown-mozgás a mikroszkóppal látható szemcsék mozgása, amelyet a részecskék lökései okoznak – a hőmozgás bizonyítéka." },
        { t: "Mennyi hő kell 4 kg víz 25 °C-ról 75 °C-ra melegítéséhez?", m: "Q = 4 · 4200 · 50 = 840 000 J = 840 kJ" },
        { t: "2 kg 15 °C-os vizet összeöntünk 3 kg 65 °C-os vízzel. Mekkora a közös hőmérséklet?", m: "t = (2 · 15 + 3 · 65) / 5 = 225 / 5 = 45 °C" },
        { t: "Melyik hőterjedési módot gátolja a dupla ablak levegőrétege?", m: "A hővezetést (a levegő rossz hővezető)." },
        { t: "★ Egy 0,5 kg-os ismeretlen fémdarab 6000 J hőt felvéve 30 °C-kal melegszik. Mekkora a fajhője, és melyik fém lehet?", m: "c = 6000 / (0,5 · 30) = 400 J/(kg·K) – a rézéhez (380) áll közel." },
      ],
      teszt: { cim: "Összefoglaló: hőjelenségek", kerdesek: [
        q("Hány kelvin 50 °C?", ["323 K", "223 K", "50 K", "−223 K"], 0),
        q("Melyik hőterjedési mód jut át a vákuumon?", ["a sugárzás", "a vezetés", "az áramlás", "egyik sem"], 0),
        q("Mennyi hő kell 1 kg víz 20 °C-kal való melegítéséhez?", ["84 000 J", "4200 J", "8400 J", "840 J"], 0),
        q("Mi a diffúzió oka?", ["a hőmozgás", "a gravitáció", "a keverés", "a fény"], 0),
        q("1 kg 20 °C-os és 1 kg 80 °C-os víz közös hőmérséklete:", ["50 °C", "100 °C", "60 °C", "30 °C"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 13 */
    {
      n: 13, cim: "Összefoglalás – Hőjelenségek",
      tipus: "ismétlés",
      tanterv: "Összefoglalás",
      szoveg: `## A hőjelenségek fogalomtérképe

| Fogalom | Lényeg | Képlet, egység |
| hőmozgás | a részecskék szüntelen, rendezetlen mozgása; melegben hevesebb | – |
| Brown-mozgás | a hőmozgás látható bizonyítéka | – |
| diffúzió | részecskék keveredése külső beavatkozás nélkül | – |
| ozmózis | a víz diffúziója féligáteresztő hártyán át | – |
| hőmérséklet | a hőállapot mértéke (állapotjelző) | T = t + 273; K, °C |
| hőegyensúly | a testek hőmérséklete egyenlő | – |
| hő | a folyamatban átadott energia (folyamatjelző) | Q; J |
| belső energia | változik hőközléssel és munkavégzéssel | J |
| hőterjedés | vezetés, áramlás, sugárzás | – |
| fajhő | 1 kg anyag 1 °C-os melegítéséhez szükséges hő | c = Q / (m · Δt); J/(kg·K) |
| hőkapacitás | a test 1 °C-os melegítéséhez szükséges hő | C = Q / Δt = m · c; J/K |
| kalorimetria | hőcsere hőegyensúlyig | Qfelvett = |Qleadott| |

## Ellenőrizd magad!

- Miben különbözik a hőmérséklet és a hő?
- Miért melegebb a pihepaplan?
- Miért lassan hűl a tenger?
- Hogyan számolod ki két összeöntött víz közös hőmérsékletét?`,
      gyakorlo: ["fajho-q", "keveres", "celsius-kelvin", "hokapacitas"],
      teszt: { cim: "Felkészülés a felmérőre: hőjelenségek", kerdesek: [
        q("Melyik állapotjelző?", ["a hőmérséklet", "a hő", "a munka", "a felvett energia"], 0),
        q("Mi a hőkapacitás és a fajhő kapcsolata?", ["C = m · c", "C = c / m", "C = m / c", "C = c · Δt"], 0),
        q("Melyik anyagnak a legnagyobb a fajhője?", ["víz", "vas", "réz", "ólom"], 0),
        q("Hogyan nevezzük a hőterjedést, amikor a folyadék maga áramlik?", ["hőáramlás", "hővezetés", "hősugárzás", "diffúzió"], 0),
        q("Mennyi hőt ad le 2 kg víz, amíg 10 °C-kal hűl?", ["84 000 J", "42 000 J", "8400 J", "20 J"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 14 */
    {
      n: 14, cim: "Felmérő dolgozat – Hőjelenségek",
      tipus: "értékelés",
      tanterv: "Értékelés",
      szoveg: `## Felmérő dolgozat

Ezen az órán felmérő dolgozat van a hőjelenségekből: hőmozgás, Brown-mozgás, diffúzió, ozmózis, hőmérséklet és skálák, hőegyensúly, hő és belső energia, a hő terjedése, fajhő, hőkapacitás, kalorimetria, keverési feladatok.

Gyakorláshoz a 12–13. óra feladatai és az alábbi teszt.`,
      feladatMegj: "Ezen az órán felmérő dolgozat van.",
      gyakorlo: ["fajho-q", "keveres", "celsius-kelvin"],
      teszt: { cim: "Próbafelmérő: hőjelenségek", kerdesek: [
        q("Mi bizonyítja a hőmozgást?", ["a Brown-mozgás", "a hőtágulás", "a súly", "a fény"], 0),
        q("Hány °C 300 K?", ["27 °C", "573 °C", "−27 °C", "300 °C"], 0),
        q("Mennyi hő kell 0,5 kg víz 20 °C-ról 100 °C-ra melegítéséhez?", ["168 kJ", "84 kJ", "42 kJ", "336 kJ"], 0),
        q("3 kg 10 °C-os és 1 kg 90 °C-os víz közös hőmérséklete:", ["30 °C", "50 °C", "40 °C", "70 °C"], 0),
        q("Miért van a termosz falai között vákuum?", ["hogy ne legyen hővezetés és hőáramlás", "hogy könnyebb legyen", "hogy ne törjön", "hogy visszaverje a fényt"], 0),
        q("Mi a fajhő mértékegysége?", ["J/(kg·K)", "J/K", "J/kg", "kg/J"], 0),
      ] },
    },
  ],
};
