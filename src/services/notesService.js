/**
 * A diák saját jegyzetei leckénként (lessonKey pl. "6/19").
 */
import { backend } from "../api/index.js";
import { session } from "../core/session.js";

export const notesService = {
  async load(lessonKey) {
    if (!session.isStudent()) return "";
    try { return await backend().getNote(session.user.id, lessonKey); } catch (e) { return ""; }
  },
  async save(lessonKey, text) {
    if (!session.isStudent()) throw new Error("Jegyzetet csak belépett diák menthet.");
    await backend().upsertNote(session.user.id, lessonKey, text);
  },
};
