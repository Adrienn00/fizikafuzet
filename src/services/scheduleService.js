/**
 * ÓRAREND-SZOLGÁLTATÁS: melyik osztálynak melyik napokon van fizikaórája, és ebből
 * a tanév naptára (content/naptar.js) alapján melyik óra melyik napra esik.
 *
 * A beállítás (a tanár adja meg az #orarend oldalon) a backendben tárolódik ("orarend" kulcs):
 *   { osztalyok: [{ id, nev: "VI.A", napok: { 1: 1, 4: 1 } }],   // hétfő = 1 … péntek = 5, érték: hány óra aznap
 *     szabad:    [{ tol: "2027-03-26", ig: "2027-03-26", megj: "Nagypéntek" }] }  // az iskola saját szabadnapjai
 *
 * A kiosztás menete modulonként: a modul időszakának minden tanítási napja, amelyen az osztálynak
 * fizikája van (szünnap és saját szabadnap kivételével), egy „alkalom”. Az alkalmakra sorban kerülnek
 * a modul órái. Ami nem fér bele, átcsúszik a következő modul elejére (figyelmeztetéssel);
 * a megmaradt alkalmak „tartalék órák” (ismétlés, pótlás, projekt).
 */
import { TANEV } from "../content/naptar.js";
import { contentService } from "./contentService.js";
import { backend } from "../api/index.js";
import { storage } from "../core/storage.js";
import { session, gradeOfClass } from "../core/session.js";

const PICK = "orarend-valasztott";
// Minden tanár a saját kulcsán tárolja az órarendjét és a haladását: "orarend:<tanár azonosító>".
const own = base => base + ":" + ((session.user && session.user.id) || "vendeg");
const KEYS = () => ({ KEY: own("orarend"), HKEY: own("haladas") });
const HO = ["jan.", "febr.", "márc.", "ápr.", "máj.", "jún.", "júl.", "aug.", "szept.", "okt.", "nov.", "dec."];
const NAP = ["vasárnap", "hétfő", "kedd", "szerda", "csütörtök", "péntek", "szombat"];
export const NAPOK = [[1, "Hétfő"], [2, "Kedd"], [3, "Szerda"], [4, "Csütörtök"], [5, "Péntek"]];

/** "2026-09-07" → Date (helyi idő szerint, éjfél) */
export const parseDate = s => { const [y, m, d] = String(s).split("-").map(Number); return new Date(y, m - 1, d); };
/** Date → "2026-09-07" */
export const isoDate = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
/** "szept. 8., kedd" */
export const huDate = (d, withDay = true) => `${HO[d.getMonth()]} ${d.getDate()}.${withDay ? ", " + NAP[d.getDay()] : ""}`;
const today = () => { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); };
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const mondayOf = d => addDays(d, -((d.getDay() + 6) % 7));

let cache = { osztalyok: [], szabad: [] }, loaded = false, held = {}; // held: { osztályId: { óraszám: "ÉÉÉÉ-HH-NN" } }
const clean = v => ({ osztalyok: Array.isArray(v && v.osztalyok) ? v.osztalyok : [], szabad: Array.isArray(v && v.szabad) ? v.szabad : [] });

export const scheduleService = {
  tanev: TANEV,

  /** Betöltés induláskor (main.js). Ha a backend nem válaszol, a böngészőben tárolt másolatot használjuk. */
  async load() {
    if (!session.isTeacher()) { cache = clean(null); held = {}; loaded = true; return cache; } // a diák nem lát órarendet
    const { KEY, HKEY } = KEYS();
    try { const v = await backend().getSetting(KEY); cache = clean(v || storage.get(KEY, null)); }
    catch (e) { console.warn("Az órarend nem tölthető be a szerverről.", e); cache = clean(storage.get(KEY, null)); }
    try { held = (await backend().getSetting(HKEY)) || storage.get(HKEY, {}) || {}; } catch (e) { held = storage.get(HKEY, {}) || {}; }
    loaded = true; return cache;
  },
  get() { return cache; },
  isLoaded() { return loaded; },
  canEdit() { return session.isTeacher(); },
  async save(v) {
    if (!this.canEdit()) throw new Error("Az órarendet csak a tanár állíthatja be.");
    const { KEY } = KEYS(); cache = clean(v); storage.set(KEY, cache);
    await backend().setSetting(KEY, cache);
  },

  /** Az évfolyam beállított osztályai. */
  classes(ev) { return cache.osztalyok.filter(o => gradeOfClass(o.nev) === ev && Object.values(o.napok || {}).some(x => x > 0)); },
  /** Az éppen kiválasztott osztály: a diáknál a saját osztálya, máskor az utoljára választott (vagy az első). */
  activeClass(ev) {
    const list = this.classes(ev); if (!list.length) return null;
    const own = session.profile && session.profile.osztaly, mine = own && list.find(o => o.nev === own);
    if (mine && session.isStudent()) return mine;
    const picked = (storage.get(PICK, {}) || {})[ev];
    return list.find(o => o.id === picked) || mine || list[0];
  },
  pickClass(ev, id) { const p = storage.get(PICK, {}) || {}; p[ev] = id; storage.set(PICK, p); },

  /** Szabadnap-e (törvényes szünnap vagy az iskola saját szabadnapja)? Visszaadja az okát. */
  freeReason(date, extra = cache.szabad) {
    const k = isoDate(date), sz = TANEV.szunnapok.find(([d]) => d === k);
    if (sz) return sz[1];
    const e = extra.find(x => x.tol && k >= x.tol && k <= (x.ig || x.tol));
    return e ? (e.megj || "szabadnap") : null;
  },

  /**
   * Egy osztály teljes éves terve.
   * → { modulok: [{ n, cim, tol, ig, utana, het: [{ no, hetfo, items: [{ date, n|null, cim, lesson, tartalek }] }], orak, alkalmak, kimaradt: [n…], atcsuszott: [n…] }],
   *     datum: { n: Date }, kimarad: [n…], kihagyott: [{ date, ok }] }
   */
  plan(ev, osztaly) {
    const g = contentService.grade(ev); if (!g || !osztaly) return null;
    const napok = osztaly.napok || {}, out = { modulok: [], datum: {}, kimarad: [], kihagyott: [] };
    let queue = [], weekNo = 0;
    TANEV.idoszakok.forEach(p => {
      const m = g.modulok.find(x => x.n === p.modul); if (!m) return;
      const own = contentService.moduleLessons(ev, m).filter(x => !(x.lesson && x.lesson.tartalek)); // a tartalékórák helyét az órarend maga adja
      const carried = queue.map(x => x.n);
      queue = queue.concat(own);
      const mod = { n: m.n, cim: m.cim, tol: parseDate(p.tol), ig: parseDate(p.ig), utana: p.utana, het: [], orak: own.length, alkalmak: 0, atcsuszott: carried, kimaradt: [] };
      for (let w = mondayOf(mod.tol); w <= mod.ig; w = addDays(w, 7)) {
        const week = { no: ++weekNo, hetfo: w, items: [], szabad: [] };
        for (let i = 0; i < 5; i++) {
          const d = addDays(w, i); if (d < mod.tol || d > mod.ig) continue;
          const db = +napok[d.getDay()] || 0; if (!db) continue;
          const ok = this.freeReason(d);
          if (ok) { week.szabad.push({ date: d, ok }); out.kihagyott.push({ date: d, ok }); continue; }
          for (let k = 0; k < db; k++) {
            mod.alkalmak++;
            const x = queue.shift();
            if (x) { out.datum[x.n] = d; week.items.push({ date: d, n: x.n, cim: x.cim, lesson: x.lesson, modulja: contentService.moduleOf(ev, x.n) }); }
            else week.items.push({ date: d, n: null, tartalek: true });
          }
        }
        mod.het.push(week);
      }
      mod.kimaradt = queue.map(x => x.n); // ennyi óra csúszik át a következő modulba
      out.modulok.push(mod);
    });
    out.kimarad = queue.map(x => x.n);
    return out;
  },

  /** Az aktív osztály terve (vagy null, ha nincs beállítva). */
  activePlan(ev) { const o = this.activeClass(ev); return o ? { osztaly: o, plan: this.plan(ev, o) } : null; },

  /** A mai (vagy a következő) óra: { n, date, ma } – órarend nélkül a régi, hét-alapú becslés. */
  currentLesson(ev) {
    const a = this.activePlan(ev);
    if (!a) { const n = contentService.currentLesson(ev); return n ? { n, date: null, ma: false } : null; }
    const t = today(), entries = Object.entries(a.plan.datum).map(([n, d]) => ({ n: +n, date: d })).sort((x, y) => x.date - y.date || x.n - y.n);
    const next = entries.find(e => e.date >= t && contentService.lesson(ev, e.n));
    if (next) return { n: next.n, date: next.date, ma: isoDate(next.date) === isoDate(t) };
    const first = entries.find(e => contentService.lesson(ev, e.n)); return first ? { n: first.n, date: first.date, ma: false } : null;
  },

  /** Egy lecke dátuma az aktív osztály szerint (vagy null). */
  lessonDate(ev, n) { const a = this.activePlan(ev); return a ? a.plan.datum[n] || null : null; },

  /* ---------------- HALADÁS: mely órákat tartotta meg a tanár ---------------- */
  heldOf(classId) { return held[classId] || {}; },
  async setHeld(classId, nums, date) {
    if (!this.canEdit()) throw new Error("Ezt csak a tanár jelölheti.");
    const h = Object.assign({}, held[classId] || {});
    [].concat(nums).forEach(n => { if (date) h[n] = date; else delete h[n]; });
    held = Object.assign({}, held, { [classId]: h }); const { HKEY } = KEYS(); storage.set(HKEY, held);
    await backend().setSetting(HKEY, held);
  },

  /** „Itt tartunk most”: az n-edik óráig minden megtartott (a meglévő dátumok maradnak), utána semmi. */
  async setHeldUpTo(classId, ev, n) {
    if (!this.canEdit()) throw new Error("Ezt csak a tanár jelölheti.");
    const old = held[classId] || {}, h = {}, t = isoDate(today());
    contentService.gradeLessons(ev).forEach(x => { if (x.n <= n) h[x.n] = old[x.n] || t; });
    held = Object.assign({}, held, { [classId]: h }); const { HKEY } = KEYS(); storage.set(HKEY, held);
    await backend().setSetting(HKEY, held);
  },

  /** Minden tanítási alkalom (dátum) a megadott naptól a tanév végéig – modulhatárok nélkül. */
  slotsFrom(osztaly, from) {
    const out = [], napok = osztaly.napok || {};
    TANEV.idoszakok.forEach(p => { for (let d = parseDate(p.tol); d <= parseDate(p.ig); d = addDays(d, 1)) {
      if (d < from) continue; const db = +napok[d.getDay()] || 0; if (!db || this.freeReason(d)) continue;
      for (let k = 0; k < db; k++) out.push(d);
    } });
    return out;
  },

  /**
   * Hol tart az osztály a tervhez képest (a tanári felülethez).
   * → { kellene: n|null (a mai napig tervezett utolsó óra), mai: [n…], megtartott: db, utolso: n|null,
   *     elmaradt: [n…] (a terv szerint már le kellett volna adni, de nincs megtartva), elmaradas: db (+ = le van maradva, − = előrébb jár),
   *     kovetkezo: [{ n, terv: Date|null, uj: Date|null }…] (a következő órák új dátuma, ha mától sorban haladunk),
   *     nemFerBele: db (a megmaradt órák közül ennyi nem fér bele a tanév végéig), tartalek: db }
   */
  status(ev, osztaly, now = today()) {
    const p = this.plan(ev, osztaly); if (!p) return null;
    const h = this.heldOf(osztaly.id), all = contentService.gradeLessons(ev).filter(x => !(x.lesson && x.lesson.tartalek)).map(x => x.n);
    const due = all.filter(n => p.datum[n] && p.datum[n] <= now), mai = all.filter(n => p.datum[n] && isoDate(p.datum[n]) === isoDate(now));
    const heldNums = all.filter(n => h[n]), rest = all.filter(n => !h[n]);
    const todayDone = mai.length && mai.every(n => h[n]);
    const slots = this.slotsFrom(osztaly, todayDone ? addDays(now, 1) : now);
    const kovetkezo = rest.slice(0, 6).map((n, i) => ({ n, terv: p.datum[n] || null, uj: slots[i] || null, cim: (contentService.gradeLessons(ev).find(x => x.n === n) || {}).cim }));
    return {
      plan: p, kellene: due.length ? due[due.length - 1] : null, mai, megtartott: heldNums.length, utolso: heldNums.length ? heldNums[heldNums.length - 1] : null,
      elmaradt: due.filter(n => !h[n]), elmaradas: due.length - heldNums.length, kovetkezo,
      nemFerBele: Math.max(0, rest.length - slots.length), tartalek: Math.max(0, slots.length - rest.length),
    };
  },
};
