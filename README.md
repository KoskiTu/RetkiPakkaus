# RetkiPakkaus

Retkeilykamojen pakkauslista-sovellus, joka on toteutettu **React Nativella (Expo + TypeScript)** ja **Firebase Cloud Firestorella**. Tehty osaksi OAMKin React Native -kurssin Firebase-tehtävää.

## Ominaisuudet
- **Datan haku:** Reaaliaikainen listan päivitys Firestoresta (`onSnapshot`).
- **Datan lisäys:** Uusien varusteiden lisääminen valitulla kategorialla (`addDoc`).
- **Pakatuksi merkkaus:** Varusteen tilan vaihtaminen pakatuksi / pakkaamattomaksi (`updateDoc`).
- **Datan poisto:** Varusteiden poistaminen listalta (`deleteDoc`).
- **Kategoriat:** Majoite, Ruoka, Vaatteet, Tekniikka, Muu.
- **Tumma teema:** Hämärään / iltakäyttöön sopiva tumma ulkoasu.

## Teknologiat
- React Native / Expo
- TypeScript
- Firebase (Cloud Firestore)

## Käyttöönotto

1. **Kloonaa repositorio**
   ```bash
   git clone [https://github.com/KoskiTu/RetkiPakkaus.git](https://github.com/KoskiTu/RetkiPakkaus.git)
   cd RetkiPakkaus
   ```

2. **Asenna riippuvuudet**
   ```bash
   npm install
   ```

3. **Määritä Firebase**
   - Luo projekti [Firebase Consolessa](https://console.firebase.google.com/).
   - Ota käyttöön **Cloud Firestore** (test mode kehitystä varten).
   - Lisää sovelluksen konfiguraatio tiedostoon `firebaseConfig.ts`:
     ```ts
     import { initializeApp } from "firebase/app";
     import { getFirestore } from "firebase/firestore";

     const firebaseConfig = {
       apiKey: "OMA_API_KEY",
       authDomain: "OMA_PROJEKTI.firebaseapp.com",
       projectId: "OMA_PROJEKTI_ID",
       storageBucket: "OMA_PROJEKTI.appspot.com",
       messagingSenderId: "OMA_SENDER_ID",
       appId: "OMA_APP_ID",
     };

     const app = initializeApp(firebaseConfig);
     export const db = getFirestore(app);
     ```

4. **Käynnistä sovellus**
   ```bash
   npx expo start
   ```
   Avaa sovellus puhelimella **Expo Go** -sovelluksella skannaamalla QR-koodi, tai paina terminaalissa `a` (Android-emulaattori) / `w` (selain).

## Firestore-rakenne
Kokoelma: `gearItems`

| Kenttä | Tyyppi | Kuvaus |
| :--- | :--- | :--- |
| `name` | `string` | Varusteen nimi (esim. Riippumatto) |
| `category` | `string` | Varusteen kategoria |
| `packed` | `boolean` | Onko varuste pakattu |
| `createdAt` | `number` | Aikaleima järjestämistä varten |
