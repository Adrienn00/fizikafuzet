/**
 * ANIMÁLT MAGYARÁZAT LEJÁTSZÓ – a YouTube-videók helyett.
 * Jelenetről jelenetre lejátssza a magyarázatot: animáció + felirat (+ magyar felolvasás, ha a böngésző tud).
 *   render: ExplainerPlayer(explainer)   mount: mountExplainer(root, explainer)
 * Stílus: styles/components/explainer.css
 */
import { esc } from "../../core/dom.js";
import { config } from "../../core/config.js";
import { onCleanup } from "../../core/lifecycle.js";
import { storage } from "../../core/storage.js";
import { Icon } from "../ui/Icon.js";
import { Button } from "../ui/Button.js";

export function ExplainerPlayer(ex) {
  const n = ex.jelenetek.length;
  return `<section class="explainer" data-explainer>
    <header class="explainer__head"><span class="explainer__kicker">Animált magyarázat · ${n} jelenet</span><h3 class="explainer__title">${esc(ex.cim)}</h3></header>
    <div class="explainer__stage"><svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Animáció" data-svg></svg>
      <button class="explainer__big-play" data-act="toggle" aria-label="Lejátszás">${Icon("play", { size: 40 })}</button>
      <div class="explainer__scene-no" data-no></div></div>
    <div class="explainer__progress" aria-hidden="true">${ex.jelenetek.map((_, i) => `<span class="explainer__seg" data-seg="${i}"><i></i></span>`).join("")}</div>
    <div class="explainer__caption" aria-live="polite"><strong data-cim></strong><p data-szoveg></p></div>
    <div class="explainer__controls">
      ${Button({ icon: "prev", variant: "ghost", size: "sm", attrs: { "data-act": "prev", "aria-label": "Előző jelenet" } })}
      ${Button({ icon: "play", label: "Lejátszás", variant: "ink", size: "sm", attrs: { "data-act": "toggle" } })}
      ${Button({ icon: "next", variant: "ghost", size: "sm", attrs: { "data-act": "next", "aria-label": "Következő jelenet" } })}
      ${Button({ icon: "replay", variant: "ghost", size: "sm", attrs: { "data-act": "restart", "aria-label": "Újra az elejéről" } })}
      ${config.felolvasas && "speechSynthesis" in window ? Button({ icon: "volume", label: "Felolvasás", variant: "ghost", size: "sm", attrs: { "data-act": "voice", "aria-pressed": "false" } }) : ""}
    </div>
    ${ex.tudtad && ex.tudtad.length ? `<div class="explainer__facts"><h4>${Icon("bulb", { size: 18 })} Tudtad?</h4><ul>${ex.tudtad.map(t => `<li>${t}</li>`).join("")}</ul></div>` : ""}
  </section>`;
}

export function mountExplainer(root, ex) {
  const el = root.querySelector("[data-explainer]"); if (!el) return;
  const svg = el.querySelector("[data-svg]"), scenes = ex.jelenetek, HOLD = 1400;
  let idx = 0, t0 = 0, playing = false, raf = 0, voice = storage.get("felolvasas", false), speaking = false, done = false;

  const huVoice = () => (window.speechSynthesis.getVoices() || []).find(v => /^hu/i.test(v.lang));
  const speak = text => {
    if (!voice || !("speechSynthesis" in window)) return;
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = "hu-HU"; u.rate = 1; const v = huVoice(); if (v) u.voice = v;
    speaking = true; u.onend = u.onerror = () => { speaking = false; }; speechSynthesis.speak(u);
  };
  const setButtons = () => {
    el.classList.toggle("is-playing", playing);
    el.querySelectorAll('[data-act="toggle"]').forEach(b => { b.setAttribute("aria-label", playing ? "Szünet" : "Lejátszás"); const sp = b.querySelector("span"); if (sp) sp.textContent = playing ? "Szünet" : "Lejátszás"; const ic = b.querySelector("svg path"); if (ic) ic.setAttribute("d", playing ? "M7 4h3v16H7zM14 4h3v16h-3z" : "M7 4l13 8-13 8z"); });
    const vb = el.querySelector('[data-act="voice"]'); if (vb) { vb.setAttribute("aria-pressed", String(voice)); vb.classList.toggle("is-on", voice); }
  };
  const drawAt = (k) => {
    const s = scenes[idx]; svg.innerHTML = s.rajz(Math.max(0, Math.min(1, k)));
    el.querySelectorAll("[data-seg]").forEach((sg, i) => { sg.firstElementChild.style.width = (i < idx ? 100 : i > idx ? 0 : Math.round(Math.min(1, k) * 100)) + "%"; });
  };
  const show = (i, autoplay) => {
    idx = Math.max(0, Math.min(scenes.length - 1, i)); done = false; t0 = performance.now();
    el.querySelector("[data-cim]").textContent = scenes[idx].cim; el.querySelector("[data-szoveg]").textContent = scenes[idx].szoveg;
    el.querySelector("[data-no]").textContent = `${idx + 1} / ${scenes.length}`;
    drawAt(autoplay ? 0 : 1);
    if (autoplay) speak(scenes[idx].szoveg); else if ("speechSynthesis" in window) speechSynthesis.cancel();
  };
  const loop = now => {
    if (!playing) return;
    const s = scenes[idx], dur = s.ido || 7000, k = (now - t0) / dur;
    drawAt(k);
    if (k >= 1 && !done) { done = true; }
    if (done && !speaking && now - t0 >= dur + HOLD) {
      if (idx < scenes.length - 1) show(idx + 1, true); else { playing = false; setButtons(); return; }
    }
    raf = requestAnimationFrame(loop);
  };
  const play = () => { playing = true; setButtons(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); };
  const pause = () => { playing = false; cancelAnimationFrame(raf); if ("speechSynthesis" in window) speechSynthesis.cancel(); speaking = false; setButtons(); };

  el.addEventListener("click", e => {
    const b = e.target.closest("[data-act]"); if (!b) return;
    const a = b.dataset.act;
    if (a === "toggle") { if (playing) pause(); else { show(idx === scenes.length - 1 && done ? 0 : idx, true); play(); } }
    if (a === "next") show(idx + 1, playing);
    if (a === "prev") show(idx - 1, playing);
    if (a === "restart") { show(0, true); play(); }
    if (a === "voice") { voice = !voice; storage.set("felolvasas", voice); if (!voice && "speechSynthesis" in window) { speechSynthesis.cancel(); speaking = false; } setButtons(); }
  });
  onCleanup(() => { playing = false; cancelAnimationFrame(raf); if ("speechSynthesis" in window) speechSynthesis.cancel(); });
  show(0, false); setButtons();
}
