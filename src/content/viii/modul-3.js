/**
 * VIII. osztály · III. modul – Elektromos ellenállás, Ohm törvénye, kapcsolások. Elektromos energia. Elektromágnes (31–44. óra)
 * ---------------------------------------------------------------------------------------------------------------------------
 * A „Tanuld” szövege: a hivatalos VIII. osztályos tankönyv (Minisztérium, OM 5523/2020; Litera, magyar kiadás)
 * 2.2.5–2.2.11 és 2.3 leckéi és a tanterv (OM 3393/2017) alapján – saját megfogalmazásban, saját számokkal;
 * a kísérleteknél a tankönyv oldalszáma. Az elektromos motor és az indukció (43–44. óra) a tanterv ajánlott
 * kísérletei között szerepel (18., 17. kísérlet), a tankönyvben nincs külön lecke: minőségileg tárgyaljuk.
 * Az áram kémiai hatása (elektrolízis) a tanterv kötelező tartalma – a 40. órába került (tankönyv 73. o.).
 */
import { TK8 } from "./modul-2.js";
const q = (kerdes, valaszok, jo, miert = "") => [kerdes, valaszok, jo, miert];

export default {
  ev: "8",
  modul: 3,
  leckek: [
    /* ------------------------------------------------------------ 31 */
    {
      n: 31, cim: "Az elektromos ellenállás; az áram–feszültség grafikon",
      tanterv: "Elektromos ellenállás",
      cel: ["felvenni egy ellenállás I(U) grafikonját", "megfogalmazni az ellenállás fogalmát és mértékegységét"],
      szoveg: `## Mit mutat az I(U) grafikon?

A 28. órán az izzó áram–feszültség grafikonját vettük fel. Most egy **ellenállással** (fogyasztóként használt alkatrész) tesszük ugyanezt: lépésenként növeljük a feszültséget, és leolvassuk az áramerősséget.

| U (V) | 0 | 1 | 2 | 3 | 4 | 5 |
| I (mA) | 0 | 10 | 20 | 30 | 40 | 50 |

A pontok egy **origón átmenő egyenesre** esnek: az áramerősség **egyenesen arányos** a feszültséggel. Az U / I hányados állandó – itt 1 V : 0,01 A = 100 Ω.

:::def Az elektromos ellenállás
Egy vezető **elektromos ellenállása** (R) a rá kapcsolt feszültség és a benne folyó áram erősségének hányadosa (állandó hőmérsékleten):
**R = U / I**   [R]SI = **Ω (ohm)**
:::

**1 Ω** annak a vezetőnek az ellenállása, amelyen 1 V feszültség hatására 1 A erősségű áram folyik. Többszörösök: 1 kΩ = 1000 Ω, 1 MΩ = 1 000 000 Ω.

Az egység **Georg Simon Ohm** (1789–1854) német fizikus nevét viseli.

## Ohmikus és nem ohmikus

- Az **ellenállás** grafikonja egyenes: **ohmikus** vezető.
- Az **izzó** grafikonja elgörbül: a melegedő izzószál ellenállása **nő** – a fémek ellenállása melegítéskor nő.
- Egyes anyagok (grafit, szilícium – a **félvezetők**) ellenállása melegítéskor **csökken**.

Az ellenállást **ohmmérővel** (a multiméter ellenállásmérő állásával) közvetlenül is mérhetjük – de **soha nem** feszültség alatt levő áramkörben!`,
      jegyezd: ["R = U / I; [R] = Ω (ohm).", "Az ohmikus vezető I(U) grafikonja origón átmenő egyenes.", "A fémek ellenállása melegítéskor nő."],
      magyarazat: "aramkor",
      kiserletezok: ["aramkor"],
      gyakorlo: ["ohm"],
      kiserletek: [{ cim: "Egy ellenállás I(U) grafikonja", kerdes: "Hogyan függ az ellenálláson átfolyó áram a feszültségtől?", eszkozok: ["ellenállás (pl. 100 Ω)", "változtatható feszültségű tápegység", "ampermérő", "voltmérő", "kapcsoló, vezetékek"],
        menet: ["Kösd az ampermérőt sorosan, a voltmérőt párhuzamosan az ellenállással.", "Növeld fokozatosan a feszültséget, és írd táblázatba az U és I értékpárokat.", "Számold ki minden sorban az U / I hányadost, és rajzold meg az I(U) grafikont."],
        figyeld: ["Milyen a grafikon alakja? Változik-e az U / I hányados?"],
        kovetkeztetes: "A grafikon origón átmenő egyenes, az U / I hányados állandó: ez a vezető **ellenállása**.", forras: TK8 + ", 60–61. o." }],
      feladatok: [
        { t: "Egy ellenállásra 12 V feszültséget kapcsolunk, és 0,3 A áram folyik rajta. Mekkora az ellenállása?", m: "R = U / I = 12 / 0,3 = 40 Ω" },
        { t: "Váltsd át: 2,2 kΩ = ? Ω; 470 Ω = ? kΩ; 1,5 MΩ = ? kΩ", m: "2200 Ω; 0,47 kΩ; 1500 kΩ" },
        { t: "Miért görbül el az izzó I(U) grafikonja?", m: "Mert az izzószál melegszik, és a fém ellenállása melegítéskor nő." },
      ],
      teszt: { cim: "Az ellenállás", kerdesek: [
        q("Mi az ellenállás mértékegysége?", ["ohm (Ω)", "volt (V)", "amper (A)", "watt (W)"], 0),
        q("Milyen az ohmikus vezető I(U) grafikonja?", ["origón átmenő egyenes", "parabola", "vízszintes egyenes", "kör"], 0),
        q("10 V-on 0,5 A folyik. Mekkora az ellenállás?", ["20 Ω", "5 Ω", "10,5 Ω", "0,05 Ω"], 0),
        q("Hogyan változik a fémek ellenállása melegítéskor?", ["nő", "csökken", "nem változik", "nullára esik"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 32 */
    {
      n: 32, cim: "Ohm törvénye áramkörrészre",
      tanterv: "Ohm törvénye egy áramköri szakaszra",
      cel: ["megfogalmazni és alkalmazni Ohm törvényét áramkörrészre"],
      szoveg: `## Ohm törvénye

Ha ugyanarra a feszültségre egymás után két különböző ellenállást kapcsolunk (pl. 500 Ω és 1000 Ω), a nagyobb ellenálláson **kisebb** áram folyik – feleakkora. Az áramerősség tehát egyenesen arányos a feszültséggel és fordítottan arányos az ellenállással.

:::def Ohm törvénye áramkörrészre
Egy vezetőn átfolyó áram erőssége **egyenesen arányos** a vezető sarkaira kapcsolt **feszültséggel**, és **fordítottan arányos** a vezető **ellenállásával**:
**I = U / R**    (átrendezve: U = R · I, R = U / I)
:::

:::tudd Hogyan jegyezd meg?
Takard le a keresett mennyiséget a háromszögben: felül **U**, alul **R** és **I**. U = R · I; I = U / R; R = U / I.
:::

### Példák a mindennapokból

- Egy zseblámpaizzó ellenállása kb. 10 Ω; 4,5 V-ról 0,45 A folyik rajta.
- Az emberi test ellenállása száraz bőrön több ezer ohm, vizes bőrön sokkal kisebb – ezért veszélyes vizes kézzel elektromos eszközhöz nyúlni: kisebb ellenálláson nagyobb áram folyik át.`,
      jegyezd: ["I = U / R – Ohm törvénye áramkörrészre."],
      kiserletezok: ["aramkor"],
      gyakorlo: ["ohm"],
      kidolgozott: [
        { cim: "az izzó", feladat: "Egy izzó ellenállása 60 Ω. Mekkora áram folyik rajta 12 V-on?", megoldas: "I = U / R = 12 V : 60 Ω = **0,2 A**." },
        { cim: "milyen feszültség?", feladat: "Mekkora feszültség kell, hogy egy 220 Ω-os ellenálláson 50 mA áram folyjon?", megoldas: "I = 50 mA = 0,05 A; U = R · I = 220 · 0,05 = **11 V**." },
      ],
      kiserletek: [{ cim: "Ohm törvényének ellenőrzése", kerdes: "Hogyan függ az áramerősség az ellenállástól ugyanakkora feszültségen?", eszkozok: ["500 Ω-os és 1000 Ω-os ellenállás", "tápegység", "ampermérő", "voltmérő", "vezetékek"],
        menet: ["Állíts be egy feszültséget, és mérd meg az áramot az 500 Ω-os ellenálláson.", "Cseréld ki az 1000 Ω-osra, ugyanakkora feszültségen mérd újra.", "Ismételd meg több feszültségértéken, és ábrázold mindkét I(U) grafikont."],
        figyeld: ["Hányszor kisebb az áram a kétszer nagyobb ellenálláson?"],
        kovetkeztetes: "Kétszer akkora ellenálláson feleakkora áram folyik: I = U / R.", forras: TK8 + ", 61. o." }],
      feladatok: [
        { t: "Egy 30 Ω-os ellenállásra 6 V-ot kapcsolunk. Mekkora az áramerősség?", m: "I = 6 / 30 = 0,2 A" },
        { t: "Egy fogyasztón 0,4 A folyik, az ellenállása 25 Ω. Mekkora a feszültség a sarkain?", m: "U = 25 · 0,4 = 10 V" },
        { t: "Hányszorosára változik az áram, ha a feszültség változatlan, az ellenállás a háromszorosára nő?", m: "A harmadára csökken." },
      ],
      teszt: { cim: "Ohm törvénye", kerdesek: [
        q("Melyik Ohm törvénye áramkörrészre?", ["I = U / R", "I = R / U", "I = U · R", "U = I / R"], 0),
        q("Az ellenállás kétszeresére nő, a feszültség nem változik. Mi lesz az árammal?", ["felére csökken", "kétszeresére nő", "nem változik", "négyszeresére nő"], 0),
        q("Mekkora áram folyik 230 V-on egy 46 Ω-os fogyasztón?", ["5 A", "0,2 A", "276 A", "184 A"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 33 */
    {
      n: 33, cim: "Mitől függ a vezeték ellenállása?",
      tanterv: "Elektromos ellenállás – a vezető hosszától, keresztmetszetétől és anyagától való függés",
      cel: ["kísérletileg megállapítani, mitől függ egy vezeték ellenállása", "alkalmazni az R = ρ · l / S összefüggést"],
      szoveg: `## Három tényező

Ugyanakkora feszültséget kapcsolunk különböző vezetékekre, és mérjük az áramot:

- **kétszer hosszabb** vezetéken feleakkora az áram → az ellenállás **egyenesen arányos a hosszal** (l);
- **kétszer vastagabb** (kétszer akkora keresztmetszetű) vezetéken kétszer akkora az áram → az ellenállás **fordítottan arányos a keresztmetszettel** (S);
- ugyanolyan méretű **réz-, alumínium- és grafitvezeték** ellenállása különböző → függ az **anyagtól**.

:::def A vezeték ellenállása
**R = ρ · l / S**
ahol **ρ** (ró) az anyag **fajlagos ellenállása** – csak az anyagtól függ; [ρ]SI = Ω · m.
:::

| Anyag | ezüst | réz | alumínium | vas | nikkelin | grafit |
| ρ (Ω·m) | 1,6 · 10⁻⁸ | 1,7 · 10⁻⁸ | 2,8 · 10⁻⁸ | 10 · 10⁻⁸ | 40 · 10⁻⁸ | kb. 10⁻⁵ |

- A **vezetők** fajlagos ellenállása nagyon kicsi (10⁻⁸ … 10⁻⁵ Ω·m), a **félvezetőké** közepes, a **szigetelőké** óriási.
- Ezért készül a vezeték **rézből** vagy **alumíniumból**, a fűtőszál pedig nagy fajlagos ellenállású ötvözetből (nikkelin, krómnikkel).

:::tudd Mértékegység-átváltás
A keresztmetszetet gyakran mm²-ben adják meg: **1 mm² = 10⁻⁶ m²**.
:::`,
      jegyezd: ["R = ρ · l / S: az ellenállás nő a hosszal, csökken a keresztmetszettel, és függ az anyagtól.", "A réz és az alumínium jó vezető (kicsi ρ)."],
      gyakorlo: ["fajlagos-ellenallas"],
      kidolgozott: [{ cim: "rézvezeték", feladat: "Mekkora egy 100 m hosszú, 1 mm² keresztmetszetű rézvezeték ellenállása? (ρ = 1,7 · 10⁻⁸ Ω·m)",
        megoldas: "S = 1 mm² = 10⁻⁶ m².\n\nR = ρ · l / S = 1,7 · 10⁻⁸ · 100 / 10⁻⁶ = **1,7 Ω**." }],
      kiserletek: [{ cim: "Az ellenállás függése a vezetéktől", kerdes: "Mitől függ egy vezeték ellenállása?", eszkozok: ["tápegység", "ampermérő", "voltmérő", "különböző hosszúságú, vastagságú és anyagú vezetékek (réz, alumínium, grafit – ceruzabél)"],
        menet: ["Kapcsolj ugyanakkora feszültséget egymás után: a) azonos anyagú és vastagságú, de különböző hosszú; b) azonos hosszú, de különböző vastagságú; c) azonos méretű, de különböző anyagú vezetékekre.", "Mérd az áramot, és számold ki minden esetben az R = U / I értéket."],
        figyeld: ["Hogyan változik R a hosszal, a keresztmetszettel, az anyaggal?"],
        kovetkeztetes: "Az ellenállás egyenesen arányos a hosszal, fordítottan arányos a keresztmetszettel, és függ az anyagtól: **R = ρ · l / S**.", forras: TK8 + ", 61–62. o." }],
      feladatok: [
        { t: "Egy vezeték ellenállása 6 Ω. Mekkora lesz, ha a) kétszer olyan hosszút veszünk; b) kétszer akkora keresztmetszetűt (ugyanolyan hosszút)?", m: "a) 12 Ω; b) 3 Ω" },
        { t: "Mekkora egy 50 m hosszú, 0,5 mm² keresztmetszetű alumíniumvezeték ellenállása? (ρ = 2,8 · 10⁻⁸ Ω·m)", m: "R = 2,8 · 10⁻⁸ · 50 / (0,5 · 10⁻⁶) = 2,8 Ω" },
        { t: "Miért nem rézből készül a vasaló fűtőszála?", m: "A réz ellenállása túl kicsi, alig melegedne; nagy fajlagos ellenállású ötvözet kell (nikkelin, krómnikkel)." },
      ],
      teszt: { cim: "A vezeték ellenállása", kerdesek: [
        q("Hogyan változik a vezeték ellenállása, ha a hossza a kétszeresére nő?", ["kétszeresére nő", "felére csökken", "nem változik", "négyszeresére nő"], 0),
        q("Mi a fajlagos ellenállás mértékegysége?", ["Ω · m", "Ω / m", "Ω", "m / Ω"], 0),
        q("Mitől függ a fajlagos ellenállás?", ["csak az anyagtól", "a hossztól", "a keresztmetszettől", "a feszültségtől"], 0),
        q("Hány m² 2 mm²?", ["2 · 10⁻⁶ m²", "2 · 10⁻³ m²", "0,02 m²", "2 · 10⁶ m²"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 34 */
    {
      n: 34, cim: "Feladatmegoldás: Ohm törvénye",
      tipus: "gyakorlás",
      tanterv: "Gyakorlás",
      szoveg: `## Lépésről lépésre

1. Írd ki az adatokat, váltsd át (mA → A, kΩ → Ω, mm² → m²).
2. Melyik összefüggés kell?
   - **I = U / R** (Ohm törvénye), átrendezve U = R · I, R = U / I;
   - **R = ρ · l / S** (a vezeték ellenállása).
3. Helyettesíts be, és add meg az eredményt mértékegységgel.

:::tudd Grafikonról
Az I(U) grafikonról bármelyik pontot leolvasva **R = U / I**. A **meredekebb** egyenes **kisebb** ellenálláshoz tartozik.
:::`,
      gyakorlo: ["ohm", "fajlagos-ellenallas"],
      feladatok: [
        { t: "Egy 4,5 V-os laposelemre kapcsolt izzón 0,3 A folyik. Mekkora az izzó ellenállása?", m: "R = 4,5 / 0,3 = 15 Ω" },
        { t: "Egy ellenálláson 2 V-on 40 mA folyik. Mekkora áram folyik rajta 5 V-on?", m: "R = 2 / 0,04 = 50 Ω; I = 5 / 50 = 0,1 A = 100 mA" },
        { t: "Két ellenállás I(U) grafikonja közül az A meredekebb, mint a B. Melyiknek nagyobb az ellenállása?", m: "A B-nek (ugyanakkora feszültségen kisebb áram folyik rajta)." },
        { t: "★ Mekkora hosszú 0,2 mm² keresztmetszetű nikkelinhuzalból (ρ = 4 · 10⁻⁷ Ω·m) készíthető 20 Ω-os ellenállás?", m: "l = R · S / ρ = 20 · 0,2 · 10⁻⁶ / (4 · 10⁻⁷) = 10 m" },
      ],
      teszt: { cim: "Ohm törvénye – gyakorló", kerdesek: [
        q("Hány A 250 mA?", ["0,25 A", "2,5 A", "25 A", "0,025 A"], 0),
        q("Egy 20 Ω-os ellenálláson 0,5 A folyik. Mekkora a feszültség?", ["10 V", "40 V", "20,5 V", "0,025 V"], 0),
        q("Melyik grafikonhoz tartozik kisebb ellenállás?", ["a meredekebbhez", "a laposabbhoz", "egyformák", "nem lehet tudni"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 35 */
    {
      n: 35, cim: "Ohm törvénye a teljes áramkörre",
      tanterv: "Ohm törvénye a teljes áramkörre",
      cel: ["megérteni az áramforrás belső ellenállását", "alkalmazni az I = E / (R + r) összefüggést", "megmagyarázni a rövidzárlat veszélyét"],
      szoveg: `## Az áramforrásnak is van ellenállása

Az elem belsejében is áramlik a töltés, és ott is van ellenállás: ez a **belső ellenállás** (r). Ezért az elem sarkai közötti feszültség (a **kapocsfeszültség**, U) terhelés alatt kisebb, mint az elektromotoros feszültsége (E): a különbség az elem belsejében „vész el”.

**E = U + u**, ahol u = r · I a belső feszültségesés, U = R · I a külső (kapocs)feszültség.

:::def Ohm törvénye a teljes áramkörre
**I = E / (R + r)**
R: a külső áramkör (a fogyasztók) ellenállása; r: az áramforrás belső ellenállása.
:::

## A rövidzárlat

Ha az áramforrás két sarkát közvetlenül, egy nagyon kicsi ellenállású vezetékkel kötjük össze (R ≈ 0), **rövidzárlat** jön létre. Ekkor az áram csak a belső ellenálláson múlik:

**Irz = E / r** – ez a legnagyobb áram, ami az áramforrásból kivehető.

:::figyelj Veszélyes!
A rövidzárlati áram nagyon erős: a vezetékek felforrósodhatnak, tűz keletkezhet, az áramforrás tönkremegy. Az elem sarkait soha ne kösd össze közvetlenül – és az **ampermérőt** se kösd az elem sarkaira!
:::`,
      jegyezd: ["I = E / (R + r); E = U + u.", "Rövidzárlat: Irz = E / r – veszélyes!"],
      kiserletezok: ["aramkor"],
      gyakorlo: ["teljes-aramkor"],
      kidolgozott: [{ cim: "laposelem", feladat: "Egy laposelem elektromotoros feszültsége 4,5 V, belső ellenállása 1 Ω. Mekkora az áram egy 8 Ω-os izzón, és mekkora a kapocsfeszültség? Mekkora lenne a rövidzárlati áram?",
        megoldas: "I = E / (R + r) = 4,5 / (8 + 1) = **0,5 A**.\n\nU = R · I = 8 · 0,5 = **4 V** (0,5 V „vész el” az elemben).\n\nIrz = E / r = 4,5 / 1 = **4,5 A**." }],
      feladatok: [
        { t: "Egy 12 V-os, 0,5 Ω belső ellenállású akkumulátorra 5,5 Ω-os fogyasztót kapcsolunk. Mekkora az áram?", m: "I = 12 / (5,5 + 0,5) = 2 A" },
        { t: "Az előző feladatban mekkora a kapocsfeszültség és a belső feszültségesés?", m: "U = 5,5 · 2 = 11 V; u = 0,5 · 2 = 1 V (E = U + u = 12 V)" },
        { t: "Mekkora a rövidzárlati áram egy 1,5 V-os, 0,3 Ω belső ellenállású ceruzaelemnél?", m: "Irz = 1,5 / 0,3 = 5 A" },
      ],
      teszt: { cim: "A teljes áramkör", kerdesek: [
        q("Melyik Ohm törvénye a teljes áramkörre?", ["I = E / (R + r)", "I = U / R", "I = E · r", "E = I / R"], 0),
        q("Miért kisebb a kapocsfeszültség az elektromotoros feszültségnél?", ["mert az áramforrásnak belső ellenállása van", "mert az elem öreg", "mert a vezeték hosszú", "nem kisebb"], 0),
        q("Mi a rövidzárlat?", ["a sarkokat szinte nulla ellenállás köti össze", "nagyon nagy ellenállás", "nyitott kapcsoló", "kiégett izzó"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 36 */
    {
      n: 36, cim: "Ellenállások soros kapcsolása",
      tanterv: "Ellenállások kapcsolása",
      cel: ["felismerni a soros kapcsolást", "kiszámítani a soros kapcsolás eredő ellenállását, áramát és a feszültségeket"],
      szoveg: `## Soros kapcsolás

**Sorosan** kapcsoljuk az ellenállásokat, ha egymás után, **egyetlen ágban** vannak – az áram csak egy úton haladhat.

:::def Soros kapcsolás
- az **áramerősség mindenhol ugyanakkora**: I = I₁ = I₂;
- a **feszültségek összeadódnak**: U = U₁ + U₂;
- az **eredő ellenállás** az ellenállások összege: **Rs = R₁ + R₂ + …**
:::

Az eredő (helyettesítő) ellenállás az az egyetlen ellenállás, amely ugyanakkora feszültségen ugyanakkora áramot engedne át, mint a kapcsolás egésze. Soros kapcsolásnál **nagyobb** bármelyik ellenállásnál.

Ha soros kapcsolásban egy fogyasztó kiég (megszakad), **az egész áramkör** megszakad – így működtek a régi karácsonyfa-égősorok.

A nagyobb ellenálláson **nagyobb** a feszültség: Uᵢ = Rᵢ · I.`,
      jegyezd: ["Soros kapcsolás: I ugyanaz, U = U₁ + U₂, Rs = R₁ + R₂."],
      kiserletezok: ["aramkor"],
      gyakorlo: ["soros"],
      kidolgozott: [{ cim: "két ellenállás sorban", feladat: "Egy 4 Ω-os és egy 8 Ω-os ellenállást sorosan kapcsolunk 6 V-ra. Mekkora az eredő ellenállás, az áram és a két feszültség?",
        megoldas: "Rs = 4 + 8 = **12 Ω**; I = 6 / 12 = **0,5 A**.\n\nU₁ = 4 · 0,5 = **2 V**, U₂ = 8 · 0,5 = **4 V** (összegük 6 V)." }],
      kiserletek: [{ cim: "Soros kapcsolás", kerdes: "Hogyan oszlik meg a feszültség és az áram soros kapcsolásban?", eszkozok: ["két különböző ellenállás (vagy izzó)", "elem vagy tápegység", "ampermérő", "voltmérő", "vezetékek"],
        menet: ["Kapcsold sorba a két ellenállást az áramforrással.", "Mérd az áramot több helyen.", "Mérd a feszültséget az egyes ellenállásokon és a kettőn együtt."],
        figyeld: ["Változik-e az áram a különböző helyeken? Hogyan aránylanak a feszültségek?"],
        kovetkeztetes: "Az áram mindenhol ugyanakkora; a részfeszültségek összege a teljes feszültség, és a nagyobb ellenálláson nagyobb a feszültség.", forras: TK8 + ", 65. o." }],
      feladatok: [
        { t: "Három ellenállást (2 Ω, 3 Ω, 5 Ω) sorosan kapcsolunk. Mekkora az eredő ellenállás?", m: "Rs = 10 Ω" },
        { t: "Az előző kapcsolásra 20 V-ot kapcsolunk. Mekkora az áram és az egyes feszültségek?", m: "I = 2 A; U₁ = 4 V, U₂ = 6 V, U₃ = 10 V" },
        { t: "Két egyforma izzó sorosan kapcsolva 9 V-ra. Mekkora feszültség jut egy izzóra?", m: "4,5 V (a feszültség egyenlően oszlik meg)" },
      ],
      teszt: { cim: "Soros kapcsolás", kerdesek: [
        q("Soros kapcsolásban mi ugyanakkora mindenhol?", ["az áramerősség", "a feszültség", "az ellenállás", "a teljesítmény"], 0),
        q("Mekkora egy 10 Ω-os és egy 15 Ω-os soros eredője?", ["25 Ω", "6 Ω", "5 Ω", "150 Ω"], 0),
        q("Ha soros kapcsolásban egy izzó kiég, a többi …", ["kialszik", "tovább világít", "erősebben világít", "felrobban"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 37 */
    {
      n: 37, cim: "Ellenállások párhuzamos kapcsolása",
      tanterv: "Ellenállások kapcsolása",
      cel: ["felismerni a párhuzamos kapcsolást", "kiszámítani a párhuzamos kapcsolás eredő ellenállását és az ágáramokat"],
      szoveg: `## Párhuzamos kapcsolás

**Párhuzamosan** kapcsoljuk az ellenállásokat, ha a sarkaik **közös pontokhoz** csatlakoznak – az áram **több ágra** oszlik.

:::def Párhuzamos kapcsolás
- a **feszültség minden ágon ugyanakkora**: U = U₁ = U₂;
- az **áramok összeadódnak**: I = I₁ + I₂;
- az eredő ellenállás: **1/Rp = 1/R₁ + 1/R₂ + …**  (két ellenállásra: Rp = R₁ · R₂ / (R₁ + R₂))
:::

A párhuzamos eredő **kisebb a legkisebb** ellenállásnál is: minél több ágat nyitunk, annál könnyebben folyik az áram. Két egyforma R párhuzamosan: R/2.

A **lakásban** minden fogyasztó párhuzamosan van kapcsolva: mindegyik ugyanazt a 230 V-ot kapja, és egymástól függetlenül ki-be kapcsolhatók. Ha egy izzó kiég, a többi tovább világít.

:::figyelj Túlterhelés
Minden újabb bekapcsolt fogyasztó **növeli** a fővezetékben folyó áramot (I = I₁ + I₂ + …). Ha túl sok nagy fogyasztót kapcsolunk egy aljzatra (elosztóra), a vezeték túlmelegszik – ezt védi ki a biztosíték.
:::`,
      jegyezd: ["Párhuzamos kapcsolás: U ugyanaz, I = I₁ + I₂, 1/Rp = 1/R₁ + 1/R₂.", "A lakás fogyasztói párhuzamosan vannak kapcsolva."],
      kiserletezok: ["aramkor"],
      gyakorlo: ["parhuzamos"],
      kidolgozott: [{ cim: "két ág", feladat: "Egy 6 Ω-os és egy 3 Ω-os ellenállást párhuzamosan kapcsolunk 6 V-ra. Mekkorák az ágáramok, a főág árama és az eredő ellenállás?",
        megoldas: "I₁ = 6 / 6 = 1 A, I₂ = 6 / 3 = 2 A, I = 1 + 2 = **3 A**.\n\nRp = 6 · 3 / (6 + 3) = **2 Ω** (ellenőrzés: 6 V / 3 A = 2 Ω)." }],
      kiserletek: [{ cim: "Párhuzamos kapcsolás", kerdes: "Hogyan oszlik meg az áram párhuzamos kapcsolásban?", eszkozok: ["két izzó vagy ellenállás", "áramforrás", "ampermérő", "voltmérő", "vezetékek"],
        menet: ["Kapcsold párhuzamosan a két fogyasztót az áramforrásra.", "Mérd a feszültséget mindkét ágon.", "Mérd az áramot mindkét ágban és a főágban.", "Csavard ki az egyik izzót – mi történik a másikkal?"],
        figyeld: ["Hogyan aránylik a főág árama az ágáramokhoz?"],
        kovetkeztetes: "A feszültség az ágakon ugyanakkora, a főág árama az ágáramok összege. Egy fogyasztó kiesése nem szakítja meg a többit.", forras: TK8 + ", 65. o." }],
      feladatok: [
        { t: "Mekkora két 10 Ω-os ellenállás párhuzamos eredője?", m: "5 Ω" },
        { t: "Egy 12 Ω-os és egy 4 Ω-os ellenállás párhuzamosan 12 V-on. Mekkorák az ágáramok és a főág árama?", m: "1 A és 3 A; főág: 4 A (Rp = 3 Ω)" },
        { t: "Egy elosztóba egyszerre 2000 W-os vasalót és 1500 W-os vízforralót dugunk (230 V). Mekkora a közös áram?", m: "I = 2000/230 + 1500/230 ≈ 8,7 + 6,5 = 15,2 A – ez már túlterhelheti az aljzatot!" },
      ],
      teszt: { cim: "Párhuzamos kapcsolás", kerdesek: [
        q("Párhuzamos kapcsolásban mi ugyanakkora minden ágon?", ["a feszültség", "az áram", "az ellenállás", "semmi"], 0),
        q("Mekkora egy 6 Ω-os és egy 3 Ω-os párhuzamos eredője?", ["2 Ω", "9 Ω", "4,5 Ω", "18 Ω"], 0),
        q("Hogyan vannak kapcsolva a lakás fogyasztói?", ["párhuzamosan", "sorosan", "vegyesen", "sehogy"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 38 */
    {
      n: 38, cim: "Feladatmegoldás: kapcsolások; azonos áramforrások kapcsolása",
      tanterv: "Ellenállások kapcsolása. Azonos áramforrások kapcsolása (kísérletileg)",
      cel: ["gyakorolni a soros és párhuzamos kapcsolás számításait", "kísérletileg megvizsgálni azonos elemek soros és párhuzamos kapcsolását"],
      szoveg: `## Azonos áramforrások kapcsolása

Néha egy elem feszültsége kevés, vagy egy elem gyorsan kimerülne. Ilyenkor **több egyforma elemet** kapcsolunk össze (n darab, mindegyik E elektromotoros feszültségű, r belső ellenállású).

:::def Soros kapcsolás (az egyik + sarka a következő − sarkához)
**Es = n · E**   **rs = n · r**
Nagyobb feszültséget kapunk – így van a zseblámpában vagy a távirányítóban 2–3 ceruzaelem egymás után.
:::

:::def Párhuzamos kapcsolás (a + sarkok együtt, a − sarkok együtt)
**Ep = E**   **rp = r / n**
A feszültség nem nő, de az elemek **tovább bírják**, és nagyobb áram vehető ki.
:::

**Kísérlet:** 1, 2, 3 sorba kötött ceruzaelemmel a voltmérő 1,5 V, 3 V, 4,5 V-ot mutat, az izzó egyre erősebben világít. Párhuzamosan kötve a voltmérő mindig 1,5 V-ot mutat.

## Vegyes feladatok

Bonyolultabb kapcsolásnál **lépésenként** dolgozunk: először a párhuzamos (vagy soros) részeket helyettesítjük egy-egy eredővel, aztán a megmaradt egyszerűbb kapcsolást.`,
      jegyezd: ["n azonos elem sorosan: E·n, r·n; párhuzamosan: E, r/n."],
      kiserletezok: ["aramkor"],
      gyakorlo: ["soros", "parhuzamos", "teljes-aramkor"],
      kiserletek: [{ cim: "Elemek soros és párhuzamos kapcsolása", kerdes: "Hogyan változik a feszültség, ha több elemet kapcsolunk össze?", eszkozok: ["3 db ceruzaelem tartóval", "izzó foglalattal", "voltmérő", "vezetékek"],
        menet: ["Mérd meg egy elem feszültségét, majd kapcsolj sorba kettőt, hármat, és mérd újra.", "Kapcsold őket párhuzamosan (+ a +-hoz), és mérd meg a feszültséget.", "Figyeld mindegyik esetben az izzó fényét."],
        figyeld: ["Mikor nő a feszültség? Mikor világít erősebben az izzó?"],
        kovetkeztetes: "Sorosan kapcsolva a feszültségek összeadódnak; párhuzamosan a feszültség egy elemével egyenlő.", forras: TK8 + ", 67–68. o." }],
      kidolgozott: [{ cim: "vegyes kapcsolás", feladat: "Két 6 Ω-os ellenállás párhuzamosan van kapcsolva, és ezekkel sorosan egy 2 Ω-os. Mekkora az eredő? Mekkora áram folyik 10 V-on?",
        megoldas: "A párhuzamos rész: 6 · 6 / 12 = 3 Ω. Ezzel sorosan 2 Ω: Re = 3 + 2 = **5 Ω**.\n\nI = 10 / 5 = **2 A** (a két 6 Ω-os ágban 1–1 A)." }],
      feladatok: [
        { t: "Négy 1,5 V-os, 0,2 Ω belső ellenállású elemet sorba kapcsolunk. Mekkora az eredő elektromotoros feszültség és belső ellenállás?", m: "Es = 6 V; rs = 0,8 Ω" },
        { t: "Ugyanezt a négy elemet párhuzamosan kapcsoljuk. Mennyi lesz E és r?", m: "Ep = 1,5 V; rp = 0,05 Ω" },
        { t: "Egy 4 Ω-os ellenállással sorosan kapcsolunk két párhuzamos 12 Ω-ost. Mekkora az eredő?", m: "12 · 12 / 24 = 6 Ω; Re = 4 + 6 = 10 Ω" },
      ],
      teszt: { cim: "Kapcsolások, elemek", kerdesek: [
        q("Három 1,5 V-os elem sorosan:", ["4,5 V", "1,5 V", "0,5 V", "3 V"], 0),
        q("Három 1,5 V-os elem párhuzamosan:", ["1,5 V", "4,5 V", "0,5 V", "3 V"], 0),
        q("Mire jó az elemek párhuzamos kapcsolása?", ["tovább bírják, nagyobb áram vehető ki", "nagyobb feszültség", "kisebb áram", "semmire"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 39 */
    {
      n: 39, cim: "Az elektromos energia és teljesítmény",
      tanterv: "Elektromos energia és teljesítmény",
      cel: ["kiszámítani az elektromos energiát és teljesítményt", "átváltani kWh és J között"],
      szoveg: `## Az elektromos energia

Az áramforrás munkát végez a töltések mozgatásán; ezt az energiát a fogyasztó alakítja át fénnyé, hővé, mozgássá. Egy fogyasztó által Δt idő alatt felhasznált **elektromos energia**:

:::def Elektromos energia
**W = U · I · Δt**   [W]SI = J
Ohm törvényével: W = R · I² · Δt = U² · Δt / R
:::

## Az elektromos teljesítmény

:::def Elektromos teljesítmény
**P = W / Δt = U · I**   [P]SI = **W (watt)**
**1 W** annak a fogyasztónak a teljesítménye, amely 1 s alatt 1 J energiát használ fel.
:::

A háztartási gépeken fel van tüntetve a **névleges feszültség** és **teljesítmény** (pl. 230 V, 2000 W).

| Fogyasztó | LED-izzó | televízió | hűtő | porszívó | vasaló | vízforraló |
| P (kb.) | 10 W | 100 W | 150 W | 800 W | 2000 W | 2200 W |

## A kilowattóra

A villanyszámlán az energiát **kilowattórában** (kWh) mérik:
**1 kWh = 1000 W · 3600 s = 3 600 000 J = 3,6 MJ**
Egy 2 kW-os vasaló fél óra alatt 2 kW · 0,5 h = 1 kWh-t fogyaszt.`,
      jegyezd: ["W = U · I · Δt; P = U · I; [P] = W.", "1 kWh = 3,6 · 10⁶ J."],
      gyakorlo: ["el-teljesitmeny", "kwh"],
      kidolgozott: [{ cim: "a vízforraló", feladat: "Egy 230 V-os vízforralón 8 A áram folyik. Mekkora a teljesítménye? Mennyi energiát használ fel 3 perc alatt?",
        megoldas: "P = U · I = 230 · 8 = **1840 W**.\n\nW = P · Δt = 1840 · 180 = **331 200 J ≈ 331 kJ**." }],
      kiserletek: [{ cim: "Egy izzó teljesítményének meghatározása", kerdes: "Mekkora egy zseblámpaizzó teljesítménye?", eszkozok: ["zseblámpaizzó", "elem vagy tápegység", "ampermérő", "voltmérő", "vezetékek"],
        menet: ["Mérd meg az izzón átfolyó áramot és a sarkain levő feszültséget.", "Számold ki: P = U · I.", "Ismételd meg más feszültségen."],
        figyeld: ["Hogyan változik a teljesítmény és a fényerő a feszültséggel?"],
        kovetkeztetes: "A teljesítmény P = U · I; nagyobb feszültségen az izzó nagyobb teljesítménnyel, fényesebben világít.", forras: TK8 + ", 72. o." }],
      feladatok: [
        { t: "Egy 12 V-os autóizzón 4 A folyik. Mekkora a teljesítménye?", m: "P = 48 W" },
        { t: "Hány J 2,5 kWh?", m: "2,5 · 3,6 · 10⁶ = 9 · 10⁶ J = 9 MJ" },
        { t: "Egy 1500 W-os mosógép naponta 2 órát megy. Hány kWh-t fogyaszt egy 30 napos hónapban?", m: "1,5 kW · 2 h · 30 = 90 kWh" },
      ],
      teszt: { cim: "Elektromos energia, teljesítmény", kerdesek: [
        q("Mi a teljesítmény mértékegysége?", ["watt (W)", "joule (J)", "kWh", "volt (V)"], 0),
        q("Hogyan számoljuk az elektromos teljesítményt?", ["P = U · I", "P = U / I", "P = I / U", "P = U + I"], 0),
        q("Hány J 1 kWh?", ["3,6 · 10⁶ J", "1000 J", "3600 J", "3,6 J"], 0),
        q("Egy 100 W-os tévé 5 órát megy. Mennyit fogyaszt?", ["0,5 kWh", "500 kWh", "5 kWh", "20 kWh"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 40 */
    {
      n: 40, cim: "Joule törvénye; az olvadóbiztosíték",
      tanterv: "Joule törvénye. Az elektromos áram hatásai: hőhatás, kémiai hatás (elektrolízis)",
      cel: ["megfogalmazni Joule törvényét", "elmagyarázni a biztosíték működését", "megismerni az áram kémiai hatását, az elektrolízist"],
      szoveg: `## Az áram hőhatása

Az áramjárta vezető **felmelegszik**: a mozgó elektronok ütköznek a fém atomjaival, és átadják nekik energiájuk egy részét. Ez az áram **hőhatása**. Ezen működik a vasaló, a vízforraló, a hajszárító, a villanytűzhely, a régi izzólámpa.

:::def Joule törvénye
Egy R ellenállású vezetőben Δt idő alatt fejlődő hő:
**Q = R · I² · Δt**
A hő arányos az ellenállással, az idővel és **az áramerősség négyzetével**: kétszer akkora áram négyszer annyi hőt fejleszt.
:::

## Az olvadóbiztosíték

A **biztosíték** vékony, alacsony olvadáspontú huzal, amelyet **sorosan** kötnek az áramkörbe. Ha az áram túl erős lesz (túlterhelés, rövidzárlat), a huzal annyira felmelegszik, hogy **elolvad**, és megszakítja az áramkört – mielőtt a vezetékek túlmelegednének és tüzet okoznának. Ma a lakásokban **automata kismegszakítók** végzik ugyanezt; ezek visszakapcsolhatók.

:::figyelj Soha ne „javíts” biztosítékot drótdarabbal!
A vastagabb drót nem olvad el időben – a vezeték túlmelegedhet, tűz keletkezhet.
:::

## Az áram kémiai hatása: az elektrolízis

Ha sós vízbe (konyhasóoldatba) két **elektródot** merítünk, és áramforrásra kötjük őket, az elektródokon **buborékok** jelennek meg, a folyadék összetétele változik. Az áram **kémiai változást** idéz elő: ez az **elektrolízis**.

:::def Elektrolízis
Az **elektrolízis** az áram által az oldatban (vagy olvadékban) előidézett kémiai bomlás. Az áramot vezető oldat az **elektrolit**; benne a töltéshordozók az **ionok** (töltött atomok, atomcsoportok), amelyek az elektródokhoz vándorolnak.
:::

**Alkalmazások:** fémek bevonása (galvanizálás: nikkelezés, krómozás, aranyozás), fémek tisztítása (rézfinomítás), alumíniumgyártás, a gépkocsi-akkumulátor töltése.

Így az áram három hatása: **hőhatás**, **kémiai hatás** és **mágneses hatás** (42. óra).`,
      jegyezd: ["Joule törvénye: Q = R · I² · Δt.", "A biztosíték túl erős áramnál elolvad és megszakítja az áramkört.", "Az áram kémiai hatása: az elektrolízis (pl. galvanizálás)."],
      gyakorlo: ["joule", "el-teljesitmeny"],
      kidolgozott: [{ cim: "fűtőszál", feladat: "Egy 50 Ω-os fűtőszálon 2 A áram folyik 5 percig. Mennyi hő fejlődik?",
        megoldas: "Δt = 5 min = 300 s.\n\nQ = R · I² · Δt = 50 · 2² · 300 = 50 · 4 · 300 = **60 000 J = 60 kJ**." }],
      kiserletek: [
        { cim: "Joule törvényének ellenőrzése", kerdes: "Mitől függ az ellenálláson fejlődő hő?", eszkozok: ["fűtőszál (ellenálláshuzal) kis kaloriméterben vízzel", "hőmérő", "tápegység", "ampermérő", "stopper"],
          menet: ["Melegítsd a vizet a fűtőszállal ugyanannyi ideig kisebb, majd nagyobb áramerősséggel.", "Mérd a víz hőmérséklet-emelkedését."],
          figyeld: ["Kétszer akkora áramnál hányszor nagyobb a melegedés?"],
          kovetkeztetes: "Kétszer akkora áramnál kb. négyszer akkora a melegedés: a hő az áramerősség négyzetével arányos (Q = R · I² · Δt).", forras: TK8 + ", 70. o." },
        { cim: "A sóoldat elektrolízise", kerdes: "Hogyan hat az áram a sós vízre?", eszkozok: ["pohár víz konyhasóval", "két grafitelektród (ceruzabél)", "4,5 V-os laposelem", "vezetékek"],
          menet: ["Oldj sót a vízben, és merítsd bele a két ceruzabelet egymástól távol.", "Kösd őket a laposelem két sarkára. A folyadékhoz ne nyúlj!", "Figyeld az elektródokat néhány percig."],
          figyeld: ["Mi jelenik meg az elektródokon?"],
          kovetkeztetes: "Az elektródokon gázbuborékok fejlődnek: az áram kémiai változást okoz – **elektrolízis**.", forras: TK8 + ", 73. o." },
      ],
      feladatok: [
        { t: "Egy 20 Ω-os ellenálláson 3 A folyik 1 percig. Mennyi hő fejlődik?", m: "Q = 20 · 9 · 60 = 10 800 J" },
        { t: "Hányszorosára nő a fejlődő hő, ha az áramerősség a háromszorosára nő (R és Δt változatlan)?", m: "Kilencszeresére (I²)." },
        { t: "Sorold fel az elektromos áram három hatását egy-egy alkalmazással!", m: "hőhatás – vasaló; kémiai hatás – galvanizálás, akkumulátortöltés; mágneses hatás – elektromágnes, csengő." },
      ],
      teszt: { cim: "Joule törvénye, biztosíték, elektrolízis", kerdesek: [
        q("Melyik Joule törvénye?", ["Q = R · I² · Δt", "Q = m · c · Δt", "I = U / R", "P = U · I"], 0),
        q("Hogyan kötjük be a biztosítékot?", ["sorosan", "párhuzamosan", "az elem helyére", "nem kell bekötni"], 0),
        q("Mi történik az elektrolízisnél?", ["az áram kémiai változást okoz az oldatban", "az oldat felforr", "a víz megfagy", "semmi"], 0),
        q("Az áramerősség kétszeresére nő. A fejlődő hő …", ["négyszeresére nő", "kétszeresére nő", "nem változik", "felére csökken"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 41 */
    {
      n: 41, cim: "Feladatmegoldás: energia, teljesítmény; a villanyszámla (kWh)",
      tipus: "gyakorlás",
      tanterv: "Gyakorlás: elektromos energia és teljesítmény",
      szoveg: `## A villanyszámla

A villanyóra (fogyasztásmérő) a lakásban felhasznált energiát **kWh**-ban méri. A számla:

**fizetendő = fogyasztás (kWh) · egységár (lej/kWh)**

### Hogyan számold ki egy készülék fogyasztását?

1. Teljesítmény kW-ban: P (W) : 1000.
2. Üzemidő órában.
3. **W (kWh) = P (kW) · t (h)**.
4. Költség = W · egységár.

:::tudd Spórolj!
A legtöbbet a **nagy teljesítményű** és a **sokáig** működő készülékek fogyasztják (fűtés, vasaló, hűtő). Egy 10 W-os LED-izzó ugyanolyan fényes, mint egy régi 75 W-os izzólámpa – hétszer kevesebbet fogyaszt. A készenléti állapot (stand-by) is fogyaszt!
:::`,
      gyakorlo: ["kwh", "el-teljesitmeny", "joule"],
      feladatok: [
        { t: "Egy háztartás egy hónapban 180 kWh-t fogyaszt, az egységár 1,4 lej/kWh. Mennyi a számla?", m: "180 · 1,4 = 252 lej" },
        { t: "Egy 2 kW-os villanykályha naponta 4 órát működik. Hány kWh egy hét alatt? Mennyibe kerül 1,4 lej/kWh áron?", m: "2 · 4 · 7 = 56 kWh; 56 · 1,4 = 78,4 lej" },
        { t: "Hány órát világíthat egy 10 W-os LED-izzó 1 kWh energiából?", m: "1000 Wh : 10 W = 100 óra" },
        { t: "★ Egy 75 W-os izzót 10 W-os LED-re cserélünk, naponta 5 órát világít. Hány kWh-t takarítunk meg egy év (365 nap) alatt?", m: "(75 − 10) · 5 · 365 = 118 625 Wh ≈ 118,6 kWh" },
      ],
      teszt: { cim: "Villanyszámla", kerdesek: [
        q("Mit mér a villanyóra?", ["az elfogyasztott energiát (kWh)", "a teljesítményt (W)", "az áramot (A)", "a feszültséget (V)"], 0),
        q("Egy 500 W-os készülék 4 órát megy. Mennyit fogyaszt?", ["2 kWh", "2000 kWh", "125 kWh", "0,5 kWh"], 0),
        q("Melyik fogyaszt a legtöbbet egy óra alatt?", ["a 2000 W-os vasaló", "a 10 W-os LED", "a 100 W-os tévé", "a 150 W-os hűtő"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 42 */
    {
      n: 42, cim: "Az áram mágneses hatása; az elektromágnes",
      tanterv: "Az áram mágneses hatása. Az elektromágnes ereje",
      cel: ["kimutatni az áram mágneses hatását", "felsorolni, mitől függ az elektromágnes ereje"],
      szoveg: `## Oersted kísérlete

Ha egy iránytű fölé áramjárta vezetéket tartunk, a tű **elfordul**; ha megfordítjuk az áram irányát, a tű az ellenkező irányba fordul. Az áramjárta vezető körül **mágneses mező** van – ez az áram **mágneses hatása** (Hans Christian Oersted, 1820).

## A tekercs és az elektromágnes

Ha a vezetéket **tekercsbe** (sok menet egymás mellett) csévéljük, a mágneses hatás felerősödik: az áramjárta tekercs úgy viselkedik, mint egy **rúdmágnes**, van északi és déli pólusa.

:::def Az elektromágnes
Az **elektromágnes** áramjárta, **vasmagos tekercs**. A vasmag sokszorosára erősíti a mágneses hatást. Csak addig mágnes, amíg áram folyik benne.
:::

### Mitől függ az elektromágnes ereje?

Egy elektromágnes annál nagyobb erővel vonzza a vastárgyakat, minél:

- **nagyobb az áramerősség**;
- **több a menetszám**;
- **nagyobb a tekercs keresztmetszete**;
- és ha **van vasmagja** (vasmag nélkül sokkal gyengébb);
- az erő a távolsággal gyorsan **csökken**.

Az áram irányának megfordításakor a pólusok **felcserélődnek**.

:::tudd Előnyei az állandó mágnessel szemben
Az elektromágnes **ki-be kapcsolható**, az ereje **szabályozható**, a pólusai **megfordíthatók**.
:::`,
      jegyezd: ["Az áramjárta vezető körül mágneses mező van (Oersted).", "Elektromágnes: vasmagos tekercs; ereje nő az áramerősséggel, a menetszámmal, a vasmaggal."],
      magyarazat: "magnes",
      kiserletezok: ["iranytu", "magnesek"],
      kiserletek: [
        { cim: "Oersted kísérlete", kerdes: "Hat-e az áramjárta vezeték az iránytűre?", eszkozok: ["iránytű", "vezeték", "laposelem", "kapcsoló"],
          menet: ["Tartsd a vezetéket az iránytű fölé, a tűvel párhuzamosan.", "Zárd rövid időre az áramkört, figyeld a tűt.", "Fordítsd meg az elem bekötését, és ismételd meg."],
          figyeld: ["Mit csinál a tű? Mi változik az áram megfordításakor?"],
          kovetkeztetes: "A tű elfordul, az áram megfordításakor ellenkező irányba: az áramjárta vezeték körül **mágneses mező** van.", forras: TK8 + ", 81. o." },
        { cim: "Elektromágnes házilag", kerdes: "Mitől függ az elektromágnes ereje?", eszkozok: ["nagy vasszög", "kb. 1 m szigetelt vezeték", "laposelem", "gémkapcsok"],
          menet: ["Csévélj 20 menetet a szögre, kösd a végeit az elemre, és nézd meg, hány gémkapcsot emel fel.", "Csévélj rá még 20 menetet, és számold újra.", "Próbáld ki szög nélkül (csak a tekerccsel) is."],
          figyeld: ["Hogyan változik a felemelt gémkapcsok száma?"],
          kovetkeztetes: "Több menettel több gémkapcsot emel; vasmag nélkül sokkal gyengébb. Az áram kikapcsolásakor elengedi a kapcsokat.", forras: TK8 + ", 83–84. o." },
      ],
      feladatok: [
        { t: "Sorold fel, hogyan tehetünk erősebbé egy elektromágnest!", m: "Nagyobb áram, több menet, nagyobb keresztmetszet, vasmag." },
        { t: "Miben jobb az elektromágnes, mint az állandó mágnes?", m: "Ki-be kapcsolható, ereje szabályozható, pólusai megfordíthatók." },
        { t: "Mi történik egy elektromágnes pólusaival, ha megfordítjuk az áram irányát?", m: "Felcserélődnek (az északiból déli lesz és fordítva)." },
      ],
      teszt: { cim: "Az elektromágnes", kerdesek: [
        q("Ki fedezte fel az áram mágneses hatását?", ["Oersted", "Ohm", "Joule", "Volta"], 0),
        q("Mi erősíti legjobban az elektromágnest?", ["a vasmag", "a rézmag", "a műanyag mag", "a fa mag"], 0),
        q("Mikor mágnes az elektromágnes?", ["amikor áram folyik benne", "mindig", "soha", "csak ha meleg"], 0),
        q("A menetszám kétszeresére nő. Az elektromágnes ereje …", ["nő", "csökken", "nem változik", "megszűnik"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 43 */
    {
      n: 43, cim: "Az elektromágnes alkalmazásai; az elektromos motor (minőségi tárgyalás)",
      tanterv: "Elektromágnesek alkalmazásai (ajánlott kísérlet: a mágneses mező és az áram kölcsönhatása – a motor)",
      cel: ["megmagyarázni néhány elektromágneses eszköz működését", "minőségileg megérteni az elektromos motor működését"],
      szoveg: `## Az elektromágnes alkalmazásai

- **Emelőmágnes:** a hulladéktelepen vasat emel, kikapcsoláskor elengedi.
- **Elektromos csengő:** az elektromágnes magához rántja a kalapácsos lemezt, ezzel megszakítja a saját áramkörét; a lemez visszaugrik, az áramkör újra záródik – a kalapács gyorsan ütögeti a csengőt.
- **Relé:** kis áram (gyenge jel) elektromágnese kapcsol egy nagy áramú áramkört.
- **Hangszóró, fejhallgató:** a változó áram rezegteti a membránt.
- **Mágneses ajtózár**, mágnesvasút, MRI-készülék a kórházban.

## Az elektromos motor (minőségileg)

Ha **mágneses mezőben** levő vezetéken áram folyik, a vezetékre **erő hat** – a vezeték elmozdul. (Fordított irányú áramnál ellenkező irányba.)

Az **elektromos motorban** egy **áramjárta tekercs** forog egy (állandó vagy elektro-) mágnes pólusai között. A tekercs két oldalára ellentétes irányú erő hat, ez **forgatja**. Egy forgó érintkező (a **kommutátor**) minden félfordulatnál megfordítja az áram irányát, így a forgás folyamatos.

:::tudd Energiaátalakulás
Az elektromos motor **elektromos energiát mechanikai energiává** alakít. Van a hajszárítóban, a mosógépben, a ventilátorban, a villamosban, az elektromos autóban.
:::`,
      jegyezd: ["Mágneses mezőben az áramjárta vezetőre erő hat.", "Az elektromos motor az elektromos energiát mechanikai energiává alakítja."],
      magyarazat: "magnes",
      kiserletezok: ["magnesek"],
      kiserletek: [{ cim: "Hintázó vezeték", kerdes: "Hat-e a mágnes az áramjárta vezetékre?", eszkozok: ["patkómágnes", "könnyű vezetékdarab (alufólia-csík)", "laposelem", "kapcsoló"],
        menet: ["Lógasd az alufólia-csíkot a patkómágnes pólusai közé.", "Zárd rövid időre az áramkört.", "Fordítsd meg az áram irányát vagy a mágnest."],
        figyeld: ["Merre mozdul a csík?"],
        kovetkeztetes: "Az áramjárta csík kilendül a mágnes pólusai közül; az áram (vagy a mágnes) megfordításakor ellenkező irányba – ezen alapszik a **motor**." }],
      feladatok: [
        { t: "Írj három háztartási eszközt, amelyben elektromos motor van!", m: "Pl. hajszárító, mosógép, porszívó, ventilátor, mixer." },
        { t: "Milyen energiaátalakulás történik az elektromos motorban?", m: "Elektromos energia → mechanikai (mozgási) energia (és egy kevés hő)." },
        { t: "Hogyan működik az elektromos csengő? Mondd el saját szavaiddal!", m: "Az elektromágnes magához húzza a lemezt (a kalapács üt), ezzel megszakítja az áramot; a lemez visszaugrik, újra záródik az áramkör – ez gyorsan ismétlődik." },
      ],
      teszt: { cim: "Az elektromágnes alkalmazásai", kerdesek: [
        q("Milyen energiaátalakulás történik a motorban?", ["elektromos → mechanikai", "mechanikai → elektromos", "hő → elektromos", "fény → elektromos"], 0),
        q("Mi hat a mágneses mezőben levő áramjárta vezetőre?", ["erő", "semmi", "csak hő", "fény"], 0),
        q("Melyikben NINCS elektromágnes vagy motor?", ["a kalapácsban", "a csengőben", "a hajszárítóban", "a hangszóróban"], 0),
      ] },
    },
    /* ------------------------------------------------------------ 44 */
    {
      n: 44, cim: "Az elektromágneses indukció; a generátor (minőségi tárgyalás)",
      tanterv: "Ajánlott kísérlet: az elektromágneses indukció; az alternátor (minőségileg)",
      cel: ["kísérletileg megfigyelni az indukált áramot", "minőségileg megérteni a generátor (dinamó) működését"],
      szoveg: `## Áram mágnesből

Az áram mágneses mezőt kelt – fordítva is működik? Michael Faraday 1831-ben megmutatta, hogy igen.

Kössünk egy tekercset érzékeny ampermérőre (galvanométerre), és **mozgassunk** egy mágnest a tekercsbe, majd ki belőle:

- amíg a mágnes **mozog**, áram folyik; amikor **áll**, nem;
- **betoláskor és kihúzáskor** ellenkező irányú az áram;
- **gyorsabb mozgásnál** nagyobb az áram;
- ugyanez történik, ha a mágnes áll, és a **tekercset** mozgatjuk.

:::def Elektromágneses indukció
Ha egy tekercset átjáró mágneses mező **változik**, a tekercsben **áram keletkezik** (indukálódik). Ez az **elektromágneses indukció**, a keletkező áram az **indukált áram**.
:::

## A generátor (dinamó)

A **generátorban** egy mágnes (vagy tekercs) **forog**, így a tekercsekben folyamatosan változik a mágneses mező, és áram keletkezik. A forgatást végezheti a víz (vízerőmű), a gőz (hőerőmű, atomerőmű), a szél (szélerőmű), vagy a kerékpáros lába (dinamó).

:::tudd Energiaátalakulás
A generátor **mechanikai energiát elektromos energiává** alakít – épp fordítva, mint a motor. Az erőművek generátorai **váltakozó áramot** termelnek: a konnektorban az áram iránya másodpercenként 50-szer fordul meg (50 Hz).
:::`,
      jegyezd: ["Változó mágneses mező a tekercsben áramot indukál (Faraday, 1831).", "A generátor mechanikai energiát alakít elektromos energiává."],
      magyarazat: "magnes",
      kiserletezok: ["magnesek"],
      kiserletek: [{ cim: "Mágnes a tekercsben", kerdes: "Keletkezik-e áram, ha mágnest mozgatunk egy tekercsben?", eszkozok: ["sokmenetes tekercs", "érzékeny ampermérő (galvanométer) vagy multiméter mA állásban", "rúdmágnes"],
        menet: ["Kösd a tekercset a műszerre.", "Told be gyorsan a mágnest, hagyd bent, majd húzd ki.", "Ismételd meg lassabban, majd fordított pólussal."],
        figyeld: ["Mikor mozdul ki a műszer mutatója, és merre?"],
        kovetkeztetes: "Csak mozgás közben folyik áram; ki- és betoláskor ellentétes irányban; gyorsabb mozgásnál erősebben – **elektromágneses indukció**." }],
      feladatok: [
        { t: "Mikor keletkezik áram egy tekercsben, ha egy mágnes van a közelében?", m: "Ha a mágnes (vagy a tekercs) mozog, vagyis változik a tekercset átjáró mágneses mező." },
        { t: "Hasonlítsd össze a motort és a generátort: milyen energiaátalakulás történik bennük?", m: "Motor: elektromos → mechanikai. Generátor: mechanikai → elektromos." },
        { t: "Mi forgatja a generátort a) a vízerőműben; b) a szélerőműben; c) a kerékpár dinamójában?", m: "a) a lezúduló víz (turbina); b) a szél (lapátok); c) a kerék (a kerékpáros)." },
      ],
      teszt: { cim: "Indukció, generátor", kerdesek: [
        q("Ki fedezte fel az elektromágneses indukciót?", ["Faraday", "Oersted", "Ohm", "Joule"], 0),
        q("Mikor folyik indukált áram a tekercsben?", ["amikor a mágnes mozog", "amikor a mágnes áll", "mindig", "soha"], 0),
        q("Milyen energiaátalakulás történik a generátorban?", ["mechanikai → elektromos", "elektromos → mechanikai", "fény → hő", "kémiai → elektromos"], 0),
      ] },
    },
  ],
};
