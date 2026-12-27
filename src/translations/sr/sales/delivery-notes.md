---
title: "Otpremnice"
description: "Evidentirajte izlazak robe iz vaših prostorija odvojeno od njenog fakturisanja."
sourceHash: "e7ca13e9f2eb"
---
Otpremnica navodi robu koja je predata kupcu. Sadrži količine, a ne sadrži cene. Ide uz robu i kupac je potpisuje.

U Manageru otpremnica menja samo količine zaliha. Nikada ne utiče na vaša konta.

## Da li su mi potrebne otpremnice?

| Vaša situacija | Koristiti otpremnice? |
|---|---|
| Prodajete usluge | Ne |
| Roba izlazi kada fakturišete, ili približno tada | Ne. Umesto toga na fakturama označite `Also acts as delivery note` |
| Isporučujete pre ili posle fakturisanja i treba da znate šta još nije isporučeno | Da |
| Imate više skladišta i treba da evidentirate iz kog je roba izašla | Da |

::: warning Ako prodajete stavke zaliha, izaberite jedno od ta dva
Faktura za stavke zaliha u Manageru sama po sebi ne skida robu sa vaše police. Ona evidentira da kupcu dugujete robu (`Qty to deliver`). Roba izlazi iz kolone `Qty on hand` kada unesete otpremnicu ili kada je na fakturi označeno `Also acts as delivery note`.

Ako ne uradite ni jedno ni drugo, `Qty on hand` se nikada ne smanjuje. Ako ne želite otpremnice, označite `Also acts as delivery note` u delu `Form Defaults` za izlazne fakture, pa će opcija biti uključena na svakoj novoj fakturi.
:::

## Kreiranje otpremnice

Uključite tab `Delivery Notes`. Uobičajeni način je iz fakture ili iz porudžbine kupca (Manager je zove „Predračun“): otvorite je, pa `Copy to` → `New Delivery Note`.

| Polje | Šta se unosi |
|---|---|
| `Delivery date` | Kada je roba izašla |
| `Reference` | Broj otpremnice |
| `From` | Lokacija zaliha sa koje je roba izašla |
| `To` | Kupac |
| `Order number`, `Invoice number` | Veze sa porudžbinom kupca i izlaznom fakturom |
| `Delivery address` | Iz podataka o kupcu |
| Redovi | `Item`, `Description`, `Qty` |

Šta treba znati o obrascu:

- Polje `Delivery address` se popunjava samo ako kupac u svojim podacima ima unetu vrednost u polju `Delivery address`. Manager ne preuzima umesto nje adresu za dostavu računa, pa ukucajte adresu ako je polje prazno.
- Otpremnica uzima robu sa jedne lokacije zaliha. Za robu koja izlazi sa dve lokacije potrebne su dve otpremnice.
- Veza sa porudžbinom kupca omogućava Manageru da oslobodi `Qty reserved` te porudžbine i da odredi njen `Status`. `Copy to` popunjava veze umesto vas. Ako otpremnicu kucate od početka, sami izaberite porudžbinu i fakturu.
- Opcija `Custom title` menja naziv dokumenta, na primer u „Lista pakovanja“.
- Roba koju kupac vraća: unesite otpremnicu sa negativnom vrednošću u polju `Qty` uz [knjižno odobrenje](/sales/credit-notes/), osim ako je na knjižnom odobrenju označeno `Also acts as delivery note`.

## Šta se menja

Za svaku stavku zaliha na otpremnici:

- `Qty on hand` (ono što je fizički kod vas) se smanjuje.
- `Qty to deliver` se smanjuje, ako je roba kupcu već fakturisana.
- `Qty to invoice` se povećava, ako nije. Ponovo se smanjuje kada mu je fakturišete.

`Qty owned` (ono što je u vašem vlasništvu) se ne menja: vlasništvo prelazi na kupca fakturom, a ne isporukom. To je objašnjeno na primeru koji možete sami da isprobate u vodiču [Količine koje Manager prati](/inventory/quantities/).

## Pregled onoga što još treba isporučiti

- Tab `Customers`, kolona `Qty to deliver`: kliknite na broj da vidite artikle.
- Tab `Inventory Items`, kolona `Qty to deliver`: kliknite na broj da vidite kupce.
- Tab `Sales Orders`, kolona `Qty reserved`: roba na porudžbinama koja nije ni fakturisana ni isporučena.

## Pregled onoga što još treba fakturisati

Robu koju ste isporučili pre fakturisanja lako je zaboraviti. Manager je drži na vidiku:

- Tab `Customers`, kolona `Qty to invoice`: kliknite na broj da vidite artikle.
- Tab `Inventory Items`, kolona `Qty to invoice`: kliknite na broj da vidite kupce.
