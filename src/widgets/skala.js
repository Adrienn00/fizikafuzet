/** Műszerleolvasás-gyakorló (erőmérő, hőmérő, mérőhenger, vonalzó) – egy gyár, több változat. */
import { hu } from "./_helpers.js";

export function skala(o){
  return el => {
    el.innerHTML = `<h3>${o.cim}</h3><p class="small">${o.leiras}</p><div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center"><svg viewBox="0 0 160 300" width="160" height="300"></svg>
      <div style="flex:1;min-width:220px"><div class="row"><label>Mennyit mutat? <input class="ans" inputmode="decimal" style="width:90px;border:1.5px solid var(--line);border-radius:8px;padding:7px;background:var(--paper)"> ${o.egys}</label></div>
      <div class="row"><button class="btn btn--sm" data-a="c">Ellenőrzöm</button><button class="btn btn--sm btn--ghost" data-a="n">Új mérés</button><button class="btn btn--sm btn--ghost" data-a="h">Segítség</button></div><div class="readout" data-o></div></div></div>`;
    const svg = el.querySelector("svg"), inp = el.querySelector("input"), out = el.querySelector("[data-o]"); let val;
    const nT = Math.round((o.max - o.min) / o.oszt), top = 30, bot = 262, y = v => bot - (v - o.min) / (o.max - o.min) * (bot - top);
    const isMul = (v, step) => Math.abs(v / step - Math.round(v / step)) < 1e-6;
    function draw(){
      let s = "", tx, sign, lx;
      if (o.fajta === "henger"){ s += `<path d="M50 ${top - 10} V${bot + 10} q0 8 8 8 h44 q8 0 8 -8 V${top - 10}" fill="none" stroke="var(--ink-soft)" stroke-width="2"/>
        <path d="M51 ${y(val)} q29 8 58 0 V${bot + 10} q0 7 -7 7 h-44 q-7 0 -7 -7z" fill="#7fb2ff" opacity=".55"/>`; tx = 110; sign = -1; lx = 114; }
      if (o.fajta === "ho"){ s += `<rect x="70" y="${top - 14}" width="20" height="${bot - top + 24}" rx="10" fill="none" stroke="var(--ink-soft)" stroke-width="2"/><circle cx="80" cy="${bot + 20}" r="13" fill="#d9534f"/><rect x="76" y="${y(val)}" width="8" height="${bot + 12 - y(val)}" fill="#d9534f"/>`; tx = 70; sign = -1; lx = 30; }
      if (o.fajta === "ero"){ s += `<rect x="62" y="${top - 16}" width="36" height="${bot - top + 30}" rx="6" fill="#eef1f6" stroke="var(--ink-soft)"/><line x1="80" y1="0" x2="80" y2="${top - 16}" stroke="#555" stroke-width="2"/>
        <rect x="60" y="${y(val) - 2}" width="40" height="4" fill="#d9534f"/><line x1="80" y1="${bot + 14}" x2="80" y2="${bot + 30}" stroke="#555" stroke-width="2"/><rect x="70" y="${bot + 30}" width="20" height="8" fill="#8e98a8"/>`; tx = 62; sign = 1; lx = 104; }
      if (o.fajta === "vonalzo"){ s += `<rect x="20" y="${top - 6}" width="34" height="${bot - top + 12}" fill="#f5e6b8" stroke="#b89a4a"/><rect x="95" y="${y(val)}" width="40" height="${bot - y(val)}" fill="#8fbf8f" stroke="#3f7f3f"/><line x1="54" y1="${y(val)}" x2="95" y2="${y(val)}" stroke="#3f7f3f" stroke-dasharray="3 2"/>`; tx = 54; sign = -1; lx = 24; }
      const ink = o.fajta === "ero" || o.fajta === "vonalzo" ? "#222" : "var(--ink)";
      for (let i = 0; i <= nT; i++){ const v = o.min + i * o.oszt, Y = y(v), major = isMul(v, o.fo), half = !major && isMul(v, o.fo / 2), len = major ? 14 : half ? 10 : 6;
        s += `<line x1="${tx}" y1="${Y}" x2="${tx + sign * len}" y2="${Y}" stroke="${ink}" stroke-width="${major ? 1.4 : .8}"/>`;
        if (major) s += `<text x="${lx}" y="${Y + 4}" font-size="11" fill="${o.fajta === "vonalzo" ? "#222" : "var(--ink)"}">${hu(v, 3)}</text>`; }
      s += `<text x="${o.fajta === "ho" ? 30 : 110}" y="${top - 18}" font-size="11" fill="var(--ink-soft)">${o.egys}</text>`;
      svg.innerHTML = s;
    }
    const fresh = () => { val = +(o.min + (1 + Math.floor(Math.random() * (nT - 2))) * o.oszt).toFixed(4); inp.value = ""; out.textContent = ""; draw(); };
    el.querySelector('[data-a="n"]').onclick = fresh;
    el.querySelector('[data-a="h"]').onclick = () => { const per = Math.round(o.fo / o.oszt); out.innerHTML = `Két számozott vonás között ${hu(o.fo, 3)} ${o.egys} van, és ezt ${per} részre osztották. Egy beosztás értéke: ${hu(o.fo, 3)} : ${per} = <b>${hu(o.oszt, 3)} ${o.egys}</b>.`; };
    const check = () => { const v = parseFloat(inp.value.replace(",", ".")); if (isNaN(v)){ out.textContent = "Írj be egy számot!"; return; }
      out.innerHTML = Math.abs(v - val) < o.oszt / 2 ? `Helyes! ✓ A műszer ${hu(val, 3)} ${o.egys}-t mutat.` : `Nem jó. Számold meg a beosztásokat a legközelebbi számozott vonástól! (Egy beosztás: ${hu(o.oszt, 3)} ${o.egys})`; };
    el.querySelector('[data-a="c"]').onclick = check; inp.onkeydown = e => { if (e.key === "Enter") check(); };
    fresh();
  };
}
