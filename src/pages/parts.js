/** Több oldalon használt apró részek. */
import { esc } from "../core/dom.js";

/** Morzsamenü: Breadcrumbs([["", "Kezdőlap"], ["6", "VI. osztály"], [null, "19. óra"]]) */
export const Breadcrumbs = items => `<nav class="crumbs" aria-label="Hol vagyok">${items.map(([href, label]) => (href === null ? `<span>${esc(label)}</span>` : `<a href="#${href}">${esc(label)}</a>`)).join('<span class="crumbs__sep">/</span>')}</nav>`;
