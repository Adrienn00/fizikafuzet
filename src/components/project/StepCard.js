/**
 * Egy projektlépés kártyája (a kiválasztott témához igazítva).
 *   StepCard(step, topic, index)
 * Stílus: styles/components/project.css
 */
import { esc } from "../../core/dom.js";

export function StepCard(st, topic, idx) {
  const T = st[topic] || {}, pick = k => (T[k] !== undefined ? T[k] : st[k]);
  const table = pick("table"), calc = pick("calc") || [], think = pick("think") || [], star = pick("star"), fig = (st.figsvg || {})[topic];
  return `<article class="pcard"><span class="pcard__kicker">${idx + 1}. lépés · ${esc(st.lessons)}</span><h3 class="pcard__title">${esc(st.t)}</h3>
    <h4>Csináld!</h4><p>${T.do || ""}</p>${T.note ? `<p class="caption">${T.note}</p>` : ""}
    ${fig ? `<figure class="figure">${fig}</figure>` : ""}
    ${table ? `<h4>Töltsd ki a projektfüzetedben!</h4><div class="table-wrap"><table><tr>${table[0].map(h => `<th>${h}</th>`).join("")}</tr>${Array.from({ length: table[1] }, () => `<tr>${table[0].map(() => "<td>&nbsp;</td>").join("")}</tr>`).join("")}</table></div>` : ""}
    ${calc.length ? `<h4>Számold ki!</h4>${calc.map(c => `<p>${c}</p>`).join("")}` : ""}
    ${think.length ? `<h4>Gondolkodj!</h4>${think.map(c => `<p>${c}</p>`).join("")}` : ""}
    ${star ? `<h4>★ Szorgalmi</h4><p>${star}</p>` : ""}</article>`;
}

export const LockedCard = n => `<article class="pcard pcard--locked"><span class="pcard__kicker">${n}. lépés</span><h3 class="pcard__title">Zárva</h3><p>A belépő és a tanárnő jóváhagyása után nyílik meg.</p></article>`;
