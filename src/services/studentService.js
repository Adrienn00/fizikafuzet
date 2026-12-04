/**
 * Diákok kezelése a tanári felülethez: lista, jóváhagyás, törlés.
 */
import { backend } from "../api/index.js";

export const studentService = {
  list() { return backend().listStudents(); },
  approve(id) { return backend().updateProfile(id, { approved: true }); },
  remove(id) { return backend().deleteProfile(id); },
  /** Osztályok ábécérendben a diáklistából. */
  classes(students) { return [...new Set(students.map(s => s.osztaly))].sort((a, b) => a.localeCompare(b, "hu")); },
};
