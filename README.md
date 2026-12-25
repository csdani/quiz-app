# ⚡ Villám Kvíz

Magyar nyelvű, többjátékos kvízjáték böngészőben. Az egyik játékos létrehoz egy szobát, a többiek egy 4 betűs kóddal csatlakoznak a saját telefonjukról. A kérdések egy közel 10 000 kérdéses beépített magyar kérdésbankból jönnek, a játékosok által választott témákban.

## Tartalom

- [Funkciók](#funkciók)
- [Így zajlik egy játék](#így-zajlik-egy-játék)
- [Felépítés](#felépítés)
- [Telepítés Firebase-re](#telepítés-firebase-re)
- [Helyi kipróbálás](#helyi-kipróbálás)
- [Testreszabás](#testreszabás)
- [Biztonság és korlátok](#biztonság-és-korlátok)
- [Hibaelhárítás](#hibaelhárítás)

## Funkciók

- **Csatlakozás kóddal:** nem kell regisztrálni, elég egy név és a szoba kódja.
- **Közel 10 000 kérdés, 22 témában:** többek között filmek, sorozatok, videójátékok, földrajz, zene, sport, művészet és mitológia.
- **Ki mit választott:** a kör végén a válaszok mellett látszik a játékosok profilképe, a helyes válasz zölden kiemelve.
- **Görgetés nélkül:** játék közben a képernyő tartalma a telefon méretéhez igazodik.
- **Nincs ismétlés:** a host böngészője megjegyzi a feltett kérdéseket, és egy kérdés csak akkor jöhet újra, ha a téma összes kérdése elfogyott.
- **Magyarázat minden kérdéshez:** a kör végén kiderül a helyes válasz háttere is.
- **Ingyenes működés:** a Firebase Spark (ingyenes) csomagjában fut, külső API és API-kulcs nélkül.
- **Profilkép:** szelfi, a telefonon lévő kép vagy választható figura.
- **Kilépés bármikor:** futó játékból is ki lehet lépni, a többiek folytatják. A kóddal vissza lehet térni.
- **Tesztüzem:** egyedül is kipróbálható három gépi játékossal.

## Így zajlik egy játék

1. A host beállítja a körök számát (3, 5, 8 vagy 10) és a válaszidőt (15, 20, 30 vagy 45 másodperc), majd létrehozza a szobát.
2. A többiek beírják a nevüket és a kódot. Az indítás után új játékos már nem léphet be.
3. A játékosok felváltva választanak témát négy véletlenszerű közül. Ha egyik sem tetszik, kérhetnek másik négyet.
4. Mindenki ugyanarra a kérdésre válaszol, négy lehetőség közül.
5. A kör végén megjelenik a helyes válasz, egy rövid magyarázat és az állás. A következő kört a host indítja.
6. Az utolsó kör után jön a végeredmény.

**Pontozás:** a helyes válasz 500–1000 pontot ér, a gyorsabb többet. A rossz vagy elmaradt válasz 0 pont.

## Felépítés

| Fájl | Szerepe |
| --- | --- |
| `public/index.html` | A teljes kliens egy fájlban: HTML, CSS és JavaScript, build lépés nélkül |
| `public/questions/index.js` | A kérdésválasztó: az adatokból kérdéseket készít, és kizárja az ismétlést |
| `public/questions/*.js` | A kérdésbank adatai, témánként egy fájl |
| `tools/check-questions.mjs` | A kérdésbank automatikus ellenőrzése |
| `firestore.rules` | Az adatbázis hozzáférési szabályai |
| `.firebaserc` | A Firebase-projekt azonosítója |
| `firebase.json` | A Hosting és a Firestore beállításai |
| `claude-artifact/kviz.html` | A Claude-ban futó próbaváltozat, amely élőben készíti a kérdéseket. A Firebase-re nem kerül ki |

A játékosok névtelen Firebase-bejelentkezést kapnak. A játék állapota a Firestore-ban van, a kliensek valós időben követik:

```
games/{kód}                    a játék állapota, az aktuális kérdés és a pontok
games/{kód}/players/{id}       játékosok
games/{kód}/topics/{kör}       a választott témák
games/{kód}/answers/{kör}_{id} a válaszok
```

A játékot a host böngészője vezérli: az választja ki a kérdést, méri az időt és számolja a pontokat. Ha kilép vagy nem reagál, a többi játékos böngészője átveszi a szerepét.

## Telepítés Firebase-re

### Amire szükség van

- Node.js és npm
- egy Firebase-projekt, az ingyenes **Spark** csomag elég

### 1. A Firebase-projekt beállítása

A [Firebase Console](https://console.firebase.google.com)-ban:

1. **Authentication → Sign-in method:** kapcsold be az **Anonymous** bejelentkezést.
2. **Firestore Database:** hozd létre az adatbázist production módban.
3. **Project settings → Your apps:** adj hozzá egy webalkalmazást.

A webalkalmazás beállításait (`firebaseConfig`) nem kell bemásolni: a játék induláskor a Firebase Hostingtól kéri le őket, ezért a repóban sincsenek benne.

### 2. Telepítés

A repó gyökeréből:

```bash
npm install -g firebase-tools
firebase login
firebase deploy
```

A játékosok ezt a címet nyissák meg: https://quiz-app-5769e.web.app

A projekt azonosítója a `.firebaserc` fájlban van. Másik projekthez futtasd a `firebase use --add` parancsot.

### Automatikus élesítés

A `main` ágra feltöltött minden változás magától kikerül az élő oldalra. A munkafolyamat (`.github/workflows/deploy.yml`) előbb ellenőrzi a kérdésbankot, és hiba esetén nem élesít.

```bash
git add -A
git commit -m "Mi változott"
git push
```

Az állapot a repó **Actions** fülén látszik. A hozzáférési kulcs a GitHub titkai között van (`FIREBASE_SERVICE_ACCOUNT_QUIZ_APP_5769E`), a kódba soha nem kerülhet.

A Firestore-szabályokat ez nem telepíti. Ha a `firestore.rules` változik, futtasd kézzel: `firebase deploy --only firestore:rules`.

## Helyi kipróbálás

```bash
firebase serve --only hosting
```

A felület és a kérdésbank helyben fut, az adatbázis a Firebase-en marad. A tesztüzem adatbázis nélkül is működik.

## Testreszabás

| Mit | Hol |
| --- | --- |
| Kérdések | a `public/questions/` mappa témafájljai |
| Témák listája | `TOPICS` a `public/questions/index.js`-ben |
| Választható körszám és válaszidő | a kezdőképernyő `render()` részében a `public/index.html`-ben |

### Kérdések bővítése

Minden témafájl adatblokkokból áll. Az oszlopokat `|` választja el.

- **Kész kérdés (`quiz`):** `Kérdés|helyes|rossz|rossz|rossz|magyarázat`
- **Táblázat (`rows` + `ask`):** egy sor egy tény, például `Magyarország|Budapest`. Az `ask` mondja meg, milyen kérdések készüljenek belőle: `[kérdés, a válasz oszlopa, magyarázat]`. A `{0}` az első oszlop értéke, az `{a0}` ugyanez névelővel.
- **Sorrend (`order`):** „melyik a legnagyobb / legkorábbi” típusú kérdések egy számoszlopból. A `gap` vagy a `ratio` adja meg a legkisebb különbséget két válasz között.
- **Szomszédok (`neighbors`):** országok és szomszédaik.

A rossz válaszok ugyanabból az oszlopból kerülnek ki. Ha egy kérdésre több sor is helyes válasz, azok nem jelennek meg rossz válaszként.

Módosítás után futtasd az ellenőrzést:

```bash
node tools/check-questions.mjs              # minden téma
node tools/check-questions.mjs "Földrajz"   # egy téma, a kérdéseket is kiírja
```

## Biztonság és korlátok

- A `firebaseConfig` értékei nem titkosak, a böngésző mindenképp megkapja őket. A hozzáférést a `firestore.rules` szabályozza.
- Egy játék adatait csak az éri el, aki ismeri a 4 betűs kódot, a játékok listája nem kérhető le. A kód ismeretében viszont bármely belépett játékos írhatja és törölheti a játék adatait. Baráti játékhoz ez elég, de csalás ellen nem véd.
- A kérdésbank a válaszokkal együtt letölthető a böngészőbe, így aki nagyon akar, puskázhat.
- A futó kérdés helyes válasza kódolva a játék adatai között van, hogy a host kiesése után más is lezárhassa a kört. Ez a véletlen meglátás ellen véd, a szándékos puskázás ellen nem.
- A „nincs ismétlés” a host böngészőjéhez kötődik. Másik host vagy törölt böngészőadatok esetén előjöhet korábbi kérdés.
- A Spark csomagnak napi kerete van (Firestore-olvasás és -írás), baráti játékhoz bőven elég.
- Csak az a játék törlődik az adatbázisból, amelyet a host a váróteremben a Vissza gombbal bezár, vagy amelyből játék közben mindenki kilép. A lejátszott játékok megmaradnak.
- A kérdésbank kézzel összeállított adatokból készül. Ha hibás választ találsz, a témafájlban egy sor javítása elég.

## Hibaelhárítás

| Jelenség | Mit nézz meg |
| --- | --- |
| „Nem sikerült csatlakozni a szerverhez” | Van-e webalkalmazás a Firebase-projektben, be van-e kapcsolva az Anonymous bejelentkezés, és a Firebase Hosting címéről nyitottad-e meg az oldalt |
| „Nem sikerült létrehozni a játékot” | Létezik-e a Firestore-adatbázis, és kikerültek-e a szabályok (`firebase deploy --only firestore:rules`) |
| „Nem sikerült betölteni a kérdést” | Kikerült-e a `public/questions/` mappa, és van-e internetkapcsolat |
| Megállt a játék | Ha a host telefonja nem reagál, a többiek néhány másodperc múlva átveszik a léptetést. Ha egy telefonon elnémul az élő kapcsolat, a játék külön kéréssel pár másodperc alatt felzárkózik. 25 másodperc után pedig náluk is megjelenik a továbblépő gomb |
| „Megszakadt a kapcsolat, újracsatlakozom…” | Van-e internet a telefonon. A játék magától újrapróbálja |
| Fekete a kamera képe | A böngészőnek legyen kameraengedélye, és a játék Safariban vagy Chrome-ban fusson, ne üzenetküldő appon belül. Kép a telefonról is választható |
