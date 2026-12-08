/** Hőtágulás: fémrúd hossza, folyadék a lombikban, levegő a léggömbben – melegítés és hűtés. Tanterv: hőtágulás/összehúzódás (szilárd, folyadék, gáz), egy rúd hossza melegítés közben. */
import { css, hu } from "./_helpers.js";

export default function hotagulas(el) {
  el.innerHTML = `<h3>Melegítsd meg!</h3><p class="small">Állítsd a hőmérsékletet! Figyeld, hogyan változik a rúd hossza, a folyadékszint és a léggömb. (A rúd megnyúlását a láthatóság kedvéért nagyon felnagyítottuk – a valóságban csak néhány tized millimétert jelent.)</p>
   <div class="row"><label>Hőmérséklet <input type="range" min="-20" max="100" step="5" value="20" data-t style="width:240px"> <span class="readout" data-to></span></label></div>
   <svg viewBox="0 0 460 230" width="460" height="230" data-s></svg><div class="readout" data-out></div>`;
  const $ = s => el.querySelector(s), S = $("[data-s]");
  function draw() {
    const T = +$("[data-t]").value, d = T - 20, ink = css("--ink");
    $("[data-to]").textContent = T + " °C";
    const L = 160 + d * 0.6, lvl = 70 + d * 0.35, r = 26 + d * 0.09, flame = T > 20, cold = T < 20;
    const heat = flame ? `<path d="M40 210 q8 -18 0 -30 q14 10 10 30z" fill="#ff7a1f"/>` : cold ? `<text x="40" y="210" font-size="20">❄</text>` : "";
    S.innerHTML = `
      <text x="20" y="22" font-size="13" font-weight="600" fill="${ink}">szilárd: fémrúd</text>
      <rect x="20" y="40" width="${L}" height="14" rx="2" fill="#9aa5b1" stroke="${ink}" stroke-width="1.5"/>
      <line x1="180" y1="30" x2="180" y2="64" stroke="#2747ff" stroke-dasharray="3 3"/><text x="184" y="74" font-size="10" fill="#2747ff">20 °C-on itt ért véget</text>
      ${heat}
      <text x="250" y="22" font-size="13" font-weight="600" fill="${ink}">folyadék</text>
      <path d="M270 210 h50 v-60 l-12 -12 v-40 h-26 v40 l-12 12 z" fill="none" stroke="${ink}" stroke-width="2"/>
      <rect x="284" y="${210 - lvl}" width="22" height="${Math.max(0, lvl - 62)}" fill="#5aa0ff" opacity=".7"/><rect x="271" y="150" width="48" height="59" fill="#5aa0ff" opacity=".7"/>
      <line x1="270" y1="${210 - 70}" x2="330" y2="${210 - 70}" stroke="#2747ff" stroke-dasharray="3 3"/>
      <text x="360" y="22" font-size="13" font-weight="600" fill="${ink}">gáz: léggömb</text>
      <rect x="380" y="150" width="30" height="60" rx="4" fill="none" stroke="${ink}" stroke-width="2"/><circle cx="395" cy="${150 - r}" r="${r}" fill="#e26d8f" opacity=".85" stroke="${ink}"/>`;
    $("[data-out]").innerHTML = d > 0 ? `${T} °C: melegítéskor mindhárom <b>kitágul</b> – a rúd hosszabb, a folyadékszint emelkedik, a léggömb felfúvódik. A gáz tágul a legjobban.`
      : d < 0 ? `${T} °C: hűtéskor mindhárom <b>összehúzódik</b> – a rúd rövidebb, a folyadékszint süllyed, a léggömb összeesik.` : "20 °C: kiinduló állapot. Mozgasd a csúszkát!";
  }
  $("[data-t]").oninput = draw; draw();
}
