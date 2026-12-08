/**
 * FELADATKÁRTYA „Új változat” gombbal.
 * Az eredeti feladat látszik; a gombra ugyanez a típusfeladat jelenik meg új számokkal/nevekkel,
 * beírható végeredménnyel és levezetett megoldással. „Vissza az eredetihez” visszaállítja.
 *   render: TaskCard(task, { ev, mod, showKeys, lesson })   mount: mountTaskCards(root)
 * Stílus: styles/components/task.css + worked.css
 */
import { esc } from "../../core/dom.js";
import { hu } from "../../core/format.js";
import { taskService } from "../../services/taskService.js";
import { renderLegacy, inline } from "./ContentRenderer.js";
import { WorkedSolution } from "./WorkedSolution.js";
import { Button } from "../ui/Button.js";
import { Icon } from "../ui/Icon.js";

const originalBody = (t, lesson) => `<div>${inline(t.t)}</div>${t.items ? renderLegacy(t.items) : ""}${t.abra && lesson && lesson.abrak ? `<figure class="figure">${lesson.abrak[t.abra]}</figure>` : ""}`;

export function TaskCard(t, { ev, mod: lessonMod, showKeys = false, lesson = {} } = {}) {
  const mod = t.mod || lessonMod; // más modulból átvett feladatnál (év végi ismétlés) a feladat saját modulja
  const eng = taskService.engine(ev, mod, t.n), vary = taskService.canVary(eng);
  return `<li class="task${t.csillag ? " task--star" : ""}" data-task="${t.n}" data-ev="${esc(ev)}" data-mod="${mod}">
    <span class="task__no">${t.csillag ? Icon("star", { size: 14 }) : ""}${t.no || t.n}.</span>
    <div class="task__body">
      ${eng ? `<span class="task__type">${esc(eng.tipus)}</span>` : ""}
      <div data-task-text>${originalBody(t, lesson)}</div>
      <div data-task-extra></div>
      ${(showKeys || t.kulcsNyilt) && (t.m || t.key) ? `<details class="task__key" data-task-key><summary>${t.kulcsNyilt && !showKeys ? "Megoldás" : "Megoldókulcs"}</summary><div>${t.key || inline(t.m)}</div></details>` : ""}
      ${vary ? `<div class="task__actions">${Button({ label: "Új változat", icon: "replay", variant: "ghost", size: "sm", attrs: { "data-act": "vary", title: "Ugyanez a feladattípus más számokkal, más nevekkel" } })}
        ${Button({ label: "Vissza az eredetihez", variant: "ghost", size: "sm", attrs: { "data-act": "orig", hidden: true } })}</div>` : ""}
    </div></li>`;
}

/** Beírható végeredmények egy változathoz. */
function checksHTML(checks) {
  if (!checks.length) return "";
  return `<div class="task__checks"><span class="worked__label">Írd be a végeredményt!</span>${checks.map((c, i) => `<label class="task__check"><span>${c.c} =</span><input inputmode="decimal" autocomplete="off" data-check="${i}"><span class="task__unit">${c.e}</span><span class="task__mark" data-mark="${i}"></span></label>`).join("")}
    <div class="row row--tight">${Button({ label: "Ellenőrzöm", variant: "ink", size: "sm", icon: "check", attrs: { "data-act": "check" } })}<span class="caption" data-check-msg></span></div></div>`;
}

export function mountTaskCards(root) {
  root.querySelectorAll("[data-task]").forEach(card => {
    const eng = taskService.engine(card.dataset.ev, +card.dataset.mod, +card.dataset.task); if (!taskService.canVary(eng)) return;
    const text = card.querySelector("[data-task-text]"), extra = card.querySelector("[data-task-extra]"), key = card.querySelector("[data-task-key]");
    const origHTML = text.innerHTML; let cur = null, round = 0;
    card.addEventListener("click", e => {
      const b = e.target.closest("[data-act]"); if (!b) return;
      if (b.dataset.act === "vary") {
        cur = taskService.variant(eng); round++;
        text.innerHTML = `<span class="task__variant">Gyakorló változat #${round}</span><div>${cur.text}</div>`;
        extra.innerHTML = checksHTML(cur.checks) + `<details class="task__solution"><summary>${Icon("check", { size: 16 })} Megoldás lépésről lépésre</summary>${WorkedSolution(cur.solution)}</details>`;
        if (key) key.hidden = true;
        card.querySelector('[data-act="orig"]').hidden = false;
        b.querySelector("span").textContent = "Még egy változat";
      }
      if (b.dataset.act === "orig") {
        cur = null; text.innerHTML = origHTML; extra.innerHTML = ""; if (key) key.hidden = false; b.hidden = true;
        card.querySelector('[data-act="vary"] span').textContent = "Új változat";
      }
      if (b.dataset.act === "check" && cur) {
        let ok = 0, filled = 0;
        cur.checks.forEach((c, i) => {
          const r = taskService.check(c, card.querySelector(`[data-check="${i}"]`).value), m = card.querySelector(`[data-mark="${i}"]`);
          if (r === null) { m.textContent = ""; m.className = "task__mark"; return; }
          filled++; if (r) ok++;
          m.textContent = r ? "✓" : `✗`; m.className = "task__mark " + (r ? "is-ok" : "is-bad");
          m.title = r ? "" : `Helyes: ${hu(c.a, Math.abs(c.a) > 0 && Math.abs(c.a) < 0.01 ? 8 : 4)} ${c.e}`;
        });
        const msg = card.querySelector("[data-check-msg]");
        msg.textContent = !filled ? "Írj be legalább egy számot!" : ok === cur.checks.length ? "Minden helyes! 🎉" : `${ok} / ${cur.checks.length} helyes. Ha elakadtál, nyisd ki a megoldást!`;
      }
    });
  });
}
