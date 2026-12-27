---
title: "Dostavnice"
description: "Odpremo blaga iz svojih prostorov evidentirajte ločeno od izdaje računa."
sourceHash: "e7ca13e9f2eb"
---
Dostavnica je seznam blaga, ki ste ga izročili stranki. Na njej so količine, cen pa ni. Potuje skupaj z blagom in stranka jo podpiše.

V Managerju dostavnica spremeni samo količine na zalogi. Na vaše konte nikoli ne vpliva.

## Ali potrebujem dostavnice?

| Vaš položaj | Uporabljati dostavnice? |
|---|---|
| Prodajate storitve | Ne |
| Blago odpremite ob izdaji računa ali približno takrat | Ne. Namesto tega na računih označite `Also acts as delivery note` |
| Blago odpremljate pred izdajo računa ali po njej in morate vedeti, kaj je še treba dostaviti | Da |
| Imate več skladišč in morate evidentirati, iz katerega je blago odšlo | Da |

::: warning Če prodajate artikle na zalogi, izberite eno od obeh možnosti
Račun za artikle na zalogi v Managerju sam po sebi ne vzame blaga z vaše police. Zabeleži le, da stranki dolgujete blago (`Qty to deliver`). Blago zapusti `Qty on hand`, ko vnesete dostavnico ali ko je na računu označena možnost `Also acts as delivery note`.

Če ne storite ne enega ne drugega, se `Qty on hand` nikoli ne zmanjša. Če dostavnic ne želite, označite `Also acts as delivery note` v `Form Defaults` za izdane račune, da bo možnost vklopljena na vsakem novem računu.
:::

## Izdaja dostavnice

Vklopite zavihek `Delivery Notes`. Običajno dostavnico ustvarite iz računa ali naročila: odprite ga in izberite `Copy to` → `New Delivery Note`.

| Polje | Kaj vnesete |
|---|---|
| `Delivery date` | Kdaj je blago odšlo |
| `Reference` | Številka dostavnice |
| `From` | Skladišče, iz katerega je blago odšlo |
| `To` | Stranka |
| `Order number`, `Invoice number` | Povezavi z naročilom in izdanim računom |
| `Delivery address` | Iz podatkov o stranki |
| Vrstice | `Item`, `Description`, `Qty` |

Kaj je dobro vedeti o obrazcu:

- Polje `Delivery address` se izpolni samo, če ima stranka v svojih podatkih izpolnjeno polje `Delivery address`. Manager namesto njega ne uporabi naslova za račun, zato naslov vtipkajte, če je polje prazno.
- Dostavnica vzame blago iz enega skladišča. Za blago, ki odhaja iz dveh skladišč, potrebujete dve dostavnici.
- Prav povezava z naročilom Managerju omogoča, da sprosti `Qty reserved` naročila in določi njegov `Status`. Ukaz `Copy to` povezavi izpolni namesto vas. Če dostavnico vnašate od začetka, naročilo in račun izberite sami.
- Možnost `Custom title` dokument preimenuje, na primer v »Pakirni list«.
- Blago, ki ga stranka vrne: vnesite dostavnico z negativno vrednostjo v polju `Qty`, ki spremlja [dobropis](/sales/credit-notes/), razen če je na dobropisu označena možnost `Also acts as delivery note`.

## Kaj naredi

Za vsak artikel na zalogi na dostavnici:

- `Qty on hand` se zmanjša.
- `Qty to deliver` se zmanjša, če je bilo blago stranki že zaračunano.
- `Qty to invoice` se poveča, če še ni bilo. Spet se zmanjša, ko stranki izdate račun.

`Qty owned` se ne spremeni: lastništvo na stranko preide z računom, ne z dostavo. To je pojasnjeno s primerom, ki ga lahko sami preizkusite, v vodniku [Količine, ki jih spremlja Manager](/inventory/quantities/).

## Poglejte, kaj je še treba dostaviti

- Zavihek `Customers`, stolpec `Qty to deliver`: kliknite številko, da vidite artikle.
- Zavihek `Inventory Items`, stolpec `Qty to deliver`: kliknite številko, da vidite stranke.
- Zavihek `Sales Orders`, stolpec `Qty reserved`: blago na naročilih, ki še ni niti zaračunano niti dostavljeno.

## Poglejte, kaj je še treba zaračunati

Blago, ki ste ga dostavili, preden ste izdali račun, je lahko pozabiti. Manager ga ohranja na očeh:

- Zavihek `Customers`, stolpec `Qty to invoice`: kliknite številko, da vidite artikle.
- Zavihek `Inventory Items`, stolpec `Qty to invoice`: kliknite številko, da vidite stranke.
