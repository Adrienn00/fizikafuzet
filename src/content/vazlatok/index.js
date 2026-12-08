/**
 * VÁZLATOK – a tanárnő óravázlatai, két külön változatban:
 *   TANARI: a tanári vázlat (az óra menete, megjegyzések) – csak a belépett tanár látja.
 *   DIAK:   a diákvázlat (a füzetbe kerülő vázlat) – ezt látják a diákok a lecke „Vázlat” fülén.
 * Kulcs: "évfolyam/óraszám", pl. "6/12". A tartalom a vi-/vii-/viii- fájlokban van.
 */
import viT from "./vi-tanari.js";
import viD from "./vi-diak.js";
import viiT from "./vii-tanari.js";
import viiD from "./vii-diak.js";
import viiiT from "./viii-tanari.js";
import viiiD from "./viii-diak.js";

const keyed = (ev, obj) => Object.fromEntries(Object.entries(obj).map(([n, v]) => [ev + "/" + n, v]));
export const TANARI = Object.assign({}, keyed("6", viT), keyed("7", viiT), keyed("8", viiiT));
export const DIAK = Object.assign({}, keyed("6", viD), keyed("7", viiD), keyed("8", viiiD));
