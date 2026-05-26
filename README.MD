#  Scorp

A **Scorp** egy modern, vizuális élményre és UX-re fókuszáló webes alkalmazás, amely a *Webfejlesztési eszközök* egyetemi gyakorlatra készült. A platform egy könyvadatbázist és értékelő rendszert valósít meg – leginkább úgy érdemes elképzelni, mint egy "könyves IMDb-t". 

A jelenlegi frontend-only verzió 15 beépített könyvet (főként Sci-Fi, Fantasy és Költészet műfajokban) és dinamikus funkciókat tartalmaz, amelyek kiváló alapot biztosítanak egy jövőbeli backend integrációhoz.

---

## 📂 Fájlstruktúra

A projekt SCSS alapú, moduláris architektúrát használ:

```text
📁 Projekt gyökér
├── index.html            # A teljes oldal HTML váza
├── script.js             # Központi JavaScript logika és DOM manipuláció
├── styles.scss           # Fő SCSS belépési pont (modulok összefűzése)
├── styles.css            # Fordított, böngésző által használt CSS
├── styles.css.map        # Source map a könnyű hibakereséshez
└── 📁 styles/            # SCSS részmodulok
    ├── _variables.scss   # Design tokenek, mixinek, funkciók
    ├── _base.scss        # Reset, globális stílusok, tipográfia
    ├── _nav.scss         # Navigációs sáv és menük stílusai
    ├── _hero.scss        # Hero szekció és parallax lebegő könyvek
    ├── _book.scss        # Könyvkártyák, borítók, modal ablakok
    ├── _sections.scss    # Gridek, feature blokkok, szekció layoutok
    ├── _footer.scss      # Lábléc stílusai
    └── _extra.scss       # UI animációk, futószalag és mikro-interakciók

```

---

## 🏗️ Az oldal felépítése

### 1. Navigáció (Navbar)

Dinamikus, görgetésre reagáló fejléc. Tartalmaz egy témaváltót (világos, sötét, éjszakai mód), navigációs menüt a felfedezéshez, és egy gyorskereső modult.

### 2. Hero Szekció

Figyelemfelkeltő belépési pont interaktív elemekkel. A call-to-action (CTA) gombok mellett 4 lebegő könyvborító kapott helyet, amelyek görgetés hatására egyedi aszinkron parallax mozgást végeznek.

### 3. Heti Polc Szekció

Reszponzív CSS Grid (mobilon 1-2, asztali nézetben akár 5 oszlop) 10 könyv bemutatására. A rács felett kategóriaszűrők (Mind, Sci-Fi, Fantasy, Költészet) segítik a navigációt.

### 4. Kiemelt Könyv

Az aktuális "hónap könyve" szekció. Aszimmetrikus, kétoszlopos elrendezés: bal oldalon a könyvborító (amely interaktív 3D hover effekttel egyenesedik ki), jobb oldalon a metaadatok, leírás, idézet és dinamikus statisztikák (count-up animációval).

### 5. Idézet Szekció

Multi-column layoutra épülő inspirációs blokk, amely a felhasználói elköteleződést (és a fiktív vásárlási kedvet) növeli. Alulról felfelé úszó, finom belépő animációkkal operál.

### 6. Futószalag (Marquee)

Végtelenített CSS animációval megoldott, dekoratív szövegszalag (Napi ajánlat, Bestseller lista, Díjnyertes könyvek stb.), megfelelő akadálymentesítéssel (`aria-hidden="true"`).

---

## ⚙️ JavaScript Funkciók & UI/UX Megoldások

A projekt natív (Vanilla) JavaScriptet használ, modern webes API-kra támaszkodva:

### Egyedi Webkomponensek & DOM

* **`<folio-badge>` Custom Element:** Saját HTML elem Shadow DOM-mal. Figyeli a `label` és `variant` attribútumokat (`observedAttributes`), és automatikusan újrarendereli a négy vizuális stílus (default, accent, muted, outline) egyikét.

### Animációk és Interakciók

* **Parallax Kollázs:** A Hero szekció lebegő borítóit `requestAnimationFrame` hajtja meg, egyedi görgetési sebességekkel (`translateY`, `rotate`), tehermentesítve a főszálat.
* **3D Tilt Kártyák:** A könyvkártyákon egérmozgás hatására finom `perspective`, `rotateX/Y` és `scale` transzformációk futnak le.
* **Mágneses Gombok:** A `.btn-primary` elemek az egér pozícióját követve enyhe mágneses hatást keltenek.
* **Cursor Glow:** Asztali nézetben az egérmutatót egy halvány, dinamikusan renderelt fényfolt kíséri.
* **Count-Up Statisztikák:** A kiemelt könyvek számszerű adatai 0-ról indulva pörögnek fel a végső értékre, amint a szekció láthatóvá válik.

### Keresés, Szűrés és Navigáció

* **Valós idejű Kereső:** Minimum 2 karakter gépelése után a rendszer szűr a cím, szerző és kategória alapján. A találatok lebegő panelen, miniatűr borítókkal és `<em>` taggel kiemelt kulcsszavakkal jelennek meg. A kereső a `Cmd/Ctrl + K` billentyűkombinációval is fókuszálható.
* **Fejlett Témaváltó:** Három állapotú rendszer (light -> dark -> midnight). Figyeli a rendszer-preferenciákat (`prefers-color-scheme`), az állapotot `localStorage`-ban tárolja, az ikonok és az ARIA-címkék pedig dinamikusan frissülnek.
* **Scroll Megfigyelők:** Az `IntersectionObserver` API felel a `Scroll Reveal` (belépő animációk 10% láthatóság után) és a `Scroll Spy` (aktív menüpont jelölése görgetéskor) funkciókért.
* **Intelligens Navbar & Progress Bar:** Lefelé görgetéskor a fejléc eltűnik, felfelé azonnal visszatér. Az oldal tetején egy vékony sáv mutatja a vizuális görgetési progressziót.
* **Mobil Keresés:** Reszponzív állapot, ahol a keresőikon érintésére a navigáció rejtve marad, teret adva a fókuszált keresőmezőnek.

---

## 📚 Könyv Adatmodell

A könyvek adatai egy globális `BOOKS` tömbben (JSON-szerű struktúrában) élnek:

| Mező | Típus | Leírás |
| --- | --- | --- |
| `id` | String | Egyedi azonosító (pl. `b1` – `b15`) |
| `title` | String | A könyv címe |
| `author` | String | A szerző neve |
| `category` | String | Műfaj besorolása |
| `year` | Number | Megjelenési év |
| `pages` | Number | Oldalszám |
| `rating` | Number | Felhasználói értékelés |
| `color` | String | A borító domináns háttérszíne (hex/rgb) |
| `accent` | String | A borító kiemelő/szövegszíne (hex/rgb) |
| `blurb` | String | Rövid leírás / fülszöveg |

---

## 🔗 Felhasznált Források & Dokumentációk

A projekt fejlesztése során az alábbi modern webes szabványokra és technikákra támaszkodtam:

1. [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)
2. [Parallax Depth Cards (Inspiráció)](https://codepen.io/andymerskin/pen/XNMWvQ)
3. [Element.animate() method](https://developer.mozilla.org/en-US/docs/Web/API/Element/animate)
4. [window.requestAnimationFrame()](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame)
5. [Making a CSS Only Infinite Text Marquee](https://www.youtube.com/watch?v=uw5jVO1eNF8)
6. [CSS color-mix() funkció](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/color-mix)
7. [Idézet forrás: Seneca](https://www.citatum.hu/szerzo/lucius_annaeus_seneca/7?r=6)
