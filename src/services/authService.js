/**
 * Belépés, regisztráció, kilépés. Az eredményt a session-ben (core/session.js) tárolja.
 */
import { backend } from "../api/index.js";
import { session, gradeOfClass } from "../core/session.js";

const USERNAME = /^[a-z0-9._-]{3,30}$/;

export const authService = {
  async restore() {
    try { session.set(await backend().getSession()); } catch (e) { session.set(null); }
    return session.user;
  },
  async signIn(username, password) {
    await backend().signIn({ username, password });
    return this.restore();
  },
  async signUp({ username, password, fullName, osztaly, tanar = false, kod = "" }) {
    username = username.trim().toLowerCase();
    if (!USERNAME.test(username)) throw new Error("A felhasználónév 3–30 karakter legyen: kisbetű, szám, pont, kötőjel.");
    if (password.length < 6) throw new Error("A jelszó legalább 6 karakter legyen.");
    if (!fullName.trim()) throw new Error("Add meg a teljes neved.");
    if (tanar && !kod.trim()) throw new Error("Tanári regisztrációhoz add meg a tanári kódot.");
    await backend().signUp({ username, password, fullName: fullName.trim(), osztaly: tanar ? "tanár" : osztaly, tanar, kod: kod.trim() });
    return this.restore();
  },
  async signOut() { await backend().signOut(); session.set(null); },

  /** Hová vigyük a felhasználót belépés után? */
  homePath() {
    if (session.isTeacher()) return "tanar";
    const ev = session.profile && gradeOfClass(session.profile.osztaly);
    return ev || "";
  },
  isDemo() { return backend().demo; },
};
