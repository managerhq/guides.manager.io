---
title: "Knjižne note dobavljaču"
description: "Evidentirajte smanjenje onoga što dugujete dobavljaču zbog povrata robe, previsoko obračunatih iznosa i naknadnih rabata."
sourceHash: "c7f8e7cf32bd"
---
Knjižna nota dobavljaču, koju Manager punim nazivom zove „Knjižna nota - Financijsko zaduženje dobavljača”, u nabavi je pandan odobrenju u prodaji. Smanjuje ono što dugujete dobavljaču i smanjuje trošak ili zalihe koje ste evidentirali.

Dobavljači dokument koji vam pošalju obično zovu „odobrenje”, jer s njihove strane to i jest. U Manager ga unosite kao knjižnu notu dobavljaču.

Koristite je kad:

- vraćate robu dobavljaču,
- vam je dobavljač zaračunao previše pa to ispravlja ili
- vam dobavljač nakon fakturiranja odobri rabat.

Karticu `Debit Notes` uključite pomoću opcije `Customize`.

## Izrada knjižne note

Iz ulaznog računa: `Copy to` → `New Debit Note`. Uklonite retke na koje se ne odnosi, a ostale prilagodite.

Ili kliknite `New Debit Note`.

| Polje | Što unijeti |
|---|---|
| `Issue date` | Datum na dobavljačevu odobrenju |
| `Reference` | Broj dobavljačeva dokumenta |
| `Supplier` | Od koga je |
| `Purchase Invoice` | Račun na koji se odnosi, ili ostavite na `Automatic` |
| Retci | Isti artikli ili konta kao na računu, s količinama i cijenama koje se storniraju |
| `Also acts as goods receipt` | Za vraćene artikle: roba ovom knjižnom notom izlazi iz vaših zaliha |

Unosite pozitivne brojeve.

Ako koristite primke i vraćena je roba bila zaprimljena primkom, možete umjesto toga ostaviti `Also acts as goods receipt` neoznačeno, a izlazak robe evidentirati primkom s negativnom količinom.

Knjižna nota služi vašoj evidenciji. Dobavljaču se obično ne šalje.

## Kako se knjiži

Knjižna nota na 100 uvećana za 10% poreza:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Obveze prema dobavljačima (dobavljač) | 110.00 | |
| Konto troškova ili Raspoložive zalihe | | 100.00 |
| Obveze za porez na dodanu vrijednost | | 10.00 |

- Ako je račun neplaćen, njegov se saldo smanjuje.
- Ako ste već platili, dobavljač duguje vama. Njegov status postaje `Overpaid`. Odobreni iznos iskoristit će se na njegovu sljedećem računu.

Ako ste u polju `Purchase Invoice` odabrali plaćeni račun, odobreni iznos ostaje na tom računu i sam račun pokazuje `Overpaid`. Želite li da odobreni iznos ode na sljedeći račun, ostavite polje na `Automatic`. Pogledajte [Ulazni računi](/purchases/purchase-invoices/).

::: note Ako kupnja nije bila na račun
Knjižna nota smanjuje `Accounts payable`. Ako ste kupili običnom isplatnicom, ništa nije prošlo kroz `Accounts payable`, pa je nemojte koristiti. Kad se novac vrati, evidentirajte uplatnicu na isti konto troškova ili artikl kao pri kupnji.
:::

## Povrat novca

Ako vam dobavljač vrati novac umjesto da ostavi odobreni iznos:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, a zatim ga odaberite.
3. Redak: `Accounts payable` → dobavljač. Iznos: vraćeni novac.
