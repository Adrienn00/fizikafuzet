/**
 * KEZDŐLAP (#): plakát-fejléc (kattintható FIZIKA-betűk, inga, pattogó labda)
 * és a három évfolyam egymásra csúszó, ferde plakátlapokon.
 * Stílus: styles/pages/home.css + styles/theme/plakat.css
 */
import { esc } from "../core/dom.js";
import { session, gradeOfClass } from "../core/session.js";
import { contentService } from "../services/contentService.js";
import { scheduleService, huDate } from "../services/scheduleService.js";

/** A tanár kezdőlapja: osztályonként a mai / következő óra és az elmaradás. */
function teacherToday() {
  const list = scheduleService.get().osztalyok.filter(o => gradeOfClass(o.nev) && Object.values(o.napok || {}).some(x => x > 0));
  if (!list.length) return `<section class="today"><h2>Tanári nézet</h2><p>Állítsd be az órarendet, és itt látod majd minden osztályod mai óráját és az esetleges elmaradást. <a href="#orarend">Órarend beállítása →</a></p></section>`;
  return `<section class="today"><h2>Ma, ${esc(huDate(new Date()))}</h2><ul class="today__list">${list.map(o => { const ev = gradeOfClass(o.nev), st = scheduleService.status(ev, o), nx = st && st.kovetkezo[0];
    const what = st && st.mai.length ? `ma: ${st.mai.join(", ")}. óra` : nx && nx.uj ? `következő: ${nx.n}. óra, ${huDate(nx.uj)}` : "nincs több óra";
    const lag = st ? (st.elmaradas > 0 ? `<span class="today__lag today__lag--bad">${st.elmaradas} óra elmaradás</span>` : `<span class="today__lag">rendben</span>`) : "";
    const n = st && (st.mai.find(m => !scheduleService.heldOf(o.id)[m]) || (nx && nx.n));
    return `<li><a href="#${n ? ev + "/" + n : ev}"><b>${esc(o.nev)}</b><span>${esc(what)}${nx && nx.cim && !st.mai.length ? " – " + esc(nx.cim) : ""}</span>${lag}</a></li>`; }).join("")}</ul>
    <p class="caption"><a href="#tanar">Részletes haladás →</a></p></section>`;
}

/** A FIZIKA szó betűi plakát-formákban: [betű, szín, forma]. Kattintásra megpördülnek. */
const BETUK = [["F", "red", "kor"], ["I", "blue", ""], ["Z", "sun", "harom"], ["I", "black", ""], ["K", "red", "level"], ["A", "blue", "iv"]];
const SZINEK = ["red", "sun", "blue"];

export const HomePage = {
  render() {
    const mine = session.profile ? gradeOfClass(session.profile.osztaly) : null;
    const letters = BETUK.map(([b, c, f], i) => `<span class="lt lt--${c}${f ? " lt--" + f : ""}" style="--i:${i}" data-hit aria-hidden="true">${b}</span>`).join("");
    const grades = contentService.grades().map((g, i) => {
      const p = contentService.progress(g.id);
      return `<a class="gblock gblock--${SZINEK[i % 3]}${g.id === mine ? " gblock--mine" : ""}" href="#${g.id}" style="--i:${i}">
        <span class="gblock__num">${esc(g.rov)}</span>
        <span class="gblock__body"><span class="gblock__title">${esc(g.cim)}</span><span class="gblock__desc">${esc(g.leiras)}</span>
        <span class="gblock__meta">${p.total ? `${p.total} óra · ${g.modulok.length} modul` : "készülőben"}${g.id === mine ? " · a te osztályod" : ""}</span>
        <span class="gblock__go">Belépés <span aria-hidden="true">→</span></span></span></a>`;
    }).join("");
    return `<section class="hero">
      <div class="hero__text">
        <h1 class="hero__word"><span class="sr-only">Fizika</span>${letters}</h1>
        <p class="hero__claim">ami <span>megmozdul.</span></p>
        <p class="hero__lead">Minden óra anyaga egy helyen: animált magyarázat, kipróbálható kísérlet, számolós gyakorló, teszt és feladatok – telefonon is.</p>
      </div>
      <div class="hero__toy" aria-hidden="true">
        <span class="toy__beam"></span>
        <span class="toy__pend" data-hit><i></i><b></b></span>
        <span class="toy__ball" data-hit></span><span class="toy__shadow"></span>
        <span class="toy__floor"></span>
      </div>
    </section>
    ${session.isTeacher() ? teacherToday() : ""}
    <h2 class="poster-kick">Válassz évfolyamot <span aria-hidden="true">→</span></h2>
    <section class="gstack" aria-label="Évfolyamok">${grades}</section>`;
  },
  mount(root) {
    // a betűk, az inga és a labda kattintásra megmozdulnak
    root.querySelector(".hero").addEventListener("click", e => {
      const t = e.target.closest("[data-hit]"); if (!t) return;
      t.classList.remove("is-hit"); void t.offsetWidth; t.classList.add("is-hit");
    });
  },
};
