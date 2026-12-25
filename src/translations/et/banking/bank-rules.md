---
title: "Panga reeglid"
description: "Õpeta Manager imporditud pangatehingutele sinu eest kontosid määrama, otsides nende kirjeldustest kindlaid sõnu."
sourceHash: "aab639849be3"
---
Panga reegel ütleb: „kui imporditud tehing näeb välja selline, määra sellele niisugune konto“. Kui oled paar kuud reegleid loonud, saab suurem osa igast impordist kontod iseenesest.

Reeglid kehtivad ainult imporditud tehingutele, millel pole veel kontot (Manageris „sidumata“ tehingud). Need ei muuda kunagi tehinguid, mille oled käsitsi sisestanud või millele oled konto juba määranud.

## Reegli loomine

Kõige lihtsam on seda teha sidumata tehingute loendist: tehingu kõrval, millele ükski reegel ei vasta, on nupp reegli loomiseks. Manager täidab kirjelduse sinu eest.

Võid avada ka `Settings` → `Bank Rules`. Seal on kaks loendit: `Receipt Rules` sissetuleva raha ja `Payment Rules` väljamineva raha jaoks. Klõpsa `New Receipt Rule` või `New Payment Rule`.

### Tingimused

Reegel vastab tehingule ainult siis, kui kõik tingimused on täidetud.

| Tingimus | Tähendus |
|---|---|
| `If bank account is:` | Reegel kehtib ainult sellele kontole. Jäta tühjaks, kui reegel peab kehtima igale kontole |
| `... and amount is` | `Any amount`, `Exactly`, `More than` või `Less than` kui määratud arv |
| `... and description contains` | Üks või mitu sõna või fraasi. Tehingu kirjeldus peab sisaldama neid kõiki. Suur- ja väiketähtedel vahet ei tehta |

Reeglis peab olema vähemalt üks kirjelduse sõna. Ilma selleta ei vasta reegel kunagi ühelegi tehingule.

### Tulemus

| Väli | Tähendus |
|---|---|
| `Paid by` või `Payee` | Klient, tarnija või muu nimi, mis tehingule märgitakse |
| Read | Üks või mitu rida, millest igaühel on `Account` või `Item` ning soovi korral `Description`, `Tax Code` ja `Division` |

Tehingu jagamiseks lisa rohkem kui üks rida. Igale reale määratakse kas `Exact amount` või `Percentage`. Protsendid arvutatakse sellest, mis jääb järele pärast täpsete summade mahaarvamist.

## Näited

**Üür üürileandjale**

- Kirjeldus sisaldab: `ACME PROPERTY`
- Rida: konto `Rent`

**Panga teenustasud, mis on alati väikesed**

- Kirjeldus sisaldab: `FEE`
- Summa on: `Less than` 50
- Rida: konto `Bank charges`

**Telefoniarve, millest 30% on erakulu**

- Kirjeldus sisaldab: `TELCO MOBILE`
- Rida 1: konto `Telephone`, `Percentage` 70
- Rida 2: konto `Capital Accounts` → omanik → sularaha väljamaksed omanikele, `Percentage` 30

**Püsiklient, kes maksab pangaülekandega**

- Kirjeldus sisaldab: `BLUE HARBOUR CAFE`
- Maksis: klient Blue Harbour Café
- Rida: konto `Accounts receivable` → Blue Harbour Café

Manager seob raha siis selle kliendi kõige vanema tasumata arvega. Vaata [Raha laekumine](/sales/getting-paid/).

## Kui tehingule vastab mitu reeglit

Manager kasutab kõige täpsemat: reeglit, mille kirjelduse sõnad on kokku kõige pikemad. Seega reegel `FUEL STATION MAIN ST` võidab reegli `FUEL`.

## Reeglite rakendamine

1. Klõpsa vahekaardil `Bank and Cash Accounts` arvul, mis on veerus `Uncategorized Receipts` või `Uncategorized Payments`.
2. Ridadel, millele mõni reegel vastab, näidatakse soovitatud kontot.
3. Kui soovitus on vale, sest reegel on vale, klõpsa real `Edit Bank Rule` ja paranda reegel.
4. Märgi read, millega oled nõus, või märgi kõik.
5. Klõpsa `Batch Update`.

Tehingud, millele määrad konto käsitsi nupuga `Edit`, kaovad loendist kohe, nii et tavaliselt märgid ainult neid, millele reeglid vastasid.

## Nõuandeid heade reeglite jaoks

- **Kasuta kõige lühemat teksti, mis on ainulaadne.** Panga kirjeldused sisaldavad sageli kuupäevi ja viitenumbreid, mis muutuvad. Otsi teksti `NETFLIX`, mitte `NETFLIX.COM 0412 REF 88213`.
- **Kasuta summa tingimust,** et eristada sama makse saaja kaht eri asja, näiteks kuu- ja aastatellimust.
- **Pane nimi reeglisse.** Imporditud tehingutel pole klienti ega tarnijat. Reegel on kõige lihtsam viis täita väli `Paid by` või `Payee`.
- **Ära loo reegleid ühekordsete tehingute jaoks.** Tehingule, mis enam ei kordu, on kiirem määrata konto nupuga `Edit` kui reegliga, mida sa teist korda ei kasuta.
- **Vaata soovitused enne rakendamist üle.** Reegel, mis otsib teksti `SHELL`, vastab ka tehingule „SHELLEY CONSULTING“.
- **Korrasta reegleid.** Märgi, et nende tarnijate reeglid, keda sa enam ei kasuta, ei ole kasutuses.
