/**
 * Egy lecke sora az évfolyam-oldal listájában: szám, cím, mi van benne.
 *   LessonRow({ ev, n, cim, lesson, isNow, datum?, masik? })   datum: az órarend szerinti nap; masik: „II. modulból”
 * Stílus: styles/components/lesson-row.css
 */
import { esc } from "../../core/dom.js";
import { Icon } from "../ui/Icon.js";
import { experimentsOf } from "./Experiment.js";

export function LessonRow({ ev, n, cim, lesson, isNow, datum = "", masik = "", allapot = "" }) {
  const state = allapot === "held" ? `<span class="lrow__state lrow__state--held">MEGTARTVA</span>` : allapot === "late" ? `<span class="lrow__state lrow__state--late">ELMARADT</span>` : lesson && lesson.tartalek ? `<span class="lrow__state">TARTALÉK</span>` : "";
  const when = datum ? `<span class="lrow__date">${esc(datum)}${masik ? " · " + esc(masik) : ""}</span>` : "";
  if (!lesson) return `<li class="lrow lrow--soon"><span class="lrow__no">${n}</span><span class="lrow__title">${when}${esc(cim)}</span><span class="lrow__meta">készül</span></li>`;
  const has = [(lesson.magyarazat || (lesson.kiserletezok || []).length) && ["play", "animáció, virtuális labor"], experimentsOf(lesson).length && ["flask", "kísérlet"],
    (lesson.gyakorlo || []).length && ["target", "gyakorló"], lesson.teszt && ["check", "teszt"]].filter(Boolean);
  return `<li class="lrow${isNow ? " lrow--now" : ""}"><a class="lrow__link" href="#${ev}/${n}">
    <span class="lrow__no">${n}</span>
    <span class="lrow__title">${when}${esc(cim)}${state}${isNow ? `<span class="lrow__now">MOST</span>` : ""}</span>
    <span class="lrow__meta">${has.map(([ic, l]) => `<span class="lrow__has" title="${l}">${Icon(ic, { size: 16 })}<span class="sr-only">${l}</span></span>`).join("")}</span>
    <span class="lrow__go">${Icon("next", { size: 18 })}</span></a></li>`;
}
