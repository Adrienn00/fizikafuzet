/** Sebesség-átváltó: km/h ↔ m/s, a számolás menetével. */

export default function valto(el) {
  el.innerHTML = `<h3>Sebesség-átváltó</h3><p class="small">Írj be egy értéket bármelyik mezőbe. 1 m/s = 3,6 km/h, mert 1 óra = 3600 s alatt 3600 m = 3,6 km.</p>
   <div class="row"><label>km/h <input id="vKmh" type="number" step="any" value="54" style="width:110px"></label><span>=</span><label>m/s <input id="vMs" type="number" step="any" value="15" style="width:110px"></label></div>
   <div class="readout" id="vOut"></div>`;
  const a = el.querySelector("#vKmh"), b = el.querySelector("#vMs"), out = el.querySelector("#vOut"), f = x => (+x.toFixed(3)).toLocaleString("hu-HU");
  const ex = () => { const k = +a.value; out.textContent = `${f(k)} km/h = ${f(k)} · 1000 m / 3600 s = ${f(k/3.6)} m/s`; };
  a.oninput = () => { b.value = +(a.value / 3.6).toFixed(3); ex(); }; b.oninput = () => { a.value = +(b.value * 3.6).toFixed(3); ex(); }; ex();
}
