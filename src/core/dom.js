/**
 * DOM-segédfüggvények. Minden komponens HTML-szöveget ad vissza,
 * ezek a függvények segítenek ezt biztonságosan összerakni.
 */

/** HTML-escape: felhasználói szöveget mindig ezen át írunk ki. */
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/** Egy elem keresése. */
export const $ = (sel, root = document) => root.querySelector(sel);

/** Több elem keresése, tömbként. */
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/** CSS-osztálynevek összefűzése: cx("btn", active && "is-active") */
export const cx = (...names) => names.filter(Boolean).join(" ");

/** Attribútumok objektumból: attrs({ href: "#", hidden: true }) → 'href="#" hidden' */
export const attrs = obj => Object.entries(obj || {})
  .filter(([, v]) => v !== false && v !== null && v !== undefined)
  .map(([k, v]) => (v === true ? k : `${k}="${esc(v)}"`)).join(" ");

/** Lista kiírása: list(items, fn) – üres tömbnél üres szöveg. */
export const list = (items, fn) => (items || []).map(fn).join("");
