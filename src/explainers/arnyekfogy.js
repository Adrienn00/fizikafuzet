/** Animált magyarázat: árnyék, félárnyék, nap- és holdfogyatkozás (VI. o. 59. óra). Tanterv: az árnyék; a fogyatkozások. */
import { C, seg, ease, lerp, text, tag } from "./lib.js";

export default {
  cim: "Miért sötétedik el nappal? – árnyék és fogyatkozás",
  jelenetek: [
    {
      cim: "Az árnyék",
      szoveg: "Mivel a fény egyenes vonalban terjed, nem tud „befordulni” egy átlátszatlan tárgy mögé. A tárgy mögött árnyék keletkezik. Ha a fényforrás nagy, az árnyék szélén félárnyék is van: oda a fényforrásnak csak egy része világít.",
      ido: 9000,
      rajz: t => {
        const big = t > .5, half = big ? 25 : 0, xs = 70, xo = 280, xsc = 560, yt = 140, yb = 200, k = (xsc - xs) / (xo - xs), pr = (S, y) => S + (y - S) * k;
        const s1 = 170 - half, s2 = 170 + half, uT = Math.max(pr(s1, yt), pr(s2, yt)), uB = Math.min(pr(s1, yb), pr(s2, yb)), pT = Math.min(pr(s1, yt), pr(s2, yt)), pB = Math.max(pr(s1, yb), pr(s2, yb));
        return `<rect x="${xsc}" y="20" width="16" height="320" fill="#f2f2f2" stroke="#111"/><rect x="${xsc}" y="${pT}" width="16" height="${pB - pT}" fill="#9aa0aa"/><rect x="${xsc}" y="${uT}" width="16" height="${uB - uT}" fill="#222"/>` +
          `<polygon points="${xo},${yt} ${xsc},${uT} ${xsc},${uB} ${xo},${yb}" fill="#000" opacity=".12"/>` +
          (big ? `<rect x="${xs - 8}" y="${s1}" width="16" height="${2 * half}" rx="6" fill="#ffd23f"/>` : `<circle cx="${xs}" cy="170" r="9" fill="#ffd23f"/>`) + `<rect x="${xo - 8}" y="${yt}" width="16" height="${yb - yt}" fill="#5a6b8c"/>` +
          tag(470, 60, big ? "nagy fényforrás: árnyék + félárnyék" : "kicsi fényforrás: éles árnyék", { size: 13 });
      },
    },
    {
      cim: "Napfogyatkozás",
      szoveg: "Néha a Hold pontosan a Nap és a Föld közé kerül. Ilyenkor a Hold árnyéka a Földre esik: ahol az árnyék van, ott nappal a Hold eltakarja a Napot – ez a napfogyatkozás. Csak újholdkor fordulhat elő.",
      ido: 9000,
      rajz: t => {
        const mx = lerp(220, 420, ease(seg(t, .05, .9))), cover = Math.max(0, 1 - Math.abs(mx - 320) / 50);
        return `<rect width="640" height="360" fill="${cover > .8 ? "#1a1f33" : "#7fb2ff"}"/><circle cx="320" cy="150" r="60" fill="#ffd23f"/>${cover > .8 ? `<circle cx="320" cy="150" r="78" fill="none" stroke="#fff6a0" stroke-width="6" opacity=".6"/>` : ""}
          <circle cx="${mx}" cy="150" r="61" fill="#222"/><rect x="0" y="300" width="640" height="60" fill="#3f6b3a"/>` + (cover > .8 ? tag(320, 260, "teljes napfogyatkozás!", { bg: "var(--vector-soft)" }) : "");
      },
    },
    {
      cim: "Holdfogyatkozás",
      szoveg: "Máskor a Föld kerül a Nap és a Hold közé. A Hold ilyenkor a Föld árnyékába lép, és elsötétedik – gyakran vörösesnek látszik. Ez a holdfogyatkozás; csak teliholdkor, éjszaka láthatjuk.",
      ido: 9000,
      rajz: t => {
        const mx = lerp(380, 600, ease(seg(t, .05, .9))), inShadow = mx > 470 && mx < 590;
        return `<rect width="640" height="360" fill="#0d1530"/><circle cx="40" cy="180" r="70" fill="#ffd23f"/><circle cx="300" cy="180" r="45" fill="#5aa0ff"/><polygon points="300,135 640,160 640,200 300,225" fill="#000" opacity=".6"/>
          <circle cx="${mx}" cy="180" r="16" fill="${inShadow ? "#a0412a" : "#d9d6cc"}"/>` + text(40, 285, "Nap", { size: 14, fill: "#fff" }) + text(300, 260, "Föld", { size: 14, fill: "#fff" }) +
          (inShadow ? tag(520, 90, "a Hold a Föld árnyékában") : "");
      },
    },
  ],
  tudtad: [
    "A Nap kb. 400-szor nagyobb, mint a Hold, de kb. 400-szor messzebb is van – ezért látjuk őket nagyjából egyforma méretűnek, és ezért tudja a Hold pont eltakarni a Napot.",
    "Napfogyatkozást SOHA ne nézz szabad szemmel vagy napszemüvegben – csak külön erre készült szűrővel!",
    "A holdfogyatkozást bárki nyugodtan nézheti szabad szemmel.",
  ],
};
