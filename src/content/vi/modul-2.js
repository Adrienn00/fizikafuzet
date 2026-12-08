/**
 * VI. osztály · II. modul – Mozgás és nyugalom · Tehetetlenség · Tömeg, sűrűség · Kölcsönhatás
 * ------------------------------------------------------------------------------------------
 * Alap: a tanárnő régi Fizikafüzetének szövege. Kiegészítve a hivatalos VI. osztályos tankönyv
 * (a Nevelési Minisztérium tulajdona; Garabet–Constantineanu–Alexandru, Litera 2023, magyar kiadás)
 * és a tanterv (OM 3393/2017) alapján – saját megfogalmazásban. Lásd docs/12-tanterv.md.
 *
 * Lecke-mezők: lásd docs/07-tananyag-szerkesztese.md. A szöveg jelölőnyelve (szoveg) ugyanott.
 * Ebben a fájlban: a leckék adatai (fülek, feladatok, teszt, ábrák), a kvízek, a feladatlap és a projekt.
 * A leckék SZÖVEGE, céljai és KÍSÉRLETEI: modul-2-leckek.js (a Kísérlet fülön jelennek meg).
 */
import SZOVEGEK from "./modul-2-leckek.js";

const modul = {
  ev: "6",
  modul: 2,
  leckek: [
  {
    n: 15,
    cim: "Test, mozgó test, viszonyítási test, vonatkoztatási rendszer",
    het: "8. hét · nov. 2–6",
    magyarazat: "viszonyitas",
    kiserletezok: ["koord"],
    gyakorlo: [],
    teszt: "6/15-16",
    feladatlapSzamok: [1,2,4],
    csillag: [],
    feladatMegj: "1., 2., 4.",
    abrak: {
      abra1: `<svg width="221.10236220472444" height="147.40157480314963" preserveAspectRatio="xMinYMin meet" viewBox="0 0 221 147" xmlns="http://www.w3.org/2000/svg" version="1.0" fill-rule="evenodd" xmlns:xlink="http://www.w3.org/1999/xlink">
	
	<desc>...</desc>
	<clipPath id="clip">
		<rect x="0" y="0" width="221.10236220472444" height="147.40157480314963"/>
	</clipPath>
	<g id="group" transform="scale(1,-1) translate(0,-147)" style="clip-path: url(#clip)">
		<g transform="">
			<path d="M 31.181102,25.511811 L 31.181102,130.393701 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 58.582677,25.511811 L 58.582677,130.393701 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 85.984252,25.511811 L 85.984252,130.393701 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 113.385827,25.511811 L 113.385827,130.393701 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 140.787402,25.511811 L 140.787402,130.393701 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 168.188976,25.511811 L 168.188976,130.393701 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 195.590551,25.511811 L 195.590551,130.393701 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 31.181102,25.511811 L 195.590551,25.511811 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 31.181102,51.732283 L 195.590551,51.732283 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 31.181102,77.952756 L 195.590551,77.952756 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 31.181102,104.173228 L 195.590551,104.173228 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 31.181102,130.393701 L 195.590551,130.393701 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 31.181102,25.511811 L 209.76378,25.511811 Z" style="stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1;"/>
			<path d="M 31.181102,25.511811 L 31.181102,141.732283 Z" style="stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1;"/>
			<polygon points="209.7638 25.51181, 204.0945 28.34646, 204.0945 22.67717" style="stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1; fill: rgb(0%,0%,0%); fill-rule: evenodd;"/>
			<polygon points="31.1811 141.7323, 28.34646 136.063, 34.01575 136.063" style="stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1; fill: rgb(0%,0%,0%); fill-rule: evenodd;"/>
			<text x="198.42519685039375" y="28.01181102362205" style="font-family: DVB; font-size: 7.5px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,56) scale(1,-1)">x (cm)</text>
			<text x="36.85039370078741" y="137.48031496062995" style="font-family: DVB; font-size: 7.5px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,274) scale(1,-1)">y (cm)</text>
			<text x="29.181102362204726" y="17.01181102362205" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,34) scale(1,-1)">0</text>
			<text x="56.58267716535434" y="17.01181102362205" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,34) scale(1,-1)">1</text>
			<text x="83.98425196850394" y="17.01181102362205" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,34) scale(1,-1)">2</text>
			<text x="111.38582677165356" y="17.01181102362205" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,34) scale(1,-1)">3</text>
			<text x="138.78740157480317" y="17.01181102362205" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,34) scale(1,-1)">4</text>
			<text x="166.18897637795277" y="17.01181102362205" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,34) scale(1,-1)">5</text>
			<text x="193.5905511811024" y="17.01181102362205" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,34) scale(1,-1)">6</text>
			<text x="25.181102362204726" y="49.43228346456694" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,98) scale(1,-1)">1</text>
			<text x="25.181102362204726" y="75.65275590551182" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,151) scale(1,-1)">2</text>
			<text x="25.181102362204726" y="101.87322834645671" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,203) scale(1,-1)">3</text>
			<text x="25.181102362204726" y="128.0937007874016" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,256) scale(1,-1)">4</text>
			<circle cx="113.38582677165356" cy="77.95275590551182" r="1.6" style="stroke: rgb(75%,31%,30%); stroke-linecap: butt; stroke-width: 1; fill: rgb(75%,31%,30%); fill-rule: evenodd;"/>
			<text x="115.88582677165356" y="80.45275590551182" style="font-family: DVB; font-size: 7.5px;fill: rgb(75%,31%,30%); stroke:none;" transform="translate(0,160) scale(1,-1)">P(3, 2)</text>
			<path d="M 113.385827,25.511811 L 113.385827,77.952756 Z" style="stroke: rgb(75%,31%,30%); stroke-linecap: butt; stroke-width: 0.7; stroke-dasharray: 2, 2;"/>
			<path d="M 31.181102,77.952756 L 113.385827,77.952756 Z" style="stroke: rgb(75%,31%,30%); stroke-linecap: butt; stroke-width: 0.7; stroke-dasharray: 2, 2;"/>
		</g>
	</g>
</svg>
`,
    },
  },
  {
    n: 16,
    cim: "A mozgás és a nyugalom viszonylagossága. A pálya",
    het: "8. hét · nov. 2–6",
    magyarazat: "viszonyitas",
    kiserletezok: ["koord"],
    gyakorlo: [],
    teszt: "6/15-16",
    feladatlapSzamok: [3,5],
    csillag: [],
    feladatMegj: "3., 5.",
    abrak: {
      abra1: `<svg width="328.3204983992386" height="57.93891148221858" preserveAspectRatio="xMinYMin meet" viewBox="0 0 328 57" xmlns="http://www.w3.org/2000/svg" version="1.0" fill-rule="evenodd" xmlns:xlink="http://www.w3.org/1999/xlink">
	
	<desc>...</desc>
	<clipPath id="clip">
		<rect x="0" y="0" width="328.3204983992386" height="57.93891148221858"/>
	</clipPath>
	<g id="group" transform="scale(1,-1) translate(0,-57)" style="clip-path: url(#clip)">
		<g transform="">
			<path d="M 9.656485,28.969456 L 135.190793,28.969456 Z" style="stroke: rgb(12%,30%,47%); stroke-linecap: butt; stroke-width: 2;"/>
			<circle cx="9.656485247036429" cy="28.96945574110929" r="2.5" style="stroke: rgb(75%,31%,30%); stroke-linecap: butt; stroke-width: 1; fill: rgb(75%,31%,30%); fill-rule: evenodd;"/>
			<text x="38.625940988145715" y="7.725188197629143" style="font-family: DV; font-size: 8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,15) scale(1,-1)">egyenes vonalú pálya</text>
			<polyline points="183.4732 7.725188, 186.853 11.86782, 190.2328 15.79801, 193.6125 19.51576, 196.9923 23.02106, 200.3721 26.31392, 203.7518 29.39434, 207.1316 32.26232, 210.5114 34.91785, 213.8911 37.36094, 217.2709 39.59159, 220.6507 41.60979, 224.0305 43.41556, 227.4102 45.00888, 230.79 46.38976, 234.1698 47.55819, 237.5495 48.51418, 240.9293 49.25773, 244.3091 49.78884, 247.6888 50.1075, 251.0686 50.21372, 254.4484 50.1075, 257.8282 49.78884, 261.2079 49.25773, 264.5877 48.51418, 267.9675 47.55819, 271.3472 46.38976, 274.727 45.00888, 278.1068 43.41556, 281.4865 41.60979, 284.8663 39.59159, 288.2461 37.36094, 291.6259 34.91785, 295.0056 32.26232, 298.3854 29.39434, 301.7652 26.31392, 305.1449 23.02106, 308.5247 19.51576, 311.9045 15.79801, 315.2842 11.86782, 318.664 7.725188" style="stroke: rgb(12%,30%,47%); stroke-linecap: butt; stroke-width: 2; fill: None; fill-rule: evenodd;"/>
			<circle cx="183.47321969369216" cy="7.725188197629143" r="2.5" style="stroke: rgb(75%,31%,30%); stroke-linecap: butt; stroke-width: 1; fill: rgb(75%,31%,30%); fill-rule: evenodd;"/>
			<text x="289.6945574110929" y="3.8625940988145717" style="font-family: DV; font-size: 8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,7) scale(1,-1)">görbe vonalú pálya</text>
		</g>
	</g>
</svg>
`,
    },
  },
  {
    n: 17,
    cim: "A megtett távolság és a mozgás időtartama",
    het: "9. hét · nov. 9–13",
    magyarazat: "sebesseg",
    kiserletezok: ["valto"],
    gyakorlo: ["ido-atvaltas","hossz-atvaltas"],
    teszt: "6/17-18",
    feladatlapSzamok: [9,56],
    csillag: [],
    feladatMegj: "9. – most csak az időtartamot és a távolságot váltsátok át, a sebességet a következő órán számoljátok ki",
  },
  {
    n: 18,
    cim: "Az átlagsebesség",
    het: "9. hét · nov. 9–13",
    magyarazat: "sebesseg",
    kiserletezok: ["valto"],
    gyakorlo: ["atlagsebesseg","kmh-ms"],
    teszt: "6/17-18",
    feladatlapSzamok: [6,7,8,9,33,34,36,37],
    csillag: [],
    feladatMegj: "6., 7., 8., 9. befejezése",
  },
  {
    n: 19,
    cim: "Az egyenes vonalú egyenletes mozgás",
    het: "10. hét · nov. 16–20",
    magyarazat: "egyenletes",
    kiserletezok: ["mozgas"],
    gyakorlo: ["ut","sebesseg"],
    teszt: "6/19-22",
    feladatlapSzamok: [10,11,35],
    csillag: [12],
    feladatMegj: "10., 11. (gyorsabbaknak: ★12.)",
  },
  {
    n: 20,
    cim: "A mozgás grafikus ábrázolása",
    het: "10. hét · nov. 16–20",
    magyarazat: "egyenletes",
    kiserletezok: ["mozgas"],
    gyakorlo: ["ut"],
    teszt: "6/19-22",
    feladatlapSzamok: [13,14,38,40],
    csillag: [],
    feladatMegj: "13., 14.",
    abrak: {
      abra1: `<svg width="243.77952755905514" height="164.40944881889766" preserveAspectRatio="xMinYMin meet" viewBox="0 0 243 164" xmlns="http://www.w3.org/2000/svg" version="1.0" fill-rule="evenodd" xmlns:xlink="http://www.w3.org/1999/xlink">
	
	<desc>...</desc>
	<clipPath id="clip">
		<rect x="0" y="0" width="243.77952755905514" height="164.40944881889766"/>
	</clipPath>
	<g id="group" transform="scale(1,-1) translate(0,-164)" style="clip-path: url(#clip)">
		<g transform="">
			<path d="M 31.181102,25.511811 L 31.181102,147.401575 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 54.566929,25.511811 L 54.566929,147.401575 Z" style="stroke: rgb(86%,89%,93%); stroke-linecap: butt; stroke-width: 0.35;"/>
			<path d="M 77.952756,25.511811 L 77.952756,147.401575 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 101.338583,25.511811 L 101.338583,147.401575 Z" style="stroke: rgb(86%,89%,93%); stroke-linecap: butt; stroke-width: 0.35;"/>
			<path d="M 124.724409,25.511811 L 124.724409,147.401575 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 148.110236,25.511811 L 148.110236,147.401575 Z" style="stroke: rgb(86%,89%,93%); stroke-linecap: butt; stroke-width: 0.35;"/>
			<path d="M 171.496063,25.511811 L 171.496063,147.401575 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 194.88189,25.511811 L 194.88189,147.401575 Z" style="stroke: rgb(86%,89%,93%); stroke-linecap: butt; stroke-width: 0.35;"/>
			<path d="M 218.267717,25.511811 L 218.267717,147.401575 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 31.181102,25.511811 L 218.267717,25.511811 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 31.181102,40.748031 L 218.267717,40.748031 Z" style="stroke: rgb(86%,89%,93%); stroke-linecap: butt; stroke-width: 0.35;"/>
			<path d="M 31.181102,55.984252 L 218.267717,55.984252 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 31.181102,71.220472 L 218.267717,71.220472 Z" style="stroke: rgb(86%,89%,93%); stroke-linecap: butt; stroke-width: 0.35;"/>
			<path d="M 31.181102,86.456693 L 218.267717,86.456693 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 31.181102,101.692913 L 218.267717,101.692913 Z" style="stroke: rgb(86%,89%,93%); stroke-linecap: butt; stroke-width: 0.35;"/>
			<path d="M 31.181102,116.929134 L 218.267717,116.929134 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 31.181102,132.165354 L 218.267717,132.165354 Z" style="stroke: rgb(86%,89%,93%); stroke-linecap: butt; stroke-width: 0.35;"/>
			<path d="M 31.181102,147.401575 L 218.267717,147.401575 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 31.181102,25.511811 L 232.440945,25.511811 Z" style="stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1;"/>
			<path d="M 31.181102,25.511811 L 31.181102,158.740157 Z" style="stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1;"/>
			<polygon points="232.4409 25.51181, 226.7717 28.34646, 226.7717 22.67717" style="stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1; fill: rgb(0%,0%,0%); fill-rule: evenodd;"/>
			<polygon points="31.1811 158.7402, 28.34646 153.0709, 34.01575 153.0709" style="stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1; fill: rgb(0%,0%,0%); fill-rule: evenodd;"/>
			<text x="221.10236220472447" y="28.01181102362205" style="font-family: DVB; font-size: 7.5px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,56) scale(1,-1)">t (s)</text>
			<text x="36.85039370078741" y="154.48818897637798" style="font-family: DVB; font-size: 7.5px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,308) scale(1,-1)">d (m)</text>
			<text x="29.181102362204726" y="17.01181102362205" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,34) scale(1,-1)">0</text>
			<text x="75.95275590551182" y="17.01181102362205" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,34) scale(1,-1)">1</text>
			<text x="122.72440944881892" y="17.01181102362205" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,34) scale(1,-1)">2</text>
			<text x="169.49606299212604" y="17.01181102362205" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,34) scale(1,-1)">3</text>
			<text x="216.26771653543312" y="17.01181102362205" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,34) scale(1,-1)">4</text>
			<text x="25.181102362204726" y="53.68425196850395" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,107) scale(1,-1)">5</text>
			<text x="21.181102362204726" y="84.15669291338584" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,168) scale(1,-1)">10</text>
			<text x="21.181102362204726" y="114.62913385826774" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,229) scale(1,-1)">15</text>
			<text x="21.181102362204726" y="145.10157480314962" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,290) scale(1,-1)">20</text>
			<polyline points="31.1811 25.51181, 218.2677 147.4016" style="stroke: rgb(12%,30%,47%); stroke-linecap: butt; stroke-width: 1.6; fill: None; fill-rule: evenodd;"/>
			<text x="220.26771653543312" y="149.40157480314963" style="font-family: DVB; font-size: 8px;fill: rgb(12%,30%,47%); stroke:none;" transform="translate(0,298) scale(1,-1)">v = 5 m/s</text>
			<circle cx="77.95275590551182" cy="55.98425196850395" r="1.6" style="stroke: rgb(75%,31%,30%); stroke-linecap: butt; stroke-width: 1; fill: rgb(75%,31%,30%); fill-rule: evenodd;"/>
			<circle cx="124.72440944881892" cy="86.45669291338584" r="1.6" style="stroke: rgb(75%,31%,30%); stroke-linecap: butt; stroke-width: 1; fill: rgb(75%,31%,30%); fill-rule: evenodd;"/>
			<circle cx="171.49606299212604" cy="116.92913385826773" r="1.6" style="stroke: rgb(75%,31%,30%); stroke-linecap: butt; stroke-width: 1; fill: rgb(75%,31%,30%); fill-rule: evenodd;"/>
			<circle cx="218.26771653543312" cy="147.40157480314963" r="1.6" style="stroke: rgb(75%,31%,30%); stroke-linecap: butt; stroke-width: 1; fill: rgb(75%,31%,30%); fill-rule: evenodd;"/>
		</g>
	</g>
</svg>
`,
    },
  },
  {
    n: 21,
    cim: "Feladatmegoldás: sebesség, grafikonok",
    het: "11. hét · nov. 23–27",
    magyarazat: "egyenletes",
    kiserletezok: ["mozgas"],
    gyakorlo: ["sebesseg","ido-mozgas","kmh-ms"],
    teszt: "6/19-22",
    feladatlapSzamok: [15,16,39,55],
    csillag: [],
    feladatMegj: "15., 16.",
    abrak: {
      abra1: `<svg width="255.1181102362205" height="164.40944881889766" preserveAspectRatio="xMinYMin meet" viewBox="0 0 255 164" xmlns="http://www.w3.org/2000/svg" version="1.0" fill-rule="evenodd" xmlns:xlink="http://www.w3.org/1999/xlink">
	
	<desc>...</desc>
	<clipPath id="clip">
		<rect x="0" y="0" width="255.1181102362205" height="164.40944881889766"/>
	</clipPath>
	<g id="group" transform="scale(1,-1) translate(0,-164)" style="clip-path: url(#clip)">
		<g transform="">
			<path d="M 31.181102,25.511811 L 31.181102,147.401575 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 43.582677,25.511811 L 43.582677,147.401575 Z" style="stroke: rgb(86%,89%,93%); stroke-linecap: butt; stroke-width: 0.35;"/>
			<path d="M 55.984252,25.511811 L 55.984252,147.401575 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 68.385827,25.511811 L 68.385827,147.401575 Z" style="stroke: rgb(86%,89%,93%); stroke-linecap: butt; stroke-width: 0.35;"/>
			<path d="M 80.787402,25.511811 L 80.787402,147.401575 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 93.188976,25.511811 L 93.188976,147.401575 Z" style="stroke: rgb(86%,89%,93%); stroke-linecap: butt; stroke-width: 0.35;"/>
			<path d="M 105.590551,25.511811 L 105.590551,147.401575 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 117.992126,25.511811 L 117.992126,147.401575 Z" style="stroke: rgb(86%,89%,93%); stroke-linecap: butt; stroke-width: 0.35;"/>
			<path d="M 130.393701,25.511811 L 130.393701,147.401575 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 142.795276,25.511811 L 142.795276,147.401575 Z" style="stroke: rgb(86%,89%,93%); stroke-linecap: butt; stroke-width: 0.35;"/>
			<path d="M 155.19685,25.511811 L 155.19685,147.401575 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 167.598425,25.511811 L 167.598425,147.401575 Z" style="stroke: rgb(86%,89%,93%); stroke-linecap: butt; stroke-width: 0.35;"/>
			<path d="M 180,25.511811 L 180,147.401575 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 192.401575,25.511811 L 192.401575,147.401575 Z" style="stroke: rgb(86%,89%,93%); stroke-linecap: butt; stroke-width: 0.35;"/>
			<path d="M 204.80315,25.511811 L 204.80315,147.401575 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 217.204724,25.511811 L 217.204724,147.401575 Z" style="stroke: rgb(86%,89%,93%); stroke-linecap: butt; stroke-width: 0.35;"/>
			<path d="M 229.606299,25.511811 L 229.606299,147.401575 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 31.181102,25.511811 L 229.606299,25.511811 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 31.181102,40.748031 L 229.606299,40.748031 Z" style="stroke: rgb(86%,89%,93%); stroke-linecap: butt; stroke-width: 0.35;"/>
			<path d="M 31.181102,55.984252 L 229.606299,55.984252 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 31.181102,71.220472 L 229.606299,71.220472 Z" style="stroke: rgb(86%,89%,93%); stroke-linecap: butt; stroke-width: 0.35;"/>
			<path d="M 31.181102,86.456693 L 229.606299,86.456693 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 31.181102,101.692913 L 229.606299,101.692913 Z" style="stroke: rgb(86%,89%,93%); stroke-linecap: butt; stroke-width: 0.35;"/>
			<path d="M 31.181102,116.929134 L 229.606299,116.929134 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 31.181102,132.165354 L 229.606299,132.165354 Z" style="stroke: rgb(86%,89%,93%); stroke-linecap: butt; stroke-width: 0.35;"/>
			<path d="M 31.181102,147.401575 L 229.606299,147.401575 Z" style="stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;"/>
			<path d="M 31.181102,25.511811 L 243.779528,25.511811 Z" style="stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1;"/>
			<path d="M 31.181102,25.511811 L 31.181102,158.740157 Z" style="stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1;"/>
			<polygon points="243.7795 25.51181, 238.1102 28.34646, 238.1102 22.67717" style="stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1; fill: rgb(0%,0%,0%); fill-rule: evenodd;"/>
			<polygon points="31.1811 158.7402, 28.34646 153.0709, 34.01575 153.0709" style="stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1; fill: rgb(0%,0%,0%); fill-rule: evenodd;"/>
			<text x="232.4409448818898" y="28.01181102362205" style="font-family: DVB; font-size: 7.5px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,56) scale(1,-1)">t (s)</text>
			<text x="36.85039370078741" y="154.48818897637798" style="font-family: DVB; font-size: 7.5px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,308) scale(1,-1)">d (m)</text>
			<text x="29.181102362204726" y="17.01181102362205" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,34) scale(1,-1)">0</text>
			<text x="53.98425196850394" y="17.01181102362205" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,34) scale(1,-1)">1</text>
			<text x="78.78740157480316" y="17.01181102362205" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,34) scale(1,-1)">2</text>
			<text x="103.59055118110237" y="17.01181102362205" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,34) scale(1,-1)">3</text>
			<text x="128.3937007874016" y="17.01181102362205" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,34) scale(1,-1)">4</text>
			<text x="153.1968503937008" y="17.01181102362205" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,34) scale(1,-1)">5</text>
			<text x="178.0" y="17.01181102362205" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,34) scale(1,-1)">6</text>
			<text x="202.80314960629926" y="17.01181102362205" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,34) scale(1,-1)">7</text>
			<text x="227.60629921259846" y="17.01181102362205" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,34) scale(1,-1)">8</text>
			<text x="21.181102362204726" y="53.68425196850395" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,107) scale(1,-1)">10</text>
			<text x="21.181102362204726" y="84.15669291338584" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,168) scale(1,-1)">20</text>
			<text x="21.181102362204726" y="114.62913385826774" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,229) scale(1,-1)">30</text>
			<text x="21.181102362204726" y="145.10157480314962" style="font-family: DV; font-size: 6.8px;fill: rgb(0%,0%,0%); stroke:none;" transform="translate(0,290) scale(1,-1)">40</text>
			<polyline points="31.1811 25.51181, 80.7874 86.45669, 180 86.45669, 229.6063 147.4016" style="stroke: rgb(12%,30%,47%); stroke-linecap: butt; stroke-width: 1.6; fill: None; fill-rule: evenodd;"/>
			<circle cx="31.181102362204726" cy="25.51181102362205" r="1.6" style="stroke: rgb(75%,31%,30%); stroke-linecap: butt; stroke-width: 1; fill: rgb(75%,31%,30%); fill-rule: evenodd;"/>
			<text x="33.681102362204726" y="28.01181102362205" style="font-family: DVB; font-size: 7.5px;fill: rgb(75%,31%,30%); stroke:none;" transform="translate(0,56) scale(1,-1)">A</text>
			<circle cx="80.78740157480316" cy="86.45669291338584" r="1.6" style="stroke: rgb(75%,31%,30%); stroke-linecap: butt; stroke-width: 1; fill: rgb(75%,31%,30%); fill-rule: evenodd;"/>
			<text x="83.28740157480316" y="88.95669291338584" style="font-family: DVB; font-size: 7.5px;fill: rgb(75%,31%,30%); stroke:none;" transform="translate(0,177) scale(1,-1)">B</text>
			<circle cx="180.0" cy="86.45669291338584" r="1.6" style="stroke: rgb(75%,31%,30%); stroke-linecap: butt; stroke-width: 1; fill: rgb(75%,31%,30%); fill-rule: evenodd;"/>
			<text x="182.5" y="88.95669291338584" style="font-family: DVB; font-size: 7.5px;fill: rgb(75%,31%,30%); stroke:none;" transform="translate(0,177) scale(1,-1)">C</text>
			<circle cx="229.60629921259846" cy="147.40157480314963" r="1.6" style="stroke: rgb(75%,31%,30%); stroke-linecap: butt; stroke-width: 1; fill: rgb(75%,31%,30%); fill-rule: evenodd;"/>
			<text x="232.10629921259846" y="149.90157480314963" style="font-family: DVB; font-size: 7.5px;fill: rgb(75%,31%,30%); stroke:none;" transform="translate(0,299) scale(1,-1)">D</text>
		</g>
	</g>
</svg>
`,
    },
  },
  {
    n: 22,
    cim: "Összefoglalás – Mozgás és nyugalom",
    het: "11. hét · nov. 23–27 (utána felmérő)",
    magyarazat: "egyenletes",
    kiserletezok: [],
    gyakorlo: [],
    teszt: "6/19-22",
    feladatlapSzamok: [],
    csillag: [],
    feladatMegj: "a még meg nem oldott feladatok az A–C részből (utána felmérő)",
  },
  {
    n: 23,
    cim: "A tehetetlenség",
    het: "12. hét · nov. 30 – dec. 4 (nov. 30. és dec. 1. szünnap)",
    magyarazat: "tehetetlenseg",
    kiserletezok: ["tehetetlenseg"],
    gyakorlo: [],
    teszt: "6/23-24",
    feladatlapSzamok: [17],
    csillag: [],
    feladatMegj: "17.",
  },
  {
    n: 24,
    cim: "A tehetetlenség a mindennapokban",
    het: "12. hét · nov. 30 – dec. 4",
    magyarazat: "tehetetlenseg",
    kiserletezok: ["tehetetlenseg"],
    gyakorlo: [],
    teszt: "6/23-24",
    feladatlapSzamok: [18,54],
    csillag: [],
    feladatMegj: "18.",
  },
  {
    n: 25,
    cim: "A tömeg, a tehetetlenség mértéke",
    het: "13. hét · dec. 7–11",
    magyarazat: "tomeg",
    kiserletezok: [],
    gyakorlo: ["tomeg-atvaltas"],
    teszt: "6/25-26",
    feladatlapSzamok: [19,20,21,41,42,44],
    csillag: [],
    feladatMegj: "19., 20., 21.",
  },
  {
    n: 26,
    cim: "A tömeg mérése kétkarú mérleggel",
    het: "13. hét · dec. 7–11",
    magyarazat: "tomeg",
    kiserletezok: ["merleg"],
    gyakorlo: ["tomeg-atvaltas"],
    teszt: "6/25-26",
    feladatlapSzamok: [22,43],
    csillag: [],
    feladatMegj: "22.",
  },
  {
    n: 27,
    cim: "A sűrűség",
    het: "14. hét · dec. 14–18",
    magyarazat: "suruseg",
    kiserletezok: ["suruseg"],
    gyakorlo: ["suruseg"],
    teszt: "6/27-29",
    feladatlapSzamok: [23,24,25,52],
    csillag: [],
    feladatMegj: "23., 24., 25.",
  },
  {
    n: 28,
    cim: "A sűrűség meghatározása (kísérlet)",
    het: "14. hét · dec. 14–18",
    magyarazat: "suruseg",
    kiserletezok: ["suruseg"],
    gyakorlo: ["suruseg","terfogat-merohenger"],
    teszt: "6/27-29",
    feladatlapSzamok: [26,49],
    csillag: [],
    feladatMegj: "26.",
  },
  {
    n: 29,
    cim: "Feladatmegoldás: tömeg, térfogat, sűrűség",
    het: "15. hét · dec. 21–22",
    magyarazat: "suruseg",
    kiserletezok: ["suruseg"],
    gyakorlo: ["suruseg","tomeg-surusegbol","terfogat-surusegbol"],
    teszt: "6/27-29",
    feladatlapSzamok: [27,28,29,30,45,46,47,48,50,51],
    csillag: [30],
    feladatMegj: "27., 28., 29. (gyorsabbaknak: ★30.)",
  },
  {
    n: 30,
    cim: "A kölcsönhatás és hatásai",
    het: "15. hét · dec. 21–22",
    magyarazat: "kolcsonhatas",
    kiserletezok: [],
    gyakorlo: [],
    teszt: "6/30",
    feladatlapSzamok: [31,32,53],
    csillag: [],
    feladatMegj: "31., 32.",
  },
  ],
  kvizek: {"6/30":{"cim":"A kölcsönhatás","kerdesek":[["Mikor beszélünk kölcsönhatásról?",["ha két test hat egymásra","ha egy test egyedül mozog","ha a test áll"],0,""],["A gyurma belapul. Milyen hatás ez?",["statikus (alakváltozás)","dinamikus (mozgásváltozás)","semmilyen"],0,""],["A rúgott labda elrepül. Milyen hatás ez?",["statikus","dinamikus","egyik sem"],1,""],["Melyik kölcsönhatás jön létre érintkezés nélkül?",["a mágnes vonzza a szöget","a kéz összenyomja a szivacsot","a cipő benyomja a havat"],0,""]]},"6/15-16":{"cim":"Helyzet, mozgás, pálya","kerdesek":[["Mit nevezünk viszonyítási testnek?",["a leggyorsabb testet","azt a testet, amelyhez képest a helyzetet megadjuk","a legnagyobb testet"],1,""],["A pontos helyzet megadásához mi NEM kell?",["a viszonyítási test","az irány","a test színe","a távolság"],2,""],["Ülsz a robogó buszon. Mihez képest vagy nyugalomban?",["az úttesthez","a buszhoz","a fákhoz az út mellett"],1,""],["A P pont koordinátái (5, 2). Milyen messze van az y tengelytől?",["2 cm","5 cm","7 cm"],1,"Az első szám a vízszintes távolság, vagyis az y tengelytől mért távolság."],["Milyen a leejtett kő pályája?",["egyenes vonalú","görbe vonalú","kör alakú"],0,""],["Milyen a körhinta ülésének pályája?",["egyenes vonalú","görbe vonalú (kör)","nincs pályája"],1,""]]},"6/17-18":{"cim":"Távolság, idő, sebesség","kerdesek":[["Mennyi 2 km méterben?",["200 m","2000 m","20 000 m"],1,""],["Mennyi 5 perc másodpercben?",["50 s","300 s","500 s"],1,""],["A busz 8:10-kor indul és 8:35-kor érkezik. Mennyi az időtartam?",["25 perc","35 perc","45 perc"],0,""],["Egy kerékpáros 600 m-t tesz meg 100 s alatt. Mekkora az átlagsebessége?",["6 m/s","60 m/s","0,6 m/s"],0,"v = d / Δt = 600 m / 100 s = 6 m/s"],["Mennyi 36 km/h m/s-ban?",["10 m/s","36 m/s","129,6 m/s"],0,"36 : 3,6 = 10"],["Mennyi 20 m/s km/h-ban?",["5,6 km/h","72 km/h","200 km/h"],1,"20 · 3,6 = 72"]]},"6/19-22":{"cim":"Egyenletes mozgás, grafikon","kerdesek":[["Mikor egyenletes egy mozgás?",["ha a test egyenlő idők alatt egyenlő távolságokat tesz meg","ha a test gyorsul","ha a test egy helyben áll"],0,""],["Mit jelent a távolság–idő grafikon vízszintes szakasza?",["a test gyorsan mozog","a test áll","a test visszafelé megy"],1,""],["Két egyenletesen mozgó test grafikonja közül melyik a gyorsabb?",["amelyiknek a vonala meredekebb","amelyiknek a vonala laposabb","amelyik lejjebb kezdődik"],0,""],["Egy autó 15 m/s-mal egyenletesen halad. Mennyi utat tesz meg 4 s alatt?",["3,75 m","19 m","60 m"],2,"d = v · Δt = 15 · 4 = 60 m"],["Egy futó 2 s alatt 20 m-t fut, majd 2 s-ig áll. Mekkora az átlagsebessége a 4 s alatt?",["5 m/s","10 m/s","20 m/s"],0,"Teljes út 20 m, teljes idő 4 s: 20 / 4 = 5 m/s"],["Az induló autó minden másodpercben egyre nagyobb utat tesz meg. Milyen a mozgása?",["egyenletes","gyorsuló","lassuló"],1,"Egyenlő idők alatt egyre nagyobb utat tesz meg – gyorsul."]]},"6/23-24":{"cim":"Tehetetlenség","kerdesek":[["Mit mond ki a tehetetlenség törvénye?",["a test magától megáll","a test megtartja nyugalmi vagy mozgásállapotát, amíg más test meg nem változtatja","minden test gyorsul"],1,""],["Mi történik veled, amikor a busz hirtelen fékez?",["hátradőlsz","előredőlsz","semmi"],1,""],["Mi történik veled, amikor a busz hirtelen elindul?",["hátradőlsz","előredőlsz","oldalra dőlsz"],0,""],["A pohárra tett lapon érme van. Ha a lapot hirtelen kirántjuk, az érme…",["a lappal együtt elrepül","a pohárba esik","a levegőben marad"],1,""],["Miért kell biztonsági övet használni?",["hogy ne fázzunk","mert fékezéskor a testünk tehetetlenségénél fogva előrelendülne","hogy gyorsabban menjen az autó"],1,""]]},"6/25-26":{"cim":"A tömeg és mérése","kerdesek":[["Melyiknek nagyobb a tehetetlensége?",["az üres bevásárlókocsinak","a megrakott bevásárlókocsinak","egyforma"],1,""],["Mi a tömeg SI mértékegysége?",["gramm (g)","kilogramm (kg)","newton (N)"],1,""],["Mennyi 2,5 kg grammban?",["25 g","250 g","2500 g"],2,""],["Mennyi 30 dkg grammban?",["3 g","300 g","3000 g"],1,"1 dkg = 10 g"],["A mérleg egyensúlyban van, a jobb tányéron 200 g + 50 g + 20 g. Mekkora a test tömege?",["250 g","270 g","290 g"],1,""]]},"6/27-29":{"cim":"A sűrűség","kerdesek":[["Mit mutat meg a sűrűség?",["mennyi a test tömege","mekkora 1 cm³ (1 m³) anyag tömege","milyen gyorsan mozog a test"],1,""],["Melyik a sűrűség képlete?",["ρ = m · V","ρ = m / V","ρ = V / m"],1,""],["Egy test tömege 54 g, térfogata 20 cm³. Mekkora a sűrűsége?",["2,7 g/cm³","34 g/cm³","1080 g/cm³"],0,"ρ = 54 / 20 = 2,7 g/cm³ – ez alumínium."],["Miért úszik a jég a vízen?",["mert könnyű","mert a sűrűsége kisebb a víz sűrűségénél","mert hideg"],1,""],["A mérőhengerben 50 cm³ víz van. Belerakunk egy kavicsot, és a víz 65 cm³-ig emelkedik. Mekkora a kavics térfogata?",["15 cm³","50 cm³","115 cm³"],0,""],["Mekkora a tömege 10 cm³ vasnak? (ρ = 7,8 g/cm³)",["0,78 g","17,8 g","78 g"],2,"m = ρ · V = 7,8 · 10 = 78 g"]]}},
  // A feladatok a tanárnő feladatlapjának számaival jelennek meg (a vázlatokban: „Feladatlap az órán: 6., 7., 8., 9.”).
  szamozas: "motor",
  feladatlap: [{"title":"A) Mozgás és nyugalom","tasks":[1,2,3,4,5],"tips":[{"k":"box","title":"Jó tudni!","items":["A mozgás és a nyugalom viszonylagos: miközben te nyugodtan ülsz a padban, a Földdel együtt körülbelül <b>30 km-t</b> teszel meg <b>másodpercenként</b> a Nap körül!"]}]},{"title":"B) A sebesség","tasks":[56,6,34,8,33,7,9,10,11,12,35,36,37],"tips":[{"k":"box","title":"Jó tudni!","items":["A tengeri hajók sebességét <b>csomóban</b> mérik: 1 csomó = 1 tengeri mérföld óránként = <b>1,852 km/h</b>.","A hang a levegőben kb. <b>340 m/s</b>, a fény kb. <b>300 000 km/s</b> sebességgel terjed. Ezért látjuk előbb a villámot, és csak utána halljuk a mennydörgést."]}]},{"title":"C) Az egyenletes mozgás és a grafikonok","tasks":[13,14,38,39,40,15,16,55],"tips":[{"k":"box","title":"Jó tudni!","items":["Egy grafikon „beszél”: a <b>meredekebb</b> egyenes gyorsabb mozgást jelent, a <b>vízszintes</b> szakasz pedig azt, hogy a test éppen áll. Egy pillantással többet elárul, mint egy hosszú táblázat!"]}]},{"title":"D) Tehetetlenség és tömeg","tasks":[17,54,18,19,41,44,20,42,43,21,22],"tips":[{"k":"box","title":"Jó tudni!","items":["A <b>biztonsági öv</b> azért életmentő, mert hirtelen fékezéskor a testünk a tehetetlensége miatt tovább mozogna előre. Az öv ezt a mozgást állítja meg.","1889 és 2019 között a kilogrammot egy Párizs melletti Sèvres-ben őrzött <b>platina-irídium henger</b> tömege határozta meg. 2019 óta egy természeti állandó alapján definiálják."]}]},{"title":"E) A sűrűség","tasks":[23,24,25,26,45,46,27,28,47,48,52,29,49,30,50,51],"tips":[{"k":"box","title":"Jó tudni!","items":["A legkisebb sűrűségű fém a <b>lítium</b> (530 kg/m³): úszik a vízen! A legnagyobb sűrűségű az <b>ozmium</b>: egy literes darabja több mint 22 kg.","A Holt-tenger vize annyi sót tartalmaz, és olyan sűrű, hogy az ember úszás nélkül, a hátán fekve is lebeg a felszínén."]},{"k":"box","title":"Jó tudni!","items":["A víz megfagyáskor kitágul (térfogata kb. egytizedével nő), ezért kisebb a jég sűrűsége, mint a vízé. Ezért úszik a jég a vízen, és ezért repedhet szét télen a vízzel teli üveg vagy vízcső."]}]},{"title":"F) A kölcsönhatás","tasks":[31,53,32],"tips":[]}],
  projekt: {"topics":{"A":["Az iskolautam titkai","Feltérképezed és megméred a saját iskolautadat, versenyezteted a közlekedési módokat, és megvizsgálod az iskolatáskádat."],"B":["Gurulóverseny-labor","Gurulópályát építesz, versenyezteted a játékautókat (vagy golyókat, kupakokat), és megvizsgálod a rakományukat."],"C":["Bajnok vagyok! – sportfizika","Megméred a saját futásodat, családi versenyt rendezel, és megvizsgálod a sportszereidet."]},"tools":"telefon (stopper), vonalzó vagy mérőszalag, konyhai mérleg, néhány kupak vagy LEGO-kocka, papírlap, pohár, pénzérme; a B témához játékautó vagy golyó és egy deszka vagy kemény karton.","steps":[{"t":"Hol vagyok? – helyzet és pálya","lessons":"15–16. óra","table":null,"calc":["Mozgó test: __________   Viszonyítási test: __________","Helyzete: a(z) ________ -tól/-től ____ m-re, ________ irányban."],"think":["Egyenes vagy görbe vonalú a pálya? ________","Mihez képest vagy nyugalomban, miközben mozogsz? ________"],"star":"Jelölj a rajzodon még 2 helyet, és add meg a helyzetüket is.","A":{"do":"Rajzold le a projektfüzetbe az utad térképét az otthonodtól az iskoláig (elég egyszerűen: utcák, kanyarok, nyilak). Jelölj rajta 3 ismerős helyet (bolt, megálló, templom)."},"B":{"do":"Építs gurulópályát: egy deszkát vagy kemény kartont támassz 2–3 könyvre. Gurítsd le a játékautót (vagy golyót, kupakot) 3-szor, és jelöld meg, hol áll meg. Rajzold le oldalról a pályát a projektfüzetbe."},"C":{"do":"Válaszd ki a kedvenc mozgásodat (futás, roller, bicikli, labdavezetés) és egy helyet (udvar, park). Rajzold le felülről a projektfüzetbe a helyet, a rajtot, a célt és az utadat."},"figsvg":{}},{"t":"Milyen gyors vagyok? – a sebesség","lessons":"17–18. óra","table":[["Mérés","d (m)","Δt (s)"],3],"calc":["v = d / Δt = ______ m / ______ s = ______ m/s","v = ______ m/s · 3,6 = ______ km/h"],"think":["Miért nem pontosan ugyanannyi minden mérés? ________"],"star":"Egy gepárd 30 m/s-mal fut, egy csiga 0,001 m/s-mal mászik. Hányszor gyorsabb a gepárd nálad? Hányszor vagy gyorsabb a csigánál?","A":{"do":"Mérd meg a telefonod stopperével, mennyi ideig tart az iskolautad (2–3 különböző napon). Az út hosszát nézd meg térképes alkalmazásban, vagy kérdezd meg a szüleidet. <b>Ha busszal jársz:</b> a buszút idejét mérd a felszállástól a leszállásig."},"B":{"do":"Jelölj ki ragasztószalaggal 1 m-t a pálya alján. Mérd meg 3-szor, mennyi idő alatt gurul végig rajta az autó. Mindig ugyanonnan engedd el!"},"C":{"do":"Mérj ki 20 m-t (20 nagy lépés kb. 20 m). Fuss végig rajta 2-szer, és egyszer sétálj. Az időt mérd a telefonoddal, vagy kérj meg valakit."},"figsvg":{}},{"t":"Egyenletes vagy nem? – a grafikon","lessons":"19–20. óra","table":null,"calc":["Az utolsó pontnál: d / t = ______ m / ______ s = ______ m/s"],"think":["Egyenes lett a grafikon? Egyenletes volt a mozgás? ________"],"star":"Végezd el gyorsabban is, és rajzold be a második egyenest más színnel. Melyik a meredekebb?","A":{"do":"Sétálj egyenletesen egy egyenes úton vagy az udvaron. Indítsd a stoppert, és 5 másodpercenként tegyél le egy kupakot (vagy kavicsot). 20 s után állj meg, és mérd meg lépésekkel, milyen messze van minden kupak a rajttól.","table":[["t (s)","0","5","10","15","20"],"row_d"]},"B":{"do":"Húzd a játékautót madzaggal lassan, egyenletesen a padlón. 2 másodpercenként (stopper) tegyél le egy LEGO-kockát oda, ahol éppen az autó van. Mérd meg a kockák távolságát a rajttól.","table":[["t (s)","0","2","4","6","8"],"row_d"]},"C":{"do":"Kocogj egyenletesen egy egyenes szakaszon. Indítsd a stoppert, és 5 másodpercenként dobj le egy kupakot. 20 s után mérd meg lépésekkel a kupakok távolságát a rajttól.","table":[["t (s)","0","5","10","15","20"],"row_d"]},"figsvg":{"A":"<svg width=\"317.4803149606299\" height=\"136.06299212598427\" preserveAspectRatio=\"xMinYMin meet\" viewBox=\"0 0 317 136\" xmlns=\"http://www.w3.org/2000/svg\" version=\"1.0\" fill-rule=\"evenodd\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n\t\n\t<desc>...</desc>\n\t<clipPath id=\"clip\">\n\t\t<rect x=\"0\" y=\"0\" width=\"317.4803149606299\" height=\"136.06299212598427\"/>\n\t</clipPath>\n\t<g id=\"group\" transform=\"scale(1,-1) translate(0,-136)\" style=\"clip-path: url(#clip)\">\n\t\t<g transform=\"\">\n\t\t\t<path d=\"M 31.181102,25.511811 L 31.181102,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 57.259843,25.511811 L 57.259843,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 83.338583,25.511811 L 83.338583,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 109.417323,25.511811 L 109.417323,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 135.496063,25.511811 L 135.496063,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 161.574803,25.511811 L 161.574803,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 187.653543,25.511811 L 187.653543,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 213.732283,25.511811 L 213.732283,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 239.811024,25.511811 L 239.811024,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 265.889764,25.511811 L 265.889764,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 291.968504,25.511811 L 291.968504,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,25.511811 L 291.968504,25.511811 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,41.102362 L 291.968504,41.102362 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,56.692913 L 291.968504,56.692913 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,72.283465 L 291.968504,72.283465 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,87.874016 L 291.968504,87.874016 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,103.464567 L 291.968504,103.464567 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,119.055118 L 291.968504,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,25.511811 L 306.141732,25.511811 Z\" style=\"stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1;\"/>\n\t\t\t<path d=\"M 31.181102,25.511811 L 31.181102,130.393701 Z\" style=\"stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1;\"/>\n\t\t\t<polygon points=\"306.1417 25.51181, 300.4724 28.34646, 300.4724 22.67717\" style=\"stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1; fill: rgb(0%,0%,0%); fill-rule: evenodd;\"/>\n\t\t\t<polygon points=\"31.1811 130.3937, 28.34646 124.7244, 34.01575 124.7244\" style=\"stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1; fill: rgb(0%,0%,0%); fill-rule: evenodd;\"/>\n\t\t\t<text x=\"294.8031496062992\" y=\"28.01181102362205\" style=\"font-family: DVB; font-size: 7.5px;fill: rgb(0%,0%,0%); stroke:none;\" transform=\"translate(0,56) scale(1,-1)\">t (s)</text>\n\t\t\t<text x=\"36.85039370078741\" y=\"126.14173228346458\" style=\"font-family: DVB; font-size: 7.5px;fill: rgb(0%,0%,0%); stroke:none;\" transform=\"translate(0,252) scale(1,-1)\">d (m)</text>\n\t\t</g>\n\t</g>\n</svg>\n","B":"<svg width=\"317.4803149606299\" height=\"136.06299212598427\" preserveAspectRatio=\"xMinYMin meet\" viewBox=\"0 0 317 136\" xmlns=\"http://www.w3.org/2000/svg\" version=\"1.0\" fill-rule=\"evenodd\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n\t\n\t<desc>...</desc>\n\t<clipPath id=\"clip\">\n\t\t<rect x=\"0\" y=\"0\" width=\"317.4803149606299\" height=\"136.06299212598427\"/>\n\t</clipPath>\n\t<g id=\"group\" transform=\"scale(1,-1) translate(0,-136)\" style=\"clip-path: url(#clip)\">\n\t\t<g transform=\"\">\n\t\t\t<path d=\"M 31.181102,25.511811 L 31.181102,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 57.259843,25.511811 L 57.259843,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 83.338583,25.511811 L 83.338583,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 109.417323,25.511811 L 109.417323,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 135.496063,25.511811 L 135.496063,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 161.574803,25.511811 L 161.574803,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 187.653543,25.511811 L 187.653543,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 213.732283,25.511811 L 213.732283,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 239.811024,25.511811 L 239.811024,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 265.889764,25.511811 L 265.889764,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 291.968504,25.511811 L 291.968504,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,25.511811 L 291.968504,25.511811 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,41.102362 L 291.968504,41.102362 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,56.692913 L 291.968504,56.692913 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,72.283465 L 291.968504,72.283465 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,87.874016 L 291.968504,87.874016 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,103.464567 L 291.968504,103.464567 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,119.055118 L 291.968504,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,25.511811 L 306.141732,25.511811 Z\" style=\"stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1;\"/>\n\t\t\t<path d=\"M 31.181102,25.511811 L 31.181102,130.393701 Z\" style=\"stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1;\"/>\n\t\t\t<polygon points=\"306.1417 25.51181, 300.4724 28.34646, 300.4724 22.67717\" style=\"stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1; fill: rgb(0%,0%,0%); fill-rule: evenodd;\"/>\n\t\t\t<polygon points=\"31.1811 130.3937, 28.34646 124.7244, 34.01575 124.7244\" style=\"stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1; fill: rgb(0%,0%,0%); fill-rule: evenodd;\"/>\n\t\t\t<text x=\"294.8031496062992\" y=\"28.01181102362205\" style=\"font-family: DVB; font-size: 7.5px;fill: rgb(0%,0%,0%); stroke:none;\" transform=\"translate(0,56) scale(1,-1)\">t (s)</text>\n\t\t\t<text x=\"36.85039370078741\" y=\"126.14173228346458\" style=\"font-family: DVB; font-size: 7.5px;fill: rgb(0%,0%,0%); stroke:none;\" transform=\"translate(0,252) scale(1,-1)\">d (m)</text>\n\t\t</g>\n\t</g>\n</svg>\n","C":"<svg width=\"317.4803149606299\" height=\"136.06299212598427\" preserveAspectRatio=\"xMinYMin meet\" viewBox=\"0 0 317 136\" xmlns=\"http://www.w3.org/2000/svg\" version=\"1.0\" fill-rule=\"evenodd\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n\t\n\t<desc>...</desc>\n\t<clipPath id=\"clip\">\n\t\t<rect x=\"0\" y=\"0\" width=\"317.4803149606299\" height=\"136.06299212598427\"/>\n\t</clipPath>\n\t<g id=\"group\" transform=\"scale(1,-1) translate(0,-136)\" style=\"clip-path: url(#clip)\">\n\t\t<g transform=\"\">\n\t\t\t<path d=\"M 31.181102,25.511811 L 31.181102,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 57.259843,25.511811 L 57.259843,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 83.338583,25.511811 L 83.338583,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 109.417323,25.511811 L 109.417323,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 135.496063,25.511811 L 135.496063,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 161.574803,25.511811 L 161.574803,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 187.653543,25.511811 L 187.653543,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 213.732283,25.511811 L 213.732283,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 239.811024,25.511811 L 239.811024,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 265.889764,25.511811 L 265.889764,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 291.968504,25.511811 L 291.968504,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,25.511811 L 291.968504,25.511811 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,41.102362 L 291.968504,41.102362 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,56.692913 L 291.968504,56.692913 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,72.283465 L 291.968504,72.283465 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,87.874016 L 291.968504,87.874016 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,103.464567 L 291.968504,103.464567 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,119.055118 L 291.968504,119.055118 Z\" style=\"stroke: rgb(72%,78%,83%); stroke-linecap: butt; stroke-width: 0.6;\"/>\n\t\t\t<path d=\"M 31.181102,25.511811 L 306.141732,25.511811 Z\" style=\"stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1;\"/>\n\t\t\t<path d=\"M 31.181102,25.511811 L 31.181102,130.393701 Z\" style=\"stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1;\"/>\n\t\t\t<polygon points=\"306.1417 25.51181, 300.4724 28.34646, 300.4724 22.67717\" style=\"stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1; fill: rgb(0%,0%,0%); fill-rule: evenodd;\"/>\n\t\t\t<polygon points=\"31.1811 130.3937, 28.34646 124.7244, 34.01575 124.7244\" style=\"stroke: rgb(0%,0%,0%); stroke-linecap: butt; stroke-width: 1; fill: rgb(0%,0%,0%); fill-rule: evenodd;\"/>\n\t\t\t<text x=\"294.8031496062992\" y=\"28.01181102362205\" style=\"font-family: DVB; font-size: 7.5px;fill: rgb(0%,0%,0%); stroke:none;\" transform=\"translate(0,56) scale(1,-1)\">t (s)</text>\n\t\t\t<text x=\"36.85039370078741\" y=\"126.14173228346458\" style=\"font-family: DVB; font-size: 7.5px;fill: rgb(0%,0%,0%); stroke:none;\" transform=\"translate(0,252) scale(1,-1)\">d (m)</text>\n\t\t</g>\n\t</g>\n</svg>\n"}},{"t":"Verseny! – az összehasonlítás","lessons":"21–22. óra","table":[["Ki vagy mi?","d (m)","Δt (s)","v (m/s)"],3],"calc":["A leggyorsabb: __________, v = ______ m/s","A leglassabb: __________, v = ______ m/s"],"think":["Mi tette gyorsabbá a győztest? ________"],"star":"Ha a győztes útközben 10 s-ra megállt volna, mekkora lenne az átlagsebessége? v = d / (Δt + 10 s) = ______","A":{"do":"Versenyeztesd az utakat! Hasonlítsd össze ugyanazt az utat gyalog, biciklivel vagy rollerrel, és autóval vagy busszal. Az időt mérd, vagy kérdezd meg a szüleidet. <b>Ha busszal jársz:</b> a gyalogos időt a térképes alkalmazás is megmutatja; a buszos időt mérd a várakozással együtt és nélküle is!"},"B":{"do":"Lejtőverseny! Gurítsd le az autót 1, 2 és 3 könyvnyi magasságból, és mérd meg minden esetben, mennyi idő alatt teszi meg az 1 m-es szakaszt."},"C":{"do":"Családi verseny! 2–3 családtag vagy barát fussa (vagy sétálja) le a 20 m-t. Mérd mindenkinek az idejét. Te is indulj!"},"figsvg":{}},{"t":"Ki nem mozdul? – a tehetetlenség","lessons":"23–24. óra","table":null,"calc":["A pénzérme a ____________ esett, mert a tehetetlensége miatt megtartotta a ____________ állapotát.","Hirtelen fékezéskor ____________ dőlünk, mert ____________________________."],"think":["Rajzold le a projektfüzetbe a kísérletedet (előtte – utána)!"],"star":"Csináld meg a „terítőtrükköt”: tegyél egy műanyag pohár vizet egy papírlapra, és rántsd ki gyorsan a lapot (a mosogató fölött!).","A":{"do":"Végezd el a pénzérme-trükköt: pohár, rajta papírlap, rajta pénzérme – rántsd ki gyorsan a lapot! Utazás közben figyeld meg, mi történik veled induláskor és fékezéskor."},"B":{"do":"Ültess egy gyurmaembert a játékautóra (nem rögzítve), és gurítsd neki egy könyvnek. Ismételd meg úgy, hogy ragasztószalaggal „bekötöd”. Végezd el a pénzérme-trükköt is: pohár, papírlap, pénzérme – rántsd ki a lapot!"},"C":{"do":"Végezd el a pénzérme-trükköt: pohár, papírlap, pénzérme – rántsd ki gyorsan a lapot! Utána fuss neki egy vonalnak, és próbálj pontosan a vonalnál megállni. Hány lépés kell, mire megállsz?"},"figsvg":{}},{"t":"Mennyi? – a tömeg","lessons":"25–26. óra","table":[["Tárgy","m (g)","m (kg)"],4],"calc":["A legnehezebb: __________, a legkönnyebb: __________","Kettő együtt: ______ g + ______ g = ______ g = ______ kg"],"think":["Melyiket a legnehezebb megmozdítani vagy megállítani? Miért? ________"],"star":"Hány százaléka a legnehezebb tárgy tömege a te tömegednek? ______ : ______ · 100 = ______ %","A":{"do":"Mérd meg konyhai mérleggel az iskolatáskádat bepakolva, és 3 tárgyat belőle. (Az orvosok szerint a táska legfeljebb a testtömeged 10–15%-a legyen.)"},"B":{"do":"Mérd meg konyhai mérleggel a játékautót üresen, a gyurmaembert és még 2 rakományt (radír, kavics). Gurítsd le az autót üresen és megrakva: melyiket nehezebb a kezeddel megállítani?"},"C":{"do":"Mérd meg konyhai mérleggel 3–4 sportszeredet (labda, kulacs, cipő, ugrókötél)."},"figsvg":{}},{"t":"Mi van benne? – a sűrűség","lessons":"27–28. óra","table":[["Tárgy","a (cm)","b (cm)","c (cm)","V (cm³)","m (g)","ρ (g/cm³)"],2],"calc":["V = a · b · c = ____ · ____ · ____ = ______ cm³","ρ = m / V = ______ g / ______ cm³ = ______ g/cm³ = ______ kg/m³"],"think":["A sűrűségtáblázat alapján miből lehet? Úszik-e a vízen? Próbáld ki! ________"],"star":"Mérd meg egy kavics térfogatát vízkiszorítással (mérőpohárban), és számítsd ki a sűrűségét!","A":{"do":"Válassz 2 téglatest alakú tárgyat (radír, kis könyv, szappan, fakocka). Mérd meg az éleiket vonalzóval és a tömegüket konyhai mérleggel."},"B":{"do":"Formázz a gyurmából kockát, és keress egy fakockát vagy téglatest alakú kis tárgyat. Mérd meg az éleiket és a tömegüket."},"C":{"do":"Válassz 2 téglatest alakú tárgyat a sporttáskádból vagy otthonról (szivacs, radír, kis doboz). Mérd meg az éleiket és a tömegüket."},"figsvg":{}}],"entries":[[{"t":["mc","Mit nevezünk viszonyítási testnek?",["a leggyorsabban mozgó testet","azt a testet, amelyhez képest egy másik test helyzetét megadjuk","a mozgó test pályáját"],1],"c":["calc","A P pont koordinátái (4, 3), a tengelyeken cm-ben mérünk. Milyen messze van P az y tengelytől?",["3 cm","4 cm","7 cm"],1,"Az első koordináta a távolság az y tengelytől: 4 cm."]},{"t":["match","Kösd össze a fogalmat a jelentésével!",["viszonyítási test","pálya","mozgó test"],["a mozgó test által leírt vonal","amely a másikhoz képest változtatja a helyét","amelyhez képest a helyzetet megadjuk"],"1–C, 2–A, 3–B"],"c":["calc","A Q pont koordinátái (2, 5), cm-ben. Milyen messze van Q az x tengelytől?",["2 cm","5 cm","7 cm"],1,"A második koordináta a távolság az x tengelytől: 5 cm."]}],[{"t":["mc","Melyik az átlagsebesség képlete?",["v = d · Δt","v = d / Δt","v = Δt / d"],1],"c":["calc","Egy kerékpáros 600 m-t tesz meg 2 perc alatt. Mekkora az átlagsebessége?",["300 m/s","5 m/s","10 m/s"],1,"Δt = 2 perc = 120 s; v = 600 m / 120 s = 5 m/s."]},{"t":["match","Kösd össze az egyenlő sebességeket!",["36 km/h","72 km/h","18 km/h"],["20 m/s","5 m/s","10 m/s"],"1–C, 2–A, 3–B"],"c":["calc","Mekkora utat tesz meg 3 s alatt egy 4 m/s sebességű test?",["1,33 m","7 m","12 m"],2,"d = v · Δt = 4 m/s · 3 s = 12 m."]}],[{"t":["mc","Milyen az egyenletes mozgás d–t grafikonja?",["origón átmenő egyenes","vízszintes egyenes","görbe vonal"],0],"c":["calc","Egy test egyenletesen mozog: 2 s alatt 8 m-t tesz meg. Mennyit tesz meg 5 s alatt?",["13 m","20 m","40 m"],1,"v = 8 m / 2 s = 4 m/s; d = 4 m/s · 5 s = 20 m."]},{"t":["match","Kösd össze, mit jelent a grafikonon!",["meredekebb egyenes","vízszintes szakasz","origón átmenő egyenes"],["egyenletes mozgás","gyorsabb test","a test áll"],"1–B, 2–C, 3–A"],"c":["calc","Egyenletes mozgás: t = 0 s, 1 s, 2 s; d = 0 m, 3 m, ? Mennyi a hiányzó érték?",["4 m","5 m","6 m"],2,"v = 3 m/s; 2 s alatt 6 m."]}],[{"t":["mc","Miért kisebb az átlagsebesség, ha útközben megállunk?",["mert a megállás ideje is beleszámít","mert csökken a megtett út","mert nő a tömegünk"],0],"c":["calc","Egy autó 2 órán át 60 km/h sebességgel halad. Mekkora utat tesz meg?",["30 km","62 km","120 km"],2,"d = v · Δt = 60 km/h · 2 h = 120 km."]},{"t":["mc","1 óra hány másodperc?",["60 s","360 s","3600 s"],2],"c":["calc","Egy busz 120 km-t 3 óra alatt tesz meg (megállásokkal együtt). Mekkora az átlagsebessége?",["40 km/h","60 km/h","360 km/h"],0,"v = 120 km / 3 h = 40 km/h."]}],[{"t":["mc","Mit nevezünk tehetetlenségnek?",["a testek azon tulajdonságát, hogy megőrzik mozgásállapotukat","azt, hogy a testek lassan mozognak","a testek súlyát"],0],"c":["calc","Gondold végig: a busz hirtelen fékez. Merre dőlnek az utasok?",["előre","hátra","felfelé"],0,"Előre, mert a testük a tehetetlenség miatt tovább mozogna."]},{"t":["match","Kösd össze a helyzetet azzal, mi történik az utassal!",["a busz hirtelen elindul","a busz hirtelen fékez","a busz kanyarodik"],["előredől","a kanyar külső oldala felé nyomódik","hátradől"],"1–C, 2–A, 3–B"],"c":["calc","Gondold végig: a pohárra tett papírlapot hirtelen kirántjuk. Mi történik a rajta levő pénzérmével?",["a lappal együtt elrepül","a pohárba esik","felugrik"],1,"A tehetetlensége miatt helyben marad, és a pohárba esik."]}],[{"t":["mc","Mit jellemez a tömeg?",["a test tehetetlenségét","a test sebességét","a test hőmérsékletét"],0],"c":["calc","750 g + 1,25 kg = ?",["2 kg","751,25 g","0,875 kg"],0,"750 g = 0,75 kg; 0,75 + 1,25 = 2 kg."]},{"t":["match","Kösd össze az egyenlő tömegeket!",["3 t","45 dkg","2500 g"],["2,5 kg","3000 kg","0,45 kg"],"1–B, 2–C, 3–A"],"c":["calc","A kétkarú mérleg egyensúlyban van. Mérősúlyok: 200 g, 100 g, 50 g, 20 g. Mekkora a test tömege?",["350 g","370 g","470 g"],1,"200 + 100 + 50 + 20 = 370 g."]}],[{"t":["mc","Melyik a sűrűség képlete?",["ρ = m · V","ρ = m / V","ρ = V / m"],1],"c":["calc","Egy 200 g tömegű test térfogata 25 cm³. Mekkora a sűrűsége?",["8 g/cm³","5000 g/cm³","0,125 g/cm³"],0,"ρ = 200 g / 25 cm³ = 8 g/cm³."]},{"t":["mc","Melyik úszik a vízen? (víz: 1000 kg/m³)",["vas (7800 kg/m³)","jég (900 kg/m³)","réz (8900 kg/m³)"],1],"c":["calc","Mekkora a tömege 2 cm³ aranynak? (ρ = 19,3 g/cm³)",["9,65 g","21,3 g","38,6 g"],2,"m = ρ · V = 19,3 · 2 = 38,6 g."]}]]},
};

// A leckék szövege, céljai és kísérletei a modul-2-leckek.js-ben vannak.
modul.leckek.forEach(L => Object.assign(L, SZOVEGEK[L.n] || {}));

export default modul;
