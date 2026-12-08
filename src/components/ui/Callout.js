/**
 * Keretes kiemelő doboz a tananyagban.
 *   Callout({ type: "def", title: "Meghatározás", body: "<p>…</p>" })
 * type: def (meghatározás) | tudd (jó tudni) | kiserlet | pelda | erdekes | figyelj | jegyezd | tanar (csak a tanár látja)
 *       óravázlat: csinald | mondd | kerdezd (+ a „>> TÁBLÁRA” sor a ContentRenderer-ben)
 * Stílus: styles/components/callout.css
 */
import { cx, esc } from "../../core/dom.js";

export const CALLOUT_TITLES = {
  def: "Meghatározás", tudd: "Jó tudni!", kiserlet: "Kísérlet", pelda: "Kidolgozott példa",
  erdekes: "Érdekesség", figyelj: "Vigyázz!", jegyezd: "Jegyezd meg!", tanar: "Tanárnak",
  // a tanári óravázlat jelölései (content/vazlatok/*-tanari.js)
  csinald: "Csináld", mondd: "Mondd", kerdezd: "Kérdezd",
};

export function Callout({ type = "tudd", title, body = "" }) {
  return `<aside class="${cx("callout", `callout--${type}`, type === "tanar" && "teacher-only")}"><h4 class="callout__title">${esc(title || CALLOUT_TITLES[type] || "")}</h4><div class="callout__body">${body}</div></aside>`;
}
