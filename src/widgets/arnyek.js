/** Árnyék és félárnyék: pontszerű vagy kiterjedt fényforrás, mozgatható tárgy. Tanterv: a fény egyenes vonalú terjedése; az árnyék (árnyék és félárnyék megfigyelése). */
import { css } from "./_helpers.js";

export default function arnyek(el) {
  el.innerHTML = `<h3>Árnyék és félárnyék</h3><p class="small">A fény egyenes vonalban terjed, ezért az átlátszatlan tárgy mögött árnyék keletkezik. Mozgasd a tárgyat, és változtasd a fényforrás méretét! Nagy fényforrásnál az árnyék szélén <b>félárnyék</b> is megjelenik.</p>
   <div class="row"><label>Tárgy helye <input type="range" min="160" max="440" value="260" data-x></label><label>Fényforrás mérete <input type="range" min="0" max="60" value="0" data-f></label></div>
   <svg viewBox="0 0 600 260" width="600" height="260" data-s></svg><div class="readout" data-out></div>`;
  const $ = s => el.querySelector(s), S = $("[data-s]");
  function draw() {
    const xo = +$("[data-x]").value, half = +$("[data-f]").value / 2, xs = 60, xsc = 560, yc = 130, yt = 105, yb = 155, ink = css("--ink");
    const k = (xsc - xs) / (xo - xs), proj = (S, y) => S + (y - S) * k;
    const s1 = yc - half, s2 = yc + half;
    const uTop = Math.max(proj(s1, yt), proj(s2, yt)), uBot = Math.min(proj(s1, yb), proj(s2, yb));
    const pTop = Math.min(proj(s1, yt), proj(s2, yt)), pBot = Math.max(proj(s1, yb), proj(s2, yb));
    let s = `<rect x="${xsc}" y="10" width="14" height="240" fill="#f2f2f2" stroke="${ink}"/>`;
    // megvilágított rész, félárnyék, árnyék az ernyőn
    s += `<rect x="${xsc}" y="${pTop}" width="14" height="${Math.max(0, pBot - pTop)}" fill="#9aa0aa"/>`;
    if (uBot > uTop) s += `<rect x="${xsc}" y="${uTop}" width="14" height="${uBot - uTop}" fill="#222"/>`;
    // sugarak
    const ray = (S, y, col) => `<line x1="${xs}" y1="${S}" x2="${xsc}" y2="${proj(S, y)}" stroke="${col}" stroke-width="1.5" opacity=".8"/>`;
    s += ray(s1, yt, "#e0a800") + ray(s2, yb, "#e0a800") + (half > 0 ? ray(s2, yt, "#ff7a1f") + ray(s1, yb, "#ff7a1f") : "");
    s += half > 0 ? `<rect x="${xs - 6}" y="${s1}" width="12" height="${2 * half}" rx="5" fill="#ffd23f" stroke="#e0a800"/>` : `<circle cx="${xs}" cy="${yc}" r="7" fill="#ffd23f" stroke="#e0a800" stroke-width="2"/>`;
    s += `<rect x="${xo - 6}" y="${yt}" width="12" height="${yb - yt}" fill="#5a6b8c" stroke="${ink}"/>`;
    s += `<text x="${xsc - 6}" y="${Math.max(18, pTop - 6)}" font-size="11" text-anchor="end" fill="${ink}">${half > 0 ? "félárnyék ↘" : ""}</text><text x="${xsc - 6}" y="${(uTop + uBot) / 2 + 4}" font-size="12" text-anchor="end" font-weight="bold" fill="${ink}">${uBot > uTop ? "árnyék →" : ""}</text>`;
    S.innerHTML = s;
    $("[data-out]").innerHTML = (half === 0 ? "Pontszerű fényforrás: <b>éles szélű árnyék</b>, nincs félárnyék. " : `Kiterjedt fényforrás: középen <b>árnyék</b> (ide egyáltalán nem jut fény), körülötte <b>félárnyék</b> (ide a fényforrás egy részéből jut fény). `) +
      (uBot > uTop ? `Minél közelebb van a tárgy a fényforráshoz, annál nagyobb az árnyéka.` : `Most a teljes árnyék eltűnt – csak félárnyék van (mint gyűrűs napfogyatkozáskor).`);
  }
  el.querySelectorAll("input").forEach(i => (i.oninput = draw)); draw();
}
