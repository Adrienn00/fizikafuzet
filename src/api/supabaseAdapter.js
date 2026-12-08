/**
 * Supabase-adapter: az éles backend elérése.
 * Ugyanazt a felületet valósítja meg, mint a demoAdapter.js – lásd docs/05-szolgaltatasok-es-backend.md.
 * A Supabase JS-könyvtárat csak akkor töltjük be, ha tényleg van beállított Supabase-projekt.
 */
const SUPABASE_ESM = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm";

export async function createSupabaseAdapter(config) {
  const { createClient } = await import(SUPABASE_ESM);
  const sb = createClient(config.supabaseUrl, config.supabaseKey);
  const toEmail = u => u.trim().toLowerCase() + "@" + config.loginDomain;
  const check = ({ data, error }) => { if (error) throw new Error(error.message || String(error)); return data; };

  return {
    demo: false,

    /* ---- hitelesítés ---- */
    async getSession() {
      const { data } = await sb.auth.getSession();
      if (!data.session) return null;
      const profile = check(await sb.from("profiles").select("*").eq("id", data.session.user.id).maybeSingle());
      return { id: data.session.user.id, profile };
    },
    async signUp({ username, password, fullName, osztaly, tanar = false, kod = "" }) {
      const data = check(await sb.auth.signUp({ email: toEmail(username), password }));
      if (!data.session) throw new Error("A regisztráció megtörtént, de a belépéshez ki kell kapcsolni az e-mail-megerősítést a Supabase-ben (lásd docs/09-telepites.md).");
      check(await sb.from("profiles").insert({ id: data.user.id, username: username.trim().toLowerCase(), full_name: fullName, osztaly }));
      if (tanar) { const { error } = await sb.rpc("claim_teacher", { code: kod }); if (error) throw new Error(/kód/i.test(error.message) ? error.message : "Hibás tanári kód."); }
    },
    async signIn({ username, password }) {
      const { error } = await sb.auth.signInWithPassword({ email: toEmail(username), password });
      if (error) throw new Error("Hibás felhasználónév vagy jelszó.");
    },
    async signOut() { await sb.auth.signOut(); },

    /* ---- profilok ---- */
    async listStudents() { return check(await sb.rpc("tanar_diakok")) || []; },
    async setStudentPassword(id, password) { check(await sb.rpc("tanar_jelszo", { diak: id, uj: password })); },
    async requestPasswordReset(username, password) { check(await sb.rpc("jelszo_kerelem", { felhasznalo: username, uj: password })); },
    async listPasswordRequests() { return check(await sb.rpc("tanar_kerelmek")) || []; },
    async decidePasswordRequest(id, approve) { check(await sb.rpc("tanar_kerelem_dont", { kerelem: id, igen: !!approve })); },
    async updateProfile(id, patch) { check(await sb.from("profiles").update(patch).eq("id", id)); },
    async deleteProfile(id) { check(await sb.rpc("tanar_diak_torles", { diak: id })); },   // a belépési adatot is törli

    /* ---- tesztek ---- */
    async insertQuizResult(row) { check(await sb.from("quiz").insert(row)); },
    async listQuizResults({ studentId } = {}) {
      let q = sb.from("quiz").select("*").order("created_at", { ascending: false }).limit(1000);
      if (studentId) q = q.eq("student_id", studentId);
      return check(await q);
    },

    /* ---- jegyzetek ---- */
    async getNote(studentId, lesson) {
      const data = check(await sb.from("notes").select("text").eq("student_id", studentId).eq("lesson", lesson).maybeSingle());
      return data ? data.text : "";
    },
    async upsertNote(studentId, lesson, text) { check(await sb.from("notes").upsert({ student_id: studentId, lesson, text, updated_at: new Date().toISOString() })); },

    /* ---- projekt-belépők ---- */
    async insertBelepo(row) { check(await sb.from("belepok").insert(row)); },
    async listBelepok({ studentId } = {}) {
      let q = sb.from("belepok").select("*").order("created_at", { ascending: !!studentId });
      if (studentId) q = q.eq("student_id", studentId);
      return check(await q);
    },
    async updateBelepoStatus(id, status) { check(await sb.from("belepok").update({ status }).eq("id", id)); },

    /* ---- beállítások (pl. az órarend) – a settings táblában, mindenki olvashatja, csak a tanár írhatja ---- */
    async getSetting(key) { const r = check(await sb.from("settings").select("value").eq("key", key).maybeSingle()); return r ? r.value : null; },
    async setSetting(key, value) { check(await sb.from("settings").upsert({ key, value, updated_at: new Date().toISOString() })); },
  };
}
