# Inspiráció: restaurantecain.es (Caín, Nava del Rey)

Péter referenciája a felépítéshez (2026-12-18). Csak szerkezeti jegyzet, még nem terv.

## Felépítés, sorrendben
1. **Fejléc:** logó + rövid szlogen („Las brasas, como Dios manda.”), 4 menüpont (Restaurante, Carta, Cultura → horgonyok az oldalon; Contacto → külön oldal), jól látható **„Hacer una reserva”** gomb (külső foglalórendszer, TheFork). Nincs nyelvválasztó.
2. **Hero:** teljes szélességű fotó, rövid bevezető, kis „/Caín” címke, egy nagy, irodalmi hangú H2 mondat, foglalás gomb.
3. **Bemutatkozás:** belső fotó + egy erős mondat („El templo de las brasas…”) + „/Amén.” címke + foglalás gomb.
4. **Étlap (Carta):** rövid szöveg a termékekről, nagy H2, majd **4 szöveges gomb egy sorban** (Carta, Vinos, Menú, Menú Navidad), mindegyik fájlra (PDF) mutat. Egy kép.
5. **Privát események:** egy nagy H2 + egy „Solicitar” gomb a kapcsolat oldalra (30–40 fő).
6. **Galéria:** 5 kép rácsban.
7. **Instagram:** handle link.
8. **Kultúra:** számozott kártyák (01/04 … 04/04) bélyegképpel és címmel (események, történetek).
9. **Lábléc / helyszín:** cím, két telefonszám, nyitvatartás, **„Cómo llegar”** gomb Google Maps-re (nincs beágyazott térkép), foglalás gomb, e-mail, Instagram, adatvédelem.

## Tanulságok a Da Andreához
- **Egyoldalas, horgonyokkal navigált** főoldal, kevés menüponttal + egy külön kapcsolat oldal. A mostani Da Andrea is egyoldalas, de nincs fejléc-menüje.
- **A foglalás gomb mindenhol ott van:** fejlécben, a heroban, a bemutatkozásban és a láblécben is.
- **Kevés szöveg, nagy, karakteres mondatok:** minden szekciónak egy nagy H2-je van, előtte kis „/Címke” felirattal.
- **Menük gombsorként:** ugyanaz a minta, amit a brief kér („kajaképek és gombok a menükre”). Nálunk: Menu, Pizza, Nápoje, Vína, Tasting menu.
- **Számozott kártyák (01/04):** jó minta a termekhez (télikert, körterem, terasz) vagy a díjakhoz.
- **Navigációs gomb a térképnél:** a brief is ezt kéri (autóval érkező vendégek).
- Ami a Caínban nincs, de nekünk kell: díjak szekció, termek bemutatása, Instagram-feed képekkel (ott csak link van).

## Betűtípusok – DÖNTÉS: az új Da Andrea oldal is ezeket használja (Péter, 2026-12-18)
- **Lora**: szövegtörzs, dőlt változattal is. Ingyenes Google Font, megvannak benne a szlovák (á ä č ď é í ĺ ľ ň ó ô ŕ š ť ú ý ž) és magyar (ő ű) ékezetes betűk is.
- **GOAT Display**: nagy, karakteres címsorok. Ebben is megvan minden szlovák és magyar ékezetes betű.
- Összevetésként a mostani Da Andrea oldal fontjai: Abhaya Libre + M PLUS 1p.

# Inspiráció: destroyer.la – háttérminta (Péter, 2026-12-18)
- A minta egy **szemcsés, sötét „papír/film grain” textúra**: kb. #1F1F1F átlagos szürkésfekete, finom zaj, ritka világos pöttyökkel, enyhe foltossággal. JPG (1244×910), CSS `background-image`-ként ismétlődik a tartalom mögött és a fejlécben.
- Péter kérése: mi is használhatunk hasonlót, **nem mindenhol, csak itt-ott** (pl. egyes szekciók hátterén).
- A destroyer.la fájlját nem vesszük át, saját, hasonló szemcsés textúrát készítünk (a meleg fekete #141210 alapra). Egy minta látszik a `daandrea-design/szinpaletta-bordo.png` háttereként.

# Saját motívum: a körterem fala (Péter, 2026-12-18)
- A körterem krémszínű, stukkós falán szabálytalan, rozsda/réz színű foltok vannak (lapfém/patina hatás, kb. #D18C4C). Péter ötlete: ezt is bevihetjük a designba.
- Próba sötétre fordítva: szemcsés meleg fekete alap + ritka, szakadozott szélű foltok az ülőke sötét bársonyszínében (~55% fedés). Fájl: `daandrea-design/fal-minta-sotet-proba.png`, referencia: `daandrea-design/fal-minta-referencia.png`.
- Kiegészítő szín: az ülőke (narancs bársony szék/pad) legsötétebb árnyalataiból választunk: `daandrea-design/szinpaletta-ulobarsony.png`.

# Elrendezési szabály (Péter, 2026-12-18)
- Jól tagolt, szellős oldal, nagy blokkokkal. Kevés a tartalom, ezért bátran széthúzzuk: szekciónként egy fő gondolat, sok levegő.

# DÖNTÉS: kiegészítő szín (Péter, 2026-12-18)
- Gombok és kiemelések: **ökörvér #5A2016** (az ülőke legsötétebb bársonyárnyalata), matt.
- Alap: meleg fekete #141210 (+ szemcse), szekció-háttér #1E1B18, elefántcsont szöveg #EDE6DA, travertin másodlagos #9C958A.

# Tervezési szabály: rendhagyó elrendezés + állapotnézetek (Péter, 2026-12-18)
- Mindenképp rendhagyó, nem sablonos elrendezés kell.
- Később kattintható prototípus készül, ezért minden blokknál előre végig kell gondolni a működését.
- Ahol csak interakcióra látszik további tartalom (pl. menü gomb lenyitva, termek közti váltás, galéria/slider további képei, hover állapot, díj részletei, térkép navigáció), ott a fő terv mellé ki kell rakni a további nézeteket is.
