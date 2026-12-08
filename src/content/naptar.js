/**
 * A TANÉV NAPTÁRA – ebből számolja a weboldal az órák dátumát (services/scheduleService.js).
 * ----------------------------------------------------------------------------------------
 * 2026–2027-es tanév (OM 3194/2026), Hargita megye (a mobil vakáció márc. 1–7., a megyei tanfelügyelőség szerint).
 * - idoszakok: a tanítási modulok első és utolsó napja (a vakációk közöttük vannak)
 * - szunnapok: törvényes szünnapok a tanítási időben
 * - javaslatok: gyakori iskolai szabadnapok, amelyeket az iskola maga dönt el – a tanár egy kattintással felveheti
 * Ha új tanév jön, csak ezt a fájlt kell átírni.
 * Dátumformátum: "ÉÉÉÉ-HH-NN".
 */
export const TANEV = {
  nev: "2026–2027",
  idoszakok: [
    { modul: 1, tol: "2026-09-07", ig: "2026-10-23", utana: "Őszi vakáció: okt. 24 – nov. 1." },
    { modul: 2, tol: "2026-11-02", ig: "2026-12-22", utana: "Téli vakáció: dec. 23 – jan. 10." },
    { modul: 3, tol: "2027-01-11", ig: "2027-02-26", utana: "Mobil vakáció (Hargita megye): márc. 1–7." },
    { modul: 4, tol: "2027-03-08", ig: "2027-04-23", utana: "Tavaszi vakáció: ápr. 24 – máj. 4." },
    { modul: 5, tol: "2027-05-05", ig: "2027-06-18", utana: "Nyári vakáció: jún. 19-től." },
  ],
  szunnapok: [
    ["2026-10-05", "Az oktatás napja (szünnap)"],
    ["2026-11-30", "Szent András napja (szünnap)"],
    ["2026-12-01", "Nemzeti ünnep (szünnap)"],
    ["2027-01-24", "A fejedelemségek egyesülése (vasárnap)"],
    ["2027-06-01", "Gyermeknap (szünnap)"],
  ],
  javaslatok: [
    { tol: "2027-03-26", ig: "2027-03-26", megj: "Nagypéntek (katolikus/protestáns húsvét)" },
    { tol: "2027-03-29", ig: "2027-03-29", megj: "Húsvéthétfő (katolikus/protestáns húsvét)" },
  ],
};
