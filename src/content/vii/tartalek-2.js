/**
 * VII. OSZTÁLY · II. MODUL – A 29–30. TARTALÉKÓRA KIEGÉSZÍTŐ ANYAGA (2026-11-27, a tanárnő kérése:
 * „tegyél be esetleg valami kísérleteket, vagy érdekességeket … a modullal kapcsolatosan”).
 * Claude készítette, egyszerű, otthon vagy az osztályban veszélytelenül elvégezhető kísérletek és érdekességek
 * a modul témáiról (Newton I. és III. törvénye, súly, súrlódás, rugalmassági erő). A tartalékóra eredeti
 * szövege (pótlás, ismétlés) megmarad, ez utána jön.
 * Az ábrák (rajzok, grafikonok) is Claude munkái (2026-11-27, a tanárnő kérése: „képeket, ábrákat, grafikonokat is”).
 */
const KEK = "#1d4ed8", PIROS = "#c0392b", ZOLD = "#15803d", FEK = "#111", SZURKE = "#666";
const nyil = (id, c) => `<marker id="${id}" markerWidth="5" markerHeight="5" refX="4.5" refY="2.5" orient="auto"><path d="M0 0 L5 2.5 L0 5z" fill="${c}"/></marker>`;
const svg = (w, h, belso, defs = "") => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="15" style="max-width:${w}px"><defs>${defs}</defs>${belso}</svg>`;
const vonal = (x1, y1, x2, y2, c, id, w = 3) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" marker-end="url(#${id})"/>`;
const szoveg = (x, y, t, o = "") => `<text x="${x}" y="${y}" ${o}>${t}</text>`;

/** Egyszerű grafikon: tengelyek, rács, felirat. pont(x, y) → SVG koordináta. */
function grafikon({ w = 460, h = 290, xmax, ymax, xlep, ylep, xfel, yfel, belso }) {
  const x0 = 60, y0 = h - 50, gw = w - 110, gh = h - 90, X = x => x0 + x / xmax * gw, Y = y => y0 - y / ymax * gh;
  let s = "";
  for (let x = 0; x <= xmax + 1e-9; x += xlep) s += `<line x1="${X(x)}" y1="${y0}" x2="${X(x)}" y2="${Y(ymax)}" stroke="#e2ded3"/>${szoveg(X(x), y0 + 18, x, 'text-anchor="middle" fill="#333" font-size="13"')}`;
  for (let y = ylep; y <= ymax + 1e-9; y += ylep) s += `<line x1="${x0}" y1="${Y(y)}" x2="${X(xmax)}" y2="${Y(y)}" stroke="#e2ded3"/>${szoveg(x0 - 8, Y(y) + 4, y, 'text-anchor="end" fill="#333" font-size="13"')}`;
  s += `<line x1="${x0}" y1="${y0}" x2="${X(xmax) + 14}" y2="${y0}" stroke="${FEK}" stroke-width="2"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${Y(ymax) - 14}" stroke="${FEK}" stroke-width="2"/>`;
  s += szoveg(X(xmax) + 10, y0 + 38, xfel, 'text-anchor="end" font-weight="700"') + szoveg(x0 + 8, Y(ymax) - 16, yfel, 'font-weight="700"');
  return svg(w, h, s + belso(X, Y));
}

const ABRAK_T = {
  /* 1. kísérlet: pohár a papírcsíkon */
  pohar: svg(440, 200, `
    <rect x="20" y="132" width="300" height="14" fill="#c8a26a" stroke="#8a6d3b"/><rect x="40" y="146" width="12" height="50" fill="#a9824f"/><rect x="288" y="146" width="12" height="50" fill="#a9824f"/>
    <rect x="70" y="126" width="330" height="6" fill="#fff" stroke="#999"/>
    <path d="M145 52 L205 52 L198 126 L152 126 Z" fill="#e8f0fe" stroke="${KEK}" stroke-width="2"/><path d="M148 82 L202 82 L198 126 L152 126 Z" fill="#93c5fd"/>
    ${vonal(350, 110, 425, 110, PIROS, "tp1")}${szoveg(388, 98, "gyors rántás", `text-anchor="middle" fill="${PIROS}" font-weight="700"`)}
    ${szoveg(175, 38, "a pohár a helyén marad", 'text-anchor="middle" fill="#111"')}`, nyil("tp1", PIROS)),

  /* 2. kísérlet: érmetorony */
  erme: svg(440, 215, `
    <line x1="20" y1="160" x2="420" y2="160" stroke="#8a6d3b" stroke-width="3"/>
    ${[0, 1, 2, 3, 4].map(i => `<rect x="190" y="${136 - i * 13}" width="70" height="12" rx="4" fill="#f2c94c" stroke="#8a6d1a"/>`).join("")}
    <rect x="290" y="148" width="70" height="12" rx="4" fill="#f2c94c" stroke="#8a6d1a" stroke-dasharray="4 3"/>
    ${vonal(262, 154, 285, 154, SZURKE, "te1", 2)}
    <rect x="40" y="149" width="140" height="10" fill="#ddd" stroke="#555"/>
    ${vonal(60, 182, 170, 182, PIROS, "te2")}${szoveg(115, 199, "gyors ütés a vonalzóval", `text-anchor="middle" fill="${PIROS}" font-weight="700" font-size="13"`)}
    ${szoveg(225, 60, "a többi érme", 'text-anchor="middle"')}${szoveg(225, 78, "egyszerűen lejjebb csúszik", 'text-anchor="middle"')}
    ${szoveg(330, 138, "kiütött érme", 'text-anchor="middle" fill="#555" font-size="13"')}`, nyil("te1", SZURKE) + nyil("te2", PIROS)),

  /* 3. kísérlet: nyers és főtt tojás */
  tojas: svg(440, 220, `
    <ellipse cx="110" cy="120" rx="45" ry="58" fill="#fff7e6" stroke="#b08850" stroke-width="2"/>
    <path d="M85 125 q12 -14 25 0 t25 0" fill="none" stroke="#f59e0b" stroke-width="3"/><path d="M82 140 q14 -14 28 0 t28 0" fill="none" stroke="#f59e0b" stroke-width="3"/>
    <path d="M60 48 A60 25 0 0 1 160 48" fill="none" stroke="${PIROS}" stroke-width="3" marker-end="url(#tt1)"/>
    ${szoveg(110, 205, "nyers: újra forogni kezd", `text-anchor="middle" fill="${PIROS}" font-weight="700"`)}
    <ellipse cx="320" cy="120" rx="45" ry="58" fill="#fff" stroke="#b08850" stroke-width="2"/><circle cx="320" cy="128" r="22" fill="#fbbf24"/>
    <line x1="290" y1="40" x2="350" y2="40" stroke="${SZURKE}" stroke-width="3"/><line x1="290" y1="30" x2="290" y2="50" stroke="${SZURKE}" stroke-width="3"/>
    ${szoveg(320, 205, "főtt: megáll", 'text-anchor="middle" fill="#333" font-weight="700"')}`, nyil("tt1", PIROS)),

  /* 4. kísérlet: mágneses kisautók */
  autok: (() => {
    const auto = (x, szin, nehez) => `<rect x="${x}" y="70" width="110" height="36" rx="8" fill="${szin}" stroke="${FEK}" stroke-width="2"/><rect x="${x + 25}" y="50" width="60" height="24" rx="6" fill="${szin}" stroke="${FEK}" stroke-width="2"/><circle cx="${x + 25}" cy="110" r="12" fill="#333"/><circle cx="${x + 85}" cy="110" r="12" fill="#333"/>${nehez ? `<rect x="${x + 35}" y="34" width="40" height="16" fill="#f9a8d4" stroke="${FEK}"/>${szoveg(x + 55, 28, "+ radír", 'text-anchor="middle" font-size="12"')}` : ""}`;
    return svg(480, 200, `
      <line x1="10" y1="122" x2="470" y2="122" stroke="#999" stroke-width="2"/>
      ${auto(95, "#bfdbfe")}${auto(275, "#fecaca", true)}
      <rect x="205" y="76" width="14" height="24" fill="${PIROS}"/><rect x="261" y="76" width="14" height="24" fill="${PIROS}"/>
      ${vonal(150, 150, 70, 150, KEK, "ta1")}${szoveg(110, 142, "F", `text-anchor="middle" fill="${KEK}" font-weight="700"`)}
      ${vonal(330, 150, 410, 150, KEK, "ta1")}${szoveg(370, 142, "F′", `text-anchor="middle" fill="${KEK}" font-weight="700"`)}
      ${szoveg(240, 180, "F = F′ – a könnyebb autó jobban felgyorsul", 'text-anchor="middle" fill="#111"')}`, nyil("ta1", KEK));
  })(),

  /* 5. kísérlet: összefésült füzetek */
  konyvek: svg(460, 180, `
    <rect x="40" y="50" width="20" height="90" fill="#1d4ed8"/><rect x="400" y="50" width="20" height="90" fill="${PIROS}"/>
    ${Array.from({ length: 9 }, (_, i) => { const y = 56 + i * 10; return i % 2 ? `<line x1="400" y1="${y}" x2="190" y2="${y}" stroke="${PIROS}" stroke-width="3"/>` : `<line x1="60" y1="${y}" x2="270" y2="${y}" stroke="${KEK}" stroke-width="3"/>`; }).join("")}
    <rect x="190" y="45" width="80" height="100" fill="none" stroke="#999" stroke-dasharray="5 4"/>
    ${vonal(36, 95, 5, 95, FEK, "tk1")}${vonal(424, 95, 455, 95, FEK, "tk1")}
    ${szoveg(230, 35, "itt fedik egymást a lapok", 'text-anchor="middle" font-size="13" fill="#555"')}
    ${szoveg(230, 170, "sok lap súrlódása összeadódik", 'text-anchor="middle" fill="#111" font-weight="700"')}`, nyil("tk1", FEK)),

  /* 6. kísérlet: gumi és rugó grafikonja (mintamérés) */
  gumi: grafikon({ xmax: 5, ymax: 10, xlep: 1, ylep: 2, xfel: "tárgyak száma", yfel: "Δl (cm)", belso: (X, Y) => {
    const rugo = [[0, 0], [1, 1.6], [2, 3.2], [3, 4.8], [4, 6.4], [5, 8]], gumi = [[0, 0], [1, 1.3], [2, 2.9], [3, 4.9], [4, 7.3], [5, 10]];
    const pl = (p, c, d) => `<polyline points="${p.map(([x, y]) => X(x) + "," + Y(y)).join(" ")}" fill="none" stroke="${c}" stroke-width="3" ${d || ""}/>` + p.map(([x, y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="4.5" fill="${c}"/>`).join("");
    return pl(rugo, KEK) + pl(gumi, PIROS, 'stroke-dasharray="7 4"') + szoveg(X(5) + 6, Y(8) + 5, "rugó", `fill="${KEK}" font-weight="700"`) + szoveg(X(4) - 12, Y(9.4), "gumi", `fill="${PIROS}" font-weight="700" text-anchor="end"`);
  } }),

  /* érdekességek: kötélhúzás */
  kotel: (() => {
    const ember = (x, dir) => `<circle cx="${x}" cy="62" r="11" fill="none" stroke="${FEK}" stroke-width="3"/><line x1="${x}" y1="73" x2="${x - dir * 14}" y2="118" stroke="${FEK}" stroke-width="3"/><line x1="${x - dir * 14}" y1="118" x2="${x - dir * 30}" y2="158" stroke="${FEK}" stroke-width="3"/><line x1="${x - dir * 14}" y1="118" x2="${x + dir * 2}" y2="158" stroke="${FEK}" stroke-width="3"/><line x1="${x - dir * 5}" y1="92" x2="${x + dir * 28}" y2="96" stroke="${FEK}" stroke-width="3"/>`;
    return svg(520, 230, `
      <line x1="10" y1="160" x2="510" y2="160" stroke="#8a6d3b" stroke-width="3"/>
      <line x1="120" y1="96" x2="400" y2="96" stroke="#a16207" stroke-width="4"/><line x1="260" y1="86" x2="260" y2="106" stroke="${PIROS}" stroke-width="3"/>
      ${ember(95, 1)}${ember(425, -1)}
      ${vonal(130, 78, 185, 78, KEK, "tz1")}${vonal(390, 78, 335, 78, KEK, "tz1")}
      ${szoveg(260, 60, "a kötél ereje: mindkét csapatra egyforma", `text-anchor="middle" fill="${KEK}" font-weight="700" font-size="14"`)}
      ${vonal(75, 172, 10, 172, ZOLD, "tz2", 4)}${vonal(445, 172, 485, 172, ZOLD, "tz2", 4)}
      ${szoveg(260, 200, "a talaj súrlódása dönt:", `text-anchor="middle" fill="${ZOLD}" font-weight="700"`)}${szoveg(260, 220, "a bal oldali csapat jobban megtámaszkodik → ők nyernek", `text-anchor="middle" fill="${ZOLD}" font-size="13"`)}`, nyil("tz1", KEK) + nyil("tz2", ZOLD));
  })(),

  /* érdekességek: rakéta */
  raketa: svg(500, 260, `
    <path d="M160 30 L185 75 L185 175 L135 175 L135 75 Z" fill="#e5e7eb" stroke="${FEK}" stroke-width="2"/><circle cx="160" cy="105" r="11" fill="#bfdbfe" stroke="${FEK}"/>
    <path d="M135 145 L112 180 L135 175 Z M185 145 L208 180 L185 175 Z" fill="${PIROS}" stroke="${FEK}"/>
    <path d="M140 178 Q160 245 180 178 Z" fill="#fb923c"/><path d="M148 178 Q160 222 172 178 Z" fill="#fde047"/>
    ${vonal(235, 205, 235, 250, PIROS, "tr1")}${szoveg(250, 232, "a rakéta hátrafelé löki a gázt", `fill="${PIROS}" font-weight="700" font-size="14"`)}
    ${vonal(235, 115, 235, 45, KEK, "tr2")}${szoveg(250, 75, "a gáz ugyanakkora erővel", `fill="${KEK}" font-weight="700" font-size="14"`)}${szoveg(250, 94, "előre tolja a rakétát", `fill="${KEK}" font-weight="700" font-size="14"`)}`, nyil("tr1", PIROS) + nyil("tr2", KEK)),

  /* érdekességek: egy 50 kg-os tanuló súlya különböző égitesteken (oszlopdiagram) */
  sulyok: (() => {
    const adat = [["Hold", 80], ["Mars", 185], ["Föld", 500], ["Jupiter", 1250]], x0 = 90, gw = 330, mx = 1250;
    return svg(480, 245, adat.map(([nev, G], i) => { const y = 30 + i * 48, w = Math.max(4, G / mx * gw);
      return szoveg(x0 - 10, y + 22, nev, 'text-anchor="end" font-weight="700"') + `<rect x="${x0}" y="${y}" width="${w}" height="32" fill="${nev === "Föld" ? KEK : "#93c5fd"}"/>` + szoveg(w > 300 ? x0 + w - 8 : x0 + w + 8, y + 22, G + " N", w > 300 ? 'text-anchor="end" fill="#fff" font-weight="700"' : 'font-weight="700"'); }).join("")
      + `<line x1="${x0}" y1="22" x2="${x0}" y2="${30 + 4 * 48}" stroke="${FEK}" stroke-width="2"/>` + szoveg(240, 238, "egy 50 kg-os tanuló súlya – a tömege mindenhol 50 kg", 'text-anchor="middle" font-size="13" fill="#333"'));
  })(),
};
export const TARTALEK_VII_2 = {
  29: {
    szoveg: `## Kísérletek az erőkről

Ha marad idő a pótlás után, ezeket a rövid kísérleteket bárki elvégezheti – a legtöbbhöz csak a tolltartó vagy a konyha kell. Mindegyiknél előbb **tippeld meg**, mi fog történni, és csak utána próbáld ki! A kísérletek leírását a **Kísérlet** fülön találod.`,
    abrak: ABRAK_T,
    kiserletezok: ["tehetetlenseg", "hatasok", "surlodas", "rugo"],
    kiserletek: [
      {
        cim: "A pohár és a papírcsík",
        abra: "pohar", abraFelirat: "Gyors rántásnál a pohár a helyén marad.",
        kerdes: "Ki lehet-e húzni egy papírcsíkot egy pohár alól úgy, hogy a pohár ne mozduljon?",
        eszkozok: ["egy műanyag pohár félig vízzel", "egy hosszú, sima papírcsík (pl. egy A4-es lap hosszában félbevágva)", "sima asztallap"],
        menet: ["Tedd a papírcsíkot az asztal szélére úgy, hogy egy része lelógjon, a poharat pedig állítsd a papír közepére.", "Először lassan húzd a papírt – figyeld meg, mi történik a pohárral.", "Állítsd vissza, majd egy hirtelen, gyors, vízszintes rántással húzd ki a papírt."],
        figyeld: ["Mi történt a pohárral a lassú húzásnál?", "És a gyors rántásnál?"],
        kovetkeztetes: "Lassú húzásnál a súrlódási erő elég ideig hat a pohárra ahhoz, hogy a papírral együtt elmozdítsa. Gyors rántásnál nagyon rövid ideig hat, ezért a pohár mozgásállapota alig változik: a **tehetetlensége** miatt a helyén marad (Newton I. törvénye).",
      },
      {
        cim: "Érmetorony",
        abra: "erme", abraFelirat: "A vonalzó csak a legalsó érmét üti ki.",
        kerdes: "Kiüthető-e a torony legalsó érméje úgy, hogy a többi a helyén maradjon?",
        eszkozok: ["5–6 egyforma pénzérme", "egy vonalzó", "sima asztallap"],
        menet: ["Rakd egymásra az érméket egy kis toronnyá.", "Fektesd a vonalzót az asztalra, és egy gyors, lapos mozdulattal üsd ki oldalról a **legalsó** érmét."],
        figyeld: ["Hová került a kiütött érme?", "Mi történt a torony többi részével?"],
        kovetkeztetes: "A vonalzó csak a legalsó érmére hatott erővel, és csak egy pillanatig. A többi érme a tehetetlensége miatt nyugalomban maradt, és egyszerűen lejjebb csúszott – a torony megmaradt.",
      },
      {
        cim: "Nyers vagy főtt?",
        abra: "tojas", abraFelirat: "Egy pillanatra megállítva, majd elengedve.",
        kerdes: "Hogyan lehet feltörés nélkül eldönteni, melyik tojás nyers és melyik főtt?",
        eszkozok: ["egy nyers és egy keményre főtt tojás (otthon, felnőtt engedélyével)", "egy tányér"],
        menet: ["Pörgesd meg a tányéron az egyik tojást.", "Egy ujjal egy pillanatra állítsd meg, és azonnal engedd el.", "Ismételd meg a másik tojással is."],
        figyeld: ["Melyik tojás indult újra forogni, miután elengedted?"],
        kovetkeztetes: "A főtt tojás egyetlen szilárd test: ha megállítod, megáll. A nyers tojásnak csak a héját állítottad meg – a folyékony belseje a **tehetetlensége** miatt tovább forog, és elengedés után újra megforgatja a héjat. Amelyik újraindul, az a nyers.",
      },
      {
        cim: "Mágneses kisautók",
        abra: "autok", abraFelirat: "A két autó egymást taszítja.",
        kerdes: "Ha csak az egyik kisautó mágnese „dolgozik”, melyik autó mozdul el?",
        eszkozok: ["két játék kisautó (könnyen guruló)", "két erős mágnes", "ragasztószalag"],
        menet: ["Ragassz egy-egy mágnest a két kisautó elejére úgy, hogy egymás felé fordítva **taszítsák** egymást.", "Tedd le a két autót egymással szemben, kb. 1 cm-re, fogd meg mindkettőt, majd egyszerre engedd el őket.", "Ismételd meg úgy, hogy az egyik autóra még egy-két radírt is ragasztasz (nehezebb lesz)."],
        figyeld: ["Merre gurulnak az autók?", "Melyik gurul messzebbre, ha az egyik nehezebb?"],
        kovetkeztetes: "Mindkét autó elgurul, ellentétes irányba: ha az egyik mágnes taszítja a másikat, a másik is ugyanakkora erővel taszítja az elsőt (**Newton III. törvénye**). A könnyebb autó jobban felgyorsul, ezért messzebbre gurul.",
      },
      {
        cim: "Az összefésült könyvek",
        abra: "konyvek", abraFelirat: "A lapok egymásba fésülve.",
        kerdes: "Szét lehet-e húzni két könyvet, amelyeknek a lapjait egymásba fésültük?",
        eszkozok: ["két egyforma, puha fedelű füzet vagy vékonyabb könyv"],
        menet: ["Fektesd egymással szembe a két füzetet úgy, hogy a lapjaik egymásba érjenek: felváltva egy lap az egyikből, egy a másikból – legalább 3–4 cm-es átfedéssel.", "Fogd meg a két gerincet, és próbáld széthúzni őket.", "Ismételd meg úgy, hogy csak minden ötödik lapot fésülöd egymásba."],
        figyeld: ["Mennyire nehéz szétválasztani őket?", "Hogyan függ ez attól, hány lapot fésültél össze?"],
        kovetkeztetes: "Egy-egy lap között a súrlódás kicsi, de sok lap súrlódása összeadódik. Ráadásul ha húzod, a lapok egymáshoz szorulnak, nő a felületeket összenyomó erő – és vele a **súrlódási erő** is. Ezért szinte lehetetlen szétszedni őket.",
      },
      {
        cim: "Házi erőmérő befőttesgumiból",
        abra: "gumi", abraFelirat: "Egy mintamérés: a rugó grafikonja egyenes, a gumié egyre meredekebb.",
        kerdes: "Arányos-e a gumi megnyúlása a ráakasztott teherrel?",
        eszkozok: ["egy befőttesgumi", "egy kis műanyag pohár vagy zacskó füllel", "4–5 egyforma tárgy (pl. ceruzaelem vagy nagy csavar)", "vonalzó", "egy szög vagy kampó, amire felakaszthatod"],
        menet: ["Akaszd fel a gumit, a végére a poharat. Mérd meg a gumi hosszát (l₀).", "Tegyél a pohárba egy, majd kettő, három, négy tárgyat, és minden alkalommal mérd meg a gumi hosszát.", "Számold ki a megnyúlásokat (Δl = l − l₀), és írd őket táblázatba a tárgyak számával együtt."],
        figyeld: ["Kétszer annyi tárgytól kétszer annyit nyúlik-e a gumi?", "Visszanyeri-e az eredeti hosszát, ha kiveszed a tárgyakat?"],
        kovetkeztetes: "Kis terhelésnél a megnyúlás nagyjából arányos a terheléssel – ezen az elven működik a dinamométer is. A gumi azonban nem olyan „rendes”, mint egy acélrugó: nagyobb terhelésnél már nem pontosan arányos, ezért a gumiból készült erőmérő pontatlan. A dinamométerben ezért **rugó** van (Hooke törvénye).",
      },
    ],
  },
  30: {
    abrak: ABRAK_T,
    szoveg: `## Érdekességek az erőkről

:::erdekes Ki nyeri a kötélhúzást?
Newton III. törvénye szerint a kötél **mindkét csapatot ugyanakkora erővel** húzza. Akkor hogyan nyerhet valaki? Azon múlik, melyik csapat tud nagyobb erővel megtámaszkodni a talajon! Ezért nyer gyakran az, akinek érdesebb a cipőtalpa, aki mélyebbre ül, és jobban a talajba vájja a sarkát – vagyis akinél **nagyobb a súrlódás**. Jégen, zokniban senki sem nyerne.
:::

[[abra:kotel]]

:::erdekes A biztonsági öv és a légzsák
Ha egy autó 50 km/h-val nekiütközik valaminek, egy pillanat alatt megáll – az utasok azonban a tehetetlenségük miatt ugyanazzal a sebességgel haladnak tovább előre. Az öv és a légzsák feladata, hogy ezt a mozgást **fokozatosan**, hosszabb úton fékezze le, így kisebb erő hat a testünkre. Ezért kell a hátsó ülésen is bekötni magunkat!
:::

:::erdekes Miért seprik a jeget a curlingben?
A curlingben a játékosok a csúszó kő előtt erősen seprik a jeget. A seprés kicsit felmelegíti a jég felszínét, vékony vízréteg keletkezik, és **csökken a súrlódás**. Így a kő messzebbre és egyenesebben csúszik.
:::

:::erdekes Sima gumi a versenyautón
A Forma–1-es autók száraz pályán teljesen sima, mintázat nélküli gumival mennek: így nagyobb felületen érintkeznek az aszfalttal, és a puha gumi szinte „rátapad” a pályára. Esőben viszont mintázott gumit tesznek fel, mert a barázdák elvezetik a vizet – különben az autó a vízrétegen csúszna, és elveszne a tapadás.
:::

:::erdekes Hooke titkosírása
Robert Hooke 1676-ban először csak egy betűhalmazt tett közzé: **ceiiinosssttuv**. Így senki nem lophatta el a felfedezését, de később bizonyítani tudta, hogy ő jött rá elsőként. Két évvel később árulta el a megfejtést: *ut tensio, sic vis* – latinul: „amilyen a megnyúlás, olyan az erő”. Ez a rugalmassági erő törvénye.
:::

:::erdekes Miért nem lehet a rakétának „mihez nyomódnia”?
Sokan azt hiszik, hogy a rakéta a levegőről rugaszkodik el. Valójában a világűrben, ahol nincs levegő, is gyorsul: a hajtóművek nagy sebességgel hátrafelé lövik ki a forró gázokat, a gázok pedig – Newton III. törvénye szerint – ugyanakkora erővel előre tolják a rakétát.
:::

[[abra:raketa]]

:::erdekes Mennyit nyomsz a Holdon, a Marson, a Jupiteren?
A tömeged mindenhol ugyanannyi, a súlyod viszont attól függ, mennyire erősen vonz az égitest. Egy 50 kg-os tanuló súlya a Földön kb. 500 N, a Holdon kb. 80 N, a Marson kb. 185 N, a Jupiteren pedig kb. 1250 N lenne – ott fel sem tudna állni!
:::

[[abra:sulyok]]

> Egy 50 kg-os tanuló súlya különböző égitesteken (g: Hold ≈ 1,6 N/kg, Mars ≈ 3,7 N/kg, Föld ≈ 10 N/kg, Jupiter ≈ 25 N/kg).`,
  },
};
