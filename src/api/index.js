/**
 * A backend kiválasztása: ha a config.js-ben van Supabase-cím és -kulcs,
 * a Supabase-adaptert használjuk, különben a próbaüzemit.
 * A service-ek (src/services) mindig a `backend()` függvényen át érik el az adatokat.
 */
import { config, hasSupabase } from "../core/config.js";

let adapter = null;

export async function initBackend() {
  if (adapter) return adapter;
  if (hasSupabase()) {
    try {
      const { createSupabaseAdapter } = await import("./supabaseAdapter.js");
      adapter = await createSupabaseAdapter(config);
      return adapter;
    } catch (e) {
      console.error("A Supabase nem érhető el, próbaüzemben folytatjuk.", e);
    }
  }
  const { createDemoAdapter } = await import("./demoAdapter.js");
  adapter = createDemoAdapter();
  return adapter;
}

export function backend() {
  if (!adapter) throw new Error("A backend még nincs elindítva (initBackend).");
  return adapter;
}
