/**
 * Gomb vagy gombnak látszó link.
 *   Button({ label: "Mentés" })
 *   Button({ label: "Tovább", href: "#6/20", variant: "ghost", icon: "next", iconRight: true })
 * variant: "primary" (sárga) | "ink" (fekete) | "ghost" (keretes) | "ok" | "danger"
 * size: "md" | "sm"
 * Stílus: styles/components/button.css
 */
import { attrs, cx, esc } from "../../core/dom.js";
import { Icon } from "./Icon.js";

export function Button({ label = "", href, variant = "primary", size = "md", icon, iconRight = false, block = false, type = "button", attrs: extra = {}, className = "" } = {}) {
  const cls = cx("btn", `btn--${variant}`, size === "sm" && "btn--sm", block && "btn--block", !label && "btn--icon", className);
  const inner = (icon && !iconRight ? Icon(icon, { size: size === "sm" ? 16 : 18 }) : "") + (label ? `<span>${esc(label)}</span>` : "") + (icon && iconRight ? Icon(icon, { size: size === "sm" ? 16 : 18 }) : "");
  return href
    ? `<a class="${cls}" ${attrs(Object.assign({ href }, extra))}>${inner}</a>`
    : `<button class="${cls}" ${attrs(Object.assign({ type }, extra))}>${inner}</button>`;
}
