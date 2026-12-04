/**
 * VI. osztály · a tanárnő tanmenete szerinti 39. óra:
 * „A napi és éves hőmérséklet-változás ábrázolása (kapcsolat a földrajzzal)”.
 * Forrás: a tanterv kompetenciái (a hőmérséklet napi/éves változásának grafikonja; a hőmérséklet más
 * szélességen és magasságban) és a hivatalos VI. osztályos tankönyv portfólió-feladata (Litera 2023, 72. o.).
 */
export const NAPI_HO = {
  tanterv: "Hőjelenségek – a hőmérséklet napi és éves változásának grafikonja",
  cel: ["mérési adatokból elkészíteni a hőmérséklet napi változásának grafikonját", "leolvasni a grafikonról a legmagasabb és a legalacsonyabb hőmérsékletet, a napi ingadozást", "kiszámítani az átlaghőmérsékletet"],
  szoveg: `## A hőmérséklet egy nap alatt

Ha egy napon át óránként leolvassuk a kinti hőmérőt, és az adatokat táblázatba írjuk, majd grafikonon ábrázoljuk, egy pillantással látjuk, hogyan változik a hőmérséklet:

- **hajnalban**, napkelte körül a leghidegebb;
- **kora délután** a legmelegebb;
- a legmagasabb és a legalacsonyabb érték különbsége a **napi hőingás**.

A grafikonon **vízszintesen az idő** (óra), **függőlegesen a hőmérséklet** (°C) van – ugyanúgy, mint a mozgás grafikonján az idő és a megtett út.

## A hőmérséklet egy év alatt

Ha minden hónapra kiszámítjuk az **átlaghőmérsékletet**, és ezeket ábrázoljuk, az év menetét kapjuk: nálunk a leghidegebb hónap a január, a legmelegebb a július. Az átlaghőmérséklet: a mért értékek összege osztva a mérések számával.

## Kapcsolat a földrajzzal

- **Magasabban** (a hegyen) hidegebb van, mint a völgyben.
- Az Egyenlítő közelében egész évben meleg van, a sarkok felé haladva hidegebb, és nagyobb a különbség a nyár és a tél között.

[[kiserletezo:napihomerseklet]]`,
  jegyezd: ["A hőmérséklet napi grafikonján vízszintesen az idő, függőlegesen a hőmérséklet van.", "Napi hőingás = legmagasabb − legalacsonyabb hőmérséklet.", "Átlaghőmérséklet = a mért értékek összege : a mérések száma."],
  kiserletezok: ["napihomerseklet"],
  gyakorlo: ["homerseklet-valtozas", "atlaghomerseklet"],
  kiserletek: [{
    cim: "Egy hét időjárása",
    kerdes: "Hogyan változik a levegő hőmérséklete egy nap alatt és egy héten át?",
    eszkozok: ["kültéri hőmérő (alkoholos vagy digitális)", "füzet a táblázatnak", "milliméterpapír a grafikonhoz"],
    menet: ["Egy héten át minden nap ugyanabban az időpontban – reggel, délben és este – olvasd le a kinti hőmérsékletet (árnyékban!).", "Jegyezd fel mellé az időjárást is (napos, felhős, esős, havas).", "Készíts grafikont: vízszintesen a napok (reggel–dél–este), függőlegesen a hőmérséklet °C-ban.", "Számítsd ki minden nap átlaghőmérsékletét."],
    figyeld: ["Mikor volt a leghidegebb és mikor a legmelegebb egy napon belül?", "Melyik nap volt a legnagyobb a napi ingadozás?"],
    tablazat: { fej: ["Nap", "reggel t (°C)", "délben t (°C)", "este t (°C)", "időjárás", "átlag (°C)"], sorok: 7 },
    kovetkeztetes: "A hőmérséklet egy napon belül változik: általában reggel a leghidegebb, kora délután a legmelegebb. A grafikonról egy pillantással leolvasható a változás. A hőmérőt árnyékban kell elhelyezni, különben a napsugárzás is melegíti.",
    forras: "VI. osztályos fizika tankönyv (Minisztérium, Litera 2023), 72. o. (portfólió); Tanterv: a hőmérséklet napi változásának grafikonja",
  }],
  teszt: { cim: "A hőmérséklet napi és éves változása", kerdesek: [
    ["Mikor a leghidegebb általában egy nap folyamán?", ["hajnalban, napkelte körül", "délben", "kora délután", "este 8-kor"], 0],
    ["Reggel 4 °C, délután 14 °C volt. Mennyi a napi hőingás?", ["10 °C", "18 °C", "9 °C", "4 °C"], 0],
    ["Három mérés: 6 °C, 10 °C, 14 °C. Mennyi az átlag?", ["10 °C", "30 °C", "14 °C", "8 °C"], 0],
    ["Hol hidegebb ugyanabban az időben?", ["a hegytetőn", "a völgyben", "egyformán", "nem lehet tudni"], 0],
  ] },
};
