/**
 * DIAVETÍTŐ – a tanárnő PowerPoint-diái (képként) a „Tanári vázlat” fülön, órai kivetítésre.
 *   render: SlideShow("6/25", { db, pptx })   mount: mountSlideShow(root)
 * Lapozás: gombok, ← → / PageUp PageDown / szóköz, kattintás a képre (jobb fele: előre, bal fele: vissza).
 * „Teljes képernyő”: csak a dia látszik, fekete háttéren (Esc: kilépés).
 * A diák: vetites/<évf>/<óra>/<n>.png (content/vetites.js). Stílus: styles/components/slides.css
 */
import { esc } from "../../core/dom.js";
import { Button } from "../ui/Button.js";
import { onCleanup } from "../../core/lifecycle.js";

const src = (key, i) => `vetites/${key}/${i}.png`;

export function SlideShow(key, { db, pptx }) {
  return `<section class="slides" data-slides="${esc(key)}" data-db="${db}" tabindex="0" aria-label="Vetítés – ${db} dia">
    <div class="slides__stage"><img class="slides__img" src="${src(key, 1)}" alt="1. dia" data-slide-img></div>
    <div class="slides__bar">
      ${Button({ icon: "prev", variant: "ghost", size: "sm", attrs: { "data-sl": "prev", "aria-label": "Előző dia" } })}
      <span class="slides__count" data-slide-no>1 / ${db}</span>
      ${Button({ icon: "next", variant: "ghost", size: "sm", attrs: { "data-sl": "next", "aria-label": "Következő dia" } })}
      ${Button({ label: "Teljes képernyő", icon: "screen", variant: "ink", size: "sm", attrs: { "data-sl": "full" } })}
      ${pptx ? `<a class="slides__dl" href="${esc(pptx)}" download>PowerPoint letöltése (az egész modul)</a>` : ""}
    </div>
  </section>`;
}

export function mountSlideShow(root) {
  root.querySelectorAll("[data-slides]").forEach(box => {
    const key = box.dataset.slides, db = +box.dataset.db, img = box.querySelector("[data-slide-img]"), no = box.querySelector("[data-slide-no]");
    let i = 1;
    const show = k => {
      i = Math.min(db, Math.max(1, k));
      img.src = src(key, i); img.alt = `${i}. dia`; no.textContent = `${i} / ${db}`;
      if (i < db) new Image().src = src(key, i + 1); // a következő előre betöltve
    };
    const full = () => {
      if (document.fullscreenElement) { document.exitFullscreen().catch(() => {}); return; }
      (box.requestFullscreen ? box.requestFullscreen() : Promise.reject()).catch(() => box.classList.toggle("is-full"));
    };
    box.addEventListener("click", e => {
      const b = e.target.closest("[data-sl]");
      if (b) { e.stopPropagation(); if (b.dataset.sl === "prev") show(i - 1); if (b.dataset.sl === "next") show(i + 1); if (b.dataset.sl === "full") full(); return; }
      if (e.target === img) { const r = img.getBoundingClientRect(); show(e.clientX - r.left < r.width / 3 ? i - 1 : i + 1); }
    });
    const onKey = e => {
      const active = document.fullscreenElement === box || box.classList.contains("is-full") || box.contains(document.activeElement);
      if (!active || /INPUT|TEXTAREA/.test((document.activeElement || {}).tagName || "")) return;
      if (["ArrowRight", "PageDown", " "].includes(e.key)) { show(i + 1); e.preventDefault(); e.stopImmediatePropagation(); }
      if (["ArrowLeft", "PageUp"].includes(e.key)) { show(i - 1); e.preventDefault(); e.stopImmediatePropagation(); }
      if (e.key === "Home") show(1);
      if (e.key === "End") show(db);
      if (e.key === "Escape") box.classList.remove("is-full");
    };
    document.addEventListener("keydown", onKey, true); onCleanup(() => document.removeEventListener("keydown", onKey, true));
    if (db > 1) new Image().src = src(key, 2);
  });
}
