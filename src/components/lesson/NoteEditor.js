/**
 * A diák saját jegyzete a leckéhez (csak belépett diáknak jelenik meg).
 *   render: NoteEditor()   mount: mountNoteEditor(root, lessonKey)
 * Stílus: styles/components/note.css
 */
import { notesService } from "../../services/notesService.js";
import { Button } from "../ui/Button.js";

export const NoteEditor = () => `<section class="note"><h3 class="note__title">Saját jegyzetem</h3>
  <textarea class="note__text" data-note placeholder="Ide írhatod a saját jegyzeteidet ehhez az órához. Csak te látod."></textarea>
  <div class="row">${Button({ label: "Mentés", variant: "ink", size: "sm", attrs: { "data-note-save": "" } })}<span class="caption" data-note-msg></span></div></section>`;

export function mountNoteEditor(root, lessonKey) {
  const ta = root.querySelector("[data-note]"); if (!ta) return;
  notesService.load(lessonKey).then(t => { ta.value = t || ""; });
  root.querySelector("[data-note-save]").onclick = async () => {
    const msg = root.querySelector("[data-note-msg]");
    try { await notesService.save(lessonKey, ta.value); msg.textContent = "Elmentve."; }
    catch (e) { msg.textContent = "Nem sikerült menteni: " + e.message; }
  };
}
