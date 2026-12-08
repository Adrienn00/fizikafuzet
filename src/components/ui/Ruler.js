/**
 * Mérőszalag alakú haladásjelző: ProgressRuler({ value: 16, max: 68, label: "lecke kész" })
 * Stílus: styles/components/ruler.css
 */
import { esc } from "../../core/dom.js";

export function ProgressRuler({ value, max, label = "" }) {
  const pct = max ? Math.round(100 * value / max) : 0;
  return `<div class="ruler" role="progressbar" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${value}" aria-label="${esc(label)}">
    <div class="ruler__scale"><div class="ruler__fill" style="width:${pct}%"></div></div>
    <div class="ruler__legend"><span>${value} / ${max} ${esc(label)}</span><span>${pct}%</span></div></div>`;
}
