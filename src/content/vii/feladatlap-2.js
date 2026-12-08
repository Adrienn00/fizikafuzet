/**
 * VII. OSZTÁLY · II. MODUL – A TANÁRNŐ FELADATLAPJA (2026-11-26), SZÓ SZERINT
 * -------------------------------------------------------------------------
 * Forrás: „Fizika VII. osztály – II. modul · Feladatlap” (a tanárnő PDF-je, 31 feladat, „Jó tudni!” dobozokkal;
 * g ≈ 10 N/kg). Ez a modul feladatlapja; a Claude által készített feladatok az órákon vannak.
 * A „*” jelű (szorgalmi) feladatok csillaggal jelennek meg. A megoldókulcsot (key) Claude számolta ki –
 * a tanárnő nem küldött hozzá kulcsot, ezért ellenőrizendő.
 * Belső azonosító 201–231 (nem ütközik a modul feladatmotorjaival), látható sorszám (no) 1–31.
 */
const F = (no, t, key, o = {}) => ({ n: 200 + no, no: String(no), t, key, ...o });
const box = (title, ...items) => ({ k: "box", title, items });
const lista = (...s) => `<ul>${s.map(x => `<li>${x}</li>`).join("")}</ul>`;

export const FELADATLAP_VII_2 = [
  { title: "A) Az erő ábrázolása és mérése", tasks: [
    F(1, "Egy dinamométer skáláján 0 és 10 N között 20 egyenlő osztás van. a) Mekkora az osztásérték? b) Mekkora erőt mér, ha a mutató a 13. osztásnál áll? c) Mérhetünk-e vele egy 15 N súlyú táskát? Mit tennél?",
      "a) 10 N / 20 = 0,5 N · b) 13 · 0,5 = 6,5 N · c) nem, mert a méréshatára 10 N – nagyobb méréshatárú dinamométer kell"),
    F(2, "Ábrázold a füzetedben 1 cm ↔ 5 N léptékkel: a) egy függőlegesen lefelé mutató 20 N-os erőt; b) egy vízszintesen balra mutató 12,5 N-os erőt; c) egy jobbra felfelé, a vízszintessel 45°-os szöget bezáró 15 N-os erőt!",
      "a) 4 cm-es nyíl lefelé · b) 2,5 cm-es nyíl balra · c) 3 cm-es nyíl jobbra felfelé, 45°-ban"),
    F(3, "Milyen léptéket választanál egy 1200 N-os erő ábrázolásához a füzetben? Hány cm lesz a nyíl? Mekkora erőt ábrázol 3,5 cm-es nyíl 1 cm ↔ 20 N léptékben?",
      "Pl. 1 cm ↔ 200 N → 6 cm-es nyíl (vagy 1 cm ↔ 100 N → 12 cm) · 3,5 · 20 = 70 N"),
  ], tips: [box("★ Jó tudni!", "A newton nagyjából akkora erő, amekkorával a Föld egy 100 g-os testet – például egy kis almát vagy egy csokoládét – vonz. Isaac Newtonról nevezték el, akit a legenda szerint egy lehulló alma vezetett rá a gravitáció törvényére.")] },
  { title: "B) Az eredő erő és az egyensúly", tasks: [
    F(4, "Kötélhúzás: az egyik oldalon három gyerek húz 120 N, 150 N és 90 N erővel, a másik oldalon két felnőtt 200 N és 180 N erővel. a) Mekkora az eredő, és merre mozdul a kötél? b) Mekkora erővel és melyik oldalon kellene még egy gyereknek beállnia, hogy egyensúly legyen?",
      "a) gyerekek: 360 N, felnőttek: 380 N → eredő 20 N, a felnőttek felé mozdul · b) 20 N-nal, a gyerekek oldalán"),
    F(5, "Egy testre egy egyenes mentén négy erő hat: jobbra 7 N és 4 N, balra 5 N és egy ismeretlen F erő. Mekkora F, ha az eredő a) 3 N jobbra; b) nulla; c) 3 N balra?",
      "jobbra 11 N, balra 5 N + F · a) 11 − 5 − F = 3 → F = 3 N · b) F = 6 N · c) F = 9 N"),
    F(6, "Egy 12 N-os és egy 5 N-os erő hat ugyanabban a pontban. a) Mekkora lehet a legnagyobb és a legkisebb eredő? b) Mekkora az eredő, ha az erők egymásra merőlegesek? c) Mekkora és milyen irányítású erő tartaná egyensúlyban a merőleges erőket?",
      "a) legnagyobb 17 N (azonos irányítás), legkisebb 7 N (ellentétes) · b) √(12² + 5²) = 13 N · c) 13 N, az eredővel ellentétes irányítású"),
    F(7, "Egy uszályt a csatorna két partján haladó két vontató húzza kötéllel. A kötelek egymásra merőlegesek, a húzóerők 600 N és 800 N. Mekkora az eredő erő? Készíts rajzot 1 cm ↔ 200 N léptékkel!",
      "R = √(600² + 800²) = 1000 N; rajz: 3 cm és 4 cm-es merőleges nyíl, az átló 5 cm"),
    F(8, "Szerkeszd meg 1 cm ↔ 10 N léptékkel két, közös pontban ható, egymással 60°-os szöget bezáró 40 N-os erő eredőjét! Mérd meg az átlót, és add meg az eredő nagyságát!",
      "Két 4 cm-es nyíl 60°-ban; az átló kb. 6,9 cm → R ≈ 69 N (pontosan 40 · √3 ≈ 69,3 N)"),
    F(9, "Egy pontra három erő hat: 30 N észak felé, 40 N kelet felé és 30 N dél felé. Szerkeszd meg az eredőt a sokszögszabállyal! Mekkora és merre mutat?",
      "Az északi és a déli 30 N kiegyenlíti egymást → R = 40 N, kelet felé"),
    F(10, "Szerkeszd meg 1 cm ↔ 20 N léptékkel egy 30°-os lejtőn levő, 100 N súlyú test súlyának a lejtővel párhuzamos és a lejtőre merőleges összetevőjét! Mérd le a két összetevőt! Mit veszel észre a lejtővel párhuzamos összetevőnél?",
      "A súly 5 cm. Párhuzamos összetevő ≈ 2,5 cm → 50 N; merőleges ≈ 4,3 cm → kb. 87 N. A lejtővel párhuzamos összetevő a súly fele.", { csillag: true }),
    F(11, "Egy csónak a vízhez képest 4 m/s sebességgel halad, a folyó vize 3 m/s sebességgel folyik. Mekkora a csónak sebessége a parthoz képest, ha a) a folyással egy irányban; b) a folyással szemben; c) a folyásra merőlegesen evez? Készíts rajzot!",
      "a) 4 + 3 = 7 m/s · b) 4 − 3 = 1 m/s · c) √(4² + 3²) = 5 m/s"),
    F(12, "Egy repülőgép a levegőhöz képest 200 km/h-val repül kelet felé, közben 50 km/h-s szél fúj a) nyugatról (hátszél); b) keletről (szembeszél). Mekkora a sebessége a talajhoz képest?",
      "a) 250 km/h · b) 150 km/h"),
  ], tips: [box("★ Jó tudni!", "A hidak, darvak és tetőszerkezetek tervezésekor a mérnökök ugyanígy, erők összeadásával és felbontásával számolják ki, mekkora erő jut az egyes rudakra és kötelekre. A sokszögszabályt régen rajzasztalon, ma számítógéppel alkalmazzák.")] },
  { title: "C) Newton I. és III. törvénye", tasks: [
    F(13, "Melyik esetben nulla a testre ható erők eredője? Indokold!" + lista("a) A lift állandó sebességgel emelkedik.", "b) Az autó elindul a jelzőlámpánál.", "c) Az ejtőernyős állandó sebességgel ereszkedik.", "d) A kerékpáros állandó sebességgel kanyarodik.", "e) A könyv nyugszik az asztalon.", "f) A feldobott labda a pályája legmagasabb pontján."),
      "Nulla: a), c), e) – egyenes vonalú egyenletes mozgás vagy nyugalom. Nem nulla: b) gyorsul · d) változik a mozgás iránya · f) a legmagasabb ponton is hat rá a súlya, az eredő nem nulla"),
    F(14, "Egy 80 kg-os ejtőernyős nyitott ernyővel állandó sebességgel ereszkedik. Mekkora a légellenállási erő? Rajzold le a szabadtest-ábrát!",
      "Állandó sebesség → az eredő nulla: Fl = G = 80 · 10 = 800 N; ábra: G lefelé, Fl felfelé, egyforma hosszú nyilak"),
    F(15, "Két dinamométert összeakasztunk, és ellentétes irányba húzzuk őket. Az egyik 12 N-t mutat. Mit mutat a másik? Melyik törvény magyarázza?",
      "Szintén 12 N-t – a hatás–ellenhatás törvénye (Newton III.)"),
    F(16, "Két gördeszkán álló gyerek, egy 40 kg-os és egy 60 kg-os, ugyanazt a kötelet húzza egymás felé. Melyikre hat nagyobb erő? Melyik indul el nagyobb sebességgel? Miért?",
      "Mindkettőre ugyanakkora erő hat (Newton III.); a 40 kg-os indul el nagyobb sebességgel, mert kisebb a tömege, kisebb a tehetetlensége"),
    F(17, "Egy mágnes 2 N erővel vonzza a vasgolyót. a) Mekkora erővel vonzza a vasgolyó a mágnest? b) A golyóra ható 2 N-os mágneses erő és a golyó 2 N-os súlya egyensúlyban lehet-e? Hatás–ellenhatás pár-e ez a két erő?",
      "a) 2 N-nal (Newton III.) · b) egyensúlyban lehet (ha ellentétes irányúak), de nem hatás–ellenhatás pár, mert mindkettő ugyanarra a testre (a golyóra) hat", { csillag: true }),
  ], tips: [box("★ Jó tudni!", "A Nemzetközi Űrállomáson az űrhajósok „súlytalanul” lebegnek, pedig 400 km magasan a gravitáció még a földi kb. 90%-a. Azért lebegnek, mert az állomással együtt folyamatosan „esnek” a Föld körül.")] },
  { title: "D) A gravitáció és a súly", tasks: [
    F(18, "Egy 70 kg-os űrhajós a Marsra utazik (ott g ≈ 3,7 N/kg). Mekkora a tömege és a súlya a Földön és a Marson? Melyik mérőeszköz mutatna mást a két bolygón: a kétkarú mérleg vagy a dinamométer?",
      "Tömeg: mindkét helyen 70 kg · súly: Földön 700 N, Marson 70 · 3,7 = 259 N · a dinamométer mutatna mást (a kétkarú mérleg ugyanazt)"),
    F(19, "A Jupiteren g ≈ 25 N/kg. Hányszor lennél nehezebb ott, mint a Földön? Mekkora lenne a súlyod (számolj a saját tömegeddel)?",
      "25 / 10 = 2,5-szer · pl. 50 kg-mal: Földön 500 N, a Jupiteren 1250 N"),
    F(20, "Igaz (I) vagy hamis (H)? Javítsd ki a hamisakat!" + lista("a) Ha két test tömege nő, a köztük levő gravitációs vonzás is nő.", "b) Ha két test távolsága kétszeresére nő, a vonzóerő a felére csökken.", "c) A gravitációs vonzás érintkezés nélkül (távolhatással) jön létre.", "d) A Föld vonzza a Holdat, de a Hold nem vonzza a Földet.", "e) A gravitációs gyorsulás a magassággal nő."),
      "a) I · b) H – a negyedére csökken · c) I · d) H – a Hold is vonzza a Földet, ugyanakkora erővel · e) H – a magassággal csökken"),
  ] },
  { title: "E) Tartóerő, feszítőerő, szabadtest-ábra", tasks: [
    F(21, "Rajzold le a szabadtest-ábrát, és számítsd ki az erőket egy 3 kg-os dobozra, amely a) nyugszik az asztalon; b) nyugszik az asztalon, és felülről még 10 N erővel lenyomjuk; c) nyugszik az asztalon, és 10 N erővel felfelé húzzuk; d) függőleges fonálon lóg!",
      "G = 30 N · a) N = 30 N · b) N = 30 + 10 = 40 N · c) N = 30 − 10 = 20 N · d) T = 30 N"),
    F(22, "Egy 2 kg-os lámpa két egyforma, függőleges láncon függ. Mekkora erő feszíti az egyes láncokat? Mi változik, ha az egyik lánc elszakad?",
      "G = 20 N, lánconként 10 N · ha az egyik elszakad, a másikat 20 N feszíti"),
    F(23, "Egy 500 g-os testet egy k = 100 N/m-es rugóra akasztunk, majd az asztalra eresztjük úgy, hogy a rugó 3 cm-rel nyúlt meg. Rajzold le a szabadtest-ábrát! Mekkora tartóerő hat a testre?",
      "G = 5 N (lefelé); rugalmas erő F = k · Δl = 100 · 0,03 = 3 N (felfelé); N = 5 − 3 = 2 N (felfelé)", { csillag: true }),
  ] },
  { title: "F) A súrlódási erő", tasks: [
    F(24, "Mérés: egy fahasábot különböző terhekkel egyenletesen húzunk az asztalon. Nyomóerő N: 10 N, 20 N, 30 N; a dinamométer: 3 N, 6 N, 9 N. a) Milyen összefüggést veszel észre? b) Számítsd ki a súrlódási együtthatót! c) Mekkora lenne a súrlódási erő 25 N nyomóerőnél?",
      "a) a súrlódási erő egyenesen arányos a nyomóerővel · b) μ = 3 / 10 = 0,3 · c) 0,3 · 25 = 7,5 N"),
    F(25, "Ugyanazt a téglát egyszer a széles lapjára, egyszer a keskeny élére fektetve húzzuk egyenletesen; a dinamométer mindkétszer 4 N-t mutat. Milyen következtetést vonhatunk le?",
      "A súrlódási erő nem függ az érintkező felületek nagyságától."),
    F(26, "Egy 40 kg-os szekrényt vízszintes padlón tolunk, μ = 0,35. a) Mekkora erő kell az egyenletes mozgatáshoz? b) Ha csak 100 N-nal toljuk és nem mozdul, mekkora a súrlódási erő? c) Mekkora erő kell, ha előbb kiveszünk belőle 10 kg ruhát?",
      "a) N = 400 N → F = 0,35 · 400 = 140 N · b) 100 N (tapadási súrlódás – kiegyenlíti a tolóerőt) · c) N = 300 N → 105 N"),
    F(27, "Növeli (N) vagy csökkenti (Cs) a súrlódást? a) homok a jeges járdán; b) olaj a kerékpárláncon; c) téli gumi; d) wax a síléc talpán; e) golyóscsapágy; f) gumikesztyű az üveg kinyitásához",
      "a) N · b) Cs · c) N · d) Cs · e) Cs · f) N"),
    F(28, "Egy 5 kg-os ládát 30 N vízszintes erővel húzunk, μ = 0,4. Készíts szabadtest-ábrát! Egyenletesen mozog-e a láda? Mekkora erővel kellene húzni az egyenletes mozgáshoz?",
      "G = N = 50 N; Fs = 0,4 · 50 = 20 N; 30 N > 20 N → nem egyenletesen, gyorsulva mozog · egyenletes mozgáshoz 20 N kell"),
  ], tips: [box("★ Jó tudni!", "A gekkó a mennyezeten is tud járni: a talpán milliónyi parányi szőrszál van, ezek és a fal felülete között olyan erős a tapadás, hogy egyetlen lába is megtartaná a testsúlyát.", "A Forma–1-es autók gumija versenyhőmérsékleten szinte „ragad” az aszfalthoz – ezért melegítik fel a gumikat a verseny előtt.")] },
  { title: "G) A rugalmassági erő", tasks: [
    F(29, "Mérés: egy rugóra 100 g-os korongokat akasztunk. A tömegek: 0, 100, 200, 300 g; a rugó hossza: 10, 12, 14, 16 cm. a) Készíts táblázatot (F, Δl), és ábrázold grafikonon az F–Δl összefüggést! b) Számítsd ki k-t! c) Milyen hosszú lesz a rugó 250 g-os terhelésnél?",
      "a) F: 0; 1; 2; 3 N – Δl: 0; 2; 4; 6 cm (origón átmenő egyenes) · b) k = 1 N / 0,02 m = 50 N/m · c) 2,5 N → Δl = 5 cm → 15 cm"),
    F(30, "Két rugó: A (k = 50 N/m) és B (k = 200 N/m). Mindkettőt 4 N erővel nyújtjuk. Mennyi a megnyúlásuk? Melyik a „keményebb” rugó? Melyiknek meredekebb a grafikonja?",
      "A: 4 / 50 = 0,08 m = 8 cm · B: 4 / 200 = 0,02 m = 2 cm · a B keményebb, és az F–Δl grafikonja meredekebb"),
    F(31, "Egy rugót 6 N erő 3 cm-rel nyújt meg. Mekkora erő nyújtja meg 7,5 cm-rel? Oldd meg arányossággal és k kiszámításával is!",
      "arányossággal: 7,5 / 3 = 2,5 → 2,5 · 6 = 15 N · k-val: k = 6 / 0,03 = 200 N/m → F = 200 · 0,075 = 15 N"),
  ], tips: [box("★ Jó tudni!", "Robert Hooke 1676-ban fogalmazta meg törvényét – először titkosírással (anagrammával), hogy senki ne lophassa el az ötletét! A megfejtés latinul: „ut tensio, sic vis”, vagyis „amekkora a megnyúlás, akkora az erő”.")] },
];
