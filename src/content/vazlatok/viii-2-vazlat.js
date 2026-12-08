/**
 * VIII. OSZTÁLY · II. MODUL – A TANÁRNŐ VÁZLATA (15–30. óra), SZÓ SZERINT
 * ------------------------------------------------------------------------
 * Forrás: „Fizika VIII. osztály – II. modul · Lediktálható vázlat · 15–30. óra” (a tanárnő PDF-je, 2026-11-25).
 * Egy forrásból készül a két változat:
 *   - diákvázlat (viii-diak.js): ami normál betűvel áll, a meghatározások, ábrák, táblázatok – ezt írják a füzetbe;
 *   - tanári vázlat (viii-tanari.js): minden, a „Neked – így magyarázd” részekkel és a dőlt, szürke megjegyzésekkel együtt.
 * Blokkok: d(…) = mindkettőben · t(…) = csak a tanári vázlatban.
 */
const d = s => ({ s, diak: true }), t = s => ({ s, diak: false });
const DEF = (cim, s) => d(`:::def ${cim}\n${s}\n:::`);
const NK = s => t(`:::tudd Neked – így magyarázd:\n${s}\n:::`);
const IT = s => t(`*${s}*`);
const FL = s => d(`:::jegyezd Feladatlap az órán\n${s}\n:::`);
const JO = s => d(`:::tudd ★ Jó tudni!\n${s}\n:::`);
const ORA = (cim, meta) => d(`## ${cim}\n\n*${meta}*`);

export const ABRAK8 = {
  reszecskek: `<svg viewBox="0 0 480 150" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" text-anchor="middle" style="max-width:480px">
  <g fill="#1f4e79">${[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4, 5].map(c => `<circle cx="${30 + c * 17}" cy="${25 + r * 17}" r="7.5"/>`).join("")).join("")}</g>
  <g fill="#1f4e79"><circle cx="190" cy="70" r="7.5"/><circle cx="205" cy="62" r="7.5"/><circle cx="220" cy="66" r="7.5"/><circle cx="236" cy="58" r="7.5"/><circle cx="250" cy="72" r="7.5"/><circle cx="196" cy="86" r="7.5"/><circle cx="212" cy="88" r="7.5"/><circle cx="230" cy="82" r="7.5"/><circle cx="246" cy="90" r="7.5"/><circle cx="262" cy="80" r="7.5"/><circle cx="178" cy="62" r="7.5"/></g>
  <g fill="#1f4e79"><circle cx="350" cy="30" r="7.5"/><circle cx="410" cy="45" r="7.5"/><circle cx="370" cy="80" r="7.5"/><circle cx="440" cy="85" r="7.5"/><circle cx="335" cy="95" r="7.5"/><circle cx="395" cy="105" r="7.5"/></g>
  <g fill="none" stroke="#333"><rect x="18" y="12" width="120" height="85"/><rect x="165" y="12" width="120" height="100"/><rect x="320" y="12" width="140" height="110"/></g>
  <g fill="#1f4e79" font-weight="700"><text x="78" y="118">szilárd</text><text x="225" y="128">folyékony</text><text x="390" y="138">gáz</text></g></svg>`,
  kolcsonhatas: `<svg viewBox="0 0 480 90" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14" text-anchor="middle" style="max-width:480px">
  <defs><marker id="nyil8" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="#1f4e79"/></marker></defs>
  <g stroke="#1f4e79" stroke-width="2.5" marker-end="url(#nyil8)"><line x1="38" y1="35" x2="12" y2="35"/><line x1="102" y1="35" x2="128" y2="35"/><line x1="198" y1="35" x2="172" y2="35"/><line x1="262" y1="35" x2="288" y2="35"/><line x1="374" y1="35" x2="392" y2="35"/><line x1="446" y1="35" x2="428" y2="35"/></g>
  <circle cx="55" cy="35" r="15" fill="#c0392b"/><circle cx="85" cy="35" r="15" fill="#c0392b"/><circle cx="215" cy="35" r="15" fill="#1f4e79"/><circle cx="245" cy="35" r="15" fill="#1f4e79"/><circle cx="358" cy="35" r="15" fill="#c0392b"/><circle cx="462" cy="35" r="15" fill="#1f4e79"/>
  <g fill="#fff" font-weight="700"><text x="55" y="40">+</text><text x="85" y="40">+</text><text x="215" y="40">−</text><text x="245" y="40">−</text><text x="358" y="40">+</text><text x="462" y="40">−</text></g>
  <g fill="#1f4e79" font-weight="700" font-size="12"><text x="70" y="78">taszítás</text><text x="230" y="78">taszítás</text><text x="410" y="78">vonzás</text></g></svg>`,
};

/** A 15–30. óra vázlata óránként (a tanmenet óraszámával kulcsolva). Az 1. és 2., 4. és 5. ábra a lecke ábráit használja. */
export const VAZLAT_VIII_2 = {
  15: [
    t(`:::def Hogyan használd?
Ami normál betűvel áll, azt a tanulók beírják a füzetbe. A **zöld keretes** meghatározásokat érdemes kiemelve íratni.
A *dőlt, szürke* sorok és a **kék keretes** „Neked – így magyarázd” részek csak neked szólnak: azt írják le röviden, mi az, és miért van úgy – ezt nem kell lediktálni. Ahol ábra van, a tanulók lerajzolják.
Minden óra címe alatt a **sárga sáv** mutatja, melyik feladatlap-feladatokat oldjátok meg az órán. Házi feladat nincs: otthoni munkának a projekt lépéskártyája számít.
:::`),
    ORA("15. óra – Halmazállapotok. Olvadás és fagyás", "8. hét · nov. 2–6 · tankönyv 24–29. o."),
    FL("1., 2., 3."),
    d("Az anyag három fő halmazállapota: **szilárd**, **folyékony** és **gáz**. (Negyedik: a **plazma**, pl. a Nap anyaga, a villám.)"),
    d("[[abra:reszecskek]]\n\n*1. ábra – A részecskék elrendeződése a három halmazállapotban*"),
    NK("A körök a részecskék. **Szilárd:** rendezetten, egymáshoz érve ülnek, csak helyben rezegnek – ezért van saját alakja és térfogata. **Folyékony:** ugyanilyen közel vannak, de elcsúsznak egymáson – ezért folyik és felveszi az edény alakját, de nem nyomható össze. **Gáz:** messze vannak egymástól és szabadon száguldanak – ezért kitölti az edényt és összenyomható. Hasonlat: katonák a díszszemlén / utasok a zsúfolt buszon / gyerekek az udvaron a szünetben."),
    d(`| | Szilárd | Folyékony | Gáz |
| alak | saját alakja van | felveszi az edény alakját | felveszi az edény alakját |
| térfogat | saját térfogata van | saját térfogata van | kitölti az edényt |
| összenyomható? | nem | gyakorlatilag nem | igen |
| részecskék | rendezettek (kristályrács), rezegnek | közel, de elgördülnek egymáson | távol, rendezetlenül mozognak |`),
    DEF("Meghatározás", "**Olvadás:** szilárd → folyékony átalakulás. **Fagyás** (dermedés): folyékony → szilárd átalakulás.\nA tiszta kristályos anyag egy jól meghatározott hőmérsékleten olvad: ez az **olvadáspont**. Ugyanazon a hőmérsékleten fagy is meg."),
    d(`- Olvadás közben a hőmérséklet **nem változik**, pedig az anyag hőt vesz fel (lásd a kísérletet).
- A felvett hő a kristályrács lebontására fordítódik.
- Olvadáspontok: jég 0 °C, higany −39 °C, ólom 327 °C, alumínium 660 °C, vas 1535 °C.`),
    NK("Miért nem nő olvadás közben a hőmérséklet? Melegítéskor a részecskék egyre hevesebben rezegnek, és az olvadásponton kiszakadnak a rácsból. Amíg az egész rács szét nem esik, a felvett hő erre megy el, nem a részecskék gyorsítására – ezért áll a hőmérő 0 °C-on."),
    d("### Kísérlet – a jég olvadása\n\nZúzott jeget pohárba teszünk, hőmérőt dugunk bele, és percenként leolvassuk. Amíg van jég a pohárban, a hőmérő végig 0 °C-ot mutat."),
    d("### A víz rendhagyó viselkedése\n\nA víz fagyáskor **kitágul** (kb. 9%-kal): a jég sűrűsége kisebb, ezért a jég úszik a vízen. Télen a tavak felszínén jégréteg képződik, alatta a víz 4 °C-os marad, így élnek túl a halak. A megfagyó víz szétrepeszti az üveget és a sziklákat."),
    d(`### Mitől függ az olvadáspont?

- az anyag fajtájától;
- az oldott anyagtól: a sós víz kisebb hőmérsékleten fagy meg (ezért szórnak sót télen az utakra);
- a nyomástól: nagy nyomáson a jég olvadáspontja kissé csökken (korcsolya, a jégkockán átvágó cérnaszál).`),
    NK("A jégben a vízmolekulák laza, sok üres helyet hagyó rácsba rendeződnek – ezért nagyobb a jég térfogata és kisebb a sűrűsége, mint a vízé. A cérnás kísérletben (tk. 5. kísérlet) a cérna alatt a nagy nyomás miatt a jég megolvad, a cérna lejjebb csúszik, fölötte a víz újra megfagy – a jégkocka egyben marad."),
    DEF("Szublimáció", "**Szublimáció:** szilárd → gáz közvetlenül (naftalin, jód, szárazjég).\n**Deszublimáció:** gáz → szilárd közvetlenül (dér, jégvirág az ablakon)."),
  ],
  16: [
    ORA("16. óra – Az olvadáshő (rejtett hő)", "8. hét · nov. 2–6 · tankönyv 31–32. o."),
    FL("4., 5. (gyorsabbaknak: ★6.)"),
    d("A megolvadó jég hőt vesz fel, mégsem melegszik. Ezt a hőt „rejtett” (látens) hőnek nevezte el Joseph Black (1761). A megfagyó víz **ugyanennyi** hőt ad le a környezetének."),
    DEF("Meghatározás", "A **fajlagos olvadáshő** (λ) megmutatja, mennyi hő szükséges **1 kg** olvadásponton levő szilárd anyag megolvasztásához."),
    NK("Miért Q = m · λ? Kétszer annyi jéghez kétszer annyi hő kell, tehát a hő arányos a tömeggel; λ az anyagra jellemző szám. A nagyságát így érzékeltetheted: 330 000 J-lal 1 kg vizet kb. 79 °C-kal lehetne felmelegíteni – ezért olvad lassan a hó tavasszal. Segítség a tanulóknak: **c** kell, ha a hőmérséklet változik; **λ**, ha a halmazállapot."),
    d("**Q = m · λ    λ = Q / m    [λ] = J/kg**"),
    d(`| Anyag | jég | ólom | alumínium | vas | réz |
| λ (J/kg) | 3,3 · 10⁵ | 0,25 · 10⁵ | 3,8 · 10⁵ | 2,7 · 10⁵ | 1,8 · 10⁵ |`),
    d("*Jelentése:* a jég fajlagos olvadáshője 330 000 J/kg: 1 kg 0 °C-os jég megolvasztásához 330 kJ hő kell, és 1 kg 0 °C-os víz megfagyásakor 330 kJ hő szabadul fel."),
    d("### Kidolgozott feladat\n\nMennyi hő szükséges 500 g 0 °C-os jég megolvasztásához?\n\nm = 0,5 kg; λ = 330 000 J/kg. Q = m · λ = 0,5 · 330 000 = **165 000 J = 165 kJ**."),
    IT("Az olvadáspontra hozott anyagnál két lépés van: előbb melegítés az olvadáspontig (Q₁ = m · c · Δt), aztán olvasztás (Q₂ = m · λ). Ezt a 18. órán, a melegítési görbénél kapcsoljuk össze."),
  ],
  17: [
    ORA("17. óra – Párolgás, forrás, lecsapódás", "9. hét · nov. 9–13 · tankönyv 27. o., munkafüzet 36–41. o."),
    FL("7., 8., 9."),
    DEF("Meghatározás", "**Párolgás:** folyékony → gáz átalakulás, amely a folyadék **felszínén**, **bármilyen hőmérsékleten** végbemegy. Ellentéte a **lecsapódás** (kondenzáció): gáz → folyékony."),
    d(`### Mitől függ a párolgás sebessége?

- a hőmérséklettől: melegben gyorsabb;
- a felszín nagyságától: tányérból gyorsabban párolog, mint pohárból;
- a légmozgástól: szélben gyorsabban szárad a ruha;
- az anyag fajtájától: az alkohol, a kölnivíz gyorsabban párolog, mint a víz.

A párolgás **hűt**: a párolgó részecskék hőt visznek el. Ezért fázunk a vízből kilépve, ezért hűt az izzadás, és ezért hűsít a fújás a forró levesen.`),
    NK("Miért hűt? A folyadék részecskéi különböző sebességűek, és a felszínről mindig a leggyorsabbak szöknek ki. A maradék így átlagosan lassabb, vagyis hidegebb – mintha a legmagasabbak kimennének az osztályból: csökken az átlagmagasság."),
    DEF("Meghatározás", "**Forrás:** az a párolgás, amely a folyadék **teljes tömegében** megy végbe (buborékok keletkeznek benne), egy meghatározott hőmérsékleten: a **forrásponton**."),
    d(`- Forrás közben a hőmérséklet **nem változik**.
- A forráspont függ a külső nyomástól: magas hegyen (kisebb nyomás) a víz 100 °C alatt forr, a kuktában (nagyobb nyomás) 100 °C fölött, ezért gyorsabban fő meg benne az étel.
- Forráspontok normál nyomáson: víz 100 °C, alkohol 78 °C, éter 35 °C, higany 357 °C.`),
    NK("Forráskor a víz belsejében gőzbuborékok keletkeznek. Egy buborék csak akkor marad meg, ha a benne levő gőz akkora nyomással nyom kifelé, mint a külső légnyomás – kisebb külső nyomáshoz (hegyen) kisebb hőmérséklet is elég, nagyobbhoz (kukta) nagyobb kell. A fazék fölötti fehér „gőz” valójában már lecsapódott vízcsepp: a vízgőz láthatatlan."),
    d("### Kísérlet\n\nA) Melegítsünk vizet teafőzőben, és tartsunk hideg fedőt a gőz fölé: a fedőn vízcseppek jelennek meg (lecsapódás). B) Jelöljük filctollal a víz szintjét egy pohárban, és hagyjuk napos helyen néhány órát: a vízszint csökken (párolgás).\n\nA természetben: a víz körforgása – a tengerek vize párolog, a pára a hideg magasban lecsapódik (felhő), majd eső vagy hó formájában visszahull."),
  ],
  18: [
    ORA("18. óra – A párolgáshő. A víz melegítési görbéje", "9. hét · nov. 9–13 · tankönyv 32. o."),
    FL("10., 11., 12."),
    DEF("Meghatározás", "A **fajlagos párolgáshő** (λp) megmutatja, mennyi hő szükséges **1 kg** forrásponton levő folyadék elpárologtatásához."),
    d("**Q = m · λp    [λp] = J/kg**\n\nA víz fajlagos párolgáshője 2 260 000 J/kg (2260 kJ/kg) – közel hétszer annyi, mint a jég olvadáshője. Lecsapódáskor ugyanennyi hő szabadul fel: ezért éget csúnyábban a gőz, mint a forró víz."),
    d("[[abra:gorbe]]\n\n*2. ábra – A −20 °C-os jég melegítése gőzzé (hőmérséklet–idő grafikon)*"),
    d(`- A ferde szakaszokon a hőmérséklet nő: Q = m · c · Δt.
- A vízszintes szakaszokon halmazállapot-változás történik, a hőmérséklet állandó: Q = m · λ.
- A forrás szakasza sokkal hosszabb, mert a párolgáshő nagy.`),
    NK("Hogyan olvasd a grafikont: egyenletesen melegítünk, tehát minden percben ugyanannyi hőt adunk. A ferde szakaszokon a hő a részecskéket gyorsítja, nő a hőmérséklet. A vízszinteseken a hő a részecskék közti kötések bontására megy, a hőmérséklet áll. A párolgáshő kb. 7-szer nagyobb, mert párolgáskor a részecskéknek teljesen el kell szakadniuk egymástól, olvadáskor csak „meglazulnak”. Ezért éget jobban a gőz: lecsapódáskor ezt a nagy hőt is leadja a bőrünknek."),
    d("### Kidolgozott feladat\n\nMennyi hő kell 2 kg 0 °C-os jég megolvasztásához és a víz 100 °C-ra melegítéséhez? (λ = 330 000 J/kg, cvíz = 4200 J/(kg·°C))\n\nQ₁ = m · λ = 2 · 330 000 = 660 000 J. Q₂ = m · c · Δt = 2 · 4200 · 100 = 840 000 J. Q = Q₁ + Q₂ = **1 500 000 J = 1,5 MJ**."),
  ],
  19: [
    ORA("19. óra – Fűtőanyagok. A hőerőgépek", "10. hét · nov. 16–20 · tankönyv 34–35. o., munkafüzet 43–45. o."),
    FL("13., 14., 15."),
    d("Hőt legtöbbször **fűtőanyag** elégetésével állítunk elő. Fűtőanyagok: szilárd (fa, szén), folyékony (benzin, motorin, petróleum), gáznemű (földgáz, metán, hidrogén)."),
    DEF("Meghatározás", "A **fűtőérték** (q) megmutatja, mennyi hő szabadul fel **1 kg** fűtőanyag tökéletes elégetésekor."),
    d(`**Q = m · q    [q] = J/kg**

| Fűtőanyag | fa | szén | alkohol | benzin | motorin | földgáz |
| q (MJ/kg) | ≈ 15 | ≈ 29 | ≈ 27 | 46 | 42 | ≈ 50 |`),
    IT("A tankönyv táblázata kJ/kg-ban, kissé eltérő értékekkel közli (pl. alkohol 23 855, fa 16 470 kJ/kg) – feladatoknál mindig a feladatban megadott értéket használjuk."),
    d("### Kidolgozott feladat\n\nMennyi hő szabadul fel 3 kg bükkfa elégetésekor (q = 15 MJ/kg)? Q = m · q = 3 · 15 = **45 MJ**."),
    DEF("Meghatározás", "A **hőerőgép** a fűtőanyag elégetésekor felszabaduló hő egy részét **mechanikai munkává** alakítja."),
    d(`- Külső égésű: gőzgép (James Watt, 1769) – a tűz a hengeren kívül ég, a gőz mozgatja a dugattyút.
- Belső égésű: benzin- és dízelmotor – az üzemanyag a hengerben ég el.
- A négyütemű motor ütemei: 1) szívás, 2) sűrítés, 3) gyújtás – munkaütem, 4) kipufogás. Csak a 3. ütemben végez hasznos munkát.
- A dízelmotorban nincs gyújtógyertya: a sűrítéskor felmelegedő levegőben az üzemanyag magától meggyullad.`),
    NK("A négyütemű motort érdemes a táblára rajzolni: henger, benne dugattyú, felül két szelep és a gyertya. Csak a 3. ütemben nyomja a forró gáz a dugattyút, a másik hármon a lendkerék viszi át a motort. A dízelben a levegő azért forrósodik fel, mert összenyomáskor munkát végzünk rajta (mint a biciklipumpánál). Ha szóba kerül: a nedves fa azért fűt rosszabbul, mert a hő egy része a benne levő víz elpárologtatására megy el."),
    d("A hőnek csak egy része (kb. 25–40%) alakul munkává, a többi a kipufogógázzal és a hűtővízzel távozik."),
  ],
  20: [
    ORA("20. óra – Feladatmegoldás: halmazállapot-változások", "10. hét · nov. 16–20"),
    FL("Ismétlő feladatlap: Halmazállapot-változások (I. Megismerés, II. Megértés, III. Alkalmazás)"),
    d("A számolási feladatok megoldási sorrendje: 1) adatok kiírása, mértékegységek átváltása (g → kg, kJ → J); 2) melyik folyamat? melegítés → Q = m·c·Δt, olvadás/fagyás → Q = m·λ, párolgás/lecsapódás → Q = m·λp, égés → Q = m·q; 3) behelyettesítés; 4) válasz mértékegységgel."),
  ],
  21: [
    ORA("21. óra – Az elektromos töltés. Elektromozás dörzsöléssel", "11. hét · nov. 23–27 · tankönyv 40–43. o."),
    FL("16., 17., 18."),
    d("Már az ókori görögök (Thalész) megfigyelték, hogy a megdörzsölt borostyán (görögül *élektron*) magához vonzza a könnyű tárgyakat."),
    d(`### Az atom felépítése (ismétlés)

- Az **atommag** pozitív töltésű **protonokból** és semleges **neutronokból** áll.
- Az atommag körül negatív töltésű **elektronok** mozognak.
- A semleges atomban az elektronok száma egyenlő a protonok számával.`),
    DEF("Meghatározás", "Az **elektromos töltés** (q vagy Q) megmutatja, mennyi egy test elektronfeleslege vagy elektronhiánya. Mértékegysége a **coulomb** (C).\nA legkisebb töltés az **elemi töltés**, az elektron (illetve a proton) töltésének nagysága: e = 1,6 · 10⁻¹⁹ C."),
    d("**q = n · e**\n\nMinden test töltése az elemi töltés egész számú többszöröse (n = a többlet- vagy hiányzó elektronok száma). Kis töltések: 1 μC = 10⁻⁶ C, 1 nC = 10⁻⁹ C."),
    d(`### Elektromozás dörzsöléssel

Dörzsöléskor **elektronok mennek át** az egyik testről a másikra (protonok soha!).

- Az **elektront felvevő** test **negatív** lesz (műanyag vonalzó gyapjúval dörzsölve).
- Az **elektront leadó** test **pozitív** lesz (üvegrúd selyemmel dörzsölve).
- A két test ugyanakkora, de ellentétes előjelű töltést kap.`),
    NK("Dörzsöléskor nem keletkezik töltés, csak szétválik: a lazán kötött külső elektronok átmennek az egyik testről a másikra. A protonok az atommagban erősen kötöttek, sosem vándorolnak – a pozitív test tehát elektront veszített, nem protont kapott. A táblán: rajzold fel a két testet előtte ugyanannyi + és − jellel, utána az egyiken több −, a másikon kevesebb."),
    d("*Példa:* egy test 1000 elektront veszített. Töltése q = +1000 · 1,6 · 10⁻¹⁹ C = +1,6 · 10⁻¹⁶ C."),
  ],
  22: [
    ORA("22. óra – Töltött testek kölcsönhatása. Coulomb törvénye", "11. hét · nov. 23–27 · tankönyv 42–46. o."),
    FL("19., 20."),
    DEF("Meghatározás", "**Az azonos előjelű töltések taszítják, a különböző előjelűek vonzzák egymást.** A töltött test a semleges testet is vonzza."),
    d("[[abra:kolcsonhatas]]\n\n*3. ábra – Töltött testek kölcsönhatása*"),
    NK("A két nyíl mindig egyforma hosszú, akkor is, ha a töltések különbözők: ez a hatás–ellenhatás (Newton III., VII. osztály). A töltött test a semleges papírt is vonzza, mert a papírban a töltések kicsit eltolódnak: a közelebbi oldalra az ellentétes töltés kerül, és a közelebbi vonzás erősebb, mint a távolabbi taszítás."),
    d(`### Coulomb törvénye (1785)

Két pontszerű töltés között ható erő egyenesen arányos a töltések nagyságával, és fordítottan arányos a köztük levő távolság négyzetével:

**F = k · |q₁ · q₂| / r²    k = 9 · 10⁹ N·m²/C²**

- Ha a távolság 2-szeresére nő, az erő 4-szer kisebb; ha 3-szorosára nő, 9-szer kisebb.
- Ha az egyik töltés 2-szeresére nő, az erő is 2-szeresére nő.
- Az erő a két töltést összekötő egyenes mentén hat (hatás–ellenhatás: ugyanakkora mindkét testre).`),
    NK("A képlet hasonlít Newton gravitációs törvényéhez, csak itt taszítás is van. Elég, ha a tanulók az arányokat értik (2-szer messzebb → negyed akkora erő). A számolásnál a tízes hatványok: 10⁻⁶ · 10⁻⁶ = 10⁻¹² (a kitevők összeadódnak), 9 · 10⁹ · 10⁻¹² = 9 · 10⁻³."),
    d("### Kidolgozott feladat\n\nKét 1 μC-os töltés 3 m-re van egymástól. Mekkora erővel taszítják egymást?\n\nF = 9 · 10⁹ · (10⁻⁶ · 10⁻⁶) / 3² = 9 · 10⁹ · 10⁻¹² / 9 = 10⁻³ N = **0,001 N**."),
    IT("Coulomb törvényénél a számolást a feladatlapon kerek számokkal tartjuk; a tízes hatványokat lépésenként érdemes a táblán végigvezetni."),
  ],
  23: [
    ORA("23. óra – Vezetők és szigetelők. Érintés, megosztás. Az elektroszkóp", "12. hét · nov. 30 – dec. 4 (nov. 30., dec. 1. szünnap) · tankönyv 43–44. o."),
    FL("21., 22."),
    DEF("Meghatározás", "**Vezetők**: olyan anyagok, amelyekben szabadon mozgó töltéshordozók (fémekben szabad elektronok) vannak, ezért a töltés „átfolyhat” rajtuk. Pl. fémek, grafit, sós víz, emberi test.\n**Szigetelők**: bennük nincsenek szabad töltéshordozók. Pl. műanyag, üveg, porcelán, száraz fa, gumi, desztillált víz, levegő."),
    d("A kézben tartott fém dörzsöléssel nem elektromozható, mert a töltés a testünkön át a földbe távozik. Szigetelő nyélre szerelve a fém is feltölthető."),
    NK("A fémekben a legkülső elektronok nem tartoznak egy atomhoz, szabadon vándorolnak („elektronfelhő”) – ezért a töltés szétfut, és a testünkön át a földbe távozik. A szigetelőben az elektronok kötve maradnak, a töltés ott marad, ahol keletkezett. A desztillált víz szigetel, a csapvíz az oldott sók miatt vezet – ezért veszélyes vizes kézzel konnektorhoz nyúlni."),
    d(`### Az elektromozás három módja

- **dörzsöléssel** – elektronátadás a két test között;
- **érintéssel** – a töltött test érintésekor töltés megy át a semleges vezetőre, és ugyanolyan előjelűre töltődik;
- **megosztással** (influencia) – a töltött testet csak közelítjük: a vezetőben a szabad elektronok átrendeződnek, a közeli végén ellentétes, a távolin azonos előjelű töltés jelenik meg. Ha eltávolítjuk, visszaáll a semleges állapot.`),
    d("[[abra:elektroszkop]]\n\nHa a gömb töltést kap, a két lemezke azonos előjelű töltése miatt taszítják egymást, és szétnyílnak. Minél nagyobb a töltés, annál jobban.\n\n*4. ábra – Az elektroszkóp*"),
    DEF("Meghatározás", "Az **elektroszkóp** a töltés kimutatására szolgáló eszköz."),
    NK("A gömb, a rúd és a lemezkék vezetők, hogy a töltés eljusson a lemezkékig; a dugó szigetel, hogy ne távozzon. **Érintéskor** a lemezkék azonos töltést kapnak, taszítják egymást, és nyitva maradnak. **Megosztáskor** (csak közelítünk) töltés nem megy át: a negatív rúd lefelé taszítja a gömb szabad elektronjait, a lemezkék negatívak lesznek és szétnyílnak; a rudat elvéve az elektronok visszarendeződnek, a lemezkék összecsukódnak."),
    d("Ha az elektroszkópot **földeljük** (vezetővel összekötjük a földdel), a töltése a földbe távozik, a lemezkék összecsukódnak."),
  ],
  24: [
    ORA("24. óra – A villám. Az elektromos áram", "12. hét · nov. 30 – dec. 4 · tankönyv 46–48. o."),
    FL("23."),
    d("A viharfelhő részei súrlódás közben elektromos töltésre tesznek szert (alul többnyire negatív). Ha a felhő és a föld (vagy két felhő) között elég nagy a töltéskülönbség, a levegőben hatalmas szikra keletkezik: ez a **villám**, hanghatása a **dörgés**."),
    NK("A felhőben a feláramló levegő jégszemeket és vízcseppeket sodor, amelyek dörzsölődnek – mint a lufi a hajon. A negatív felhőalj megosztással pozitívvá teszi a földet, főleg a magas, hegyes tárgyakat; ha a töltéskülönbség elég nagy, a levegő átüt. A levegő kb. 30 000 °C-ra hevül és hirtelen kitágul – ez a dörgés. Villanás és dörgés között 3 s kb. 1 km távolság."),
    d(`### Védekezés villámlás ellen

- A **villámhárító** (Benjamin Franklin) hegyes fémrúd, amely vastag vezetékkel a földhöz kapcsolódik: a villám rajta keresztül ártalmatlanul a földbe jut.
- Viharban ne állj magányos fa alá, ne tarts magasba hegyes fémtárgyat (esernyő, horgászbot), húzódj épületbe.
- Az autó belseje biztonságos, mert a fém karosszéria Faraday-kalitkaként védi az utasokat.`),
    DEF("Meghatározás", "Az **elektromos áram** a töltéshordozók **rendezett mozgása**. Fémekben a szabad elektronok rendezett mozgása."),
    NK("A fémben az elektronok amúgy is össze-vissza mozognak (hőmozgás). Áramról akkor beszélünk, ha közben egy irányba is sodródnak, mint a víz a folyóban. A villám nagyon rövid, nagyon erős áram; tartós áramhoz áramforrás kell, amely a töltéseket újra és újra mozgatja."),
    d("A villám rövid ideig tartó, nagyon erős áram. Tartósan áramot **áramforrás** (elem, akkumulátor, generátor) segítségével tarthatunk fenn."),
    IT("Kísérletezz (munkafüzet 57. o.): fénytünemények sötétben – megdörzsölt vonalzó, gyapjúpulóver levétele."),
  ],
  25: [
    ORA("25. óra – Az egyszerű áramkör. Áramforrások", "13. hét · dec. 7–11 · tankönyv 53–55. o."),
    FL("24."),
    DEF("Meghatározás", "Az **egyszerű áramkör** részei: **áramforrás** (elem), **fogyasztó** (izzó, motor), **kapcsoló** és **összekötő vezetékek**."),
    d("Az izzó csak **zárt** áramkörben világít. Nyitott kapcsolónál nem folyik áram."),
    d("[[abra:jelek]]\n\n*5. ábra – Az áramköri elemek jelölése (kapcsolási rajz)*"),
    NK("Az elem jelében a hosszabb, vékonyabb vonal a + sarok, a rövidebb, vastagabb a −. Az izzó X-e az izzószálra emlékeztet. A jelek azért egyezményesek, hogy a rajzot mindenki ugyanúgy értse; a vezetékeket egyenesen, derékszögben rajzoljuk. Érdemes közösen lerajzolni egy szétszedett zseblámpa kapcsolási rajzát."),
    d("A **kapcsolási rajzon** az elemeket egyezményes jelekkel ábrázoljuk, a vezetékeket egyenes vonalakkal, derékszögben."),
    DEF("Meghatározás", "Az áram egyezményes iránya a külső áramkörben az áramforrás **pozitív** sarkától a **negatív** felé mutat. (Az elektronok ezzel ellentétesen mozognak.)"),
    NK("Az irányt Franklin idejében választották, amikor még nem tudták, mi mozog a vezetékben. Később kiderült, hogy az elektronok épp fordítva haladnak, de a megállapodás megmaradt."),
    d(`### Áramforrások

- galvánelemek és akkumulátorok: kémiai energia → elektromos energia;
- dinamók, generátorok: mechanikai energia → elektromos energia;
- napelemek: fényenergia → elektromos energia.

Az első elemet Alessandro Volta készítette (1799). Elem házilag is készíthető: egy citromba szúrt réz- és cinklemez kb. 1 V-ot ad.`),
  ],
  26: [
    ORA("26. óra – Az elektromotoros feszültség és a feszültség", "13. hét · dec. 7–11 · tankönyv 56–57. o."),
    FL("26."),
    d("Az áramforrás úgy működik, mint egy szivattyú: munkát végez, hogy a töltéseket körbe mozgassa az áramkörben."),
    DEF("Meghatározás", "Az áramforrás **elektromotoros feszültsége** (E) az áramforrás által a töltés mozgatására végzett munka és a szállított töltés hányadosa."),
    d("**E = W / q    [E] = V (volt)    1 V = 1 J / 1 C**"),
    DEF("Meghatározás", "Két pont közötti **feszültség** (U) megmutatja, mennyi munkát végez az elektromos tér, amíg 1 C töltést az egyik pontból a másikba szállít."),
    d("**U = W / q**"),
    NK("Hasonlat: vízkör szivattyúval. Az elem a szivattyú, amely „felemeli” a töltéseket; az izzón átfolyva leadják az energiájukat (fény, hő), mint a víz a vízikeréken. A feszültség a „szintkülönbség”: mennyi energiát kap, illetve ad le 1 C töltés. 1,5 V azt jelenti, hogy minden coulomb 1,5 J energiát kap. A voltmérő két pontot hasonlít össze, ezért kötjük párhuzamosan."),
    d(`A feszültség mértékegységét Alessandro Volta tiszteletére nevezték el. A feszültséget **voltmérővel** mérjük, amelyet a mérendő áramköri résszel **párhuzamosan** kapcsolunk.

| Áramforrás | Feszültség |
| ceruzaelem (AA, AAA) | 1,5 V |
| laposelem | 4,5 V |
| autó akkumulátora | 12 V |
| hálózati konnektor | 230 V |
| villám | akár 10⁸–10⁹ V |`),
    d("### Kidolgozott feladat\n\nEgy elem 1,5 V elektromotoros feszültségű. Mennyi munkát végez, amíg 2 C töltést mozgat körbe? W = E · q = 1,5 · 2 = **3 J**."),
  ],
  27: [
    ORA("27. óra – Az elektromos áram erőssége", "14. hét · dec. 14–18 · tankönyv 57. o."),
    FL("25."),
    DEF("Meghatározás", "Az **áramerősség** (I) megmutatja, mennyi töltés halad át a vezető keresztmetszetén egységnyi idő alatt."),
    d("**I = q / Δt    [I] = A (amper)    1 A = 1 C / 1 s**"),
    NK("Hasonlat: a folyó vízhozama – hány liter víz folyik át másodpercenként a híd alatt; itt: hány coulomb a vezeték keresztmetszetén. Az ampermérőn ugyanannak az áramnak kell átfolynia, amit mérünk, ezért sorosan kötjük, mint a csőbe épített vízórát. Közvetlenül az elem sarkaira kötni rövidzár – tönkremegy!"),
    d("Kisebb egységek: 1 mA (milliamper) = 0,001 A. Az áramerősséget **ampermérővel** mérjük, amelyet **sorosan** kapcsolunk az áramkörbe."),
    d(`### Kidolgozott feladatok

a) Egy vezető keresztmetszetén 5 s alatt 0,5 C töltés halad át. I = 0,5 / 5 = 0,1 A = **100 mA**.

b) Mennyi töltés halad át 10 s alatt 2 A erősségű áramnál? q = I · Δt = 2 · 10 = **20 C**.

c) Egy villám 0,002 s-ig tart, és 40 C töltést szállít. I = 40 / 0,002 = **20 000 A**.`),
    JO("Az elektronok a vezetékben nagyon lassan, kb. 1 cm/s sebességgel haladnak – mégis a kapcsoló felkattintásakor az izzó azonnal világít, mert a „lökés” közel fénysebességgel terjed végig a vezetékben."),
  ],
  28: [
    ORA("28. óra – Áramerősség és feszültség mérése (laborgyakorlat)", "14. hét · dec. 14–18 · tankönyv 58–59. o."),
    FL("– (laborgyakorlat)"),
    d(`| | Ampermérő | Voltmérő |
| mit mér? | áramerősséget (A) | feszültséget (V) |
| hogyan kötjük? | **sorosan** a fogyasztóval | **párhuzamosan** a fogyasztóval |
| figyelem! | soha ne kösd közvetlenül az elem sarkaira! | az elem sarkaira kötve E-t mutatja |`),
    d("### 1. kísérlet\n\nKapcsoljunk sorba elemet, kapcsolót és izzót, majd iktassuk be az ampermérőt különböző helyekre. **Következtetés:** az egyszerű áramkörben az áramerősség minden helyen ugyanakkora."),
    NK("Az áram nem fogy el az izzóban: ugyanannyi töltés megy be, mint amennyi kijön, csak az energia alakul át fénnyé és hővé. Az izzó I–U grafikonja azért görbül el, mert a melegedő izzószál rosszabbul vezet – ez az ellenállás, a III. modul első órájának témája."),
    d("### 2. kísérlet – az izzó áram–feszültség grafikonja\n\nVáltoztatható feszültségű tápegységgel növeljük a feszültséget, és minden lépésben leolvassuk az ampermérőt és a voltmérőt. Az értékeket táblázatba írjuk, és ábrázoljuk az I(U) grafikont.\n\nA multiméter több mérőműszert tartalmaz (feszültség-, áram-, ellenállásmérő): méréskor először a megfelelő funkciót és méréshatárt választjuk ki."),
    IT("Ha nincs tápegység: 1, 2, 3 db sorba kötött ceruzaelemmel (1,5 V, 3 V, 4,5 V) is felvehető három mérési pont."),
  ],
  29: [
    ORA("29. óra – Ismétlés: halmazállapot-változások és az áramkör", "15. hét · dec. 21–22"),
    FL("a még meg nem oldott feladatok az F–I részből"),
    d(`| Mennyiség | Képlet | Mértékegység |
| olvadáshő / párolgáshő | Q = m · λ | J |
| fűtőérték | Q = m · q | q: J/kg |
| elemi töltés | q = n · e, e = 1,6 · 10⁻¹⁹ C | C |
| Coulomb-erő | F = k · q₁ · q₂ / r² | N |
| feszültség | U = W / q | V |
| áramerősség | I = q / Δt | A |`),
  ],
  30: [
    ORA("30. óra – Projektbemutatók", "15. hét · dec. 21–22"),
    IT("A projekt részleteit külön anyag tartalmazza. Ha a bemutatók nem férnek bele, a téli szünet utáni első órán folytathatók."),
  ],
};
