/**
 * Fülsor. A lecke fülei linkek (#6/19/nezd), így a Vissza gomb és a megosztott link is működik.
 *   Tabs({ items: [{ id, label, icon, href }], active: "nezd", variant: "dock" | "pill", ariaLabel })
 * "dock": asztali gépen fent, a tartalom fölött; telefonon alul rögzített sáv (hüvelykujj-zóna).
 * "pill": kisebb, sorba tördelődő fülek (pl. tanári felület).
 * className: plusz osztály, pl. "tabs--poster" (a lecke fülei asztali gépen nagy, színes plakát-formák).
 * Stílus: styles/components/tabs.css
 */
import { cx, esc } from "../../core/dom.js";
import { Icon } from "./Icon.js";

export function Tabs({ items, active, variant = "dock", ariaLabel = "Fülek", className = "" }) {
  return `<nav class="tabs tabs--${variant}${className ? " " + className : ""}" aria-label="${esc(ariaLabel)}"><div class="tabs__track">${items.map(it => {
    const on = it.id === active;
    const inner = `${it.icon ? Icon(it.icon, { size: 20 }) : ""}<span class="tabs__label">${esc(it.label)}</span>${it.badge ? `<span class="tabs__badge">${esc(it.badge)}</span>` : ""}`;
    return it.href
      ? `<a class="${cx("tabs__item", on && "is-active")}" href="${it.href}" ${on ? 'aria-current="page"' : ""}>${inner}</a>`
      : `<button type="button" class="${cx("tabs__item", on && "is-active")}" data-tab="${esc(it.id)}" ${on ? 'aria-pressed="true"' : 'aria-pressed="false"'}>${inner}</button>`;
  }).join("")}</div></nav>`;
}
