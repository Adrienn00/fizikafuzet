/**
 * LECKE-OLDAL (#6/19 vagy #6/19/nezd): a lecke fülekre bontva.
 *   Tanuld (csak a tananyag) · Nézd (animált magyarázat + virtuális labor) · Kísérlet (órán/otthon elvégezhető kísérletek, mérések)
 *   · Gyakorold · Feladatok · Megoldva (kidolgozott feladatok + a feladatok levezetése)
 * Telefonon a fülsáv alul van, a hüvelykujj alatt.
 * Stílus: styles/pages/lesson.css
 */
import { scheduleService, huDate, parseDate, isoDate } from "../services/scheduleService.js";
import { esc } from "../core/dom.js";
import { roman } from "../core/format.js";
import { config } from "../core/config.js";
import { session } from "../core/session.js";
import { storage } from "../core/storage.js";
import { onCleanup } from "../core/lifecycle.js";
import { navigate, refresh } from "../core/router.js";
import { contentService } from "../services/contentService.js";
import { EXPLAINERS } from "../explainers/index.js";
import { mountWidgets } from "../widgets/index.js";
import { Tabs } from "../components/ui/Tabs.js";
import { Button } from "../components/ui/Button.js";
import { Callout } from "../components/ui/Callout.js";
import { EmptyState } from "../components/ui/Feedback.js";
import { LessonBody, inline, tanuldText } from "../components/lesson/ContentRenderer.js";
import { ExplainerPlayer, mountExplainer } from "../components/lesson/ExplainerPlayer.js";
import { Practice, mountPractice } from "../components/lesson/Practice.js";
import { Quiz, mountQuizzes } from "../components/lesson/Quiz.js";
import { TaskCard, mountTaskCards } from "../components/lesson/TaskCard.js";
import { WorkedSolution } from "../components/lesson/WorkedSolution.js";
import { NoteEditor, mountNoteEditor } from "../components/lesson/NoteEditor.js";
import { ExperimentCard, experimentsOf, workedExamplesOf, WorkedExample } from "../components/lesson/Experiment.js";
import { Icon } from "../components/ui/Icon.js";
import { SlideShow, mountSlideShow } from "../components/lesson/SlideShow.js";
import { VETITES } from "../content/vetites.js";
import { taskService } from "../services/taskService.js";
import { Breadcrumbs } from "./parts.js";

/** A lecke feladatai a hozzájuk tartozó levezetéssel (ha van). */
/** Ha az órán a tanárnő feladatlapjáról is vannak feladatok és más feladatok is, két csoportban mutatjuk
 *  (különben összekeverhető a feladatlap 9. feladata egy másik „9.” feladattal). */
const taskGroups = tasks => {
  const lap = tasks.filter(t => t.lap), tobbi = tasks.filter(t => !t.lap);
  return lap.length && tobbi.length ? [["A feladatlapról – az órán", lap], ["További gyakorló feladatok", tobbi]] : [["", tasks]];
};
const solvedTasks = L => contentService.lessonTasks(L).map(t => ({ t, sol: taskService.original(taskService.engine(L.ev, t.mod || L.modul, t.n)) })).filter(x => x.sol);

/** A lecke „pecsétje”: a sorszám piros korongon, körülötte forgó felirat (Plakát-stílus). */
const Seal = (felirat, n) => `<span class="seal" aria-hidden="true"><svg class="seal__ring" viewBox="0 0 190 190"><defs><path id="seal-path" d="M95 95 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0"/></defs><text><textPath href="#seal-path" textLength="486" lengthAdjust="spacing">${esc(felirat)}</textPath></text></svg><span class="seal__no">${n}</span></span>`;

/** Milyen fülei vannak a leckének (csak a nem üresek). */
function tabsOf(L) {
  const t = [{ id: "tanuld", label: "Tanuld", icon: "book" }];
  if ((L.magyarazat && EXPLAINERS[L.magyarazat]) || (L.kiserletezok || []).length) t.push({ id: "nezd", label: "Nézd", icon: "play" });
  if (experimentsOf(L).length) t.push({ id: "kiserlet", label: "Kísérlet", icon: "flask" });
  if ((L.gyakorlo || []).length || L.teszt) t.push({ id: "gyakorold", label: "Gyakorold", icon: "target" });
  t.push({ id: "feladatok", label: "Feladatok", icon: "pencil" });
  if (workedExamplesOf(L).length || solvedTasks(L).length) t.push({ id: "megoldva", label: "Megoldva", icon: "check" });
  if (contentService.vazlat(L.ev, L.n, "diak") || session.isTeacher()) t.push({ id: "vazlat", label: "Vázlat", icon: "note" });
  if (session.isTeacher()) t.unshift({ id: "tanari", label: "Tanári vázlat", icon: "lock" });
  return t;
}

const VAZLAT_URES = (kind) => `<div class="vazlat-empty">${Icon(kind === "tanari" ? "lock" : "note", { size: 26 })}<p>${kind === "tanari"
  ? "A <b>tanári vázlat</b> még nincs feltöltve. Ide kerül az óra menete és a tanári megjegyzések – ezt csak te látod."
  : "A <b>diákvázlat</b> még nincs feltöltve. Amit ide teszünk, azt látják a diákok ennek az órának a „Vázlat” fülén."}</p></div>`;

/** A Tanuld fül törzse; ha az óra több régi leckéből áll (VI. o. tanmenet), részenként, a rész címével. */
const tanuldOf = P => LessonBody(P.szoveg ? Object.assign({}, P, { szoveg: tanuldText(P.szoveg) }) : P);
const tanuldBody = L => L.reszek ? L.reszek.map(P => `<section class="resz"><h2 class="resz__cim">${esc(P.cim)}</h2>${tanuldOf(P)}</section>`).join("") : tanuldOf(L);

const panels = {
  // ha van a tanárnő PowerPoint-vetítése az órához, az a fül fő tartalma; az írott tanári anyag alatta, lenyitható
  tanari: L => { const v = contentService.vazlat(L.ev, L.n, "tanari"), vt = VETITES[L.ev + "/" + L.n];
    const szoveg = v ? `<div class="vazlat vazlat--tanari">${LessonBody(v)}</div>` : VAZLAT_URES("tanari");
    return `<p class="panel__intro teacher-badge">${Icon("lock", { size: 16 })} Csak a tanár látja.${vt ? " Az óra vetítése: lapozz a nyilakkal, vagy kattints a diára." : ""}</p>${vt ? SlideShow(L.ev + "/" + L.n, vt) + (v ? `<details class="tanari-szoveg"><summary>Az óra írott tanári anyaga</summary>${szoveg}</details>` : "") : szoveg}`; },
  vazlat: L => { const v = contentService.vazlat(L.ev, L.n, "diak");
    return `${session.isTeacher() ? `<p class="panel__intro">${Icon("user", { size: 16 })} Ezt látják a diákok.</p>` : `<p class="panel__intro">Ez kerül a füzetedbe ennek az órának a vázlataként.</p>`}${v ? `<div class="vazlat">${LessonBody(v)}</div>` : VAZLAT_URES("diak")}`; },
  tanuld: L => `${L.cel ? Callout({ type: "tudd", title: "Ezen az órán megtanulod", body: `<ul>${L.cel.map(c => `<li>${inline(c)}</li>`).join("")}</ul>` }) : ""}
    ${tanuldBody(L)}
    ${L.jegyezd ? Callout({ type: "jegyezd", body: `<ul>${L.jegyezd.map(c => `<li>${inline(c)}</li>`).join("")}</ul>` }) : ""}
    ${L.tanarnak ? Callout({ type: "tanar", body: L.tanarnak }) : ""}
    ${experimentsOf(L).length ? `<a class="exp-pointer" href="#${L.ev}/${L.n}/kiserlet">${Icon("flask", { size: 20 })} Ehhez az órához ${experimentsOf(L).length} kísérlet tartozik – nézd meg a Kísérlet fülön!</a>` : ""}
    ${workedExamplesOf(L).length ? `<a class="exp-pointer" href="#${L.ev}/${L.n}/megoldva">${Icon("check", { size: 20 })} Kidolgozott feladatok: ${workedExamplesOf(L).length} – a Megoldva fülön!</a>` : ""}`,
  nezd: L => { const ex = L.magyarazat && EXPLAINERS[L.magyarazat], w = L.kiserletezok || [];
    return `${ex ? ExplainerPlayer(ex) : ""}${w.length ? `<h2 class="lab-head">${Icon("screen", { size: 22 })} Virtuális labor</h2><p class="panel__intro">Állítgasd, kattintgasd – nem lehet elrontani!</p>${w.map(x => `<div class="widget" data-widget="${esc(x)}"></div>`).join("")}` : ""}`; },
  kiserlet: L => { const ex = experimentsOf(L);
    return `<p class="panel__intro">Ezeket a kísérleteket és méréseket az órán vagy otthon is elvégezheted. Az eredményeket írd a füzetedbe!</p>${ex.map((k, i) => ExperimentCard(k, i, L)).join("")}`; },
  gyakorold: L => {
    const q = L.teszt && contentService.quiz(L.teszt);
    return `${(L.gyakorlo || []).length ? `<p class="panel__intro">Mindig új számokkal kapsz feladatot. Tizedesvesszővel is írhatod a választ.</p>${L.gyakorlo.map(Practice).join("")}` : ""}${q ? Quiz(L.teszt, q, contentService.quizPool(L)) : ""}`;
  },
  feladatok: L => {
    const tasks = contentService.lessonTasks(L), m = contentService.moduleOf(L.ev, L.n);
    const showKeys = session.isTeacher() || config.megoldasokDiaknak;
    return `${tasks.length ? `<p class="panel__intro">Oldd meg a füzetedben! Az <b>Új változat</b> gombbal ugyanezt a feladattípust más számokkal is gyakorolhatod – ott be is írhatod az eredményt, és megnézheted a levezetést.</p>
      ${taskGroups(tasks).map(([cim, ts]) => `${cim ? `<h3 class="tasks__group">${cim}</h3>` : ""}<ol class="tasks">${ts.map(t => TaskCard(t, { ev: L.ev, mod: L.modul, showKeys, lesson: L })).join("")}</ol>`).join("")}` : `<p>${esc(L.feladatMegj || "Ezen az órán nincs kijelölt feladat.")}</p>`}
      ${m && contentService.worksheetSections(L.ev, m.n) ? `<p class="caption"><a href="#${L.ev}/m${m.n}/feladatlap">A modul teljes feladatlapja →</a></p>` : ""}
      ${session.isStudent() ? NoteEditor() : ""}`;
  },
  megoldva: L => { const ke = workedExamplesOf(L), st = solvedTasks(L);
    return `${ke.length ? `<h2 class="lab-head">${Icon("book", { size: 22 })} Kidolgozott feladatok</h2><p class="panel__intro">Így oldjuk meg – nézd végig lépésről lépésre!</p><ol class="solved">${ke.map(k => WorkedExample(k, L)).join("")}</ol>` : ""}
    ${st.length ? `<h2 class="lab-head">${Icon("check", { size: 22 })} Az óra feladatai megoldva</h2><p class="panel__intro">Az óra feladatai lépésről lépésre levezetve. <b>Előbb próbáld meg egyedül</b> a Feladatok fülön, és csak utána nézd meg itt!</p>
    <ol class="solved">${solvedTasks(L).map(({ t, sol }) => `<li class="solved__item"><div class="solved__head"><span class="task__no">${t.no || t.n}.</span><div>${inline(t.t)}${t.items ? `<div class="solved__orig">${LessonBody({ items: t.items })}</div>` : ""}</div></div>
      <details class="solved__reveal"><summary>Mutasd a megoldást</summary>${WorkedSolution(sol.solution)}</details></li>`).join("")}</ol>` : ""}`; },
};

export const LessonPage = {
  render({ ev, n, tab }) {
    const L = contentService.lesson(ev, n), g = contentService.grade(ev);
    if (!L || !g) return `${Breadcrumbs([["", "Kezdőlap"], [ev, g ? g.nev : "?"]])}${EmptyState("Ez a lecke még készül.")}`;
    if (tab === "probald") tab = "nezd"; // régi hivatkozás
    const tabs = tabsOf(L), active = tabs.some(t => t.id === tab) ? tab : "tanuld";
    const m = contentService.moduleOf(ev, n), { prev, next } = contentService.neighbours(ev, n);
    const act = session.isTeacher() && scheduleService.activeClass(L.ev), nap = act && scheduleService.lessonDate(L.ev, n), done = act && scheduleService.heldOf(act.id)[n];
    const het = act ? `${act.nev}: ${nap ? huDate(nap) : "nem fér bele a tanévbe"}${done ? " · megtartva ✓" : ""}` : "";
    const heldBtn = act ? Button({ label: done ? `Megtartva (${huDate(parseDate(done), false)}) – visszavonom` : `Megtartottam ezt az órát (${act.nev})`, icon: done ? "x" : "check", variant: done ? "ghost" : "ok", size: "sm", attrs: { "data-held": act.id, "data-held-on": done ? "" : "1" } }) : "";
    return `<div class="lesson" data-lesson>
      <div class="lesson__bar">${Breadcrumbs([["", "Kezdőlap"], [ev, g.nev], [null, m ? roman(m.n) + ". modul" : ""]])}
        <div class="row row--tight">${heldBtn}${session.isTeacher() ? Button({ label: "Tanári jegyzet", icon: "note", variant: "ghost", size: "sm", attrs: { "data-act": "teacher-notes", "aria-pressed": String(document.body.classList.contains("teacher-notes")) } }) : ""}
        ${Button({ label: "Kivetítés", icon: "screen", variant: "ghost", size: "sm", attrs: { "data-act": "present" } })}</div></div>
      <header class="lesson__head">${Seal(`${g.rov} OSZTÁLY · ${m ? roman(m.n) + ". MODUL · " : ""}${n}. ÓRA · `, n)}<div><p class="kicker">${esc(g.rov)} osztály · ${n}. óra${het ? " · " + esc(het) : ""}</p><h1 class="lesson__title${L.cim.length > 60 ? " lesson__title--hosszu" : L.cim.length > 32 ? " lesson__title--kozepes" : ""}">${esc(L.cim)}</h1>${L.tanterv ? `<p class="lesson__tanterv">Tanterv: ${esc(L.tanterv)}</p>` : ""}</div></header>
      ${Tabs({ items: tabs.map(t => Object.assign({ href: `#${ev}/${n}/${t.id}` }, t)), active, ariaLabel: "A lecke részei", className: "tabs--poster" })}
      <div class="panel panel--${active}" id="panel">${panels[active](L)}</div>
      <nav class="pager" aria-label="Lapozás">${prev ? Button({ label: `${prev.n}. óra`, href: `#${ev}/${prev.n}`, variant: "ghost", icon: "prev" }) : "<span></span>"}
        ${next ? Button({ label: `${next.n}. óra`, href: `#${ev}/${next.n}`, variant: "ghost", icon: "next", iconRight: true }) : ""}</nav>
      <div class="present-bar">${Button({ icon: "prev", variant: "ghost", size: "sm", attrs: { "data-act": "p-prev", "aria-label": "Előző óra" } })}${Button({ icon: "next", variant: "ghost", size: "sm", attrs: { "data-act": "p-next", "aria-label": "Következő óra" } })}${Button({ label: "Kilépés", icon: "x", variant: "ink", size: "sm", attrs: { "data-act": "p-exit" } })}</div>
    </div>`;
  },

  mount(root, { ev, n, tab }) {
    const L = contentService.lesson(ev, n); if (!L) return;
    if (tab === "probald") tab = "nezd";
    const active = (tabsOf(L).find(t => t.id === tab) || { id: "tanuld" }).id;
    if (active === "nezd" && L.magyarazat && EXPLAINERS[L.magyarazat]) mountExplainer(root, EXPLAINERS[L.magyarazat]);
    mountWidgets(root); mountPractice(root); mountQuizzes(root); mountTaskCards(root); mountSlideShow(root); mountNoteEditor(root, `${ev}/${n}`);
    if (tab) root.querySelector(".tabs").scrollIntoView({ block: "start", behavior: "instant" in window ? "instant" : "auto" });

    const { prev, next } = contentService.neighbours(ev, n);
    const exitPresent = () => { document.body.classList.remove("present"); try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) { /* nem baj */ } };
    root.querySelector("[data-lesson]").addEventListener("click", e => {
      const h = e.target.closest("[data-held]");
      if (h) { scheduleService.setHeld(h.dataset.held, n, h.dataset.heldOn ? isoDate(new Date()) : null).then(() => refresh()).catch(er => alert(er.message)); return; }
      const b = e.target.closest("[data-act]"); if (!b) return;
      const a = b.dataset.act;
      if (a === "teacher-notes") { const on = document.body.classList.toggle("teacher-notes"); storage.set("tanari-jegyzet", on); b.setAttribute("aria-pressed", String(on)); }
      if (a === "present") { document.body.classList.add("present"); try { document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => {}); } catch (er) { /* nem baj */ } }
      if (a === "p-exit") exitPresent();
      if (a === "p-prev" && prev) navigate(`${ev}/${prev.n}/${active}`);
      if (a === "p-next" && next) navigate(`${ev}/${next.n}/${active}`);
    });
    const onKey = e => {
      if (!document.body.classList.contains("present")) return;
      if (e.key === "Escape") exitPresent();
      if ((e.key === "PageDown" || e.key === "ArrowRight") && next) navigate(`${ev}/${next.n}/${active}`);
      if ((e.key === "PageUp" || e.key === "ArrowLeft") && prev) navigate(`${ev}/${prev.n}/${active}`);
    };
    document.addEventListener("keydown", onKey); onCleanup(() => document.removeEventListener("keydown", onKey));
  },
};
