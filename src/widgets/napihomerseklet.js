/** A hőmérséklet napi változása grafikonon, évszak és tengerszint feletti magasság szerint. Tanterv (kompetenciák): a hőmérséklet napi változásának grafikonja; leolvasás adott órában; a hőmérséklet más magasságban. */
import { css, hu, sharpCanvas } from "./_helpers.js";

export default function napihomerseklet(el) {
  el.innerHTML = `<h3>Hány fok volt délután 3-kor?</h3><p class="small">A grafikon egy nap hőmérsékletét mutatja óránként. Válassz évszakot és helyet, majd húzd a csúszkát: leolvashatod a hőmérsékletet bármelyik órában.</p>
   <div class="row"><label>Évszak <select data-e><option value="nyar">nyár</option><option value="osz">ősz</option><option value="tel" selected>tél</option></select></label>
   <label>Hely <select data-h><option value="0">völgyben (500 m)</option><option value="1">hegyen (1800 m)</option></select></label></div>
   <canvas width="460" height="260" style="width:100%" data-g></canvas>
   <div class="row"><label>Óra <input type="range" min="0" max="24" step="1" value="15" data-o style="width:220px"></label><span class="readout" data-out></span></div>`;
  const $ = s => el.querySelector(s), ctx = sharpCanvas($("[data-g]"), 460, 260);
  const BASE = { nyar: [16, 29], osz: [5, 15], tel: [-7, 2] }; // [legalacsonyabb, legmagasabb] a völgyben
  const temp = (h, e, hegy) => { const [lo, hi] = BASE[e], mid = (lo + hi) / 2, amp = (hi - lo) / 2; return mid - amp * Math.cos((h - 3) / 24 * 2 * Math.PI) - hegy * 8; };
  function draw() {
    const e = $("[data-e]").value, hegy = +$("[data-h]").value, o = +$("[data-o]").value;
    const pts = Array.from({ length: 25 }, (_, h) => Math.round(temp(h, e, hegy)));
    const ymin = Math.floor(Math.min(...pts, 0) / 5) * 5 - 5, ymax = Math.ceil(Math.max(...pts, 0) / 5) * 5 + 5;
    const W = 460, H = 260, x0 = 44, y0 = 228, gw = 400, gh = 200, X = h => x0 + h / 24 * gw, Y = T => y0 - (T - ymin) / (ymax - ymin) * gh;
    ctx.clearRect(0, 0, W, H); ctx.font = "11px sans-serif"; ctx.lineWidth = 1;
    for (let T = ymin; T <= ymax; T += 5) { ctx.strokeStyle = T === 0 ? css("--ink") : css("--hair"); ctx.lineWidth = T === 0 ? 1.5 : 1; ctx.beginPath(); ctx.moveTo(x0, Y(T)); ctx.lineTo(x0 + gw, Y(T)); ctx.stroke(); ctx.fillStyle = css("--ink-2"); ctx.fillText(T, 10, Y(T) + 4); }
    for (let h = 0; h <= 24; h += 3) { ctx.fillStyle = css("--ink-2"); ctx.fillText(h, X(h) - 4, y0 + 16); }
    ctx.fillStyle = css("--ink"); ctx.fillText("t (°C)", 4, 14); ctx.fillText("óra", x0 + gw - 20, y0 + 30);
    ctx.strokeStyle = "#d92d20"; ctx.lineWidth = 3; ctx.beginPath(); pts.forEach((T, h) => (h ? ctx.lineTo(X(h), Y(T)) : ctx.moveTo(X(h), Y(T)))); ctx.stroke();
    pts.forEach((T, h) => { ctx.fillStyle = "#d92d20"; ctx.beginPath(); ctx.arc(X(h), Y(T), 2.5, 0, 7); ctx.fill(); });
    ctx.setLineDash([4, 4]); ctx.strokeStyle = css("--electric"); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X(o), y0); ctx.lineTo(X(o), Y(pts[o])); ctx.lineTo(x0, Y(pts[o])); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = css("--electric"); ctx.beginPath(); ctx.arc(X(o), Y(pts[o]), 6, 0, 7); ctx.fill();
    const max = Math.max(...pts), min = Math.min(...pts);
    $("[data-out]").innerHTML = `${o} órakor: <b>${hu(pts[o], 0)} °C</b> · napi legmagasabb ${max} °C (${pts.indexOf(max)} órakor), legalacsonyabb ${min} °C · napi ingadozás ${max - min} °C${hegy ? " · a hegyen hidegebb van!" : ""}`;
  }
  el.querySelectorAll("select,input").forEach(i => (i.oninput = draw)); draw();
}
