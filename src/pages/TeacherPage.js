/**
 * TANÁRI FELÜLET (#tanar): haladás az órarendhez képest, diákok jóváhagyása és haladása, projekt-belépők, teszteredmények.
 * Stílus: styles/pages/teacher.css
 */
import { esc } from "../core/dom.js";
import { config } from "../core/config.js";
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

const state = { tab: "haladas", cls: "", msg: "" };
let cache = null; // a mount-hoz: { students, entries }

const STATUS = { varakozik: ["vár", "wait"], elfogadva: ["elfogadva", "ok"], elutasitva: ["nem ment át", "bad"] };

/** Időpont röviden: "ma 10:32", "tegnap 18:05", "nov. 17. 9:40". */
function when(iso) {
  if (!iso) return "";
  const d = new Date(iso), now = new Date(), t = d.toLocaleTimeString("hu-HU", { hour: "2-digit", minute: "2-digit" });
  const day = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime(), diff = Math.round((day(now) - day(d)) / 864e5);
  return (diff === 0 ? "ma" : diff === 1 ? "tegnap" : shortDate(iso)) + " " + t;
}
/** Könnyen kimondható javasolt jelszó, pl. "fizika4821". */
const suggestPw = () => "fizika" + String(Math.floor(1000 + Math.random() * 9000));
const loginInfo = s => `regisztrált: ${shortDate(s.created_at)} · ${s.last_sign_in_at ? "utoljára belépett: " + when(s.last_sign_in_at) : "még nem lépett be"}`;
const pwButton = s => Button({ label: "Új jelszó", icon: "lock", variant: "ghost", size: "sm", attrs: { "data-pw": s.id } });
const nameButton = s => Button({ icon: "pencil", variant: "ghost", size: "sm", attrs: { "data-ren": s.id, "aria-label": `${s.full_name} nevének javítása`, title: "Név javítása" } });
const delButton = s => Button({ label: "Törlöm", variant: "danger", size: "sm", attrs: { "data-del": s.id, "aria-label": `${s.full_name} fiókjának törlése` } });
/** Osztályváltó: átírás után rögtön menti. */
const classPick = s => { const list = config.osztalyok.includes(s.osztaly) ? config.osztalyok : [s.osztaly, ...config.osztalyok];
  return `<label class="clspick" title="Áthelyezés másik osztályba"><span class="sr-only">${esc(s.full_name)} osztálya</span><select class="field__control" data-move="${esc(s.id)}">${list.map(c => `<option ${c === s.osztaly ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></label>`; };

function studentRow(s, quiz) {
  const N = projectService.stepCount(), six = gradeOfClass(s.osztaly) === "6";
  const qs = quiz.filter(q => q.student_id === s.id), avg = qs.length ? Math.round(100 * qs.reduce((a, q) => a + q.score / q.max, 0) / qs.length) : null;
  return `<li class="trow" data-row="${esc(s.id)}" data-name="${esc((s.full_name + " " + s.username).toLowerCase())}"><div class="trow__main"><strong>${esc(s.full_name)}${s.kerelem ? " " + Chip("új jelszót kért", "wait") : ""}</strong><span class="caption">felhasználónév: <b>${esc(s.username)}</b> · ${loginInfo(s)}</span><span class="caption">${qs.length} teszt${avg !== null ? ` · átlag ${avg}%` : ""}${six ? " · " + (s.topic ? esc(`${s.topic}: ${projectService.topicName(s.topic)}`) : "nincs még projekttéma") : ""}</span></div>
    <div class="trow__steps">${six && N ? StepDots({ total: N, done: Math.min(s.step_unlocked - 1, N), current: s.step_unlocked }) : ""}</div>
    <div class="trow__act">${six && N ? Button({ icon: "prev", variant: "ghost", size: "sm", attrs: { "data-step": s.id, "data-d": "-1", "aria-label": "Egy lépéssel vissza" } }) + Button({ icon: "next", variant: "ghost", size: "sm", attrs: { "data-step": s.id, "data-d": "1", "aria-label": "Következő lépés megnyitása" } }) : ""}${classPick(s)}${nameButton(s)}${pwButton(s)}${delButton(s)}</div></li>`;
}

export const TeacherPage = {
  async render() {
    if (!session.isTeacher()) return Alert("bad", `Ez az oldal csak a tanárnak érhető el. <a href="#belepes">Belépés</a>`);
    const [students, entries, quiz, reqs] = await Promise.all([studentService.list(), projectService.allEntries(), quizService.all(), studentService.resetRequests().catch(() => [])]);
    cache = { students, entries };
    const msg = state.msg; state.msg = "";
    const byId = Object.fromEntries(students.map(s => [s.id, s])), classes = studentService.classes(students);
    const inCls = s => s && (!state.cls || s.osztaly === state.cls);
    const pending = students.filter(s => !s.approved), waiting = entries.filter(b => b.status === "varakozik" && byId[b.student_id]);
    const filter = `<label class="field field--inline"><span class="field__label">Osztály</span><select class="field__control" data-cls><option value="">mind</option>${classes.map(c => `<option ${c === state.cls ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></label>`;
    let body = "";
    if (state.tab === "haladas") body = progressTab();
    else if (state.tab === "diakok") {
      body = (msg ? Alert("ok", msg) : "") + `<div class="row tfind">${filter}<label class="field field--inline"><span class="field__label">Keresés</span><input class="field__control" type="search" data-find placeholder="név vagy felhasználónév"></label></div>
        <p class="caption">Itt látod, ki regisztrált és ki tudott már belépni. Ha valaki elfelejtette a jelszavát, az „Új jelszó” gombbal adhatsz neki újat – utána mondd meg neki. A diák a belépő oldalon maga is kérhet új jelszót; azt itt hagyhatod jóvá. Ha valaki rossz osztályba regisztrált, a neve melletti osztályt átállítva rögtön áthelyezed; a ceruzával a nevét javíthatod. A „Törlöm” végleg törli a fiókot (két kattintás), a felhasználónév újra szabad lesz.</p>` +
        (reqs.length ? `<section class="tsec tsec--alert"><h2>Új jelszót kérnek (${reqs.length})</h2><ul class="tlist">${reqs.map(r => `<li class="trow"><div class="trow__main"><strong>${esc(r.full_name)}</strong><span class="caption">felhasználónév: <b>${esc(r.username)}</b> · ${esc(r.osztaly)} · kérte: ${when(r.created_at)}</span><span class="caption">A diák az általa megadott új jelszóval léphet be, ha jóváhagyod.</span></div><div class="trow__steps"></div>
        <div class="trow__act">${Button({ label: "Jóváhagyom", icon: "check", variant: "ok", size: "sm", attrs: { "data-rok": r.id } })}${Button({ label: "Elutasítom", variant: "danger", size: "sm", attrs: { "data-rno": r.id } })}</div></li>`).join("")}</ul></section>` : "") +
        (pending.length ? `<section class="tsec tsec--alert"><h2>Jóváhagyásra vár (${pending.length})</h2><ul class="tlist">${pending.map(s => `<li class="trow"><div class="trow__main"><strong>${esc(s.full_name)}</strong><span class="caption">felhasználónév: <b>${esc(s.username)}</b> · ${esc(s.osztaly)} · ${loginInfo(s)}</span></div><div class="trow__steps"></div>
        <div class="trow__act">${Button({ label: "Jóváhagyom", icon: "check", variant: "ok", size: "sm", attrs: { "data-approve": s.id } })}${classPick(s)}${nameButton(s)}${pwButton(s)}${delButton(s)}</div></li>`).join("")}</ul></section>` : "") +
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
      <div class="row row--tight">${Chip(`${pending.length} új regisztráció`, pending.length ? "wait" : "plain")}${Chip(`${waiting.length} belépő vár`, waiting.length ? "wait" : "plain")}${reqs.length ? Chip(`${reqs.length} jelszó-kérés`, "wait") : ""}</div></header>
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
      if (b.dataset.del) { const s = find(b.dataset.del);
        if (b.dataset.sure) act(() => studentService.remove(b.dataset.del).then(() => { state.msg = `<strong>${esc(s ? s.full_name : "")}</strong> fiókját törölted.`; }));
        else { b.dataset.sure = "1"; b.querySelector("span").textContent = "Biztosan? Kattints újra"; setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.querySelector("span").textContent = "Törlöm"; } }, 5000); } }
      if (b.dataset.rok) act(() => studentService.decideReset(b.dataset.rok, true).then(() => { state.msg = "Jóváhagytad: a diák mostantól az általa kért új jelszóval léphet be."; }));
      if (b.dataset.rno) act(() => studentService.decideReset(b.dataset.rno, false).then(() => { state.msg = "Elutasítottad a jelszó-kérést; a régi jelszó marad."; }));
      if (b.dataset.pwCancel) { b.closest("li").remove(); return; }
      if (b.dataset.ren) {
        const li = b.closest("li"), s = find(b.dataset.ren); if (!s || (li.nextElementSibling && li.nextElementSibling.dataset.pwform)) return;
        li.insertAdjacentHTML("afterend", `<li class="trow trow--pw" data-pwform="ren"><form class="row"><label class="field field--inline"><span class="field__label">Helyes név</span>
          <input class="field__control" name="nev" required maxlength="60" autocomplete="off" value="${esc(s.full_name)}"></label>${Button({ label: "Mentés", icon: "check", variant: "ok", size: "sm", type: "submit" })}${Button({ label: "Mégse", variant: "ghost", size: "sm", attrs: { "data-pw-cancel": "1" } })}</form></li>`);
        const f = li.nextElementSibling.querySelector("form"), inp = f.querySelector("input"); inp.focus(); inp.select();
        f.addEventListener("submit", ev => { ev.preventDefault(); const nev = inp.value.trim().replace(/\s+/g, " "); if (!nev) return;
          act(() => studentService.rename(s.id, nev).then(() => { state.msg = `Név javítva: ${esc(s.full_name)} → <b>${esc(nev)}</b>.`; })); });
        return;
      }
      if (b.dataset.pw) {
        const li = b.closest("li"), s = find(b.dataset.pw); if (!s || (li.nextElementSibling && li.nextElementSibling.dataset.pwform)) return;
        li.insertAdjacentHTML("afterend", `<li class="trow trow--pw" data-pwform="${esc(s.id)}"><form class="row" data-pwf="${esc(s.id)}"><label class="field field--inline"><span class="field__label">${esc(s.full_name)} új jelszava (legalább 6 karakter)</span>
          <input class="field__control" name="pw" minlength="6" required autocomplete="off" value="${suggestPw()}"></label>${Button({ label: "Mentés", icon: "check", variant: "ok", size: "sm", type: "submit" })}${Button({ label: "Mégse", variant: "ghost", size: "sm", attrs: { "data-pw-cancel": "1" } })}</form></li>`);
        const f = li.nextElementSibling.querySelector("form"), inp = f.querySelector("input"); inp.focus(); inp.select();
        f.addEventListener("submit", ev => { ev.preventDefault(); const pw = inp.value.trim();
          if (pw.length < 6) { inp.setCustomValidity("Legalább 6 karakter legyen."); inp.reportValidity(); return; }
          act(() => studentService.setPassword(s.id, pw).then(() => { state.msg = `<strong>${esc(s.full_name)}</strong> új jelszava: <code class="pwshow">${esc(pw)}</code> – mondd meg neki (felhasználónév: <b>${esc(s.username)}</b>).`; })); });
        inp.addEventListener("input", () => inp.setCustomValidity(""));
      }
      if (b.dataset.step) act(() => projectService.setStep(find(b.dataset.step), +b.dataset.d));
      if (b.dataset.accept) { const en = findEntry(b.dataset.accept); act(() => projectService.accept(en, find(en.student_id))); }
      if (b.dataset.reject) act(() => projectService.reject(findEntry(b.dataset.reject)));
    });
    root.querySelectorAll("[data-upto]").forEach(f => f.addEventListener("submit", e => { e.preventDefault(); const n = +f.querySelector('[name="n"]').value || 0; act(() => scheduleService.setHeldUpTo(f.dataset.upto, f.dataset.ev, n)); }));
    const fi = root.querySelector("[data-find]");
    if (fi) fi.oninput = () => { const q = fi.value.trim().toLowerCase(); root.querySelectorAll("[data-row]").forEach(li => { li.hidden = !!q && !li.dataset.name.includes(q); }); };
    root.querySelectorAll("[data-move]").forEach(m => m.onchange = () => { const s = find(m.dataset.move);
      act(() => studentService.move(s.id, m.value).then(() => { state.msg = `<strong>${esc(s.full_name)}</strong> áthelyezve: ${esc(s.osztaly)} → <b>${esc(m.value)}</b>.`; })); });
    const sel = root.querySelector("[data-cls]"); if (sel) sel.onchange = () => { state.cls = sel.value; refresh(); };
  },
};
