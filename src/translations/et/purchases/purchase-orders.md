---
title: "Ostukalkulatsioonid, ostutellimused ja kauba sissetulekud"
navTitle: "Tellimused ja kauba sissetulekud"
description: "Küsi tarnijatelt hindu, esita tellimusi ja kirjenda kauba saabumine arvest eraldi."
sourceHash: "5aa6aea78fda"
---
Need kolm dokumenti ümbritsevad ostuarvet. Ükski neist ei mõjuta sinu kontosid.

| Dokument | Ütleb | Mõjutab kontosid | Mõjutab laokoguseid |
|---|---|---|---|
| Ostukalkulatsioon | „Mis see maksaks?“ või „Seda pakkus tarnija“ | Ei | Ei |
| Ostutellimus | „Me tellime selle“ | Ei | `Qty on order` |
| Ostuarve | „Me võlgneme tarnijale“ | Jah | Jah |
| Kauba sissetulek | „Kaup on saabunud“ | Ei | Jah |

Kasuta ainult seda, mida vajad. Ettevõte, kes ostab otse letist, ei vaja neist ühtegi.

## Ahel

Igaühe saab valikuga `Copy to` kopeerida järgmiseks:

1. Ostukalkulatsioon → `New Purchase Order`
2. Ostutellimus → `New Goods Receipt`, kui kaup saabub
3. Ostutellimus → `New Purchase Invoice`, kui arve saabub

Uus dokument on seotud sellega, millest see loodi.

`Copy to` viib ka müügi poolelt ostude poolele. Kui ostad kaupa alles siis, kui klient on selle tellinud, ava hinnapakkumus, müügitellimus või müügiarve ja kasuta `Copy to` → `New Purchase Order`. Read kanduvad üle ja sina valid tarnija. Kui read tulevad mitmelt tarnijalt, kopeeri iga tarnija jaoks üks kord ja kustuta read, mis tema kohta ei käi.

## Ostukalkulatsioonid

Lülita sisse `Purchase Quotes`. Kasuta neid tarnijate pakkumiste kirjendamiseks või päringu saatmiseks.

Märgi `Request for quotation`, et koostada dokument, mis loetleb ilma hindadeta, mida soovid, ja saada see tarnijatele.

Kui tarnija vastab, siis kas muuda päringut, eemalda märge valikult `Request for quotation` ja täida tema hinnad või jäta päring nii, nagu see on, ja sisesta tema pakkumine teise ostukalkulatsioonina. Teine viis säilitab mõlemad.

| Staatus | Millal |
|---|---|
| `Active` | Avatud |
| `Accepted` | Selle põhjal on loodud ostutellimus või ostuarve |
| `Cancelled` | Märkisid valiku `Cancelled` |

## Ostutellimused

Lülita sisse `Purchase Orders`. Klõpsa nuppu `New Purchase Order`, sisesta tarnija ja read ning saada see tarnijale nupuga `Email`, `PDF` või `Print`.

| Veerg | Tähendus |
|---|---|
| `Order Amount` | Tellimuse väärtus |
| `Invoice Amount` | Tellimusega seotud ostuarvete kogusumma |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` või `Invoiced` |
| `Qty on order` | Laoartiklite puhul: mille kohta ei ole veel arvet saadud ega kaupa vastu võetud |
| `Status` | `Pending`, `Completed` või `Cancelled` |

Laoartiklite ostutellimus suurendab nende artiklite väärtust `Qty on order`. Nii näed, et kaup on tulemas, enne kui kogemata uuesti tellid.

`Status` näitab, kas tellimus vajab veel tähelepanu:

- `Pending`, kuni mõne sellel oleva laoartikli kohta ei ole arvet saadud ega kaupa vastu võetud.
- `Completed`, kui iga sellel oleva laoartikli kohta on kas arve saadud või kaup vastu võetud, olenevalt sellest, kumb toimub enne.
- `Cancelled`, kui märkisid ruudu `Cancelled`.

Kummastki piisab, sest sealtpeale jälgib Manager kaupa tarnija, mitte tellimuse kohta. Kaup, mille kohta on arve saadud, kuid mis ei ole veel saabunud, on näha veerus `Qty to receive`. Kaup, mis on vastu võetud, kuid mille kohta ei ole veel arvet saadud, on näha veerus `Qty awaiting invoice`. Mõlemad on veerud vahekaartidel `Suppliers` ja `Inventory Items`. Seega võib tellimusel, mille staatus on `Completed`, olla kaup või arve veel tulemata ja seda tuleb otsida just sealt. Selle põhjuste kohta vaata [Miks see nii toimib](/inventory/quantities/#why-it-works-this-way).

Laoartikliteta tellimus on `Completed`, kui sellega seotud arvete summa jõuab väärtuseni `Order Amount`. Kui tellimusel on nii laoartikleid kui ka muid ridu, järgib `Status` ainult laoartikleid, seega kontrolli ka veergu `Invoice Status`.

Ostutellimuse ridadele saab määrata väärtuse `Project`. Vahekaart [Projektid](/accountants/divisions-and-projects/) näitab ostutellimusi, mille kohta arvet ei ole veel esitatud, võetud kulukohustustena.

Märgi `Cancelled` tellimusel, mida ei täideta.

## Kauba sissetulekud

Kauba sissetulek kirjendab, et kaup on füüsiliselt saabunud. Sellel on kogused, kuid mitte hindu.

### Kas mul on kauba sissetulekuid vaja?

| Sinu olukord | Kas kasutada kauba sissetulekuid? |
|---|---|
| Sa ei hoia laovaru | Ei |
| Kaup ja arve saabuvad koos või peaaegu koos | Ei. Märgi ostuarvetel `Also acts as goods receipt` |
| Kaup saabub enne või pärast arvet ja sul on vaja teada, mis ei ole veel saabunud | Jah |
| Sul on mitu asukohta ja pead kirjendama, kuhu kaup läks | Jah |

::: warning Kui ostad laoartikleid, vali üks kahest
Laoartiklite ostuarve teeb kauba Manageris sinu omaks, kuid ei pane seda sinu riiulile. Kaup ootab väärtuses `Qty to receive`, kuni sisestatakse kauba sissetulek või arvel märgitakse `Also acts as goods receipt`.

Kui sa kauba sissetulekuid ei soovi, märgi ostuarvete jaoks `Also acts as goods receipt` menüüs `Form Defaults`.
:::

### Kauba sissetuleku koostamine

Lülita sisse `Goods Receipts`. Kopeeri ostutellimuselt või arvelt või klõpsa nuppu `New Goods Receipt`.

| Väli | Mida sisestada |
|---|---|
| `Date` | Millal kaup saabus |
| `Reference` | Sinu number või tarnija saatelehe number |
| `From` | Tarnija |
| `To` | Lao asukoht, kuhu kaup läks |
| Seosed tellimuse ja arvega | Ostutellimus ja ostuarve |
| Read | `Item`, `Qty` |

See suurendab väärtust `Qty on hand`. Kui tarnija on kauba kohta juba arve esitanud, vähendab see väärtust `Qty to receive`. Kui mitte, suurendab see väärtust `Qty awaiting invoice`, mis väheneb uuesti, kui sisestad ostuarve. Vaata [Kogused, mida Manager jälgib](/inventory/quantities/).

## Osalised tarned

Tarnija saadab tellitud 100-st 80.

1. Kauba sissetulek 80 ühikule. `Qty on hand` suureneb 80 võrra ja `Qty awaiting invoice` näitab 80, kuni arve sisestatakse.
2. Kui tarnija esitab arve kõigi 100 eest, näitab `Qty to receive` 20, kuni ülejäänu saabub.
3. Kui tarnija esitab arve ainult 80 eest, on tellimuse staatus `Partially Invoiced` ja `Qty on order` näitab 20.
