/**
 * Kis visszajelző elemek: üzenetsáv, címke (chip), üres állapot.
 * Stílus: styles/components/feedback.css
 */
import { esc } from "../../core/dom.js";

/** Üzenetsáv. tone: info | ok | bad | warn. A `text` HTML-t is tartalmazhat (pl. linket) – felhasználói szöveget előbb esc()-elj! */
export const Alert = (tone, html) => `<div class="alert alert--${tone}" role="${tone === "bad" ? "alert" : "status"}">${html}</div>`;

/** Kis címke. tone: plain | ok | bad | wait | signal */
export const Chip = (label, tone = "plain") => `<span class="chip chip--${tone}">${esc(label)}</span>`;

/** Üres állapot, ha még nincs tartalom. */
export const EmptyState = (title, html = "") => `<div class="empty"><strong>${esc(title)}</strong>${html ? `<div>${html}</div>` : ""}</div>`;
