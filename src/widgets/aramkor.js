/** Áramkör-építő: izzók soros és párhuzamos kapcsolása, kapcsoló, izzó kicsavarása. Tanterv: az egyszerű áramkör; izzók soros és párhuzamos kapcsolása (vizsgálat); kompetencia: a karácsonyfaégő-füzér működése. */
import { soros, parhuzamos } from "../drawings/aramkor.js";

export default function aramkor(el) {
  el.innerHTML = `<h3>Soros vagy párhuzamos?</h3><p class="small">Kapcsold be az áramkört, aztán „csavarj ki” egy izzót (kattints az izzó gombjára)! Mi történik a többivel soros és mi párhuzamos kapcsolásnál?</p>
   <div class="row"><label><input type="radio" name="k" value="s" checked> soros</label><label><input type="radio" name="k" value="p"> párhuzamos</label>
   <label>Izzók száma <select data-n><option>2</option><option selected>3</option></select></label><button class="btn btn--sm" data-sw>Kapcsoló: KI</button></div>
   <div class="row" data-bulbs></div><div data-s style="max-width:520px"></div><div class="readout" data-out style="min-height:3em"></div>`;
  const $ = s => el.querySelector(s);
  el.querySelectorAll('input[name="k"]').forEach(r => (r.name = "k" + Math.random().toString(36).slice(2, 7)));
  let zart = false, ki = new Set();
  function draw() {
    const par = el.querySelector('input[value="p"]').checked, n = +$("[data-n]").value, items = Array(n).fill("izzo");
    const okSor = zart && ki.size === 0, glow = items.map((_, i) => (!zart || ki.has(i) ? 0 : par ? 1 : (okSor ? (n === 2 ? .6 : .4) : 0)));
    $("[data-s]").innerHTML = (par ? parhuzamos : soros)(items, { zart, glow, kiegett: [...ki] });
    $("[data-bulbs]").innerHTML = items.map((_, i) => `<button class="btn btn--sm ${ki.has(i) ? "" : "btn--ghost"}" data-b="${i}">${i + 1}. izzó: ${ki.has(i) ? "kicsavarva" : "a helyén"}</button>`).join("");
    $("[data-bulbs]").querySelectorAll("[data-b]").forEach(b => (b.onclick = () => { const i = +b.dataset.b; ki.has(i) ? ki.delete(i) : ki.add(i); draw(); }));
    $("[data-sw]").textContent = "Kapcsoló: " + (zart ? "BE" : "KI");
    const vil = glow.filter(g => g > 0).length;
    $("[data-out]").innerHTML = !zart ? "A kapcsoló nyitva: az áramkör <b>nyitott</b>, nem folyik áram, egyik izzó sem világít."
      : par ? `Párhuzamos kapcsolás: minden izzó külön ágon van. ${ki.size ? `A kicsavart izzó ága megszakadt, de a többi <b>tovább világít</b> (${vil} izzó ég).` : "Mindegyik teljes fénnyel világít."}`
      : ki.size ? "Soros kapcsolás: egyetlen kör van. Ha egy izzót kicsavarunk, a kör megszakad – <b>mindegyik kialszik</b>. (Így működik a régi karácsonyfaégő-füzér: egy kiégett izzó miatt az egész sötét.)"
      : `Soros kapcsolás: egyetlen körben folyik az áram, az izzók <b>halványabban</b> világítanak, mint ha egyedül lennének.`;
  }
  $("[data-sw]").onclick = () => { zart = !zart; draw(); };
  $("[data-n]").onchange = () => { ki = new Set(); draw(); };
  el.querySelectorAll('input[type="radio"]').forEach(r => (r.onchange = () => { ki = new Set(); draw(); }));
  draw();
}
