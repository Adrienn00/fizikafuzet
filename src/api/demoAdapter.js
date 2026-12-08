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
      x.last_sign_in_at = nowIso(); db.session = x.id; save(db);
    },
    async signOut() { const db = load(); db.session = null; save(db); },

    async listStudents() {
      const db = load(), kerok = new Set((db.kerelmek || []).map(k => k.student_id));
      return Object.values(db.users).filter(u => u.role === "student").map(u => Object.assign(pub(u), { kerelem: kerok.has(u.id) })).sort((a, b) => a.full_name.localeCompare(b.full_name, "hu"));
    },
    async setStudentPassword(id, password) {
      if (String(password).length < 6) throw new Error("A jelszó legalább 6 karakter legyen.");
      const db = load(); if (!db.users[id]) throw new Error("Nincs ilyen diák.");
      db.users[id].pw = password; db.kerelmek = (db.kerelmek || []).filter(k => k.student_id !== id); save(db);
    },
    async requestPasswordReset(username, password) {
      const db = load(), u = Object.values(db.users).find(x => x.role === "student" && x.username === String(username).trim().toLowerCase());
      if (!u) throw new Error("Nincs ilyen felhasználónév. Nézd meg, jól írtad-e (pl. kovacs.anna), vagy kérdezd meg a tanárnőt.");
      if (String(password).length < 6) throw new Error("A jelszó legalább 6 karakter legyen.");
      db.kerelmek = (db.kerelmek || []).filter(k => k.student_id !== u.id);
      db.kerelmek.push({ id: db.nextId++, student_id: u.id, pw: password, created_at: nowIso() }); save(db);
    },
    async listPasswordRequests() {
      const db = load();
      return (db.kerelmek || []).filter(k => db.users[k.student_id]).map(k => { const u = db.users[k.student_id]; return { id: k.id, student_id: u.id, username: u.username, full_name: u.full_name, osztaly: u.osztaly, created_at: k.created_at }; });
    },
    async decidePasswordRequest(id, approve) {
      const db = load(), k = (db.kerelmek || []).find(k => String(k.id) === String(id));
      if (!k) throw new Error("Ez a kérés már nincs meg.");
      if (approve && db.users[k.student_id]) db.users[k.student_id].pw = k.pw;
      db.kerelmek = db.kerelmek.filter(x => x !== k); save(db);
    },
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
