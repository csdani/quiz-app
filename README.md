# Villám Kvíz – Firebase telepítés

## Egyszeri előkészítés
1. Firebase Console → új projekt. Build → **Authentication** → Sign-in method → **Anonymous** bekapcsolása.
2. Build → **Firestore Database** létrehozása (production mód).
3. A projektet állítsd **Blaze** csomagra (a Cloud Functionhöz kell, kis használatnál gyakorlatilag ingyenes).
4. Project settings → Your apps → Web app hozzáadása, a kapott `firebaseConfig` értékeit másold a `public/index.html`-be (az `IDE` helyére).
5. Anthropic API-kulcs: https://console.anthropic.com

## Telepítés
```
npm i -g firebase-tools
firebase login
firebase use --add            # válaszd ki a projektet
firebase functions:secrets:set ANTHROPIC_API_KEY
cd functions && npm install && cd ..
firebase deploy
```
A deploy végén kapott `...web.app` címet nyitják meg a játékosok, és beírják a kódot.

## Megjegyzések
- A Cloud Function régiója `europe-west1`; ha máshol szeretnéd, írd át az `index.js`-ben és az `index.html`-ben is.
- A szabályok bármely névtelenül belépett felhasználónak engedik az írást a `games` alatt. Barátok közti játékhoz elég.

## Fájlok
- `public/index.html`: a Firebase-en futó játék
- `functions/index.js`: a kérdéseket készítő és ellenőrző Cloud Function
- `firestore.rules`, `firebase.json`: Firebase-beállítások
- `claude-artifact/kviz.html`: a Claude-ban futó próbaváltozat (nem kerül ki a Firebase-re)

## Titkok
Az Anthropic API-kulcs csak a Firebase Secret Managerben legyen (`firebase functions:secrets:set`), a repóba soha ne kerüljön.
