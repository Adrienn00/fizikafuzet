/**
 * VIII. OSZTÁLY · II. MODUL – A 29–30. TARTALÉKÓRA KIEGÉSZÍTŐ ANYAGA (2026-11-27, a tanárnő kérése:
 * „rakj a tartalékra is érdekességeket s ilyeneket, mint máshol”).
 * Claude készítette: egyszerű, veszélytelen kísérletek és érdekességek a modul témáiról (halmazállapot-változások,
 * hőerőgépek, elektrosztatika, az egyszerű áramkör), saját rajzokkal és grafikonokkal.
 * A tartalékóra eredeti szövege (pótlás, ismétlés) megmarad, ez utána jön.
 */
const KEK = "#1d4ed8", PIROS = "#c0392b", ZOLD = "#15803d", FEK = "#111", SZURKE = "#666";
const nyil = (id, c) => `<marker id="${id}" markerWidth="5" markerHeight="5" refX="4.5" refY="2.5" orient="auto"><path d="M0 0 L5 2.5 L0 5z" fill="${c}"/></marker>`;
const svg = (w, h, belso, defs = "") => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="15" style="max-width:${w}px"><defs>${defs}</defs>${belso}</svg>`;
const vonal = (x1, y1, x2, y2, c, id, w = 3) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" marker-end="url(#${id})"/>`;
const sz = (x, y, t, o = "") => `<text x="${x}" y="${y}" ${o}>${t}</text>`;

/** Vízszintes oszlopdiagram: adat = [[felirat, érték, kiemelt?]] */
function oszlop(adat, mx, egyseg, felirat, w = 500) {
  const x0 = 150, gw = w - x0 - 70, h = 40 + adat.length * 44;
  return svg(w, h, adat.map(([nev, ert, kiemel], i) => { const y = 14 + i * 44, b = Math.max(4, ert / mx * gw);
    return sz(x0 - 10, y + 22, nev, 'text-anchor="end" font-weight="700" font-size="14"') + `<rect x="${x0}" y="${y}" width="${b}" height="30" fill="${kiemel ? KEK : "#93c5fd"}"/>` + sz(x0 + b + 8, y + 21, String(ert).replace(".", ",") + egyseg, 'font-weight="700"'); }).join("")
    + `<line x1="${x0}" y1="8" x2="${x0}" y2="${14 + adat.length * 44}" stroke="${FEK}" stroke-width="2"/>` + sz(w / 2, h - 6, felirat, 'text-anchor="middle" font-size="13" fill="#333"'));
}

const ABRAK_T = {
  /* 1. lufi és vízsugár */
  vizsugar: svg(420, 230, `
    <rect x="60" y="20" width="90" height="22" rx="4" fill="#9ca3af"/><rect x="128" y="42" width="16" height="22" fill="#9ca3af"/>
    <path d="M136 64 Q140 140 175 215" fill="none" stroke="#60a5fa" stroke-width="5"/><path d="M136 64 L136 215" fill="none" stroke="#bfdbfe" stroke-width="4" stroke-dasharray="5 5"/>
    <ellipse cx="255" cy="145" rx="45" ry="55" fill="#fca5a5" stroke="${PIROS}" stroke-width="2"/><path d="M255 200 L248 212 L262 212 Z" fill="${PIROS}"/>
    ${["−", "−", "−", "−"].map((t, i) => sz(225 + (i % 2) * 22, 128 + Math.floor(i / 2) * 30, t, 'font-weight="700" font-size="18"')).join("")}
    ${sz(310, 100, "megdörzsölt lufi", 'font-size="14"')}${sz(20, 225, "a vízsugár a lufi felé hajlik", `fill="${KEK}" font-weight="700" font-size="14"`)}`),

  /* 2. elektromos inga */
  inga: svg(440, 220, `
    <line x1="60" y1="20" x2="260" y2="20" stroke="#8a6d3b" stroke-width="6"/>
    <line x1="150" y1="20" x2="190" y2="140" stroke="${SZURKE}" stroke-width="1.5"/><circle cx="193" cy="148" r="11" fill="#d1d5db" stroke="${FEK}"/>
    <rect x="215" y="135" width="190" height="16" rx="3" fill="#fde68a" stroke="#a16207" transform="rotate(-8 215 143)"/>
    ${sz(300, 132, "− − − −", `fill="${PIROS}" font-weight="700"`)}${sz(300, 185, "feltöltött vonalzó", 'text-anchor="middle" font-size="14"')}
    ${sz(80, 175, "alufólia golyó", 'text-anchor="middle" font-size="14"')}${sz(80, 193, "cérnán", 'text-anchor="middle" font-size="14"')}
    ${sz(220, 212, "előbb odaugrik, érintés után elugrik", `text-anchor="middle" fill="${KEK}" font-weight="700" font-size="14"`)}`),

  /* 3. házi elektroszkóp */
  befottes: svg(360, 260, `
    <path d="M110 80 L110 235 Q110 248 124 248 L236 248 Q250 248 250 235 L250 80" fill="#eef6ff" stroke="#888" stroke-width="2"/>
    <rect x="100" y="66" width="160" height="16" rx="4" fill="#6b7280"/>
    <line x1="180" y1="30" x2="180" y2="170" stroke="#b45309" stroke-width="3"/><path d="M180 30 q20 -10 0 -18 q-20 -8 0 -16" fill="none" stroke="#b45309" stroke-width="3"/>
    <path d="M180 170 L160 225 M180 170 L200 225" stroke="#9ca3af" stroke-width="7"/>
    ${sz(268, 76, "műanyag fedő", 'font-size="13"')}${sz(198, 24, "rézdrót", 'font-size="13"')}${sz(210, 215, "alufólia csíkok", 'font-size="13"')}${sz(180, 18, "", "")}`),

  /* 4. citromelem */
  citrom: svg(480, 210, `
    ${[0, 1, 2].map(i => { const x = 70 + i * 130; return `<ellipse cx="${x}" cy="130" rx="52" ry="38" fill="#fde047" stroke="#ca8a04" stroke-width="2"/><rect x="${x - 26}" y="70" width="8" height="55" fill="#b45309"/><rect x="${x + 18}" y="70" width="5" height="55" fill="#9ca3af"/>`; }).join("")}
    <path d="M97 70 L97 50 L174 50 L174 70 M227 70 L227 50 L304 50 L304 70" fill="none" stroke="${FEK}" stroke-width="2"/>
    <path d="M44 70 L44 30 L410 30 L410 120" fill="none" stroke="${FEK}" stroke-width="2"/><path d="M334 70 L334 40 L380 40 L380 120" fill="none" stroke="${FEK}" stroke-width="2"/>
    <circle cx="395" cy="135" r="15" fill="#fecaca" stroke="${PIROS}" stroke-width="2"/>${sz(420, 140, "LED", 'font-weight="700"')}
    ${sz(240, 196, "réz (pénzérme/drót) + horganyzott szög, három citrom sorba kötve", 'text-anchor="middle" font-size="13"')}`),

  /* 5. sós és sima jég */
  jeg: svg(440, 200, `
    <ellipse cx="120" cy="150" rx="90" ry="18" fill="#e5e7eb"/><ellipse cx="320" cy="150" rx="90" ry="18" fill="#e5e7eb"/>
    <rect x="85" y="95" width="70" height="55" rx="8" fill="#dbeafe" stroke="#60a5fa" stroke-width="2"/>
    <rect x="290" y="110" width="60" height="40" rx="8" fill="#dbeafe" stroke="#60a5fa" stroke-width="2"/><ellipse cx="320" cy="152" rx="50" ry="9" fill="#93c5fd"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${296 + i * 9}" y="${104 + (i % 2) * 4}" width="4" height="4" fill="#fff" stroke="#999" stroke-width=".5"/>`).join("")}
    ${sz(120, 60, "sima jégkocka", 'text-anchor="middle" font-weight="700"')}${sz(320, 60, "megsózott jégkocka", 'text-anchor="middle" font-weight="700"')}
    ${sz(320, 190, "gyorsabban olvad", `text-anchor="middle" fill="${PIROS}" font-weight="700"`)}`),

  /* 6. hűtés párolgással */
  parolgas: svg(440, 230, `
    ${[[120, "száraz", 21, PIROS], [320, "nedves ruhába tekerve", 17, KEK]].map(([x, f, t, c]) => `<rect x="${x - 9}" y="30" width="18" height="150" rx="9" fill="#fff" stroke="${FEK}" stroke-width="2"/><circle cx="${x}" cy="190" r="16" fill="${c}" stroke="${FEK}" stroke-width="2"/><rect x="${x - 4}" y="${170 - t * 5}" width="8" height="${t * 5 + 10}" fill="${c}"/>${sz(x + 18, 175 - t * 5, t + " °C", `font-weight="700" fill="${c}"`)}${sz(x, 224, f, 'text-anchor="middle" font-size="13"')}`).join("")}
    <rect x="300" y="150" width="40" height="50" rx="6" fill="#bfdbfe" opacity=".7"/>`),

  /* érdekesség: hőerőgépek és motorok hatásfoka */
  hatasfok: oszlop([["gőzmozdony", 10], ["benzinmotor", 30], ["dízelmotor", 40, true], ["villanymotor", 90]], 100, " %", "kb. ennyi százalékát alakítják hasznos munkává a befektetett energiának"),

  /* érdekesség: áramforrások feszültsége */
  feszultsegek: oszlop([["ceruzaelem", 1.5], ["laposelem", 4.5], ["9 V-os elem", 9], ["autó akkumulátora", 12, true]], 12, " V", "a konnektor 230 V-ja ezen a rajzon kb. 20-szor ilyen hosszú oszlop lenne!", 520),

  /* érdekesség: villám és dörgés */
  villam: (() => {
    const x0 = 60, y0 = 230, gw = 360, gh = 190, X = t => x0 + t / 15 * gw, Y = d => y0 - d / 5 * gh;
    let s = "";
    for (let t = 0; t <= 15; t += 3) s += `<line x1="${X(t)}" y1="${y0}" x2="${X(t)}" y2="${Y(5)}" stroke="#e2ded3"/>${sz(X(t), y0 + 18, t, 'text-anchor="middle" font-size="13"')}`;
    for (let d = 1; d <= 5; d++) s += `<line x1="${x0}" y1="${Y(d)}" x2="${X(15)}" y2="${Y(d)}" stroke="#e2ded3"/>${sz(x0 - 8, Y(d) + 4, d, 'text-anchor="end" font-size="13"')}`;
    s += `<line x1="${x0}" y1="${y0}" x2="${X(15) + 14}" y2="${y0}" stroke="${FEK}" stroke-width="2"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${Y(5) - 14}" stroke="${FEK}" stroke-width="2"/>`;
    s += sz(X(15) + 10, y0 + 36, "idő a villám és a dörgés között (s)", 'text-anchor="end" font-weight="700" font-size="13"') + sz(x0 + 8, Y(5) - 16, "távolság (km)", 'font-weight="700" font-size="13"');
    s += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(15)}" y2="${Y(5)}" stroke="${PIROS}" stroke-width="3"/><circle cx="${X(6)}" cy="${Y(2)}" r="5" fill="${KEK}"/>` + sz(X(6) + 10, Y(2) + 22, "6 s → 2 km", `fill="${KEK}" font-weight="700"`);
    return svg(460, 280, s);
  })(),
};

export const TARTALEK_VIII_2 = {
  29: {
    abrak: ABRAK_T,
    szoveg: `## Kísérletek – hő és elektromosság

Ha a pótlás után marad idő, ezeket a rövid kísérleteket bárki elvégezheti – a legtöbbhöz csak egy lufi, a konyha vagy a tolltartó kell. Előbb **tippeld meg**, mi fog történni, és csak utána próbáld ki! A leírásokat a **Kísérlet** fülön találod.`,
    kiserletek: [
      {
        cim: "A lufi elhajlítja a vízsugarat",
        abra: "vizsugar", abraFelirat: "A megdörzsölt lufi magához vonzza a vékony vízsugarat.",
        kerdes: "Hozzáérés nélkül el lehet-e téríteni egy vízsugarat?",
        eszkozok: ["egy lufi", "gyapjúpulóver vagy a saját (száraz) hajad", "vízcsap"],
        menet: ["Nyisd meg a csapot úgy, hogy egészen vékony, egyenletes sugárban folyjon a víz.", "Dörzsöld meg erősen a lufit a hajadon vagy a pulóveren.", "Közelítsd lassan a lufit a vízsugárhoz – ne érj hozzá!"],
        figyeld: ["Merre hajlik a vízsugár?", "Mi történik, ha a lufit többször, erősebben dörzsölöd?"],
        kovetkeztetes: "A lufi dörzsöléskor elektronokat kapott, **negatív** töltésű lett. A vízsugárban a töltések átrendeződnek (**megosztás**): a lufihoz közelebbi oldal pozitívabb lesz, ezért a lufi vonzza a vizet. Minél nagyobb a töltés, annál jobban hajlik el a sugár.",
      },
      {
        cim: "Az elektromos inga",
        abra: "inga", abraFelirat: "Alufólia golyó cérnán és egy feltöltött műanyag vonalzó.",
        kerdes: "Miért ugrik oda a golyó a vonalzóhoz, és miért ugrik el tőle utána?",
        eszkozok: ["egy kis gombóc alufólia (borsónyi)", "vékony cérna", "ragasztószalag, egy asztal széle vagy egy ceruza a felfüggesztéshez", "műanyag vonalzó", "gyapjúsál"],
        menet: ["Ragaszd a cérna egyik végét az alufólia golyóhoz, a másikat egy ceruzához, és lógasd le az asztal széléről.", "Dörzsöld meg a vonalzót a gyapjúval.", "Közelítsd lassan a vonalzót a golyóhoz, és figyeld, mi történik, amikor hozzáér."],
        figyeld: ["Mit csinál a golyó, mielőtt hozzáérne a vonalzóhoz?", "És miután hozzáért?"],
        kovetkeztetes: "Előbb a **megosztás** miatt vonzza a vonalzó a semleges golyót. Amikor hozzáér, a golyó **érintéssel** feltöltődik – ugyanolyan előjelűre, mint a vonalzó –, ezért utána **taszítják** egymást.",
      },
      {
        cim: "Házi elektroszkóp befőttesüvegből",
        abra: "befottes", abraFelirat: "A házi elektroszkóp részei.",
        kerdes: "Lehet-e otthon elektroszkópot készíteni?",
        eszkozok: ["üres befőttesüveg műanyag (vagy kartonból vágott) fedővel", "egy darab vastagabb rézdrót (kb. 15 cm)", "alufólia", "műanyag vonalzó vagy fésű, gyapjú"],
        menet: ["Szúrd át a drótot a fedő közepén (felnőtt segítsen). A felső végét hajlítsd kis spirálba.", "Az alsó végét hajlítsd L alakúra, és akassz rá két egyforma, kb. 1 × 4 cm-es alufólia csíkot úgy, hogy egymás mellett lógjanak.", "Tedd a fedőt az üvegre. Közelíts a drót felső végéhez egy megdörzsölt vonalzóval, majd érintsd is hozzá."],
        figyeld: ["Mit csinálnak az alufólia csíkok, amikor közelíted a vonalzót?", "És ha hozzáérintetted, majd elvetted?", "Mi történik, ha az ujjaddal megérinted a drótot?"],
        kovetkeztetes: "A csíkok **azonos** töltést kapnak, ezért taszítják egymást és szétnyílnak. Ha megérinted a drótot, a töltés a testeden át a földbe távozik (**földelés**), és a csíkok összecsuklanak. A fedőnek **szigetelőnek** kell lennie, különben a töltés elszökne.",
      },
      {
        cim: "Citromelem",
        abra: "citrom", abraFelirat: "Három citromból összekötött áramforrás – a LED halványan világít.",
        kerdes: "Lehet-e áramforrást készíteni citromból?",
        eszkozok: ["3–4 citrom", "ugyanennyi rézpénz vagy rézdrót", "ugyanennyi horganyzott (szürke, cinkbevonatú) szög", "vezetékek krokodilcsipesszel", "egy piros LED (vagy egy multiméter)"],
        menet: ["Nyomkodd meg a citromokat, hogy levesek legyenek. Mindegyikbe szúrj egy rézdarabot és egy szöget, egymástól kb. 2 cm-re.", "Kösd össze az első citrom szögét a második citrom rezével, a második szögét a harmadik rezével (soros kapcsolás).", "Az első citrom rezét és az utolsó citrom szögét kösd a LED két lábához (ha nem világít, fordítsd meg a LED-et)."],
        figyeld: ["Világít-e a LED egy citrommal? És hárommal?", "Ha van multiméter: mekkora egy citrom feszültsége?"],
        kovetkeztetes: "A két különböző fém és a savas citromlé együtt **áramforrás**: egy citrom kb. 0,9 V feszültséget ad. Sorba kötve a feszültségek összeadódnak, ezért három citrom már elég lehet egy LED-hez. Az áramerősség viszont nagyon kicsi – telefont nem lehet vele tölteni.",
        vigyazz: "A szöget és a rezet utána ne edd meg, a citromot dobd ki!",
      },
      {
        cim: "Sós és sima jég",
        abra: "jeg", abraFelirat: "Két egyforma jégkocka – az egyikre sót szórtunk.",
        kerdes: "Miért sózzák télen az utakat?",
        eszkozok: ["két egyforma jégkocka", "két tányér", "konyhasó", "óra"],
        menet: ["Tedd a két jégkockát egy-egy tányérra.", "Az egyikre szórj egy kiskanál sót.", "Figyeld 10–15 percig, és jegyezd fel, melyik olvad gyorsabban."],
        figyeld: ["Melyik jégkocka olvad gyorsabban?", "Mi lehet a tányéron a sózott jég körül?"],
        kovetkeztetes: "A sós víz **alacsonyabb hőmérsékleten fagy meg**, mint a tiszta víz (akár −10 °C körül). Ezért a sózott jég már 0 °C alatt is olvadni kezd. Ezért szórnak sót a jeges utakra – nagy hidegben viszont már a só sem segít.",
      },
      {
        cim: "Hűtés párolgással",
        abra: "parolgas", abraFelirat: "Két hőmérő – az egyiket nedves ruhába tekertük.",
        kerdes: "Hűt-e a párolgás?",
        eszkozok: ["két egyforma hőmérő", "egy kis darab vékony pamut zsebkendő", "langyos víz", "(ha van) egy ventilátor vagy egy füzet legyezőnek"],
        menet: ["Olvasd le mindkét hőmérőt – egyformán mutatnak.", "Az egyik hőmérő gömbjét tekerd be langyos vízbe mártott zsebkendővel.", "Legyezd mindkét hőmérőt 2–3 percig, és olvasd le őket újra."],
        figyeld: ["Melyik hőmérő mutat kevesebbet?", "Miért fázunk, amikor vizesen kilépünk a fürdőből?"],
        kovetkeztetes: "A párolgáshoz hő kell (**párolgáshő**). Ezt a víz a környezetéből – a hőmérőből, a bőrünkből – veszi el, ezért az lehűl. Így hűt az izzadás is; a legyezés gyorsítja a párolgást.",
      },
    ],
  },
  30: {
    abrak: ABRAK_T,
    szoveg: `## Érdekességek – hő és elektromosság

:::erdekes Mennyire jó egy motor?
Egy hőerőgép a fűtőanyag energiájának csak egy részét alakítja munkává – a többi hőként távozik. A régi gőzmozdonyok a szén energiájának alig 10%-át hasznosították, egy mai dízelmotor kb. 40%-át. A villanymotor sokkal jobb: az elektromos energia 90%-át is mozgássá alakíthatja – ezért terjednek az elektromos autók.
:::

[[abra:hatasfok]]

> A hatásfok kb. értékei – minél hosszabb az oszlop, annál kevesebb energia vész el hőként.

:::erdekes James Watt és a „lóerő”
James Watt skót feltaláló a 18. században a gőzgépet annyira megjavította, hogy elindult vele az ipari forradalom. Hogy a bányatulajdonosok megértsék, mire képes a gépe, összehasonlította a lovakkal: így született a **lóerő** (LE). A teljesítmény mértékegységét, a wattot róla nevezték el.
:::

:::erdekes Miért ráz meg a kilincs?
Ha szintetikus szőnyegen vagy autóülésen csúszkálunk, a dörzsölés miatt feltöltődünk. Amikor a fémkilincshez nyúlunk, a töltés egy kis szikra formájában átugrik – ezt érezzük rázásnak. Ilyenkor akár több ezer volt is lehet a feszültség, de a töltés olyan kicsi, hogy nem veszélyes. Télen, száraz levegőben gyakoribb, mert a párás levegő elvezeti a töltést.
:::

:::erdekes Elektromosság a fénymásolóban
A fénymásoló és a lézernyomtató is elektrosztatikával működik: egy henger felületét feltöltik, a fény ott, ahol a lap fehér, „letörli” a töltést. A festékpor csak a feltöltött helyekre tapad – ahol betűk vannak –, majd a papírra kerül, és hővel ráolvasztják.
:::

:::erdekes Milyen messze csapott le?
A villám fénye szinte azonnal ideér, a dörgés hangja viszont csak kb. 340 m-t tesz meg másodpercenként – 3 másodperc alatt kb. 1 km-t. Számold meg a másodperceket a villanás és a dörgés között, és oszd el 3-mal: ennyi kilométerre csapott le a villám.
:::

[[abra:villam]]

> Ha 6 másodperc telik el a villám és a dörgés között, a villám kb. 2 km-re csapott le.

:::erdekes Mekkora feszültségek vesznek körül?
A zseblámpa elemétől a konnektorig nagyon különböző feszültségekkel találkozunk. Az elemekkel nyugodtan kísérletezhetsz, a konnektor 230 V-ja viszont **életveszélyes** – azzal soha ne kísérletezz!
:::

[[abra:feszultsegek]]

:::erdekes Az elektromos angolna
A dél-amerikai elektromos angolna testében több ezer különleges sejt van, amelyek úgy vannak sorba kötve, mint az elemek. Együtt akár 600 V-os áramütést is adhat vele – ezzel kábítja el a zsákmányát, és védekezik.
:::`,
  },
};
