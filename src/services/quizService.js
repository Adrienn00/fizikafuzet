/**
 * Gyakorló tesztek: kiértékelés és az eredmények mentése/lekérése.
 */
import { backend } from "../api/index.js";
import { session } from "../core/session.js";

export const quizService = {
  /** Kiértékelés: answers = [választott index | null, …] → { ok, answered, total } */
  grade(quiz, answers) {
    let ok = 0, answered = 0;
    quiz.kerdesek.forEach(([, , k], i) => { if (answers[i] !== null && answers[i] !== undefined) { answered++; if (answers[i] === k) ok++; } });
    return { ok, answered, total: quiz.kerdesek.length };
  },
  /** Csak a teljesen kitöltött tesztet mentjük, és csak diáknál. */
  async save(quizId, result) {
    if (!session.isStudent() || result.answered < result.total) return;
    try { await backend().insertQuizResult({ student_id: session.user.id, quiz: quizId, score: result.ok, max: result.total }); }
    catch (e) { console.warn("A teszt eredményét nem sikerült menteni.", e); }
  },
  all() { return backend().listQuizResults(); },
};
