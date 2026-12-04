/**
 * Böngészőtároló (localStorage) biztonságos elérése.
 * Privát ablakban vagy letiltott tárolónál nem dob hibát, hanem az alapértéket adja.
 */
export const storage = {
  get(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* nem baj, ha nem sikerül */ }
  },
};
