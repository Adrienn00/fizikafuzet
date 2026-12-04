/**
 * VI. osztály – HŐJELENSÉGEK feladatai.
 * Tanterv (docs/12-tanterv.md): hőállapot, hőmérsékleti egyensúly, hőmérséklet, termikus érintkezés · a hőmérséklet mérése,
 * skálák · melegítés, hűtés (a hő terjedése) · hőtágulás/összehúzódás, alkalmazások · halmazállapot-változások
 * (a víz rendellenes viselkedése, a víz körforgása). Kompetenciák: napi hőmérséklet-grafikon, átlaghőmérséklet,
 * hőmérséklet forralás közben, egy rúd hossza melegítés közben.
 * m3 = III. modul (39–42. óra), feladatszámok 20–28 · m4 = IV. modul (43–46. óra), feladatszámok 1–6.
 */
import { rnd, pick, pickN, f, betu, table } from "./_helpers.js";

const fok = t => (t > 0 ? "+" : t < 0 ? "−" : "") + f(Math.abs(t)) + " °C";

/** Hőmérséklet–idő grafikon (negatív értékekkel is). pts: [[x, t], …] */
function tgraph(pts, { xl = "óra", xmax, xstep, tmin, tmax, tstep = 5, labels = [] }) {
  const W = 420, H = 260, x0 = 50, y0 = 225, gw = 340, gh = 195, X = x => x0 + x / xmax * gw, Y = t => y0 - (t - tmin) / (tmax - tmin) * gh;
  let s = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12">`;
  for (let t = tmin; t <= tmax; t += tstep) s += `<line x1="${x0}" y1="${Y(t)}" x2="${X(xmax)}" y2="${Y(t)}" stroke="${t === 0 ? "#555" : "#d9d6cc"}" stroke-width="${t === 0 ? 1.5 : 1}"/><text x="${x0 - 6}" y="${Y(t) + 4}" text-anchor="end" fill="#333">${t}</text>`;
  for (let x = 0; x <= xmax; x += xstep) s += `<line x1="${X(x)}" y1="${Y(tmin)}" x2="${X(x)}" y2="${Y(tmax)}" stroke="#ece9e0"/><text x="${X(x)}" y="${y0 + 16}" text-anchor="middle" fill="#333">${x}</text>`;
  s += `<line x1="${x0}" y1="${y0}" x2="${X(xmax) + 12}" y2="${y0}" stroke="#111" stroke-width="2"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${Y(tmax) - 12}" stroke="#111" stroke-width="2"/>`;
  s += `<text x="${X(xmax) + 10}" y="${y0 + 16}" fill="#111">${xl}</text><text x="${x0 + 6}" y="${Y(tmax) - 14}" fill="#111">t (°C)</text>`;
  s += `<polyline points="${pts.map(([x, t]) => X(x) + "," + Y(t)).join(" ")}" fill="none" stroke="#d9472b" stroke-width="3" stroke-linejoin="round"/>`;
  pts.forEach(([x, t]) => (s += `<circle cx="${X(x)}" cy="${Y(t)}" r="3" fill="#d9472b"/>`));
  labels.forEach(([x, t, txt]) => (s += `<text x="${X(x)}" y="${Y(t) - 8}" fill="#2747ff" font-weight="bold" text-anchor="middle">${txt}</text>`));
  return s + "</svg>";
}

/* ---------- példatárak ---------- */
const EGYENSULY = [
  ["Egy pohár 80 °C-os teát a 20 °C-os szobában hagyunk.", "a tea", "a szoba levegője", "kb. 20 °C (a szoba hőmérséklete)", "A szoba sokkal nagyobb, mint a tea, ezért alig melegszik – a tea hűl le a szoba hőmérsékletére."],
  ["Egy 5 °C-os kólásüveget a 25 °C-os konyhapultra teszünk.", "a konyha levegője", "a kóla", "kb. 25 °C (a konyha hőmérséklete)", "A kóla melegszik fel, amíg el nem éri a környezet hőmérsékletét."],
  ["A 36 °C-os kezedet a 10 °C-os patakvízbe dugod.", "a kezed", "a víz", "a kezed lehűl, a víz alig melegszik", "A patak sok vizet szállít, a kezed ad le hőt – ezért érzed hidegnek."],
  ["Egy forró (100 °C-os) vasgolyót a 20 °C-os vízbe dobunk.", "a vasgolyó", "a víz", "a kettő között, 20 °C és 100 °C közé", "A golyó hűl, a víz melegszik, amíg egyforma nem lesz a hőmérsékletük."],
  ["Egy 0 °C-os jégkockát a 22 °C-os üdítőbe teszünk.", "az üdítő", "a jégkocka", "0 °C és 22 °C közé", "Az üdítő ad hőt a jégnek: a jég elolvad, az üdítő lehűl."],
  ["A lázas gyerek (39 °C) homlokára 15 °C-os vizes borogatást teszünk.", "a gyerek homloka", "a borogatás", "a kettő között; a borogatás felmelegszik", "A borogatás hőt vesz fel – ezért kell időnként újra hideg vízbe mártani."],
];
const TERJEDES = [
  ["A forró teába tett kanál nyele is felmelegszik.", "hővezetés", "a hő a kanál anyagában részecskéről részecskére terjed"],
  ["A Nap felmelegíti a Földet a légüres világűrön át.", "hősugárzás", "a sugárzáshoz nem kell anyag"],
  ["A radiátor fölött felszálló meleg levegő az egész szobát felmelegíti.", "hőáramlás", "a meleg levegő felszáll, a hideg lesüllyed – a levegő körbeáramlik"],
  ["A tábortűz mellett az arcunk felmelegszik.", "hősugárzás", "a tűz sugárzása érzékelhető hőként"],
  ["A fazékban melegített víz alulról felfelé áramlik.", "hőáramlás", "a meleg víz felszáll, a hidegebb lesüllyed"],
  ["A vasaló talpa felmelegíti az inget.", "hővezetés", "a két test közvetlenül érintkezik"],
  ["A kályha a szoba túlsó felében is melegít, ha szembefordulunk vele.", "hősugárzás", "a kályha felől sugárzás érkezik"],
  ["A forró aszfalt fölött remeg a levegő.", "hőáramlás", "a felmelegedett levegő felfelé áramlik"],
];
const VEZETO = [
  ["réz", "jó"], ["alumínium", "jó"], ["vas", "jó"], ["ezüst", "jó"], ["fa", "rossz"], ["műanyag", "rossz"], ["gyapjú", "rossz"],
  ["levegő", "rossz"], ["hungarocell", "rossz"], ["üveg", "rossz"], ["parafa", "rossz"],
];
const TAGULAS = [
  ["A sínek között nyáron kisebb, télen nagyobb a hézag.", "Nyáron a sín melegebb, kitágul (hosszabb lesz), télen összehúzódik. A hézag nélkül nyáron elgörbülnének a sínek."],
  ["A villanyvezetékek nyáron jobban belógnak, mint télen.", "Melegben a vezeték megnyúlik, ezért jobban belóg; télen összehúzódik, feszesebb lesz."],
  ["A szorosan rátekert befőttesüveg-tetőt meleg víz alá tartva könnyebb lecsavarni.", "A fémtető jobban tágul a melegtől, mint az üveg, ezért kissé meglazul."],
  ["A hidak végén fémfogas „dilatációs hézag” van.", "A híd nyáron hosszabb, télen rövidebb – a hézag helyet ad a tágulásnak."],
  ["A napon hagyott, felfújt léggömb kidurranhat.", "A melegben a benne levő levegő kitágul, és szétfeszíti a léggömböt."],
  ["A hőmérőben a folyadékszál felfelé kúszik, ha meleg van.", "A folyadék melegítéskor kitágul – ezen alapul a hőmérő működése."],
  ["A forró vízzel leöntött vastag üvegpohár elrepedhet.", "A belső fele gyorsan tágul, a külső még nem – a feszültségtől megreped."],
];
const VALTOZAS = [
  ["A jégkocka az asztalon vízzé válik.", "olvadás", "szilárd → folyékony"], ["Télen a pocsolya befagy.", "fagyás", "folyékony → szilárd"],
  ["A kiteregetett ruha megszárad.", "párolgás", "folyékony → légnemű (a felszínen, bármilyen hőmérsékleten)"], ["A víz a fazékban bugyog 100 °C-on.", "forrás", "folyékony → légnemű (a folyadék belsejében is)"],
  ["A hideg ablaküveg bepárásodik.", "lecsapódás", "légnemű → folyékony"], ["A naftalin (molyirtó) lassan „eltűnik” a szekrényben.", "szublimáció", "szilárd → légnemű, olvadás nélkül"],
  ["Hideg téli éjszakán zúzmara lesz a faágakon.", "kicsapódás", "légnemű → szilárd"], ["A gyertya viasza a láng mellett megfolyik.", "olvadás", "szilárd → folyékony"],
  ["Reggel harmatcseppek vannak a fűszálakon.", "lecsapódás", "légnemű → folyékony"], ["Az olvadt vas az öntőformában megszilárdul.", "fagyás (dermedés)", "folyékony → szilárd"],
];
const PAROLGAS = [
  ["A vizes ruhát kiteregetjük, nem összegyűrve hagyjuk.", "nagyobb a felület"], ["A hajat hajszárítóval szárítjuk.", "melegebb és áramlik a levegő"],
  ["Nyáron hamarabb felszárad a pocsolya, mint ősszel.", "magasabb a hőmérséklet"], ["Szeles időben gyorsan szárad a ruha.", "a szél elviszi a párát"],
  ["A forró levest kistányérba töltve hamarabb kihűl.", "nagyobb a felület"], ["A tálban kiöntött víz hamarabb elpárolog, mint a pohárban levő.", "nagyobb a felület"],
];
const RENDELLENES = [
  ["Miért úszik a jég a vízen?", "A víz fagyáskor kitágul, ezért a jég sűrűsége kisebb, mint a vízé (0,9 g/cm³ < 1 g/cm³)."],
  ["Miért felülről fagynak be a tavak?", "A víz 4 °C-on a legsűrűbb, ez lesüllyed a tó aljára; a hidegebb víz fent marad, és ott fagy meg."],
  ["Miért élhetnek túl a halak télen a befagyott tóban?", "A jég felül szigetel, alul a víz kb. 4 °C-os marad – nem fagy be az aljáig."],
  ["Miért reped szét a vízzel teli üveg a fagyasztóban?", "A víz fagyáskor kitágul (térfogata kb. egytizedével nő), és szétfeszíti az üveget."],
  ["Miért repednek meg télen a kövek, utak?", "A repedésekbe jutó víz megfagy, kitágul, és szétfeszíti a követ – ez a fagyaprózódás."],
];

export const m3 = {
  /* ===== 39. Hőállapot, hőmérséklet, hőmérsékleti egyensúly ===== */
  20: {
    tipus: "Hőmérsékleti egyensúly: ki ad hőt, mi lesz a végén?",
    alap: { h: EGYENSULY.slice(0, 3) },
    uj: () => ({ h: pickN(EGYENSULY, 3) }),
    szoveg: p => `Melyik test ad hőt, melyik vesz fel? Mekkora lesz körülbelül a közös hőmérséklet?<ul>${p.h.map((x, i) => `<li>${betu(i)} ${x[0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["A szabály", "Ha két különböző hőmérsékletű test érintkezik (termikus érintkezés), a <b>melegebb hőt ad át a hidegebbnek</b>, amíg a hőmérsékletük egyforma nem lesz: ez a <b>hőmérsékleti egyensúly</b>. A közös hőmérséklet a kettő között van."]]
        .concat(p.h.map((x, i) => [`${betu(i)}`, `Hőt ad: <b>${x[1]}</b> · hőt vesz fel: <b>${x[2]}</b> · a végén: ${x[3]}.<br><span class="caption">${x[4]}</span>`])),
      valasz: p.h.map((x, i) => `${betu(i)} ${x[1]} ad hőt; végül ${x[3]}`).join(" · "),
      miert: "A hő mindig magától a melegebb testtől a hidegebb felé „folyik” – fordítva soha.",
    }),
  },
  /* ===== 40. A hőmérséklet mérése, skálák ===== */
  21: {
    tipus: "Hőmérő leolvasása (beosztásérték, fagypont alatt is)",
    alap: { fo: 10, oszt: 5, szam: -10, lefele: 3 },
    uj: () => { const fo = pick([5, 10]), oszt = pick([5, 10]), szam = pick([-20, -10, 0, 10, 20, 30]); return { fo, oszt, szam, lefele: Math.random() < .5 ? rnd(1, oszt - 1) : -rnd(1, oszt - 1) }; },
    szoveg: p => `Egy hőmérőn két számozott vonás között ${p.fo} °C a különbség, ezt ${p.oszt} egyenlő részre osztották. A folyadékszál teteje a ${fok(p.szam)}-os vonás ${p.lefele > 0 ? "alatt" : "fölött"} a ${Math.abs(p.lefele)}. kis vonásnál van. a) Mekkora a beosztásérték? b) Hány fokot mutat a hőmérő?`,
    megoldas: p => { const b = p.fo / p.oszt, T = p.szam - p.lefele * b;
      return {
        lepesek: [["a) Beosztásérték", `<span class="formula">${p.fo} °C : ${p.oszt} = ${f(b)} °C</span>`],
          ["b) Leolvasás", `A ${fok(p.szam)}-os vonástól ${Math.abs(p.lefele)} kis vonást ${p.lefele > 0 ? "<b>lefelé</b> (hidegebb felé)" : "<b>felfelé</b> (melegebb felé)"} lépünk: <span class="formula">${f(p.szam)} ${p.lefele > 0 ? "−" : "+"} ${Math.abs(p.lefele)} · ${f(b)} = ${f(T)} °C</span>`]],
        valasz: `a) ${f(b)} °C · b) <b>${fok(T)}</b>`,
        miert: "Nulla alatt vigyázz: lefelé haladva a számok negatívak és egyre „nagyobbak” (−10 °C hidegebb, mint −5 °C).",
      }; },
    ell: p => [{ c: "a) beosztás", a: p.fo / p.oszt, e: "°C" }, { c: "b) hőmérséklet", a: p.szam - p.lefele * p.fo / p.oszt, e: "°C" }],
  },
  22: {
    tipus: "Hőmérséklet-változás (negatív értékekkel)",
    alap: { t1: -5, t2: 7, hol: "Csíkszeredában egy januári napon" },
    uj: () => { const t1 = rnd(-18, 8); let d = rnd(3, 18); if (Math.random() < .3) d = -d; return { t1, t2: t1 + d, hol: pick(["Csíkszeredában egy januári napon", "Gyergyóban egy decemberi napon", "Kolozsváron egy márciusi napon", "a Hargitán egy februári napon", "Székelyudvarhelyen egy novemberi napon"]) }; },
    szoveg: p => `${p.hol[0].toUpperCase() + p.hol.slice(1)} reggel ${fok(p.t1)}, délután ${fok(p.t2)} volt. Mennyit változott a hőmérséklet? Emelkedett vagy csökkent?`,
    megoldas: p => { const d = p.t2 - p.t1;
      return {
        adatok: [`t₁ = ${fok(p.t1)}`, `t₂ = ${fok(p.t2)}`], keres: ["Δt = ?"],
        lepesek: [["A változás", `Mindig a <b>későbbi</b> értékből vonjuk ki a korábbit: <span class="formula">Δt = t₂ − t₁ = (${f(p.t2)}) − (${f(p.t1)}) = ${f(d)} °C</span>`],
          ["Számegyenesen", `${fok(p.t1)}-tól ${fok(p.t2)}-ig ${Math.abs(d)} lépés ${d > 0 ? "fölfelé" : "lefelé"}${p.t1 < 0 && p.t2 > 0 ? " (előbb 0-ig, aztán tovább)" : ""}.`]],
        valasz: `A hőmérséklet <b>${Math.abs(d)} °C-kal ${d > 0 ? "emelkedett" : "csökkent"}</b>.`,
        miert: "Negatívból pozitívba: a két szám távolsága a 0-tól összeadódik (pl. −5-től +7-ig: 5 + 7 = 12 fok).",
      }; },
    ell: p => [{ c: "a változás nagysága", a: Math.abs(p.t2 - p.t1), e: "°C" }],
  },
  23: {
    tipus: "Celsius-skála és Kelvin-skála",
    alap: { t: 25, T: 300 },
    uj: () => ({ t: rnd(-40, 100), T: rnd(230, 380) }),
    szoveg: p => `a) Hány kelvin ${fok(p.t)}? b) Hány Celsius-fok ${p.T} K?`,
    megoldas: p => ({
      lepesek: [["A két skála", "A Celsius-skálán a víz fagyáspontja 0 °C, forráspontja 100 °C. A Kelvin-skála ugyanakkora lépésekben, de 273 fokkal „lejjebb” kezdődik: 0 °C = 273 K, 100 °C = 373 K."],
        ["a)", `<span class="formula">T = t + 273 = ${f(p.t)} + 273 = ${p.t + 273} K</span>`], ["b)", `<span class="formula">t = T − 273 = ${p.T} − 273 = ${p.T - 273} °C</span>`]],
      valasz: `a) <b>${p.t + 273} K</b> · b) <b>${fok(p.T - 273)}</b>`,
      miert: "A Kelvin-skálán nincs negatív hőmérséklet: a 0 K a lehető leghidegebb állapot.",
    }),
    ell: p => [{ c: "a) T", a: p.t + 273, e: "K" }, { c: "b) t", a: p.T - 273, e: "°C" }],
  },
  24: {
    tipus: "A napi hőmérséklet grafikonjának leolvasása",
    alap: { lo: -4, hi: 6, ora: 9 },
    uj: () => { const lo = rnd(-12, 18); return { lo, hi: lo + rnd(6, 14), ora: pick([6, 9, 12, 18, 21]) }; },
    szoveg: p => { const pts = napiPontok(p); return `A grafikon egy nap hőmérsékletét mutatja.<figure class="figure">${tgraph(pts, { xmax: 24, xstep: 3, tmin: Math.floor((p.lo - 2) / 5) * 5, tmax: Math.ceil((p.hi + 2) / 5) * 5 })}</figure>a) Hány fok volt ${p.ora} órakor? b) Mikor volt a legmelegebb, és hány fok volt? c) Mekkora volt a napi hőingadozás (a legmagasabb és a legalacsonyabb hőmérséklet különbsége)?`; },
    megoldas: p => { const pts = napiPontok(p), T = pts.find(([h]) => h === p.ora)[1];
      return {
        lepesek: [["a) Leolvasás", `A ${p.ora}-es órától függőlegesen felmegyünk a görbéig, onnan vízszintesen a hőmérséklet-tengelyig: <b>${fok(T)}</b>.`],
          ["b) A legmagasabb pont", `A görbe teteje 15 órakor van: <b>${fok(p.hi)}</b>. (A legalacsonyabb hajnali 3-kor: ${fok(p.lo)}.)`],
          ["c) Ingadozás", `<span class="formula">${f(p.hi)} − (${f(p.lo)}) = ${p.hi - p.lo} °C</span>`]],
        valasz: `a) ${fok(T)} · b) 15 órakor, ${fok(p.hi)} · c) ${p.hi - p.lo} °C`,
        miert: "A nap a délután közepén melegíti fel a legjobban a levegőt, hajnalban pedig a leghidegebb – ezért ilyen alakú a görbe.",
      }; },
    ell: p => [{ c: "a) hőmérséklet", a: napiPontok(p).find(([h]) => h === p.ora)[1], e: "°C" }, { c: "c) ingadozás", a: p.hi - p.lo, e: "°C" }],
  },
  /* ===== 41. Melegítés, hűtés, a hő terjedése ===== */
  25: {
    tipus: "Hogyan terjed a hő? (vezetés, áramlás, sugárzás)",
    alap: { h: TERJEDES.slice(0, 3) },
    uj: () => ({ h: pickN(TERJEDES, 4) }),
    szoveg: p => `Melyik módon terjed a hő: hővezetéssel, hőáramlással vagy hősugárzással?<ul>${p.h.map((x, i) => `<li>${betu(i)} ${x[0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["A három mód", "<b>Hővezetés:</b> a testek érintkeznek, a hő az anyagon belül terjed (szilárd testekben). <b>Hőáramlás:</b> a meleg folyadék vagy gáz maga mozog, és viszi a hőt. <b>Hősugárzás:</b> anyag nélkül is terjed (a Nap, a tűz melege)."]]
        .concat(p.h.map((x, i) => [`${betu(i)}`, `${x[0]} → <b>${x[1]}</b>, mert ${x[2]}.`])),
      valasz: p.h.map((x, i) => `${betu(i)} ${x[1]}`).join(" · "),
      miert: "Egy jó kályha mindhárom módon melegít: a falát érintve vezetéssel, a levegőt körbeáramoltatva, és sugárzással.",
    }),
  },
  26: {
    tipus: "Jó vagy rossz hővezető?",
    alap: { a: ["réz", "fa", "alumínium", "gyapjú", "műanyag"] },
    uj: () => ({ a: pickN(VEZETO, 5).map(x => x[0]) }),
    szoveg: p => `Csoportosítsd az anyagokat: jó hővezető vagy rossz hővezető (hőszigetelő)? ${p.a.join(", ")}. Miért fából vagy műanyagból készül a fazék füle?`,
    megoldas: p => { const jo = p.a.filter(x => (VEZETO.find(v => v[0] === x) || [])[1] === "jó"), rossz = p.a.filter(x => !jo.includes(x));
      return {
        lepesek: [["Melyik a jó hővezető?", "A <b>fémek</b> jó hővezetők. A fa, a műanyag, az üveg, a gyapjú és a levegő <b>rossz hővezetők</b> – hőszigetelők."],
          ["Csoportosítás", `Jó hővezető: <b>${jo.join(", ") || "–"}</b> · Rossz hővezető: <b>${rossz.join(", ") || "–"}</b>`],
          ["A fazék füle", "A füle rossz hővezetőből készül, hogy a hő ne jusson el a kezünkig, és ne égessük meg magunkat."]],
        valasz: `Jó: ${jo.join(", ") || "–"} · rossz: ${rossz.join(", ") || "–"}. A fazék füle hőszigetelő, hogy ne égesse meg a kezünket.`,
        miert: "A téli kabát és a madarak felborzolt tolla azért melegít, mert sok levegőt zár be – a levegő rossz hővezető.",
      }; },
  },
  /* ===== 42. Hőtágulás ===== */
  27: {
    tipus: "Hőtágulás és összehúzódás a mindennapokban",
    alap: { h: TAGULAS.slice(0, 3) },
    uj: () => ({ h: pickN(TAGULAS, 3) }),
    szoveg: p => `Magyarázd meg!<ul>${p.h.map((x, i) => `<li>${betu(i)} ${x[0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["A szabály", "Melegítéskor a testek (szilárd, folyékony, légnemű) <b>kitágulnak</b>, hűtéskor <b>összehúzódnak</b>. A gázok tágulnak a legjobban, a szilárd testek a legkevésbé."]]
        .concat(p.h.map((x, i) => [`${betu(i)}`, x[1]])),
      valasz: p.h.map((x, i) => `${betu(i)} ${x[1]}`).join(" "),
      miert: "A mérnököknek mindig számolniuk kell a hőtágulással – ezért vannak hézagok a járdalapok, a sínek és a hidak között.",
    }),
  },
  28: {
    tipus: "★ A rúd hossza melegítés közben (táblázat)",
    alap: { L0: 1000, per10: 0.2, t: 60 },
    uj: () => ({ L0: pick([500, 1000, 2000]), per10: pick([0.1, 0.2, 0.25, 0.4]), t: pick([50, 60, 70, 80, 90]) }),
    szoveg: p => `★ Egy fémrúd hosszát mértük melegítés közben. Hány milliméter lesz a hossza ${p.t} °C-on, ha így folytatódik?` + table([["t (°C)", "20", "30", "40", "50"], ["hossz (mm)"].concat([20, 30, 40, 50].map(t => f(p.L0 + (t - 20) / 10 * p.per10, 2)))]),
    megoldas: p => { const L = p.L0 + (p.t - 20) / 10 * p.per10;
      return {
        lepesek: [["Mennyit nő 10 fokonként?", `A táblázatból: minden 10 °C-os melegítés <b>${f(p.per10, 2)} mm</b>-rel hosszabbítja a rudat – mindig ugyanannyival.`],
          ["Mennyi a teljes melegítés?", `20 °C-ról ${p.t} °C-ra: ${p.t - 20} °C, vagyis ${(p.t - 20) / 10}-szer 10 fok.`],
          ["A hossz", `<span class="formula">${f(p.L0, 2)} + ${(p.t - 20) / 10} · ${f(p.per10, 2)} = ${f(L, 2)} mm</span>`]],
        valasz: `<b>${f(L, 2)} mm</b>`,
        miert: "A megnyúlás (kis melegítésnél) egyenesen arányos a hőmérséklet-változással – ugyanúgy, mint a rugónál a tömeggel.",
      }; },
    ell: p => [{ c: "hossz", a: p.L0 + (p.t - 20) / 10 * p.per10, e: "mm", tol: .005 }],
  },
};

export const m4 = {
  /* ===== 43. Halmazállapot-változások ===== */
  1: {
    tipus: "Melyik halmazállapot-változás?",
    alap: { h: VALTOZAS.slice(0, 5) },
    uj: () => ({ h: pickN(VALTOZAS, 5) }),
    szoveg: p => `Nevezd meg a halmazállapot-változást, és írd mellé, milyen halmazállapotból milyenbe alakul az anyag!<ul>${p.h.map((x, i) => `<li>${betu(i)} ${x[0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["A hat átalakulás", "szilárd → folyékony: <b>olvadás</b> · folyékony → szilárd: <b>fagyás</b> · folyékony → légnemű: <b>párolgás, forrás</b> · légnemű → folyékony: <b>lecsapódás</b> · szilárd → légnemű: <b>szublimáció</b> · légnemű → szilárd: <b>kicsapódás</b>"]]
        .concat(p.h.map((x, i) => [`${betu(i)}`, `${x[0]} → <b>${x[1]}</b> (${x[2]})`])),
      valasz: p.h.map((x, i) => `${betu(i)} ${x[1]}`).join(" · "),
      miert: "Melegítéskor (hőfelvétel): olvadás, párolgás, forrás, szublimáció. Hűléskor (hőleadás): fagyás, lecsapódás, kicsapódás.",
    }),
  },
  2: {
    tipus: "A melegítési görbe leolvasása",
    alap: { t0: -20, a: 2, b: 8, c: 18, d: 26 },
    uj: () => { const a = rnd(1, 3), b = a + rnd(4, 7), c = b + rnd(6, 10); return { t0: pick([-30, -20, -10]), a, b, c, d: c + rnd(5, 8) }; },
    szoveg: p => `Jeget egyenletesen melegítettünk, és felrajzoltuk a hőmérsékletét az idő függvényében.<figure class="figure">${tgraph([[0, p.t0], [p.a, 0], [p.b, 0], [p.c, 100], [p.d, 100]], { xl: "perc", xmax: Math.ceil(p.d / 2) * 2, xstep: 2, tmin: -40, tmax: 110, tstep: 20 })}</figure>a) Hány fokon olvadt a jég, és meddig tartott az olvadás? b) Hány fokon forrt a víz? c) Mi történik a hőmérséklettel olvadás és forrás közben?`,
    megoldas: p => ({
      lepesek: [["a) Olvadás", `Az első vízszintes szakasz 0 °C-on van, a ${p.a}. perctől a ${p.b}. percig: az olvadás <b>${p.b - p.a} percig</b> tartott.`],
        ["b) Forrás", "A második vízszintes szakasz <b>100 °C</b>-on van – ekkor forr a víz."],
        ["c) A vízszintes szakaszok", "Olvadás és forrás közben a hőmérséklet <b>nem változik</b>, pedig közben is melegítünk: a felvett hő a halmazállapot megváltoztatására fordítódik."]],
      valasz: `a) 0 °C-on, ${p.b - p.a} percig · b) 100 °C-on · c) nem változik`,
      miert: "Ezért mutat a jeges víz mindig 0 °C-ot, amíg van benne jég – akármennyire melegítjük.",
    }),
    ell: p => [{ c: "az olvadás ideje", a: p.b - p.a, e: "perc" }, { c: "a forrás hőmérséklete", a: 100, e: "°C" }],
  },
  3: {
    tipus: "Mitől gyorsabb a párolgás?",
    alap: { h: PAROLGAS.slice(0, 3) },
    uj: () => ({ h: pickN(PAROLGAS, 3) }),
    szoveg: p => `Miért párolog így gyorsabban a víz?<ul>${p.h.map((x, i) => `<li>${betu(i)} ${x[0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["Mitől függ?", "A párolgás gyorsabb, ha <b>magasabb a hőmérséklet</b>, ha <b>nagyobb a folyadék felszíne</b>, és ha <b>áramlik a levegő</b> (szél) a felszín fölött."]]
        .concat(p.h.map((x, i) => [`${betu(i)}`, `${x[0]} → mert <b>${x[1]}</b>.`])),
      valasz: p.h.map((x, i) => `${betu(i)} ${x[1]}`).join(" · "),
      miert: "A párolgás hűt: ezért fázunk, ha vizesen kilépünk a szélbe, és ezért izzadunk melegben.",
    }),
  },
  /* ===== 44. A víz rendellenes viselkedése, a víz körforgása ===== */
  4: {
    tipus: "A víz rendellenes viselkedése",
    alap: { h: RENDELLENES.slice(0, 3) },
    uj: () => ({ h: pickN(RENDELLENES, 3) }),
    szoveg: p => `Magyarázd meg!<ul>${p.h.map((x, i) => `<li>${betu(i)} ${x[0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["Miben „rendellenes” a víz?", "A legtöbb anyag hűléskor összehúzódik. A víz viszont <b>4 °C alatt hűlve kitágul</b>, és <b>fagyáskor is kitágul</b> – ezért a jég könnyebb (kisebb sűrűségű) a víznél, és a víz 4 °C-on a legsűrűbb."]]
        .concat(p.h.map((x, i) => [`${betu(i)} ${x[0]}`, x[1]])),
      valasz: p.h.map((x, i) => `${betu(i)} ${x[1]}`).join(" "),
      miert: "Ha a víz is úgy viselkedne, mint a legtöbb anyag, a tavak alulról fagynának be, és télen kipusztulna bennük az élet.",
    }),
  },
  5: {
    tipus: "A víz körforgása",
    alap: { start: 0 },
    uj: () => ({ start: rnd(0, 3) }),
    szoveg: p => { const L = ["a tenger vize a napsütésben", "a felhők a hideg magasban", "az eső és a hó", "a patakok és folyók"]; return `Kövesd a víz útját a természetben, kezdve ennél: <b>${L[p.start]}</b>! Nevezd meg az egyes lépésekben a halmazállapot-változásokat!`; },
    megoldas: p => { const S = [["A tengerek, tavak vize a napsütésben párolog", "párolgás (folyékony → légnemű)"], ["A pára felszáll, a hideg magasban lecsapódik apró vízcseppekké, jégkristályokká: felhő lesz belőle", "lecsapódás, kicsapódás"], ["A cseppek összeállnak, és eső vagy hó formájában lehullanak", "csapadék; a hó tavasszal elolvad (olvadás)"], ["A víz patakokban, folyókban, a talajban visszajut a tengerbe", "a körforgás újrakezdődik"]];
      const sor = S.slice(p.start).concat(S.slice(0, p.start));
      return { lepesek: sor.map(([a, b], i) => [`${i + 1}.`, `${a} – <b>${b}</b>.`]), valasz: "párolgás → lecsapódás (felhő) → csapadék (eső, hó; olvadás) → lefolyás a tengerbe → újra párolgás", miert: "A víz körforgását a Nap hője hajtja – a Föld vize évmilliók óta újra és újra „körbejár”." }; },
  },
  6: {
    tipus: "★ Heti átlaghőmérséklet és hőingadozás",
    alap: { ts: [-3, 1, 4, 2, -1, 5, 6] },
    uj: () => { const base = rnd(-10, 15); return { ts: Array.from({ length: 7 }, () => base + rnd(-5, 5)) }; },
    szoveg: p => `★ Egy héten minden nap délben megmértük a hőmérsékletet:` + table([["hétfő", "kedd", "szerda", "csütörtök", "péntek", "szombat", "vasárnap"], p.ts.map(fok)]) + `a) Mennyi volt a heti átlaghőmérséklet? b) Mennyi a különbség a legmelegebb és a leghidegebb nap között?`,
    megoldas: p => { const s = p.ts.reduce((a, b) => a + b, 0), mx = Math.max(...p.ts), mn = Math.min(...p.ts);
      return {
        lepesek: [["a) Átlag", `Összeadjuk a 7 értéket (a negatívakat kivonjuk): ${f(s)}; elosztjuk 7-tel: <span class="formula">${f(s)} : 7 ≈ ${f(s / 7, 1)} °C</span>`],
          ["b) Különbség", `Legmelegebb: ${fok(mx)}, leghidegebb: ${fok(mn)}. <span class="formula">${f(mx)} − (${f(mn)}) = ${mx - mn} °C</span>`]],
        valasz: `a) kb. <b>${fok(+(s / 7).toFixed(1))}</b> · b) <b>${mx - mn} °C</b>`,
        miert: "Az átlag egyetlen számmal jellemzi a hetet – a meteorológusok így hasonlítják össze a hónapokat és az éveket.",
      }; },
    ell: p => [{ c: "a) átlag", a: p.ts.reduce((a, b) => a + b, 0) / 7, e: "°C", tol: .06 }, { c: "b) különbség", a: Math.max(...p.ts) - Math.min(...p.ts), e: "°C" }],
  },
};

/** A napi hőmérséklet óránkénti értékei (3 óránként): minimum hajnali 3-kor, maximum 15 órakor. */
function napiPontok(p) {
  const mid = (p.lo + p.hi) / 2, amp = (p.hi - p.lo) / 2;
  return [0, 3, 6, 9, 12, 15, 18, 21, 24].map(h => [h, Math.round(mid - amp * Math.cos((h - 3) / 24 * 2 * Math.PI))]);
}
