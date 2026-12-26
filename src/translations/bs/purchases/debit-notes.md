---
title: "Knjižna terećenja"
description: "Evidentirajte smanjenje onoga što dugujete dobavljaču zbog povrata robe, previsoko obračunatih iznosa i naknadnih rabata."
sourceHash: "c7f8e7cf32bd"
---
Knjižno terećenje je na strani nabavke ono što je knjižno odobrenje na strani prodaje. Smanjuje ono što dugujete dobavljaču i smanjuje trošak ili zalihe koje ste evidentirali.

Dobavljači dokument koji vam šalju obično zovu „knjižno odobrenje“, jer s njihove strane to i jeste. U Manager ga unosite kao knjižno terećenje.

Koristite ga kada:

- vraćate robu dobavljaču,
- vam je dobavljač zaračunao previše pa to ispravlja, ili
- vam dobavljač nakon fakturisanja odobri rabat.

Uključite `Debit Notes` preko opcije `Customize`.

## Izrada knjižnog terećenja

Iz računa nabavke: `Copy to` → `New Debit Note`. Uklonite redove na koje se terećenje ne odnosi, a ostale prilagodite.

Ili kliknite `New Debit Note`.

| Polje | Šta unijeti |
|---|---|
| `Issue date` | Datum na odobrenju dobavljača |
| `Reference` | Broj dokumenta dobavljača |
| `Supplier` | Od koga je dokument |
| `Purchase Invoice` | Račun na koji se odnosi, ili ostavite `Automatic` |
| Redovi | Iste stavke ili konta kao na računu, s količinama i cijenama koje se storniraju |
| `Also acts as goods receipt` | Za vraćene artikle zaliha: roba ovim knjižnim terećenjem izlazi iz vaših zaliha |

Unosite pozitivne brojeve.

Ako koristite primke i vraćena roba je bila zaprimljena primkom, možete umjesto toga ostaviti `Also acts as goods receipt` neoznačeno i izlaz robe evidentirati primkom s negativnom količinom.

Knjižno terećenje služi za vašu evidenciju. Obično ga ne šaljete dobavljaču.

## Šta se njime knjiži

Knjižno terećenje na 100 plus 10% poreza:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Obaveze (dobavljač) | 110.00 | |
| Konto rashoda ili Lager | | 100.00 |
| Obaveza za porez | | 10.00 |

- Ako račun nije plaćen, njegov saldo se smanjuje.
- Ako ste već platili, dobavljač duguje vama. Njegovo stanje postaje `Overpaid`. Preplata se iskoristi za njegov sljedeći račun.

Ako ste u polju `Purchase Invoice` izabrali plaćen račun, preplata ostaje na tom računu i sam račun pokazuje `Overpaid`. Ostavite u polju `Automatic` ako želite da preplata pređe na sljedeći račun. Pogledajte [Računi nabavke](/purchases/purchase-invoices/).

::: note Ako kupovina nije bila unesena kao račun
Knjižno terećenje smanjuje `Accounts payable`. Ako ste kupili običnom isplatom, ništa nije prošlo kroz `Accounts payable`, pa ga nemojte koristiti. Kada se novac vrati, evidentirajte priznanicu na isti konto rashoda ili istu stavku kao i kupovinu.
:::

## Povrat novca

Ako vam dobavljač vrati novac umjesto da ostavi preplatu:

1. `Receipts` (priznanice) → `New Receipt`.
2. `Paid by`: `Supplier`, pa izaberite dobavljača.
3. Red: `Accounts payable` → dobavljač. Iznos: vraćeni novac.
