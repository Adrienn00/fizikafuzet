/**
 * A lecke szövegének megjelenítése. Kétféle formátumot ismer:
 *  1) „szoveg”: egyszerű jelölőnyelv (új leckékhez) – lásd docs/07-tananyag-szerkesztese.md
 *  2) „items”: a régi füzetből átvett szerkezet (II. modul)
 */
import { esc } from "../../core/dom.js";
import { Callout } from "../ui/Callout.js";

/* ---------- 1) jelölőnyelv ---------- */
export const inline = s => String(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^*\w])\*(?!\s)(.+?)\*(?!\w)/g, "$1<i>$2</i>");

export function renderMarkup(src, lesson = {}) {
  const lines = String(src || "").replace(/\r/g, "").split("\n").map(l => l.trim());
  let out = "", para = [], list = [], rows = [];
  const flushP = () => { if (para.length) { out += `<p>${inline(para.join(" "))}</p>`; para = []; } };
  const flushL = () => { if (list.length) { out += `<ul>${list.map(x => `<li>${inline(x)}</li>`).join("")}</ul>`; list = []; } };
  const flushT = () => { if (rows.length) { out += `<div class="table-wrap"><table>${rows.map((r, i) => `<tr>${r.map(c => (i ? `<td>${inline(c)}</td>` : `<th>${inline(c)}</th>`)).join("")}</tr>`).join("")}</table></div>`; rows = []; } };
  const flush = () => { flushP(); flushL(); flushT(); };
  for (let i = 0; i < lines.length; i++) {
    const ln = lines[i];
    if (!ln) { flush(); continue; }
    if (ln.startsWith(":::")) {
      flush(); const m = ln.slice(3).match(/^(\w+)\s*(.*)$/) || [null, "tudd", ""], inner = [];
      while (++i < lines.length && lines[i] !== ":::") inner.push(lines[i]);
      out += Callout({ type: m[1], title: m[2], body: renderMarkup(inner.join("\n"), lesson) });
      continue;
    }
    if (ln.startsWith("### ")) { flush(); out += `<h4>${inline(ln.slice(4))}</h4>`; continue; }
    if (ln.startsWith("## ")) { flush(); out += `<h3>${inline(ln.slice(3))}</h3>`; continue; }
    if (ln.startsWith("$$")) { flush(); out += `<div class="formula">${inline(ln.replace(/^\$\$\s*|\s*\$\$$/g, ""))}</div>`; continue; }
    if (ln === ">> TÁBLÁRA") { flush(); out += `<p class="tablara">✎ TÁBLÁRA – ezt írják le a diákok a füzetbe</p>`; continue; }
    if (ln.startsWith("> ")) { flush(); out += `<p class="caption">${inline(ln.slice(2))}</p>`; continue; }
    const emb = ln.match(/^\[\[(\w+):([\w-]+)\]\]$/);
    if (emb) { flush(); out += embed(emb[1], emb[2], lesson); continue; }
    if (ln.startsWith("- ")) { flushP(); flushT(); list.push(ln.slice(2)); continue; }
    if (ln.startsWith("|")) { flushP(); flushL(); if (/^\|[\s:|-]+\|$/.test(ln)) continue; rows.push(ln.replace(/^\||\|$/g, "").split("|").map(c => c.trim())); continue; }
    flushL(); flushT(); para.push(ln);
  }
  flush();
  return out;
}

/**
 * Kivesz a szövegből bizonyos `:::típus Cím … :::` blokkokat (pl. a kísérleteket a Kísérlet fülre,
 * a kidolgozott példákat a Megoldva fülre). test(típus, cím) dönti el, melyik blokk megy ki.
 * Visszaad: { szoveg: a maradék szöveg, blokkok: [{ tipus, cim, body }] }
 */
export function extractBlocks(src, test) {
  const lines = String(src || "").replace(/\r/g, "").split("\n"), keep = [], blokkok = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].trim().match(/^:::(\w+)\s*(.*)$/);
    if (!m || !test(m[1], m[2])) { keep.push(lines[i]); continue; }
    const body = [];
    while (++i < lines.length && lines[i].trim() !== ":::") body.push(lines[i]);
    blokkok.push({ tipus: m[1], cim: m[2], body: body.join("\n") });
  }
  return { szoveg: keep.join("\n"), blokkok };
}
/** Melyik blokk megy át más fülre: kísérlet → Kísérlet; kidolgozott példa (nem a sima „Példa”) → Megoldva. */
export const isExperimentBlock = t => t === "kiserlet";
export const isWorkedBlock = (t, cim) => t === "pelda" && (cim || "").trim() !== "Példa";
/** A Tanuld fülön megjelenő szöveg: a kísérletek és a kidolgozott példák nélkül. */
export const tanuldText = src => extractBlocks(src, (t, c) => isExperimentBlock(t) || isWorkedBlock(t, c)).szoveg;

function embed(kind, id, lesson) {
  if (kind === "kiserletezo") return `<div class="widget" data-widget="${esc(id)}"></div>`;
  if (kind === "abra") { const s = lesson.abrak && lesson.abrak[id]; return s ? `<figure class="figure">${s}</figure>` : ""; }
  return "";
}

/* ---------- 2) régi „items” formátum ---------- */
function legacyItem(x) {
  if (x.k === "p") {
    if (x.s === "h3") return `<h3>${x.t}</h3>`;
    if (x.s === "formula") return `<div class="formula">${x.t}</div>`;
    if (x.s === "meta") return `<p class="teacher-only caption">Tanárnak: ${x.t}</p>`;
    if (x.s === "small") return `<p class="caption">${x.t}</p>`;
    if (x.s === "h1" || x.s === "sub") return "";
    return `<p>${x.t}</p>`;
  }
  if (x.k === "li") return `<li>${x.t}</li>`;
  if (x.k === "table") return `<div class="table-wrap"><table>${x.rows.map((r, i) => `<tr>${r.map(c => (i === 0 ? `<th>${c}</th>` : `<td>${c}</td>`)).join("")}</tr>`).join("")}</table></div>`;
  if (x.k === "svg") return `<figure class="figure">${x.svg}</figure>`;
  if (x.k === "box") {
    const teacher = /Neked/.test(x.title), def = /Meghatároz|Fontos|Hogyan/.test(x.title);
    return Callout({ type: teacher ? "tanar" : def ? "def" : "tudd", title: teacher ? "Tanárnak – így magyarázd" : x.title, body: x.items.map(i => `<p>${i}</p>`).join("") });
  }
  return "";
}
export function renderLegacy(items) {
  let out = "", ul = [];
  const flush = () => { if (ul.length) { out += `<ul>${ul.join("")}</ul>`; ul = []; } };
  (items || []).forEach(x => { if (x.k === "li") ul.push(legacyItem(x)); else { flush(); out += legacyItem(x); } });
  flush();
  return out;
}

/** A lecke törzsszövege, bármelyik formátumban van. */
export const LessonBody = lesson => `<div class="prose">${lesson.items ? renderLegacy(lesson.items) : renderMarkup(lesson.szoveg, lesson)}</div>`;
