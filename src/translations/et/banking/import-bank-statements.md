---
title: "Pangakonto väljavõtete importimine"
description: "Laadi pangast alla väljavõttefail, impordi see ja muuda read laekumisteks ja tasumisteks, millele on määratud kontod."
sourceHash: "620e975c6a2b"
---
Selle asemel et iga laekumist ja tasumist käsitsi sisestada, võid laadida pangast alla faili ja lasta Manageril need luua. Seejärel ütled Managerile, mille eest iga tehing oli.

## 1. Laadi pangast fail alla

Otsi oma internetipangast valikut „ekspordi“ või „laadi tehingud alla“. Kui pakutakse, vali üks järgmistest vormingutest:

| Vorming | Faililaiend | Märkused |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Usaldusväärne |
| QIF | `.qif` | Usaldusväärne |
| MT940 | `.sta`, `.swi`, `.940` | Usaldusväärne |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Usaldusväärne |
| IIF | `.iif` | Usaldusväärne |
| CSV | `.csv` | Toimib, kui failis on päiserida. Vaata allpool |

PDF-väljavõtteid importida ei saa.

### Kui kasutad CSV-d

CSV-fail on lihtne tabel ja iga pank koostab selle omamoodi. Manager vajab järgmist:

- Esimene rida veerupealkirjadega.
- Kuupäevaveerg, mille pealkiri on näiteks ``Date`` või ``Transaction Date``.
- Summaveerg, mille pealkiri on näiteks ``Amount``. Või kaks veergu, ``Debit`` ja ``Credit``.
- Soovi korral ``Description``, ``Payee`` ja ``Reference``.

Kui sinu panga failis on teistsugused pealkirjad, ava fail tabelarvutusprogrammis, nimeta pealkirjad ümber ja salvesta fail uuesti CSV-na.

CSV-fail ei ütle, kas 03/04 on 3. aprill või 4. märts. Manager tuletab selle kõigist failis olevatest kuupäevadest. Fail, mis hõlmab ainult kuu esimest kahtteist päeva, ei anna talle selleks mingit pidepunkti, seega kontrolli pärast sellise faili importimist kuupäevi. Kasuta CSV-d ainult siis, kui sinu pank ühtki teist vormingut ei paku.

## 2. Impordi

1. Ava `Bank and Cash Accounts`.
2. Klõpsa `Import bank statement`.
3. Vali pangakonto ja fail. Klõpsa `Next`.
4. Manager näitab kokkuvõtet: saldo enne ja pärast, mitu tehingut imporditakse ja mitu tehingut tundis ta ära kui juba imporditud.
5. Klõpsa `Import`.

Võid alustada ka konto seest: klõpsa konto veerus `Cleared balance` oleval summal ja seejärel `Import bank statement`. Konto on siis juba valitud.

Sissetulevast rahast saab laekumine. Väljaminevast rahast saab tasumine. Kumbki luuakse ilma kontota, seega on see **sidumata**.

Igale tehingule kantakse väljavõttelt kuupäev, kirjeldus ja viitenumber ning see loetakse pangas kajastunuks tehingu enda kuupäeval. Kes maksis või kellele maksti, jääb tühjaks, sest väljavõte ei ütle, kas nimi on klient, tarnija või ei kumbki. Täida väli `Paid by` või `Payee` panga reegli abil või tehingut muutes.

### Kattuvad väljavõtted on ohutud

Kui failis oleval real on sama kuupäev ja summa nagu mõnel sellel pangakontol juba pangas kajastunud tehingul, loeb Manager rea juba imporditud tehinguks ja jätab selle vahele. Nii võid iga nädal alla laadida „viimased 30 päeva“, ilma et tekiks duplikaate.

Sama kontroll võib harva jätta vahele ka rea, mis ei ole duplikaat. Kui kaks erinevat sama summaga tehingut kajastusid pangas samal päeval ja sa olid ühe neist juba käsitsi sisestanud, ei saa Manager aru, kumb neist kahest failis olevatele ridadele vastab. Kontrolli enne nupu `Import` klõpsamist juba imporditud tehingutena äratuntud tehingute arvu ja võrdle pärast seda veeru `Cleared balance` summat väljavõttega.

### Perioodi lukustamise kuupäev

Read, mille kuupäev on [perioodi lukustamise kuupäev](/accountants/lock-date/) või varasem, jäetakse vahele.

## 3. Määra kontod

Pärast importi näitab vahekaart `Bank and Cash Accounts` tehingute arvu veergudes `Uncategorized Receipts` ja `Uncategorized Payments`. Kuni sa nendega tegeled, on nende summad kontol `Suspense`.

Klõpsa arvul. Manager loetleb selle konto sidumata tehingud.

Iga rea puhul on kolm võimalust:

| Olukord | Mida teha |
|---|---|
| Reale vastab panga reegel | Manager näitab kontot, mida reegel soovitab. Märgi rida |
| Ükski reegel ei vasta ja sedalaadi tehing tuleb veel | Loo real olevast tehingust reegel. Rea kirjeldus täidetakse sinu eest. Vaata [Panga reeglid](/banking/bank-rules/) |
| Ühekordne tehing | Ava tehing nupuga `Edit` ja vali konto |

Kui oled märkinud read, mille soovitused on õiged, klõpsa `Batch Update`. Manager määrab soovitatud kontod neile kõigile korraga.

Korda sama tasumistega.

## 4. Tegele eriliste ridadega

Mõni rida ei ole lihtsalt tulu ega kulu.

| Rida väljavõttel | Kuidas sellele konto määrata |
|---|---|
| Klient tasub arve | `Accounts receivable` → klient. Jäta arve automaatse valiku peale või vali see ise |
| Sina tasud tarnija arve | `Accounts payable` → tarnija |
| Ümberkanne mõnele teisele sinu kontole või sealt | `Inter Account Transfers`. Vaata [Kontodevahelised ümberkanded](/banking/transfers/) |
| Makstud palgad | `Employee clearing account` → töötaja |
| Omaniku väljamaksed või sissemaksed | `Capital Accounts` → omanik |
| Üks sissemakse, mis katab mitu arvet | Ava laekumine muutmiseks ja lisa iga arve kohta rida |

::: warning Ära kirjenda sama asja kaks korda
Kui oled kliendi makse kohta juba käsitsi laekumise sisestanud ja sama makse saabub seejärel impordiga teise kuupäevaga, on see sul kaks korda. Ühe ja sama konto puhul kas sisesta maksed käsitsi või toetu impordile. Kui teed mõlemat, veendu, et käsitsi sisestatud tehingu pangas kajastumise kuupäev ja summa ühtivad väljavõttega, nii et Manager tunneks rea ära kui juba imporditud.
:::

::: tip Importimine säästab sisestamisest, mitte kontrollimisest
Loe läbi, mis imporditi ja millised kontod tehingud said. Reegel võib vastata tehingule, mida sa reeglit kirjutades silmas ei pidanud.
:::

## 5. Kontrolli saldot

Kui kontod on määratud, võrdle konto veeru `Cleared balance` summat oma pangakonto väljavõtte lõppsaldoga. Need peavad olema võrdsed. Seejärel vormista see ametlikult [panga saldeerimisega](/banking/reconciliation/).

## Impordi tagasivõtmine

Kui importisid vale faili või valele kontole, ava ettevõtte vaate paremas ülanurgas `History` ja võta import sealt tagasi. Või kasuta vahekaartidel `Receipts` ja `Payments` nuppu `Batch Delete`, et eemaldada impordiga loodud tehingud.
