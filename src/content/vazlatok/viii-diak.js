/**
 * VIII. OSZTÁLY · DIÁKVÁZLAT – ezt látják a diákok (a lecke „Vázlat” fülén), ezt írják a füzetbe.
 * A tanárnő küldi; ide kerül óránként, a TANMENET óraszámával (content/viii/tanmenet.js) kulcsolva.
 *
 * 2026-11-25: a tanárnő anyaga, „Fizika VIII. osztály – II. modul · Lediktálható vázlat · 15–30. óra”, szó szerint
 * (viii-2-vazlat.js). A diákvázlatba csak a normál szöveg, a meghatározások, ábrák és táblázatok kerülnek;
 * a „Neked – így magyarázd” részek és a dőlt megjegyzések csak a tanári vázlatban vannak.
 */
import { VAZLAT_VIII_2, ABRAK8 } from "./viii-2-vazlat.js";
import viii2 from "../viii/modul-2.js";
import { DIAK as DIAK_UJ } from "./viii-nov23.js";

/** Az ábrák: a vázlat saját rajzai + a II. modul leckéinek ábrái (melegítési görbe, elektroszkóp, kapcsolási jelek). */
export const ABRAK_VIII = Object.assign({}, ...viii2.leckek.map(L => L.abrak || {}), ABRAK8);

export const vazlat = (blokkok, tanari) => ({ szoveg: blokkok.filter(b => tanari || b.diak).map(b => b.s).join("\n\n"), abrak: ABRAK_VIII });


/** 2026-11-27: az átdolgozott tanmenet óraszámai. A nov. 25-i vázlat régi óraszáma → új óraszám
 *  (a régi 21–27. óra vázlatát a tanárnő új, nov. 23-i vázlatai váltják: viii-nov23.js). */
export const UJ_SZAM = { 15: 15, 16: 16, 17: 17, 18: 18, 19: 20, 20: 22, 28: 31, 29: 29, 30: 28 };
export const atszamoz = f => Object.fromEntries(Object.entries(VAZLAT_VIII_2).filter(([n]) => UJ_SZAM[n]).map(([n, b]) => { const v = f(b); return [UJ_SZAM[n], Object.assign({}, v, { szoveg: v.szoveg.replace(/^## \d+\. óra/m, "## " + UJ_SZAM[n] + ". óra") })]; }));

export default Object.assign(atszamoz(b => vazlat(b, false)), DIAK_UJ);
