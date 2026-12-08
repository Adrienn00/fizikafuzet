/**
 * VI. osztály – ELEKTROMOS ÉS MÁGNESES JELENSÉGEK feladatai (IV. modul, feladatszámok 7–18).
 * Tanterv (docs/12-tanterv.md): mágnesek, kölcsönhatásuk, pólusok · a Föld mágnessége, iránytű · elektromos feltöltődés,
 * töltés · villám, áram, áramforrások, fogyasztók, áramkörök · vezetők és szigetelők · egyszerű áramkör, elemek, jelek ·
 * izzók soros és párhuzamos kapcsolása · védekezés az áramütés ellen. Kompetenciák: karácsonyfaégő-füzér, rövidzárlat, áramütés.
 */
import { rnd, pick, pickN, shuffle, betu } from "./_helpers.js";
import { soros, parhuzamos, JEL_NEV } from "../drawings/aramkor.js";

/* ---------- példatárak ---------- */
const POLUSOK = [["É", "D"], ["D", "É"], ["É", "É"], ["D", "D"]];
const MAGNES_ANYAG = [["vasszög", true], ["acél olló", true], ["nikkel", true], ["kobalt", true], ["rézérme", false], ["alumíniumdoboz", false], ["fakanál", false], ["műanyag vonalzó", false], ["üvegpohár", false], ["ezüstgyűrű", false], ["papír", false], ["acél gemkapocs", true]];
const IRANYTU = [
  ["Merre mutat az iránytű piros (É) vége, ha nincs a közelében mágnes?", "északra (a Föld mágneses déli pólusa felé, amely a földrajzi északi sark közelében van)"],
  ["Mi történik az iránytűvel, ha egy mágnes É pólusát közelítjük hozzá?", "a tű D (kék) vége a mágnes felé fordul, mert a különböző pólusok vonzzák egymást"],
  ["Miért nem szabad az iránytűt vastárgyak mellett használni?", "mert a vas eltéríti a tűt, és rossz irányt mutat"],
  ["Mire használták a hajósok az iránytűt?", "a tájékozódásra a nyílt tengeren, ahol nincs más viszonyítási pont"],
  ["Miért mutat minden iránytű ugyanarra?", "mert a Föld egy óriási mágnes, és a tű ennek a hatására áll be"],
];
const DORZSOL = [["léggömb", "haj", "−", "+"], ["műanyag vonalzó", "gyapjú pulóver", "−", "+"], ["üvegrúd", "selyemkendő", "+", "−"], ["ebonitrúd", "szőrme", "−", "+"], ["fésű", "száraz haj", "−", "+"]];
const TOLTES_PAR = [["+", "+"], ["−", "−"], ["+", "−"], ["−", "+"]];
const VEZETO = [["réz", "vezető"], ["vas", "vezető"], ["alumínium", "vezető"], ["grafit (ceruzabél)", "vezető"], ["sós víz", "vezető"], ["ezüst", "vezető"], ["fa", "szigetelő"], ["műanyag", "szigetelő"], ["üveg", "szigetelő"], ["gumi", "szigetelő"], ["porcelán", "szigetelő"], ["száraz papír", "szigetelő"], ["levegő", "szigetelő"]];
const VILAGIT = [
  ["A kapcsoló nyitva van.", false, "a kör nincs zárva, nem folyik áram"], ["A kapcsoló zárva van, minden vezeték ép.", true, "zárt áramkör: folyik az áram"],
  ["A kapcsoló zárva, de az egyik vezeték elszakadt.", false, "a kör megszakadt"], ["A kapcsoló zárva, de a körbe egy műanyag vonalzót tettünk a vezeték helyére.", false, "a műanyag szigetelő, nem vezeti az áramot"],
  ["A kapcsoló zárva, a körbe egy vasszöget tettünk a vezeték helyére.", true, "a vas vezető, a kör zárt marad"], ["A kapcsoló zárva, de az elem lemerült.", false, "nincs áramforrás, ami áramot hajtana"],
  ["A kapcsoló zárva, de az izzó kiégett (elszakadt benne a szál).", false, "a kör az izzón belül szakadt meg"],
];
const BIZTONSAG = [
  ["Villámláskor egy magányos fa alá állok.", false, "a villám gyakran a magas, kiálló tárgyakba csap – a fa alatt veszélyes"], ["Villámláskor bemegyek egy épületbe vagy autóba.", true, "ezek védenek a villámtól"],
  ["Vizes kézzel kihúzom a konnektorból a hajszárítót.", false, "a víz vezeti az áramot – áramütés veszélye"], ["A sérült, kilógó szigetelésű kábelt nem használom, szólok egy felnőttnek.", true, "a csupasz vezeték áramütést okozhat"],
  ["Fémtárgyat dugok a konnektorba.", false, "életveszélyes áramütés"], ["A leszakadt villanyvezetéktől messze maradok, és értesítem a felnőtteket.", true, "a földön fekvő vezeték körül is veszélyes lehet"],
  ["Fürdés közben a kád szélére teszem a bekapcsolt telefontöltőt.", false, "a víz és az elektromos készülék együtt életveszélyes"], ["Villámlás idején kijövök a vízből (tó, uszoda).", true, "a víz vezeti az áramot, a villám a vízbe is csaphat"],
  ["Sárkányt eregetek a villanyvezetékek közelében.", false, "a zsinór a vezetékhez érhet"], ["Elemlámpát elemmel használok – az elem nem veszélyes.", true, "a kis zsebelem feszültsége nem okoz áramütést"],
];
const ROVIDZAR = [
  ["Az elem két pólusát közvetlenül egy drót köti össze, izzó nélkül.", true, "az áram a fogyasztót megkerülve, akadálytalanul folyik – a drót és az elem felforrósodik"],
  ["Egy izzó van a körben, a kapcsoló zárva.", false, "az áram a fogyasztón (izzón) át folyik – ez a rendes működés"],
  ["Az izzó két kivezetését egy fémdarab köti össze.", true, "az áram az izzót megkerülve a fémen folyik át; az izzó kialszik, a vezeték melegszik"],
  ["Két izzó van sorosan, a kapcsoló nyitva.", false, "nyitott kör: nem folyik áram"],
  ["A lámpa zsinórjának két drótja a sérült szigetelésnél összeér.", true, "a két vezeték összeérése rövidzárlat – a biztosíték kiold vagy tűz keletkezhet"],
];

/** ["izzo", "izzo", "motor"] → "két izzó és egy villanymotor" */
function darabok(lista) {
  const SZAM = ["", "egy", "két", "három", "négy"], db = {};
  lista.forEach(k => (db[k] = (db[k] || 0) + 1));
  const reszek = Object.entries(db).map(([k, n]) => `${SZAM[n]} ${JEL_NEV[k].replace(/ \(.*\)/, "")}`);
  return reszek.length > 1 ? reszek.slice(0, -1).join(", ") + " és " + reszek[reszek.length - 1] : reszek[0];
}

export default {
  /* ===== 47. Mágnesek ===== */
  7: {
    tipus: "Vonzás vagy taszítás? (mágneses pólusok)",
    alap: { p: [0, 2, 1, 3] },
    uj: () => ({ p: shuffle([0, 1, 2, 3]).slice(0, rnd(3, 4)) }),
    szoveg: p => `Két rúdmágnest egymás felé fordítunk. Vonzzák vagy taszítják egymást?<ul>${p.p.map((k, i) => `<li>${betu(i)} ${POLUSOK[k][0]} pólus a ${POLUSOK[k][1]} pólussal szemben</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["A szabály", "A mágnesnek két pólusa van: északi (É) és déli (D). <b>A különböző pólusok vonzzák, az azonos pólusok taszítják egymást.</b>"]]
        .concat(p.p.map((k, i) => { const [a, b] = POLUSOK[k]; return [`${betu(i)} ${a} – ${b}`, a === b ? "azonos pólusok → <b>taszítják</b> egymást" : "különböző pólusok → <b>vonzzák</b> egymást"]; })),
      valasz: p.p.map((k, i) => `${betu(i)} ${POLUSOK[k][0] === POLUSOK[k][1] ? "taszítás" : "vonzás"}`).join(" · "),
      miert: "Ha egy mágnest kettétörünk, mindkét darabnak lesz É és D pólusa – egyetlen pólusú mágnes nincs.",
    }),
  },
  8: {
    tipus: "Mit vonz a mágnes?",
    alap: { t: ["vasszög", "rézérme", "acél olló", "fakanál", "alumíniumdoboz"] },
    uj: () => ({ t: pickN(MAGNES_ANYAG, 5).map(x => x[0]) }),
    szoveg: p => `Melyik tárgyat vonzza a mágnes? ${p.t.join(", ")}.`,
    megoldas: p => { const igen = p.t.filter(n => MAGNES_ANYAG.find(m => m[0] === n)[1]), nem = p.t.filter(n => !igen.includes(n));
      return {
        lepesek: [["Mit vonz a mágnes?", "A mágnes a <b>vasat, az acélt, a nikkelt és a kobaltot</b> vonzza. A többi fémet (réz, alumínium, ezüst, arany) és a nem fémes anyagokat (fa, műanyag, üveg, papír) <b>nem</b>."],
          ["Szétválogatás", `Vonzza: <b>${igen.join(", ") || "–"}</b> · nem vonzza: <b>${nem.join(", ") || "–"}</b>`]],
        valasz: `Vonzza: ${igen.join(", ") || "–"}. Nem vonzza: ${nem.join(", ") || "–"}.`,
        miert: "Nem minden fém mágneses! A hulladékudvarban így választják szét mágnessel a vasat az alumíniumtól.",
      }; },
  },
  /* ===== 48. A Föld mágnessége, iránytű ===== */
  9: {
    tipus: "Az iránytű és a Föld mágnessége",
    alap: { h: IRANYTU.slice(0, 3) },
    uj: () => ({ h: pickN(IRANYTU, 3) }),
    szoveg: p => `Válaszolj!<ul>${p.h.map((x, i) => `<li>${betu(i)} ${x[0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["A lényeg", "A <b>Föld egy óriási mágnes</b>. Az iránytű egy könnyen forgó kis mágnestű, amely ennek hatására mindig észak–dél irányba áll be."]]
        .concat(p.h.map((x, i) => [`${betu(i)} ${x[0]}`, x[1].charAt(0).toUpperCase() + x[1].slice(1) + "."])),
      valasz: p.h.map((x, i) => `${betu(i)} ${x[1]}`).join(" · "),
      miert: "Érdekes: a Föld mágneses déli pólusa a földrajzi északi sark közelében van – ezért fordul arra az iránytű északi (É) vége.",
    }),
  },
  /* ===== 49. Elektromos feltöltődés ===== */
  10: {
    tipus: "Elektromos feltöltődés dörzsöléssel",
    alap: { d: 0, par: [0, 2] },
    uj: () => ({ d: rnd(0, DORZSOL.length - 1), par: pickN([0, 1, 2, 3], 2) }),
    szoveg: p => { const [a, b, ta] = DORZSOL[p.d]; return `a) Összedörzsölünk két testet – első: ${a}, második: ${b}. Közben az első test elektronokat ${ta === "−" ? "kap" : "ad le"}. Milyen töltésű lesz az első és a második test? b) Vonzzák vagy taszítják egymást a következő töltésű testek? ${p.par.map(k => `(${TOLTES_PAR[k][0]}) és (${TOLTES_PAR[k][1]})`).join("; ")}`; },
    megoldas: p => { const [a, b, ta, tb] = DORZSOL[p.d];
      return {
        lepesek: [
          ["Mi történik dörzsöléskor?", "Minden anyag apró részecskékből, atomokból áll; az atomokban pozitív és negatív (elektronok) töltések vannak. Dörzsöléskor <b>elektronok mennek át</b> az egyik testről a másikra."],
          ["a) A két test töltése", `Aki elektronokat kap, <b>negatív</b> lesz; aki elektronokat ad le, <b>pozitív</b>. Tehát: ${a}: <b>${ta}</b>, ${b}: <b>${tb}</b>.`],
          ["b) Kölcsönhatás", p.par.map(k => { const [x, y] = TOLTES_PAR[k]; return `(${x}) és (${y}): ${x === y ? "azonos töltések → <b>taszítják</b>" : "különböző töltések → <b>vonzzák</b>"} egymást`; }).join("<br>")],
        ],
        valasz: `a) ${a}: ${ta}, ${b}: ${tb} · b) ${p.par.map(k => (TOLTES_PAR[k][0] === TOLTES_PAR[k][1] ? "taszítás" : "vonzás")).join(", ")}`,
        miert: "Ugyanaz a szabály, mint a mágneseknél: az azonosak taszítják, a különbözők vonzzák egymást.",
      }; },
  },
  /* ===== 51. Vezetők és szigetelők ===== */
  11: {
    tipus: "Vezető vagy szigetelő?",
    alap: { t: ["réz", "fa", "grafit (ceruzabél)", "műanyag", "vas", "üveg"] },
    uj: () => ({ t: pickN(VEZETO, 6).map(x => x[0]) }),
    szoveg: p => `Csoportosítsd az anyagokat: elektromos vezető vagy szigetelő? ${p.t.join(", ")}. Miért műanyag a vezetékek külső burkolata?`,
    megoldas: p => { const v = p.t.filter(n => VEZETO.find(x => x[0] === n)[1] === "vezető"), sz = p.t.filter(n => !v.includes(n));
      return {
        lepesek: [["Vezetők", "Az elektromos áramot jól vezetik a <b>fémek</b>, a <b>grafit</b> és a sós víz."], ["Szigetelők", "Nem vezetik: a fa, a műanyag, az üveg, a gumi, a porcelán, a száraz papír, a levegő."],
          ["Szétválogatás", `Vezető: <b>${v.join(", ") || "–"}</b> · szigetelő: <b>${sz.join(", ") || "–"}</b>`], ["A vezeték burkolata", "A rézdrót vezeti az áramot, a műanyag burkolat szigetel: megvéd az áramütéstől és a rövidzárlattól."]],
        valasz: `Vezető: ${v.join(", ") || "–"} · szigetelő: ${sz.join(", ") || "–"}. A burkolat szigetel, hogy ne érjen minket áramütés.`,
        miert: "Az emberi test (és a víz) is vezeti az áramot – ezért veszélyes a vizes kéz és a konnektor.",
      }; },
  },
  /* ===== 52. Az egyszerű áramkör, jelek ===== */
  12: {
    tipus: "Ismerd fel az áramkör elemeit!",
    alap: { e: ["izzo", "izzo"] },
    uj: () => ({ e: pickN(["izzo", "motor", "csengo", "izzo"], rnd(2, 3)) }),
    szoveg: p => `Nevezd meg a kapcsolási rajzon a számokkal jelölt elemeket!<figure class="figure">${soros(p.e, { szamok: true })}</figure>`,
    megoldas: p => { const nevek = ["elem"].concat(p.e).concat(["kapcsolo"]);
      return {
        lepesek: [["Az egyszerű áramkör részei", "<b>Áramforrás</b> (elem), amely áramot hajt · <b>fogyasztó</b> (izzó, motor, csengő), amely működik tőle · <b>kapcsoló</b>, amellyel nyitjuk és zárjuk a kört · <b>vezetékek</b>, amelyek összekötik őket."],
          ["A számok", nevek.map((k, i) => `${i + 1}. ${JEL_NEV[k]}`).join("<br>")]],
        valasz: nevek.map((k, i) => `${i + 1}: ${JEL_NEV[k]}`).join(" · "),
        miert: "A kapcsolási rajzon egyszerű jelekkel ábrázoljuk az elemeket – így a világ bármely részén megértik a rajzot.",
      }; },
  },
  13: {
    tipus: "Világít-e az izzó?",
    alap: { h: VILAGIT.slice(0, 4) },
    uj: () => ({ h: pickN(VILAGIT, 4) }),
    szoveg: p => `Egy elemből, kapcsolóból és izzóból álló áramkörben világít-e az izzó?<ul>${p.h.map((x, i) => `<li>${betu(i)} ${x[0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["A feltétel", "Az izzó akkor világít, ha <b>zárt áramkör</b> van: az áramforrástól a fogyasztón át vissza az áramforrásig megszakítás nélkül, <b>vezetőkön</b> keresztül folyhat az áram, és van, ami hajtja (az elem nincs lemerülve)."]]
        .concat(p.h.map((x, i) => [`${betu(i)}`, `${x[0]} → <b>${x[1] ? "világít" : "nem világít"}</b>, mert ${x[2]}.`])),
      valasz: p.h.map((x, i) => `${betu(i)} ${x[1] ? "igen" : "nem"}`).join(" · "),
      miert: "A kapcsoló nem „ad” áramot – csak zárja vagy megszakítja a kört.",
    }),
  },
  /* ===== 53. Soros és párhuzamos kapcsolás ===== */
  14: {
    tipus: "Mi történik, ha egy izzó kiég? (soros és párhuzamos)",
    alap: { n: 3, kieg: 1, tipus: "soros" },
    uj: () => { const n = rnd(2, 4); return { n, kieg: rnd(0, n - 1), tipus: pick(["soros", "párhuzamos"]) }; },
    szoveg: p => { const e = Array(p.n).fill("izzo"); return `${p.n} izzót ${p.tipus === "soros" ? "sorosan" : "párhuzamosan"} kapcsoltunk egy elemre. Az áramkör zárva van. Kiég a ${p.kieg + 1}. izzó. Hány izzó világít ezután? Miért?<figure class="figure">${(p.tipus === "soros" ? soros : parhuzamos)(e, { zart: true })}</figure>`; },
    megoldas: p => { const vil = p.tipus === "soros" ? 0 : p.n - 1, e = Array(p.n).fill("izzo"), glow = e.map((_, i) => (i === p.kieg || p.tipus === "soros" ? 0 : 1));
      return {
        lepesek: p.tipus === "soros"
          ? [["Soros kapcsolás", "Az izzók egymás után, <b>egyetlen körben</b> vannak: ugyanaz az áram folyik át mindegyiken."], ["Ha egy kiég", "A kör megszakad, az áram sehol sem folyhat – <b>mind kialszik</b>."], ["Rajz", `<figure class="figure">${soros(e, { zart: true, glow, kiegett: [p.kieg] })}</figure>`]]
          : [["Párhuzamos kapcsolás", "Minden izzó <b>külön ágon</b> kapcsolódik az áramforráshoz."], ["Ha egy kiég", `Csak az ő ága szakad meg, a többi ágban tovább folyik az áram – a többi <b>${vil} izzó tovább világít</b>.`], ["Rajz", `<figure class="figure">${parhuzamos(e, { zart: true, glow, kiegett: [p.kieg] })}</figure>`]],
        valasz: `<b>${vil}</b> izzó világít.`,
        miert: p.tipus === "soros" ? "Így működött a régi karácsonyfaégő-füzér: egy kiégett izzó miatt az egész sötét lett." : "A lakásban a lámpák és a készülékek párhuzamosan vannak kapcsolva – ezért nem alszik ki minden, ha egy izzó kiég.",
      }; },
    ell: p => [{ c: "világító izzók száma", a: p.tipus === "soros" ? 0 : p.n - 1, e: "db" }],
  },
  15: {
    tipus: "Rajzold le a kapcsolási rajzot!",
    alap: { n: 2, tipus: "párhuzamos", fogy: ["izzo", "izzo"] },
    uj: () => { const n = rnd(2, 3); return { n, tipus: pick(["soros", "párhuzamos"]), fogy: Array.from({ length: n }, () => pick(["izzo", "izzo", "motor", "csengo"])) }; },
    szoveg: p => `Rajzold le a füzetedbe annak az áramkörnek a kapcsolási rajzát, amelyben egy elem, egy kapcsoló és ${darabok(p.fogy)} van, a fogyasztók <b>${p.tipus}an</b> kapcsolva!`, // "soros" + "an" = sorosan, "párhuzamos" + "an" = párhuzamosan
    megoldas: p => ({
      lepesek: [["Mit jelent?", p.tipus === "soros" ? "Soros: a fogyasztók <b>egymás után, egyetlen körben</b> vannak." : "Párhuzamos: minden fogyasztó <b>külön ágon</b> van, az ágak közös pontokban csatlakoznak."],
        ["A jelek", "Elem: hosszú és rövid vonal · izzó: kör X-szel · motor: kör M-mel · csengő: félkör · kapcsoló: két pont, ferde vonal."],
        ["A rajz", `<figure class="figure">${(p.tipus === "soros" ? soros : parhuzamos)(p.fogy, { zart: false })}</figure>`]],
      valasz: "Lásd a rajzot.",
      miert: "A kapcsolási rajzon a vezetékeket egyenes vonalakkal, derékszögben húzzuk meg – így áttekinthető.",
    }),
  },
  /* ===== 54. Védekezés az áramütés ellen ===== */
  16: {
    tipus: "Helyes vagy veszélyes? (áramütés, villám)",
    alap: { h: BIZTONSAG.slice(0, 4) },
    uj: () => ({ h: pickN(BIZTONSAG, 5) }),
    szoveg: p => `Helyes vagy veszélyes a viselkedés?<ul>${p.h.map((x, i) => `<li>${betu(i)} ${x[0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["Az alapszabályok", "A hálózati áram (konnektor) és a villám <b>életveszélyes</b>. Ne nyúlj sérült vezetékhez, ne használj elektromos készüléket vizes kézzel vagy víz közelében; villámláskor ne állj magányos fa alá, ne maradj a vízben, menj épületbe vagy autóba."]]
        .concat(p.h.map((x, i) => [`${betu(i)}`, `${x[0]} → <b>${x[1] ? "helyes" : "veszélyes"}</b>: ${x[2]}.`])),
      valasz: p.h.map((x, i) => `${betu(i)} ${x[1] ? "helyes" : "veszélyes"}`).join(" · "),
      miert: "A villámhárító a ház tetejéről a földbe vezeti a villámot – így védi meg az épületet.",
    }),
  },
  17: {
    tipus: "★ Rövidzárlat vagy nem?",
    alap: { h: ROVIDZAR.slice(0, 3) },
    uj: () => ({ h: pickN(ROVIDZAR, 3) }),
    szoveg: p => `★ Melyik esetben van rövidzárlat?<ul>${p.h.map((x, i) => `<li>${betu(i)} ${x[0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["Mi a rövidzárlat?", "Rövidzárlatnak nevezzük, ha az áram a <b>fogyasztót megkerülve</b>, közvetlenül, vezetőn át jut vissza az áramforráshoz. Ilyenkor nagyon nagy áram folyik, a vezeték felforrósodik – tűz is keletkezhet. A <b>biztosíték</b> ilyenkor megszakítja a kört."]]
        .concat(p.h.map((x, i) => [`${betu(i)}`, `${x[0]} → <b>${x[1] ? "rövidzárlat" : "nem rövidzárlat"}</b>: ${x[2]}.`])),
      valasz: p.h.map((x, i) => `${betu(i)} ${x[1] ? "igen" : "nem"}`).join(" · "),
      miert: "Ezért nem szabad az elem két pólusát drótdarabbal összekötni – az elem tönkremegy és felforrósodik.",
    }),
  },
  18: {
    tipus: "Mit tegyünk a használt elemekkel és izzókkal?",
    alap: {},
    szoveg: () => "Hová kerüljön a lemerült elem, a kiégett energiatakarékos izzó és a régi elektromos játék? Miért nem szabad a háztartási szemétbe dobni őket?",
    megoldas: () => ({
      lepesek: [["Hova?", "A lemerült elemeket az iskolai vagy bolti <b>elemgyűjtőbe</b>, a kiégett izzókat és a régi elektromos eszközöket <b>elektronikai hulladékgyűjtő</b> helyre visszük."],
        ["Miért?", "Mérgező anyagokat (pl. higanyt, ólmot, kadmiumot) tartalmazhatnak, amelyek a talajba és a vízbe jutva károsítják a környezetet. Ugyanakkor értékes anyagaik (fémek) újrahasznosíthatók."]],
      valasz: "Elemgyűjtőbe és elektronikai hulladékgyűjtőbe – mert mérgező anyagokat tartalmaznak, és az anyaguk újrahasznosítható.",
      miert: "A tanterv is kéri, hogy ismerjük fel, mely elektromos alkatrészeket kell külön gyűjteni és újrahasznosítani.",
    }),
  },
};
