---
title: "Knjižna zaduženja"
description: "Evidentirajte smanjenje onoga što dugujete dobavljaču: za povraćaj robe, previsoko fakturisane iznose i rabate."
sourceHash: "c7f8e7cf32bd"
---
Knjižno zaduženje je na strani nabavke isto što i knjižno odobrenje na strani prodaje. Ono smanjuje vaš dug prema dobavljaču i smanjuje trošak ili zalihe koje ste evidentirali.

Dobavljači dokument koji vam šalju obično zovu „knjižno odobrenje“, jer iz njihovog ugla to i jeste. U Manager ga unosite kao knjižno zaduženje.

Koristite ga kada:

- vraćate robu dobavljaču,
- je dobavljač fakturisao previše pa to ispravlja, ili
- vam dobavljač odobri rabat posle fakturisanja.

Uključite `Debit Notes` pomoću opcije `Customize`.

## Kreiranje knjižnog zaduženja

Iz ulazne fakture: `Copy to` → `New Debit Note`. Uklonite stavke na koje se ispravka ne odnosi, a ostale prilagodite.

Ili kliknite na `New Debit Note`.

| Polje | Šta se unosi |
|---|---|
| `Issue date` | Datum sa dobavljačevog knjižnog odobrenja |
| `Reference` | Broj dobavljačevog dokumenta |
| `Supplier` | Od koga je dokument |
| `Purchase Invoice` | Faktura na koju se odnosi, ili ostavite `Automatic` |
| Stavke | Isti artikli ili konta kao na fakturi, sa količinama i cenama koje se storniraju |
| `Also acts as goods receipt` | Za vraćene stavke zaliha: roba izlazi iz vaših zaliha ovim knjižnim zaduženjem |

Unosite pozitivne brojeve.

Ako koristite prijemnice i vraćena roba je bila primljena prijemnicom, možete umesto toga ostaviti opciju `Also acts as goods receipt` neoznačenu i izlaz robe evidentirati prijemnicom sa negativnom količinom.

Knjižno zaduženje služi za vašu evidenciju. Obično ga ne šaljete dobavljaču.

## Šta ono radi

Knjižno zaduženje na 100 plus 10% poreza:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Računi Obaveza (dobavljač) | 110.00 | |
| Konto troškova ili Zalihe na stanju | | 100.00 |
| Porez za plaćanje | | 10.00 |

- Ako faktura nije plaćena, njen saldo se smanjuje.
- Ako ste već platili, dobavljač duguje vama. Njegov status postaje `Overpaid` (to znači „preplaćeno“, a ne pretplatu). Taj iznos se iskoristi za njegovu sledeću fakturu.

Ako ste u polju `Purchase Invoice` izabrali plaćenu fakturu, iznos ostaje na toj fakturi i sama faktura prikazuje status `Overpaid`. Ostavite u polju `Automatic` ako želite da iznos pređe na sledeću fakturu. Pogledajte [Ulazne fakture](/purchases/purchase-invoices/).

::: note Ako kupovina nije bila na fakturu
Knjižno zaduženje smanjuje konto `Accounts payable`. Ako ste kupili običnom isplatom, ništa nije prošlo kroz konto `Accounts payable`, pa ga nemojte koristiti. Kada vam se novac vrati, evidentirajte uplatu na isti konto troškova ili isti artikal kao pri kupovini.
:::

## Povraćaj novca

Ako vam dobavljač vrati novac umesto da vam ostavi iznos u korist:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, pa izaberite dobavljača.
3. Stavka: `Accounts payable` → dobavljač. Iznos: vraćeni novac.
