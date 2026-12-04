/**
 * PROJEKT (#projekt): VI. o. II. modul – témaválasztás, kártyák, belépők.
 * Stílus: styles/components/project.css
 */
import { esc } from "../core/dom.js";
import { session, gradeOfClass } from "../core/session.js";
import { refresh } from "../core/router.js";
import { contentService } from "../services/contentService.js";
import { projectService } from "../services/projectService.js";
import { authService } from "../services/authService.js";
import { Alert, EmptyState } from "../components/ui/Feedback.js";
import { Button } from "../components/ui/Button.js";
import { Tabs } from "../components/ui/Tabs.js";
import { StepDots } from "../components/ui/StepDots.js";
import { StepCard, LockedCard } from "../components/project/StepCard.js";
import { EntryForm, readEntryAnswers } from "../components/project/EntryForm.js";
import { Breadcrumbs } from "./parts.js";

let teacherTopic = "A";

export const ProjectPage = {
  async render() {
    const P = contentService.project(); if (!P) return EmptyState("Nincs projekt.");
    const steps = projectService.steps(), N = steps.length, topics = Object.entries(P.topics);
    const intro = `${Breadcrumbs([["", "Kezdőlap"], ["6", "VI. osztály"], [null, "Projekt"]])}
      <header class="page-head"><p class="kicker">Egyéni projekt · VI. osztály · II. modul</p><h1 class="page-head__title">Projekt: ${N} lépés</h1>
      <p class="page-head__lead">Választasz egy témát. Az első kártyát rögtön megkapod. A többihez egy rövid belépőt kell kitöltened – ha jó, és a tanárnő jóváhagyja, megnyílik a következő lépés.</p></header>
      <div class="topic-grid">${topics.map(([k, v]) => `<div class="topic"><span class="topic__k">${k}</span><strong>${esc(v[0])}</strong><span class="caption">${esc(v[1])}</span></div>`).join("")}</div>`;

    if (!session.user) return intro + Alert("info", `A projekt lépéseit belépés után látod. <a href="#belepes">Belépés vagy regisztráció</a>`);
    if (session.isTeacher()) return intro + `<h2 class="section-title">Az összes kártya témánként</h2>
      ${Tabs({ items: topics.map(([k]) => ({ id: k, label: `${k} téma` })), active: teacherTopic, variant: "pill", ariaLabel: "Témák" })}
      <div class="stack">${steps.map((s, i) => StepCard(s, teacherTopic, i)).join("")}</div>`;
    const p = session.profile;
    if (!p) return Alert("bad", "A fiókodhoz nem tartozik adatlap. Szólj a tanárnőnek.");
    if (!p.approved) return intro + Alert("info", `Szia, ${esc(p.full_name)}! A regisztrációd megérkezett. Amint a tanárnő jóváhagyja, itt látod a projektedet.`);
    if (gradeOfClass(p.osztaly) !== "6") return intro + Alert("info", "Ez a projekt a VI. osztályosoknak szól.");
    if (!p.topic) return intro + `<h2 class="section-title">Válassz témát!</h2><p>Gondold meg jól: a témát később nem lehet megváltoztatni.</p>
      <div class="row">${topics.map(([k, v]) => Button({ label: `${k}: ${v[0]}`, variant: "ghost", attrs: { "data-pick": k } })).join("")}</div>`;

    const mine = await projectService.myEntries().catch(() => []);
    const cur = Math.min(p.step_unlocked, N), done = p.step_unlocked > N, last = mine.filter(b => b.step === cur).pop();
    let box;
    if (done) box = Alert("ok", `Mind a ${N} lépés megvan! Készülj a bemutatóra.`);
    else if (last && last.status === "varakozik") box = Alert("info", `A ${cur}. belépőt beküldted (${last.score}/${last.max} pont). Várd meg a tanárnő jóváhagyását.`);
    else {
      const variant = projectService.variantFor(p, cur);
      box = (last && last.status === "elutasitva" ? Alert("bad", "Az előző próbálkozás nem sikerült. Nézd át az órai anyagot, és próbáld újra!") : "") +
        `<details class="entry-wrap" ${last ? "open" : ""}><summary>Kész vagyok a ${cur}. lépéssel – kitöltöm a belépőt</summary>${EntryForm(projectService.entry(cur, variant), cur, variant)}</details>`;
    }
    return `${Breadcrumbs([["", "Kezdőlap"], ["6", "VI. osztály"], [null, "Projekt"]])}
      <header class="page-head page-head--row"><div><p class="kicker">${esc(p.topic)} téma</p><h1 class="page-head__title">${esc(projectService.topicName(p.topic))}</h1></div>
      ${StepDots({ total: N, done: p.step_unlocked - 1, current: done ? 0 : cur, titles: steps.map(s => s.t) })}</header>
      ${box}<h2 class="section-title">A kártyáim</h2><div class="stack">${!done && cur < N ? LockedCard(cur + 1) : ""}${steps.slice(0, cur).map((s, i) => StepCard(s, p.topic, i)).reverse().join("")}</div>
      <p class="caption">Eszközök: ${P.tools}</p>`;
  },

  mount(root) {
    root.querySelectorAll("[data-pick]").forEach(b => (b.onclick = async () => { await projectService.chooseTopic(b.dataset.pick); await authService.restore(); refresh(); }));
    root.querySelectorAll(".tabs--pill [data-tab]").forEach(b => (b.onclick = () => { teacherTopic = b.dataset.tab; refresh(); }));
    const form = root.querySelector("[data-entry]");
    if (form) form.onsubmit = async e => {
      e.preventDefault();
      const msg = form.querySelector("[data-entry-msg]"), btn = form.querySelector("button[type=submit]");
      btn.disabled = true;
      try { await projectService.submitEntry(+form.dataset.step, form.dataset.variant, readEntryAnswers(form)); refresh(); }
      catch (er) { msg.textContent = er.message; btn.disabled = false; }
    };
  },
};
