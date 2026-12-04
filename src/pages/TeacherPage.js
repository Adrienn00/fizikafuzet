/**
 * TANÁRI FELÜLET (#tanar): haladás az órarendhez képest, diákok jóváhagyása és haladása, projekt-belépők, teszteredmények.
 * Stílus: styles/pages/teacher.css
 */
import { esc } from "../core/dom.js";
import { shortDate } from "../core/format.js";
import { session, gradeOfClass } from "../core/session.js";
import { refresh } from "../core/router.js";
import { contentService } from "../services/contentService.js";
import { studentService } from "../services/studentService.js";
import { projectService } from "../services/projectService.js";
import { quizService } from "../services/quizService.js";
import { Tabs } from "../components/ui/Tabs.js";
import { Button } from "../components/ui/Button.js";
import { Alert, Chip } from "../components/ui/Feedback.js";
import { StepDots } from "../components/ui/StepDots.js";
import { StatusBar } from "../components/lesson/StatusBar.js";
import { scheduleService, isoDate, huDate } from "../services/scheduleService.js";

/** A „Haladás” fül: osztályonként hol kellene tartani, mi maradt el, mi a következő. */
function progressTab() {
  const list = scheduleService.get().osztalyok.filter(o => gradeOfClass(o.nev) && Object.values(o.napok || {}).some(x => x > 0));
  if (!list.length) return `<section class="tsec"><h2>Haladás</h2><p>Még nincs beállítva órarend. Add meg, melyik osztálynak melyik napokon van fizikaórája – utána itt látod, hol kellene tartani, és hol van elmaradás.</p>${Button({ label: "Órarend beállítása", href: "#orarend", icon: "calendar" })}</section>`;
  return `<p class="caption">Ma: ${huDate(new Date())}. Ha megtartottál egy órát, jelöld meg (itt vagy a lecke oldalán) – így látszik, hol van elmaradás, és mikorra csúsznak a következő órák.</p>` +
    list.map(o => { const ev = gradeOfClass(o.nev), st = scheduleService.status(ev, o);
      return `<section class="tsec"><h2 class="tsec__title"><a href="#${ev}" data-pick="${ev}:${esc(o.id)}">${esc(o.nev)}</a></h2>${StatusBar(st, o, { ev, full: true })}
        <form class="row upto" data-upto="${esc(o.id)}" data-ev="${ev}"><label class="field field--inline"><span class="field__label">Itt tartunk most: az utolsó megtartott óra</span>
          <input class="field__control" type="number" min="0" max="68" name="n" value="${st && st.utolso ? st.utolso : ""}" placeholder="pl. 18" style="width:90px"></label>${Button({ label: "Beállítom", type: "submit", variant: "ghost", size: "sm", icon: "check" })}</form>
        ${st && st.elmaradt.length ? `<div class="row">${Button({ label: `A terv szerinti órákat mind megtartottam (${st.elmaradt.length})`, icon: "check", variant: "ghost", size: "sm", attrs: { "data-held-all": o.id, "data-nums": st.elmaradt.join(",") } })}</div>` : ""}</section>`; }).join("") +
    `<div class="row">${Button({ label: "Órarend módosítása", href: "#orarend", variant: "ghost", icon: "calendar" })}</div>`;
}

const state = { tab: "haladas", cls: "" };
let cache = null; // a mount-hoz: { students, entries }

const STATUS = { varakozik: ["vár", "wait"], elfogadva: ["elfogadva", "ok"], elutasitva: ["nem ment át", "bad"] };

function studentRow(s, quiz) {
  const N = projectService.stepCount(), six = gradeOfClass(s.osztaly) === "6";
  const qs = quiz.filter(q => q.student_id === s.id), avg = qs.length ? Math.round(100 * qs.reduce((a, q) => a + q.score / q.max, 0) / qs.length) : null;
  return `<li class="trow"><div class="trow__main"><strong>${esc(s.full_name)}</strong><span class="caption">${esc(s.username)} · ${qs.length} teszt${avg !== null ? ` · átlag ${avg}%` : ""}${six ? " · " + (s.topic ? esc(`${s.topic}: ${projectService.topicName(s.topic)}`) : "nincs még projekttéma") : ""}</span></div>
    ${six && N ? `<div class="trow__steps">${StepDots({ total: N, done: Math.min(s.step_unlocked - 1, N), current: s.step_unlocked })}</div>
    <div class="trow__act">${Button({ icon: "prev", variant: "ghost", size: "sm", attrs: { "data-step": s.id, "data-d": "-1", "aria-label": "Egy lépéssel vissza" } })}${Button({ icon: "next", variant: "ghost", size: "sm", attrs: { "data-step": s.id, "data-d": "1", "aria-label": "Következő lépés megnyitása" } })}</div>` : ""}</li>`;
}

export const TeacherPage = {
  async render() {
    if (!session.isTeacher()) return Alert("bad", `Ez az oldal csak a tanárnak érhető el. <a href="#belepes">Belépés</a>`);
    const [students, entries, quiz] = await Promise.all([studentService.list(), projectService.allEntries(), quizService.all()]);
    cache = { students, entries };
    const byId = Object.fromEntries(students.map(s => [s.id, s])), classes = studentService.classes(students);
    const inCls = s => s && (!state.cls || s.osztaly === state.cls);
    const pending = students.filter(s => !s.approved), waiting = entries.filter(b => b.status === "varakozik" && byId[b.student_id]);
    const filter = `<label class="field field--inline"><span class="field__label">Osztály</span><select class="field__control" data-cls><option value="">mind</option>${classes.map(c => `<option ${c === state.cls ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></label>`;
    let body = "";
    if (state.tab === "haladas") body = progressTab();
    else if (state.tab === "diakok") {
      body = filter + (pending.length ? `<section class="tsec tsec--alert"><h2>Jóváhagyásra vár (${pending.length})</h2><ul class="tlist">${pending.map(s => `<li class="trow"><div class="trow__main"><strong>${esc(s.full_name)}</strong><span class="caption">${esc(s.username)} · ${esc(s.osztaly)} · ${shortDate(s.created_at)}</span></div>
        <div class="trow__act">${Button({ label: "Jóváhagyom", icon: "check", variant: "ok", size: "sm", attrs: { "data-approve": s.id } })}${Button({ label: "Törlöm", variant: "danger", size: "sm", attrs: { "data-del": s.id } })}</div></li>`).join("")}</ul></section>` : "") +
        classes.filter(c => !state.cls || c === state.cls).map(c => `<section class="tsec"><h2>${esc(c)}</h2><ul class="tlist">${students.filter(s => s.approved && s.osztaly === c).map(s => studentRow(s, quiz)).join("") || `<li class="caption">Még nincs jóváhagyott diák.</li>`}</ul></section>`).join("");
    } else if (state.tab === "belepok") {
      body = `<section class="tsec"><h2>Beküldött belépők (${waiting.length} vár)</h2><ul class="tlist">${entries.filter(b => inCls(byId[b.student_id])).slice(0, 200).map(b => { const s = byId[b.student_id], [lab, tone] = STATUS[b.status];
        return `<li class="trow"><div class="trow__main"><strong>${esc(s.full_name)}</strong><span class="caption">${esc(s.osztaly)} · ${b.step}. belépő · ${b.variant} változat · ${shortDate(b.created_at)}</span></div>
        <div class="trow__score"><span class="score">${b.score}/${b.max}</span>${Chip(lab, tone)}</div>
        <div class="trow__act">${b.status === "varakozik" ? Button({ label: "Átment", icon: "check", variant: "ok", size: "sm", attrs: { "data-accept": b.id } }) + Button({ label: "Nem ment át", variant: "danger", size: "sm", attrs: { "data-reject": b.id } }) : ""}</div></li>`; }).join("") || `<li class="caption">Még nem érkezett belépő.</li>`}</ul></section>`;
    } else {
      body = filter + `<section class="tsec"><h2>Gyakorló tesztek eredményei</h2><ul class="tlist">${quiz.filter(q => inCls(byId[q.student_id])).slice(0, 300).map(q => `<li class="trow"><div class="trow__main"><strong>${esc(byId[q.student_id].full_name)}</strong><span class="caption">${esc(byId[q.student_id].osztaly)} · ${esc(contentService.quizTitle(q.quiz))} · ${shortDate(q.created_at)}</span></div><div class="trow__score"><span class="score">${q.score}/${q.max}</span></div></li>`).join("") || `<li class="caption">Még nincs eredmény.</li>`}</ul></section>`;
    }
    return `<div data-teacher><header class="page-head page-head--row"><div><p class="kicker">Csak a tanárnak</p><h1 class="page-head__title">Tanári felület</h1></div>
      <div class="row row--tight">${Chip(`${pending.length} új regisztráció`, pending.length ? "wait" : "plain")}${Chip(`${waiting.length} belépő vár`, waiting.length ? "wait" : "plain")}</div></header>
      ${Tabs({ items: [{ id: "haladas", label: "Haladás", icon: "calendar" }, { id: "diakok", label: "Diákok", icon: "user" }, { id: "belepok", label: "Projekt-belépők", icon: "flask" }, { id: "tesztek", label: "Tesztek", icon: "check" }], active: state.tab, variant: "pill", ariaLabel: "Tanári fülek" })}${body}</div>`;
  },

  mount(root) {
    const act = async fn => { try { await fn(); } catch (e) { root.insertAdjacentHTML("afterbegin", Alert("bad", esc(e.message))); return; } refresh(); };
    const find = id => cache.students.find(s => String(s.id) === String(id));
    const findEntry = id => cache.entries.find(b => String(b.id) === String(id));
    const page = root.querySelector("[data-teacher]"); if (!page) return;
    page.addEventListener("click", e => {
      const pk = e.target.closest("[data-pick]"); if (pk) { const [ev, id] = pk.dataset.pick.split(":"); scheduleService.pickClass(ev, id); }
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.heldN) act(() => scheduleService.setHeld(b.dataset.heldCls, +b.dataset.heldN, isoDate(new Date())));
      if (b.dataset.heldAll) act(() => scheduleService.setHeld(b.dataset.heldAll, b.dataset.nums.split(",").map(Number), isoDate(new Date())));
      if (b.dataset.tab) { state.tab = b.dataset.tab; refresh(); }
      if (b.dataset.approve) act(() => studentService.approve(b.dataset.approve));
      if (b.dataset.del) { if (b.dataset.sure) act(() => studentService.remove(b.dataset.del)); else { b.dataset.sure = "1"; b.querySelector("span").textContent = "Biztosan törlöd?"; } }
      if (b.dataset.step) act(() => projectService.setStep(find(b.dataset.step), +b.dataset.d));
      if (b.dataset.accept) { const en = findEntry(b.dataset.accept); act(() => projectService.accept(en, find(en.student_id))); }
      if (b.dataset.reject) act(() => projectService.reject(findEntry(b.dataset.reject)));
    });
    root.querySelectorAll("[data-upto]").forEach(f => f.addEventListener("submit", e => { e.preventDefault(); const n = +f.querySelector('[name="n"]').value || 0; act(() => scheduleService.setHeldUpTo(f.dataset.upto, f.dataset.ev, n)); }));
    const sel = root.querySelector("[data-cls]"); if (sel) sel.onchange = () => { state.cls = sel.value; refresh(); };
  },
};
