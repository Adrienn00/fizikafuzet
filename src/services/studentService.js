/**
 * Diákok kezelése a tanári felülethez: lista, jóváhagyás, törlés.
 */
import { backend } from "../api/index.js";

export const studentService = {
  list() { return backend().listStudents(); },
  approve(id) { return backend().updateProfile(id, { approved: true }); },
  remove(id) { return backend().deleteProfile(id); },
  /** Név javítása. */
  rename(id, fullName) { return backend().updateProfile(id, { full_name: fullName }); },
  /** Áthelyezés másik osztályba. */
  move(id, osztaly) { return backend().updateProfile(id, { osztaly }); },
  /** A tanárnő új jelszót ad a diáknak. */
  setPassword(id, password) { return backend().setStudentPassword(id, password); },
  /** A diák (belépés nélkül) új jelszót kér; a tanárnő hagyja jóvá. */
  requestReset(username, password) { return backend().requestPasswordReset(username, password); },
  resetRequests() { return backend().listPasswordRequests(); },
  decideReset(id, approve) { return backend().decidePasswordRequest(id, approve); },
  /** Osztályok ábécérendben a diáklistából. */
  classes(students) { return [...new Set(students.map(s => s.osztaly))].sort((a, b) => a.localeCompare(b, "hu")); },
};
