// =====================================================================
// FIZIKAFÜZET – BEÁLLÍTÁSOK (ezt a fájlt nyugodtan szerkesztheted)
// =====================================================================
// Ha üresen hagyod a Supabase-adatokat, az oldal próbaüzemben fut:
// minden adat csak az adott böngészőben marad. Lásd: docs/09-telepites.md
window.FIZIKA_CONFIG = {
  supabaseUrl: "https://hxyxcsfzvlpyavkupjrl.supabase.co",      // pl. "https://abcdefgh.supabase.co"  (Supabase → Project Settings → API)
  supabaseKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh4eXhjc2Z6dmxweWF2a3VwanJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU1NzI4ODksImV4cCI6MjExMTE0ODg4OX0.y1Lv6DJ2OjdhN7uIFPSPnTPX6Q7kgaytxFOcI8MGoJg",      // az "anon public" kulcs (hosszú szöveg)

  // A regisztrációnál választható osztályok – írd át a saját osztályaidra.
  osztalyok: ["VI.A", "VI.B", "VI.C", "VII.A", "VII.B", "VII.C", "VIII.A", "VIII.B", "VIII.C"],

  // Csak PRÓBAÜZEMBEN (Supabase nélkül) számít. Élesben a tanári kód az adatbázisban van (public.tanar_kod), nem itt.
  tanarKod: "tanari-kod",

  megoldasokDiaknak: false, // true: a diákok is látják a feladatok megoldását
  felolvasas: true,         // az animált magyarázatnál legyen-e „Felolvasás” gomb
  projekt: false            // true: látszik a Projekt fül (VI. o. II. modul projektje)
};
