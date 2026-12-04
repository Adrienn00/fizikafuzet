/**
 * Egyszerű, hash-alapú útválasztó (#6/19/nezd).
 * Egy útvonal: { pattern: /regex/, page, params: m => ({…}) }
 * Egy oldal (pages/*.js): { title?, render(params) → HTML vagy Promise<HTML>, mount?(root, params) }
 */
import { runCleanups } from "./lifecycle.js";

const routes = [];
let outlet = null, counter = 0, lastPath = null;
const afterHooks = [];

export function addRoute(pattern, page, params = () => ({})) { routes.push({ pattern, page, params }); }
export function afterNavigate(fn) { afterHooks.push(fn); }
/** Őr: (útvonal) → null (mehet) vagy egy másik útvonal, ahová átirányít (pl. belépés). */
let guard = null;
export function setGuard(fn) { guard = fn; }
export const currentPath = () => decodeURIComponent(location.hash.replace(/^#\/?/, ""));
export const navigate = path => { location.hash = "#" + path; };
export const refresh = () => render();

async function render() {
  const my = ++counter, path = currentPath();
  const to = guard && guard(path);
  if (to != null && to !== path) { location.replace("#" + to); return; }
  const route = routes.find(r => r.pattern.test(path)) || routes[routes.length - 1];
  const params = route.params(path.match(route.pattern) || []);
  let html;
  try { html = await route.page.render(params); }
  catch (e) { console.error(e); html = `<div class="alert alert--bad">Hiba történt: ${String(e.message).replace(/</g, "&lt;")}</div>`; }
  if (my !== counter) return; // közben máshová kattintottak
  runCleanups();
  outlet.innerHTML = html;
  try { route.page.mount && route.page.mount(outlet, params); } catch (e) { console.error(e); }
  // görgetés: új oldalra érve fel; ha csak fület váltottunk, a fülsávhoz
  const base = path.split("/").slice(0, 2).join("/");
  if (base !== lastPath) window.scrollTo(0, 0);
  lastPath = base;
  afterHooks.forEach(fn => fn(path, params));
}

export function startRouter(el) {
  outlet = el;
  window.addEventListener("hashchange", render);
  return render();
}
