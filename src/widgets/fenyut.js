/** A fény visszaverődése (tükör) és a fénytörés (levegő–víz), csak megfigyelés szinten. Tanterv: a fénynyalábok irányváltozása: visszaverődés és fénytörés (minőségileg). */
import { css } from "./_helpers.js";

export default function fenyut(el) {
  el.innerHTML = `<h3>Merre megy tovább a fény?</h3><p class="small">Válaszd ki, mire esik a fény, és forgasd a lámpát! A <b>tükörről visszaverődik</b> a fény; ha <b>levegőből vízbe</b> lép, megtörik: megváltozik az iránya.</p>
   <div class="row"><label><input type="radio" name="m" value="t" checked> tükör</label><label><input type="radio" name="m" value="v"> víz</label><label><input type="radio" name="m" value="p"> ceruza a pohárban</label>
   <label>A lámpa dőlése <input type="range" min="15" max="70" value="40" data-a></label></div>
   <svg viewBox="0 0 520 280" width="520" height="280" data-s></svg><div class="readout" data-out></div>`;
  const $ = s => el.querySelector(s), S = $("[data-s]");
  el.querySelectorAll('input[name="m"]').forEach(r => (r.name = "m" + Math.random().toString(36).slice(2, 7)));
  const mode = () => el.querySelector('input[value="t"]').checked ? "t" : el.querySelector('input[value="v"]').checked ? "v" : "p";
  function draw() {
    const m = mode(), ink = css("--ink"), ang = +$("[data-a]").value * Math.PI / 180, cx = 260, cy = 150, L = 200;
    const sx = cx - Math.sin(ang) * L, sy = cy - Math.cos(ang) * L;
    const beam = (x1, y1, x2, y2, o = 1) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ffb000" stroke-width="5" opacity="${o}"/>`;
    const lamp = `<g transform="translate(${sx} ${sy}) rotate(${-ang * 180 / Math.PI})"><rect x="-12" y="-24" width="24" height="30" rx="4" fill="#444"/></g>`;
    let s = "", txt = "";
    if (m === "t") {
      s += `<rect x="60" y="${cy}" width="400" height="10" fill="#c9d6e3" stroke="${ink}"/><line x1="60" y1="${cy}" x2="460" y2="${cy}" stroke="#8aa" stroke-width="3"/>`;
      s += beam(sx, sy, cx, cy) + beam(cx, cy, cx + Math.sin(ang) * L, cy - Math.cos(ang) * L) + lamp + `<line x1="${cx}" y1="${cy - 120}" x2="${cx}" y2="${cy}" stroke="${css("--ink-3")}" stroke-dasharray="4 4"/>`;
      txt = "A tükörre eső fény <b>visszaverődik</b>, és ugyanolyan dőléssel megy tovább a másik oldalon. Ezért látjuk magunkat a tükörben.";
    } else if (m === "v") {
      const out = Math.asin(Math.sin(ang) / 1.33);
      s += `<rect x="40" y="${cy}" width="440" height="${280 - cy}" fill="#5aa0ff" opacity=".35"/><line x1="40" y1="${cy}" x2="480" y2="${cy}" stroke="#2747ff" stroke-width="2"/><text x="470" y="${cy - 8}" text-anchor="end" font-size="13" fill="${ink}">levegő</text><text x="470" y="${cy + 22}" text-anchor="end" font-size="13" fill="${ink}">víz</text>`;
      s += beam(sx, sy, cx, cy) + beam(cx, cy, cx + Math.sin(out) * 140, cy + Math.cos(out) * 140) + beam(cx, cy, cx + Math.sin(ang) * 140, cy - Math.cos(ang) * 140, .2) + lamp;
      s += `<line x1="${cx}" y1="${cy - 120}" x2="${cx}" y2="${cy + 120}" stroke="${css("--ink-3")}" stroke-dasharray="4 4"/><line x1="${cx}" y1="${cy}" x2="${cx + Math.sin(ang) * 140}" y2="${cy + Math.cos(ang) * 140}" stroke="#ffb000" stroke-dasharray="5 5" opacity=".6"/>`;
      txt = "A vízbe lépő fény <b>megtörik</b>: az iránya megváltozik (a szaggatott vonal mutatja, merre menne, ha nem törne meg). A fény egy része a víz felszínéről vissza is verődik.";
    } else {
      s += `<path d="M180 60 v190 q0 15 15 15 h130 q15 0 15 -15 v-190" fill="none" stroke="${ink}" stroke-width="3"/><rect x="182" y="130" width="156" height="133" fill="#5aa0ff" opacity=".35"/>`;
      s += `<line x1="200" y1="40" x2="262" y2="130" stroke="#e0b84a" stroke-width="9" stroke-linecap="round"/><line x1="262" y1="130" x2="${262 + 50 + (ang - .7) * 20}" y2="250" stroke="#e0b84a" stroke-width="9" stroke-linecap="round" opacity=".85"/>`;
      txt = "A pohárba tett ceruza a víz felszínénél <b>megtörtnek</b> látszik. A ceruza nem tört el – a víz alatti részéről érkező fény megtörik, amikor a vízből a levegőbe lép.";
    }
    S.innerHTML = s; $("[data-out]").innerHTML = txt;
  }
  el.querySelectorAll("input").forEach(i => (i.oninput = draw)); draw();
}
