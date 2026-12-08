/**
 * BELÉPÉSI PONT – itt indul az alkalmazás.
 * 1. elindítja a backendet (Supabase vagy próbaüzem)
 * 2. visszaállítja a belépett felhasználót
 * 3. felveszi az útvonalakat, és elindítja az útválasztót
 */
import { $ } from "./core/dom.js";
import { session } from "./core/session.js";
import { storage } from "./core/storage.js";
import { addRoute, afterNavigate, setGuard, startRouter, currentPath, navigate, refresh } from "./core/router.js";
import { initBackend } from "./api/index.js";
import { authService } from "./services/authService.js";
import { contentService } from "./services/contentService.js";
import { Header } from "./components/layout/Header.js";
import { HomePage } from "./pages/HomePage.js";
import { GradePage } from "./pages/GradePage.js";
import { LessonPage } from "./pages/LessonPage.js";
import { WorksheetPage } from "./pages/WorksheetPage.js";
import { ProjectPage } from "./pages/ProjectPage.js";
import { LoginPage } from "./pages/LoginPage.js";
import { TeacherPage } from "./pages/TeacherPage.js";
import { SchedulePage } from "./pages/SchedulePage.js";
import { scheduleService } from "./services/scheduleService.js";

/* ---- útvonalak (a sorrend számít: az első egyező nyer, az utolsó a tartalék) ---- */
addRoute(/^(\d)$/, GradePage, m => ({ ev: m[1] }));
addRoute(/^(\d)\/m(\d)\/feladatlap$/, WorksheetPage, m => ({ ev: m[1], mod: +m[2] }));
addRoute(/^(\d)\/(\d+)(?:\/(\w+))?$/, LessonPage, m => ({ ev: m[1], n: +m[2], tab: m[3] || "" }));
addRoute(/^projekt$/, ProjectPage);
addRoute(/^belepes$/, LoginPage);
addRoute(/^tanar$/, TeacherPage);
addRoute(/^orarend$/, SchedulePage);
addRoute(/.*/, HomePage);

/* ---- kötelező belépés (a tanárnő kérése, 2026-11-26): így látja, ki használja az oldalt ----
   Belépés nélkül minden útvonal a belépés/regisztráció oldalra visz; a kért oldalt megjegyezzük,
   és belépés után oda térünk vissza. */
setGuard(path => {
  if (session.user || path === "belepes") return null;
  try { if (path) sessionStorage.setItem("belepes-utan", path); } catch (e) { /* nem baj */ }
  return "belepes";
});

/* ---- fejléc ---- */
function renderHeader() {
  const el = $("#header");
  el.innerHTML = Header({ grades: contentService.grades(), path: currentPath(), hasProject: !!contentService.project() });
  const out = el.querySelector('[data-action="logout"]');
  if (out) out.onclick = async () => { await authService.signOut(); document.body.classList.remove("teacher-notes"); navigate(""); };
}
afterNavigate(renderHeader);
session.subscribe(renderHeader);
// belépéskor / kilépéskor a tanár saját órarendje töltődik be
let lastUid;
session.subscribe(u => { const id = u && u.id; if (id === lastUid) return; lastUid = id; scheduleService.load().then(() => started && refresh()); });
let started = false;

/* ---- indítás ---- */
(async function start() {
  // régi linkek (#lecke-19) átirányítása
  if (/^#lecke-\d+$/.test(location.hash)) location.replace("#6/" + location.hash.slice(7));
  await initBackend();
  await authService.restore();
  await scheduleService.load();
  $("#demo").hidden = !authService.isDemo();
  // élesben (nem a saját gépen) a próbaüzem-sáv nem árulja el a tanári belépést – a diákok is látják
  if (authService.isDemo() && !/^(localhost|127.0.0.1)$/.test(location.hostname)) $("#demo .wrap").textContent = "Próbaüzem: amit itt csinálsz (eredmények, jegyzetek), az csak ezen a gépen, ebben a böngészőben marad.";
  if (session.isTeacher() && storage.get("tanari-jegyzet", false)) document.body.classList.add("teacher-notes");
  lastUid = session.user && session.user.id;
  await startRouter($("#app")); started = true;
})();
