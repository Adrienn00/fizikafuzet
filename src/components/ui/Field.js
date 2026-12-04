/**
 * Űrlapmező címkével.
 *   Field({ label: "Jelszó", name: "password", type: "password", required: true })
 *   Field({ label: "Osztály", name: "osztaly", options: ["VI.A", "VI.B"] })
 * Stílus: styles/components/field.css
 */
import { attrs, esc } from "../../core/dom.js";

export function Field({ label, name, type = "text", options, hint = "", ...rest }) {
  const control = options
    ? `<select class="field__control" ${attrs(Object.assign({ name, id: "f-" + name }, rest))}>${options.map(o => `<option>${esc(o)}</option>`).join("")}</select>`
    : type === "textarea"
      ? `<textarea class="field__control" ${attrs(Object.assign({ name, id: "f-" + name }, rest))}></textarea>`
      : `<input class="field__control" ${attrs(Object.assign({ name, id: "f-" + name, type }, rest))}>`;
  return `<label class="field" for="f-${esc(name)}"><span class="field__label">${esc(label)}</span>${control}${hint ? `<span class="field__hint">${esc(hint)}</span>` : ""}</label>`;
}
