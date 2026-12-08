/** Vezető vagy szigetelő? Különböző anyagokat teszünk az áramkör megszakított részébe. Tanterv: vezetők és szigetelők (kísérlet: egyes anyagok vezetőképességének vizsgálata). */
import { elem, izzo, kapcsolo } from "../drawings/aramkor.js";

const ANYAGOK = [["vasszög", true, "#8e98a8"], ["rézdrót", true, "#c87a3a"], ["alumíniumfólia", true, "#dfe3e8"], ["grafit (ceruzabél)", true, "#555"], ["érme", true, "#e0b84a"],
  ["fa pálcika", false, "#d9b88a"], ["műanyag vonalzó", false, "#2f6be0"], ["üvegpálca", false, "#9fd3d0"], ["papír", false, "#f5f5f5"], ["radír (gumi)", false, "#e26d8f"]];

export default function vezetoteszt(el) {
  el.innerHTML = `<h3>Vezető vagy szigetelő?</h3><p class="small">Az áramkörben van egy rés. Tegyél bele egy tárgyat (kattints rá)! Ha világít az izzó, a tárgy <b>vezeti</b> az elektromos áramot.</p>
   <div class="row" data-btns>${ANYAGOK.map((a, i) => `<button class="btn btn--sm btn--ghost" data-i="${i}">${a[0]}</button>`).join("")}</div>
   <div data-s style="max-width:460px"></div><div class="readout" data-out></div><div class="small" data-tab></div>`;
  const $ = s => el.querySelector(s); let cur = -1; const tested = {};
  function draw() {
    const a = ANYAGOK[cur], lit = !!(a && a[1]);
    let s = `<line x1="60" y1="50" x2="60" y2="95" stroke="#111" stroke-width="2.5"/>${elem(60, 125, { rot: 90 })}<line x1="60" y1="155" x2="60" y2="200" stroke="#111" stroke-width="2.5"/>`;
    s += `<line x1="60" y1="50" x2="170" y2="50" stroke="#111" stroke-width="2.5"/>${izzo(200, 50, { glow: lit ? 1 : 0 })}<line x1="230" y1="50" x2="380" y2="50" stroke="#111" stroke-width="2.5"/><line x1="380" y1="50" x2="380" y2="200" stroke="#111" stroke-width="2.5"/>`;
    s += `<line x1="380" y1="200" x2="250" y2="200" stroke="#111" stroke-width="2.5"/><circle cx="250" cy="200" r="5" fill="#111"/><circle cx="170" cy="200" r="5" fill="#111"/><line x1="170" y1="200" x2="60" y2="200" stroke="#111" stroke-width="2.5"/>`;
    s += a ? `<rect x="168" y="192" width="84" height="16" rx="4" fill="${a[2]}" stroke="#111" stroke-width="1.5"/><text x="210" y="232" text-anchor="middle" font-size="13" font-family="sans-serif">${a[0]}</text>` : `<text x="210" y="232" text-anchor="middle" font-size="13" font-family="sans-serif" fill="#777">üres rés</text>`;
    $("[data-s]").innerHTML = `<svg viewBox="0 0 440 250" xmlns="http://www.w3.org/2000/svg" style="background:#fff">${s}</svg>`;
    $("[data-out]").innerHTML = !a ? "Válassz egy tárgyat!" : lit ? `Az izzó világít: a(z) ${a[0]} <b>vezető</b>.` : `Az izzó nem világít: a(z) ${a[0]} <b>szigetelő</b>.`;
    const v = Object.keys(tested).filter(k => tested[k]), sz = Object.keys(tested).filter(k => !tested[k]);
    $("[data-tab]").innerHTML = Object.keys(tested).length ? `<b>Vezetők:</b> ${v.join(", ") || "–"} · <b>Szigetelők:</b> ${sz.join(", ") || "–"}` : "";
  }
  el.querySelectorAll("[data-i]").forEach(b => (b.onclick = () => { cur = +b.dataset.i; tested[ANYAGOK[cur][0]] = ANYAGOK[cur][1]; draw(); }));
  draw();
}
