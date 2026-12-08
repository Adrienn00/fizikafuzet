/**
 * VIII. OSZTÁLY · A TANÁRNŐ ÓRAVÁZLATAI (nov. 23 – dec. 22.), SZÓ SZERINT
 * ------------------------------------------------------------------------
 * Forrás: „Fizika VIII. osztály – Diákvázlat (nov. 23 – dec. 22.)” és „… – Tanári óravázlat (nov. 23 – dec. 22.)”
 * (a tanárnő PDF-jei, 2026-11-27): a 21., 23., 24., 25., 26. és 27. óra.
 * A kulcs a tanárnő óraszáma. DIAK: a diákvázlat (Vázlat fül) · TANARI: a tanári óravázlat (Tanári vázlat fül).
 * Formátum: mint a vii-tanari.js / vii-diak.js („>> TÁBLÁRA” után a diákvázlat darabja).
 */

const nyil = (id, c) => `<marker id="${id}" markerWidth="5" markerHeight="5" refX="4.5" refY="2.5" orient="auto"><path d="M0 0 L5 2.5 L0 5z" fill="${c}"/></marker>`;
const PIROS = "#c0392b", ZOLD = "#15803d", KEK = "#1f4e79", FEK = "#111";

export const ABRAK = {
  /* 21. óra: a négyütemű benzinmotor ütemei */
  utemek: (() => {
    const u = [["1. szívás", "a dugattyú lefelé megy,", "beáramlik a keverék"], ["2. sűrítés", "a dugattyú felfelé megy,", "összenyomja a keveréket"], ["3. munkaütem", "gyújtás: a forró gáz", "lenyomja a dugattyút"], ["4. kipufogás", "a dugattyú felfelé megy,", "kitolja az égésterméket"]];
    return `<svg viewBox="0 0 640 120" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13" text-anchor="middle" style="max-width:640px">${u.map(([c, a, b], i) => { const x = 10 + i * 158;
      return `<rect x="${x}" y="10" width="148" height="100" fill="${i === 2 ? "#fff3e0" : "#f1f5f9"}" stroke="#888"/><text x="${x + 74}" y="38" font-weight="700" font-size="14" fill="${i === 2 ? PIROS : KEK}">${c}</text><text x="${x + 74}" y="66">${a}</text><text x="${x + 74}" y="84">${b}</text>`; }).join("")}</svg>`;
  })(),

  /* 24. óra: azonos töltések taszítják, különbözők vonzzák egymást */
  toltesek: (() => {
    const g = (x, j, f) => `<circle cx="${x}" cy="40" r="17" fill="${f}" stroke="${FEK}" stroke-width="2"/><text x="${x}" y="46" text-anchor="middle" font-weight="700" font-size="18">${j}</text>`;
    return `<svg viewBox="0 0 640 100" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13" style="max-width:640px"><defs>${nyil("v8p", PIROS)}${nyil("v8z", ZOLD)}</defs>
      <g stroke-width="2.5"><line x1="62" y1="40" x2="22" y2="40" stroke="${PIROS}" marker-end="url(#v8p)"/><line x1="148" y1="40" x2="188" y2="40" stroke="${PIROS}" marker-end="url(#v8p)"/>
      <line x1="282" y1="40" x2="242" y2="40" stroke="${PIROS}" marker-end="url(#v8p)"/><line x1="368" y1="40" x2="408" y2="40" stroke="${PIROS}" marker-end="url(#v8p)"/>
      <line x1="520" y1="40" x2="534" y2="40" stroke="${ZOLD}" marker-end="url(#v8z)"/><line x1="566" y1="40" x2="552" y2="40" stroke="${ZOLD}" marker-end="url(#v8z)"/></g>
      ${g(80, "+", "#fde2e2")}${g(130, "+", "#fde2e2")}${g(300, "−", "#dbe7f5")}${g(350, "−", "#dbe7f5")}${g(500, "+", "#fde2e2")}${g(586, "−", "#dbe7f5")}
      <g text-anchor="middle" font-weight="700"><text x="105" y="88" fill="${PIROS}">taszítják egymást</text><text x="325" y="88" fill="${PIROS}">taszítják egymást</text><text x="543" y="88" fill="${ZOLD}">vonzzák egymást</text></g></svg>`;
  })(),

  /* 25. óra: az elektroszkóp */
  elektroszkop: `<svg viewBox="0 0 360 260" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13" style="max-width:360px">
    <rect x="110" y="80" width="140" height="160" fill="none" stroke="#888" stroke-width="2"/>
    <rect x="160" y="64" width="40" height="18" fill="#8d6e63" stroke="${FEK}"/>
    <line x1="180" y1="50" x2="180" y2="175" stroke="${FEK}" stroke-width="3"/>
    <circle cx="180" cy="34" r="17" fill="#d1d5db" stroke="${FEK}" stroke-width="2"/><text x="180" y="40" text-anchor="middle" font-weight="700">−</text>
    <line x1="180" y1="175" x2="152" y2="225" stroke="#d4a017" stroke-width="4"/><line x1="180" y1="175" x2="208" y2="225" stroke="#d4a017" stroke-width="4"/>
    <text x="146" y="208" text-anchor="middle" font-weight="700">−</text><text x="214" y="208" text-anchor="middle" font-weight="700">−</text>
    <text x="204" y="38">fémgömb</text><text x="156" y="77" text-anchor="end">szigetelő dugó</text><text x="188" y="104">fémrúd</text><text x="222" y="222">lemezkék</text><text x="116" y="234" fill="#999" font-size="11">üvegfalú doboz</text></svg>`,

  /* 26. óra: az egyszerű áramkör kapcsolási rajza és a jelek */
  aramkor: (() => {
    const izzo = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="${FEK}" stroke-width="2"/><line x1="${x - 9}" y1="${y - 9}" x2="${x + 9}" y2="${y + 9}" stroke="${FEK}" stroke-width="2"/><line x1="${x - 9}" y1="${y + 9}" x2="${x + 9}" y2="${y - 9}" stroke="${FEK}" stroke-width="2"/>`;
    const elem = (x, y) => `<line x1="${x}" y1="${y - 14}" x2="${x}" y2="${y + 14}" stroke="${FEK}" stroke-width="2"/><line x1="${x + 10}" y1="${y - 8}" x2="${x + 10}" y2="${y + 8}" stroke="${FEK}" stroke-width="5"/><text x="${x - 2}" y="${y - 18}" font-size="12">+</text><text x="${x + 10}" y="${y - 18}" font-size="12">−</text>`;
    const kapcs = (x, y) => `<circle cx="${x}" cy="${y}" r="3.5" fill="${FEK}"/><line x1="${x}" y1="${y}" x2="${x + 26}" y2="${y - 14}" stroke="${FEK}" stroke-width="2"/><circle cx="${x + 30}" cy="${y}" r="3.5" fill="${FEK}"/>`;
    const kor = (x, y, b) => `<circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="${FEK}" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-weight="700">${b}</text>`;
    return `<svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="16" style="max-width:640px">
      <g stroke="${FEK}" stroke-width="2" fill="none"><path d="M140 40 L30 40 L30 190 L118 190"/><path d="M152 190 L250 190 L250 124"/><path d="M250 96 L250 40 L160 40"/></g>
      ${elem(140, 40)}<text x="200" y="22">áramforrás</text>
      ${izzo(250, 110)}<text x="270" y="115">izzó</text>
      <rect x="116" y="176" width="40" height="20" fill="#fff"/>${kapcs(120, 190)}<text x="135" y="216" text-anchor="middle">kapcsoló</text>
      <line x1="330" y1="10" x2="330" y2="220" stroke="#ddd"/>
      ${elem(360, 36)}<text x="395" y="35">elem / áramforrás</text><text x="395" y="53" font-size="13">(hosszabb vonal: +)</text>
      ${izzo(368, 80)}<text x="395" y="85">izzó (fogyasztó)</text>
      ${kapcs(352, 124)}<text x="395" y="122">kapcsoló (nyitott)</text>
      ${kor(368, 160, "A")}<text x="395" y="165">ampermérő</text>
      ${kor(368, 200, "V")}<text x="395" y="205">voltmérő</text></svg>`;
  })(),
};

/* A diákvázlat darabjai – a tanári vázlat „✎ TÁBLÁRA” részei ugyanezeket használják. */
export const D = {
  /* 21. óra */
  futoanyag: `:::def Fűtőanyag, fűtőérték
**Fűtőanyag:** az az anyag, amelynek elégetésekor hő szabadul fel (fa, szén, földgáz, benzin, motorin).

A **fűtőérték (q)** megmutatja, mennyi hő szabadul fel 1 kg fűtőanyag tökéletes elégetésekor. Mértékegysége: **J/kg** (gyakran MJ/kg).
:::`,
  futoKeplet: `:::def Képlet
**Q = m · q**   Q – felszabaduló hő (J), m – az elégetett fűtőanyag tömege (kg), q – fűtőérték (J/kg)
:::`,
  futoTablazat: `| Fűtőanyag | q (MJ/kg) |
| száraz fa | ≈ 15 |
| kőszén | ≈ 29 |
| alkohol | ≈ 27 |
| benzin, motorin | ≈ 42–46 |
| földgáz | ≈ 50 |
| hidrogén | ≈ 120 |`,
  bukkfa: `:::pelda Kidolgozott példa
Mennyi hő szabadul fel 5 kg száraz bükkfa elégetésekor? (q = 15 MJ/kg)

Q = m · q = 5 kg · 15 MJ/kg = **75 MJ**
:::`,
  hoerogep: `:::def Hőerőgépek
A hőerőgép a fűtőanyag elégetésekor felszabaduló hő egy részét **mechanikai munkává** alakítja (gőzgép, belső égésű motor, gázturbina, rakéta).
:::`,
  utemekAbra: `[[abra:utemek]]

> A négyütemű benzinmotor ütemei. Csak a 3. ütemben végez munkát a gáz – a többit a lendkerék „viszi át”.`,
  hoerogepJegyezd: `:::jegyezd Jegyezd meg!
A hőerőgép a hő **csak egy részét** alakítja munkává, a többi a kipufogógázzal és a hűtővízzel távozik. Egy autómotor hatásfoka kb. 25–40%.
:::`,

  /* 23. óra */
  toltes: `:::def Elektromos töltés
Az anyag atomokból áll. Az atom közepén a **pozitív** töltésű atommag van, körülötte a **negatív** töltésű elektronok mozognak. Rendesen ugyanannyi pozitív és negatív töltés van benne – a test **semleges**.

Az **elektromos töltés** jele: **q** (vagy Q), mértékegysége: **coulomb (C)**.
:::`,
  dorzsoles: `:::def Elektromozás dörzsöléssel
Dörzsöléskor az egyik testről **elektronok** mennek át a másikra.
- Az a test, amely elektront **kapott**, **negatív** töltésű lesz (elektrontöbblet).
- Az a test, amely elektront **veszített**, **pozitív** töltésű lesz (elektronhiány).
:::

- műanyag rúd (lufi, fésű) + gyapjú/haj → a műanyag **negatív**, a gyapjú pozitív
- üvegrúd + selyem → az üveg **pozitív**, a selyem negatív`,
  elemi: `:::def Az elemi töltés
A legkisebb töltés az elektron töltése: **e = 1,6 · 10⁻¹⁹ C**. Minden töltés ennek egész számú többszöröse: **q = n · e**
:::`,
  toltesJegyezd: `:::jegyezd Jegyezd meg!
Csak az **elektronok** mozdulnak el – a pozitív atommagok a helyükön maradnak!

A töltés nem keletkezik és nem tűnik el, csak átkerül egyik testről a másikra.
:::`,

  /* 24. óra */
  toltesekAbra: `[[abra:toltesek]]

> Az azonos töltések taszítják, a különböző töltések vonzzák egymást.`,
  coulomb: `:::def Coulomb törvénye (minőségileg)
Két töltött test között ható elektromos erő
- annál **nagyobb**, minél nagyobbak a töltések;
- annál **kisebb**, minél nagyobb a köztük levő távolság: kétszer akkora távolságnál **negyedakkora**, háromszorosnál kilencedakkora.

Képlettel: **F = k · q₁ · q₂ / r²**  (k ≈ 9 · 10⁹ N·m²/C²)
:::`,
  vezetok: `:::def Vezetők és szigetelők
**Vezetők:** olyan anyagok, amelyekben a töltések (elektronok) könnyen elmozdulnak: fémek (réz, alumínium, vas), grafit, sós víz, csapvíz, az emberi test, a föld.

**Szigetelők:** olyan anyagok, amelyekben a töltések nem tudnak elmozdulni: műanyag, gumi, üveg, porcelán, száraz fa, száraz levegő, desztillált víz.
:::`,
  vezetokJegyezd: `:::jegyezd Jegyezd meg!
A vezeték belseje fém (réz – vezet), a külseje műanyag (szigetel) – így védi a kezünket.

Vizes kézzel nem nyúlunk elektromos készülékhez: a csapvíz vezet!
:::`,

  /* 25. óra */
  elektroszkopAbra: `[[abra:elektroszkop]]

> Az elektroszkóp: ha a gömbre töltés kerül, a lemezkék azonos töltésűek lesznek, és szétnyílnak.

- Az elektroszkóp azt mutatja meg, hogy egy test **töltött-e**; minél nagyobb a töltés, annál jobban nyílnak szét a lemezkék.
- Ha a gömböt kézzel megérintjük, a töltés a testünkön át a földbe távozik – a lemezkék összecsuklanak (**földelés**).`,
  megosztas: `:::def Elektromozás érintéssel és megosztással
**Érintéssel:** a töltött test hozzáér egy semleges vezetőhöz, és a töltés egy része átmegy rá → a két test **azonos** előjelű lesz.

**Megosztással (influencia):** a töltött testet csak **közelítjük** a vezetőhöz. A vezetőben az elektronok elmozdulnak: a közeli oldal ellentétes, a távoli oldal azonos töltésű lesz. Ezért vonzza a feltöltött vonalzó a semleges papírt is.
:::`,
  villam: `:::def A villám
A viharfelhőben a jégszemek és vízcseppek dörzsölődése miatt a felhő alja általában negatívan töltődik. Megosztással a föld (főleg a magas, hegyes tárgyak) pozitívvá válik. Ha a töltés elég nagy, a levegőn át hatalmas szikra ugrik át: ez a **villám**. A dörgés a hirtelen felforrósodó és kitáguló levegő hangja.
:::`,
  villamJegyezd: `:::jegyezd Jegyezd meg!
**Villámhárító:** hegyes fémrúd a ház tetején, vastag vezetékkel a földbe kötve – a villámot biztonságosan a földbe vezeti.

Viharban ne állj magányos fa alá, ne tarts magasba fém tárgyat, ne fürödj; az **autó** belsejében biztonságban vagy (a fémkarosszéria körbevezeti a töltést).
:::`,

  /* 26. óra */
  aram: `:::def Az elektromos áram
Az **elektromos áram** a töltéssel rendelkező részecskék **rendezett (egyirányú) mozgása**. A fémekben az elektronok mozognak.

Áram akkor folyik, ha **zárt** az áramkör, és van benne **áramforrás**.

Megállapodás szerint az áram iránya az áramforrás **+ pólusától** a fogyasztón át a **− pólusa** felé mutat (az elektronok fordítva mozognak).
:::`,
  aramkorTablazat: `| Az áramkör része | Feladata | Példa |
| áramforrás | fenntartja az áramot (energiát ad) | elem, akkumulátor, napelem, konnektor |
| fogyasztó | átalakítja az elektromos energiát | izzó, motor, vasaló |
| vezeték | összeköti az elemeket | rézhuzal műanyag szigeteléssel |
| kapcsoló | nyitja és zárja az áramkört | villanykapcsoló |`,
  aramkorAbra: `[[abra:aramkor]]

> Az egyszerű áramkör kapcsolási rajza (balra) és a legfontosabb jelek (jobbra).`,
  aramkorJegyezd: `:::jegyezd Jegyezd meg!
**Nyitott áramkör:** szakadás van benne, nem folyik áram, az izzó nem világít. **Zárt áramkör:** folyik az áram.

**Rövidzárlat:** ha az áramforrás két pólusát fogyasztó nélkül kötjük össze – nagyon nagy áram folyik, a vezeték felforrósodik, tűzveszélyes!
:::`,

  /* 27. óra */
  feszultseg: `:::def Az elektromos feszültség
Az áramforrás „hajtja” a töltéseket az áramkörben. A **feszültség** megmutatja, mennyi munkát végez az áramforrás, amíg egységnyi (1 C) töltést végigmozgat az áramkörön.

Jele: **U** · mértékegysége: **volt (V)** · mérőműszere: **voltmérő**, amelyet a fogyasztóval **párhuzamosan** kötünk be.
:::`,
  feszTablazat: `| Áramforrás | Feszültség |
| ceruzaelem | 1,5 V |
| laposelem | 4,5 V |
| autó akkumulátora | 12 V |
| konnektor (hálózat) | 230 V – életveszélyes! |
| villám | százmillió V nagyságrend |`,
  feszPelda: `:::pelda Kidolgozott példa: a feszültség jelentése
Egy 4,5 V-os elem mennyi munkát végez, amíg 2 C töltést végigmozgat az áramkörön?

L = U · q = 4,5 V · 2 C = **9 J**
:::`,
  aramerosseg: `:::def Az áramerősség
Az **áramerősség** megmutatja, mennyi töltés halad át a vezető keresztmetszetén egységnyi idő alatt.

Képlet: **I = q / Δt** · jele: **I** · mértékegysége: **amper (A)** · 1 A = 1 C / 1 s · mérőműszere: **ampermérő**, amelyet a fogyasztóval **sorosan** kötünk be.
:::`,
  aramPelda: `:::pelda Kidolgozott példa
Egy vezető keresztmetszetén 15 s alatt 0,3 C töltés halad át. I = q / Δt = 0,3 C / 15 s = **0,02 A = 20 mA**
:::`,
  meroJegyezd: `:::jegyezd Jegyezd meg!
**Ampermérő → sorosan** (az áramnak át kell mennie rajta).   **Voltmérő → párhuzamosan** (a fogyasztó két végére kötjük).

Vízkör-hasonlat: a feszültség olyan, mint a szivattyú „nyomása”, az áramerősség pedig, mint az, hogy másodpercenként hány liter víz folyik át a csövön.
:::`,
};

const j = (...r) => r.join("\n\n");
const v = szoveg => ({ szoveg, abrak: ABRAK });
const feladatlap = s => `:::tudd Feladatlap az órán\n${s}\n:::`;

export const DIAK = {
  21: v(j("## Fűtőanyagok, fűtőérték; a hőerőgépek", D.futoanyag, D.futoKeplet, D.futoTablazat, D.bukkfa, D.hoerogep, D.utemekAbra, D.hoerogepJegyezd, feladatlap("13., 14., 15."))),
  23: v(j("## Az elektromos töltés; elektromozás dörzsöléssel", D.toltes, D.dorzsoles, D.elemi, D.toltesJegyezd, feladatlap("16., 17., 18."))),
  24: v(j("## Töltött testek kölcsönhatása; vezetők és szigetelők", D.toltesekAbra, D.coulomb, D.vezetok, D.vezetokJegyezd, feladatlap("19., 20., 21."))),
  25: v(j("## Elektromozás megosztással; az elektroszkóp; a villám", D.elektroszkopAbra, D.megosztas, D.villam, D.villamJegyezd, feladatlap("22., 23."))),
  26: v(j("## Az elektromos áram; az egyszerű áramkör", D.aram, D.aramkorTablazat, D.aramkorAbra, D.aramkorJegyezd, feladatlap("24."))),
  27: v(j("## A feszültség és az áramerősség", D.feszultseg, D.feszTablazat, D.feszPelda, D.aramerosseg, D.aramPelda, D.meroJegyezd, feladatlap("25., 26."))),
};

/* ---------------- tanári óravázlat ---------------- */
const tabla = (...r) => j(">> TÁBLÁRA", ...r);
const csinald = s => `:::csinald\n${s}\n:::`, mondd = s => `:::mondd\n${s}\n:::`, kerdezd = s => `:::kerdezd\n${s}\n:::`, figyelj = s => `:::figyelj Figyelj\n${s}\n:::`;
const fej = (cel, elo) => `:::def Mit tanulnak meg ma\n${cel}\n\n**Készítsd elő:** ${elo}\n:::`;
const sz = (cim, ido) => `### ${cim} <span>${ido}</span>`;
const k = (...p) => kerdezd(p.map(([q, a]) => `„${q}”\n\n→ várható válasz: ${a}`).join("\n\n"));

export const TANARI = {
  21: v(j(
    "> Tanári óravázlat · nov. 23–27.",
    "## Fűtőanyagok, fűtőérték; a hőerőgépek",
    fej("mit mutat meg a fűtőérték; Q = m · q; a hőerőgép fogalma; a négyütemű motor működése vázlatosan.", "egy darab fa és egy darab szén (ha van); fecskendő (befogott véggel a sűrítés bemutatására); a tankönyv fűtőérték-táblázata; ha van projektor: rövid videó a négyütemű motorról."),
    sz("1. Mivel fűtötök otthon?", "5 perc"),
    mondd("Mivel fűtötök otthon? (fa, gáz, szén, pellet.) Ha ugyanannyi kilogramm fát és szenet égetünk el a kályhában, melyik ad több meleget? A szén. Minden tüzelőanyag más-más mennyiségű hőt ad. Ezt a »melegítőképességet« ma egy számmal fogjuk mérni. Írjátok fel a címet: Fűtőanyagok, fűtőérték."),
    sz("2. A fűtőérték", "12 perc"),
    tabla(D.futoanyag),
    mondd("Ha 1 kg fa 15 megajoule hőt ad, akkor 2 kg kétszer annyit, 5 kg ötször annyit. Tehát a hőt úgy kapjuk meg, hogy a tömeget megszorozzuk a fűtőértékkel."),
    tabla(D.futoKeplet),
    mondd("Nézzétek, mennyire hasonlít a két előző órai képletre! Melegítés: Q = m · c · Δt. Olvadás: Q = m · λ. Égés: Q = m · q. Mindháromban a tömeg a szorzó – mindig az számít, mennyi anyagról van szó."),
    csinald("Írd a tábla sarkába egymás alá a három képletet, hogy lássák a hasonlóságot."),
    tabla(D.futoTablazat),
    k(["Melyik ad több hőt: 1 kg fa vagy 1 kg földgáz?", "a földgáz, kb. háromszor annyit"], ["Miért fűt rosszabbul a nedves fa?", "a hő egy része a víz elpárologtatására megy el – emlékeztek, a párolgáshő!"]),
    sz("3. Kidolgozott példa", "5 perc"),
    tabla(D.bukkfa),
    figyelj("MJ és J keverése: 1 MJ = 1 000 000 J. Ha a feladat J-ban kéri, át kell váltani."),
    sz("4. A hőerőgépek – a négyütemű motor", "15 perc"),
    mondd("Eddig a hőt fűtésre használtuk. De a hőből mozgást is lehet csinálni! Ezt teszi a gőzmozdony, az autó motorja, a repülőgép hajtóműve. Ezeket hőerőgépeknek hívjuk."),
    tabla(D.hoerogep),
    csinald("Fogd be a fecskendő végét az ujjaddal, és nyomd össze a dugattyút, majd engedd el – a dugattyú visszaugrik."),
    mondd("A levegőt össze tudjuk nyomni – ez a sűrítés. Ha elengedem, a levegő visszalöki a dugattyút – munkát végez. A motorban ugyanez történik, csak a levegő-benzin keveréket még meg is gyújtják, és a forró gáz sokkal erősebben löki a dugattyút."),
    csinald("Rajzold fel a hengert, benne a dugattyút, felül a két szelepet és a gyújtógyertyát. Közben mondd végig az ütemeket."),
    mondd("Négy ütem van, jegyezzétek meg így: szív – sűrít – robban – kifúj. Egy: a dugattyú lemegy, beszívja a keveréket. Kettő: felmegy, összenyomja. Három: a gyertya szikrát ad, a keverék berobban, a forró gáz lenyomja a dugattyút – ez a munkaütem! Négy: a dugattyú felmegy, kitolja a kipufogógázt."),
    tabla(D.utemekAbra),
    mondd("A négy ütemből csak egyben végez munkát a gáz. Ezért van az autóban több henger: amíg az egyikben munkaütem van, a többiben a többi ütem zajlik. A dízelmotorban nincs gyertya: a levegőt annyira összenyomják, hogy felforrósodik, és a befecskendezett motorin magától meggyullad."),
    tabla(D.hoerogepJegyezd),
    k(["Melyik ütemben végez munkát a gáz?", "a harmadikban, a munkaütemben"], ["Hová lesz a hő többi része?", "a kipufogógázzal és a hűtővízzel távozik – ezért melegszik a motor"]),
    sz("5. Feladatlap és zárás", "8 perc"),
    feladatlap("13., 14., 15."),
    k(["Kilépőkérdés: Írd le a négy ütemet a helyes sorrendben!", "szívás – sűrítés – munkaütem – kipufogás"]),
  )),

  23: v(j(
    "> Tanári óravázlat · nov. 30 – dec. 4.",
    "## Az elektromos töltés; elektromozás dörzsöléssel",
    fej("dörzsöléssel a testek elektromos állapotba kerülnek; kétféle töltés van; a feltöltődést az elektronok átadása okozza; az elemi töltés.", "műanyag vonalzó vagy fésű, gyapjúsál; lufi; apró papírdarabkák; csap (vékony vízsugár); ha van: üvegrúd és selyem."),
    sz("1. Ki rázott már meg titeket?", "5 perc"),
    mondd("Kit rázott már meg az autó ajtaja kiszálláskor? Kinek állt fel a haja, amikor levette a sapkát? Ki hallott pattogást, amikor levette a pulóverét sötétben? Ezek mind elektromos jelenségek. Új fejezetet kezdünk: az elektromosságot. Írjátok fel a címet: Az elektromos töltés."),
    mondd("Az elektron szó a görög élektron szóból jön, ami borostyánt jelent. Már 2500 évvel ezelőtt észrevették, hogy a megdörzsölt borostyán magához vonzza a pelyheket."),
    sz("2. Kísérletek", "13 perc"),
    csinald("Tartsd a vonalzót a papírdarabkák fölé – semmi. Dörzsöld meg erősen a gyapjúval, és tartsd újra föléjük."),
    k(["Mi történt?", "a papírdarabkák felugrottak a vonalzóhoz"]),
    csinald("Dörzsölj meg egy lufit a hajadon (vagy egy önként jelentkező diák haján), és emeld el lassan."),
    csinald("Nyisd meg a csapot vékony sugárban, és közelíts a vízsugárhoz a megdörzsölt lufival (ne érj hozzá)."),
    mondd("A vízsugár elhajlik a lufi felé! A dörzsöléstől valami megváltozott a vonalzóban és a lufiban: azt mondjuk, elektromosan feltöltődtek. De mi történt pontosan? Ehhez be kell néznünk az anyag belsejébe."),
    figyelj("Párás teremben a kísérletek gyengébben működnek. Előtte szellőztess, és a lufit, vonalzót dörzsöld sokáig, erősen."),
    sz("3. Mi van az anyag belsejében?", "12 perc"),
    csinald("Rajzolj a táblára egy egyszerű atomot: középen egy kör + jelekkel (mag), körülötte néhány kis kör − jellel (elektronok)."),
    mondd("Minden anyag apró atomokból áll. Az atom közepén van a mag, ez pozitív. Körülötte keringenek az elektronok, ezek negatívak. Rendesen ugyanannyi pozitív és negatív töltés van benne – kiegyenlítik egymást, ezért kívülről nem vesszük észre. Azt mondjuk: a test semleges."),
    tabla(D.toltes),
    csinald("Rajzolj két téglalapot egymás mellé (vonalzó és gyapjú), és nyilakkal mutasd, hogy elektronok ugranak át a gyapjúról a vonalzóra."),
    mondd("Dörzsöléskor az egyik testről elektronok ugranak át a másikra. Amelyik elektronokat kapott, abban több lett a negatív – az negatív töltésű lesz. Amelyik elektronokat vesztett, abban kevesebb lett a negatív, több maradt a pozitív – az pozitív lesz. Mint a golyózásnál: amit az egyik gyerek elveszít, azt a másik megnyeri – az összes golyó száma nem változik."),
    tabla(D.dorzsoles),
    figyelj("A leggyakoribb hiba: „pozitív töltés ment át”. Mindig csak az elektronok mozognak – a pozitív test elektront VESZÍTETT."),
    sz("4. Az elemi töltés", "5 perc"),
    mondd("Az elektron töltése a legkisebb töltés, ami létezik – ezért elemi töltésnek hívjuk. Nagyon kicsi szám: 1,6 szorozva tíz a mínusz tizenkilencediken coulomb. Minden test töltése ennek egész számú többszöröse – hiszen fél elektron nincs."),
    tabla(D.elemi, D.toltesJegyezd),
    k(["A lufit a hajhoz dörzsöltük, a lufi negatív lett. Milyen lett a haj?", "pozitív – elektront adott le"], ["Miért ráz meg az autó ajtaja?", "utazás közben feltöltődtünk, kiszálláskor a töltés átugrik a fémre"]),
    sz("5. Feladatlap és zárás", "10 perc"),
    feladatlap("16., 17., 18."),
    k(["Kilépőkérdés: Az üvegrudat selyemmel dörzsöljük. Merre mennek az elektronok?", "az üvegről a selyemre (az üveg pozitív lesz)"]),
  )),

  24: v(j(
    "> Tanári óravázlat · nov. 30 – dec. 4.",
    "## Töltött testek kölcsönhatása; vezetők és szigetelők",
    fej("az azonos töltések taszítják, a különbözők vonzzák egymást; Coulomb törvénye minőségileg; vezetők és szigetelők kísérlettel.", "két lufi madzagon, gyapjú; szívószálak, fonal; zsebtelep (4,5 V), izzó foglalatban, 3 vezeték krokodilcsipesszel; vizsgálandó tárgyak: szög, alufólia, ceruzabél, radír, fa, műanyag kanál, pohár sós víz."),
    sz("1. Ismétlés", "4 perc"),
    k(["Mi történik dörzsöléskor?", "elektronok mennek át egyik testről a másikra"], ["Milyen lesz az a test, amely elektront kapott?", "negatív"]),
    sz("2. Kísérlet: vonzás és taszítás", "10 perc"),
    csinald("Dörzsöld meg mindkét lufit a gyapjúval, és lógasd őket a madzagon egymás mellé."),
    k(["Mit csinálnak a lufik?", "eltávolodnak egymástól – taszítják egymást"], ["Milyen töltésűek?", "mindkettő negatív – ugyanúgy dörzsöltük őket"]),
    csinald("Lógass fel egy megdörzsölt szívószálat. Közelíts hozzá egy másik megdörzsölt szívószálat – elfordul. Most a gyapjút közelítsd hozzá – odafordul."),
    mondd("A két egyforma szívószál taszítja egymást. A szívószál és a gyapjú – amelyik elektront adott neki, tehát pozitív – vonzzák egymást. Pont, mint a mágneseknél a pólusok: az egyformák taszítják, a különbözők vonzzák egymást. Írjátok fel a címet: Töltött testek kölcsönhatása."),
    tabla(D.toltesekAbra),
    sz("3. Coulomb törvénye – minőségileg", "8 perc"),
    csinald("Hozd közelebb, majd távolabb a két lufit egymáshoz."),
    mondd("Ha közelebb hozom őket, jobban taszítják egymást. Ha távolabb, gyengébben. És ha jobban dörzsölöm meg őket – több a töltés –, erősebben. Ezt Coulomb francia tudós mérte meg pontosan. Kiderült, hogy a távolság nagyon számít: kétszer akkora távolságnál nem a fele, hanem a negyede lesz az erő."),
    mondd("Miért a negyede? Gondoljatok egy lámpára: ha kétszer messzebb álltok tőle, a fénye négyszer akkora területen oszlik el – negyedannyi jut egy helyre. Az elektromos erő ugyanígy gyengül."),
    tabla(D.coulomb),
    figyelj("Gyakori hiba: kétszeres távolság → fele erő. Helyesen: negyede (2 · 2 = 4)."),
    sz("4. Kísérlet: vezet-e?", "13 perc"),
    csinald("Építs áramkört: zsebtelep – izzó – két szabad krokodilcsipesz. A két csipesz közé fogd be egymás után a tárgyakat.\n\nElőtte minden tárgynál kérdezd meg: „Szerintetek világít?” Egy diák írja a táblára két oszlopba: világít / nem világít."),
    mondd("Ahol az izzó világít, ott az anyag átengedi a töltéseket – ezeket vezetőknek hívjuk. Ahol nem, ott az anyag nem engedi át – ezek a szigetelők."),
    csinald("A sós víznél az izzó halványan világít – ezt külön mutasd meg, mert meglepő."),
    mondd("Miért vezet a fém? A fémekben vannak olyan elektronok, amelyek nincsenek egy atomhoz kötve – szabadon kóborolnak. A műanyagban minden elektron az atomjához van kötve, nem tud elmozdulni."),
    tabla(D.vezetok, D.vezetokJegyezd),
    mondd("A tiszta, desztillált víz szigetelne. De a csapvízben sók vannak oldva, ezért vezet. Ezért életveszélyes a hajszárító a kád mellett."),
    k(["Miért gumikesztyűben dolgozik a villanyszerelő?", "a gumi szigetelő"]),
    sz("5. Feladatlap és zárás", "10 perc"),
    feladatlap("19., 20., 21."),
    k(["Kilépőkérdés: Sorolj fel három vezetőt és három szigetelőt a tolltartódból!", "pl. ceruzabél, fém hegyező / radír, műanyag vonalzó, fa ceruza"]),
  )),

  25: v(j(
    "> Tanári óravázlat · dec. 7–11.",
    "## Elektromozás megosztással; az elektroszkóp; a villám",
    fej("elektromozás érintéssel és megosztással; az elektroszkóp működése; a villám keletkezése, villámhárító, viselkedés viharban.", "elektroszkóp (vagy házi készítésű: befőttesüveg, műanyag fedőn átdugott drót, a végén két alufólia csík); műanyag vonalzó, gyapjú; papírdarabkák."),
    sz("1. Ismétlés és egy rejtély", "5 perc"),
    mondd("Múlt órán láttuk: a feltöltött vonalzó vonzza a papírdarabkákat. De várjunk csak – a papír semleges, nincs töltése! Miért vonzza mégis? Ma erre is választ kapunk."),
    sz("2. Az elektroszkóp", "12 perc"),
    csinald("Mutasd fel az elektroszkópot töltetlenül – a lemezkék lógnak."),
    mondd("Ez az elektroszkóp. Azt mutatja meg, hogy egy test töltött-e. Felül egy fémgömb, abból egy fémrúd megy le, a végén két könnyű lemezke. Minden fémből van, tehát vezet. A dugó szigetelő, hogy a töltés ne szökjön el."),
    csinald("Érintsd a megdörzsölt vonalzót a gömbhöz, aztán vedd el."),
    k(["Mi történt a lemezkékkel?", "szétnyíltak, és nyitva maradtak"], ["Miért?", "töltés került rájuk, mindkettő ugyanolyan töltésű lett, ezért taszítják egymást"]),
    mondd("Ez az elektromozás érintéssel: a töltés egy része átment a vonalzóról az elektroszkópra. Most nézzétek!"),
    csinald("Érintsd meg a gömböt az ujjaddal – a lemezkék összecsuklanak."),
    mondd("A töltés a testemen át a földbe távozott. Ezt hívjuk földelésnek. Írjátok fel a címet: Elektromozás érintéssel és megosztással."),
    tabla(D.elektroszkopAbra),
    sz("3. Megosztás – hozzá sem érünk!", "10 perc"),
    csinald("Most csak közelítsd a megdörzsölt vonalzót a gömbhöz, ne érj hozzá! A lemezkék szétnyílnak. Vedd el – összecsuklanak."),
    mondd("Hozzá sem értem, mégis szétnyíltak! És amikor elvettem, visszacsuklottak – tehát nem ment át töltés. Mi történt? A vonalzó negatív. Taszítja az elektronokat. A fémben az elektronok szabadon mozognak – ezért elmenekülnek a vonalzótól, le a lemezkékre. A lemezkéken több lett az elektron, ezért szétnyílnak. Ha elveszem a vonalzót, az elektronok visszamennek."),
    csinald("Rajzolj egy hosszú fémrudat, mellé balról egy negatív vonalzót. A rúd bal végére + jeleket, a jobb végére − jeleket."),
    mondd("És most megvan a rejtély megoldása! A papír közeli oldala ugyanígy ellentétes töltésű lesz, és mivel az közelebb van a vonalzóhoz, a vonzás erősebb, mint a taszítás – Coulomb törvénye szerint."),
    tabla(D.megosztas),
    figyelj("Sokan azt hiszik, megosztásnál töltés ment át a vonalzóról. Nem – csak átrendeződtek az elektronok a fémben."),
    sz("4. A villám", "10 perc"),
    mondd("A villám egy óriási kísérlet. A viharfelhőben a jégszemek és a vízcseppek a szél miatt dörzsölődnek egymáshoz – mint a lufi a hajon. A felhő alja általában negatív lesz. Lent a föld megosztással pozitívvá válik, főleg a magas, hegyes tárgyak: fák, tornyok. Ha a töltés elég nagy, a levegőn keresztül óriási szikra ugrik át: ez a villám.\n\nA villámban a levegő 30 000 °C-ra forrósodik – ötször melegebb a Nap felszínénél. A hirtelen kitáguló forró levegő hangja a dörgés."),
    tabla(D.villam),
    mondd("Egy trükk: számoljátok a másodperceket a villám és a dörgés között, és osszátok el 3-mal – ennyi kilométerre csapott le. A hang 3 másodperc alatt kb. 1 km-t tesz meg."),
    k(["Mit csinálnátok, ha egy hegyi túrán, a Hargitán érne utol a vihar?", "le kell guggolni, lábakat összezárni; távol a magányos fáktól, a gerinctől, a fémkerítéstől"]),
    tabla(D.villamJegyezd),
    figyelj("Tévhit: „a gumitalpú cipő megvéd a villámtól” – a villám óriási feszültsége ellen nem véd semmit."),
    sz("5. Feladatlap és zárás", "8 perc"),
    feladatlap("22., 23."),
    k(["Kilépőkérdés: Írd le két mondatban, mit csinál a villámhárító!", "a hegyes fémrúd magához vonzza a villámot, és a vezetéken át biztonságosan a földbe vezeti"]),
  )),

  26: v(j(
    "> Tanári óravázlat · dec. 7–11.",
    "## Az elektromos áram; az egyszerű áramkör",
    fej("az elektromos áram a töltések rendezett mozgása; az áramkör részei; nyitott és zárt áramkör; kapcsolási rajz; rövidzárlat.", "párokként: 4,5 V-os laposelem, egy izzó FOGLALAT NÉLKÜL, két vezeték; utána: foglalat, kapcsoló."),
    sz("1. Mit jelent, hogy „folyik” az áram?", "5 perc"),
    mondd("Eddig olyan töltésekről beszéltünk, amelyek egy helyben ültek a lufin, a vonalzón. Ma a töltések elindulnak! Amikor a töltések egy irányba áramlanak, azt mondjuk: elektromos áram folyik. Pont mint a víz a csőben.\n\nKépzeljetek el egy szivattyút, amely körbe hajtja a vizet egy csőrendszerben. A víz meghajt egy vízikereket, és egy csap el tudja zárni. Ha a cső elszakad, megáll az áramlás. Az áramkör pont ilyen: a szivattyú az elem, a cső a vezeték, a vízikerék az izzó, a csap a kapcsoló. Írjátok fel a címet: Az elektromos áram."),
    sz("2. Gyújtsátok ki az izzót!", "13 perc"),
    csinald("Ossz ki minden párnak egy elemet, egy izzót (foglalat nélkül!) és két vezetéket. Csak ennyit mondj: „Gyújtsátok ki az izzót!”\n\nHagyd őket 5–7 percig próbálkozni. Ne segíts azonnal."),
    csinald("Akinek sikerült, rajzolja fel a táblára, hogyan kötötte. Mellé valaki rajzoljon egy rossz megoldást is."),
    mondd("Nézzétek az izzót: két érintkezője van – az oldalán a menet, és alul a talpa. Mindkettőt össze kell kötni az elem egy-egy pólusával. Akkor folyik az áram, ha a töltések körbe tudnak menni: az elemből ki, az izzón át, és vissza az elembe. Ezt hívjuk zárt áramkörnek."),
    tabla(D.aram),
    sz("3. Az áramkör részei", "10 perc"),
    csinald("Most adj foglalatot és kapcsolót a pároknak, építsék meg rendesen. Kapcsolgassák a kapcsolót."),
    k(["Mi a feladata az elemnek?", "hajtja a töltéseket, energiát ad"], ["És a kapcsolónak?", "megszakítja vagy összezárja az áramkört"]),
    tabla(D.aramkorTablazat),
    sz("4. A kapcsolási rajz", "10 perc"),
    mondd("A villanyszerelő nem rajzolja le minden izzót szépen. Egyezményes jeleket használ, amelyeket a világon mindenki ért. Ezeket most megtanuljuk."),
    csinald("Rajzold fel a jeleket egyenként, és mondd ki a szabályokat:\n\n- A vezetékeket egyenes vonallal rajzoljuk, derékszögben törnek.\n- Az elem jelénél a hosszabb, vékony vonal a +, a rövid, vastag a −.\n- A jeleket nem rajzoljuk a sarokba."),
    tabla(D.aramkorAbra),
    figyelj("Ferde, kusza vonalak, sarokba rajzolt jelek, felcserélt + és − az elemnél. Kérd, hogy vonalzóval rajzoljanak."),
    sz("5. Rövidzárlat – veszély!", "4 perc"),
    mondd("Mi történik, ha valaki fogyasztó nélkül, közvetlenül összeköti az elem két pólusát? Óriási áram folyik, a vezeték felforrósodik, az elem tönkremegy – egy konnektornál ez tüzet okozhat. Ezt hívjuk rövidzárlatnak. Ezért: soha ne kössétek össze közvetlenül az elem két pólusát, és a konnektorral semmilyen kísérletet ne csináljatok!"),
    tabla(D.aramkorJegyezd),
    sz("6. Feladatlap és zárás", "3 perc"),
    feladatlap("24."),
    k(["Kilépőkérdés: Rajzold le egy zseblámpa kapcsolási rajzát!", "elem, kapcsoló, izzó, zárt körben"]),
  )),

  27: v(j(
    "> Tanári óravázlat · dec. 14–18.",
    "## A feszültség és az áramerősség",
    fej("a feszültség és az áramerősség fogalma, jele, mértékegysége, mérőműszere; a műszerek bekötése; I = q / Δt.", "1,5 V-os, 4,5 V-os és 9 V-os elem; ugyanaz az izzó; ampermérő és voltmérő (vagy multiméter); vezetékek."),
    sz("1. Mi van az elemre írva?", "5 perc"),
    csinald("Add körbe a különböző elemeket."),
    k(["Mi van az elemekre írva?", "1,5 V, 4,5 V, 9 V"], ["Mit jelenthet a V?", "volt"]),
    mondd("Ma két új mennyiséget tanulunk az áramkörről: a feszültséget és az áramerősséget. Írjátok fel a címet: A feszültség és az áramerősség."),
    sz("2. A feszültség", "13 perc"),
    csinald("Kösd ugyanazt az izzót előbb az 1,5 V-os, aztán a 4,5 V-os elemre."),
    k(["Mikor világít fényesebben?", "a 4,5 V-os elemről"]),
    mondd("A nagyobb feszültségű elem jobban hajtja a töltéseket. Emlékeztek a szivattyúra? A feszültség olyan, mint a szivattyú ereje: minél erősebb, annál nagyobb erővel hajtja körbe a vizet. Pontosabban: a feszültség megmutatja, mennyi munkát végez az elem, amíg 1 coulomb töltést végigvisz az áramkörön."),
    tabla(D.feszultseg, D.feszTablazat),
    csinald("Mutasd meg a voltmérőt, és kösd be az izzó két végére (párhuzamosan). Olvassák le."),
    tabla(D.feszPelda),
    sz("3. Az áramerősség", "13 perc"),
    mondd("Most nézzük, mennyi töltés áramlik. Gondoljatok egy hídra: az áramerősség olyan, mint az, hogy percenként hány autó megy át rajta. Minél több töltés halad át a vezetőn egy másodperc alatt, annál nagyobb az áramerősség. Ismerős? A sebességnél az utat osztottuk az idővel, itt a töltést osztjuk az idővel."),
    tabla(D.aramerosseg),
    mondd("Az ampermérőt úgy kell bekötni, hogy az áram átmenjen rajta – mintha a hídra állnál, hogy megszámold az autókat. Ezért az áramkörbe sorban, a fogyasztó után kötjük. A voltmérő viszont két pont közti különbséget mér – ezért a fogyasztó két végére kötjük, párhuzamosan."),
    csinald("Kösd be az ampermérőt sorosan az izzó mellé, olvassák le az áramot. Mutasd meg: 4,5 V-ról nagyobb az áram, mint 1,5 V-ról."),
    tabla(D.aramPelda),
    figyelj("Soha ne kössék az ampermérőt közvetlenül az elem két pólusára – az rövidzárlat, és tönkremegy a műszer."),
    sz("4. Ne keverjük össze!", "6 perc"),
    mondd("Foglaljuk össze, hogy ne keverjétek: a feszültség az elem ereje, voltban mérjük, voltmérővel, párhuzamosan. Az áramerősség az, mennyi töltés folyik, amperben mérjük, ampermérővel, sorosan."),
    tabla(D.meroJegyezd),
    k(["Mennyi 250 mA amperben?", "0,25 A"], ["„230 amper van a konnektorban” – mi a hiba?", "230 VOLT a feszültség, nem amper"]),
    sz("5. Feladatlap és zárás", "8 perc"),
    feladatlap("25., 26."),
    k(["Kilépőkérdés: A feszültség jele …, mértékegysége …, mérőműszere …; az áramerősség jele …, mértékegysége …, mérőműszere ….", "U, V, voltmérő; I, A, ampermérő"]),
  )),
};
