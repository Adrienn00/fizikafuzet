/**
 * LEVEZETETT MEGOLDÁS: Adatok → Keresett → Lépések → Válasz → Miért így?
 *   WorkedSolution(solution)   (solution: egy feladatmotor megoldas() eredménye)
 * Stílus: styles/components/worked.css
 */
import { Icon } from "../ui/Icon.js";

export function WorkedSolution(s) {
  if (!s) return "";
  return `<div class="worked">
    ${s.adatok || s.keres ? `<div class="worked__data">
      ${s.adatok ? `<div class="worked__box"><span class="worked__label">Adatok</span><ul>${s.adatok.map(a => `<li>${a}</li>`).join("")}</ul></div>` : ""}
      ${s.keres ? `<div class="worked__box worked__box--find"><span class="worked__label">Keresett</span><ul>${s.keres.map(a => `<li>${a}</li>`).join("")}</ul></div>` : ""}</div>` : ""}
    <ol class="worked__steps">${(s.lepesek || []).map(([cim, html]) => `<li class="worked__step"><strong>${cim}</strong><div>${html}</div></li>`).join("")}</ol>
    <div class="worked__answer"><span class="worked__label">Válasz</span><div>${s.valasz}</div></div>
    ${s.miert ? `<div class="worked__why">${Icon("bulb", { size: 18 })}<div><strong>Miért így?</strong> ${s.miert}</div></div>` : ""}
  </div>`;
}
