/**
 * ÓRAREND (#orarend): a tanár beállítja, melyik osztálynak melyik napokon van fizikaórája,
 * és megadja az iskola saját szabadnapjait. A weboldal ebből számolja ki minden óra dátumát
 * (services/scheduleService.js), és megmutatja, hogyan kell haladni az anyaggal.
 * Stílus: styles/pages/schedule.css
 */
import { esc } from "../core/dom.js";
import { roman } from "../core/format.js";
import { refresh } from "../core/router.js";
import { session, gradeOfClass } from "../core/session.js";
import { scheduleService, NAPOK, huDate, parseDate } from "../services/scheduleService.js";
import { Button } from "../components/ui/Button.js";
import { Callout } from "../components/ui/Callout.js";
import { Breadcrumbs } from "./parts.js";

const OSZTALYNEVEK = ["VI.", "VII.", "VIII."].flatMap(r => ["A", "B", "C", "D", "E"].map(b => r + b));
let draft = null, savedMsg = "";
const uid = () => "o" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const fmtRange = (tol, ig) => { const a = parseDate(tol), b = parseDate(ig || tol); return tol === (ig || tol) ? huDate(a) : `${huDate(a, false)} – ${huDate(b, false)}`; };

function classRows(edit) {
  if (!draft.osztalyok.length) return `<p class="sched__empty">Még nincs osztály. ${edit ? "Vegyél fel egyet az alábbi gombbal!" : ""}</p>`;
  return `<div class="sched__table" role="table">
    <div class="sched__row sched__row--head" role="row"><span>Osztály</span>${NAPOK.map(([, n]) => `<span>${n}</span>`).join("")}<span></span></div>
    ${draft.osztalyok.map((o, i) => `<div class="sched__row" role="row" data-row="${i}">
      <span><input class="field__control sched__name" data-f="nev" value="${esc(o.nev)}" list="osztalynevek" placeholder="pl. VI.A" ${edit ? "" : "disabled"} aria-label="Osztály neve">
        ${o.nev && !gradeOfClass(o.nev) ? `<small class="sched__warn">VI., VII. vagy VIII. kezdetű legyen</small>` : ""}</span>
      ${NAPOK.map(([d, n]) => `<span><small class="sched__dl">${["", "Hé", "Ke", "Sze", "Csü", "Pé"][d]}</small><select class="field__control sched__day" data-f="nap${d}" aria-label="${n}" ${edit ? "" : "disabled"}>
        ${[0, 1, 2].map(k => `<option value="${k}" ${(+(o.napok || {})[d] || 0) === k ? "selected" : ""}>${k ? k + " óra" : "–"}</option>`).join("")}</select></span>`).join("")}
      <span>${edit ? Button({ icon: "x", variant: "ghost", size: "sm", attrs: { "data-del-class": i, "aria-label": "Osztály törlése", title: "Törlés" } }) : ""}</span>
    </div>`).join("")}</div>`;
}

function freeRows(edit) {
  const rows = draft.szabad.map((x, i) => `<div class="sched__free" data-free="${i}">
    <input class="field__control" type="date" data-f="tol" value="${esc(x.tol || "")}" aria-label="Első nap" ${edit ? "" : "disabled"}>
    <input class="field__control" type="date" data-f="ig" value="${esc(x.ig || "")}" aria-label="Utolsó nap" ${edit ? "" : "disabled"}>
    <input class="field__control" data-f="megj" value="${esc(x.megj || "")}" placeholder="pl. Iskolanap, Zöld hét" aria-label="Megjegyzés" ${edit ? "" : "disabled"}>
    ${edit ? Button({ icon: "x", variant: "ghost", size: "sm", attrs: { "data-del-free": i, "aria-label": "Törlés", title: "Törlés" } }) : ""}</div>`).join("");
  const sugg = scheduleService.tanev.javaslatok.filter(j => !draft.szabad.some(x => x.tol === j.tol));
  return (rows || `<p class="sched__empty">Nincs megadva saját szabadnap.</p>`) +
    (edit ? `<div class="row sched__adds">${Button({ label: "Szabadnap hozzáadása", icon: "plus", variant: "ghost", size: "sm", attrs: { "data-add-free": "" } })}
      ${sugg.map((j, i) => Button({ label: `${j.megj.split(" (")[0]} – ${fmtRange(j.tol, j.ig)}`, icon: "plus", variant: "ghost", size: "sm", attrs: { "data-sugg": scheduleService.tanev.javaslatok.indexOf(j) } })).join("")}</div>` : "");
}

function summary() {
  const saved = scheduleService.get();
  if (!saved.osztalyok.length) return "";
  return `<section class="sched__section"><h2>Így kell haladni – összesítés</h2>
    <p class="caption">A mentett órarend szerint. Az „alkalom” a modul idejére eső fizikaórák száma (szünnapok nélkül).</p>
    ${saved.osztalyok.map(o => {
      const ev = gradeOfClass(o.nev), p = ev && scheduleService.plan(ev, o);
      if (!p) return `<article class="sched__card"><h3>${esc(o.nev || "?")}</h3><p class="sched__warn">Ismeretlen évfolyam – az osztály neve VI., VII. vagy VIII. kezdetű legyen.</p></article>`;
      const ora = NAPOK.filter(([d]) => +(o.napok || {})[d]).map(([d, n]) => n.toLowerCase() + ((+o.napok[d]) > 1 ? ` (${o.napok[d]} óra)` : "")).join(", ");
      return `<article class="sched__card"><header><h3>${esc(o.nev)}</h3><span class="caption">${esc(ora || "nincs nap megadva")}</span>
        ${Button({ label: "Az osztály órái", href: `#${ev}`, variant: "ghost", size: "sm", icon: "next", iconRight: true, attrs: { "data-pick": ev + ":" + o.id } })}</header>
        <table class="sched__sum"><thead><tr><th>Modul</th><th>Időszak</th><th>Óra</th><th>Alkalom</th><th>Eredmény</th></tr></thead><tbody>
        ${p.modulok.map(m => { const free = m.alkalmak - m.orak - m.atcsuszott.length + m.kimaradt.length;
          const res = m.kimaradt.length ? `<span class="sched__bad">${m.kimaradt.length} óra nem fér bele → átcsúszik</span>` : m.atcsuszott.length ? `<span class="sched__mid">pótolja az előző ${m.atcsuszott.length} óráját${free > 0 ? `, ${free} tartalék` : ""}</span>` : free > 0 ? `<span class="sched__ok">+${free} tartalék óra</span>` : `<span class="sched__ok">pont kijön</span>`;
          return `<tr><td>${roman(m.n)}.</td><td>${huDate(m.tol, false)} – ${huDate(m.ig, false)}</td><td>${m.orak}</td><td>${m.alkalmak}</td><td>${res}</td></tr>`; }).join("")}
        </tbody></table>
        ${p.kimarad.length ? Callout({ type: "figyelj", title: "Nem fér bele a tanévbe", body: `<p>A(z) ${p.kimarad.join(", ")}. óra a tanév végéig nem kap időpontot. Érdemes összevonni néhány órát, vagy több órát beállítani.</p>` }) : ""}
        ${p.kihagyott.length ? `<details class="sched__skip"><summary>Elmaradó órák szünnap miatt: ${p.kihagyott.length}</summary><ul>${p.kihagyott.map(k => `<li>${huDate(k.date)} – ${esc(k.ok)}</li>`).join("")}</ul></details>` : ""}
      </article>`;
    }).join("")}</section>`;
}

export const SchedulePage = {
  title: "Órarend",
  render() {
    if (!session.isTeacher()) return `${Breadcrumbs([["", "Kezdőlap"], [null, "Órarend"]])}<div class="alert alert--bad">Az órarend a tanári felület része. <a href="#belepes">Tanári belépés</a></div>`;
    const edit = scheduleService.canEdit(), t = scheduleService.tanev;
    draft = JSON.parse(JSON.stringify(scheduleService.get()));
    return `${Breadcrumbs([["", "Kezdőlap"], [null, "Órarend"]])}
      <header class="page-head"><p class="kicker">Tanév ${esc(t.nev)}</p><h1 class="page-head__title">Órarend</h1>
      <p class="page-head__lead">Add meg, melyik osztálynak melyik napokon van fizikaórája. A weboldal a tanév naptára, a vakációk és a szünnapok alapján kiszámolja minden óra dátumát, és az évfolyam-oldalon napra pontosan mutatja, hol kellene tartani.</p></header>
      ${edit ? "" : Callout({ type: "tudd", title: "Az órarendet a tanár állítja be", body: `<p>${session.user ? "Ezt az oldalt csak megnézni tudod." : `Tanári belépés után szerkeszthető (<a href="#belepes">Belépés</a>).`} A diákok a saját osztályuk dátumait látják.</p>` })}
      <form class="sched" data-sched>
        <datalist id="osztalynevek">${OSZTALYNEVEK.map(n => `<option value="${n}">`).join("")}</datalist>
        <section class="sched__section"><h2>Osztályok és fizikaórák</h2>
          <p class="caption">Minden napra azt írd be, hány fizikaórája van aznap az osztálynak (általában heti 2 óra, két különböző napon).</p>
          <div data-classes>${classRows(edit)}</div>
          ${edit ? `<div class="row">${Button({ label: "Osztály hozzáadása", icon: "plus", variant: "ghost", size: "sm", attrs: { "data-add-class": "" } })}</div>` : ""}
        </section>
        <section class="sched__section"><h2>Az iskola saját szabadnapjai</h2>
          <p class="caption">Iskolanap, „Școala altfel”, Zöld hét, felekezeti ünnep, igazgatói szabadnap – ezeken a napokon nem lesz óra. Egy napnál a két dátum ugyanaz.</p>
          <div data-frees>${freeRows(edit)}</div>
        </section>
        <section class="sched__section"><h2>Beépítve: vakációk és törvényes szünnapok</h2>
          <ul class="sched__builtin">${t.idoszakok.map(p => `<li><b>${roman(p.modul)}. modul:</b> ${huDate(parseDate(p.tol), false)} – ${huDate(parseDate(p.ig), false)}${p.utana ? ` · <span class="caption">${esc(p.utana)}</span>` : ""}</li>`).join("")}
          ${t.szunnapok.map(([d, m]) => `<li>${huDate(parseDate(d))}: ${esc(m)}</li>`).join("")}</ul>
        </section>
        ${edit ? `<div class="row sched__save">${Button({ label: "Mentés és újraszámolás", icon: "check", type: "submit" })}<span class="caption" data-msg>${savedMsg}</span></div>` : ""}
      </form>
      ${summary()}`;
  },
  mount(root) {
    const form = root.querySelector("[data-sched]"); if (!form) return;
    const sync = () => {
      form.querySelectorAll("[data-row]").forEach(r => { const o = draft.osztalyok[+r.dataset.row]; if (!o) return;
        o.nev = r.querySelector('[data-f="nev"]').value.trim().toUpperCase().replace(/\s+/g, "");
        o.napok = {}; NAPOK.forEach(([d]) => { const v = +r.querySelector(`[data-f="nap${d}"]`).value; if (v) o.napok[d] = v; }); });
      form.querySelectorAll("[data-frees] [data-free]").forEach(r => { const x = draft.szabad[+r.dataset.free]; if (!x) return;
        x.tol = r.querySelector('[data-f="tol"]').value; x.ig = r.querySelector('[data-f="ig"]').value || x.tol; x.megj = r.querySelector('[data-f="megj"]').value.trim(); });
    };
    const redraw = () => { form.querySelector("[data-classes]").innerHTML = classRows(true); form.querySelector("[data-frees]").innerHTML = freeRows(true); };
    form.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b || b.type === "submit") return;
      if (b.hasAttribute("data-add-class")) { sync(); draft.osztalyok.push({ id: uid(), nev: "", napok: {} }); redraw(); form.querySelector(`[data-row="${draft.osztalyok.length - 1}"] input`).focus(); }
      else if (b.dataset.delClass !== undefined) { sync(); draft.osztalyok.splice(+b.dataset.delClass, 1); redraw(); }
      else if (b.hasAttribute("data-add-free")) { sync(); draft.szabad.push({ tol: "", ig: "", megj: "" }); redraw(); }
      else if (b.dataset.delFree !== undefined) { sync(); draft.szabad.splice(+b.dataset.delFree, 1); redraw(); }
      else if (b.dataset.sugg !== undefined) { sync(); draft.szabad.push(Object.assign({}, scheduleService.tanev.javaslatok[+b.dataset.sugg])); redraw(); }
    });
    form.addEventListener("submit", async e => {
      e.preventDefault(); sync();
      const msg = form.querySelector("[data-msg]");
      const bad = draft.osztalyok.find(o => !gradeOfClass(o.nev));
      if (bad) { msg.textContent = `Hibás osztálynév: „${bad.nev || "(üres)"}”. VI., VII. vagy VIII. kezdetű legyen (pl. VI.A).`; return; }
      const names = draft.osztalyok.map(o => o.nev); if (new Set(names).size !== names.length) { msg.textContent = "Két osztálynak ugyanaz a neve."; return; }
      const badFree = draft.szabad.find(x => !x.tol || (x.ig && x.ig < x.tol)); if (badFree) { msg.textContent = "Egy szabadnapnál hiányzik vagy hibás a dátum."; return; }
      try { await scheduleService.save(draft); savedMsg = "Elmentve – az órák dátumai újraszámolva."; refresh(); setTimeout(() => { savedMsg = ""; }, 0); }
      catch (er) { msg.textContent = "Nem sikerült menteni: " + er.message; }
    });
    root.querySelectorAll("[data-pick]").forEach(a => a.addEventListener("click", () => { const [ev, id] = a.dataset.pick.split(":"); scheduleService.pickClass(ev, id); }));
  },
};
