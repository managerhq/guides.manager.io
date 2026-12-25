---
title: "Sisseehitatud kontod"
description: "Teatmik: kõik kontod, mille Manager ise loob, kus need asuvad, mis need esile toob ja milleks need on."
sourceHash: "1efad2ad0ded"
---
Manager lisab kontosid sinu [kontoplaani](/accountants/chart-of-accounts/) sedamööda, kuidas sa funktsioone kasutama hakkad. Sa saad need ümber nimetada, anda neile koodi ja tõsta need teise gruppi. Kustutada neid ei saa seni, kuni neid vajav funktsioon on kasutusel. Kui funktsiooni enam ei kasutata, kaovad need ise.

## Bilanss: varad

| Konto | Ilmub, kui | Sisaldab |
|---|---|---|
| `Cash & cash equivalents` | Lisad panga- või kassakonto | Kõigi panga- ja kassakontode kogusumma |
| `Accounts receivable` | Lisad kliendi | Summa, mille kliendid sulle võlgnevad |
| `Inventory on hand` | Lisad laoartikli | Sulle kuuluva laovaru soetusmaksumus |
| `Negative inventory clearing` | Lisad laoartikli | Maksumus, mis on seotud artiklitega, mille sulle kuuluv kogus on null või negatiivne. Tavaliselt tühi |
| `Fixed assets, at cost` | Lisad põhivara | Summa, mille sa põhivarade eest maksid |
| `Fixed assets, accumulated depreciation` | Lisad põhivara | Tänaseni arvestatud kulum (negatiivne summa) |
| `Intangible assets, at cost` | Lisad immateriaalse põhivara | Summa, mille sa immateriaalsete põhivarade eest maksid |
| `Intangible assets, accumulated amortization` | Lisad immateriaalse põhivara | Tänaseni arvestatud amortisatsioon |
| `Investments` | Lisad investeeringu | Investeeringud turuväärtuses |
| `Special Accounts` | Lisad erikonto | Vaikimisi kontrollkontole kuuluvate erikontode kogusumma |
| `Billable time` | Kirjendad tasustatavat aega | Tehtud töö, mille kohta ei ole veel arvet esitatud |
| `Billable expenses` | Lülitad sisse hüvitatavad kulud | Kulud, mis esitatakse edasi klientidele |
| `Withholding tax receivable` | Lülitad selle sisse kohas `Settings` → `Withholding tax` | Maks, mille kliendid on kinni pidanud ja mille kohta ootad tõendeid |
| `Withholding tax` | Kirjendad kinnipeetava maksu tõendi (Manageris „Kinnipeetava käibemaksu kviitung“) | Tõendiga kinnitatud kinnipeetud maks, mille saad tasaarvestada |

## Bilanss: kohustised

| Konto | Ilmub, kui | Sisaldab |
|---|---|---|
| `Accounts payable` | Lisad tarnija | Summa, mille sa tarnijatele võlgned |
| `Tax payable` | Lisad maksumääraga käibemaksu koodi, mis kasutab vaikimisi kontot | Kogutud maks miinus makstud maks: summa, mille võlgned maksuhaldurile |
| `Employee clearing account` | Lisad töötaja | Summa, mille sa töötajatele võlgned või mille nemad sulle võlgnevad |
| `Expense claims` | Lisad kuluaruannete esitaja (Manageris „Majanduskulude saajad“) | Summa, mille võlgned inimestele, kes tasusid ettevõtte kulude eest |
| `Withholding tax payable` | Lülitad selle sisse kohas `Settings` → `Withholding tax` | Maks, mille oled tarnijatelt kinni pidanud ja võlgned maksuhaldurile |
| `Interdivisional loan` | Lisad osakonna | Summad, mille osakonnad üksteisele võlgnevad. Ettevõtte kui terviku jaoks on saldo null |

## Bilanss: omakapital

| Konto | Ilmub, kui | Sisaldab |
|---|---|---|
| `Retained earnings` | Alati | Kogu senine kasum ja kahjum, lisaks algsaldode vastaskanded ja otsekanded |
| `Capital Accounts` | Lisad kapitalikonto | Omanike osalused |
| `Inter Account Transfers` | Lisad panga- või kassakonto | Vahekonto ümberkannete jaoks, mis on kirjendatud eraldi tasumise ja laekumisena. Saldo peaks olema null |
| `Suspense` | Alati, kuid kuvatakse ainult siis, kui sellel on saldo | Summad, mida Manager ei osanud kuhugi paigutada. Saldo peaks olema null |

## Kasumiaruanne: tulud

| Konto | Ilmub, kui | Sisaldab |
|---|---|---|
| `Inventory - sales` | Lisad laoartikli | Laoartiklite müük |
| `Billable time - invoiced` | Kirjendad tasustatavat aega | Aeg, mille kohta on arve esitatud |
| `Billable time - movement` | Kirjendad tasustatavat aega | Kirjendatud aeg miinus aeg, mille kohta on arve esitatud või mis on maha kantud |
| `Billable expenses - invoiced` | Lülitad sisse hüvitatavad kulud | Edasi esitatud kulud |
| `Late payment fees` | Kirjendad maksmisega hilinemise tasu | Klientidelt nõutud viivistasud |
| `Investment gains (losses)` | Lisad investeeringu | Investeeringute turuväärtuse muutus |

## Kasumiaruanne: kulud

| Konto | Ilmub, kui | Sisaldab |
|---|---|---|
| `Inventory - cost` | Lisad laoartikli | Müüdud laoartiklite soetusmaksumus |
| Lao mahakandmised | Kirjendad lao mahakandmise | Maha kantud laovaru soetusmaksumus |
| `Billable expenses - cost` | Lülitad sisse hüvitatavad kulud | Edasi esitatud kulude maksumus |
| `Fixed assets - depreciation` | Lisad põhivara | Perioodi kulum |
| `Fixed assets - loss on disposal` | Kannad põhivara maha | Maha kantud varade jääkmaksumus miinus müügitulu |
| `Intangible assets - amortization` | Lisad immateriaalse põhivara | Perioodi amortisatsioon |
| `Intangible assets - loss on disposal` | Kannad immateriaalse põhivara maha | Maha kantud immateriaalsete varade jääkmaksumus miinus müügitulu |
| `Foreign exchange gains (losses)` | Lisad välisvaluuta | Kursikasumid ja -kahjumid, nii realiseeritud kui ka realiseerimata |
| `Rounding expense` | Kasutad müügiarvel valikut `Rounding` | Ümardamisvahed |

## Kontrollkontod ja nende kohandatud variandid

Paljud ülaltoodud bilansikontod on kontrollkontod: üks rida, mis võtab kokku terve allregistri. Kohas `Settings` → `Control Accounts` saad igast liigist kontosid juurde luua ja kirjeid nende alla määrata. Kui vaikimisi kontot enam miski ei kasuta, kaob see ära. Vaata [Kontrollkontod](/accountants/control-accounts/).

## Kontod, mille lood ise

Kõik ülejäänu: teenuste müügitulu kontod, kõik tavapärased kulud, laenud, osa- või aktsiakapital, viitvõlad ja ettemaksed. Vaata [Kontoplaan](/accountants/chart-of-accounts/).
