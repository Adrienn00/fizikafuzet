/**
 * HALADÁSJELZŐ (csak a tanárnak): hol kellene tartani ma az osztálynak, hány órát tartott meg,
 * le van-e maradva, és ha mától sorban halad, belefér-e minden a tanév végéig.
 *   StatusBar(scheduleService.status(ev, osztaly), osztaly)
 * Stílus: styles/components/status.css
 */
import { esc } from "../../core/dom.js";
import { huDate } from "../../services/scheduleService.js";

export function StatusBar(st, osztaly, { ev = "", full = false } = {}) {
  if (!st) return "";
  const lag = st.elmaradas, tone = lag > 0 ? "bad" : lag < 0 ? "ok" : "ok";
  const lagText = lag > 0 ? `${lag} óra elmaradás` : lag < 0 ? `${-lag} órával előrébb a tervnél` : "pontosan a terv szerint";
  const fore = st.nemFerBele ? `<span class="status__item status__item--bad">Ha mától sorban haladsz, <b>${st.nemFerBele} óra</b> nem fér bele a tanév végéig – érdemes órákat összevonni.</span>`
    : `<span class="status__item">Ha mától sorban haladsz, minden belefér${st.tartalek ? `, és <b>${st.tartalek} tartalék óra</b> marad` : ""}.</span>`;
  const link = n => ev ? `<a href="#${ev}/${n}">${n}.</a>` : `${n}.`;
  return `<div class="status status--${tone}">
    <div class="status__main"><span class="status__badge">${esc(lagText)}</span>
      <span class="status__item">Terv szerint ma${st.kellene ? ` a(z) <b>${link(st.kellene)} óránál</b> kellene tartani` : " még nem kezdődött el a tanítás"}${st.mai.length ? ` (mai óra: ${st.mai.map(link).join(", ")})` : ""}.</span>
      <span class="status__item">Megtartva: <b>${st.megtartott} óra</b>${st.utolso ? ` (utolsó: ${link(st.utolso)})` : ""}.</span></div>
    ${st.elmaradt.length ? `<p class="status__late">Elmaradt (a terv szerint már le kellett volna adni): ${st.elmaradt.map(link).join(", ")}</p>` : ""}
    <p class="status__fore">${fore}</p>
    ${full && st.kovetkezo.length ? `<ol class="status__next">${st.kovetkezo.map(x => `<li><span class="status__n">${link(x.n)}</span><span class="status__t">${esc(x.cim || "")}</span>
      <span class="status__d">${x.uj ? huDate(x.uj) : "nem fér bele"}${x.terv && x.uj && x.terv.getTime() !== x.uj.getTime() ? ` <small>(terv: ${huDate(x.terv, false)})</small>` : ""}</span>
      <button type="button" class="btn btn--ok btn--sm" data-held-n="${x.n}" data-held-cls="${esc(osztaly.id)}">Megtartottam</button></li>`).join("")}</ol>` : ""}
  </div>`;
}
