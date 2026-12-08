/**
 * A VI. o. II. modul projektje: témaválasztás, belépők beküldése, kiértékelése,
 * és a tanári jóváhagyás (ami megnyitja a következő lépést).
 */
import { backend } from "../api/index.js";
import { session } from "../core/session.js";
import { contentService } from "./contentService.js";

const P = () => contentService.project();

export const projectService = {
  steps() { return P() ? P().steps : []; },
  stepCount() { return this.steps().length; },
  topicName(k) { const t = P() && P().topics[k]; return t ? t[0] : ""; },

  /** Melyik belépőváltozatot kapja a diák (A/B váltakozva, diákonként eltolva). */
  variantFor(profile, step) { return (profile.id.charCodeAt(profile.id.length - 1) + step) % 2 ? "A" : "B"; },
  entry(step, variant) { return P().entries[step - 1][variant === "A" ? 0 : 1]; },

  /** Belépő kiértékelése. answers = { t: index | ["A","B",…], c: index } → { score, max } vagy null, ha hiányos */
  gradeEntry(step, variant, answers) {
    const { t, c } = this.entry(step, variant);
    if (answers.t === undefined || answers.t === null || answers.c === undefined || answers.c === null) return null;
    let s1 = 0;
    if (t[0] === "mc") s1 = answers.t === t[3] ? 1 : 0;
    else {
      if (answers.t.some(v => !v)) return null;
      const key = Object.fromEntries(t[4].split(",").map(p => p.trim().split(/[–-]/).map(x => x.trim())));
      s1 = answers.t.every((v, i) => key[String(i + 1)] === v) ? 1 : 0;
    }
    return { score: s1 + (answers.c === c[3] ? 1 : 0), max: 2 };
  },

  async chooseTopic(topic) { await backend().updateProfile(session.user.id, { topic }); },
  async submitEntry(step, variant, answers) {
    const g = this.gradeEntry(step, variant, answers);
    if (!g) throw new Error("Válaszolj minden kérdésre!");
    await backend().insertBelepo(Object.assign({ student_id: session.user.id, step, variant, answers }, g));
  },
  myEntries() { return backend().listBelepok({ studentId: session.user.id }); },
  allEntries() { return backend().listBelepok(); },

  /* ---- tanári műveletek ---- */
  async accept(entry, student) {
    await backend().updateBelepoStatus(entry.id, "elfogadva");
    if (student && student.step_unlocked === entry.step) await backend().updateProfile(student.id, { step_unlocked: entry.step + 1 });
  },
  reject(entry) { return backend().updateBelepoStatus(entry.id, "elutasitva"); },
  setStep(student, delta) {
    const v = Math.max(1, Math.min(this.stepCount() + 1, student.step_unlocked + delta));
    return backend().updateProfile(student.id, { step_unlocked: v });
  },
};
