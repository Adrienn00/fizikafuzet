/**
 * Beállítások. A tanár a frontend/config.js fájlban írja át őket
 * (window.FIZIKA_CONFIG); itt az alapértékekkel egyesítjük.
 */
const defaults = {
  supabaseUrl: "",
  supabaseKey: "",
  loginDomain: "diak.fizikafuzet.app", // a felhasználónévből ezzel képzünk belső e-mail-címet
  tanarKod: "tanari-kod",               // próbaüzemben ezzel lehet tanárként regisztrálni (élesben az adatbázisban van, lásd 006_tanar_regisztracio.sql)
  osztalyok: ["VI.A", "VI.B", "VII.A", "VII.B", "VIII.A", "VIII.B"],
  megoldasokDiaknak: false,            // true: a diákok is látják a feladatok megoldását
  felolvasas: true,                    // az animált magyarázat felolvasó gombja
  projekt: false,                      // a VI. o. II. modul projektje (Projekt fül) – a tanárnő kérésére egyelőre rejtve (2026-11-26)
};
export const config = Object.freeze(Object.assign({}, defaults, window.FIZIKA_CONFIG || {}));
export const hasSupabase = () => !!(config.supabaseUrl && config.supabaseKey);
