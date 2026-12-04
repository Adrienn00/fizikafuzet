/**
 * Az oldal fejléce: fent futó témaszalag (Plakát-stílus), logó, évfolyamok, projekt, tanári felület, belépés/kilépés.
 * Minden oldalváltás után újrarajzolódik (main.js → afterNavigate).
 * Stílus: styles/components/header.css
 */
import { esc, cx } from "../../core/dom.js";
import { session } from "../../core/session.js";
import { Icon } from "../ui/Icon.js";
import { Button } from "../ui/Button.js";

const TEMAK = ["MOZGÁS", "TEHETETLENSÉG", "TÖMEG", "SŰRŰSÉG", "ERŐ", "HŐ", "ÁRAM", "MÁGNES", "FÉNY", "HANG", "ENERGIA"];
const marquee = () => { const t = TEMAK.map(x => x + " ●").join(" "); return `<div class="marquee" aria-hidden="true"><div class="marquee__track"><span>${t}</span><span>${t}</span></div></div>`; };

export function Header({ grades, path, hasProject }) {
  const first = path.split("/")[0];
  const links = !session.user ? [] : grades.map(g => ({ id: g.id, label: g.rov, title: g.nev }))
    .concat(hasProject ? [{ id: "projekt", label: "Projekt", title: "Projekt" }] : [])
    .concat(session.isTeacher() ? [{ id: "orarend", label: "Órarend", title: "Órarend: mikor melyik óra" }] : [])
    .concat(session.isTeacher() ? [{ id: "tanar", label: "Tanári", title: "Tanári felület" }] : []);
  const u = session.user;
  return `${marquee()}<div class="header__inner wrap">
    <a class="brand" href="#" aria-label="Fizikafüzet – kezdőlap"><span class="brand__mark" aria-hidden="true"><i class="brand__dot"></i><i class="brand__sq"></i></span><span class="brand__word">FIZIKA<b>FÜZET</b></span></a>
    <nav class="header__nav" aria-label="Fő menü">${links.map(l => `<a class="${cx("header__link", first === l.id && "is-active")}" href="#${l.id}" title="${esc(l.title)}">${esc(l.label)}</a>`).join("")}</nav>
    <div class="header__user">${u
      ? `<span class="header__name">${Icon("user", { size: 16 })}${esc(u.profile ? u.profile.full_name : "")}</span>${Button({ icon: "logout", variant: "ghost", size: "sm", attrs: { "data-action": "logout", "aria-label": "Kilépés", title: "Kilépés" } })}`
      : Button({ label: "Belépés", href: "#belepes", variant: "ink", size: "sm", icon: "user" })}</div>
  </div><div class="header__ruler" aria-hidden="true"></div>`;
}
