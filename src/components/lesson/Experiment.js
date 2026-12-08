/**
 * KÍSÉRLET-KÁRTYA a lecke „Kísérlet” fülén.
 *
 * Két forrásból jöhet kísérlet:
 *  1) a lecke `kiserletek` mezője (szerkezett, ajánlott):
 *     { cim, kerdes, abra: "a lecke abrak-jának kulcsa", abraFelirat, eszkozok: [], menet: [], figyeld: [], tablazat: { fej: [], sorok: 5 },
 *       kovetkeztetes: "jelölőnyelv", vigyazz: "…", tanarnak: "…", forras: "…" }
 *  2) a lecke szövegében álló `:::kiserlet Cím … :::` blokk – ezt a Tanuld fülről ide költöztetjük
 *     (lásd ContentRenderer.extractBlocks), és { cim, body } alakban kapjuk meg.
 * Itt van a kidolgozott feladatok kártyája is (Megoldva fül): WorkedExample, workedExamplesOf.
 * Stílus: styles/components/experiment.css
 */
import { esc } from "../../core/dom.js";
import { Icon } from "../ui/Icon.js";
import { renderMarkup, inline, extractBlocks, isExperimentBlock, isWorkedBlock } from "./ContentRenderer.js";

const list = (arr, tag = "ul") => `<${tag}>${arr.map(x => `<li>${inline(x)}</li>`).join("")}</${tag}>`;

export function ExperimentCard(k, i, lesson = {}) {
  const head = `<header class="exp__head"><span class="exp__no">${Icon("flask", { size: 18 })} ${i + 1}. kísérlet</span><h3 class="exp__title">${inline(k.cim || "Kísérlet")}</h3>${k.kerdes ? `<p class="exp__q">${inline(k.kerdes)}</p>` : ""}</header>`;
  if (k.body !== undefined) return `<article class="exp">${head}<div class="exp__body prose">${renderMarkup(k.body, lesson)}</div></article>`;
  const tabla = k.tablazat ? `<div class="exp__part"><h4 class="exp__label">Mérési táblázat (másold le a füzetedbe)</h4><div class="table-wrap"><table class="exp__table"><tr>${k.tablazat.fej.map(h => `<th>${inline(h)}</th>`).join("")}</tr>${Array.from({ length: k.tablazat.sorok || 3 }, (_, r) => `<tr>${k.tablazat.fej.map((h, c) => `<td>${c === 0 && /sorsz|mérés|^nr/i.test(h) ? r + 1 + "." : ""}</td>`).join("")}</tr>`).join("")}</table></div>${k.tablazat.megj ? `<p class="caption">${inline(k.tablazat.megj)}</p>` : ""}</div>` : "";
  // k.abra: a lecke egyik ábrája (lesson.abrak[k.abra]), k.abraFelirat: aláírás alatta
  const abra = k.abra && lesson.abrak && lesson.abrak[k.abra] ? `<figure class="figure exp__fig">${lesson.abrak[k.abra]}${k.abraFelirat ? `<figcaption>${inline(k.abraFelirat)}</figcaption>` : ""}</figure>` : "";
  return `<article class="exp">${head}${abra}
    <div class="exp__grid">
      ${k.eszkozok ? `<div class="exp__part exp__tools"><h4 class="exp__label">Szükséges eszközök</h4>${list(k.eszkozok)}</div>` : ""}
      ${k.menet ? `<div class="exp__part"><h4 class="exp__label">A munka menete</h4>${list(k.menet, "ol")}</div>` : ""}
    </div>
    ${k.vigyazz ? `<p class="exp__warn">${Icon("x", { size: 16 })} <span><b>Vigyázz!</b> ${inline(k.vigyazz)}</span></p>` : ""}
    ${k.figyeld ? `<div class="exp__part exp__watch"><h4 class="exp__label">Figyeld meg!</h4>${list(k.figyeld)}</div>` : ""}
    ${tabla}
    ${k.kovetkeztetes ? `<details class="exp__concl"><summary>${Icon("check", { size: 16 })} Következtetés – előbb gondold végig magad!</summary><div class="prose">${renderMarkup(k.kovetkeztetes, lesson)}</div></details>` : ""}
    ${k.tanarnak ? `<p class="exp__teacher teacher-only"><b>Tanárnak:</b> ${inline(k.tanarnak)}</p>` : ""}
    ${k.forras ? `<p class="exp__src">Forrás: ${esc(k.forras)}</p>` : ""}
  </article>`;
}

/** A lecke összes kísérlete (szerkezett + a szövegből kiemelt `:::kiserlet` blokkok). */
export const experimentsOf = L => (L.kiserletek || []).concat(L.szoveg ? extractBlocks(L.szoveg, isExperimentBlock).blokkok.map(b => ({ cim: b.cim || "Kísérlet", body: b.body })) : []);

/**
 * A lecke kidolgozott feladatai a Megoldva fülre:
 *  1) a lecke `kidolgozott` mezője: [{ cim, feladat: "jelölőnyelv", megoldas: "jelölőnyelv" }]
 *  2) a szövegben álló `:::pelda Kidolgozott példa … :::` blokkok (a sima „Példa” címűek a Tanuld fülön maradnak).
 */
export const workedExamplesOf = L => (L.kidolgozott || []).concat(L.szoveg ? extractBlocks(L.szoveg, isWorkedBlock).blokkok.map(b => ({ cim: b.cim, megoldas: b.body })) : []);

/** Egy kidolgozott feladat a Megoldva fülön. */
export function WorkedExample(k, lesson = {}) {
  return `<li class="solved__item solved__item--example"><div class="solved__head"><span class="task__no">${Icon("check", { size: 18 })}</span><div><p class="solved__kicker">Kidolgozott feladat${k.cim ? " · " + inline(k.cim) : ""}</p>${k.feladat ? `<div class="prose">${renderMarkup(k.feladat, lesson)}</div>` : ""}</div></div>
    ${k.feladat ? `<details class="solved__reveal"><summary>Mutasd a megoldást</summary><div class="prose solved__body">${renderMarkup(k.megoldas, lesson)}</div></details>` : `<div class="prose solved__body">${renderMarkup(k.megoldas, lesson)}</div>`}</li>`;
}
