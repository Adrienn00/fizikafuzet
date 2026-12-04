/** Átlátszó, áttetsző, átlátszatlan: zseblámpa fénye különböző anyagokon át. Tanterv: átlátszó, áttetsző és átlátszatlan testek. */
import { css } from "./_helpers.js";

const ANYAG = [["ablaküveg", "átlátszó", 1, "#cfe8f7"], ["tiszta víz", "átlátszó", .95, "#a9d2ff"], ["tejüveg", "áttetsző", .45, "#eef3f7"], ["sütőpapír", "áttetsző", .4, "#f7f0dc"], ["vékony függöny", "áttetsző", .5, "#f2e8f7"],
  ["fa deszka", "átlátszatlan", 0, "#b98a52"], ["kartonpapír", "átlátszatlan", 0, "#c9a46a"], ["alumíniumfólia", "átlátszatlan", 0, "#c9ced6"], ["tégla", "átlátszatlan", 0, "#b5543a"]];

export default function atlatszosag(el) {
  el.innerHTML = `<h3>Átengedi a fényt?</h3><p class="small">A zseblámpa és a kép közé különböző anyagokat teszünk. Válassz anyagot, és figyeld: átjut-e a fény, és látszik-e mögötte a kép?</p>
   <div class="row">${ANYAG.map((a, i) => `<button class="btn btn--sm btn--ghost" data-i="${i}">${a[0]}</button>`).join("")}</div>
   <svg viewBox="0 0 520 200" width="520" height="200" data-s></svg><div class="readout" data-out></div>`;
  const $ = s => el.querySelector(s), S = $("[data-s]"); let cur = 0;
  function draw() {
    const [nev, tipus, at, col] = ANYAG[cur], ink = css("--ink");
    const beam = `<polygon points="90,85 250,60 250,140 90,115" fill="#ffe680" opacity=".75"/>` + (at > 0 ? `<polygon points="270,60 440,40 440,160 270,140" fill="#ffe680" opacity="${.75 * at}"/>` : "");
    const star = `<g transform="translate(470 100)" opacity="${tipus === "átlátszó" ? 1 : tipus === "áttetsző" ? .35 : 0}" ${tipus === "áttetsző" ? 'filter="url(#blur)"' : ""}><path d="M0 -26 L7 -8 L26 -8 L11 4 L17 24 L0 12 L-17 24 L-11 4 L-26 -8 L-7 -8 Z" fill="#d92d20"/></g>`;
    S.innerHTML = `<defs><filter id="blur"><feGaussianBlur stdDeviation="4"/></filter></defs><rect x="20" y="80" width="70" height="40" rx="6" fill="#444"/><rect x="85" y="78" width="10" height="44" fill="#888"/>` + beam +
      `<rect x="250" y="50" width="20" height="100" fill="${col}" stroke="${ink}" stroke-width="2" opacity="${at > .9 ? .6 : 1}"/><text x="260" y="175" text-anchor="middle" font-size="13" fill="${ink}">${nev}</text>` +
      `<rect x="445" y="55" width="50" height="90" fill="#fff" stroke="${ink}"/>` + star;
    $("[data-out]").innerHTML = `A(z) ${nev} <b>${tipus}</b>: ` + (tipus === "átlátszó" ? "átengedi a fényt, és élesen látjuk mögötte a tárgyat." : tipus === "áttetsző" ? "átengedi a fény egy részét, de a mögötte levő tárgyat csak homályosan (vagy egyáltalán nem) látjuk." : "nem engedi át a fényt – mögötte sötét van, árnyék keletkezik.");
    el.querySelectorAll("[data-i]").forEach(b => b.classList.toggle("btn--ghost", +b.dataset.i !== cur));
  }
  el.querySelectorAll("[data-i]").forEach(b => (b.onclick = () => { cur = +b.dataset.i; draw(); }));
  draw();
}
