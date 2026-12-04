/**
 * VI. osztály – FÉNYJELENSÉGEK feladatai (V. modul, feladatszámok 1–7).
 * Tanterv (docs/12-tanterv.md): a fény, fényforrások; átlátszó, áttetsző, átlátszatlan testek · egyenes vonalú terjedés,
 * a fény sebessége · árnyék, fogyatkozások · visszaverődés és fénytörés (CSAK MINŐSÉGILEG – a törvényeik VIII. osztályosak).
 */
import { rnd, pick, pickN, f, betu } from "./_helpers.js";

const FORRAS = [["a Nap", true], ["a Hold", false], ["egy égő gyertya", true], ["a tükör", false], ["a villám", true], ["a szentjánosbogár", true], ["egy könyv lapja", false],
  ["a bekapcsolt LED-lámpa", true], ["a Vénusz bolygó", false], ["a csillagok", true], ["a hóval fedett hegycsúcs", false], ["a tábortűz", true], ["egy fehér fal", false]];
const ATLATSZO = [["ablaküveg", "átlátszó"], ["tiszta víz", "átlátszó"], ["levegő", "átlátszó"], ["tejüveg", "áttetsző"], ["sütőpapír", "áttetsző"], ["vékony függöny", "áttetsző"],
  ["jégvirágos ablak", "áttetsző"], ["fa", "átlátszatlan"], ["kartonpapír", "átlátszatlan"], ["vaslemez", "átlátszatlan"], ["tégla", "átlátszatlan"], ["műanyag átlátszó fólia", "átlátszó"]];
const TAVOK = [["a Napból a Földig", 150000000, "kb. 8 perc 20 másodperc"], ["a Holdról a Földig", 384000, "kb. 1,3 másodperc"], ["a Földön körbe (az Egyenlítő mentén)", 40000, "kb. 0,13 másodperc"],
  ["Bukarestből Kolozsvárig (légvonalban)", 330, "kb. ezred másodperc"], ["a Marsról a Földig (amikor a legközelebb van)", 56000000, "kb. 3 perc"]];
const ARNYEK = [
  ["Miért hosszabb az árnyékunk reggel és este, mint délben?", "Reggel és este a Nap alacsonyan van, a fénysugarak laposan érkeznek, ezért hosszú az árnyék; délben a Nap magasan van, rövid az árnyék."],
  ["Miért nem látunk be a sarok mögé?", "Mert a fény egyenes vonalban terjed, nem kanyarodik be a sarok mögé."],
  ["Miért éles szélű az árnyék a zseblámpa fényében, és miért elmosódott a nagy ablakon beeső fényben?", "A kicsi (pontszerű) fényforrás éles árnyékot ad; a nagy fényforrás árnyéka körül félárnyék is van, ezért elmosódott a széle."],
  ["Miért nőhet az árnyékod, ha közelebb lépsz a lámpához?", "Minél közelebb van a tárgy a fényforráshoz, annál szélesebb szögben takarja a fényt – annál nagyobb az árnyéka."],
  ["Miért nincs árnyéka az ablaküvegnek?", "Mert átlátszó: átengedi a fényt."],
];
const FOGY = [
  ["A Hold a Nap és a Föld közé kerül, egy vonalba.", "napfogyatkozás", "a Hold árnyéka a Földre esik; nappal, újholdkor"],
  ["A Föld a Nap és a Hold közé kerül, egy vonalba.", "holdfogyatkozás", "a Hold a Föld árnyékába kerül; éjjel, teliholdkor"],
  ["Nappal hirtelen besötétedik, a Nap helyén fekete korong látszik.", "napfogyatkozás", "a Hold eltakarja a Napot"],
  ["Teliholdkor a Hold egy időre vörösesre sötétedik.", "holdfogyatkozás", "a Hold a Föld árnyékában van"],
];
const IRANYVALTAS = [
  ["Látjuk magunkat a tükörben.", "visszaverődés"], ["A pohár vízbe tett ceruza megtörtnek látszik.", "fénytörés"], ["A medence sekélyebbnek látszik, mint amilyen.", "fénytörés"],
  ["A Hold fénylik az éjszakai égen.", "visszaverődés"], ["A tó felszínén látjuk a hegyek képét.", "visszaverődés"], ["A nagyító felnagyítja a betűket.", "fénytörés"],
  ["Az autó visszapillantó tükrében látjuk a mögöttünk haladókat.", "visszaverődés"], ["Eső után szivárvány jelenik meg.", "fénytörés (és visszaverődés a cseppekben)"],
  ["A szemüveg élesebbé teszi a képet.", "fénytörés"], ["A biciklin a macskaszem visszaveri az autók fényét.", "visszaverődés"],
];

export default {
  /* ===== 57. A fény, fényforrások, átlátszóság ===== */
  1: {
    tipus: "Fényforrás vagy megvilágított test?",
    alap: { h: ["a Nap", "a Hold", "egy égő gyertya", "a tükör", "a villám"] },
    uj: () => ({ h: pickN(FORRAS, 5).map(x => x[0]) }),
    szoveg: p => `Fényforrás vagy megvilágított test? ${p.h.join("; ")}.`,
    megoldas: p => { const igen = p.h.filter(n => FORRAS.find(x => x[0] === n)[1]), nem = p.h.filter(n => !igen.includes(n));
      return {
        lepesek: [["A különbség", "A <b>fényforrás</b> maga bocsát ki fényt (Nap, csillagok, tűz, izzó, villám). A <b>megvilágított test</b> nem világít magától, csak visszaveri a rá eső fényt (Hold, bolygók, tárgyak)."],
          ["Szétválogatás", `Fényforrás: <b>${igen.join(", ") || "–"}</b> · megvilágított test: <b>${nem.join(", ") || "–"}</b>`]],
        valasz: `Fényforrás: ${igen.join(", ") || "–"}. Megvilágított test: ${nem.join(", ") || "–"}.`,
        miert: "A Hold a legfényesebb test az éjszakai égen, mégsem fényforrás – a Nap fényét veri vissza.",
      }; },
  },
  2: {
    tipus: "Átlátszó, áttetsző vagy átlátszatlan?",
    alap: { h: ["ablaküveg", "tejüveg", "fa", "tiszta víz", "sütőpapír", "tégla"] },
    uj: () => ({ h: pickN(ATLATSZO, 6).map(x => x[0]) }),
    szoveg: p => `Csoportosítsd: átlátszó, áttetsző vagy átlátszatlan? ${p.h.join(", ")}.`,
    megoldas: p => { const g = k => p.h.filter(n => ATLATSZO.find(x => x[0] === n)[1] === k);
      return {
        lepesek: [["A három csoport", "<b>Átlátszó:</b> átengedi a fényt, élesen látunk át rajta. <b>Áttetsző:</b> a fény egy részét átengedi, de homályosan (vagy egyáltalán nem) látunk át rajta. <b>Átlátszatlan:</b> nem engedi át a fényt."],
          ["Csoportosítás", `Átlátszó: <b>${g("átlátszó").join(", ") || "–"}</b><br>Áttetsző: <b>${g("áttetsző").join(", ") || "–"}</b><br>Átlátszatlan: <b>${g("átlátszatlan").join(", ") || "–"}</b>`]],
        valasz: `Átlátszó: ${g("átlátszó").join(", ") || "–"} · áttetsző: ${g("áttetsző").join(", ") || "–"} · átlátszatlan: ${g("átlátszatlan").join(", ") || "–"}`,
        miert: "A fürdőszoba ablaka azért tejüveg (áttetsző), hogy világos legyen, de ne lássanak be.",
      }; },
  },
  /* ===== 58. Egyenes terjedés, fénysebesség ===== */
  3: {
    tipus: "Mennyi idő alatt ér ide a fény?",
    alap: { i: 0 },
    uj: () => ({ i: rnd(0, TAVOK.length - 1) }),
    szoveg: p => { const [hon, d] = TAVOK[p.i]; return `A fény sebessége kb. 300 000 km/s. Mennyi idő alatt teszi meg a fény az utat ${hon} (${f(d, 0)} km)?`; },
    megoldas: p => { const [hon, d, kb] = TAVOK[p.i], t = d / 300000;
      return {
        adatok: [`d = ${f(d, 0)} km`, "v = 300 000 km/s"], keres: ["Δt = ?"],
        lepesek: [["A képlet (II. modul)", `v = d / Δt-ből <span class="formula">Δt = d / v</span>`], ["Számolás", `<span class="formula">Δt = ${f(d, 0)} km : 300 000 km/s = ${f(t, 4)} s</span>`],
          ...(t > 60 ? [["Percben", `${f(t, 0)} s = ${Math.floor(t / 60)} perc ${Math.round(t % 60)} s`]] : [])],
        valasz: `Δt ≈ <b>${f(t, t < 1 ? 4 : 1)} s</b> (${kb})`,
        miert: "A fény a leggyorsabb dolog a világon – a Földön belüli távolságokat szinte azonnal megteszi.",
      }; },
    ell: p => [{ c: "Δt", a: TAVOK[p.i][1] / 300000, e: "s", tol: Math.max(TAVOK[p.i][1] / 300000 * 0.01, 0.0005) }],
  },
  /* ===== 59. Árnyék, fogyatkozások ===== */
  4: {
    tipus: "Az árnyék – magyarázd meg!",
    alap: { h: ARNYEK.slice(0, 3) },
    uj: () => ({ h: pickN(ARNYEK, 3) }),
    szoveg: p => `Magyarázd meg!<ul>${p.h.map((x, i) => `<li>${betu(i)} ${x[0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["A kulcs", "A fény <b>egyenes vonalban</b> terjed. Az átlátszatlan tárgy mögé nem jut fény: ott <b>árnyék</b> keletkezik. Nagy fényforrásnál az árnyék szélén <b>félárnyék</b> is van."]]
        .concat(p.h.map((x, i) => [`${betu(i)} ${x[0]}`, x[1]])),
      valasz: p.h.map((x, i) => `${betu(i)} ${x[1]}`).join(" "),
      miert: "A napóra is az árnyékkal mér: a pálca árnyéka a Nap járásával együtt vándorol.",
    }),
  },
  5: {
    tipus: "Nap- vagy holdfogyatkozás?",
    alap: { h: FOGY.slice(0, 2) },
    uj: () => ({ h: pickN(FOGY, 2) }),
    szoveg: p => `Milyen fogyatkozásról van szó?<ul>${p.h.map((x, i) => `<li>${betu(i)} ${x[0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["A két eset", "<b>Napfogyatkozás:</b> a <b>Hold</b> van középen (Nap – Hold – Föld), a Hold árnyéka a Földre esik. <b>Holdfogyatkozás:</b> a <b>Föld</b> van középen (Nap – Föld – Hold), a Hold a Föld árnyékába kerül."]]
        .concat(p.h.map((x, i) => [`${betu(i)}`, `${x[0]} → <b>${x[1]}</b>: ${x[2]}.`])),
      valasz: p.h.map((x, i) => `${betu(i)} ${x[1]}`).join(" · "),
      miert: "Napfogyatkozást csak védőszűrőn át szabad nézni – a holdfogyatkozást szabad szemmel is.",
    }),
  },
  /* ===== 60. Visszaverődés, fénytörés ===== */
  6: {
    tipus: "Visszaverődés vagy fénytörés?",
    alap: { h: IRANYVALTAS.slice(0, 4) },
    uj: () => ({ h: pickN(IRANYVALTAS, 4) }),
    szoveg: p => `Visszaverődés vagy fénytörés okozza?<ul>${p.h.map((x, i) => `<li>${betu(i)} ${x[0]}</li>`).join("")}</ul>`,
    megoldas: p => ({
      lepesek: [["A különbség", "<b>Visszaverődés:</b> a fény egy felületről (tükör, vízfelszín, fényes tárgy) visszapattan. <b>Fénytörés:</b> a fény egyik átlátszó anyagból a másikba lépve (levegő ↔ víz, üveg) irányt vált."]]
        .concat(p.h.map((x, i) => [`${betu(i)}`, `${x[0]} → <b>${x[1]}</b>`])),
      valasz: p.h.map((x, i) => `${betu(i)} ${x[1]}`).join(" · "),
      miert: "A szemünk lencséje is fénytöréssel alkotja meg a képet – erről a VIII. osztályban tanulunk többet.",
    }),
  },
  7: {
    tipus: "★ Hány perc alatt ér ide a napfény?",
    alap: { d: 150 },
    uj: () => ({ d: pick([146, 148, 150, 152]) }),
    szoveg: p => `★ A Föld és a Nap távolsága kb. ${p.d} millió km. A fény sebessége 300 000 km/s. Hány perc és hány másodperc alatt ér a napfény a Földre? Ha a Nap hirtelen „kialudna”, mikor vennénk észre?`,
    megoldas: p => { const t = p.d * 1e6 / 300000;
      return {
        lepesek: [["Átváltás", `${p.d} millió km = ${f(p.d * 1e6, 0)} km`], ["Idő", `<span class="formula">Δt = ${f(p.d * 1e6, 0)} : 300 000 = ${f(t, 0)} s</span>`], ["Percben", `${f(t, 0)} s = <b>${Math.floor(t / 60)} perc ${Math.round(t % 60)} s</b>`]],
        valasz: `kb. <b>${Math.floor(t / 60)} perc ${Math.round(t % 60)} másodperc</b> – csak ennyi idő múlva vennénk észre.`,
        miert: "A Napot mindig olyannak látjuk, amilyen kb. 8 perccel ezelőtt volt.",
      }; },
    ell: p => [{ c: "Δt", a: p.d * 1e6 / 300000, e: "s", tol: 1 }],
  },
};
