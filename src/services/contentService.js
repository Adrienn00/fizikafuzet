/**
 * Tananyag-szolgáltatás: minden kérdés, ami a leckékre, modulokra, tesztekre vonatkozik.
 * Az oldalak sosem nyúlnak közvetlenül a content mappához, csak ezen keresztül.
 */
import { EVFOLYAMOK, LECKEK, KVIZEK, MODUL_ANYAG } from "../content/index.js";
import { taskService } from "./taskService.js";
import { config } from "../core/config.js";
import { TANARI, DIAK } from "../content/vazlatok/index.js";

const MON = { jan: 0, febr: 1, márc: 2, ápr: 3, máj: 4, jún: 5, júl: 6, aug: 7, szept: 8, okt: 9, nov: 10, dec: 11 };

/** "8. hét · nov. 2–6" → a hét utolsó napjának dátuma (a tanév szerint) */
function weekEnd(het, now = new Date()) {
  const m = String(het || "").match(/([a-záéíóöőúüű]+)\.\s*\d+\s*[–-]\s*(?:([a-záéíóöőúüű]+)\.\s*)?(\d+)/);
  if (!m) return null;
  const mo = MON[m[2] || m[1]]; if (mo === undefined) return null;
  const y0 = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1;
  return new Date(mo >= 8 ? y0 : y0 + 1, mo, +m[3], 23, 59);
}

export const contentService = {
  grades() { return Object.entries(EVFOLYAMOK).map(([id, g]) => Object.assign({ id }, g)); },
  grade(ev) { const g = EVFOLYAMOK[ev]; return g ? Object.assign({ id: ev }, g) : null; },

  /** Egy modul leckéi: [{ n, cim, het, lesson|null }] */
  moduleLessons(ev, mod) {
    return mod.leckek.map(([n, cim, het]) => { const L = LECKEK[ev + "/" + n] || null; return { n, cim: (L && L.cim) || cim, het: (L && L.het) || het || "", lesson: L }; });
  },
  gradeLessons(ev) { const g = EVFOLYAMOK[ev]; return g ? g.modulok.flatMap(m => this.moduleLessons(ev, m).map(x => Object.assign(x, { modul: m }))) : []; },
  readyLessons(ev) { return this.gradeLessons(ev).filter(x => x.lesson); },
  progress(ev) { const all = this.gradeLessons(ev); return { done: all.filter(x => x.lesson).length, total: all.length }; },

  lesson(ev, n) { return LECKEK[ev + "/" + n] || null; },
  /** A tanárnő óravázlata: kind = "tanari" (csak a tanárnak) | "diak" (a diákoknak). */
  /** → null, vagy { szoveg, abrak } (a vázlat lehet sima szöveg vagy ábrákkal együtt). */
  vazlat(ev, n, kind) { const v = (kind === "tanari" ? TANARI : DIAK)[ev + "/" + n]; return !v ? null : typeof v === "string" ? { szoveg: v, abrak: {} } : v; },
  moduleOf(ev, n) { const g = EVFOLYAMOK[ev]; return g && g.modulok.find(m => m.leckek.some(l => l[0] === n)); },
  moduleMaterial(ev, modN) { return MODUL_ANYAG[ev + "/" + modN] || {}; },

  /** A mai óra: az első kész lecke, amelynek a hete még nem ért véget. */
  currentLesson(ev, now = new Date()) {
    const all = this.gradeLessons(ev);
    for (const x of all) { const e = weekEnd(x.het, now); if (e && e >= now && x.lesson) return x.n; }
    const first = all.find(x => x.lesson); return first ? first.n : null;
  },

  /** Szomszédos kész leckék (lapozáshoz). */
  neighbours(ev, n) { const r = this.readyLessons(ev), i = r.findIndex(x => x.n === n); return { prev: r[i - 1] || null, next: r[i + 1] || null }; },

  quiz(id) { return KVIZEK[id] || null; },
  /** Az „Új változat”-hoz: ugyanannak a modulnak a két legközelebbi korábbi órájának tesztje (hogy a téma közel maradjon). */
  quizPool(L) {
    if (!L || !L.teszt) return [];
    const ids = Object.values(LECKEK).filter(x => x.ev === L.ev && x.modul === L.modul && x.n <= L.n && x.teszt && KVIZEK[x.teszt])
      .sort((a, b) => b.n - a.n).map(x => x.teszt);
    return [...new Set(ids)].filter(id => id !== L.teszt).slice(0, 2);
  },
  quizTitle(id) { const q = KVIZEK[id], ev = String(id).split("/")[0], g = EVFOLYAMOK[ev]; return q ? `${g ? g.rov + " " : ""}${q.cim}` : id; },

  /**
   * A lecke feladatai egységes formában: [{ n, t, m|key, items?, csillag }]
   * A „feladatok” lista eleme lehet:
   *   - egy szám (pl. 11): a modul feladatmotorjából jön a szöveg és a megoldás (src/tasks/)
   *   - "modul/szám" (pl. "2/9"): egy MÁSIK modul feladata (az év végi ismétléshez)
   *   - ["szöveg", "megoldás"] vagy { n, t, m }
   * A visszaadott feladat `mod` mezője mondja meg, melyik modul feladatmotorja tartozik hozzá.
   */
  lessonTasks(L) {
    const fromModule = (mod, n) => {
      const ws = this.worksheetTaskMap(L.ev, mod)[n];
      if (ws) return Object.assign({ mod, lap: true }, ws); // a modul saját feladatlapjáról (sorszámmal együtt)
      return this.engineTask(L.ev, mod, n);
    };
    const norm = (t, i) => {
      if (typeof t === "number") return fromModule(L.modul, t);
      if (typeof t === "string" && /^\d+\/\d+$/.test(t)) { const [mod, n] = t.split("/").map(Number); return fromModule(mod, n); }
      const o = Array.isArray(t) ? { t: t[0], m: t[1] } : Object.assign({}, t); o.csillag = o.csillag || /^★/.test(o.t); o.t = String(o.t).replace(/^★\s*/, ""); o.n = o.n || i + 1; return o;
    };
    if (L.feladatok) return L.feladatok.map(norm);
    if (L.feladatlapSzamok) {
      const map = this.worksheetTaskMap(L.ev, L.modul);
      return L.feladatlapSzamok.concat(L.csillag || []).filter(n => map[n]).map(n => Object.assign({}, map[n], { csillag: (L.csillag || []).includes(n) || !!map[n].csillag }));
    }
    return [];
  },
  /** Egy feladatmotor eredeti feladata kártyához: { n, mod, t, key, csillag }. */
  engineTask(ev, mod, n) {
    const e = taskService.engine(ev, mod, n);
    if (!e) return { n, mod, t: `(hiányzó feladat: ${mod}/${n})` };
    const p = e.alap || {}, txt = e.szoveg ? e.szoveg(p) : e.tipus;
    return { n, mod, no: e.no, t: txt.replace(/^★\s*/, ""), key: e.megoldas(p).valasz, csillag: /^★/.test(e.tipus) || /^★/.test(txt) };
  },
  /**
   * A modul feladatlapja számmal kulcsolva. A feladatlap egy szakaszában a feladat lehet
   * szám (= a modul feladatmotorja, a szöveg a motorból jön) vagy kész objektum { n, t, items, key }.
   * A `no` a feladatlapon látható sorszám (1, 2, 3 … a megjelenés sorrendjében).
   */
  worksheetTaskMap(ev, modN) {
    const key = ev + "/" + modN; if (this._wsCache[key]) return this._wsCache[key];
    const map = {}; let no = 0;
    (this.moduleMaterial(ev, modN).feladatlap || []).forEach(s => s.tasks.forEach(t => {
      const o = typeof t === "number" ? this.engineTask(ev, modN, t) : Object.assign({}, t);
      ++no; o.no = o.no || (this.moduleMaterial(ev, modN).szamozas === "motor" ? o.n : no); map[o.n] = o; // a feladat saját sorszáma (no) elsőbbséget kap // „motor”: a tanárnő feladatlapjának számozása
    }));
    return (this._wsCache[key] = map);
  },
  /** A feladatlap szakaszai feloldott feladatokkal (a WorksheetPage-nek). */
  worksheetSections(ev, modN) {
    const fl = this.moduleMaterial(ev, modN).feladatlap; if (!fl) return null;
    const map = this.worksheetTaskMap(ev, modN);
    return fl.map(s => Object.assign({}, s, { tasks: s.tasks.map(t => map[typeof t === "number" ? t : t.n]) }));
  },
  _wsCache: {},

  /** A VI. o. II. moduljának projektje (ha van). */
  project() { return config.projekt ? (MODUL_ANYAG["6/2"] || {}).projekt || null : null; }, // a config.js „projekt” kapcsolója
};
