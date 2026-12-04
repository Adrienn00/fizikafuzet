/**
 * Gyakorló teszt (feleletválasztós). Ellenőrzéskor színez és magyaráz;
 * a teljesen kitöltött teszt eredményét a quizService elmenti (diáknál).
 *   render: Quiz(id, quiz)   mount: mountQuizzes(root)
 * Stílus: styles/components/quiz.css
 */
import { esc } from "../../core/dom.js";
import { quizService } from "../../services/quizService.js";
import { contentService } from "../../services/contentService.js";
import { Button } from "../ui/Button.js";

export function Quiz(id, quiz) {
  return `<div class="quiz" data-quiz="${esc(id)}"><h3 class="quiz__title">${esc(quiz.cim)}</h3>
    <p class="caption">Gyakorló teszt – nem számít bele a jegybe, annyiszor próbálod, ahányszor akarod.</p>
    <ol class="quiz__list">${quiz.kerdesek.map(([q, opts], i) => `<li class="quiz__item" data-i="${i}"><div class="quiz__q">${q}</div>
      <div class="quiz__opts">${opts.map((o, j) => `<label class="quiz__opt"><input type="radio" name="q-${esc(id)}-${i}" value="${j}"><span class="quiz__letter">${"ABCDE"[j]}</span><span>${o}</span></label>`).join("")}</div>
      <div class="quiz__why" hidden></div></li>`).join("")}</ol>
    <div class="row">${Button({ label: "Ellenőrzöm", icon: "check", attrs: { "data-quiz-check": "" } })}${Button({ label: "Újra", icon: "replay", variant: "ghost", attrs: { "data-quiz-reset": "" } })}<output class="quiz__score" data-score></output></div></div>`;
}

export function mountQuizzes(root) {
  root.querySelectorAll("[data-quiz]").forEach(box => {
    const id = box.dataset.quiz, quiz = contentService.quiz(id); if (!quiz) return;
    box.querySelector("[data-quiz-check]").onclick = () => {
      const answers = quiz.kerdesek.map((_, i) => { const s = box.querySelector(`.quiz__item[data-i="${i}"] input:checked`); return s ? +s.value : null; });
      quiz.kerdesek.forEach(([, , k, why], i) => {
        const it = box.querySelector(`.quiz__item[data-i="${i}"]`), a = answers[i];
        it.querySelectorAll(".quiz__opt").forEach((o, j) => { o.classList.remove("is-right", "is-wrong"); if (a !== null && j === k) o.classList.add("is-right"); if (a === j && j !== k) o.classList.add("is-wrong"); });
        const w = it.querySelector(".quiz__why"); w.hidden = !(a !== null && why); w.innerHTML = why || "";
      });
      const r = quizService.grade(quiz, answers);
      box.querySelector("[data-score]").textContent = r.answered < r.total ? `${r.ok} / ${r.total} – ${r.total - r.answered} kérdés kimaradt` : `${r.ok} / ${r.total} pont${r.ok === r.total ? " – hibátlan!" : ""}`;
      box.classList.toggle("is-perfect", r.ok === r.total);
      quizService.save(id, r);
    };
    box.querySelector("[data-quiz-reset]").onclick = () => {
      box.querySelectorAll("input").forEach(i => (i.checked = false));
      box.querySelectorAll(".quiz__opt").forEach(o => o.classList.remove("is-right", "is-wrong"));
      box.querySelectorAll(".quiz__why").forEach(w => (w.hidden = true));
      box.querySelector("[data-score]").textContent = ""; box.classList.remove("is-perfect");
    };
  });
}
