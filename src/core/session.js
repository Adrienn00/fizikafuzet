/**
 * A bejelentkezett felhasználó állapota (egyetlen helyen tárolva).
 * A komponensek innen kérdezik le, ki van belépve; változáskor értesítést kapnak.
 */
let current = null; // { id, profile: { full_name, osztaly, role, approved, topic, step_unlocked, … } }
const listeners = new Set();

export const session = {
  get user() { return current; },
  get profile() { return current && current.profile; },
  set(user) { current = user; listeners.forEach(fn => fn(current)); },
  isTeacher() { return !!(current && current.profile && current.profile.role === "teacher"); },
  isStudent() { return !!(current && current.profile && current.profile.role === "student"); },
  subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
};

/** Osztálynévből évfolyam: "VII.B" → "7" */
export const gradeOfClass = osztaly => {
  const m = String(osztaly || "").match(/^(VIII|VII|VI)/);
  return m ? { VI: "6", VII: "7", VIII: "8" }[m[1]] : null;
};
