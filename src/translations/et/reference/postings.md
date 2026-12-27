---
title: "Mida iga tehing konteerib"
description: "Teatmik: deebet- ja kreeditkanded, mille Manager igast dokumendiliigist tuletab, sealhulgas maksu, laovarude ja välisvaluuta mõju."
sourceHash: "68c539744401"
---
Manager salvestab dokumente ja tuletab neist pearaamatu. Sellel lehel on kirjas, milliseid kandeid iga dokument tekitab. Kasuta seda, et dokumendi mõju ette näha, mõnda arvu selgitada või kirjutada tarkvara, mis loob dokumente [API](/admin/api/) kaudu.

Kokkulepped:

- **D** on deebet, **K** kreedit.
- Kannete kuupäev on dokumendi kuupäev, kui ei ole öeldud teisiti.
- „Rea konto“ tähendab real valitud kontot või kontot, mis tuleneb real olevast artiklist.
- Kontrollkontole kirjendatakse alati koos selle alamkontoga: klient, tarnija, töötaja, vara ja nii edasi.
- Summad arvestatakse baasvaluutasse ümber dokumendi vahetuskursiga.

## Dokumendid, mis ei kirjenda midagi

Need kajastavad kavatsusi või kauba füüsilist liikumist. Kontode saldosid need kunagi ei mõjuta.

| Dokument | Mõju |
|---|---|
| Hinnapakkumus, ostukalkulatsioon | Puudub |
| Müügitellimus | `Qty reserved` |
| Ostutellimus | `Qty on order` |
| Saateleht | `Qty on hand` väheneb. `Qty to deliver` väheneb või, kui kauba kohta ei ole veel arvet esitatud, suureneb `Qty to invoice` |
| Kauba sissetulek | `Qty on hand` suureneb. `Qty to receive` väheneb või, kui kauba kohta ei ole veel arvet saadud, suureneb `Qty awaiting invoice` |
| Laoartikli ümberkanne | `Qty on hand` liigub ühest asukohast teise |

Vaata [Kogused, mida Manager jälgib](/inventory/quantities/).

## Pank ja kassa

### Laekumine

| | Konto |
|---|---|
| D | Panga- või kassakonto (konto `Cash & cash equivalents` koosseisus), kogusummas |
| K | Rea konto, iga rea netosummas |
| K | Käibemaksu koodi konto (tavaliselt `Tax payable`), iga rea maksu summas |

Lisamõjud:

- Laoartikliga rida on sularahamüük: see tekitab lisaks müüdud kaupade kulu kandepaari, mida on kirjeldatud müügiarve all, ning vähendab koguseid `Qty on hand` (füüsiliselt laos) ja `Qty owned` (omanduses).
- Ilma kontota rida kirjendatakse kontole `Suspense`.
- Valiku `Fixed total` korral kirjendatakse kogusumma ja ridade vahe kontole `Suspense`.

### Tasumine

| | Konto |
|---|---|
| D | Rea konto, iga rea netosummas |
| D | Käibemaksu koodi konto, iga rea maksu summas |
| K | Panga- või kassakonto, kogusummas |

Laoartikliga rida debiteerib kontot `Inventory on hand` ning suurendab koguseid `Qty on hand` ja `Qty owned`.

### Kontodevaheline ümberkanne

| | Konto |
|---|---|
| D | Pangakonto, kuhu raha laekus |
| K | Pangakonto, millelt raha maksti |

Kanded tehakse otse kahele pangakontole. Kontot `Inter Account Transfers` kasutatakse ainult siis, kui ümberkanne kirjendatakse eraldi tasumise ja laekumisena, mis on kumbki sellele kontole määratud: vaata [Kontodevahelised ümberkanded](/banking/transfers/).

### Panga saldeerimine

Ei kirjenda midagi. See võrdleb väljavõtte saldot panga töödeldud tehingutega.

## Müük

### Müügiarve

| | Konto |
|---|---|
| D | `Accounts receivable` (klient, see arve), kogusummas |
| K | Rea konto, iga rea netosummas. Laoartikli puhul: `Inventory - sales` või artikli kohandatud tulukonto |
| K | Käibemaksu koodi konto, maksu summas |

Iga laoartikliga rea kohta lisaks:

| | Konto | Summa |
|---|---|---|
| D | `Inventory - cost` või artikli kohandatud kulukonto | Kogus × artikli ühiku omahind arve kuupäeval |
| K | `Inventory on hand` | Sama |

Valikud:

| Valik | Kanne |
|---|---|
| `Rounding` | Ümardamisvahe kontole `Rounding expense` |
| `Withholding tax` | D `Withholding tax receivable` (klient), K `Accounts receivable`, kinnipeetud summas |

Kogused: `Qty owned` (omanduses) väheneb. `Qty to deliver` suureneb või, kui märgitud on `Also acts as delivery note`, väheneb `Qty on hand` (füüsiliselt laos). Kui kaup anti üle enne arvet, väheneb `Qty to invoice` ja `Qty to deliver` ei muutu.

### Müügi-kreeditarve

Müügiarve vastand.

| | Konto |
|---|---|
| D | Rea konto, netosumma |
| D | Käibemaksu koodi konto, maks |
| K | `Accounts receivable` (klient; valitud arve või automaatselt sobitatud arve) |

Laoartiklite puhul: D `Inventory on hand`, K `Inventory - cost`, ühiku omahinnaga kreeditarve kuupäeval.

### Maksmisega hilinemise tasu

| | Konto |
|---|---|
| D | `Accounts receivable` (klient, arve) |
| K | `Late payment fees` |

### Tasustatav aeg

| Millal | D | K |
|---|---|---|
| Sisestamisel | `Billable time` (klient) | `Billable time - movement` |
| Arve esitamisel, arve kuupäeval | `Billable time - movement` | `Billable time` (klient) |
| | (ja arve rida krediteerib kontot `Billable time - invoiced`) | |
| Mahakandmisel, mahakandmise kuupäeval | `Billable time - movement` | `Billable time` (klient) |

### Kinnipeetava maksu tõend (Manageris „Kinnipeetava käibemaksu kviitung“)

| | Konto |
|---|---|
| D | `Withholding tax` |
| K | `Withholding tax receivable` (klient) |

## Ost

### Ostuarve

| | Konto |
|---|---|
| D | Rea konto, netosumma. Laoartikli puhul: `Inventory on hand` |
| D | Käibemaksu koodi konto, maks |
| K | `Accounts payable` (tarnija, see arve), kogusummas |

Valikud:

| Valik | Kanne |
|---|---|
| `Freight-in` | Veokulu lisatakse laoartiklite ridadele võrdeliselt nende väärtusega |
| `Withholding tax` | D `Accounts payable`, K `Withholding tax payable` (tarnija) |

Kogused: `Qty owned` suureneb. `Qty to receive` suureneb või, kui märgitud on `Also acts as goods receipt`, suureneb `Qty on hand`. Kui kaup võeti vastu enne arvet, väheneb `Qty awaiting invoice` ja `Qty to receive` ei muutu.

### Ostu-kreeditarve

Ostuarve vastand: D `Accounts payable`; K rea konto või `Inventory on hand`; K maks.

### Kuluaruanne (Manageris „Majanduskulude võlg“)

| | Konto |
|---|---|
| D | Rea konto, netosumma |
| D | Käibemaksu koodi konto, maks |
| K | Sõltub väljast `Paid by`: töötaja → `Employee clearing account`; kapitalikonto → `Capital Accounts`; kuluaruannete esitaja → `Expense claims` |

## Palgaarvestus

### Palgalipik

| | Konto | Summa |
|---|---|---|
| D | Iga töötasuartikli (Manageris „Tulud“) kulukonto | Töötasud |
| K | Iga mahaarvamise artikli konto | Mahaarvamised |
| K | `Employee clearing account` (töötaja) | Netopalk = töötasud − mahaarvamised |
| D | Iga tööandja makse artikli (Manageris „Tasud“) kulukonto | Tööandja maksed |
| K | Iga tööandja makse artikli kohustiste konto | Tööandja maksed |

## Varad

### Kulumi kirje

| | Konto |
|---|---|
| D | `Fixed assets - depreciation` või vara kohandatud kulukonto |
| K | `Fixed assets, accumulated depreciation` (vara) |

### Amortisatsiooni kirje

| | Konto |
|---|---|
| D | `Intangible assets - amortization` |
| K | `Intangible assets, accumulated amortization` (vara) |

### Põhivara või immateriaalse põhivara mahakandmine

See ei ole dokument: kanded tekivad siis, kui märgid vara juures mahakandmise märkeruudu. Mahakandmise kuupäeval:

| | Konto | Summa |
|---|---|---|
| D | Akumuleeritud kulum (vara) | Akumuleeritud kulum |
| D | `Fixed assets - loss on disposal` või valitud konto | Jääkmaksumus |
| K | `Fixed assets, at cost` (vara) | Soetusmaksumus |

Müügitulu, mis on kirjendatud vara soetusmaksumuse kontole kuupäevaga, mis on mahakandmise kuupäev või varasem, vähendab summat, mis läheb mahakandmise kahjumiks. Vaata [Põhivarad](/assets/fixed-assets/).

## Ladu

### Lao mahakandmine

| | Konto | Summa |
|---|---|---|
| D | Valitud mahakandmise konto (vaikimisi kulukonto „Lao mahakandmised“) | Kogus × ühiku omahind sellel kuupäeval |
| K | `Inventory on hand` | Sama |

### Tootmistellimus

| | Konto | Summa |
|---|---|---|
| K | `Inventory on hand`, iga materjali kohta | Kogus × ühiku omahind |
| K | Iga lisatud laoväline kulukonto | Sisestatud summa |
| D | `Inventory on hand`, valmistoote kohta | Eeltoodu kogusumma |

### Ühiku omahind

Iga ülal nimetatud „ühiku omahind“ on artikli kirje kohas `Settings` → `Inventory Unit Costs`, mille kuupäev on hiliseim tehingu kuupäevaga võrdne või sellest varasem. Kui kirjet ei ole, on omahind null. Vaata [Laoartiklite omahind](/inventory/costing/).

## Pearaamatu kanne

Täpselt need deebetid ja kreeditid, mis sisestati, ning lisaks maksuread seal, kus on kasutatud käibemaksu koodi. Tasakaalust välja jääv vahe kirjendatakse kontole `Suspense`.

## Algsaldod

Iga algsaldo kirjendatakse oma kontole ja selle vastaspool võetakse kontolt `Retained earnings`. Algsaldod eelnevad kõigile kuupäevaga tehingutele. Vaata [Algsaldod](/accountants/starting-balances/).

## Maks

| Real | Kanne |
|---|---|
| Summa ilma maksuta | Netosumma rea kontole; maks lisatakse ja kirjendatakse käibemaksu koodi kontole |
| Summa koos maksuga | Maks = summa ÷ (100 + määr) × määr, see võetakse summast välja; ülejäänu rea kontole |
| Kood `Reverse charged` | Maks kirjendatakse kaks korda, deebetisse ja kreeditisse, kokku null |
| Kood `Pass-through (100%)` | Kogu rea summa käibemaksu koodi kontole |
| Mitme määraga kood | Iga osa oma kontole |

## Kanded, mille Manager lisab aruandluse käigus

Neid ei salvestata ja need ei ole seotud ühegi dokumendiga. Need arvutatakse välja iga kord, kui aruanne koostatakse.

| Kanne | Mida see teeb | Vaata |
|---|---|---|
| Kasum omakapitali | Iga tulu- või kulukonto kanne arvestatakse bilansis ka konto `Retained earnings` hulka | [Aastalõpp](/accountants/year-end/) |
| Välisvaluuta ümberhindlus | Hindab iga välisvaluutas saldo ümber viimase kursiga, mis kehtib aruande kuupäeval või enne seda; vahe läheb kontole `Foreign exchange gains (losses)` | [Kursikasumid ja -kahjumid](/currencies/gains-and-losses/) |
| Investeeringute ümberhindlus | Hindab iga investeeringu ümber valemiga kogus × viimane turuhind; vahe läheb kontole `Investment gains (losses)` | [Investeeringud](/assets/investments/) |
| Negatiivne laoseis | Tõstab nende artiklite väärtuse, mille sulle kuuluv kogus on null või negatiivne, kontolt `Inventory on hand` kontole `Negative inventory clearing` | [Laoarvestuse probleemid](/inventory/troubleshooting/) |
| Arvete automaatne sobitamine | Seob laekumised, tasumised ja kreeditarved, millel ei ole arvet märgitud, arvetega maksetähtaja järjekorras | [Raha laekumine](/sales/getting-paid/) |
| Kassapõhine arvestus | Kui aruanne kasutab meetodit `Cash basis`: eemaldab iga arve tulust, kulust ja maksust tasumata osa | [Kasum ei ole raha](/concepts/profit-vs-cash/) |
| Osakondadevaheline laen | Tasakaalustab iga osakonna, kui tehing puudutab mitut osakonda | [Osakonnad ja projektid](/accountants/divisions-and-projects/) |
