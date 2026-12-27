---
title: "Dostavnice"
description: "Evidentirajte izlazak robe iz vaših prostorija odvojeno od njenog fakturisanja."
sourceHash: "e7ca13e9f2eb"
---
Dostavnica je popis robe predate kupcu. Manager je na ekranu zove „Bilješka isporuke“. Sadrži količine, a ne sadrži cijene. Ide uz robu i kupac je potpisuje.

U Manageru dostavnica mijenja samo količine na zalihi. Nikada ne utiče na vaše knjige.

## Trebaju li mi dostavnice?

| Vaša situacija | Koristiti dostavnice? |
|---|---|
| Prodajete usluge | Ne |
| Roba izlazi kada fakturišete ili približno tada | Ne. Umjesto toga na fakturama označite `Also acts as delivery note` |
| Otpremate prije ili poslije fakturisanja i trebate znati šta još treba isporučiti | Da |
| Imate više skladišta i trebate evidentirati iz kojeg je roba izašla | Da |

::: warning Ako prodajete artikle na zalihi, odaberite jedno od to dvoje
Faktura za artikle na zalihi sama po sebi u Manageru ne skida robu s vaše police. Ona evidentira da kupcu dugujete robu (`Qty to deliver`). Roba izlazi iz kolone `Qty on hand` kada unesete dostavnicu ili kada je na fakturi označeno `Also acts as delivery note`.

Ako ne uradite nijedno, `Qty on hand` se nikada ne smanjuje. Ako ne želite dostavnice, označite `Also acts as delivery note` u `Form Defaults` za prodajne fakture, tako da bude uključeno na svakoj novoj fakturi.
:::

## Kreiranje dostavnice

Uključite karticu `Delivery Notes`. Uobičajeni način je iz fakture ili prodajne narudžbe: otvorite je, pa `Copy to` → `New Delivery Note`.

| Polje | Šta unijeti |
|---|---|
| `Delivery date` | Kada je roba izašla |
| `Reference` | Broj dostavnice |
| `From` | Lokacija zaliha s koje je roba izašla |
| `To` | Kupac |
| `Order number`, `Invoice number` | Veze s prodajnom narudžbom i prodajnom fakturom |
| `Delivery address` | Iz evidencije kupca |
| Redovi | `Item`, `Description`, `Qty` |

Šta treba znati o obrascu:

- Polje `Delivery address` popunjava se samo ako kupac u svojoj evidenciji ima upisano polje `Delivery address`. Manager u suprotnom ne uzima adresu za fakturisanje, pa adresu upišite sami ako je polje prazno.
- Dostavnica uzima robu s jedne lokacije zaliha. Za robu koja izlazi s dvije lokacije potrebne su dvije dostavnice.
- Veza s prodajnom narudžbom je ono po čemu Manager oslobađa `Qty reserved` narudžbe i određuje njen `Status`. `Copy to` veze popunjava umjesto vas. Ako dostavnicu unosite od početka, sami odaberite narudžbu i fakturu.
- `Custom title` mijenja naziv dokumenta, na primjer u „Lista pakovanja“.
- Roba koju kupac vraća: unesite dostavnicu s negativnom vrijednošću u polju `Qty` koja prati [knjižno odobrenje](/sales/credit-notes/), osim ako je na knjižnom odobrenju označeno `Also acts as delivery note`.

## Šta dostavnica radi

Za svaki artikal na zalihi na dostavnici:

- `Qty on hand` se smanjuje.
- `Qty to deliver` se smanjuje, ako je roba kupcu već fakturisana.
- `Qty to invoice` se povećava, ako nije. Ponovo se smanjuje kada mu je fakturišete.

`Qty owned` se ne mijenja: vlasništvo prelazi na kupca fakturom, a ne isporukom. To je objašnjeno na primjeru koji možete sami isprobati u vodiču [Količine koje Manager prati](/inventory/quantities/).

## Pregled onoga što još treba isporučiti

- Kartica `Customers`, kolona `Qty to deliver`: kliknite na broj da vidite artikle.
- Kartica `Inventory Items`, kolona `Qty to deliver`: kliknite na broj da vidite kupce.
- Kartica `Sales Orders`, kolona `Qty reserved`: roba na narudžbama koja nije ni fakturisana ni isporučena.

## Pregled onoga što još treba fakturisati

Robu koju ste isporučili prije fakturisanja lako je zaboraviti. Manager je drži na vidiku:

- Kartica `Customers`, kolona `Qty to invoice`: kliknite na broj da vidite artikle.
- Kartica `Inventory Items`, kolona `Qty to invoice`: kliknite na broj da vidite kupce.
