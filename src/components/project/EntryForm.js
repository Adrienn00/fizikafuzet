/**
 * Belépő-űrlap a következő projektlépéshez (2 feladat).
 *   render: EntryForm(entry, step, variant)   olvasás: readEntryAnswers(formEl)
 * Stílus: styles/components/project.css + quiz.css
 */
import { Button } from "../ui/Button.js";

export function EntryForm(entry, step, variant) {
  const { t, c } = entry;
  const q1 = t[0] === "mc"
    ? `<div class="quiz__opts">${t[2].map((o, j) => `<label class="quiz__opt"><input type="radio" name="b1" value="${j}"><span class="quiz__letter">${"ABCD"[j]}</span><span>${o}</span></label>`).join("")}</div>`
    : t[2].map((l, i) => `<div class="match"><span>${i + 1}. ${l}</span><select data-m="${i}"><option value="">válassz</option>${t[3].map((r, j) => `<option value="${"ABC"[j]}">${"ABC"[j]}. ${r}</option>`).join("")}</select></div>`).join("");
  return `<form class="pcard entry" data-entry data-step="${step}" data-variant="${variant}"><span class="pcard__kicker">Belépő · ${step}. lépés · ${variant} változat</span>
    <h3 class="pcard__title">Belépő a következő lépéshez</h3><p class="caption">Két feladat. Ha jó, és a tanárnő jóváhagyja, megnyílik a következő kártya.</p>
    <div class="quiz__item"><div class="quiz__q">1. ${t[1]}</div>${q1}</div>
    <div class="quiz__item"><div class="quiz__q">2. ${c[1]}</div><div class="quiz__opts">${c[2].map((o, j) => `<label class="quiz__opt"><input type="radio" name="b2" value="${j}"><span class="quiz__letter">${"ABCD"[j]}</span><span>${o}</span></label>`).join("")}</div></div>
    <div class="row">${Button({ label: "Beküldöm", type: "submit", icon: "check" })}<span class="caption" data-entry-msg></span></div></form>`;
}

/** A kitöltött válaszok kiolvasása: { t, c } (hiányzó válasz: null) */
export function readEntryAnswers(form) {
  const r1 = form.querySelector('input[name="b1"]:checked'), sels = [...form.querySelectorAll("select[data-m]")], r2 = form.querySelector('input[name="b2"]:checked');
  return { t: sels.length ? sels.map(s => s.value) : r1 ? +r1.value : null, c: r2 ? +r2.value : null };
}
