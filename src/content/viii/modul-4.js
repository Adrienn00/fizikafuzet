/**
 * VIII. osztály · IV. modul – Elektromosság (összefoglalás, felmérő). Geometriai optika (45–58. óra)
 * -------------------------------------------------------------------------------------------------
 * A „Tanuld” szövege: a hivatalos VIII. osztályos tankönyv (Minisztérium, OM 5523/2020; Litera, magyar kiadás)
 * 3.1–3.5 leckéi és a tanterv (OM 3393/2017) alapján – saját megfogalmazásban, saját számokkal;
 * a kísérleteknél a tankönyv oldalszáma. Az érintésvédelem a tanterv kompetenciái közül való (az áramütés elleni védelem).
 */
import { TK8 } from "./modul-2.js";
const q = (kerdes, valaszok, jo, miert = "") => [kerdes, valaszok, jo, miert];

/** Képszerkesztés gyűjtőlencsénél: tárgy 2f-en túl → kicsinyített, fordított, valódi kép. */
const LENCSE = `<svg viewBox="0 0 520 220" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" style="max-width:520px">
  <defs><marker id="nyl" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="#c0392b"/></marker></defs>
  <line x1="10" y1="120" x2="510" y2="120" stroke="#111"/><text x="505" y="112" text-anchor="end">optikai főtengely</text>
  <line x1="260" y1="20" x2="260" y2="210" stroke="#1f4e79" stroke-width="3"/><path d="M252 28 L260 18 L268 28 M252 202 L260 212 L268 202" fill="none" stroke="#1f4e79" stroke-width="3"/>
  <circle cx="180" cy="120" r="3"/><circle cx="340" cy="120" r="3"/><circle cx="100" cy="120" r="3"/><circle cx="420" cy="120" r="3"/>
  <text x="180" y="138" text-anchor="middle">F₁</text><text x="340" y="138" text-anchor="middle">F₂</text><text x="100" y="138" text-anchor="middle">2F₁</text><text x="420" y="138" text-anchor="middle">2F₂</text><text x="266" y="138">O</text>
  <line x1="60" y1="120" x2="60" y2="60" stroke="#111" stroke-width="3" marker-end="url(#nyl)"/><text x="52" y="56" text-anchor="end">tárgy</text>
  <g stroke="#c0392b" stroke-width="1.6" fill="none"><polyline points="60,60 260,60 393,160"/><line x1="60" y1="60" x2="393" y2="160"/><polyline points="60,60 260,160 393,160"/></g>
  <line x1="393" y1="120" x2="393" y2="160" stroke="#111" stroke-width="3" marker-end="url(#nyl)"/><text x="400" y="180">kép</text></svg>`;

export default {
  ev: "8",
  modul: 4,
  leckek: [
    /* ------------------------------------------------------------ 45 */
    {
      n: 45, cim: "Érintésvédelem; összefoglalás – Elektromos és mágneses jelenségek",
      tipus: "ismétlés",
      tanterv: "Az áramütés elleni védelem. Összefoglalás",
      cel: ["ismerni az áramütés veszélyeit és az elleni védekezés szabályait", "összefoglalni a modul képleteit"],
      szoveg: `## Az áramütés veszélye

Az emberi test **vezető**. Ha a testünkön keresztül áram folyik, az megzavarhatja a szív és az izmok működését, égési sérülést okozhat – már néhány tized amper is **életveszélyes**. A hálózati 230 V **halálos** lehet.

:::figyelj Biztonsági szabályok
- Soha ne nyúlj sérült vezetékhez, csatlakozóhoz, és ne szedj szét feszültség alatt levő készüléket.
- **Vizes kézzel** ne nyúlj elektromos eszközhöz – a nedves bőr ellenállása kicsi.
- Fürdőkádban, víz közelében ne használj hálózati készüléket (hajszárító!).
- Ne dugj semmit a konnektorba, és ne terheld túl az elosztót.
- Leszakadt vezetéktől tarts távolságot, és szólj felnőttnek.
- Ha valakit áramütés ér, **ne fogd meg puszta kézzel**: előbb kapcsold le az áramot (főkapcsoló, biztosíték), aztán hívd a **112**-t.
:::

### Védőeszközök a lakásban

- **Biztosíték, kismegszakító:** túl erős áramnál megszakítja az áramkört.
- **Földelés** (a konnektor harmadik érintkezője): a fémházas készülék házát a földhöz köti; hiba esetén az áram a földbe folyik, nem rajtunk át.
- **Áram-védőkapcsoló (FI-relé):** ha áram „szökik el” (pl. emberen át a földbe), másodperc tört része alatt lekapcsol.
- A szerszámok szigetelt nyele, a gumikesztyű.

## Az elektromosság képletei

| Mennyiség | Képlet | Egység |
| töltés | q = n · e | C |
| Coulomb-erő | F = k · q₁q₂ / r² | N |
| áramerősség | I = q / Δt | A |
| feszültség | U = W / q | V |
| Ohm törvénye | I = U / R; I = E / (R + r) | A |
| ellenállás | R = ρ · l / S | Ω |
| soros / párhuzamos | Rs = R₁ + R₂; 1/Rp = 1/R₁ + 1/R₂ | Ω |
| energia, teljesítmény | W = U · I · Δt; P = U · I | J; W |
| Joule-hő | Q = R · I² · Δt | J |`,
      jegyezd: ["A 230 V-os hálózat életveszélyes; vizes kézzel ne nyúlj elektromos eszközhöz.", "Védelem: biztosíték, földelés, áram-védőkapcsoló."],
      magyarazat: "biztonsag",
      gyakorlo: ["ohm", "soros", "parhuzamos", "el-teljesitmeny", "joule", "kwh"],
      feladatok: [
        { t: "Miért veszélyesebb az áramütés vizes kézzel?", m: "A nedves bőr ellenállása sokkal kisebb, ezért ugyanakkora feszültségen sokkal nagyobb áram folyik át a testen." },
        { t: "Mit kell tenned, ha látod, hogy valakit áramütés ért?", m: "Nem fogom meg; lekapcsolom az áramot (főkapcsoló/biztosíték), és hívom a 112-t." },
        { t: "Mire való a konnektor földelő érintkezője?", m: "Hiba esetén a készülék fémházából az áram a földbe folyik, nem rajtunk keresztül." },
      ],
      teszt: { cim: "Érintésvédelem, összefoglalás", kerdesek: [
        q("Melyik helyes viselkedés?", ["áramütéskor előbb lekapcsolni az áramot", "vizes kézzel kihúzni a dugót", "drótdarabbal pótolni a biztosítékot", "hajszárítót használni a kádban"], 0),
        q("Mire való a földelés?", ["hiba esetén a földbe vezeti az áramot", "növeli a feszültséget", "csökkenti a számlát", "erősíti az izzó fényét"], 0),
        q("Két 10 Ω-os ellenállás párhuzamosan:", ["5 Ω", "20 Ω", "10 Ω", "100 Ω"], 0),
        q("Egy 2000 W-os vasaló 230 V-on. Mekkora az áram (kb.)?", ["8,7 A", "460 A", "0,1 A", "115 A"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 46 */
    {
      n: 46, cim: "Felmérő dolgozat – Elektromos és mágneses jelenségek",
      tipus: "értékelés",
      tanterv: "Értékelés",
      szoveg: `## Felmérő dolgozat

Ezen az órán felmérő dolgozat van az elektromos és mágneses jelenségekből: elektrosztatika, Coulomb törvénye, az egyszerű áramkör, feszültség és áramerősség, ellenállás, Ohm törvényei, kapcsolások, áramforrások kapcsolása, elektromos energia és teljesítmény, Joule törvénye, az áram hatásai, elektromágnes.

Gyakorláshoz a 45. óra összefoglalója és az alábbi teszt.`,
      feladatMegj: "Ezen az órán felmérő dolgozat van.",
      gyakorlo: ["ohm", "soros", "parhuzamos", "teljes-aramkor", "el-teljesitmeny", "joule", "coulomb"],
      teszt: { cim: "Próbafelmérő: elektromosság", kerdesek: [
        q("Mi megy át dörzsöléskor?", ["elektronok", "protonok", "neutronok", "atommagok"], 0),
        q("12 V-on egy fogyasztón 0,5 A folyik. Mekkora az ellenállása?", ["24 Ω", "6 Ω", "12,5 Ω", "0,04 Ω"], 0),
        q("4 Ω és 6 Ω sorosan:", ["10 Ω", "2,4 Ω", "24 Ω", "2 Ω"], 0),
        q("Mekkora egy 60 W-os izzó árama 230 V-on (kb.)?", ["0,26 A", "3,8 A", "13 800 A", "290 A"], 0),
        q("Melyik nem az áram hatása?", ["gravitációs", "hő", "kémiai", "mágneses"], 0),
        q("Mitől NEM függ az elektromágnes ereje?", ["a tekercs színétől", "a menetszámtól", "az áramerősségtől", "a vasmagtól"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 47 */
    {
      n: 47, cim: "Fényforrások; a fény terjedése; fénysugár, fénynyaláb",
      tanterv: "Fényforrások. A fény terjedése különböző közegekben (elnyelés, szóródás). Fénysugár, fénynyaláb. A fény terjedésének elvei",
      cel: ["csoportosítani a fényforrásokat", "megkülönböztetni az átlátszó, áttetsző és átlátszatlan testeket", "ismerni a fénysugár és a fénynyaláb fogalmát"],
      szoveg: `## Fényforrások

- **Elsődleges** (saját fényt kibocsátó) fényforrások: a Nap, a csillagok, a láng, az izzó, a LED, a villám, a szentjánosbogár.
- **Másodlagos** (megvilágított) testek: a Hold, a bolygók, a körülöttünk levő tárgyak – csak visszaverik a rájuk eső fényt.
- **Természetes** és **mesterséges** fényforrások.

## A fény terjedése különböző közegekben

- **Átlátszó** testen (üveg, tiszta víz, levegő) a fény szinte akadálytalanul áthalad, mögötte mindent tisztán látunk.
- **Áttetsző** testen (tejüveg, zsírpapír) a fény átjut, de **szétszóródik** – csak elmosódott foltokat látunk.
- **Átlátszatlan** test (fa, fém, karton) a fényt nem engedi át: **elnyeli** vagy **visszaveri**.

**Fényszóródás:** a zavaros vízben vagy a ködben a fénynyaláb útja oldalról is látszik, mert a részecskék minden irányba szórják a fényt. **Fényelnyelés:** a sötét testek a fény nagy részét elnyelik (és felmelegszenek).

## A fény terjedésének elvei

:::def A fény egyenes vonalú terjedése
Homogén (mindenhol egyforma) átlátszó közegben a fény **egyenes vonalban** terjed. Ezért van éles árnyék, és ezért nem látunk be a kanyar mögé.
:::

- **Független terjedés:** a keresztező fénynyalábok nem zavarják egymást.
- **A fény útjának megfordíthatósága:** a fény ugyanazon az úton visszafelé is haladhat.

:::def Fénysugár és fénynyaláb
A **fénysugár** az az egyenes, amely mentén a fény terjed (rajzban nyíllal jelöljük). Több fénysugár együtt **fénynyalábot** alkot: lehet **párhuzamos** (napfény), **széttartó** (zseblámpa) vagy **összetartó** (lencse után).
:::`,
      jegyezd: ["Homogén közegben a fény egyenes vonalban terjed.", "Átlátszó, áttetsző, átlátszatlan testek.", "Fénynyaláb: párhuzamos, széttartó, összetartó."],
      magyarazat: "feny",
      kiserletezok: ["atlatszosag", "arnyek", "fenyut"],
      kiserletek: [
        { cim: "Három kártya", kerdes: "Egyenes vonalban terjed-e a fény?", eszkozok: ["három egyforma kartonlap, közepükön kis lyukkal", "gyurma (talpnak)", "zseblámpa vagy gyertya"],
          menet: ["Állítsd egymás mögé a három kartonlapot úgy, hogy a lyukak egy vonalba essenek.", "Nézz a lyukakon át a lámpára.", "Told el kicsit a középső lapot."],
          figyeld: ["Mikor látod a lámpát?"],
          kovetkeztetes: "Csak akkor látjuk a fényt, ha a három lyuk egy egyenesen van: a fény **egyenes vonalban** terjed.", forras: TK8 + ", 94. o." },
        { cim: "Fénynyaláb a ködben", kerdes: "Miért látjuk oldalról a fénynyaláb útját?", eszkozok: ["átlátszó edény vízzel", "néhány csepp tej", "zseblámpa vagy lézermutató (soha ne a szembe!)"],
          menet: ["Világíts át a tiszta vízen, nézd oldalról.", "Cseppents a vízbe kevés tejet, és világíts át újra."],
          figyeld: ["Mikor látszik a nyaláb útja?"],
          kovetkeztetes: "A zavaros vízben a részecskék minden irányba **szórják** a fényt, ezért látszik a nyaláb útja.", forras: TK8 + ", 92–93. o." },
      ],
      feladatok: [
        { t: "Csoportosítsd elsődleges és másodlagos fényforrásokra: Nap, Hold, gyertyaláng, tükör, LED, füzetlap, villám!", m: "Elsődleges: Nap, gyertyaláng, LED, villám. Másodlagos: Hold, tükör, füzetlap." },
        { t: "Mondj két jelenséget, amely a fény egyenes vonalú terjedését bizonyítja!", m: "Pl. az éles árnyék, a nap- és holdfogyatkozás, a lyukkamera képe, a felhők közül kiszűrődő „sugarak”." },
        { t: "Milyen test a tejüveg, a fakerítés és az ablaküveg a fény szempontjából?", m: "áttetsző; átlátszatlan; átlátszó" },
      ],
      teszt: { cim: "A fény terjedése", kerdesek: [
        q("Melyik elsődleges fényforrás?", ["a Nap", "a Hold", "a tükör", "a fal"], 0),
        q("Hogyan terjed a fény homogén közegben?", ["egyenes vonalban", "körben", "hullámvonalban", "sehogy"], 0),
        q("Milyen test a tejüveg?", ["áttetsző", "átlátszó", "átlátszatlan", "fényforrás"], 0),
        q("Milyen fénynyalábot ad a zseblámpa?", ["széttartót", "párhuzamosat", "összetartót", "egyetlen sugarat"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 48 */
    {
      n: 48, cim: "A fény terjedési sebessége; a törésmutató fogalma",
      tanterv: "Törésmutató",
      cel: ["ismerni a fény sebességét vákuumban", "kiszámítani a törésmutatót: n = c / v"],
      szoveg: `## A fény sebessége

A fény hihetetlenül gyors: **vákuumban** (és levegőben is, jó közelítéssel) **c ≈ 300 000 km/s = 3 · 10⁸ m/s**. A Nap fénye kb. 8 perc alatt ér el hozzánk; a villám fényét szinte azonnal látjuk, a dörgést csak később halljuk.

Más átlátszó közegekben a fény **lassabb**: vízben kb. 225 000 km/s, üvegben kb. 200 000 km/s.

:::def Az abszolút törésmutató
Egy átlátszó közeg **abszolút törésmutatója** megmutatja, hányszor nagyobb a fény sebessége vákuumban, mint az adott közegben:
**n = c / v**   (mértékegység nélküli szám; mindig n ≥ 1)
:::

| Közeg | vákuum, levegő | víz | jég | üveg | gyémánt |
| n | 1 | 1,33 | 1,31 | kb. 1,5 | 2,42 |

A nagyobb törésmutatójú közeget **optikailag sűrűbbnek** („fénytörőbbnek”) nevezzük: abban lassabb a fény.

:::tudd Relatív törésmutató
Két közeg relatív törésmutatója az abszolút törésmutatóik hányadosa: **n₂₁ = n₂ / n₁ = v₁ / v₂**.
:::

A törésmutató a fény **színétől** is kissé függ – ezért bontja színekre a prizma a fehér fényt (60. óra).`,
      jegyezd: ["c ≈ 3 · 10⁸ m/s (vákuumban).", "n = c / v; n(víz) = 1,33, n(üveg) ≈ 1,5."],
      gyakorlo: ["torosmutato"],
      kidolgozott: [{ cim: "a gyémánt", feladat: "A gyémánt törésmutatója 2,42. Mekkora benne a fény sebessége?", megoldas: "v = c / n = 300 000 km/s : 2,42 ≈ **124 000 km/s**." }],
      feladatok: [
        { t: "Mekkora a fény sebessége vízben? (n = 1,33)", m: "v = 300 000 / 1,33 ≈ 225 600 km/s" },
        { t: "Egy anyagban a fény sebessége 200 000 km/s. Mekkora a törésmutatója?", m: "n = 300 000 / 200 000 = 1,5" },
        { t: "Mennyi idő alatt ér a Föld körül (40 000 km) a fény?", m: "t = 40 000 / 300 000 ≈ 0,13 s" },
      ],
      teszt: { cim: "Fénysebesség, törésmutató", kerdesek: [
        q("Mekkora a fény sebessége vákuumban?", ["kb. 300 000 km/s", "340 m/s", "300 km/s", "végtelen"], 0),
        q("Mit mutat a törésmutató?", ["hányszor lassabb a fény a közegben, mint vákuumban", "a közeg sűrűségét", "a fény színét", "a közeg hőmérsékletét"], 0),
        q("Melyikben a leglassabb a fény?", ["gyémántban", "levegőben", "vízben", "üvegben"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 49 */
    {
      n: 49, cim: "A fényvisszaverődés törvényei",
      tanterv: "A fény visszaverődése, a visszaverődés törvényei",
      cel: ["megfogalmazni a visszaverődés törvényeit", "megkülönböztetni a tükrös és a szórt visszaverődést"],
      szoveg: `## A visszaverődés

:::def A visszaverődés
A **visszaverődés** a fény terjedési irányának megváltozása két közeg határán úgy, hogy a fény **visszatér** abba a közegbe, amelyből érkezett.
:::

- **Tükrös visszaverődés** sima felületen (tükör, nyugodt víztükör): a párhuzamos nyaláb párhuzamos marad – képet látunk.
- **Szórt (diffúz) visszaverődés** érdes felületen (papír, fal): a fény minden irányba szóródik – ezért látjuk a tárgyakat bármely irányból.

## A visszaverődés törvényei

A beesési pontban a felületre **merőlegest** (beesési merőleges, normális) húzunk.

- **Beesési szög (i):** a beeső sugár és a beesési merőleges szöge.
- **Visszaverődési szög (r):** a visszavert sugár és a beesési merőleges szöge.

:::def A visszaverődés törvényei
1. A beeső sugár, a beesési merőleges és a visszavert sugár **egy síkban** van.
2. A visszaverődési szög **egyenlő** a beesési szöggel: **r = i**.
:::

Ha a fény merőlegesen esik a tükörre (i = 0°), önmagába verődik vissza.`,
      jegyezd: ["r = i; a beeső sugár, a merőleges és a visszavert sugár egy síkban van.", "A szögeket mindig a beesési merőlegestől mérjük!"],
      magyarazat: "visszaverodes",
      kiserletezok: ["fenyut"],
      gyakorlo: ["visszaverodes-szog"],
      kiserletek: [{ cim: "A visszaverődés törvényeinek ellenőrzése", kerdes: "Milyen kapcsolat van a beesési és a visszaverődési szög között?", eszkozok: ["kis síktükör", "szögmérő (vagy szögbeosztásos korong)", "lézermutató vagy keskeny résen átjövő fény", "fehér papír"],
        menet: ["Rajzolj a papírra egy egyenest (tükör) és rá merőlegest.", "Irányítsd a fénysugarat különböző szögekben a merőleges talppontjára.", "Jelöld a beeső és a visszavert sugarat, és mérd meg a szögeket."],
        figyeld: ["Hogyan aránylik r az i-hez?"],
        kovetkeztetes: "Minden esetben a visszaverődési szög egyenlő a beesési szöggel: r = i.", forras: TK8 + ", 97. o." }],
      feladatok: [
        { t: "A beesési szög 35°. Mekkora a visszaverődési szög, és mekkora szöget zár be a beeső és a visszavert sugár?", m: "r = 35°; a két sugár szöge 70°." },
        { t: "A fénysugár a tükör síkjával 20°-os szöget zár be. Mekkora a beesési szög?", m: "i = 90° − 20° = 70°" },
        { t: "Miért látjuk a füzetlapot bármelyik irányból, a tükörben viszont csak bizonyos helyről a lámpát?", m: "A papír érdes, szórtan veri vissza a fényt minden irányba; a tükör tükrösen, egy irányba." },
      ],
      teszt: { cim: "A visszaverődés", kerdesek: [
        q("Mi a visszaverődés törvénye?", ["r = i", "r = 2i", "r = 90° − i", "r = i / 2"], 0),
        q("Honnan mérjük a beesési szöget?", ["a beesési merőlegestől", "a tükör síkjától", "a vízszintestől", "bárhonnan"], 0),
        q("Milyen visszaverődés történik a falon?", ["szórt", "tükrös", "teljes", "semmilyen"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 50 */
    {
      n: 50, cim: "Képalkotás síktükörben; a visszaverődés alkalmazásai",
      tanterv: "Síktükör. Alkalmazások (kiterjesztés: gömbtükrök)",
      cel: ["megszerkeszteni egy pont képét síktükörben", "felsorolni a síktükör képének jellemzőit", "ismerni a visszaverődés alkalmazásait"],
      szoveg: `## A síktükör képe

A tárgy egy pontjából kiinduló sugarak a tükörről visszaverődnek; a szemünk a visszavert sugarakat a **meghosszabbításuk** metszéspontjából jövőnek látja – ott „látjuk” a képet, a tükör mögött.

:::def A síktükör képe
- **látszólagos** (virtuális): ernyőn nem fogható fel, a tükör mögött van;
- **egyenes állású** (nem fordított);
- **ugyanakkora**, mint a tárgy;
- a tükörtől **ugyanakkora távolságra** van, mint a tárgy (a tükörre szimmetrikus);
- **oldalfordított**: a jobb kezünk a tükörben balnak látszik.
:::

**Szerkesztés:** a tárgy pontjából merőlegest húzunk a tükörre, és a tükör mögött ugyanakkora távolságra kijelöljük a képpontot.

## Alkalmazások

- **Periszkóp:** két, 45°-ban álló síktükör – „be lehet látni” akadály fölött (tengeralattjáró).
- Visszapillantó tükör, öltözőtükör, fogorvosi tükör, a mentőautó tükörírása (AMBULANCE fordítva).
- **Homorú (konkáv) tükör:** a párhuzamos sugarakat egy pontba, a **fókuszba** gyűjti – reflektor, napkemence, borotválkozótükör (nagyít).
- **Domború (konvex) tükör:** széttartóan veri vissza a fényt, nagy területet mutat kicsinyítve – útkereszteződés, bolt, autó jobb oldali tükre.`,
      jegyezd: ["A síktükör képe látszólagos, egyenes állású, ugyanakkora, a tükörre szimmetrikus, oldalfordított.", "Periszkóp: két 45°-os síktükör."],
      magyarazat: "visszaverodes",
      kiserletezok: ["fenyut"],
      kiserletek: [{ cim: "Hol van a tükörkép?", kerdes: "Milyen messze van a kép a tükörtől?", eszkozok: ["sík üveglap (átlátszó „tükör”)", "két egyforma gyertya", "vonalzó"],
        menet: ["Állítsd függőlegesen az üveglapot, elé tegyél egy égő gyertyát.", "Az üveg mögé helyezd a második (nem égő) gyertyát oda, ahol az első képét látod – úgy, hogy „égni” látszódjon.", "Mérd meg mindkét gyertya távolságát az üvegtől."],
        figyeld: ["Hogyan aránylik a két távolság?"],
        kovetkeztetes: "A kép ugyanolyan messze van az üveglap mögött, mint a tárgy előtte, és ugyanakkora: a síktükör képe a tükörre **szimmetrikus**.", forras: TK8 + ", 98. o." }],
      feladatok: [
        { t: "Anna 1,5 m-re áll a tükörtől. Milyen messze van a képétől?", m: "3 m (a kép 1,5 m-re van a tükör mögött)." },
        { t: "Anna 0,5 m-t lép a tükör felé. Most milyen messze van a képétől?", m: "2 · 1 m = 2 m" },
        { t: "Miért van a mentőautó elején a felirat fordítva írva?", m: "Hogy az előtte haladó sofőr a visszapillantó tükörben helyesen olvassa (a tükör oldalfordít)." },
      ],
      teszt: { cim: "Síktükör", kerdesek: [
        q("Milyen a síktükör képe?", ["látszólagos és ugyanakkora", "valódi és nagyított", "fordított és kicsi", "valódi és ugyanakkora"], 0),
        q("Egy tárgy 40 cm-re van a síktükörtől. Hol a képe?", ["40 cm-re a tükör mögött", "80 cm-re", "20 cm-re", "a tükör felületén"], 0),
        q("Melyik tükör gyűjti a párhuzamos sugarakat a fókuszba?", ["a homorú", "a domború", "a sík", "egyik sem"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 51 */
    {
      n: 51, cim: "A fénytörés",
      tanterv: "Fénytörés (kísérleti kimutatás)",
      cel: ["kísérletileg kimutatni a fénytörést", "megmondani, merre törik meg a fény a ritkább–sűrűbb határon"],
      szoveg: `## Mi a fénytörés?

A vízbe dugott ceruza a víz felszínénél „megtörtnek” látszik; a medence alja közelebbinek tűnik, mint amilyen valójában. Ennek oka a fénytörés.

:::def A fénytörés
A **fénytörés** a fény terjedési irányának megváltozása, amikor **ferdén** áthalad két átlátszó közeg határán (ahol más a sebessége).
:::

- **Törési szög (r):** a megtört sugár és a beesési merőleges szöge.
- Ha a fény **merőlegesen** érkezik a határra, nem törik meg (csak lassul vagy gyorsul).

:::tudd Merre törik?
- Ritkább → sűrűbb közegbe (pl. levegő → víz): a sugár a **merőleges felé** törik, **r < i**.
- Sűrűbb → ritkább közegbe (pl. víz → levegő): a sugár a **merőlegestől el** törik, **r > i**.
:::

A határon a fény egy része mindig **vissza is verődik** – ezért látunk tükörképet az ablaküvegben is.

**Mindennapi jelenségek:** a pénzérme „felemelkedik” a pohár aljáról, ha vizet öntünk rá; a víz alatti tárgyak közelebbinek látszanak; a forró út fölött délibáb.`,
      jegyezd: ["Fénytörés: irányváltozás két átlátszó közeg határán (ferde beesésnél).", "Levegőből vízbe a merőleges felé törik (r < i); vízből levegőbe attól el (r > i)."],
      magyarazat: "visszaverodes",
      kiserletezok: ["fenyut"],
      kiserletek: [
        { cim: "A felbukkanó pénzérme", kerdes: "Hogyan változik a látvány, ha vizet öntünk a pohárba?", eszkozok: ["átlátszatlan bögre", "pénzérme", "víz"],
          menet: ["Tedd a pénzt a bögre aljára, és hajolj úgy, hogy a perem épp eltakarja.", "Ne mozdulj! Valaki öntsön lassan vizet a bögrébe."],
          figyeld: ["Mi történik az érmével?"],
          kovetkeztetes: "Az érme „előbukkan”: a róla jövő fény a víz felszínén megtörik, és a szemünkbe jut – a **fénytörés** miatt.", forras: TK8 + ", 102–103. o." },
        { cim: "Fénysugár a vízben", kerdes: "Merre törik a fénysugár a levegő–víz határon?", eszkozok: ["átlátszó, téglatest alakú edény vízzel (kevés tejjel)", "lézermutató", "füstölő vagy kréta pora a levegőben (a sugár láthatóvá tételéhez)"],
          menet: ["Világíts ferdén a víz felszínére.", "Figyeld a sugarat a levegőben és a vízben.", "Változtasd a beesési szöget; próbáld merőlegesen is."],
          figyeld: ["Merre fordul a sugár? Mikor nem törik meg?"],
          kovetkeztetes: "Levegőből vízbe a sugár a beesési merőleges felé törik; merőleges beesésnél nem változik az iránya.", forras: TK8 + ", 103. o." },
      ],
      feladatok: [
        { t: "Miért látszik megtörtnek a vízbe dugott ceruza?", m: "A víz alatti részről jövő fény a vízből a levegőbe lépve megtörik, ezért máshol látjuk, mint ahol van." },
        { t: "Egy fénysugár levegőből üvegbe lép 40°-os beesési szöggel. Nagyobb vagy kisebb lesz a törési szög?", m: "Kisebb (sűrűbb közegbe lép, a merőleges felé törik)." },
        { t: "Mikor nem törik meg a fény két közeg határán?", m: "Ha merőlegesen esik a határfelületre." },
      ],
      teszt: { cim: "A fénytörés", kerdesek: [
        q("Mi a fénytörés oka?", ["a fény sebessége különböző a két közegben", "a fény színe", "a fény erőssége", "a hőmérséklet"], 0),
        q("Levegőből vízbe lépve a sugár …", ["a merőleges felé törik", "a merőlegestől el törik", "nem törik meg", "visszafordul"], 0),
        q("Merőleges beesésnél …", ["nem változik a sugár iránya", "90°-kal fordul", "teljesen visszaverődik", "eltűnik"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 52 */
    {
      n: 52, cim: "A fénytörés törvényei; a teljes visszaverődés (kiegészítés)",
      tanterv: "Kiterjesztés: a törés törvényei. A teljes visszaverődés; optikai szál, teljes visszaverődésű prizma",
      cel: ["megfogalmazni a fénytörés törvényeit (kiterjesztés)", "megmagyarázni a teljes visszaverődést és alkalmazásait"],
      szoveg: `## A fénytörés törvényei (kiterjesztés)

:::def A fénytörés törvényei
1. A beeső sugár, a beesési merőleges és a megtört sugár **egy síkban** van.
2. A beesési szög és a törési szög szinuszainak aránya állandó, és egyenlő a két közeg relatív törésmutatójával (Snellius–Descartes-törvény):
**n₁ · sin i = n₂ · sin r**
:::

A szinuszt majd a matematikaórán tanuljátok; most elég, ha tudod: a **nagyobb törésmutatójú** közegben a sugár **kisebb szöget** zár be a merőlegessel.

## A teljes visszaverődés

Ha a fény **sűrűbb közegből ritkábba** megy (pl. vízből levegőbe), a merőlegestől eltörik. A beesési szöget növelve a törési szög eléri a 90°-ot – ez a beesési szög a **határszög** (víznél kb. 49°, üvegnél kb. 42°). Ennél nagyobb beesési szögnél a fény **egyáltalán nem lép ki**, hanem **teljesen visszaverődik**.

:::def A teljes visszaverődés
Ha a fény sűrűbb közegből ritkábba lép, és a beesési szög **nagyobb a határszögnél**, a fény a határfelületről **teljesen visszaverődik**.
:::

## Alkalmazások

- **Optikai szál (üvegszál):** a fény a vékony üvegszálban a falakon teljesen visszaverődve, „cikcakkban” halad, akár kilométereken át – így jut el az internet a házunkig, így néz be az orvos az endoszkóppal a gyomorba.
- **Teljes visszaverődésű prizma:** 45°-os prizma, amely tükörként fordítja meg a fényt – a távcsövekben, periszkópban jobb a tükörnél.
- A gyémánt csillogása: nagy törésmutatója miatt sok fény verődik vissza teljesen a belsejében.`,
      jegyezd: ["n₁ · sin i = n₂ · sin r (kiterjesztés).", "Teljes visszaverődés: sűrűbből ritkábba, a határszögnél nagyobb beesési szögnél.", "Alkalmazás: optikai szál, teljes visszaverődésű prizma."],
      kiserletezok: ["fenyut"],
      gyakorlo: ["torosmutato"],
      kiserletek: [{ cim: "Fény a vízsugárban", kerdes: "Követi-e a fény a hajló vízsugarat?", eszkozok: ["átlátszó műanyag palack, oldalán kis lyukkal", "víz", "lézermutató", "tál"],
        menet: ["Töltsd meg a palackot vízzel, és engedd a vízsugarat a tálba (sötétben).", "Világíts a lézerrel a palack túloldaláról pontosan a lyukba."],
        figyeld: ["Merre halad a fény?"],
        kovetkeztetes: "A fény a hajló vízsugárban halad, a víz–levegő határon újra és újra **teljesen visszaverődik** – így működik az optikai szál.", forras: TK8 + ", 105–107. o." }],
      feladatok: [
        { t: "Mi a teljes visszaverődés két feltétele?", m: "A fény sűrűbb közegből ritkábba lép, és a beesési szög nagyobb a határszögnél." },
        { t: "Előfordulhat-e teljes visszaverődés, amikor a fény levegőből vízbe lép? Miért?", m: "Nem, mert ritkább közegből sűrűbbe lép – ott mindig van megtört sugár." },
        { t: "Hol használnak optikai szálat? Írj két példát!", m: "Internet, telefon (adatátvitel); orvosi endoszkóp; díszvilágítás." },
      ],
      teszt: { cim: "Teljes visszaverődés", kerdesek: [
        q("Mikor jöhet létre teljes visszaverődés?", ["sűrűbb közegből ritkábba, nagy beesési szögnél", "ritkábból sűrűbbe", "mindig", "csak tükrön"], 0),
        q("Mi működik teljes visszaverődés alapján?", ["az optikai szál", "a síktükör", "a lyukkamera", "az izzó"], 0),
        q("Mi a határszög?", ["az a beesési szög, amelynél a törési szög 90°", "90°", "45° mindig", "a visszaverődési szög"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 53 */
    {
      n: 53, cim: "Feladatmegoldás: visszaverődés, törés",
      tipus: "gyakorlás",
      tanterv: "Gyakorlás",
      szoveg: `## Gyakorló összefoglaló

| Jelenség | Törvény | Megjegyzés |
| visszaverődés | r = i; egy síkban | a szögeket a merőlegestől mérjük |
| síktükör | a kép szimmetrikus a tükörre | látszólagos, egyenes, ugyanakkora |
| fénytörés | sűrűbbe: a merőleges felé; ritkábba: attól el | n = c / v |
| teljes visszaverődés | sűrűbből ritkábba, i > határszög | optikai szál |

:::tudd Rajzolj!
Optikai feladatnál **mindig rajzolj**: közeghatár, beesési merőleges (szaggatott), sugarak nyíllal, szögek ívvel. A szögeket a **merőlegestől** jelöld!
:::`,
      gyakorlo: ["visszaverodes-szog", "torosmutato"],
      feladatok: [
        { t: "Két síktükör egymással derékszöget zár be. Az egyikre 30°-os beesési szöggel érkezik a sugár. Mekkora szöggel esik a másik tükörre? Merre halad tovább?", m: "60°-kal; a kétszeres visszaverődés után a sugár az eredetivel párhuzamosan, ellentétes irányban halad vissza (sarokreflektor)." },
        { t: "Egy 1,8 m magas fiú teljes alakját akarja látni egy függőleges síktükörben. Legalább milyen magas tükör kell?", m: "0,9 m (a magasság fele), megfelelően elhelyezve." },
        { t: "A víz törésmutatója 1,33, az üvegé 1,5. Melyikben gyorsabb a fény? Hányszor?", m: "A vízben; 1,5 / 1,33 ≈ 1,13-szor gyorsabb." },
        { t: "Rajzold le, hogyan halad a fény egy vastag üveglemezen át, ha ferdén érkezik rá a levegőből!", m: "A belépésnél a merőleges felé, a kilépésnél attól el törik; a kilépő sugár párhuzamos a beesővel, csak eltolódik." },
      ],
      teszt: { cim: "Visszaverődés, törés – gyakorló", kerdesek: [
        q("A beesési szög 50°. A visszaverődési szög:", ["50°", "40°", "100°", "25°"], 0),
        q("A fény üvegből levegőbe lép. A törési szög …", ["nagyobb a beesési szögnél", "kisebb", "egyenlő", "nulla"], 0),
        q("Mekkora a fény sebessége egy n = 1,5 törésmutatójú üvegben?", ["200 000 km/s", "450 000 km/s", "300 000 km/s", "150 000 km/s"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 54 */
    {
      n: 54, cim: "Lencsék: gyűjtő- és szórólencse",
      tanterv: "A lencsetípusok kísérleti azonosítása",
      cel: ["megkülönböztetni a gyűjtő- és a szórólencsét alakjuk és hatásuk alapján"],
      szoveg: `## Mi a lencse?

:::def A lencse
A **lencse** átlátszó test, amelyet két gömbfelület (vagy egy gömb- és egy síkfelület) határol. A fény mindkét felületén megtörik.
:::

| | Gyűjtőlencse | Szórólencse |
| alakja | **középen vastagabb**, mint a szélén (domború) | **középen vékonyabb** (homorú) |
| a párhuzamos nyalábot | egy pontba **gyűjti** | **széttartóvá** teszi |
| közelről nézve | **nagyít** (nagyító) | **kicsinyít** |
| rajzjele | ↕ (kifelé mutató nyilak) | ↕ (befelé mutató nyilak) |

A gyűjtőlencse hatása függ a lencse anyagának és a környezetének a törésmutatójától is: a vízcsepp is lencseként működik.

**Hol találunk lencsét?** Szemüveg, nagyító, fényképezőgép, mikroszkóp, távcső, projektor – és a szemünkben is van egy (a szemlencse).

:::figyelj Vigyázat!
A gyűjtőlencse a napfényt egy pontba gyűjti, ami **meggyújthatja** a papírt vagy a száraz füvet. Soha ne nézz lencsén át a Napba!
:::`,
      jegyezd: ["Gyűjtőlencse: középen vastagabb, a párhuzamos nyalábot egy pontba gyűjti.", "Szórólencse: középen vékonyabb, széttartóvá teszi a nyalábot."],
      kiserletezok: ["fenyut"],
      kiserletek: [{ cim: "Melyik lencse milyen?", kerdes: "Hogyan különböztethetjük meg a gyűjtő- és a szórólencsét?", eszkozok: ["különböző lencsék (nagyító, szemüveglencsék)", "füzetlap szöveggel", "napfény vagy távoli lámpa", "ernyő (fehér papír)"],
        menet: ["Tapogasd meg a lencséket: középen vagy a szélén vastagabbak?", "Nézz rajtuk át egy szövegre közelről.", "Próbáld egy távoli lámpa fényét egy pontba gyűjteni a papírernyőn."],
        figyeld: ["Melyik nagyít, melyik kicsinyít? Melyik gyűjti egy pontba a fényt?"],
        kovetkeztetes: "A középen vastagabb lencse nagyít és egy pontba gyűjti a fényt (gyűjtőlencse); a középen vékonyabb kicsinyít, nem gyűjti össze a fényt (szórólencse).", forras: TK8 + ", 109–110. o." }],
      feladatok: [
        { t: "Hogyan döntheted el egy lencséről tapintással, hogy gyűjtő vagy szóró?", m: "Ha középen vastagabb, gyűjtő; ha középen vékonyabb, szóró." },
        { t: "Miért veszélyes erdőben eldobni egy üveget?", m: "A görbe üveg (vagy a benne levő víz) gyűjtőlencseként a napfényt egy pontba gyűjtheti, és tüzet okozhat." },
      ],
      teszt: { cim: "Lencsék", kerdesek: [
        q("Milyen a gyűjtőlencse alakja?", ["középen vastagabb", "középen vékonyabb", "sík", "gömb"], 0),
        q("Mit csinál a szórólencse a párhuzamos nyalábbal?", ["széttartóvá teszi", "egy pontba gyűjti", "visszaveri", "elnyeli"], 0),
        q("Melyik lencse nagyít közelről?", ["a gyűjtőlencse", "a szórólencse", "mindkettő", "egyik sem"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 55 */
    {
      n: 55, cim: "A fókusz; képalkotás gyűjtőlencsével",
      tanterv: "A vékony lencsék jellemzői: fókusz, a kép helyzete (kísérletileg)",
      cel: ["meghatározni a fókuszpontot és a fókusztávolságot", "kísérletileg megvizsgálni a gyűjtőlencse képeit", "kiszámítani a törőképességet (dioptria)"],
      szoveg: `## A lencse jellemzői

- **Optikai középpont (O):** a lencse közepe; az ezen átmenő sugár nem törik meg.
- **Optikai főtengely:** a lencse középpontján átmenő, a lencsére merőleges egyenes.
- **Fókuszpont (F):** a gyűjtőlencse a főtengellyel párhuzamos sugarakat ebben a pontban gyűjti össze. Mindkét oldalon van egy (F₁ tárgyoldali, F₂ képoldali). A gyűjtőlencse fókuszai **valódiak**, a szórólencséé **látszólagosak** (a széttartó sugarak meghosszabbításai metszik egymást).

:::def Fókusztávolság és törőképesség
A **fókusztávolság** (f) a lencse optikai középpontja és a fókuszpont közötti távolság.
A **törőképesség**: **C = 1 / f**   [C] = **dioptria** (δ), ha f méterben van. Gyűjtőlencsénél pozitív, szórólencsénél negatív.
:::

Egy f = 25 cm-es gyűjtőlencse törőképessége C = 1 / 0,25 m = **+4 dioptria**. Minél **domborúbb** a lencse, annál **rövidebb** a fókusztávolsága és **nagyobb** a törőképessége.

## A gyűjtőlencse képei (kísérletileg)

A gyertyát a lencse elé tesszük különböző távolságokra, és ernyővel keressük az éles képet.

| A tárgy helye | A kép jellemzői |
| 2f-nél messzebb | valódi, fordított, **kicsinyített** (fényképezőgép, szem) |
| pontosan 2f-en | valódi, fordított, **ugyanakkora** |
| f és 2f között | valódi, fordított, **nagyított** (vetítő, projektor) |
| pontosan f-en | nincs kép (párhuzamos nyaláb lép ki – reflektor) |
| f-en belül | **látszólagos**, egyenes állású, nagyított (nagyító) |

A **valódi kép** ernyőn felfogható; a **látszólagos** nem, csak a lencsén át nézve látjuk.`,
      jegyezd: ["C = 1 / f; [C] = dioptria (f méterben).", "Gyűjtőlencse: f-en kívül valódi, fordított kép; f-en belül látszólagos, egyenes, nagyított."],
      kiserletezok: ["fenyut"],
      gyakorlo: ["dioptria"],
      kiserletek: [
        { cim: "A fókusztávolság mérése", kerdes: "Mekkora a nagyító fókusztávolsága?", eszkozok: ["gyűjtőlencse (nagyító)", "fehér papír ernyőnek", "vonalzó", "távoli ablak vagy a Nap (óvatosan!)"],
          menet: ["Fogd a lencsét a papír fölé, és keresd meg, hol a legkisebb, legélesebb a távoli ablak képe (vagy a napfény foltja).", "Mérd meg a lencse és a papír távolságát."],
          figyeld: ["Milyen a távoli ablak képe?"],
          kovetkeztetes: "A távoli tárgyról jövő (közel párhuzamos) sugarak a fókuszban gyűlnek össze: a lencse–ernyő távolság a **fókusztávolság**. Belőle C = 1/f.", forras: TK8 + ", 111–112. o." },
        { cim: "A gyűjtőlencse képei", kerdes: "Hogyan függ a kép a tárgy helyétől?", eszkozok: ["gyűjtőlencse állványon", "gyertya", "ernyő", "mérőszalag"],
          menet: ["Tedd a gyertyát a lencsétől 2f-nél messzebb, és keresd meg az éles képet az ernyőn.", "Közelítsd a gyertyát: 2f-re, f és 2f közé, majd f-en belülre.", "Minden helyzetben írd le a kép jellemzőit."],
          figyeld: ["Mikor kicsinyített, mikor nagyított a kép? Mikor nem fogható fel ernyőn?"],
          kovetkeztetes: "Ha a tárgy messze van, a kép kicsinyített; közelítve nő; f-en belül már nem fogható fel ernyőn, csak a lencsén át nézve látszik (nagyító).", forras: TK8 + ", 113–114. o." },
      ],
      feladatok: [
        { t: "Mekkora egy 50 cm fókusztávolságú gyűjtőlencse törőképessége?", m: "C = 1 / 0,5 = +2 dioptria" },
        { t: "Egy szemüveglencse −2,5 dioptriás. Milyen lencse, és mekkora a fókusztávolsága?", m: "Szórólencse; f = 1 / 2,5 = 0,4 m = 40 cm" },
        { t: "Egy f = 10 cm-es gyűjtőlencse előtt a tárgy 15 cm-re van. Milyen lesz a kép?", m: "f és 2f között van → valódi, fordított, nagyított." },
      ],
      teszt: { cim: "Fókusz, képalkotás", kerdesek: [
        q("Mi a törőképesség mértékegysége?", ["dioptria", "méter", "fok", "lux"], 0),
        q("Egy f = 20 cm-es lencse törőképessége:", ["+5 dioptria", "+20 dioptria", "+0,2 dioptria", "−5 dioptria"], 0),
        q("Hova tegyük a tárgyat, hogy nagyítóként működjön a gyűjtőlencse?", ["a fókusztávolságon belülre", "2f-nél messzebb", "pontosan 2f-re", "a fókuszba"], 0),
        q("Milyen a valódi kép?", ["ernyőn felfogható", "csak tükörben látszik", "mindig egyenes állású", "nem létezik"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 56 */
    {
      n: 56, cim: "Képszerkesztés lencséknél",
      tanterv: "A vékony lencsék képeinek mértani szerkesztése (kiterjesztés: lencsetörvény, nagyítás)",
      cel: ["megszerkeszteni a kép helyét a nevezetes sugarakkal", "kiszámítani a nagyítást"],
      szoveg: `## A három nevezetes sugár (gyűjtőlencse)

A tárgy egy pontjából (pl. a nyíl hegyéből) induló sugarak közül hármat könnyű megrajzolni:

1. A **főtengellyel párhuzamos** sugár a lencsén megtörve a **képoldali fókuszon (F₂)** halad át.
2. Az **optikai középponton (O)** átmenő sugár **irányváltozás nélkül** halad tovább.
3. A **tárgyoldali fókuszon (F₁)** átmenő sugár a lencse után a **főtengellyel párhuzamosan** halad.

Ahol a megtört sugarak **metszik egymást**, ott van a pont **képe**. Elég **két** sugarat megrajzolni.

[[abra:lencse]]

*A tárgy 2f-en túl: a kép valódi, fordított, kicsinyített, f és 2f között a túloldalon.*

Ha a megtört sugarak **széttartanak** (tárgy f-en belül, vagy szórólencse), a **meghosszabbításuk** metszéspontjában van a **látszólagos** kép. A **szórólencse** képe mindig látszólagos, egyenes állású és kicsinyített.

## A nagyítás

:::def A (lineáris) nagyítás
**β = y₂ / y₁** – a kép magassága osztva a tárgy magasságával.
β > 1: nagyított, β < 1: kicsinyített kép.
:::

:::tudd Kiterjesztés: a lencsetörvény
A tárgytávolság (x₁), a képtávolság (x₂) és a fókusztávolság között matematikai kapcsolat van – a tankönyv kiterjesztésként levezeti. Egy egyszerű alakja: a tárgy és a kép fókuszponttól mért távolságainak szorzata egyenlő a fókusztávolság négyzetével.
:::`,
      abrak: { lencse: LENCSE },
      jegyezd: ["Nevezetes sugarak: párhuzamos → F₂-n át; O-n át → egyenesen; F₁-en át → párhuzamosan.", "Nagyítás: β = y₂ / y₁."],
      kiserletezok: ["fenyut"],
      gyakorlo: ["dioptria"],
      kidolgozott: [{ cim: "nagyítás", feladat: "Egy 2 cm magas gyertya képe az ernyőn 6 cm magas. Mekkora a nagyítás? Milyen a kép?", megoldas: "β = y₂ / y₁ = 6 / 2 = **3**. Ernyőn felfogható, tehát **valódi**, **fordított**, **háromszorosan nagyított** (a tárgy f és 2f között van)." }],
      feladatok: [
        { t: "Szerkeszd meg egy f = 2 cm-es gyűjtőlencse képét, ha a 1 cm-es tárgy 3 cm-re van a lencsétől (használj milliméterpapírt)! Milyen a kép?", m: "A kép a lencse túloldalán, 6 cm-re: valódi, fordított, kétszeresen nagyított (2 cm)." },
        { t: "Szerkeszd meg ugyanennek a lencsének a képét, ha a tárgy 1 cm-re van tőle! Milyen a kép?", m: "Látszólagos, egyenes állású, nagyított (a tárgy oldalán, 2 cm-re; 2 cm magas)." },
        { t: "Egy 4 cm-es tárgy képe 1 cm-es. Mekkora a nagyítás?", m: "β = 1 / 4 = 0,25 (kicsinyített)." },
      ],
      teszt: { cim: "Képszerkesztés", kerdesek: [
        q("Merre halad a főtengellyel párhuzamos sugár a gyűjtőlencse után?", ["a képoldali fókuszon át", "egyenesen tovább", "visszafelé", "párhuzamosan"], 0),
        q("Hogyan halad az optikai középponton átmenő sugár?", ["irányváltozás nélkül", "a fókuszba", "párhuzamosan", "visszaverődik"], 0),
        q("Milyen a szórólencse képe?", ["látszólagos, egyenes, kicsinyített", "valódi, fordított", "valódi, nagyított", "nincs képe"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 57 */
    {
      n: 57, cim: "Feladatmegoldás: képszerkesztés",
      tipus: "gyakorlás",
      tanterv: "Gyakorlás",
      szoveg: `## Képszerkesztés lépésről lépésre

1. Rajzold meg a főtengelyt és a lencsét (gyűjtő vagy szóró jellel).
2. Jelöld **mindkét oldalon** F-et és 2F-et a megadott léptékben.
3. Rajzold a tárgyat (nyíl a főtengelyen).
4. A nyíl hegyéből rajzolj **két** nevezetes sugarat.
5. A metszéspontban (vagy a meghosszabbítások metszéspontjában) van a kép hegye; a kép talppontja a főtengelyen van.
6. Írd le a kép **három jellemzőjét**: valódi/látszólagos · fordított/egyenes · nagyított/kicsinyített/ugyanakkora.

:::tudd Ellenőrzés a táblázattal
2f-en túl → kicsinyített · 2f-en → ugyanakkora · f és 2f között → nagyított · f-en belül → látszólagos, nagyított.
:::`,
      abrak: { lencse: LENCSE },
      gyakorlo: ["dioptria"],
      feladatok: [
        { t: "Egy f = 3 cm-es gyűjtőlencse előtt 9 cm-re 2 cm-es tárgy áll. Szerkeszd meg a képet! Milyen?", m: "A kép a túloldalon 4,5 cm-re: valódi, fordított, kicsinyített (1 cm)." },
        { t: "Ugyanennél a lencsénél hova tegyük a tárgyat, hogy a kép ugyanakkora legyen?", m: "2f-re, 6 cm-re (a kép is 6 cm-re lesz a túloldalon)." },
        { t: "Egy f = 4 cm-es szórólencse előtt 4 cm-re 2 cm-es tárgy áll. Szerkeszd meg a képét! Milyen?", m: "Látszólagos, egyenes állású, kicsinyített (1 cm), a tárgy oldalán 2 cm-re." },
        { t: "★ A projektorral nagyított, éles képet akarunk a falon. Hova tegyük a diát a lencséhez képest?", m: "A lencse fókusztávolsága és kétszeres fókusztávolsága közé (fordítva, ezért a diát fejjel lefelé tesszük be)." },
      ],
      teszt: { cim: "Képszerkesztés – gyakorló", kerdesek: [
        q("Egy f = 5 cm-es gyűjtőlencse előtt 7 cm-re van a tárgy. A kép:", ["valódi, fordított, nagyított", "látszólagos, nagyított", "valódi, kicsinyített", "nincs kép"], 0),
        q("Hány nevezetes sugár kell legalább a szerkesztéshez?", ["kettő", "egy", "három", "négy"], 0),
        q("Melyik eszközben van a tárgy f és 2f között?", ["a projektorban", "a fényképezőgépben", "a nagyítóban", "a síktükörben"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 58 */
    {
      n: 58, cim: "Optikai eszközök: a szem, a lupa",
      tanterv: "Optikai eszközök: a szem, a nagyító",
      cel: ["elmagyarázni a szem képalkotását", "megmondani, milyen lencse javítja a rövid- és a távollátást", "elmagyarázni a nagyító működését"],
      szoveg: `## Az emberi szem

A szem úgy működik, mint egy fényképezőgép:

- A **szaruhártya** és a **szemlencse** együtt **gyűjtőlencse**.
- A **pupilla** (a szivárványhártya nyílása) szabályozza a beeső fény mennyiségét – sötétben kitágul, erős fényben összeszűkül.
- A kép a **retinán** (ideghártyán) keletkezik: **valódi, fordított, kicsinyített**. A látóideg az agyba továbbítja, és az agy „fordítja meg”.

**Alkalmazkodás (akkomodáció):** a szemlencse **domborúsága változik** – közeli tárgynál domborúbb (rövidebb fókusz), távolinál laposabb. Így éles a kép a retinán. Az egészséges szem tisztánlátási távolsága kb. **25 cm**.

## Látáshibák és javításuk

| Hiba | Mi a baj? | Javítás |
| **rövidlátás** | a távoli tárgyak képe a retina **előtt** keletkezik – távolra rosszul lát | **szórólencse** (negatív dioptria) |
| **távollátás** | a közeli tárgyak képe a retina **mögött** keletkezne – közelre rosszul lát | **gyűjtőlencse** (pozitív dioptria) |

Az idősebbek szemlencséje kevésbé rugalmas (**öregszeműség**) – olvasáshoz gyűjtőlencsés szemüveg kell.

:::tudd Vigyázz a szemedre!
Olvass jó megvilágításnál, tartsd a könyvet kb. 25–30 cm-re, a képernyő előtt 20 percenként nézz 20 másodpercig a távolba!
:::

## A nagyító (lupe)

A **nagyító** rövid fókusztávolságú **gyűjtőlencse**. A tárgyat a **fókusztávolságon belülre** tesszük: **látszólagos, egyenes állású, nagyított** képet látunk. Óraműves, bélyeggyűjtő, botanikus használja.`,
      jegyezd: ["A szemben a kép a retinán valódi, fordított, kicsinyített.", "Rövidlátás: szórólencse; távollátás: gyűjtőlencse.", "A nagyító gyűjtőlencse; a tárgy f-en belül van."],
      gyakorlo: ["dioptria"],
      kiserletek: [{ cim: "A pupilla és a vakfolt", kerdes: "Hogyan alkalmazkodik a szem a fényhez?", eszkozok: ["tükör", "zseblámpa", "papírlap egy kereszttel és egy ponttól 8 cm-re"],
        menet: ["Nézd meg a pupilládat a tükörben sötétebb szobában, majd világíts a szemed mellé (ne bele!).", "Vakfolt: takard el a bal szemed, nézd a jobb szemeddel a keresztet, és közelítsd a papírt az arcodhoz."],
        figyeld: ["Hogyan változik a pupilla? Mikor tűnik el a pont?"],
        kovetkeztetes: "Erős fényben a pupilla összeszűkül. Egy adott távolságnál a pont eltűnik: képe a vakfoltra esik, ahol a látóideg kilép a szemből.", forras: TK8 + ", 121–124. o." }],
      feladatok: [
        { t: "Milyen a kép a retinán?", m: "Valódi, fordított, kicsinyített." },
        { t: "Bence szemüvege −1,5 dioptriás. Milyen látáshibája van, és milyen a szemüveglencse?", m: "Rövidlátó; szórólencse (f ≈ −67 cm)." },
        { t: "Egy nagyító fókusztávolsága 5 cm. Legfeljebb milyen messze tegyük tőle a bélyeget?", m: "5 cm-en belülre." },
      ],
      teszt: { cim: "A szem, a nagyító", kerdesek: [
        q("Milyen lencse a szemlencse?", ["gyűjtőlencse", "szórólencse", "síkkerék", "tükör"], 0),
        q("Milyen lencse javítja a rövidlátást?", ["szórólencse", "gyűjtőlencse", "síküveg", "prizma"], 0),
        q("Hova tesszük a tárgyat a nagyító előtt?", ["a fókusztávolságon belülre", "2f-nél messzebb", "pontosan 2f-re", "a fókuszba"], 0),
        q("Mi szabályozza a szembe jutó fény mennyiségét?", ["a pupilla", "a retina", "a látóideg", "a szemlencse"], 0),
      ] },
    },
  ],
};
