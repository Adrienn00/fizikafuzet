/**
 * Gyakorló teszt (feleletválasztós). Ellenőrzéskor színez és magyaráz;
 * a teljesen kitöltött teszt eredményét a quizService elmenti (diáknál).
 * „Új változat”: a kérdések és a válaszok sorrendje összekeveredik, és a modul korábbi
 * óráinak tesztjeiből is bekerülhetnek kérdések (pool = contentService.quizPool).
 *   render: Quiz(id, quiz, pool)   mount: mountQuizzes(root)
 * Stílus: styles/components/quiz.css
 */
import { esc } from "../../core/dom.js";
import { quizService } from "../../services/quizService.js";
import { contentService } from "../../services/contentService.js";
import { Button } from "../ui/Button.js";

const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
/** Ezek a válaszok a lista végén maradnak („egyik sem”, „mindkettő” …). */
const LAST = /^(egyik sem|mindkettő|mindegyik|mindegy|egyik se|mind a)/i;
/** Számsor (pl. 1 | 2 | 3 | 4) – a sorrendjét megtartjuk. */
const NUMERIC = opts => opts.every(o => /^\s*[−-]?\d/.test(String(o).replace(/<[^>]+>/g, "")));

/** Egy kérdés válaszainak összekeverése; a helyes válasz indexe követi. */
function shuffleOptions([q, opts, k, why]) {
  if (NUMERIC(opts)) return [q, opts, k, why];
  const idx = opts.map((_, j) => j), fixed = idx.filter(j => LAST.test(String(opts[j]).trim())), free = shuffle(idx.filter(j => !fixed.includes(j))), order = [...free, ...fixed];
  return [q, order.map(j => opts[j]), order.indexOf(k), why];
}

/** Új változat: legalább a fele a saját óra kérdése, a többi a modul korábbi óráiból. */
function makeVariant(quiz, poolIds) {
  const own = shuffle(quiz.kerdesek), seen = new Set(own.map(x => x[0]));
  const others = shuffle(poolIds.flatMap(id => (contentService.quiz(id) || { kerdesek: [] }).kerdesek).filter(x => !seen.has(x[0]) && seen.add(x[0])));
  const k = own.length, total = Math.max(k, Math.min(6, k + others.length));
  const nOwn = others.length ? Math.max(Math.ceil(k / 2), total - others.length) : k;
  const chosen = [...own.slice(0, nOwn), ...others.slice(0, total - nOwn)];
  return { cim: quiz.cim, kerdesek: shuffle(chosen).map(shuffleOptions) };
}

const items = (id, kerdesek, v) => kerdesek.map(([q, opts], i) => `<li class="quiz__item" data-i="${i}"><div class="quiz__q">${q}</div>
      <div class="quiz__opts">${opts.map((o, j) => `<label class="quiz__opt"><input type="radio" name="q-${esc(id)}-${v}-${i}" value="${j}"><span class="quiz__letter">${"ABCDE"[j]}</span><span>${o}</span></label>`).join("")}</div>
      <div class="quiz__why" hidden></div></li>`).join("");

export function Quiz(id, quiz, pool = []) {
  return `<div class="quiz" data-quiz="${esc(id)}" data-pool="${esc(pool.join(","))}"><h3 class="quiz__title">${esc(quiz.cim)}</h3>
    <p class="caption">Gyakorló teszt – nem számít bele a jegybe, annyiszor próbálod, ahányszor akarod. Az <b>Új változat</b> gombbal összekeverve kapod a kérdéseket${pool.length ? ", és a modul korábbi óráinak kérdései is bekerülhetnek" : ""}.</p>
    <ol class="quiz__list" data-items>${items(id, quiz.kerdesek, 0)}</ol>
    <div class="row">${Button({ label: "Ellenőrzöm", icon: "check", attrs: { "data-quiz-check": "" } })}${Button({ label: "Új változat", icon: "replay", variant: "ghost", attrs: { "data-quiz-new": "" } })}${Button({ label: "Újra", variant: "ghost", attrs: { "data-quiz-reset": "" } })}<output class="quiz__score" data-score></output></div></div>`;
}

export function mountQuizzes(root) {
  root.querySelectorAll("[data-quiz]").forEach(box => {
    const id = box.dataset.quiz, quiz = contentService.quiz(id); if (!quiz) return;
    const pool = (box.dataset.pool || "").split(",").filter(Boolean);
    let cur = quiz, v = 0;
    const clear = () => {
      box.querySelectorAll("input").forEach(i => (i.checked = false));
      box.querySelectorAll(".quiz__opt").forEach(o => o.classList.remove("is-right", "is-wrong"));
      box.querySelectorAll(".quiz__why").forEach(w => (w.hidden = true));
      box.querySelector("[data-score]").textContent = ""; box.classList.remove("is-perfect");
    };
    box.querySelector("[data-quiz-check]").onclick = () => {
      const answers = cur.kerdesek.map((_, i) => { const s = box.querySelector(`.quiz__item[data-i="${i}"] input:checked`); return s ? +s.value : null; });
      cur.kerdesek.forEach(([, , k, why], i) => {
        const it = box.querySelector(`.quiz__item[data-i="${i}"]`), a = answers[i];
        it.querySelectorAll(".quiz__opt").forEach((o, j) => { o.classList.remove("is-right", "is-wrong"); if (a !== null && j === k) o.classList.add("is-right"); if (a === j && j !== k) o.classList.add("is-wrong"); });
        const w = it.querySelector(".quiz__why"); w.hidden = !(a !== null && why); w.innerHTML = why || "";
      });
      const r = quizService.grade(cur, answers);
      box.querySelector("[data-score]").textContent = r.answered < r.total ? `${r.ok} / ${r.total} – ${r.total - r.answered} kérdés kimaradt` : `${r.ok} / ${r.total} pont${r.ok === r.total ? " – hibátlan!" : ""}`;
      box.classList.toggle("is-perfect", r.ok === r.total);
      quizService.save(id, r);
    };
    box.querySelector("[data-quiz-new]").onclick = () => {
      cur = makeVariant(quiz, pool); v++;
      box.querySelector("[data-items]").innerHTML = items(id, cur.kerdesek, v); clear();
      box.querySelector("[data-score]").textContent = `${v}. változat`;
      box.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    box.querySelector("[data-quiz-reset]").onclick = clear;
  });
}
