# ⚡ Villám Kvíz

Magyar nyelvű, többjátékos kvízjáték böngészőben. Az egyik játékos létrehoz egy szobát, a többiek egy 4 betűs kóddal csatlakoznak a saját telefonjukról. A kérdéseket a Claude készíti a játékosok által választott témákban, közvetlenül a kör előtt.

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
- **Friss kérdések:** nincs előre megírt kérdésbank, minden kérdés a kör témájához készül.
- **Ellenőrzött válaszok:** egy második modell a hivatalos válasz ismerete nélkül is megoldja a kérdést. Ha nem ugyanarra jut, vagy bizonytalan, új kérdés készül.
- **Kevesebb ismétlés:** a host böngészője megjegyzi a korábbi kérdéseket, és a legutóbbi 60-at elküldi, hogy a modell kerülje őket.
- **Profilkép:** szelfi, a telefonon lévő kép vagy választható figura.
- **Tesztüzem:** egyedül is kipróbálható három gépi játékossal.

## Így zajlik egy játék

1. A host beállítja a körök számát (3, 5, 8 vagy 10) és a válaszidőt (15, 20, 30 vagy 45 másodperc), majd létrehozza a szobát.
2. A többiek beírják a nevüket és a kódot. Az indítás után új játékos már nem léphet be.
3. Minden körben más játékos ad témát: beír egyet, vagy választ négy véletlenszerű közül.
4. Mindenki ugyanarra a kérdésre válaszol, négy lehetőség közül.
5. A kör végén megjelenik a helyes válasz, egy rövid magyarázat és az állás. A következő kört a host indítja.
6. Az utolsó kör után jön a végeredmény.

**Pontozás:** a helyes válasz 500–1000 pontot ér, a gyorsabb többet. A rossz vagy elmaradt válasz 0 pont.

## Felépítés

| Fájl | Szerepe |
| --- | --- |
| `public/index.html` | A teljes kliens egy fájlban: HTML, CSS és JavaScript, build lépés nélkül |
| `functions/index.js` | A `generateQuestion` Cloud Function: elkészíti és ellenőrzi a kérdést |
| `functions/package.json` | A Cloud Function függőségei (Node 22) |
| `firestore.rules` | Az adatbázis hozzáférési szabályai |
| `.firebaserc` | A Firebase-projekt azonosítója |
| `firebase.json` | A Hosting, a Firestore és a Functions beállításai |
| `claude-artifact/kviz.html` | A Claude-ban futó próbaváltozat, a Firebase-re nem kerül ki |

A játékosok névtelen Firebase-bejelentkezést kapnak. A játék állapota a Firestore-ban van, a kliensek valós időben követik:

```
games/{kód}                    a játék állapota, az aktuális kérdés és a pontok
games/{kód}/players/{id}       játékosok
games/{kód}/topics/{kör}       a választott témák
games/{kód}/answers/{kör}_{id} a válaszok
```

A játékot a host böngészője vezérli: az kéri le a kérdést, méri az időt és számolja a pontokat. **A host oldalának ezért végig nyitva kell maradnia.**

## Telepítés Firebase-re

### Amire szükség van

- Node.js 22 és npm
- egy Firebase-projekt **Blaze** csomagban (a Cloud Function miatt kell)
- egy Anthropic API-kulcs: https://console.anthropic.com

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
firebase functions:secrets:set ANTHROPIC_API_KEY    # illeszd be a kulcsot
cd functions && npm install && cd ..
firebase deploy
```

A játékosok ezt a címet nyissák meg: https://quiz-app-5769e.web.app

A projekt azonosítója a `.firebaserc` fájlban van. Másik projekthez futtasd a `firebase use --add` parancsot.

## Helyi kipróbálás

```bash
firebase serve --only hosting
```

Ez csak a felületet futtatja helyben, az adatbázis és a Cloud Function a Firebase-en marad. Kérdést ezért csak akkor kapsz, ha a function már telepítve van. Ez a tesztüzemre is igaz.

## Testreszabás

| Mit | Hol |
| --- | --- |
| Felajánlott témák | `TOPICS` a `public/index.html`-ben |
| Választható körszám és válaszidő | a kezdőképernyő `render()` részében |
| A kérdést készítő és ellenőrző modell | `GEN_MODEL` és `VERIFY_MODEL` a `functions/index.js`-ben |
| A kérdések stílusa és szabályai | a promptok a `functions/index.js`-ben |
| Régió (`europe-west1`) | a `functions/index.js`-ben **és** a `public/index.html`-ben, mindkettőben ugyanaz legyen |

## Biztonság és korlátok

- **Az Anthropic API-kulcs soha ne kerüljön a repóba.** A Firebase Secret Managerben van a helye, a böngészőbe nem jut el.
- A `firebaseConfig` értékei nem titkosak, a böngésző mindenképp megkapja őket. A hozzáférést a `firestore.rules` szabályozza.
- A szabályok jelenleg minden névtelenül belépett felhasználónak engedik a `games` alatti olvasást és írást. Baráti játékhoz ez elég, de csalás ellen nem véd.
- A Cloud Functiont bármelyik látogató meghívhatja, és minden kérdés legalább két API-hívás. Érdemes költségkeretet beállítani az Anthropic és a Google Cloud felületén is.
- Csak az a játék törlődik az adatbázisból, amelyet a host a váróteremben a Vissza gombbal bezár. A lejátszott játékok megmaradnak.
- A kétlépcsős ellenőrzés csökkenti a hibás kérdések esélyét, de nem zárja ki.

## Hibaelhárítás

| Jelenség | Mit nézz meg |
| --- | --- |
| „Nem sikerült csatlakozni a szerverhez” | Van-e webalkalmazás a Firebase-projektben, be van-e kapcsolva az Anonymous bejelentkezés, és a Firebase Hosting címéről nyitottad-e meg az oldalt |
| „Nem sikerült létrehozni a játékot” | Létezik-e a Firestore-adatbázis, és kikerültek-e a szabályok (`firebase deploy --only firestore:rules`) |
| „A kérdés készítése nem sikerült” | A function naplója (`firebase functions:log`), az API-kulcs és az Anthropic-egyenleg |
| Megállt a játék | Nyitva van-e még a host oldala |
