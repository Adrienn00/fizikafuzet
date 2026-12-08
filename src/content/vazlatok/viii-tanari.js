/**
 * VIII. OSZTÁLY · TANÁRI VÁZLAT – csak a tanár látja (a lecke „Tanári vázlat” fülén).
 * A tanárnő küldi; ide kerül óránként, a TANMENET óraszámával (content/viii/tanmenet.js) kulcsolva.
 *
 * 2026-11-25: a tanárnő anyaga, „Fizika VIII. osztály – II. modul · Lediktálható vázlat · 15–30. óra”, szó szerint,
 * a „Neked – így magyarázd” részekkel és a dőlt megjegyzésekkel együtt (viii-2-vazlat.js).
 */
import { vazlat, atszamoz } from "./viii-diak.js";
import { TANARI as TANARI_UJ } from "./viii-nov23.js";

// 2026-11-27: új óraszámok; a 21., 23–27. óra a tanárnő nov. 23-i tanári óravázlata (viii-nov23.js)
export default Object.assign(atszamoz(b => vazlat(b, true)), TANARI_UJ);
