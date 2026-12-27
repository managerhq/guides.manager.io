---
title: "Otpremnice"
description: "Evidentirajte izlazak robe iz vaših prostora odvojeno od njezina fakturiranja."
sourceHash: "e7ca13e9f2eb"
---
Otpremnica navodi robu predanu kupcu. Sadrži količine, bez cijena. Prati robu, a kupac je potpisuje.

U Manageru otpremnica mijenja samo količine zaliha. Nikada ne utječe na vaše knjigovodstvo.

## Trebaju li mi otpremnice?

| Vaša situacija | Koristiti otpremnice? |
|---|---|
| Prodajete usluge | Ne |
| Roba odlazi kada izdate račun ili otprilike tada | Ne. Umjesto toga na računima označite `Also acts as delivery note` |
| Isporučujete prije ili nakon fakturiranja i morate znati što još treba isporučiti | Da |
| Imate više skladišta i morate evidentirati iz kojeg je roba otišla | Da |

::: warning Ako prodajete artikle, odaberite jedno od toga dvoga
Račun za artikle u Manageru sam po sebi ne skida robu s vaše police. On evidentira da kupcu dugujete robu (`Qty to deliver`). Roba izlazi iz stupca `Qty on hand` kada unesete otpremnicu ili kada je na računu označeno `Also acts as delivery note`.

Ako ne učinite ni jedno ni drugo, `Qty on hand` se nikada ne smanjuje. Ako ne želite otpremnice, označite `Also acts as delivery note` u `Form Defaults` za izlazne račune, tako da bude uključeno na svakom novom računu.
:::

## Izrada otpremnice

Uključite `Delivery Notes`. Uobičajeni je način iz računa ili narudžbe kupca: otvorite dokument pa `Copy to` → `New Delivery Note`.

| Polje | Što unijeti |
|---|---|
| `Delivery date` | Kada je roba otišla |
| `Reference` | Broj otpremnice |
| `From` | Skladište iz kojeg je roba otišla |
| `To` | Kupac |
| `Order number`, `Invoice number` | Veze na narudžbu kupca i izlazni račun |
| `Delivery address` | Iz podataka o kupcu |
| Retci | `Item`, `Description`, `Qty` |

Što treba znati o obrascu:

- `Delivery address` popunjava se samo ako kupac u svojim podacima ima upisano polje `Delivery address`. Manager u suprotnom ne uzima adresu računa, pa upišite adresu ako je polje prazno.
- Otpremnica uzima robu iz jednog skladišta. Za robu koja odlazi iz dvaju skladišta potrebne su dvije otpremnice.
- Veza na narudžbu kupca omogućuje Manageru da oslobodi `Qty reserved` narudžbe i odredi njezin `Status`. `Copy to` veze popunjava umjesto vas. Ako otpremnicu unosite od početka, sami odaberite narudžbu i račun.
- `Custom title` mijenja naziv dokumenta, na primjer u „Lista pakiranja”.
- Roba koju kupac vraća: unesite otpremnicu s negativnom vrijednošću u polju `Qty` koja prati [odobrenje](/sales/credit-notes/), osim ako je na odobrenju označeno `Also acts as delivery note`.

## Što otpremnica čini

Za svaki artikl na otpremnici:

- `Qty on hand` se smanjuje.
- `Qty to deliver` se smanjuje ako je roba kupcu već fakturirana.
- `Qty to invoice` se povećava ako nije. Ponovno se smanjuje kada robu fakturirate.

`Qty owned` se ne mijenja: vlasništvo prelazi na kupca računom, a ne isporukom. To je objašnjeno na primjeru koji možete sami isprobati u vodiču [Količine koje Manager prati](/inventory/quantities/).

## Pregled onoga što još treba isporučiti

- Kartica `Customers`, stupac `Qty to deliver`: kliknite broj da biste vidjeli artikle.
- Kartica `Inventory Items`, stupac `Qty to deliver`: kliknite broj da biste vidjeli kupce.
- Kartica `Sales Orders`, stupac `Qty reserved`: roba u narudžbama koja nije ni fakturirana ni isporučena.

## Pregled onoga što još treba fakturirati

Robu koju ste isporučili prije fakturiranja lako je zaboraviti. Manager je drži na vidiku:

- Kartica `Customers`, stupac `Qty to invoice`: kliknite broj da biste vidjeli artikle.
- Kartica `Inventory Items`, stupac `Qty to invoice`: kliknite broj da biste vidjeli kupce.
