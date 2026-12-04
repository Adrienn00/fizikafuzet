/**
 * ÉVFOLYAM-OLDAL (#6): a modulok színes plakát-oszlopokban (kattintásra nyílnak), bennük a leckék hetek szerint, a mai óra kiemelve.
 * Ha az #orarend oldalon be van állítva az osztály órarendje, minden óra a saját dátumával jelenik meg
 * (services/scheduleService.js): szünnapok kihagyva, tartalék órák jelölve, a csúszás figyelmeztetéssel.
 * Különben a tanterv.js becsült heti beosztása látszik.
 * Stílus: styles/pages/grade.css
 */
import { esc } from "../core/dom.js";
import { roman } from "../core/format.js";
import { refresh } from "../core/router.js";
import { storage } from "../core/storage.js";
import { session } from "../core/session.js";
import { contentService } from "../services/contentService.js";
import { scheduleService, huDate } from "../services/scheduleService.js";
import { LessonRow } from "../components/lesson/LessonRow.js";
import { Button } from "../components/ui/Button.js";
import { Callout } from "../components/ui/Callout.js";
import { EmptyState } from "../components/ui/Feedback.js";
import { Breadcrumbs } from "./parts.js";
import { StatusBar } from "../components/lesson/StatusBar.js";

const moduleHead = (ev, m, ls, extra = "") => {
  const ready = ls.filter(x => x.lesson).length;
  return `<header class="module__head"><span class="module__no">${roman(m.n)}</span><div><h2 class="module__title">${esc(m.cim)}</h2><p class="module__meta">${extra || esc(m.idoszak || "")} · ${ready ? `${ready}/${ls.length} lecke kész` : "készül"}</p></div>
    ${contentService.worksheetSections(ev, m.n) ? Button({ label: "Feladatlap", href: `#${ev}/m${m.n}/feladatlap`, variant: "ghost", size: "sm", icon: "list" }) : ""}</header>`;
};

/** Plakát-oszlopok: minden modul egy színes oszlop; csak a kinyitott látszik teljes szélességben (mount: kattintásra nyílik). */
const MOD_SZIN = ["paper", "red", "sun", "blue", "black"];
const posterCols = (ev, g, bodies, openN) => `<div class="pcols" data-pcols>${g.modulok.map((m, i) => { const open = m.n === openN;
  return `<section class="pcol pcol--${MOD_SZIN[i % 5]}${open ? " is-open" : ""}" data-mod="${m.n}">
    <button type="button" class="pcol__tab" data-open-mod="${m.n}" aria-expanded="${open}" aria-controls="pcol-${ev}-${m.n}"><span class="pcol__rom">${roman(m.n)}</span><span class="pcol__vt">${esc(m.cim)}</span></button>
    <div class="pcol__body" id="pcol-${ev}-${m.n}">${bodies[i] || ""}</div></section>`; }).join("")}</div>`;

/** Melyik modul legyen nyitva: amit utoljára kinyitott, különben a mai óráé, különben az első. */
const openModule = (ev, g, now) => { const saved = storage.get("nyitott-modul:" + ev, null);
  if (saved && g.modulok.some(m => m.n === saved)) return saved;
  const m = now && contentService.moduleOf(ev, now); return m ? m.n : g.modulok[0].n; };

/** A tanterv.js becsült heti beosztása (ha nincs órarend). */
function staticModules(ev, g, now) {
  return g.modulok.map(m => {
    const ls = contentService.moduleLessons(ev, m), ready = ls.filter(x => x.lesson).length;
    const weeks = []; ls.forEach(x => { const w = (x.het || "").split("·")[0].trim(); const last = weeks[weeks.length - 1]; if (last && last.w === w) last.items.push(x); else weeks.push({ w, datum: (x.het || "").split("·").slice(1).join("·").trim(), items: [x] }); });
    (m.tartalek || []).forEach(([w, datum, megj]) => weeks.push({ w, datum, megj, items: [] }));
    weeks.sort((x, y) => (parseInt(x.w) || 0) - (parseInt(y.w) || 0));
    return `<section class="module${ready ? "" : " module--empty"}">${moduleHead(ev, m, ls)}${weeks.map(({ w, datum, megj, items }) => `<div class="week${megj ? " week--spare" : ""}">${w ? `<h3 class="week__label">${esc(w)}${datum ? `<span>${esc(datum)}</span>` : ""}</h3>` : ""}
      ${megj ? `<p class="week__note">${esc(megj)}</p>` : `<ul class="lrows">${items.map(x => LessonRow({ ev, n: x.n, cim: x.cim, lesson: x.lesson, isNow: x.n === now })).join("")}</ul>`}</div>`).join("")}</section>${m.utana ? `<p class="vacation">${esc(m.utana)}</p>` : ""}`;
  });
}

/** Diák és vendég: csak a leckék, modulonként (dátumok, hetek nélkül). */
function lessonList(ev, g) {
  return g.modulok.map(m => { const ls = contentService.moduleLessons(ev, m), ready = ls.filter(x => x.lesson).length;
    return `<section class="module${ready ? "" : " module--empty"}">${moduleHead(ev, m, ls, `${ls.length} óra`)}<ul class="lrows">${ls.filter(x => !(x.lesson && x.lesson.tartalek)).map(x => LessonRow({ ev, n: x.n, cim: x.cim, lesson: x.lesson })).join("")}</ul></section>`; });
}

/** Az órarend szerinti, napra pontos beosztás. */
function plannedModules(ev, g, plan, now, held = {}, late = []) {
  const list = plan.modulok.map(pm => {
    const m = g.modulok.find(x => x.n === pm.n), ls = contentService.moduleLessons(ev, m), ready = ls.filter(x => x.lesson).length;
    const spare = pm.het.reduce((s, w) => s + w.items.filter(i => i.tartalek).length, 0);
    const meta = `${huDate(pm.tol, false)} – ${huDate(pm.ig, false)} · ${pm.orak} óra, ${pm.alkalmak} alkalom${spare ? ` (${spare} tartalék)` : ""}`;
    const warn = (pm.kimaradt.length ? Callout({ type: "figyelj", title: "Nem fér bele a modul idejébe", body: `<p>A(z) ${pm.kimaradt.join(", ")}. óra már nem fér bele ebbe a modulba – ${pm.n < 5 ? "a következő modul elejére csúszik" : "a tanév végéig nem kap időpontot"}. Érdemes két rövidebb órát összevonni, vagy a felmérőt összekötni az ismétléssel.</p>` }) : "") +
      (pm.atcsuszott.length ? Callout({ type: "tudd", title: "Az előző modulból áthozott órák", body: `<p>A modul elején előbb a(z) ${pm.atcsuszott.join(", ")}. órát kell befejezni.</p>` }) : "");
    const weeks = pm.het.map(w => {
      const label = `<h3 class="week__label">${w.no}. hét<span>${huDate(w.hetfo, false)}-i hét</span></h3>`;
      const free = w.szabad.map(s => `<li class="lrow lrow--free"><span class="lrow__no">–</span><span class="lrow__title">${esc(huDate(s.date))}: ${esc(s.ok)}</span><span class="lrow__meta">nincs óra</span></li>`).join("");
      if (!w.items.length && !free) return "";
      const rows = w.items.map(it => it.tartalek
        ? `<li class="lrow lrow--spare"><span class="lrow__no">+</span><span class="lrow__title"><span class="lrow__date">${esc(huDate(it.date))}</span>Tartalék óra: ismétlés, pótlás, kísérlet, projekt</span><span class="lrow__meta"></span></li>`
        : LessonRow({ ev, n: it.n, cim: it.cim, lesson: it.lesson, isNow: it.n === now, datum: huDate(it.date), allapot: held[it.n] ? "held" : late.includes(it.n) ? "late" : "", masik: it.modulja && it.modulja.n !== pm.n ? `${roman(it.modulja.n)}. modulból` : "" })).join("");
      return `<div class="week">${label}<ul class="lrows">${rows}${free}</ul></div>`;
    }).join("");
    return `<section class="module${ready ? "" : " module--empty"}">${moduleHead(ev, m, ls, meta)}${warn}${weeks}</section>${pm.utana ? `<p class="vacation">${esc(pm.utana)}</p>` : ""}`;
  });
  const bodies = g.modulok.map(m => { const i = plan.modulok.findIndex(pm => pm.n === m.n); return i < 0 ? "" : list[i]; });
  return { bodies, extra: plan.kimarad.length ? Callout({ type: "figyelj", title: "Nem fér bele a tanévbe", body: `<p>A(z) ${plan.kimarad.join(", ")}. óra a tanév végéig nem kap időpontot.</p>` }) : "" };
}

export const GradePage = {
  render({ ev }) {
    const g = contentService.grade(ev);
    if (!g) return EmptyState("Nincs ilyen évfolyam.");
    const head = `${Breadcrumbs([["", "Kezdőlap"], [null, g.nev]])}<header class="page-head ghead"><span class="ghead__num" aria-hidden="true">${esc(g.rov)}</span><p class="kicker">${esc(g.nev)}</p><h1 class="page-head__title">${esc(g.cim)}</h1><p class="page-head__lead">${esc(g.leiras)}</p>`;
    if (!g.modulok.length) return head + `</header>` + EmptyState("Ez az évfolyam még készül.", `Tervezett témakörök${g.tervezet ? " (tervezet)" : ""}:<ul class="outline">${g.temak.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`);
    const proj = ev === "6" && contentService.project();
    if (!session.isTeacher()) return head + `${proj && session.isStudent() ? `<div class="row">${Button({ label: "Projekt", href: "#projekt", variant: "ghost", icon: "flask" })}</div>` : ""}</header>${posterCols(ev, g, lessonList(ev, g), openModule(ev, g, null))}`;
    const classes = scheduleService.classes(ev), act = scheduleService.activePlan(ev), cur = scheduleService.currentLesson(ev), now = cur && cur.n;
    const st = act && scheduleService.status(ev, act.osztaly), held = act ? scheduleService.heldOf(act.osztaly.id) : {};
    const nowLabel = cur ? (cur.date ? (cur.ma ? `Mai óra · ${cur.n}.` : `Következő óra · ${cur.n}. · ${huDate(cur.date)}`) : `Mai óra · ${cur.n}.`) : "";
    const picker = classes.length > 1 ? `<div class="class-pick" role="group" aria-label="Osztály">${classes.map(o => `<button type="button" class="class-pick__btn${act && act.osztaly.id === o.id ? " is-active" : ""}" data-osztaly="${esc(o.id)}">${esc(o.nev)}</button>`).join("")}</div>` : "";
    const info = act
      ? `<p class="sched-note">${Button({ icon: "calendar", variant: "ghost", size: "sm", href: "#orarend", label: "Órarend" })}${Button({ icon: "check", variant: "ghost", size: "sm", href: "#tanar", label: "Haladás" })}<span><b>${esc(act.osztaly.nev)}</b> órarendje szerint, napra pontosan.</span></p>${StatusBar(st, act.osztaly)}`
      : `<p class="sched-note">${Button({ icon: "calendar", variant: "ghost", size: "sm", href: "#orarend", label: "Órarend beállítása" })}<span>A hetek most becsültek. Állítsd be, melyik napokon van fizikaóra, és minden óra pontos dátumot kap.</span></p>`;
    return head + `<div class="row">${nowLabel ? Button({ label: nowLabel, href: `#${ev}/${now}`, icon: "play" }) : ""}${proj ? Button({ label: "Projekt", href: "#projekt", variant: "ghost", icon: "flask" }) : ""}</div>${picker}${info}</header>
      ${(() => { const r = act ? plannedModules(ev, g, act.plan, now, held, st ? st.elmaradt : []) : { bodies: staticModules(ev, g, now), extra: "" };
        return posterCols(ev, g, r.bodies, openModule(ev, g, now)) + r.extra; })()}`;
  },
  mount(root, { ev }) {
    // plakát-oszlopok: kattintásra kinyílik a modul (a többi összecsukódik), és megjegyezzük
    const cols = root.querySelector("[data-pcols]");
    if (cols) cols.addEventListener("click", e => {
      const b = e.target.closest("[data-open-mod]"); if (!b) return;
      cols.querySelectorAll(".pcol").forEach(c => { const on = c.dataset.mod === b.dataset.openMod; c.classList.toggle("is-open", on); c.querySelector(".pcol__tab").setAttribute("aria-expanded", String(on)); });
      storage.set("nyitott-modul:" + ev, Number(b.dataset.openMod));
      if (window.matchMedia("(max-width: 720px)").matches) b.scrollIntoView({ block: "start", behavior: "smooth" });
    });
    root.querySelectorAll("[data-osztaly]").forEach(b => b.addEventListener("click", () => { scheduleService.pickClass(ev, b.dataset.osztaly); refresh(); }));
  },
};
