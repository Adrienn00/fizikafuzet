/**
 * FELADATLAP (#6/m2/feladatlap): egy modul összes feladata.
 * Ha a modulnak van saját feladatlapja (régi füzet), azt mutatja; különben leckénként gyűjti össze.
 * Stílus: styles/pages/lesson.css (közös)
 */
import { esc } from "../core/dom.js";
import { roman } from "../core/format.js";
import { config } from "../core/config.js";
import { session } from "../core/session.js";
import { contentService } from "../services/contentService.js";
import { TaskCard, mountTaskCards } from "../components/lesson/TaskCard.js";
import { Callout } from "../components/ui/Callout.js";
import { EmptyState } from "../components/ui/Feedback.js";
import { Breadcrumbs } from "./parts.js";

export const WorksheetPage = {
  render({ ev, mod }) {
    const g = contentService.grade(ev), m = g && g.modulok.find(x => x.n === mod);
    if (!m) return EmptyState("Nincs ilyen modul.");
    const showKeys = session.isTeacher() || config.megoldasokDiaknak, fl = contentService.worksheetSections(ev, mod);
    const head = `${Breadcrumbs([["", "Kezdőlap"], [ev, g.nev], [null, roman(mod) + ". modul"]])}
      <header class="page-head"><p class="kicker">${roman(mod)}. modul · ${esc(m.cim)}</p><h1 class="page-head__title">Feladatlap</h1><p class="page-head__lead">A feladatokat a füzetedbe oldd meg. Az <b>Új változat</b> gombbal bármelyiket más számokkal is gyakorolhatod.${fl && fl.some(s => s.tasks.some(t => t && t.kulcsNyilt)) ? " Minden feladat alatt ott a <b>Megoldás</b>: előbb oldd meg, csak utána nézd meg!" : showKeys ? " (Tanárként a megoldásokat is látod.)" : ""}</p></header>`;
    if (fl) return head + fl.map(s => `<section class="sheet-section"><h2>${esc(s.title)}</h2><ol class="tasks">${s.tasks.map(t => TaskCard(t, { ev, mod, showKeys })).join("")}</ol>
      ${(s.tips || []).map(b => Callout({ type: "tudd", body: b.items.map(i => `<p>${i}</p>`).join("") })).join("")}</section>`).join("");
    return head + contentService.moduleLessons(ev, m).filter(x => x.lesson && x.lesson.feladatok).map(x =>
      `<section class="sheet-section"><h2><a href="#${ev}/${x.n}">${x.n}. óra · ${esc(x.cim)}</a></h2><ol class="tasks">${contentService.lessonTasks(x.lesson).map(t => TaskCard(t, { ev, mod, showKeys, lesson: x.lesson })).join("")}</ol></section>`).join("");
  },
  mount(root) { mountTaskCards(root); },
};
