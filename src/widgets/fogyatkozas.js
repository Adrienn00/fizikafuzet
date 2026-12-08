/** Nap- és holdfogyatkozás: a Hold a Föld körül kering; ha a Nap, a Föld és a Hold egy vonalba kerül, fogyatkozás van. Tanterv: árnyék, fogyatkozások (fogyatkozás szimulálása). */
import { css } from "./_helpers.js";

export default function fogyatkozas(el) {
  el.innerHTML = `<h3>Mikor van fogyatkozás?</h3><p class="small">Húzd a csúszkát: a Hold körbejár a Föld körül. Figyeld, mikor kerül a Hold árnyéka a Földre (<b>napfogyatkozás</b>), és mikor kerül a Hold a Föld árnyékába (<b>holdfogyatkozás</b>)! (A méretek és távolságok nem arányosak.)</p>
   <div class="row"><label>A Hold helyzete <input type="range" min="0" max="359" value="90" data-a style="width:260px"></label></div>
   <svg viewBox="0 0 600 260" width="600" height="260" data-s></svg><div class="readout" data-out></div>`;
  const $ = s => el.querySelector(s), S = $("[data-s]");
  function draw() {
    const deg = +$("[data-a]").value, a = deg * Math.PI / 180, ex = 380, ey = 130, R = 30, r = 95, mr = 12;
    const mx = ex + Math.cos(a) * r, my = ey + Math.sin(a) * r, ink = css("--ink");
    const d = ((deg % 360) + 360) % 360, solar = Math.abs(d - 180) < 8, lunar = d < 8 || d > 352;
    let s = `<rect width="600" height="260" fill="#0d1530"/>`;
    s += `<circle cx="40" cy="130" r="70" fill="#ffd23f"/><text x="40" y="236" fill="#fff" font-size="13" text-anchor="middle">Nap</text>`;
    s += `<polygon points="${ex},${ey - R} 600,${ey - 14} 600,${ey + 14} ${ex},${ey + R}" fill="#000" opacity=".55"/>`; // a Föld árnyéka
    s += `<circle cx="${ex}" cy="${ey}" r="${r}" fill="none" stroke="#556" stroke-dasharray="4 5"/>`;
    s += `<circle cx="${ex}" cy="${ey}" r="${R}" fill="#5aa0ff"/><path d="M${ex - 10} ${ey - 16} q12 -8 22 4 q4 14 -8 20 q-16 2 -14 -24z" fill="#3f9a5a"/><text x="${ex}" y="${ey + 52}" fill="#fff" font-size="13" text-anchor="middle">Föld</text>`;
    if (solar) s += `<polygon points="${mx},${my - mr} ${ex - R + 4},${ey - 6} ${ex - R + 4},${ey + 6} ${mx},${my + mr}" fill="#000" opacity=".7"/>`; // a Hold árnyéka a Földön
    s += `<circle cx="${mx}" cy="${my}" r="${mr}" fill="${lunar ? "#b5543a" : "#d9d6cc"}"/><text x="${mx}" y="${my - 18}" fill="#fff" font-size="12" text-anchor="middle">Hold</text>`;
    S.innerHTML = s;
    $("[data-out]").innerHTML = solar ? "☀️ <b>Napfogyatkozás!</b> A Hold a Nap és a Föld közé került; a Hold árnyéka a Földre esik. Ahol az árnyék van, ott a Hold eltakarja a Napot (nappal, újholdkor)."
      : lunar ? "🌕 <b>Holdfogyatkozás!</b> A Föld a Nap és a Hold közé került; a Hold a Föld árnyékába lép, és elsötétedik (gyakran vörösesnek látszik). Ez éjjel, teliholdkor történik."
      : "Most nincs fogyatkozás: a Nap, a Föld és a Hold nem esik egy vonalba.";
  }
  $("[data-a]").oninput = draw; draw();
}
