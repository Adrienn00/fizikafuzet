/**
 * A tananyag összeállítása: a tanterv vázához hozzáadjuk a modulfájlokat.
 * ÚJ MODUL FELVÉTELE: írd meg a modulfájlt (pl. vi/modul-3.js), importáld itt,
 * és tedd bele a MODULOK tömbbe. Részletek: docs/07-tananyag-szerkesztese.md
 */
import { EVFOLYAMOK } from "./tanterv.js";
import vi1 from "./vi/modul-1.js";
import vi2 from "./vi/modul-2.js";
import vi3 from "./vi/modul-3.js";
import vi4 from "./vi/modul-4.js";
import vi5 from "./vi/modul-5.js";
import vii1 from "./vii/modul-1.js";
import vii2 from "./vii/modul-2.js";
import vii3 from "./vii/modul-3.js";
import vii4 from "./vii/modul-4.js";
import vii5 from "./vii/modul-5.js";
import { TANMENET_VI } from "./vi/tanmenet.js";
import { TANMENET_VII } from "./vii/tanmenet.js";
import { NAPI_HO } from "./vi/napi-homerseklet.js";
import viii1 from "./viii/modul-1.js";
import viii2 from "./viii/modul-2.js";
import viii3 from "./viii/modul-3.js";
import viii4 from "./viii/modul-4.js";
import viii5 from "./viii/modul-5.js";
import { TANMENET_VIII } from "./viii/tanmenet.js";
import { ABRA_PLUSZ_VIII } from "./viii/abrak-plusz.js";
import { ABRA_PLUSZ_VIII_2 } from "./viii/abrak-plusz-2.js";
import { FELADATLAP_VI_2 } from "./vi/feladatlap-2.js";
import { FELADATLAP_VII_2 } from "./vii/feladatlap-2.js";

const MODULOK = [vi1, vi2, vi3, vi4, vi5, vii1, vii2, vii3, vii4, vii5, viii1, viii2, viii3, viii4, viii5];

/** Kész leckék kulcs szerint: "6/19" → lecke */
export const LECKEK = {};
/** Gyakorló tesztek azonosító szerint: "6/19-22" → { cim, kerdesek } */
export const KVIZEK = {};
/** Modulszintű anyagok: "6/2" → { feladatlap, projekt } */
export const MODUL_ANYAG = {};

/** A VI. és VII. osztály régi (tankönyv szerinti) leckéi a régi számukkal – ezekből épül a tanmenet szerinti óra. */
const REGI = { "6": {}, "7": {}, "8": {} };

/** Pótlólagos szemléltető ábrák (2026-12-02): évfolyam → régi leckeszám → [{ utan, id, svg, felirat }] */
const ABRA_PLUSZ = { "8": Object.assign({}, ABRA_PLUSZ_VIII, ABRA_PLUSZ_VIII_2) };
/** Az ábrát a lecke szövegében az `utan` kezdetű címsor szakaszának végére teszi (a következő címsor elé). */
function abraBetesz(L, lista) {
  if (!lista || !L.szoveg) return;
  L.abrak = Object.assign({}, L.abrak);
  let sorok = L.szoveg.split("\n");
  for (const { utan, id, svg, felirat } of lista) {
    L.abrak[id] = svg;
    const i = sorok.findIndex(s => /^#{2,3} /.test(s) && s.replace(/^#+ /, "").startsWith(utan.replace(/^#+ /, "")));
    let j = i < 0 ? sorok.length : sorok.findIndex((s, k) => k > i && /^#{2,3} /.test(s));
    if (j < 0) j = sorok.length;
    sorok.splice(j, 0, "", `[[abra:${id}]]`, "", `> ${felirat}`, "");
  }
  L.szoveg = sorok.join("\n");
}

for (const m of MODULOK) {
  const mod = EVFOLYAMOK[m.ev].modulok.find(x => x.n === m.modul);
  if (mod && !mod.leckek.length) mod.leckek = m.leckek.map(l => [l.n, l.cim, l.het]);
  const regi = !!REGI[m.ev];
  m.leckek.forEach(l => {
    const lecke = Object.assign({ ev: m.ev, modul: m.modul }, l);
    abraBetesz(lecke, ABRA_PLUSZ[m.ev] && ABRA_PLUSZ[m.ev][l.n]);
    // a leckébe írt teszt ({ cim, kerdesek }) saját azonosítót kap (a VI–VII. o. régi leckéinél: "6/q12", "7/q12")
    const qid = m.ev + "/" + (regi ? "q" : "") + l.n;
    if (lecke.teszt && typeof lecke.teszt === "object") { KVIZEK[qid] = lecke.teszt; lecke.teszt = qid; }
    if (regi) REGI[m.ev][l.n] = lecke; else LECKEK[m.ev + "/" + l.n] = lecke;
  });
  Object.assign(KVIZEK, m.kvizek || {});
  // a modul feladatlapja CSAK a tanárnő saját feladatlapja lehet (2026-11-26); a többi feladat az órákon van
  MODUL_ANYAG[m.ev + "/" + m.modul] = { feladatlap: (m.tanarnoFeladatlapja && m.feladatlap) || null, projekt: m.projekt || null, szamozas: m.szamozas || null };
}

/* ---------- VI. és VII. osztály: a tanárnő tanmenete szerinti órák (content/vi/tanmenet.js, content/vii/tanmenet.js) ---------- */
const tesztId = (ev, t) => { const m = typeof t === "string" && t.match(/^(\d+)\/(\d+)$/); return m && m[1] === ev && KVIZEK[ev + "/q" + m[2]] ? ev + "/q" + m[2] : t; };
const feladatId = (part, t) => typeof t === "number" ? part.modul + "/" + t : t; // a régi lecke feladata a saját moduljából
const uniq = a => [...new Set(a.filter(Boolean))];
const TARTALEK = "## Tartalékóra\n\nEzen az órán nincs új anyag. Ide kerül, ami az előző órákból kimaradt (szünnap, iskolai program, lassabb haladás miatt): a még meg nem oldott feladatok, ismétlés, kísérletek, projekt.";

function tanmenetOra(T, modN, ev) {
  const parts = (T.resz || []).map(n => REGI[ev][n]).filter(Boolean);
  const L = { ev, modul: modN, n: T.n, cim: T.cim, het: T.het, tipus: T.tipus, tartalek: !!T.tartalek, megtartva: !!T.megtartva,
    regi: T.resz || [], tanterv: parts[0] && parts[0].tanterv };
  if (parts.length === 1) { const P = parts[0]; if (P.items) L.items = P.items; L.szoveg = P.szoveg; L.abrak = P.abrak; }
  if (parts.length > 1) { L.reszek = parts; L.szoveg = parts.map(P => P.szoveg || "").join("\n\n"); L.abrak = Object.assign({}, ...parts.map(P => P.abrak || {})); }
  if (T.tartalek) { L.szoveg = TARTALEK + (parts.length ? "\n\n" + (L.szoveg || "") : ""); delete L.reszek; delete L.items; }
  if (T.szoveg) L.szoveg = T.szoveg;
  if (T.abrak) L.abrak = Object.assign({}, L.abrak, T.abrak); // az óra saját ábrái (pl. a VI. o. tanulási segédletéé)
  const tz = /^Témazáró/.test(T.cim);
  if (T.felmero) L.szoveg = `## ${tz ? "Témazáró" : "Felmérő"}\n\nEzen az órán ${tz ? "témazáró" : "felmérő"} dolgozat van. Témák: ${T.felmero}\n\nGyakorláshoz: ${T.gyak || "a 21–23. óra feladatai"} és az alábbi teszt.`;
  const cat = k => parts.flatMap(P => P[k] || []);
  L.cel = cat("cel"); L.jegyezd = cat("jegyezd"); L.kiserletek = cat("kiserletek"); L.kidolgozott = cat("kidolgozott");
  // kiegészítő anyag (pl. a tartalékórák kísérletei, érdekességei: vii/tartalek-2.js)
  if (T.extra) { const X = T.extra; if (X.szoveg) L.szoveg = (L.szoveg ? L.szoveg + "\n\n" : "") + X.szoveg;
    L.kiserletek = (X.kiserletek || []).concat(L.kiserletek); if (X.abrak) L.abrak = Object.assign({}, L.abrak, X.abrak); L.kiserletezok = (X.kiserletezok || []).concat(L.kiserletezok || []); }
  L.kiserletezok = uniq((T.kiserletezok || []).concat(cat("kiserletezok"), L.kiserletezok || [])); L.gyakorlo = uniq(cat("gyakorlo"));
  L.magyarazat = T.magyarazat || (parts.find(P => P.magyarazat) || {}).magyarazat;
  L.teszt = tesztId(ev, T.teszt || (parts.find(P => P.teszt) || {}).teszt);
  L.tanarnak = parts.map(P => P.tanarnak).filter(Boolean).join("") || undefined;
  L.feladatMegj = (parts.find(P => P.feladatMegj) || {}).feladatMegj;
  // a tanárnő feladatlapjának órai feladatai (T.feladatlap) elöl, utána a régi lecke(k) feladatai
  L.feladatok = T.feladatok || uniq((T.feladatlap || []).concat(parts.flatMap(P => (P.feladatok || []).map(t => feladatId(P, t)).concat((P.feladatlapSzamok || []).concat(P.csillag || []).map(n => P.modul + "/" + n)))));
  if (!L.cel.length || T.szoveg) delete L.cel; if (!L.jegyezd.length || T.szoveg) delete L.jegyezd; if (!L.feladatok.length) delete L.feladatok; // saját szövegnél (VI. o. segédlet) a régi „Jegyezd meg” és „Ezen az órán megtanulod” nem kell
  return L;
}

const epitTanmenet = (ev, TM) => TM.map(M => {
  M.leckek.forEach(T => { const L = T.napiHo ? Object.assign({ ev, modul: M.n, n: T.n, cim: T.cim, het: T.het, tipus: T.tipus }, NAPI_HO) : tanmenetOra(T, M.n, ev);
    if (L.teszt && typeof L.teszt === "object") { KVIZEK[ev + "/" + T.n] = L.teszt; L.teszt = ev + "/" + T.n; }
    LECKEK[ev + "/" + T.n] = L; });
  return { n: M.n, cim: M.cim, idoszak: M.idoszak, tanterv: M.tanterv, projekt: M.projekt, utana: M.utana, leckek: M.leckek.map(T => [T.n, T.cim, T.het]) };
});
EVFOLYAMOK["6"].modulok = epitTanmenet("6", TANMENET_VI);
EVFOLYAMOK["7"].modulok = epitTanmenet("7", TANMENET_VII); // 2026-11-27: a tanárnő átdolgozott VII. tanmenete

/* VIII. osztály: 2026-11-27 óta a tanárnő átdolgozott tanmenete (content/viii/tanmenet.js), a régi leckék resz-szel */
EVFOLYAMOK["8"].modulok = epitTanmenet("8", TANMENET_VIII);

/* ---------- A tanárnő saját modul-feladatlapjai (2026-11-26), szó szerint ----------
   A modul „Feladatlap”-ján csak ezek vannak; a Claude által készített feladatok az órákon maradnak. */
MODUL_ANYAG["6/2"].feladatlap = FELADATLAP_VI_2;
MODUL_ANYAG["7/2"].feladatlap = FELADATLAP_VII_2;

export { EVFOLYAMOK };
