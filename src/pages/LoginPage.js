/**
 * BELÉPÉS ÉS REGISZTRÁCIÓ (#belepes). E-mail-cím nem kell: felhasználónév + jelszó.
 * Stílus: styles/pages/auth.css
 */
import { esc } from "../core/dom.js";
import { config } from "../core/config.js";
import { session } from "../core/session.js";
import { navigate } from "../core/router.js";
import { authService } from "../services/authService.js";
import { studentService } from "../services/studentService.js";
import { Field } from "../components/ui/Field.js";
import { Button } from "../components/ui/Button.js";
import { Alert } from "../components/ui/Feedback.js";

export const LoginPage = {
  render() {
    if (session.user) return Alert("ok", `Be vagy lépve: ${esc(session.profile ? session.profile.full_name : "")}.`);
    return `<p class="auth__intro">A Fizikafüzet használatához <b>be kell lépned</b>. Ha még nincs fiókod, <b>regisztrálj</b> – nem kell hozzá e-mail-cím.</p><div class="auth"><div class="auth__col">
      <form class="auth__card" data-form="in"><h1 class="auth__title">Belépés</h1>
        ${Field({ label: "Felhasználónév", name: "inU", autocomplete: "username", required: true, autocapitalize: "none" })}
        ${Field({ label: "Jelszó", name: "inP", type: "password", autocomplete: "current-password", required: true })}
        ${Button({ label: "Belépek", type: "submit", block: true })}<div data-msg></div>
        ${authService.isDemo() ? `<p class="caption">Próbaüzem – tanár: <b>tanar</b> / <b>fizika</b>, diák: <b>kovacs.anna</b> / <b>1234</b></p>` : ""}</form>
      <details class="auth__forgot" data-forgot><summary>Elfelejtetted a jelszavad?</summary>
        <form data-form="forgot"><p class="caption">Írd be a felhasználóneved, és találj ki egy <b>új jelszót</b>. A tanárnő jóváhagyja – utána az új jelszóval tudsz belépni. (Ha a felhasználónevedet sem tudod, kérdezd meg a tanárnőt: ő látja.)</p>
          ${Field({ label: "Felhasználónév", name: "fgU", required: true, autocapitalize: "none", autocomplete: "username" })}
          ${Field({ label: "Új jelszó", name: "fgP", type: "password", required: true, minlength: 6, autocomplete: "new-password", hint: "legalább 6 karakter" })}
          ${Field({ label: "Új jelszó még egyszer", name: "fgP2", type: "password", required: true, minlength: 6, autocomplete: "new-password" })}
          ${Button({ label: "Új jelszót kérek", type: "submit", variant: "ghost", block: true })}<div data-msg></div></form></details></div>
      <form class="auth__card auth__card--alt" data-form="up"><h2 class="auth__title">Regisztráció</h2>
        <div class="role-pick" role="radiogroup" aria-label="Fiók típusa">
          <label class="role-pick__opt"><input type="radio" name="upR" value="diak" checked><span>Diák vagyok</span></label>
          <label class="role-pick__opt"><input type="radio" name="upR" value="tanar"><span>Tanár vagyok</span></label></div>
        <p class="caption" data-role-help="diak">Nem kell e-mail-cím. Válassz felhasználónevet (pl. kovacs.anna) és egy jelszót, amit megjegyzel. A tanár hagyja jóvá a fiókodat.</p>
        <p class="caption" data-role-help="tanar" hidden>Tanári fiókhoz kell a <b>tanári kód</b> (a weboldal beállításaiban van – diák nem ismeri). A tanári fiók rögtön használható.${authService.isDemo() ? ` Próbaüzemben a kód: <b>${esc(config.tanarKod)}</b>` : ""}</p>
        ${Field({ label: "Teljes név", name: "upN", required: true, maxlength: 60, autocomplete: "name" })}
        <div data-role-field="diak">${Field({ label: "Osztály", name: "upO", options: config.osztalyok })}</div>
        <div data-role-field="tanar" hidden>${Field({ label: "Tanári kód", name: "upK", type: "password", autocomplete: "off" })}</div>
        ${Field({ label: "Felhasználónév", name: "upU", required: true, autocapitalize: "none", autocomplete: "username", hint: "3–30 karakter: kisbetű, szám, pont, kötőjel" })}
        ${Field({ label: "Jelszó", name: "upP", type: "password", required: true, minlength: 6, autocomplete: "new-password", hint: "legalább 6 karakter" })}
        ${Button({ label: "Regisztrálok", type: "submit", variant: "ink", block: true })}<div data-msg></div></form></div>`;
  },
  mount(root) {
    const val = (f, n) => f.querySelector(`[name="${n}"]`).value;
    const handle = (form, fn) => form && (form.onsubmit = async e => {
      e.preventDefault(); const msg = form.querySelector("[data-msg]"); msg.innerHTML = "";
      try { await fn(form); let vissza = ""; try { vissza = sessionStorage.getItem("belepes-utan") || ""; sessionStorage.removeItem("belepes-utan"); } catch (e) { /* nem baj */ }
        navigate(vissza && vissza !== "belepes" ? vissza : authService.homePath()); } catch (er) { msg.innerHTML = Alert("bad", esc(er.message)); }
    });
    handle(root.querySelector('[data-form="in"]'), f => authService.signIn(val(f, "inU"), val(f, "inP")));
    const fg = root.querySelector('[data-form="forgot"]');
    if (fg) fg.onsubmit = async e => {
      e.preventDefault(); const msg = fg.querySelector("[data-msg]"); msg.innerHTML = "";
      const u = val(fg, "fgU").trim().toLowerCase(), p = val(fg, "fgP");
      if (p !== val(fg, "fgP2")) { msg.innerHTML = Alert("bad", "A két jelszó nem egyezik. Írd be újra mindkettőt ugyanúgy."); return; }
      try { await studentService.requestReset(u, p); fg.reset(); fg.querySelector('[name="fgU"]').value = u;
        msg.innerHTML = Alert("ok", `Elküldted a kérést. Szólj a tanárnőnek, hogy hagyja jóvá – utána a(z) <b>${esc(u)}</b> felhasználónévvel és az <b>új jelszóval</b> lépj be.`);
      } catch (er) { msg.innerHTML = Alert("bad", esc(er.message)); }
    };
    const up = root.querySelector('[data-form="up"]');
    const isTanar = () => up.querySelector('[name="upR"]:checked').value === "tanar";
    if (up) up.querySelectorAll('[name="upR"]').forEach(r => r.addEventListener("change", () => {
      up.querySelectorAll("[data-role-help], [data-role-field]").forEach(el => { el.hidden = (el.dataset.roleHelp || el.dataset.roleField) !== (isTanar() ? "tanar" : "diak"); });
      up.querySelector('[type="submit"] span').textContent = isTanar() ? "Tanárként regisztrálok" : "Regisztrálok";
    }));
    handle(up, f => authService.signUp({ username: val(f, "upU"), password: val(f, "upP"), fullName: val(f, "upN"), osztaly: val(f, "upO"), tanar: isTanar(), kod: val(f, "upK") }));
  },
};
