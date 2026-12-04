/** Iránytű: a tű a Föld mágneses északi iránya felé mutat; ha mágnest közelítünk, a mágnes felé fordul. Tanterv: a Föld mágnessége, az iránytű. */
import { css } from "./_helpers.js";

export default function iranytu(el) {
  el.innerHTML = `<h3>Merre mutat az iránytű?</h3><p class="small">Kattints vagy húzd az ujjad a dobozban: oda kerül egy mágnes (piros É pólussal felénk). Figyeld, hogyan fordul el a tű! Ha a mágnest messzire viszed, a tű újra észak felé mutat.</p>
   <svg viewBox="0 0 460 300" width="460" height="300" style="touch-action:none;cursor:crosshair" data-s></svg>
   <div class="row"><button class="btn btn--sm btn--ghost" data-off>Mágnes el</button><span class="readout" data-out></span></div>`;
  const $ = s => el.querySelector(s), S = $("[data-s]");
  let mag = null, ang = -90, target = -90;
  function draw() {
    const cx = 230, cy = 150, ink = css("--ink");
    let s = `<rect x="2" y="2" width="456" height="296" fill="none" stroke="${css("--hair")}"/><text x="230" y="22" text-anchor="middle" font-size="14" font-weight="bold" fill="${ink}">É (észak)</text><text x="230" y="292" text-anchor="middle" font-size="13" fill="${css("--ink-2")}">D</text>`;
    s += `<circle cx="${cx}" cy="${cy}" r="70" fill="var(--surface)" stroke="${ink}" stroke-width="3"/>`;
    for (let i = 0; i < 36; i++) { const a = i * 10 * Math.PI / 180, r1 = i % 9 ? 64 : 58; s += `<line x1="${cx + Math.cos(a) * r1}" y1="${cy + Math.sin(a) * r1}" x2="${cx + Math.cos(a) * 68}" y2="${cy + Math.sin(a) * 68}" stroke="${ink}" stroke-width="1.5"/>`; }
    s += `<g transform="translate(${cx} ${cy}) rotate(${ang + 90})"><path d="M0 -58 L9 0 L-9 0 Z" fill="#d92d20"/><path d="M0 58 L9 0 L-9 0 Z" fill="#2747ff"/><circle r="5" fill="${ink}"/></g>`;
    if (mag) s += `<g transform="translate(${mag[0]} ${mag[1]})"><rect x="-22" y="-14" width="44" height="28" rx="3" fill="#d92d20" stroke="${ink}" stroke-width="2"/><text y="5" text-anchor="middle" font-size="13" font-weight="bold" fill="#fff">É</text></g>`;
    S.innerHTML = s;
    $("[data-out]").textContent = mag ? "A tű D (kék) vége a mágnes É pólusa felé fordul: a különböző pólusok vonzzák egymást." : "A tű piros (É) vége észak felé mutat – a Föld is egy óriási mágnes.";
  }
  function aim() {
    const cx = 230, cy = 150;
    if (mag) { const dx = mag[0] - cx, dy = mag[1] - cy, d = Math.hypot(dx, dy); if (d < 220) { target = Math.atan2(dy, dx) * 180 / Math.PI + 180; } else target = -90; } else target = -90;
    let diff = ((target - ang + 540) % 360) - 180; const step = () => { diff = ((target - ang + 540) % 360) - 180; if (Math.abs(diff) < .5) { ang = target; draw(); return; } ang += diff * .2; draw(); requestAnimationFrame(step); }; step();
  }
  const place = e => { const r = S.getBoundingClientRect(), x = (e.clientX - r.left) * 460 / r.width, y = (e.clientY - r.top) * 300 / r.height; if (Math.hypot(x - 230, y - 150) < 95) return; mag = [x, y]; aim(); };
  let down = false;
  S.addEventListener("pointerdown", e => { down = true; S.setPointerCapture(e.pointerId); place(e); });
  S.addEventListener("pointermove", e => { if (down) place(e); });
  S.addEventListener("pointerup", () => (down = false));
  $("[data-off]").onclick = () => { mag = null; aim(); };
  draw();
}
