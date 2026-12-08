/**
 * Számolós gyakorló: minden kattintásra új számokkal ad feladatot (practice/*.js generátorok).
 * Két rossz próbálkozás után megmutatja a megoldást lépésről lépésre.
 *   render: Practice(id)   mount: mountPractice(root)
 * Stílus: styles/components/practice.css
 */
import { esc } from "../../core/dom.js";
import { parseNum } from "../../core/format.js";
import { PRACTICE } from "../../practice/index.js";
import { Button } from "../ui/Button.js";

export function Practice(id) {
  const g = PRACTICE[id]; if (!g) return "";
  return `<div class="practice" data-practice="${esc(id)}">
    <div class="practice__head"><span class="practice__kicker">Számolj!</span><h3 class="practice__title">${esc(g.cim)}</h3><span class="practice__streak" data-streak>0 / 0</span></div>
    <p class="practice__q" data-q></p>
    <div class="practice__answer"><input class="practice__input" inputmode="decimal" autocomplete="off" aria-label="Válasz" data-in><span class="practice__unit" data-unit></span>
      ${Button({ label: "Ellenőrzöm", variant: "ink", attrs: { "data-check": "" } })}${Button({ label: "Új feladat", icon: "replay", variant: "ghost", attrs: { "data-new": "" } })}</div>
    <div class="practice__result" data-res role="status"></div>
    <details class="practice__solution" data-sol hidden><summary>Megoldás lépésről lépésre</summary><div data-steps></div></details></div>`;
}

export function mountPractice(root) {
  root.querySelectorAll("[data-practice]").forEach(el => {
    const g = PRACTICE[el.dataset.practice]; let cur, tries, ok = 0, all = 0;
    const $ = s => el.querySelector(s), inp = $("[data-in]"), res = $("[data-res]"), sol = $("[data-sol]");
    const fresh = () => {
      cur = g.gen(); tries = 0;
      $("[data-q]").innerHTML = cur.q; $("[data-unit]").innerHTML = cur.egys || ""; $("[data-steps]").innerHTML = cur.m || "";
      inp.value = ""; res.textContent = ""; res.className = "practice__result"; sol.hidden = true; sol.open = false;
    };
    const check = () => {
      const v = parseNum(inp.value);
      if (isNaN(v)) { res.textContent = "Írj be egy számot!"; res.className = "practice__result is-bad"; return; }
      const tol = cur.tol !== undefined ? cur.tol : Math.max(Math.abs(cur.a) * 0.01, 1e-9), good = Math.abs(v - cur.a) <= tol;
      if (tries === 0) { all++; if (good) ok++; } tries++;
      if (good) { res.textContent = "Helyes! ✓"; res.className = "practice__result is-ok"; sol.hidden = !cur.m; }
      else { res.textContent = tries >= 2 ? "Még mindig nem jó – nézd meg a megoldást!" : "Nem jó, próbáld újra!"; res.className = "practice__result is-bad"; if (tries >= 2) { sol.hidden = false; sol.open = true; } }
      $("[data-streak]").textContent = `${ok} / ${all}`; $("[data-streak]").title = "elsőre helyes / összes";
    };
    $("[data-check]").onclick = check; $("[data-new]").onclick = fresh;
    inp.addEventListener("keydown", e => { if (e.key === "Enter") check(); });
    fresh();
  });
}
