/**
 * Próbaüzemi adapter: ha nincs beállítva Supabase, minden adat a böngészőben
 * (localStorage) tárolódik. Példa diákokkal és egy tanári fiókkal indul.
 * Felülete megegyezik a supabaseAdapter.js-ével.
 */
import { storage } from "../core/storage.js";
import { config } from "../core/config.js";

const KEY = "fizikafuzet-demo-v3";

function seed() {
  const now = Date.now(), day = 864e5, iso = d => new Date(now - d * day).toISOString();
  const db = {
    users: {
      t1: { id: "t1", username: "tanar", pw: "fizika", full_name: "Tanárnő", osztaly: "VI.A", role: "teacher", approved: true, topic: null, step_unlocked: 1 },
      s1: { id: "s1", username: "kovacs.anna", pw: "1234", full_name: "Kovács Anna (példa)", osztaly: "VI.A", role: "student", approved: true, topic: "B", step_unlocked: 2, created_at: iso(5) },
      s2: { id: "s2", username: "szabo.bence", pw: "1234", full_name: "Szabó Bence (példa)", osztaly: "VI.B", role: "student", approved: true, topic: "C", step_unlocked: 1, created_at: iso(5) },
      s3: { id: "s3", username: "nagy.reka", pw: "1234", full_name: "Nagy Réka (példa)", osztaly: "VI.A", role: "student", approved: false, topic: null, step_unlocked: 1, created_at: iso(1) },
    },
    belepok: [
      { id: 1, student_id: "s1", step: 1, variant: "A", answers: {}, score: 2, max: 2, status: "elfogadva", created_at: iso(3) },
      { id: 2, student_id: "s2", step: 1, variant: "B", answers: {}, score: 1, max: 2, status: "varakozik", created_at: iso(1) },
    ],
    quiz: [
      { id: 1, student_id: "s1", quiz: "6/15-16", score: 5, max: 6, created_at: iso(4) },
      { id: 2, student_id: "s2", quiz: "6/17-18", score: 4, max: 6, created_at: iso(2) },
    ],
    notes: {}, session: null, nextId: 10,
  };
  storage.set(KEY, db);
  return db;
}

export function createDemoAdapter() {
  const load = () => storage.get(KEY, null) || seed();
  const save = db => storage.set(KEY, db);
  const pub = u => { const { pw, ...p } = u; return p; };
  const nowIso = () => new Date().toISOString();

  return {
    demo: true,

    async getSession() { const db = load(), u = db.users[db.session]; return u ? { id: u.id, profile: pub(u) } : null; },
    async signUp({ username, password, fullName, osztaly, tanar = false, kod = "" }) {
      const db = load(), u = username.trim().toLowerCase();
      if (tanar && kod !== config.tanarKod) throw new Error("Hibás tanári kód.");
      if (Object.values(db.users).some(x => x.username === u)) throw new Error("Ez a felhasználónév már foglalt.");
      const id = "u" + db.nextId++;
      db.users[id] = { id, username: u, pw: password, full_name: fullName, osztaly, role: tanar ? "teacher" : "student", approved: !!tanar, topic: null, step_unlocked: 1, created_at: nowIso() };
      db.session = id; save(db);
    },
    async signIn({ username, password }) {
      const db = load(), x = Object.values(db.users).find(x => x.username === username.trim().toLowerCase() && x.pw === password);
      if (!x) throw new Error("Hibás felhasználónév vagy jelszó.");
      db.session = x.id; save(db);
    },
    async signOut() { const db = load(); db.session = null; save(db); },

    async listStudents() { return Object.values(load().users).filter(u => u.role === "student").map(pub).sort((a, b) => a.full_name.localeCompare(b.full_name, "hu")); },
    async updateProfile(id, patch) { const db = load(); Object.assign(db.users[id], patch); save(db); },
    async deleteProfile(id) {
      const db = load(); delete db.users[id];
      db.belepok = db.belepok.filter(b => b.student_id !== id); db.quiz = db.quiz.filter(q => q.student_id !== id); save(db);
    },

    async insertQuizResult(row) { const db = load(); db.quiz.unshift(Object.assign({ id: db.nextId++, created_at: nowIso() }, row)); save(db); },
    async listQuizResults({ studentId } = {}) { return load().quiz.filter(q => !studentId || q.student_id === studentId); },

    async getNote(studentId, lesson) { return load().notes[studentId + ":" + lesson] || ""; },
    async upsertNote(studentId, lesson, text) { const db = load(); db.notes[studentId + ":" + lesson] = text; save(db); },

    async insertBelepo(row) { const db = load(); db.belepok.push(Object.assign({ id: db.nextId++, status: "varakozik", created_at: nowIso() }, row)); save(db); },
    async listBelepok({ studentId } = {}) { const all = load().belepok; return studentId ? all.filter(b => b.student_id === studentId) : all.slice().reverse(); },
    async updateBelepoStatus(id, status) { const db = load(), b = db.belepok.find(b => String(b.id) === String(id)); if (b) b.status = status; save(db); },

    /* ---- beállítások (pl. az órarend) ---- */
    async getSetting(key) { const s = load().settings || {}; return s[key] === undefined ? null : s[key]; },
    async setSetting(key, value) { const db = load(); db.settings = db.settings || {}; db.settings[key] = value; save(db); },
  };
}
