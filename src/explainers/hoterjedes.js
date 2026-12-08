/** Animált magyarázat: melegítés, hűtés, a hő terjedése – vezetés, áramlás, sugárzás (VI. o. 41. óra). Tanterv: a hőállapot megváltozása, melegítés, hűtés (a hő terjedése). */
import { C, seg, ease, lerp, text, tag, line, arrow } from "./lib.js";

export default {
  cim: "Hogyan jut el a meleg? – a hő terjedése",
  jelenetek: [
    {
      cim: "Hővezetés",
      szoveg: "A forró teába tett fémkanál nyele is felmelegszik, pedig nem ér a teához. A hő a kanál anyagában lépésről lépésre terjed: ez a hővezetés. A fémek jó hővezetők, a fa, a műanyag és a levegő rossz hővezetők.",
      ido: 9000,
      rajz: t => {
        const k = seg(t, .1, .85);
        let s = `<path d="M150 180 h160 v100 q0 20 -20 20 h-120 q-20 0 -20 -20 z" fill="#c08a52" opacity=".85" stroke="${C.ink}" stroke-width="2.5"/>`;
        for (let i = 0; i < 12; i++) { const heat = Math.max(0, Math.min(1, k * 14 - i)), x = 240 + i * 22, y = 210 - i * 11; s += `<circle cx="${x}" cy="${y}" r="9" fill="hsl(${220 - heat * 220} 80% ${55 - heat * 5}%)" stroke="${C.ink}" stroke-width="1"/>`; }
        s += arrow(270, 160, 470, 60, { color: C.red, w: 3, label: "a hő terjed", lx: -30, ly: -16, opacity: seg(t, .2, .3) });
        return s + `<rect x="80" y="240" width="40" height="60" rx="10" fill="#ff7a1f" opacity=".7"/>` + text(100, 330, "forró tea", { size: 13 }) + (t > .85 ? tag(500, 220, "a nyél is meleg lett!") : "");
      },
    },
    {
      cim: "Hőáramlás",
      szoveg: "A radiátor felmelegíti a mellette levő levegőt. A meleg levegő felszáll, a mennyezet mentén szétterül, lehűl, és lesüllyed – így körbeáramlik, és az egész szoba felmelegszik. Folyadékokban és gázokban a hő így, áramlással terjed.",
      ido: 9000,
      rajz: t => {
        let s = `<rect x="60" y="40" width="520" height="280" fill="none" stroke="${C.ink}" stroke-width="3"/><rect x="80" y="200" width="40" height="100" fill="#d9d6cc" stroke="${C.ink}" stroke-width="2"/>`;
        for (let i = 0; i < 5; i++) s += line(88 + i * 7, 205, 88 + i * 7, 295, { w: 2, color: C.soft });
        const path = u => { u = u % 1; if (u < .25) return [140, 280 - u / .25 * 210]; if (u < .5) return [140 + (u - .25) / .25 * 380, 70]; if (u < .75) return [520, 70 + (u - .5) / .25 * 210]; return [520 - (u - .75) / .25 * 380, 280]; };
        for (let i = 0; i < 10; i++) { const [x, y] = path(t * 1.5 + i / 10), warm = (t * 1.5 + i / 10) % 1 < .5; s += `<circle cx="${x}" cy="${y}" r="8" fill="${warm ? "#ff7a5a" : "#6fa8ff"}" opacity=".85"/>`; }
        return s + text(200, 120, "meleg levegő felszáll ↑", { size: 13, fill: C.red, anchor: "start" }) + text(440, 260, "hideg lesüllyed ↓", { size: 13, fill: C.blue });
      },
    },
    {
      cim: "Hősugárzás",
      szoveg: "A Nap melege a légüres világűrön át jut el hozzánk, ahol nincs anyag, ami vezetné vagy áramoltatná. Ez a hősugárzás. A tábortűz és a kályha melegét is sugárzásként érezzük az arcunkon.",
      ido: 8000,
      rajz: t => {
        let s = `<rect x="0" y="0" width="640" height="360" fill="#0d1530" opacity=".85"/><circle cx="100" cy="180" r="60" fill="#ffd23f" stroke="#ff9a1f" stroke-width="6"/>`;
        for (let i = 0; i < 7; i++) { const y = 120 + i * 20, off = ((t * 2 + i * .13) % 1) * 300; s += `<path d="M${180 + off} ${y} q10 -8 20 0 t20 0 t20 0" stroke="#ffb03f" stroke-width="3" fill="none"/>`; }
        s += `<circle cx="540" cy="180" r="45" fill="#5aa0ff" stroke="#fff" stroke-width="2"/><path d="M520 160 q15 -15 30 0 q8 15 22 8 q6 22 -16 28 q-24 0 -36 -36z" fill="#3f9a5a"/>`;
        return s + text(320, 60, "légüres tér – nincs anyag, mégis jön a meleg", { size: 15, fill: "#fff" }) + text(100, 270, "Nap", { size: 14, fill: "#fff" }) + text(540, 250, "Föld", { size: 14, fill: "#fff" });
      },
    },
  ],
  tudtad: [
    "A termosz falai között légüres tér van: így se vezetés, se áramlás nem viszi el a meleget.",
    "A téli kabát azért melegít, mert sok levegőt zár be – a levegő rossz hővezető.",
    "A fekete ruha a napon jobban felmelegszik, mint a fehér, mert több sugárzást nyel el.",
  ],
};
